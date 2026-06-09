import express, { Application, Request, Response, NextFunction } from "express";
import healthRoutes from "./modules/health/presentation/health.routes"
import { requestLogger } from "./shared/middleware/request-logger.middleware";
import { errorHandler } from "./shared/middleware/error-handler.middleware";
import { NotFoundError } from "./shared/errors";
import { asyncHandler } from "./shared/middleware/async-hanlder.middleware";
import { ApiResponse } from "./shared/utils/ApiResponse";


// Create App
const app: Application = express();


// Register Middleware
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true})); 


// Register Routes
app.get("/", (req: Request, res: Response) => ApiResponse.success(res, null, "Hello", 200))
app.get("/api/v1/error-test", asyncHandler(async (req, res) => {throw new NotFoundError();}))
app.use("/api/v1/health", healthRoutes)

// 404 handler 
app.use((req: Request, res: Response) => {
    res.status(200).json({"status":404, "error": "Not Found"});
});

// global error handler
app.use(errorHandler);

// Export APP
export default app;