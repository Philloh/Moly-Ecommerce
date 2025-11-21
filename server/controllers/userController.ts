import { Request, Response } from 'express';
import User from '../models/User';
import generateToken from '../utils/generateToken';
import bcrypt from 'bcryptjs';
import { isValidEmail, isStrongPassword, logAuditEvent, sanitizeInput } from '../utils/securityUtils';

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // Input validation
        if (!email || !password) {
            logAuditEvent({
                action: 'LOGIN_INVALID_INPUT',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 400,
            });
            return res.status(400).json({ message: 'Email and password are required' });
        }

        if (!isValidEmail(email)) {
            logAuditEvent({
                action: 'LOGIN_INVALID_EMAIL',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 400,
            });
            return res.status(400).json({ message: 'Invalid email format' });
        }

        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.password))) {
            logAuditEvent({
                userId: user._id.toString(),
                action: 'USER_LOGIN_SUCCESS',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 200,
            });

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token: generateToken(user._id.toString()),
            });
        } else {
            logAuditEvent({
                action: 'USER_LOGIN_FAILED',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 401,
            });

            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('[Login Error]', error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = async (req: Request, res: Response) => {
    try {
        let { name, email, password } = req.body;

        // Input sanitization
        name = sanitizeInput(name);
        email = sanitizeInput(email);

        // Input validation
        if (!name || !email || !password) {
            logAuditEvent({
                action: 'REGISTER_MISSING_FIELDS',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 400,
            });
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (name.length < 2 || name.length > 100) {
            return res.status(400).json({ message: 'Name must be between 2 and 100 characters' });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        if (!isStrongPassword(password)) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters with uppercase, lowercase, number, and special character',
            });
        }

        const userExists = await User.findOne({ email });

        if (userExists) {
            logAuditEvent({
                action: 'REGISTER_USER_EXISTS',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 400,
                details: { email },
            });
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(12); // Increased salt rounds for better security
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        if (user) {
            logAuditEvent({
                userId: user._id.toString(),
                action: 'USER_REGISTERED',
                resource: 'User',
                method: 'POST',
                ip: req.ip || 'unknown',
                status: 201,
            });

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                token: generateToken(user._id.toString()),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('[Registration Error]', error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};

export { authUser, registerUser };
