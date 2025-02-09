'use client';
import React, { useEffect, useRef } from 'react';
import {
    Hero,
    About,
    Contact,
    Nightly,
    Portfolio,
} from '../../components/index';

interface HomeProps {
    params: Promise<{
        locale: string;
    }>;
}

export default function Home({ params }: HomeProps): JSX.Element {
    const { locale } = React.use(params);
    const heroRef = useRef<HTMLDivElement>(null);
    const portfolioRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        const handleScroll = () => {
            if (heroRef.current && portfolioRef.current) {
                const heroHeight = heroRef.current.offsetHeight;
                const scrollPosition = window.scrollY;

                if (scrollPosition > heroHeight * 0.1) {
                    // 10% of hero height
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

    return (
        <main className="w-full">
            <div ref={heroRef}>
                <Hero params={{ locale }} />
            </div>
            <div ref={portfolioRef}>
                <Portfolio params={{ locale }} />
            </div>
            <div>
                <About params={{ locale }} />
            </div>
            <div>
                <Nightly params={{ locale }} />
                <Contact />
            </div>
        </main>
    );
}
