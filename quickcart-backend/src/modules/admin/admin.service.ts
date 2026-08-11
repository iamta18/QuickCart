import { prisma } from '../../config/db';
import { elasticSyncQueue } from '../../config/queue';

export class AdminService {
  async createCategory(data: { name: string; parentId?: string }) {
    return prisma.category.create({ data });
  }

  async createProduct(data: { name: string; description: string; price: number; stock: number; categoryId: string }) {
    const product = await prisma.product.create({
      data,
      include: { category: true },
    });

    // Dispatch job to sync with Elasticsearch
    await elasticSyncQueue.add('syncProduct', { productId: product.id });

    return product;
  }

  async updateProduct(id: string, data: { name?: string; description?: string; price?: number; stock?: number; isActive?: boolean; categoryId?: string }) {
    const product = await prisma.product.update({
      where: { id },
      data,
    });

    // Dispatch job to sync with Elasticsearch
    await elasticSyncQueue.add('syncProduct', { productId: product.id });

    return product;
  }
}

export const adminService = new AdminService();
