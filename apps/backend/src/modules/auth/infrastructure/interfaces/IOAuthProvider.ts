export interface OAuthProfile {
    providerId: string;
    email:      string;
    name:       string;
    avatarUrl?: string;
}

export interface OAuthLoginResult {
    user: { id: string; name: string; email: string };
    accessToken:  string;
    refreshToken: string;
    isNewUser:    boolean;
}

export interface IOAuthProvider {
    getProfile(accessToken: string): Promise<OAuthProfile>;
}