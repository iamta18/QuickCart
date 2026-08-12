import { elasticClient } from '../../config/elastic';
import { pipeline } from '@xenova/transformers';
import { logger } from '../../config/logger';

let embedPipeline: any = null;
const getPipeline = async () => {
  if (!embedPipeline) {
    logger.info('Loading Transformers.js model (Xenova/all-MiniLM-L6-v2) for search...');
    embedPipeline = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  }
  return embedPipeline;
};

export class SearchService {
  async searchProducts(query: string, categoryId?: string, minPrice?: number, maxPrice?: number) {
    // 1. Generate Embedding for the search query
    const embed = await getPipeline();
    const output = await embed(query, { pooling: 'mean', normalize: true });
    const queryVector = Array.from(output.data) as number[];

    // 2. Build Filters
    const filter: any[] = [{ match: { isActive: true } }];
    if (categoryId) filter.push({ term: { categoryId } });
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.push({
        range: {
          price: {
            ...(minPrice !== undefined && { gte: minPrice }),
            ...(maxPrice !== undefined && { lte: maxPrice }),
          },
        },
      });
    }

    // 3. Perform Hybrid Search (k-NN + Keyword)
    const { hits } = await elasticClient.search({
      index: 'products',
      knn: {
        field: 'embedding',
        query_vector: queryVector,
        k: 10,
        num_candidates: 100,
        filter,
        boost: 0.8
      },
      query: {
        bool: {
          must: {
            multi_match: {
              query,
              fields: ['title^3', 'description', 'features'],
              fuzziness: 'AUTO',
            },
          },
          filter,
        },
      },
    });

    return hits.hits.map(hit => hit._source);
  }
}

export const searchService = new SearchService();
