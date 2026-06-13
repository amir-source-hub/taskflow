
import crypto from "crypto";
import { User } from "../../../../database/schema";
import { InvalidTokenError } from "../../infrastructure/errors/AuthErrors.errors";
import { IPasswordHasher, IUserRepository, IPasswordReset } from "../../infrastructure/interfaces";
import { ResetPasswordDTO } from "../dto";
import { hashToken } from "../../../../shared/crypto";

export class ResetPasswordUseCase {
    constructor(
        private readonly passwordReset : IPasswordReset,
        private readonly userRepository : IUserRepository,
        private readonly passwordHasher : IPasswordHasher
    ) {}

    async reset(dto: ResetPasswordDTO) :Promise<void> {
        const tokenHash = hashToken(dto.token);

        const stored = await this.passwordReset.findPasswordResetToken(tokenHash);
        if (!stored) throw new InvalidTokenError();
        // expiration is checked in previous function when reading from db

        const user = await this.userRepository.findById(stored.userId);
        if (!user) throw new InvalidTokenError();

        const passwordHash = await this.passwordHasher.hash(dto.password);

        await this.userRepository.update(user.id, { passwordHash});
        await this.passwordReset.deletePasswordResetToken(user.id);
        
    }
} 