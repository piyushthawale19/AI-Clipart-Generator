import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/auth.js";

export type AuthRequest = Request & {
  userId?: string;
  userEmail?: string;
};

export const requireAuth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const header = req.header("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

  if (!token) {
    res.status(401).json({ message: "Missing authorization token." });
    return;
  }

  try {
    const payload = verifyToken(token);
    req.userId = payload.sub;
    req.userEmail = payload.email;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token." });
  }
};
