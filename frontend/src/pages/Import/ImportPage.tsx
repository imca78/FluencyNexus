/**
 * @fileoverview Import Content page component.
 * Allows users to upload PDFs or paste URLs to generate lessons.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../../components/layout';
import { Icon, Button, Card, Badge } from '../../components/common';

/**
 * Import type options.
 */
type ImportType = 'pdf' | 'web';

/**
 * Recent import item interface.
 */
interface RecentImport {
    id: string;
    title: string;
    source: string;
    sourceType: 'web' | 'pdf';
    status: 'processing' | 'ready' | 'failed';
}

/**
 * Import content page component.
 * 
 * @returns {JSX.Element} Import page element.
 */
const ImportPage: React.FC = () => {
    const navigate = useNavigate();
    const [importType, setImportType] = useState<ImportType>('pdf');
    const [url, setUrl] = useState('');

    const [recentImports] = useState<RecentImport[]>([
        {
            id: '1',
            title: 'The Future of AI Learning',
            source: 'NY Times',
            sourceType: 'web',
            status: 'processing',
        },
    ]);

    /**
     * Handles the import action.
     */
    const handleImport = (): void => {
        // In production, this would call the content-service API
        navigate('/content-reader');
    };

    return (
        <MainLayout>
            {/* Header */}
            <header className="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-gray-200/50 dark:border-gray-800/50">
                <button
                    onClick={() => navigate(-1)}
                    className="text-gray-900 dark:text-white flex size-12 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                >
                    <Icon name="arrow_back" />
                </button>
                <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
                    Import Content
                </h2>
            </header>

            <div className="flex-1 flex flex-col">
                {/* Title Section */}
                <div className="px-4 pt-6 pb-2">
                    <h2 className="text-gray-900 dark:text-white tracking-tight text-[28px] font-bold leading-tight text-left">
                        Turn any text into a lesson
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 font-light">
                        Upload a PDF or paste a link to generate glossaries and interactive exercises instantly.
                    </p>
                </div>

                {/* Import Type Toggle */}
                <div className="px-4 py-4">
                    <div className="flex h-12 w-full items-center justify-center rounded-xl bg-gray-200 dark:bg-surface-dark p-1">
                        <label
                            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 font-semibold leading-normal transition-all duration-200 ${importType === 'pdf'
                                    ? 'bg-white dark:bg-background-dark shadow-sm text-primary'
                                    : 'text-gray-500 dark:text-text-secondary hover:text-gray-700 dark:hover:text-white'
                                }`}
                        >
                            <Icon name="upload_file" size="sm" className="mr-2" />
                            <span className="truncate">Upload PDF</span>
                            <input
                                type="radio"
                                name="import-type"
                                value="pdf"
                                checked={importType === 'pdf'}
                                onChange={() => setImportType('pdf')}
                                className="invisible w-0 h-0"
                            />
                        </label>
                        <label
                            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 font-medium leading-normal transition-all duration-200 ${importType === 'web'
                                    ? 'bg-white dark:bg-background-dark shadow-sm text-primary'
                                    : 'text-gray-500 dark:text-text-secondary hover:text-gray-700 dark:hover:text-white'
                                }`}
                        >
                            <Icon name="link" size="sm" className="mr-2" />
                            <span className="truncate">Web Article</span>
                            <input
                                type="radio"
                                name="import-type"
                                value="web"
                                checked={importType === 'web'}
                                onChange={() => setImportType('web')}
                                className="invisible w-0 h-0"
                            />
                        </label>
                    </div>
                </div>

                {/* Upload Area */}
                {importType === 'pdf' && (
                    <div className="px-4 pb-2">
                        <div className="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-gray-300 dark:border-surface-lighter bg-gray-50 dark:bg-surface-dark/30 px-6 py-10 hover:border-primary/50 hover:bg-gray-100 dark:hover:bg-surface-dark/50 transition-all cursor-pointer group">
                            <div className="flex max-w-[480px] flex-col items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                    <Icon name="cloud_upload" className="text-[28px]" />
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                                        Upload PDF
                                    </p>
                                    <p className="text-gray-500 dark:text-text-secondary text-sm font-normal leading-normal mt-1">
                                        Max 20MB • PDF, DOCX, TXT
                                    </p>
                                </div>
                            </div>
                            <Button variant="secondary" size="sm">
                                Browse Files
                            </Button>
                        </div>
                    </div>
                )}

                {/* URL Input */}
                <div className={importType === 'pdf' ? 'hidden' : ''}>
                    <div className="flex items-center justify-center py-2 px-4">
                        <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1" />
                        <span className="px-3 text-xs font-medium text-gray-400 uppercase tracking-widest">
                            Paste URL
                        </span>
                        <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1" />
                    </div>
                </div>

                <div className="px-4 py-2">
                    <label className="flex flex-col flex-1">
                        <p className="text-gray-900 dark:text-white text-base font-medium leading-normal pb-2">
                            Quick Import from Link
                        </p>
                        <div className="flex w-full flex-1 items-stretch rounded-xl shadow-sm">
                            <input
                                type="url"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="input-field rounded-r-none border-r-0"
                                placeholder="Paste article URL here..."
                            />
                            <button
                                className="flex items-center justify-center px-4 rounded-r-xl border border-l-0 border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-surface-lighter hover:bg-gray-200 dark:hover:bg-surface-lighter/80 text-gray-600 dark:text-white transition-colors cursor-pointer"
                                onClick={() => navigator.clipboard.readText().then(setUrl)}
                            >
                                <Icon name="content_paste" />
                            </button>
                        </div>
                    </label>
                </div>

                {/* Submit Button */}
                <div className="px-4 pt-4 pb-8">
                    <Button
                        onClick={handleImport}
                        fullWidth
                        icon="auto_awesome"
                        size="lg"
                    >
                        Import & Analyze
                    </Button>
                </div>

                {/* Recent Imports Section */}
                <div className="bg-gray-50 dark:bg-[#0d121a] flex-1 rounded-t-3xl border-t border-gray-200 dark:border-gray-800 p-4 pb-8">
                    <div className="flex items-center justify-between mb-4 mt-2">
                        <h3 className="text-gray-900 dark:text-white text-lg font-bold">
                            Recent Imports
                        </h3>
                        <button className="text-primary text-sm font-medium hover:underline">
                            View All
                        </button>
                    </div>

                    {recentImports.map((item) => (
                        <Card key={item.id} className="p-4 relative overflow-hidden">
                            {item.status === 'processing' && (
                                <div className="absolute top-0 left-0 h-1 bg-primary w-2/3 animate-pulse" />
                            )}
                            <div className="flex items-start gap-3">
                                <div className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center ${item.status === 'processing' ? 'bg-primary/10 text-primary' : 'bg-green-500/10 text-green-500'
                                    }`}>
                                    <Icon
                                        name={item.status === 'processing' ? 'autorenew' : 'check_circle'}
                                        className={item.status === 'processing' ? 'animate-spin' : ''}
                                        size="md"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="text-gray-900 dark:text-white font-bold text-sm truncate pr-2">
                                            {item.title}
                                        </h4>
                                        <Badge variant={item.status === 'processing' ? 'primary' : 'success'} size="sm">
                                            {item.status === 'processing' ? 'Processing' : 'Ready'}
                                        </Badge>
                                    </div>
                                    <p className="text-gray-500 dark:text-gray-400 text-xs mb-3">
                                        {item.source} • {item.sourceType === 'web' ? 'Web Article' : 'PDF'}
                                    </p>

                                    {/* Processing steps */}
                                    {item.status === 'processing' && (
                                        <div className="flex items-center justify-between gap-1 text-[10px] font-medium text-gray-400 dark:text-gray-500">
                                            <div className="flex items-center gap-1 text-primary">
                                                <Icon name="check_circle" size="sm" />
                                                <span>Scanning</span>
                                            </div>
                                            <div className="h-px w-full bg-gray-200 dark:bg-gray-700 mx-1" />
                                            <div className="flex items-center gap-1 text-gray-700 dark:text-white">
                                                <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                                                <span>Glossary</span>
                                            </div>
                                            <div className="h-px w-full bg-gray-200 dark:bg-gray-700 mx-1" />
                                            <div className="flex items-center gap-1">
                                                <span className="size-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
                                                <span>Quiz</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
};

export default ImportPage;
