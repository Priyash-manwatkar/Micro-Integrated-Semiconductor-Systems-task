import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getOverview,
  getInvestmentTrends
} from "../controller/analytics.controller.js";

const analyticsRoutes = express.Router();

analyticsRoutes.get(
  "/overview",
  protect,
  getOverview
);

analyticsRoutes.get(
  "/trends",
  protect,
  getInvestmentTrends
);

export default analyticsRoutes;