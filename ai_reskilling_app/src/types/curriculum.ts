// ─── Curriculum Data Types ────────────────────────────────────────────────────
// These types match the parsed structure of ai_reskilling_curriculum.md

export interface InteractiveElement {
  type: string;           // e.g. 'quiz_widget', 'code_editor', 'prompt_sandbox'
  id: string;             // unique element ID from curriculum
  props: Record<string, string>;
}

export interface Lesson {
  id: string;             // e.g. 'BEG-01-L1-1'
  lessonNumber: string;   // e.g. '1.1'
  title: string;
  interactiveElements: InteractiveElement[];
}

export interface Module {
  id: string;             // e.g. 'BEG-01', 'INT-05', 'ADV-10'
  title: string;
  level: string;          // 'beginner' | 'intermediate' | 'advanced'
  objective: string;
  sources: string[];      // e.g. ['TOKYO_METRO', 'UTOKYO']
  estimatedHours: number;
  lessons: Lesson[];
  content: string;        // processed markdown (INTERACTIVE comments → code fences)
}

export interface Level {
  id: string;             // 'beginner' | 'intermediate' | 'advanced'
  name: string;           // e.g. 'Level 1: Beginner'
  description: string;
  modules: Module[];
}

export interface CurriculumData {
  version: string;
  levels: Level[];
}

// ─── Progress Types ───────────────────────────────────────────────────────────

export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export interface LessonProgress {
  lessonId: string;
  status: LessonStatus;
  score?: number;          // quiz score 0-100
  completedAt?: string;
}

export interface ModuleProgress {
  moduleId: string;
  status: LessonStatus;
  lessonsCompleted: number;
  totalLessons: number;
  percentComplete: number;
  lessonProgress: Record<string, LessonProgress>;
  startedAt?: string;
  completedAt?: string;
}

export interface UserProgress {
  userId?: string;
  totalModulesCompleted: number;
  totalLessonsCompleted: number;
  badgesEarned: string[];
  moduleProgress: Record<string, ModuleProgress>;
  lastActivityAt: string;
}

// ─── Quiz Types ───────────────────────────────────────────────────────────────

export interface QuizQuestion {
  id: string;
  quizId: string;         // matches id in <!-- INTERACTIVE: quiz_widget | id="..." -->
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizSubmission {
  quizId: string;
  answers: number[];      // selected option indices
  lessonId: string;
  moduleId: string;
}

export interface QuizResult {
  score: number;          // 0-100
  passed: boolean;
  correctCount: number;
  totalCount: number;
  feedback: { questionId: string; correct: boolean; explanation: string }[];
}

// ─── Badge Types ──────────────────────────────────────────────────────────────

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;           // emoji or icon name
  earnedCondition: string;
}

export const BADGES: Badge[] = [
  {
    id: 'beginner-complete',
    name: 'AI Foundations',
    description: 'Completed all Beginner level modules',
    icon: '🌱',
    earnedCondition: 'Complete all 4 Beginner modules',
  },
  {
    id: 'intermediate-complete',
    name: 'AI Builder',
    description: 'Completed all Intermediate level modules',
    icon: '⚙️',
    earnedCondition: 'Complete all 5 Intermediate modules',
  },
  {
    id: 'advanced-complete',
    name: 'AI Architect',
    description: 'Completed all Advanced level modules',
    icon: '🏆',
    earnedCondition: 'Complete all 4 Advanced modules',
  },
  {
    id: 'first-code',
    name: 'First Code',
    description: 'Ran your first code in the editor',
    icon: '💻',
    earnedCondition: 'Complete first code editor exercise',
  },
  {
    id: 'api-caller',
    name: 'API Caller',
    description: 'Made your first AI API call',
    icon: '🔌',
    earnedCondition: 'Complete Module INT-06',
  },
  {
    id: 'agent-builder',
    name: 'Agent Builder',
    description: 'Built your first AI agent',
    icon: '🤖',
    earnedCondition: 'Complete Module INT-08',
  },
  {
    id: 'capstone',
    name: 'Certified AI Practitioner',
    description: 'Completed the full curriculum and capstone project',
    icon: '🎓',
    earnedCondition: 'Complete Module ADV-13 with score ≥ 85',
  },
];
