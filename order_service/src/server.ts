import dotenv from "dotenv";

dotenv.config({
  quiet: true
});


import {ExpressApp} from "./express-app.js";
import { logger } from "./utils/logger/index.js";


const Port = process.env.APP_PORT || 4001;

export const startServer = async () => {
  try {
    const expressApp = await ExpressApp();
    expressApp.listen(Port, () => {
      logger.info(`App is running on port ${Port}`);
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
