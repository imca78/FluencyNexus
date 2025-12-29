/**
 * @fileoverview Common UI components for the application.
 */

import React from 'react';

/**
 * Props for Icon component.
 */
interface IconProps {
    name: string;
    className?: string;
    filled?: boolean;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Size mappings for Material Symbols.
 */
const sizeClasses = {
    sm: 'text-[16px]',
    md: 'text-[20px]',
    lg: 'text-[24px]',
    xl: 'text-[28px]',
};

/**
 * Material Symbols icon wrapper component.
 * 
 * @param {IconProps} props - Component props.
 * @returns {JSX.Element} Icon element.
 */
export const Icon: React.FC<IconProps> = ({
    name,
    className = '',
    filled = false,
    size = 'lg'
}) => {
    return (
        <span
            className={`material-symbols-outlined ${sizeClasses[size]} ${filled ? 'fill-current' : ''} ${className}`}
        >
            {name}
        </span>
    );
};

/**
 * Props for ProgressBar component.
 */
interface ProgressBarProps {
    value: number;
    max?: number;
    color?: 'primary' | 'success' | 'warning' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    showLabel?: boolean;
    className?: string;
}

/**
 * Color mappings for progress bar.
 */
const colorClasses = {
    primary: 'bg-primary',
    success: 'bg-emerald-500',
    warning: 'bg-orange-500',
    danger: 'bg-red-500',
};

/**
 * Size mappings for progress bar height.
 */
const barSizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
};

/**
 * Progress bar component.
 * 
 * @param {ProgressBarProps} props - Component props.
 * @returns {JSX.Element} Progress bar element.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
    value,
    max = 100,
    color = 'primary',
    size = 'md',
    showLabel = false,
    className = '',
}) => {
    const percentage = Math.min((value / max) * 100, 100);

    return (
        <div className={`w-full ${className}`}>
            {showLabel && (
                <div className="flex justify-between items-end mb-1">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Progreso
                    </span>
                    <span className="text-sm font-bold text-primary">{Math.round(percentage)}%</span>
                </div>
            )}
            <div className={`progress-bar ${barSizeClasses[size]}`}>
                <div
                    className={`progress-bar-fill ${colorClasses[color]}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

/**
 * Props for Avatar component.
 */
interface AvatarProps {
    src: string;
    alt?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    online?: boolean;
    className?: string;
}

/**
 * Size mappings for avatar.
 */
const avatarSizeClasses = {
    sm: 'size-8',
    md: 'size-10',
    lg: 'size-16',
    xl: 'size-24',
};

/**
 * Avatar component with optional online indicator.
 * 
 * @param {AvatarProps} props - Component props.
 * @returns {JSX.Element} Avatar element.
 */
export const Avatar: React.FC<AvatarProps> = ({
    src,
    alt = 'Avatar',
    size = 'md',
    online,
    className = '',
}) => {
    return (
        <div className={`relative ${className}`}>
            <div
                className={`${avatarSizeClasses[size]} rounded-full bg-cover bg-center bg-gray-200 dark:bg-gray-700 ring-2 ring-white dark:ring-gray-800`}
                style={{ backgroundImage: `url("${src}")` }}
                role="img"
                aria-label={alt}
            />
            {online !== undefined && (
                <div
                    className={`absolute bottom-0 right-0 size-3 rounded-full border-2 border-white dark:border-gray-800 ${online ? 'bg-green-500' : 'bg-gray-400'}`}
                />
            )}
        </div>
    );
};

/**
 * Props for Badge component.
 */
interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
    size?: 'sm' | 'md';
    className?: string;
}

/**
 * Badge variant styles.
 */
const badgeVariants = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-emerald-500/10 text-emerald-500',
    warning: 'bg-orange-500/10 text-orange-500',
    danger: 'bg-red-500/10 text-red-500',
    neutral: 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300',
};

/**
 * Badge size styles.
 */
const badgeSizes = {
    sm: 'text-[10px] px-1.5 py-0.5',
    md: 'text-xs px-2 py-1',
};

/**
 * Badge component for labels and status indicators.
 * 
 * @param {BadgeProps} props - Component props.
 * @returns {JSX.Element} Badge element.
 */
export const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
}) => {
    return (
        <span
            className={`inline-flex items-center font-bold uppercase tracking-wider rounded ${badgeVariants[variant]} ${badgeSizes[size]} ${className}`}
        >
            {children}
        </span>
    );
};

/**
 * Props for Card component.
 */
interface CardProps {
    children: React.ReactNode;
    variant?: 'default' | 'elevated' | 'outlined';
    className?: string;
    onClick?: () => void;
}

/**
 * Card component for content containers.
 * 
 * @param {CardProps} props - Component props.
 * @returns {JSX.Element} Card element.
 */
export const Card: React.FC<CardProps> = ({
    children,
    variant = 'default',
    className = '',
    onClick,
}) => {
    const baseClasses = variant === 'elevated' ? 'card-elevated' : 'card';
    const interactiveClasses = onClick ? 'cursor-pointer hover:border-primary/50 transition-all' : '';

    return (
        <div
            className={`${baseClasses} ${interactiveClasses} ${className}`}
            onClick={onClick}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
        >
            {children}
        </div>
    );
};

/**
 * Props for Button component.
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    icon?: string;
    iconPosition?: 'left' | 'right';
    loading?: boolean;
    fullWidth?: boolean;
}

/**
 * Button variant styles.
 */
const buttonVariants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300',
};

/**
 * Button size styles.
 */
const buttonSizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-12 px-5 text-base',
    lg: 'h-14 px-6 text-lg',
};

/**
 * Button component with variants, sizes, and loading state.
 * 
 * @param {ButtonProps} props - Component props.
 * @returns {JSX.Element} Button element.
 */
export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'left',
    loading = false,
    fullWidth = false,
    className = '',
    disabled,
    ...props
}) => {
    return (
        <button
            className={`${buttonVariants[variant]} ${buttonSizes[size]} ${fullWidth ? 'w-full' : ''} ${className} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <Icon name="autorenew" className="animate-spin" size="md" />
            ) : (
                <>
                    {icon && iconPosition === 'left' && <Icon name={icon} size="md" />}
                    <span className="truncate">{children}</span>
                    {icon && iconPosition === 'right' && <Icon name={icon} size="md" />}
                </>
            )}
        </button>
    );
};
