import i18nConfig from './i18nConfig.js';
import { i18nRouter } from 'next-i18n-router';

export function middleware(request) {
  return i18nRouter(request, i18nConfig);
}

export const config = {
  matcher: ['/((?!api|static|.*\\..*|_next).*)'],
};
