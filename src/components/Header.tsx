import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  isAuthenticated: boolean;
  onEndSession: () => void;
}

export function Header({
  language,
  onLanguageChange,
  activeView,
  onNavigate,
  isAuthenticated,
  onEndSession,
}: HeaderProps) {
  const t = TRANSLATIONS[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { view: AppView; label: string }[] = [
    { view: isAuthenticated ? 'result' : 'lookup', label: t.nav.lookup },
    { view: 'lost-code', label: t.nav.lostCode },
    { view: 'how-to', label: t.nav.howTo },
    { view: 'compare', label: t.nav.compare },
    { view: 'future', label: t.nav.future },
  ];

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <div className="no-print">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNav(isAuthenticated ? 'result' : 'lookup')}
            className="font-display text-lg font-bold tracking-tight text-[#1B3A6B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
          >
            {t.brand}
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                activeView === item.view ||
                (item.view === 'result' && activeView === 'lookup') ||
                (item.view === 'lookup' && activeView === 'result');
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.view)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#1B3A6B] border-[#1B3A6B]'
                      : 'text-[#475569] border-transparent hover:text-[#0F172A] hover:border-[#CBD5E1]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu button) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (isAuthenticated) {
                  onEndSession();
                } else {
                  handleNav('lookup');
                }
              }}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B3A6B] text-white hover:bg-[#142D54] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              {isAuthenticated ? t.ctaEndSession : t.ctaCheck}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F172A] hover:bg-[#F1F4F8] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-[#E2E8F0] bg-white px-5 py-3 space-y-1" aria-label="Mobile">
            {navItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.view)}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EEF3FA] text-[#1B3A6B]'
                      : 'text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (isAuthenticated) {
                  onEndSession();
                } else {
                  handleNav('lookup');
                }
              }}
              className="block w-full text-left px-3 py-2.5 mt-2 rounded-lg text-sm font-semibold bg-[#1B3A6B] text-white cursor-pointer"
            >
              {isAuthenticated ? t.ctaEndSession : t.ctaCheck}
            </button>
          </nav>
        )}
      </header>

      {/* Quiet institutional utility ribbon with bilingual switch */}
      <div className="bg-[#F1F4F8] border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#475569]">
            <span className="font-medium text-[#0F172A]">{t.utilityBanner}</span>
            <span aria-hidden="true" className="text-[#94A3B8]">·</span>
            <span>{t.utilityNote}</span>
          </div>

          <div
            className="inline-flex items-center p-0.5 bg-white border border-[#E2E8F0] rounded-lg shrink-0"
            role="group"
            aria-label={t.langSwitchLabel}
          >
            <button
              type="button"
              onClick={() => onLanguageChange('km')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'km'
                  ? 'bg-[#1B3A6B] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#1B3A6B] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
