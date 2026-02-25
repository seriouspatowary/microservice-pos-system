import expressApp from "./expressApp.js";
import { logger } from "./utils/index.js";

const Port = 3001;

export const startServer = async () => {
  try {
    expressApp.listen(Port, () => {
      logger.info(`Catalog Service is running on port ${Port}`);
    });
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
};

startServer();

process.on("uncaughtException", (err) => {
  logger.error(err);
  process.exit(1);
});
