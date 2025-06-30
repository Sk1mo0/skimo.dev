'use client';
import initTranslations from '@/app/i18n';
import React, { useEffect, useState } from 'react';
import '../app/[locale]/globals.css';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';

type Params = {
    locale: string;
};

const icons = [
    { src: '/html.png', alt: 'HTML', label: 'Html' },
    { src: '/css.png', alt: 'CSS', label: 'Css' },
    { src: '/javascript.png', alt: 'JavaScript', label: 'Javascript' },
    { src: '/typescript.png', alt: 'TypeScript', label: 'Typescript' },
    { src: '/next.png', alt: 'Next.js', label: 'Next.js' },
    { src: '/react.png', alt: 'React', label: 'React' },
    { src: '/tailwind.png', alt: 'Tailwind CSS', label: 'Tailwind' },
    { src: '/mongodb.png', alt: 'MongoDB', label: 'MongoDB' },
];
const flags = [
    { src: '/Austria.png', alt: 'Austria', label: 'Austria' },
    { src: '/Australia.png', alt: 'Australia', label: 'Australia' },
    { src: '/France.png', alt: 'France', label: 'France' },
    { src: '/Germany.png', alt: 'Germany', label: 'Germany' },
    { src: '/Italy.png', alt: 'Italy', label: 'Italy' },
    { src: '/Switzerland.png', alt: 'Switzerland', label: 'Switzerland' },
    { src: '/Uk.png', alt: 'United Kingdom', label: 'United Kingdom' },
    { src: '/USA.png', alt: 'United States', label: 'United States' },
];

const About: React.FC = () => {
    const params = useParams() as Params;
    const [t, setT] = useState<(key: string) => string>(
        () => (key: string) => key,
    );

    useEffect(() => {
        const loadTranslations = async () => {
            const { t } = await initTranslations(params.locale, ['Landing']);
            setT(() => t);
        };

        loadTranslations();
    }, [params.locale]);

    const fadeInVariant = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };
    const fadeInVariantRight = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    };
    const fadeInVariantLeft = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    };

    return (
        <section
            className="bgabout overflow-hidden py-6 text-white"
            id="about-me"
        >
            <div className="mx-auto max-w-7xl">
                <div className="padx grid grid-cols-1 gap-4 pb-16 md:grid-cols-2">
                    <div>
                        <motion.h1
                            className="font-title pb-16 text-xl font-bold tracking-tighter sm:text-2xl"
                            variants={fadeInVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {t('AboutTitle')}
                        </motion.h1>
                        <motion.p
                            className="font-text hyphens-auto break-words pb-3 text-sm tracking-wider sm:text-base"
                            variants={fadeInVariantLeft}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {t('About1')}
                        </motion.p>
                        <motion.p
                            className="font-text hyphens-auto break-words pb-3 text-sm tracking-wider sm:text-base"
                            variants={fadeInVariantLeft}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {t('About2')}
                        </motion.p>
                    </div>
                    <div className="flex flex-col items-center">
                        <motion.h2
                            className="font-title py-10 text-center font-black"
                            initial="hidden"
                            whileInView="visible"
                            variants={fadeInVariant}
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {t('AboutIconsTitle')}
                        </motion.h2>
                        <div className="grid grid-cols-3 items-center justify-center gap-12 lg:grid-cols-4">
                            {icons.map((icon, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInVariantRight}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <div className="flex flex-col items-center justify-center gap-4 transition-transform duration-300 hover:scale-110 hover:cursor-pointer lg:w-full lg:max-w-[200px]">
                                        <Image
                                            src={icon.src}
                                            alt={icon.alt}
                                            width={80}
                                            height={80}
                                            className="aspect-square opacity-60 brightness-95 grayscale filter"
                                            draggable={false}
                                        />
                                        <p className="w-full max-w-[100px] text-center text-sm font-extralight tracking-wide sm:max-w-[200px] sm:text-base">
                                            {icon.label}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="padx">
                    <motion.h1
                        className="font-title pb-16 text-xl font-light sm:text-2xl"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                    >
                        {t('About3')}
                    </motion.h1>

                    <div className="grid grid-cols-1 gap-4 px-3 pb-16 md:grid-cols-2">
                        <div className="order-2 grid grid-cols-3 md:order-1 lg:grid-cols-4">
                            {flags.map((icon, index) => (
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    variants={fadeInVariantLeft}
                                    key={index}
                                >
                                    <div className="flex flex-col items-center justify-center gap-4 pb-4 transition-transform duration-300 hover:scale-110 hover:cursor-pointer lg:-mx-12 lg:w-full lg:max-w-[200px]">
                                        <Image
                                            src={icon.src}
                                            alt={icon.alt}
                                            width={80}
                                            height={50}
                                            className="opacity-70 brightness-150"
                                            draggable={false}
                                        />
                                        <p className="text-center text-sm font-extralight tracking-wide sm:text-base">
                                            {icon.label}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="order-1 flex flex-col pb-4 md:order-2 md:pl-8">
                            <motion.p
                                className="font-text pb-3 text-sm tracking-wider sm:text-base"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariantRight}
                            >
                                {t('About4')}
                            </motion.p>
                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={fadeInVariantRight}
                                className="font-text pb-3 text-sm tracking-wider sm:text-base"
                            >
                                {t('About5')}
                            </motion.p>
                        </div>
                    </div>
                </div>
                <div className="padx pb-4 lg:px-[200px]">
                    <motion.p
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        className="font-text pb-3 text-sm tracking-wider sm:text-base"
                    >
                        {t('About6')}
                    </motion.p>
                    <motion.p
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        className="font-text pb-3 text-sm tracking-wider sm:text-base"
                    >
                        {t('About7')}
                    </motion.p>
                </div>
            </div>
        </section>
    );
};

export default About;
