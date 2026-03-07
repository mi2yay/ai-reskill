/**
 * Unit tests for progress API logic.
 * We test the grading logic and schema validation in isolation.
 */
import { getQuizQuestions, hasQuizQuestions } from '@/data/quiz-bank';

describe('Quiz Bank', () => {
  test('returns questions for known quiz ID', () => {
    const questions = getQuizQuestions('beg-01-quiz-1');
    expect(questions.length).toBeGreaterThan(0);
  });

  test('returns empty array for unknown quiz ID', () => {
    const questions = getQuizQuestions('nonexistent-quiz-xyz');
    expect(questions).toEqual([]);
  });

  test('hasQuizQuestions returns true for existing quiz', () => {
    expect(hasQuizQuestions('beg-01-quiz-1')).toBe(true);
  });

  test('hasQuizQuestions returns false for missing quiz', () => {
    expect(hasQuizQuestions('no-such-quiz')).toBe(false);
  });

  test('each question has required fields', () => {
    const questions = getQuizQuestions('beg-01-quiz-1');
    for (const q of questions) {
      expect(q).toHaveProperty('id');
      expect(q).toHaveProperty('quizId');
      expect(q).toHaveProperty('question');
      expect(q.options).toBeInstanceOf(Array);
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(typeof q.correctIndex).toBe('number');
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(typeof q.explanation).toBe('string');
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  test('assessment quiz has ≥ 8 questions', () => {
    expect(getQuizQuestions('beg-01-assessment').length).toBeGreaterThanOrEqual(8);
  });
});

// ── Score calculation logic (extracted from route) ───────────────────────────
function gradeQuiz(questions: { correctIndex: number }[], answers: number[]) {
  let correctCount = 0;
  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === questions[i].correctIndex) correctCount++;
  }
  const score = Math.round((correctCount / questions.length) * 100);
  return { score, correctCount, passed: score >= 70 };
}

describe('Quiz grading logic', () => {
  const mockQuestions = [
    { correctIndex: 1 },
    { correctIndex: 2 },
    { correctIndex: 0 },
    { correctIndex: 3 },
  ];

  test('all correct = 100%', () => {
    const result = gradeQuiz(mockQuestions, [1, 2, 0, 3]);
    expect(result.score).toBe(100);
    expect(result.passed).toBe(true);
  });

  test('all wrong = 0%', () => {
    const result = gradeQuiz(mockQuestions, [0, 0, 1, 0]);
    expect(result.score).toBe(0);
    expect(result.passed).toBe(false);
  });

  test('3/4 correct = 75%', () => {
    const result = gradeQuiz(mockQuestions, [1, 2, 0, 0]); // last is wrong
    expect(result.score).toBe(75);
    expect(result.passed).toBe(true);
  });

  test('exactly at pass threshold (70%)', () => {
    // 7/10 correct
    const q10 = Array.from({ length: 10 }, (_, i) => ({ correctIndex: i % 4 }));
    const answers = q10.map((q, i) => (i < 7 ? q.correctIndex : (q.correctIndex + 1) % 4));
    const result = gradeQuiz(q10, answers);
    expect(result.score).toBe(70);
    expect(result.passed).toBe(true);
  });

  test('1 below pass threshold (60%)', () => {
    const q10 = Array.from({ length: 10 }, (_, i) => ({ correctIndex: i % 4 }));
    const answers = q10.map((q, i) => (i < 6 ? q.correctIndex : (q.correctIndex + 1) % 4));
    const result = gradeQuiz(q10, answers);
    expect(result.score).toBe(60);
    expect(result.passed).toBe(false);
  });
});
