import { Request, Response } from "express";

import { ValidationError } from "../../../../shared/errors";
import { asyncHandler } from "../../../../shared/middleware/async-hanlder.middleware";
import { ApiResponse } from "../../../../shared/utils/ApiResponse";

import { registerUserUseCase, VerifyEmailUseCase, ResetPasswordUseCase, ForgotPasswordUseCase, LoginUseCase } from "../../application/use-cases";

import { BcryptPasswordHasher } from "../../infrastructure/providers/BcryptPasswordHasher";
import { JwtTokenService } from "../../infrastructure/providers/JwtTokenService";

import { ResendEmailService } from "../../infrastructure/services/ResendEmailService";

import { DrizzleEmailVerification, DrizzleSessionRepository, DrizzlePasswordResetRepository, DrizzleUserRepository } from "../../infrastructure/repositories";


import { registerSchema, verifySchema, resetSchema, forgotSchema, loginSchema } from "../schemas";



const userRepository = new DrizzleUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const passwordReset = new DrizzlePasswordResetRepository();
const emailVerification = new DrizzleEmailVerification();
const jwtToken = new JwtTokenService();
const emailService = new ResendEmailService();
const sessionRepository = new DrizzleSessionRepository();

const registerUseCase = new registerUserUseCase(userRepository, passwordHasher, emailVerification, emailService, jwtToken, sessionRepository);
const verifyEmailUseCase = new VerifyEmailUseCase(emailVerification, userRepository);
const resetPassword = new ResetPasswordUseCase(passwordReset, userRepository, passwordHasher);
const forgotPassword = new ForgotPasswordUseCase(userRepository, passwordReset, emailService);
const loginUseCase = new LoginUseCase(userRepository, passwordHasher, jwtToken, sessionRepository)

export const authController = {
    register : asyncHandler( async(req: Request, res:Response) => {
        const parsed = registerSchema.safeParse(req.body);
        if (!parsed.success) throw new ValidationError(parsed.error.issues[0].message);

        const userAgent = req.headers["user-agent"];
        const ipAddress = req.ip;
        const result = await registerUseCase.execute(parsed.data, userAgent, ipAddress);

        ApiResponse.created(res, result, "Registration successful. Please verify your email.");
    }),

    verify : asyncHandler( async(req: Request, res:Response) => {

        const parsed = verifySchema.safeParse(req.query);
        if (!parsed.success) throw new ValidationError(parsed.error.issues[0].message);

        await verifyEmailUseCase.verify(parsed.data);
        
        ApiResponse.success(res, null, "Email Verfied Successfully! Enjoy your experience.")
    }),

    forgot :  asyncHandler( async(req: Request, res:Response) => {
        const parsed = forgotSchema.safeParse(req.body);
        if (!parsed.success) throw new ValidationError(parsed.error.issues[0].message);

        await forgotPassword.forgot(parsed.data);
        ApiResponse.success(res, null, "If that email exists, a reset link has been sent.")
    }),

    reset : asyncHandler( async(req: Request, res:Response) => {        
        const parsed = resetSchema.safeParse(req.body);
        if (!parsed.success) throw new ValidationError(parsed.error.issues[0].message);
 
        await resetPassword.reset(parsed.data);
        
        ApiResponse.success(res, null, "Password reset Successfully!")
    }), 

    login: asyncHandler(async(req: Request, res:Response) => {
        const parsed = loginSchema.safeParse(req.body);
        if (!parsed.success) throw new ValidationError(parsed.error.issues[0].message);

        const userAgent = req.headers["user-agent"];
        const ipAddress = req.ip;
        const loginResult = await loginUseCase.login(parsed.data, userAgent, ipAddress);

        ApiResponse.success(res, loginResult, "Login successful.");
    })
} 