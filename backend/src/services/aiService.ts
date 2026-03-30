import { env } from "../config/env.js";

const endpoint = "https://api.openai.com/v1/images/edits";

const stylePrompt = (style: string): string => {
  return `Convert this image into ${style} clipart, maintain facial similarity, clean background, high quality, consistent identity`;
};

const toDataUri = (data: Buffer): string => {
  return `data:image/png;base64,${data.toString("base64")}`;
};

const tryParseBase64 = (value: string): Buffer | null => {
  try {
    return Buffer.from(value, "base64");
  } catch {
    return null;
  }
};

export const generateStyleImage = async (
  inputImage: Buffer,
  style: string,
): Promise<Buffer> => {
  // If the key is the default placeholder, return a mock result for testing
  if (!env.OPENAI_API_KEY || env.OPENAI_API_KEY.includes("replace-with-")) {
    console.log(`[MOCK MODE] Simulating ${style} generation for 2 seconds...`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return inputImage;
  }

  const formData = new FormData();
  const blob = new Blob([new Uint8Array(inputImage)], { type: "image/png" });
  formData.append("model", env.OPENAI_IMAGE_MODEL);
  formData.append("image", blob, "input.png");
  formData.append("prompt", stylePrompt(style));
  formData.append("size", "1024x1024");

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error(`OpenAI error for ${style}:`, detail);
    // Fallback instead of crash: return input image so user can see something
    return inputImage;
  }

  const json = (await response.json()) as {
    data?: Array<{ b64_json?: string; url?: string }>;
  };
  const first = json.data?.[0];

  if (first?.b64_json) {
    const fromBase64 = tryParseBase64(first.b64_json);
    if (fromBase64) return fromBase64;
  }

  if (first?.url) {
    const imageResponse = await fetch(first.url);
    if (!imageResponse.ok) return inputImage;
    const arrayBuffer = await imageResponse.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  return inputImage;
};
