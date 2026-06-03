'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { poles } from '@/lib/data/poles';

export default function PolesPage() {
  const t = useTranslations('poles');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';

  const getLocalizedName = (pole: typeof poles[0]) => locale === 'fr' ? pole.nom_fr : pole.nom_en;
  const getLocalizedDesc = (pole: typeof poles[0]) => locale === 'fr' ? pole.description_fr : pole.description_en;

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('titre')}</h1>
          <p className="text-xl text-white/80">{t('subtitle')}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {poles.map((pole) => (
              <Link
                key={pole.id}
                href={`/${locale === 'fr' ? `poles/${pole.slug}` : `en/centers/${pole.slug}`}`}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-primary/20 group"
              >
                <span className="text-4xl">{pole.icone}</span>
                <h2 className="text-xl font-bold text-neutral-dark mt-4 group-hover:text-primary transition-colors">
                  {getLocalizedName(pole)}
                </h2>
                <p className="text-gray-600 mt-3 leading-relaxed">
                  {getLocalizedDesc(pole)}
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  <strong>{t('responsable')} :</strong> {pole.responsable}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}