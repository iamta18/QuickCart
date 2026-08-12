import { Router } from 'express';
import { checkout, getOrder, getOrders } from './order.controller';
import { requireAuth } from '../../middlewares/auth';

const router = Router();

router.use(requireAuth);

router.post('/checkout', checkout);
router.get('/', getOrders);
router.get('/:id', getOrder);

export default router;
