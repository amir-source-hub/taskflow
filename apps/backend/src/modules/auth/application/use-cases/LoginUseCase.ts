import { hashToken } from "../../../../shared/crypto";
import { logger } from "../../../../shared/logger";
import { EmailNotVerifiedError, InvalidCredentialsError } from "../../infrastructure/errors/AuthErrors.errors";
import { IPasswordHasher, ISessionRepository, ITokenService, IUserRepository } from "../../infrastructure/interfaces";
import { LoginDTO, LoginResult } from "../dto/LoginDTO";

export class LoginUseCase {
    constructor (
        private readonly userRepository : IUserRepository,
        private readonly passwordHasher : IPasswordHasher,
        private readonly tokenService : ITokenService,
        private readonly sessionRepository : ISessionRepository,
    ) {}

    async login(dto: LoginDTO, userAgent?:string, ipAddress?:string) : Promise<LoginResult> {
        const email = dto.email.toLowerCase().trim();

        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new InvalidCredentialsError();
        
        if (user.deletedAt) throw new InvalidCredentialsError();

        const isPasswordValid = await this.passwordHasher.compare(dto.password, user.passwordHash);
        if (!isPasswordValid) throw new InvalidCredentialsError();

        if (!user.isEmailVerified) throw new EmailNotVerifiedError();

        const accessToken = this.tokenService.generateAccessToken({ userId: user.id, email: user.email});
        const refreshToken = this.tokenService.generateRefreshToken({ userId: user.id, email: user.email});

        const refreshTokenHash = hashToken(refreshToken);
        await this.sessionRepository.createSession(user.id, refreshTokenHash, userAgent, ipAddress);

        logger.info(`User logged in: ${user.id}`);

        return {
            user : { id: user.id, name : user.name, email: user.email},
            accessToken,
            refreshToken
        };
    }
}