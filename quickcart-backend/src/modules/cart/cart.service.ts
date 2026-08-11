import { redis } from '../../config/redis';
import { prisma } from '../../config/db';

const CART_TTL = 86400; // 24 hours

export class CartService {
  async getCart(userId: string) {
    const cartItems = await redis.hgetall(`cart:${userId}`);
    if (!cartItems || Object.keys(cartItems).length === 0) return { items: [] };

    // Fetch product details for the cart items
    const productIds = Object.keys(cartItems);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    const items = products.map((product) => ({
      product,
      quantity: parseInt(cartItems[product.id], 10),
    }));

    return { items };
  }

  async updateCartItem(userId: string, productId: string, quantity: number) {
    if (quantity <= 0) {
      await redis.hdel(`cart:${userId}`, productId);
    } else {
      await redis.hset(`cart:${userId}`, productId, quantity.toString());
    }
    // Refresh TTL
    await redis.expire(`cart:${userId}`, CART_TTL);
    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    await redis.del(`cart:${userId}`);
  }
}

export const cartService = new CartService();
