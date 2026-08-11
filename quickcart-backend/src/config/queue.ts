import { Queue } from 'bullmq';
import { env } from './env';

const connection = {
  url: env.REDIS_URL,
};

export const elasticSyncQueue = new Queue('elastic-sync', { connection });
export const emailQueue = new Queue('email', { connection });
