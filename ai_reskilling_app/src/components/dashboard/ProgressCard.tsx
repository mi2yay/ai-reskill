import { TrendingUp, BookOpen, Award, Flame } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import type { UserProgress } from '@/types/curriculum';

interface ProgressCardProps {
  progress: UserProgress;
  totalModules: number;
  totalLessons: number;
}

export default function ProgressCard({ progress, totalModules, totalLessons }: ProgressCardProps) {
  const modulePercent = totalModules > 0
    ? Math.round((progress.totalModulesCompleted / totalModules) * 100)
    : 0;
  const lessonPercent = totalLessons > 0
    ? Math.round((progress.totalLessonsCompleted / totalLessons) * 100)
    : 0;

  const stats = [
    {
      label: 'Modules completed',
      value: `${progress.totalModulesCompleted}/${totalModules}`,
      icon: BookOpen,
      color: 'text-primary-600',
      bg: 'bg-primary-50',
    },
    {
      label: 'Lessons completed',
      value: `${progress.totalLessonsCompleted}/${totalLessons}`,
      icon: TrendingUp,
      color: 'text-success-600',
      bg: 'bg-success-50',
    },
    {
      label: 'Badges earned',
      value: progress.badgesEarned.length.toString(),
      icon: Award,
      color: 'text-warning-600',
      bg: 'bg-warning-50',
    },
  ];

  return (
    <Card>
      <div className="mb-5 flex items-center gap-2">
        <Flame className="h-5 w-5 text-warning-500" />
        <h2 className="text-lg font-semibold text-slate-900">Your Progress</h2>
      </div>

      {/* Stat grid */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className={`rounded-xl ${bg} p-4 text-center`}>
            <Icon className={`mx-auto mb-1 h-5 w-5 ${color}`} />
            <p className="text-xl font-bold text-slate-900">{value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Overall progress bars */}
      <div className="space-y-3">
        <ProgressBar
          value={modulePercent}
          label="Overall module progress"
          showValue
          color="primary"
        />
        <ProgressBar
          value={lessonPercent}
          label="Overall lesson progress"
          showValue
          color="success"
        />
      </div>
    </Card>
  );
}
