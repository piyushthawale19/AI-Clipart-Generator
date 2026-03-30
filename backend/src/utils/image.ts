import crypto from "crypto";
import sharp from "sharp";

export const buildImageHash = (data: Buffer): string => {
  return crypto.createHash("sha256").update(data).digest("hex");
};

export const compressInputImage = async (data: Buffer): Promise<Buffer> => {
  return sharp(data)
    .rotate()
    .resize({
      width: 1024,
      height: 1024,
      fit: "inside",
      withoutEnlargement: true,
    })
    .png({ compressionLevel: 9, quality: 85 })
    .toBuffer();
};
