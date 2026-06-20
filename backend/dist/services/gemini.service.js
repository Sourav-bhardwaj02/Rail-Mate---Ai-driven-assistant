"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeImage = void 0;
const genai_1 = require("@google/genai");
const ai = new genai_1.GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});
const analyzeImage = async (base64Image) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            {
                inlineData: {
                    mimeType: "image/jpeg",
                    data: base64Image,
                },
            },
            `
        Analyze this person.

        Return:
        age estimate,
        gender,
        clothing,
        hair,
        notable features
        `,
        ],
    });
    return response.text;
};
exports.analyzeImage = analyzeImage;
