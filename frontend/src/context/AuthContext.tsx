/**
 * @fileoverview Authentication context provider.
 * Provides simulated authentication state and methods throughout the app.
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthState, UserProfile, UserProgress } from '../types';

/**
 * Mock user data for development.
 */
const MOCK_USER: User = {
    profile: {
        id: 'user-001',
        email: 'alex.rivera@email.com',
        name: 'Alex Rivera',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX58VZr8bLW8NVw2GduTFVBRYOkKtqBXIKRo8n6YGDp5CE-5dVlSxdiRStHeW4LUi7vxlFUoB1imv-Mi9Zx78VKJcbeu0YYZJKx8SvdJhmi487OvqjnrLp-_WaAxWg4xS0O_BukuYkrdmVdx-S45XRzW2deBmSvK5bEWYB0Hgc9SHawykBcffiJ2eTaSh3DeXjt8U5TVnKFVWFmbf2JvfExiEisBEtQHVwCQiRoQrOoMN73JAuzV1GRm3qaF_17oZLSwf67FMk-S4',
        memberSince: '2023-06-15',
        preferences: {
            darkMode: true,
            language: 'es',
            notifications: true,
        },
    },
    progress: {
        currentLevel: 'B1',
        progressPercentage: 75,
        lessonsToNextLevel: 3,
        skills: {
            vocabulary: 80,
            grammar: 65,
            listening: 70,
            speaking: 55,
            reading: 85,
            writing: 60,
        },
        streak: 12,
        totalStudyMinutes: 1250,
    },
};

/**
 * Authentication context value interface.
 */
interface AuthContextValue extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    updateProgress: (progress: Partial<UserProgress>) => void;
    updateProfile: (profile: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Props for AuthProvider component.
 */
interface AuthProviderProps {
    children: ReactNode;
}

/**
 * Authentication provider component.
 * Wraps the application to provide auth state and methods.
 * 
 * @param {AuthProviderProps} props - Component props.
 * @returns {JSX.Element} Provider component.
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: true,
        error: null,
    });

    // Check for existing session on mount
    useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            try {
                const user = JSON.parse(storedUser) as User;
                setState({
                    isAuthenticated: true,
                    user,
                    token: storedToken,
                    loading: false,
                    error: null,
                });
            } catch {
                localStorage.removeItem('authToken');
                localStorage.removeItem('user');
                setState(prev => ({ ...prev, loading: false }));
            }
        } else {
            setState(prev => ({ ...prev, loading: false }));
        }
    }, []);

    /**
     * Simulated login function.
     * 
     * @param {string} email - User email.
     * @param {string} password - User password.
     * @throws {Error} If credentials are invalid.
     */
    const login = useCallback(async (email: string, password: string): Promise<void> => {
        setState(prev => ({ ...prev, loading: true, error: null }));

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Simulated authentication (accept any non-empty credentials)
        if (email && password) {
            const token = `mock-jwt-token-${Date.now()}`;
            const user = { ...MOCK_USER, profile: { ...MOCK_USER.profile, email } };

            localStorage.setItem('authToken', token);
            localStorage.setItem('user', JSON.stringify(user));

            setState({
                isAuthenticated: true,
                user,
                token,
                loading: false,
                error: null,
            });
        } else {
            setState(prev => ({
                ...prev,
                loading: false,
                error: 'Credenciales inválidas',
            }));
            throw new Error('Credenciales inválidas');
        }
    }, []);

    /**
     * Logs out the current user.
     */
    const logout = useCallback((): void => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setState({
            isAuthenticated: false,
            user: null,
            token: null,
            loading: false,
            error: null,
        });
    }, []);

    /**
     * Updates user progress data.
     * 
     * @param {Partial<UserProgress>} progress - Progress fields to update.
     */
    const updateProgress = useCallback((progress: Partial<UserProgress>): void => {
        setState(prev => {
            if (!prev.user) return prev;
            const updatedUser = {
                ...prev.user,
                progress: { ...prev.user.progress, ...progress },
            };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return { ...prev, user: updatedUser };
        });
    }, []);

    /**
     * Updates user profile data.
     * 
     * @param {Partial<UserProfile>} profile - Profile fields to update.
     */
    const updateProfile = useCallback((profile: Partial<UserProfile>): void => {
        setState(prev => {
            if (!prev.user) return prev;
            const updatedUser = {
                ...prev.user,
                profile: { ...prev.user.profile, ...profile },
            };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return { ...prev, user: updatedUser };
        });
    }, []);

    const value: AuthContextValue = {
        ...state,
        login,
        logout,
        updateProgress,
        updateProfile,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to access authentication context.
 * 
 * @returns {AuthContextValue} Authentication context value.
 * @throws {Error} If used outside of AuthProvider.
 */
export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
