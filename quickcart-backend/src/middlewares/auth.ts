import { Request, Response, NextFunction } from 'express';
import { firebaseAdmin } from '../config/firebase';
import { prisma } from '../config/db';
import { logger } from '../config/logger';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    let uid = '';
    
    // Allow development bypass token for frontend connectivity testing
    if (process.env.NODE_ENV !== 'production' && token === 'DEV_MOCK_TOKEN') {
      uid = 'mock-user-id';
      await prisma.user.upsert({
        where: { id: uid },
        update: { role: 'ADMIN' },
        create: {
          id: uid,
          email: 'admin@quickcart.local',
          role: 'ADMIN',
        }
      });
    } else {
      const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
      uid = decodedToken.uid;
    }

    const dbUser = await prisma.user.findUnique({ where: { id: uid } });
    
    if (!dbUser) {
       return res.status(401).json({ error: 'Unauthorized: User not found in database' });
    }

    req.user = {
      id: dbUser.id,
      email: dbUser.email,
      role: dbUser.role,
    };
    next();
  } catch (error) {
    logger.error(error, 'Auth verification failed');
    return res.status(403).json({ error: 'Forbidden: Invalid token' });
  }
};
