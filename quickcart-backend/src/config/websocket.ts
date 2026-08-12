import { Server } from 'ws';
import { Server as HttpServer } from 'http';
import { logger } from './logger';
import Redis from 'ioredis';
import { env } from './env';

export const initWebSocket = (server: HttpServer) => {
  const wss = new Server({ server });

  // Create a dedicated Redis connection for subscribing
  const subscriber = new Redis(env.REDIS_URL);

  wss.on('connection', (ws) => {
    logger.info('WebSocket client connected');

    ws.on('close', () => {
      logger.info('WebSocket client disconnected');
    });
  });

  // Subscribe to inventory updates
  subscriber.subscribe('inventory:update', (err) => {
    if (err) {
      logger.error(err, 'Failed to subscribe to Redis channel');
    } else {
      logger.info('Subscribed to Redis channel: inventory:update');
    }
  });

  subscriber.on('message', (channel, message) => {
    if (channel === 'inventory:update') {
      // Broadcast to all connected WebSocket clients
      wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
          client.send(message);
        }
      });
    }
  });
};
