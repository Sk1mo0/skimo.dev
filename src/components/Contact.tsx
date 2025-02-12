'use client';

import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';
import { fadeInVariant } from './Animations';

const Contact: React.FC = () => {
    // const [name, setName] = useState('');
    // const [email, setEmail] = useState('');
    // const [subject, setSubject] = useState('');
    // const [message, setMessage] = useState('');

    // async function x() {
    //     if (!name || !email || !subject || !message) {
    //         alert('Complete all fields');
    //         return;
    //     }

    //     const res = await fetch('/api/sendEmail', {
    //         method: 'POST',
    //         headers: { 'Content-Type': 'application/json' },
    //         body: JSON.stringify({ name, email, subject, message }),
    //     });

    //     if (res.ok) {
    //         alert('Email sent!');
    //         setName('');
    //         setEmail('');
    //         setSubject('');
    //         setMessage('');
    //     } else {
    //         alert('Failed to send email');
    //     }
    // }

    const socials = [
        {
            href: 'https://wa.me/524621765555',
            src: '/Whatsapp.png',
            alt: 'WhatsApp',
            label: '462 176 5555',
        },
        {
            href: 'https://www.instagram.com/sk1om/',
            src: '/Instagram.png',
            alt: 'Instagram',
            label: '@sk1om',
        },
        {
            href: 'mailto:Sk1mo0@nightly.software',
            src: '/Gmail.png',
            alt: 'Gmail',
            label: 'Sk1mo0@nightly.software',
        },
    ];

    return (
        <section
            id="contact"
            className="bg-[#f0f3f4] py-10 transition-colors duration-500 dark:bg-[#333333] dark:text-white"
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
                className="padx grid w-full grid-cols-1 items-center gap-6 py-10 lg:grid-cols-2"
            >
                <div className="flex flex-col gap-5">
                    <div>
                        <input
                            className="font-text w-full rounded-md px-3 py-2 tracking-wide shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353]"
                            type="text"
                            placeholder="Nombre"
                            //onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div>
                        <input
                            className="font-text w-full rounded-md px-3 py-2 tracking-wide shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353]"
                            type="text"
                            placeholder="Email"
                            //onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <input
                            className="font-text w-full rounded-md px-3 py-2 tracking-wide shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353]"
                            type="text"
                            placeholder="Asunto"
                            //onChange={(e) => setSubject(e.target.value)}
                        />
                    </div>
                </div>
                <div className="h-[160px]">
                    <textarea
                        className="h-full w-full resize-none rounded-md px-3 py-2 text-slate-900 shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353]"
                        placeholder="Escribe tu mensaje aquí..."
                        //onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                </div>
            </motion.div>

            <div className="padx grid grid-cols-1 justify-between gap-5 pb-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:flex-row">
                {socials.map((social, index) => (
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={fadeInVariant}
                        key={index}
                        className={`pb-5 ${index === socials.length - 2 ? 'sm:justify-self-end md:col-span-1 md:justify-self-start' : ''}`}
                    >
                        <a
                            href={social.href}
                            className="flex items-center gap-4"
                        >
                            <Image
                                src={social.src}
                                alt={social.alt}
                                width={40}
                                height={40}
                                className=""
                            />
                            <p className="font-text font-semibold tracking-wide">
                                {social.label}
                            </p>
                        </a>
                    </motion.div>
                ))}
                <button
                    className="h-10 w-40 items-end rounded-md bg-slate-100 px-6 py-2 font-medium tracking-tight text-black shadow-[3px_3px_1px_black] shadow-slate-400 transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:scale-90 sm:justify-self-end md:justify-self-center lg:justify-self-end"
                    //onClick={x}
                >
                    Enviar
                </button>
            </div>
        </section>
    );
};

export default Contact;
