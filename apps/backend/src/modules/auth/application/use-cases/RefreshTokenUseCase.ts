import { hashToken } from "../../../../shared/crypto";
import { logger } from "../../../../shared/logger";
import { InvalidTokenError } from "../../infrastructure/errors/AuthErrors.errors";
import { ISessionRepository, ITokenService, IUserRepository } from "../../infrastructure/interfaces";
import { RefreshTokenDTO, RefreshTokenResult } from "../dto";


export class RefreshTokenUseCase {
    constructor(
        private readonly userRepository : IUserRepository,
        private readonly tokenService : ITokenService,
        private readonly sessionRepository : ISessionRepository,
    ) {}

    async refresh(dto: RefreshTokenDTO, userAgent?: string, ipAddress?: string) : Promise<RefreshTokenResult> {
        // Verify token signature first
        const payload = this.tokenService.verifyRefreshToken(dto.refreshToken);
        if (!payload) throw new InvalidTokenError();

        const oldRefreshTokenHAsh = hashToken(dto.refreshToken);
        const session = await this.sessionRepository.findByRefreshTokenHash(oldRefreshTokenHAsh);
        if (!session) throw new InvalidTokenError();

        if (session.expiresAt < new Date()) {
            await this.sessionRepository.deleteByRefreshTokenHash(oldRefreshTokenHAsh);
            throw new InvalidTokenError();
        }

        await this.sessionRepository.updateLastUsed(session.id);
        
        const user = await this.userRepository.findById(payload.userId);
        if (!user || user.deletedAt) throw new InvalidTokenError();

        // Rotate tokens
        const newAccessToken  = this.tokenService.generateAccessToken({ userId: user.id, email: user.email });
        const newRefreshToken = this.tokenService.generateRefreshToken({ userId: user.id, email: user.email });

        await this.sessionRepository.deleteByRefreshTokenHash(oldRefreshTokenHAsh);
        const newRefreshTokenHash = hashToken(newRefreshToken);
        await this.sessionRepository.createSession(user.id, newRefreshTokenHash, userAgent, ipAddress);

        logger.info(`Tokens rotated for user: ${user.id}`);
        
        return {
            accessToken : newAccessToken,
            refreshToken: newRefreshToken
        }
    }
}