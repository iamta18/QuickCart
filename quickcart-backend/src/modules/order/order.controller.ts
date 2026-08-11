import { Response, NextFunction } from 'express';
import { orderService } from './order.service';
import { AuthRequest } from '../../middlewares/auth';

export const checkout = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await orderService.checkout(req.user!.id);
    res.status(201).json(result);
  } catch (error: any) {
    if (error.message.includes('Insufficient stock') || error.message.includes('Cart is empty')) {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
};

export const getOrder = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const order = await orderService.getOrder(req.user!.id, req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};
