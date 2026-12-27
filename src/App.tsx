import { useEffect, useState } from 'react';
import type {
  AccessCodeRecord,
  AppView,
  Language,
  ResultTab,
  ShareLink,
  UniversityRequest,
} from './types';
import {
  INITIAL_ACCESS_CODES,
  INITIAL_SHARE_LINKS,
  INITIAL_UNIVERSITY_REQUESTS,
  LOCKOUT_SECONDS,
  MAX_FAILED_ATTEMPTS,
  MOCK_STUDENTS,
  SESSION_DURATION_SECONDS,
  generateRandomCode,
} from './data/mockStudents';
import { TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { LookupView } from './components/LookupView';
import { ResultView } from './components/ResultView';
import { LostCodeView } from './components/LostCodeView';
import { HowToView } from './components/HowToView';
import { CompareView } from './components/CompareView';
import { FutureVisionView } from './components/FutureVisionView';

const STORAGE_KEY = 'digisafe-prototype-state-v1';

interface PersistedState {
  language: Language;
  accessCodes: Record<string, AccessCodeRecord>;
  shareLinks: ShareLink[];
  universityRequests: UniversityRequest[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        language: parsed.language === 'km' ? 'km' : 'en',
        accessCodes: parsed.accessCodes ?? INITIAL_ACCESS_CODES,
        shareLinks: parsed.shareLinks ?? INITIAL_SHARE_LINKS,
        universityRequests: parsed.universityRequests ?? INITIAL_UNIVERSITY_REQUESTS,
      };
    }
  } catch {
    // Fallback to initial fictional prototype data
  }
  return {
    language: 'en',
    accessCodes: INITIAL_ACCESS_CODES,
    shareLinks: INITIAL_SHARE_LINKS,
    universityRequests: INITIAL_UNIVERSITY_REQUESTS,
  };
}

export default function App() {
  const initial = loadInitialState();

  const [language, setLanguage] = useState<Language>(initial.language);
  const [activeView, setActiveView] = useState<AppView>('lookup');
  const [resultTab, setResultTab] = useState<ResultTab>('overview');
  const [accessCodes, setAccessCodes] = useState<Record<string, AccessCodeRecord>>(
    initial.accessCodes
  );
  const [shareLinks, setShareLinks] = useState<ShareLink[]>(initial.shareLinks);
  const [universityRequests, setUniversityRequests] = useState<UniversityRequest[]>(
    initial.universityRequests
  );

  // Ephemeral session state (cleared on End Session or inactivity)
  const [authenticatedCandidate, setAuthenticatedCandidate] = useState<string | null>(null);
  const [sessionSecondsLeft, setSessionSecondsLeft] = useState<number>(SESSION_DURATION_SECONDS);
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [lockoutRemaining, setLockoutRemaining] = useState<number>(0);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  // Persist prototype changes to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        language,
        accessCodes,
        shareLinks,
        universityRequests,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [language, accessCodes, shareLinks, universityRequests]);

  // Keep <html lang> synced for Khmer line-height and screen readers
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutRemaining <= 0) return;
    const id = window.setInterval(() => {
      setLockoutRemaining((prev) => {
        if (prev <= 1) {
          setFailedAttempts(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [lockoutRemaining]);

  // Shared-device session auto-expiration countdown
  useEffect(() => {
    if (!authenticatedCandidate) return;
    const id = window.setInterval(() => {
      setSessionSecondsLeft((prev) => {
        if (prev <= 1) {
          setAuthenticatedCandidate(null);
          setActiveView('lookup');
          return SESSION_DURATION_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [authenticatedCandidate]);

  const currentStudent = authenticatedCandidate
    ? MOCK_STUDENTS.find((s) => s.candidateNumber === authenticatedCandidate) ?? null
    : null;

  const handleNavigate = (view: AppView) => {
    if (view === 'result' && !authenticatedCandidate) {
      setActiveView('lookup');
    } else if (view === 'lookup' && authenticatedCandidate) {
      setActiveView('result');
    } else {
      setActiveView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVerifyCredentials = (candidateNumber: string, codeInput: string): boolean => {
    const normalizedCode = codeInput.trim().toUpperCase();
    const record = accessCodes[candidateNumber];
    const studentExists = MOCK_STUDENTS.some((s) => s.candidateNumber === candidateNumber);

    if (studentExists && record && record.activeCode.toUpperCase() === normalizedCode) {
      setFailedAttempts(0);
      setLockoutRemaining(0);
      setAuthenticatedCandidate(candidateNumber);
      setSessionSecondsLeft(SESSION_DURATION_SECONDS);
      setResultTab('overview');
      setActiveView('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    }

    const nextAttempts = failedAttempts + 1;
    setFailedAttempts(nextAttempts);
    if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      setLockoutRemaining(LOCKOUT_SECONDS);
    }
    return false;
  };

  const handleEndSession = () => {
    setAuthenticatedCandidate(null);
    setSessionSecondsLeft(SESSION_DURATION_SECONDS);
    setResultTab('overview');
    setActiveView('lookup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleIssueReplacement = (candidateNumber: string) => {
    const existing = accessCodes[candidateNumber];
    const oldCode = existing.activeCode;
    let newCode = generateRandomCode();
    while (newCode === oldCode || existing.invalidatedCodes.includes(newCode)) {
      newCode = generateRandomCode();
    }

    setAccessCodes((prev) => ({
      ...prev,
      [candidateNumber]: {
        candidateNumber,
        activeCode: newCode,
        invalidatedCodes: [oldCode, ...prev[candidateNumber].invalidatedCodes],
        replacedAt: new Date().toISOString(),
      },
    }));

    return { oldCode, newCode };
  };

  const handleCreateShareLink = (link: ShareLink) => {
    setShareLinks((prev) => [link, ...prev]);
  };

  const handleRevokeShareLink = (id: string) => {
    setShareLinks((prev) =>
      prev.map((link) =>
        link.id === id
          ? { ...link, revoked: true, revokedAt: new Date().toISOString() }
          : link
      )
    );
  };

  const handleIncrementShareView = (id: string) => {
    setShareLinks((prev) =>
      prev.map((link) => (link.id === id ? { ...link, views: link.views + 1 } : link))
    );
  };

  const handleRespondRequest = (id: string, status: 'approved' | 'declined' | 'pending') => {
    setUniversityRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status,
              respondedAt: status === 'pending' ? undefined : new Date().toISOString(),
            }
          : req
      )
    );
  };

  const handleResetDemo = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setAccessCodes(INITIAL_ACCESS_CODES);
    setShareLinks(INITIAL_SHARE_LINKS);
    setUniversityRequests(INITIAL_UNIVERSITY_REQUESTS);
    setFailedAttempts(0);
    setLockoutRemaining(0);
    setAuthenticatedCandidate(null);
    setSessionSecondsLeft(SESSION_DURATION_SECONDS);
    setResultTab('overview');
    setActiveView('lookup');
    setResetMessage(TRANSLATIONS[language].footer.resetConfirm);
    window.setTimeout(() => setResetMessage(null), 2600);
  };

  const footerText = TRANSLATIONS[language].footer;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#0F172A]">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        activeView={activeView}
        onNavigate={handleNavigate}
        isAuthenticated={Boolean(currentStudent)}
        onEndSession={handleEndSession}
      />

      <main className="flex-1">
        {activeView === 'lookup' && (
          <LookupView
            language={language}
            accessCodes={accessCodes}
            failedAttempts={failedAttempts}
            lockoutRemaining={lockoutRemaining}
            onVerify={handleVerifyCredentials}
            onResetLockout={() => {
              setFailedAttempts(0);
              setLockoutRemaining(0);
            }}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'result' && currentStudent && (
          <ResultView
            language={language}
            student={currentStudent}
            activeTab={resultTab}
            onTabChange={setResultTab}
            sessionSecondsLeft={sessionSecondsLeft}
            onExtendSession={() => setSessionSecondsLeft(SESSION_DURATION_SECONDS)}
            onEndSession={handleEndSession}
            shareLinks={shareLinks}
            onCreateShareLink={handleCreateShareLink}
            onRevokeShareLink={handleRevokeShareLink}
            onIncrementShareView={handleIncrementShareView}
            universityRequests={universityRequests}
            onRespondRequest={handleRespondRequest}
          />
        )}

        {activeView === 'lost-code' && (
          <LostCodeView
            language={language}
            accessCodes={accessCodes}
            onIssueReplacement={handleIssueReplacement}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'how-to' && <HowToView language={language} />}

        {activeView === 'compare' && <CompareView language={language} />}

        {activeView === 'future' && (
          <FutureVisionView
            language={language}
            universityRequests={universityRequests}
            onRespondRequest={handleRespondRequest}
          />
        )}
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-white mt-12">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>{footerText.line}</p>
          <div className="flex items-center gap-3 shrink-0">
            {resetMessage && (
              <span className="text-[#0F6B4B] font-medium">{resetMessage}</span>
            )}
            <button
              type="button"
              onClick={handleResetDemo}
              className="font-medium text-[#475569] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer"
            >
              {footerText.resetDemo}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
