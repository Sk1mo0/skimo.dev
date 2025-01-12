'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInVariant } from './Animations';

interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const Contact: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form data submitted:', formData);
        // Aquí puedes agregar lógica para enviar los datos del formulario a una API
    };
    const socials = [
        {
            href: '',
            src: '/Whatsapp.png',
            alt: 'WhatsApp',
            label: '462 176 5555',
        },
        {
            href: '',
            src: '/Instagram.png',
            alt: 'Instagram',
            label: '@sk1om',
        },
        {
            href: '',
            src: '/Gmail.png',
            alt: 'Gmail',
            label: 'Sk1mo0@nightly.software',
        },
    ];

    return (
        <section
            id="contact"
            className="bg-[#f0f3f4] py-10 dark:bg-[#333333] dark:text-white"
        >
            <motion.h1
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeInVariant}
                className="padx font-title pb-2 text-2xl font-bold tracking-tight"
            >
                Contacto
            </motion.h1>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeInVariant}
                className="padx flex w-full flex-col items-center gap-6 py-10 lg:flex-row"
            >
                <div className="flex w-[550px] flex-col gap-5">
                    <div>
                        <input
                            className="font-text w-full rounded-md px-3 py-2 tracking-wide"
                            type="text"
                            placeholder="Nombre"
                        />
                    </div>
                    <div>
                        <input
                            className="font-text w-full rounded-md px-3 py-2 tracking-wide"
                            type="text"
                            placeholder="Email"
                        />
                    </div>
                    <div>
                        <input
                            className="font-text w-full rounded-md px-3 py-2 tracking-wide"
                            type="text"
                            placeholder="Asunto"
                        />
                    </div>
                </div>
                <div className="h-[160px]">
                    <textarea
                        className="h-full w-[550px] resize-none rounded-md px-3 py-2 lg:w-[650px]"
                        placeholder="Escribe tu mensaje aquí..."
                    ></textarea>
                </div>
            </motion.div>
            <div className="padx flex flex-col pb-5 lg:flex-row">
                {socials.map((socials, index) => (
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        key={index}
                        className="pb-5"
                    >
                        <a
                            href={socials.href}
                            className="flex items-center gap-4 pr-20"
                        >
                            <Image
                                src={socials.src}
                                alt={socials.alt}
                                width={40}
                                height={40}
                                className=""
                            />
                            <p className="font-text text- font-semibold tracking-wide">
                                {socials.label}
                            </p>
                        </a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Contact;
