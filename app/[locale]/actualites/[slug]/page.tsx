'use client';

import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { articles } from '@/lib/data/articles';

export default function ArticleDetailPage() {
  const t = useTranslations('actualites');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const params = useParams();
  const slug = params.slug as string;

  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-neutral-dark">Article non trouvé</h1>
        <Link href={`/${locale === 'fr' ? 'actualites' : 'en/news'}`} className="text-primary hover:underline mt-4 inline-block">
          {t('retour')}
        </Link>
      </div>
    );
  }

  const getLocalizedTitle = () => locale === 'fr' ? article.titre_fr : article.titre_en;
  const getLocalizedContenu = () => locale === 'fr' ? article.contenu_fr : article.contenu_en;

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale === 'fr' ? 'actualites' : 'en/news'}`}
            className="text-white/70 hover:text-white mb-4 inline-block"
          >
            ← {t('retour')}
          </Link>
          <div className="mt-4">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getCategorieColor(article.categorie)}`}>
              {getCategorieLabel(article.categorie)}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4">{getLocalizedTitle()}</h1>
            <div className="flex items-center gap-4 mt-4 text-white/70 text-sm">
              <span>{t('publieLe')} {new Date(article.published_at).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}</span>
              <span>•</span>
              <span>{t('par')} {article.auteur}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-96 rounded-xl overflow-hidden mb-12">
            <Image
              src={article.image_url}
              alt={getLocalizedTitle()}
              fill
              className="object-cover"
            />
          </div>
          <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: getLocalizedContenu() }} />
        </div>
      </section>
    </div>
  );
}