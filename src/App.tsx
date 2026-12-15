import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { OnboardingModal } from './components/OnboardingModal';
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
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [learnInitialTab, setLearnInitialTab] = useState<'LESSONS' | 'GUIDE'>('LESSONS');
  const [practiceSection, setPracticeSection] = useState<'ALL' | SectionId>('ALL');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => !loadUserState().hasCompletedOnboarding);
  const [importCode, setImportCode] = useState('');

  useEffect(() => {
    saveUserState(state);
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  }, [state]);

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
          onNavigate={setActiveTab}
          onOpenExamGuide={() => {
            setLearnInitialTab('GUIDE');
            setActiveTab('learn');
          }}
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

      {/* Cross-Device Cloud Sync Modal */}
      {syncModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(11, 18, 32, 0.55)',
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
            style={{ maxWidth: 440, width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontSize: 18, fontWeight: 800 }}>Sync Mobile ↔ Desktop</h3>
            <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              Use your personal Sync Code to keep your progress, Error Log, and Mock scores synced between your phone and computer.
            </p>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>Your Sync Code</span>
              <strong className="mono" style={{ fontSize: 16, color: 'var(--teal)' }}>{state.syncCode}</strong>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="input mono"
                placeholder="Enter code from another device..."
                value={importCode}
                onChange={(e) => setImportCode(e.target.value)}
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={handlePullSync}>
                Load
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSyncModalOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <OnboardingModal
        open={showOnboarding}
        initialTargetScore={state.targetScore}
        initialLanguageMode={state.languageMode}
        initialStudyTrack={state.studyTrack}
        onComplete={({ targetScore, languageMode, studyTrack }) => {
          setState((prev) => ({
            ...prev,
            targetScore,
            languageMode,
            studyTrack,
            hasCompletedOnboarding: true
          }));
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
