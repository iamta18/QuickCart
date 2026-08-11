import { Router, raw } from 'express';
import { stripeWebhook } from './payment.controller';

const router = Router();

// Stripe needs the raw body to verify signatures
router.post('/webhook', raw({ type: 'application/json' }), stripeWebhook);

export default router;
