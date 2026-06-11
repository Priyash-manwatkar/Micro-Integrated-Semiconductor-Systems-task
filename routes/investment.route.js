import express from "express";

import {
  expressInterest,
  investInDeal
} from "../controller/investment.controller.js";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const insvestmentRoute = express.Router();

insvestmentRoute.post(
  "/interest",
  protect,
  authorize("Investor"),
  expressInterest
);

insvestmentRoute.post(
  "/invest",
  protect,
  authorize("Investor"),
  investInDeal
);

export default insvestmentRoute;