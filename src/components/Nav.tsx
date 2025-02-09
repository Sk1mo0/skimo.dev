'use client';

import React, { useState, useEffect } from 'react';
import initTranslations from '../app/i18n';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import useMediaQuery from '../../useMediaQuery';
import { PopupMenu } from './MenuPopUp/menu';

type NavItem = {
    label: string;
    href: string;
};

type ComponentProps = {
    locale: string;
};

const Nav: React.FC<ComponentProps> = ({ locale }) => {
    const [items, setItems] = useState<NavItem[] | null>(null);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const isLargeScreen = useMediaQuery('(min-width: 1024px)');

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            if (scrollY < lastScrollY) {
                setIsVisible(true); // Mostrar al desplazar hacia arriba
            } else if (scrollY > lastScrollY) {
                setIsVisible(false); // Ocultar al desplazar hacia abajo
            }

            setLastScrollY(scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    useEffect(() => {
        const fetchTranslations = async () => {
            try {
                const { t } = await initTranslations(locale, ['Common']);
                const navItems = t('Navs', {
                    returnObjects: true,
                }) as NavItem[];
                setItems(navItems);
            } catch (error) {
                console.error('Error fetching translations:', error);
                setItems([]);
            }
        };

        fetchTranslations();
    }, [locale]);

    if (!items) {
        return <div>Loading...</div>;
    }

    return (
        <nav
            className={`max-w-screen fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
                isVisible ? 'translate-y-0' : '-translate-y-full'
            }`}
        >
            <div
                className={`w-full ${
                    lastScrollY > 0
                        ? 'border-b border-gray-400 bg-white/40 backdrop-blur-md'
                        : 'bg-transparent'
                }`}
            >
                <ul className="padx flex items-center justify-between px-4 py-4 lg:px-14">
                    <li className="flex items-center">
                        <Image
                            src={lastScrollY > 0 ? '/logo2.png' : '/logo.png'}
                            alt="logo"
                            width={45}
                            height={45}
                            className="object-contain"
                        />
                    </li>

                    {isLargeScreen && (
                        <div className="flex items-center gap-8">
                            {items.map((item, index) => (
                                <li key={index} className="list-none">
                                    <a
                                        href={item.href}
                                        className={`font-text font-extralight transition-colors duration-300 hover:opacity-70 ${
                                            lastScrollY > 0
                                                ? 'text-gray-900'
                                                : 'text-white'
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </div>
                    )}

                    <li className="flex items-center">
                        <PopupMenu
                            isVisible={isVisible}
                            locale={locale}
                            isScrolled={lastScrollY > 0}
                        />
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Nav;
