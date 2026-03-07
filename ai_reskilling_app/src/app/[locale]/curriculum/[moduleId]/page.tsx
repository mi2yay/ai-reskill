'use client';

import { use, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArrowLeft, Clock, BookOpen, CheckCircle2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import MarkdownRenderer from '@/components/curriculum/MarkdownRenderer';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { useModule } from '@/hooks/useCurriculum';
import { useProgress } from '@/hooks/useProgress';
import { Link } from '@/i18n/navigation';
import { clsx } from 'clsx';

const levelVariant: Record<string, 'success' | 'warning' | 'info'> = {
  beginner:     'success',
  intermediate: 'warning',
  advanced:     'info',
};

const sourceLabels: Record<string, { label: string; url: string }> = {
  GOOGLE:      { label: 'Google Grow with Google AI', url: 'https://grow.google/ai' },
  OPENAI:      { label: 'OpenAI Academy',             url: 'https://academy.openai.com/' },
  ANTHROPIC:   { label: 'Anthropic AI Academy',       url: 'https://skilljar.com/anthropic' },
  DL_AI:       { label: 'DeepLearning.AI',            url: 'https://www.deeplearning.ai/' },
  TOKYO_METRO: { label: '東京都 生成AI教材',           url: 'https://www.metro.tokyo.lg.jp/information/press/2025/12/2025122402' },
  UTOKYO:      { label: '東京大学 データサイエンス',    url: 'https://www.mi.u-tokyo.ac.jp/6university_consortium.html' },
  SPEAKERDECK: { label: 'AI Agent Intro (Speaker Deck)', url: 'https://speakerdeck.com/legalontechnologies/aiagent-introduction' },
};

export default function ModulePage({ params }: { params: Promise<{ moduleId: string; locale: string }> }) {
  const { moduleId } = use(params);
  const { module, isLoading, error } = useModule(moduleId);
  const { progress, updateProgress } = useProgress();
  const t = useTranslations('curriculum');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const modProgress = module ? progress.moduleProgress[module.id] : undefined;
  const completedLessons = modProgress?.lessonsCompleted ?? 0;
  const totalLessons = module?.lessons.length ?? 0;
  const percentComplete = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const handleLessonComplete = async (elementId: string, score?: number) => {
    if (!module) return;
    const lessonId = activeLessonId ?? elementId;
    try {
      const result = await updateProgress(module.id, lessonId, 'completed', score, totalLessons);
      if (result?.badgesEarned?.length) {
        for (const badge of result.badgesEarned) {
          toast.success(`バッジ獲得: ${badge} 🎉`, { duration: 5000 });
        }
      }
      toast.success('進捗を保存しました！');
    } catch {
      toast.error('保存に失敗しました。再試行してください。');
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-400" />
      </div>
    );
  }

  if (error || !module) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-lg text-slate-500">モジュールが見つかりません。</p>
        <Link href="/curriculum" className="mt-4 inline-flex text-primary-600 hover:underline">
          ← {t('backToList')}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Breadcrumb */}
      <Link
        href="/curriculum"
        className="mb-6 flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('backToList')}
      </Link>

      {/* Module header */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge variant={levelVariant[module.level] ?? 'default'}>
            {t(`levels.${module.level as 'beginner' | 'intermediate' | 'advanced'}`)}
          </Badge>
          <span className="text-xs font-mono text-slate-400">{module.id}</span>
          {modProgress?.status === 'completed' && (
            <span className="flex items-center gap-1 text-xs text-success-600">
              <CheckCircle2 className="h-3.5 w-3.5" /> {t('module.completed')}
            </span>
          )}
        </div>

        <h1 className="mb-3 text-2xl font-bold text-slate-900 leading-snug">{module.title}</h1>
        <p className="mb-5 text-slate-600">{module.objective}</p>

        <div className="mb-5 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" /> {module.estimatedHours}{t('module.hours')}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" /> {totalLessons} {t('module.lessons')}
          </span>
        </div>

        {totalLessons > 0 && (
          <ProgressBar
            value={percentComplete}
            label={`${completedLessons}/${totalLessons} ${t('module.lessons')}`}
            showValue
            color={modProgress?.status === 'completed' ? 'success' : 'primary'}
          />
        )}

        {module.sources.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">{t('sources')}</p>
            <div className="flex flex-wrap gap-2">
              {module.sources.map((s) => {
                const src = sourceLabels[s];
                return src ? (
                  <a key={s} href={src.url} target="_blank" rel="noopener noreferrer"
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition-colors">
                    {src.label} ↗
                  </a>
                ) : (
                  <span key={s} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-500">{s}</span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Lesson list */}
      {module.lessons.length > 0 && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-3 text-sm font-medium text-slate-700">{t('tableOfContents')}</p>
          <div className="flex flex-wrap gap-2">
            {module.lessons.map((lesson) => {
              const lessonProg = modProgress?.lessonProgress?.[lesson.id];
              const isDone = lessonProg?.status === 'completed';
              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm border transition-colors',
                    activeLessonId === lesson.id
                      ? 'border-primary-300 bg-primary-50 text-primary-700'
                      : isDone
                      ? 'border-success-200 bg-success-50 text-success-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-success-500" />}
                  {lesson.lessonNumber}: {lesson.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Markdown content */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-10">
        <MarkdownRenderer
          content={module.content}
          moduleId={module.id}
          lessonId={activeLessonId ?? module.lessons[0]?.id ?? 'default'}
          onLessonComplete={(elementId, score) => handleLessonComplete(elementId, score)}
        />
      </div>
    </div>
  );
}
