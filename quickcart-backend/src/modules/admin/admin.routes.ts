import { Router } from 'express';
import { createCategory, createProduct, updateProduct, deleteProduct } from './admin.controller';
import { requireAuth } from '../../middlewares/auth';
import { requireAdmin } from '../../middlewares/rbac';
import { validateRequest } from '../../middlewares/validateSchema';
import { z } from 'zod';

const router = Router();

const createCategorySchema = z.object({
  body: z.object({
    name: z.string(),
    parentId: z.string().optional(),
  }),
});

const createProductSchema = z.object({
  body: z.object({
    title: z.string(),
    sku: z.string(),
    description: z.string().optional(),
    price: z.number().int().positive(),
    stock: z.number().int().nonnegative(),
    categoryId: z.string(),
    image: z.string().optional(),
    features: z.array(z.string()).optional(),
    isActive: z.boolean().optional(),
    badge: z.string().optional(),
  }),
});

const updateProductSchema = z.object({
  params: z.object({ id: z.string() }),
  body: z.object({
    title: z.string().optional(),
    sku: z.string().optional(),
    description: z.string().optional(),
    price: z.number().int().positive().optional(),
    stock: z.number().int().nonnegative().optional(),
    isActive: z.boolean().optional(),
    categoryId: z.string().optional(),
    image: z.string().optional(),
    features: z.array(z.string()).optional(),
    badge: z.string().optional(),
  }),
});

const deleteProductSchema = z.object({
  params: z.object({ id: z.string() }),
});

router.use(requireAuth, requireAdmin);

router.post('/categories', validateRequest(createCategorySchema), createCategory);
router.post('/products', validateRequest(createProductSchema), createProduct);
router.put('/products/:id', validateRequest(updateProductSchema), updateProduct);
router.delete('/products/:id', validateRequest(deleteProductSchema), deleteProduct);

export default router;
