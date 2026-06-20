"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveProfile = void 0;
const db_1 = require("../config/db");
const saveProfile = async (reportId, profile) => {
    const result = await db_1.pool.query(`
      INSERT INTO person_profiles
      (
        report_id,
        age_estimate,
        gender,
        clothing,
        hair,
        notable_features
      )
      VALUES
      ($1,$2,$3,$4,$5,$6)
      RETURNING *
      `, [
        reportId,
        profile.age,
        profile.gender,
        profile.clothing,
        profile.hair,
        profile.features,
    ]);
    return result.rows[0];
};
exports.saveProfile = saveProfile;
