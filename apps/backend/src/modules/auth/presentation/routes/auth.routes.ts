import { Router, IRouter } from "express";
import { authController } from "../controllers/register.controller";
import { authenticate } from "../middleware/authenticate";
import { oauthController } from "../controllers/oauth.controller";
import passport from "../../infrastructure/providers/passport"
import { authRateLimiter, strictRateLimiter } from "../../../../shared/middleware/rateLimiter";

const router: IRouter = Router();


// Standard auth
router.post("/register", authRateLimiter, authController.register);
router.get("/verify-email", authRateLimiter, authController.verify);
router.post("/forgot-password", strictRateLimiter, authController.forgot);
router.post("/reset-password", strictRateLimiter, authController.reset);

router.post("/login", authController.login);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authenticate, authController.logout);
router.get("/me", authenticate, authController.me);
router.post("/resend-verification", authController.resend);

// Google OAuth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));
router.get("/google/callback", passport.authenticate("google", { session: false, failureRedirect: "/api/v1/auth/login" }), oauthController.handleCallback);

// GitHub OAuth
router.get("/github",                passport.authenticate("github", { scope: ["user:email"], session: false }));
router.get("/github/callback",       passport.authenticate("github", { session: false, failureRedirect: "/api/v1/auth/login" }), oauthController.handleCallback);

export default router;