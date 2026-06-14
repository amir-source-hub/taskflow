import express, { Application, Request, Response, NextFunction } from "express";

import { requestLogger } from "./shared/middleware/request-logger";
import { errorHandler } from "./shared/middleware/error-handler";

import helmet from "helmet";
import cors from "cors";

import { config } from "./config";
import authRouter from "./modules/auth/presentation/routes/auth.routes"
import healthRoutes from "./modules/health/presentation/health.routes"
import passport from "passport";
import { requestId } from "./shared/middleware/requestId";
import { swaggerDocs } from "./config/swagger";
import swaggerUi from "swagger-ui-express";

// Create App
const app: Application = express();


// Middlewares
app.use(requestId);
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true})); 
app.use(passport.initialize());

app.use(helmet());
app.use(cors({
  origin: config.server.clientUrl,
  credentials: true,
}));


// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs, {
  customCss: ".swagger-ui .topbar { display: none }",
  customSiteTitle: "TaskFlow AI API Docs",
}));


// Routes
// app.get("/api/v1/error-test", asyncHandler(async (req, res) => {throw new NotFoundError();}))
app.use("/api/v1/health", healthRoutes)
app.use("/api/v1/auth", authRouter)

// global error handler
app.use(errorHandler);

// Export APP
export default app;