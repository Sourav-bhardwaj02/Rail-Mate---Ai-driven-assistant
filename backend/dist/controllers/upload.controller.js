"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImages = void 0;
const uploadImages = async (req, res) => {
    try {
        const files = req.files;
        const imagePaths = files.map((file) => file.path);
        res.status(200).json({
            success: true,
            message: "Images uploaded successfully",
            imagePaths,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Upload Failed",
        });
    }
};
exports.uploadImages = uploadImages;
