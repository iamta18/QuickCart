import { Router } from 'express';
import { checkout, getOrder } from './order.controller';
import { requireAuth } from '../../middlewares/auth';

const router = Router();

router.use(requireAuth);

router.post('/checkout', checkout);
router.get('/:id', getOrder);

export default router;
