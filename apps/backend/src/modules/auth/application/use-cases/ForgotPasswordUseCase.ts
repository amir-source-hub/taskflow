import { logger } from "../../../../shared/logger";
import { InvalidCredentialsError } from "../../infrastructure/errors/AuthErrors.errors";
import { IEmailService, IPasswordReset, IUserRepository } from "../../infrastructure/interfaces";
import { ForgotPasswordDTO } from "../dto";
import crypto from "crypto"

export class ForgotPasswordUseCase {
    constructor (
        private readonly userRepository: IUserRepository,
        private readonly passwordReset : IPasswordReset,
        private readonly emailService : IEmailService
    ) {}
    async forgot(dto: ForgotPasswordDTO) : Promise<void> {
        const email = dto.email.toLowerCase().trim();
        const user  = await this.userRepository.findByEmail(email);
        if (!user) throw new InvalidCredentialsError();

        const rawToken = crypto.randomBytes(32).toString("hex");
        const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
        
        await this.passwordReset.createPasswordResetToken(user.id, tokenHash);
        await this.emailService.sendPasswordResetEmail(email, rawToken);
    
        logger.info(`Password reset requested for user: ${user.id}`);
    }
}