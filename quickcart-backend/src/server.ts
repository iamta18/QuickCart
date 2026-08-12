import express from 'express';
import path from 'path';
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
import uploadRoutes from './modules/admin/upload.routes';

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Payment routes need raw body, so we mount it before global express.json()
app.use('/api/payment', paymentRoutes);

// Parse JSON bodies for rest of routes
app.use(express.json());

// Serve static files from the public directory
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/admin/upload', uploadRoutes);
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

import http from 'http';
import { initWebSocket } from './config/websocket';

const startServer = async () => {
  try {
    await initElasticsearch();
    
    const server = http.createServer(app);
    initWebSocket(server);
    
    server.listen(env.PORT, () => {
      logger.info(`🚀 Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error(error, 'Failed to start server');
    process.exit(1);
  }
};

startServer();
