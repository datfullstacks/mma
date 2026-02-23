import dotenv from "dotenv";

dotenv.config();

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const env = {
  port: toNumber(process.env.PORT, 5000),
  mongodbUri:
    process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/mma_handbags",
  mockApiUrl: process.env.MOCKAPI_URL ?? "",
  syncOnStart: process.env.SYNC_ON_START === "true",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
};
