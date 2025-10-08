import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError, errorMessages } from '../utils/errors';

export interface AuthRequest extends Request {
  userId?: string;
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Ensure proper content type for responses
    res.setHeader('Content-Type', 'application/json');

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new AppError(errorMessages.auth.unauthorized, 401);
    }

    const token = authHeader.split(' ')[1];    
    if (!token) {
      throw new AppError(errorMessages.auth.unauthorized, 401);
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
      req.userId = decoded.userId;
      next();
    } catch (jwtError) {
      throw new AppError(errorMessages.auth.invalidToken, 401);
    }
  } catch (error) {
    const { message, statusCode } = error instanceof AppError 
      ? { message: error.message, statusCode: error.statusCode }
      : { message: errorMessages.server.internalError, statusCode: 500 };
      
    console.error('Auth middleware error:', error);
    res.status(statusCode).json({ error: message });
  }
};
