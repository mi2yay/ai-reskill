'use client';

import { useTranslations } from 'next-intl';
import { Loader2 } from 'lucide-react';
import ModuleCard from '@/components/curriculum/ModuleCard';
import { useCurriculum } from '@/hooks/useCurriculum';
import { useProgress } from '@/hooks/useProgress';
import Badge from '@/components/ui/Badge';

const levelMeta: Record<string, { emoji: string; variant: 'success' | 'warning' | 'info' }> = {
  beginner:     { emoji: '🌱', variant: 'success' },
  intermediate: { emoji: '⚙️', variant: 'warning' },
  advanced:     { emoji: '🚀', variant: 'info' },
};

export default function CurriculumPage() {
  const t = useTranslations('curriculum');
  const { curriculum, isLoading, error } = useCurriculum();
  const { progress } = useProgress();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-400" />
      </div>
    );
  }

  if (error || !curriculum) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-slate-500">{t('subtitle')}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
        <p className="mt-1 text-slate-500">{t('subtitle')}</p>
      </div>

      {curriculum.levels.map((level) => {
        const meta = levelMeta[level.id];
        const completedModules = level.modules.filter(
          (m) => progress.moduleProgress[m.id]?.status === 'completed'
        ).length;

        return (
          <section key={level.id} className="mb-12">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">{meta?.emoji}</span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-semibold text-slate-900">{level.name}</h2>
                  <Badge variant={meta?.variant ?? 'default'}>
                    {t(`levels.${level.id as 'beginner' | 'intermediate' | 'advanced'}`)}
                  </Badge>
                </div>
                {level.description && (
                  <p className="text-sm text-slate-500 mt-0.5 max-w-2xl">{level.description}</p>
                )}
              </div>
              <div className="ml-auto text-sm text-slate-400">
                {completedModules}/{level.modules.length}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {level.modules.map((module) => (
                <ModuleCard key={module.id} module={module} progress={progress.moduleProgress[module.id]} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
