import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  ArrowLeft,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Search,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import type { StudentProgress } from '../types/academy';
import { ALL_LESSONS, getAllGlossaryTerms, MODULES, TOTAL_QUIZ_QUESTIONS } from '../data/curriculum';
import { getStageProgress, LEARNING_STAGES } from '../data/roadmap';
import { getModuleCompletionPercent, isModuleCompleted } from '../utils/progress';
import { formatRtlText } from '../utils/bidi';

interface CurriculumViewProps {
  progress: StudentProgress;
  initialStageFilter?: number | null;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (moduleId: number) => void;
}

export function CurriculumView({
  progress,
  initialStageFilter = null,
  onOpenLesson,
  onOpenQuiz,
}: CurriculumViewProps) {
  const [viewMode, setViewMode] = useState<'modules' | 'glossary'>('modules');
  const [selectedStageId, setSelectedStageId] = useState<number | 'all'>(
    initialStageFilter ?? 'all',
  );
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<number[]>(() => {
    const startId = progress.lastModuleId ?? 1;
    return [startId];
  });
  const [openGuideIds, setOpenGuideIds] = useState<number[]>([1]);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const toggleGuide = (id: number) => {
    setOpenGuideIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleCopyCheck = async (key: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCmd(key);
      window.setTimeout(() => {
        setCopiedCmd((cur) => (cur === key ? null : cur));
      }, 1800);
    } catch {
      setCopiedCmd(null);
    }
  };

  const allGlossary = useMemo(() => getAllGlossaryTerms(), []);

  useEffect(() => {
    if (initialStageFilter) {
      setSelectedStageId(initialStageFilter);
      const stage = LEARNING_STAGES.find((s) => s.id === initialStageFilter);
      if (stage) {
        setExpandedIds([stage.moduleIds[0]]);
      }
    }
  }, [initialStageFilter]);

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const visibleStages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEARNING_STAGES.filter(
      (stage) => selectedStageId === 'all' || stage.id === selectedStageId,
    )
      .map((stage) => {
        const stageModules = MODULES.filter((mod) => {
          if (!stage.moduleIds.includes(mod.id)) return false;
          if (!q) return true;
          const matchMod =
            mod.title.toLowerCase().includes(q) ||
            mod.englishTitle.toLowerCase().includes(q) ||
            mod.summary.toLowerCase().includes(q);
          const matchLesson = mod.lessons.some(
            (l) =>
              l.title.toLowerCase().includes(q) ||
              l.englishSubtitle.toLowerCase().includes(q),
          );
          return matchMod || matchLesson;
        });
        return { stage, stageModules };
      })
      .filter(({ stageModules }) => stageModules.length > 0);
  }, [selectedStageId, query]);

  const visibleGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allowedModuleIds =
      selectedStageId === 'all'
        ? null
        : LEARNING_STAGES.find((s) => s.id === selectedStageId)?.moduleIds ?? null;
    return allGlossary.filter((entry) => {
      if (allowedModuleIds && !allowedModuleIds.includes(entry.moduleId)) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q) ||
        entry.lessonTitle.toLowerCase().includes(q)
      );
    });
  }, [allGlossary, selectedStageId, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-50">
            المنهج بالترتيب من الصفر
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {formatRtlText(
              `${MODULES.length} وحدة أمن سيبراني كاملة · ${ALL_LESSONS.length} درس تقني · ${TOTAL_QUIZ_QUESTIONS} سؤال اختبار مع الشرح — مبني على CompTIA Security+ SY0-701، و roadmap.sh، و Google Cybersecurity، و OWASP Top 10:2025، و NIST CSF 2.0، و MITRE ATT&CK.`,
            )}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <label htmlFor="curriculum-search" className="sr-only">
            ابحث في الوحدات أو الدروس
          </label>
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="curriculum-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن درس أو مصطلح..."
            className="w-full rounded-lg border border-slate-700 bg-[#0f172a] py-2.5 pr-10 pl-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400"
          />
        </div>
      </div>

      {/* View Mode Switcher: Curriculum vs Cybersecurity Glossary */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
        <button
          type="button"
          onClick={() => setViewMode('modules')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
            viewMode === 'modules'
              ? 'bg-cyan-400 text-slate-950'
              : 'border border-slate-800 bg-[#0f172a] text-slate-300 hover:border-slate-600'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>الوحدات والدروس ({MODULES.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode('glossary')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
            viewMode === 'glossary'
              ? 'bg-cyan-400 text-slate-950'
              : 'border border-slate-800 bg-[#0f172a] text-slate-300 hover:border-slate-600'
          }`}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">قاموس المصطلحات ({allGlossary.length})</span>
        </button>
      </div>

      {/* Stage Filter Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="تصفية المنهج حسب المرحلة"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedStageId === 'all'}
          onClick={() => setSelectedStageId('all')}
          className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedStageId === 'all'
              ? 'bg-cyan-400 text-slate-950'
              : 'border border-slate-800 bg-[#0f172a] text-slate-300 hover:border-slate-600 hover:text-slate-50'
          }`}
        >
          كل المراحل ({MODULES.length} وحدة)
        </button>
        {LEARNING_STAGES.map((stage) => {
          const active = selectedStageId === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedStageId(stage.id);
                setExpandedIds([stage.moduleIds[0]]);
              }}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-cyan-400 text-slate-950'
                  : 'border border-slate-800 bg-[#0f172a] text-slate-300 hover:border-slate-600 hover:text-slate-50'
              }`}
            >
              المرحلة {stage.id}: {stage.levelLabel}
            </button>
          );
        })}
      </div>

      {viewMode === 'glossary' ? (
        visibleGlossary.length === 0 ? (
          <div className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-12 text-center space-y-3">
            <p className="text-base font-semibold text-slate-200">
              مفيش مصطلح مطابق لبحثك "{query}".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedStageId('all');
              }}
              className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-slate-700 cursor-pointer"
            >
              عرض كل المصطلحات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleGlossary.map((entry) => (
              <article
                key={`${entry.lessonId}-${entry.term}`}
                className="flex flex-col rounded-2xl border border-[#1e293b] bg-[#0f172a] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <bdi
                    dir="ltr"
                    className="font-mono text-sm font-bold text-cyan-300"
                  >
                    {entry.term}
                  </bdi>
                  <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
                    الوحدة {entry.moduleId}
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-6 text-slate-200 flex-1">
                  {formatRtlText(entry.meaning)}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLesson(entry.lessonId)}
                  className="inline-flex items-center justify-between gap-2 border-t border-slate-800 pt-3 text-xs font-semibold text-sky-300 hover:text-cyan-200 transition-colors cursor-pointer text-right"
                >
                  <span className="truncate">{formatRtlText(entry.lessonTitle)}</span>
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        )
      ) : visibleStages.length === 0 ? (
        <div className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-200">
            مفيش نتائج مطابقة لبحثك "{query}".
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedStageId('all');
            }}
            className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-slate-700 cursor-pointer"
          >
            إعادة ضبط البحث
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {visibleStages.map(({ stage, stageModules }) => {
            const stageInfo = getStageProgress(stage, MODULES, progress);
            return (
              <section key={stage.id} className="space-y-4">
                {/* Stage Header Banner */}
                <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <p className="text-xs font-semibold text-cyan-300">
                      {stage.levelLabel}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {stage.prerequisite}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-slate-50">
                      {stage.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {formatRtlText(stage.outcome)}
                    </p>
                  </div>
                  <div className="min-w-[160px] space-y-1.5 shrink-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">تقدم المرحلة</span>
                      <span className="font-bold text-cyan-300 tabular-nums">
                        {stageInfo.averagePercent}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-sky-400"
                        style={{ width: `${stageInfo.averagePercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Modules inside this Stage */}
                <div className="space-y-3">
                  {stageModules.map((mod) => {
                    const expanded = expandedIds.includes(mod.id) || Boolean(query.trim());
                    const pct = getModuleCompletionPercent(mod, progress);
                    const completed = isModuleCompleted(mod, progress);
                    const quizRec = progress.quizResults[mod.id];

                    return (
                      <div
                        key={mod.id}
                        className="overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0f172a]"
                      >
                        <button
                          type="button"
                          onClick={() => toggleExpand(mod.id)}
                          aria-expanded={expanded}
                          className="w-full p-5 sm:p-6 flex items-start justify-between gap-4 text-right hover:bg-slate-800/30 transition-colors cursor-pointer"
                        >
                          <div className="space-y-1.5 flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                              <span className="font-semibold text-cyan-300">
                                الوحدة {mod.id}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{mod.lessons.length} دروس</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{mod.quiz.length} أسئلة اختبار</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{mod.estimatedHours} ساعات</span>
                              <span aria-hidden="true">·</span>
                              <span>{mod.difficulty}</span>
                              {mod.deepGuide && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-sky-300 font-semibold">
                                    دليل شامل (أ ← ي)
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-50">
                              {formatRtlText(mod.title)}
                            </h3>
                            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                              {formatRtlText(mod.summary)}
                            </p>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 pt-1">
                            <div className="text-left hidden sm:block">
                              <p className="text-sm font-bold tabular-nums text-cyan-300">
                                {pct}%
                              </p>
                              <p className="text-xs text-slate-400">
                                {completed ? 'مكتملة' : 'قيد الدراسة'}
                              </p>
                            </div>
                            {expanded ? (
                              <ChevronUp className="h-5 w-5 text-slate-400" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-slate-400" aria-hidden="true" />
                            )}
                          </div>
                        </button>

                        {expanded && (
                          <div className="border-t border-slate-800/90 bg-[#0b1120] p-4 sm:p-6 space-y-3">
                            <div className="divide-y divide-slate-800/70">
                              {mod.lessons.map((lesson) => {
                                const isDone = progress.completedLessons.includes(lesson.id);
                                return (
                                  <div
                                    key={lesson.id}
                                    className="py-3.5 first:pt-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => onOpenLesson(lesson.id)}
                                      className="flex items-start gap-3 text-right flex-1 min-w-0 group cursor-pointer"
                                    >
                                      {isDone ? (
                                        <CheckCircle2
                                          className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                                          aria-label="درس مكتمل"
                                        />
                                      ) : (
                                        <Circle
                                          className="h-5 w-5 text-slate-600 group-hover:text-cyan-400 transition-colors shrink-0 mt-0.5"
                                          aria-label="درس غير مكتمل"
                                        />
                                      )}
                                      <div className="min-w-0">
                                        <p className="text-sm sm:text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                                          <bdi dir="ltr" className="tabular-nums">
                                            {mod.id}.{lesson.order}
                                          </bdi>{' '}
                                          {formatRtlText(lesson.title)}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                          <bdi dir="ltr">{lesson.englishSubtitle}</bdi>
                                          <span className="mx-1.5" aria-hidden="true">·</span>
                                          <span className="tabular-nums">
                                            {lesson.durationMinutes} دقيقة
                                          </span>
                                        </p>
                                      </div>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => onOpenLesson(lesson.id)}
                                      className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                                        isDone
                                          ? 'border border-slate-700 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200'
                                          : 'bg-slate-800 text-cyan-300 hover:bg-cyan-400 hover:text-slate-950'
                                      }`}
                                    >
                                      {isDone ? 'مراجعة الدرس' : 'ابدأ الدرس'}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>

                            {mod.deepGuide && (
                              <div className="pt-3 border-t border-slate-800 space-y-4">
                                <button
                                  type="button"
                                  onClick={() => toggleGuide(mod.id)}
                                  aria-expanded={openGuideIds.includes(mod.id)}
                                  className="w-full flex items-center justify-between gap-3 rounded-xl border border-cyan-500/35 bg-cyan-500/[0.06] px-4 py-3 text-right hover:bg-cyan-500/10 transition-colors cursor-pointer"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <ShieldAlert className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
                                    <span className="text-sm font-bold text-cyan-200">
                                      الدليل الشامل للوحدة {mod.id} (سيناريوهات هجوم + قائمة تحقق + فحوصات عملية)
                                    </span>
                                  </div>
                                  {openGuideIds.includes(mod.id) ? (
                                    <ChevronUp className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
                                  ) : (
                                    <ChevronDown className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
                                  )}
                                </button>

                                {openGuideIds.includes(mod.id) && (
                                  <div className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-5 sm:p-6 space-y-6">
                                    {/* Cybersecurity Angle & Career Roles */}
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                                      <div className="lg:col-span-7 space-y-2">
                                        <h4 className="font-display text-sm sm:text-base font-bold text-cyan-300">
                                          ليه الوحدة دي أساسية في الأمن السيبراني؟
                                        </h4>
                                        <p className="text-sm leading-7 text-slate-200">
                                          {formatRtlText(mod.deepGuide.cyberAngle)}
                                        </p>
                                      </div>
                                      <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0b1120] p-4 space-y-2">
                                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-300">
                                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                                          <span>وظائف بتستخدم مهارات الوحدة دي</span>
                                        </p>
                                        <ul className="space-y-1.5 text-xs leading-6 text-slate-200 list-disc list-inside">
                                          {mod.deepGuide.careerRoles.map((role, rIdx) => (
                                            <li key={rIdx}>{formatRtlText(role)}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>

                                    {/* Real Attack Scenarios */}
                                    <div className="space-y-3">
                                      <h4 className="font-display text-sm sm:text-base font-bold text-slate-50">
                                        سيناريوهات هجوم حقيقية وإزاي توقفها
                                      </h4>
                                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                        {mod.deepGuide.attackScenarios.map((sc, sIdx) => (
                                          <div
                                            key={sIdx}
                                            className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 space-y-2.5 text-xs sm:text-sm leading-6"
                                          >
                                            <p className="font-bold text-amber-200">
                                              {formatRtlText(sc.title)}
                                            </p>
                                            <p className="text-slate-300">
                                              <span className="font-semibold text-slate-100">إزاي بيحصل: </span>
                                              {formatRtlText(sc.howItHappens)}
                                            </p>
                                            <p className="text-rose-200/90">
                                              <span className="font-semibold">السبب الجذري: </span>
                                              {formatRtlText(sc.rootCause)}
                                            </p>
                                            <p className="text-emerald-200/95">
                                              <span className="font-semibold">إزاي تحمي منه: </span>
                                              {formatRtlText(sc.howToStopIt)}
                                            </p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Checklist & Common Mistakes */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                      <div className="space-y-2.5">
                                        <h4 className="font-display text-sm sm:text-base font-bold text-emerald-300">
                                          قائمة تحقق عملية للوحدة (خطوة بخطوة)
                                        </h4>
                                        <ul className="space-y-2 text-xs sm:text-sm leading-6 text-slate-200 list-decimal list-inside">
                                          {mod.deepGuide.checklist.map((item, cIdx) => (
                                            <li key={cIdx}>{formatRtlText(item)}</li>
                                          ))}
                                        </ul>
                                      </div>
                                      <div className="space-y-2.5">
                                        <h4 className="font-display text-sm sm:text-base font-bold text-rose-300">
                                          أشهر أخطاء المبتدئين وتصحيحها
                                        </h4>
                                        <div className="space-y-2.5">
                                          {mod.deepGuide.commonMistakes.map((m, mIdx) => (
                                            <div
                                              key={mIdx}
                                              className="rounded-xl border border-slate-800 bg-[#0b1120] p-3.5 text-xs leading-6 space-y-1"
                                            >
                                              <p className="text-rose-200 font-semibold">
                                                خطأ: {formatRtlText(m.mistake)}
                                              </p>
                                              <p className="text-emerald-200">
                                                الصواب: {formatRtlText(m.fix)}
                                              </p>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </div>

                                    {/* Practical Security Checks */}
                                    {mod.deepGuide.practicalChecks.length > 0 && (
                                      <div className="space-y-3">
                                        <h4 className="inline-flex items-center gap-1.5 font-display text-sm sm:text-base font-bold text-sky-300">
                                          <Terminal className="h-4 w-4" aria-hidden="true" />
                                          <span>فحوصات وقواعد أساسية للوحدة</span>
                                        </h4>
                                        <div className="space-y-2.5">
                                          {mod.deepGuide.practicalChecks.map((chk, pIdx) => {
                                            const copyKey = `m${mod.id}-chk-${pIdx}`;
                                            return (
                                              <div
                                                key={pIdx}
                                                className="rounded-xl border border-slate-800 bg-[#070b14] p-4 space-y-2"
                                              >
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                  <span className="text-[11px] text-slate-400">
                                                    المكان: {formatRtlText(chk.whereToRun)}
                                                  </span>
                                                  <button
                                                    type="button"
                                                    onClick={() => handleCopyCheck(copyKey, chk.command)}
                                                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
                                                  >
                                                    {copiedCmd === copyKey ? (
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
                                                  className="overflow-x-auto text-left font-mono text-xs sm:text-sm text-cyan-200"
                                                >
                                                  <code>{chk.command}</code>
                                                </pre>
                                                <p className="text-xs leading-6 text-slate-300">
                                                  {formatRtlText(chk.description)}
                                                </p>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            )}

                            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                              <div className="flex items-center gap-2 text-sm text-slate-200">
                                <ClipboardCheck className="h-4 w-4 text-violet-400" aria-hidden="true" />
                                <span>
                                  اختبار الوحدة {mod.id} ({mod.quiz.length} أسئلة)
                                </span>
                                {quizRec && (
                                  <span className="text-xs text-cyan-300 tabular-nums">
                                    — أفضل نتيجة: {quizRec.bestScore}% (
                                    {quizRec.passed ? 'ناجح' : 'إعادة مطلوبة'})
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => onOpenQuiz(mod.id)}
                                className="rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-bold text-violet-200 hover:bg-violet-500/20 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                              >
                                {quizRec ? 'إعادة الاختبار' : 'حل اختبار الوحدة'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
