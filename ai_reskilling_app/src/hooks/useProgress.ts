'use client';

import useSWR from 'swr';
import type { UserProgress, ModuleProgress, LessonProgress } from '@/types/curriculum';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const EMPTY_PROGRESS: UserProgress = {
  totalModulesCompleted: 0,
  totalLessonsCompleted: 0,
  badgesEarned: [],
  moduleProgress: {} as Record<string, ModuleProgress>,
  lastActivityAt: new Date().toISOString(),
};

export function useProgress() {
  const { data, error, isLoading, mutate } = useSWR<UserProgress>(
    '/api/progress',
    fetcher,
    { revalidateOnFocus: true }
  );

  const updateProgress = async (
    moduleId: string,
    lessonId: string,
    status: 'in_progress' | 'completed',
    score?: number,
    totalLessons?: number
  ) => {
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ moduleId, lessonId, status, score, totalLessons }),
      });
      if (!res.ok) throw new Error('Failed to update progress');
      await mutate();
      return await res.json();
    } catch (err) {
      console.error('useProgress.updateProgress:', err);
      throw err;
    }
  };

  const getModuleProgress = (moduleId: string): ModuleProgress | undefined =>
    data?.moduleProgress?.[moduleId];

  const getLessonProgress = (moduleId: string, lessonId: string): LessonProgress | undefined =>
    data?.moduleProgress?.[moduleId]?.lessonProgress?.[lessonId];

  return {
    progress: data ?? EMPTY_PROGRESS,
    isLoading,
    error,
    updateProgress,
    getModuleProgress,
    getLessonProgress,
  };
}
