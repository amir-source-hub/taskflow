import crypto from "crypto";
import { IEmailService, IPasswordHasher, ISessionRepository, ITokenService, IUserRepository, TokenPayload } from "../../infrastructure/interfaces";
import { RegisterDTO, RegisterResult } from "../dto/RegisterDTO";
import { EmailAlreadyExistsError } from "../../infrastructure/errors/AuthErrors.errors";
import { IEmailVerification } from "../../infrastructure/interfaces/IEmailVerification";
import { logger } from "../../../../shared/logger";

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
        const rawToken  = crypto.randomBytes(32).toString("hex");
        const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
        await this.emailVerification.createVerificationToken(user.id, tokenHash);
        await this.emailService.sendVerificationEmail(user.email, rawToken);        

        // JWT tokens
        const accessToken  = this.tokenService.generateAccessToken({ userId: user.id, email: user.email });
        const refreshToken = this.tokenService.generateRefreshToken({ userId: user.id, email: user.email });

        const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");
        await this.sessionRepository.createSession(user.id, refreshTokenHash, userAgent, ipAddress);


        return {
            user:  { id: user.id, name: user.name, email: user.email },
            accessToken,
            refreshToken,
        };
    }
}

