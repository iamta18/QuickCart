import { elasticClient } from '../../config/elastic';

export class SearchService {
  async searchProducts(query: string, categoryId?: string, minPrice?: number, maxPrice?: number) {
    const must: any[] = [
      {
        multi_match: {
          query,
          fields: ['name^3', 'description'],
          fuzziness: 'AUTO',
        },
      },
      { match: { isActive: true } }
    ];

    if (categoryId) {
      must.push({ term: { categoryId } });
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      must.push({
        range: {
          price: {
            ...(minPrice !== undefined && { gte: minPrice }),
            ...(maxPrice !== undefined && { lte: maxPrice }),
          },
        },
      });
    }

    const { hits } = await elasticClient.search({
      index: 'products',
      body: {
        query: {
          bool: {
            must,
          },
        },
      },
    });

    return hits.hits.map(hit => hit._source);
  }
}

export const searchService = new SearchService();
