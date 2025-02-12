'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
    Hero,
    About,
    Contact,
    Nightly,
    Portfolio,
} from '../../components/index';

interface HomeProps {
    params: Promise<{ locale: string }>;
}

export default function Home({ params }: HomeProps): JSX.Element {
    const [locale, setLocale] = useState<string | null>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const portfolioRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        params
            .then((resolvedParams) => {
                setLocale(resolvedParams.locale);
            })
            .catch((err) => {
                console.error('Error al obtener params:', err);
            });
    }, [params]);

    useEffect(() => {
        window.scrollTo(0, 0);

        const handleScroll = () => {
            if (heroRef.current && portfolioRef.current) {
                const heroHeight = heroRef.current.offsetHeight;
                const scrollPosition = window.scrollY;

                if (scrollPosition > heroHeight * 0.1) {
                    portfolioRef.current.scrollIntoView({ behavior: 'smooth' });
                    window.removeEventListener('scroll', handleScroll);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    if (!locale) {
        return <div>Loading...</div>; // Mostrar un loader mientras se obtiene el locale
    }

    return (
        <main className="w-full">
            <div ref={heroRef}>
                <Hero params={{ locale }} />
            </div>
            <div ref={portfolioRef}>
                <Portfolio />
            </div>
            <div>
                <About />
            </div>
            <div>
                <Nightly params={{ locale }} />
                <Contact />
            </div>
        </main>
    );
}
