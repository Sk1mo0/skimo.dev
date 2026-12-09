'use client';
import { publicPath } from '@/app/utils/publicPath';

import { useRef } from 'react';
import Image from 'next/image';

export default function SchoolSections() {
    const dialog = useRef<HTMLDialogElement>(null);
    return <section id="proyectos-destacados" className="school-section bg-[#f0f3f4] dark:bg-[#333333] dark:text-white">
        <div className="padx mx-auto max-w-7xl">
            <p className="school-eyebrow">PROYECTOS / DESARROLLO FRONTEND</p>
            <h2 className="font-title mb-4 text-2xl font-bold sm:text-3xl">Ideas que se convierten en interfaces.</h2>
            <p className="mb-10 max-w-2xl leading-relaxed">Una selección de proyectos propios, propuestas y trabajos de diseño web. Cada uno explora una manera distinta de conectar una idea con las personas que la utilizan.</p>
            <article className="case-card">
                <div className="case-image"><Image src={publicPath('/assets/portfolio-preview.webp')} width={1440} height={1000} alt="Captura de la versión escolar del portafolio Skimo.dev" className="h-full w-full object-cover object-top" /></div>
                <div className="p-6 sm:p-10">
                    <p className="school-eyebrow">CASO DE ESTUDIO / 01</p>
                    <h3 className="mb-4 text-2xl font-bold">Skimo.dev</h3>
                    <p className="mb-5 leading-relaxed">Necesitaba reunir mi experiencia, mis proyectos y mis habilidades en un sitio propio. Diseñé y desarrollé un portafolio adaptable con animaciones, galería de proyectos y contenido en tres idiomas.</p>
                    <ul className="badges" aria-label="Tecnologías de Skimo.dev">{['Next.js','React','TypeScript','Tailwind CSS','GSAP','Framer Motion'].map(x => <li key={x}>{x}</li>)}</ul>
                    <button className="school-button mt-7" onClick={() => dialog.current?.showModal()}>Explorar el caso de estudio ↗</button>
                </div>
            </article>
            <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
                <div className="p-6 sm:p-10"><div className="mb-8 flex items-start justify-between gap-5"><div><p className="school-eyebrow">DETRÁS DEL PROYECTO</p><h2 id="case-title" className="text-2xl font-bold">Skimo.dev: de la idea al navegador</h2></div><button autoFocus className="dialog-close" aria-label="Cerrar detalle del proyecto" onClick={() => dialog.current?.close()}>×</button></div>
                    <h3>Problema y aportación individual</h3><p>Presentar mis proyectos y capacidades en una experiencia propia. Mi aportación fue el diseño y desarrollo del portafolio, sus secciones, animaciones e internacionalización.</p>
                    <h3>Arquitectura</h3><ol className="architecture"><li><strong>Presentación</strong><span>Componentes React y Tailwind CSS.</span></li><li><strong>Interacción</strong><span>Framer Motion, GSAP y Swiper para movimiento y galerías.</span></li><li><strong>Contenido</strong><span>Archivos JSON por idioma y recursos WebP locales.</span></li><li><strong>Entrega</strong><span>Next.js genera archivos estáticos. El contacto valida en el navegador y prepara un correo.</span></li></ol>
                    <h3>Retos técnicos</h3><ul className="case-list"><li>Coordinar animaciones de desplazamiento con diferentes tamaños de pantalla.</li><li>Organizar traducciones sin duplicar los componentes de la galería.</li><li>Adaptar la versión escolar a una publicación estática y mantener accesible el contacto y el detalle de proyecto.</li></ul>
                    <h3>Resultados verificables</h3><ul className="case-list"><li>Portafolio con galería de proyectos y tres variantes de idioma: español, inglés y alemán.</li><li>CV descargable, habilidades agrupadas y trayectoria académica integrados en esta versión.</li><li>Contacto sin dependencia de un servidor y modal navegable con teclado.</li></ul><p className="mt-5 text-sm opacity-70">Los resultados describen funcionalidades del proyecto; no se atribuyen cifras de tráfico, conversión o rendimiento sin mediciones.</p>
                </div>
            </dialog>
        </div>
    </section>;
}
