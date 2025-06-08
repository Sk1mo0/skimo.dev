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

    // useEffect to wait for params to resolve and set the locale
    useEffect(() => {
        const fetchLocale = async () => {
            const resolvedParams = await params;
            setLocale(resolvedParams.locale);
        };

        fetchLocale();
    }, [params]);

    if (!locale) {
        return <div>Loading...</div>; // Show a loading state while waiting for locale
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
