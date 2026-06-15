import apiClient from "./axios";
import type { AuthUser, AuthTokens, AuthResponse } from "./authServiceInterface";
import { storeTokens, clearTokens } from "./authServiceHelpers";

const authService = {
    async login(email: string, password: string): Promise<AuthResponse> {
        const { data } = await apiClient.post('/auth/login', { email, password });
        storeTokens(data.data);
        return data.data;
    },

    async register(name: string, email: string, password: string): Promise<AuthResponse> {
        const {data} = await apiClient.post('/auth/register', { name, email, password });
        storeTokens(data.data);
        return data.data;
    },

    async logout(refreshToken: string): Promise<void> {
        await apiClient.post('/auth/logout', { refreshToken });
        clearTokens();
    },

    async refresh(refreshToken: string): Promise<AuthTokens> {
        const { data } = await apiClient.post('/auth/refresh-token', { refreshToken });
        storeTokens(data.data);
        return data.data;
    },

    async me(): Promise<AuthUser> {
        const { data } = await apiClient.get('/me');
        return data.data;
    },

    async forgotPassword(email: string): Promise<void> {
        await apiClient.post('/auth/forgot-password', { email });
    },

    async resetPassword(token: string, newPassword: string): Promise<void> {
        await apiClient.post('/auth/reset-password', { token, newPassword})
    },

    async verifyEmail(token: string): Promise<void> {
        await apiClient.get(`/auth/verify-email?token=${token}`);
    },

    async resendVerification(email: string): Promise<void> {
        await apiClient.post('/auth/resend-verification', {email});
    }
};

export default authService;