import type { Lesson, Module, ModuleCategory } from '../types/academy';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';
import { MODULES_ADVANCED } from './modulesAdvanced';
import { BONUS_QUIZZES, MODULE_DEEP_GUIDES } from './moduleGuides';
import { LESSON_DEEP_DIVES_A } from './lessonDeepDivesA';
import { LESSON_DEEP_DIVES_B } from './lessonDeepDivesB';
import { HANDS_ON_A } from './handsOnA';
import { HANDS_ON_B } from './handsOnB';

const ALL_LESSON_DEEP_DIVES = {
  ...LESSON_DEEP_DIVES_A,
  ...LESSON_DEEP_DIVES_B,
};

const ALL_HANDS_ON_GUIDES = {
  ...HANDS_ON_A,
  ...HANDS_ON_B,
};

const RAW_MODULES: Module[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  ...MODULES_ADVANCED,
];

export const MODULES: Module[] = RAW_MODULES.map((mod) => ({
  ...mod,
  deepGuide: MODULE_DEEP_GUIDES[mod.id],
  quiz: [...mod.quiz, ...(BONUS_QUIZZES[mod.id] ?? [])],
  lessons: mod.lessons.map((lesson) => ({
    ...lesson,
    deepDive: ALL_LESSON_DEEP_DIVES[lesson.id],
    handsOn: ALL_HANDS_ON_GUIDES[lesson.id],
  })),
}));

export const ALL_LESSONS: Lesson[] = MODULES.flatMap((mod) => mod.lessons);
export const TOTAL_QUIZ_QUESTIONS: number = MODULES.reduce(
  (sum, mod) => sum + mod.quiz.length,
  0,
);

export const CATEGORY_LABELS: Record<ModuleCategory | 'all', string> = {
  all: 'الكل',
  basics: 'الأساسيات',
  systems: 'أنظمة التشغيل وLinux',
  networking: 'الشبكات',
  defense: 'الدفاع والتشفير',
  web: 'أمان الويب',
  automation: 'Python والأتمتة',
  forensics: 'التحليل الجنائي',
};

export function getModuleById(moduleId: number): Module | undefined {
  return MODULES.find((mod) => mod.id === moduleId);
}

export function getLessonById(lessonId: string): { module: Module; lesson: Lesson } | undefined {
  for (const mod of MODULES) {
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return { module: mod, lesson };
    }
  }
  return undefined;
}

export function getAdjacentLessons(lessonId: string): {
  prev: { moduleId: number; lessonId: string; title: string } | null;
  next: { moduleId: number; lessonId: string; title: string } | null;
} {
  const index = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (index === -1) {
    return { prev: null, next: null };
  }
  const prevLesson = index > 0 ? ALL_LESSONS[index - 1] : null;
  const nextLesson = index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : null;
  return {
    prev: prevLesson
      ? { moduleId: prevLesson.moduleId, lessonId: prevLesson.id, title: prevLesson.title }
      : null,
    next: nextLesson
      ? { moduleId: nextLesson.moduleId, lessonId: nextLesson.id, title: nextLesson.title }
      : null,
  };
}

export interface GlossaryEntry {
  term: string;
  meaning: string;
  moduleId: number;
  moduleTitle: string;
  lessonId: string;
  lessonTitle: string;
}

export function getAllGlossaryTerms(): GlossaryEntry[] {
  const seen = new Set<string>();
  const entries: GlossaryEntry[] = [];
  for (const mod of MODULES) {
    for (const lesson of mod.lessons) {
      for (const item of lesson.terms) {
        const key = item.term.trim().toLowerCase();
        if (!key || seen.has(key)) continue;
        seen.add(key);
        entries.push({
          term: item.term,
          meaning: item.meaning,
          moduleId: mod.id,
          moduleTitle: mod.title,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
        });
      }
    }
  }
  return entries.sort((a, b) => a.term.localeCompare(b.term, 'en'));
}
