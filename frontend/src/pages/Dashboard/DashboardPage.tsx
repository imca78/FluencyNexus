/**
 * @fileoverview Dashboard page component.
 * Main landing page showing user progress, skills breakdown, and next steps.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MainLayout } from '../../components/layout';
import { Icon, Avatar, Badge, Card, Button } from '../../components/common';

/**
 * Skill card data interface.
 */
interface SkillCardData {
    name: string;
    value: number;
    icon: string;
    color: 'purple' | 'emerald' | 'blue' | 'orange';
}

/**
 * Color mapping for skill cards.
 */
const skillColors = {
    purple: {
        bg: 'bg-purple-500/20',
        text: 'text-purple-500',
        fill: 'bg-purple-500',
    },
    emerald: {
        bg: 'bg-emerald-500/20',
        text: 'text-emerald-500',
        fill: 'bg-emerald-500',
    },
    blue: {
        bg: 'bg-blue-500/20',
        text: 'text-blue-500',
        fill: 'bg-blue-500',
    },
    orange: {
        bg: 'bg-orange-500/20',
        text: 'text-orange-500',
        fill: 'bg-orange-500',
    },
};

/**
 * Dashboard page component.
 * Displays user progress, skill breakdown, and lesson recommendations.
 * 
 * @returns {JSX.Element} Dashboard page element.
 */
const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    // Fallback for unauthenticated users
    const progress = user?.progress || {
        currentLevel: 'B1',
        progressPercentage: 75,
        lessonsToNextLevel: 3,
        skills: { vocabulary: 80, grammar: 65, listening: 70, speaking: 55 },
        streak: 12,
    };

    const profile = user?.profile || {
        name: 'Usuario',
        avatarUrl: 'https://via.placeholder.com/150',
    };

    /**
     * Skill cards configuration.
     */
    const skillCards: SkillCardData[] = [
        { name: 'Vocabulario', value: progress.skills.vocabulary, icon: 'book_2', color: 'purple' },
        { name: 'Gramática', value: progress.skills.grammar, icon: 'spellcheck', color: 'emerald' },
        { name: 'Escucha', value: progress.skills.listening || 70, icon: 'headphones', color: 'blue' },
        { name: 'Habla', value: progress.skills.speaking || 55, icon: 'mic', color: 'orange' },
    ];

    /**
     * Next level text based on current level.
     */
    const getNextLevel = (current: string): string => {
        const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
        const currentIndex = levels.indexOf(current);
        return currentIndex < levels.length - 1 ? levels[currentIndex + 1] : 'C2';
    };

    return (
        <MainLayout>
            {/* Top AppBar */}
            <header className="sticky top-0 z-10 bg-surface-light dark:bg-background-dark border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between p-4 pb-2">
                    <div className="flex items-center gap-3">
                        <Avatar
                            src={profile.avatarUrl}
                            size="md"
                            online={true}
                        />
                        <div>
                            <p className="text-sm text-gray-500 dark:text-text-secondary font-normal leading-tight">
                                Bienvenido de nuevo,
                            </p>
                            <p className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                                {profile.name.split(' ')[0]}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="warning" className="flex items-center gap-1">
                            <Icon name="local_fire_department" size="sm" />
                            <span>{progress.streak} días</span>
                        </Badge>
                        <button className="flex items-center justify-center rounded-full size-10 hover:bg-gray-100 dark:hover:bg-surface-lighter transition-colors">
                            <Icon name="notifications" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Progress Hero Section */}
            <section className="px-4 py-6">
                <Card variant="elevated" className="bg-gradient-to-br from-slate-800 to-slate-900 dark:from-surface-dark dark:to-background-dark border-gray-700 dark:border-surface-lighter overflow-hidden relative">
                    {/* Decorative blur */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10" />

                    <div className="relative z-10 flex flex-col items-center justify-center text-center gap-4 p-6">
                        {/* Circular Progress */}
                        <div className="relative size-40">
                            <svg className="size-full rotate-[-90deg]" viewBox="0 0 36 36">
                                <path
                                    className="text-gray-700 dark:text-surface-lighter"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                />
                                <path
                                    className="text-primary drop-shadow-[0_0_10px_rgba(19,109,236,0.5)]"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeDasharray={`${progress.progressPercentage}, 100`}
                                    strokeLinecap="round"
                                    strokeWidth="3"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-white">{progress.currentLevel}</span>
                                <span className="text-xs font-medium text-gray-400">
                                    {progress.currentLevel === 'B1' ? 'Intermedio' :
                                        progress.currentLevel === 'B2' ? 'Intermedio Alto' :
                                            progress.currentLevel}
                                </span>
                            </div>
                        </div>

                        {/* Progress Text */}
                        <div className="flex flex-col gap-1">
                            <h2 className="text-white text-lg font-bold">
                                {progress.progressPercentage}% hacia el nivel {getNextLevel(progress.currentLevel)}
                            </h2>
                            <p className="text-gray-400 text-sm">
                                ¡Estás a {progress.lessonsToNextLevel} lecciones de subir de nivel!
                            </p>
                        </div>

                        {/* CTA Button */}
                        <Button
                            onClick={() => navigate('/smart-review')}
                            className="w-full mt-2"
                            icon="auto_awesome"
                        >
                            Ver Smart Review
                        </Button>
                    </div>
                </Card>
            </section>

            {/* Skills Breakdown */}
            <section className="px-4 pb-4">
                <h3 className="text-gray-900 dark:text-white text-lg font-bold mb-4 px-1">
                    Desglose de Habilidades
                </h3>
                <div className="grid grid-cols-2 gap-3">
                    {skillCards.map((skill) => (
                        <Card key={skill.name} className="p-4 flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                                <div className={`${skillColors[skill.color].bg} p-2 rounded-lg ${skillColors[skill.color].text}`}>
                                    <Icon name={skill.icon} size="md" />
                                </div>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">
                                    {skill.value}%
                                </span>
                            </div>
                            <div>
                                <p className="text-gray-500 dark:text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
                                    {skill.name}
                                </p>
                                <div className="progress-bar h-1.5">
                                    <div
                                        className={`h-full ${skillColors[skill.color].fill} rounded-full`}
                                        style={{ width: `${skill.value}%` }}
                                    />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Next Steps */}
            <section className="pt-2">
                <div className="flex items-center justify-between px-5 mb-3">
                    <h3 className="text-gray-900 dark:text-white text-lg font-bold">
                        Siguientes Pasos
                    </h3>
                    <button className="text-primary text-sm font-medium hover:underline">
                        Ver todo
                    </button>
                </div>

                {/* Horizontal scroll cards */}
                <div className="flex overflow-x-auto px-4 gap-4 no-scrollbar pb-4">
                    {/* Micro-lesson Card */}
                    <Card
                        onClick={() => navigate('/pre-class')}
                        className="min-w-[280px] overflow-hidden flex-shrink-0 cursor-pointer hover:border-primary/50"
                    >
                        <div
                            className="h-32 w-full bg-cover bg-center relative"
                            style={{
                                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOeIMT97ujinJcyZ3akvH2HhnscKPpFZD3crUcQME93qdDs7orGWpAGTpXSbvpn9PwlAV-b_5A5mW0JE-_NZJDKRo9JhKXxuM6tb1IYgdLA2gTGLuGkpkCUfVR10yvFC_pOeGkV2pa3TqrlY1dtvkoq3SUU9u4P-g0wlKJUBAze4F_NgokyBIMADjSmuyfAF9KBhR40bSkj77MytaQIvU9hd-gJw5k_wJCrBHLdbBENUHNdCO4C0sq29r4gZ72qk47vgenvj7v9fo")'
                            }}
                        >
                            <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-xs text-white font-medium flex items-center gap-1">
                                <Icon name="schedule" size="sm" /> 5 min
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-80" />
                            <div className="absolute bottom-3 left-3">
                                <Badge variant="primary">Micro-lección</Badge>
                            </div>
                        </div>
                        <div className="p-4">
                            <h4 className="text-gray-900 dark:text-white font-bold text-base mb-1 truncate">
                                Lección 4: Past Perfect
                            </h4>
                            <p className="text-gray-500 dark:text-text-secondary text-sm mb-4 line-clamp-2">
                                Aprende a describir acciones que ocurrieron antes de otra acción.
                            </p>
                            <Button variant="secondary" fullWidth icon="play_circle" size="sm">
                                Empezar
                            </Button>
                        </div>
                    </Card>

                    {/* Tutor Class Card */}
                    <Card
                        onClick={() => navigate('/virtual-class')}
                        className="min-w-[280px] overflow-hidden flex-shrink-0 cursor-pointer hover:border-primary/50"
                    >
                        <div
                            className="h-32 w-full bg-cover bg-center relative"
                            style={{
                                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDn8gEvsS7IEwKJ3a2WhJ7_vHkihhMeqzU7id6HbuOelrYXhQeg2u3f6txYT7pkLyfOHIAJ9Sjv9o70sQfdc5nZDnnB2GyHTSEZBi4xsSEuEMG3Ftj0s-oZeUbsaeX4f-r0lpP7k37HOHuEw84H8XoBai-p--9iw1pPdjJtDQ-syLZBj9-MrmbI8DFjTyn6VMuJ5QFAhtiKrOdQ7qjXRKB9VW0Z-caYmBWE69a5DmcT_duO8h9KPYO23wVS19Usk5Ia2LKmqOtLARY")'
                            }}
                        >
                            <div className="absolute top-2 left-2 bg-red-500/90 backdrop-blur-sm px-2 py-0.5 rounded text-xs text-white font-medium flex items-center gap-1">
                                En vivo
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent opacity-80" />
                            <div className="absolute bottom-3 left-3">
                                <Badge className="bg-indigo-500 text-white">Tutoría</Badge>
                            </div>
                        </div>
                        <div className="p-4">
                            <h4 className="text-gray-900 dark:text-white font-bold text-base mb-1 truncate">
                                Práctica: Business Talk
                            </h4>
                            <p className="text-gray-500 dark:text-text-secondary text-sm mb-4">
                                Hoy, 18:00 • con Sarah M.
                            </p>
                            <Button
                                fullWidth
                                icon="videocam"
                                size="sm"
                                className="bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20"
                            >
                                Unirse
                            </Button>
                        </div>
                    </Card>
                </div>
            </section>

            {/* Promo Banner */}
            <section className="px-4 py-4">
                <div className="bg-gradient-to-r from-primary to-indigo-600 rounded-xl p-5 flex items-center justify-between text-white shadow-lg">
                    <div>
                        <h4 className="font-bold text-lg">Club de Conversación</h4>
                        <p className="text-indigo-100 text-sm mb-3">Mejora tu fluidez.</p>
                        <button className="bg-white text-primary text-xs font-bold px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
                            Ver Horarios
                        </button>
                    </div>
                    <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
                        <Icon name="groups" className="text-4xl" />
                    </div>
                </div>
            </section>
        </MainLayout>
    );
};

export default DashboardPage;
