import React, { useState } from 'react';
import { Languages, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from './Contexts/LanguageContext';

export function LanguageSelector() {
    const [isExpanded, setIsExpanded] = useState(false);
    const { language, setLanguage } = useLanguage();

    const languages = [
        { code: 'en', label: 'English' },
        { code: 'de', label: 'Deutsch' },
        { code: 'es', label: 'Español' },
    ];

    return (
        <div className="px-4 py-2">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex w-full items-center justify-between text-gray-700 dark:text-gray-200"
            >
                <div className="flex items-center">
                    <Languages className="mr-2 h-4 w-4" />
                    <span className="text-sm">Language</span>
                </div>
                {isExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                ) : (
                    <ChevronDown className="h-4 w-4" />
                )}
            </button>

            {isExpanded && (
                <div className="mt-2 space-y-2">
                    {languages.map(({ code, label }) => (
                        <button
                            key={code}
                            onClick={() =>
                                setLanguage(code as 'en' | 'de' | 'es')
                            }
                            className={`w-full rounded px-2 py-1 text-left text-sm transition-colors ${
                                language === code
                                    ? 'bg-blue-500 text-white'
                                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
