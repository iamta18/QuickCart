import { Request, Response, NextFunction } from 'express';
import { paymentService } from './payment.service';

export const stripeWebhook = async (req: Request, res: Response, next: NextFunction) => {
  const signature = req.headers['stripe-signature'] as string;
  
  if (!signature) {
    return res.status(400).send('Missing Stripe signature');
  }

  try {
    const result = await paymentService.handleStripeWebhook(req.body, signature);
    res.json(result);
  } catch (error: any) {
    if (error.message.startsWith('Webhook Error')) {
      return res.status(400).send(error.message);
    }
    next(error);
  }
};
