"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateReport = void 0;
const validateReport = (req, res, next) => {
    const { fullName, reporterName, reporterPhone, } = req.body;
    if (!fullName ||
        !reporterName ||
        !reporterPhone) {
        return res.status(400).json({
            success: false,
            message: "Required fields missing",
        });
    }
    next();
};
exports.validateReport = validateReport;
