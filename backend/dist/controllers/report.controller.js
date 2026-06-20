"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReports = exports.createNewReport = void 0;
const axios_1 = __importDefault(require("axios"));
const form_data_1 = __importDefault(require("form-data"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const report_service_1 = require("../services/report.service");
const createNewReport = async (req, res) => {
    try {
        const files = req.files;
        const image1 = files?.[0]?.filename || null;
        const image2 = files?.[1]?.filename || null;
        const image3 = files?.[2]?.filename || null;
        const report = await (0, report_service_1.createReport)({
            ...req.body,
            image1,
            image2,
            image3,
        });
        const personId = `person_${report.id}`;
        const aiServiceUrl = process.env.AI_SERVICE_URL || "http://127.0.0.1:8000";
        if (files?.[0]) {
            try {
                const formData = new form_data_1.default();
                formData.append("person_id", personId);
                formData.append("image", fs_1.default.createReadStream(path_1.default.join("uploads", files[0].filename)));
                const aiResponse = await axios_1.default.post(`${aiServiceUrl}/api/upload-person`, formData, {
                    headers: formData.getHeaders(),
                });
                console.log("AI REGISTERED:", aiResponse.data);
            }
            catch (err) {
                console.error("AI REGISTER ERROR:", err);
            }
        }
        return res.status(201).json({
            success: true,
            data: report,
            personId,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed To Create Report",
        });
    }
};
exports.createNewReport = createNewReport;
const getReports = async (req, res) => {
    try {
        const reports = await (0, report_service_1.getAllReports)();
        return res.json({
            success: true,
            data: reports,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
        });
    }
};
exports.getReports = getReports;
