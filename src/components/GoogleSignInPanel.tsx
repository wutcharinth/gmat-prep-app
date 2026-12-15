import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Cloud, Lock, Mail, ShieldCheck } from 'lucide-react';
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
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (cfg: { client_id: string; callback: (resp: { credential: string }) => void }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export const GoogleSignInPanel: React.FC<GoogleSignInPanelProps> = ({
  isThai,
  onSuccess,
  onContinueGuest
}) => {
  const [googleClientId, setGoogleClientId] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const googleBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/config')
      .then((r) => r.json())
      .then((d: { googleClientId?: string | null }) => {
        if (active && d.googleClientId) {
          setGoogleClientId(d.googleClientId);
        }
      })
      .catch(() => {});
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
              onSuccess(data.user, data.savedState ?? null);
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
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 300,
        text: 'signin_with',
        shape: 'pill'
      });
    };

    if (window.google?.accounts?.id) {
      initGis();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGis;
    document.head.appendChild(script);
  }, [googleClientId, onSuccess]);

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
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' }}>
      {/* Official Google Identity Button (renders when GOOGLE_CLIENT_ID is set) */}
      {googleClientId ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div ref={googleBtnRef} />
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>
            {isThai ? 'หรือใช้อีเมล Gmail + รหัส PIN ด้านล่าง' : 'or sign in with Gmail + 6-digit PIN below'}
          </span>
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

      {/* Gmail + PIN Form */}
      <form onSubmit={handleGmailPinSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <label style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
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
          <label style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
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

        {error && (
          <div style={{ padding: '8px 12px', borderRadius: 10, background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: 13, fontWeight: 600 }}>
            {error}
          </div>
        )}

        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
          <ShieldCheck size={16} />
          {loading
            ? isThai ? 'กำลังเชื่อมต่อ Cloud...' : 'Connecting Cloud Sync...'
            : isThai ? 'เข้าสู่ระบบและบันทึกความคืบหน้า' : 'Sign In & Save Progress'}
        </button>
      </form>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12, color: 'var(--muted)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <CheckCircle2 size={13} color="var(--success)" />
          {isThai ? 'เก็บคะแนน Error Log และ CAT Mocks อัตโนมัติ' : 'Auto-saves scores, Error Log & CAT Mocks'}
        </span>
        {onContinueGuest && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={onContinueGuest}>
            {isThai ? 'ใช้งานแบบไม่ล็อกอินก่อน' : 'Continue as Guest'}
          </button>
        )}
      </div>
    </div>
  );
};
