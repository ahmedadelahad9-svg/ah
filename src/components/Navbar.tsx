import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../types/academy';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onContinueLearning: () => void;
  hasStarted: boolean;
}

const NAV_ITEMS: { id: AppRoute; label: string }[] = [
  { id: 'dashboard', label: 'لوحة التحكم' },
  { id: 'curriculum', label: 'المنهج' },
  { id: 'labs', label: 'الأدوات والتطبيق' },
  { id: 'tutor', label: 'المدرس الذكي' },
  { id: 'progress', label: 'الإنجازات' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  onContinueLearning,
  hasStarted,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (id: AppRoute) => {
    if (activeRoute === id) return true;
    if (id === 'curriculum' && (activeRoute === 'lesson' || activeRoute === 'quiz')) {
      return true;
    }
    return false;
  };

  const handleSelect = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1e293b]/80 bg-[#070b14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-50 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span dir="ltr" className="inline-block">
            CYBER <span className="text-cyan-400">NEXUS</span> ACADEMY
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-slate-50'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-gradient-to-l from-cyan-400 via-sky-400 to-violet-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onContinueLearning();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasStarted ? 'كمل التعلم' : 'ابدأ التعلم'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 hover:border-cyan-500/60 hover:text-cyan-300 transition-colors min-h-[44px] min-w-[44px] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0b1120] px-4 py-4 md:hidden">
          <nav aria-label="قائمة الهاتف" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-right text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                    active
                      ? 'bg-cyan-500/12 text-cyan-300'
                      : 'text-slate-200 hover:bg-slate-800/70'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContinueLearning();
              }}
              className="mt-2 rounded-lg bg-cyan-400 px-4 py-3 text-center text-sm font-bold text-slate-950 hover:bg-cyan-300 transition-colors min-h-[44px] cursor-pointer"
            >
              {hasStarted ? 'كمل التعلم' : 'ابدأ التعلم'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
