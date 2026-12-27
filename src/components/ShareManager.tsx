import { useState } from 'react';
import { Copy, Check, ExternalLink, Ban, X, ShieldCheck } from 'lucide-react';
import type { Language, ShareLink, ShareScope, StudentRecord } from '../types';
import { OFFICIAL_DOMAIN, generateShareToken } from '../data/mockStudents';
import { TRANSLATIONS } from '../data/translations';

interface ShareManagerProps {
  language: Language;
  student: StudentRecord;
  links: ShareLink[];
  onCreateLink: (link: ShareLink) => void;
  onRevokeLink: (id: string) => void;
  onIncrementView: (id: string) => void;
}

type ExpiryPreset = '24h' | '3d' | '7d' | '30d' | 'custom';

export function ShareManager({
  language,
  student,
  links,
  onCreateLink,
  onRevokeLink,
  onIncrementView,
}: ShareManagerProps) {
  const t = TRANSLATIONS[language].share;
  const rt = TRANSLATIONS[language].result;

  const [recipient, setRecipient] = useState('');
  const [scope, setScope] = useState<ShareScope>('summary');
  const [expiryPreset, setExpiryPreset] = useState<ExpiryPreset>('7d');
  const [customDate, setCustomDate] = useState(() => {
    const d = new Date(Date.now() + 14 * 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewLink, setPreviewLink] = useState<ShareLink | null>(null);

  const studentLinks = links.filter((l) => l.candidateNumber === student.candidateNumber);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === 'km' ? 'km-KH' : 'en-GB', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  const getLinkState = (link: ShareLink): 'active' | 'revoked' | 'expired' => {
    if (link.revoked) return 'revoked';
    if (new Date(link.expiresAt).getTime() < Date.now()) return 'expired';
    return 'active';
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    let expiresAtMs = now + 7 * 86400000;
    if (expiryPreset === '24h') expiresAtMs = now + 86400000;
    if (expiryPreset === '3d') expiresAtMs = now + 3 * 86400000;
    if (expiryPreset === '7d') expiresAtMs = now + 7 * 86400000;
    if (expiryPreset === '30d') expiresAtMs = now + 30 * 86400000;
    if (expiryPreset === 'custom' && customDate) {
      expiresAtMs = new Date(`${customDate}T23:59:59`).getTime();
    }

    const newLink: ShareLink = {
      id: `lnk-${Date.now()}`,
      token: generateShareToken(),
      candidateNumber: student.candidateNumber,
      recipient: recipient.trim() || (language === 'km' ? 'អ្នកទទួលទូទៅ' : 'Unnamed recipient'),
      scope,
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(expiresAtMs).toISOString(),
      revoked: false,
      views: 0,
    };

    onCreateLink(newLink);
    setRecipient('');
  };

  const handleCopy = (link: ShareLink) => {
    const url = `${OFFICIAL_DOMAIN}/share/${link.token}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedId(link.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handlePreview = (link: ShareLink) => {
    if (getLinkState(link) === 'active') {
      onIncrementView(link.id);
      setPreviewLink({ ...link, views: link.views + 1 });
    } else {
      setPreviewLink(link);
    }
  };

  return (
    <div className="space-y-8 view-enter">
      {/* Intro */}
      <div className="max-w-2xl">
        <h2 className="text-xl font-bold text-[#0F172A]">{t.title}</h2>
        <p className="text-sm text-[#475569] leading-relaxed mt-1.5">{t.subtitle}</p>
      </div>

      {/* Create Link Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5"
      >
        <h3 className="text-base font-bold text-[#0F172A]">{t.createHeading}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="share-recipient" className="block text-sm font-medium text-[#0F172A] mb-1.5">
              {t.recipientLabel}
            </label>
            <input
              id="share-recipient"
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder={t.recipientPlaceholder}
              className="w-full h-11 px-3.5 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              {t.expiryLabel}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: '24h', label: t.exp24h },
                  { id: '3d', label: t.exp3d },
                  { id: '7d', label: t.exp7d },
                  { id: '30d', label: t.exp30d },
                  { id: 'custom', label: t.expCustom },
                ] as { id: ExpiryPreset; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExpiryPreset(opt.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    expiryPreset === opt.id
                      ? 'bg-[#1B3A6B] border-[#1B3A6B] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#475569] hover:text-[#0F172A] hover:bg-[#F8F9FB]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {expiryPreset === 'custom' && (
              <input
                type="date"
                value={customDate}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setCustomDate(e.target.value)}
                className="mt-2.5 h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-sm text-[#0F172A] font-mono tabular-nums"
              />
            )}
          </div>
        </div>

        {/* Scope selection */}
        <div>
          <span className="block text-sm font-medium text-[#0F172A] mb-2">{t.scopeLabel}</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label
              className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                scope === 'summary'
                  ? 'border-[#1B3A6B] bg-[#EEF3FA]'
                  : 'border-[#E2E8F0] bg-white hover:bg-[#F8F9FB]'
              }`}
            >
              <input
                type="radio"
                name="share-scope"
                checked={scope === 'summary'}
                onChange={() => setScope('summary')}
                className="mt-0.5 accent-[#1B3A6B]"
              />
              <span className="text-sm text-[#0F172A]">{t.scopeSummary}</span>
            </label>
            <label
              className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                scope === 'full'
                  ? 'border-[#1B3A6B] bg-[#EEF3FA]'
                  : 'border-[#E2E8F0] bg-white hover:bg-[#F8F9FB]'
              }`}
            >
              <input
                type="radio"
                name="share-scope"
                checked={scope === 'full'}
                onChange={() => setScope('full')}
                className="mt-0.5 accent-[#1B3A6B]"
              />
              <span className="text-sm text-[#0F172A]">{t.scopeFull}</span>
            </label>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-[#1B3A6B] text-white text-sm font-semibold hover:bg-[#142D54] transition-colors cursor-pointer"
          >
            {t.createBtn}
          </button>
        </div>
      </form>

      {/* Links List */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E8F0]">
          <h3 className="text-base font-bold text-[#0F172A]">{t.linksHeading}</h3>
        </div>

        {studentLinks.length === 0 ? (
          <p className="px-6 py-10 text-sm text-[#64748B] text-center">{t.emptyLinks}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8F9FB] text-xs font-semibold text-[#475569]">
                  <th className="py-3 px-6">{t.colRecipient}</th>
                  <th className="py-3 px-4 whitespace-nowrap">{t.colScope}</th>
                  <th className="py-3 px-4 whitespace-nowrap">{t.colExpires}</th>
                  <th className="py-3 px-4 whitespace-nowrap">{t.colStatus}</th>
                  <th className="py-3 px-6 text-right whitespace-nowrap">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {studentLinks.map((link) => {
                  const state = getLinkState(link);
                  return (
                    <tr key={link.id} className="hover:bg-[#F8F9FB]/60 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-semibold text-[#0F172A]">{link.recipient}</p>
                        <p className="font-mono text-xs text-[#64748B] mt-0.5 tabular-nums">
                          /share/{link.token}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {t.viewsCount(link.views)}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-[#475569] whitespace-nowrap">
                        {link.scope === 'summary' ? t.scopeSummaryShort : t.scopeFullShort}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-[#475569] whitespace-nowrap tabular-nums">
                        {formatDate(link.expiresAt)}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        {state === 'active' && (
                          <span className="text-xs font-semibold text-[#0F6B4B]">
                            {t.statusActive}
                          </span>
                        )}
                        {state === 'revoked' && (
                          <span className="text-xs font-semibold text-[#92400E]">
                            {t.statusRevoked}
                          </span>
                        )}
                        {state === 'expired' && (
                          <span className="text-xs font-semibold text-[#64748B]">
                            {t.statusExpired}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handlePreview(link)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1B3A6B] hover:bg-[#EEF3FA] rounded-md transition-colors cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>{t.previewBtn}</span>
                          </button>
                          {state === 'active' && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleCopy(link)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F4F8] rounded-md transition-colors cursor-pointer"
                              >
                                {copiedId === link.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#0F6B4B]" />
                                    <span className="text-[#0F6B4B]">{t.copiedBtn}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{t.copyBtn}</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => onRevokeLink(link.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
                              >
                                <Ban className="w-3.5 h-3.5" />
                                <span>{t.revokeBtn}</span>
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recipient Shared View Preview Modal */}
      {previewLink && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewLink(null)}
        >
          <div
            className="w-full max-w-[600px] bg-white rounded-xl border border-[#CBD5E1] shadow-xl overflow-hidden view-enter my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#E2E8F0] bg-[#F8F9FB]">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">{t.previewTitle}</h3>
                <p className="text-xs text-[#64748B] mt-0.5">{t.previewNotice}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLink(null)}
                aria-label={t.closePreview}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#475569] hover:bg-[#E2E8F0] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {getLinkState(previewLink) === 'revoked' ? (
                <div className="text-center py-8 space-y-2">
                  <Ban className="w-8 h-8 text-[#92400E] mx-auto" />
                  <h4 className="text-base font-bold text-[#0F172A]">{t.previewRevokedTitle}</h4>
                  <p className="text-sm text-[#475569] max-w-sm mx-auto">{t.previewRevokedBody}</p>
                </div>
              ) : getLinkState(previewLink) === 'expired' ? (
                <div className="text-center py-8 space-y-2">
                  <h4 className="text-base font-bold text-[#0F172A]">{t.previewExpiredTitle}</h4>
                  <p className="text-sm text-[#475569] max-w-sm mx-auto">{t.previewExpiredBody}</p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#0F6B4B]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{t.previewValidMeta}</span>
                    </div>
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      {t.colExpires}: {formatDate(previewLink.expiresAt)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#64748B]">{rt.candidateId}: {student.candidateNumber}</p>
                      <h4 className="text-xl font-bold text-[#0F172A] mt-0.5">
                        {language === 'km' ? student.fullNameKm : student.fullNameEn}
                      </h4>
                      <p className="text-xs text-[#475569] mt-1">
                        {language === 'km' ? student.schoolKm : student.schoolEn}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {student.examYear}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#64748B]">{rt.overallGrade}</p>
                      <p className="text-3xl font-bold text-[#1B3A6B] tabular-nums leading-none mt-1">
                        {student.overallGrade}
                      </p>
                      <p className="text-xs font-semibold text-[#0F6B4B] mt-1">
                        {student.status === 'passed' ? rt.passed : rt.notPassed}
                      </p>
                    </div>
                  </div>

                  {previewLink.scope === 'full' && (
                    <div className="pt-4 border-t border-[#E2E8F0]">
                      <h5 className="text-xs font-semibold text-[#0F172A] mb-3">
                        {rt.subjectsTitle}
                      </h5>
                      <div className="divide-y divide-[#F1F4F8] text-sm">
                        {student.subjects.map((sub) => (
                          <div key={sub.code} className="flex items-center justify-between py-2">
                            <span className="text-[#0F172A]">
                              {language === 'km' ? sub.nameKm : sub.nameEn}
                            </span>
                            <div className="flex items-center gap-5 font-mono text-xs tabular-nums">
                              <span className="text-[#64748B]">
                                {sub.score}/{sub.maxScore}
                              </span>
                              <span className="font-semibold text-[#0F172A] w-4 text-right">
                                {sub.grade}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="px-6 py-3.5 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewLink(null)}
                className="px-4 py-2 text-sm font-medium bg-[#1B3A6B] text-white hover:bg-[#142D54] rounded-lg transition-colors cursor-pointer"
              >
                {t.closePreview}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
