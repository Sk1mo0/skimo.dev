import { Footer, Nav } from '../../components/index';
export function generateStaticParams() { return ['es', 'en', 'de'].map(locale => ({ locale })); }
export const dynamicParams = false;
export default function LocaleLayout({ children }: { children: React.ReactNode }) {
 return <><a className="skip-link" href="#main-content">Saltar al contenido</a><header><Nav /></header>{children}<Footer /></>;
}
