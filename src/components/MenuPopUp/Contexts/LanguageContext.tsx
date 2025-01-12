import { useTranslation } from 'react-i18next';

export function useLanguage() {
    const { i18n } = useTranslation();

    const setLanguage = (lang: 'en' | 'de' | 'es') => {
        const currentPath = window.location.pathname
            .split('/')
            .slice(2)
            .join('/'); // Mantén la ruta después del idioma
        const newUrl = `/${lang}/${currentPath}`; // Construye la nueva URL con el idioma seleccionado

        // Cambia el idioma en i18n para sincronizarlo con el backend
        i18n.changeLanguage(lang);

        // Recarga la página con la nueva URL
        window.location.assign(newUrl);
    };

    return {
        language: i18n.language,
        setLanguage,
    };
}
