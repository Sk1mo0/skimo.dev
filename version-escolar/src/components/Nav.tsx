'use client';
import { publicPath } from '@/app/utils/publicPath';


import React, { useState, useEffect } from 'react';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import useMediaQuery from '../../useMediaQuery';
import { PopupMenu } from './MenuPopUp/menu';
import initTranslations from '@/app/i18n';
import { useParams } from 'next/navigation';

type Params = {
    locale: string;
};

type NavItem = {
    href: string;
    label: string;
};

const Nav: React.FC = () => {
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [items, setItems] = useState<NavItem[]>([]);
    const isXLScreen = useMediaQuery('(min-width: 1024px)');
    const params = useParams() as Params;

    useEffect(() => {
        const loadTranslations = async () => {
            const { t } = await initTranslations(params.locale, ['Common']);

            const navItems = t('Navs', { returnObjects: true });

            if (Array.isArray(navItems)) {
                const translatedItems = navItems.map((item) => ({
                    href: item.href,
                    label: item.label, // No necesitas volver a llamar t()
                }));
                setItems(translatedItems);
            } else {
                console.error('Navs no es un array:', navItems);
                setItems([]);
            }
        };

        loadTranslations();
    }, [params.locale]);
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            if (scrollY < lastScrollY) {
                setIsVisible(true);
            } else if (scrollY > lastScrollY) {
                setIsVisible(false);
            }

            setLastScrollY(scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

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
                            src={lastScrollY > 0 ? publicPath('/assets/logo2.webp') : publicPath('/assets/logo.webp')}
                            alt="logo"
                            width={45}
                            height={45}
                            className="object-contain"
                        />
                    </li>

                    {isXLScreen && (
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
                            locale={params.locale}
                            isScrolled={lastScrollY > 0}
                        />
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Nav;
