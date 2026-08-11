import { Router } from 'express';
import { getCart, updateCartItem, clearCart } from './cart.controller';
import { requireAuth } from '../../middlewares/auth';
import { validateRequest } from '../../middlewares/validateSchema';
import { z } from 'zod';

const router = Router();

const updateCartSchema = z.object({
  body: z.object({
    productId: z.string(),
    quantity: z.number().int().nonnegative(),
  }),
});

router.use(requireAuth);

router.get('/', getCart);
router.post('/item', validateRequest(updateCartSchema), updateCartItem);
router.delete('/', clearCart);

export default router;
