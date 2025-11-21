import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
// @ts-ignore - xss-clean doesn't have type definitions
import xss from 'xss-clean';
import rateLimit from 'express-rate-limit';
import csrf from 'csurf';
import cookieParser from 'cookie-parser';
import { Request, Response, NextFunction } from 'express';

// @ts-ignore - xss-clean doesn't have type definitions
const xssMiddleware = xss;

// ===== HELMET - HTTP Security Headers =====
export const helmetMiddleware = helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", 'data:', 'https:'],
            connectSrc: ["'self'", 'https://images.unsplash.com', 'https://api.example.com'],
            fontSrc: ["'self'", 'https://fonts.googleapis.com'],
            objectSrc: ["'none'"],
            mediaSrc: ["'self'"],
            frameSrc: ["'none'"],
        },
    },
    crossOriginEmbedderPolicy: true,
    crossOriginOpenerPolicy: true,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    dnsPrefetchControl: { allow: false },
    frameguard: { action: 'deny' },
    hidePoweredBy: true,
    hsts: {
        maxAge: 31536000, // 1 year
        includeSubDomains: true,
        preload: true,
    },
    ieNoOpen: true,
    noSniff: true,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    xssFilter: true,
});

// ===== MongoDB SANITIZATION - NoSQL Injection Prevention =====
export const mongoSanitizeMiddleware = mongoSanitize({
    replaceWith: '_',
    onSanitize: ({ req, key }: any) => {
        console.warn(`[Security] Potential NoSQL injection detected in ${key}`);
    },
});

// ===== XSS PROTECTION =====
export const xssProtectionMiddleware = xssMiddleware();

// ===== RATE LIMITING =====
// General rate limiter (100 requests per 15 minutes)
export const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => {
        return process.env.NODE_ENV === 'test';
    },
});

// Strict rate limiter for auth endpoints (5 requests per 15 minutes)
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    skipSuccessfulRequests: true,
    message: 'Too many login/register attempts, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});

// Account creation limiter (3 requests per hour)
export const createAccountLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 3,
    message: 'Too many accounts created from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});

// ===== CSRF TOKEN PROTECTION =====
export const csrfProtection = csrf({ cookie: true });

// Middleware to generate CSRF token
export const csrfTokenMiddleware = (req: Request, res: Response, next: NextFunction) => {
    (res.locals as any).csrfToken = req.csrfToken?.() || '';
    next();
};

// Error handler for CSRF token errors
export const csrfErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err.code === 'EBADCSRFTOKEN') {
        res.status(403).json({ message: 'Invalid CSRF token' });
    } else {
        next(err);
    }
};

// ===== REQUEST VALIDATION MIDDLEWARE =====
export const validateRequestHeaders = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    // Prevent HTTP method override
    if (req.method !== req.method?.toUpperCase()) {
        return res.status(400).json({ message: 'Invalid request method' });
    }

    // Validate content-type for POST/PUT/PATCH
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        if (!req.is('application/json')) {
            return res.status(400).json({ message: 'Content-Type must be application/json' });
        }
    }

    next();
};

// ===== LOGGING MIDDLEWARE =====
export const securityLoggingMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const originalSend = res.send;

    res.send = function (data) {
        // Log suspicious patterns
        if (req.method === 'POST' || req.method === 'PUT') {
            const bodyStr = JSON.stringify(req.body);
            
            // Check for potential injection patterns
            if (
                /(<|>|script|onerror|onclick)/i.test(bodyStr) ||
                /(\$|db\.|find|update|delete)/i.test(bodyStr)
            ) {
                console.warn(`[Security Alert] Suspicious request pattern:`, {
                    method: req.method,
                    path: req.path,
                    ip: req.ip,
                    timestamp: new Date(),
                });
            }
        }

        return originalSend.call(this, data);
    };

    next();
};

// ===== SECURITY HEADERS MIDDLEWARE =====
export const securityHeadersMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    // Prevent MIME type sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    
    // Enable XSS protection
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    // Prevent clickjacking
    res.setHeader('X-Frame-Options', 'DENY');
    
    // Referrer policy
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    // Permissions policy (formerly Feature-Policy)
    res.setHeader(
        'Permissions-Policy',
        'geolocation=(), microphone=(), camera=()'
    );
    
    // Remove powered by header
    res.removeHeader('X-Powered-By');
    
    next();
};
