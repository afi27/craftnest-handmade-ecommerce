import express from "express";
import { getAdminDashboardStats } from "../controllers/admin.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, adminMiddleware, getAdminDashboardStats);

export default router;