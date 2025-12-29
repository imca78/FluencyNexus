/**
 * @fileoverview User Profile page component.
 */

import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { MainLayout } from '../../components/layout';
import { Icon, Card } from '../../components/common';

/**
 * Menu item configuration.
 */
interface MenuItem {
    icon: string;
    label: string;
    description?: string;
    action?: () => void;
}

/**
 * Profile page component.
 * 
 * @returns {JSX.Element} Profile page element.
 */
const ProfilePage: React.FC = () => {
    const { user, logout } = useAuth();

    const profile = user?.profile || {
        name: 'Usuario',
        email: 'usuario@email.com',
        avatarUrl: 'https://via.placeholder.com/150',
        memberSince: '2023',
    };

    const progress = user?.progress || {
        currentLevel: 'B1',
        streak: 12,
        totalStudyMinutes: 1250,
    };

    /**
     * Menu sections configuration.
     */
    const menuSections: { title: string; items: MenuItem[] }[] = [
        {
            title: 'Aprendizaje',
            items: [
                { icon: 'bar_chart', label: 'Estadísticas', description: 'Ve tu progreso detallado' },
                { icon: 'bookmark', label: 'Glosario guardado', description: 'Palabras y frases guardadas' },
                { icon: 'history', label: 'Historial de clases', description: 'Revisa tus sesiones pasadas' },
            ],
        },
        {
            title: 'Cuenta',
            items: [
                { icon: 'person', label: 'Editar perfil', description: 'Foto, nombre, idioma' },
                { icon: 'notifications', label: 'Notificaciones', description: 'Configurar alertas' },
                { icon: 'dark_mode', label: 'Apariencia', description: 'Modo oscuro activado' },
            ],
        },
        {
            title: 'Soporte',
            items: [
                { icon: 'help', label: 'Centro de ayuda' },
                { icon: 'feedback', label: 'Enviar comentarios' },
                { icon: 'logout', label: 'Cerrar sesión', action: logout },
            ],
        },
    ];

    /**
     * Formats total study time.
     * 
     * @param {number} minutes - Total minutes.
     * @returns {string} Formatted time string.
     */
    const formatStudyTime = (minutes: number): string => {
        const hours = Math.floor(minutes / 60);
        return `${hours}h ${minutes % 60}m`;
    };

    return (
        <MainLayout>
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between p-4 pb-3">
                    <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pl-12 pr-12">
                        Mi Perfil
                    </h2>
                    <button className="absolute right-4 text-primary hover:text-blue-400 text-sm font-medium transition-colors">
                        Ayuda
                    </button>
                </div>
            </header>

            {/* Profile Header */}
            <section className="relative flex flex-col w-full p-4">
                <div className="flex flex-col items-center gap-6">
                    {/* Avatar with level badge */}
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-purple-500">
                            <div
                                className="w-full h-full rounded-full bg-cover bg-center border-4 border-background-dark"
                                style={{ backgroundImage: `url('${profile.avatarUrl}')` }}
                            />
                        </div>
                        <div className="absolute bottom-0 right-0 bg-surface-dark border border-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                            <Icon name="stars" size="sm" className="text-yellow-400" />
                            {progress.currentLevel}
                        </div>
                    </div>

                    {/* Name and info */}
                    <div className="flex flex-col items-center text-center gap-1">
                        <h1 className="text-2xl font-bold leading-tight text-gray-900 dark:text-white">
                            Hola, {profile.name.split(' ')[0]}
                        </h1>
                        <p className="text-text-secondary font-normal">
                            Estudiante desde {new Date(profile.memberSince).getFullYear()}
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Cards */}
            <section className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-3">
                    <Card className="p-4 flex flex-col items-center text-center">
                        <Icon name="local_fire_department" className="text-orange-500 text-2xl mb-1" />
                        <p className="text-xl font-bold text-gray-900 dark:text-white">{progress.streak}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Racha días</p>
                    </Card>
                    <Card className="p-4 flex flex-col items-center text-center">
                        <Icon name="schedule" className="text-blue-500 text-2xl mb-1" />
                        <p className="text-xl font-bold text-gray-900 dark:text-white">
                            {formatStudyTime(progress.totalStudyMinutes)}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Tiempo total</p>
                    </Card>
                    <Card className="p-4 flex flex-col items-center text-center">
                        <Icon name="emoji_events" className="text-yellow-500 text-2xl mb-1" />
                        <p className="text-xl font-bold text-gray-900 dark:text-white">15</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Logros</p>
                    </Card>
                </div>
            </section>

            {/* Menu Sections */}
            {menuSections.map((section) => (
                <section key={section.title} className="px-4 pb-4">
                    <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-1">
                        {section.title}
                    </h3>
                    <Card className="divide-y divide-gray-100 dark:divide-gray-800">
                        {section.items.map((item) => (
                            <button
                                key={item.label}
                                onClick={item.action}
                                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-surface-lighter/50 transition-colors text-left"
                            >
                                <div className="flex items-center justify-center size-10 rounded-full bg-gray-100 dark:bg-surface-lighter text-gray-600 dark:text-gray-300">
                                    <Icon name={item.icon} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className={`font-medium ${item.label === 'Cerrar sesión' ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
                                        {item.label}
                                    </p>
                                    {item.description && (
                                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                            {item.description}
                                        </p>
                                    )}
                                </div>
                                <Icon name="chevron_right" className="text-gray-400" />
                            </button>
                        ))}
                    </Card>
                </section>
            ))}

            {/* Version */}
            <div className="text-center py-6">
                <p className="text-xs text-gray-400 dark:text-gray-600">
                    FluencyNexus v1.0.0
                </p>
            </div>
        </MainLayout>
    );
};

export default ProfilePage;
