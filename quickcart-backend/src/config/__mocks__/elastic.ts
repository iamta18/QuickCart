export const elasticClient = {
  indices: {
    exists: jest.fn(),
    create: jest.fn(),
  },
  index: jest.fn(),
  delete: jest.fn(),
  search: jest.fn(),
};

export const initElasticsearch = jest.fn();
