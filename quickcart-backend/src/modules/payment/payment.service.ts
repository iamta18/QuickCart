import { stripe } from '../../config/stripe';
import { prisma } from '../../config/db';
import { emailQueue } from '../../config/queue';
import { logger } from '../../config/logger';

export class PaymentService {
  async handleStripeWebhook(payload: string, signature: string) {
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      throw new Error(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as any;
      const orderId = paymentIntent.metadata.orderId;

      if (orderId) {
        // Idempotency check + Update
        const order = await prisma.$transaction(async (tx) => {
          const existingOrder = await tx.order.findUnique({
            where: { id: orderId },
            include: { user: true },
          });

          if (!existingOrder) {
            logger.warn(`Order ${orderId} not found for successful payment intent`);
            return null;
          }

          if (existingOrder.status === 'PAID') {
            logger.info(`Order ${orderId} is already marked as PAID`);
            return null;
          }

          return tx.order.update({
            where: { id: orderId },
            data: { status: 'PAID' },
            include: { user: true },
          });
        });

        if (order) {
          logger.info(`Order ${order.id} marked as PAID. Triggering email...`);
          await emailQueue.add('sendOrderConfirmation', {
            orderId: order.id,
            email: order.user.email,
            total: order.totalAmount,
          });
        }
      }
    }

    return { received: true };
  }
}

export const paymentService = new PaymentService();
