import { Router } from "express";
import {
  generateCliparts,
  getMyHistory,
} from "../controllers/generationController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { generationRateLimit } from "../middlewares/rateLimitMiddleware.js";
import { uploadImage } from "../middlewares/uploadMiddleware.js";

const generationRouter = Router();

generationRouter.post(
  "/cliparts",
  requireAuth,
  generationRateLimit,
  uploadImage.single("image"),
  generateCliparts,
);
generationRouter.get("/history", requireAuth, getMyHistory);

export { generationRouter };
