"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const report_controller_1 = require("../controllers/report.controller");
const upload_middleware_1 = require("../middleware/upload.middleware");
const router = (0, express_1.Router)();
router.post("/", upload_middleware_1.upload.array("images", 3), report_controller_1.createNewReport);
router.get("/", report_controller_1.getReports);
exports.default = router;
