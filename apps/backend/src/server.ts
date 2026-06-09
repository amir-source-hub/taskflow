
// import app
import app from "./app";
import { config } from "./config";
import { connectDatabase } from "./database/connection";
import { logger } from "./shared/logger";

async function bootstrap(): Promise<void> {
  await connectDatabase();

  app.listen(config.server.PORT, () => {
    logger.info(`Server running on http://localhost:${config.server.PORT}`);
  });
}

bootstrap().catch((err) => {
  logger.error(`Fatal error during startup: ${err}`);
  process.exit(1);
});