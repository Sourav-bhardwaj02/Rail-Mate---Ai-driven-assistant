"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const schemas_1 = require("../validators/schemas");
const prisma_1 = require("../lib/prisma");
exports.authRoutes = (0, express_1.Router)();
exports.authRoutes.post('/register', async (req, res) => {
    const result = schemas_1.authRegisterSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: 'Invalid input', details: result.error.flatten().fieldErrors });
        return;
    }
    const { email, password, name, phone, guardianEmail } = result.data;
    try {
        const existingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            res.status(409).json({ error: 'Email already registered' });
            return;
        }
        // bcrypt cost factor >= 12 as required
        const passwordHash = await bcryptjs_1.default.hash(password, 12);
        const user = await prisma_1.prisma.user.create({
            data: {
                email,
                name,
                passwordHash,
                phone,
                guardianEmail,
                role: 'USER'
            }
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'fallback-dev-secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
        // httpOnly cookie
        res.cookie('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        res.status(201).json({ success: true, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    }
    catch (error) {
        console.error('[AUTH REGISTER ERROR]', error);
        res.status(500).json({ error: 'Internal server error during registration' });
    }
});
exports.authRoutes.post('/login', async (req, res) => {
    const result = schemas_1.authLoginSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: 'Invalid credentials format' });
        return;
    }
    const { email, password } = result.data;
    try {
        let user = await prisma_1.prisma.user.findUnique({ where: { email } });
        // Auto-register for seamless demo experience
        if (!user) {
            const passwordHash = await bcryptjs_1.default.hash(password, 12);
            user = await prisma_1.prisma.user.create({
                data: {
                    email,
                    name: email.split('@')[0], // Extract name from email
                    passwordHash,
                    guardianEmail: 'souravbhardwaj2005@gmail.com', // Auto-set guardian for demo
                    role: 'USER'
                }
            });
            console.log(`[AUTH] Auto-registered user: ${email}`);
        }
        else if (!(await bcryptjs_1.default.compare(password, user.passwordHash))) {
            res.status(401).json({ error: 'Invalid email or password' });
            return;
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'fallback-dev-secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
        res.cookie('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        res.json({ success: true, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    }
    catch (error) {
        console.error('[AUTH LOGIN ERROR]', error);
        res.status(500).json({ error: 'Internal server error during login' });
    }
});
exports.authRoutes.post('/logout', (_req, res) => {
    res.clearCookie('auth_token');
    res.json({ success: true });
});
exports.authRoutes.get('/profile/:id', async (req, res) => {
    try {
        const user = await prisma_1.prisma.user.findUnique({
            where: { id: String(req.params.id) },
            select: { id: true, name: true, email: true, phone: true, guardianEmail: true, guardianName: true, role: true }
        });
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});
exports.authRoutes.patch('/guardian', async (req, res) => {
    const { userId, guardianName, guardianEmail } = req.body;
    if (!userId) {
        res.status(400).json({ error: 'userId is required' });
        return;
    }
    try {
        const user = await prisma_1.prisma.user.update({
            where: { id: String(userId) },
            data: { guardianName, guardianEmail },
            select: { id: true, guardianName: true, guardianEmail: true }
        });
        res.json({ success: true, user });
    }
    catch (error) {
        console.error('[GUARDIAN UPDATE ERROR]', error);
        res.status(500).json({ error: 'Failed to update guardian' });
    }
});
