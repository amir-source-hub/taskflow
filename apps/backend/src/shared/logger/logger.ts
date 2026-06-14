import {createLogger, format, transports} from "winston";
import { config } from "../../config";

const { combine, timestamp, colorize, printf } = format;

const logFormat = combine(
  timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  colorize(),
  printf(({ timestamp, level, message, requestId, ...meta }) => {
    const reqIdStr = requestId ? ` [${requestId}]` : "";
    // const metaStr  = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : "";
    return `[${timestamp}] ${level}${reqIdStr}: ${message}`;
    })
);  

const levels =  {
    error: 0,
    warn: 1,
    info: 2,
    debug: 3,
};

export const logger = createLogger({
    levels,
    level: config.server.isDev ? "debug" : "info",
    format: logFormat,
    transports: [new transports.Console()],
});