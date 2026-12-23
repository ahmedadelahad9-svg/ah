import { useCallback, useEffect, useState } from 'react';
import type { AppRoute, QuizResultRecord, StudentProgress } from './types/academy';
import { getLessonById, getModuleById } from './data/curriculum';
import {
  createEmptyProgress,
  gradeQuiz,
  loadProgress,
  saveProgress,
} from './utils/progress';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import { LessonView } from './components/LessonView';
import { QuizView } from './components/QuizView';
import { LabsView } from './components/LabsView';
import { TutorView } from './components/TutorView';
import { ProgressView } from './components/ProgressView';
import { FloatingTutor } from './components/FloatingTutor';

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [route, setRoute] = useState<AppRoute>('dashboard');
  const [curriculumStageFilter, setCurriculumStageFilter] = useState<number | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string>('m1-l1');
  const [activeQuizModuleId, setActiveQuizModuleId] = useState<number>(1);
  const [activeLabId, setActiveLabId] = useState<string | null>(null);
  const [tutorLessonId, setTutorLessonId] = useState<string | null>(null);
  const [tutorContext, setTutorContext] = useState<string>('');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    window.setTimeout(() => {
      setNotice((current) => (current === message ? null : current));
    }, 2800);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    if (nextRoute === 'curriculum') {
      setCurriculumStageFilter(null);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenStage = useCallback((stageId: number) => {
    setCurriculumStageFilter(stageId);
    setRoute('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLesson = useCallback((lessonId: string) => {
    const info = getLessonById(lessonId);
    if (!info) return;
    setActiveLessonId(lessonId);
    setProgress((prev) => ({
      ...prev,
      lastLessonId: lessonId,
      lastModuleId: info.module.id,
      lastVisitedAt: new Date().toISOString(),
    }));
    setRoute('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLessonByModule = useCallback(
    (moduleId: number) => {
      const mod = getModuleById(moduleId);
      if (mod && mod.lessons.length > 0) {
        handleOpenLesson(mod.lessons[0].id);
      }
    },
    [handleOpenLesson],
  );

  const handleOpenQuiz = useCallback((moduleId: number) => {
    setActiveQuizModuleId(moduleId);
    setRoute('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLab = useCallback((labId: string) => {
    setActiveLabId(labId);
    setRoute('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleContinueLearning = useCallback(() => {
    if (progress.lastLessonId && getLessonById(progress.lastLessonId)) {
      handleOpenLesson(progress.lastLessonId);
    } else {
      handleOpenLesson('m1-l1');
    }
  }, [progress.lastLessonId, handleOpenLesson]);

  const handleToggleLessonComplete = useCallback(
    (lessonId: string) => {
      setProgress((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        const completedLessons = exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId];
        showNotice(exists ? 'تم إلغاء علامة إتمام الدرس.' : 'تم تسجيل إتمام الدرس وحفظ التقدم.');
        return { ...prev, completedLessons };
      });
    },
    [showNotice],
  );

  const handleToggleTaskComplete = useCallback(
    (lessonId: string) => {
      setProgress((prev) => {
        const exists = prev.completedTasks.includes(lessonId);
        const completedTasks = exists
          ? prev.completedTasks.filter((id) => id !== lessonId)
          : [...prev.completedTasks, lessonId];
        showNotice(exists ? 'تم إلغاء علامة المهمة التطبيقية.' : 'ممتاز! تم حفظ إنجاز المهمة التطبيقية.');
        return { ...prev, completedTasks };
      });
    },
    [showNotice],
  );

  const handleSubmitQuiz = useCallback(
    (moduleId: number, selectedAnswers: Record<string, number>): QuizResultRecord => {
      const mod = getModuleById(moduleId);
      const result = gradeQuiz(
        moduleId,
        mod?.quiz ?? [],
        selectedAnswers,
        progress.quizResults[moduleId],
      );
      setProgress((prev) => ({
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [moduleId]: result,
        },
      }));
      showNotice(
        result.lastScore >= 60
          ? `تم حفظ نتيجة الاختبار: ${result.lastScore}% — ناجح.`
          : `تم حفظ محاولتك: ${result.lastScore}% — تقدر تعيده في أي وقت.`,
      );
      return result;
    },
    [progress.quizResults, showNotice],
  );

  const handleUpdateLabTasks = useCallback(
    (labId: string, completedTaskIds: string[], allDone: boolean) => {
      setProgress((prev) => {
        const exists = prev.completedLabs.includes(labId);
        let completedLabs = prev.completedLabs;
        if (allDone && !exists) {
          completedLabs = [...prev.completedLabs, labId];
          showNotice('أحسنت! تم تسجيل إنك ثبّت وجرّبت الأداة.');
        } else if (!allDone && exists) {
          completedLabs = prev.completedLabs.filter((id) => id !== labId);
          showNotice('تم إلغاء علامة تجهيز الأداة.');
        }
        return {
          ...prev,
          completedLabs,
          completedLabTasks: {
            ...prev.completedLabTasks,
            [labId]: completedTaskIds,
          },
        };
      });
    },
    [showNotice],
  );

  const handleAskTutorFromLesson = useCallback((lessonId: string, contextText: string) => {
    setTutorLessonId(lessonId);
    setTutorContext(contextText);
    setRoute('tutor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTutorQuestionSent = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      tutorQuestionsCount: prev.tutorQuestionsCount + 1,
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    const empty = createEmptyProgress();
    setProgress(empty);
    saveProgress(empty);
    showNotice('تم مسح سجل التقدم والبدء من جديد.');
  }, [showNotice]);

  return (
    <div className="min-h-screen flex flex-col bg-[#070b14] text-slate-100">
      <Navbar
        activeRoute={route}
        onNavigate={navigate}
        onContinueLearning={handleContinueLearning}
        hasStarted={Boolean(progress.lastLessonId || progress.completedLessons.length > 0)}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-cyan-500/40 bg-[#0f172a] px-4 py-3 text-xs sm:text-sm font-semibold text-cyan-200 shadow-lg"
        >
          {notice}
        </div>
      )}

      <main className="flex-1">
        {route === 'dashboard' && (
          <DashboardView
            progress={progress}
            onOpenLesson={handleOpenLesson}
            onOpenQuiz={handleOpenQuiz}
            onOpenLab={handleOpenLab}
            onOpenStage={handleOpenStage}
            onNavigate={navigate}
            onContinueLearning={handleContinueLearning}
          />
        )}

        {route === 'curriculum' && (
          <CurriculumView
            progress={progress}
            initialStageFilter={curriculumStageFilter}
            onOpenLesson={handleOpenLesson}
            onOpenQuiz={handleOpenQuiz}
          />
        )}

        {route === 'lesson' && (
          <LessonView
            lessonId={activeLessonId}
            progress={progress}
            onToggleLessonComplete={handleToggleLessonComplete}
            onToggleTaskComplete={handleToggleTaskComplete}
            onOpenLesson={handleOpenLesson}
            onOpenQuiz={handleOpenQuiz}
            onOpenLab={handleOpenLab}
            onAskTutor={handleAskTutorFromLesson}
            onBackToCurriculum={() => navigate('curriculum')}
          />
        )}

        {route === 'quiz' && (
          <QuizView
            moduleId={activeQuizModuleId}
            previousResult={progress.quizResults[activeQuizModuleId]}
            onSubmitQuiz={handleSubmitQuiz}
            onOpenLesson={handleOpenLesson}
            onOpenQuiz={handleOpenQuiz}
            onBackToCurriculum={() => navigate('curriculum')}
          />
        )}

        {route === 'labs' && (
          <LabsView
            initialLabId={activeLabId}
            progress={progress}
            onUpdateLabTasks={handleUpdateLabTasks}
            onOpenLessonByModule={handleOpenLessonByModule}
          />
        )}

        {route === 'tutor' && (
          <TutorView
            initialLessonId={tutorLessonId}
            initialContext={tutorContext}
            onOpenLesson={handleOpenLesson}
            onQuestionSent={handleTutorQuestionSent}
          />
        )}

        {route === 'progress' && (
          <ProgressView
            progress={progress}
            onOpenLesson={handleOpenLesson}
            onOpenQuiz={handleOpenQuiz}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <FloatingTutor
        activeRoute={route}
        activeLessonTitle={
          route === 'lesson' ? getLessonById(activeLessonId)?.lesson.title : undefined
        }
        onOpenLesson={handleOpenLesson}
        onOpenFullTutor={() => navigate('tutor')}
        onQuestionSent={handleTutorQuestionSent}
      />

      <footer className="border-t border-[#1e293b]/80 bg-[#070b14] pt-8 pb-24 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Student & School Project Credit */}
          <div className="rounded-2xl border border-[#1e293b] bg-[#0b1120] p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-sm sm:text-base font-bold text-slate-100">
                مشروع عمل الطالب:{' '}
                <span className="text-cyan-300">أحمد عادل</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                مدرسة الأورمان للحاسبات والإلكترونيات
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
              <p>
                <span className="text-slate-400">تحت إشراف: </span>
                <span className="font-semibold text-slate-100">ميس شروق</span>
              </p>
              <p>
                <span className="text-slate-400">مدير المدرسة: </span>
                <span className="font-semibold text-slate-100">أ/ خالد</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              <span dir="ltr" className="font-display font-bold text-slate-200">
                CYBER NEXUS ACADEMY
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              شرح عملي للأمن السيبراني بالعامية المصرية عشان أي حد يبدأ من الصفر يفهم
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('curriculum')}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                المنهج (14 وحدة)
              </button>
              <button
                type="button"
                onClick={() => navigate('labs')}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                الأدوات والتطبيق
              </button>
              <button
                type="button"
                onClick={() => navigate('tutor')}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                المساعد الذكي
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
