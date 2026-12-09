'use client';
import { publicPath } from '@/app/utils/publicPath';


import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
    useMemo,
} from 'react';
import initTranslations from '../app/i18n';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import { motion } from 'framer-motion';
import useMediaQuery from '../../useMediaQuery';
import { fadeInVariant, fadeInVariantRight } from './Animations';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { useDarkMode } from './MenuPopUp/Contexts/ThemeContext';

interface NightlyProps {
    params: {
        locale: string;
    };
}

interface InfoItem {
    title: string;
    content: string;
    s?: number;
}

interface PortfolioImage {
    src: string;
    alt: string;
    width: number;
    height: number;
    x: number;
}

interface PortfolioItem {
    title: string;
    description: string;
    logo: string;
    images: PortfolioImage[];
    s?: number;
    l?: number;
    t?: number;
}

const Nightly: React.FC<NightlyProps> = ({ params }) => {
    const [translations, setTranslations] = useState<
        ((key: string) => string) | null
    >(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [expandedImage, setExpandedImage] = useState<string | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    // Media queries
    const isXLScreen = useMediaQuery('(min-width: 1280px)');

    const isSmallScreen = useMediaQuery('(max-width: 512px)');

    const { isDarkMode } = useDarkMode();

    // Memoize logo source to prevent unnecessary re-renders
    const logoSrc = useMemo(
        () => (isDarkMode ? publicPath('/assets/nightlyb.webp') : publicPath('/assets/nightly.webp')),
        [isDarkMode],
    );

    // Initialize translations with better error handling
    useEffect(() => {
        const fetchTranslations = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const { t } = await initTranslations(params.locale, [
                    'Landing',
                ]);

                const requiredKeys = [
                    'Nightly1',
                    'Nightly3',
                    'Nightly4',
                    'Nightly5',
                    'Nightly6',
                    'Nightly8',
                    'Nightly9',
                    'Nightly10',
                    'Nightly11',
                    'PortafolioLando',
                    'PortafolioCleen',
                    'PortafolioSumiplas',
                    'PortafolioTranslate',
                    'PortafolioBuenProvecho',
                ];

                const missingKeys = requiredKeys.filter((key) => !t(key));

                if (missingKeys.length > 0) {
                    console.warn('Missing translations for keys:', missingKeys);
                }

                const safeT = (key: string): string => {
                    const translation = t(key);
                    return translation || key; // Fallback to key if translation is missing
                };

                setTranslations(() => safeT);
            } catch (error) {
                console.error('Error fetching translations:', error);
                setError('Failed to load translations');

                setTranslations(() => (key: string) => key);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTranslations();
    }, [params.locale]);

    // Handle swiper autoplay based on expanded image state
    useEffect(() => {
        if (swiperRef.current) {
            if (expandedImage) {
                swiperRef.current.autoplay.stop();
            } else {
                swiperRef.current.autoplay.start();
            }
        }
    }, [expandedImage]);

    // Memoize info arrays to prevent recreation on every render
    const info = useMemo((): InfoItem[] => {
        if (!translations) return [];
        return [
            {
                title: translations('Nightly3'),
                content: translations('Nightly4'),
            },
            {
                title: translations('Nightly5'),
                content: translations('Nightly6'),
                s: 1,
            },
        ];
    }, [translations]);

    const info2 = useMemo((): InfoItem[] => {
        if (!translations) return [];
        return [
            {
                title: translations('Nightly10'),
                content: translations('Nightly11'),
            },
            {
                title: translations('Nightly8'),
                content: translations('Nightly9'),
                s: 1,
            },
        ];
    }, [translations]);

    // Memoize portfolio data with responsive dimensions
    const portfolioData = useMemo((): PortfolioItem[] => {
        if (!translations) return [];

        const smallImageHeight = isSmallScreen ? 220 : 300;
        const smallImageWidth = isSmallScreen ? 170 : 250;
        const largeImageWidth = isXLScreen ? 500 : 450;
        const largeImageHeight = isXLScreen ? 250 : 200;

        return [
            {
                title: 'Lando',
                description: translations('PortafolioLando'),
                logo: publicPath('/assets/Lando.webp'),
                images: [
                    {
                        src: publicPath('/assets/Lando2.webp'),
                        alt: 'Lando',
                        width: largeImageWidth,
                        height: largeImageHeight,
                        x: 0,
                    },
                    {
                        src: publicPath('/assets/Lando1.webp'),
                        alt: 'Lando',
                        width: largeImageWidth,
                        height: largeImageHeight,
                        x: 0,
                    },
                ],
                s: 1,
                l: 1,
            },
            {
                title: 'Cleen',
                description: translations('PortafolioCleen'),
                logo: publicPath('/assets/Clee.webp'),
                images: [
                    {
                        src: publicPath('/assets/Cleen1.webp'),
                        alt: 'cleen',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/Cleen2.webp'),
                        alt: 'cleen',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/Cleen3.webp'),
                        alt: 'cleen',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/Cleen4.webp'),
                        alt: 'cleen',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                ],
            },
            {
                title: 'Sumiplas',
                description: translations('PortafolioSumiplas'),
                logo: publicPath('/assets/Sumiplas.webp'),
                images: [
                    {
                        src: publicPath('/assets/Sumiplas1.webp'),
                        alt: 'sumiplas',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/Sumiplas2.webp'),
                        alt: 'sumiplas',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/Sumiplas3.webp'),
                        alt: 'sumiplas',
                        width: largeImageWidth,
                        height: largeImageHeight,
                        x: 0,
                    },
                ],
                s: 1,
            },
            {
                title: 'Translate3D',
                description: translations('PortafolioTranslate'),
                logo: publicPath('/assets/Translate.webp'),
                images: [
                    {
                        src: publicPath('/assets/Translate1.webp'),
                        alt: 'Translate',
                        width: largeImageWidth,
                        height: largeImageHeight,
                        x: 0,
                    },
                    {
                        src: publicPath('/assets/Translate2.webp'),
                        alt: 'Translate',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/Translate3.webp'),
                        alt: 'Translate',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                ],
            },
            {
                title: 'BuenProvecho',
                description: translations('PortafolioBuenProvecho'),
                logo: publicPath('/assets/BuenProvecho.webp'),
                images: [
                    {
                        src: publicPath('/assets/BuenProvecho1.webp'),
                        alt: 'BuenProvecho',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/BuenProvecho2.webp'),
                        alt: 'BuenProvecho',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/BuenProvecho3.webp'),
                        alt: 'BuenProvecho',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                    {
                        src: publicPath('/assets/BuenProvecho4.webp'),
                        alt: 'BuenProvecho',
                        width: smallImageWidth,
                        height: smallImageHeight,
                        x: 1,
                    },
                ],
                t: 1,
            },
        ];
    }, [translations, isSmallScreen, isXLScreen]);

    // Optimized image click handler
    const handleImageClick = useCallback((imageSrc: string) => {
        setExpandedImage((prev) => (prev === imageSrc ? null : imageSrc));
    }, []);

    // Close expanded image handler
    const handleCloseExpanded = useCallback(() => {
        setExpandedImage(null);
    }, []);

    // Swiper handlers
    const handleSwiperInit = useCallback((swiper: SwiperType) => {
        swiperRef.current = swiper;
    }, []);

    const handleSlideChange = useCallback(() => {
        if (!expandedImage) {
            setExpandedImage(null);
        }
    }, [expandedImage]);

    // Render loading state
    if (isLoading) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-[#f0f3f4] dark:bg-[#333333]">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900 dark:border-white"></div>
                    <div className="font-text text-lg dark:text-white">
                        Cargando traducciones...
                    </div>
                </div>
            </section>
        );
    }

    // Render error state
    if (error) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-[#f0f3f4] dark:bg-[#333333]">
                <div className="text-center">
                    <div className="font-text mb-4 text-lg text-red-600 dark:text-red-400">
                        Error: {error}
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className="rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
                    >
                        Reintentar
                    </button>
                </div>
            </section>
        );
    }

    // Render main content
    if (!translations) {
        return null;
    }

    // Render info card component
    const InfoCard: React.FC<{ item: InfoItem; index: number }> = ({
        item,
        index,
    }) => (
        <div className="flex flex-col items-center px-10 pb-16" key={index}>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeInVariant}
            >
                <div className="flex flex-col items-center gap-8 rounded-md bg-slate-50 px-10 py-10 shadow-lg transition-transform duration-300 hover:transition-all hover:duration-300 dark:bg-[#252525] sm:h-[340px] sm:w-[450px] xl:h-[320px] xl:hover:scale-105 xl:hover:bg-[#212120] xl:hover:text-slate-100 xl:dark:hover:bg-slate-200 xl:dark:hover:text-slate-900">
                    <h2 className="font-title text-center text-xl font-light tracking-tight sm:text-2xl">
                        {item.title}
                    </h2>
                    <p className="font-text text-center text-sm tracking-wide sm:text-base">
                        {item.content}
                    </p>
                </div>
            </motion.div>
        </div>
    );

    // Render portfolio image component
    const PortfolioImage: React.FC<{
        image: PortfolioImage;
        index: number;
    }> = ({ image, index }) => {
        const isExpanded = expandedImage === image.src;

        return (
            <div key={index} className="">
                {isExpanded && (
                    // Overlay de fondo
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center overflow-visible bg-black bg-opacity-75 p-4"
                        onClick={handleCloseExpanded}
                    >
                        <div
                            className="relative max-h-[70vh] max-w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                className="max-h-[90%] min-h-[70%] min-w-[70%] max-w-full overflow-visible object-contain"
                                style={{ maxHeight: '70vh', width: 'auto' }}
                            />
                            <button
                                onClick={handleCloseExpanded}
                                className="absolute -right-4 -top-4 rounded-full bg-white p-3 shadow-lg hover:bg-gray-100"
                                aria-label="Close expanded image"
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
                        </div>
                    </div>
                )}

                <Image
                    onClick={() => handleImageClick(image.src)}
                    className="scale-100 cursor-pointer rounded-2xl shadow-lg transition-all duration-300 lg:hover:scale-105"
                    src={image.src}
                    alt={image.alt}
                    height={
                        image.x === 1
                            ? isXLScreen
                                ? image.height
                                : image.height * 0.8
                            : image.height
                    }
                    width={
                        image.x === 1
                            ? isXLScreen
                                ? image.width
                                : image.width * 0.8
                            : image.width
                    }
                    style={{ objectFit: 'cover' }}
                />
            </div>
        );
    };

    return (
        <section
            className="flex max-w-full flex-col bg-[#f0f3f4] py-10 transition-all duration-500 dark:bg-[#333333] dark:text-white"
            id="Nightly"
        >
            <div className="max-w-7xl xl:mx-auto">
                {/* Header Section */}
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
                            alt="Nightly logo"
                            width={isSmallScreen ? 350 : 500}
                            height={isSmallScreen ? 350 : 500}
                            priority
                        />
                    </motion.div>
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        className="font-text padx w-full text-center text-sm tracking-wider sm:text-base lg:px-[200px]"
                    >
                        {translations('Nightly1')}
                    </motion.h2>
                </div>

                {/* Info Cards Section */}
                <div className="flex flex-col flex-wrap items-center justify-center gap-y-8 py-20 lg:flex-row">
                    <div className="flex flex-col items-center justify-center pb-0">
                        {info.map((item, index) => (
                            <InfoCard key={index} item={item} index={index} />
                        ))}
                    </div>
                    <div className="-my-10 flex flex-col items-center justify-center xl:pt-40">
                        {info2.map((item, index) => (
                            <InfoCard key={index} item={item} index={index} />
                        ))}
                    </div>
                </div>

                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInVariant}
                    className="font-title padx text-xl font-light tracking-tight sm:text-2xl"
                >
                    Portafolio de nightly
                </motion.h2>

                <div className="padx overflow-hidden py-10">
                    <Swiper
                        modules={[Autoplay]}
                        autoplay={
                            expandedImage
                                ? false
                                : { delay: 5000, disableOnInteraction: false }
                        }
                        allowTouchMove={!expandedImage}
                        allowSlideNext={!expandedImage}
                        allowSlidePrev={!expandedImage}
                        loop={true}
                        className="mySwiper"
                        style={{ overflow: 'hidden' }}
                        onSwiper={handleSwiperInit}
                        slidesPerView={1}
                        centeredSlides={false}
                        watchOverflow={true}
                        onSlideChange={handleSlideChange}
                    >
                        {portfolioData.map((item, index) => (
                            <SwiperSlide key={index}>
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ amount: 0.2 }}
                                    variants={fadeInVariantRight}
                                    className="flex w-full max-w-full flex-col justify-center py-5 lg:px-5"
                                >
                                    <div className="flex flex-col justify-between pb-8">
                                        <div className="flex items-center gap-4 pb-7">
                                            <Image
                                                width={item.s ? 39 : 50}
                                                height={item.s ? 39 : 50}
                                                src={item.logo}
                                                alt={`${item.title} logo`}
                                            />
                                            <h3 className="font-title items-center font-extrabold tracking-tighter sm:text-xl">
                                                {item.title}
                                            </h3>
                                        </div>

                                        <div
                                            className="font-text flex items-center justify-center hyphens-auto break-words text-center text-sm tracking-wider sm:text-base"
                                            lang="en"
                                        >
                                            {item.description}
                                        </div>
                                    </div>
                                    <div className="px-4 py-10 lg:px-0 lg:py-0">
                                        <div className="flex w-full flex-wrap items-center justify-center gap-6 overflow-visible">
                                            {item.images.map(
                                                (image, imageIndex) => (
                                                    <PortfolioImage
                                                        key={imageIndex}
                                                        image={image}
                                                        index={imageIndex}
                                                    />
                                                ),
                                            )}
                                        </div>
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
