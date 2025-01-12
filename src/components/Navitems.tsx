import React, { useState, useEffect } from 'react';
import '../app/[locale]/globals.css';
import initTranslations from '../app/i18n';

type NavItem = {
    label: string;
    href: string;
};

type ComponentProps = {
    locale: string;
};

const NavItems: React.FC<ComponentProps> = ({ locale }) => {
    const [items, setItems] = useState<NavItem[] | null>(null);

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
        <div className="text-white">
            <div className="mx-10 my-4 justify-center border-t border-dotted border-slate-300 dark:border-slate-700"></div>

            <ul>
                {items.map((item) => (
                    <li key={item.href}>
                        <a
                            href={item.href}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NavItems;
