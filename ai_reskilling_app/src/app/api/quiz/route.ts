import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { getQuizQuestions, hasQuizQuestions } from '@/data/quiz-bank';
import { QuizResult } from '@/types/curriculum';

const QuizSubmissionSchema = z.object({
  quizId: z.string().min(1),
  answers: z.array(z.number().int().min(0)).min(1),
  moduleId: z.string().regex(/^[A-Z]+-\d+$/),
  lessonId: z.string().min(1),
});

// GET /api/quiz?quizId=beg-01-quiz-1 — fetch questions for a quiz
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const quizId = searchParams.get('quizId');

  if (!quizId) {
    return NextResponse.json({ error: 'quizId is required' }, { status: 400 });
  }

  if (!hasQuizQuestions(quizId)) {
    return NextResponse.json(
      { error: `No questions found for quiz: ${quizId}`, questions: [] },
      { status: 404 }
    );
  }

  // Return questions WITHOUT correctIndex — prevent cheating
  const questions = getQuizQuestions(quizId).map(({ id, question, options }) => ({
    id,
    question,
    options,
  }));

  return NextResponse.json({ quizId, questions });
}

// POST /api/quiz — grade a quiz submission
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = QuizSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const { quizId, answers } = parsed.data;

    if (!hasQuizQuestions(quizId)) {
      return NextResponse.json({ error: `No questions found for quiz: ${quizId}` }, { status: 404 });
    }

    const questions = getQuizQuestions(quizId);

    // Grade
    let correctCount = 0;
    const feedback = questions.map((q, idx) => {
      const correct = answers[idx] === q.correctIndex;
      if (correct) correctCount++;
      return {
        questionId: q.id,
        correct,
        selectedIndex: answers[idx] ?? -1,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      };
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const passScore = 70; // default; could be parameterised per quiz
    const passed = score >= passScore;

    const result: QuizResult = {
      score,
      passed,
      correctCount,
      totalCount: questions.length,
      feedback: feedback.map(({ questionId, correct, explanation }) => ({
        questionId,
        correct,
        explanation,
      })),
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('[POST /api/quiz]', error);
    return NextResponse.json({ error: 'Failed to grade quiz' }, { status: 500 });
  }
}
