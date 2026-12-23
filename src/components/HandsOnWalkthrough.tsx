import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  ListChecks,
  PlayCircle,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { HandsOnGuide } from '../types/academy';
import { formatRtlText } from '../utils/bidi';
import {
  loadWalkthroughProgress,
  saveWalkthroughProgress,
  toggleWalkthroughStep,
} from '../utils/walkthrough';

interface HandsOnWalkthroughProps {
  lessonId: string;
  guide: HandsOnGuide;
  relatedTool?: { id: string; name: string };
  onOpenLab?: (labId: string) => void;
  onAllStepsCompleted?: () => void;
}

export function HandsOnWalkthrough({
  lessonId,
  guide,
  relatedTool,
  onOpenLab,
  onAllStepsCompleted,
}: HandsOnWalkthroughProps) {
  const [mode, setMode] = useState<'all' | 'guided'>('all');
  const [activeStep, setActiveStep] = useState(0);
  const [progressMap, setProgressMap] = useState<Record<string, number[]>>(() =>
    loadWalkthroughProgress(),
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showSelfAnswer, setShowSelfAnswer] = useState(false);

  useEffect(() => {
    setActiveStep(0);
    setCopiedKey(null);
    setShowSelfAnswer(false);
  }, [lessonId]);

  const completedIndices = (progressMap[lessonId] ?? []).filter(
    (idx) => idx >= 0 && idx < guide.steps.length,
  );
  const totalSteps = guide.steps.length;
  const completedCount = completedIndices.length;
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const isAllDone = totalSteps > 0 && completedCount === totalSteps;

  const handleToggleStep = (index: number) => {
    const result = toggleWalkthroughStep(progressMap, lessonId, index, totalSteps);
    setProgressMap(result.nextMap);
    saveWalkthroughProgress(result.nextMap);
    if (result.allDone && onAllStepsCompleted) {
      onAllStepsCompleted();
    }
  };

  const handleMarkAndAdvance = (index: number) => {
    if (!completedIndices.includes(index)) {
      const result = toggleWalkthroughStep(progressMap, lessonId, index, totalSteps);
      setProgressMap(result.nextMap);
      saveWalkthroughProgress(result.nextMap);
      if (result.allDone && onAllStepsCompleted) {
        onAllStepsCompleted();
      }
    }
    if (index < totalSteps - 1) {
      setActiveStep(index + 1);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const stepsToRender =
    mode === 'guided'
      ? [{ step: guide.steps[activeStep], index: activeStep }]
      : guide.steps.map((step, index) => ({ step, index }));

  return (
    <section
      aria-labelledby="hands-on-heading"
      className="scroll-mt-24 rounded-2xl border border-cyan-500/35 bg-[#0c1526] p-5 sm:p-7 space-y-6"
    >
      {/* Header */}
      <div className="space-y-4 border-b border-slate-800 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
              <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>تعلّم بالتطبيق العملي · إزاي تعملها بنفسك</span>
            </p>
            <h2
              id="hands-on-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-slate-50 leading-snug"
            >
              طبّق الدرس خطوة بخطوة على جهازك
            </h2>
            <p className="text-sm sm:text-base leading-7 text-slate-200">
              {formatRtlText(guide.goal)}
            </p>
          </div>

          {/* Progress counter */}
          <div className="rounded-xl border border-slate-800 bg-[#0b1120] px-4 py-3 shrink-0 min-w-[165px]">
            <p className="text-xs text-slate-400">تقدم التطبيق</p>
            <p className="mt-0.5 font-display text-lg font-bold text-cyan-300 tabular-nums">
              {completedCount} / {totalSteps} خطوات
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isAllDone
                    ? 'bg-emerald-400'
                    : 'bg-gradient-to-l from-cyan-400 to-sky-500'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Practice Environment & Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-1">
          <p className="text-xs sm:text-sm leading-6 text-slate-300">
            <span className="font-bold text-slate-100">هتطبّق فين؟ </span>
            {formatRtlText(guide.whereToPractice)}
          </p>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMode('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'all'
                  ? 'bg-cyan-400 text-slate-950'
                  : 'border border-slate-700 bg-[#0f172a] text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
              <span>عرض كل الخطوات</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('guided')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'guided'
                  ? 'bg-cyan-400 text-slate-950'
                  : 'border border-slate-700 bg-[#0f172a] text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>وضع خطوة بخطوة</span>
            </button>
          </div>
        </div>

        {relatedTool && onOpenLab && (
          <div>
            <button
              type="button"
              onClick={() => onOpenLab(relatedTool.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-400/60 transition-colors cursor-pointer"
            >
              <Wrench className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                معندكش الأداة؟ افتح خطوات تحميل <bdi dir="ltr">{relatedTool.name}</bdi> الرسمية
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Step selector strip in guided mode */}
      {mode === 'guided' && (
        <nav aria-label="خطوات التطبيق" className="flex items-center gap-2 overflow-x-auto pb-1">
          {guide.steps.map((step, idx) => {
            const active = idx === activeStep;
            const done = completedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-cyan-400 text-slate-950'
                    : done
                      ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                      : 'border border-slate-800 bg-[#0f172a] text-slate-300 hover:border-slate-600'
                }`}
              >
                <span className="tabular-nums">{idx + 1}</span>
                <span className="max-w-[140px] truncate">{formatRtlText(step.title)}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Steps */}
      <ol className="space-y-5">
        {stepsToRender.map(({ step, index }) => {
          const isDone = completedIndices.includes(index);
          const copyId = `${lessonId}-step-${index}`;
          return (
            <li
              key={index}
              className={`rounded-2xl border transition-colors ${
                isDone
                  ? 'border-emerald-500/40 bg-emerald-500/[0.04]'
                  : 'border-[#1e293b] bg-[#0f172a]'
              } p-4 sm:p-5 space-y-4`}
            >
              {/* Step Title & Complete Button */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    dir="ltr"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold tabular-nums mt-0.5 ${
                      isDone
                        ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                        : 'bg-cyan-500/15 border border-cyan-500/35 text-cyan-300'
                    }`}
                  >
                    {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-50 leading-snug">
                    {formatRtlText(step.title)}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleStep(index)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors shrink-0 whitespace-nowrap cursor-pointer ${
                    isDone
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'border border-slate-700 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isDone ? 'نفذتها' : 'علّم الخطوة'}</span>
                </button>
              </div>

              {/* Instruction */}
              <p className="text-sm sm:text-base leading-7 text-slate-200">
                {formatRtlText(step.instruction)}
              </p>

              {/* Copyable Command / Input Block */}
              {step.command && (
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#080e1a]">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800/90 bg-[#0b1324] px-3.5 py-2">
                    <span className="text-[11px] font-semibold text-cyan-300">
                      الأمر أو المثال — اكتبه أو انسخه كما هو
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(copyId, step.command!)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      {copiedKey === copyId ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                          <span>تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto p-4 text-left text-xs sm:text-sm leading-6 text-cyan-100 font-mono"
                  >
                    <code>{step.command}</code>
                  </pre>
                </div>
              )}

              {/* Expected Output */}
              {step.expectedOutput && (
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1220]">
                  <p className="border-b border-slate-800/80 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-300">
                    الناتج المتوقع على شاشتك
                  </p>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto px-4 py-3 text-left text-xs sm:text-[13px] leading-6 text-emerald-100/90 font-mono whitespace-pre-wrap"
                  >
                    <code>{step.expectedOutput}</code>
                  </pre>
                </div>
              )}

              {/* How to read / Why it matters */}
              <p className="rounded-lg bg-slate-900/80 px-4 py-3 text-xs sm:text-sm leading-7 text-slate-300 border-r-2 border-cyan-400/70">
                <span className="font-bold text-slate-100">تقرأ ده وتفهمه إزاي؟ </span>
                {formatRtlText(step.explanation)}
              </p>

              {/* Guided mode controls */}
              {mode === 'guided' && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/60 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>الخطوة السابقة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMarkAndAdvance(activeStep)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition-colors cursor-pointer"
                  >
                    <span>
                      {activeStep < totalSteps - 1
                        ? 'نفّذت الخطوة ← التالية'
                        : isDone
                          ? 'تم إتمام كل الخطوات'
                          : 'نفّذت الخطوة الأخيرة'}
                    </span>
                    {activeStep < totalSteps - 1 && (
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Common Beginner Mistake */}
      <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.06] p-4 flex items-start gap-3">
        <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
        <p className="text-xs sm:text-sm leading-7 text-slate-200">
          <span className="font-bold text-amber-200">غلطة المبتدئ الأشهر: </span>
          {formatRtlText(guide.commonMistake)}
        </p>
      </div>

      {/* Optional Hands-on Self-Check */}
      {guide.selfCheck && (
        <div className="rounded-xl border border-violet-500/35 bg-[#121427] p-4 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-300">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>سؤال على التطبيق العملي</span>
          </p>
          <p className="text-sm font-semibold text-slate-100 leading-7">
            {formatRtlText(guide.selfCheck.question)}
          </p>
          <button
            type="button"
            onClick={() => setShowSelfAnswer((prev) => !prev)}
            className="rounded-lg border border-violet-400/50 bg-violet-500/15 px-3.5 py-1.5 text-xs font-bold text-violet-100 hover:bg-violet-500/25 transition-colors cursor-pointer"
          >
            {showSelfAnswer ? 'إخفاء الإجابة' : 'اعرض الإجابة'}
          </button>
          {showSelfAnswer && (
            <p className="rounded-lg border border-slate-800 bg-[#0b1120] p-3 text-sm leading-7 text-emerald-200">
              {formatRtlText(guide.selfCheck.answer)}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
