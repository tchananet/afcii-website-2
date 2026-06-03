'use client';

import { useState, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { poles } from '@/lib/data/poles';

export default function RejoindrePage() {
  const t = useTranslations('rejoindre');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      nom: formData.get('nom') as string,
      date_naissance: formData.get('date_naissance') as string,
      email: formData.get('email') as string,
      telephone: formData.get('telephone') as string,
      ville: formData.get('ville') as string,
      niveau_etudes: formData.get('niveau_etudes') as string,
      domaine_expertise: formData.get('domaine_expertise') as string,
      pole_id: formData.get('pole_id') as string,
      pole_nom: formData.get('pole_nom') as string,
      motivation: formData.get('motivation') as string,
    };

    try {
      const res = await fetch('/api/adhesion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de l\'envoi');
      }

      localStorage.setItem('lastAdhesion', JSON.stringify({ date: new Date().toISOString(), statut: 'en_attente' }));
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || t('erreur'));
    } finally {
      setLoading(false);
    }
  }

  const getLocalizedPoleName = (pole: typeof poles[0]) => locale === 'fr' ? pole.nom_fr : pole.nom_en;

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('titre')}</h1>
          <p className="text-xl text-white/80">{t('subtitle')}</p>
        </div>
      </section>

      {/* Types de membres */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">{t('typesMembres')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <span className="text-4xl">🤝</span>
              <h3 className="text-lg font-bold text-neutral-dark mt-3">{t('membreActif')}</h3>
              <p className="text-sm text-gray-600 mt-2">{t('membreActifDesc')}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <span className="text-4xl">🤲</span>
              <h3 className="text-lg font-bold text-neutral-dark mt-3">{t('membreAssocie')}</h3>
              <p className="text-sm text-gray-600 mt-2">{t('membreAssocieDesc')}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <span className="text-4xl">💝</span>
              <h3 className="text-lg font-bold text-neutral-dark mt-3">{t('membreBienfaiteur')}</h3>
              <p className="text-sm text-gray-600 mt-2">{t('membreBienfaiteurDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-neutral-dark mb-8">{t('formulaireTitre')}</h2>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg">
              {t('succes')}
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('nom')} *</label>
                <input type="text" name="nom" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('dateNaissance')} *</label>
                <input type="date" name="date_naissance" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')} *</label>
                  <input type="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('telephone')} *</label>
                  <input type="tel" name="telephone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('ville')} *</label>
                <input type="text" name="ville" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('niveauEtudes')}</label>
                  <select name="niveau_etudes" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary">
                    <option value="">--</option>
                    <option value="bac">Baccalauréat</option>
                    <option value="licence">Licence / Bachelor</option>
                    <option value="master">Master</option>
                    <option value="doctorat">Doctorat / PhD</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('domaineExpertise')}</label>
                  <input type="text" name="domaine_expertise" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('poleSouhaite')} *</label>
                <select name="pole_id" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" onChange={(e) => {
                  const selectedPole = poles.find(p => p.id === e.target.value);
                  const hiddenInput = document.querySelector('input[name="pole_nom"]') as HTMLInputElement;
                  if (hiddenInput && selectedPole) {
                    hiddenInput.value = getLocalizedPoleName(selectedPole);
                  }
                }}>
                  <option value="">--</option>
                  {poles.map((pole) => (
                    <option key={pole.id} value={pole.id}>{getLocalizedPoleName(pole)}</option>
                  ))}
                </select>
                <input type="hidden" name="pole_nom" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('motivation')} *</label>
                <textarea name="motivation" required rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('cv')}</label>
                <input type="file" name="cv" accept=".pdf" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>
              <button type="submit" disabled={loading} className="btn-accent w-full text-lg !py-4 disabled:opacity-50">
                {loading ? t('envoi', { defaultValue: 'Envoi en cours...' }) : t('envoyer')}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}