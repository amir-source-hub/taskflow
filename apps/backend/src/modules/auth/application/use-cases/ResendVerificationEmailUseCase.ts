import { generateTokenPair } from "../../../../shared/crypto";
import { logger } from "../../../../shared/logger";
import { InvalidCredentialsError, InvalidTokenError } from "../../infrastructure/errors/AuthErrors.errors";
import { IEmailService, IEmailVerification, IUserRepository } from "../../infrastructure/interfaces";
import { ResendVerificationDTO } from "../dto";


export class ResendVerificationEmailUseCase {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly emailService: IEmailService,
        private readonly emailVerification : IEmailVerification,

    ) {}

    async resend(dto: ResendVerificationDTO) : Promise<void> {
        const email = dto.email.toLowerCase().trim();
        const user = await this.userRepository.findByEmail(email);
        if(!user) throw new InvalidCredentialsError();
        if(user.deletedAt) throw new InvalidTokenError();

        await this.emailVerification.deleteVerificationToken(user.id);
        const {rawToken, tokenHash} = generateTokenPair();
        await this.emailVerification.createVerificationToken(user.id, tokenHash);
        await this.emailService.sendVerificationEmail(user.email, rawToken);

        logger.info(`Verification email resent for user: ${user.id}`);
    }
}