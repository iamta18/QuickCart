import { prisma } from '../../config/db';
import { redis } from '../../config/redis';

export class CatalogService {
  async getAllProducts(skip: number = 0, take: number = 20) {
    return prisma.product.findMany({
      where: { isActive: true },
      skip,
      take,
      include: { category: true },
    });
  }

  async getProductById(id: string) {
    const cacheKey = `product:${id}`;
    
    // Try to get from Redis cache
    const cachedProduct = await redis.get(cacheKey);
    if (cachedProduct) {
      return JSON.parse(cachedProduct);
    }

    // Fetch from DB
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });

    if (product && product.isActive) {
      // Cache in Redis for 1 hour (3600 seconds)
      await redis.setex(cacheKey, 3600, JSON.stringify(product));
      return product;
    }

    return null;
  }
}

export const catalogService = new CatalogService();
