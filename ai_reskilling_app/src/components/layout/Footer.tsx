'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-lg font-bold text-primary-600 mb-2">
              <span>🤖</span> AI Reskilling
            </div>
            <p className="text-sm text-slate-500">{t('tagline')}</p>
          </div>

          {/* Curriculum links */}
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">{t('curriculum')}</p>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/curriculum" className="hover:text-primary-600 transition-colors">{t('overview')}</Link></li>
              <li><Link href="/curriculum" className="hover:text-primary-600 transition-colors">{t('beginner')}</Link></li>
              <li><Link href="/curriculum" className="hover:text-primary-600 transition-colors">{t('intermediate')}</Link></li>
              <li><Link href="/curriculum" className="hover:text-primary-600 transition-colors">{t('advanced')}</Link></li>
            </ul>
          </div>

          {/* Account links */}
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">{t('account')}</p>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/login" className="hover:text-primary-600 transition-colors">{t('login')}</Link></li>
              <li><Link href="/register" className="hover:text-primary-600 transition-colors">{t('register')}</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary-600 transition-colors">{t('dashboard')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} AI Reskilling App. {t('copyright')}</p>
          <div className="flex items-center gap-4">
            <span>{t('sources')}:</span>
            <a href="https://grow.google/ai" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">Google Grow</a>
            <a href="https://academy.openai.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">OpenAI</a>
            <a href="https://skilljar.com/anthropic" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">Anthropic</a>
            <a href="https://www.deeplearning.ai/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">DeepLearning.AI</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
