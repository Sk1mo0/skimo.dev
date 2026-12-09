'use client';
import { publicPath } from '@/app/utils/publicPath';


import type React from 'react';
import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fadeInVariant } from './Animations';
import { motion } from 'framer-motion';
import '../app/[locale]/globals.css';
import initTranslations from '../app/i18n';
import { useParams } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger);

// Tipos para mejor type safety
interface ScrollTriggerInstance {
    scrollTrigger: ScrollTrigger | null;
    animation: gsap.core.Tween | null;
    fadeAnimation?: gsap.core.Tween | null;
}
interface ProjectImage {
    src: string;
    alt: string;
}

// Hook personalizado para el manejo de scroll animations
const useScrollAnimation = (
    sectionRef: React.RefObject<HTMLElement>,
    containerRef: React.RefObject<HTMLDivElement>,
    options: {
        endTrigger?: string;
        needsFade?: boolean;
        minWidth?: number;
    } = {},
) => {
    const instanceRef = useRef<ScrollTriggerInstance>({
        scrollTrigger: null,
        animation: null,
        fadeAnimation: null,
    });

    const {
        endTrigger = 'bottom top',
        needsFade = false,
        minWidth = 1024,
    } = options;

    const cleanup = useCallback(() => {
        const instance = instanceRef.current;
        if (instance.scrollTrigger) {
            instance.scrollTrigger.kill();
            instance.scrollTrigger = null;
        }
        if (instance.animation) {
            instance.animation.kill();
            instance.animation = null;
        }
        if (instance.fadeAnimation) {
            instance.fadeAnimation.kill();
            instance.fadeAnimation = null;
        }
    }, []);

    const setupAnimation = useCallback(() => {
        if (typeof window === 'undefined' || window.innerWidth < minWidth)
            return;
        if (!sectionRef.current || !containerRef.current) return;

        cleanup();

        const section = sectionRef.current;
        const imagesContainer = containerRef.current;

        // Verificar si necesita scroll
        const containerHeight = imagesContainer.getBoundingClientRect().height;
        const scrollHeight = imagesContainer.scrollHeight;
        const needsScroll = scrollHeight > containerHeight + 50;

        if (!needsScroll) return;

        const scrollAmount = -(scrollHeight - containerHeight);

        const animation = gsap.to(imagesContainer, {
            y: scrollAmount,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: endTrigger,
                scrub: true,
                pin: true,
            },
        });

        instanceRef.current.animation = animation;
        instanceRef.current.scrollTrigger = animation.scrollTrigger ?? null;

        // Animación de fade opcional
        if (needsFade) {
            const fadeAnimation = gsap.to(section, {
                duration: 0.01,
                ease: 'power2.inOut',
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: endTrigger,
                    scrub: true,
                },
            });
            instanceRef.current.fadeAnimation = fadeAnimation;
        }
    }, [sectionRef, containerRef, endTrigger, needsFade, minWidth, cleanup]);

    return { setupAnimation, cleanup };
};

// Hook para traducciones
const useTranslations = (locale: string) => {
    const [t, setT] = useState<(key: string) => string>(
        () => (key: string) => key,
    );

    useEffect(() => {
        const loadTranslations = async () => {
            try {
                const { t } = await initTranslations(locale, ['Landing']);
                setT(() => t);
            } catch (error) {
                console.error('Error loading translations:', error);
            }
        };

        loadTranslations();
    }, [locale]);

    return t;
};

// Hook para window resize
const useWindowWidth = () => {
    const [windowWidth, setWindowWidth] = useState(
        typeof window !== 'undefined' ? window.innerWidth : 0,
    );

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
            ScrollTrigger.refresh();
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowWidth;
};

const ProjectImages: React.FC<{
    images: ProjectImage[];
    containerRef: React.RefObject<HTMLDivElement>;
    className?: string;
}> = ({ images, containerRef, className = '' }) => {
    return (
        <div className={`relative lg:h-full ${className}`}>
            <div
                ref={containerRef}
                className="relative z-0 flex flex-col items-center justify-start gap-10 py-5 xl:absolute xl:inset-0"
            >
                {images.map((image, index) => (
                    <motion.img
                        key={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                        src={image.src}
                        width={600}
                        height={380}
                        alt={image.alt}
                        style={{
                            maxHeight: '800px',
                            display: 'block',
                        }}
                        draggable={false}
                    />
                ))}
            </div>
        </div>
    );
};

const ProjectSection: React.FC = () => {
    const params = useParams() as { locale: string };
    const t = useTranslations(params.locale);
    const windowWidth = useWindowWidth();

    // Referencias
    const utixSectionRef = useRef<HTMLElement>(null);
    const utixImagesContainerRef = useRef<HTMLDivElement>(null);
    const nikeSectionRef = useRef<HTMLElement>(null);
    const nikeImagesContainerRef = useRef<HTMLDivElement>(null);

    // Hooks para animaciones
    const utixScrollAnimation = useScrollAnimation(
        utixSectionRef,
        utixImagesContainerRef,
        { needsFade: true },
    );

    const nikeScrollAnimation = useScrollAnimation(
        nikeSectionRef,
        nikeImagesContainerRef,
        { endTrigger: 'bottom center' },
    );

    // Datos de imágenes
    const utixImages = useMemo(
        () => [
            { src: publicPath('/assets/Utix1.webp'), alt: 'Utix Project Screenshot 1' },
            { src: publicPath('/assets/Utix2.webp'), alt: 'Utix Project Screenshot 2' },
            { src: publicPath('/assets/Utix3.webp'), alt: 'Utix Project Screenshot 3' },
        ],
        [],
    );

    const nikeImages = useMemo(
        () => [
            { src: publicPath('/assets/Nike1.webp'), alt: 'Nike Project Screenshot 1' },
            { src: publicPath('/assets/Nike2.webp'), alt: 'Nike Project Screenshot 2' },
            { src: publicPath('/assets/Nike3.webp'), alt: 'Nike Project Screenshot 3' },
            { src: publicPath('/assets/Nike4.webp'), alt: 'Nike Project Screenshot 4' },
        ],
        [],
    );

    // Efectos para configurar animaciones
    useEffect(() => {
        const frame = requestAnimationFrame(utixScrollAnimation.setupAnimation);
        return () => {
            cancelAnimationFrame(frame);
            utixScrollAnimation.cleanup();
        };
    }, [windowWidth, utixScrollAnimation]);

    useEffect(() => {
        const frame = requestAnimationFrame(nikeScrollAnimation.setupAnimation);
        return () => {
            cancelAnimationFrame(frame);
            nikeScrollAnimation.cleanup();
        };
    }, [windowWidth, nikeScrollAnimation]);

    return (
        <div className="diagonal-content gap-10">
            {/* Sección Utix */}
            <section
                ref={utixSectionRef}
                className="UtixBg pb-5 lg:relative lg:overflow-hidden lg:py-0 xl:h-screen"
            >
                <div className="padx mx-auto grid max-w-[1440px] grid-cols-1 gap-x-16 break-words lg:grid-cols-2 xl:h-full xl:gap-x-20">
                    <div className="flex flex-col justify-center overflow-y-auto hyphens-auto py-10 xl:max-h-screen xl:py-0">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={fadeInVariant}
                            className="relative z-10 flex h-[200px] w-auto items-center justify-center"
                        >
                            <Image
                                className="absolute transition-opacity duration-500 ease-in-out dark:opacity-100 lg:left-0 lg:top-0"
                                src={publicPath('/assets/UtixLogo.webp')}
                                alt="Utix Logo"
                                width={230}
                                height={29}
                                draggable={false}
                                priority
                            />
                        </motion.div>

                        <div className="font-text z-10 flex flex-col text-sm tracking-wider text-white sm:text-base">
                            {['portfolioU1', 'portfolioU2', 'portfolioU3'].map(
                                (key, index) => (
                                    <motion.p
                                        key={key}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, amount: 0.2 }}
                                        variants={fadeInVariant}
                                        className={index === 1 ? 'py-7' : ''}
                                    >
                                        {t(key)}
                                    </motion.p>
                                ),
                            )}
                        </div>
                    </div>
                    <ProjectImages
                        images={utixImages}
                        containerRef={utixImagesContainerRef}
                    />
                </div>
            </section>

            {/* Sección Nike */}
            <section
                ref={nikeSectionRef}
                className="NikeBg bg-slate-100 pt-10 lg:relative lg:h-screen lg:overflow-hidden lg:pt-0"
            >
                <div className="padx mx-auto grid max-w-[1440px] grid-cols-1 gap-x-16 hyphens-auto lg:h-full lg:grid-cols-2 xl:gap-x-20">
                    <div className="sm: z-10 flex max-h-screen flex-col justify-center overflow-y-auto lg:order-last">
                        <motion.img
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={fadeInVariant}
                            className="pb-10"
                            src={publicPath('/header-logo.svg')}
                            alt="Nike Logo"
                            width={130}
                            height={29}
                            draggable={false}
                        />
                        <div className="font-text text-sm tracking-wider text-black sm:text-base">
                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                            >
                                {t('portfolioN1')}
                            </motion.p>
                        </div>
                    </div>

                    <ProjectImages
                        images={nikeImages}
                        containerRef={nikeImagesContainerRef}
                        className="pb-5 lg:order-first lg:pb-0"
                    />
                </div>
            </section>
        </div>
    );
};

export default function ProjectsContainer() {
    return (
        <div
            className="bg-[#f0f3f4] transition-all duration-500 dark:bg-[#333333]"
            id="portfolio"
        >
            <ProjectSection />
        </div>
    );
}
