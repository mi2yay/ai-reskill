import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import ProgressModel from '@/models/Progress';
import { BADGES } from '@/types/curriculum';

// GET /api/progress — returns the current user's full progress
export async function GET(_req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const progress = await ProgressModel.findOne({ userId: session.user.id }).lean();

    if (!progress) {
      // Return empty progress for new users
      return NextResponse.json({
        totalModulesCompleted: 0,
        totalLessonsCompleted: 0,
        badgesEarned: [],
        moduleProgress: {},
        lastActivityAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      totalModulesCompleted: progress.totalModulesCompleted,
      totalLessonsCompleted: progress.totalLessonsCompleted,
      badgesEarned: progress.badgesEarned,
      // .lean() converts Mongoose Maps to plain objects — cast for TypeScript
      moduleProgress: (progress.moduleProgress ?? {}) as Record<string, unknown>,
      lastActivityAt: progress.lastActivityAt?.toISOString(),
    });
  } catch (error) {
    console.error('[GET /api/progress]', error);
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
  }
}

const UpdateProgressSchema = z.object({
  moduleId: z.string().regex(/^[A-Z]+-\d+$/),
  lessonId: z.string().min(1),
  status: z.enum(['in_progress', 'completed']),
  score: z.number().min(0).max(100).optional(),
  totalLessons: z.number().int().min(1).optional(),
});

// POST /api/progress — upserts lesson/module progress
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = UpdateProgressSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const { moduleId, lessonId, status, score, totalLessons } = parsed.data;
    await connectDB();

    let progress = await ProgressModel.findOne({ userId: session.user.id });

    if (!progress) {
      progress = new ProgressModel({
        userId: session.user.id,
        moduleProgress: new Map(),
        badgesEarned: [],
      });
    }

    // Initialise module progress if absent
    if (!progress.moduleProgress.has(moduleId)) {
      progress.moduleProgress.set(moduleId, {
        moduleId,
        status: 'in_progress',
        lessonsCompleted: 0,
        totalLessons: totalLessons ?? 0,
        lessonProgress: new Map(),
        startedAt: new Date(),
      });
    }

    const modProgress = progress.moduleProgress.get(moduleId)!;
    if (totalLessons && modProgress.totalLessons === 0) {
      modProgress.totalLessons = totalLessons;
    }

    // Initialise lesson progress if absent
    if (!modProgress.lessonProgress.has(lessonId)) {
      modProgress.lessonProgress.set(lessonId, {
        lessonId,
        status: 'not_started',
        attempts: 0,
      });
    }

    const lessonProg = modProgress.lessonProgress.get(lessonId)!;
    const wasCompleted = lessonProg.status === 'completed';

    lessonProg.status = status;
    lessonProg.attempts += 1;
    if (score !== undefined) lessonProg.score = score;
    if (status === 'completed' && !wasCompleted) {
      lessonProg.completedAt = new Date();
      modProgress.lessonsCompleted += 1;
      progress.totalLessonsCompleted += 1;
    }

    // Check if module is complete
    if (
      modProgress.totalLessons > 0 &&
      modProgress.lessonsCompleted >= modProgress.totalLessons &&
      modProgress.status !== 'completed'
    ) {
      modProgress.status = 'completed';
      modProgress.completedAt = new Date();
      progress.totalModulesCompleted += 1;
    } else if (modProgress.status === 'not_started') {
      modProgress.status = 'in_progress';
    }

    // Badge evaluation
    const newBadges = evaluateBadges(progress);
    for (const badge of newBadges) {
      if (!progress.badgesEarned.includes(badge)) {
        progress.badgesEarned.push(badge);
      }
    }

    progress.lastActivityAt = new Date();
    await progress.save();

    return NextResponse.json({
      message: 'Progress updated',
      badgesEarned: newBadges,
      moduleStatus: modProgress.status,
    });
  } catch (error) {
    console.error('[POST /api/progress]', error);
    return NextResponse.json({ error: 'Failed to update progress' }, { status: 500 });
  }
}

function evaluateBadges(progress: InstanceType<typeof ProgressModel>): string[] {
  const earned: string[] = [];
  const moduleIds = Array.from(progress.moduleProgress.keys());

  const beginnerModules = ['BEG-01', 'BEG-02', 'BEG-03', 'BEG-04'];
  const intermediateModules = ['INT-05', 'INT-06', 'INT-07', 'INT-08', 'INT-09'];
  const advancedModules = ['ADV-10', 'ADV-11', 'ADV-12', 'ADV-13'];

  const isComplete = (id: string) => progress.moduleProgress.get(id)?.status === 'completed';

  if (beginnerModules.every(isComplete)) earned.push('beginner-complete');
  if (intermediateModules.every(isComplete)) earned.push('intermediate-complete');
  if (advancedModules.every(isComplete)) earned.push('advanced-complete');
  if (isComplete('INT-06')) earned.push('api-caller');
  if (isComplete('INT-08')) earned.push('agent-builder');

  // first-code: any lesson progress in modules INT-06 or INT-07
  if (['INT-06', 'INT-07', 'INT-08'].some((id) => moduleIds.includes(id))) {
    earned.push('first-code');
  }

  return earned;
}
