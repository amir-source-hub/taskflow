import authService from "@/services/authService";
import type { AuthUser } from "@/services/authServiceInterface";
import { createContext, useCallback, useEffect, useState } from "react";
import type { ReactNode } from 'react';


interface AuthContextValue {
    user: AuthUser | null,
    isAuthenticated: boolean,
    loading: boolean,
    login: (email: string, password: string) => Promise<void>,
    register: (name: string, email: string, password: string) => Promise<void>,
    logout: () => Promise<void>,
    setUserFromOAuth: (user: AuthUser) => void; 
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
    const [ user, setUser ] = useState<AuthUser | null>(null);
    const [ loading, setLoading ] = useState<boolean>(true);

    // ─── On mount: check if user is already logged in ──────────────────────────
    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const currentUser = await authService.me();
                setUser(currentUser);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const reponse = await authService.login(email, password);
        setUser(reponse.user);
    }, []);

    const register = useCallback(async (name: string, email: string, password: string) => {
        await authService.register(name, email, password);
        // setUser(response.user)
    },[]);

    const logout = useCallback(async () => {
        const refreshToken = localStorage.getItem('refreshToken') ?? '';
        await authService.logout(refreshToken);
        setUser(null);
    }, []);

    const setUserFromOAuth = useCallback((oauthUser: AuthUser) => {
        setUser(oauthUser);
    }, []);

    const value: AuthContextValue = {
        user, 
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        setUserFromOAuth
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
};

export type { AuthContextValue };
export { AuthContext };