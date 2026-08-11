import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { logger } from './config/logger';
import { errorHandler } from './middlewares/errorHandler';
import { initElasticsearch } from './config/elastic';

import adminRoutes from './modules/admin/admin.routes';
import catalogRoutes from './modules/catalog/catalog.routes';
import cartRoutes from './modules/cart/cart.routes';
import orderRoutes from './modules/order/order.routes';
import searchRoutes from './modules/search/search.routes';
import paymentRoutes from './modules/payment/payment.routes';

const app = express();

// Middleware
app.use(cors());

// Payment routes need raw body, so we mount it before global express.json()
app.use('/api/payment', paymentRoutes);

// Parse JSON bodies for rest of routes
app.use(express.json());

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/search', searchRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global Error Handler
app.use(errorHandler);

const startServer = async () => {
  try {
    await initElasticsearch();
    
    app.listen(env.PORT, () => {
      logger.info(`🚀 Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error(error, 'Failed to start server');
    process.exit(1);
  }
};

startServer();
