import { Request, Response, NextFunction } from 'express';
import { cartService } from './cart.service';
import { AuthRequest } from '../../middlewares/auth';

export const getCart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const cart = await cartService.getCart(req.user!.id);
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { productId, quantity } = req.body;
    const cart = await cartService.updateCartItem(req.user!.id, productId, quantity);
    res.json(cart);
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await cartService.clearCart(req.user!.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
