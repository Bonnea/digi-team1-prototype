import type { Language, UniversityRequest } from '../types';
import { PROVINCE_STATS } from '../data/mockStudents';
import { TRANSLATIONS } from '../data/translations';

interface FutureVisionViewProps {
  language: Language;
  universityRequests: UniversityRequest[];
  onRespondRequest: (id: string, status: 'approved' | 'declined' | 'pending') => void;
}

export function FutureVisionView({
  language,
  universityRequests,
  onRespondRequest,
}: FutureVisionViewProps) {
  const t = TRANSLATIONS[language].future;
  const featured = universityRequests[0];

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

      {/* University Request Consent Example + Anonymous Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Consent Example from PDF page 9 */}
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">{t.consentTitle}</h2>
              <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{t.consentSubtitle}</p>
            </div>

            <div className="border-t border-[#E2E8F0] pt-4 space-y-3 text-sm">
              <div>
                <p className="text-xs text-[#64748B]">{t.requestedBy}</p>
                <p className="font-bold text-[#0F172A] mt-0.5">
                  {language === 'km' ? featured.institutionKm : featured.institutionEn}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">{t.purposeLabel}</p>
                <p className="text-[#334155] mt-0.5">
                  {language === 'km' ? featured.purposeKm : featured.purposeEn}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B] mb-1.5">{t.fieldsLabel}</p>
                <ul className="list-disc list-inside space-y-1 text-[#334155]">
                  {(language === 'km'
                    ? featured.requestedFieldsKm
                    : featured.requestedFieldsEn
                  ).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <p
              className={`text-xs font-semibold ${
                featured.status === 'approved'
                  ? 'text-[#0F6B4B]'
                  : featured.status === 'declined'
                  ? 'text-[#991B1B]'
                  : 'text-[#92400E]'
              }`}
            >
              {featured.status === 'approved'
                ? t.statusApproved
                : featured.status === 'declined'
                ? t.statusDeclined
                : t.statusPending}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {featured.status === 'pending' ? (
                <>
                  <button
                    type="button"
                    onClick={() => onRespondRequest(featured.id, 'approved')}
                    className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#1B3A6B] text-white hover:bg-[#142D54] transition-colors cursor-pointer"
                  >
                    {t.approveBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRespondRequest(featured.id, 'declined')}
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#991B1B] hover:border-[#FECACA] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                  >
                    {t.declineBtn}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onRespondRequest(featured.id, 'pending')}
                  className="text-xs font-semibold text-[#1B3A6B] hover:underline underline-offset-4 cursor-pointer"
                >
                  {t.resetBtn}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Anonymous Grade Distribution Chart */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-7 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">{t.chartTitle}</h2>
            <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{t.chartSubtitle}</p>

            {/* Clean legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#1B3A6B]" />
                {t.legendA}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#3B6998]" />
                {t.legendB}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#6E94B8]" />
                {t.legendC}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#CBD5E1]" />
                {t.legendDE}
              </span>
            </div>

            {/* Stacked horizontal percentage bars */}
            <div className="mt-6 space-y-4">
              {PROVINCE_STATS.map((row) => {
                const total = row.gradeA + row.gradeB + row.gradeC + row.gradeDE;
                return (
                  <div key={row.labelEn} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#0F172A]">
                        {language === 'km' ? row.labelKm : row.labelEn}
                      </span>
                      <span className="font-mono text-[#64748B] tabular-nums">
                        A: {row.gradeA}% · Pass: {total.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full h-5 rounded overflow-hidden flex bg-[#F1F4F8]">
                      <div
                        style={{ width: `${row.gradeA}%` }}
                        className="bg-[#1B3A6B] h-full"
                        title={`Grade A: ${row.gradeA}%`}
                      />
                      <div
                        style={{ width: `${row.gradeB}%` }}
                        className="bg-[#3B6998] h-full"
                        title={`Grade B: ${row.gradeB}%`}
                      />
                      <div
                        style={{ width: `${row.gradeC}%` }}
                        className="bg-[#6E94B8] h-full"
                        title={`Grade C: ${row.gradeC}%`}
                      />
                      <div
                        style={{ width: `${row.gradeDE}%` }}
                        className="bg-[#CBD5E1] h-full"
                        title={`Grade D–E: ${row.gradeDE}%`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Roadmap Modules */}
      <div>
        <h2 className="text-lg font-bold text-[#0F172A] mb-5">{t.roadmapTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.roadmap.map((item, idx) => (
            <div key={item.title} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
              <span className="font-mono text-xs font-semibold text-[#1B3A6B] tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
