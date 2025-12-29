/**
 * @fileoverview Content Reader page component.
 * Interactive reading view with tappable words for glossary lookup.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon, Button, ProgressBar } from '../../components/common';
import type { GlossaryItem } from '../../types';

/**
 * Content Reader page component.
 * 
 * @returns {JSX.Element} Content Reader page element.
 */
const ContentReaderPage: React.FC = () => {
    const navigate = useNavigate();
    const [showSheet, setShowSheet] = useState(false);
    const [selectedWord, setSelectedWord] = useState<GlossaryItem | null>(null);

    const readProgress = 35;

    /**
     * Mock glossary data.
     */
    const glossaryData: Record<string, GlossaryItem> = {
        internet: {
            id: '1',
            word: 'Internet',
            phonetic: '/ˈɪn.tə.net/',
            partOfSpeech: 'noun',
            translation: 'Internet, la red',
            contextSentence: 'The Internet is the global system of interconnected computer networks...',
            saved: false,
        },
        interconnected: {
            id: '2',
            word: 'Interconnected',
            phonetic: '/ˌɪn.tə.kəˈnek.tɪd/',
            partOfSpeech: 'adjective',
            translation: 'Interconectado, enlazado',
            contextSentence: '...global system of interconnected computer networks...',
            saved: false,
        },
        protocol: {
            id: '3',
            word: 'Protocol',
            phonetic: '/ˈprəʊ.tə.kɒl/',
            partOfSpeech: 'noun',
            translation: 'Protocolo',
            contextSentence: '...uses the Internet protocol suite (TCP/IP)...',
            saved: false,
        },
    };

    /**
     * Handles word tap to show definition.
     * 
     * @param {string} word - The tapped word.
     */
    const handleWordTap = (word: string): void => {
        const normalizedWord = word.toLowerCase().replace(/[^a-z]/g, '');
        const glossaryEntry = glossaryData[normalizedWord];

        if (glossaryEntry) {
            setSelectedWord(glossaryEntry);
            setShowSheet(true);
        }
    };

    /**
     * Renders text with tappable words.
     * 
     * @param {string} text - The text to render.
     * @returns {React.ReactNode[]} Array of tappable word elements.
     */
    const renderTappableText = (text: string): React.ReactNode[] => {
        const words = text.split(/(\s+)/);
        return words.map((word, index) => {
            const normalizedWord = word.toLowerCase().replace(/[^a-z]/g, '');
            const isInGlossary = glossaryData[normalizedWord];

            if (word.trim() === '') {
                return <span key={index}>{word}</span>;
            }

            return (
                <span
                    key={index}
                    onClick={() => handleWordTap(word)}
                    className={`tappable-word ${isInGlossary ? 'text-primary font-medium cursor-pointer hover:bg-primary/20' : ''}`}
                >
                    {word}
                </span>
            );
        });
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display h-screen flex flex-col overflow-hidden">
            {/* Header */}
            <header className="flex-none bg-background-light dark:bg-background-dark z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center p-4 pb-2 justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-gray-900 dark:text-white flex size-10 items-center justify-center rounded-full active:bg-gray-200 dark:active:bg-gray-800 transition-colors"
                    >
                        <Icon name="arrow_back_ios_new" />
                    </button>
                    <div className="flex flex-col items-center flex-1 px-4">
                        <h2 className="text-gray-900 dark:text-white text-base font-bold leading-tight tracking-[-0.015em] text-center line-clamp-1">
                            The History of the Internet
                        </h2>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            Chapter 1 • 5 min read
                        </span>
                    </div>
                    <button className="flex size-10 items-center justify-center rounded-full active:bg-gray-200 dark:active:bg-gray-800 text-gray-900 dark:text-white transition-colors">
                        <Icon name="text_fields" />
                    </button>
                </div>
                <ProgressBar value={readProgress} size="sm" className="px-0" />
            </header>

            {/* Content */}
            <main className="flex-1 overflow-y-auto relative z-10 scroll-smooth">
                <div className="max-w-2xl mx-auto px-6 py-8 pb-32">
                    {/* Hero Image */}
                    <div
                        className="w-full h-48 rounded-xl bg-cover bg-center mb-6 shadow-lg relative overflow-hidden"
                        style={{
                            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBIYvY2ACbyL50p1D24AFJPHLQUTdKVxFcooFlwRBQDyS_dvyME0X1Pv33EdCS3kzHMOZMo8NZYTyts1gYEUUy0w-Hctl0XfGWxgJ1R0RgV8KqgiJehSEH4khEUiBr1_H5uE493hI4x8suZrZ26RcA-mnA997aGeLhKZ5FXU-qmO9bf3EJx_dbUYEwYXsTOB9scXAPlQEgYkTaOsqKP-zLAvcBSTOsdrEuaTtE9AskK-DPgLlp2BZsYndoGFthcNMcLg1FSqU8nCyo')"
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent" />
                    </div>

                    {/* Title */}
                    <h1 className="text-gray-900 dark:text-white text-[28px] font-bold leading-tight mb-6">
                        Internet
                    </h1>

                    {/* Article Content */}
                    <div className="text-gray-700 dark:text-gray-300 text-lg font-normal leading-relaxed space-y-6">
                        <p>
                            {renderTappableText('The Internet is the global system of interconnected computer networks that uses the Internet protocol suite (TCP/IP) to communicate between networks and devices.')}
                        </p>
                        <p>
                            {renderTappableText('It is a network of networks that consists of private, public, academic, business, and government networks of local to global scope, linked by a broad array of electronic, wireless, and optical networking technologies.')}
                        </p>
                        <p>
                            {renderTappableText('The origins of the Internet date back to research commissioned by the federal government of the United States in the 1960s to build robust, fault-tolerant communication with computer networks.')}
                        </p>
                    </div>
                </div>
            </main>

            {/* Floating Glossary Button */}
            <div className="absolute bottom-[180px] right-6 z-40">
                <button
                    onClick={() => setShowSheet(!showSheet)}
                    className="bg-surface-dark border border-gray-700 shadow-xl rounded-full p-4 flex items-center justify-center text-primary hover:bg-gray-800 transition-colors"
                >
                    <Icon name="book_2" className="text-[28px]" />
                </button>
            </div>

            {/* Bottom Sheet */}
            <div
                className={`absolute bottom-0 left-0 w-full z-30 bg-white dark:bg-surface-dark rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.4)] border-t border-gray-200 dark:border-gray-700 transition-transform duration-300 ease-in-out transform ${showSheet ? 'translate-y-0' : 'translate-y-[100%]'
                    }`}
            >
                {/* Handle */}
                <div
                    className="flex justify-center pt-3 pb-1 w-full cursor-pointer"
                    onClick={() => setShowSheet(false)}
                >
                    <div className="h-1.5 w-12 rounded-full bg-gray-300 dark:bg-gray-600" />
                </div>

                {/* Sheet Content */}
                {selectedWord && (
                    <div className="p-6 pt-2 pb-8 flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                                    {selectedWord.word}
                                </h3>
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                    <span className="font-mono text-sm">{selectedWord.phonetic}</span>
                                    <span className="text-xs bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-gray-600 dark:text-gray-300">
                                        {selectedWord.partOfSpeech}
                                    </span>
                                </div>
                            </div>
                            <button className="flex items-center justify-center size-12 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
                                <Icon name="volume_up" className="text-[28px]" />
                            </button>
                        </div>

                        <div className="h-px w-full bg-gray-200 dark:bg-gray-700" />

                        <div className="space-y-3">
                            <div>
                                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                    Traducción
                                </p>
                                <p className="text-xl text-gray-800 dark:text-gray-200">
                                    {selectedWord.translation}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                    Contexto
                                </p>
                                <p className="text-base text-gray-600 dark:text-gray-400 leading-snug">
                                    "{selectedWord.contextSentence.replace(selectedWord.word, `**${selectedWord.word}**`)}"
                                </p>
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button
                                onClick={() => setShowSheet(false)}
                                fullWidth
                                icon="bookmark_add"
                            >
                                Guardar en Glosario
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContentReaderPage;
