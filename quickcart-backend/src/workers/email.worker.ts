import { Worker } from 'bullmq';
import { env } from '../config/env';
import { logger } from '../config/logger';

const connection = {
  url: env.REDIS_URL,
};

export const emailWorker = new Worker(
  'email',
  async (job) => {
    if (job.name === 'sendOrderConfirmation') {
      const { orderId, email, total } = job.data;
      
      // Integrate with actual email provider (e.g., SendGrid, AWS SES)
      // Here we just mock the external API call
      logger.info(`Sending order confirmation for Order ${orderId} to ${email}. Total: ${total}`);
      
      await new Promise(resolve => setTimeout(resolve, 1000)); // Mock delay
      
      logger.info(`Email successfully sent to ${email}`);
    }
  },
  { connection }
);

emailWorker.on('failed', (job, err) => {
  logger.error(err, `Email Job failed for ${job?.id}`);
});
