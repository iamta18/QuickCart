import { orderService } from './order.service';
import { cartService } from '../cart/cart.service';
import { prisma } from '../../config/db';
import { stripe } from '../../config/stripe';
import { mockReset } from 'jest-mock-extended';

const prismaMock = prisma as any;

jest.mock('../../config/db');
jest.mock('../../config/stripe');
jest.mock('../cart/cart.service');

describe('OrderService', () => {
  beforeEach(() => {
    mockReset(prismaMock);
    jest.clearAllMocks();
  });

  describe('checkout', () => {
    it('should throw an error if cart is empty', async () => {
      (cartService.getCart as jest.Mock).mockResolvedValue({ items: [] });

      await expect(orderService.checkout('user1')).rejects.toThrow('Cart is empty');
    });

    it('should successfully checkout and create a payment intent', async () => {
      const mockProduct = {
        id: 'prod1',
        name: 'Test Product',
        description: 'Test',
        price: 1000,
        stock: 10,
        isActive: true,
        categoryId: 'cat1',
      };

      (cartService.getCart as jest.Mock).mockResolvedValue({
        items: [
          { product: mockProduct, quantity: 2 }
        ]
      });

      // Mock Prisma transaction
      prismaMock.$transaction.mockImplementation(async (cb: any) => {
        const tx = {
          product: {
            findUnique: jest.fn().mockResolvedValue(mockProduct),
            update: jest.fn(),
          },
          order: {
            create: jest.fn().mockResolvedValue({ id: 'order1' }),
          }
        };
        return cb(tx as any);
      });

      (stripe.paymentIntents.create as jest.Mock).mockResolvedValue({
        id: 'pi_123',
        client_secret: 'secret_123',
      });

      const result = await orderService.checkout('user1');

      expect(result).toEqual({
        orderId: 'order1',
        clientSecret: 'secret_123',
      });

      expect(stripe.paymentIntents.create).toHaveBeenCalledWith({
        amount: 2000, // 2 * 1000
        currency: 'usd',
        metadata: {
          orderId: 'order1',
          userId: 'user1',
        },
      });

      expect(prismaMock.order.update).toHaveBeenCalledWith({
        where: { id: 'order1' },
        data: { stripePiId: 'pi_123' },
      });

      expect(cartService.clearCart).toHaveBeenCalledWith('user1');
    });
  });
});
