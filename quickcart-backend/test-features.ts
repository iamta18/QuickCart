import { initElasticsearch, elasticClient } from './src/config/elastic';
import { pipeline } from '@xenova/transformers';
import { redis } from './src/config/redis';

const runTest = async () => {
  console.log('Testing Elasticsearch initialization...');
  
  // Drop the old index if it exists to ensure new mapping is applied
  try {
    await elasticClient.indices.delete({ index: 'products' });
    console.log('Deleted old products index');
  } catch (e) {}

  await initElasticsearch();
  console.log('Elasticsearch index with dense_vector mapping created!');

  console.log('\nTesting Transformers.js embedding locally...');
  const embed = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  const output = await embed('This is a waterproof rain jacket', { pooling: 'mean', normalize: true });
  const vector = Array.from(output.data);
  console.log(`Generated vector of length ${vector.length}. First 3 dims: ${vector.slice(0, 3)}`);

  console.log('\nTesting Redis Pub/Sub...');
  await new Promise((resolve) => {
    const sub = redis.duplicate();
    sub.subscribe('inventory:update', () => {
      console.log('Subscribed to inventory:update');
      
      sub.on('message', (channel, message) => {
        console.log(`Received message on ${channel}: ${message}`);
        resolve(true);
      });
      
      redis.publish('inventory:update', JSON.stringify({ productId: '123', newStock: 5 }));
    });
  });

  console.log('\nAll advanced features tested successfully!');
  process.exit(0);
};

runTest().catch(console.error);
