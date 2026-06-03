'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { poles } from '@/lib/data/poles';
import { articles } from '@/lib/data/articles';
import { chiffresCles } from '@/lib/data/chiffresCles';

export default function HomePage() {
  const t = useTranslations('home');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';

  const recentArticles = articles
    .filter((a) => a.publie)
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    .slice(0, 3);

  const getLocalizedPoleName = (pole: typeof poles[0]) =>
    locale === 'fr' ? pole.nom_fr : pole.nom_en;

  const getLocalizedPoleDesc = (pole: typeof poles[0]) =>
    locale === 'fr' ? pole.description_fr : pole.description_en;

  const getLocalizedArticleTitle = (article: typeof articles[0]) =>
    locale === 'fr' ? article.titre_fr : article.titre_en;

  const getLocalizedChiffreLabel = (chiffre: typeof chiffresCles[0]) =>
    locale === 'fr' ? chiffre.label_fr : chiffre.label_en;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/90 to-primary-dark text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/hero/1920/600')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance animate-fade-in">
              {t('heroTitle')}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/80">
              {t('heroSubtitle')}
            </p>
            <Link
              href={`/${locale === 'fr' ? 'rejoindre' : 'en/join'}`}
              className="bg-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-all inline-block"
            >
              {t('heroCTA')}
            </Link>
          </div>
        </div>
      </section>

      {/* Chiffres Clés */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">{t('chiffresTitre')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
            {chiffresCles.map((chiffre) => (
              <div
                key={chiffre.id}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="text-4xl">{chiffre.icone}</span>
                <p className="text-3xl font-bold text-primary mt-3">{chiffre.valeur}</p>
                <p className="text-sm text-gray-600 mt-1">{getLocalizedChiffreLabel(chiffre)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pôles Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">{t('polesTitre')}</h2>
          <p className="section-subtitle text-center">{t('polesSubtitle')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {poles.map((pole) => (
              <Link
                key={pole.id}
                href={`/${locale === 'fr' ? `poles/${pole.slug}` : `en/centers/${pole.slug}`}`}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-primary/20 group"
              >
                <span className="text-3xl">{pole.icone}</span>
                <h3 className="text-lg font-semibold text-neutral-dark mt-3 group-hover:text-primary transition-colors">
                  {getLocalizedPoleName(pole)}
                </h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                  {getLocalizedPoleDesc(pole)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Actualités Récentes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title mb-0">{t('actualitesTitre')}</h2>
            <Link
              href={`/${locale === 'fr' ? 'actualites' : 'en/news'}`}
              className="text-primary font-semibold hover:underline"
            >
              {t('voirTout')} →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentArticles.map((article) => (
              <Link
                key={article.id}
                href={`/${locale === 'fr' ? `actualites/${article.slug}` : `en/news/${article.slug}`}`}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden group"
              >
                <div className="relative h-48">
                  <Image
                    src={article.image_url}
                    alt={getLocalizedArticleTitle(article)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-accent font-semibold uppercase mb-2">
                    {article.categorie}
                  </p>
                  <h3 className="font-semibold text-neutral-dark group-hover:text-primary transition-colors line-clamp-2">
                    {getLocalizedArticleTitle(article)}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(article.published_at).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Prêt à contribuer au développement de l'Afrique ?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Rejoignez l'AFCII et participez à nos projets innovants
          </p>
          <Link
            href={`/${locale === 'fr' ? 'rejoindre' : 'en/join'}`}
            className="bg-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-all inline-block"
          >
            {t('heroCTA')}
          </Link>
        </div>
      </section>
    </div>
  );
}