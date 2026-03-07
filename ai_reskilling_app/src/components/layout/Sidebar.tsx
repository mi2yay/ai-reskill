'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { Level, Module } from '@/types/curriculum';
import type { ModuleProgress } from '@/types/curriculum';

interface SidebarProps {
  levels: Level[];
  moduleProgress: Record<string, ModuleProgress>;
}

const levelColors: Record<string, string> = {
  beginner: 'text-success-600',
  intermediate: 'text-warning-600',
  advanced: 'text-primary-600',
};

function StatusIcon({ status }: { status: string }) {
  if (status === 'completed') return <CheckCircle2 className="h-4 w-4 text-success-500 flex-shrink-0" />;
  if (status === 'in_progress') return <Clock className="h-4 w-4 text-warning-500 flex-shrink-0" />;
  return <Circle className="h-4 w-4 text-slate-300 flex-shrink-0" />;
}

export default function Sidebar({ levels, moduleProgress }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-shrink-0 overflow-y-auto border-r border-slate-200 bg-white lg:block">
      <nav className="p-4">
        {levels.map((level) => (
          <div key={level.id} className="mb-6">
            <h3
              className={clsx(
                'mb-2 px-2 text-xs font-semibold uppercase tracking-wider',
                levelColors[level.id] ?? 'text-slate-500'
              )}
            >
              {level.name}
            </h3>
            <ul className="space-y-0.5">
              {level.modules.map((module: Module) => {
                const progress = moduleProgress[module.id];
                const status = progress?.status ?? 'not_started';
                const isActive = pathname === `/curriculum/${module.id}`;

                return (
                  <li key={module.id}>
                    <Link
                      href={`/curriculum/${module.id}`}
                      className={clsx(
                        'flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors',
                        isActive
                          ? 'bg-primary-50 text-primary-700 font-medium'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      )}
                    >
                      <StatusIcon status={status} />
                      <span className="line-clamp-2 leading-snug">{module.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
