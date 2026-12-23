export type ModuleCategory =
  | 'basics'
  | 'systems'
  | 'networking'
  | 'defense'
  | 'web'
  | 'automation'
  | 'forensics';

export type DifficultyLevel = 'مبتدئ' | 'متوسط' | 'متقدم';

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface CodeExample {
  label: string;
  language: string;
  code: string;
  explanation: string;
}

export interface LessonDeepDive {
  howItWorksSteps: string[];
  attackerView: string;
  defenderView: string;
  miniCheck: {
    question: string;
    answer: string;
  };
  extraCodeExample?: CodeExample;
}

export interface AttackScenario {
  title: string;
  howItHappens: string;
  rootCause: string;
  howToStopIt: string;
}

export interface ModuleCommandItem {
  command: string;
  description: string;
  whereToRun: string;
}

export interface ModuleDeepGuide {
  cyberAngle: string;
  careerRoles: string[];
  attackScenarios: AttackScenario[];
  checklist: string[];
  commonMistakes: {
    mistake: string;
    fix: string;
  }[];
  practicalChecks: ModuleCommandItem[];
}

export interface HandsOnStep {
  title: string;
  instruction: string;
  command?: string;
  expectedOutput?: string;
  explanation: string;
}

export interface HandsOnGuide {
  goal: string;
  whereToPractice: string;
  steps: HandsOnStep[];
  commonMistake: string;
  selfCheck?: {
    question: string;
    answer: string;
  };
}

export interface Lesson {
  id: string;
  moduleId: number;
  order: number;
  title: string;
  englishSubtitle: string;
  durationMinutes: number;
  summary: string;
  explanation: string[];
  realWorldExample: {
    title: string;
    story: string;
    takeaway: string;
  };
  terms: GlossaryTerm[];
  codeExample?: CodeExample;
  practicalTask: {
    title: string;
    steps: string[];
    expectedOutcome: string;
  };
  reviewPoints: string[];
  deepDive?: LessonDeepDive;
  handsOn?: HandsOnGuide;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Module {
  id: number;
  slug: string;
  title: string;
  englishTitle: string;
  category: ModuleCategory;
  difficulty: DifficultyLevel;
  summary: string;
  estimatedHours: number;
  isNew?: boolean;
  coverImage?: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  deepGuide?: ModuleDeepGuide;
}

export interface VirtualFile {
  path: string;
  content: string;
  permissions: string;
  size: number;
  modified: string;
  sha256: string;
}

export interface LabTask {
  id: string;
  title: string;
  instruction: string;
  hint: string;
  commandExample: string;
  explanation: string;
  matchType: 'command-prefix' | 'command-contains' | 'output-contains' | 'command-and-arg';
  pattern: string;
  argPattern?: string;
}

export interface LabScenario {
  id: string;
  title: string;
  englishTitle: string;
  category: 'linux' | 'web' | 'automation' | 'forensics';
  difficulty: DifficultyLevel;
  relatedModuleId: number;
  isNew?: boolean;
  summary: string;
  objective: string;
  safetyNote: string;
  initialDir: string;
  files: VirtualFile[];
  tasks: LabTask[];
  expectedTakeaway: string;
}

export interface QuizResultRecord {
  moduleId: number;
  bestScore: number;
  lastScore: number;
  attempts: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  completedAt: string;
}

export interface StudentProgress {
  completedLessons: string[];
  completedTasks: string[];
  quizResults: Record<number, QuizResultRecord>;
  completedLabs: string[];
  completedLabTasks: Record<string, string[]>;
  lastLessonId: string | null;
  lastModuleId: number | null;
  lastVisitedAt: string | null;
  tutorQuestionsCount: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressText: string;
  accent: 'cyan' | 'blue' | 'purple';
}

export interface TutorSuggestedLesson {
  lessonId: string;
  moduleId: number;
  title: string;
  reason: string;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  content: string;
  timestamp: string;
  suggestedLessons?: TutorSuggestedLesson[];
}

export type AppRoute =
  | 'dashboard'
  | 'curriculum'
  | 'lesson'
  | 'quiz'
  | 'labs'
  | 'tutor'
  | 'progress';
