'use client';
import { ReactNode, useEffect, useState } from 'react';

import { Geist, Azeret_Mono as Geist_Mono } from 'next/font/google';
import '../[locale]/globals.css';
import { Footer, Nav } from '../../components/index';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

// Cambiar el tipo de params a Promise
interface RootLayoutProps {
    children: ReactNode;
    params: Promise<{ locale: string }>; // Ahora es un Promise
}

export default function RootLayout({ children, params }: RootLayoutProps) {
    const [locale, setLocale] = useState<string | null>(null);

    // Usamos useEffect para resolver el Promise
    useEffect(() => {
        // Resolver el Promise y obtener el valor de locale
        params
            .then((resolvedParams) => {
                setLocale(resolvedParams.locale); // Guardamos el valor de locale
            })
            .catch((err) => {
                console.error('Error al obtener params:', err);
            });
    }, [params]);

    if (!locale) {
        // Mientras no tengamos el locale, mostramos un loader o algo similar
        return <div>Loading...</div>;
    }

    return (
        <html lang={locale}>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <Nav locale={locale} />
                {children}
                <Footer locale={locale} />
            </body>
        </html>
    );
}
