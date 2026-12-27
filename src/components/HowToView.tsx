import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { QrGraphic } from './QrGraphic';

interface HowToViewProps {
  language: Language;
}

export function HowToView({ language }: HowToViewProps) {
  const t = TRANSLATIONS[language].howTo;
  const [slideIndex, setSlideIndex] = useState(0);
  const [urlInput, setUrlInput] = useState('');
  const [checkResult, setCheckResult] = useState<'safe' | 'fake' | null>(null);

  const slides = t.steps;
  const currentSlide = slides[slideIndex];

  const verifyUrl = (value: string) => {
    const raw = value.trim().toLowerCase();
    if (!raw) {
      setCheckResult(null);
      return;
    }
    try {
      const normalized = raw.startsWith('http://') || raw.startsWith('https://') ? raw : `https://${raw}`;
      const parsed = new URL(normalized);
      const isOfficial =
        parsed.hostname === 'results.moeys.gov.kh' || parsed.hostname === 'www.results.moeys.gov.kh';
      setCheckResult(isOfficial ? 'safe' : 'fake');
    } catch {
      setCheckResult('fake');
    }
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    verifyUrl(urlInput);
  };

  return (
    <section className="max-w-[1160px] mx-auto px-5 md:px-8 py-10 md:py-14 space-y-12 view-enter">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#1B3A6B] mb-2">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
          {t.title}
        </h1>
        <p className="text-base text-[#475569] leading-relaxed mt-3">{t.subtitle}</p>
      </div>

      {/* 4 Quick Steps */}
      <div>
        <h2 className="text-lg font-bold text-[#0F172A] mb-5">{t.stepsTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.steps.map((step, idx) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setSlideIndex(idx)}
              className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                slideIndex === idx
                  ? 'bg-[#EEF3FA] border-[#1B3A6B]'
                  : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-[#1B3A6B] tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="text-sm font-bold text-[#0F172A] mt-2">{step.title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed mt-1.5">{step.body}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Storyboard Tutorial */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-bold text-[#0F172A]">{t.tutorialHeading}</h2>
          <p className="text-sm text-[#475569] mt-1">{t.tutorialSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 items-center">
          {/* Clean schematic visual matching current slide */}
          <div className="lg:col-span-6 bg-[#F8F9FB] border border-[#E2E8F0] rounded-lg p-6 min-h-[220px] flex items-center justify-center">
            {slideIndex === 0 && (
              <div className="w-full max-w-xs bg-white border border-[#CBD5E1] rounded-lg p-4 space-y-2.5 text-xs">
                <div className="flex justify-between pb-2 border-b border-[#E2E8F0]">
                  <span className="font-semibold text-[#1B3A6B]">Admit Card 2026</span>
                  <span className="font-mono text-[#64748B]">BC26-PP-0458</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Candidate ID</span>
                  <span className="font-mono font-semibold text-[#0F172A]">120458</span>
                </div>
                <div className="flex justify-between bg-[#EEF3FA] px-2.5 py-1.5 rounded">
                  <span className="text-[#1B3A6B] font-medium">Access Code</span>
                  <span className="font-mono font-semibold text-[#0F172A]">O9N7-K198</span>
                </div>
              </div>
            )}
            {slideIndex === 1 && (
              <div className="flex flex-col items-center gap-3 text-center">
                <QrGraphic size={116} label="Official admit card QR code" />
                <div className="bg-white border border-[#CBD5E1] rounded-md px-3 py-1.5 font-mono text-xs text-[#0F6B4B]">
                  https://results.moeys.gov.kh
                </div>
              </div>
            )}
            {slideIndex === 2 && (
              <div className="w-full max-w-xs bg-white border border-[#CBD5E1] rounded-lg p-4 space-y-3">
                <div className="space-y-1">
                  <div className="text-[11px] font-medium text-[#475569]">Candidate Number</div>
                  <div className="h-9 px-3 rounded border border-[#1B3A6B] flex items-center font-mono text-xs text-[#0F172A]">
                    120458
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-medium text-[#475569]">Confidential Access Code</div>
                  <div className="h-9 px-3 rounded border border-[#CBD5E1] flex items-center font-mono text-xs text-[#0F172A]">
                    •••••••••
                  </div>
                </div>
                <div className="h-9 rounded bg-[#1B3A6B] text-white text-xs font-semibold flex items-center justify-center">
                  View My Result
                </div>
              </div>
            )}
            {slideIndex === 3 && (
              <div className="w-full max-w-xs bg-white border border-[#CBD5E1] rounded-lg p-4 space-y-3 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-[#E2E8F0]">
                  <span className="font-semibold text-[#0F172A]">Shared Link</span>
                  <span className="text-[#0F6B4B] font-semibold">Active · 7 days</span>
                </div>
                <div className="font-mono text-[11px] text-[#64748B]">/share/ds-8f42-v91k</div>
                <div className="flex gap-2">
                  <div className="flex-1 py-1.5 text-center rounded border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] font-semibold">
                    Revoke Access
                  </div>
                  <div className="flex-1 py-1.5 text-center rounded border border-[#CBD5E1] text-[#0F172A] font-medium">
                    End Session
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Caption & controls */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-mono text-xs text-[#64748B] tabular-nums">
                {slideIndex + 1} / {slides.length}
              </p>
              <h3 className="text-xl font-bold text-[#0F172A] mt-1">{currentSlide.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed mt-2">{currentSlide.body}</p>
            </div>

            {/* Progress dots (functional buttons) */}
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Go to step ${i + 1}`}
                  onClick={() => setSlideIndex(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === slideIndex ? 'w-8 bg-[#1B3A6B]' : 'w-3 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                disabled={slideIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8F9FB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t.tutorialPrev}</span>
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((i) => Math.min(slides.length - 1, i + 1))}
                disabled={slideIndex === slides.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[#1B3A6B] text-white hover:bg-[#142D54] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{t.tutorialNext}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* URL Verification Checker & Trusted Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-7 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">{t.checkerHeading}</h2>
            <p className="text-sm text-[#475569] leading-relaxed mt-1">{t.checkerSubtitle}</p>
          </div>

          <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (checkResult) setCheckResult(null);
              }}
              placeholder={t.checkerPlaceholder}
              className="flex-1 h-11 px-3.5 rounded-lg border border-[#CBD5E1] bg-white font-mono text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 focus:outline-none"
            />
            <button
              type="submit"
              className="h-11 px-5 rounded-lg bg-[#1B3A6B] text-white text-sm font-semibold hover:bg-[#142D54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.checkerBtn}
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => {
                const sample = 'https://results.moeys.gov.kh';
                setUrlInput(sample);
                verifyUrl(sample);
              }}
              className="font-medium text-[#1B3A6B] hover:underline underline-offset-4 cursor-pointer"
            >
              {t.checkerSampleOfficial}
            </button>
            <button
              type="button"
              onClick={() => {
                const sample = 'https://moeys-bacii-results-free.com';
                setUrlInput(sample);
                verifyUrl(sample);
              }}
              className="font-medium text-[#991B1B] hover:underline underline-offset-4 cursor-pointer"
            >
              {t.checkerSampleFake}
            </button>
          </div>

          {checkResult === 'safe' && (
            <div className="rounded-lg bg-[#EDF7F3] border border-[#BBF7D0] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0F6B4B] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#0F6B4B]">{t.checkerSafeTitle}</p>
                <p className="text-xs text-[#065F46] leading-relaxed mt-0.5">{t.checkerSafeBody}</p>
              </div>
            </div>
          )}

          {checkResult === 'fake' && (
            <div className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#991B1B]">{t.checkerFakeTitle}</p>
                <p className="text-xs text-[#7F1D1D] leading-relaxed mt-0.5">{t.checkerFakeBody}</p>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-[#F1F4F8] border border-[#E2E8F0] rounded-xl p-6 md:p-7 space-y-4">
          <h2 className="text-base font-bold text-[#0F172A]">{t.telegramHeading}</h2>
          <ul className="space-y-3">
            {t.telegramItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#1B3A6B] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
