/**
 * @fileoverview Welcome/Landing page component.
 * First screen users see, with options to register or login.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icon, Button } from '../../components/common';

/**
 * Welcome page component.
 * Displays hero section with login/register options.
 * 
 * @returns {JSX.Element} Welcome page element.
 */
const WelcomePage: React.FC = () => {
    const navigate = useNavigate();
    const { login, loading } = useAuth();
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    /**
     * Handles simulated login.
     * In production, this would show a login form.
     */
    const handleLogin = async (): Promise<void> => {
        setIsLoggingIn(true);
        try {
            await login('demo@fluencynexus.com', 'demo123');
            navigate('/dashboard');
        } catch (error) {
            console.error('Login failed:', error);
        } finally {
            setIsLoggingIn(false);
        }
    };

    /**
     * Handles registration (simulated as login for demo).
     */
    const handleRegister = async (): Promise<void> => {
        await handleLogin();
    };

    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden">
            {/* Hero Image Section */}
            <div className="relative flex-1 w-full max-h-[60vh] overflow-hidden rounded-b-[2.5rem] shadow-2xl z-10">
                <div
                    className="w-full h-full bg-center bg-no-repeat bg-cover transform scale-105"
                    style={{
                        backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuADAzDJ5SpxaEoGUxw4k0yML6YUA_DkvWc_6k4zb-4of2LQZlNI7Izkn-9HquGOTtJuKgsfojRnmqBVTLX66tKGhrXFDH56TqHab1_JeY_Q-06WX-L5FAaqB37-BH83RCIVM4oYiIwi9B6gzBy3eJG-yMOU8o7RDpxHYHzkStT-JOxVVG6rKcMWjUDXv3AuTyKRpITLvtUwc3OjSnSaDAvC04NpkmdLbUakCPE4E-xZmsu-UItm5jFL7tX0vsj3s3PIcafJCqUtG3s")'
                    }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent opacity-90 dark:opacity-80" />

                {/* Logo */}
                <div className="absolute top-14 left-0 right-0 flex justify-center">
                    <div className="flex items-center gap-2 bg-background-dark/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                        <Icon name="language" className="text-primary text-2xl" />
                        <span className="text-white font-bold tracking-wide text-sm">FluencyNexus</span>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="flex flex-col items-center justify-between flex-1 w-full px-6 pt-8 pb-10 z-20">
                {/* Text Content */}
                <div className="flex flex-col items-center text-center gap-2 max-w-md">
                    <h1 className="text-gray-900 dark:text-white tracking-tight text-[32px] md:text-[40px] font-extrabold leading-[1.15]">
                        Dominar el inglés <br />
                        <span className="text-primary">es posible</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-relaxed pt-2 px-2">
                        La forma más eficiente de aprender. Integra estudio asincrónico con práctica en vivo para resultados reales.
                    </p>

                    {/* Pagination dots */}
                    <div className="flex gap-2 mt-6">
                        <div className="w-6 h-1.5 bg-primary rounded-full" />
                        <div className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full" />
                        <div className="w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full" />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="w-full max-w-[480px] flex flex-col gap-3 mt-6">
                    <Button
                        onClick={handleRegister}
                        loading={isLoggingIn && loading}
                        fullWidth
                        size="lg"
                        className="shadow-lg shadow-primary/20"
                    >
                        Registrarse
                    </Button>
                    <Button
                        onClick={handleLogin}
                        variant="secondary"
                        loading={!isLoggingIn && loading}
                        fullWidth
                        size="lg"
                    >
                        Iniciar Sesión
                    </Button>
                </div>

                {/* Spacer for safe area */}
                <div className="h-2 w-full" />
            </div>
        </div>
    );
};

export default WelcomePage;
