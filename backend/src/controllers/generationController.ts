import { Response } from "express";
import { prisma } from "../config/db.js";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import { generateStyleImage } from "../services/aiService.js";
import { saveAsset } from "../services/storageService.js";
import { STYLE_LABELS, STYLE_LIST } from "../types.js";
import { buildImageHash, compressInputImage } from "../utils/image.js";

type GenerationStyle = (typeof STYLE_LIST)[number];
type GenerationStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";

const GENERATION_STATUS = {
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
} as const;

type GenerationResult = {
  style: GenerationStyle;
  status: GenerationStatus;
  outputUrl?: string;
  errorReason?: string;
};

const runSingleStyle = async (
  imageId: string,
  style: GenerationStyle,
  source: Buffer,
  userId: string,
): Promise<GenerationResult> => {
  const prompt = `Convert this image into ${STYLE_LABELS[style]} clipart, maintain facial similarity, clean background, high quality, consistent identity`;

  const record = await prisma.generation.upsert({
    where: {
      imageId_style: {
        imageId,
        style,
      },
    },
    update: {
      status: GENERATION_STATUS.PROCESSING,
      errorReason: null,
      prompt,
    },
    create: {
      imageId,
      userId,
      style,
      prompt,
      status: GENERATION_STATUS.PROCESSING,
    },
  });

  try {
    const imageBuffer = await generateStyleImage(source, STYLE_LABELS[style]);
    const outputUrl = saveAsset(imageBuffer, "image/png");

    await prisma.generation.update({
      where: { id: record.id },
      data: {
        status: GENERATION_STATUS.COMPLETED,
        outputUrl,
      },
    });

    return { style, status: GENERATION_STATUS.COMPLETED, outputUrl };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown generation error";

    await prisma.generation.update({
      where: { id: record.id },
      data: {
        status: GENERATION_STATUS.FAILED,
        errorReason: message,
      },
    });

    return { style, status: GENERATION_STATUS.FAILED, errorReason: message };
  }
};

export const generateCliparts = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  if (!req.userId) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }

  if (!req.file?.buffer) {
    res.status(400).json({ message: "Image file is required." });
    return;
  }

  const compressed = await compressInputImage(req.file.buffer);
  const sourceHash = buildImageHash(compressed);

  const existingImage = await prisma.image.findFirst({
    where: {
      userId: req.userId,
      sourceHash,
    },
    include: {
      generations: true,
    },
  });

  if (existingImage) {
    const completedCount = existingImage.generations.filter(
      (item: { status: GenerationStatus }) =>
        item.status === GENERATION_STATUS.COMPLETED,
    ).length;
    if (completedCount === STYLE_LIST.length) {
      res.status(200).json({
        imageId: existingImage.id,
        sourceUrl: existingImage.sourceUrl,
        cached: true,
        generations: existingImage.generations,
      });
      return;
    }
  }

  const sourceUrl = saveAsset(compressed, "image/png");

  const image =
    existingImage ??
    (await prisma.image.create({
      data: {
        userId: req.userId,
        sourceHash,
        sourceUrl,
      },
    }));

  const generationResults = await Promise.all(
    STYLE_LIST.map((style) =>
      runSingleStyle(image.id, style, compressed, req.userId!),
    ),
  );

  res.status(200).json({
    imageId: image.id,
    sourceUrl: image.sourceUrl,
    cached: false,
    generations: generationResults,
  });
};

export const getMyHistory = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  if (!req.userId) {
    res.status(401).json({ message: "Unauthorized." });
    return;
  }

  const images = await prisma.image.findMany({
    where: { userId: req.userId },
    include: { generations: true },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  res.status(200).json({ images });
};
