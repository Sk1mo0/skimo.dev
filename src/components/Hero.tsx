'use client';

import initTranslations from '@/app/i18n';
import React, { useEffect, useState, useRef } from 'react';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import { useAnimate, stagger, AnimationSequence, motion } from 'framer-motion';
import { fadeInVariant } from './Animations';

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

    useEffect(() => {
        const images = ['/Herobg2.jpg', '/Herobg3.jpg'];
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
        if (window.innerWidth >= 1024) {
            setIsHovering(true);
        }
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
            className="padx sm:[100vh] relative flex h-[100vh] flex-col items-center justify-center bg-cover bg-center bg-no-repeat text-white lg:h-svh lg:px-24"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            id="home"
        >
            <div className="flex max-w-full flex-col lg:flex-row">
                <div
                    ref={scope}
                    className="flex -translate-x-12 flex-col justify-center pb-5 align-middle opacity-0 transition-all duration-500 sm:pb-20"
                >
                    <h1 className="font-presentation -translate-x-12 font-black tracking-tighter opacity-0 transition-all duration-500 sm:pb-1 sm:text-xl sm:leading-9 md:text-2xl">
                        {t('header1')}
                    </h1>
                    <h2 className="font-presentation -translate-x-12 pb-4 text-lg font-[550] tracking-tighter opacity-0 transition-all duration-500 sm:text-xl sm:leading-9 md:text-2xl">
                        {t('header2')}
                    </h2>
                    <h3 className="font-text -translate-x-12 pb-2 text-sm font-bold tracking-wide opacity-0 transition-all duration-500 sm:text-base sm:leading-7 md:text-lg">
                        {t('header3')}
                    </h3>
                    <h3 className="font-text text-md -translate-x-12 pb-1 text-sm tracking-wider opacity-0 transition-all duration-500 sm:text-base sm:leading-7 md:text-lg">
                        {t('header4')}
                    </h3>
                    <h3 className="font-text text-md sm:text -base-translate-x-12 pb-5 text-sm tracking-wider opacity-0 transition-all duration-500 md:text-lg">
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
                        className="flex items-center justify-center gap-5 sm:items-start sm:justify-normal"
                    >
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="flex"
                        >
                            <a href="#about-me" className="flex w-full">
                                <motion.button
                                    initial={{ scale: 1, rotate: 0 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{
                                        scale: 0.9,
                                        rotate: 1,
                                        transition: { duration: 0.2 },
                                    }}
                                    className="rounded-md border-[1px] border-white px-5 py-2 text-center tracking-tight text-white sm:w-40"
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
                                    <button className="rounded-md bg-slate-100 px-6 py-2 font-medium tracking-tight text-black shadow-[3px_3px_1px_black] shadow-slate-400 transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:scale-90 sm:w-40">
                                        Contáctame
                                    </button>
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
                <div className="hidden pr-10 lg:flex"></div>
                <div className="flex items-center justify-center">
                    <motion.div
                        ref={imageScope}
                        className="min-w-[400px] max-w-xl translate-x-12 cursor-pointer px-10 opacity-0 lg:min-w-[420px] lg:px-0 xl:min-w-[500px]"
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
                            width={1000}
                            height={1000}
                            draggable={false}
                        />
                    </motion.div>
                </div>
            </div>

            <div className="padx absolute hidden lg:bottom-5 lg:right-5 lg:block">
                <p className="text-white">Version 0.90</p>
                <p>© 2025 Skimo.dev</p>
            </div>
            <div className="padx absolute bottom-5 left-1/2 -translate-x-1/2">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInVariant}
                >
                    <a href="#portfolio">
                        <button className="not-prose group inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-inherit py-2 pl-3 pr-1 font-bold text-current transition-colors duration-300 ease-in-out hover:bg-zinc-200 hover:text-black dark:border-zinc-700 hover:dark:bg-zinc-800 hover:dark:text-white">
                            Portfolio
                            <svg
                                viewBox="0 0 32 32"
                                className="size-6 fill-none stroke-current stroke-[3] opacity-50 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                            >
                                <line
                                    x1="16"
                                    y1="8"
                                    x2="16"
                                    y2="28"
                                    className="origin-top scale-y-0 transition-transform duration-300 ease-in-out group-hover:scale-y-100"
                                />

                                <polyline
                                    points="10 18 16 24 22 18"
                                    className="-translate-y-[6px] transition-transform duration-300 ease-in-out group-hover:translate-y-1"
                                />
                            </svg>
                        </button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
export default Hero;
