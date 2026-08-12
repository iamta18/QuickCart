import { Request, Response, NextFunction } from 'express';
import { catalogService } from './catalog.service';

export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const skip = req.query.skip ? parseInt(req.query.skip as string, 10) : 0;
    const take = req.query.take ? parseInt(req.query.take as string, 10) : 20;
    
    const products = await catalogService.getAllProducts(skip, take);
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await catalogService.getProductById(req.params.id as string);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};
