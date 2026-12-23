import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareText,
  Play,
  Wrench,
} from 'lucide-react';
import type { AppRoute, StudentProgress } from '../types/academy';
import { ALL_LESSONS, getLessonById, MODULES, TOTAL_QUIZ_QUESTIONS } from '../data/curriculum';
import { TOOL_GUIDES } from '../data/tools';
import {
  getCurrentLearnerStage,
  getStageProgress,
  LEARNING_STAGES,
} from '../data/roadmap';
import {
  computeAchievements,
  getAcademySummary,
  getModuleCompletionPercent,
  getSuggestedNextLessons,
} from '../utils/progress';
import { formatRtlText } from '../utils/bidi';
import { SafeImage } from './SafeImage';

interface DashboardViewProps {
  progress: StudentProgress;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (moduleId: number) => void;
  onOpenLab: (labId: string) => void;
  onOpenStage: (stageId: number) => void;
  onNavigate: (route: AppRoute) => void;
  onContinueLearning: () => void;
}

export function DashboardView({
  progress,
  onOpenLesson,
  onOpenQuiz,
  onOpenLab,
  onOpenStage,
  onNavigate,
  onContinueLearning,
}: DashboardViewProps) {
  const summary = getAcademySummary(progress);
  const currentStage = getCurrentLearnerStage(MODULES, progress);
  const featuredModules = MODULES.filter((m) => [9, 11, 13].includes(m.id));
  const suggestedLessons = getSuggestedNextLessons(progress, 3);
  const achievements = computeAchievements(progress);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const lastLessonInfo = progress.lastLessonId ? getLessonById(progress.lastLessonId) : null;
  const quizResultsList = Object.values(progress.quizResults).sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
  );

  return (
    <div className="space-y-14 pb-16">
      {/* 1. Focused Hero with unmistakable beginner-to-pro message */}
      <section className="relative overflow-hidden border-b border-[#1e293b]/80 bg-[#070b14]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative my-6 overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0b1120] min-h-[340px] flex items-center">
            <SafeImage
              src="/src/assets/images/hero_cyber_nexus_1797962413119.jpg"
              alt="خلفية معمارية داكنة لأكاديمية CYBER NEXUS ACADEMY"
              fallbackTitle="CYBER NEXUS ACADEMY"
              className="absolute inset-0 h-full w-full object-cover object-left opacity-70"
            />
            <div
              className="absolute inset-0 bg-gradient-to-l from-[#070b14]/95 via-[#070b14]/84 to-[#070b14]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 max-w-3xl">
              <p className="text-sm font-medium text-cyan-300 mb-3">
                أهلًا بيك · {currentStage.title}
              </p>
              <h1 className="font-display text-[1.9rem] sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-50 mb-4">
                منهج أمن سيبراني حقيقي مبني على المعايير العالمية
              </h1>
              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-7">
                {formatRtlText(
                  `اتعاد بناؤه من الصفر طبقًا لأحدث المناهج المعتمدة: CompTIA Security+ SY0-701، و roadmap.sh، و Google Cybersecurity، و OWASP Top 10:2025، و NIST CSF 2.0 — ${MODULES.length} وحدة، ${ALL_LESSONS.length} درس تقني، و${TOTAL_QUIZ_QUESTIONS} سؤال اختبار مع أدلة تثبيت الأدوات الرسمية.`,
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onContinueLearning}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lastLessonInfo ? 'استكمل من آخر درس' : 'ابدأ من الوحدة 1 (للمبتدئ)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>شوف خريطة المنهج</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Compact Progress Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-8">
            <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
              <p className="text-xs font-medium text-slate-400 mb-2">تقدمك الكلي</p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-3xl font-bold text-cyan-300 tabular-nums">
                  {summary.overallPercent}%
                </p>
                <span className="text-xs text-slate-400 tabular-nums">
                  {summary.completedLessonsCount} / {summary.totalLessons} درس
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-sky-500 transition-all duration-300"
                  style={{ width: `${summary.overallPercent}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
              <p className="text-xs font-medium text-slate-400 mb-2">الوحدات المكتملة</p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-3xl font-bold text-slate-50 tabular-nums">
                  {summary.completedModulesCount}
                </p>
                <span className="text-xs text-slate-400 tabular-nums">
                  من {summary.totalModules} وحدة
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                أنهي الدروس والاختبار لإكمال الوحدة
              </p>
            </div>

            <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
              <p className="text-xs font-medium text-slate-400 mb-2">متوسط الاختبارات</p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-3xl font-bold text-sky-300 tabular-nums">
                  {summary.averageQuizScore}%
                </p>
                <span className="text-xs text-slate-400 tabular-nums">
                  نجحت في {summary.passedQuizzesCount} / {summary.totalModules}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                يمكن إعادة أي اختبار لتحسين الدرجة
              </p>
            </div>

            <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-5">
              <p className="text-xs font-medium text-slate-400 mb-2">أدوات جهّزتها</p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-display text-3xl font-bold text-violet-300 tabular-nums">
                  {summary.completedLabsCount}
                </p>
                <span className="text-xs text-slate-400 tabular-nums">
                  من {summary.totalLabs} أدوات رسمية
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                روابط تحميل رسمية وشرح خطوة بخطوة
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 2. Resume Last Lesson Banner (if started) */}
        {lastLessonInfo && (
          <section className="rounded-2xl border border-cyan-500/30 bg-[#0f172a] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-cyan-300">
                كمل من آخر نقطة · الوحدة {lastLessonInfo.module.id}: {lastLessonInfo.module.title}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                {lastLessonInfo.lesson.title}
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl">
                {formatRtlText(lastLessonInfo.lesson.summary)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLesson(lastLessonInfo.lesson.id)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>افتح الدرس</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </section>
        )}

        {/* 2.5. Core Industry Frameworks Overview */}
        <section className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 sm:p-7 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-50">
              4 ركائز أساسية هتتكرر معاك في سوق العمل والامتحانات الدولية
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              المصطلحات والمعايير دي هي اللغة المشتركة في فرق الأمن السيبراني وشهادات مثل{' '}
              <bdi dir="ltr">Security+</bdi> و<bdi dir="ltr">CySA+</bdi>.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm leading-6">
            <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 space-y-1.5">
              <p className="font-bold text-cyan-300">
                <bdi dir="ltr">CIA Triad</bdi>
              </p>
              <p className="text-slate-300">
                السرية (<bdi dir="ltr">Confidentiality</bdi>)، السلامة (<bdi dir="ltr">Integrity</bdi>)، والتوافر (<bdi dir="ltr">Availability</bdi>) — الأساس اللي بنقيّم بيه أثر أي هجوم أو ضابط أمني.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 space-y-1.5">
              <p className="font-bold text-sky-300">
                <bdi dir="ltr">Zero Trust</bdi>
              </p>
              <p className="text-slate-300">
                مبدأ عدم الثقة الضمنية (<bdi dir="ltr">Never Trust, Always Verify</bdi>): كل طلب وصول يُفحص فيه الهوية وحالة الجهاز والصلاحية حتى من داخل الشركة.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 space-y-1.5">
              <p className="font-bold text-violet-300">
                <bdi dir="ltr">OWASP Top 10:2025</bdi>
              </p>
              <p className="text-slate-300">
                أحدث قائمة عالمية لأخطر ثغرات تطبيقات الويب، وعلى رأسها <bdi dir="ltr">Broken Access Control</bdi> و<bdi dir="ltr">Misconfiguration</bdi> و<bdi dir="ltr">Supply Chain</bdi> و<bdi dir="ltr">Injection</bdi>.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4 space-y-1.5">
              <p className="font-bold text-emerald-300">
                <bdi dir="ltr">SOC & SIEM</bdi>
              </p>
              <p className="text-slate-300">
                فريق المراقبة والاستجابة (<bdi dir="ltr">SOC</bdi>) الذي يعتمد على منصة <bdi dir="ltr">SIEM</bdi> لجمع السجلات وربط الأحداث ورصد التهديدات فور وقوعها.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Interactive 4-Stage Learning Roadmap (Beginner -> Pro) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                هتمشي إزاي من أول يوم لحد ما تفهم بجد؟
              </h2>
              <p className="text-sm text-slate-300">
                رتبنا لك الـ {MODULES.length} وحدة في 4 مراحل متدرجة — خلّص مرحلة وادخل في اللي بعدها بالترتيب.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>افتح جميع الوحدات ({MODULES.length})</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEARNING_STAGES.map((stage) => {
              const info = getStageProgress(stage, MODULES, progress);
              const isCurrent = stage.id === currentStage.id;
              return (
                <article
                  key={stage.id}
                  className={`flex flex-col rounded-2xl border p-6 transition-colors ${
                    isCurrent
                      ? 'border-cyan-400/60 bg-[#111c33]'
                      : 'border-[#1e293b] bg-[#0f172a]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className={isCurrent ? 'font-bold text-cyan-300' : 'text-slate-400'}>
                      {isCurrent ? 'مرحلتك الحالية' : stage.levelLabel}
                    </span>
                    <span className="tabular-nums text-slate-400">
                      {info.completedLessons}/{info.totalLessons} درس
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-50 mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4 flex-1">
                    {formatRtlText(stage.goal)}
                  </p>

                  <div className="space-y-4">
                    <div className="text-xs text-slate-400 space-y-1 border-t border-slate-800 pt-3">
                      <p>
                        الوحدات: <span className="text-slate-200 tabular-nums">{stage.moduleIds[0]} إلى {stage.moduleIds[stage.moduleIds.length - 1]}</span>
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-sky-400"
                            style={{ width: `${info.averagePercent}%` }}
                          />
                        </div>
                        <span className="font-semibold text-cyan-300 tabular-nums">
                          {info.averagePercent}%
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (info.nextIncompleteLesson) {
                            onOpenLesson(info.nextIncompleteLesson.id);
                          } else {
                            onOpenStage(stage.id);
                          }
                        }}
                        className={`flex-1 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          isCurrent
                            ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                            : 'bg-slate-800 text-slate-100 hover:bg-cyan-400 hover:text-slate-950'
                        }`}
                      >
                        {info.completed
                          ? 'مراجعة المرحلة'
                          : isCurrent
                            ? 'ابدأ الآن'
                            : 'استكشف المرحلة'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenStage(stage.id)}
                        className="rounded-lg border border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-300 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        الوحدات
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Simple 3-Step Guide: How to study on CYBER NEXUS */}
        <section className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
              إزاي تتعلم صح على المنصة في 3 خطوات؟
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              خطة بسيطة عشان تثبّت المعلومة وميكونش التعلم مجرد قراءة نظرية
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-800">
            <div className="pt-4 md:pt-0 first:pt-0 md:pl-6 space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-display text-sm font-bold">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>1. افهم الدرس بالترتيب</span>
              </div>
              <p className="text-sm leading-7 text-slate-300">
                اقرأ الشرح بالعامية والمثال الواقعي والمصطلحات الإنجليزية، وعلّم الدرس كمكتمل لما تستوعب الفكرة الأساسية.
              </p>
            </div>
            <div className="pt-4 md:pt-0 md:px-6 space-y-2">
              <div className="flex items-center gap-2 text-sky-300 font-display text-sm font-bold">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>2. جهّز الأدوات الرسمية وطبّق</span>
              </div>
              <p className="text-sm leading-7 text-slate-300">
                {formatRtlText(
                  'حمّل الأدوات الحقيقية من روابطها الرسمية بالترتيب (VirtualBox ثم Ubuntu ثم Python و Wireshark) واتبع خطوات الاستخدام.',
                )}
              </p>
            </div>
            <div className="pt-4 md:pt-0 md:pr-6 space-y-2">
              <div className="flex items-center gap-2 text-violet-300 font-display text-sm font-bold">
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>3. اختبر نفسك واسأل المدرس</span>
              </div>
              <p className="text-sm leading-7 text-slate-300">
                حل اختبار كل وحدة عشان تشوف شرح الإجابات، ولو في أي فكرة مش واضحة اسأل المدرس الذكي فورًا.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Recommended Next Lessons & Safe Labs/Tutor */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-50">
                  خطواتك الجاية بالترتيب
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  أقرب 3 دروس مقترحة ليك الآن بدون ما تحتار تبدأ بإيه
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer whitespace-nowrap"
              >
                كل الدروس
              </button>
            </div>

            {suggestedLessons.length === 0 ? (
              <div className="rounded-xl bg-slate-900/70 p-6 text-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-100">
                  أنهيت جميع الدروس الـ {ALL_LESSONS.length} في الأكاديمية.
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  تقدر تراجع الاختبارات أو تكمل تطبيقك العملي على الأدوات الرسمية ومنصات التدريب المجانية.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800/80">
                {suggestedLessons.map((lesson, idx) => {
                  const mod = MODULES.find((m) => m.id === lesson.moduleId);
                  return (
                    <div
                      key={lesson.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-slate-400">
                          {idx === 0 ? 'ابدأ هنا · ' : ''}الوحدة {lesson.moduleId}: {mod?.title}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="tabular-nums">{lesson.durationMinutes} دقيقة</span>
                        </p>
                        <h3 className="text-base font-bold text-slate-100">
                          {formatRtlText(lesson.title)}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                      >
                        <span>افتح الدرس</span>
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-slate-50 flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-violet-400" aria-hidden="true" />
                  <span>ابدأ تجهيز الأدوات بالترتيب</span>
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('labs')}
                  className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer whitespace-nowrap"
                >
                  كل الأدوات ({TOOL_GUIDES.length})
                </button>
              </div>
              <div className="divide-y divide-slate-800/80">
                {TOOL_GUIDES.slice(0, 4).map((tool, idx) => {
                  const done = progress.completedLabs.includes(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => onOpenLab(tool.id)}
                      className="w-full py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-right hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-100">
                          {idx + 1}. <bdi dir="ltr">{tool.name}</bdi>
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {tool.categoryLabel}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {done ? 'تم التجهيز' : tool.difficulty}
                        </p>
                      </div>
                      <ArrowLeft className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-50 flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-sky-400" aria-hidden="true" />
                <span>المدرس الذكي</span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {formatRtlText(
                  'لو وقفت في أي مصطلح أو أمر Linux أو خطأ Python، اسأل المدرس الذكي وهيبسطهولك بالعامية المصرية.',
                )}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('tutor')}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-xs font-bold text-cyan-300 hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>اسأل سؤال</span>
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 6. Specialization Tracks (Stage 4: Clearly framed as the Professional Destination) */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-violet-300 mb-1">
                {formatRtlText('مسارات تخصصية تطبيقية · Web AppSec · Python · DFIR')}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                المجالات اللي هتتخصص وتطبق فيها
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>عرض المنهج الكامل</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredModules.map((mod) => {
              const pct = getModuleCompletionPercent(mod, progress);
              const quizRec = progress.quizResults[mod.id];
              return (
                <article
                  key={mod.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0f172a] hover:border-cyan-500/40 transition-colors"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#0b1120]">
                    <SafeImage
                      src={mod.coverImage ?? ''}
                      alt={mod.title}
                      fallbackTitle={mod.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                      <span>الوحدة {mod.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.lessons.length} دروس</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.difficulty}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-50 mb-2">
                      {formatRtlText(mod.title)}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                      {formatRtlText(mod.summary)}
                    </p>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-violet-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-cyan-300 tabular-nums">
                          {pct}%
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenLesson(mod.lessons[0].id)}
                          className="flex-1 rounded-lg bg-slate-800 px-3 py-2.5 text-xs font-bold text-slate-50 hover:bg-cyan-400 hover:text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          افتح الوحدة
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenQuiz(mod.id)}
                          className="rounded-lg border border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:border-violet-400/60 hover:text-violet-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {quizRec ? `الاختبار (${quizRec.bestScore}%)` : 'الاختبار'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 7. Bottom Summary: Quiz Results & Achievements */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-50">أحدث نتائج الاختبارات</h2>
            {quizResultsList.length === 0 ? (
              <div className="rounded-xl bg-slate-900/60 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-slate-300">
                  لسه ماحليتش اختبارات. بعد قراءة أول وحدة، جرب اختبار الوحدة 1 لتثبيت الأساسيات.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuiz(1)}
                  className="rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                >
                  اختبار الوحدة 1
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs text-slate-400">
                      <th className="py-2.5 font-medium">الوحدة</th>
                      <th className="py-2.5 font-medium">أفضل درجة</th>
                      <th className="py-2.5 font-medium">الحالة</th>
                      <th className="py-2.5 font-medium" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {quizResultsList.slice(0, 5).map((rec) => {
                      const mod = MODULES.find((m) => m.id === rec.moduleId);
                      return (
                        <tr key={rec.moduleId} className="hover:bg-slate-800/30">
                          <td className="py-3 font-medium text-slate-100">
                            {rec.moduleId}. {mod?.title}
                          </td>
                          <td className="py-3 font-bold text-cyan-300 tabular-nums">
                            {rec.bestScore}%
                          </td>
                          <td className="py-3 text-xs font-medium text-slate-200">
                            {rec.passed ? 'ناجح' : 'يحتاج مراجعة'}
                          </td>
                          <td className="py-3 text-left">
                            <button
                              type="button"
                              onClick={() => onOpenQuiz(rec.moduleId)}
                              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer whitespace-nowrap"
                            >
                              إعادة
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-50 flex items-center gap-2">
                <Award className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <span>سجل الإنجازات</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('progress')}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer whitespace-nowrap"
              >
                {unlockedCount} / {achievements.length}
              </button>
            </div>
            <div className="divide-y divide-slate-800/80">
              {achievements.slice(0, 4).map((ach) => (
                <div key={ach.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        ach.unlocked ? 'text-cyan-300' : 'text-slate-200'
                      }`}
                    >
                      {ach.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{ach.description}</p>
                  </div>
                  <span className="text-xs text-slate-400 tabular-nums shrink-0">
                    {ach.unlocked ? 'مفتوح' : ach.progressText}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
