"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const upload_middleware_1 = require("../middleware/upload.middleware");
const camera_controller_1 = require("../controllers/camera.controller");
const router = (0, express_1.Router)();
router.post("/frame", upload_middleware_1.upload.single("frame"), camera_controller_1.analyzeFrame);
exports.default = router;
