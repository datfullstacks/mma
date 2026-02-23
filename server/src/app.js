import cors from "cors";
import express from "express";
import morgan from "morgan";
import handbagRoutes from "./routes/handbagRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

export const createApp = () => {
  const app = express();
  const allowList =
    env.clientOrigin === "*"
      ? []
      : env.clientOrigin
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowList.length === 0 || allowList.includes(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error("Origin not allowed by CORS"));
      },
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/handbags", handbagRoutes);
  app.use("/api/favorites", favoriteRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
