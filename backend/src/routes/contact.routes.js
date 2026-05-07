import express from "express";
import {
  createContactMessage,
  deleteContactMessage,
  getContactMessages,
} from "../controllers/contact.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

router.post("/", createContactMessage);

router.get("/", authMiddleware, adminMiddleware, getContactMessages);
router.delete("/:id", authMiddleware, adminMiddleware, deleteContactMessage);

export default router;