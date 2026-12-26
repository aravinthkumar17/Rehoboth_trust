import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { connectDb } from "./db/connect.js";

async function main() {
  await connectDb();

  const app = createApp();
  app.listen(env.port, () => {
    logger.info(`Server listening on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  logger.fatal({ err }, "Failed to start server");
  process.exit(1);
});
