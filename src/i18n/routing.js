import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'kn', 'hi', 'ta', 'te', 'ml', 'tcy', 'kok', 'kod'],
  defaultLocale: 'en',
  localePrefix: 'as-needed'
});