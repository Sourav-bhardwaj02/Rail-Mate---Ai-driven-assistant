"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendImageToAI = void 0;
const axios_1 = __importDefault(require("axios"));
const AI_URL = "http://localhost:8000/api";
const sendImageToAI = async (imagePath) => {
    try {
        const response = await axios_1.default.post(`${AI_URL}/upload-person`, {
            imagePath,
        });
        return response.data;
    }
    catch (error) {
        console.error("AI Service Error:", error);
        return null;
    }
};
exports.sendImageToAI = sendImageToAI;
