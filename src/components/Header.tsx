import { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, BadgeCheck } from 'lucide-react';
import { TABS, type TabId } from '@/data';

type Props = {
  active: TabId;
  onNavigate: (tab: TabId) => void;
};

export default function Header({ active, onNavigate }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (tab: TabId) => {
    onNavigate(tab);
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/70'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => go('home')}
          className="group flex items-center gap-2.5"
          aria-label="Faranang home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-600/30 transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-base font-700 tracking-tight transition-colors ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              Faranang
            </span>
            <span
              className={`text-[11px] font-medium tracking-wide transition-colors ${
                scrolled ? 'text-slate-500' : 'text-white/70'
              }`}
            >
              Business &amp; Training Solutions
            </span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => go(tab.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? scrolled
                      ? 'text-brand-700'
                      : 'text-white'
                    : scrolled
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full ${
                      scrolled ? 'bg-brand-600' : 'bg-accent-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span
            className={`hidden lg:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${
              scrolled
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-white/20 bg-white/10 text-white'
            }`}
          >
            <BadgeCheck className="h-3.5 w-3.5" />
            SETA Accredited
          </span>
          <button
            onClick={() => go('contact')}
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/40 active:scale-95"
          >
            Enquire now
          </button>
        </div>

        <button
          className={`md:hidden grid h-10 w-10 place-items-center rounded-lg transition-colors ${
            scrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg">
          <nav className="flex flex-col gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => go(tab.id)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  active === tab.id
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              onClick={() => go('contact')}
              className="mt-2 rounded-lg bg-brand-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Enquire now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
