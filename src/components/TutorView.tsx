import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Send,
  Trash2,
} from 'lucide-react';
import type { TutorMessage } from '../types/academy';
import { getLessonById } from '../data/curriculum';

interface TutorViewProps {
  initialLessonId?: string | null;
  initialContext?: string;
  onOpenLesson: (lessonId: string) => void;
  onQuestionSent: () => void;
}

const STARTER_PROMPTS = [
  'يعني إيه \u2066Linux\u2069 وليه بنستخدمه بدل \u2066Windows\u2069؟',
  'اشرحلي يعني إيه \u2066HTTP\u2069 و \u2066HTTPS\u2069 كأني مبتدئ خالص',
  'إيه الفرق بين \u2066Hashing\u2069 و \u2066Encryption\u2069 بمثال مصري سهل؟',
  'ليه أمر \u2066chmod 777\u2069 خطر وإيه البديل الصح لملف \u2066.env\u2069؟',
  'يعني إيه سلسلة الحيازة \u2066Chain of Custody\u2069 في التحليل الجنائي؟',
];

export function TutorView({
  initialLessonId,
  initialContext = '',
  onOpenLesson,
  onQuestionSent,
}: TutorViewProps) {
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      timestamp: new Date().toISOString(),
      content:
        'أهلًا بيك! لو فيه كلمة إنجليزية مش عارف معناها، أو أمر \u2066Linux\u2069 مش فاهم بيعمل إيه، أو حاسس إنك تايه ومش عارف تبدأ منين — اكتب سؤالك هنا وهشرحهولك بهدوء وبالعامية المصرية.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiReady, setApiReady] = useState<boolean | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const contextLesson = initialLessonId ? getLessonById(initialLessonId) : null;

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => res.json())
      .then((data: { tutorConfigured?: boolean }) => {
        if (active) setApiReady(Boolean(data.tutorConfigured));
      })
      .catch(() => {
        if (active) setApiReady(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg]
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
          lessonContext: initialContext || (contextLesson ? `${contextLesson.module.title} - ${contextLesson.lesson.title}` : ''),
          currentLessonId: initialLessonId ?? undefined,
          history: nextHistory,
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
            id: `e-${Date.now()}`,
            role: 'error',
            content:
              data.error ||
              'حصل خطأ غير متوقع أثناء الاتصال بخادم المدرس الذكي (/api/teach).',
            timestamp: new Date().toISOString(),
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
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
          id: `e-${Date.now()}`,
          role: 'error',
          content:
            'تعذر الوصول لخادم الأكاديمية (/api/teach). اتأكد من الاتصال وجرّب تبعت سؤالك تاني.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const clearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        timestamp: new Date().toISOString(),
        content: 'بدأنا محادثة جديدة. تحب نسأل في إيه النهاردة؟',
      },
    ]);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-50">
            المدرس الذكي
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            مخصص للأمن السيبراني فقط — يجاوبك بالعامية المصرية، يبسط أي أمر أو مصطلح، ويقترح عليك الدروس المناسبة
          </p>
        </div>
        <button
          type="button"
          onClick={clearChat}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:border-slate-500 hover:text-slate-100 cursor-pointer self-start sm:self-auto"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>محادثة جديدة</span>
        </button>
      </div>

      {apiReady === false && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 flex items-start gap-3 text-sm text-amber-100"
        >
          <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            الاتصال بخدمة المدرس الذكي غير مكتمل حاليًا لأن مفتاح Gemini API غير مضبوط في إعدادات
            الخادم (Secrets). أي إرسال سيعرض رسالة خطأ واضحة دون اختلاق إجابات عشوائية.
          </p>
        </div>
      )}

      {contextLesson && (
        <div className="rounded-xl border border-cyan-500/25 bg-[#0f172a] px-4 py-3 text-xs text-slate-200 flex items-center justify-between gap-3">
          <span>
            بتسأل في سياق الدرس: <strong className="text-cyan-300">{contextLesson.lesson.title}</strong>
          </span>
          <button
            type="button"
            onClick={() => onOpenLesson(contextLesson.lesson.id)}
            className="text-cyan-300 hover:text-cyan-200 font-semibold shrink-0 cursor-pointer"
          >
            فتح الدرس
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chat Column */}
        <section className="lg:col-span-8 flex flex-col overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0f172a]">
          <div className="h-[440px] sm:h-[500px] overflow-y-auto p-5 space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 text-sm leading-7 whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-cyan-400/15 border border-cyan-400/30 text-slate-50'
                      : msg.role === 'error'
                        ? 'bg-rose-500/12 border border-rose-500/40 text-rose-100'
                        : 'bg-[#0b1120] border border-slate-800 text-slate-200'
                  }`}
                >
                  <p className="text-[11px] font-semibold mb-1 text-slate-400">
                    {msg.role === 'user'
                      ? 'أنت'
                      : msg.role === 'error'
                        ? 'تنبيه اتصال'
                        : 'المدرس الذكي'}
                  </p>
                  {msg.content}
                </div>

                {msg.suggestedLessons && msg.suggestedLessons.length > 0 && (
                  <div className="mt-2.5 max-w-[90%] sm:max-w-[82%] space-y-1.5">
                    <p className="text-[11px] text-slate-400 flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      <span>دروس مقترحة مرتبطة بسؤالك:</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {msg.suggestedLessons.map((s) => (
                        <button
                          key={s.lessonId}
                          type="button"
                          onClick={() => onOpenLesson(s.lessonId)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#0b1120] px-3 py-1.5 text-xs text-cyan-300 hover:border-cyan-400/60 transition-colors cursor-pointer"
                        >
                          <span>{s.title}</span>
                          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-slate-800 bg-[#0b1120] px-4 py-3 text-sm text-slate-300">
                  المدرس الذكي بيجهز الشرح...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-800 bg-[#0b1120] p-4 flex items-end gap-3"
          >
            <div className="flex-1">
              <label htmlFor="tutor-question" className="sr-only">
                اكتب سؤالك للمدرس الذكي
              </label>
              <textarea
                id="tutor-question"
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendQuestion(input);
                  }
                }}
                placeholder="اكتب سؤالك بالعربي أو الصق رسالة الخطأ..."
                maxLength={2000}
                className="w-full resize-none rounded-xl border border-slate-700 bg-[#0f172a] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-5 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0 mb-0.5"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>إرسال</span>
            </button>
          </form>
        </section>

        {/* Suggested Prompts Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#1e293b] bg-[#0f172a] p-5 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-50">أسئلة سريعة للبداية</h2>
          <div className="space-y-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => void sendQuestion(prompt)}
                className="w-full rounded-xl border border-slate-800 bg-[#0b1120] p-3.5 text-right text-xs sm:text-sm text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
          <p className="pt-2 border-t border-slate-800 text-xs leading-6 text-slate-400">
            تنبيه: المدرس الذكي مخصص للأمن السيبراني الدفاعي والتعلم الأخلاقي فقط، ولا يستخدم أي
            مفاتيح سرية داخل المتصفح.
          </p>
        </aside>
      </div>
    </div>
  );
}
