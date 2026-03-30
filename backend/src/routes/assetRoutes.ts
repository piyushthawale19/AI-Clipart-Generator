import { Router } from "express";
import { getAssetById } from "../controllers/assetController.js";

const assetRouter = Router();

assetRouter.get("/:assetId", getAssetById);

export { assetRouter };
