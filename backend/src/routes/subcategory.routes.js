import express from "express";
import {
  createSubcategory,
  deleteSubcategory,
  getSubcategories,
  getSubcategoriesByCategory,
  updateSubcategory,
} from "../controllers/subcategory.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

router.get("/", getSubcategories);
router.get("/category/:categoryId", getSubcategoriesByCategory);

router.post("/", authMiddleware, adminMiddleware, createSubcategory);
router.put("/:id", authMiddleware, adminMiddleware, updateSubcategory);
router.delete("/:id", authMiddleware, adminMiddleware, deleteSubcategory);

export default router;