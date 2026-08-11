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
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email;

    if (!email) {
      return res.status(401).json({ error: 'Email required in token' });
    }

    let user = await prisma.user.findUnique({
      where: { id: firebaseUid },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          id: firebaseUid,
          email,
          role: 'USER',
        },
      });
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    logger.error(error, 'Auth Middleware Error');
    return res.status(401).json({ error: 'Invalid token' });
  }
};
