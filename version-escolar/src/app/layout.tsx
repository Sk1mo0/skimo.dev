import type { Metadata } from 'next';
import './[locale]/globals.css';
import '../../public/css/portfolio.css';
export const metadata: Metadata = {
 title: 'Efrain Saavedra Herrera | Frontend Developer',
 description: 'Portafolio de Efrain Saavedra Herrera, estudiante de Ingeniería en Sistemas Computacionales en el ITESI. Proyectos, experiencia y desarrollo frontend.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
 return <html lang="es"><body>{children}</body></html>;
}
