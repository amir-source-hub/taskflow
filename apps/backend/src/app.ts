import express, {Application, Request, Response, NextFunction} from "express";
import healthRoutes from "./modules/health/presentation/health.routes"

// Create App
const app: Application = express();


// Register Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true})); 


// Register Routes
app.get("/", (req: Request, res: Response) => res.status(200).json({"status":404, "data": "Hello"}))
app.use("/api/v1/health", healthRoutes)

// 404 handler 
app.use((req: Request, res: Response) => {
    res.status(200).json({"status":404, "error": "Not Found"});
});

// global error handler
app.use((err:Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err.stack);
    res.status(500).json({"status":404, "error": "Internal server error"});
});

// Export APP
export default app;