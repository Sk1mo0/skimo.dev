import type { NextConfig } from 'next';

const i18nConfig = {
    i18n: {
        defaultLocale: 'en', // Default language when no language is selected
        locales: ['en', 'de', 'es'], // List of supported languages
    },
    reloadOnPrerender: true, // Optional: Forces language reload on prerender for Next.js
};

// Combinamos la configuración de i18n con las opciones del NextConfig
const nextConfig: NextConfig = {
    ...i18nConfig,
    // Otras configuraciones que puedas tener
};

export default nextConfig;
