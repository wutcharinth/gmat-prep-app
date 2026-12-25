import { useState, type ReactNode } from 'react';
import {
  BookOpen, BookOpenCheck, ChevronDown, CircleHelp, History, CalendarCheck, Globe2,
  Headphones, MessagesSquare, LayoutDashboard, Moon, PanelLeft, Settings2, Sparkles,
  Sun, Target, Timer, UserRound, type LucideIcon
} from 'lucide-react';
import type { LanguageMode, NavTab } from '../types/gmat';
import type { ExamId } from '../types/ielts';
import type { SignedInUser } from './GoogleSignInPanel';
import { levelSize } from '../utils/missions';
import { GlobalPodcastDock } from './GlobalPodcastDock';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';

export type Destination = NavTab | 'audio' | 'guide' | 'review';
interface LayoutProps {
  exam: ExamId;
  onExamChange: (exam: ExamId) => void;
  activeTab: NavTab;
  destination: Destination;
  onNavigate: (tab: Destination) => void;
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  weekly: { count: number; goal: number };
  xp: number;
  syncStatus: 'idle' | 'syncing' | 'synced';
  user: SignedInUser | null;
  onSyncNow: () => void;
  onOpenPlan: () => void;
  onTour: () => void;
  children: ReactNode;
}

type Item = { id: Destination; en: string; th: string; icon: LucideIcon };
const gmatMain: Item[] = [
  { id: 'home', en: 'Dashboard', th: 'หน้าหลัก', icon: LayoutDashboard },
  { id: 'learn', en: 'Lessons', th: 'บทเรียน', icon: BookOpen },
  { id: 'practice', en: 'Practice', th: 'ฝึกโจทย์', icon: Target },
  { id: 'mocks', en: 'Mock exams', th: 'สอบจำลอง', icon: Timer },
  { id: 'tutor', en: 'AI Tutor', th: 'ติวเตอร์ AI', icon: Sparkles }
];
const gmatResources: Item[] = [
  { id: 'audio', en: 'Podcasts', th: 'พอดแคสต์', icon: Headphones },
  { id: 'community', en: 'Community', th: 'ชุมชน', icon: MessagesSquare },
  { id: 'review', en: 'Review', th: 'ทบทวน', icon: History },
  { id: 'guide', en: 'Exam guide', th: 'คู่มือสอบ', icon: BookOpenCheck }
];

const ieltsMain: Item[] = [
  { id: 'home', en: 'Dashboard', th: 'หน้าหลัก', icon: LayoutDashboard },
  { id: 'learn', en: 'Lessons', th: 'บทเรียน', icon: BookOpen },
  { id: 'practice', en: 'Practice', th: 'ฝึกโจทย์', icon: Target }
];
const ieltsResources: Item[] = [
  { id: 'audio', en: 'Podcasts', th: 'พอดแคสต์', icon: Headphones },
  { id: 'guide', en: 'Exam guide', th: 'คู่มือ & Band', icon: BookOpenCheck }
];

export function Layout({
  exam, onExamChange, activeTab, destination, onNavigate, languageMode, onLanguageChange, darkMode,
  onToggleDark, weekly, xp, syncStatus, user, onSyncNow, onOpenPlan, onTour, children
}: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { currentEpisode } = usePodcastPlayer();
  const th = languageMode === 'TH_ASSIST';
  const main = exam === 'ielts' ? ieltsMain : gmatMain;
  const resources = exam === 'ielts' ? ieltsResources : gmatResources;
  const label = (item: Item) => th ? item.th : item.en;
  const current = [...main, ...resources].find(item => item.id === destination) ?? main[0];
  const logo = <><img width="39" height="39" src="/focus-owl.svg" alt="" /><span>Elo<b>Focus</b></span></>;
  const mobileItems = exam === 'ielts'
    ? [...ieltsMain, ...ieltsResources]
    : [...gmatMain.slice(0, 3), gmatResources[0], ...gmatMain.slice(3)];
  const mobileDestination = exam === 'ielts'
    ? destination
    : (destination === 'audio' ? 'audio' : activeTab);
  const link = (item: Item, mobile = false) => {
    const active = item.id === (mobile ? mobileDestination : destination);
    return (
      <button key={item.id} id={`nav-${mobile ? 'mobile' : 'desktop'}-${item.id}`}
        className={`${mobile ? 'bnav-btn' : 'nav-btn'}${active ? ' active' : ''}`}
        aria-current={active ? 'page' : undefined} aria-label={label(item)}
        title={collapsed && !mobile ? label(item) : undefined} onClick={() => onNavigate(item.id)}>
        <item.icon size={20} strokeWidth={active ? 2.35 : 1.9} />
        <span>{mobile && item.id === 'home' && !th ? 'Home' : mobile && item.id === 'mocks' ? (th ? 'จำลอง' : 'Mocks') : label(item)}</span>
      </button>
    );
  };
  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''} ${currentEpisode ? 'has-mini-player' : ''}`}>
      <aside className="sidebar">
        <button className="brand" aria-label="EloFocus" title="Smarter practice. Higher scores." onClick={() => onNavigate('home')}>{logo}</button>
        {!collapsed && (
          <div style={{ padding: '4px 4px 10px' }}>
            <div className="seg-tabs" role="tablist" aria-label={th ? 'เลือกสนามสอบ' : 'Exam pathway'} style={{ width: '100%' }}>
              <button
                type="button"
                role="tab"
                id="exam-switch-gmat"
                aria-selected={exam === 'gmat'}
                className={`seg-tab ${exam === 'gmat' ? 'active' : ''}`}
                style={{ flex: 1, padding: '7px 8px', fontSize: 12.5 }}
                onClick={() => onExamChange('gmat')}
              >
                GMAT
              </button>
              <button
                type="button"
                role="tab"
                id="exam-switch-ielts"
                aria-selected={exam === 'ielts'}
                className={`seg-tab ${exam === 'ielts' ? 'active' : ''}`}
                style={{ flex: 1, padding: '7px 8px', fontSize: 12.5 }}
                onClick={() => onExamChange('ielts')}
              >
                IELTS
              </button>
            </div>
          </div>
        )}
        <nav className="nav-list" aria-label="Main">
          <div className="nav-caption">{th ? 'เมนูหลัก' : 'Study'}</div>
          {main.map(item => link(item))}
          <div className="nav-caption">{th ? 'คลังเรียนรู้' : 'Resources'}</div>
          {resources.map(item => link(item))}
        </nav>
        <div className="sidebar-footer">
          <div className="level-card">
            <div><span className="level-star"><Sparkles size={18} fill="#eab677" /></span>
              <strong>{th ? 'เลเวล' : 'Level'} {1 + Math.floor(xp / levelSize)}</strong>
              <small>{xp % levelSize} / {levelSize} XP</small>
            </div>
            <progress max={levelSize} value={xp % levelSize} aria-label="Level progress" />
          </div>
          {exam === 'gmat' && (
            <>
              <button className="nav-btn" title={th ? 'ตั้งค่าแผน' : 'Study settings'} onClick={onOpenPlan}><Settings2 size={20}/><span>{th ? 'ตั้งค่าแผน' : 'Study settings'}</span></button>
              <button className="nav-btn" title={th ? 'แนะนำแอป' : 'App tour'} onClick={onTour}><CircleHelp size={20}/><span>{th ? 'แนะนำแอป' : 'App tour'}</span></button>
            </>
          )}
        </div>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-brand" aria-label="EloFocus" title="Smarter practice. Higher scores." onClick={() => onNavigate('home')}>{logo}</button>
            <button className="rail-toggle" id="btn-toggle-sidebar" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}><PanelLeft size={20}/></button>
            <strong>{label(current)}</strong>
          </div>
          <div className="topbar-controls">
            <div className="seg-tabs exam-switch-topbar" role="tablist" aria-label={th ? 'สลับสนามสอบ' : 'Switch exam'}>
              <button
                type="button"
                role="tab"
                aria-selected={exam === 'gmat'}
                className={`seg-tab ${exam === 'gmat' ? 'active' : ''}`}
                style={{ padding: '5px 9px', fontSize: 12 }}
                onClick={() => onExamChange('gmat')}
              >
                GMAT
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={exam === 'ielts'}
                className={`seg-tab ${exam === 'ielts' ? 'active' : ''}`}
                style={{ padding: '5px 9px', fontSize: 12 }}
                onClick={() => onExamChange('ielts')}
              >
                IELTS
              </button>
            </div>
            <span className="streak"><CalendarCheck size={16} />{weekly.count}/{weekly.goal} {th ? 'วันในสัปดาห์นี้' : 'days this week'}</span>
            <label className="language-control">
              <Globe2 size={18} />{th ? 'ไทย + EN' : languageMode === 'EN_HINT' ? 'EN + hints' : 'English'}<ChevronDown size={14}/>
              <select aria-label="Language mode" value={languageMode} onChange={e => onLanguageChange(e.target.value as LanguageMode)}>
                <option value="TH_ASSIST">ไทย + English</option>
                <option value="EN_HINT">English + Thai hints</option>
                <option value="EN_EXAM">English only</option>
              </select>
            </label>
            <button className="theme-control" onClick={onToggleDark} aria-label="Toggle theme" aria-pressed={darkMode}>
              {darkMode ? <Sun size={20}/> : <Moon size={19}/>}
            </button>
            <button className="profile-control" aria-label={user ? 'Account and sync' : 'Sign in'} onClick={onSyncNow}>
              {user?.picture ? <img src={user.picture} alt="" width="26" height="26"/> : <UserRound size={17}/>}
              <span>{user ? syncStatus === 'syncing' ? (th ? 'กำลังซิงค์' : 'Syncing…') : user.name : th ? 'เข้าสู่ระบบ' : 'Sign in'}</span>
            </button>
          </div>
        </header>
        <main className="page-content">{children}</main>
      </div>
      <GlobalPodcastDock isThai={th} />
      <nav className="bottom-nav" aria-label="Mobile navigation">
        <div className="bottom-nav-inner" style={{ gridTemplateColumns: `repeat(${mobileItems.length}, minmax(0, 1fr))` }}>
          {mobileItems.map(item => link(item, true))}
        </div>
      </nav>
    </div>
  );
}
