"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMatches = void 0;
const match_service_1 = require("../services/match.service");
const getMatches = async (req, res) => {
    try {
        const matches = await (0, match_service_1.getAllMatches)();
        res.json({
            success: true,
            data: matches,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
        });
    }
};
exports.getMatches = getMatches;
