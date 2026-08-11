import { Request, Response, NextFunction } from 'express';
import { adminService } from './admin.service';

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await adminService.createCategory(req.body);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await adminService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const product = await adminService.updateProduct(id, req.body);
    res.json(product);
  } catch (error) {
    next(error);
  }
};
