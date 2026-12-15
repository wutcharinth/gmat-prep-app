import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Layout } from './components/Layout';
import { OnboardingModal } from './components/OnboardingModal';
import { GoogleSignInPanel, type SignedInUser } from './components/GoogleSignInPanel';
import { HomeView } from './views/HomeView';
import { LearnView } from './views/LearnView';
import { PracticeView } from './views/PracticeView';
import { MocksView } from './views/MocksView';
import { TutorView } from './views/TutorView';
import type { NavTab, SectionId, UserState } from './types/gmat';
import {
  getDefaultUserState,
  loadUserState,
  pullCloudSync,
  pushCloudSync,
  saveUserState
} from './utils/storage';
import { computeFocusTotalScore, estimateSectionScore } from './utils/catEngine';
import { reviewCardSM2 } from './utils/sm2';

export function App() {
  const [state, setState] = useState<UserState>(() => loadUserState());
  const [user, setUser] = useState<SignedInUser | null>(null);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [learnInitialTab, setLearnInitialTab] = useState<'LESSONS' | 'GUIDE'>('LESSONS');
  const [practiceSection, setPracticeSection] = useState<'ALL' | SectionId>('ALL');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => !loadUserState().hasCompletedOnboarding);
  const [importCode, setImportCode] = useState('');
  const autoSyncTimer = useRef<number | null>(null);

  // Check existing Google/Gmail session cookie on mount and hydrate cloud state
  useEffect(() => {
    fetch('/api/auth/session')
      .then((r) => r.json())
      .then((d: { user?: SignedInUser | null; savedState?: UserState | null }) => {
        if (d.user) {
          setUser(d.user);
          if (d.savedState) {
            setState((prev) => ({
              ...prev,
              ...d.savedState,
              hasCompletedOnboarding: true
            }));
          }
          setSyncStatus('synced');
        }
      })
      .catch(() => {});
  }, []);

  // Save locally + debounced automatic Cloudflare KV sync when signed in
  useEffect(() => {
    saveUserState(state);
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');

    if (user) {
      if (autoSyncTimer.current) window.clearTimeout(autoSyncTimer.current);
      autoSyncTimer.current = window.setTimeout(() => {
        setSyncStatus('syncing');
        pushCloudSync(state).then((res) => {
          setSyncStatus(res.ok ? 'synced' : 'idle');
        });
      }, 1200);
    }
    return () => {
      if (autoSyncTimer.current) window.clearTimeout(autoSyncTimer.current);
    };
  }, [state, user]);

  const qr = estimateSectionScore(state.attempts, 'QR');
  const vr = estimateSectionScore(state.attempts, 'VR');
  const di = estimateSectionScore(state.attempts, 'DI');
  const projectedScore = computeFocusTotalScore(qr, vr, di);

  const handleSyncNow = async () => {
    setSyncModalOpen(true);
    setSyncStatus('syncing');
    const res = await pushCloudSync(state);
    if (res.ok) {
      setState((prev) => ({ ...prev, lastSyncedAt: res.syncedAt }));
      setSyncStatus('synced');
    } else {
      setSyncStatus('idle');
    }
  };

  const handlePullSync = async () => {
    if (!importCode.trim()) return;
    setSyncStatus('syncing');
    const remote = await pullCloudSync(importCode.trim().toUpperCase());
    if (remote) {
      setState(remote);
      setSyncStatus('synced');
      setSyncModalOpen(false);
    } else {
      setSyncStatus('idle');
      window.alert('No cloud backup found for that sync code yet.');
    }
  };

  const handleSignOut = async () => {
    await fetch('/api/auth/session', { method: 'DELETE' }).catch(() => {});
    setUser(null);
    setSyncStatus('idle');
  };

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={(tab) => {
        if (tab === 'learn') setLearnInitialTab('LESSONS');
        setActiveTab(tab);
      }}
      languageMode={state.languageMode}
      onLanguageChange={(mode) => setState((prev) => ({ ...prev, languageMode: mode }))}
      darkMode={state.darkMode}
      onToggleDark={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
      projectedScore={projectedScore}
      targetScore={state.targetScore}
      syncStatus={syncStatus}
      onSyncNow={handleSyncNow}
    >
      {activeTab === 'home' && (
        <HomeView
          state={state}
          user={user}
          onNavigate={setActiveTab}
          onOpenExamGuide={() => {
            setLearnInitialTab('GUIDE');
            setActiveTab('learn');
          }}
          onOpenSignIn={() => setSyncModalOpen(true)}
          onReplayOnboarding={() => setShowOnboarding(true)}
          onSelectTrack={(track) => setState((prev) => ({ ...prev, studyTrack: track }))}
          onUpdateTargetScore={(score) => setState((prev) => ({ ...prev, targetScore: score }))}
        />
      )}

      {activeTab === 'learn' && (
        <LearnView
          key={learnInitialTab}
          languageMode={state.languageMode}
          studyTrack={state.studyTrack}
          completedLessons={state.completedLessons}
          initialTab={learnInitialTab}
          onOpenMocks={() => setActiveTab('mocks')}
          onToggleLessonComplete={(id) =>
            setState((prev) => {
              const exists = prev.completedLessons.includes(id);
              return {
                ...prev,
                completedLessons: exists
                  ? prev.completedLessons.filter((x) => x !== id)
                  : [...prev.completedLessons, id],
                studyMinutesLogged: prev.studyMinutesLogged + (exists ? 0 : 25)
              };
            })
          }
          onPracticeSubtopic={(sec) => {
            setPracticeSection(sec);
            setActiveTab('practice');
          }}
        />
      )}

      {activeTab === 'practice' && (
        <PracticeView
          languageMode={state.languageMode}
          attempts={state.attempts}
          bookmarkedIds={state.bookmarkedQuestions}
          sm2States={state.sm2States}
          initialSection={practiceSection}
          onRecordAttempt={(attempt) =>
            setState((prev) => ({
              ...prev,
              attempts: [attempt, ...prev.attempts],
              studyMinutesLogged: prev.studyMinutesLogged + Math.max(1, Math.round(attempt.timeSec / 60))
            }))
          }
          onUpdateErrorCause={(attemptId, cause) =>
            setState((prev) => ({
              ...prev,
              attempts: prev.attempts.map((a) => (a.id === attemptId ? { ...a, rootCause: cause } : a))
            }))
          }
          onToggleBookmark={(qid) =>
            setState((prev) => ({
              ...prev,
              bookmarkedQuestions: prev.bookmarkedQuestions.includes(qid)
                ? prev.bookmarkedQuestions.filter((id) => id !== qid)
                : [...prev.bookmarkedQuestions, qid]
            }))
          }
          onReviewFlashcard={(cardId, quality) =>
            setState((prev) => ({
              ...prev,
              sm2States: {
                ...prev.sm2States,
                [cardId]: reviewCardSM2(prev.sm2States[cardId], cardId, quality)
              }
            }))
          }
        />
      )}

      {activeTab === 'mocks' && (
        <MocksView
          languageMode={state.languageMode}
          attempts={state.attempts}
          mockResults={state.mockResults}
          officialMocks={state.officialMocks}
          bookmarkedIds={state.bookmarkedQuestions}
          onToggleBookmark={(qid) =>
            setState((prev) => ({
              ...prev,
              bookmarkedQuestions: prev.bookmarkedQuestions.includes(qid)
                ? prev.bookmarkedQuestions.filter((id) => id !== qid)
                : [...prev.bookmarkedQuestions, qid]
            }))
          }
          onCompleteMock={(res, newAttempts) =>
            setState((prev) => ({
              ...prev,
              mockResults: [res, ...prev.mockResults],
              attempts: [...newAttempts, ...prev.attempts],
              studyMinutesLogged: prev.studyMinutesLogged + Math.max(10, Math.round(res.totalTimeSec / 60))
            }))
          }
          onAddOfficialMock={(entry) =>
            setState((prev) => ({
              ...prev,
              officialMocks: [entry, ...prev.officialMocks]
            }))
          }
        />
      )}

      {activeTab === 'tutor' && (
        <TutorView
          languageMode={state.languageMode}
          history={state.tutorHistory}
          onAddMessage={(msg) =>
            setState((prev) => ({
              ...prev,
              tutorHistory: [...prev.tutorHistory, msg]
            }))
          }
          onClearHistory={() =>
            setState((prev) => ({
              ...prev,
              tutorHistory: getDefaultUserState().tutorHistory
            }))
          }
        />
      )}

      {/* Account & Cloud Sync Modal */}
      {syncModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 18, 32, 0.55)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            zIndex: 80
          }}
          onClick={() => setSyncModalOpen(false)}
        >
          <div
            className="card-elevated"
            style={{ maxWidth: 460, width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontSize: 18, fontWeight: 800 }}>
              {user ? 'Cloud Sync Active' : 'Sign In to Save Progress (Mobile ↔ Desktop)'}
            </h3>

            {user ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} /> Signed in as {user.email}
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                  Your progress, Error Log, SM-2 flashcards, and CAT Mock scores automatically sync to Cloudflare KV every time you study.
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleSignOut}>
                    Sign Out
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setSyncModalOpen(false)}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <GoogleSignInPanel
                  isThai={state.languageMode !== 'EN_EXAM'}
                  onSuccess={(signedUser, savedState) => {
                    setUser(signedUser);
                    if (savedState) {
                      setState((prev) => ({ ...prev, ...savedState, hasCompletedOnboarding: true }));
                    } else {
                      pushCloudSync(state);
                    }
                    setSyncStatus('synced');
                    setSyncModalOpen(false);
                  }}
                />
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>
                    Or transfer via Guest Sync Code ({state.syncCode}):
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      className="input mono"
                      placeholder="GMAT-XXXXXX"
                      value={importCode}
                      onChange={(e) => setImportCode(e.target.value)}
                    />
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handlePullSync}>
                      Load
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <OnboardingModal
        open={showOnboarding}
        initialTargetScore={state.targetScore}
        initialLanguageMode={state.languageMode}
        initialStudyTrack={state.studyTrack}
        onComplete={({ targetScore, languageMode, studyTrack, signedInUser, savedState }) => {
          if (signedInUser) {
            setUser(signedInUser);
            setSyncStatus('synced');
          }
          setState((prev) => {
            const merged = savedState
              ? { ...prev, ...savedState, targetScore, languageMode, studyTrack, hasCompletedOnboarding: true }
              : { ...prev, targetScore, languageMode, studyTrack, hasCompletedOnboarding: true };
            if (signedInUser && !savedState) {
              pushCloudSync(merged);
            }
            return merged;
          });
          setShowOnboarding(false);
        }}
        onSkip={() => {
          setState((prev) => ({ ...prev, hasCompletedOnboarding: true }));
          setShowOnboarding(false);
        }}
      />
    </Layout>
  );
}

export default App;
