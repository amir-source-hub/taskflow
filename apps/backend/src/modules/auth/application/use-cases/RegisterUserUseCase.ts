import crypto from "crypto";
import { IEmailService, IPasswordHasher, ISessionRepository, ITokenService, IUserRepository, TokenPayload } from "../../infrastructure/interfaces";
import { RegisterDTO, RegisterResult } from "../dto/RegisterDTO";
import { EmailAlreadyExistsError } from "../../infrastructure/errors/AuthErrors.errors";
import { IEmailVerification } from "../../infrastructure/interfaces/IEmailVerification";
import { logger } from "../../../../shared/logger";
import { generateTokenPair, hashToken } from "../../../../shared/crypto";

export class registerUserUseCase  {
    constructor(
        private readonly userRepository : IUserRepository,
        private readonly passwordHasher : IPasswordHasher,
        private readonly emailVerification : IEmailVerification,
        private readonly emailService : IEmailService,
        private readonly tokenService : ITokenService,
        private readonly sessionRepository : ISessionRepository,
    ) {}
    async execute(dto: RegisterDTO, userAgent?: string, ipAddress?: string) : Promise<RegisterResult> {
        const email = dto.email.toLowerCase().trim();

        const existing = await this.userRepository.findByEmail(email);
        if (existing) throw new EmailAlreadyExistsError();

        const hashed = await this.passwordHasher.hash(dto.password);
        const user = await this.userRepository.create({name: dto.name, email:dto.email, passwordHash:hashed});
        logger.info(`User registered: ${user.id}`);

        // Email verification token
        const { rawToken: rawVerificationToken, tokenHash: verificationTokenHash } = generateTokenPair();
        await this.emailVerification.createVerificationToken(user.id, verificationTokenHash);
        await this.emailService.sendVerificationEmail(user.email, rawVerificationToken);        

        // JWT tokens
        const accessToken  = this.tokenService.generateAccessToken({ userId: user.id, email: user.email });
        const refreshToken = this.tokenService.generateRefreshToken({ userId: user.id, email: user.email });

        const refreshTokenHash = hashToken(refreshToken);
        await this.sessionRepository.createSession(user.id, refreshTokenHash, userAgent, ipAddress);


        return {
            user:  { id: user.id, name: user.name, email: user.email },
            accessToken,
            refreshToken,
        };
    }
}

