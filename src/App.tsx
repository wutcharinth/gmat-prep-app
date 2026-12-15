import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Layout } from './components/Layout';
import { OnboardingModal } from './components/OnboardingModal';
import type { SignedInUser } from './components/GoogleSignInPanel';
import { SignInModal, type SignInModalReason } from './components/SignInModal';
import { PodcastPlayerProvider } from './context/PodcastPlayerContext';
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

const NUDGE_SEEN_KEY = 'gmat_signin_nudge_seen_v1';
const MILESTONE_NUDGE_KEY = 'gmat_signin_milestone_seen_v1';

import type { StudioArtifactType } from './components/NotebookStudioHub';

function readInitialPodcastParam(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('podcast');
  return raw ? raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) : null;
}

function readInitialStudioParam(): StudioArtifactType | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('studio');
  if (raw === 'video' || raw === 'quiz' || raw === 'flashcards' || raw === 'infographic' || raw === 'mindmap' || raw === 'slides') {
    return raw;
  }
  return null;
}

export function App() {
  const [initialPodcastId] = useState<string | null>(() => readInitialPodcastParam());
  const [initialStudioSection] = useState<StudioArtifactType | null>(() => readInitialStudioParam());
  const hasDeepLink = Boolean(initialPodcastId || initialStudioSection);
  const [state, setState] = useState<UserState>(() => loadUserState());
  const [user, setUser] = useState<SignedInUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTab>(() => (hasDeepLink ? 'learn' : 'home'));
  const [learnInitialTab, setLearnInitialTab] = useState<'LESSONS' | 'AUDIO' | 'STUDIO' | 'GUIDE' | 'TIPS'>(() =>
    initialStudioSection ? 'STUDIO' : initialPodcastId ? 'AUDIO' : 'LESSONS'
  );
  const [practiceSection, setPracticeSection] = useState<'ALL' | SectionId>('ALL');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [signInReason, setSignInReason] = useState<SignInModalReason>('manual');
  const [welcomeToast, setWelcomeToast] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() =>
    hasDeepLink ? false : !loadUserState().hasCompletedOnboarding
  );
  const autoSyncTimer = useRef<number | null>(null);

  const isThai = state.languageMode !== 'EN_EXAM';

  const triggerToast = (msg: string) => {
    setWelcomeToast(msg);
    window.setTimeout(() => {
      setWelcomeToast((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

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
      .catch(() => {})
      .finally(() => {
        setAuthChecked(true);
      });
  }, []);

  // Encouraging auto-popup if user is still not signed in (skip when opening a shared podcast/studio link)
  useEffect(() => {
    if (!authChecked || user || showOnboarding || syncModalOpen || hasDeepLink) return;
    try {
      if (sessionStorage.getItem(NUDGE_SEEN_KEY) === '1') return;
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(NUDGE_SEEN_KEY, '1');
      } catch {
        // ignore
      }
      setSignInReason('nudge');
      setSyncModalOpen(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [authChecked, user, showOnboarding, syncModalOpen, hasDeepLink]);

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

  const maybeNudgeAtMilestone = () => {
    if (user || syncModalOpen) return;
    try {
      if (sessionStorage.getItem(MILESTONE_NUDGE_KEY) === '1') return;
      sessionStorage.setItem(MILESTONE_NUDGE_KEY, '1');
    } catch {
      // ignore
    }
    window.setTimeout(() => {
      setSignInReason('milestone');
      setSyncModalOpen(true);
    }, 900);
  };

  const qr = estimateSectionScore(state.attempts, 'QR');
  const vr = estimateSectionScore(state.attempts, 'VR');
  const di = estimateSectionScore(state.attempts, 'DI');
  const projectedScore = computeFocusTotalScore(qr, vr, di);

  const openSignInModal = (reason: SignInModalReason = 'manual') => {
    setSignInReason(reason);
    setSyncModalOpen(true);
  };

  const handleManualSync = async () => {
    setSyncStatus('syncing');
    const res = await pushCloudSync(state);
    if (res.ok) {
      setState((prev) => ({ ...prev, lastSyncedAt: res.syncedAt }));
      setSyncStatus('synced');
      triggerToast(isThai ? 'ซิงค์ข้อมูลขึ้น Cloud เรียบร้อยแล้ว!' : 'Progress synced to Cloud!');
    } else {
      setSyncStatus('idle');
    }
  };

  const handlePullSync = async (code: string) => {
    if (!code.trim()) return;
    setSyncStatus('syncing');
    const remote = await pullCloudSync(code.trim().toUpperCase());
    if (remote) {
      setState(remote);
      setSyncStatus('synced');
      setSyncModalOpen(false);
      triggerToast(isThai ? 'โหลดความคืบหน้าจากรหัสซิงค์เรียบร้อย!' : 'Progress loaded from Sync Code!');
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

  const handleSignedIn = (signedUser: SignedInUser, savedState: UserState | null) => {
    setUser(signedUser);
    if (savedState) {
      setState((prev) => ({ ...prev, ...savedState, hasCompletedOnboarding: true }));
    } else {
      pushCloudSync(state);
    }
    setSyncStatus('synced');
    setSyncModalOpen(false);
    triggerToast(
      isThai
        ? `ยินดีต้อนรับคุณ ${signedUser.name} — ซิงค์ Cloud อัตโนมัติแล้ว!`
        : `Welcome, ${signedUser.name} — Cloud Sync is now active!`
    );
  };

  return (
    <PodcastPlayerProvider>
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
      user={user}
      onSyncNow={() => openSignInModal('manual')}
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
          onOpenAudioHub={() => {
            setLearnInitialTab('AUDIO');
            setActiveTab('learn');
          }}
          onOpenSignIn={() => openSignInModal('manual')}
          onReplayOnboarding={() => setShowOnboarding(true)}
          onSelectTrack={(track) => setState((prev) => ({ ...prev, studyTrack: track }))}
          onUpdateTargetScore={(score) => setState((prev) => ({ ...prev, targetScore: score }))}
        />
      )}

      {activeTab === 'learn' && (
        <LearnView
          key={`${learnInitialTab}-${initialPodcastId || ''}-${initialStudioSection || ''}`}
          languageMode={state.languageMode}
          studyTrack={state.studyTrack}
          completedLessons={state.completedLessons}
          initialTab={learnInitialTab}
          initialPodcastId={initialPodcastId}
          initialStudioSection={initialStudioSection}
          onOpenMocks={() => setActiveTab('mocks')}
          onToggleLessonComplete={(id) => {
            const wasDone = state.completedLessons.includes(id);
            setState((prev) => {
              const exists = prev.completedLessons.includes(id);
              return {
                ...prev,
                completedLessons: exists
                  ? prev.completedLessons.filter((x) => x !== id)
                  : [...prev.completedLessons, id],
                studyMinutesLogged: prev.studyMinutesLogged + (exists ? 0 : 25)
              };
            });
            if (!wasDone) maybeNudgeAtMilestone();
          }}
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
          onRecordAttempt={(attempt) => {
            const nextCount = state.attempts.length + 1;
            setState((prev) => ({
              ...prev,
              attempts: [attempt, ...prev.attempts],
              studyMinutesLogged: prev.studyMinutesLogged + Math.max(1, Math.round(attempt.timeSec / 60))
            }));
            if (nextCount >= 2) maybeNudgeAtMilestone();
          }}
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
          onCompleteMock={(res, newAttempts) => {
            setState((prev) => ({
              ...prev,
              mockResults: [res, ...prev.mockResults],
              attempts: [...newAttempts, ...prev.attempts],
              studyMinutesLogged: prev.studyMinutesLogged + Math.max(10, Math.round(res.totalTimeSec / 60))
            }));
            maybeNudgeAtMilestone();
          }}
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

      {/* Visual Encouraging Sign-In & Cloud Sync Modal */}
      <SignInModal
        open={syncModalOpen}
        reason={signInReason}
        user={user}
        state={state}
        isThai={isThai}
        syncStatus={syncStatus}
        onClose={() => setSyncModalOpen(false)}
        onSuccess={handleSignedIn}
        onSignOut={handleSignOut}
        onManualSync={handleManualSync}
        onPullCode={handlePullSync}
      />

      {/* Celebratory Sign-In / Sync Toast */}
      {welcomeToast && (
        <div className="floating-toast" role="status">
          <CheckCircle2 size={16} color="#2DD4BF" />
          <span>{welcomeToast}</span>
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
            triggerToast(
              languageMode !== 'EN_EXAM'
                ? `ยินดีต้อนรับคุณ ${signedInUser.name} — ซิงค์ Cloud อัตโนมัติแล้ว!`
                : `Welcome, ${signedInUser.name} — Cloud Sync is now active!`
            );
          } else {
            try {
              sessionStorage.setItem(NUDGE_SEEN_KEY, '1');
            } catch {
              // ignore
            }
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
    </PodcastPlayerProvider>
  );
}

export default App;
