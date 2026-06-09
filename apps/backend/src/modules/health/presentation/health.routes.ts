import { Router, IRouter } from "express";
import { healthController } from "./health.controller";

const router: IRouter = Router();

router.get("/", healthController);

export default router;