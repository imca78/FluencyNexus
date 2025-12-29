/**
 * @fileoverview Bottom navigation component for mobile-first layout.
 */

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Icon } from '../common';

/**
 * Navigation item configuration.
 */
interface NavItem {
    path: string;
    icon: string;
    label: string;
}

/**
 * Navigation items for the bottom bar.
 */
const NAV_ITEMS: NavItem[] = [
    { path: '/dashboard', icon: 'dashboard', label: 'Inicio' },
    { path: '/import', icon: 'school', label: 'Import' },
    { path: '/tutors', icon: 'cast_for_education', label: 'Tutores' },
    { path: '/profile', icon: 'person', label: 'Perfil' },
];

/**
 * Bottom navigation bar component.
 * Provides mobile-friendly navigation between main app sections.
 * 
 * @returns {JSX.Element} Bottom navigation element.
 */
export const BottomNav: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    /**
     * Checks if a path is currently active.
     * 
     * @param {string} path - Path to check.
     * @returns {boolean} True if path is active.
     */
    const isActive = (path: string): boolean => location.pathname === path;

    /**
     * Gets the appropriate CSS classes for a nav item.
     * 
     * @param {string} path - Path of the nav item.
     * @returns {string} CSS classes.
     */
    const getItemClasses = (path: string): string => {
        const base = 'flex flex-col items-center gap-1 w-full transition-colors';
        const active = 'text-primary dark:text-white';
        const inactive = 'text-gray-400 dark:text-text-secondary hover:text-primary dark:hover:text-white';
        return `${base} ${isActive(path) ? active : inactive}`;
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-surface-light dark:bg-[#111822] border-t border-gray-200 dark:border-surface-lighter pb-safe z-50">
            <nav className="flex items-center justify-around h-16 max-w-lg mx-auto">
                {NAV_ITEMS.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={getItemClasses(item.path)}
                        aria-label={item.label}
                        aria-current={isActive(item.path) ? 'page' : undefined}
                    >
                        <Icon
                            name={item.icon}
                            filled={isActive(item.path)}
                        />
                        <span className="text-[10px] font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
};

export default BottomNav;
