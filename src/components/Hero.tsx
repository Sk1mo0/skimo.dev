'use client';

import initTranslations from '@/app/i18n';
import React, { useEffect, useState, useRef } from 'react';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import { useAnimate, stagger, AnimationSequence, motion } from 'framer-motion';

interface HeroProps {
    params: {
        locale: string;
    };
}

const Hero: React.FC<HeroProps> = ({ params }) => {
    const [t, setT] = useState<(key: string) => string>(
        () => (key: string) => key,
    );
    const [scope, animate] = useAnimate();
    const [imageScope] = useAnimate();
    const [backgroundImage, setBackgroundImage] = useState<string>('');
    const [isHovering, setIsHovering] = useState(false);
    const [isPressed, setIsPressed] = useState(false);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const images = ['/Herobg2.jpg', '/Herobg3.jpg'];

    useEffect(() => {
        const loadTranslations = async () => {
            const { t } = await initTranslations(params.locale, ['Landing']);
            setT(() => t);
        };

        loadTranslations();

        const randomBgImage = images[Math.floor(Math.random() * images.length)];
        setBackgroundImage(randomBgImage);
    }, [params.locale]);

    useEffect(() => {
        const sequence: AnimationSequence = [
            [scope.current, { opacity: 1, x: 0 }, { duration: 0.5 }],
            [
                'h1, h2, h3',
                { opacity: 1, x: 0 },
                { duration: 0.5, delay: stagger(0.15) },
            ],
            [imageScope.current, { opacity: 1, x: 0 }, { duration: 0.5 }],
        ];

        animate(sequence);
    }, [animate, scope, imageScope]);

    const handleImageHover = () => {
        setIsHovering(true);
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
    };

    const handleImageLeave = () => {
        setIsHovering(false);
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
        hoverTimeoutRef.current = setTimeout(() => {
            setIsPressed(false);
        }, 300);
    };

    const handleImagePress = () => {
        setIsPressed(true);
    };

    const handleImageRelease = () => {
        setIsPressed(false);
    };

    return (
        <section
            className="padx flex h-svh flex-col justify-center bg-cover bg-center bg-no-repeat text-white lg:px-24"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            id="home"
        >
            <div className="flex flex-col lg:flex-row">
                <div
                    ref={scope}
                    className="flex -translate-x-12 flex-col justify-center pb-20 align-middle opacity-0 transition-all duration-500 lg:max-w-[600px]"
                >
                    <h1 className="font-presentation -translate-x-12 pb-1 text-3xl font-black leading-9 tracking-tighter opacity-0 transition-all duration-500">
                        {t('header1')}
                    </h1>
                    <h2 className="font-presentation -translate-x-12 pb-4 text-3xl font-[550] leading-9 tracking-tighter opacity-0 transition-all duration-500">
                        {t('header2')}
                    </h2>
                    <h3 className="font-text -translate-x-12 pb-1 text-lg font-bold leading-7 tracking-wide opacity-0 transition-all duration-500">
                        {t('header3')}
                    </h3>
                    <h3 className="font-text -translate-x-12 pb-1 text-lg leading-7 tracking-wider opacity-0 transition-all duration-500">
                        {t('header4')}
                    </h3>
                    <h3 className="font-text -translate-x-12 pb-5 text-lg tracking-wider opacity-0 transition-all duration-500">
                        {t('header5')}
                    </h3>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            delay: 1.5,
                            duration: 0.5,
                            ease: 'easeOut',
                        }}
                        className="flex gap-5"
                    >
                        <motion.div
                            initial={{ x: -50, opacity: 0 }} // Starts off-screen to the left
                            animate={{ x: 0, opacity: 1 }} // Animates into view
                            transition={{ duration: 0.5, ease: 'easeOut' }} // Smooth entrance
                            className="flex"
                        >
                            <a
                                href="#about-me"
                                className="flex w-full" // Cambiado aquí
                            >
                                <motion.button
                                    initial={{ scale: 1, rotate: 0 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{
                                        scale: 0.9,
                                        rotate: 1,
                                        transition: { duration: 0.2 },
                                    }}
                                    className="w-40 rounded-md border-[1px] border-white px-5 py-1 text-center tracking-tight text-white"
                                >
                                    Acerca de mí
                                </motion.button>
                            </a>
                        </motion.div>
                        <div className="items-center justify-center">
                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.1, ease: 'easeOut' }}
                            >
                                <a href="#contact">
                                    <button className="w-40 rounded-md bg-slate-100 px-6 py-2 font-medium tracking-tight text-black shadow-[3px_3px_1px_black] shadow-slate-400 transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:scale-90">
                                        Contáctame
                                    </button>
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
                <div className="hidden pr-10 lg:flex"></div>
                <div className="flex justify-center">
                    <motion.div
                        ref={imageScope}
                        className="translate-x-12 cursor-pointer opacity-0"
                        animate={{
                            scale: isPressed ? 0.9 : isHovering ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        onMouseEnter={handleImageHover}
                        onMouseLeave={handleImageLeave}
                        onMouseDown={handleImagePress}
                        onMouseUp={handleImageRelease}
                        onTouchStart={handleImagePress}
                        onTouchEnd={handleImageRelease}
                    >
                        <Image
                            src="/HeroImghor.png"
                            alt="Hero"
                            width={800}
                            height={800}
                            draggable={false}
                        />
                    </motion.div>
                </div>
            </div>

            <div className="padx absolute bottom-5 right-5">
                <p className="text-white">Version 0.9</p>
                <p>© 2025 Skimo.dev</p>
            </div>
            <div className="padx absolute bottom-5 left-1/2 -translate-x-1/2">
                <a href="#portfolio">
                    <button className="not-prose group inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-inherit py-1 pl-2 pr-0.5 font-bold text-current transition-colors duration-300 ease-in-out hover:bg-zinc-200 hover:text-black dark:border-zinc-700 hover:dark:bg-zinc-800 hover:dark:text-white">
                        Portfolio
                        <svg
                            viewBox="0 0 24 24"
                            className="size-5 fill-none stroke-current stroke-[3px] opacity-50 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                        >
                            <line
                                x1="5"
                                y1="12"
                                x2="19"
                                y2="12"
                                className="translate-x-[10px] scale-x-0 transition-transform duration-300 ease-in-out group-hover:translate-x-0 group-hover:scale-x-100"
                            />
                            <polyline
                                points="12 5 19 12 12 19"
                                className="-translate-x-2 transition-transform duration-300 ease-in-out group-hover:translate-x-0"
                            />
                        </svg>
                    </button>
                </a>
            </div>
        </section>
    );
};
export default Hero;
