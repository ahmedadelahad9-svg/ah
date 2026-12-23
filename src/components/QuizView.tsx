import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { QuizResultRecord } from '../types/academy';
import { getModuleById, MODULES } from '../data/curriculum';
import { formatRtlText } from '../utils/bidi';

interface QuizViewProps {
  moduleId: number;
  previousResult?: QuizResultRecord;
  onSubmitQuiz: (moduleId: number, selectedAnswers: Record<string, number>) => QuizResultRecord;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (moduleId: number) => void;
  onBackToCurriculum: () => void;
}

export function QuizView({
  moduleId,
  previousResult,
  onSubmitQuiz,
  onOpenLesson,
  onOpenQuiz,
  onBackToCurriculum,
}: QuizViewProps) {
  const mod = getModuleById(moduleId);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submittedRecord, setSubmittedRecord] = useState<QuizResultRecord | null>(null);
  const [validationMessage, setValidationMessage] = useState('');

  useEffect(() => {
    setSelected({});
    setSubmittedRecord(null);
    setValidationMessage('');
  }, [moduleId]);

  if (!mod) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-slate-100">الاختبار غير موجود.</p>
        <button
          type="button"
          onClick={onBackToCurriculum}
          className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 cursor-pointer"
        >
          العودة للمنهج
        </button>
      </div>
    );
  }

  const nextModule = MODULES.find((m) => m.id === mod.id + 1);
  const answeredCount = Object.keys(selected).length;
  const allAnswered = answeredCount === mod.quiz.length;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (submittedRecord) return;
    setSelected((prev) => ({ ...prev, [questionId]: optionIndex }));
    if (validationMessage) setValidationMessage('');
  };

  const handleSubmit = () => {
    if (!allAnswered) {
      setValidationMessage('جاوب على جميع الأسئلة الأول قبل عرض النتيجة.');
      return;
    }
    const result = onSubmitQuiz(mod.id, selected);
    setSubmittedRecord(result);
  };

  const handleRetry = () => {
    setSelected({});
    setSubmittedRecord(null);
    setValidationMessage('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <button
          type="button"
          onClick={onBackToCurriculum}
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>العودة للمنهج</span>
        </button>
        <span className="text-xs text-slate-400 tabular-nums">
          {mod.quiz.length} أسئلة · نسبة النجاح 60%
        </span>
      </div>

      <header className="space-y-2 border-b border-slate-800 pb-6">
        <p className="text-xs font-semibold text-violet-300">
          اختبار الوحدة {mod.id}
          {previousResult && (
            <span className="text-slate-400 font-normal">
              <span className="mx-1.5" aria-hidden="true">·</span>
              أفضل نتيجة سابقة: <span className="tabular-nums text-cyan-300">{previousResult.bestScore}%</span>
            </span>
          )}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-50">
          {mod.title}
        </h1>
        <p className="text-sm text-slate-300">
          اختار الإجابة الصح لكل سؤال، وبعد التسليم هتشوف نتيجتك وتصحيح وشرح كل إجابة بالعامية.
        </p>
      </header>

      {/* Score Banner after Submission */}
      {submittedRecord && (
        <section
          aria-live="polite"
          className={`rounded-2xl border p-6 space-y-4 ${
            submittedRecord.lastScore >= 60
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : 'border-amber-500/40 bg-amber-500/10'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-200 mb-1">
                {submittedRecord.lastScore >= 60 ? 'مبروك! اجتزت الاختبار بنجاح' : 'تحتاج مراجعة بسيطة وجرّب تاني'}
              </p>
              <p className="font-display text-3xl font-extrabold text-slate-50 tabular-nums">
                {submittedRecord.lastScore}%
                <span className="mr-3 text-base font-normal text-slate-300">
                  ({submittedRecord.correctCount} من {submittedRecord.totalQuestions} إجابات صحيحة)
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-[#0f172a] px-4 py-2.5 text-xs font-bold text-slate-100 hover:border-cyan-400/60 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>إعادة الاختبار</span>
              </button>
              {nextModule && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(nextModule.lessons[0].id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 cursor-pointer whitespace-nowrap"
                >
                  <span>الوحدة التالية ({nextModule.id})</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Questions */}
      <div className="space-y-6">
        {mod.quiz.map((q, qIdx) => {
          const userChoice = selected[q.id];
          const isAnsweredCorrect = submittedRecord && userChoice === q.correctIndex;
          return (
            <section
              key={q.id}
              className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-base sm:text-lg font-bold text-slate-50 leading-relaxed">
                <span className="text-cyan-400 tabular-nums ml-2">{qIdx + 1}.</span>
                {formatRtlText(q.question)}
              </h2>

              <div className="space-y-2.5" role="radiogroup" aria-label={`سؤال ${qIdx + 1}`}>
                {q.options.map((option, optIdx) => {
                  const chosen = userChoice === optIdx;
                  const isRightOption = optIdx === q.correctIndex;

                  let style =
                    'border-slate-800 bg-[#0b1120] text-slate-200 hover:border-slate-600';
                  if (submittedRecord) {
                    if (isRightOption) {
                      style = 'border-emerald-500/60 bg-emerald-500/12 text-emerald-100';
                    } else if (chosen && !isRightOption) {
                      style = 'border-rose-500/60 bg-rose-500/12 text-rose-100';
                    } else {
                      style = 'border-slate-800/60 bg-[#0b1120]/60 text-slate-400';
                    }
                  } else if (chosen) {
                    style = 'border-cyan-400 bg-cyan-500/12 text-cyan-100';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      role="radio"
                      aria-checked={chosen}
                      disabled={Boolean(submittedRecord)}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-right text-sm sm:text-base transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span>{formatRtlText(option)}</span>
                      {submittedRecord && isRightOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 shrink-0">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>صحيحة</span>
                        </span>
                      )}
                      {submittedRecord && chosen && !isRightOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300 shrink-0">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>خاطئة</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {submittedRecord && (
                <div className="rounded-xl bg-[#0b1120] border border-slate-800 p-4 text-sm leading-7 text-slate-200">
                  <p className="font-bold text-xs mb-1 text-cyan-300">
                    {isAnsweredCorrect ? 'إجابة ممتازة — السبب:' : 'التصحيح والشرح:'}
                  </p>
                  <p>{formatRtlText(q.explanation)}</p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Submit Controls */}
      {!submittedRecord && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
          <div className="text-sm text-slate-400">
            {validationMessage ? (
              <p className="text-amber-300 font-medium" role="alert">
                {validationMessage}
              </p>
            ) : (
              <p className="tabular-nums">
                جاوبت على {answeredCount} من {mod.quiz.length} أسئلة
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            تصحيح وعرض النتيجة
          </button>
        </div>
      )}

      {/* Quick switch to adjacent quiz */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-5 text-xs text-slate-400">
        {mod.id > 1 ? (
          <button
            type="button"
            onClick={() => {
              handleRetry();
              onOpenQuiz(mod.id - 1);
            }}
            className="hover:text-cyan-300 cursor-pointer"
          >
            اختبار الوحدة {mod.id - 1}
          </button>
        ) : (
          <span />
        )}
        {nextModule && (
          <button
            type="button"
            onClick={() => {
              handleRetry();
              onOpenQuiz(nextModule.id);
            }}
            className="hover:text-cyan-300 cursor-pointer"
          >
            اختبار الوحدة {nextModule.id}
          </button>
        )}
      </div>
    </div>
  );
}
