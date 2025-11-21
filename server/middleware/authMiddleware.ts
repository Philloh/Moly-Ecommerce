import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import { logAuditEvent } from '../utils/securityUtils';

interface AuthRequest extends Request {
    user?: any;
}

const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret');

            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({ message: 'User not found' });
            }

            // Log successful authentication
            logAuditEvent({
                userId: decoded.id,
                action: 'AUTHENTICATION_SUCCESS',
                resource: 'Auth',
                method: 'GET',
                ip: req.ip || 'unknown',
                status: 200,
            });

            next();
        } catch (error) {
            console.error('[Auth Error]', error);
            
            // Log failed authentication attempt
            logAuditEvent({
                action: 'AUTHENTICATION_FAILED',
                resource: 'Auth',
                method: 'GET',
                ip: req.ip || 'unknown',
                status: 401,
                details: { error: error instanceof Error ? error.message : 'Invalid token' },
            });

            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        logAuditEvent({
            action: 'AUTHENTICATION_MISSING',
            resource: 'Auth',
            method: 'GET',
            ip: req.ip || 'unknown',
            status: 401,
        });

        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user && req.user.isAdmin) {
        logAuditEvent({
            userId: req.user._id,
            action: 'ADMIN_ACCESS_GRANTED',
            resource: req.path,
            method: req.method,
            ip: req.ip || 'unknown',
            status: 200,
        });
        next();
    } else {
        logAuditEvent({
            userId: req.user?._id,
            action: 'ADMIN_ACCESS_DENIED',
            resource: req.path,
            method: req.method,
            ip: req.ip || 'unknown',
            status: 403,
        });

        res.status(403).json({ message: 'Not authorized as an admin' });
    }
};

export { protect, admin };
