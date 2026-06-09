export interface ITokenService {
    generateAccessToken(payload : TokenPayload) : Promise<string>,
    generateRefreshToken(payload : TokenPayload) : Promise<string>,
    verifyAccessToken(token: string) : Promise<boolean>,
    verifyRefreshToken(token: string) : Promise<boolean>,
}

export interface TokenPayload {
    userId: string,
    email: string
}