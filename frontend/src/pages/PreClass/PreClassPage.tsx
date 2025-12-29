/**
 * @fileoverview Pre-Class module page component.
 * Gate screen that requires completing a micro-lesson before booking a tutor.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon, ProgressBar, Badge, Button, Card } from '../../components/common';

/**
 * Lesson step interface.
 */
interface LessonStep {
    id: string;
    title: string;
    duration: string;
    status: 'completed' | 'current' | 'locked';
}

/**
 * Pre-class page component.
 * Shows lesson progress and gates tutor booking until completion.
 * 
 * @returns {JSX.Element} Pre-class page element.
 */
const PreClassPage: React.FC = () => {
    const navigate = useNavigate();

    const [lessonSteps] = useState<LessonStep[]>([
        { id: '1', title: 'Introducción', duration: '1 min', status: 'completed' },
        { id: '2', title: 'Vocabulario Clave', duration: '2 min', status: 'current' },
        { id: '3', title: 'Quiz Rápido', duration: '2 min', status: 'locked' },
    ]);

    const completedSteps = lessonSteps.filter(s => s.status === 'completed').length;
    const progressPercent = (completedSteps / lessonSteps.length) * 100;
    const isUnlocked = completedSteps === lessonSteps.length;

    /**
     * Gets icon component for step status.
     * 
     * @param {LessonStep['status']} status - Step status.
     * @returns {JSX.Element} Icon element.
     */
    const getStepIcon = (status: LessonStep['status']): React.ReactElement => {
        switch (status) {
            case 'completed':
                return (
                    <div className="size-5 rounded-full border-2 border-primary flex items-center justify-center bg-primary text-white">
                        <Icon name="check" size="sm" />
                    </div>
                );
            case 'current':
                return (
                    <div className="size-5 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="size-2 rounded-full bg-primary animate-pulse" />
                    </div>
                );
            default:
                return (
                    <div className="size-5 rounded-full border-2 border-gray-300 dark:border-gray-600" />
                );
        }
    };

    /**
     * Gets text classes for step status.
     * 
     * @param {LessonStep['status']} status - Step status.
     * @returns {string} CSS classes.
     */
    const getStepTextClass = (status: LessonStep['status']): string => {
        switch (status) {
            case 'completed':
                return 'text-gray-400 line-through decoration-gray-400 opacity-60';
            case 'current':
                return 'text-gray-800 dark:text-white font-medium';
            default:
                return 'text-gray-500 dark:text-gray-500';
        }
    };

    return (
        <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto shadow-xl bg-background-light dark:bg-background-dark">
            {/* Header */}
            <header className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
                <button
                    onClick={() => navigate(-1)}
                    className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                    <Icon name="arrow_back" />
                </button>
                <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">
                    Módulo Pre-Clase
                </h2>
            </header>

            {/* Content */}
            <div className="flex-1 flex flex-col p-4 gap-6">
                {/* Lock Status */}
                <div className="flex flex-col items-center justify-center py-6">
                    <div className="relative">
                        <div className={`size-24 rounded-full flex items-center justify-center mb-4 shadow-inner ring-4 ring-background-light dark:ring-background-dark ${isUnlocked ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-200 dark:bg-gray-800'}`}>
                            <Icon
                                name={isUnlocked ? 'lock_open' : 'lock'}
                                className={`text-4xl ${isUnlocked ? 'text-green-500' : 'text-gray-400 dark:text-gray-500'}`}
                            />
                        </div>
                        <Badge
                            variant={isUnlocked ? 'success' : 'danger'}
                            className="absolute -right-1 -bottom-1 border-2 border-background-light dark:border-background-dark"
                        >
                            {isUnlocked ? 'Unlocked' : 'Locked'}
                        </Badge>
                    </div>
                    <h2 className="text-gray-900 dark:text-white tracking-tight text-2xl font-bold leading-tight text-center">
                        {isUnlocked ? '¡Tutoría Desbloqueada!' : 'Reserva Bloqueada'}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal pt-2 px-4 text-center max-w-xs">
                        {isUnlocked
                            ? 'Has completado la micro-lección. Ya puedes reservar tu sesión.'
                            : 'Completa la micro-lección para desbloquear tu sesión con un tutor.'
                        }
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="w-full">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Tu Progreso
                        </span>
                        <span className="text-sm font-bold text-primary">
                            {completedSteps}/{lessonSteps.length} Pasos
                        </span>
                    </div>
                    <ProgressBar value={progressPercent} />
                </div>

                {/* Lesson Card */}
                <div className="flex flex-col gap-3">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Lección Actual
                    </h3>
                    <Card variant="elevated" className="overflow-hidden">
                        {/* Thumbnail */}
                        <div
                            className="relative h-40 w-full bg-cover bg-center"
                            style={{
                                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_ePRxpuVta06LT-dkn3SVORAyXj_TKCkJiIDUEBNbZ3iemtjyzBeBRbeUbjEVZ5r8PId6ONtjqv2o_14Pw0M1YFCEvLHZT-Z1AKDCiX2JWKQ9lO_BQo1OXt07U-ot5o5-FrJjpbC_t4rxm38P003sR9qipDhdtq5QwzNjvAZWmN4wY2EA8WHhxWDjdgp28wnVOc4wupGehJKDVvlPEVxMGGdMQUObHq8gMeC_zkXAt6Um2tuUKpKrUdmxxdEwU--a9kbZj4sRo')"
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                                <Badge variant="primary">Unit 4</Badge>
                                <div className="flex items-center gap-1 text-white/90 bg-black/30 backdrop-blur-md px-2 py-1 rounded text-xs font-medium">
                                    <Icon name="schedule" size="sm" />
                                    5 min
                                </div>
                            </div>
                        </div>

                        {/* Lesson Content */}
                        <div className="p-4">
                            <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                                Conceptos Básicos de Conversación
                            </h4>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                                Domina el vocabulario esencial antes de reunirte con tu tutor.
                            </p>

                            {/* Steps List */}
                            <div className="mt-4 space-y-2">
                                {lessonSteps.map((step) => (
                                    <div key={step.id} className="flex items-center gap-3 text-sm">
                                        {getStepIcon(step.status)}
                                        <span className={getStepTextClass(step.status)}>
                                            {step.title} ({step.duration})
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA */}
                            <div className="mt-6">
                                <Button
                                    onClick={() => navigate('/content-reader')}
                                    fullWidth
                                    icon="play_circle"
                                >
                                    Continuar Lección
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Book Tutor Section */}
                <div className="mt-auto pt-6 pb-2">
                    <div className={`relative p-4 rounded-xl border border-dashed ${isUnlocked ? 'border-green-400 dark:border-green-600 bg-green-50 dark:bg-green-900/20' : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30'}`}>
                        <div className={`flex items-center justify-between ${isUnlocked ? '' : 'opacity-50'}`}>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    Reservar Tutoría
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {isUnlocked ? '¡Disponible ahora!' : 'Disponible al finalizar'}
                                </span>
                            </div>
                            <button
                                className={`flex items-center justify-center size-10 rounded-full transition-colors ${isUnlocked ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'}`}
                                disabled={!isUnlocked}
                                onClick={() => isUnlocked && navigate('/tutors')}
                            >
                                <Icon name="calendar_month" />
                            </button>
                        </div>
                    </div>
                    <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-3">
                        {isUnlocked
                            ? '¡Felicidades! Ya puedes agendar tu tutoría en vivo.'
                            : 'Estás a 4 minutos de desbloquear tu tutoría en vivo.'
                        }
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PreClassPage;
