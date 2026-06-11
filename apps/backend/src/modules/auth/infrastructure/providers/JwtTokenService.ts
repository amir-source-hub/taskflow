import jwt from "jsonwebtoken";
import { ITokenService, TokenPayload } from "../interfaces";
import { config } from "../../../../config";
import { InvalidTokenError } from "../errors/AuthErrors.errors";

export class JwtTokenService implements ITokenService {
    
    generateAccessToken(payload: TokenPayload): string {
        return jwt.sign(payload, config.jwt.accessSecret, { expiresIn : "15m"});
    }

    generateRefreshToken(payload: TokenPayload): string {
        return jwt.sign(payload, config.jwt.refreshSecret, { expiresIn : "7d"});
    }

    verifyAccessToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, config.jwt.accessSecret) as TokenPayload;
        } catch {
            throw new InvalidTokenError();
        }
    }

    verifyRefreshToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, config.jwt.refreshSecret) as TokenPayload;
        } catch {
            throw new InvalidTokenError();
        }
    }
}