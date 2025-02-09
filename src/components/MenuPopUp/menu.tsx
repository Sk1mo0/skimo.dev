import React, { useState, useRef, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';
import useMediaQuery from '../../../useMediaQuery';
import NavItems from '../Navitems';
import { motion, AnimatePresence } from 'framer-motion';

type PopupMenuProps = {
    isScrolled: boolean;
    locale: string;
    isVisible: boolean;
};

export function PopupMenu({ isVisible, isScrolled, locale }: PopupMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const isSmallScreen = useMediaQuery('(max-width: 1024px)');

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2, // Tiempo entre la aparición de cada hijo
            },
        },
    };

    const childVariants = {
        hidden: { opacity: 0, y: 10 }, // Comienza opaco y desplazado hacia abajo
        visible: { opacity: 1, y: 0 }, // Aparece y vuelve a su posición original
    };
    useEffect(() => {
        if (!isVisible) {
            setIsOpen(false);
        }
    }, [isVisible]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMenuToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={handleMenuToggle}
                className="rounded-lg p-2 hover:bg-white hover:bg-opacity-10 focus:outline-none"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
                <div className="relative flex h-6 w-6 items-center justify-center">
                    <span
                        className={`absolute h-0.5 transform rounded-full transition-all duration-300 ease-in-out ${isOpen ? 'w-6 rotate-45' : 'w-6 -translate-y-2'} ${isScrolled ? 'bg-gray-900' : 'bg-white'} `}
                    />

                    <span
                        className={`absolute h-0.5 transform rounded-full transition-all duration-300 ease-in-out ${isOpen ? 'w-0 opacity-0' : 'w-4'} ${isScrolled ? 'bg-gray-900' : 'bg-white'} `}
                    />
                    <span
                        className={`absolute h-0.5 transform rounded-full transition-all duration-300 ease-in-out ${isOpen ? 'w-6 -rotate-45' : 'w-6 translate-y-2'} ${isScrolled ? 'bg-gray-900' : 'bg-white'} `}
                    />
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }} // Estado inicial (oculto y reducido)
                        animate={{ opacity: 1, scale: 1 }} // Estado visible (escala completa)
                        exit={{ opacity: 0, scale: 0.9, y: -10 }} // Estado al salir (ligera reducción y desplazamiento)
                        transition={{
                            duration: 0.3, // Duración ligeramente mayor para suavidad
                            ease: [0.25, 0.1, 0.25, 1], // Curva de Bézier para fluidez
                        }}
                        className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-colors duration-300 dark:border-gray-900 dark:bg-gray-950 dark:shadow-[0_1px_1px_rgba(255,255,255,0.5)]"
                    >
                        <motion.div
                            className="py-1"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <motion.div variants={childVariants}>
                                <ThemeToggle />
                            </motion.div>
                            <motion.div variants={childVariants}>
                                <LanguageSelector />
                            </motion.div>
                            {isSmallScreen && (
                                <motion.div variants={childVariants}>
                                    <NavItems locale={locale} />
                                </motion.div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
