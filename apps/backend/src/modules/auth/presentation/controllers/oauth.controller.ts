import { Request, Response } from "express";
import { asyncHandler } from "../../../../shared/middleware/async-hanlder.middleware";
import { OAuthLoginUseCase } from "../../application/use-cases";
import { JwtTokenService } from "../../infrastructure/providers";
import { DrizzleSessionRepository, DrizzleUserRepository } from "../../infrastructure/repositories";
import { OAuthProfile } from "../../infrastructure/interfaces";
import { ApiResponse } from "../../../../shared/utils/ApiResponse";

const userRepository = new DrizzleUserRepository();
const tokenService = new JwtTokenService();
const sessionRepository = new DrizzleSessionRepository();
const oauthLoginUseCase = new OAuthLoginUseCase(userRepository, tokenService, sessionRepository);

export const oauthController = {
    handleCallback : asyncHandler(async(req:Request, res: Response) => {
        
        console.log("🚀 ~ req.user:", req.user)
        const profile = req.user as OAuthProfile;
        const result = await oauthLoginUseCase.OAuthLogin(profile, req.headers["user-agent"], req.ip);
        ApiResponse.success(res, result, result.isNewUser ? "Account created." : "Login successful.");
    }),

    handleFailure: (_req: Request, res: Response) => {
    res.status(401).json({
      success: false,
      error: {
        code: "OAUTH_FAILED",
        message: "OAuth authentication failed or was cancelled.",
      },
    })}
}