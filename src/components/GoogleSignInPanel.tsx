import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Cloud,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import type { UserState } from '../types/gmat';

export interface SignedInUser {
  sub: string;
  email: string;
  name: string;
  picture?: string;
  provider: 'google' | 'gmail_pin';
}

interface GoogleSignInPanelProps {
  isThai: boolean;
  onSuccess: (user: SignedInUser, savedState: UserState | null) => void;
  onContinueGuest?: () => void;
  showGuestFooter?: boolean;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (cfg: {
            client_id: string;
            ux_mode?: 'popup' | 'redirect';
            callback: (resp: { credential: string }) => void;
          }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export const GoogleSignInPanel: React.FC<GoogleSignInPanelProps> = ({
  isThai,
  onSuccess,
  onContinueGuest,
  showGuestFooter = true
}) => {
  const [googleClientId, setGoogleClientId] = useState<string | null>(null);
  const [configLoaded, setConfigLoaded] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const googleBtnRef = useRef<HTMLDivElement>(null);
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  useEffect(() => {
    let active = true;
    fetch('/api/auth/config', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { googleClientId?: string | null }) => {
        if (!active) return;
        if (d.googleClientId) {
          setGoogleClientId(d.googleClientId);
        } else {
          setShowEmailForm(true);
        }
        setConfigLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setShowEmailForm(true);
        setConfigLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!googleClientId || !googleBtnRef.current) return;

    const initGis = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        ux_mode: 'popup',
        callback: async (resp: { credential: string }) => {
          setLoading(true);
          setError(null);
          try {
            const r = await fetch('/api/auth/google', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ credential: resp.credential })
            });
            const data = (await r.json()) as {
              ok?: boolean;
              user?: SignedInUser;
              savedState?: UserState | null;
              error?: string;
            };
            if (r.ok && data.user) {
              onSuccessRef.current(data.user, data.savedState ?? null);
            } else {
              setError(data.error || 'Google Sign-In failed');
            }
          } catch {
            setError('Could not verify Google Sign-In');
          } finally {
            setLoading(false);
          }
        }
      });
      const containerWidth = googleBtnRef.current.parentElement?.clientWidth ?? 316;
      const btnWidth = Math.min(340, Math.max(240, containerWidth - 16));
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: btnWidth,
        text: 'continue_with',
        shape: 'pill'
      });
    };

    if (window.google?.accounts?.id) {
      initGis();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existingScript) {
      existingScript.addEventListener('load', initGis, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGis;
    document.head.appendChild(script);
  }, [googleClientId]);

  const handleGmailPinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const r = await fetch('/api/auth/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, pin })
      });
      const data = (await r.json()) as {
        ok?: boolean;
        user?: SignedInUser;
        savedState?: UserState | null;
        error?: string;
      };
      if (r.ok && data.user) {
        onSuccess(data.user, data.savedState ?? null);
      } else {
        setError(data.error || 'Sign-in failed');
      }
    } catch {
      setError('Connection error—please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left' }}>
      {/* Framed 1-Click Google Hero Card */}
      {!configLoaded ? (
        <div
          style={{
            height: 82,
            borderRadius: 16,
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            color: 'var(--muted)'
          }}
        >
          {isThai ? 'กำลังเตรียมปุ่มเข้าสู่ระบบ Google...' : 'Preparing Google Sign-In...'}
        </div>
      ) : googleClientId ? (
        <div className="google-hero-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontSize: 11.5, fontWeight: 800, color: 'var(--teal-ink)', letterSpacing: 0.3, textTransform: 'uppercase' }}>
            <Sparkles size={12} color="var(--teal)" />
            <span>{isThai ? 'แนะนำ • คลิกเดียวเสร็จ ไม่ต้องจำรหัสผ่าน' : 'Recommended • 1-Tap Instant Cloud Sync'}</span>
          </div>
          <div
            ref={googleBtnRef}
            style={{ minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}
          />
          {loading && (
            <div style={{ fontSize: 12.5, color: 'var(--teal-ink)', fontWeight: 600, textAlign: 'center' }}>
              {isThai ? 'กำลังยืนยันบัญชีและซิงค์ข้อมูล...' : 'Verifying Google account & syncing...'}
            </div>
          )}
        </div>
      ) : (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 12,
            background: 'var(--teal-soft)',
            color: 'var(--teal-ink)',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontWeight: 600
          }}
        >
          <Cloud size={16} style={{ flexShrink: 0 }} />
          <span>
            {isThai
              ? 'ซิงค์ผ่าน Cloudflare Cloud อัตโนมัติระหว่างมือถือและคอมพิวเตอร์ด้วย Gmail + PIN 4–6 หลัก'
              : 'Instant Cloudflare Cloud Sync across phone & computer using your Gmail + personal 4–6 digit PIN.'}
          </span>
        </div>
      )}

      {error && (
        <div style={{ padding: '8px 12px', borderRadius: 10, background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: 13, fontWeight: 600 }}>
          {error}
        </div>
      )}

      {/* Collapsible Secondary Auth Option (keeps UI crisp & uncluttered) */}
      {googleClientId && (
        <button
          type="button"
          className="auth-alt-toggle"
          onClick={() => setShowEmailForm((v) => !v)}
          aria-expanded={showEmailForm}
        >
          <span>{isThai ? 'หรือใช้อีเมล Gmail + รหัส PIN แทน' : 'Or sign in with Gmail + PIN instead'}</span>
          <ChevronDown
            size={14}
            style={{
              transform: showEmailForm ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease'
            }}
          />
        </button>
      )}

      {/* Gmail + PIN Form (collapsed by default when Google OAuth is active) */}
      {showEmailForm && (
        <form
          onSubmit={handleGmailPinSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: 13,
            borderRadius: 14,
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            animation: 'fadeSlideUp 0.22s var(--ease-spring)'
          }}
        >
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
              <Mail size={13} color="var(--teal)" /> {isThai ? 'อีเมล Gmail ของคุณ' : 'Your Gmail Address'}
            </label>
            <input
              type="email"
              required
              className="input"
              placeholder="you@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
              <Lock size={13} color="var(--teal)" /> {isThai ? 'ตั้งรหัส PIN ส่วนตัว (4–6 หลัก)' : 'Personal 4–6 Digit PIN'}
            </label>
            <input
              type="password"
              inputMode="numeric"
              pattern="\d{4,6}"
              maxLength={6}
              required
              className="input mono"
              placeholder="••••••"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-sm" disabled={loading} style={{ width: '100%' }}>
            <ShieldCheck size={15} />
            {loading
              ? isThai ? 'กำลังเชื่อมต่อ Cloud...' : 'Connecting Cloud Sync...'
              : isThai ? 'เข้าสู่ระบบด้วย Gmail + PIN' : 'Sign In with Gmail + PIN'}
          </button>
        </form>
      )}

      {showGuestFooter && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12, color: 'var(--muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <CheckCircle2 size={13} color="var(--success)" />
            {isThai ? 'ปลอดภัย • ไม่มีการส่งสแปม • ใช้ฟรี' : 'Private • Zero spam • Always free'}
          </span>
          {onContinueGuest && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onContinueGuest}>
              {isThai ? 'ไว้ทีหลัง' : 'Maybe later'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
