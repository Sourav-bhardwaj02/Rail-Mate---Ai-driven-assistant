"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparePerson = void 0;
const axios_1 = __importDefault(require("axios"));
const comparePerson = async (profile, frame) => {
    try {
        console.log("FRAME RECEIVED");
        console.log("SENDING TO AI");
        const aiServiceUrl = process.env.AI_SERVICE_URL || "http://localhost:8000";
        const response = await axios_1.default.post(`${aiServiceUrl}/api/analyze-frame`, {
            frame
        });
        console.log("AI RESPONSE:", response.data);
        return response.data;
    }
    catch (error) {
        console.error("AI SERVICE ERROR:", error?.response?.data ||
            error.message);
        return {
            found: false,
            confidence: 0
        };
    }
};
exports.comparePerson = comparePerson;
