import express from "express";

import {
  createDeal,
  getDeals,
  getDealById,
  updateDeal,
  deleteDeal
} from "../controller/deal.controller.js";

import protect from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const dealRoute = express.Router();



dealRoute.post(
  "/",
  protect,
  authorize("Corporate", "Admin"),
  createDeal
);

dealRoute.put(
  "/:id",
  protect,
  authorize("Corporate", "Admin"),
  updateDeal
);

dealRoute.delete(
  "/:id",
  protect,
  authorize("Corporate", "Admin"),
  deleteDeal
);



dealRoute.get("/", getDeals);

dealRoute.get("/:id", getDealById);

export default dealRoute;