'use client';
import { useEffect } from 'react';
import Link from 'next/link';
export default function Home() {
 useEffect(() => { window.location.replace('/es/'); }, []);
 return <main className="entry-page"><h1>Efrain Saavedra Herrera</h1><p>Frontend Developer · ITESI</p><Link href="/es/">Entrar al portafolio →</Link></main>;
}
