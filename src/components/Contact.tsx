'use client';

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

    return (
        <section
            id="contact"
            className="bg-[#f0f3f4] py-10 transition-colors duration-500 dark:bg-[#333333] dark:text-white"
        >
            <div className="mx-auto max-w-7xl">
                <motion.h1
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInVariant}
                    className="padx font-title pb-2 text-xl font-bold tracking-tight sm:text-2xl"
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
                                className="font-text w-full rounded-md px-3 py-2 text-sm tracking-wide shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353] sm:text-base"
                                type="text"
                                placeholder="Nombre"
                                //onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                className="font-text w-full rounded-md px-3 py-2 text-sm tracking-wide shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353] sm:text-base"
                                type="text"
                                placeholder="Email"
                                //onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                className="font-text w-full rounded-md px-3 py-2 text-sm tracking-wide shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353] sm:text-base"
                                type="text"
                                placeholder="Asunto"
                                //onChange={(e) => setSubject(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="h-[160px]">
                        <textarea
                            className="h-full w-full resize-none rounded-md px-3 py-2 text-sm text-slate-900 shadow-[3px_3px_1px_#e8e8e8,-3px_-3px_1px_#eaeeef] dark:bg-[#535353] dark:text-slate-100 dark:shadow-[3px_3px_1px_#595959,-3px_-3px_1px_#535353] sm:text-base"
                            placeholder="Escribe tu mensaje aquí..."
                            //onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                    </div>
                </motion.div>

                <div className="padx flex justify-end">
                    <button
                        className="h-10 w-20 items-end rounded-md bg-slate-100 px-6 py-2 text-sm font-medium tracking-tight text-black shadow-[3px_3px_1px_black] shadow-slate-400 transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:scale-90 sm:w-40 sm:justify-self-end sm:text-base md:justify-self-center lg:justify-self-end"
                        //onClick={x}
                    >
                        Enviar
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Contact;
