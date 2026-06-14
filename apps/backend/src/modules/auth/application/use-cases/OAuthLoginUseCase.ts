import { hashToken } from "../../../../shared/crypto";
import { logger } from "../../../../shared/logger";
import { ISessionRepository, ITokenService, IUserRepository, OAuthLoginResult, OAuthProfile } from "../../infrastructure/interfaces";

export class OAuthLoginUseCase {
    constructor(
        private readonly userRepository : IUserRepository,
        private readonly tokenService: ITokenService,
        private readonly sessionRepository : ISessionRepository,
    ) {}

    async OAuthLogin(profile: OAuthProfile, userAgent?: string, ipAddress?: string): Promise<OAuthLoginResult> {
        let user = await this.userRepository.findByEmail(profile.email);
        console.log("🚀 ~ OAuthLoginUseCase ~ OAuthLogin ~ user:", user)
        let isNewUser = false;
        
        if (!user) {
            user = await this.userRepository.create({
                email:           profile.email.toLowerCase().trim(),
                name:            profile.name,
                passwordHash:    "",           // no password for OAuth users
                avatarUrl:       profile.avatarUrl,
                isEmailVerified: true,         // OAuth emails are pre-verified
            });
            isNewUser = true;
            logger.info(`New OAuth user created: ${user.id}`);
        }
        else {
            logger.info(`OAuth login for existing user: ${user.id}`);
        }

        const accessToken  = this.tokenService.generateAccessToken({ userId: user.id, email: user.email });
        const refreshToken = this.tokenService.generateRefreshToken({ userId: user.id, email: user.email });

        const refreshTokenHash = hashToken(refreshToken);
        await this.sessionRepository.createSession(user.id, refreshTokenHash, userAgent, ipAddress);

        return {
            user: { id: user.id, name: user.name, email: user.email },
            accessToken,
            refreshToken,
            isNewUser,
        };
    }
}