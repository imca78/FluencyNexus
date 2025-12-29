/**
 * @fileoverview Type definitions for User domain entities.
 */

/**
 * Represents a user's proficiency level in the CEFR scale.
 */
export type ProficiencyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

/**
 * Skill categories tracked in the user's progress.
 */
export interface SkillBreakdown {
    vocabulary: number;
    grammar: number;
    listening: number;
    speaking: number;
    reading: number;
    writing: number;
}

/**
 * User progress towards next level.
 */
export interface UserProgress {
    currentLevel: ProficiencyLevel;
    progressPercentage: number;
    lessonsToNextLevel: number;
    skills: SkillBreakdown;
    streak: number;
    totalStudyMinutes: number;
}

/**
 * User profile information.
 */
export interface UserProfile {
    id: string;
    email: string;
    name: string;
    avatarUrl: string;
    memberSince: string;
    preferences: {
        darkMode: boolean;
        language: string;
        notifications: boolean;
    };
}

/**
 * Complete user data including profile and progress.
 */
export interface User {
    profile: UserProfile;
    progress: UserProgress;
}

/**
 * Authentication state.
 */
export interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
}
