import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Layout, type Destination } from './components/Layout';
import { OnboardingModal } from './components/OnboardingModal';
import type { SignedInUser } from './components/GoogleSignInPanel';
import { SignInModal } from './components/SignInModal';
import { AudioHubView } from './components/AudioHubView';
import { DeterministicVideoRenderStage, FullscreenVideoPreviewStage } from './components/IeltsVideoPreviewModal';
import { PodcastPlayerProvider } from './context/PodcastPlayerContext';
import { CommunityView } from './views/CommunityView';
import { HomeView, StudySettings } from './views/HomeView';
import { LearnView, type LearnTab } from './views/LearnView';
import { PracticeView, type PracticeTab } from './views/PracticeView';
import { MocksView } from './views/MocksView';
import { TutorView } from './views/TutorView';
import { IeltsHomeView } from './views/IeltsHomeView';
import { IeltsLearnView } from './views/IeltsLearnView';
import { IeltsPracticeView } from './views/IeltsPracticeView';
import { IeltsGuideView } from './views/IeltsGuideView';
import type { NavTab, SectionId, UserState } from './types/gmat';
import type { ExamId, IeltsNavTab, IeltsSkill, IeltsTrack, IeltsUserState } from './types/ielts';
import {
  getDefaultUserState,
  loadUserState,
  pullCloudSync,
  pushCloudSync,
  saveUserState
} from './utils/storage';
import {
  computeIeltsWeekDays,
  computeIeltsXP,
  loadIeltsState,
  saveIeltsState,
  touchIeltsActiveDay
} from './utils/ieltsStorage';
import { localDay, recordAnswer, totalXP, updateMission, weekProgress } from './utils/missions';
import { reviewCardSM2 } from './utils/sm2';

import type { StudioArtifactType } from './components/NotebookStudioHub';

function readInitialPodcastParam(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('podcast');
  return raw ? raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) : null;
}

function readInitialLessonParam(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('lesson');
  return raw ? raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) : null;
}

function readInitialExamParam(initialPodcastId: string | null, rawLesson: string | null): ExamId {
  if (initialPodcastId?.startsWith('ielts-') || rawLesson?.startsWith('ielts-')) return 'ielts';
  if (typeof window === 'undefined') return 'gmat';
  return new URLSearchParams(window.location.search).get('exam')?.toLowerCase() === 'ielts' ? 'ielts' : 'gmat';
}

function readInitialIeltsTab(initialPodcastId: string | null, rawLesson: string | null): IeltsNavTab {
  if (initialPodcastId?.startsWith('ielts-')) return 'audio';
  if (rawLesson?.startsWith('ielts-')) return 'learn';
  if (typeof window === 'undefined') return 'home';
  const tab = new URLSearchParams(window.location.search).get('tab')?.toLowerCase();
  if (tab === 'learn' || tab === 'practice' || tab === 'audio' || tab === 'guide' || tab === 'home') {
    return tab;
  }
  return 'home';
}

function readInitialIeltsTrack(): IeltsTrack | null {
  if (typeof window === 'undefined') return null;
  const tr = new URLSearchParams(window.location.search).get('track')?.toLowerCase();
  if (tr === 'gt' || tr === 'general_training' || tr === 'general') return 'GENERAL_TRAINING';
  if (tr === 'academic') return 'ACADEMIC';
  return null;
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
  const [topic, setTopic] = useState('');
  const [initialPodcastId] = useState<string | null>(() => readInitialPodcastParam());
  const [rawLessonParam] = useState<string | null>(() => readInitialLessonParam());
  const [activeExam, setActiveExam] = useState<ExamId>(() => readInitialExamParam(initialPodcastId, rawLessonParam));
  const [initialStudioSection] = useState<StudioArtifactType | null>(() => readInitialStudioParam());
  // Preserve GMAT's shipped public pilot deep link exactly.
  const [initialLessonId] = useState<string | null>(() =>
    rawLessonParam === 'qr-ratios-percents' ? 'qr-ratios-percents' : null
  );
  const hasGmatDeepLink = activeExam === 'gmat' && Boolean(initialPodcastId || initialStudioSection || initialLessonId);
  const [state, setState] = useState<UserState>(() => loadUserState());
  const [ieltsState, setIeltsState] = useState<IeltsUserState>(() => {
    const loaded = loadIeltsState();
    const urlTrack = readInitialIeltsTrack();
    return urlTrack ? { ...loaded, track: urlTrack } : loaded;
  });
  const [ieltsTab, setIeltsTab] = useState<IeltsNavTab>(() => readInitialIeltsTab(initialPodcastId, rawLessonParam));
  const [ieltsSkill, setIeltsSkill] = useState<IeltsSkill>('LISTENING');
  const [ieltsLessonId, setIeltsLessonId] = useState<string | null>(() =>
    rawLessonParam?.startsWith('ielts-') ? rawLessonParam : null
  );
  const [ieltsPodcastTarget, setIeltsPodcastTarget] = useState<string | null>(() =>
    initialPodcastId?.startsWith('ielts-') ? initialPodcastId : null
  );

  const [user, setUser] = useState<SignedInUser | null>(null);
  const [activeTab, setActiveTab] = useState<NavTab>(() => (hasGmatDeepLink ? 'learn' : 'home'));
  const [learnTab, setLearnTab] = useState<LearnTab>(() =>
    initialStudioSection ? 'STUDIO' : initialPodcastId && activeExam === 'gmat' ? 'AUDIO' : 'LESSONS'
  );
  const [practiceTab, setPracticeTab] = useState<PracticeTab>('ADAPTIVE');
  const [showOfficial, setShowOfficial] = useState(false);
  const settings = useRef<HTMLDialogElement>(null);
  const [practiceSection, setPracticeSection] = useState<'ALL' | SectionId>('ALL');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [welcomeToast, setWelcomeToast] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const autoSyncTimer = useRef<number | null>(null);

  const isThai = state.languageMode === 'TH_ASSIST';
  const [today, setToday] = useState(() => localDay());
  useEffect(() => {
    const refreshDay = () => setToday(localDay());
    const timer = window.setInterval(refreshDay, 30000);
    window.addEventListener('focus', refreshDay);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', refreshDay);
    };
  }, []);

  useEffect(() => {
    saveIeltsState(ieltsState);
  }, [ieltsState]);

  const gmatXp = totalXP(state);
  const ieltsXp = computeIeltsXP(ieltsState);
  const xp = activeExam === 'ielts' ? ieltsXp : gmatXp;
  const weekly = activeExam === 'ielts' ? computeIeltsWeekDays(ieltsState, today) : weekProgress(state, today);

  const gmatDestination: Destination = activeTab === 'learn'
    ? learnTab === 'AUDIO' ? 'audio' : learnTab === 'GUIDE' ? 'guide' : 'learn'
    : activeTab === 'practice'
      ? practiceTab === 'ERRORS' || practiceTab === 'FLASHCARDS' ? 'review' : 'practice'
      : activeTab;

  const destination: Destination = activeExam === 'ielts' ? ieltsTab : gmatDestination;

  const navigateIelts = (tab: IeltsNavTab, skill?: IeltsSkill, lessonId?: string) => {
    if (skill) setIeltsSkill(skill);
    if (lessonId) setIeltsLessonId(lessonId);
    setIeltsTab(tab);
    try {
      const qs = new URLSearchParams({ exam: 'ielts' });
      if (tab !== 'home') qs.set('tab', tab);
      if (ieltsState.track === 'GENERAL_TRAINING') qs.set('track', 'gt');
      if (tab === 'learn' && lessonId) qs.set('lesson', lessonId);
      window.history.replaceState(null, '', `/?${qs.toString()}`);
    } catch {
      // ignore history errors
    }
    window.scrollTo(0, 0);
  };

  const navigate = (to: Destination, section: SectionId | 'ALL' = 'ALL', lesson = '') => {
    if (activeExam === 'ielts') {
      const mapped: IeltsNavTab =
        to === 'learn' || to === 'practice' || to === 'audio' || to === 'guide' ? to : 'home';
      navigateIelts(mapped);
      return;
    }
    setTopic(lesson);
    setShowOfficial(false);
    if (to === 'learn' || to === 'guide' || to === 'audio') {
      setLearnTab(to === 'guide' ? 'GUIDE' : to === 'audio' ? 'AUDIO' : 'LESSONS');
      setActiveTab('learn');
    } else if (to === 'practice' || to === 'review') {
      setPracticeSection(section);
      setPracticeTab(to === 'review' ? 'ERRORS' : 'ADAPTIVE');
      setActiveTab('practice');
    } else {
      setActiveTab(to);
    }
    window.scrollTo(0, 0);
  };

  const handleExamSwitch = (nextExam: ExamId) => {
    setActiveExam(nextExam);
    try {
      window.history.replaceState(null, '', nextExam === 'ielts' ? '/?exam=ielts' : '/');
    } catch {
      // ignore
    }
    window.scrollTo(0, 0);
  };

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
            setState({
              ...getDefaultUserState(),
              ...d.savedState,
              hasCompletedOnboarding: true
            });
          }
          setSyncStatus('synced');
        }
      })
      .catch(() => {});
  }, []);

  // Save locally + debounced automatic Cloudflare KV sync when signed in
  useEffect(() => {
    document.documentElement.lang = isThai ? 'th' : 'en';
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
  }, [state, user, isThai]);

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
      setState({ ...getDefaultUserState(), ...savedState, hasCompletedOnboarding: true });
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

  const previewParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  if (previewParams?.get('videoRender') === '1') {
    return <DeterministicVideoRenderStage />;
  }
  const videoPreviewId = previewParams?.get('videoPreview');
  if (videoPreviewId) {
    const pLang = previewParams?.get('lang') === 'en' ? 'en' : 'th';
    const pFrame = Number(previewParams?.get('frame') || '0') || 0;
    const pAuto = previewParams?.get('autoplay') !== '0';
    return (
      <FullscreenVideoPreviewStage
        episodeId={videoPreviewId.replace(/[^a-zA-Z0-9_-]/g, '')}
        lang={pLang}
        autoPlay={pAuto}
        initialFrame={pFrame}
      />
    );
  }

  return (
    <PodcastPlayerProvider>
      <Layout
        exam={activeExam}
        onExamChange={handleExamSwitch}
        activeTab={activeTab}
        destination={destination}
        onNavigate={navigate}
        onOpenPlan={() => settings.current?.showModal()}
        onTour={() => setShowOnboarding(true)}
        xp={xp}
        weekly={weekly}
        languageMode={state.languageMode}
        onLanguageChange={(mode) => setState((prev) => ({ ...prev, languageMode: mode }))}
        darkMode={state.darkMode}
        onToggleDark={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
        syncStatus={syncStatus}
        user={user}
        onSyncNow={() => setSyncModalOpen(true)}
      >
      {activeExam === 'ielts' ? (
        <>
          {ieltsTab === 'home' && (
            <IeltsHomeView
              languageMode={state.languageMode}
              state={ieltsState}
              user={user}
              onTrackChange={(track) => setIeltsState((prev) => ({ ...prev, track }))}
              onTargetBandChange={(targetBand) => setIeltsState((prev) => ({ ...prev, targetBand }))}
              onNavigate={navigateIelts}
            />
          )}
          {ieltsTab === 'learn' && (
            <IeltsLearnView
              languageMode={state.languageMode}
              track={ieltsState.track}
              onTrackChange={(track) => setIeltsState((prev) => ({ ...prev, track }))}
              completedLessons={ieltsState.completedLessons}
              initialLessonId={ieltsLessonId}
              onToggleLessonComplete={(id) =>
                setIeltsState((prev) => {
                  const exists = prev.completedLessons.includes(id);
                  const next = {
                    ...prev,
                    completedLessons: exists
                      ? prev.completedLessons.filter((x) => x !== id)
                      : [...prev.completedLessons, id]
                  };
                  return exists ? next : touchIeltsActiveDay(next, today);
                })
              }
              onOpenPodcast={(episodeId) => {
                setIeltsPodcastTarget(episodeId + (isThai ? '' : '-en'));
                navigateIelts('audio');
              }}
              onPracticeSkill={(sk) => navigateIelts('practice', sk)}
            />
          )}
          {ieltsTab === 'practice' && (
            <IeltsPracticeView
              languageMode={state.languageMode}
              state={ieltsState}
              initialSkill={ieltsSkill}
              onTrackChange={(track) => setIeltsState((prev) => ({ ...prev, track }))}
              onRecordAttempt={(attempt) =>
                setIeltsState((prev) =>
                  touchIeltsActiveDay(
                    {
                      ...prev,
                      attempts: [
                        { ...attempt, id: `ia-${Date.now()}`, timestamp: Date.now() },
                        ...prev.attempts
                      ].slice(0, 300)
                    },
                    today
                  )
                )
              }
              onSaveWritingDraft={(promptId, draft) =>
                setIeltsState((prev) =>
                  touchIeltsActiveDay(
                    {
                      ...prev,
                      writingDrafts: { ...prev.writingDrafts, [promptId]: draft }
                    },
                    today
                  )
                )
              }
              onLogSpeaking={(session) =>
                setIeltsState((prev) =>
                  touchIeltsActiveDay(
                    {
                      ...prev,
                      speakingSessions: [
                        { ...session, id: `is-${Date.now()}`, timestamp: Date.now() },
                        ...prev.speakingSessions
                      ].slice(0, 100)
                    },
                    today
                  )
                )
              }
            />
          )}
          {ieltsTab === 'audio' && (
            <AudioHubView
              languageMode={state.languageMode}
              initialExam="ielts"
              initialPodcastId={ieltsPodcastTarget}
            />
          )}
          {ieltsTab === 'guide' && (
            <IeltsGuideView
              languageMode={state.languageMode}
              track={ieltsState.track}
              officialScores={ieltsState.officialScores}
              onTrackChange={(track) => setIeltsState((prev) => ({ ...prev, track }))}
              onAddOfficialScore={(entry) =>
                setIeltsState((prev) =>
                  touchIeltsActiveDay(
                    {
                      ...prev,
                      officialScores: [{ ...entry, id: `io-${Date.now()}` }, ...prev.officialScores]
                    },
                    today
                  )
                )
              }
              onDeleteOfficialScore={(id) =>
                setIeltsState((prev) => ({
                  ...prev,
                  officialScores: prev.officialScores.filter((s) => s.id !== id)
                }))
              }
            />
          )}
        </>
      ) : (
        <>
      {activeTab === 'community' && <CommunityView key={user?.email ?? 'guest'} th={isThai} signedIn={!!user}
        onSignIn={() => setSyncModalOpen(true)} initialLesson={topic}
        onLesson={id => navigate('learn', 'ALL', id)}/>}
      {activeTab === 'home' && (
        <HomeView
          state={state}
          user={user}
          today={today}
          onOfficial={() => { navigate('mocks'); setShowOfficial(true); }}
          onMission={action => {
            const now = Date.now();
            setToday(localDay(new Date(now)));
            setState(prev => updateMission(prev, action, now));
          }}
          onNavigate={navigate}
          onOpenPlan={() => settings.current?.showModal()}
          onTour={() => setShowOnboarding(true)}
          xp={xp}
        />
      )}
      <StudySettings dialogRef={settings} state={state}
        onSave={(targetScore, studyTrack, weeklyDays) => setState(prev => ({ ...prev, targetScore, studyTrack, weeklyDays, hasCompletedOnboarding: true }))}
      />

      {activeTab === 'learn' && (
        <LearnView
          languageMode={state.languageMode}
          studyTrack={state.studyTrack}
          completedLessons={state.completedLessons}
          learnTab={learnTab}
          setLearnTab={setLearnTab}
          initialLesson={topic || initialLessonId || ''}
          startWalkthrough={!topic && Boolean(initialLessonId)}
          initialPodcastId={topic && learnTab === 'AUDIO' ? topic + (isThai ? '' : '-en') : initialPodcastId}
          initialExam="gmat"
          initialStudioSection={initialStudioSection}
          onOpenMocks={() => navigate('mocks')}
          onToggleLessonComplete={(id) => {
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
          }}
          onPracticeSubtopic={(sec) => navigate('practice', sec)}
        />
      )}

      {activeTab === 'practice' && (
        <PracticeView
          languageMode={state.languageMode}
          attempts={state.attempts}
          bookmarkedIds={state.bookmarkedQuestions}
          sm2States={state.sm2States}
          initialSection={practiceSection}
          subTab={practiceTab}
          setSubTab={setPracticeTab}
          onRecordAttempt={attempt => setState(prev => recordAnswer(prev, attempt))}
          onArchive={(id, archived) => setState(prev => ({
            ...prev, attempts: prev.attempts.map(a => a.id === id ? { ...a, archived } : a)
          }))}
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
          showOfficial={showOfficial}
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
              attempts: [...newAttempts.map(a => ({ ...a, xp: 0 })), ...prev.attempts],
              studyMinutesLogged: prev.studyMinutesLogged + Math.max(10, Math.round(res.totalTimeSec / 60))
            }));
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
        </>
      )}

      {/* Visual Encouraging Sign-In & Cloud Sync Modal */}
      <SignInModal
        open={syncModalOpen}
        reason="manual"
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
          }
          setState((prev) => {
            const merged = savedState
              ? { ...getDefaultUserState(), ...savedState, targetScore, languageMode, studyTrack, hasCompletedOnboarding: true }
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
