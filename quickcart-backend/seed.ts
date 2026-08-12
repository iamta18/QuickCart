import { PrismaClient } from '@prisma/client';
import { elasticClient } from './src/config/elastic';

import { pipeline } from '@xenova/transformers';

const prisma = new PrismaClient();

const categories = [
  'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 
  'Grocery', 'Sports', 'Books', 'Toys', 'Deals'
];

const adjectives = ['Premium', 'Pro', 'Ultra', 'Essential', 'Smart', 'Advanced', 'Classic', 'Minimalist', 'Eco', 'Elite'];
const materials = ['Titanium', 'Leather', 'Aluminum', 'Organic', 'Ceramic', 'Carbon Fiber', 'Mesh', 'Steel', 'Cotton', 'Glass'];
const items = {
  'Electronics': ['Headphones', 'Keyboard', 'Mouse', 'Monitor', 'Laptop', 'Smartphone', 'Tablet', 'Earbuds', 'Smartwatch', 'Camera'],
  'Fashion': ['Jacket', 'Sneakers', 'T-Shirt', 'Jeans', 'Watch', 'Sunglasses', 'Backpack', 'Wallet', 'Hoodie', 'Boots'],
  'Home & Kitchen': ['Blender', 'Coffee Maker', 'Desk Lamp', 'Office Chair', 'Mug', 'Thermostat', 'Cookware Set', 'Vacuum', 'Knife Set', 'Pillow'],
  'Beauty': ['Serum', 'Moisturizer', 'Perfume', 'Lipstick', 'Face Wash', 'Sunscreen', 'Hair Dryer', 'Trimmer', 'Lotion', 'Mask'],
  'Grocery': ['Coffee Beans', 'Olive Oil', 'Honey', 'Protein Powder', 'Almonds', 'Tea', 'Pasta', 'Spices', 'Dark Chocolate', 'Snack Bars'],
  'Sports': ['Yoga Mat', 'Dumbbells', 'Water Bottle', 'Running Shoes', 'Resistance Bands', 'Tennis Racket', 'Jump Rope', 'Gym Bag', 'Foam Roller', 'Treadmill'],
  'Books': ['Novel', 'Biography', 'Cookbook', 'Sci-Fi', 'Fantasy', 'Business Book', 'Self-Help', 'History', 'Thriller', 'Poetry'],
  'Toys': ['Lego Set', 'Action Figure', 'Board Game', 'Puzzle', 'Drone', 'RC Car', 'Doll', 'Building Blocks', 'Stuffed Animal', 'Robot'],
  'Deals': ['Mystery Box', 'Bundle Pack', 'Clearance Item', 'Refurbished Phone', 'Overstock Gadget', 'Liquidation Set', 'Surprise Gift', 'Bulk Pack', 'Discounted Gear', 'Promo Item']
};

const images = {
  'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80',
  'Fashion': 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
  'Home & Kitchen': 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
  'Beauty': 'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=800&q=80',
  'Grocery': 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  'Sports': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
  'Books': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
  'Toys': 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80',
  'Deals': 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80'
};

const getRandom = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];
const getPrice = () => Math.floor(Math.random() * 20000) + 999;
const getRating = () => parseFloat((Math.random() * (5.0 - 3.5) + 3.5).toFixed(1));
const getReviews = () => Math.floor(Math.random() * 500) + 10;
const getStock = () => Math.floor(Math.random() * 100);

async function main() {
  console.log('Cleaning database...');
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  
  // Re-create Elasticsearch Index for new schema mapping
  console.log('Resetting Elasticsearch index...');
  try {
    await elasticClient.indices.delete({ index: 'products' });
  } catch (e) {
    console.log('Index did not exist, proceeding to create.');
  }

  await elasticClient.indices.create({
    index: 'products',
    body: {
      mappings: {
        properties: {
          id: { type: 'keyword' },
          title: { type: 'text' },
          description: { type: 'text' },
          price: { type: 'integer' },
          categoryId: { type: 'keyword' },
          isActive: { type: 'boolean' },
          features: { type: 'text' },
          embedding: { type: 'dense_vector', dims: 384, index: true, similarity: 'cosine' }
        }
      }
    }
  });

  console.log('Loading Transformers model...');
  const embed = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');

  console.log('Seeding categories and products...');

  for (const catName of categories) {
    const category = await prisma.category.create({
      data: { name: catName }
    });

    const categoryItems = items[catName as keyof typeof items];

    for (let i = 0; i < 10; i++) {
      const adjective = getRandom(adjectives);
      const material = getRandom(materials);
      const item = categoryItems[i]; // Use exactly 10 distinct items
      const title = `${adjective} ${material} ${item}`;
      
      const price = getPrice();
      const originalPrice = price + Math.floor(price * 0.2); // 20% markup for fake discount
      const stock = getStock();
      let badge = null;
      if (stock < 10) badge = 'Low Stock';
      else if (i % 3 === 0) badge = 'Best Seller';
      else if (i % 5 === 0) badge = 'New';
      
      const description = `This is a high-quality ${title} perfect for your everyday needs. Designed with the finest materials for durability and performance.`;
      const features = [`Made with ${material}`, 'Durable design', '1-year warranty', 'Free shipping eligible'];

      const product = await prisma.product.create({
        data: {
          title,
          sku: `SKU-${catName.substring(0,3).toUpperCase()}-${i}-${Date.now().toString().slice(-4)}`,
          description,
          price,
          originalPrice,
          stock,
          rating: getRating(),
          reviewsCount: getReviews(),
          badge,
          image: images[catName as keyof typeof images],
          features,
          categoryId: category.id,
          isActive: true
        }
      });
      
      // Index to Elasticsearch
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
    }
    console.log(`Created and indexed 10 products for ${catName}`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
