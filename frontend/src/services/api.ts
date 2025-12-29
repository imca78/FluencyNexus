/**
 * @fileoverview API service configuration and utilities.
 * Provides centralized HTTP client for all microservice communications.
 */

import axios from 'axios';
import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios';

/**
 * Standard API error response structure.
 */
export interface ApiError {
    code: string;
    message: string;
    details?: string;
}

/**
 * Standard API response wrapper.
 */
export interface ApiResponse<T> {
    data: T;
    success: boolean;
    error?: ApiError;
}

/**
 * Microservice endpoint configuration.
 */
const MICROSERVICE_URLS = {
    user: import.meta.env.VITE_USER_SERVICE_URL || 'http://localhost:8001',
    content: import.meta.env.VITE_CONTENT_SERVICE_URL || 'http://localhost:8002',
    tutor: import.meta.env.VITE_TUTOR_SERVICE_URL || 'http://localhost:8003',
    review: import.meta.env.VITE_REVIEW_SERVICE_URL || 'http://localhost:8004',
} as const;

type ServiceName = keyof typeof MICROSERVICE_URLS;

/**
 * Creates an Axios instance configured for a specific microservice.
 * 
 * @param {ServiceName} serviceName - Name of the target microservice.
 * @returns {AxiosInstance} Configured Axios instance.
 */
const createServiceClient = (serviceName: ServiceName): AxiosInstance => {
    const client = axios.create({
        baseURL: MICROSERVICE_URLS[serviceName],
        timeout: 10000,
        headers: {
            'Content-Type': 'application/json',
        },
    });

    // Request interceptor to add auth token
    client.interceptors.request.use(
        (config) => {
            const token = localStorage.getItem('authToken');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    client.interceptors.response.use(
        (response: AxiosResponse) => response,
        (error: AxiosError<ApiError>) => {
            const apiError: ApiError = {
                code: error.response?.data?.code || 'UNKNOWN_ERROR',
                message: error.response?.data?.message || error.message || 'An unexpected error occurred',
                details: error.response?.data?.details,
            };
            console.error(`[${serviceName.toUpperCase()}_SERVICE_ERROR]`, apiError);
            return Promise.reject(apiError);
        }
    );

    return client;
};

// Export pre-configured service clients
export const userService = createServiceClient('user');
export const contentService = createServiceClient('content');
export const tutorService = createServiceClient('tutor');
export const reviewService = createServiceClient('review');

export default {
    user: userService,
    content: contentService,
    tutor: tutorService,
    review: reviewService,
};
