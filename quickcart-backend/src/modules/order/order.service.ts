import { prisma } from '../../config/db';
import { cartService } from '../cart/cart.service';
import { stripe } from '../../config/stripe';

export class OrderService {
  async checkout(userId: string) {
    const cart = await cartService.getCart(userId);
    
    if (cart.items.length === 0) {
      throw new Error('Cart is empty');
    }

    let totalAmount = 0;
    for (const item of cart.items) {
      totalAmount += item.product.price * item.quantity;
    }

    const order = await prisma.$transaction(async (tx) => {
      // 1. Verify stock and decrement
      for (const item of cart.items) {
        const product = await tx.product.findUnique({
          where: { id: item.product.id },
        });

        if (!product || product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product ${item.product.name}`);
        }

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // 2. Create the Order
      const newOrder = await tx.order.create({
        data: {
          userId,
          totalAmount,
          status: 'PENDING',
          items: {
            create: cart.items.map((item) => ({
              productId: item.product.id,
              quantity: item.quantity,
              unitPrice: item.product.price,
            })),
          },
        },
      });

      return newOrder;
    });

    // 3. Create Stripe Payment Intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency: 'usd',
      metadata: {
        orderId: order.id,
        userId: userId,
      },
    });

    // 4. Update order with Payment Intent ID
    await prisma.order.update({
      where: { id: order.id },
      data: { stripePiId: paymentIntent.id },
    });

    // 5. Clear the user's cart
    await cartService.clearCart(userId);

    return {
      orderId: order.id,
      clientSecret: paymentIntent.client_secret,
    };
  }

  async getOrder(userId: string, orderId: string) {
    return prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: { include: { product: true } } },
    });
  }
}

export const orderService = new OrderService();
