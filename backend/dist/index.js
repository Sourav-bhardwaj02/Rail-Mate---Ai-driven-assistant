"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("./config/db");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const dotenv_1 = __importDefault(require("dotenv"));
const errorHandler_1 = require("./middleware/errorHandler");
// Missing Person Routes
const upload_routes_1 = __importDefault(require("./routes/upload.routes"));
const report_routes_1 = __importDefault(require("./routes/report.routes"));
const match_routes_1 = __importDefault(require("./routes/match.routes"));
const gemini_routes_1 = __importDefault(require("./routes/gemini.routes"));
const search_routes_1 = __importDefault(require("./routes/search.routes"));
const camera_routes_1 = __importDefault(require("./routes/camera.routes"));
const profile_routes_1 = __importDefault(require("./routes/profile.routes"));
// RailMate Routes
const routes_1 = require("./routes/routes");
const crowd_1 = require("./routes/crowd");
const sos_1 = require("./routes/sos");
const auth_1 = require("./routes/auth");
const stations_1 = require("./routes/stations");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const CORS_ORIGINS = (process.env.CORS_ORIGINS ||
    "http://localhost:5173").split(",");
// ======================
// Security
// ======================
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
    hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
    },
    frameguard: {
        action: "deny",
    },
    noSniff: true,
    referrerPolicy: {
        policy: "strict-origin-when-cross-origin",
    },
}));
// ======================
// CORS
// ======================
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        if (!origin ||
            origin.startsWith("http://localhost") ||
            CORS_ORIGINS.includes(origin)) {
            return callback(null, true);
        }
        callback(new Error(`CORS: Origin ${origin} not allowed`));
    },
    credentials: true,
    methods: [
        "GET",
        "POST",
        "PUT",
        "DELETE",
        "OPTIONS",
    ],
}));
console.log("process.env.CORS_ORIGINS =", process.env.CORS_ORIGINS);
console.log("CORS_ORIGINS =", CORS_ORIGINS);
// ======================
// Body Parser
// ======================
app.use(express_1.default.json({
    limit: "50mb",
}));
app.use(express_1.default.urlencoded({
    extended: true,
    limit: "50mb",
}));
// ======================
// Rate Limiters
// ======================
const generalLimiter = (0, express_rate_limit_1.default)({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
    max: Number(process.env.RATE_LIMIT_MAX) || 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: "Too many requests. Please try again later.",
    },
});
const authLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: "Too many auth attempts. Please try again in 15 minutes.",
    },
});
const aiLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60000,
    max: 10,
    standardHeaders: true,
    message: {
        error: "AI rate limit exceeded. Please slow down.",
    },
});
app.use("/api", generalLimiter);
// ======================
// Root
// ======================
app.get("/", (_req, res) => {
    res.json({
        success: true,
        message: "RailMate + Missing Person Backend Running",
    });
});
// ======================
// Missing Person Routes
// ======================
app.use("/api/reports", report_routes_1.default);
app.use("/api/upload", upload_routes_1.default);
app.use("/api/matches", match_routes_1.default);
app.use("/api/gemini", gemini_routes_1.default);
app.use("/api/search", search_routes_1.default);
app.use("/api/camera", camera_routes_1.default);
app.use("/api/profile", profile_routes_1.default);
// ======================
// RailMate Routes
// ======================
app.use("/api/auth", authLimiter, auth_1.authRoutes);
app.use("/api/routes", aiLimiter, routes_1.routeRoutes);
app.use("/api/crowd", crowd_1.crowdRoutes);
app.use("/api/sos", sos_1.sosRoutes);
app.use("/api/stations", stations_1.stationRoutes);
// ======================
// Health Check
// ======================
app.get("/api/health", (_req, res) => {
    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        service: "RailMate + Missing Person API",
    });
});
// ======================
// 404
// ======================
app.use((_req, res) => {
    res.status(404).json({
        error: "Endpoint not found",
    });
});
// ======================
// Error Handler
// ======================
app.use(errorHandler_1.errorHandler);
// ======================
// Start Server
// ======================
app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
exports.default = app;
