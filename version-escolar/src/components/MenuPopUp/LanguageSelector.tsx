'use client';
import { publicPath } from '@/app/utils/publicPath';

import { useParams } from 'next/navigation';
export function LanguageSelector() {
 const params = useParams();
 return <div className="px-4 py-2"><p className="mb-2 text-sm text-gray-700 dark:text-gray-200">Idioma de la galería</p><div className="flex gap-3">{['es','en','de'].map(locale => <a key={locale} href={publicPath(`/${locale}/`)} aria-current={params.locale === locale ? 'page' : undefined} className="text-sm uppercase text-gray-700 underline dark:text-gray-200">{locale}</a>)}</div></div>;
}
