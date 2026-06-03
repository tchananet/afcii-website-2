'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';

export default function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const oppositeLocale = locale === 'fr' ? 'en' : 'fr';

  const links = [
    { href: '/', label: t('accueil') },
    { href: '/a-propos', label: t('aPropos') },
    { href: '/poles', label: t('poles') },
    { href: '/projets', label: t('projets') },
    { href: '/actualites', label: t('actualites') },
    { href: '/contact', label: t('contact') },
  ];

  const switchLocale = () => {
    // Get the current pathname without locale prefix
    const segments = pathname.split('/').filter(Boolean);
    if (segments[0] === 'en') {
      segments.shift();
    }
    const pathWithoutLocale = '/' + segments.join('/');

    // Map FR paths to EN paths and vice versa
    const pathMap: Record<string, string> = {
      '/': '/',
      '/a-propos': '/about',
      '/poles': '/centers',
      '/projets': '/projects',
      '/actualites': '/news',
      '/rejoindre': '/join',
      '/contact': '/contact',
      '/membres/dashboard': '/members/dashboard',
      '/membres/login': '/members/login',
      '/admin': '/admin',
    };

    const reversePathMap: Record<string, string> = {};
    for (const [frPath, enPath] of Object.entries(pathMap)) {
      reversePathMap[enPath] = frPath;
    }

    let newPath: string;
    if (locale === 'fr') {
      // Going to English: use the EN path
      newPath = pathMap[pathWithoutLocale] || pathWithoutLocale;
      router.push(`/en${newPath}`);
    } else {
      // Going to French: use the FR path
      newPath = reversePathMap[pathWithoutLocale] || pathWithoutLocale;
      router.push(newPath);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt="AFCII Logo"
              width={50}
              height={50}
              className="rounded-lg"
            />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary">AFCII</h1>
              <p className="text-xs text-gray-500 -mt-1">Association</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href || pathname === `/en${link.href === '/' ? '' : link.href}`
                    ? 'text-primary'
                    : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/rejoindre"
              className="btn-accent text-sm !px-4 !py-2"
            >
              {t('rejoindre')}
            </Link>
            {/* Language Switcher */}
            <button
              onClick={switchLocale}
              className="text-sm font-medium text-gray-500 hover:text-primary transition-colors border-l pl-4 border-gray-200 cursor-pointer"
            >
              {oppositeLocale.toUpperCase()}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100">
            <div className="flex flex-col gap-2 pt-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === link.href || pathname === `/en${link.href === '/' ? '' : link.href}`
                      ? 'bg-primary/10 text-primary'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/rejoindre"
                className="btn-accent text-sm text-center !px-4 !py-2 mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('rejoindre')}
              </Link>
              <button
                onClick={() => { switchLocale(); setIsMenuOpen(false); }}
                className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-primary text-left"
              >
                {oppositeLocale === 'fr' ? 'FR' : 'EN'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}