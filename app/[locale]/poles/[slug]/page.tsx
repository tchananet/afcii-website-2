'use client';

import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { poles } from '@/lib/data/poles';
import { projets } from '@/lib/data/projets';

export default function PoleDetailPage() {
  const t = useTranslations('poles');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const params = useParams();
  const slug = params.slug as string;

  const pole = poles.find((p) => p.slug === slug);
  if (!pole) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-neutral-dark">Pôle non trouvé</h1>
        <Link href={`/${locale === 'fr' ? 'poles' : 'en/centers'}`} className="text-primary hover:underline mt-4 inline-block">
          Retour aux pôles
        </Link>
      </div>
    );
  }

  const poleProjets = projets.filter((p) => p.pole_id === pole.id);
  const getLocalizedName = () => locale === 'fr' ? pole.nom_fr : pole.nom_en;
  const getLocalizedDesc = () => locale === 'fr' ? pole.description_fr : pole.description_en;

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale === 'fr' ? 'poles' : 'en/centers'}`}
            className="text-white/70 hover:text-white mb-4 inline-block"
          >
            ← {t('retour', { defaultValue: 'Retour aux pôles' })}
          </Link>
          <div className="flex items-center gap-4 mt-4">
            <span className="text-5xl">{pole.icone}</span>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">{getLocalizedName()}</h1>
              <p className="text-lg text-white/80 mt-2">{t('responsable')} : {pole.responsable}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-lg text-gray-600 leading-relaxed">{getLocalizedDesc()}</p>
          </div>
        </div>
      </section>

      {poleProjets.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-neutral-dark mb-8">{t('projets')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {poleProjets.map((projet) => (
                <Link
                  key={projet.id}
                  href={`/${locale === 'fr' ? `projets/${projet.slug}` : `en/projects/${projet.slug}`}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden group"
                >
                  <div className="relative h-48">
                    <Image
                      src={projet.image_url}
                      alt={projet.titre}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      projet.statut === 'en_cours' ? 'bg-accent-light text-accent' : 'bg-primary/10 text-primary'
                    }`}>
                      {projet.statut === 'en_cours' ? 'En cours' : 'Terminé'}
                    </span>
                    <h3 className="font-semibold text-neutral-dark mt-2 group-hover:text-primary transition-colors">
                      {projet.titre}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}