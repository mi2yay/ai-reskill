import Link from 'next/link';
import { CheckCircle2, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';
import { Card } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import type { Module, ModuleProgress } from '@/types/curriculum';

interface ModuleCardProps {
  module: Module;
  progress?: ModuleProgress;
}

const sourceLabels: Record<string, string> = {
  GOOGLE:     'Google Grow',
  OPENAI:     'OpenAI Academy',
  ANTHROPIC:  'Anthropic',
  DL_AI:      'DeepLearning.AI',
  TOKYO_METRO:'Tokyo Metro',
  UTOKYO:     'U Tokyo',
  SPEAKERDECK:'Speaker Deck',
};

const levelBadgeVariant: Record<string, 'success' | 'warning' | 'info'> = {
  beginner:     'success',
  intermediate: 'warning',
  advanced:     'info',
};

export default function ModuleCard({ module, progress }: ModuleCardProps) {
  const status = progress?.status ?? 'not_started';
  const percent = progress
    ? Math.round((progress.lessonsCompleted / Math.max(progress.totalLessons, 1)) * 100)
    : 0;

  return (
    <Link href={`/curriculum/${module.id}`}>
      <Card hover className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={levelBadgeVariant[module.level] ?? 'default'}>
              {module.level.charAt(0).toUpperCase() + module.level.slice(1)}
            </Badge>
            <span className="text-xs font-mono text-slate-400">{module.id}</span>
          </div>
          {status === 'completed' && <CheckCircle2 className="h-5 w-5 text-success-500 flex-shrink-0" />}
          {status === 'in_progress' && <Clock className="h-5 w-5 text-warning-500 flex-shrink-0" />}
          {status === 'not_started' && <BookOpen className="h-5 w-5 text-slate-300 flex-shrink-0" />}
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-slate-900 mb-2 leading-snug line-clamp-2">
          {module.title}
        </h3>

        {/* Objective */}
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {module.objective}
        </p>

        {/* Progress */}
        {status !== 'not_started' && progress && (
          <ProgressBar
            value={percent}
            label={`${progress.lessonsCompleted}/${progress.totalLessons} lessons`}
            showValue
            size="sm"
            color={status === 'completed' ? 'success' : 'primary'}
          />
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="flex flex-wrap gap-1">
            {module.sources.slice(0, 3).map((s) => (
              <span key={s} className="text-xs rounded bg-slate-100 px-1.5 py-0.5 text-slate-500">
                {sourceLabels[s] ?? s}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {module.estimatedHours}h
            <ArrowRight className="ml-1 h-3.5 w-3.5 text-primary-500" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
