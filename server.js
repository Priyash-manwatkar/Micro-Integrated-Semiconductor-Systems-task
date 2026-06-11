
import dotenv from "dotenv";
// import app from './app.js'
import express from 'express';
import connectDB from "./config/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import dealRoute from "./routes/deal.routes.js";
import insvestmentRoute from "./routes/investment.route.js";
import preferenceRoutes from "./routes/preference.routes.js";
import analyticsRoutes from "./routes/analytics.route.js";

const app=express()
dotenv.config();

app.use(express.json());
app.use(cors());
app.use(cookieParser());
const PORT = process.env.PORT || 5000;
connectDB()
app.use("/api/auth", authRouter);
app.use("/api/deals", dealRoute);
app.use("/api/investments",insvestmentRoute);
app.use("/api/preference",preferenceRoutes)
app.use(
  "/api/analytics",
  analyticsRoutes
);
app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});