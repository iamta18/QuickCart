import { redis } from './src/config/redis';
import { elasticClient } from './src/config/elastic';
import { prisma } from './src/config/db';

async function testInfra() {
  console.log('Testing infrastructure connections...\n');

  // Test Redis
  try {
    await redis.set('test_key', 'hello redis!');
    const val = await redis.get('test_key');
    if (val === 'hello redis!') {
      console.log('✅ Redis connected successfully!');
    } else {
      console.log('❌ Redis returned unexpected value.');
    }
  } catch (e: any) {
    console.log('❌ Redis connection failed:', e.message);
  }

  // Test Elasticsearch
  try {
    const health = await elasticClient.cluster.health();
    console.log(`✅ Elasticsearch connected successfully! (Cluster Status: ${health.status})`);
  } catch (e: any) {
    console.log('❌ Elasticsearch connection failed:', e.message);
  }

  // Test MongoDB (Prisma)
  try {
    await prisma.$connect();
    console.log('✅ MongoDB Replica Set connected successfully via Prisma!');
  } catch (e: any) {
    console.log('❌ MongoDB connection failed:', e.message);
  }

  // Test Stripe
  try {
    const { stripe } = require('./src/config/stripe');
    const balance = await stripe.balance.retrieve();
    console.log(`✅ Stripe connected successfully! (Available Balance: ${balance.available[0].amount} ${balance.available[0].currency})`);
  } catch (e: any) {
    console.log('❌ Stripe connection failed:', e.message);
  }

  // Test Firebase Admin
  try {
    const { firebaseAdmin } = require('./src/config/firebase');
    const listUsersResult = await firebaseAdmin.auth().listUsers(1);
    console.log(`✅ Firebase Admin connected successfully! (Users found: ${listUsersResult.users.length})`);
  } catch (e: any) {
    console.log('❌ Firebase Admin connection failed:', e.message);
  }

  process.exit(0);
}

testInfra();
