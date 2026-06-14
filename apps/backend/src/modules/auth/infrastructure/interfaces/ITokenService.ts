export interface ITokenService {
    generateAccessToken(payload : TokenPayload) : string,
    generateRefreshToken(payload : TokenPayload) : string,
    verifyAccessToken(token: string) : TokenPayload,
    verifyRefreshToken(token: string) : TokenPayload,
}

export interface TokenPayload {
    userId: string,
    email: string,
    jti?: string;
}