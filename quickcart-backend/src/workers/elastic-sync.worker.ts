import { Worker } from 'bullmq';
import { env } from '../config/env';
import { prisma } from '../config/db';
import { elasticClient } from '../config/elastic';
import { logger } from '../config/logger';
import { pipeline } from '@xenova/transformers';

const connection = {
  host: env.REDIS_URL.split('://')[1].split(':')[0],
  port: parseInt(env.REDIS_URL.split(':')[2] || '6379'),
};

let embedPipeline: any = null;

const getPipeline = async () => {
  if (!embedPipeline) {
    logger.info('Loading Transformers.js model (Xenova/all-MiniLM-L6-v2)...');
    embedPipeline = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
    logger.info('Transformers.js model loaded successfully!');
  }
  return embedPipeline;
};

export const elasticSyncWorker = new Worker(
  'elastic-sync',
  async (job) => {
    if (job.name === 'syncProduct') {
      const { productId } = job.data;
      
      const product = await prisma.product.findUnique({
        where: { id: productId },
      });

      if (product) {
        // Generate Embedding
        const embed = await getPipeline();
        const textToEmbed = `${product.title}. ${product.description}`;
        const output = await embed(textToEmbed, { pooling: 'mean', normalize: true });
        const vector = Array.from(output.data);

        await elasticClient.index({
          index: 'products',
          id: product.id,
          document: {
            id: product.id,
            title: product.title,
            description: product.description,
            price: product.price,
            stock: product.stock,
            isActive: product.isActive,
            categoryId: product.categoryId,
            embedding: vector,
            features: product.features,
          },
        });
        logger.info(`Synced product ${product.id} to Elasticsearch`);
      } else {
        // Product might have been deleted, remove from index
        await elasticClient.delete({
          index: 'products',
          id: productId,
        }).catch(err => {
          if (err.meta?.statusCode !== 404) {
            throw err;
          }
        });
        logger.info(`Removed product ${productId} from Elasticsearch`);
      }
    }
  },
  { connection }
);

elasticSyncWorker.on('failed', (job, err) => {
  logger.error(err, `Elastic Sync Job failed for ${job?.id}`);
});
