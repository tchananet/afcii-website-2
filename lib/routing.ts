import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/a-propos': {
      fr: '/a-propos',
      en: '/about',
    },
    '/poles': {
      fr: '/poles',
      en: '/centers',
    },
    '/projets': {
      fr: '/projets',
      en: '/projects',
    },
    '/actualites': {
      fr: '/actualites',
      en: '/news',
    },
    '/rejoindre': {
      fr: '/rejoindre',
      en: '/join',
    },
    '/contact': {
      fr: '/contact',
      en: '/contact',
    },
    '/membres/dashboard': {
      fr: '/membres/dashboard',
      en: '/members/dashboard',
    },
    '/membres/login': {
      fr: '/membres/login',
      en: '/members/login',
    },
    '/admin': {
      fr: '/admin',
      en: '/admin',
    },
  },
});