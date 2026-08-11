import { Request, Response, NextFunction } from 'express';
import { searchService } from './search.service';

export const searchProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { q, categoryId, minPrice, maxPrice } = req.query;

    if (!q || typeof q !== 'string') {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }

    const results = await searchService.searchProducts(
      q,
      categoryId as string,
      minPrice ? parseInt(minPrice as string, 10) : undefined,
      maxPrice ? parseInt(maxPrice as string, 10) : undefined
    );

    res.json(results);
  } catch (error) {
    next(error);
  }
};
