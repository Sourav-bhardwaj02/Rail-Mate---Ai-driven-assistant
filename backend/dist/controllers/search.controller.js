"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchPerson = void 0;
const search_service_1 = require("../services/search.service");
const searchPerson = async (req, res) => {
    console.log("FRAME RECEIVED");
    try {
        const result = await (0, search_service_1.comparePerson)(req.body.profile, req.body.frame);
        res.json({
            success: true,
            result,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
        });
    }
};
exports.searchPerson = searchPerson;
