import { useState } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import type { Language } from '../types';
import { BEFORE_PUBLIC_ROWS } from '../data/mockStudents';
import { TRANSLATIONS } from '../data/translations';

interface CompareViewProps {
  language: Language;
}

export function CompareView({ language }: CompareViewProps) {
  const t = TRANSLATIONS[language].compare;
  const [mode, setMode] = useState<'before' | 'after'>('before');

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

      {/* Interactive Before / After Preview */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-8 space-y-6">
        <div className="inline-flex items-center p-1 bg-[#F1F4F8] border border-[#E2E8F0] rounded-lg">
          <button
            type="button"
            onClick={() => setMode('before')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
              mode === 'before'
                ? 'bg-white text-[#991B1B] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {t.toggleBefore}
          </button>
          <button
            type="button"
            onClick={() => setMode('after')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
              mode === 'after'
                ? 'bg-white text-[#0F6B4B] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {t.toggleAfter}
          </button>
        </div>

        {mode === 'before' ? (
          <div className="space-y-4 view-enter">
            <div className="flex items-start gap-2.5 text-sm text-[#991B1B]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="font-medium">{t.beforeSheetRisk}</p>
            </div>
            <div className="overflow-x-auto border border-[#FECACA] rounded-lg">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-[#FEF2F2] border-b border-[#FECACA] text-xs font-semibold text-[#991B1B]">
                    <th className="py-2.5 px-4">Seat</th>
                    <th className="py-2.5 px-4">Candidate ID</th>
                    <th className="py-2.5 px-4">Full Name</th>
                    <th className="py-2.5 px-4">Date of Birth</th>
                    <th className="py-2.5 px-4 text-right">Grade</th>
                    <th className="py-2.5 px-4 text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FEE2E2] bg-white">
                  {BEFORE_PUBLIC_ROWS.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2.5 px-4 font-mono text-xs tabular-nums text-[#64748B]">
                        {row.seat}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-xs tabular-nums text-[#0F172A]">
                        {row.id}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-[#0F172A]">{row.name}</td>
                      <td className="py-2.5 px-4 font-mono text-xs tabular-nums text-[#475569]">
                        {row.dob}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold text-[#0F172A]">
                        {row.grade}
                      </td>
                      <td className="py-2.5 px-4 text-right text-xs font-medium text-[#475569]">
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#64748B]">{t.beforeSheetCaption}</p>
          </div>
        ) : (
          <div className="space-y-4 view-enter">
            <div className="flex items-start gap-2.5 text-sm text-[#0F6B4B]">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="font-medium">{t.afterCardBenefit}</p>
            </div>
            <div className="max-w-lg border border-[#BBF7D0] bg-[#EDF7F3]/50 rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#BBF7D0]">
                <div>
                  <p className="text-xs text-[#0F6B4B] font-medium">Private session</p>
                  <p className="text-lg font-bold text-[#0F172A] mt-0.5">Sok Vannak</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#64748B]">Overall Grade</p>
                  <p className="text-3xl font-bold text-[#1B3A6B] tabular-nums leading-none mt-1">A</p>
                </div>
              </div>
              <p className="text-xs text-[#475569]">
                Other candidates in the same exam room remain completely hidden.
              </p>
            </div>
            <p className="text-xs text-[#64748B]">{t.afterCardCaption}</p>
          </div>
        )}
      </div>

      {/* Security, Cost & Convenience Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0]">
          <h2 className="text-lg font-bold text-[#0F172A]">{t.tableTitle}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F9FB] border-b border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                <th className="py-3 px-6 w-1/4">{t.colDimension}</th>
                <th className="py-3 px-6 w-[37.5%]">{t.colBefore}</th>
                <th className="py-3 px-6 w-[37.5%]">{t.colAfter}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {t.rows.map((row) => (
                <tr key={row.aspect}>
                  <td className="py-4 px-6 font-semibold text-[#0F172A]">{row.aspect}</td>
                  <td className="py-4 px-6 text-[#475569] leading-relaxed">{row.before}</td>
                  <td className="py-4 px-6 text-[#0F172A] font-medium leading-relaxed bg-[#F8F9FB]/50">
                    {row.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why not just hide names and DOBs? */}
      <div className="bg-[#EEF3FA] border border-[#CBD5E1] rounded-xl p-6 md:p-8 max-w-4xl">
        <h2 className="text-lg font-bold text-[#0F172A]">{t.whyNotHideNamesTitle}</h2>
        <p className="text-sm text-[#334155] leading-relaxed mt-2">{t.whyNotHideNamesBody}</p>
      </div>

      {/* Documented Real-World Evidence */}
      <div>
        <h2 className="text-lg font-bold text-[#0F172A] mb-5">{t.evidenceTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.evidenceItems.map((item) => (
            <div key={item.title} className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-2">
              <p className="text-xs font-medium text-[#1B3A6B]">{item.source}</p>
              <h3 className="text-base font-bold text-[#0F172A]">{item.title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
