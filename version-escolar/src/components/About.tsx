'use client';
import { publicPath } from '@/app/utils/publicPath';

import { motion } from 'framer-motion';
const groups = [
    { title: 'Lenguajes', skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'SQL'] },
    { title: 'Frontend e interfaces', skills: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion'] },
    { title: 'Backend y datos', skills: ['Node.js', 'APIs REST', 'PostgreSQL', 'Prisma', 'Autenticación'] },
    { title: 'Herramientas y prácticas', skills: ['Git', 'GitHub', 'Figma', 'Docker', 'Linux', 'Pruebas automatizadas'] },
];
export default function About() {
    return <>
        <section id="about-me" className="bgabout school-section text-white"><div className="padx mx-auto max-w-7xl"><div className="grid gap-10 md:grid-cols-2"><div><p className="school-eyebrow">PERFIL / EFRAIN SAAVEDRA HERRERA</p><h2 className="font-title mb-6 text-2xl font-bold sm:text-3xl">Ingeniería, diseño y curiosidad.</h2><p className="mb-4 leading-relaxed">Soy estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico Superior de Irapuato. Me especializo en desarrollo frontend y diseño de interfaces.</p><p className="leading-relaxed">Desde el levantamiento de requerimientos hasta la implementación, busco construir aplicaciones que respondan a necesidades reales. Mi experiencia en Nightly Software también incluye comunicación con clientes y presentaciones de propuestas.</p><a className="school-button mt-8 inline-block" href={publicPath('/docs/CV-Efrain-Saavedra-Herrera.pdf')} download>Descargar mi CV ↓</a></div><div><h3 className="mb-5 text-lg font-bold">Habilidades por área</h3><div className="grid gap-6 sm:grid-cols-2">{groups.map(group => <motion.article key={group.title} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><h4 className="mb-3 font-semibold">{group.title}</h4><ul className="badges">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></motion.article>)}</div></div></div></div></section>
        <section id="trayectoria" className="school-section bg-[#f0f3f4] dark:bg-[#333333] dark:text-white"><div className="padx mx-auto max-w-7xl"><p className="school-eyebrow">FORMACIÓN / EXPERIENCIA</p><h2 className="font-title mb-12 text-2xl font-bold sm:text-3xl">Mi trayectoria</h2><div className="grid gap-12 md:grid-cols-2"><div className="timeline"><article><span>2023 — 2027 · Egreso previsto</span><h3>Ingeniería en Sistemas Computacionales</h3><p>Instituto Tecnológico Superior de Irapuato (ITESI).</p><p>Séptimo semestre · Promedio: 8.4/10.</p></article><article><span>2023 — Actualidad</span><h3>Desarrollador web · Nightly Software</h3><p>Desarrollo de sitios e interfaces, levantamiento de requerimientos, seguimiento a clientes y presentaciones comerciales.</p></article></div><div><h3 className="mb-5 text-lg font-bold">Certificaciones, idiomas y logros</h3><ul className="achievement-list"><li><strong>Inglés C1</strong><span>Certificaciones CENNI y Oxford; Oxford en 2026.</span></li><li><strong>Alemán B2</strong><span>Nivel autoevaluado.</span></li><li><strong>Reconocimiento estatal en robótica</strong><span>2018.</span></li></ul></div></div></div></section>
    </>;
}
