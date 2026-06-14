import { Router, IRouter } from "express";
import { healthController } from "./health.controller";

/**
 * @swagger
 * /api/v1/health/:
 *   get:
 *     tags: [Health]
 *     summary: Health check endpoint
 *     responses:
 *       200:
 *         description: API is running and database is connected
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "API is running"
 *                 data:
 *                   type: null
 *                   example: null
 */

const router: IRouter = Router();

router.get("/", healthController);

export default router;