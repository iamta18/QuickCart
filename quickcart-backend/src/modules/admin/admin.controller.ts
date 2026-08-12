import { Request, Response, NextFunction } from 'express';
import { adminService } from './admin.service';
import { prisma } from '../../config/db';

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
    const { title, sku, description, price, stock, categoryId, image, features, isActive, badge } = req.body;
    
    if (!title || !sku || price === undefined || stock === undefined || !categoryId) {
       return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const safeData = {
      title: String(title),
      sku: String(sku),
      description: String(description || ''),
      price: parseInt(price, 10),
      stock: parseInt(stock, 10),
      image: String(image || 'https://via.placeholder.com/150'),
      features: Array.isArray(features) ? features : [],
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      badge: badge ? String(badge) : null
    };
    
    // The frontend sends category name as categoryId (e.g. "Electronics"). 
    // We must resolve this to a real Category UUID in the DB.
    const categoryName = String(categoryId);
    let dbCategory = await prisma.category.findFirst({
      where: { name: categoryName }
    });
    
    if (!dbCategory) {
      dbCategory = await prisma.category.create({
        data: { name: categoryName }
      });
    }
    
    const finalData = {
      ...safeData,
      categoryId: dbCategory.id
    };

    const product = await adminService.createProduct(finalData);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    
    // Basic santization for updates
    const safeData: any = {};
    const { title, sku, description, price, stock, categoryId, image, features, isActive, badge } = req.body;
    
    if (title !== undefined) safeData.title = String(title);
    if (sku !== undefined) safeData.sku = String(sku);
    if (description !== undefined) safeData.description = String(description);
    if (price !== undefined) safeData.price = parseInt(price, 10);
    if (stock !== undefined) safeData.stock = parseInt(stock, 10);
    if (image !== undefined) safeData.image = String(image);
    if (features !== undefined) safeData.features = Array.isArray(features) ? features : [];
    if (isActive !== undefined) safeData.isActive = Boolean(isActive);
    if (badge !== undefined) safeData.badge = badge ? String(badge) : null;

    if (categoryId !== undefined) {
      const categoryName = String(categoryId);
      let dbCategory = await prisma.category.findFirst({
        where: { name: categoryName }
      });
      if (!dbCategory) {
        dbCategory = await prisma.category.create({
          data: { name: categoryName }
        });
      }
      safeData.categoryId = dbCategory.id;
    }

    const product = await adminService.updateProduct(id as string, safeData);
    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await adminService.deleteProduct(id as string);
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};
