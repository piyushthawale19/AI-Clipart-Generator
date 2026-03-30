import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import { assetRouter } from "./routes/assetRoutes.js";
import { authRouter } from "./routes/authRoutes.js";
import { generationRouter } from "./routes/generationRoutes.js";

export const app = express();

app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl)
      if (!origin) return callback(null, true);
      // In development, allow any localhost origin regardless of port
      if (env.NODE_ENV === "development" && /^http:\/\/localhost(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      // In production, only allow the configured frontend origin
      if (origin === env.FRONTEND_ORIGIN) return callback(null, true);
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "clipify-ai-backend" });
});

app.use("/api/auth", authRouter);
app.use("/api/generate", generationRouter);
app.use("/api/assets", assetRouter);

app.use(errorMiddleware);
