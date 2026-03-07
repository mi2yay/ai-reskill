'use client';

import { useState, useCallback } from 'react';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { clsx } from 'clsx';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}

interface QuizFeedback {
  questionId: string;
  correct: boolean;
  correctIndex: number;
  explanation: string;
}

interface QuizWidgetProps {
  quizId: string;
  moduleId: string;
  lessonId: string;
  title?: string;
  passScore?: number;
  onComplete?: (score: number, passed: boolean) => void;
}

type QuizState = 'loading' | 'ready' | 'submitting' | 'complete' | 'error';

export default function QuizWidget({
  quizId,
  moduleId,
  lessonId,
  title = 'Knowledge Check',
  passScore = 70,
  onComplete,
}: QuizWidgetProps) {
  const [state, setState] = useState<QuizState>('loading');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<QuizFeedback[]>([]);
  const [score, setScore] = useState(0);
  const [error, setError] = useState('');
  const [fetched, setFetched] = useState(false);

  const loadQuestions = useCallback(async () => {
    if (fetched) return;
    setFetched(true);
    try {
      const res = await fetch(`/api/quiz?quizId=${quizId}`);
      if (!res.ok) {
        const data = await res.json();
        if (res.status === 404) {
          setState('error');
          setError('Quiz questions are not yet available for this section.');
          return;
        }
        throw new Error(data.error ?? 'Failed to load quiz');
      }
      const data = await res.json();
      setQuestions(data.questions ?? []);
      setState('ready');
    } catch (e) {
      setState('error');
      setError('Failed to load quiz questions. Please try again.');
    }
  }, [quizId, fetched]);

  // Lazy-load on first render
  if (!fetched) loadQuestions();

  const handleSelect = (questionId: string, idx: number) => {
    if (state !== 'ready') return;
    setSelected((prev) => ({ ...prev, [questionId]: idx }));
  };

  const handleSubmit = async () => {
    if (questions.some((q) => selected[q.id] === undefined)) {
      alert('Please answer all questions before submitting.');
      return;
    }
    setState('submitting');

    try {
      const answers = questions.map((q) => selected[q.id] ?? -1);
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizId, answers, moduleId, lessonId }),
      });

      if (!res.ok) throw new Error('Submission failed');

      const result = await res.json();
      setScore(result.score);
      setFeedback(result.feedback ?? []);
      setState('complete');

      // Update progress
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId,
          lessonId,
          status: result.passed ? 'completed' : 'in_progress',
          score: result.score,
        }),
      });

      onComplete?.(result.score, result.passed);
    } catch {
      setState('error');
      setError('Failed to submit quiz. Please try again.');
    }
  };

  const handleRetry = () => {
    setSelected({});
    setFeedback([]);
    setScore(0);
    setState('ready');
  };

  // ── Loading ──
  if (state === 'loading') {
    return (
      <div className="my-6 animate-pulse rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div className="mb-4 h-5 w-40 rounded bg-slate-200" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="mb-4">
            <div className="mb-2 h-4 w-full rounded bg-slate-200" />
            <div className="space-y-2">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="h-10 w-full rounded bg-slate-200" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ── Error ──
  if (state === 'error') {
    return (
      <div className="my-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
        <div>
          <p className="font-medium text-amber-800">Quiz unavailable</p>
          <p className="mt-1 text-sm text-amber-700">{error}</p>
        </div>
      </div>
    );
  }

  // ── Complete ──
  if (state === 'complete') {
    const passed = score >= passScore;
    return (
      <div className="my-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div
          className={clsx(
            'mb-6 flex items-center gap-3 rounded-lg p-4',
            passed ? 'bg-success-50' : 'bg-red-50'
          )}
        >
          {passed ? (
            <CheckCircle2 className="h-8 w-8 text-success-500" />
          ) : (
            <XCircle className="h-8 w-8 text-red-500" />
          )}
          <div>
            <p className={clsx('text-lg font-bold', passed ? 'text-success-700' : 'text-red-700')}>
              {passed ? 'Well done! You passed.' : 'Not quite — try again!'}
            </p>
            <p className={clsx('text-sm', passed ? 'text-success-600' : 'text-red-600')}>
              Score: {score}% (pass score: {passScore}%)
            </p>
          </div>
        </div>

        {/* Feedback */}
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const fb = feedback.find((f) => f.questionId === q.id);
            return (
              <div key={q.id} className="rounded-lg border border-slate-200 p-4">
                <p className="mb-2 font-medium text-slate-800">
                  {idx + 1}. {q.question}
                </p>
                {q.options.map((opt, optIdx) => (
                  <div
                    key={optIdx}
                    className={clsx(
                      'mb-1 flex items-start gap-2 rounded-md px-3 py-1.5 text-sm',
                      fb?.correctIndex === optIdx
                        ? 'bg-success-50 text-success-700'
                        : selected[q.id] === optIdx && !fb?.correct
                        ? 'bg-red-50 text-red-700'
                        : 'text-slate-600'
                    )}
                  >
                    {fb?.correctIndex === optIdx && <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-success-500" />}
                    {selected[q.id] === optIdx && fb?.correctIndex !== optIdx && (
                      <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                    )}
                    <span>{opt}</span>
                  </div>
                ))}
                {fb?.explanation && (
                  <p className="mt-2 text-xs text-slate-500 italic">{fb.explanation}</p>
                )}
              </div>
            );
          })}
        </div>

        {!passed && (
          <Button onClick={handleRetry} variant="secondary" className="mt-4">
            Try again
          </Button>
        )}
      </div>
    );
  }

  // ── Ready / Submitting ──
  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2 border-b border-slate-200 pb-4">
        <span className="text-lg">📝</span>
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <span className="ml-auto text-sm text-slate-500">{questions.length} questions</span>
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => (
          <div key={q.id}>
            <p className="mb-3 font-medium text-slate-800">
              {idx + 1}. {q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => handleSelect(q.id, optIdx)}
                  className={clsx(
                    'w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors',
                    selected[q.id] === optIdx
                      ? 'border-primary-400 bg-primary-50 text-primary-700 font-medium'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  <span className="mr-2 font-medium text-slate-400">
                    {String.fromCharCode(65 + optIdx)}.
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
        <p className="text-sm text-slate-500">
          {Object.keys(selected).length}/{questions.length} answered
        </p>
        <Button
          onClick={handleSubmit}
          loading={state === 'submitting'}
          disabled={Object.keys(selected).length < questions.length}
        >
          Submit answers
        </Button>
      </div>
    </div>
  );
}
