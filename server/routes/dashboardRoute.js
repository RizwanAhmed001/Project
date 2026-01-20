import express from "express";
import { getDashboard } from "../controllers/dashboardController.js";
import authUser from "../middleware/auth.js";

const dashboardRoute = express.Router();

dashboardRoute.get("/dashboard",authUser, getDashboard);

export default dashboardRoute;
