import express from "express";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import {
createPreference
}from "../controller/preference.controller.js";

const preferenceRoutes=express.Router();

preferenceRoutes.post(
"/",
protect,
authorize("Investor"),
createPreference
);

export default preferenceRoutes;