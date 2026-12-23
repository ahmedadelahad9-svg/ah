import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  HelpCircle,
  Shield,
  ShieldAlert,
  Wrench,
  MessageSquareText,
} from 'lucide-react';
import type { StudentProgress } from '../types/academy';
import { getAdjacentLessons, getLessonById } from '../data/curriculum';
import { getStageForModule } from '../data/roadmap';
import { TOOL_GUIDES } from '../data/tools';
import { formatRtlText } from '../utils/bidi';
import { HandsOnWalkthrough } from './HandsOnWalkthrough';

interface LessonViewProps {
  lessonId: string;
  progress: StudentProgress;
  onToggleLessonComplete: (lessonId: string) => void;
  onToggleTaskComplete: (lessonId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (moduleId: number) => void;
  onOpenLab: (labId: string) => void;
  onAskTutor: (lessonId: string, contextText: string) => void;
  onBackToCurriculum: () => void;
}

export function LessonView({
  lessonId,
  progress,
  onToggleLessonComplete,
  onToggleTaskComplete,
  onOpenLesson,
  onOpenQuiz,
  onOpenLab,
  onAskTutor,
  onBackToCurriculum,
}: LessonViewProps) {
  const [copied, setCopied] = useState(false);
  const [showMiniAnswer, setShowMiniAnswer] = useState(false);
  useEffect(() => {
    setCopied(false);
    setShowMiniAnswer(false);
  }, [lessonId]);
  const found = getLessonById(lessonId);

  if (!found) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-slate-100">الدرس غير موجود.</p>
        <button
          type="button"
          onClick={onBackToCurriculum}
          className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 cursor-pointer"
        >
          الرجوع للمنهج
        </button>
      </div>
    );
  }

  const { module: mod, lesson } = found;
  const stage = getStageForModule(mod.id);
  const isCompleted = progress.completedLessons.includes(lesson.id);
  const isTaskDone = progress.completedTasks.includes(lesson.id);
  const adjacent = getAdjacentLessons(lesson.id);
  const relatedTool = TOOL_GUIDES.find((tool) => tool.relatedModuleId === mod.id);
  const isLastLessonInModule = mod.lessons[mod.lessons.length - 1]?.id === lesson.id;

  const handleCompleteAndNext = () => {
    if (!isCompleted) {
      onToggleLessonComplete(lesson.id);
    }
    if (isLastLessonInModule) {
      onOpenQuiz(mod.id);
    } else if (adjacent.next) {
      onOpenLesson(adjacent.next.lessonId);
    }
  };

  const activeCodeExample = lesson.codeExample ?? lesson.deepDive?.extraCodeExample;

  const handleCopyCode = async () => {
    if (!activeCodeExample) return;
    try {
      await navigator.clipboard.writeText(activeCodeExample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Breadcrumb & Stage Position */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <button
            type="button"
            onClick={onBackToCurriculum}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>العودة للمنهج</span>
          </button>
          <p className="text-xs text-slate-400">
            المرحلة {stage.id} ({stage.levelLabel})
            <span className="mx-1.5" aria-hidden="true">·</span>
            الوحدة {mod.id} من 14
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="tabular-nums">{lesson.durationMinutes} دقيقة</span>
          </p>
        </div>

        {/* In-module Lesson Switcher */}
        <nav
          aria-label="دروس هذه الوحدة"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {mod.lessons.map((item) => {
            const active = item.id === lesson.id;
            const done = progress.completedLessons.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLesson(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-slate-950'
                    : done
                      ? 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:border-emerald-400/60'
                      : 'border border-slate-800 bg-[#0f172a] text-slate-300 hover:border-slate-600'
                }`}
              >
                <bdi dir="ltr" className="tabular-nums">
                  {mod.id}.{item.order}
                </bdi>
                <span className="truncate max-w-[160px]">{formatRtlText(item.title)}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onOpenQuiz(mod.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/20 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>اختبار الوحدة</span>
          </button>
        </nav>
      </div>

      {/* Lesson Header */}
      <header className="space-y-3 border-b border-slate-800 pb-6">
        <p className="text-xs font-medium text-cyan-300">
          {mod.title} · الدرس {lesson.order} من {mod.lessons.length}
          <span className="mx-1.5" aria-hidden="true">·</span>
          <bdi dir="ltr">{lesson.englishSubtitle}</bdi>
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight text-slate-50">
          {formatRtlText(lesson.title)}
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          {formatRtlText(lesson.summary)}
        </p>
        {lesson.handsOn && (
          <div className="pt-2">
            <a
              href="#hands-on-heading"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs sm:text-sm font-bold text-cyan-200 hover:bg-cyan-500/20 transition-colors"
            >
              <span>ابدأ التطبيق العملي ({lesson.handsOn.steps.length} خطوات)</span>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      {/* Main Explanation */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-50">الشرح المبسط</h2>
        <div className="space-y-4 text-base leading-8 text-slate-200 max-w-[72ch]">
          {lesson.explanation.map((paragraph, idx) => (
            <p key={idx}>{formatRtlText(paragraph)}</p>
          ))}
        </div>
      </section>

      {/* Interactive Hands-on Step-by-Step Guide (How to actually DO it) */}
      {lesson.handsOn && (
        <HandsOnWalkthrough
          lessonId={lesson.id}
          guide={lesson.handsOn}
          relatedTool={relatedTool ? { id: relatedTool.id, name: relatedTool.name } : undefined}
          onOpenLab={onOpenLab}
          onAllStepsCompleted={() => {
            if (!isTaskDone) {
              onToggleTaskComplete(lesson.id);
            }
          }}
        />
      )}

      {/* Step-by-step How It Works (A -> Z) */}
      {lesson.deepDive && lesson.deepDive.howItWorksSteps.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-50">
            إزاي بتشتغل من جوه خطوة بخطوة (من أ إلى ي)
          </h2>
          <ol className="space-y-3">
            {lesson.deepDive.howItWorksSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3.5 rounded-xl border border-[#1e293b] bg-[#0f172a] p-4"
              >
                <span
                  dir="ltr"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-xs font-bold text-cyan-300 tabular-nums mt-0.5"
                >
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base leading-7 text-slate-200">
                  {formatRtlText(step)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Real World Example */}
      <section className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-3">
        <p className="text-xs font-semibold text-sky-300">سيناريو عملي من سوق العمل</p>
        <h2 className="font-display text-lg font-bold text-slate-50">
          {formatRtlText(lesson.realWorldExample.title)}
        </h2>
        <p className="text-sm sm:text-base leading-7 text-slate-300">
          {formatRtlText(lesson.realWorldExample.story)}
        </p>
        <p className="pt-2 border-t border-slate-800 text-sm font-semibold text-cyan-200">
          الخلاصة العملية: {formatRtlText(lesson.realWorldExample.takeaway)}
        </p>
      </section>

      {/* Attacker vs Defender Perspective */}
      {lesson.deepDive && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-5 space-y-2">
            <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-amber-200">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>المهاجم بيبص لها إزاي؟</span>
            </h2>
            <p className="text-sm leading-7 text-slate-200">
              {formatRtlText(lesson.deepDive.attackerView)}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.05] p-5 space-y-2">
            <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-emerald-200">
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>المدافع بيحميها إزاي؟</span>
            </h2>
            <p className="text-sm leading-7 text-slate-200">
              {formatRtlText(lesson.deepDive.defenderView)}
            </p>
          </div>
        </section>
      )}

      {/* Code / Command Example (Strictly LTR) */}
      {activeCodeExample && (
        <section className="rounded-2xl border border-[#1e293b] bg-[#0b1120] overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#0f172a] px-4 py-3">
            <span className="text-xs font-semibold text-slate-200">
              {formatRtlText(activeCodeExample.label)}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>نسخ</span>
                </>
              )}
            </button>
          </div>
          <pre
            dir="ltr"
            className="overflow-x-auto p-5 text-left text-xs sm:text-sm leading-6 text-cyan-100 font-mono"
          >
            <code>{activeCodeExample.code}</code>
          </pre>
          <p className="border-t border-slate-800 bg-[#0f172a]/70 px-5 py-3 text-xs sm:text-sm text-slate-300">
            {formatRtlText(activeCodeExample.explanation)}
          </p>
        </section>
      )}

      {/* Key Technical Terms */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-50">أهم المصطلحات</h2>
        <div className="overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0f172a]">
          <table className="w-full text-right text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs text-slate-400">
                <th className="px-5 py-3 font-medium">المصطلح</th>
                <th className="px-5 py-3 font-medium">المعنى المبسط</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {lesson.terms.map((item) => (
                <tr key={item.term}>
                  <td className="px-5 py-3.5 font-mono text-xs sm:text-sm font-semibold text-cyan-300 whitespace-nowrap">
                    <bdi dir="ltr">{item.term}</bdi>
                  </td>
                  <td className="px-5 py-3.5 text-slate-200">{item.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Practical Task */}
      <section className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-violet-300 mb-1">المهمة التطبيقية</p>
            <h2 className="font-display text-lg font-bold text-slate-50">
              {lesson.practicalTask.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onToggleTaskComplete(lesson.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
              isTaskDone
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                : 'border border-slate-700 text-slate-200 hover:border-cyan-400/60'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{isTaskDone ? 'نفذت المهمة' : 'علّم المهمة كمكتملة'}</span>
          </button>
        </div>

        <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-slate-200 leading-7">
          {lesson.practicalTask.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <p className="pt-2 border-t border-slate-800 text-xs sm:text-sm text-slate-300">
          النتيجة المتوقعة: {lesson.practicalTask.expectedOutcome}
        </p>

        {relatedTool && (
          <button
            type="button"
            onClick={() => onOpenLab(relatedTool.id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-xs font-bold text-cyan-300 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>
              تحميل وتجهيز أداة التطبيق: <bdi dir="ltr">{relatedTool.name}</bdi>
            </span>
          </button>
        )}
      </section>

      {/* Interactive Quick Understanding Check */}
      {lesson.deepDive && (
        <section className="rounded-2xl border border-violet-500/35 bg-[#121427] p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-300">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>اختبر فهمك السريع قبل ما تكمل</span>
              </p>
              <p className="text-sm sm:text-base font-semibold text-slate-100 leading-7">
                {formatRtlText(lesson.deepDive.miniCheck.question)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowMiniAnswer((prev) => !prev)}
            className="rounded-lg border border-violet-400/50 bg-violet-500/15 px-4 py-2 text-xs font-bold text-violet-100 hover:bg-violet-500/25 transition-colors cursor-pointer"
          >
            {showMiniAnswer ? 'إخفاء الإجابة' : 'اعرض الإجابة والشرح'}
          </button>
          {showMiniAnswer && (
            <p className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 text-sm leading-7 text-emerald-200">
              {formatRtlText(lesson.deepDive.miniCheck.answer)}
            </p>
          )}
        </section>
      )}

      {/* Review Points */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-slate-50">نقاط سريعة للمراجعة</h2>
        <ul className="space-y-2 text-sm sm:text-base text-slate-200 leading-7 list-disc list-inside">
          {lesson.reviewPoints.map((point, idx) => (
            <li key={idx}>{formatRtlText(point)}</li>
          ))}
        </ul>
      </section>

      {/* Completion & Guided Next Step Bar */}
      <section className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCompleteAndNext}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>
              {isLastLessonInModule
                ? isCompleted
                  ? 'انتقل لاختبار الوحدة'
                  : 'أتممت الدرس ← اختبار الوحدة'
                : isCompleted
                  ? 'الدرس التالي'
                  : 'أتممت الدرس ← التالي'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleLessonComplete(lesson.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isCompleted
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-slate-700 text-slate-200 hover:border-cyan-400/60'
            }`}
          >
            <span>{isCompleted ? 'إلغاء علامة الإتمام' : 'علّم كمكتمل فقط'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskTutor(
              lesson.id,
              `الوحدة ${mod.id}: ${mod.title} — الدرس: ${lesson.title} (${lesson.englishSubtitle}). الملخص: ${lesson.summary}`,
            )
          }
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-sky-400/60 hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          <span>اسأل المدرس الذكي</span>
        </button>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="التنقل بين الدروس"
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-800"
      >
        {adjacent.prev ? (
          <button
            type="button"
            onClick={() => onOpenLesson(adjacent.prev!.lessonId)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0f172a] px-4 py-3 text-right text-sm text-slate-200 hover:border-cyan-500/40 transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-xs text-slate-400">الدرس السابق</span>
              <span className="font-semibold">{adjacent.prev.title}</span>
            </span>
          </button>
        ) : (
          <div />
        )}

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          {isLastLessonInModule && (
            <button
              type="button"
              onClick={() => onOpenQuiz(mod.id)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/50 bg-violet-500/15 px-5 py-3 text-sm font-bold text-violet-200 hover:bg-violet-500/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>ابدأ اختبار الوحدة {mod.id}</span>
            </button>
          )}
          {adjacent.next && (
            <button
              type="button"
              onClick={() => onOpenLesson(adjacent.next!.lessonId)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0f172a] px-4 py-3 text-right text-sm text-slate-200 hover:border-cyan-500/40 transition-colors cursor-pointer"
            >
              <span>
                <span className="block text-xs text-slate-400">الدرس التالي</span>
                <span className="font-semibold">{adjacent.next.title}</span>
              </span>
              <ArrowLeft className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
