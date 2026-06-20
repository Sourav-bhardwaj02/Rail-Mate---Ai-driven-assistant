"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRegisterSchema = exports.authLoginSchema = exports.sosAlertSchema = exports.routePlanSchema = void 0;
const zod_1 = require("zod");
exports.routePlanSchema = zod_1.z.object({
    from: zod_1.z.string().min(2).max(100).trim(),
    to: zod_1.z.string().min(2).max(100).trim(),
    date: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    passengers: zod_1.z.number().int().min(1).max(6).optional().default(1),
    travelClass: zod_1.z.enum(['SL', '3A', '2A', '1A', 'CC', 'EC', '2S']).optional().default('3A'),
});
exports.sosAlertSchema = zod_1.z.object({
    type: zod_1.z.enum(['MEDICAL', 'WOMEN_SAFETY', 'SECURITY', 'LOST_PASSENGER']),
    location: zod_1.z.string().min(1).max(200).trim(),
    lat: zod_1.z.number().min(-90).max(90).optional(),
    lng: zod_1.z.number().min(-180).max(180).optional(),
    notes: zod_1.z.string().max(500).optional(),
    userId: zod_1.z.string().optional(),
});
exports.authLoginSchema = zod_1.z.object({
    email: zod_1.z.string().email().max(255).toLowerCase().trim(),
    password: zod_1.z.string().min(8).max(128),
});
exports.authRegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email().max(255).toLowerCase().trim(),
    password: zod_1.z.string().min(8).max(128)
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    name: zod_1.z.string().min(2).max(100).trim(),
    phone: zod_1.z.string().min(10).max(20).optional(),
    guardianEmail: zod_1.z.string().email().optional(),
});
