import { CueSketch, sketchFor } from './CueSketch';
import { IdeaFlow, fitsFlow } from './IdeaFlow';
import { BandAverage } from './BandAverage';
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';

interface TimedSlideBase {
  guide?: { subject: string; question: string; cueSec: number; untilSec: number };
  id: string;
  /** Exact real-audio start timestamp in seconds (from ASR transcript) */
  startSec?: number;
  /** Exact real-audio end timestamp in seconds (from ASR transcript) */
  endSec?: number;
  /** Duration in seconds (endSec - startSec when narration-synced) */
  durationSec: number;
  eyebrow: string;
  headline: string;
  /** Optional real-audio transcript anchor for QA verification */
  narrationCue?: string;
  /** Optional official 2026 factual/numerical precision note ribbon */
  factNote?: string;
  /** Reveal offset in seconds for factNote so it never spoils upcoming beats */
  factNoteOffsetSec?: number;
}

export interface VideoSlideHero extends TimedSlideBase {
  kind: 'hero';
  subline: string;
  badge?: string;
  metrics: { label: string; value: string; note: string }[];
  revealOffsetsSec?: number[];
}

export interface VideoSlideStatement extends TimedSlideBase {
  kind: 'statement';
  lines: string[];
  lineOffsetsSec?: number[];
  tiles?: { label: string; sub?: string; tone?: 'cream' | 'terracotta' | 'sage' }[];
  tileOffsetsSec?: number[];
  takeaway?: string;
  takeawayOffsetSec?: number;
}

export interface VideoSlideDiagram extends TimedSlideBase {
  kind: 'diagram';
  nodes: { step: string; title: string; detail: string }[];
  revealOffsetsSec?: number[];
  callout: string;
  calloutOffsetSec?: number;
}

export interface VideoSlideComparison extends TimedSlideBase {
  barMax?: number;
  kind: 'comparison';
  leftTitle: string;
  rightTitle: string;
  rows: { label: string; left: string; right: string }[];
  revealOffsetsSec?: number[];
}

export interface VideoSlideChart extends TimedSlideBase {
  kind: 'chart';
  series: { label: string; acad: number; gt: number; listen: number }[];
  revealOffsetsSec?: number[];
  legendLeft?: string;
  legendRight?: string;
  yMin?: number;
  yMax?: number;
  yPrefix?: string;
  ySuffix?: string;
  footnote: string;
  footnoteOffsetSec?: number;
}

export interface VideoSlideMathBoard extends TimedSlideBase {
  kind: 'math_board';
  prompt: string;
  items: { badge: string; value: string; note?: string; tone?: 'cream' | 'gold' | 'terracotta' }[];
  itemOffsetsSec?: number[];
  operator?: string;
  result: { label: string; value: string; explanation: string };
  resultOffsetSec?: number;
  resultTone?: 'sage' | 'terracotta';
}

export interface VideoSlideWorkedExample extends TimedSlideBase {
  kind: 'worked_example';
  prompt: string;
  statement: string;
  highlightWords: string[];
  highlightOffsetSec?: number;
  steps: string[];
  stepOffsetsSec?: number[];
  answerReveal: string;
  answerOffsetSec?: number;
}

export interface VideoSlideRoadmap extends TimedSlideBase {
  kind: 'roadmap';
  milestones: { phase: string; title: string; detail: string }[];
  revealOffsetsSec?: number[];
}

export type TeachingVideoSlide =
  | VideoSlideHero
  | VideoSlideStatement
  | VideoSlideDiagram
  | VideoSlideComparison
  | VideoSlideChart
  | VideoSlideMathBoard
  | VideoSlideWorkedExample
  | VideoSlideRoadmap;

export type LessonVideoTrackProps = {
  epNumber: string;
  lang: 'th' | 'en';
  title: string;
  subtitle: string;
  targetBadge: string;
  slides: TeachingVideoSlide[];
  realAudioUrl?: string;
  /** Optional header label override (e.g. "IELTS / ภาพรวม · TH") */
  headerLabel?: string;
  /** When true, omits the React progress bar so FFmpeg draws it smoothly at 24fps across held frames */
  hideProgressBar?: boolean;
  /** Optional clip start offset in seconds for trimmed pilot renders */
  clipStartSec?: number;
  /** Optional total clip duration in seconds */
  clipDurationSec?: number;
};

/**
 * Matches the live EloFocus GMAT overview video brand language:
 * Warm ivory outer canvas (#fbf6f2) + deep espresso focal blocks (#36201c)
 * + terracotta (#9c4b36) + warm butter-cream (#fce9b8) + warm gold (#efaf77) accents.
 */
const BRAND = {
  canvas: '#fbf6f2',
  canvasSoft: '#f4ebe3',
  espresso: '#36201c',
  espressoDeep: '#261512',
  terracotta: '#9c4b36',
  terracottaSoft: '#f3e1d8',
  creamTile: '#fce9b8',
  gold: '#efaf77',
  ink: '#2b1915',
  inkSoft: '#63483e',
  ivory: '#fbf6f2',
  ivoryMuted: '#e2cfc2',
  borderLight: 'rgba(133, 62, 48, 0.18)',
  borderDark: 'rgba(239, 175, 119, 0.3)',
  sage: '#2d6a4f'
};

function offsetToFrame(offsetSec: number | undefined, fallbackFrames: number, fps: number): number {
  if (typeof offsetSec === 'number' && Number.isFinite(offsetSec) && offsetSec >= 0) {
    return Math.round(offsetSec * fps);
  }
  return fallbackFrames;
}

function beatSpring(frame: number, revealFrame: number, fps: number): number {
  if (frame < revealFrame) return 0;
  return spring({
    frame: frame - revealFrame,
    fps,
    config: { damping: 16, stiffness: 125 }
  });
}

function renderInlineHighlighted(text: string, words: string[], intensity: number): React.ReactNode {
  if (!words.length || intensity <= 0.01) return text;
  const sorted = [...words].sort((a, b) => b.length - a.length);
  const patterns = sorted.map((w) => {
    const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const startsLatin = /^[A-Za-z0-9]/.test(w);
    const endsLatin = /[A-Za-z0-9]$/.test(w);
    return `${startsLatin ? '\\b' : ''}${esc}${endsLatin ? '\\b' : ''}`;
  });
  const re = new RegExp(`(${patterns.join('|')})`, 'g');
  const parts = text.split(re);
  return parts.map((part, idx) => {
    const isHit = words.includes(part);
    if (!isHit) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <span
        key={idx}
        style={{
          background: `rgba(252, 233, 184, ${0.22 * intensity})`,
          color: BRAND.creamTile,
          padding: '1px 5px',
          borderRadius: 6,
          borderBottom: `3px solid ${BRAND.gold}`,
          fontWeight: 800
        }}
      >
        {part}
      </span>
    );
  });
}

function OwlBadge() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width={46} height={46} aria-hidden="true">
      <rect width="80" height="80" rx="19" fill="#853E30" />
      <path fill="#fff6e7" d="M17 60V16L31 26Q53 19 58 39L68 45 56 49Q48 68 17 60Z" />
      <path fill="#853e30" d="M23 56Q26 39 42 44Q33 55 23 56Z" />
      <circle cx="46" cy="36" r="5" fill="#46201a" />
      <circle cx="47" cy="35" r="1.6" fill="white" />
    </svg>
  );
}

function SlideShell({
  reading,
  eyebrow,
  headline,
  slideIdx,
  totalSlides,
  lang,
  factNote,
  factNoteOffsetSec,
  guide,
  centeredTitle,
  children
}: {
  reading: string;
  eyebrow: string;
  headline: string;
  slideIdx: number;
  totalSlides: number;
  lang: 'th' | 'en';
  factNote?: string;
  factNoteOffsetSec?: number;
  guide?: TimedSlideBase['guide'];
  centeredTitle?: boolean;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTh = lang === 'th';
  // Clean spring entrance with NO dip-to-black exit fade so transitions stay crisp
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 135 } });
  // During a long setup, show the listening task without disclosing its answer.
  const focus = guide ? beatSpring(frame, Math.round(guide.cueSec * fps), fps) : 0;
  const swap = guide ? Math.min(1, beatSpring(frame, Math.round(guide.untilSec * fps), fps)) : 1;
  const factFrame = offsetToFrame(factNoteOffsetSec, 0, fps);
  const factSp = factNote ? beatSpring(frame, factFrame, fps) : 0;

  return (
    <AbsoluteFill
      style={{
        padding: '92px 86px 86px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        opacity: interpolate(enter, [0, 1], [0.22, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <span
            style={{
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: isTh ? 0 : 1.1,
              color: BRAND.terracotta,
              textTransform: isTh ? 'none' : 'uppercase'
            }}
          >
            {eyebrow}
          </span>
          <span
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: BRAND.terracotta,
              padding: '6px 16px',
              borderRadius: 999,
              background: BRAND.terracottaSoft,
              border: `1px solid ${BRAND.borderLight}`,
              flexShrink: 0
            }}
          >
            {slideIdx + 1} / {totalSlides}
          </span>
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: centeredTitle ? 54 : 48,
            fontWeight: 800,
            lineHeight: 1.2,
            color: BRAND.ink,
            letterSpacing: isTh ? 0 : -0.9,
            textAlign: centeredTitle ? 'center' : 'left'
          }}
        >
          {headline}
        </h1>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 2, paddingBottom: 4 }}>
        {guide && swap < 1 && (
          <div style={{ position: 'absolute', left: 86, right: 86, top: '35%', bottom: '17%', display: 'grid', gridTemplateRows: '1fr 1fr', gap: 24, alignItems: 'center', padding: '50px 84px', background: BRAND.espresso, borderRadius: 32, opacity: 1 - swap, transform: `translateY(${-20 * swap}px)` }}>
            <div style={{ color: BRAND.gold, fontSize: 60, fontWeight: 800, lineHeight: 1.4, alignSelf: 'end' }}>{guide.subject}</div>
            <div style={{ color: BRAND.ivory, borderLeft: '7px solid ' + BRAND.gold, paddingLeft: 32, fontSize: 48, fontWeight: 700, lineHeight: 1.45, alignSelf: 'start', opacity: focus, transform: `translateX(${24 * (1 - focus)}px)` }}>{guide.question}</div>
          </div>
        )}
        <div className={reading ? 'lesson-body '+reading : undefined} style={{opacity:swap}}>{children}</div>
      </div>

      {factNote && (
        <div
          style={{
            padding: '12px 22px',
            borderRadius: 14,
            background: BRAND.terracottaSoft,
            border: `1.5px solid ${BRAND.borderLight}`,
            fontSize: reading ? 50 : /^(Scoring check|Reading check|Tone check|ข้อควรรู้) ·/.test(factNote) ? 35 : 19,
            fontWeight: 700,
            color: BRAND.ink,
            lineHeight: 1.4,
            opacity: factSp,
            transform: `translateY(${interpolate(factSp, [0, 1], [10, 0])}px)`
          }}
        >
          {factNote}
        </div>
      )}
    </AbsoluteFill>
  );
}

function HeroSlide({ slide, targetBadge, lang }: { slide: VideoSlideHero; targetBadge: string; lang: 'th' | 'en' }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTh = lang === 'th';
  const cols = Math.min(4, Math.max(2, slide.metrics.length));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          padding: '28px 36px',
          borderRadius: 26,
          background: `linear-gradient(135deg, ${BRAND.espressoDeep} 0%, ${BRAND.espresso} 100%)`,
          color: BRAND.ivory
        }}
      >
        <div
          style={{
            padding: '16px 32px',
            borderRadius: 18,
            background: BRAND.terracotta,
            border: `2px solid ${BRAND.gold}`,
            fontSize: 40,
            fontWeight: 900,
            color: '#fff',
            flexShrink: 0
          }}
        >
          {slide.badge ?? targetBadge}
        </div>
        <p style={{ margin: 0, fontSize: 28, lineHeight: 1.45, color: BRAND.ivory }}>
          {slide.subline}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 22 }}>
        {slide.metrics.map((m, idx) => {
          const revealFrame = offsetToFrame(slide.revealOffsetsSec?.[idx], 14 + idx * 24, fps);
          const sp = beatSpring(frame, revealFrame, fps);
          return (
            <div
              key={m.label}
              style={{
                padding: '26px 26px',
                borderRadius: 22,
                background: BRAND.espresso,
                border: `1.5px solid ${BRAND.borderDark}`,
                opacity: sp,
                transform: `translateY(${interpolate(sp, [0, 1], [22, 0])}px)`
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.gold, textTransform: isTh ? 'none' : 'uppercase', letterSpacing: isTh ? 0 : 1 }}>
                {m.label}
              </div>
              <div style={{ fontSize: 40, fontWeight: 900, color: '#ffffff', margin: '10px 0 8px' }}>
                {m.value}
              </div>
              <div style={{ fontSize: 22, color: BRAND.ivoryMuted, lineHeight: 1.38 }}>{m.note}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatementSlide({ slide }: { slide: VideoSlideStatement }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const takeawayFrame = offsetToFrame(slide.takeawayOffsetSec, Math.round(fps * 4), fps);
  const takeawaySp = beatSpring(frame, takeawayFrame, fps);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
      <div
        style={{
          width: '100%',
          minHeight: 410,
          padding: '44px 56px',
          borderRadius: 34,
          background: BRAND.espresso,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 30,
          textAlign: 'center',
          boxShadow: '0 22px 48px rgba(38, 21, 18, 0.14)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1460 }}>
          {slide.lines.map((line, idx) => {
            const rf = offsetToFrame(slide.lineOffsetsSec?.[idx], idx * 24, fps);
            const sp = beatSpring(frame, rf, fps);
            const isSecond = idx === 1;
            return (
              <div
                key={`${idx}-${line}`}
                style={{
                  fontSize: slide.lines.length === 1 ? 56 : isSecond ? 50 : 44,
                  fontWeight: 800,
                  lineHeight: 1.32,
                  color: isSecond ? BRAND.creamTile : '#ffffff',
                  opacity: sp,
                  transform: `translateY(${interpolate(sp, [0, 1], [16, 0])}px)`
                }}
              >
                {line}
              </div>
            );
          })}
        </div>

        {slide.tiles && slide.tiles.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${slide.tiles.length}, minmax(0, 380px))`,
              justifyContent: 'center',
              gap: 22,
              width: '100%',
              marginTop: 6
            }}
          >
            {slide.tiles.map((tile, idx) => {
              const rf = offsetToFrame(slide.tileOffsetsSec?.[idx], Math.round(fps * (1.2 + idx * 1.4)), fps);
              const sp = beatSpring(frame, rf, fps);
              const bg =
                tile.tone === 'terracotta'
                  ? BRAND.terracotta
                  : tile.tone === 'sage'
                    ? BRAND.sage
                    : BRAND.creamTile;
              const fg = tile.tone === 'terracotta' || tile.tone === 'sage' ? '#ffffff' : BRAND.ink;
              return (
                <div
                  key={`${tile.label}-${idx}`}
                  style={{
                    borderRadius: 20,
                    background: 'rgba(255, 255, 255, 0.035)',
                    border: '1.5px dashed rgba(239, 175, 119, 0.24)',
                    display: 'flex',
                    alignItems: 'stretch'
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      padding: '22px 26px',
                      borderRadius: 19,
                      background: bg,
                      color: fg,
                      opacity: sp,
                      transform: `translateY(${interpolate(sp, [0, 1], [16, 0])}px) scale(${0.96 + 0.04 * sp})`
                    }}
                  >
                    <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1.2 }}>{tile.label}</div>
                    {tile.sub && (
                      <div style={{ fontSize: 21, fontWeight: 700, marginTop: 8, opacity: 0.9, lineHeight: 1.32 }}>
                        {tile.sub}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {slide.takeaway && (
        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: BRAND.terracotta,
            textAlign: 'center',
            lineHeight: 1.35,
            maxWidth: 1520,
            opacity: takeawaySp,
            transform: `translateY(${interpolate(takeawaySp, [0, 1], [12, 0])}px)`
          }}
        >
          {slide.takeaway}
        </div>
      )}
    </div>
  );
}

function DiagramSlide({ slide }: { slide: VideoSlideDiagram }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const calloutFrame = offsetToFrame(slide.calloutOffsetSec, Math.round(fps * 6), fps);
  const calloutSp = beatSpring(frame, calloutFrame, fps);
  const templateCols = slide.nodes.map((_, i) => (i < slide.nodes.length - 1 ? '1fr 44px' : '1fr')).join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: templateCols, alignItems: 'center', gap: 8 }}>
        {slide.nodes.map((node, idx) => {
          const rf = offsetToFrame(slide.revealOffsetsSec?.[idx], 12 + idx * 50, fps);
          const sp = beatSpring(frame, rf, fps);
          const nextRf =
            idx < slide.nodes.length - 1
              ? offsetToFrame(slide.revealOffsetsSec?.[idx + 1], 12 + (idx + 1) * 50, fps)
              : rf;
          const arrowSp = Math.min(sp, beatSpring(frame, nextRf, fps));
          return (
            <React.Fragment key={node.step}>
              <div
                style={{
                  padding: '28px 26px',
                  borderRadius: 24,
                  background: BRAND.espresso,
                  border: `1.5px solid ${BRAND.borderDark}`,
                  minHeight: 250,
                  display: 'flex',
                  flexDirection: 'column',
                  opacity: sp,
                  transform: `translateY(${interpolate(sp, [0, 1], [24, 0])}px)`
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: BRAND.terracotta,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    fontWeight: 900,
                    marginBottom: 16
                  }}
                >
                  {node.step}
                </div>
                <div style={{ fontSize: 27, fontWeight: 800, color: '#ffffff', marginBottom: 12, lineHeight: 1.25 }}>
                  {node.title}
                </div>
                <div style={{ fontSize: 22, color: BRAND.ivoryMuted, lineHeight: 1.46 }}>{node.detail}</div>
              </div>
              {idx < slide.nodes.length - 1 && (
                <svg viewBox="0 0 44 44" width="44" height="44" style={{ opacity: arrowSp }}>
                  <path d="M 6 22 L 34 22 M 25 12 L 36 22 L 25 32" fill="none" stroke={BRAND.terracotta} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {slide.callout && (
        <div
          style={{
            padding: '22px 30px',
            borderRadius: 20,
            background: BRAND.terracottaSoft,
            border: `2px solid ${BRAND.terracotta}`,
            fontSize: 25,
            fontWeight: 800,
            color: BRAND.ink,
            lineHeight: 1.4,
            opacity: calloutSp,
            transform: `scale(${0.97 + 0.03 * calloutSp})`
          }}
        >
          {slide.callout}
        </div>
      )}
    </div>
  );
}

function ComparisonSlide({ slide }: { slide: VideoSlideComparison }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = slide.barMax;
  if (max) return (
    <div style={{display:'grid',gap:18,background:BRAND.espresso,borderRadius:32,padding:40}}>
      {slide.rows.map(({label,left,right},index)=>{
        const start = offsetToFrame(slide.revealOffsetsSec?.[index],0,fps);
        const progress = Math.min(1,beatSpring(frame,start,fps));
        return <div key={label} style={{display:'grid',gridTemplateColumns:'250px 1fr',alignItems:'center',opacity:progress,color:BRAND.ivory,fontWeight:800,fontSize:38}}>
          <div>{label}</div>
          <div style={{display:'grid',gap:10}}>
            {[left,right].map((value,i)=><div key={i} style={{display:'flex',alignItems:'center',gap:22}}>
              <span style={{width:130,fontSize:32}}>{i ? slide.rightTitle : slide.leftTitle}</span>
              <div style={{width:760,background:'#60433c',borderRadius:9,overflow:'hidden'}}>
                <div style={{height:32,width:(100*Number(value)/max*progress)+'%',background:i?BRAND.gold:BRAND.creamTile}}/>
              </div>
              <span>{value}</span>
            </div>)}
          </div>
        </div>;
      })}
    </div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '0.82fr 1fr 1fr', gap: 18 }}>
        <div />
        <div style={{ padding: '15px 24px', borderRadius: 16, background: BRAND.terracotta, color: '#fff', fontSize: 24, fontWeight: 800 }}>
          {slide.leftTitle}
        </div>
        <div style={{ padding: '15px 24px', borderRadius: 16, background: BRAND.espresso, color: BRAND.gold, fontSize: 24, fontWeight: 800 }}>
          {slide.rightTitle}
        </div>
      </div>

      {slide.rows.map((row, idx) => {
        const rf = offsetToFrame(slide.revealOffsetsSec?.[idx], 16 + idx * 55, fps);
        const sp = beatSpring(frame, rf, fps);
        return (
          <div
            key={row.label}
            style={{
              display: 'grid',
              gridTemplateColumns: '0.82fr 1fr 1fr',
              gap: 18,
              opacity: sp,
              transform: `translateX(${interpolate(sp, [0, 1], [-18, 0])}px)`
            }}
          >
            <div style={{ padding: '20px 24px', borderRadius: 16, background: BRAND.terracottaSoft, border: `1px solid ${BRAND.borderLight}`, fontSize: 23, fontWeight: 800, color: BRAND.ink, lineHeight: 1.35 }}>
              {row.label}
            </div>
            <div style={{ padding: '20px 24px', borderRadius: 16, background: BRAND.espresso, fontSize: 22, color: '#ffffff', lineHeight: 1.4 }}>
              {row.left}
            </div>
            <div style={{ padding: '20px 24px', borderRadius: 16, background: '#472c25', fontSize: 22, color: BRAND.ivory, lineHeight: 1.4 }}>
              {row.right}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ChartSlide({ slide, lang }: { slide: VideoSlideChart; lang: 'th' | 'en' }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTh = lang === 'th';
  const PLOT_HEIGHT = 280;
  const MIN_BAND = slide.yMin ?? 5.0;
  const MAX_BAND = slide.yMax ?? 9.0;
  const step = (MAX_BAND - MIN_BAND) / 4;
  const yTicks = [MAX_BAND, MAX_BAND - step, MAX_BAND - 2 * step, MAX_BAND - 3 * step, MIN_BAND];
  const yPrefix = slide.yPrefix ?? 'Band ';
  const ySuffix = slide.ySuffix ?? '';
  const barPx = (val: number, sp: number) =>
    Math.max(4, Math.round(((Math.min(MAX_BAND, Math.max(MIN_BAND, val)) - MIN_BAND) / (MAX_BAND - MIN_BAND)) * PLOT_HEIGHT * sp));
  const footFrame = offsetToFrame(slide.footnoteOffsetSec, 20, fps);
  const footSp = beatSpring(frame, footFrame, fps);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', gap: 32, fontSize: 22, fontWeight: 800, color: BRAND.ink }}>
        <span>
          <span style={{ display: 'inline-block', width: 20, height: 20, borderRadius: 6, background: BRAND.gold, border: `1px solid ${BRAND.terracotta}`, marginRight: 10, verticalAlign: '-3px' }} />
          {slide.legendLeft ?? 'Academic Reading & Listening'}
        </span>
        <span>
          <span style={{ display: 'inline-block', width: 20, height: 20, borderRadius: 6, background: BRAND.terracotta, marginRight: 10, verticalAlign: '-3px' }} />
          {slide.legendRight ?? (isTh ? 'General Training Reading (เกณฑ์สูงกว่า)' : 'General Training Reading (Stricter curve)')}
        </span>
      </div>

      <div style={{ padding: '44px 36px 26px', borderRadius: 24, background: BRAND.espresso, color: BRAND.ivory }}>
        <div style={{ display: 'grid', gridTemplateColumns: '112px 1fr', gap: 16 }}>
          <div style={{ position: 'relative', height: PLOT_HEIGHT }}>
            {yTicks.map((tick) => {
              const topPct = ((MAX_BAND - tick) / (MAX_BAND - MIN_BAND)) * 100;
              return (
                <span
                  key={tick}
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: `${topPct}%`,
                    transform: 'translateY(-50%)',
                    fontSize: 20,
                    fontWeight: 700,
                    color: BRAND.ivoryMuted,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {yPrefix}{Number.isInteger(tick) && ySuffix ? tick : tick.toFixed(1)}{ySuffix}
                </span>
              );
            })}
          </div>

          <div style={{ position: 'relative', height: PLOT_HEIGHT, borderLeft: `2px solid ${BRAND.borderDark}`, borderBottom: `2px solid ${BRAND.borderDark}` }}>
            {yTicks.slice(0, -1).map((tick) => {
              const topPct = ((MAX_BAND - tick) / (MAX_BAND - MIN_BAND)) * 100;
              return (
                <div
                  key={tick}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: `${topPct}%`,
                    borderTop: '1px dashed rgba(239, 175, 119, 0.22)',
                    pointerEvents: 'none'
                  }}
                />
              );
            })}

            <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: `repeat(${slide.series.length}, 1fr)`, height: PLOT_HEIGHT, alignItems: 'end', paddingLeft: 18 }}>
              {slide.series.map((pt, idx) => {
                const rf = offsetToFrame(slide.revealOffsetsSec?.[idx], 20 + idx * 50, fps);
                const sp = beatSpring(frame, rf, fps);
                const acadH = barPx(pt.acad, sp);
                const gtH = barPx(pt.gt, sp);
                return (
                  <div key={pt.label} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 18, height: PLOT_HEIGHT, opacity: sp > 0.01 ? 1 : 0 }}>
                    <div style={{ position: 'relative', width: 64, height: acadH, borderRadius: '10px 10px 0 0', background: BRAND.gold }}>
                      <span style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', paddingBottom: 6, fontSize: 23, fontWeight: 900, color: BRAND.gold, whiteSpace: 'nowrap' }}>
                        {ySuffix ? `${pt.acad}${ySuffix}` : pt.acad.toFixed(1)}
                      </span>
                    </div>
                    <div style={{ position: 'relative', width: 64, height: gtH, borderRadius: '10px 10px 0 0', background: BRAND.terracotta, border: `1.5px solid ${BRAND.gold}`, borderBottom: 0 }}>
                      <span style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', paddingBottom: 6, fontSize: 23, fontWeight: 900, color: '#ffffff', whiteSpace: 'nowrap' }}>
                        {ySuffix ? `${pt.gt}${ySuffix}` : pt.gt.toFixed(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div />
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${slide.series.length}, 1fr)`, paddingLeft: 18, paddingTop: 12 }}>
            {slide.series.map((pt, idx) => {
              const rf = offsetToFrame(slide.revealOffsetsSec?.[idx], 20 + idx * 50, fps);
              const sp = beatSpring(frame, rf, fps);
              return (
                <div key={pt.label} style={{ textAlign: 'center', fontSize: 23, fontWeight: 800, color: '#ffffff', opacity: sp }}>
                  {pt.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p style={{ margin: 0, fontSize: 22, fontWeight: 600, color: BRAND.inkSoft, lineHeight: 1.45, opacity: footSp }}>
        {slide.footnote}
      </p>
    </div>
  );
}

function MathBoardSlide({ slide, lang }: { slide: VideoSlideMathBoard; lang: 'th' | 'en' }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTh = lang === 'th';
  const resultFrame = offsetToFrame(slide.resultOffsetSec, 40 + slide.items.length * 45, fps);
  const resultSp = beatSpring(frame, resultFrame, fps);
  const resultBg = slide.resultTone === 'terracotta' ? BRAND.terracotta : BRAND.sage;
  const cols = slide.operator
    ? slide.items.map((_, i) => (i < slide.items.length - 1 ? '1fr 48px' : '1fr')).join(' ')
    : `repeat(${Math.max(1, slide.items.length)}, 1fr)`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div
        style={{
          padding: '32px 40px',
          borderRadius: 28,
          background: BRAND.espresso,
          display: 'flex',
          flexDirection: 'column',
          gap: 24
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 800, color: '#ffffff', textAlign: 'center', lineHeight: 1.38 }}>
          {slide.prompt}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: cols, alignItems: 'stretch', gap: 18 }}>
          {slide.items.map((item, idx) => {
            const rf = offsetToFrame(slide.itemOffsetsSec?.[idx], 16 + idx * 40, fps);
            const sp = beatSpring(frame, rf, fps);
            const nextRf =
              idx < slide.items.length - 1
                ? offsetToFrame(slide.itemOffsetsSec?.[idx + 1], 16 + (idx + 1) * 40, fps)
                : rf;
            const opSp = Math.min(sp, beatSpring(frame, nextRf, fps));
            const bg =
              item.tone === 'terracotta'
                ? BRAND.terracotta
                : item.tone === 'gold'
                  ? BRAND.gold
                  : BRAND.creamTile;
            const fg = item.tone === 'terracotta' ? '#ffffff' : BRAND.ink;
            return (
              <React.Fragment key={`${item.badge}-${idx}`}>
                <div
                  style={{
                    position: 'relative',
                    minHeight: 162,
                    borderRadius: 20,
                    background: 'rgba(255, 255, 255, 0.035)',
                    border: '1.5px dashed rgba(239, 175, 119, 0.24)',
                    display: 'flex',
                    alignItems: 'stretch'
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      padding: '22px 24px',
                      borderRadius: 19,
                      background: bg,
                      color: fg,
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      opacity: sp,
                      transform: `translateY(${interpolate(sp, [0, 1], [16, 0])}px)`
                    }}
                  >
                    <div style={{ fontSize: 19, fontWeight: 800, textTransform: isTh ? 'none' : 'uppercase', letterSpacing: isTh ? 0 : 0.8, opacity: 0.85 }}>
                      {item.badge}
                    </div>
                    <div style={{ fontSize: 42, fontWeight: 900, margin: '6px 0 4px', lineHeight: 1.15 }}>{item.value}</div>
                    {item.note && <div style={{ fontSize: 19, fontWeight: 700, opacity: 0.88, lineHeight: 1.3 }}>{item.note}</div>}
                  </div>
                </div>
                {slide.operator && idx < slide.items.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 900, color: BRAND.gold, opacity: opSp }}>
                    {slide.operator}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div
        style={{
          padding: '24px 34px',
          borderRadius: 22,
          background: resultBg,
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          opacity: resultSp,
          transform: `scale(${0.96 + 0.04 * resultSp})`
        }}
      >
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: isTh ? 0 : 1, textTransform: isTh ? 'none' : 'uppercase', color: BRAND.creamTile }}>
            {slide.result.label}
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, marginTop: 6, lineHeight: 1.38 }}>{slide.result.explanation}</div>
        </div>
        <div
          style={{
            padding: '14px 28px',
            borderRadius: 16,
            background: 'rgba(255,255,255,0.16)',
            fontSize: 40,
            fontWeight: 900,
            flexShrink: 0
          }}
        >
          {slide.result.value}
        </div>
      </div>
    </div>
  );
}

function WorkedExampleSlide({ slide }: { slide: VideoSlideWorkedExample }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hlFrame = offsetToFrame(slide.highlightOffsetSec, 28, fps);
  const highlightIntensity = beatSpring(frame, hlFrame, fps);
  const ansFrame = offsetToFrame(slide.answerOffsetSec, 65 + slide.steps.length * 75, fps);
  const answerSp = beatSpring(frame, ansFrame, fps);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ padding: '28px 34px', borderRadius: 22, background: BRAND.espresso, color: '#ffffff' }}>
        <p style={{ margin: 0, fontSize: 27, lineHeight: 1.5 }}>
          {renderInlineHighlighted(slide.prompt, slide.highlightWords, highlightIntensity)}
        </p>
        <p style={{ margin: '16px 0 0', fontSize: 27, fontWeight: 700, color: BRAND.gold, lineHeight: 1.46 }}>
          {renderInlineHighlighted(slide.statement, slide.highlightWords, highlightIntensity)}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(2, slide.steps.length)}, 1fr)`, gap: 20 }}>
        {slide.steps.map((st, idx) => {
          const rf = offsetToFrame(slide.stepOffsetsSec?.[idx], 60 + idx * 75, fps);
          const sp = beatSpring(frame, rf, fps);
          return (
            <div
              key={st}
              style={{
                padding: '22px 26px',
                borderRadius: 18,
                background: BRAND.canvasSoft,
                border: `1.5px solid ${BRAND.borderLight}`,
                fontSize: 24,
                fontWeight: 600,
                color: BRAND.ink,
                lineHeight: 1.48,
                opacity: sp,
                transform: `translateY(${interpolate(sp, [0, 1], [16, 0])}px)`
              }}
            >
              {st}
            </div>
          );
        })}
      </div>

      <div
        style={{
          padding: '22px 32px',
          borderRadius: 20,
          background: BRAND.sage,
          color: '#ffffff',
          fontSize: 29,
          fontWeight: 900,
          opacity: answerSp,
          transform: `scale(${0.95 + 0.05 * answerSp})`
        }}
      >
        {slide.answerReveal}
      </div>
    </div>
  );
}

function RoadmapSlide({ slide, lang }: { slide: VideoSlideRoadmap; lang: 'th' | 'en' }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTh = lang === 'th';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 22 }}>
      {slide.milestones.map((m, idx) => {
        const rf = offsetToFrame(slide.revealOffsetsSec?.[idx], 16 + idx * 60, fps);
        const sp = beatSpring(frame, rf, fps);
        return (
          <div
            key={m.phase}
            style={{
              padding: '28px 30px',
              borderRadius: 22,
              background: BRAND.espresso,
              border: `1.5px solid ${BRAND.borderDark}`,
              opacity: sp,
              transform: `translateY(${interpolate(sp, [0, 1], [20, 0])}px)`
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.gold, letterSpacing: isTh ? 0 : 1, textTransform: isTh ? 'none' : 'uppercase' }}>
              {m.phase}
            </div>
            <div style={{ fontSize: 29, fontWeight: 800, color: '#ffffff', margin: '8px 0 10px' }}>
              {m.title}
            </div>
            <div style={{ fontSize: 22, color: BRAND.ivoryMuted, lineHeight: 1.44 }}>{m.detail}</div>
          </div>
        );
      })}
    </div>
  );
}

export function buildSlideSequences(
  slides: TeachingVideoSlide[],
  fps: number,
  clipStartSec = 0
): { slide: TeachingVideoSlide; from: number; durationFrames: number }[] {
  const hasExplicitTimes = slides.every(
    (s) => typeof s.startSec === 'number' && typeof s.endSec === 'number' && s.endSec > s.startSec
  );

  if (hasExplicitTimes) {
    const out: { slide: TeachingVideoSlide; from: number; durationFrames: number }[] = [];
    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i];
      const relStart = Math.max(0, (slide.startSec as number) - clipStartSec);
      const nextStart =
        i + 1 < slides.length
          ? Math.max(relStart, (slides[i + 1].startSec as number) - clipStartSec)
          : Math.max(relStart, (slide.endSec as number) - clipStartSec);
      const from = Math.round(relStart * fps);
      const endFrame = Math.max(from + 1, Math.round(nextStart * fps));
      out.push({ slide, from, durationFrames: endFrame - from });
    }
    return out;
  }

  return slides.reduce<{ slide: TeachingVideoSlide; from: number; durationFrames: number }[]>(
    (acc, slide) => {
      const prev = acc[acc.length - 1];
      const from = prev ? prev.from + prev.durationFrames : 0;
      const durationFrames = Math.max(fps * 15, Math.round(slide.durationSec * fps));
      return [...acc, { slide, from, durationFrames }];
    },
    []
  );
}

export const LessonVideoComposition: React.FC<LessonVideoTrackProps> = ({
  epNumber,
  lang,
  subtitle,
  targetBadge,
  slides,
  realAudioUrl,
  headerLabel,
  hideProgressBar = false,
  clipStartSec = 0,
  clipDurationSec
}) => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isTh = lang === 'th';
  const timeline = buildSlideSequences(slides, fps, clipStartSec);

  const sequenceEndFrame = timeline.reduce(
    (max, item) => Math.max(max, item.from + item.durationFrames),
    1
  );
  const totalFrames =
    typeof clipDurationSec === 'number' && clipDurationSec > 0
      ? Math.max(1, Math.round(clipDurationSec * fps))
      : sequenceEndFrame;
  const globalProgressPct = Math.min(100, (globalFrame / totalFrames) * 100);
  const trackLabel =
    headerLabel ?? (isTh ? `IELTS  /  ${epNumber}  •  TH` : `IELTS  /  ${epNumber}  •  EN`);

  return (
    <AbsoluteFill
      style={{
        background: BRAND.canvas,
        fontFamily: "'Plus Jakarta Sans Variable', 'Noto Sans Thai Variable', system-ui, sans-serif",
        color: BRAND.ink
      }}
    >
      {trackLabel.includes('IELTS') && <style>{`
        .lesson-body { --read: 43px; --label: 46px; }
        .lesson-body :is([style*="font-size: 19px"],[style*="font-size: 20px"],[style*="font-size: 21px"],[style*="font-size: 22px"],[style*="font-size: 23px"],[style*="font-size: 24px"],[style*="font-size: 25px"],[style*="font-size: 26px"],[style*="font-size: 27px"],[style*="font-size: 28px"],[style*="font-size: 29px"],[style*="font-size: 32px"],[style*="font-size: 36px"]) {
          font-size: var(--read) !important; line-height: 1.27 !important; overflow-wrap: anywhere;
        }
        .lesson-body :is([style*="font-weight: 800"],[style*="font-weight: 900"]) {letter-spacing:0!important}
        .lesson-body.chart { --read: 39px; }
        .lesson-body.chart [style*="width: 64px"] { width: 116px!important }
        .lesson-body.diagram [style*="width: 56px"] {width:fit-content!important;white-space:nowrap;padding:0 15px;min-width:64px}
        .lesson-body.diagram [style*="font-size: 27px"] {font-size:46px!important}
        .lesson-body :is([style*="font-size: 19px"],[style*="font-size: 21px"]) {opacity:1!important}
        .lesson-body :is([style*="padding: 20px"],[style*="padding: 22px"],[style*="padding: 28px"]) { padding: 12px 16px!important }
        .lesson-body.worked_example>div { gap: 12px!important }
      `}</style>}
      {/* Clean single-row brand header matching EloFocus live GMAT video identity */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 86,
          right: 86,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 14,
          borderBottom: `1.5px solid ${BRAND.borderLight}`,
          zIndex: 10
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <OwlBadge />
          <span style={{ fontSize: 30, fontWeight: 800, color: BRAND.espresso, letterSpacing: -0.6 }}>
            EloFocus
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: BRAND.terracotta, letterSpacing: isTh ? 0 : 0.4 }}>
            {trackLabel}
          </span>
          {!realAudioUrl && subtitle && (
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                padding: '5px 14px',
                borderRadius: 999,
                background: BRAND.terracottaSoft,
                color: BRAND.ink,
                border: `1px solid ${BRAND.borderLight}`
              }}
            >
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {realAudioUrl && <Audio src={realAudioUrl} />}

      {timeline.map(({ slide, from, durationFrames }, idx) => (
        <Sequence key={slide.id} from={from} durationInFrames={durationFrames}>
          <SlideShell
            reading={trackLabel.includes("IELTS") ? slide.kind : ""}
            eyebrow={slide.eyebrow}
            headline={slide.headline}
            slideIdx={idx}
            totalSlides={slides.length}
            lang={lang}
            factNote={slide.factNote}
            factNoteOffsetSec={slide.factNoteOffsetSec}
            guide={slide.guide}
            centeredTitle={slide.kind === 'statement'}
          >
            {slide.kind === 'hero' && <HeroSlide slide={slide} targetBadge={targetBadge} lang={lang} />}
            {slide.kind === 'statement' && (trackLabel.includes('IELTS') && !trackLabel.includes('Overview') && sketchFor(slide) ? <CueSketch slide={slide}/> : <StatementSlide slide={slide} />)}
            {slide.kind === 'diagram' && (trackLabel.includes('IELTS') && fitsFlow(slide) ? <IdeaFlow slide={slide}/> : <DiagramSlide slide={slide} />)}
            {slide.kind === 'comparison' && <ComparisonSlide slide={slide} />}
            {slide.kind === 'chart' && <ChartSlide slide={slide} lang={lang} />}
            {slide.kind === 'math_board' && (['en-s37-rounding-725-payoff','th-s39-drill1-math'].includes(slide.id) ? <BandAverage thai={lang==='th'} /> : <MathBoardSlide slide={slide} lang={lang} />)}
            {slide.kind === 'worked_example' && <WorkedExampleSlide slide={slide} />}
            {slide.kind === 'roadmap' && <RoadmapSlide slide={slide} lang={lang} />}
          </SlideShell>
        </Sequence>
      ))}

      {!hideProgressBar && (
        <div
          style={{
            position: 'absolute',
            left: 86,
            right: 86,
            bottom: 24,
            height: 8,
            borderRadius: 999,
            background: BRAND.terracottaSoft,
            overflow: 'hidden'
          }}
        >
          <div style={{ width: `${globalProgressPct}%`, height: '100%', background: BRAND.terracotta }} />
        </div>
      )}
    </AbsoluteFill>
  );
};
