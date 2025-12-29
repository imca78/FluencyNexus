/**
 * @fileoverview Smart Review page component.
 * Spaced repetition quiz interface for reviewing past errors.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon, Badge, Button, Card } from '../../components/common';

/**
 * Quiz option interface.
 */
interface QuizOption {
    id: string;
    text: string;
    isCorrect: boolean;
}

/**
 * Smart Review page component.
 * 
 * @returns {JSX.Element} Smart Review page element.
 */
const SmartReviewPage: React.FC = () => {
    const navigate = useNavigate();
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isChecked, setIsChecked] = useState(false);

    const currentCard = 3;
    const totalCards = 10;
    const streak = 5;


    const options: QuizOption[] = [
        { id: '1', text: 'I went', isCorrect: true },
        { id: '2', text: 'I have gone', isCorrect: false },
        { id: '3', text: 'I go', isCorrect: false },
    ];

    /**
     * Handles answer checking.
     */
    const handleCheck = (): void => {
        if (selectedOption) {
            setIsChecked(true);
        }
    };

    /**
     * Handles moving to next question.
     */
    const handleNext = (): void => {
        setSelectedOption(null);
        setIsChecked(false);
        // In production, this would advance to the next card
    };

    /**
     * Gets option style based on selection and check state.
     * 
     * @param {QuizOption} option - The option to style.
     * @returns {string} CSS classes.
     */
    const getOptionStyle = (option: QuizOption): string => {
        const base = 'relative flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 transition-all';

        if (!isChecked) {
            if (selectedOption === option.id) {
                return `${base} border-primary bg-primary/5 dark:bg-primary/10`;
            }
            return `${base} border-gray-200 dark:border-surface-lighter bg-white dark:bg-surface-dark hover:border-primary/50`;
        }

        // After checking
        if (option.isCorrect) {
            return `${base} border-green-500 bg-green-500/10`;
        }
        if (selectedOption === option.id && !option.isCorrect) {
            return `${base} border-red-500 bg-red-500/10`;
        }
        return `${base} border-gray-200 dark:border-surface-lighter bg-white dark:bg-surface-dark opacity-50`;
    };

    /**
     * Gets radio indicator style.
     * 
     * @param {QuizOption} option - The option.
     * @returns {string} CSS classes.
     */
    const getRadioStyle = (option: QuizOption): string => {
        const base = 'flex h-5 w-5 items-center justify-center rounded-full border-2';

        if (!isChecked) {
            if (selectedOption === option.id) {
                return `${base} border-primary bg-primary`;
            }
            return `${base} border-gray-300 dark:border-gray-600`;
        }

        if (option.isCorrect) {
            return `${base} border-green-500 bg-green-500`;
        }
        if (selectedOption === option.id) {
            return `${base} border-red-500 bg-red-500`;
        }
        return `${base} border-gray-300 dark:border-gray-600`;
    };

    return (
        <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto shadow-2xl overflow-hidden bg-background-light dark:bg-background-dark">
            {/* Header */}
            <header className="flex items-center justify-between p-4 pb-2 bg-background-light dark:bg-background-dark z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="text-gray-900 dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-surface-lighter transition-colors"
                >
                    <Icon name="close" className="text-2xl" />
                </button>
                <h2 className="text-lg font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
                    Smart Review
                </h2>
                <button className="text-gray-900 dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-surface-lighter transition-colors">
                    <Icon name="more_horiz" className="text-2xl" />
                </button>
            </header>

            {/* Progress */}
            <div className="px-4 pb-4 bg-background-light dark:bg-background-dark">
                <div className="flex justify-between items-end mb-2">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Card {currentCard} of {totalCards}
                    </p>
                    <p className="text-xs font-bold text-primary">
                        {Math.round((currentCard / totalCards) * 100)}%
                    </p>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-surface-lighter overflow-hidden">
                    <div
                        className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${(currentCard / totalCards) * 100}%` }}
                    />
                </div>
            </div>

            {/* Content */}
            <main className="flex-1 overflow-y-auto px-4 pb-24">
                {/* Streak Badge */}
                <div className="flex gap-2 flex-wrap mb-6">
                    <Badge variant="warning" className="flex items-center gap-1.5">
                        <Icon name="local_fire_department" size="sm" />
                        Streak: {streak} Days
                    </Badge>
                </div>

                {/* Question Card */}
                <Card variant="elevated" className="overflow-hidden mb-6">
                    {/* Image */}
                    <div className="relative w-full aspect-video bg-gray-800">
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-80"
                            style={{
                                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJOkQeyTRNt4IH0ip3Gejj8hrVZRhelpO61q2ij8bkSs3S2zV6grKsnbmWttEIpVoPNhV3H-JaySHZA4UHaQzPkX8JZSgTiHhrqrHWK0nYTA4mMuNUYAZEIA7LN10ARXf8QXrlo0w6mbaWxsJBA6KW5O77Q1rhSNfNz863CSJV1rWrf3etggRjwzgD0_ClzAFj8UbdGbayMrN6CC535CndZe0XzxhylwvZCQS2KFPPm6S-EiMTRIUiIYimIIstXg21dPEQND5EX7U")'
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button className="absolute bottom-3 right-3 size-10 flex items-center justify-center rounded-full bg-primary/90 text-white backdrop-blur-sm shadow-lg hover:scale-105 active:scale-95 transition-transform">
                            <Icon name="volume_up" />
                        </button>
                    </div>

                    {/* Question */}
                    <div className="p-5 flex flex-col gap-4">
                        <h3 className="text-xl font-medium leading-snug text-gray-800 dark:text-white">
                            I{' '}
                            <span className="text-red-500 dark:text-red-400 font-bold decoration-wavy underline decoration-2 underline-offset-4">
                                have went
                            </span>{' '}
                            to the store yesterday.
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                            Select the correct form to fix the sentence.
                        </p>
                    </div>
                </Card>

                {/* Options */}
                <div className="flex flex-col gap-3">
                    {options.map((option) => (
                        <label
                            key={option.id}
                            className={getOptionStyle(option)}
                            onClick={() => !isChecked && setSelectedOption(option.id)}
                        >
                            <div className="flex items-center gap-3">
                                <div className={getRadioStyle(option)}>
                                    {(selectedOption === option.id || (isChecked && option.isCorrect)) && (
                                        <div className="h-2 w-2 rounded-full bg-white" />
                                    )}
                                </div>
                                <span className={`text-base font-medium ${isChecked && option.isCorrect
                                    ? 'text-green-600 dark:text-green-400'
                                    : isChecked && selectedOption === option.id && !option.isCorrect
                                        ? 'text-red-600 dark:text-red-400'
                                        : 'text-gray-700 dark:text-gray-200'
                                    }`}>
                                    {option.text}
                                </span>
                            </div>
                            {isChecked && option.isCorrect && (
                                <Icon name="check_circle" className="text-green-500" />
                            )}
                            {isChecked && selectedOption === option.id && !option.isCorrect && (
                                <Icon name="cancel" className="text-red-500" />
                            )}
                        </label>
                    ))}
                </div>

                {/* Feedback */}
                {isChecked && (
                    <div className={`mt-4 p-4 rounded-xl ${options.find(o => o.id === selectedOption)?.isCorrect
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-red-500/10 border border-red-500/30'
                        }`}>
                        <div className="flex items-center gap-2 mb-2">
                            <Icon
                                name={options.find(o => o.id === selectedOption)?.isCorrect ? 'check_circle' : 'info'}
                                className={options.find(o => o.id === selectedOption)?.isCorrect ? 'text-green-500' : 'text-red-500'}
                            />
                            <span className={`font-bold ${options.find(o => o.id === selectedOption)?.isCorrect ? 'text-green-600' : 'text-red-600'
                                }`}>
                                {options.find(o => o.id === selectedOption)?.isCorrect ? '¡Correcto!' : 'Incorrecto'}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            "I went" es correcto porque usamos el pasado simple para acciones completadas en un momento específico ("yesterday").
                        </p>
                    </div>
                )}
            </main>

            {/* Bottom Action */}
            <div className="absolute bottom-0 left-0 w-full p-4 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800">
                <Button
                    onClick={isChecked ? handleNext : handleCheck}
                    fullWidth
                    size="lg"
                    disabled={!selectedOption}
                    icon={isChecked ? 'arrow_forward' : undefined}
                    iconPosition="right"
                >
                    {isChecked ? 'Next' : 'Check Answer'}
                </Button>
            </div>
        </div>
    );
};

export default SmartReviewPage;
