
import crypto from "crypto";
import { User } from "../../../../database/schema";
import { IEmailVerification } from "../../infrastructure/interfaces/IEmailVerification";
import { InvalidTokenError } from "../../infrastructure/errors/AuthErrors.errors";
import { IUserRepository } from "../../infrastructure/interfaces";
import { logger } from "../../../../shared/logger";
import { VerifyEmailDTO } from "../dto/VerifyEmailDTO";
import { hashToken } from "../../../../shared/crypto";

export class VerifyEmailUseCase {
    constructor(
        private readonly emailVerification : IEmailVerification,
        private readonly userRepository : IUserRepository,
    ) {}

    async verify(dto: VerifyEmailDTO) :Promise<void> {
        const tokenHash = hashToken(dto.token);

        const stored = await this.emailVerification.findVerificationToken(tokenHash);
        if (!stored) throw new InvalidTokenError();
        // expiration is checked in previous function when reading from db

        const user = await this.userRepository.findById(stored.userId);
        if (!user) throw new InvalidTokenError();

        await this.userRepository.update(stored.userId, {isEmailVerified: true});
        await this.emailVerification.deleteVerificationToken(stored.userId);
        
        logger.info(`Email verified for user: ${user.id}`);
    }
} 