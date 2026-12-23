import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Globe,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import type { StudentProgress } from '../types/academy';
import { OFFICIAL_PLATFORMS, TOOL_GUIDES, TOOL_STAGES } from '../data/tools';
import { getModuleById } from '../data/curriculum';
import { formatRtlText } from '../utils/bidi';

interface LabsViewProps {
  initialLabId?: string | null;
  progress: StudentProgress;
  onUpdateLabTasks: (labId: string, completedTaskIds: string[], allDone: boolean) => void;
  onOpenLessonByModule: (moduleId: number) => void;
}

export function LabsView({
  initialLabId,
  progress,
  onUpdateLabTasks,
  onOpenLessonByModule,
}: LabsViewProps) {
  const [selectedStageId, setSelectedStageId] = useState<number | null>(null);
  const [expandedToolId, setExpandedToolId] = useState<string>(() => {
    if (initialLabId && TOOL_GUIDES.some((t) => t.id === initialLabId)) {
      return initialLabId;
    }
    return TOOL_GUIDES[0].id;
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (initialLabId && TOOL_GUIDES.some((t) => t.id === initialLabId)) {
      const target = TOOL_GUIDES.find((t) => t.id === initialLabId);
      setSelectedStageId(target ? target.stageId : null);
      setExpandedToolId(initialLabId);
    }
  }, [initialLabId]);

  const completedCount = TOOL_GUIDES.filter((tool) =>
    progress.completedLabs.includes(tool.id),
  ).length;

  const visibleStages = selectedStageId
    ? TOOL_STAGES.filter((s) => s.id === selectedStageId)
    : TOOL_STAGES;

  const handleCopyCommand = async (key: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleToggleToolDone = (toolId: string) => {
    const isDone = progress.completedLabs.includes(toolId);
    onUpdateLabTasks(toolId, isDone ? [] : ['installed'], !isDone);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Header */}
      <header className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>روابط رسمية حقيقية · بدون محاكاة وهمية</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-50 leading-tight">
              الأدوات الرسمية والتطبيق خطوة بخطوة
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-8">
              {formatRtlText(
                'هنا جمعنا لك الأدوات الحقيقية اللي بيستخدمها متخصصو الأمن السيبراني فعلًا، مرتّبة بالترتيب الصح للمبتدئ — مع روابط التحميل الرسمية الأصلية، وشرح كل أداة قبل أي خطوة، وطريقة التثبيت، وأول تجربة عملية على جهازك بالتفصيل.',
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-5 min-w-[230px] shrink-0">
            <p className="text-xs text-slate-400 mb-1">الأدوات اللي جهّزتها</p>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-display text-3xl font-bold text-cyan-300 tabular-nums">
                <bdi dir="ltr">
                  {completedCount} / {TOOL_GUIDES.length}
                </bdi>
              </p>
              <span className="text-xs text-slate-400 tabular-nums">
                {Math.round((completedCount / TOOL_GUIDES.length) * 100)}%
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-sky-500 transition-all duration-300"
                style={{ width: `${Math.round((completedCount / TOOL_GUIDES.length) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Clear Legal & Safety Banner */}
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.06] p-5 flex items-start gap-3.5">
          <ShieldAlert
            className="h-5 w-5 text-amber-300 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1 text-xs sm:text-sm leading-7 text-slate-200">
            <p className="font-bold text-amber-200">قاعدة قانونية وأخلاقية قبل ما تحمّل أي أداة</p>
            <p>
              {formatRtlText(
                'كل الأدوات دي للتعلم والدفاع فقط. ممنوع تفحص أو تجرّب أي أداة على موقع أو جهاز أو شبكة مش بتاعتك ومن غير إذن كتابي صريح. طبّق دايمًا على جهازك أنت (127.0.0.1) أو جوه جهاز وهمي معزول في VirtualBox أو منصات التدريب الرسمية اللي تحت.',
              )}
            </p>
          </div>
        </div>

        {/* Stage Filter Tabs */}
        <nav aria-label="تصفية مراحل الأدوات" className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedStageId(null)}
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedStageId === null
                ? 'bg-cyan-400 text-slate-950 font-bold'
                : 'border border-slate-800 bg-[#0f172a] text-slate-200 hover:border-cyan-500/50'
            }`}
          >
            كل الأدوات ({TOOL_GUIDES.length})
          </button>
          {TOOL_STAGES.map((stage) => {
            const count = TOOL_GUIDES.filter((t) => t.stageId === stage.id).length;
            const active = selectedStageId === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setSelectedStageId(stage.id);
                  const first = TOOL_GUIDES.find((t) => t.stageId === stage.id);
                  if (first) setExpandedToolId(first.id);
                }}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-cyan-400 text-slate-950 font-bold'
                    : 'border border-slate-800 bg-[#0f172a] text-slate-200 hover:border-cyan-500/50'
                }`}
              >
                {stage.title} ({count})
              </button>
            );
          })}
        </nav>
      </header>

      {/* Ordered Tool Stages */}
      <div className="space-y-12">
        {visibleStages.map((stage) => {
          const stageTools = TOOL_GUIDES.filter((t) => t.stageId === stage.id);
          return (
            <section key={stage.id} className="space-y-5">
              <div className="border-b border-slate-800 pb-4 space-y-1.5">
                <p className="text-xs font-semibold text-sky-300">{stage.levelLabel}</p>
                <h2 className="font-display text-2xl font-bold text-slate-50">
                  {stage.title}
                </h2>
                <p className="text-sm text-slate-300 max-w-3xl leading-7">
                  {formatRtlText(stage.description)}
                </p>
              </div>

              <div className="space-y-5">
                {stageTools.map((tool, index) => {
                  const isExpanded = expandedToolId === tool.id;
                  const isDone = progress.completedLabs.includes(tool.id);
                  const relatedModule = getModuleById(tool.relatedModuleId);

                  return (
                    <article
                      key={tool.id}
                      id={tool.id}
                      className={`rounded-2xl border transition-colors overflow-hidden ${
                        isDone
                          ? 'border-emerald-500/35 bg-[#0e1922]'
                          : isExpanded
                            ? 'border-cyan-500/45 bg-[#0f172a]'
                            : 'border-[#1e293b] bg-[#0f172a] hover:border-slate-700'
                      }`}
                    >
                      {/* Clean Summary Row (Always Visible) */}
                      <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedToolId((prev) => (prev === tool.id ? '' : tool.id))
                          }
                          aria-expanded={isExpanded}
                          className="flex-1 text-right flex items-start gap-4 cursor-pointer"
                        >
                          <span
                            dir="ltr"
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold tabular-nums ${
                              isDone
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                                : 'bg-cyan-500/12 text-cyan-300 border border-cyan-500/30'
                            }`}
                          >
                            {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : `${stage.id}.${index + 1}`}
                          </span>
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                              <h3 className="font-display text-xl font-bold text-slate-50">
                                <bdi dir="ltr">{tool.name}</bdi>
                              </h3>
                              <span className="text-xs text-slate-400">· {tool.categoryLabel}</span>
                              {isDone && (
                                <span className="text-xs font-semibold text-emerald-300">
                                  · تم التجهيز
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-400 leading-6">
                              {formatRtlText(tool.osSupport)}
                              <span className="mx-2" aria-hidden="true">·</span>
                              {tool.license}
                              <span className="mx-2" aria-hidden="true">·</span>
                              المستوى: {tool.difficulty}
                            </p>
                          </div>
                        </button>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <a
                            href={tool.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors whitespace-nowrap"
                          >
                            <Download className="h-4 w-4" aria-hidden="true" />
                            <span>الموقع الرسمي للتحميل</span>
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedToolId((prev) => (prev === tool.id ? '' : tool.id))
                            }
                            aria-expanded={isExpanded}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-100 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>{isExpanded ? 'إخفاء الشرح' : 'اقرأ الخطوات'}</span>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Expanded Step-by-Step Guide */}
                      {isExpanded && (
                        <div className="border-t border-slate-800 bg-[#0b1120]/70 p-5 sm:p-7 space-y-7">
                          {/* What Is It & Why It Matters */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-5 space-y-2">
                              <h4 className="font-display text-base font-bold text-cyan-300">
                                الأول: يعني إيه الأداة دي؟
                              </h4>
                              <p className="text-sm leading-7 text-slate-200">
                                {formatRtlText(tool.whatIsIt)}
                              </p>
                            </div>
                            <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-5 space-y-2">
                              <h4 className="font-display text-base font-bold text-sky-300">
                                وليه هتحتاجها في الأمن السيبراني؟
                              </h4>
                              <p className="text-sm leading-7 text-slate-200">
                                {formatRtlText(tool.whyItMatters)}
                              </p>
                              {tool.prerequisites && (
                                <p className="pt-2 border-t border-slate-800 text-xs leading-6 text-slate-400">
                                  قبل ما تبدأ: {formatRtlText(tool.prerequisites)}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Optional Secondary Official Link (e.g., WSL) */}
                          {tool.secondaryUrl && (
                            <div className="rounded-xl border border-sky-500/30 bg-sky-500/[0.06] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                              <span className="text-xs sm:text-sm text-sky-100">
                                بديل رسمي أسهل لمستخدمي <bdi dir="ltr">Windows</bdi>:
                              </span>
                              <a
                                href={tool.secondaryUrl.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-300 hover:text-sky-200 transition-colors"
                              >
                                <span>{tool.secondaryUrl.label}</span>
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          )}

                          {/* Step-by-Step Installation */}
                          <div className="space-y-3">
                            <h4 className="font-display text-lg font-bold text-slate-50">
                              خطوات التحميل والتثبيت
                            </h4>
                            <ol className="space-y-3">
                              {tool.installSteps.map((step, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-[#0f172a]/90 p-4"
                                >
                                  <span
                                    dir="ltr"
                                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-cyan-300 tabular-nums mt-0.5"
                                  >
                                    {i + 1}
                                  </span>
                                  <p className="text-sm leading-7 text-slate-200">
                                    {formatRtlText(step)}
                                  </p>
                                </li>
                              ))}
                            </ol>
                          </div>

                          {/* Step-by-Step First Real Usage */}
                          <div className="space-y-4">
                            <h4 className="font-display text-lg font-bold text-slate-50">
                              أول تجربة عملية ليك على جهازك (خطوة بخطوة)
                            </h4>
                            <div className="space-y-4">
                              {tool.firstUseSteps.map((useStep, i) => {
                                const cmdKey = `${tool.id}-cmd-${i}`;
                                return (
                                  <div
                                    key={i}
                                    className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5 space-y-3"
                                  >
                                    <p className="font-display text-sm sm:text-base font-bold text-violet-300">
                                      خطوة {i + 1}: {formatRtlText(useStep.title)}
                                    </p>
                                    <p className="text-sm leading-7 text-slate-200">
                                      {formatRtlText(useStep.detail)}
                                    </p>

                                    {useStep.command && (
                                      <div className="rounded-lg border border-slate-800 bg-[#070b14] overflow-hidden">
                                        <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 px-3.5 py-2">
                                          <span className="text-[11px] font-medium text-slate-400">
                                            الأمر (اكتبه في الطرفية واضغط Enter)
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => handleCopyCommand(cmdKey, useStep.command!)}
                                            className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer"
                                          >
                                            {copiedKey === cmdKey ? (
                                              <>
                                                <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                                <span>اتنسخ</span>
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
                                          className="overflow-x-auto px-4 py-3 text-left font-mono text-xs sm:text-sm leading-6 text-cyan-200"
                                        >
                                          <code>{useStep.command}</code>
                                        </pre>
                                      </div>
                                    )}

                                    <p className="text-xs sm:text-sm leading-7 text-emerald-200/95 bg-emerald-500/[0.06] border border-emerald-500/20 rounded-lg px-4 py-2.5">
                                      <span className="font-bold">هتشوف إيه؟ </span>
                                      {formatRtlText(useStep.whatToLookFor)}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Tool Safety Reminder */}
                          <p className="text-xs sm:text-sm leading-7 text-amber-200/95 border-r-2 border-amber-400/70 pr-4">
                            <span className="font-bold">تنبيه أمان: </span>
                            {formatRtlText(tool.safetyNote)}
                          </p>

                          {/* Footer Actions: Completion Toggle + Related Module */}
                          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => handleToggleToolDone(tool.id)}
                              className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                                isDone
                                  ? 'border border-emerald-500/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/20'
                                  : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                              }`}
                            >
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              <span>
                                {isDone ? 'تم تجهيز وتجربة الأداة (إلغاء)' : 'ثبّت وجرّبت الأداة'}
                              </span>
                            </button>

                            {relatedModule && (
                              <button
                                type="button"
                                onClick={() => onOpenLessonByModule(relatedModule.id)}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <BookOpen className="h-4 w-4" aria-hidden="true" />
                                <span>ارجع للوحدة {relatedModule.id}: {relatedModule.title}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Verified Free Official Practice Platforms & Standards */}
      <section className="space-y-6 pt-6 border-t border-slate-800">
        <div className="space-y-2 max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300">
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>مصادر عالمية موثوقة ومجانية</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
            منصات تدريب حقيقية ومراجع رسمية
          </h2>
          <p className="text-sm text-slate-300 leading-7">
            لما تكون جاهز تطبق على تحديات وبيئات حقيقية معزولة على الإنترنت، دي أشهر المصادر العالمية الرسمية والمجانية بدون أي روابط وهمية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OFFICIAL_PLATFORMS.map((platform) => (
            <article
              key={platform.id}
              className="flex flex-col rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-4 hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-cyan-300">
                  {platform.level}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {platform.costNote}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-50">
                  <bdi dir="ltr">{platform.name}</bdi>
                </h3>
                <p className="text-xs text-slate-400">{platform.category}</p>
              </div>

              <p className="text-sm leading-7 text-slate-200">
                {formatRtlText(platform.whatIsIt)}
              </p>

              <div className="space-y-2 border-t border-slate-800 pt-4 flex-1">
                <p className="text-xs font-bold text-slate-300">تبدأ إزاي؟</p>
                <ul className="space-y-1.5 text-xs leading-6 text-slate-300 list-disc list-inside">
                  {platform.howToStart.map((step, i) => (
                    <li key={i}>{formatRtlText(step)}</li>
                  ))}
                </ul>
              </div>

              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-xs sm:text-sm font-bold text-cyan-300 hover:border-cyan-400/70 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
              >
                <span>افتح المنصة الرسمية</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
