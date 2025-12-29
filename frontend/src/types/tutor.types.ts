/**
 * @fileoverview Type definitions for Tutor domain entities.
 */

/**
 * Tutor specialization areas.
 */
export type TutorSpecialty =
    | 'business'
    | 'exam-prep'
    | 'conversation'
    | 'grammar'
    | 'kids'
    | 'academic'
    | 'pronunciation';

/**
 * Tutor availability slot.
 */
export interface AvailabilitySlot {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    isBooked: boolean;
}

/**
 * Review left by a student for a tutor.
 */
export interface TutorReview {
    id: string;
    studentId: string;
    studentName: string;
    rating: number;
    comment: string;
    createdAt: string;
}

/**
 * Tutor profile entity.
 */
export interface Tutor {
    id: string;
    name: string;
    avatarUrl: string;
    country: string;
    countryFlag: string;
    languages: string[];
    specialties: TutorSpecialty[];
    bio: string;
    hourlyRate: number;
    currency: string;
    rating: number;
    totalReviews: number;
    totalLessons: number;
    isOnline: boolean;
    nextAvailable?: string;
    availability: AvailabilitySlot[];
}

/**
 * Booking for a tutor session.
 */
export interface TutorBooking {
    id: string;
    tutorId: string;
    tutorName: string;
    tutorAvatarUrl: string;
    date: string;
    startTime: string;
    endTime: string;
    topic: string;
    status: 'upcoming' | 'in-progress' | 'completed' | 'cancelled';
    meetingUrl?: string;
}

/**
 * Filters for searching tutors.
 */
export interface TutorFilters {
    specialty?: TutorSpecialty;
    priceMin?: number;
    priceMax?: number;
    rating?: number;
    language?: string;
    availability?: 'now' | 'today' | 'this-week';
}
