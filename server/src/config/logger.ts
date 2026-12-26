import fs from "node:fs";
import path from "node:path";
import pino from "pino";
import { env } from "./env.js";

const logsDir = path.join(process.cwd(), "logs");
fs.mkdirSync(logsDir, { recursive: true });

const fileDestination = pino.destination({
  dest: path.join(logsDir, "app.log"),
  mkdir: true,
  sync: false,
});

// Every log (request logs via pino-http, startup/shutdown, unhandled
// errors) goes to both the terminal and logs/app.log, so history survives
// after the terminal is closed — useful once this isn't running under a
// process manager that already captures stdout somewhere durable.
export const logger = pino(
  { level: env.logLevel },
  pino.multistream([{ stream: process.stdout }, { stream: fileDestination }])
);
