import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_LESSONS,
  getAllGlossaryTerms,
  getLessonById,
  MODULES,
  TOTAL_QUIZ_QUESTIONS,
} from '../data/curriculum';
import { OFFICIAL_PLATFORMS, TOOL_GUIDES, TOOL_STAGES } from '../data/tools';
import { LEARNING_STAGES, getStageForModule, getStageProgress } from '../data/roadmap';
import {
  computeAchievements,
  createEmptyProgress,
  getAcademySummary,
  gradeQuiz,
  isModuleCompleted,
  PROGRESS_STORAGE_KEY,
} from './progress';
import { formatRtlText } from './bidi';
import { toggleWalkthroughStep } from './walkthrough';

test('curriculum contains 14 industry-aligned cybersecurity modules, 45 lessons, 84 quiz questions, and zero silly analogies', () => {
  assert.equal(MODULES.length, 14);
  assert.equal(ALL_LESSONS.length, 45);
  assert.equal(TOTAL_QUIZ_QUESTIONS, 84);
  assert.equal(PROGRESS_STORAGE_KEY, 'cyber_nexus_academy_progress_v2');

  const forbiddenFiller = [
    'تشبيه المطبخ',
    'شيل رام',
    'شنطة شفافة',
    'دفتر الحضور',
    'ستيكر علبة',
    'الاستيكر اللي على العلبة',
    'حارس عمارة',
  ];

  const serializedCurriculum = JSON.stringify(MODULES);
  for (const phrase of forbiddenFiller) {
    assert.equal(
      serializedCurriculum.includes(phrase),
      false,
      `Found forbidden filler phrase in curriculum: ${phrase}`,
    );
  }

  for (const mod of MODULES) {
    assert.ok(mod.quiz.length >= 6, `Module ${mod.id} should have >= 6 quiz questions`);
    assert.ok(mod.deepGuide, `Module ${mod.id} missing deepGuide`);
    assert.ok(mod.deepGuide.attackScenarios.length >= 2);
    assert.ok(mod.deepGuide.checklist.length >= 5);
    assert.ok(mod.deepGuide.commonMistakes.length >= 3);
    assert.ok(mod.deepGuide.careerRoles.length >= 2);
    assert.ok(mod.deepGuide.practicalChecks.length >= 1);

    for (const lesson of mod.lessons) {
      assert.ok(lesson.explanation.length >= 3);
      assert.ok(lesson.terms.length >= 3);
      assert.ok(lesson.reviewPoints.length >= 3);
      assert.ok(lesson.deepDive, `Lesson ${lesson.id} missing deepDive`);
      assert.ok(lesson.deepDive.howItWorksSteps.length >= 4);
      assert.ok(lesson.deepDive.attackerView.trim().length > 20);
      assert.ok(lesson.deepDive.defenderView.trim().length > 20);
      assert.ok(lesson.deepDive.miniCheck.question.trim().length > 10);
      assert.ok(lesson.deepDive.miniCheck.answer.trim().length > 15);
      assert.ok(lesson.handsOn, `Lesson ${lesson.id} missing handsOn guide`);
      assert.ok(lesson.handsOn.goal.trim().length > 20, `Lesson ${lesson.id} weak handsOn goal`);
      assert.ok(
        lesson.handsOn.whereToPractice.trim().length > 10,
        `Lesson ${lesson.id} missing whereToPractice`,
      );
      assert.ok(
        lesson.handsOn.steps.length >= 3,
        `Lesson ${lesson.id} should have >= 3 handsOn steps`,
      );
      assert.ok(
        lesson.handsOn.commonMistake.trim().length > 15,
        `Lesson ${lesson.id} missing commonMistake`,
      );
      for (const step of lesson.handsOn.steps) {
        assert.ok(step.title.trim().length > 5);
        assert.ok(step.instruction.trim().length > 15);
        assert.ok(step.explanation.trim().length > 15);
      }
    }
  }
});

test('key specialization modules (9 OWASP 2025, 11 Python, 13 DFIR) have 4 lessons each', () => {
  const m9 = MODULES.find((m) => m.id === 9);
  const m11 = MODULES.find((m) => m.id === 11);
  const m13 = MODULES.find((m) => m.id === 13);
  assert.ok(m9 && m9.lessons.length === 4 && m9.title.includes('OWASP Top 10:2025'));
  assert.ok(m11 && m11.lessons.length === 4 && m11.title.includes('Python'));
  assert.ok(m13 && m13.lessons.length === 4 && m13.title.includes('DFIR'));
});

test('quiz grading computes exact percentage, pass threshold, and preserves best score', () => {
  const m9 = MODULES.find((m) => m.id === 9)!;
  const answers: Record<string, number> = {};
  m9.quiz.forEach((q) => {
    answers[q.id] = q.correctIndex;
  });
  const firstAttempt = gradeQuiz(9, m9.quiz, answers);
  assert.equal(firstAttempt.lastScore, 100);
  assert.equal(firstAttempt.bestScore, 100);
  assert.equal(firstAttempt.passed, true);
  assert.equal(firstAttempt.attempts, 1);

  const wrongAnswers: Record<string, number> = {};
  m9.quiz.forEach((q) => {
    wrongAnswers[q.id] = (q.correctIndex + 1) % q.options.length;
  });
  const secondAttempt = gradeQuiz(9, m9.quiz, wrongAnswers, firstAttempt);
  assert.equal(secondAttempt.lastScore, 0);
  assert.equal(secondAttempt.bestScore, 100);
  assert.equal(secondAttempt.attempts, 2);
  assert.equal(secondAttempt.passed, true);
});

test('progress summary and achievements unlock properly for module 1 and specialization module 9', () => {
  const progress = createEmptyProgress();
  const m1 = MODULES[0];
  const m9 = MODULES.find((m) => m.id === 9)!;
  progress.completedLessons = [...m1.lessons.map((l) => l.id), ...m9.lessons.map((l) => l.id)];
  const rightAnswers = (modId: number) => {
    const mod = MODULES.find((m) => m.id === modId)!;
    return Object.fromEntries(mod.quiz.map((q) => [q.id, q.correctIndex]));
  };
  progress.quizResults[1] = gradeQuiz(1, m1.quiz, rightAnswers(1));
  progress.quizResults[9] = gradeQuiz(9, m9.quiz, rightAnswers(9));
  progress.completedLabs = ['tool-ubuntu'];

  assert.equal(isModuleCompleted(m1, progress), true);
  assert.equal(isModuleCompleted(m9, progress), true);
  const summary = getAcademySummary(progress);
  assert.equal(summary.completedLessonsCount, 7);
  assert.equal(summary.completedModulesCount, 2);
  assert.equal(summary.completedLabsCount, 1);

  const achievements = computeAchievements(progress);
  assert.equal(achievements.find((a) => a.id === 'first-lesson')?.unlocked, true);
  assert.equal(achievements.find((a) => a.id === 'quiz-starter')?.unlocked, true);
  assert.equal(achievements.find((a) => a.id === 'lab-practitioner')?.unlocked, true);
  assert.equal(achievements.find((a) => a.id === 'web-defender')?.unlocked, true);
  assert.equal(achievements.find((a) => a.id === 'python-automator')?.unlocked, false);
});

test('official tools hub provides 10 real HTTPS tool guides and 5 verified free practice platforms', () => {
  assert.equal(TOOL_STAGES.length, 4);
  assert.equal(TOOL_GUIDES.length, 10);
  assert.equal(OFFICIAL_PLATFORMS.length, 5);

  const seenToolIds = new Set<string>();
  for (const tool of TOOL_GUIDES) {
    assert.equal(seenToolIds.has(tool.id), false, `Duplicate tool id: ${tool.id}`);
    seenToolIds.add(tool.id);
    assert.match(tool.officialUrl, /^https:\/\//);
    if (tool.secondaryUrl) {
      assert.match(tool.secondaryUrl.url, /^https:\/\//);
    }
    assert.ok(tool.whatIsIt.trim().length > 30);
    assert.ok(tool.safetyNote.trim().length > 15);
    assert.ok(tool.installSteps.length >= 2);
    assert.ok(tool.firstUseSteps.length >= 2);
    assert.ok(
      MODULES.some((m) => m.id === tool.relatedModuleId),
      `Invalid relatedModuleId ${tool.relatedModuleId} on ${tool.id}`,
    );
  }

  for (const plat of OFFICIAL_PLATFORMS) {
    assert.match(plat.url, /^https:\/\//);
    assert.ok(plat.howToStart.length >= 1);
  }
});

test('learning roadmap organizes all 14 modules sequentially across 4 stages', () => {
  const allMappedIds = LEARNING_STAGES.flatMap((s) => s.moduleIds);
  assert.deepEqual(allMappedIds, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  assert.equal(getStageForModule(1).id, 1);
  assert.equal(getStageForModule(4).id, 2);
  assert.equal(getStageForModule(9).id, 3);
  assert.equal(getStageForModule(14).id, 4);

  const stage1Info = getStageProgress(LEARNING_STAGES[0], MODULES, createEmptyProgress());
  assert.equal(stage1Info.nextIncompleteLesson?.id, 'm1-l1');
  assert.equal(stage1Info.totalModules, 3);

  for (const stage of LEARNING_STAGES) {
    if (stage.recommendedLabId) {
      assert.ok(
        TOOL_GUIDES.some((t) => t.id === stage.recommendedLabId),
        `Unknown recommendedLabId ${stage.recommendedLabId}`,
      );
    }
  }
});

test('cybersecurity glossary exposes unique terms across all 14 modules linked to valid lessons', () => {
  const glossary = getAllGlossaryTerms();
  assert.ok(glossary.length >= 140, `Expected >= 140 unique glossary terms, got ${glossary.length}`);
  const seen = new Set<string>();
  for (const entry of glossary) {
    const key = entry.term.toLowerCase();
    assert.equal(seen.has(key), false, `Duplicate glossary term: ${entry.term}`);
    seen.add(key);
    assert.ok(entry.meaning.trim().length > 0);
    assert.ok(getLessonById(entry.lessonId), `Missing lesson ${entry.lessonId} for term ${entry.term}`);
  }
});

test('formatRtlText isolates OWASP Top 10:2025, MITRE ATT&CK, and Security+ cleanly without flipping trailing period', () => {
  const sample = formatRtlText('مبني على OWASP Top 10:2025 و MITRE ATT&CK و Security+.');
  assert.ok(sample.includes('\u2066OWASP Top 10:2025\u2069'));
  assert.ok(sample.includes('\u2066MITRE ATT&CK\u2069'));
  assert.ok(sample.includes('\u2066Security+\u2069.'));
});

test('all 45 lessons provide runnable hands-on commands and toggleWalkthroughStep tracks completion accurately', () => {
  const lessonsWithCommands = ALL_LESSONS.filter((l) =>
    l.handsOn?.steps.some((s) => Boolean(s.command?.trim())),
  );
  assert.equal(lessonsWithCommands.length, 45);

  let map = {};
  const r1 = toggleWalkthroughStep(map, 'm1-l1', 0, 2);
  assert.equal(r1.completedCount, 1);
  assert.equal(r1.allDone, false);

  const r2 = toggleWalkthroughStep(r1.nextMap, 'm1-l1', 1, 2);
  assert.equal(r2.completedCount, 2);
  assert.equal(r2.allDone, true);

  const r3 = toggleWalkthroughStep(r2.nextMap, 'm1-l1', 0, 2);
  assert.equal(r3.completedCount, 1);
  assert.equal(r3.allDone, false);
});
