'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { conseilAdministration } from '@/lib/data/conseilAdministration';

export default function AProposPage() {
  const t = useTranslations('aPropos');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';

  const valeurs = [
    { icone: '🤝', titre: locale === 'fr' ? 'Solidarité' : 'Solidarity', desc: locale === 'fr' ? 'Agir ensemble pour un développement inclusif' : 'Acting together for inclusive development' },
    { icone: '💡', titre: locale === 'fr' ? 'Innovation' : 'Innovation', desc: locale === 'fr' ? 'Promouvoir les solutions nouvelles et créatives' : 'Promoting new and creative solutions' },
    { icone: '🌍', titre: locale === 'fr' ? 'Développement durable' : 'Sustainable Development', desc: locale === 'fr' ? 'Construire un avenir respectueux des ressources' : 'Building a future respectful of resources' },
    { icone: '📖', titre: locale === 'fr' ? 'Savoir' : 'Knowledge', desc: locale === 'fr' ? 'Valoriser la connaissance comme moteur de progrès' : 'Valuing knowledge as a driver of progress' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('titre')}</h1>
        </div>
      </section>

      {/* Histoire */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-dark mb-6">{t('histoire')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('histoireTexte')}</p>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden">
              <Image
                src="https://picsum.photos/seed/history/600/400"
                alt="AFCII Histoire"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold text-neutral-dark mb-4">{t('vision')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('visionTexte')}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h2 className="text-2xl font-bold text-neutral-dark mb-4">{t('mission')}</h2>
              <p className="text-gray-600 leading-relaxed">{t('missionTexte')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">{t('valeurs')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {valeurs.map((valeur, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <span className="text-4xl">{valeur.icone}</span>
                <h3 className="text-lg font-semibold text-neutral-dark mt-3">{valeur.titre}</h3>
                <p className="text-sm text-gray-600 mt-2">{valeur.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conseil d'Administration */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">{t('conseil')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {conseilAdministration.map((membre) => (
              <div key={membre.id} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden mb-4">
                  <Image
                    src={membre.photo_url}
                    alt={membre.nom}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-neutral-dark">{membre.nom}</h3>
                <p className="text-sm text-primary font-medium">{membre.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}