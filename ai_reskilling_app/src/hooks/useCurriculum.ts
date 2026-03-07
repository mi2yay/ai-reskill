'use client';

import useSWR from 'swr';
import type { CurriculumData, Module } from '@/types/curriculum';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useCurriculum() {
  const { data, error, isLoading } = useSWR<{ curriculum: CurriculumData }>(
    '/api/curriculum',
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60_000 }
  );

  const getAllModules = (): Module[] =>
    data?.curriculum?.levels.flatMap((l) => l.modules) ?? [];

  const getModule = (moduleId: string): Module | undefined =>
    getAllModules().find((m) => m.id === moduleId.toUpperCase());

  const getTotalLessons = (): number =>
    getAllModules().reduce((sum, m) => sum + m.lessons.length, 0);

  return {
    curriculum: data?.curriculum ?? null,
    isLoading,
    error,
    getAllModules,
    getModule,
    getTotalLessons,
  };
}

export function useModule(moduleId: string) {
  const { data, error, isLoading } = useSWR<{ module: Module }>(
    moduleId ? `/api/curriculum/${moduleId}` : null,
    fetcher
  );

  return {
    module: data?.module ?? null,
    isLoading,
    error,
  };
}
