import { Router } from "express";
import { login, register } from "../controllers/authController.js";
import { authRateLimit } from "../middlewares/rateLimitMiddleware.js";

const authRouter = Router();

authRouter.post("/register", authRateLimit, register);
authRouter.post("/login", authRateLimit, login);

export { authRouter };
