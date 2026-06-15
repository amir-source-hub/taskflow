export interface AuthUser {
    id: string,
    name: string,
    email: string,
    avatarUrl: string,
    isEmailVerified: string
};

export interface AuthTokens {
    accessToken: string,
    refreshToken: string
};

export interface AuthResponse {
    user: AuthUser,
    accessToken: string,
    refreshToken: string,
    isNewUser?: boolean
}