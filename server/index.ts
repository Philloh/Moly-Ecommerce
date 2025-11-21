import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import userRoutes from './routes/userRoutes.ts';
import productRoutes from './routes/productRoutes.ts';
import gdprRoutes from './routes/gdprRoutes.ts';
import {
    helmetMiddleware,
    mongoSanitizeMiddleware,
    xssProtectionMiddleware,
    generalLimiter,
    securityHeadersMiddleware,
    securityLoggingMiddleware,
    validateRequestHeaders,
} from './middleware/securityMiddleware.ts';
import { getCorsOptions } from './utils/securityUtils.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ===== SECURITY MIDDLEWARE (Applied globally) =====

// 1. Helmet - HTTP Security Headers
app.use(helmetMiddleware);

// 2. Security Headers
app.use(securityHeadersMiddleware);

// 3. CORS with security options
app.use(cors(getCorsOptions()));

// 4. Cookie Parser (for CSRF tokens and cookies)
app.use(cookieParser());

// 5. Body parsing with size limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ limit: '10kb', extended: true }));

// 6. MongoDB Sanitization - NoSQL Injection Prevention
app.use(mongoSanitizeMiddleware);

// 7. XSS Protection
app.use(xssProtectionMiddleware);

// 8. Request validation
app.use(validateRequestHeaders);

// 9. Rate limiting
app.use(generalLimiter);

// 10. Security logging
app.use(securityLoggingMiddleware);

// ===== DATABASE CONNECTION =====
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/moly');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error instanceof Error ? error.message : error}`);
        process.exit(1);
    }
};

// ===== API ROUTES =====
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/gdpr', gdprRoutes);

app.get('/', (req, res) => {
    res.send('Moly API is running...');
});

// ===== ERROR HANDLING MIDDLEWARE =====
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('[Error]', err);

    // Sanitize error responses
    const isDevelopment = process.env.NODE_ENV === 'development';
    
    const response: any = {
        success: false,
        message: err.message || 'Internal Server Error',
    };

    if (isDevelopment) {
        response.stack = err.stack;
    }

    res.status(err.status || 500).json(response);
});

// ===== START SERVER =====
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
});
