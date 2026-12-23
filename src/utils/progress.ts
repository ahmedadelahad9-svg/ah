import type {
  Achievement,
  Module,
  QuizQuestion,
  QuizResultRecord,
  StudentProgress,
} from '../types/academy';
import { ALL_LESSONS, MODULES } from '../data/curriculum';
import { TOOL_GUIDES } from '../data/tools';

export const PROGRESS_STORAGE_KEY = 'cyber_nexus_academy_progress_v2';

export function createEmptyProgress(): StudentProgress {
  return {
    completedLessons: [],
    completedTasks: [],
    quizResults: {},
    completedLabs: [],
    completedLabTasks: {},
    lastLessonId: null,
    lastModuleId: null,
    lastVisitedAt: null,
    tutorQuestionsCount: 0,
  };
}

export function loadProgress(): StudentProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createEmptyProgress();
    }
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedTasks: Array.isArray(parsed.completedTasks) ? parsed.completedTasks : [],
      quizResults: parsed.quizResults && typeof parsed.quizResults === 'object' ? parsed.quizResults : {},
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      completedLabTasks:
        parsed.completedLabTasks && typeof parsed.completedLabTasks === 'object'
          ? parsed.completedLabTasks
          : {},
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
      lastModuleId: typeof parsed.lastModuleId === 'number' ? parsed.lastModuleId : null,
      lastVisitedAt: typeof parsed.lastVisitedAt === 'string' ? parsed.lastVisitedAt : null,
      tutorQuestionsCount: typeof parsed.tutorQuestionsCount === 'number' ? parsed.tutorQuestionsCount : 0,
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode failures gracefully
  }
}

export function gradeQuiz(
  moduleId: number,
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
  previous?: QuizResultRecord,
): QuizResultRecord {
  const totalQuestions = questions.length;
  const correctCount = questions.reduce(
    (sum, q) => (selectedAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
    0,
  );
  const lastScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const bestScore = Math.max(previous?.bestScore ?? 0, lastScore);
  return {
    moduleId,
    bestScore,
    lastScore,
    attempts: (previous?.attempts ?? 0) + 1,
    correctCount,
    totalQuestions,
    passed: bestScore >= 60,
    completedAt: new Date().toISOString(),
  };
}

export function isModuleCompleted(mod: Module, progress: StudentProgress): boolean {
  const allLessonsDone = mod.lessons.every((lesson) =>
    progress.completedLessons.includes(lesson.id),
  );
  const quizPassed = Boolean(progress.quizResults[mod.id]?.passed);
  return allLessonsDone && quizPassed;
}

export function getModuleCompletionPercent(mod: Module, progress: StudentProgress): number {
  const totalItems = mod.lessons.length + 1; // lessons + quiz
  const completedLessonsCount = mod.lessons.filter((lesson) =>
    progress.completedLessons.includes(lesson.id),
  ).length;
  const quizPoint = progress.quizResults[mod.id]?.passed ? 1 : 0;
  return Math.round(((completedLessonsCount + quizPoint) / totalItems) * 100);
}

export function getAcademySummary(progress: StudentProgress) {
  const totalLessons = ALL_LESSONS.length;
  const completedLessonsCount = progress.completedLessons.filter((id) =>
    ALL_LESSONS.some((l) => l.id === id),
  ).length;
  const totalModules = MODULES.length;
  const completedModulesCount = MODULES.filter((m) => isModuleCompleted(m, progress)).length;
  const passedQuizzesCount = Object.values(progress.quizResults).filter((r) => r.passed).length;
  const quizValues = Object.values(progress.quizResults);
  const averageQuizScore =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((sum, r) => sum + r.bestScore, 0) / quizValues.length)
      : 0;
  const completedLabsCount = progress.completedLabs.length;
  const overallPercent =
    totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

  return {
    totalLessons,
    completedLessonsCount,
    totalModules,
    completedModulesCount,
    passedQuizzesCount,
    averageQuizScore,
    totalLabs: TOOL_GUIDES.length,
    completedLabsCount,
    overallPercent,
  };
}

export function computeAchievements(progress: StudentProgress): Achievement[] {
  const summary = getAcademySummary(progress);
  const webDone = MODULES.find((m) => m.id === 9);
  const pythonDone = MODULES.find((m) => m.id === 11);
  const forensicsDone = MODULES.find((m) => m.id === 13);

  return [
    {
      id: 'first-lesson',
      title: 'أول خطوة دفاعية',
      description: 'أكمل أول درس ليك داخل الأكاديمية.',
      unlocked: summary.completedLessonsCount >= 1,
      progressText: `${Math.min(summary.completedLessonsCount, 1)} / 1 درس`,
      accent: 'cyan',
    },
    {
      id: 'ten-lessons',
      title: 'متعلم مثابر',
      description: 'أنهي 10 دروس من المنهج التعليمي.',
      unlocked: summary.completedLessonsCount >= 10,
      progressText: `${Math.min(summary.completedLessonsCount, 10)} / 10 دروس`,
      accent: 'blue',
    },
    {
      id: 'quiz-starter',
      title: 'اجتياز أول اختبار',
      description: 'انجح في اختبار وحدة واحد بنسبة 60% أو أعلى.',
      unlocked: summary.passedQuizzesCount >= 1,
      progressText: `${Math.min(summary.passedQuizzesCount, 1)} / 1 اختبار`,
      accent: 'cyan',
    },
    {
      id: 'lab-practitioner',
      title: 'جاهز للتطبيق العملي',
      description: 'ثبّت وجرّب أول أداة رسمية من قسم الأدوات والتطبيق.',
      unlocked: summary.completedLabsCount >= 1,
      progressText: `${Math.min(summary.completedLabsCount, 1)} / 1 أداة`,
      accent: 'blue',
    },
    {
      id: 'web-defender',
      title: 'حارس تطبيقات الويب',
      description: 'أنهي الوحدة 9 كاملة (OWASP Top 10:2025 + الاختبار).',
      unlocked: Boolean(webDone && isModuleCompleted(webDone, progress)),
      progressText: `${webDone ? getModuleCompletionPercent(webDone, progress) : 0}%`,
      accent: 'cyan',
    },
    {
      id: 'python-automator',
      title: 'مهندس الأتمتة الدفاعية',
      description: 'أنهي الوحدة 11 كاملة (Python والأتمتة الدفاعية).',
      unlocked: Boolean(pythonDone && isModuleCompleted(pythonDone, progress)),
      progressText: `${pythonDone ? getModuleCompletionPercent(pythonDone, progress) : 0}%`,
      accent: 'purple',
    },
    {
      id: 'forensics-analyst',
      title: 'محقق الأدلة الرقمية',
      description: 'أنهي الوحدة 13 كاملة (الاستجابة للحوادث والتحليل الجنائي).',
      unlocked: Boolean(forensicsDone && isModuleCompleted(forensicsDone, progress)),
      progressText: `${forensicsDone ? getModuleCompletionPercent(forensicsDone, progress) : 0}%`,
      accent: 'purple',
    },
    {
      id: 'full-academy',
      title: 'تخرج CYBER NEXUS',
      description: 'أكمل جميع الوحدات الـ 14 والاختبارات.',
      unlocked: summary.completedModulesCount === summary.totalModules,
      progressText: `${summary.completedModulesCount} / ${summary.totalModules} وحدة`,
      accent: 'cyan',
    },
  ];
}

export function getSuggestedNextLessons(progress: StudentProgress, limit = 3) {
  const uncompleted = ALL_LESSONS.filter((l) => !progress.completedLessons.includes(l.id));
  if (uncompleted.length === 0) return [];

  // Prioritize the next lesson inside the last visited module if unfinished
  if (progress.lastModuleId) {
    const inCurrentMod = uncompleted.filter((l) => l.moduleId === progress.lastModuleId);
    const others = uncompleted.filter((l) => l.moduleId !== progress.lastModuleId);
    return [...inCurrentMod, ...others].slice(0, limit);
  }

  return uncompleted.slice(0, limit);
}
