"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeFrame = void 0;
const analyzeFrame = async (req, res) => {
    try {
        const image = req.file;
        if (!image) {
            return res.status(400).json({
                success: false,
                message: "No frame received"
            });
        }
        return res.json({
            success: true,
            message: "Frame received",
            filename: image.filename
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false
        });
    }
};
exports.analyzeFrame = analyzeFrame;
