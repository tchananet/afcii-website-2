'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { poles } from '@/lib/data/poles';
import { articles } from '@/lib/data/articles';
import { projets } from '@/lib/data/projets';
import { chiffresCles } from '@/lib/data/chiffresCles';
import { conseilAdministration } from '@/lib/data/conseilAdministration';

type AdminTab = 'articles' | 'membres' | 'poles' | 'projets' | 'chiffresCles' | 'conseil';

export default function AdminPage() {
  const t = useTranslations('admin');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('articles');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push(`/${locale === 'fr' ? 'membres/login' : 'en/members/login'}`);
    }
  }, [isAuthenticated, user, router, locale]);

  if (!isAuthenticated || user?.role !== 'admin') return null;

  const tabs: { key: AdminTab; label: string }[] = [
    { key: 'articles', label: t('articles') },
    { key: 'membres', label: t('membres') },
    { key: 'poles', label: t('poles') },
    { key: 'projets', label: t('projets') },
    { key: 'chiffresCles', label: t('chiffresCles') },
    { key: 'conseil', label: t('conseil') },
  ];

  const getLocalizedPoleName = (pole: typeof poles[0]) => locale === 'fr' ? pole.nom_fr : pole.nom_en;
  const getLocalizedArticleTitle = (article: typeof articles[0]) => locale === 'fr' ? article.titre_fr : article.titre_en;
  const getLocalizedChiffreLabel = (c: typeof chiffresCles[0]) => locale === 'fr' ? c.label_fr : c.label_en;

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-neutral-dark mb-8">{t('dashboard')}</h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.key ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Articles */}
          {activeTab === 'articles' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-neutral-dark">{t('articles')}</h2>
                <button className="btn-primary text-sm !px-3 !py-1">{t('ajouter')}</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Titre</th>
                      <th className="text-left py-3 px-2">Catégorie</th>
                      <th className="text-left py-3 px-2">Statut</th>
                      <th className="text-left py-3 px-2">Date</th>
                      <th className="text-right py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {articles.map((article) => (
                      <tr key={article.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-2">{getLocalizedArticleTitle(article)}</td>
                        <td className="py-3 px-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-gray-100">{article.categorie}</span>
                        </td>
                        <td className="py-3 px-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${article.publie ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                            {article.publie ? t('publier') : t('brouillon')}
                          </span>
                        </td>
                        <td className="py-3 px-2">{new Date(article.created_at).toLocaleDateString()}</td>
                        <td className="py-3 px-2 text-right">
                          <button className="text-primary hover:underline text-xs mr-2">{t('modifier')}</button>
                          <button className="text-red-500 hover:underline text-xs">{t('supprimer')}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Pôles */}
          {activeTab === 'poles' && (
            <div>
              <h2 className="text-xl font-bold text-neutral-dark mb-4">{t('poles')}</h2>
              <div className="space-y-3">
                {poles.map((pole) => (
                  <div key={pole.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{pole.icone}</span>
                      <div>
                        <p className="font-medium">{getLocalizedPoleName(pole)}</p>
                        <p className="text-xs text-gray-500">{pole.responsable}</p>
                      </div>
                    </div>
                    <button className="text-primary hover:underline text-sm">{t('modifier')}</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projets */}
          {activeTab === 'projets' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-neutral-dark">{t('projets')}</h2>
                <button className="btn-primary text-sm !px-3 !py-1">{t('ajouter')}</button>
              </div>
              <div className="space-y-3">
                {projets.map((projet) => (
                  <div key={projet.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{projet.titre}</p>
                      <p className="text-xs text-gray-500">{projet.pole_nom} • {projet.statut === 'en_cours' ? 'En cours' : 'Terminé'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-primary hover:underline text-sm">{t('modifier')}</button>
                      <button className="text-red-500 hover:underline text-sm">{t('supprimer')}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chiffres clés */}
          {activeTab === 'chiffresCles' && (
            <div>
              <h2 className="text-xl font-bold text-neutral-dark mb-4">{t('chiffresCles')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chiffresCles.map((c) => (
                  <div key={c.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <span className="text-2xl">{c.icone}</span>
                    <div className="flex-1">
                      <p className="font-medium">{getLocalizedChiffreLabel(c)}</p>
                      <p className="text-2xl font-bold text-primary">{c.valeur}</p>
                    </div>
                    <button className="text-primary hover:underline text-sm">{t('modifier')}</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Conseil d'Administration */}
          {activeTab === 'conseil' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-neutral-dark">{t('conseil')}</h2>
                <button className="btn-primary text-sm !px-3 !py-1">{t('ajouter')}</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {conseilAdministration.map((membre) => (
                  <div key={membre.id} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium">{membre.nom}</p>
                      <p className="text-xs text-gray-500">{membre.role}</p>
                    </div>
                    <button className="text-primary hover:underline text-sm">{t('modifier')}</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Membres (placeholder) */}
          {activeTab === 'membres' && (
            <div>
              <h2 className="text-xl font-bold text-neutral-dark mb-4">{t('membres')}</h2>
              <div className="bg-gray-50 p-6 rounded-lg text-center text-gray-500">
                {locale === 'fr' ? 'Les demandes d\'adhésion apparaîtront ici.' : 'Membership requests will appear here.'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}