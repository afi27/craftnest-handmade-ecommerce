import express from "express";
import { getCurrentAdmin, loginAdmin } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);

router.get("/me", authMiddleware, adminMiddleware, getCurrentAdmin);

export default router;