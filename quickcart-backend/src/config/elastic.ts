import { Client } from '@elastic/elasticsearch';
import { env } from './env';
import { logger } from './logger';

export const elasticClient = new Client({
  node: env.ELASTICSEARCH_NODE,
});

export const initElasticsearch = async () => {
  try {
    const indexExists = await elasticClient.indices.exists({ index: 'products' });
    if (!indexExists) {
      await elasticClient.indices.create({
        index: 'products',
        mappings: {
          properties: {
            id: { type: 'keyword' },
            name: { type: 'text', analyzer: 'standard' },
            description: { type: 'text', analyzer: 'standard' },
            price: { type: 'integer' },
            stock: { type: 'integer' },
            isActive: { type: 'boolean' },
            categoryId: { type: 'keyword' },
            embedding: { type: 'dense_vector', dims: 384, index: true, similarity: 'cosine' },
          },
        },
      });
      logger.info('Elasticsearch products index created');
    }
  } catch (error) {
    logger.error(error, 'Elasticsearch initialization error');
  }
};
