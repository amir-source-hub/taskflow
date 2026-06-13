import { Router, IRouter } from "express";
import { authController } from "../controllers/register.controller";

const router: IRouter = Router();

router.post("/register", authController.register);
router.get("/verify-email", authController.verify);
router.post("/forgot-password", authController.forgot);
router.post("/reset-password", authController.reset);
router.post("/login", authController.login);

export default router;