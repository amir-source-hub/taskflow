import { generateTokenPair } from "../../../../shared/crypto";
import { logger } from "../../../../shared/logger";
import { IEmailService, IPasswordReset, IUserRepository } from "../../infrastructure/interfaces";
import { ForgotPasswordDTO } from "../dto";

export class ForgotPasswordUseCase {
    constructor (
        private readonly userRepository: IUserRepository,
        private readonly passwordReset : IPasswordReset,
        private readonly emailService : IEmailService
    ) {}
    async forgot(dto: ForgotPasswordDTO) : Promise<void> {
        const email = dto.email.toLowerCase().trim();
        const user  = await this.userRepository.findByEmail(email);
        // Don't reveal whether the email exists
        if (!user) return

        const { rawToken, tokenHash } = generateTokenPair();

        
        await this.passwordReset.createPasswordResetToken(user.id, tokenHash);
        await this.emailService.sendPasswordResetEmail(email, rawToken);
    
        logger.info(`Password reset requested for user: ${user.id}`);
    }
}