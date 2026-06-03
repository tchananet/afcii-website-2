'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function Footer() {
  const t = useTranslations('footer');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';

  const quickLinks = [
    { href: `/${locale === 'fr' ? '' : 'en'}`, label: 'Accueil' },
    { href: `/${locale === 'fr' ? 'a-propos' : 'en/about'}`, label: 'À propos' },
    { href: `/${locale === 'fr' ? 'poles' : 'en/centers'}`, label: 'Nos pôles' },
    { href: `/${locale === 'fr' ? 'rejoindre' : 'en/join'}`, label: 'Nous rejoindre' },
  ];

  return (
    <footer className="bg-neutral-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.jpg"
                alt="AFCII Logo"
                width={45}
                height={45}
                className="rounded-lg brightness-0 invert"
              />
              <div>
                <h3 className="text-lg font-bold text-white">AFCII</h3>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('liensRapides')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('contact')}</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1">📍</span>
                <span>Yaoundé, Cameroun</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>+237 6XX XXX XXX</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>contact@afcii.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} AFCII. {t('droits')}</p>
        </div>
      </div>
    </footer>
  );
}