'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { projets } from '@/lib/data/projets';

export default function ProjetsPage() {
  const t = useTranslations('projets');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const [filtreStatut, setFiltreStatut] = useState<string>('tous');

  const filteredProjets = filtreStatut === 'tous'
    ? projets
    : projets.filter((p) => p.statut === filtreStatut);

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
          {/* Filters */}
          <div className="flex gap-3 mb-8">
            {['tous', 'en_cours', 'termine'].map((filtre) => (
              <button
                key={filtre}
                onClick={() => setFiltreStatut(filtre)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filtreStatut === filtre
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filtre === 'tous' && t('filtreTous')}
                {filtre === 'en_cours' && t('filtreEnCours')}
                {filtre === 'termine' && t('filtreTermine')}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjets.map((projet) => (
              <Link
                key={projet.id}
                href={`/${locale === 'fr' ? `projets/${projet.slug}` : `en/projects/${projet.slug}`}`}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden group"
              >
                <div className="relative h-48">
                  <Image
                    src={projet.image_url}
                    alt={projet.titre}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full ${
                    projet.statut === 'en_cours' ? 'bg-accent-light text-accent' : 'bg-primary/10 text-primary'
                  }`}>
                    {projet.statut === 'en_cours' ? t('statutEnCours') : t('statutTermine')}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{projet.pole_nom}</p>
                  <h3 className="font-semibold text-neutral-dark group-hover:text-primary transition-colors">
                    {projet.titre}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{projet.description}</p>
                  <p className="text-xs text-gray-400 mt-3">
                    {new Date(projet.date_debut).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                      year: 'numeric',
                      month: 'long',
                    })}
                    {projet.date_fin && ` - ${new Date(projet.date_fin).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                      year: 'numeric',
                      month: 'long',
                    })}`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}