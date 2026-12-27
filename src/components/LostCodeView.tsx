import { useState } from 'react';
import { RefreshCw, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AccessCodeRecord, AppView, Language } from '../types';
import { MOCK_STUDENTS } from '../data/mockStudents';
import { TRANSLATIONS } from '../data/translations';

interface LostCodeViewProps {
  language: Language;
  accessCodes: Record<string, AccessCodeRecord>;
  onIssueReplacement: (candidateNumber: string) => { oldCode: string; newCode: string };
  onNavigate: (view: AppView) => void;
}

export function LostCodeView({
  language,
  accessCodes,
  onIssueReplacement,
  onNavigate,
}: LostCodeViewProps) {
  const t = TRANSLATIONS[language].lostCode;
  const [selectedCandidate, setSelectedCandidate] = useState(MOCK_STUDENTS[0].candidateNumber);
  const [lastReplacement, setLastReplacement] = useState<{ oldCode: string; newCode: string } | null>(
    null
  );

  const activeRecord = accessCodes[selectedCandidate];

  const handleIssue = () => {
    const result = onIssueReplacement(selectedCandidate);
    setLastReplacement(result);
  };

  return (
    <section className="max-w-[1160px] mx-auto px-5 md:px-8 py-10 md:py-14 space-y-10 view-enter">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#1B3A6B] mb-2">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
          {t.title}
        </h1>
        <p className="text-base text-[#475569] leading-relaxed mt-3">{t.subtitle}</p>
      </div>

      {/* 3-Step Recovery Process */}
      <div>
        <h2 className="text-lg font-bold text-[#0F172A] mb-5">{t.stepsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.steps.map((step, index) => (
            <div
              key={step.title}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col gap-3"
            >
              <span className="font-mono text-sm font-semibold text-[#1B3A6B] tabular-nums">
                0{index + 1}.
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">{step.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive School Personnel Simulator */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-8 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-lg font-bold text-[#0F172A]">{t.simTitle}</h2>
          <p className="text-sm text-[#475569] leading-relaxed mt-1.5">{t.simSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <label htmlFor="sim-candidate" className="block text-sm font-semibold text-[#0F172A]">
              {t.simStudentLabel}
            </label>
            <select
              id="sim-candidate"
              value={selectedCandidate}
              onChange={(e) => {
                setSelectedCandidate(e.target.value);
                setLastReplacement(null);
              }}
              className="w-full h-11 px-3.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#0F172A] focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 focus:outline-none"
            >
              {MOCK_STUDENTS.map((s) => (
                <option key={s.candidateNumber} value={s.candidateNumber}>
                  {s.candidateNumber} — {language === 'km' ? s.fullNameKm : s.fullNameEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleIssue}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#1B3A6B] text-white text-sm font-semibold hover:bg-[#142D54] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.simIssueBtn}</span>
            </button>
          </div>

          <div className="lg:col-span-7 bg-[#F8F9FB] border border-[#E2E8F0] rounded-lg p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#64748B]">{t.simCurrentCode}</p>
                <p className="font-mono text-xl font-semibold text-[#0F6B4B] tabular-nums mt-1">
                  {activeRecord.activeCode}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">{t.simInvalidated}</p>
                {activeRecord.invalidatedCodes.length === 0 ? (
                  <p className="text-sm text-[#64748B] mt-1.5">{t.simNone}</p>
                ) : (
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
                    {activeRecord.invalidatedCodes.map((old) => (
                      <span
                        key={old}
                        className="font-mono text-sm text-[#991B1B] line-through tabular-nums"
                      >
                        {old}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {lastReplacement && (
              <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                <div className="flex items-start gap-2.5 text-sm text-[#0F6B4B]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="font-medium">
                    {t.simSuccessMsg(lastReplacement.oldCode, lastReplacement.newCode)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('lookup')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3A6B] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>{t.simTryLookupBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
