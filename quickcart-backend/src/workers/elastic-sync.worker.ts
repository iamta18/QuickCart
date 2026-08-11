import { Worker } from 'bullmq';
import { env } from '../config/env';
import { prisma } from '../config/db';
import { elasticClient } from '../config/elastic';
import { logger } from '../config/logger';

const connection = {
  url: env.REDIS_URL,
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
        await elasticClient.index({
          index: 'products',
          id: product.id,
          document: {
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            isActive: product.isActive,
            categoryId: product.categoryId,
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
