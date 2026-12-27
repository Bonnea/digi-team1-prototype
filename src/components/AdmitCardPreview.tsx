import { X } from 'lucide-react';
import type { AccessCodeRecord, Language, StudentRecord } from '../types';
import { OFFICIAL_DOMAIN } from '../data/mockStudents';
import { TRANSLATIONS } from '../data/translations';
import { QrGraphic } from './QrGraphic';

interface AdmitCardPreviewProps {
  language: Language;
  student: StudentRecord;
  codeRecord: AccessCodeRecord;
  onClose: () => void;
  onUseCredentials: (candidateNumber: string, code: string) => void;
}

export function AdmitCardPreview({
  language,
  student,
  codeRecord,
  onClose,
  onUseCredentials,
}: AdmitCardPreviewProps) {
  const t = TRANSLATIONS[language].admit;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admit-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[740px] bg-white rounded-xl border border-[#CBD5E1] shadow-xl overflow-hidden view-enter my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E2E8F0]">
          <div>
            <h2 id="admit-modal-title" className="text-lg font-bold text-[#0F172A]">
              {t.modalTitle}
            </h2>
            <p className="text-sm text-[#475569] mt-1">{t.modalSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0F172A] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printed slip visual */}
        <div className="p-6 bg-[#F8F9FB]">
          <div className="bg-white border border-[#CBD5E1] rounded-lg p-6 md:p-7 space-y-6">
            {/* Slip title */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-medium text-[#475569]">{t.ministryLine}</p>
                <h3 className="text-lg font-bold text-[#1B3A6B] mt-1">{t.cardTitle}</h3>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#64748B]">{t.resultId}</p>
                <p className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums mt-0.5">
                  {student.resultId}
                </p>
              </div>
            </div>

            {/* Candidate metadata grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div>
                <dt className="text-xs text-[#64748B]">{t.candidateName}</dt>
                <dd className="font-semibold text-[#0F172A] mt-0.5">
                  {language === 'km' ? student.fullNameKm : student.fullNameEn}
                  <span className="text-[#64748B] font-normal ml-2 text-xs">
                    {language === 'km' ? student.fullNameEn : student.fullNameKm}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.candidateId}</dt>
                <dd className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                  {student.candidateNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.dob}</dt>
                <dd className="font-mono text-[#0F172A] tabular-nums mt-0.5">{student.dateOfBirth}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.track}</dt>
                <dd className="text-[#0F172A] mt-0.5">
                  {language === 'km' ? student.trackKm : student.trackEn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.centre}</dt>
                <dd className="text-[#0F172A] mt-0.5">
                  {language === 'km' ? student.centreKm : student.centreEn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">{t.roomSeat}</dt>
                <dd className="font-mono text-[#0F172A] tabular-nums mt-0.5">
                  {student.room} / {student.seatNumber}
                </dd>
              </div>
            </dl>

            {/* Schedule */}
            <div className="pt-4 border-t border-[#E2E8F0]">
              <h4 className="text-xs font-semibold text-[#0F172A] mb-3">{t.scheduleTitle}</h4>
              <div className="space-y-2">
                {student.examSchedule.map((day) => (
                  <div
                    key={day.dateEn}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs py-1.5 border-b border-[#F1F4F8] last:border-b-0"
                  >
                    <span className="font-medium text-[#0F172A]">
                      {language === 'km' ? day.dateKm : day.dateEn}
                    </span>
                    <span className="text-[#475569]">
                      {language === 'km'
                        ? `${day.morningKm}  |  ${day.afternoonKm}`
                        : `${day.morningEn}  |  ${day.afternoonEn}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confidential code + QR section */}
            <div className="pt-5 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-6 items-center">
              <div className="space-y-3">
                <div className="bg-[#EEF3FA] border border-[#CBD5E1] rounded-lg px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#1B3A6B]">{t.accessCode}</span>
                    {codeRecord.replacedAt && (
                      <span className="text-xs text-[#92400E] font-medium">{t.replacedLabel}</span>
                    )}
                  </div>
                  <p className="font-mono text-2xl font-semibold tracking-wider text-[#0F172A] tabular-nums mt-1">
                    {codeRecord.activeCode}
                  </p>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">{t.qrWarning}</p>
              </div>

              <div className="flex flex-col items-center text-center sm:w-40">
                <QrGraphic seed={`${OFFICIAL_DOMAIN}?id=${student.resultId}`} size={108} label={t.qrLabel} />
                <p className="text-[11px] font-medium text-[#0F172A] mt-2 leading-snug">{t.qrLabel}</p>
                <p className="font-mono text-[11px] text-[#1B3A6B] mt-1 break-all">
                  results.moeys.gov.kh
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 bg-white border-t border-[#E2E8F0]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F4F8] rounded-lg transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              onUseCredentials(student.candidateNumber, codeRecord.activeCode);
              onClose();
            }}
            className="px-4 py-2 text-sm font-semibold bg-[#1B3A6B] text-white hover:bg-[#142D54] rounded-lg transition-colors cursor-pointer"
          >
            {t.useCredentialsBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
