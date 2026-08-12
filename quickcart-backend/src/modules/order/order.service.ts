import { prisma } from '../../config/db';
import { cartService } from '../cart/cart.service';
import { stripe } from '../../config/stripe';
import { redis } from '../../config/redis';

export class OrderService {
  async checkout(userId: string, frontendItems: any[], frontendTotalAmount: number, customerDetails: any) {
    if (!frontendItems || frontendItems.length === 0) {
      throw new Error('Cart is empty');
    }

    // 1. Validate items and quantities
    for (const item of frontendItems) {
      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new Error(`Invalid quantity for product ${item.title || item.id}`);
      }
    }

    const stockUpdates: { productId: string, newStock: number }[] = [];
    let calculatedSubtotal = 0;
    
    // We will collect items to create for the order
    const orderItemsToCreate: any[] = [];

    const order = await prisma.$transaction(async (tx) => {
      // 2. Verify stock, decrement securely, and calculate total cost
      for (const item of frontendItems) {
        const product = await tx.product.findUnique({
          where: { id: item.id },
        });

        if (!product) {
          throw new Error(`Product not found: ${item.id}`);
        }
        
        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product ${product.title}`);
        }

        // Atomically update stock to prevent race conditions
        const updatedProduct = await tx.product.updateMany({
          where: { 
            id: product.id,
            stock: { gte: item.quantity }
          },
          data: { stock: { decrement: item.quantity } },
        });
        
        if (updatedProduct.count === 0) {
           throw new Error(`Concurrency error: Insufficient stock for ${product.title}`);
        }

        const currentStock = product.stock - item.quantity;
        stockUpdates.push({ productId: product.id, newStock: currentStock });
        
        // Use database price, NEVER frontend price
        calculatedSubtotal += (product.price * item.quantity);
        
        orderItemsToCreate.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.price,
        });
      }

      // 3. Calculate Final Total (Mirroring Frontend Logic)
      const tax = calculatedSubtotal * 0.08;
      const shipping = (calculatedSubtotal >= 1000 || calculatedSubtotal === 0) ? 0 : 12;
      const calculatedTotal = Math.round(calculatedSubtotal + tax + shipping);

      // 4. Create the Order
      const newOrder = await tx.order.create({
        data: {
          userId,
          totalAmount: calculatedTotal,
          status: 'PENDING',
          shippingAddress: customerDetails?.shippingAddress || null,
          customerName: customerDetails?.customerName || null,
          customerEmail: customerDetails?.customerEmail || null,
          items: {
            create: orderItemsToCreate,
          },
        },
      });

      return { newOrder, calculatedTotal };
    });

    const newOrder = order.newOrder;
    const totalAmount = order.calculatedTotal;

    // Broadcast inventory updates AFTER successful transaction
    for (const update of stockUpdates) {
      await redis.publish('inventory:update', JSON.stringify(update));
    }

    // 3. Create Stripe Payment Intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency: 'usd',
      metadata: {
        orderId: newOrder.id,
        userId: userId,
      },
    });

    // 4. Update order with Payment Intent ID
    await prisma.order.update({
      where: { id: newOrder.id },
      data: { stripePiId: paymentIntent.id },
    });

    return {
      orderId: newOrder.id,
      clientSecret: paymentIntent.client_secret,
    };
  }

  async getOrder(userId: string, orderId: string) {
    return prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: { include: { product: true } } },
    });
  }

  async getOrders(userId: string) {
    return prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}

export const orderService = new OrderService();
