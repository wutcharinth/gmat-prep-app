import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';

export interface OnboardingIntroProps {
  targetScore: number;
  isThai: boolean;
}

const SceneScoreCrest: React.FC<OnboardingIntroProps> = ({ targetScore, isThai }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const scoreProg = interpolate(frame, [6, 38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const easedProg = 1 - Math.pow(1 - scoreProg, 3);
  const animatedScore = Math.round((545 + (targetScore - 545) * easedProg) / 5) * 5;

  const ringScale1 = interpolate(frame, [0, 60], [0.85, 1.25], { extrapolateRight: 'clamp' });
  const ringOp1 = interpolate(frame, [0, 30, 60], [0.55, 0.28, 0.08], { extrapolateRight: 'clamp' });

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - easedProg * 0.88);

  const textY = interpolate(pop, [0, 1], [18, 0]);
  const exitOp = interpolate(frame, [50, 60], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: 16,
        opacity: exitOp
      }}
    >
      <div style={{ position: 'relative', width: 170, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            position: 'absolute',
            width: 168,
            height: 168,
            borderRadius: '50%',
            border: '2px solid #2DD4BF',
            transform: `scale(${ringScale1})`,
            opacity: ringOp1
          }}
        />
        <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${0.85 + 0.15 * pop})`
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', letterSpacing: 1.4 }}>TARGET</span>
          <span style={{ fontSize: 40, fontWeight: 800, color: '#FFFFFF', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.05 }}>
            {animatedScore}+
          </span>
        </div>
      </div>

      <div style={{ textAlign: 'center', transform: `translateY(${textY}px)`, opacity: pop }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', letterSpacing: -0.4 }}>
          {isThai ? 'GMAT Focus Edition 100%' : 'GMAT Focus Edition 100%'}
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#2DD4BF', marginTop: 4 }}>
          {isThai ? '95th–99th Percentile • 2 ชม. 15 นาที • 64 ข้อ' : '95th–99th Percentile • 2h 15m • 64 Questions'}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SceneSectionBars: React.FC<OnboardingIntroProps> = ({ isThai }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOp = interpolate(frame, [50, 60], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bars = [
    { code: 'QR', label: isThai ? 'Quantitative (เลข)' : 'Quantitative Reasoning', target: 85, pct: 0.9, color: '#2DD4BF', meta: '21 Qs • 45m' },
    { code: 'VR', label: isThai ? 'Verbal (อ่าน & ตรรกะ)' : 'Verbal Reasoning', target: 84, pct: 0.87, color: '#60A5FA', meta: '23 Qs • 45m' },
    { code: 'DI', label: isThai ? 'Data Insights (ข้อมูล + Calc)' : 'Data Insights (+ Calc)', target: 83, pct: 0.85, color: '#FB923C', meta: '20 Qs • 45m' }
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        padding: '0 48px',
        gap: 18,
        opacity: exitOp
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#2DD4BF', letterSpacing: 1.2, textTransform: 'uppercase' }}>
          {isThai ? '3 พาร์ทน้ำหนักคะแนนเท่ากัน 1/3' : '3 Equally Weighted Sections'}
        </span>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF', marginTop: 2 }}>
          {isThai ? 'เป้ารายพาร์ทสู่ 675–705+' : 'Section Benchmarks for 675–705+'}
        </div>
      </div>

      {bars.map((b, i) => {
        const sp = spring({ frame: Math.max(0, frame - i * 6), fps, config: { damping: 14, stiffness: 110 } });
        const widthPct = Math.round(b.pct * 100 * sp);
        const val = Math.round(60 + (b.target - 60) * sp);
        return (
          <div key={b.code} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 15, fontWeight: 700, color: '#F8FAFC' }}>
              <span>
                <span style={{ color: b.color, marginRight: 8 }}>{b.code}</span>
                {b.label}
              </span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', color: b.color }}>
                {val}/90 <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>({b.meta})</span>
              </span>
            </div>
            <div style={{ width: '100%', height: 14, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
              <div style={{ width: `${widthPct}%`, height: '100%', borderRadius: 999, background: b.color }} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const SceneHybridToolkit: React.FC<OnboardingIntroProps> = ({ isThai }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { badge: 'TH + EN', title: isThai ? 'สลับภาษา 3 โหมด' : '3-Mode Bilingual UI', color: '#2DD4BF' },
    { badge: 'Mini mocks', title: isThai ? 'สอบจำลอง + แก้ได้ 3 ข้อ' : 'Short drills + 3 edits', color: '#60A5FA' },
    { badge: 'GEMINI', title: isThai ? 'ถ่ายรูปโจทย์ / PDF OCR' : 'Photo & PDF OCR Tutor', color: '#FB923C' },
    { badge: 'VOICE', title: isThai ? 'ฟังสรุปเดินทางไทย-อังกฤษ' : 'Commute Voice Briefings', color: '#F472B6' }
  ];

  return (
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 44px', gap: 16 }}>
      <div style={{ textAlign: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#2DD4BF', letterSpacing: 1.2, textTransform: 'uppercase' }}>
          {isThai ? 'ครบทั้งมือถือและคอมพิวเตอร์' : 'Mobile PWA + Desktop Split-Pane'}
        </span>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF', marginTop: 2 }}>
          {isThai ? 'เครื่องมือครบระดับโลกในแอปเดียว' : 'Your Hybrid 705+ Toolkit'}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {cards.map((c, idx) => {
          const sp = spring({ frame: Math.max(0, frame - idx * 5), fps, config: { damping: 14, stiffness: 130 } });
          return (
            <div
              key={c.badge}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 16,
                padding: '16px 18px',
                transform: `translateY(${interpolate(sp, [0, 1], [20, 0])}px) scale(${0.92 + 0.08 * sp})`,
                opacity: sp
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800, color: c.color, letterSpacing: 1, marginBottom: 4 }}>
                {c.badge}
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>{c.title}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const OnboardingIntro: React.FC<OnboardingIntroProps> = ({ targetScore, isThai }) => {
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(145deg, #091B30 0%, #102F52 55%, #0D3A58 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Noto Sans Thai', sans-serif"
      }}
    >
      <Sequence from={0} durationInFrames={60}>
        <SceneScoreCrest targetScore={targetScore} isThai={isThai} />
      </Sequence>
      <Sequence from={60} durationInFrames={60}>
        <SceneSectionBars targetScore={targetScore} isThai={isThai} />
      </Sequence>
      <Sequence from={120} durationInFrames={60}>
        <SceneHybridToolkit targetScore={targetScore} isThai={isThai} />
      </Sequence>
    </AbsoluteFill>
  );
};
