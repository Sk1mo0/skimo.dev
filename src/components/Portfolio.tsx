'use client';

import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fadeInVariant } from './Animations';
import { motion } from 'framer-motion';
import '../app/[locale]/globals.css';
import initTranslations from '../app/i18n';
import { useParams } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger);

const ProjectSection: React.FC<{
    isDarkMode: boolean;
}> = ({ isDarkMode }) => {
    const params = useParams() as { locale: string };
    const [t, setT] = useState<(key: string) => string>(
        () => (key: string) => key,
    );
    const utixSectionRef = useRef<HTMLElement>(null);
    const utixImagesContainerRef = useRef<HTMLDivElement>(null);
    const nikeSectionRef = useRef<HTMLElement>(null);
    const nikeImagesContainerRef = useRef<HTMLDivElement>(null);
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

    useEffect(() => {
        const loadTranslations = async () => {
            const { t } = await initTranslations(params.locale, ['Landing']);
            setT(() => t);
        };

        loadTranslations();
    }, [params.locale]);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
            if (utixSectionRef.current && utixImagesContainerRef.current) {
                const section = utixSectionRef.current;
                const imagesContainer = utixImagesContainerRef.current;

                let scrollTrigger: ScrollTrigger | null = null;
                let animation: gsap.core.Tween | null = null;
                let fadeAnimation: gsap.core.Tween | null = null;

                const setupScrollTrigger = () => {
                    if (scrollTrigger) {
                        scrollTrigger.kill();
                        scrollTrigger = null;
                    }
                    if (animation) {
                        animation.kill();
                        animation = null;
                    }
                    if (fadeAnimation) {
                        fadeAnimation.kill();
                        fadeAnimation = null;
                    }

                    // Verificar si hay contenido suficiente para hacer scroll
                    const containerHeight =
                        imagesContainer.getBoundingClientRect().height;
                    const scrollHeight = imagesContainer.scrollHeight;
                    const needsScroll = scrollHeight > containerHeight + 50; // 50px de margen

                    if (needsScroll) {
                        animation = gsap.to(imagesContainer, {
                            y: () =>
                                -(
                                    imagesContainer.scrollHeight -
                                    imagesContainer.getBoundingClientRect()
                                        .height
                                ),
                            ease: 'none',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top top',
                                end: 'bottom top',
                                scrub: true,
                                pin: true,
                            },
                        });

                        scrollTrigger = animation.scrollTrigger ?? null;

                        fadeAnimation = gsap.to(section, {
                            duration: 0.01,
                            ease: 'power2.inOut',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top top',
                                end: 'bottom top',
                                scrub: true,
                            },
                        });
                    }
                };

                requestAnimationFrame(setupScrollTrigger);

                return () => {
                    if (scrollTrigger) {
                        scrollTrigger.kill();
                        scrollTrigger = null;
                    }
                    if (animation) {
                        animation.kill();
                        animation = null;
                    }
                    if (fadeAnimation) {
                        fadeAnimation.kill();
                        fadeAnimation = null;
                    }
                };
            }
        }
    }, [isDarkMode, windowWidth]);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
            if (nikeSectionRef.current && nikeImagesContainerRef.current) {
                const section = nikeSectionRef.current;
                const imagesContainer = nikeImagesContainerRef.current;

                let scrollTrigger: ScrollTrigger | null = null;
                let animation: gsap.core.Tween | null = null;

                const setupScrollTrigger = () => {
                    if (scrollTrigger) {
                        scrollTrigger.kill();
                        scrollTrigger = null;
                    }
                    if (animation) {
                        animation.kill();
                        animation = null;
                    }

                    // Verificar si hay contenido suficiente para hacer scroll
                    const containerHeight =
                        imagesContainer.getBoundingClientRect().height;
                    const scrollHeight = imagesContainer.scrollHeight;
                    const needsScroll = scrollHeight > containerHeight + 50; // 50px de margen

                    if (needsScroll) {
                        const scrollAmount = -(
                            imagesContainer.scrollHeight -
                            imagesContainer.getBoundingClientRect().height
                        );

                        animation = gsap.to(imagesContainer, {
                            y: scrollAmount,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top top',
                                end: 'bottom center',
                                scrub: true,
                                pin: true,
                            },
                        });

                        scrollTrigger = animation.scrollTrigger ?? null;
                    }
                };

                requestAnimationFrame(setupScrollTrigger);

                return () => {
                    if (scrollTrigger) {
                        scrollTrigger.kill();
                        scrollTrigger = null;
                    }
                    if (animation) {
                        animation.kill();
                        animation = null;
                    }
                };
            }
        }
    }, [isDarkMode, windowWidth]);

    return (
        <div className="diagonal-content gap-10">
            <section
                ref={utixSectionRef}
                className="UtixBg pb-5 lg:relative lg:h-screen lg:overflow-hidden lg:py-0"
            >
                <div className="padx mx-auto grid max-w-[1440px] grid-cols-1 gap-x-16 break-words lg:h-full lg:grid-cols-2 xl:gap-x-20">
                    <div className="flex flex-col justify-center overflow-y-auto hyphens-auto py-10 lg:max-h-screen lg:py-0">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={fadeInVariant}
                            className="relative z-10 flex h-[200px] w-auto items-center justify-center"
                        >
                            <Image
                                className="absolute transition-opacity duration-500 ease-in-out dark:opacity-100 lg:left-0 lg:top-0"
                                src="/UtixLogo.png"
                                alt="Utix Logo"
                                width={230}
                                height={29}
                                draggable={false}
                            />
                        </motion.div>

                        <div className="font-text z-10 flex flex-col tracking-wider text-white">
                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                            >
                                {t('portfolioU1')}
                            </motion.p>
                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="py-7"
                            >
                                {t('portfolioU2')}
                            </motion.p>
                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                            >
                                {t('portfolioU3')}
                            </motion.p>
                        </div>
                    </div>
                    <div className="relative lg:h-full lg:overflow-hidden">
                        <div
                            ref={utixImagesContainerRef}
                            className="relative z-0 flex flex-col items-center justify-start gap-10 py-5 lg:absolute lg:inset-0"
                        >
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Utix1.jpeg"
                                width={800}
                                height={800}
                                alt="Utix Project Screenshot 1"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Utix2.jpeg"
                                width={800}
                                height={800}
                                alt="Utix Project Screenshot 2"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Utix3.jpeg"
                                width={800}
                                height={800}
                                alt="Utix Project Screenshot 3"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section
                ref={nikeSectionRef}
                className="NikeBg bg-slate-100 pt-10 lg:relative lg:h-screen lg:overflow-hidden lg:pt-0"
            >
                <div className="padx mx-auto grid max-w-[1440px] grid-cols-1 gap-x-16 hyphens-auto lg:h-full lg:grid-cols-2 xl:gap-x-20">
                    <div className="z-10 flex max-h-screen flex-col justify-center overflow-y-auto lg:order-last">
                        <motion.img
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={fadeInVariant}
                            className="pb-10"
                            src="/header-logo.svg"
                            alt="Nike Logo"
                            width={130}
                            height={29}
                            draggable={false}
                        />
                        <div className="font-text tracking-wider text-black">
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

                    <div className="pb-5 lg:relative lg:order-first lg:h-full lg:overflow-hidden lg:pb-0">
                        <div
                            ref={nikeImagesContainerRef}
                            className="inset-0 flex flex-col items-center justify-start gap-10 pt-[100px] lg:absolute"
                        >
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Nike1.jpeg"
                                width={800}
                                height={800}
                                alt="Nike Project Screenshot 1"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Nike2.jpeg"
                                width={800}
                                height={800}
                                alt="Nike Project Screenshot 2"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Nike3.jpeg"
                                width={800}
                                height={800}
                                alt="Nike Project Screenshot 3"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                            <motion.img
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariant}
                                className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                src="/Nike4.jpeg"
                                width={800}
                                height={800}
                                alt="Nike Project Screenshot 4"
                                style={{
                                    opacity: 0,
                                    maxHeight: '800px',
                                    display: 'block',
                                }}
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default function ProjectsContainer() {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const updateDarkMode = () => {
            const isDark = document.documentElement.classList.contains('dark');
            setIsDarkMode(isDark);
        };
        updateDarkMode();

        const observer = new MutationObserver(updateDarkMode);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div
            className="bg-[#f0f3f4] transition-all duration-500 dark:bg-[#333333]"
            id="portfolio"
        >
            <ProjectSection isDarkMode={isDarkMode} />
        </div>
    );
}
