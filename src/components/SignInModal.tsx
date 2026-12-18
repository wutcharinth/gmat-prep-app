import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Flame,
  KeyRound,
  Laptop,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  X
} from 'lucide-react';
import type { UserState } from '../types/gmat';
import { GoogleSignInPanel, type SignedInUser } from './GoogleSignInPanel';
import { StudyOwlMascot } from './StudyOwlMascot';

export type SignInModalReason = 'manual' | 'nudge' | 'milestone';

interface SignInModalProps {
  open: boolean;
  reason: SignInModalReason;
  user: SignedInUser | null;
  state: UserState;
  isThai: boolean;
  syncStatus: 'idle' | 'syncing' | 'synced';
  onClose: () => void;
  onSuccess: (user: SignedInUser, savedState: UserState | null) => void;
  onSignOut: () => void;
  onManualSync: () => void;
  onPullCode: (code: string) => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({
  open,
  reason,
  user,
  state,
  isThai,
  syncStatus,
  onClose,
  onSuccess,
  onSignOut,
  onManualSync,
  onPullCode
}) => {
  const [showSyncCode, setShowSyncCode] = useState(false);
  const [importCode, setImportCode] = useState('');

  if (!open) return null;

  const lessonsDone = state.completedLessons.length;
  const solvedCount = state.attempts.length;
  const mocksDone = state.mockResults.length;

  const headingText =
    reason === 'milestone'
      ? isThai
        ? 'ยอดเยี่ยมมาก! บันทึกความก้าวหน้านี้ไว้เลย'
        : 'Awesome Momentum! Lock In Your Progress'
      : reason === 'nudge'
        ? isThai
          ? `พร้อมพิชิต GMAT ${state.targetScore}+ แบบต่อเนื่องไหม?`
          : `Keep Your Road to ${state.targetScore}+ Synced!`
        : isThai
          ? `ซิงค์ความคืบหน้าสู่ ${state.targetScore}+ อัตโนมัติ`
          : `Sync Your ${state.targetScore}+ Progress Anywhere`;

  const subtitleText =
    reason === 'milestone'
      ? isThai
        ? 'คุณเพิ่งเก็บความคืบหน้าจริง — ล็อกอิน Google 1 คลิกเพื่อให้คะแนนและสถิติอยู่กับคุณทุกเครื่องตลอดไป'
        : 'You just logged real progress—sign in with Google in 1 tap to sync mission progress, XP and review history.'
      : isThai
        ? 'สลับเรียนระหว่างมือถือกับคอมได้ทันที ไม่มีสะดุด — บันทึกบทเรียน สมุดข้อผิด และผลสอบสั้น อัตโนมัติ'
        : 'Switch seamlessly between phone and laptop—auto-saving lessons, review history, recall cards & mini mocks.';

  const handleAuthSuccess = (signedUser: SignedInUser, savedState: UserState | null) => {
    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.62 },
      colors: ['#9c4b36', '#efaf77', '#FB923C', '#2563EB']
    });
    onSuccess(signedUser, savedState);
  };

  return (
    <div className="signin-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Sign in and cloud sync">
      <div className="signin-modal-card shadow-plush" onClick={(e) => e.stopPropagation()}>
        {/* Visual Hero Header */}
        <div className="signin-hero-banner">
          <button
            type="button"
            className="signin-close-btn"
            onClick={onClose}
            aria-label={isThai ? 'ปิดหน้าต่าง' : 'Close'}
          >
            <X size={16} />
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    border: '2px solid rgba(239, 175, 119, 0.7)',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: 'rgba(239, 175, 119, 0.2)',
                    border: '2px solid rgba(239, 175, 119, 0.6)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 20,
                    fontWeight: 800,
                    color: '#efaf77'
                  }}
                >
                  {(user.name || user.email).charAt(0).toUpperCase()}
                </div>
              )}
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 700, color: '#efaf77', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  <CheckCircle2 size={13} />
                  {isThai ? 'ซิงค์ Cloud ทำงานอยู่' : 'Cloud Sync Active'}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF', marginTop: 2, lineHeight: 1.25 }}>
                  {user.name}
                </h3>
                <div style={{ fontSize: 12.5, color: '#CBD5E1', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.email}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Animated Mobile <-> Cloud <-> Laptop Sync Visual */}
              <div className="sync-bridge-visual" aria-hidden="true">
                <div className="sync-node">
                  <Smartphone size={18} />
                  <span>{isThai ? 'มือถือ' : 'Mobile'}</span>
                </div>
                <div className="sync-pulse-line">
                  <span className="sync-dot" style={{ animationDelay: '0ms' }} />
                  <span className="sync-dot" style={{ animationDelay: '180ms' }} />
                  <span className="sync-dot" style={{ animationDelay: '360ms' }} />
                </div>
                <div className="sync-node sync-node-cloud">
                  <Cloud size={20} />
                </div>
                <div className="sync-pulse-line">
                  <span className="sync-dot" style={{ animationDelay: '120ms' }} />
                  <span className="sync-dot" style={{ animationDelay: '300ms' }} />
                  <span className="sync-dot" style={{ animationDelay: '480ms' }} />
                </div>
                <div className="sync-node">
                  <Laptop size={18} />
                  <span>{isThai ? 'คอมพ์' : 'Desktop'}</span>
                </div>
              </div>

              {/* Mascot + Encouraging Headline */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <StudyOwlMascot
                  mood={reason === 'milestone' ? 'celebrate' : 'hero'}
                  size={56}
                  interactive={false}
                  isThai={isThai}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 18.5, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.28 }}>
                    {headingText}
                  </h3>
                  <p style={{ fontSize: 12.8, color: '#CBD5E1', marginTop: 4, lineHeight: 1.5 }}>
                    {subtitleText}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="signin-modal-body">
          {user ? (
            <>
              {/* Synced Stats Summary */}
              <div className="signin-stats-strip">
                <div className="signin-stat-pill">
                  <Target size={14} color="var(--teal)" />
                  <div>
                    <strong className="mono">{state.targetScore}+</strong>
                    <span>{isThai ? 'เป้าหมาย' : 'Target'}</span>
                  </div>
                </div>
                <div className="signin-stat-pill">
                  <BookOpen size={14} color="var(--blue)" />
                  <div>
                    <strong className="mono">{lessonsDone}</strong>
                    <span>{isThai ? 'บทเรียน' : 'Lessons'}</span>
                  </div>
                </div>
                <div className="signin-stat-pill">
                  <Flame size={14} color="var(--coral)" />
                  <div>
                    <strong className="mono">{solvedCount} / {mocksDone}</strong>
                    <span>{isThai ? 'โจทย์ / สอบสั้น' : 'Drills / mocks'}</span>
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>
                {isThai
                  ? 'ทุกบทเรียนที่เรียนจบ สมุดข้อผิด แฟลชการ์ด และคะแนน Mini mocks ของคุณถูกบันทึกบน Cloudflare Cloud อัตโนมัติเรียบร้อยแล้ว'
                  : 'Every completed lesson, review item, recall card, and Mini mock score is automatically backed up to Cloudflare Cloud.'}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={onManualSync} disabled={syncStatus === 'syncing'}>
                    <RefreshCw size={14} className={syncStatus === 'syncing' ? 'spin-icon' : ''} />
                    {syncStatus === 'syncing' ? (isThai ? 'กำลังซิงค์...' : 'Syncing...') : (isThai ? 'ซิงค์ตอนนี้' : 'Sync Now')}
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onSignOut}>
                    <LogOut size={14} /> {isThai ? 'ออกจากระบบ' : 'Sign Out'}
                  </button>
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
                  {isThai ? 'เรียนต่อเลย' : 'Keep Studying'}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Live Progress Snapshot Ready to Protect */}
              <div className="signin-stats-strip">
                <div className="signin-stat-pill">
                  <Target size={14} color="var(--teal)" />
                  <div>
                    <strong className="mono">{state.targetScore}+</strong>
                    <span>{isThai ? 'เป้าของคุณ' : 'Your Goal'}</span>
                  </div>
                </div>
                <div className="signin-stat-pill">
                  <BookOpen size={14} color="var(--blue)" />
                  <div>
                    <strong className="mono">{lessonsDone} {isThai ? 'บท' : 'Done'}</strong>
                    <span>{isThai ? 'บทเรียนภาพ' : 'Lessons'}</span>
                  </div>
                </div>
                <div className="signin-stat-pill">
                  <Flame size={14} color="var(--coral)" />
                  <div>
                    <strong className="mono">{new Set(state.missionHistory?.map(m => m.day)).size}d • {solvedCount}</strong>
                    <span>{isThai ? 'วันทำภารกิจและโจทย์' : 'Mission days & Qs'}</span>
                  </div>
                </div>
              </div>

              {/* 3 Scannable Clean Benefits */}
              <div className="signin-perks-grid">
                <div className="signin-perk-item">
                  <Smartphone size={14} color="var(--teal)" />
                  <span>{isThai ? 'เรียนต่อได้ทุกอุปกรณ์' : 'Phone ↔ Laptop sync'}</span>
                </div>
                <div className="signin-perk-item">
                  <Sparkles size={14} color="var(--blue)" />
                  <span>{isThai ? 'เก็บ XP & สมุดข้อผิด' : 'Keep XP & review history'}</span>
                </div>
                <div className="signin-perk-item">
                  <ShieldCheck size={14} color="var(--success)" />
                  <span>{isThai ? 'ฟรี 100% ปลอดภัย' : 'Free & private'}</span>
                </div>
              </div>

              {/* Clean Hero Google Sign-In + Collapsible Gmail/PIN */}
              <GoogleSignInPanel
                isThai={isThai}
                onSuccess={handleAuthSuccess}
                onContinueGuest={onClose}
              />

              {/* Ultra-Subtle Collapsible Guest Sync Code (hidden unless needed) */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                <button
                  type="button"
                  className="auth-alt-toggle"
                  style={{ fontSize: 12 }}
                  onClick={() => setShowSyncCode((v) => !v)}
                  aria-expanded={showSyncCode}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <KeyRound size={12} />
                    {isThai
                      ? `มีรหัสซิงค์ชั่วคราว? (${state.syncCode})`
                      : `Transfer with Guest Sync Code? (${state.syncCode})`}
                  </span>
                  <ChevronDown
                    size={13}
                    style={{
                      transform: showSyncCode ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>

                {showSyncCode && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 8, animation: 'fadeSlideUp 0.2s var(--ease-spring)' }}>
                    <input
                      type="text"
                      className="input mono"
                      placeholder="GMAT-XXXXXX"
                      value={importCode}
                      onChange={(e) => setImportCode(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        if (importCode.trim()) onPullCode(importCode.trim().toUpperCase());
                      }}
                    >
                      {isThai ? 'โหลด' : 'Load'}
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
