'use client';

import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { projets } from '@/lib/data/projets';

export default function ProjetDetailPage() {
  const t = useTranslations('projets');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const params = useParams();
  const slug = params.slug as string;

  const projet = projets.find((p) => p.slug === slug);
  if (!projet) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-neutral-dark">Projet non trouvé</h1>
        <Link href={`/${locale === 'fr' ? 'projets' : 'en/projects'}`} className="text-primary hover:underline mt-4 inline-block">
          {t('retour')}
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale === 'fr' ? 'projets' : 'en/projects'}`}
            className="text-white/70 hover:text-white mb-4 inline-block"
          >
            ← {t('retour')}
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">{projet.titre}</h1>
          <div className="flex gap-3 mt-4">
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
              projet.statut === 'en_cours' ? 'bg-accent-light text-accent' : 'bg-primary/10 text-primary'
            }`}>
              {projet.statut === 'en_cours' ? t('statutEnCours') : t('statutTermine')}
            </span>
            <span className="text-white/70 text-sm">{projet.pole_nom}</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="relative h-96 rounded-xl overflow-hidden mb-8">
                <Image
                  src={projet.image_url}
                  alt={projet.titre}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">{projet.description}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl h-fit">
              <h3 className="font-bold text-neutral-dark mb-4">{t('details')}</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500">Pôle</p>
                  <p className="font-medium">{projet.pole_nom}</p>
                </div>
                <div>
                  <p className="text-gray-500">Statut</p>
                  <p className="font-medium">{projet.statut === 'en_cours' ? t('statutEnCours') : t('statutTermine')}</p>
                </div>
                <div>
                  <p className="text-gray-500">Date de début</p>
                  <p className="font-medium">{new Date(projet.date_debut).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}</p>
                </div>
                {projet.date_fin && (
                  <div>
                    <p className="text-gray-500">Date de fin</p>
                    <p className="font-medium">{new Date(projet.date_fin).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}