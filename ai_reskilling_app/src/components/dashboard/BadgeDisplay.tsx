import { Card, CardTitle } from '@/components/ui/Card';
import { BADGES } from '@/types/curriculum';
import { clsx } from 'clsx';

interface BadgeDisplayProps {
  earnedBadgeIds: string[];
}

export default function BadgeDisplay({ earnedBadgeIds }: BadgeDisplayProps) {
  return (
    <Card>
      <CardTitle className="mb-4">Badges & Certificates</CardTitle>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {BADGES.map((badge) => {
          const earned = earnedBadgeIds.includes(badge.id);
          return (
            <div
              key={badge.id}
              title={badge.earnedCondition}
              className={clsx(
                'flex flex-col items-center rounded-xl border p-3 text-center transition-all',
                earned
                  ? 'border-warning-200 bg-warning-50 shadow-sm'
                  : 'border-slate-200 bg-slate-50 opacity-50 grayscale'
              )}
            >
              <span className={clsx('text-3xl mb-1', !earned && 'filter grayscale')}>
                {badge.icon}
              </span>
              <p className={clsx('text-xs font-semibold', earned ? 'text-slate-800' : 'text-slate-400')}>
                {badge.name}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400 line-clamp-2">
                {badge.description}
              </p>
              {!earned && (
                <p className="mt-1 text-[10px] text-primary-400 line-clamp-2">
                  {badge.earnedCondition}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
