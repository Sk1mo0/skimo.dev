'use client';

import React, { useEffect, useState } from 'react';
import initTranslations from '../app/i18n';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Link from 'next/link';

type NavItem = {
    src: string;
    label: string;
    href: string;
};

const Footer: React.FC = () => {
    const [navItems, setNavItems] = useState<NavItem[]>([]);
    const params = useParams() as { locale: string };
    useEffect(() => {
        const fetchTranslations = async () => {
            try {
                const { t } = await initTranslations(params.locale, ['Common']);
                const navItems = t('Navs', {
                    returnObjects: true,
                }) as NavItem[];
                setNavItems(navItems);
                console.log(navItems);
            } catch (error) {
                console.error('Error fetching translations:', error);
                setNavItems([]);
            }
        };

        fetchTranslations();
    }, [params.locale]);

    if (!navItems) {
        return <div>Loading...</div>;
    }

    return (
        <section className="flex flex-col items-center justify-center bg-slate-950 py-14 md:gap-40 lg:flex-row">
            <div className="flex flex-col items-center justify-center py-6 lg:py-0">
                <div>
                    <div className="flex items-center gap-4 py-2">
                        <Image
                            src="/logo.png"
                            alt="logo"
                            width={70}
                            height={70}
                            className="object-contain"
                        />
                        <h1 className="font-title text-3xl text-white">
                            Skimo.dev
                        </h1>
                    </div>
                    <div className="flex justify-between py-2">
                        <Link href="">
                            <Image
                                src="/Instagram.png"
                                alt="Instagram"
                                width={30}
                                height={30}
                                className="object-contain"
                            />
                        </Link>
                        <Link href="">
                            <Image
                                src="/Whatsapp.png"
                                alt="WhatsApp"
                                width={30}
                                height={30}
                                className="object-contain"
                            />
                        </Link>
                        <Link href="">
                            <Image
                                src="/Gmail.png"
                                alt="Gmail"
                                width={30}
                                height={30}
                                className="object-contain"
                            />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 py-4">
                <h1 className="font-title text-2xl text-white">Menu</h1>
                {navItems.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center gap-4 transition-transform duration-300 hover:scale-110"
                    >
                        <a
                            href={item.href}
                            className="font-text text-sm text-white"
                        >
                            {item.label}
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Footer;
