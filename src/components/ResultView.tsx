import { Printer, Share2, LogOut, Clock, CheckCircle2, XCircle } from 'lucide-react';
import type {
  Language,
  ResultTab,
  ShareLink,
  StudentRecord,
  UniversityRequest,
} from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ShareManager } from './ShareManager';

interface ResultViewProps {
  language: Language;
  student: StudentRecord;
  activeTab: ResultTab;
  onTabChange: (tab: ResultTab) => void;
  sessionSecondsLeft: number;
  onExtendSession: () => void;
  onEndSession: () => void;
  shareLinks: ShareLink[];
  onCreateShareLink: (link: ShareLink) => void;
  onRevokeShareLink: (id: string) => void;
  onIncrementShareView: (id: string) => void;
  universityRequests: UniversityRequest[];
  onRespondRequest: (id: string, status: 'approved' | 'declined' | 'pending') => void;
}

export function ResultView({
  language,
  student,
  activeTab,
  onTabChange,
  sessionSecondsLeft,
  onExtendSession,
  onEndSession,
  shareLinks,
  onCreateShareLink,
  onRevokeShareLink,
  onIncrementShareView,
  universityRequests,
  onRespondRequest,
}: ResultViewProps) {
  const t = TRANSLATIONS[language].result;
  const ft = TRANSLATIONS[language].future;

  const mins = Math.floor(sessionSecondsLeft / 60);
  const secs = sessionSecondsLeft % 60;
  const formattedTime = `${mins}:${secs.toString().padStart(2, '0')}`;
  const activeLinksCount = shareLinks.filter(
    (l) =>
      l.candidateNumber === student.candidateNumber &&
      !l.revoked &&
      new Date(l.expiresAt).getTime() >= Date.now()
  ).length;
  const pendingReqCount = universityRequests.filter((r) => r.status === 'pending').length;

  return (
    <section className="max-w-[1160px] mx-auto px-5 md:px-8 py-8 md:py-10 view-enter">
      {/* Shared-device protection strip */}
      <div className="no-print mb-6 bg-white border border-[#E2E8F0] rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
            <Clock className="w-3.5 h-3.5 text-[#1B3A6B]" />
            {t.sessionLabel}
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
          <span className="font-mono tabular-nums text-[#475569]">
            {t.sessionExpiresIn(formattedTime)}
          </span>
          {sessionSecondsLeft < 120 && (
            <button
              type="button"
              onClick={onExtendSession}
              className="font-semibold text-[#1B3A6B] hover:underline underline-offset-4 cursor-pointer"
            >
              {t.extendSession}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onEndSession}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#FEF2F2] hover:text-[#991B1B] hover:border-[#FECACA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t.endSession}</span>
        </button>
      </div>

      {/* Workspace tabs */}
      <div className="no-print flex flex-wrap items-center gap-1 p-1 bg-[#F1F4F8] border border-[#E2E8F0] rounded-lg mb-8 w-fit">
        <button
          type="button"
          onClick={() => onTabChange('overview')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-white text-[#0F172A] shadow-sm'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          {t.tabOverview}
        </button>
        <button
          type="button"
          onClick={() => onTabChange('share')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'share'
              ? 'bg-white text-[#0F172A] shadow-sm'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          {t.tabShare}
          {activeLinksCount > 0 && (
            <span className="ml-1.5 font-mono text-xs text-[#64748B] tabular-nums">
              ({activeLinksCount})
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => onTabChange('requests')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'requests'
              ? 'bg-white text-[#0F172A] shadow-sm'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          {t.tabRequests}
          {pendingReqCount > 0 && (
            <span className="ml-1.5 font-mono text-xs text-[#64748B] tabular-nums">
              ({pendingReqCount})
            </span>
          )}
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="print-card bg-white border border-[#E2E8F0] rounded-xl p-6 md:p-8 space-y-8">
            {/* Student identity + grade header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-7 border-b border-[#E2E8F0]">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#1B3A6B]">
                  {t.privateBadge} · {student.examYear}
                </p>
                <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A] tracking-tight">
                  {language === 'km' ? student.fullNameKm : student.fullNameEn}
                </h1>
                <p className="text-sm text-[#475569]">
                  {language === 'km' ? student.fullNameEn : student.fullNameKm}
                  <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                  {language === 'km' ? student.schoolKm : student.schoolEn}
                </p>
              </div>

              <div className="flex items-stretch gap-6 md:text-right">
                <div>
                  <p className="text-xs text-[#64748B]">{t.overallGrade}</p>
                  <p className="text-5xl font-bold text-[#1B3A6B] leading-none tabular-nums mt-1.5">
                    {student.overallGrade}
                  </p>
                  <p
                    className={`inline-flex items-center gap-1 text-xs font-semibold mt-2 ${
                      student.status === 'passed' ? 'text-[#0F6B4B]' : 'text-[#991B1B]'
                    }`}
                  >
                    {student.status === 'passed' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    )}
                    {student.status === 'passed' ? t.passed : t.notPassed}
                  </p>
                </div>
                <div className="pl-6 border-l border-[#E2E8F0] flex flex-col justify-center">
                  <p className="text-xs text-[#64748B]">{t.totalScore}</p>
                  <p className="font-mono text-2xl font-semibold text-[#0F172A] tabular-nums mt-1">
                    {student.totalScore}
                    <span className="text-sm text-[#94A3B8] font-normal">/{student.maxTotalScore}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Candidate metadata grid */}
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 text-sm">
              <div>
                <dt className="text-xs text-[#64748B]">{t.candidateId}</dt>
                <dd className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                  {student.candidateNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.resultId}</dt>
                <dd className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                  {student.resultId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.track}</dt>
                <dd className="font-medium text-[#0F172A] mt-0.5">
                  {language === 'km' ? student.trackKm : student.trackEn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.dob}</dt>
                <dd className="font-mono text-[#0F172A] tabular-nums mt-0.5">
                  {student.dateOfBirth}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.centre}</dt>
                <dd className="text-[#0F172A] mt-0.5">
                  {language === 'km' ? student.centreKm : student.centreEn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.province}</dt>
                <dd className="text-[#0F172A] mt-0.5">
                  {language === 'km' ? student.provinceKm : student.provinceEn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.roomSeat}</dt>
                <dd className="font-mono text-[#0F172A] tabular-nums mt-0.5">
                  {student.room} / {student.seatNumber}
                </dd>
              </div>
            </dl>

            {/* Subject breakdown table */}
            <div className="pt-2">
              <h2 className="text-base font-bold text-[#0F172A] mb-3">{t.subjectsTitle}</h2>
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F8F9FB] border-b border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                      <th className="py-3 px-4">{t.colSubject}</th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">{t.colScore}</th>
                      <th className="py-3 px-4 text-right whitespace-nowrap">{t.colGrade}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {student.subjects.map((sub) => (
                      <tr key={sub.code} className="hover:bg-[#F8F9FB]/60 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-[#0F172A]">
                          {language === 'km' ? sub.nameKm : sub.nameEn}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-[#475569] tabular-nums">
                          {sub.score}
                          <span className="text-[#94A3B8]"> / {sub.maxScore}</span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#0F172A] tabular-nums">
                          {sub.grade}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Retention policy & actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-[#E2E8F0]">
              <p className="text-xs text-[#64748B] max-w-xl leading-relaxed">{t.retentionNote}</p>
              <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8F9FB] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#475569]" />
                  <span>{t.printBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('share')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#1B3A6B] text-white hover:bg-[#142D54] transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{t.shareCta}</span>
                </button>
              </div>
            </div>

            <p className="hidden print:block text-[11px] text-[#64748B] pt-4 text-center">
              {t.printDisclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Share Tab */}
      {activeTab === 'share' && (
        <ShareManager
          language={language}
          student={student}
          links={shareLinks}
          onCreateLink={onCreateShareLink}
          onRevokeLink={onRevokeShareLink}
          onIncrementView={onIncrementShareView}
        />
      )}

      {/* University Consent Requests Tab */}
      {activeTab === 'requests' && (
        <div className="space-y-6 view-enter">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-[#0F172A]">{ft.consentTitle}</h2>
            <p className="text-sm text-[#475569] leading-relaxed mt-1.5">{ft.consentSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {universityRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                    <div>
                      <p className="text-xs text-[#64748B]">{ft.requestedBy}</p>
                      <h3 className="text-base font-bold text-[#0F172A] mt-0.5">
                        {language === 'km' ? req.institutionKm : req.institutionEn}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        req.status === 'approved'
                          ? 'text-[#0F6B4B]'
                          : req.status === 'declined'
                          ? 'text-[#991B1B]'
                          : 'text-[#92400E]'
                      }`}
                    >
                      {req.status === 'approved'
                        ? ft.statusApproved
                        : req.status === 'declined'
                        ? ft.statusDeclined
                        : ft.statusPending}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-[#64748B]">{ft.purposeLabel}</p>
                    <p className="text-sm text-[#0F172A] mt-0.5">
                      {language === 'km' ? req.purposeKm : req.purposeEn}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#64748B] mb-2">{ft.fieldsLabel}</p>
                    <ul className="space-y-1 text-sm text-[#334155] list-disc list-inside">
                      {(language === 'km' ? req.requestedFieldsKm : req.requestedFieldsEn).map(
                        (field) => (
                          <li key={field}>{field}</li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E2E8F0]">
                  {req.status === 'pending' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onRespondRequest(req.id, 'approved')}
                        className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#1B3A6B] text-white hover:bg-[#142D54] transition-colors cursor-pointer"
                      >
                        {ft.approveBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRespondRequest(req.id, 'declined')}
                        className="px-4 py-2 text-sm font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#991B1B] hover:border-[#FECACA] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                      >
                        {ft.declineBtn}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRespondRequest(req.id, 'pending')}
                      className="text-xs font-medium text-[#1B3A6B] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {ft.resetBtn}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
