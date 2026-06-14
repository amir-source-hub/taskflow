import { Request, Response, NextFunction } from "express";
import { JwtTokenService } from "../../infrastructure/providers";
import { InvalidTokenError } from "../../infrastructure/errors/AuthErrors.errors";
import { NotFoundError } from "../../../../shared/errors";

const tokenService = new JwtTokenService();
export interface AuthenticatedRequest extends Request {
    userId : string,
    email : string 
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;
    console.log("🚀 ~ authenticate ~ authHeader:", authHeader)
    if (!authHeader?.startsWith("Bearer ")) throw new InvalidTokenError();

    
    const token = authHeader.split(" ")[1];    
    console.log("🚀 ~ authenticate ~ token:", token);
    const payload = tokenService.verifyAccessToken(token);
    console.log("🚀 ~ authenticate ~ payload:", payload);

    (req as AuthenticatedRequest).userId = payload.userId;
    (req as AuthenticatedRequest).email = payload.email;

    next();
}