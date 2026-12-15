import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  Target,
  Timer,
  MessageSquare,
  Moon,
  Sun,
  Cloud,
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import type { LanguageMode, NavTab } from '../types/gmat';
import type { SignedInUser } from './GoogleSignInPanel';
import { GlobalPodcastDock } from './GlobalPodcastDock';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';

interface LayoutProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  languageMode: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  projectedScore: number;
  targetScore: number;
  syncStatus: 'idle' | 'syncing' | 'synced';
  user?: SignedInUser | null;
  onSyncNow: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavTab; labelEn: string; labelTh: string; icon: React.FC<{ size?: number }> }[] = [
  { id: 'home', labelEn: 'Roadmap', labelTh: 'หน้าแรก', icon: Home },
  { id: 'learn', labelEn: 'Learn', labelTh: 'บทเรียน', icon: BookOpen },
  { id: 'practice', labelEn: 'Practice', labelTh: 'ฝึกโจทย์', icon: Target },
  { id: 'mocks', labelEn: 'CAT Mocks', labelTh: 'สอบจำลอง', icon: Timer },
  { id: 'tutor', labelEn: 'AI Tutor', labelTh: 'ติวเตอร์ AI', icon: MessageSquare }
];

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onTabChange,
  languageMode,
  onLanguageChange,
  darkMode,
  onToggleDark,
  projectedScore,
  targetScore,
  syncStatus,
  user,
  onSyncNow,
  children
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { currentEpisode } = usePodcastPlayer();
  const isThaiUI = languageMode === 'TH_ASSIST';

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${currentEpisode ? 'has-mini-player' : ''}`}>
      {/* Desktop Sidebar (Collapsible) */}
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand">
          <div className="brand-mark">705+</div>
          {!sidebarCollapsed && (
            <div className="brand-text">
              <strong>GMAT Focus</strong>
              <span>Hybrid Adaptive Prep</span>
            </div>
          )}
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const label = isThaiUI ? item.labelTh : item.labelEn;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav-desktop-${item.id}`}
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
                title={sidebarCollapsed ? label : undefined}
              >
                <Icon size={19} />
                {!sidebarCollapsed && <span>{label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          {!sidebarCollapsed && (
            <div className="target-chip">
              <span>{isThaiUI ? 'คาดการณ์คะแนนปัจจุบัน' : 'Projected Focus Score'}</span>
              <strong>
                {projectedScore} <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>/ {targetScore}+</span>
              </strong>
            </div>
          )}
          <button
            type="button"
            className="nav-btn"
            style={{
              fontSize: 13,
              padding: '8px 12px',
              background: !user ? 'rgba(45, 212, 191, 0.14)' : undefined,
              color: !user ? '#5EEAD4' : undefined
            }}
            onClick={onSyncNow}
            title={sidebarCollapsed ? (user ? user.email : 'Sign in to Cloud Sync') : undefined}
          >
            {user?.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                style={{ width: 20, height: 20, borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : syncStatus === 'synced' ? (
              <CheckCircle2 size={16} color="#2DD4BF" />
            ) : (
              <Cloud size={16} />
            )}
            {!sidebarCollapsed && (
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user
                  ? syncStatus === 'syncing'
                    ? isThaiUI ? 'กำลังซิงค์...' : 'Syncing...'
                    : user.name
                  : isThaiUI
                    ? 'เข้าสู่ระบบ Google'
                    : 'Sign in with Google'}
              </span>
            )}
          </button>

          <button
            type="button"
            id="btn-toggle-sidebar"
            className="nav-btn"
            style={{ fontSize: 13, padding: '8px 12px' }}
            onClick={() => setSidebarCollapsed((c) => !c)}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            {!sidebarCollapsed && <span>{isThaiUI ? 'ย่อแถบเมนู' : 'Collapse'}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <div className="mobile-brand">
              <div className="brand-mark" style={{ width: 30, height: 30, fontSize: 11 }}>705+</div>
              <span>GMAT Focus</span>
            </div>
            <span className="badge badge-teal" style={{ display: 'inline-flex' }}>
              {isThaiUI ? `เป้า ${targetScore}+` : `Target ${targetScore}+`}
            </span>
          </div>

          <div className="topbar-controls">
            <div className="lang-switch" role="group" aria-label="Language Mode">
              <button
                type="button"
                className={`lang-opt ${languageMode === 'TH_ASSIST' ? 'active' : ''}`}
                onClick={() => onLanguageChange('TH_ASSIST')}
                title="Thai-Assisted Foundation Mode"
              >
                TH+EN
              </button>
              <button
                type="button"
                className={`lang-opt ${languageMode === 'EN_HINT' ? 'active' : ''}`}
                onClick={() => onLanguageChange('EN_HINT')}
                title="English First with On-Demand Thai Hints"
              >
                EN+Hint
              </button>
              <button
                type="button"
                className={`lang-opt ${languageMode === 'EN_EXAM' ? 'active' : ''}`}
                onClick={() => onLanguageChange('EN_EXAM')}
                title="100% Academic English Exam Mode"
              >
                100% EN
              </button>
            </div>

            <button
              type="button"
              className={`icon-btn ${!user ? 'icon-btn-pulse' : ''}`}
              onClick={onSyncNow}
              title={user ? `Synced as ${user.email}` : 'Sign in with Google to Sync'}
              aria-label={user ? 'Account & Cloud Sync' : 'Sign in with Google'}
              style={{ position: 'relative' }}
            >
              {user?.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  style={{ width: 22, height: 22, borderRadius: '50%', objectFit: 'cover' }}
                />
              ) : syncStatus === 'synced' ? (
                <CheckCircle2 size={17} color="var(--teal)" />
              ) : (
                <Cloud size={17} color="var(--teal)" />
              )}
              {!user && <span className="signin-dot" aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleDark}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      {/* Persistent Spotify / YouTube Music Mini-Player & Full-Screen Sheet */}
      <GlobalPodcastDock isThai={isThaiUI} />

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav" aria-label="Mobile navigation">
        <div className="bottom-nav-inner">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav-mobile-${item.id}`}
                className={`bnav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={20} />
                <span>{isThaiUI ? item.labelTh : item.labelEn}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
