import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Bot, Send, X } from 'lucide-react';
import type { AppRoute, TutorMessage } from '../types/academy';

interface FloatingTutorProps {
  activeRoute: AppRoute;
  activeLessonTitle?: string;
  onOpenLesson: (lessonId: string) => void;
  onOpenFullTutor: () => void;
  onQuestionSent: () => void;
}

const QUICK_QUESTIONS = [
  'يعني إيه أمن سيبراني ببساطة؟',
  'يعني إيه Linux وليه بنستخدمه؟',
  'أبدأ منين لو أول مرة أفتح الموقع؟',
];

export function FloatingTutor({
  activeRoute,
  activeLessonTitle,
  onOpenLesson,
  onOpenFullTutor,
  onQuestionSent,
}: FloatingTutorProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 'float-welcome',
      role: 'assistant',
      timestamp: new Date().toISOString(),
      content:
        'أهلًا بيك! لو في أي كلمة مش واضحة أو أمر مش فاهمه في الموقع، اسألني هنا وهشرحهولك بالبلدي ومن غير تعقيد.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, loading, open]);

  // Hide floating button only when the user is already on the full Tutor chat page
  if (activeRoute === 'tutor') {
    return null;
  }

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: TutorMessage = {
      id: `fu-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const history = [...messages, userMsg]
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    onQuestionSent();

    try {
      const response = await fetch('/api/teach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          lessonContext: activeLessonTitle
            ? `المستخدم فاتح صفحة: ${activeRoute} — الدرس: ${activeLessonTitle}`
            : `المستخدم فاتح صفحة: ${activeRoute}`,
          history,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
        suggestedLessons?: TutorMessage['suggestedLessons'];
      };

      if (!response.ok || !data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            id: `fe-${Date.now()}`,
            role: 'error',
            content:
              data.error ||
              'مش قادر أرد دلوقتي بسبب مشكلة في الاتصال بالخادم. جرّب تاني بعد شوية.',
            timestamp: new Date().toISOString(),
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `fa-${Date.now()}`,
          role: 'assistant',
          content: data.answer!,
          suggestedLessons: data.suggestedLessons,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `fe-${Date.now()}`,
          role: 'error',
          content: 'تعذر الوصول للخادم دلوقتي. اتأكد من النت وجرّب تبعت سؤالك تاني.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-end gap-3" dir="rtl">
      {open && (
        <section
          aria-label="محادثة المساعد الذكي"
          className="w-[calc(100vw-2.5rem)] sm:w-[370px] overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1120] shadow-2xl shadow-black/60 flex flex-col max-h-[520px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-[#0f172a] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300 shrink-0">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-50 leading-tight truncate">
                  اسألني في أي وقت
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  للأمن السيبراني فقط (AI)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenFullTutor();
                }}
                className="rounded-md px-2 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                صفحة كاملة
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق نافذة المساعد"
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px] max-h-[330px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-6 whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-cyan-400/15 border border-cyan-400/30 text-slate-50'
                      : msg.role === 'error'
                        ? 'bg-rose-500/12 border border-rose-500/40 text-rose-100'
                        : 'bg-[#0f172a] border border-slate-800 text-slate-200'
                  }`}
                >
                  {msg.content}
                </div>

                {msg.suggestedLessons && msg.suggestedLessons.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {msg.suggestedLessons.map((s) => (
                      <button
                        key={s.lessonId}
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onOpenLesson(s.lessonId);
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0f172a] px-2.5 py-1 text-[11px] text-cyan-300 hover:border-cyan-400/60 cursor-pointer"
                      >
                        <span>{s.title}</span>
                        <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] text-slate-400">ممكن تبدأ تسأل:</p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="rounded-lg border border-slate-800 bg-[#0f172a] px-3 py-2 text-right text-xs text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-slate-800 bg-[#0f172a] px-3.5 py-2 text-xs text-slate-300">
                  بفكر في أبسط شرح لسؤالك...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="border-t border-slate-800 bg-[#0f172a] p-3 flex items-center gap-2"
          >
            <label htmlFor="floating-tutor-input" className="sr-only">
              اكتب سؤالك هنا
            </label>
            <input
              id="floating-tutor-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب أي سؤال مش فاهمه..."
              maxLength={1500}
              className="flex-1 rounded-lg border border-slate-700 bg-[#0b1120] px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="إرسال السؤال"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400 text-slate-950 hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'إغلاق المساعد الذكي AI' : 'اسأل المساعد الذكي AI'}
        className="inline-flex h-13 items-center gap-2 rounded-full border border-cyan-300/60 bg-cyan-400 px-4 text-slate-950 shadow-lg shadow-cyan-950/50 hover:bg-cyan-300 transition-colors cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <>
            <Bot className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-bold whitespace-nowrap">اسأل AI</span>
          </>
        )}
      </button>
    </div>
  );
}
