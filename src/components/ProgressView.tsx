import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw } from 'lucide-react';
import type { StudentProgress } from '../types/academy';
import { MODULES } from '../data/curriculum';
import { getStageProgress, LEARNING_STAGES } from '../data/roadmap';
import {
  computeAchievements,
  getAcademySummary,
  getModuleCompletionPercent,
  isModuleCompleted,
} from '../utils/progress';

interface ProgressViewProps {
  progress: StudentProgress;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (moduleId: number) => void;
  onResetProgress: () => void;
}

export function ProgressView({
  progress,
  onOpenLesson,
  onOpenQuiz,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const summary = getAcademySummary(progress);
  const achievements = computeAchievements(progress);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-50">
            التقدم وسجل الإنجازات
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            كل تقدمك بيتحفظ تلقائيًا داخل المتصفح عشان تكمل من آخر نقطة في أي وقت
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmingReset(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-rose-500/60 hover:text-rose-200 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>إعادة ضبط التقدم</span>
        </button>
      </div>

      {/* Inline Reset Confirmation Dialog (never window.confirm) */}
      {confirmingReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="rounded-2xl border border-rose-500/40 bg-[#14111d] p-6 space-y-4"
        >
          <h2 id="reset-dialog-title" className="font-display text-lg font-bold text-rose-200">
            تأكيد مسح سجل التقدم
          </h2>
          <p className="text-sm text-slate-200">
            هيتم مسح الدروس المكتملة، نتائج الاختبارات، وتقدم تجهيز الأدوات المحفوظة محليًا على الجهاز ده.
            هل أنت متأكد؟
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmingReset(false);
              }}
              className="rounded-lg bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-400 cursor-pointer"
            >
              نعم، امسح التقدم
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* Summary Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
          <p className="text-xs text-slate-400 mb-1">الإنجاز الكلي</p>
          <p className="font-display text-3xl font-bold text-cyan-300 tabular-nums">
            {summary.overallPercent}%
          </p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
          <p className="text-xs text-slate-400 mb-1">الدروس المكتملة</p>
          <p className="font-display text-3xl font-bold text-slate-50 tabular-nums">
            <bdi dir="ltr">
              {summary.completedLessonsCount} / {summary.totalLessons}
            </bdi>
          </p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
          <p className="text-xs text-slate-400 mb-1">الاختبارات المجتازة</p>
          <p className="font-display text-3xl font-bold text-sky-300 tabular-nums">
            <bdi dir="ltr">
              {summary.passedQuizzesCount} / {summary.totalModules}
            </bdi>
          </p>
        </div>
        <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
          <p className="text-xs text-slate-400 mb-1">الأدوات التي تم تجهيزها</p>
          <p className="font-display text-3xl font-bold text-violet-300 tabular-nums">
            <bdi dir="ltr">
              {summary.completedLabsCount} / {summary.totalLabs}
            </bdi>
          </p>
        </div>
      </section>

      {/* Achievements Gallery */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-50 flex items-center gap-2">
          <Award className="h-5 w-5 text-cyan-400" aria-hidden="true" />
          <span>الإنجازات والشارات</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`rounded-2xl border p-5 space-y-2 ${
                ach.unlocked
                  ? 'border-cyan-500/40 bg-[#111c33]'
                  : 'border-[#1e293b] bg-[#0f172a]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  {ach.progressText}
                </span>
                {ach.unlocked && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-label="تم فتح الإنجاز" />
                )}
              </div>
              <h3 className={`font-display text-base font-bold ${ach.unlocked ? 'text-cyan-200' : 'text-slate-100'}`}>
                {ach.title}
              </h3>
              <p className="text-xs leading-6 text-slate-300">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Module Breakdown Grouped by Stage */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-slate-50">
          تقدمك عبر المراحل الأربعة والـ 14 وحدة
        </h2>
        <div className="space-y-6">
          {LEARNING_STAGES.map((stage) => {
            const stageInfo = getStageProgress(stage, MODULES, progress);
            return (
              <div
                key={stage.id}
                className="overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0f172a]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0b1120] px-5 py-4">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-50">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {stage.levelLabel} · {stageInfo.completedLessons} / {stageInfo.totalLessons} درس
                    </p>
                  </div>
                  <span className="text-sm font-bold text-cyan-300 tabular-nums">
                    {stageInfo.averagePercent}%
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-xs text-slate-400">
                        <th className="px-5 py-3 font-medium">الوحدة</th>
                        <th className="px-5 py-3 font-medium">الدروس</th>
                        <th className="px-5 py-3 font-medium">الاختبار</th>
                        <th className="px-5 py-3 font-medium">الإنجاز</th>
                        <th className="px-5 py-3 font-medium">إجراء</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {stageInfo.stageModules.map((mod) => {
                        const doneCount = mod.lessons.filter((l) =>
                          progress.completedLessons.includes(l.id),
                        ).length;
                        const quizRec = progress.quizResults[mod.id];
                        const pct = getModuleCompletionPercent(mod, progress);
                        const complete = isModuleCompleted(mod, progress);

                        return (
                          <tr key={mod.id} className="hover:bg-slate-800/30">
                            <td className="px-5 py-3.5 font-semibold text-slate-100">
                              {mod.id}. {mod.title}
                              {complete && (
                                <span className="mr-2 text-xs font-normal text-emerald-300">
                                  (مكتملة)
                                </span>
                              )}
                            </td>
                            <td className="px-5 py-3.5 text-slate-300 tabular-nums whitespace-nowrap">
                              {doneCount} / {mod.lessons.length}
                            </td>
                            <td className="px-5 py-3.5 text-slate-300 tabular-nums whitespace-nowrap">
                              {quizRec ? `${quizRec.bestScore}%` : 'لم يُحل'}
                            </td>
                            <td className="px-5 py-3.5 min-w-[140px]">
                              <div className="flex items-center gap-2">
                                <div className="h-1.5 flex-1 rounded-full bg-slate-800 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-cyan-400"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="text-xs font-semibold text-cyan-300 tabular-nums w-9 text-left">
                                  {pct}%
                                </span>
                              </div>
                            </td>
                            <td className="px-5 py-3.5 whitespace-nowrap">
                              <div className="flex items-center gap-3 text-xs font-semibold">
                                <button
                                  type="button"
                                  onClick={() => onOpenLesson(mod.lessons[0].id)}
                                  className="text-cyan-300 hover:text-cyan-200 cursor-pointer"
                                >
                                  الدروس
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onOpenQuiz(mod.id)}
                                  className="text-violet-300 hover:text-violet-200 cursor-pointer"
                                >
                                  الاختبار
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
