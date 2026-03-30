import multer from "multer";
import { env } from "../config/env.js";

const fileSizeLimit = env.MAX_UPLOAD_MB * 1024 * 1024;

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: fileSizeLimit },
  fileFilter: (_req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      cb(new Error("Only JPG, PNG, and WEBP images are supported."));
      return;
    }
    cb(null, true);
  },
});
