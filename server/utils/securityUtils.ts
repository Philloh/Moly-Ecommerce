import crypto from 'crypto';
import { Request, Response } from 'express';

// ===== INPUT VALIDATION =====
/**
 * Validates email format
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
};

/**
 * Validates password strength
 * Requirements:
 * - At least 8 characters
 * - At least 1 uppercase letter
 * - At least 1 lowercase letter
 * - At least 1 digit
 * - At least 1 special character
 */
export const isStrongPassword = (password: string): boolean => {
    if (password.length < 8) return false;
    if (!/[A-Z]/.test(password)) return false;
    if (!/[a-z]/.test(password)) return false;
    if (!/\d/.test(password)) return false;
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
    return true;
};

/**
 * Validates MongoDB ObjectId format
 */
export const isValidObjectId = (id: string): boolean => {
    return /^[0-9a-fA-F]{24}$/.test(id);
};

/**
 * Sanitizes user input to prevent XSS
 */
export const sanitizeInput = (input: any): any => {
    if (typeof input === 'string') {
        return input
            .replace(/[<>]/g, '')
            .replace(/javascript:/gi, '')
            .replace(/on\w+=/gi, '')
            .trim();
    }
    if (typeof input === 'object' && input !== null) {
        const sanitized: any = Array.isArray(input) ? [] : {};
        for (const key in input) {
            sanitized[key] = sanitizeInput(input[key]);
        }
        return sanitized;
    }
    return input;
};

// ===== DATA ENCRYPTION =====
/**
 * Encrypts sensitive data using AES-256-GCM
 */
export const encryptData = (data: string, encryptionKey: string): string => {
    const algorithm = 'aes-256-gcm';
    const iv = crypto.randomBytes(16);
    
    const cipher = crypto.createCipheriv(algorithm, Buffer.from(encryptionKey, 'hex'), iv);
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    // Return iv:authTag:encrypted
    return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`;
};

/**
 * Decrypts data encrypted with encryptData
 */
export const decryptData = (encryptedData: string, encryptionKey: string): string => {
    const algorithm = 'aes-256-gcm';
    const parts = encryptedData.split(':');
    
    if (parts.length !== 3) {
        throw new Error('Invalid encrypted data format');
    }
    
    const iv = Buffer.from(parts[0], 'hex');
    const authTag = Buffer.from(parts[1], 'hex');
    const encrypted = parts[2];
    
    const decipher = crypto.createDecipheriv(algorithm, Buffer.from(encryptionKey, 'hex'), iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
};

// ===== SECURE TOKEN GENERATION =====
/**
 * Generates a cryptographically secure random token
 */
export const generateSecureToken = (length: number = 32): string => {
    return crypto.randomBytes(length).toString('hex');
};

/**
 * Generates a hash of data using SHA-256
 */
export const hashData = (data: string): string => {
    return crypto.createHash('sha256').update(data).digest('hex');
};

// ===== AUDIT LOGGING =====
export interface AuditLog {
    timestamp: Date;
    userId?: string;
    action: string;
    resource: string;
    method: string;
    ip: string;
    status: number;
    details?: any;
}

const auditLogs: AuditLog[] = [];

/**
 * Logs security-relevant events
 */
export const logAuditEvent = (event: Omit<AuditLog, 'timestamp'>): void => {
    const log: AuditLog = {
        ...event,
        timestamp: new Date(),
    };
    
    auditLogs.push(log);
    console.log('[Audit]', JSON.stringify(log));
    
    // In production, send to logging service (e.g., ELK stack, Datadog, etc.)
};

/**
 * Retrieves audit logs (typically for admin panel)
 */
export const getAuditLogs = (filter?: Partial<AuditLog>): AuditLog[] => {
    if (!filter) return auditLogs;
    
    return auditLogs.filter(log => {
        for (const key in filter) {
            if (log[key as keyof AuditLog] !== filter[key as keyof AuditLog]) {
                return false;
            }
        }
        return true;
    });
};

// ===== RATE LIMIT KEY GENERATION =====
/**
 * Generates a rate limit key for IP-based limiting
 */
export const getRateLimitKey = (req: Request): string => {
    return req.ip || 'unknown';
};

// ===== CORS CONFIGURATION =====
export const getCorsOptions = () => ({
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000', 'http://localhost:3003'],
    credentials: true,
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
});

// ===== SECURITY RESPONSE HANDLER =====
/**
 * Sends a secure error response without leaking information
 */
export const sendSecureErrorResponse = (
    res: Response,
    status: number,
    message: string,
    isDevelopment: boolean = false
): Response => {
    const response: any = {
        success: false,
        message: message,
    };
    
    // Only include stack trace in development
    if (isDevelopment && process.env.NODE_ENV === 'development') {
        response.stack = new Error().stack;
    }
    
    return res.status(status).json(response);
};
