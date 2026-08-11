export const redis = {
  get: jest.fn(),
  setex: jest.fn(),
  hgetall: jest.fn(),
  hset: jest.fn(),
  hdel: jest.fn(),
  expire: jest.fn(),
  del: jest.fn(),
  on: jest.fn(),
};
