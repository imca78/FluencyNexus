/**
 * @fileoverview Main layout wrapper component.
 */

import React from 'react';
import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

/**
 * Props for MainLayout component.
 */
interface MainLayoutProps {
    children: ReactNode;
    showNav?: boolean;
    className?: string;
}

/**
 * Main layout component that wraps page content.
 * Includes bottom navigation and proper spacing.
 * 
 * @param {MainLayoutProps} props - Component props.
 * @returns {JSX.Element} Layout wrapper element.
 */
export const MainLayout: React.FC<MainLayoutProps> = ({
    children,
    showNav = true,
    className = '',
}) => {
    return (
        <div className={`min-h-screen bg-background-light dark:bg-background-dark ${className}`}>
            <main className={showNav ? 'pb-24' : ''}>
                {children}
            </main>
            {showNav && <BottomNav />}
        </div>
    );
};

export default MainLayout;
