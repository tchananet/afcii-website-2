'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { articles } from '@/lib/data/articles';

export default function ActualitesPage() {
  const t = useTranslations('actualites');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';

  const publishedArticles = articles
    .filter((a) => a.publie)
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());

  const getLocalizedTitle = (article: typeof articles[0]) => locale === 'fr' ? article.titre_fr : article.titre_en;

  const getCategorieLabel = (categorie: string) => {
    const labels: Record<string, string> = {
      evenement: t('categorieEvenement'),
      publication: t('categoriePublication'),
      formation: t('categorieFormation'),
      annonce: t('categorieAnnonce'),
    };
    return labels[categorie] || categorie;
  };

  const getCategorieColor = (categorie: string) => {
    const colors: Record<string, string> = {
      evenement: 'bg-blue-100 text-blue-600',
      publication: 'bg-purple-100 text-purple-600',
      formation: 'bg-green-100 text-green-600',
      annonce: 'bg-orange-100 text-orange-600',
    };
    return colors[categorie] || 'bg-gray-100 text-gray-600';
  };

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
            {publishedArticles.map((article) => (
              <Link
                key={article.id}
                href={`/${locale === 'fr' ? `actualites/${article.slug}` : `en/news/${article.slug}`}`}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden group"
              >
                <div className="relative h-52">
                  <Image
                    src={article.image_url}
                    alt={getLocalizedTitle(article)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getCategorieColor(article.categorie)}`}>
                      {getCategorieLabel(article.categorie)}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(article.published_at).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-neutral-dark group-hover:text-primary transition-colors line-clamp-2">
                    {getLocalizedTitle(article)}
                  </h2>
                  <p className="text-xs text-gray-500 mt-2">{t('par')} {article.auteur}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}