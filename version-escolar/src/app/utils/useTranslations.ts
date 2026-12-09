'use client';

import { useState, useEffect } from 'react';
import initTranslations from '../i18n';

export const useTranslations = (locale: string, namespaces: string[]) => {
    const [t, setT] = useState<(key: string) => string>(
        () => (key: string) => key,
    );

    useEffect(() => {
        const fetchTranslations = async () => {
            const { t } = await initTranslations(locale, namespaces);
            setT(() => t);
        };

        fetchTranslations();
    }, [locale, namespaces]);

    return t;
};
