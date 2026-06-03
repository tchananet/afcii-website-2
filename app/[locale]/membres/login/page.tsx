'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

export default function LoginPage() {
  const t = useTranslations('membres');
  const pathname = usePathname();
  const locale = pathname.startsWith('/en') ? 'en' : 'fr';
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(email, password, 'member');
    if (success) {
      router.push(`/${locale === 'fr' ? 'membres/dashboard' : 'en/members/dashboard'}`);
    } else {
      setError('Email ou mot de passe incorrect');
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-20 bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-sm max-w-md w-full mx-4">
        <h1 className="text-2xl font-bold text-neutral-dark text-center mb-6">{t('connexion')}</h1>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('motDePasse')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          <button type="submit" className="btn-primary w-full">{t('seConnecter')}</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          {t('pasDeCompte')}{' '}
          <Link href={`/${locale === 'fr' ? 'rejoindre' : 'en/join'}`} className="text-primary hover:underline">
            {t('inscrivezVous')}
          </Link>
        </p>
      </div>
    </div>
  );
}