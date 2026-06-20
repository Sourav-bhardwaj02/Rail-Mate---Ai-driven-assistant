"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProfile = void 0;
const profile_service_1 = require("../services/profile.service");
const createProfile = async (req, res) => {
    try {
        const { reportId } = req.body;
        const dummyProfile = {
            age: "20-25",
            gender: "Male",
            clothing: "Black T-Shirt",
            hair: "Short Black Hair",
            features: "Beard"
        };
        const result = await (0, profile_service_1.saveProfile)(Number(reportId), dummyProfile);
        return res.json({
            success: true,
            profile: result
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false
        });
    }
};
exports.createProfile = createProfile;
