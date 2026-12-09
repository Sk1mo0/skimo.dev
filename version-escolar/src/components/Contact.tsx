'use client';
import { useState, type FormEvent } from 'react';
import { validateContact } from '../../public/js/contact-validation';
const recipient = '3verfresh@gmail.com';
type Fields = 'name' | 'email' | 'subject' | 'message';
export default function Contact() {
    const [errors, setErrors] = useState<Partial<Record<Fields,string>>>({});
    const [status, setStatus] = useState('');
    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus('');
        const data = new FormData(event.currentTarget);
        const name=String(data.get('name') || '').trim(), email=String(data.get('email') || '').trim(), subject=String(data.get('subject') || '').trim(), message=String(data.get('message') || '').trim();
        const next: Partial<Record<Fields,string>> = validateContact({ name, email, subject, message });
        setErrors(next);
        if (Object.keys(next).length) { event.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus(); return; }
        const body = `Nombre: ${name}\nCorreo: ${email}\n\n${message}`;
        window.location.href=`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus('Datos validados. Se solicitó abrir tu aplicación de correo con un borrador; revisa el mensaje y envíalo desde ahí. Si no se abre, escribe directamente a 3verfresh@gmail.com.');
    }
    return <section id="contact" className="school-section bg-[#f0f3f4] dark:bg-[#333333] dark:text-white"><div className="padx mx-auto max-w-7xl"><div className="grid gap-12 lg:grid-cols-2"><div><p className="school-eyebrow">CONTACTO / SIGUIENTE CONVERSACIÓN</p><h2 className="font-title mb-5 text-2xl font-bold sm:text-3xl">Construyamos algo que tenga sentido.</h2><p className="mb-7 max-w-md leading-relaxed">Para hablar de un proyecto, una oportunidad de prácticas o una colaboración, puedes escribirme o conocer más de mi trabajo.</p><ul className="contact-links"><li><a href={`mailto:${recipient}`}>{recipient} ↗</a></li><li><a href="https://github.com/sk1mo0" target="_blank" rel="noopener noreferrer">GitHub / sk1mo0 ↗</a></li><li><a href="https://www.linkedin.com/in/sk1mo/" target="_blank" rel="noopener noreferrer">LinkedIn / sk1mo ↗</a></li></ul></div><form onSubmit={submit} noValidate className="contact-form"><div className="grid gap-5 sm:grid-cols-2">{([{name:'name',label:'Nombre',type:'text',autoComplete:'name',max:100},{name:'email',label:'Correo electrónico',type:'email',autoComplete:'email',max:254}] as const).map(field => <div key={field.name}><label htmlFor={field.name}>{field.label}</label><input id={field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} maxLength={field.max} required aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}/>{errors[field.name] && <p className="field-error" id={`${field.name}-error`}>{errors[field.name]}</p>}</div>)}</div><div><label htmlFor="subject">Asunto</label><input id="subject" name="subject" maxLength={150} required aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'subject-error' : undefined}/>{errors.subject && <p id="subject-error" className="field-error">{errors.subject}</p>}</div><div><label htmlFor="message">Mensaje</label><textarea id="message" name="message" rows={5} maxLength={3000} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined}/>{errors.message && <p id="message-error" className="field-error">{errors.message}</p>}</div><p className="text-sm opacity-75">Al continuar se abrirá un borrador en tu aplicación de correo. El mensaje se envía desde esa aplicación.</p><button className="school-button" type="submit">Preparar correo ↗</button><p role="status" className="text-sm leading-relaxed">{status}</p></form></div></div></section>;
}
