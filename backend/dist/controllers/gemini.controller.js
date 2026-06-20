"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzePerson = void 0;
const fs_1 = __importDefault(require("fs"));
const gemini_service_1 = require("../services/gemini.service");
const analyzePerson = async (req, res) => {
    try {
        const file = req.file;
        if (!file) {
            return res.status(400).json({
                success: false,
            });
        }
        const image = fs_1.default.readFileSync(file.path);
        const base64 = image.toString("base64");
        const result = await (0, gemini_service_1.analyzeImage)(base64);
        res.json({
            success: true,
            result,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
        });
    }
};
exports.analyzePerson = analyzePerson;
