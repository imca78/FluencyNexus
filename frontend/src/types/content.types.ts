/**
 * @fileoverview Type definitions for Content domain entities.
 */

/**
 * Content item types available in the platform.
 */
export type ContentType = 'lesson' | 'micro-lesson' | 'article' | 'quiz' | 'video';

/**
 * Content difficulty levels.
 */
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

/**
 * Status of a lesson or content item.
 */
export type ContentStatus = 'locked' | 'available' | 'in-progress' | 'completed';

/**
 * Step within a lesson.
 */
export interface LessonStep {
    id: string;
    title: string;
    durationMinutes: number;
    status: ContentStatus;
    order: number;
}

/**
 * A vocabulary word with its definition and context.
 */
export interface GlossaryItem {
    id: string;
    word: string;
    phonetic: string;
    partOfSpeech: string;
    translation: string;
    contextSentence: string;
    audioUrl?: string;
    saved: boolean;
}

/**
 * Lesson entity.
 */
export interface Lesson {
    id: string;
    title: string;
    description: string;
    type: ContentType;
    difficulty: DifficultyLevel;
    thumbnailUrl: string;
    durationMinutes: number;
    unit: string;
    steps: LessonStep[];
    status: ContentStatus;
    progressPercentage: number;
}

/**
 * Imported content (article, PDF).
 */
export interface ImportedContent {
    id: string;
    title: string;
    source: string;
    sourceType: 'web' | 'pdf' | 'text';
    status: 'processing' | 'ready' | 'failed';
    glossary: GlossaryItem[];
    createdAt: string;
    content?: string;
}

/**
 * Quiz question for lessons or Smart Review.
 */
export interface QuizQuestion {
    id: string;
    type: 'multiple-choice' | 'fill-blank' | 'grammar-fix';
    question: string;
    options: string[];
    correctAnswer: string;
    explanation?: string;
    imageUrl?: string;
}
