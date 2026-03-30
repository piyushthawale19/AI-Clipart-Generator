import crypto from "crypto";
import { env } from "../config/env.js";

type StoredAsset = {
  id: string;
  data: Buffer;
  contentType: string;
};

const store = new Map<string, StoredAsset>();

export const saveAsset = (data: Buffer, contentType: string): string => {
  const id = crypto.randomUUID();
  store.set(id, { id, data, contentType });
  // In development, we return a full URL so the frontend can find it
  const baseUrl = env.NODE_ENV === "development" ? `http://localhost:${env.PORT}` : "";
  return `${baseUrl}/api/assets/${id}`;
};

export const getAsset = (id: string): StoredAsset | undefined => {
  return store.get(id);
};
