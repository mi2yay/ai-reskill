import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight, BookOpen, Code2, Award, Zap } from 'lucide-react';
import { Link } from '@/i18n/navigation';

const sources = [
  { name: 'Google Grow with Google AI', url: 'https://grow.google/ai', tag: 'Gemini · ML · Workspace' },
  { name: 'OpenAI Academy', url: 'https://academy.openai.com/', tag: 'AI Foundations' },
  { name: 'Anthropic AI Academy', url: 'https://skilljar.com/anthropic', tag: 'Claude · API · Agents' },
  { name: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/', tag: 'LLMs · RAG · Andrew Ng' },
  { name: '東京都 生成AI教材', url: 'https://www.metro.tokyo.lg.jp/information/press/2025/12/2025122402', tag: '生成AI基礎・実務' },
  { name: '東京大学 データサイエンス', url: 'https://www.mi.u-tokyo.ac.jp/6university_consortium.html', tag: 'Data Science · AI' },
  { name: 'AI Agent Intro (Speaker Deck)', url: 'https://speakerdeck.com/legalontechnologies/aiagent-introduction', tag: 'Planning · Memory · UI' },
];

type Props = { params: Promise<{ locale: string }> };

export default async function LandingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LandingView />;
}

// Server sub-component (no 'use client' — reads translations from server context)
function LandingView() {
  const t = useTranslations('landing');

  const features: { icon: React.ComponentType<{ className?: string }>; key: 'curriculum' | 'interactive' | 'sources' | 'badges'; color: string }[] = [
    { icon: BookOpen, key: 'curriculum',  color: 'text-primary-600 bg-primary-50' },
    { icon: Code2,    key: 'interactive', color: 'text-success-600 bg-success-50' },
    { icon: Zap,      key: 'sources',     color: 'text-warning-600 bg-warning-50' },
    { icon: Award,    key: 'badges',      color: 'text-purple-600 bg-purple-50' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 px-4 py-24 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-500/30 px-4 py-1.5 text-sm font-medium">
            <span>🚀</span> {t('hero.badge')}
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {t('hero.title')}<br />
            <span className="text-primary-200">{t('hero.titleHighlight')}</span>
          </h1>
          <p className="mb-8 text-lg text-primary-100 sm:text-xl">{t('hero.subtitle')}</p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-primary-700 shadow-lg hover:bg-primary-50 transition-colors"
            >
              {t('hero.startFree')} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/curriculum"
              className="flex items-center gap-2 rounded-xl border border-primary-400 px-8 py-3.5 text-base font-semibold text-white hover:bg-primary-600 transition-colors"
            >
              {t('hero.viewCurriculum')}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white py-10 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 text-center">
            {[
              { value: '13', label: t('stats.modules') },
              { value: '50+', label: t('stats.hours') },
              { value: '7', label: t('stats.badges') },
              { value: '100%', label: t('stats.free') },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-3xl font-extrabold text-primary-600">{value}</div>
                <div className="mt-1 text-sm text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900">{t('features.title')}</h2>
            <p className="mt-3 text-lg text-slate-500">{t('features.subtitle')}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, key, color }) => (
              <div key={key} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`mb-4 inline-flex rounded-xl p-3 ${color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold text-slate-900">{t(`features.${key}.title`)}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{t(`features.${key}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels */}
      <section className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">{t('levels.title')}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {(['beginner', 'intermediate', 'advanced'] as const).map((level, i) => (
              <div key={level} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <div className="mb-3 text-4xl">{['🌱', '⚙️', '🏆'][i]}</div>
                <span className="mb-2 inline-block rounded-full bg-primary-50 px-3 py-0.5 text-xs font-medium text-primary-600">
                  {t(`levels.${level}.label`)}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{t(`levels.${level}.title`)}</h3>
                <p className="mt-2 text-sm text-slate-500">{t(`levels.${level}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="bg-slate-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900">公式情報源のみ参照</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mt-8">
            {sources.map(({ name, url, tag }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-primary-300 hover:shadow-sm transition-all"
              >
                <p className="font-medium text-slate-900 text-sm">{name}</p>
                <p className="mt-1 text-xs text-slate-400">{tag}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="mb-4 text-3xl font-bold text-slate-900">{t('cta.title')}</h2>
          <p className="mb-8 text-slate-500">{t('cta.subtitle')}</p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-primary-700 transition-colors"
            >
              {t('cta.register')} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/login" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">
              {t('cta.login')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
