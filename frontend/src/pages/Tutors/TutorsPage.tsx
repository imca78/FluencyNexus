/**
 * @fileoverview Tutor Marketplace page component.
 * Browse and filter available tutors.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../../components/layout';
import { Icon, Avatar, Button, Card } from '../../components/common';
import type { Tutor, TutorSpecialty } from '../../types';

/**
 * Mock tutors data.
 */
const MOCK_TUTORS: Tutor[] = [
    {
        id: '1',
        name: 'Sarah Jenkins',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiOLTDtKnt9smSMN3cS5EdAkrfrTY5iX8WjO9GlsqLMdv_IEb_fjyLlbJtCrvcgdqeVqt4NwfVRHzy-Y9rb1jyJVBTNVBhPVaoG09O53TOilWo_vljHg1lCigJ_t7DnuZbvGyUtAteQSc7RcelZpK7bdNoJC9oulM1-5oaa8l-86C5-Es8o15Y_EBm3sBpHTbYoUgR70JtZwQfmnYU-31-sgwXwMZr44YpFeI3IFGd8o5FfM4DHsvlCT975OT_ePmDGdHrw1i6X4o',
        country: 'UK',
        countryFlag: '🇬🇧',
        languages: ['English', 'Spanish'],
        specialties: ['business', 'exam-prep'],
        bio: 'Abogada certificada, especialista en contratos.',
        hourlyRate: 25,
        currency: 'USD',
        rating: 4.9,
        totalReviews: 127,
        totalLessons: 450,
        isOnline: true,
        nextAvailable: 'Hoy 4:00 PM',
        availability: [],
    },
    {
        id: '2',
        name: 'Michael Chen',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtkWiIbmHqmLbXOQH11peUcHd6i2RmZC498VJcnxxg255z_ArcHSkBCwprxE2oHcwdpN46Rkr36jYfwlQusI0Fim0dJYnyhMDVZpJO70OK0dF2VkDCpy-hw-LCrmDQTJK0t-SU0yawsOR56hwHoMmdUhBVqAr8v_yUCg3UY7fDsXCAJb19AoMkEesGZCaDG_qgayot-QOt9trbUT0ouuxHpr78cC7pw9Kecspt_x91BIzmV-DjChayVPWwyX31qRbQ53SfUZOQxfo',
        country: 'USA',
        countryFlag: '🇺🇸',
        languages: ['English', 'Mandarin'],
        specialties: ['conversation', 'pronunciation'],
        bio: 'Profesor nativo con 10 años de experiencia.',
        hourlyRate: 20,
        currency: 'USD',
        rating: 4.8,
        totalReviews: 89,
        totalLessons: 320,
        isOnline: false,
        nextAvailable: 'Mañana 10:00 AM',
        availability: [],
    },
];

/**
 * Filter chips configuration.
 */
const FILTER_CHIPS: { label: string; value: TutorSpecialty | 'all'; emoji?: string }[] = [
    { label: 'Británico', value: 'all', emoji: '🇬🇧' },
    { label: 'Programación', value: 'academic', emoji: '💻' },
    { label: 'Negocios', value: 'business', emoji: '💼' },
    { label: 'Conversación', value: 'conversation', emoji: '💬' },
];

/**
 * Tutors marketplace page component.
 * 
 * @returns {JSX.Element} Tutors page element.
 */
const TutorsPage: React.FC = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState<TutorSpecialty | 'all'>('all');

    /**
     * Filters tutors based on search and specialty.
     */
    const filteredTutors = MOCK_TUTORS.filter((tutor) => {
        const matchesSearch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tutor.bio.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'all' || tutor.specialties.includes(activeFilter);
        return matchesSearch && matchesFilter;
    });

    return (
        <MainLayout>
            {/* Header */}
            <header className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="flex items-center px-4 py-3 justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-gray-900 dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">
                        Encuentra tu Tutor
                    </h2>
                    <button className="absolute right-4 top-3 flex items-center justify-center size-10 rounded-full bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-700 text-primary hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <Icon name="filter_list" />
                    </button>
                </div>

                {/* Search */}
                <div className="px-4 pb-3">
                    <div className="flex w-full items-center rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-transparent overflow-hidden shadow-sm h-12 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                        <div className="flex items-center justify-center pl-4 text-gray-400">
                            <Icon name="search" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent border-none focus:ring-0 text-base placeholder-gray-400 text-gray-900 dark:text-white h-full px-3"
                            placeholder="Buscar por nombre, especialidad..."
                        />
                    </div>
                </div>

                {/* Filter Chips */}
                <div className="flex gap-2 px-4 pb-4 overflow-x-auto no-scrollbar snap-x">
                    <button
                        className="snap-start shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium transition-colors shadow-sm"
                    >
                        <Icon name="tune" size="sm" />
                        <span>Filtros</span>
                    </button>
                    {FILTER_CHIPS.map((chip) => (
                        <button
                            key={chip.value}
                            onClick={() => setActiveFilter(chip.value)}
                            className={`snap-start shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeFilter === chip.value
                                ? 'bg-primary text-white'
                                : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                }`}
                        >
                            {chip.emoji && <span>{chip.emoji}</span>}
                            <span>{chip.label}</span>
                        </button>
                    ))}
                </div>
            </header>

            {/* Tutor List */}
            <div className="flex-1 p-4 space-y-4">
                <div className="flex justify-between items-end mb-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Recomendados para ti
                    </h3>
                    <button className="text-sm text-primary font-medium hover:text-primary/80">
                        Ver todos
                    </button>
                </div>

                {filteredTutors.map((tutor) => (
                    <Card key={tutor.id} className="p-4 hover:border-primary/50 transition-all">
                        <div className="flex gap-4">
                            {/* Avatar */}
                            <Avatar
                                src={tutor.avatarUrl}
                                size="lg"
                                online={tutor.isOnline}
                            />

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-base font-bold text-gray-900 dark:text-white truncate">
                                            {tutor.name}
                                        </h4>
                                        <div className="flex items-center gap-1 text-amber-400 text-sm mt-0.5">
                                            <Icon name="star" size="sm" filled />
                                            <span className="font-bold text-gray-800 dark:text-gray-200">
                                                {tutor.rating}
                                            </span>
                                            <span className="text-gray-400 text-xs">
                                                ({tutor.totalReviews})
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-lg font-bold text-primary">
                                        ${tutor.hourlyRate}
                                        <span className="text-xs font-normal text-gray-400">/h</span>
                                    </p>
                                </div>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-1 leading-snug">
                                    {tutor.bio}
                                </p>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-medium">
                                <Icon name="schedule" size="sm" />
                                <span>Disp: {tutor.nextAvailable}</span>
                            </div>
                            <Button size="sm">
                                Reservar
                            </Button>
                        </div>
                    </Card>
                ))}

                {filteredTutors.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Icon name="search_off" className="text-5xl text-gray-400 mb-4" />
                        <p className="text-gray-500 dark:text-gray-400">
                            No se encontraron tutores con esos criterios.
                        </p>
                    </div>
                )}
            </div>
        </MainLayout>
    );
};

export default TutorsPage;
