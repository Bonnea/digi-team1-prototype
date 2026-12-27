import { useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, AlertTriangle, FileText } from 'lucide-react';
import type { AccessCodeRecord, AppView, Language, StudentRecord } from '../types';
import {
  LOCKOUT_SECONDS,
  MAX_FAILED_ATTEMPTS,
  MOCK_STUDENTS,
  RELEASE_TIME_TEXT_EN,
  RELEASE_TIME_TEXT_KM,
} from '../data/mockStudents';
import { TRANSLATIONS } from '../data/translations';
import { QrGraphic } from './QrGraphic';
import { AdmitCardPreview } from './AdmitCardPreview';

interface LookupViewProps {
  language: Language;
  accessCodes: Record<string, AccessCodeRecord>;
  failedAttempts: number;
  lockoutRemaining: number;
  onVerify: (candidateNumber: string, accessCode: string) => boolean;
  onResetLockout: () => void;
  onNavigate: (view: AppView) => void;
}

export function LookupView({
  language,
  accessCodes,
  failedAttempts,
  lockoutRemaining,
  onVerify,
  onResetLockout,
  onNavigate,
}: LookupViewProps) {
  const t = TRANSLATIONS[language].lookup;
  const [candidateNumber, setCandidateNumber] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [showAdmitModal, setShowAdmitModal] = useState(false);

  const primaryStudent: StudentRecord = MOCK_STUDENTS[0];
  const secondaryStudent: StudentRecord = MOCK_STUDENTS[1];
  const isLocked = lockoutRemaining > 0;
  const attemptsLeft = Math.max(0, MAX_FAILED_ATTEMPTS - failedAttempts);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked || isChecking) return;
    setIsChecking(true);
    setHasError(false);

    window.setTimeout(() => {
      const ok = onVerify(candidateNumber.trim(), accessCode.trim());
      setIsChecking(false);
      if (!ok) {
        setHasError(true);
      }
    }, 240);
  };

  const fillCredentials = (cand: string, code: string) => {
    setCandidateNumber(cand);
    setAccessCode(code);
    setHasError(false);
  };

  return (
    <section className="max-w-[1160px] mx-auto px-5 md:px-8 py-10 md:py-14 view-enter">
      {/* Intro headline */}
      <div className="max-w-2xl mb-8 md:mb-10">
        <p className="text-xs font-medium text-[#1B3A6B] mb-2">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-[2.5rem] font-bold tracking-tight text-[#0F172A] leading-[1.15]">
          {t.title}
        </h1>
        <p className="text-base text-[#475569] leading-relaxed mt-3">{t.subtitle}</p>
      </div>

      {/* Main 2-column balanced grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Primary Lookup Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-8 flex flex-col justify-between">
          <div>
            {/* Scheduled nationwide release strip */}
            <div className="pb-5 mb-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">{t.releaseNoticeTitle}</p>
                <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">{t.releaseNoticeBody}</p>
              </div>
              <span className="font-mono text-xs font-medium text-[#1B3A6B] tabular-nums whitespace-nowrap shrink-0">
                {language === 'km' ? RELEASE_TIME_TEXT_KM : RELEASE_TIME_TEXT_EN}
              </span>
            </div>

            {/* Lockout state */}
            {isLocked ? (
              <div
                className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-5 mb-6"
                role="alert"
              >
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h2 className="text-sm font-bold text-[#991B1B]">{t.lockoutTitle}</h2>
                    <p className="text-sm text-[#7F1D1D] leading-relaxed tabular-nums">
                      {t.lockoutBody(lockoutRemaining || LOCKOUT_SECONDS)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onResetLockout();
                        setHasError(false);
                      }}
                      className="text-xs font-semibold text-[#991B1B] underline underline-offset-4 hover:text-[#7F1D1D] cursor-pointer"
                    >
                      {t.resetLockout}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              hasError && (
                <div
                  className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-4 mb-6"
                  role="alert"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="text-sm font-bold text-[#991B1B]">{t.errorTitle}</p>
                      <p className="text-sm text-[#7F1D1D] leading-relaxed">{t.errorGeneric}</p>
                      <p className="text-xs text-[#991B1B]/90 leading-relaxed">{t.errorPrivacyNote}</p>
                      <p className="text-xs font-mono font-medium text-[#991B1B] tabular-nums pt-1">
                        {t.attemptsRemaining(attemptsLeft, MAX_FAILED_ATTEMPTS)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="candidate-number"
                  className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                >
                  {t.candidateLabel}
                </label>
                <input
                  id="candidate-number"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={t.candidatePlaceholder}
                  value={candidateNumber}
                  disabled={isLocked}
                  onChange={(e) => {
                    setCandidateNumber(e.target.value);
                    if (hasError) setHasError(false);
                  }}
                  className="w-full h-12 px-4 rounded-lg border border-[#CBD5E1] bg-white font-mono text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 focus:outline-none disabled:bg-[#F1F4F8] disabled:text-[#94A3B8] transition-colors tabular-nums"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="access-code"
                  className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                >
                  {t.codeLabel}
                </label>
                <div className="relative">
                  <input
                    id="access-code"
                    type={showCode ? 'text' : 'password'}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={t.codePlaceholder}
                    value={accessCode}
                    disabled={isLocked}
                    onChange={(e) => {
                      setAccessCode(e.target.value.toUpperCase());
                      if (hasError) setHasError(false);
                    }}
                    className="w-full h-12 pl-4 pr-20 rounded-lg border border-[#CBD5E1] bg-white font-mono text-base tracking-wider text-[#0F172A] placeholder:text-[#94A3B8] placeholder:tracking-normal focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 focus:outline-none disabled:bg-[#F1F4F8] disabled:text-[#94A3B8] transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode((v) => !v)}
                    disabled={isLocked}
                    aria-label={showCode ? t.hideCode : t.showCode}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] rounded-md hover:bg-[#F1F4F8] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {showCode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showCode ? t.hideCode : t.showCode}</span>
                  </button>
                </div>
                <p className="text-xs text-[#64748B] mt-1.5">{t.codeHelp}</p>
              </div>

              <button
                type="submit"
                disabled={isLocked || isChecking || !candidateNumber.trim() || !accessCode.trim()}
                className="w-full h-12 rounded-lg bg-[#1B3A6B] text-white text-sm font-semibold hover:bg-[#142D54] disabled:bg-[#94A3B8] disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {isChecking ? t.checkingBtn : t.submitBtn}
              </button>
            </form>

            {/* Secondary text links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 mt-6 border-t border-[#E2E8F0] text-sm">
              <button
                type="button"
                onClick={() => onNavigate('lost-code')}
                className="font-medium text-[#1B3A6B] hover:underline underline-offset-4 cursor-pointer"
              >
                {t.needHelpLost}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('how-to')}
                className="font-medium text-[#475569] hover:text-[#0F172A] hover:underline underline-offset-4 cursor-pointer"
              >
                {t.needHelpVerify}
              </button>
            </div>
          </div>

          <p className="text-xs text-[#64748B] mt-6 pt-4 border-t border-[#F1F4F8]">
            {t.privacyNote}
          </p>
        </div>

        {/* Right: Admit Card Preview + Anti-Phishing + Quick Demo Helper */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Compact Admit Card teaser */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">{t.viewAdmitCard}</h2>
                  <p className="text-xs text-[#64748B] mt-1">
                    {language === 'km'
                      ? `${primaryStudent.fullNameKm} · ${primaryStudent.candidateNumber}`
                      : `${primaryStudent.fullNameEn} · ${primaryStudent.candidateNumber}`}
                  </p>
                </div>
                <QrGraphic size={68} label="Official admit card QR code preview" />
              </div>

              <dl className="space-y-2.5 text-xs border-t border-[#E2E8F0] pt-4">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#64748B]">Result ID</dt>
                  <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                    {primaryStudent.resultId}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#64748B]">Active Code</dt>
                  <dd className="font-mono font-semibold text-[#1B3A6B] tabular-nums">
                    {accessCodes[primaryStudent.candidateNumber].activeCode}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#64748B]">Official URL</dt>
                  <dd className="font-mono text-[#0F172A]">results.moeys.gov.kh</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => setShowAdmitModal(true)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#CBD5E1] bg-white text-sm font-medium text-[#0F172A] hover:bg-[#F8F9FB] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#1B3A6B]" />
              <span>{t.viewAdmitCard}</span>
            </button>
          </div>

          {/* Anti-phishing notice */}
          <div className="bg-[#EEF3FA] border border-[#CBD5E1] rounded-xl p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#1B3A6B] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-[#0F172A]">{t.antiPhishingHeading}</h2>
                <p className="text-xs text-[#334155] leading-relaxed mt-1.5">{t.antiPhishingBody}</p>
              </div>
            </div>
          </div>

          {/* Discreet prototype test shortcuts */}
          <div className="bg-[#F1F4F8] border border-[#E2E8F0] rounded-xl p-5">
            <p className="text-xs font-semibold text-[#0F172A] mb-3">{t.demoHeading}</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  fillCredentials(
                    primaryStudent.candidateNumber,
                    accessCodes[primaryStudent.candidateNumber].activeCode
                  )
                }
                className="text-left px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#1B3A6B] text-xs font-medium text-[#0F172A] transition-colors cursor-pointer"
              >
                <span className="block truncate">{t.demoFillA}</span>
                <span className="block font-mono text-[11px] text-[#64748B] tabular-nums mt-0.5">
                  {primaryStudent.candidateNumber} · {accessCodes[primaryStudent.candidateNumber].activeCode}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  fillCredentials(
                    secondaryStudent.candidateNumber,
                    accessCodes[secondaryStudent.candidateNumber].activeCode
                  )
                }
                className="text-left px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#1B3A6B] text-xs font-medium text-[#0F172A] transition-colors cursor-pointer"
              >
                <span className="block truncate">{t.demoFillC}</span>
                <span className="block font-mono text-[11px] text-[#64748B] tabular-nums mt-0.5">
                  {secondaryStudent.candidateNumber} · {accessCodes[secondaryStudent.candidateNumber].activeCode}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const oldCode =
                    accessCodes[primaryStudent.candidateNumber].invalidatedCodes[0] || 'X2M8-R401';
                  fillCredentials(primaryStudent.candidateNumber, oldCode);
                }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#991B1B] text-xs font-medium text-[#0F172A] transition-colors cursor-pointer"
              >
                <span className="block truncate">{t.demoFillOld}</span>
                <span className="block font-mono text-[11px] text-[#64748B] tabular-nums mt-0.5">
                  {accessCodes[primaryStudent.candidateNumber].invalidatedCodes[0] || 'X2M8-R401'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => fillCredentials(primaryStudent.candidateNumber, 'WRONG-000')}
                className="text-left px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#991B1B] text-xs font-medium text-[#0F172A] transition-colors cursor-pointer"
              >
                <span className="block truncate">{t.demoFillWrong}</span>
                <span className="block font-mono text-[11px] text-[#64748B] tabular-nums mt-0.5">
                  WRONG-000
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showAdmitModal && (
        <AdmitCardPreview
          language={language}
          student={primaryStudent}
          codeRecord={accessCodes[primaryStudent.candidateNumber]}
          onClose={() => setShowAdmitModal(false)}
          onUseCredentials={fillCredentials}
        />
      )}
    </section>
  );
}
