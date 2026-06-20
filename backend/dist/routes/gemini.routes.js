"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const upload_middleware_1 = require("../middleware/upload.middleware");
const gemini_controller_1 = require("../controllers/gemini.controller");
const router = (0, express_1.Router)();
router.post("/", upload_middleware_1.upload.single("image"), gemini_controller_1.analyzePerson);
exports.default = router;
