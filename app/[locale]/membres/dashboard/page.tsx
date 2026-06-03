'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { poles } from '@/lib/data/poles';

export default function DashboardPage() {
  const t = useTranslations('membres');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(`/${locale === 'fr' ? 'membres/login' : 'en/members/login'}`);
    }
  }, [isAuthenticated, router, locale]);

  if (!isAuthenticated || !user) return null;

  const adhesionData = localStorage.getItem('lastAdhesion');
  const adhesion = adhesionData ? JSON.parse(adhesionData) : null;

  return (
    <div className="min-h-[60vh] py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-dark">{t('dashboard')}</h1>
          <button
            onClick={() => { logout(); router.push(`/${locale === 'fr' ? '' : 'en'}`); }}
            className="text-sm text-red-500 hover:underline"
          >
            {t('deconnexion', { defaultValue: 'Déconnexion' })}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold text-neutral-dark mb-4">{t('mesInfos')}</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">{t('nom', { defaultValue: 'Nom' })}</p>
                <p className="font-medium">{user.nom}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">{t('pole')}</p>
                <p className="font-medium">
                  {poles.length > 0 ? poles[0].nom_fr : 'Non assigné'}
                </p>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold text-neutral-dark mb-4">{t('statut')}</h2>
            {adhesion ? (
              <div>
                <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                  {t('enAttente')}
                </span>
                <p className="text-sm text-gray-500 mt-3">
                  {locale === 'fr' ? 'Soumis le' : 'Submitted on'}{' '}
                  {new Date(adhesion.date).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US')}
                </p>
              </div>
            ) : (
              <p className="text-gray-500 text-sm">{locale === 'fr' ? 'Aucune adhésion en cours' : 'No active membership'}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}