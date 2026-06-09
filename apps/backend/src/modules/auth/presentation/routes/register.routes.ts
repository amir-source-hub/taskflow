import { Router, IRouter } from "express";
import { registerController } from "../controllers/register.controllers";

const router: IRouter = Router();

router.post("/auth/register/", registerController);