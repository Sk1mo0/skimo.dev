'use client';

import React, { useState, useEffect, useRef } from 'react';
import initTranslations from '../app/i18n';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import { motion } from 'framer-motion';
import useMediaQuery from '../../useMediaQuery';
import { fadeInVariant, fadeInVariantRight } from './Animations';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { useDarkMode } from './MenuPopUp/Contexts/ThemeContext';

interface NightlyProps {
    params: {
        locale: string;
    };
}

const Nightly: React.FC<NightlyProps> = ({ params }) => {
    const [t, setT] = useState<(key: string) => string | null>();
    const [expandedImage, setExpandedImage] = useState<string | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);
    const isLargeScreen = useMediaQuery('(min-width: 1024px)');
    const isSmallScreen = useMediaQuery('(max-width: 640px)');
    const { isDarkMode } = useDarkMode();
    const [logoSrc, setLogoSrc] = useState<string>('');

    useEffect(() => {
        const fetchTranslations = async () => {
            try {
                const { t } = await initTranslations(params.locale, [
                    'Landing',
                ]);
                setT(() => t);
            } catch (error) {
                console.error('Error fetching translations:', error);
                setT(() => (key: string) => key);
            }
        };

        fetchTranslations();
    }, [params.locale]);

    useEffect(() => {
        if (swiperRef.current) {
            if (expandedImage) {
                swiperRef.current.autoplay.stop();
            } else {
                swiperRef.current.autoplay.start();
            }
        }
    }, [expandedImage]);

    useEffect(() => {
        setLogoSrc(isDarkMode ? '/nightlyb.png' : '/nightly.png');
    }, [isDarkMode]);

    if (!t) {
        return <div>Loading...</div>;
    }
    const info = [
        { title: t('Nightly3'), content: t('Nightly4') },
        { title: t('Nightly5'), content: t('Nightly6'), s: 1 },
    ];
    const info2 = [
        { title: t('Nightly10'), content: t('Nightly11') },
        { title: t('Nightly8'), content: t('Nightly9'), s: 1 },
    ];
    const porta = [
        {
            title: 'Lando',
            description: t('PortafolioLando'),
            logo: '/Lando.png',
            images: [
                {
                    src: '/Lando2.png',
                    alt: 'Lando',
                    width: 600,
                    height: 250,
                    x: 0,
                },
                {
                    src: '/Lando1.png',
                    alt: 'Lando',
                    width: 600,
                    height: 250,
                    x: 0,
                },
            ],
            s: 1,
            l: 1,
        },
        {
            title: 'Cleen',
            description: t('PortafolioCleen'),
            logo: '/Clee.png',
            images: [
                {
                    src: '/Cleen1.png',
                    alt: 'cleen',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/Cleen2.png',
                    alt: 'cleen',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/Cleen3.png',
                    alt: 'cleen',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/Cleen4.png',
                    alt: 'cleen',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
            ],
        },
        {
            title: 'Sumiplas',
            description: t('PortafolioSumiplas'),
            logo: '/Sumiplas.png',
            images: [
                {
                    src: '/Sumiplas1.png',
                    alt: 'sumiplas',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/Sumiplas2.png',
                    alt: 'sumiplas',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/Sumiplas3.png',
                    alt: 'sumiplas',
                    width: 600,
                    height: 250,
                    x: 0,
                },
            ],
            s: 1,
        },
        {
            title: 'Translate3D',
            description: t('PortafolioTranslate'),
            logo: '/Translate.png',
            images: [
                {
                    src: '/Translate1.png',
                    alt: 'Translate',
                    width: 600,
                    height: 250,
                    x: 0,
                },
                {
                    src: '/Translate2.png',
                    alt: 'Translate',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/Translate3.png',
                    alt: 'Translate',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
            ],
        },
        {
            title: 'BuenProvecho',
            description: t('PortafolioBuenProvecho'),
            logo: '/BuenProvecho.png',
            images: [
                {
                    src: '/BuenProvecho1.png',
                    alt: 'BuenProvecho',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/BuenProvecho2.png',
                    alt: 'BuenProvecho',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/BuenProvecho3.png',
                    alt: 'BuenProvecho',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
                {
                    src: '/BuenProvecho4.png',
                    alt: 'BuenProvecho',
                    width: isSmallScreen ? 150 : 250,
                    height: isSmallScreen ? 150 : 250,
                    x: 1,
                },
            ],
            t: 1,
        },
    ];

    return (
        <section
            className="flex flex-col bg-[#f0f3f4] py-10 transition-all duration-500 dark:bg-[#333333] dark:text-white"
            id="Nightly"
        >
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col items-center justify-center gap-4">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                    >
                        <Image
                            className="pb-10"
                            src={logoSrc}
                            alt="logo"
                            width={isSmallScreen ? 350 : 500}
                            height={isSmallScreen ? 350 : 500}
                        />
                    </motion.div>
                    <motion.h1
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        className="text-md font-text padx text-center tracking-wider lg:px-[200px]"
                    >
                        {t('Nightly1')}
                    </motion.h1>
                </div>
                <div className="flex flex-col items-center justify-center gap-y-8 py-14 lg:flex-row lg:pt-0">
                    <div className="flex min-h-screen flex-col items-center justify-center pb-0">
                        {info.map((item, index) => (
                            <div
                                className="flex flex-col items-center px-10 pb-16"
                                key={index}
                            >
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    variants={fadeInVariant}
                                >
                                    <div className="flex h-[340px] w-[350px] flex-col items-center gap-8 rounded-md bg-slate-50 px-10 py-10 shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-[#212120] hover:text-slate-100 hover:transition-all hover:duration-300 dark:bg-[#252525] dark:hover:bg-slate-200 dark:hover:text-slate-900 sm:w-[450px] md:h-[320px]">
                                        <h2 className="font-title text-center text-2xl font-light tracking-tight">
                                            {item.title}
                                        </h2>
                                        <p className="text-md font-text text-center tracking-wide">
                                            {item.content}
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                    <div className="-my-10 flex min-h-screen flex-col items-center justify-center lg:pt-[200px]">
                        {info2.map((item, index) => (
                            <div
                                className="flex flex-col items-center gap-20 px-10 pb-16"
                                key={index}
                            >
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    variants={fadeInVariant}
                                >
                                    <div className="flex h-[340px] w-[350px] flex-col items-center gap-8 rounded-md bg-slate-50 px-10 py-10 shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-[#212120] hover:text-slate-100 hover:transition-all hover:duration-300 dark:bg-[#252525] dark:hover:bg-slate-200 dark:hover:text-slate-900 sm:w-[450px]">
                                        <h2 className="font-title text-center text-2xl font-light tracking-tight">
                                            {item.title}
                                        </h2>
                                        <p className="text-md font-text text-center tracking-wide">
                                            {item.content}
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>

                <motion.h1
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInVariant}
                    className="font-title padx text-2xl font-light tracking-tight"
                >
                    Portafolio de nightly
                </motion.h1>
                <div className="padx overflow-hidden py-10">
                    <Swiper
                        modules={[Autoplay]}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true}
                        className="mySwiper"
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        onSlideChange={() => setExpandedImage(null)}
                        allowTouchMove={!expandedImage}
                    >
                        {porta.map((item, index) => (
                            <SwiperSlide key={index}>
                                x
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ amount: 0.2 }}
                                    variants={fadeInVariantRight}
                                    className="flex flex-col justify-center py-5 lg:px-5"
                                >
                                    <div className="flex flex-col justify-between pb-8">
                                        <div
                                            className={`flex items-center gap-4 pb-7`}
                                        >
                                            <Image
                                                width={item.s ? 39 : 50}
                                                height={item.s ? 39 : 50}
                                                src={item.logo}
                                                alt="logo"
                                            />
                                            <h1 className="font-title items-center text-xl font-extrabold tracking-tighter">
                                                {item.title}
                                            </h1>
                                        </div>
                                        <div
                                            className="font-text flex items-center hyphens-auto break-words pr-10 tracking-wider"
                                            lang="en"
                                        >
                                            {item.description}
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-center gap-6 overflow-visible">
                                        {item.images.map((image, index) => (
                                            <div key={index} className="">
                                                <Image
                                                    onClick={() => {
                                                        setExpandedImage(
                                                            (prev) =>
                                                                prev ===
                                                                image.src
                                                                    ? null
                                                                    : image.src,
                                                        );
                                                    }}
                                                    className={`cursor-pointer overflow-visible rounded-2xl shadow-lg transition-all duration-300 ${
                                                        expandedImage ===
                                                        image.src
                                                            ? 'fixed inset-0 z-50 h-full w-full bg-black bg-opacity-75 object-contain'
                                                            : 'scale-100 hover:scale-105'
                                                    }`}
                                                    src={image.src}
                                                    alt={image.alt}
                                                    height={
                                                        expandedImage ===
                                                        image.src
                                                            ? undefined
                                                            : image.x === 1
                                                              ? isLargeScreen
                                                                  ? image.height *
                                                                    1
                                                                  : image.height *
                                                                    0.9
                                                              : image.height
                                                    }
                                                    width={
                                                        expandedImage ===
                                                        image.src
                                                            ? undefined
                                                            : image.x === 1
                                                              ? isLargeScreen
                                                                  ? image.width *
                                                                    1
                                                                  : image.width *
                                                                    0.9
                                                              : image.width
                                                    }
                                                    layout={
                                                        expandedImage ===
                                                        image.src
                                                            ? 'fill'
                                                            : 'intrinsic'
                                                    }
                                                    objectFit={
                                                        expandedImage ===
                                                        image.src
                                                            ? 'contain'
                                                            : 'cover'
                                                    }
                                                />
                                                {expandedImage ===
                                                    image.src && (
                                                    <button
                                                        onClick={() =>
                                                            setExpandedImage(
                                                                null,
                                                            )
                                                        }
                                                        className="fixed right-4 top-4 z-50 rounded-full bg-white p-2"
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="h-6 w-6 text-black"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M6 18L18 6M6 6l12 12"
                                                            />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default Nightly;
