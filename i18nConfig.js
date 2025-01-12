const i18nConfig = {
  i18n: {
    defaultLocale: 'en', // Default language when no language is selected
    locales: ['en', 'de', 'es'], // List of supported languages
  },
  reloadOnPrerender: true, // Optional: Forces language reload on prerender for Next.js
};
module.exports = i18nConfig;
