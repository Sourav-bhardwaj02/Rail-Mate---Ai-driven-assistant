"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = exports.errorHandler = void 0;
const errorHandler = (err, _req, res, _next) => {
    // Log full error server-side
    console.error('[ERROR]', err.stack || err.message);
    // Never expose internal details to client
    const status = err.status || 500;
    res.status(status).json({
        error: status < 500 ? err.message : 'Something went wrong. Please try again.',
    });
};
exports.errorHandler = errorHandler;
class AppError extends Error {
    constructor(message, status) {
        super(message);
        this.message = message;
        this.status = status;
        this.name = 'AppError';
    }
}
exports.AppError = AppError;
