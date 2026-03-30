import { Request, Response } from "express";
import { getAsset } from "../services/storageService.js";

export const getAssetById = (req: Request, res: Response): void => {
  const { assetId } = req.params;
  const asset = getAsset(assetId);

  if (!asset) {
    res.status(404).json({ message: "Asset not found." });
    return;
  }

  // Allow images served from backend to be embedded by the web client on a different origin.
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader("Content-Type", asset.contentType);
  res.setHeader("Cache-Control", "public, max-age=2592000, immutable");
  res.status(200).send(asset.data);
};
