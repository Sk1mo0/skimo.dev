import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useDarkMode } from './Contexts/ThemeContext';

export function ThemeToggle() {
    const { isDarkMode, toggleDarkMode } = useDarkMode();
    const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        toggleDarkMode();
    };

    return (
        <button
            onClick={handleToggle}
            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
        >
            {isDarkMode ? (
                <>
                    <Sun className="mr-2 h-4 w-4" />
                    Light Mode
                </>
            ) : (
                <>
                    <Moon className="mr-2 h-4 w-4" />
                    Dark Mode
                </>
            )}
        </button>
    );
}
