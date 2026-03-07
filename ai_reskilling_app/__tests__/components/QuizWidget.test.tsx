import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuizWidget from '@/components/interactive/QuizWidget';

// Mock fetch for API calls
global.fetch = jest.fn();

const mockQuestions = [
  {
    id: 'q1',
    question: 'What is AI?',
    options: ['A robot', 'Software that learns from data', 'A database', 'A programming language'],
  },
  {
    id: 'q2',
    question: 'What is a token?',
    options: ['A security credential', 'A unit of text', 'A database record', 'An API key'],
  },
];

const mockResult = {
  score: 100,
  passed: true,
  correctCount: 2,
  totalCount: 2,
  feedback: [
    { questionId: 'q1', correct: true, correctIndex: 1, explanation: 'Correct! AI learns from data.' },
    { questionId: 'q2', correct: true, correctIndex: 1, explanation: 'Correct! A token is a unit of text.' },
  ],
};

function mockFetch(questionRes: object, submitRes: object) {
  (global.fetch as jest.Mock)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ questions: mockQuestions }) })
    .mockResolvedValueOnce({ ok: true, json: async () => submitRes })
    .mockResolvedValueOnce({ ok: true, json: async () => ({}) }); // progress update
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('QuizWidget', () => {
  test('renders loading skeleton initially', () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ questions: mockQuestions }),
    });
    render(
      <QuizWidget quizId="test-quiz" moduleId="BEG-01" lessonId="lesson-1" />
    );
    // Loading state shows animated skeleton elements
    expect(document.querySelector('.animate-pulse')).toBeTruthy();
  });

  test('renders questions after loading', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ questions: mockQuestions }),
    });

    render(<QuizWidget quizId="test-quiz" moduleId="BEG-01" lessonId="lesson-1" />);

    await waitFor(() => {
      expect(screen.getByText('What is AI?')).toBeInTheDocument();
      expect(screen.getByText('What is a token?')).toBeInTheDocument();
    });
  });

  test('submit button disabled until all questions answered', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ questions: mockQuestions }),
    });

    render(<QuizWidget quizId="test-quiz" moduleId="BEG-01" lessonId="lesson-1" />);

    await waitFor(() => screen.getByText('What is AI?'));

    const submitBtn = screen.getByRole('button', { name: /submit answers/i });
    expect(submitBtn).toBeDisabled();
  });

  test('selecting answers enables submit button', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ questions: mockQuestions }),
    });

    render(<QuizWidget quizId="test-quiz" moduleId="BEG-01" lessonId="lesson-1" />);

    await waitFor(() => screen.getByText('What is AI?'));

    // Answer both questions
    fireEvent.click(screen.getByText('Software that learns from data'));
    fireEvent.click(screen.getByText('A unit of text'));

    const submitBtn = screen.getByRole('button', { name: /submit answers/i });
    expect(submitBtn).not.toBeDisabled();
  });

  test('shows pass result after successful submission', async () => {
    mockFetch({}, mockResult);

    const onComplete = jest.fn();
    render(
      <QuizWidget
        quizId="test-quiz"
        moduleId="BEG-01"
        lessonId="lesson-1"
        onComplete={onComplete}
      />
    );

    await waitFor(() => screen.getByText('What is AI?'));

    fireEvent.click(screen.getByText('Software that learns from data'));
    fireEvent.click(screen.getByText('A unit of text'));
    fireEvent.click(screen.getByRole('button', { name: /submit answers/i }));

    await waitFor(() => {
      expect(screen.getByText(/Well done! You passed/i)).toBeInTheDocument();
      expect(screen.getByText(/Score: 100%/i)).toBeInTheDocument();
    });

    expect(onComplete).toHaveBeenCalledWith(100, true);
  });

  test('shows fail result and retry button when score < pass score', async () => {
    const failResult = { ...mockResult, score: 50, passed: false };
    mockFetch({}, failResult);

    render(
      <QuizWidget quizId="test-quiz" moduleId="BEG-01" lessonId="lesson-1" passScore={70} />
    );

    await waitFor(() => screen.getByText('What is AI?'));
    fireEvent.click(screen.getByText('Software that learns from data'));
    fireEvent.click(screen.getByText('A unit of text'));
    fireEvent.click(screen.getByRole('button', { name: /submit answers/i }));

    await waitFor(() => {
      expect(screen.getByText(/Not quite/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    });
  });

  test('shows error message when quiz not found (404)', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({ error: 'Not found' }),
    });

    render(<QuizWidget quizId="nonexistent-quiz" moduleId="BEG-01" lessonId="lesson-1" />);

    await waitFor(() => {
      expect(screen.getByText(/Quiz unavailable/i)).toBeInTheDocument();
    });
  });
});
