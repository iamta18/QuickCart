import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('3000'),
  DATABASE_URL: z.string().default('postgresql://user:pass@localhost:5432/ecommerce'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  ELASTICSEARCH_NODE: z.string().default('http://localhost:9200'),
  STRIPE_SECRET_KEY: z.string().default('sk_test_123'),
  STRIPE_WEBHOOK_SECRET: z.string().default('whsec_123'),
  FIREBASE_PROJECT_ID: z.string().default('my-project-id'),
  FIREBASE_CLIENT_EMAIL: z.string().default('firebase-adminsdk@my-project-id.iam.gserviceaccount.com'),
  FIREBASE_PRIVATE_KEY: z.string().default('-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error('❌ Invalid environment variables:', _env.error.format());
  process.exit(1);
}

export const env = _env.data;
