import { useState, useEffect } from 'react';

export function useDarkMode() {
    const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
        if (typeof window !== 'undefined') {
            const savedMode = localStorage.getItem('darkMode');
            return savedMode ? JSON.parse(savedMode) : false;
        }
        return false;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        localStorage.setItem('darkMode', JSON.stringify(newMode));
        window.dispatchEvent(new Event('darkModeChange'));
    };

    useEffect(() => {
        const syncDarkMode = () => {
            const savedMode = localStorage.getItem('darkMode');
            setIsDarkMode(savedMode ? JSON.parse(savedMode) : false);
        };

        window.addEventListener('darkModeChange', syncDarkMode);
        window.addEventListener('storage', syncDarkMode);

        return () => {
            window.removeEventListener('darkModeChange', syncDarkMode);
            window.removeEventListener('storage', syncDarkMode);
        };
    }, []);

    return { isDarkMode, toggleDarkMode };
}
