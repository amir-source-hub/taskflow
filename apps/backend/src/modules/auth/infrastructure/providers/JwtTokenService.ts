import jwt from "jsonwebtoken";
import { ITokenService, TokenPayload } from "../interfaces";
import { config } from "../../../../config";
import { InvalidTokenError } from "../errors/AuthErrors.errors";
import { randomUUID } from "crypto";

export class JwtTokenService implements ITokenService {
    
    generateAccessToken(payload: TokenPayload): string {
        return jwt.sign({...payload, jti: randomUUID()}, config.jwt.accessSecret, { expiresIn : config.jwt.accessExpire as any});
    }
    
    generateRefreshToken(payload: TokenPayload): string {
        return jwt.sign({...payload, jti: randomUUID()}, config.jwt.refreshSecret, { expiresIn : config.jwt.refreshExpire as any});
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