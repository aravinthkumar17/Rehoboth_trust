import express, { type Request } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { pinoHttp } from "pino-http";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { apiRouter } from "./routes/index.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { apiLimiter } from "./middleware/rate-limit.middleware.js";

declare module "express-serve-static-core" {
  interface Request {
    rawBody?: Buffer;
  }
}

export function createApp() {
  const app = express();

  // Render/Vercel/any reverse proxy sit in front of the real client IP;
  // without this, express-rate-limit and req.ip both see the proxy's own
  // address instead, and `secure` cookies can't tell http from https.
  app.set("trust proxy", 1);

  app.use(helmet());
  app.use(
    cors({
      origin: env.clientOrigins,
      credentials: true,
    })
  );
  app.use(
    express.json({
      limit: "1mb",
      // Kept verbatim for Razorpay webhook signature verification, which
      // must hash the exact bytes received, not a re-serialized body.
      verify: (req, _res, buf) => {
        (req as Request).rawBody = buf;
      },
    })
  );
  app.use(cookieParser());
  app.use(pinoHttp({ logger }));
  app.use("/api/v1", apiLimiter);

  app.use("/api/v1", apiRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use(errorHandler);

  return app;
}
