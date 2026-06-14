import { hashToken } from "../../../../shared/crypto";
import { logger } from "../../../../shared/logger";
import { ISessionRepository } from "../../infrastructure/interfaces";
import { LogoutDTO } from "../dto";

export class LogoutUseCase {
    constructor (
        private readonly sessionRepository : ISessionRepository,    
    ) {}

    async logout(dto: LogoutDTO, userId: string): Promise<void> {
        const refreshTokenHash = hashToken(dto.refreshToken);
        await this.sessionRepository.deleteByRefreshTokenHash(refreshTokenHash);
        logger.info(`User logged out: ${userId}`);
    }
}