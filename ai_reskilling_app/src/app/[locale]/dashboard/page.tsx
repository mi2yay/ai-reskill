'use client';

import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { ArrowRight, Loader2 } from 'lucide-react';
import ProgressCard from '@/components/dashboard/ProgressCard';
import BadgeDisplay from '@/components/dashboard/BadgeDisplay';
import ModuleCard from '@/components/curriculum/ModuleCard';
import { useProgress } from '@/hooks/useProgress';
import { useCurriculum } from '@/hooks/useCurriculum';
import { Link } from '@/i18n/navigation';

export default function DashboardPage() {
  const { data: session } = useSession();
  const t = useTranslations('dashboard');
  const { progress, isLoading: progressLoading } = useProgress();
  const { curriculum, isLoading: curriculumLoading, getTotalLessons, getAllModules } = useCurriculum();

  const isLoading = progressLoading || curriculumLoading;
  const allModules = getAllModules();
  const totalLessons = getTotalLessons();

  const inProgressModules = allModules.filter(
    (m) => progress.moduleProgress[m.id]?.status === 'in_progress'
  );
  const suggestedModules = inProgressModules.length > 0 ? inProgressModules : allModules.slice(0, 3);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          {t('welcome')}、{session?.user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="mt-1 text-slate-500">
          {progress.totalModulesCompleted === 0
            ? t('progress.startLearning') + ' →'
            : `${progress.totalModulesCompleted} モジュール完了！続けましょう！`}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {curriculum && (
            <ProgressCard
              progress={progress}
              totalModules={allModules.length}
              totalLessons={totalLessons}
            />
          )}

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {inProgressModules.length > 0 ? t('progress.continue') : t('progress.startLearning')}
              </h2>
              <Link href="/curriculum" className="flex items-center gap-1 text-sm text-primary-600 hover:underline">
                {t('stats.modulesCompleted')} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {suggestedModules.map((module) => (
                <ModuleCard key={module.id} module={module} progress={progress.moduleProgress[module.id]} />
              ))}
            </div>
          </div>
        </div>

        <div>
          <BadgeDisplay earnedBadgeIds={progress.badgesEarned} />
        </div>
      </div>

      {curriculum && (
        <div className="mt-10">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">{t('stats.modulesCompleted')}</h2>
          {curriculum.levels.map((level) => (
            <div key={level.id} className="mb-8">
              <div className="mb-3 flex items-center gap-3">
                <h3 className="text-base font-semibold text-slate-700">{level.name}</h3>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {level.modules.map((module) => (
                  <ModuleCard key={module.id} module={module} progress={progress.moduleProgress[module.id]} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
