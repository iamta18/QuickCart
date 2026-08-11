import { cartService } from './cart.service';
import { redis } from '../../config/redis';
import { prisma } from '../../config/db';
import { mockReset } from 'jest-mock-extended';

const prismaMock = prisma as any;

jest.mock('../../config/redis');
jest.mock('../../config/db');

describe('CartService', () => {
  beforeEach(() => {
    mockReset(prismaMock);
    jest.clearAllMocks();
  });

  describe('getCart', () => {
    it('should return empty items if cart is empty in redis', async () => {
      (redis.hgetall as jest.Mock).mockResolvedValue({});
      
      const cart = await cartService.getCart('user1');
      expect(cart).toEqual({ items: [] });
      expect(redis.hgetall).toHaveBeenCalledWith('cart:user1');
    });

    it('should return populated items if cart exists', async () => {
      (redis.hgetall as jest.Mock).mockResolvedValue({
        'prod1': '2',
      });
      
      const mockProduct = {
        id: 'prod1',
        name: 'Test Product',
        description: 'Test',
        price: 1000,
        stock: 10,
        isActive: true,
        categoryId: 'cat1',
      };

      prismaMock.product.findMany.mockResolvedValue([mockProduct]);

      const cart = await cartService.getCart('user1');
      
      expect(cart).toEqual({
        items: [
          {
            product: mockProduct,
            quantity: 2,
          }
        ]
      });
      expect(prismaMock.product.findMany).toHaveBeenCalledWith({
        where: { id: { in: ['prod1'] } }
      });
    });
  });

  describe('updateCartItem', () => {
    it('should add item and refresh TTL', async () => {
      (redis.hset as jest.Mock).mockResolvedValue(1);
      (redis.hgetall as jest.Mock).mockResolvedValue({ 'prod1': '1' });
      prismaMock.product.findMany.mockResolvedValue([]);

      await cartService.updateCartItem('user1', 'prod1', 1);

      expect(redis.hset).toHaveBeenCalledWith('cart:user1', 'prod1', '1');
      expect(redis.expire).toHaveBeenCalledWith('cart:user1', 86400);
    });

    it('should remove item if quantity is <= 0', async () => {
      (redis.hdel as jest.Mock).mockResolvedValue(1);
      (redis.hgetall as jest.Mock).mockResolvedValue({});

      await cartService.updateCartItem('user1', 'prod1', 0);

      expect(redis.hdel).toHaveBeenCalledWith('cart:user1', 'prod1');
    });
  });
});
