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

export interface VideoSlideHero {
  id: string;
  kind: 'hero';
  durationSec: number;
  eyebrow: string;
  headline: string;
  subline: string;
  metrics: { label: string; value: string; note: string }[];
}

export interface VideoSlideDiagram {
  id: string;
  kind: 'diagram';
  durationSec: number;
  eyebrow: string;
  headline: string;
  nodes: { step: string; title: string; detail: string }[];
  callout: string;
}

export interface VideoSlideComparison {
  id: string;
  kind: 'comparison';
  durationSec: number;
  eyebrow: string;
  headline: string;
  leftTitle: string;
  rightTitle: string;
  rows: { label: string; left: string; right: string }[];
}

export interface VideoSlideChart {
  id: string;
  kind: 'chart';
  durationSec: number;
  eyebrow: string;
  headline: string;
  series: { label: string; acad: number; gt: number; listen: number }[];
  footnote: string;
}

export interface VideoSlideWorkedExample {
  id: string;
  kind: 'worked_example';
  durationSec: number;
  eyebrow: string;
  headline: string;
  prompt: string;
  statement: string;
  highlightWords: string[];
  steps: string[];
  answerReveal: string;
}

export interface VideoSlideRoadmap {
  id: string;
  kind: 'roadmap';
  durationSec: number;
  eyebrow: string;
  headline: string;
  milestones: { phase: string; title: string; detail: string }[];
}

export type TeachingVideoSlide =
  | VideoSlideHero
  | VideoSlideDiagram
  | VideoSlideComparison
  | VideoSlideChart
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
};

/**
 * Matches the live EloFocus GMAT overview video brand language:
 * Warm ivory outer canvas (#fbf6f2) + deep espresso focal blocks (#36201c)
 * + terracotta (#9c4b36) + warm gold (#efaf77) accents.
 */
const BRAND = {
  canvas: '#fbf6f2',
  canvasSoft: '#f4ebe3',
  espresso: '#36201c',
  espressoDeep: '#261512',
  terracotta: '#9c4b36',
  terracottaSoft: '#f3e1d8',
  gold: '#efaf77',
  ink: '#2b1915',
  inkSoft: '#63483e',
  ivory: '#fbf6f2',
  ivoryMuted: '#e2cfc2',
  borderLight: 'rgba(133, 62, 48, 0.18)',
  borderDark: 'rgba(239, 175, 119, 0.3)',
  sage: '#2d6a4f'
};

function renderInlineHighlighted(text: string, words: string[], intensity: number): React.ReactNode {
  if (!words.length) return text;
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(re);
  return parts.map((part, idx) => {
    const isHit = words.includes(part);
    if (!isHit) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <span
        key={idx}
        style={{
          background: `rgba(239, 175, 119, ${0.18 + 0.24 * intensity})`,
          color: '#ffffff',
          padding: '2px 10px',
          borderRadius: 8,
          borderBottom: `3px solid ${BRAND.gold}`,
          fontWeight: 800
        }}
      >
        {part}
      </span>
    );
  });
}

function SlideShell({
  eyebrow,
  headline,
  slideIdx,
  totalSlides,
  children
}: {
  eyebrow: string;
  headline: string;
  slideIdx: number;
  totalSlides: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Clean spring entrance with NO dip-to-black exit fade so transitions stay crisp
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 135 } });

  return (
    <AbsoluteFill
      style={{
        padding: '104px 86px 56px',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        opacity: interpolate(enter, [0, 1], [0.25, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: BRAND.terracotta,
              textTransform: 'uppercase'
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
              border: `1px solid ${BRAND.borderLight}`
            }}
          >
            {slideIdx + 1} / {totalSlides}
          </span>
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 50,
            fontWeight: 800,
            lineHeight: 1.18,
            color: BRAND.ink,
            letterSpacing: -0.9
          }}
        >
          {headline}
        </h1>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 4, paddingBottom: 14 }}>
        {children}
      </div>
    </AbsoluteFill>
  );
}

function HeroSlide({ slide, targetBadge }: { slide: VideoSlideHero; targetBadge: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          padding: '28px 34px',
          borderRadius: 24,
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
            fontSize: 44,
            fontWeight: 900,
            color: '#fff',
            flexShrink: 0
          }}
        >
          {targetBadge}
        </div>
        <p style={{ margin: 0, fontSize: 28, lineHeight: 1.45, color: BRAND.ivory }}>
          {slide.subline}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }}>
        {slide.metrics.map((m, idx) => {
          const sp = spring({ frame: Math.max(0, frame - 14 - idx * 24), fps, config: { damping: 15, stiffness: 120 } });
          return (
            <div
              key={m.label}
              style={{
                padding: '28px 26px',
                borderRadius: 22,
                background: BRAND.espresso,
                border: `1.5px solid ${BRAND.borderDark}`,
                opacity: sp,
                transform: `translateY(${interpolate(sp, [0, 1], [22, 0])}px)`
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.gold, textTransform: 'uppercase', letterSpacing: 1 }}>
                {m.label}
              </div>
              <div style={{ fontSize: 42, fontWeight: 900, color: '#ffffff', margin: '12px 0 8px' }}>
                {m.value}
              </div>
              <div style={{ fontSize: 22, color: BRAND.ivoryMuted, lineHeight: 1.35 }}>{m.note}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DiagramSlide({ slide }: { slide: VideoSlideDiagram }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const calloutSp = spring({ frame: Math.max(0, frame - 180), fps, config: { damping: 16, stiffness: 110 } });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 44px 1fr 44px 1fr', alignItems: 'center', gap: 8 }}>
        {slide.nodes.map((node, idx) => {
          const sp = spring({ frame: Math.max(0, frame - 12 - idx * 50), fps, config: { damping: 15, stiffness: 115 } });
          return (
            <React.Fragment key={node.step}>
              <div
                style={{
                  padding: '32px 28px',
                  borderRadius: 24,
                  background: BRAND.espresso,
                  border: `1.5px solid ${BRAND.borderDark}`,
                  minHeight: 330,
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
                    marginBottom: 18
                  }}
                >
                  {node.step}
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#ffffff', marginBottom: 12 }}>
                  {node.title}
                </div>
                <div style={{ fontSize: 23, color: BRAND.ivoryMuted, lineHeight: 1.48 }}>{node.detail}</div>
              </div>
              {idx < slide.nodes.length - 1 && (
                <svg viewBox="0 0 44 44" width="44" height="44" style={{ opacity: sp }}>
                  <path d="M 6 22 L 34 22 M 25 12 L 36 22 L 25 32" fill="none" stroke={BRAND.terracotta} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        style={{
          padding: '24px 32px',
          borderRadius: 20,
          background: BRAND.terracottaSoft,
          border: `2px solid ${BRAND.terracotta}`,
          fontSize: 26,
          fontWeight: 800,
          color: BRAND.ink,
          opacity: calloutSp,
          transform: `scale(${0.97 + 0.03 * calloutSp})`
        }}
      >
        {slide.callout}
      </div>
    </div>
  );
}

function ComparisonSlide({ slide }: { slide: VideoSlideComparison }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '0.82fr 1fr 1fr', gap: 18 }}>
        <div />
        <div style={{ padding: '16px 24px', borderRadius: 16, background: BRAND.terracotta, color: '#fff', fontSize: 24, fontWeight: 800 }}>
          {slide.leftTitle}
        </div>
        <div style={{ padding: '16px 24px', borderRadius: 16, background: BRAND.espresso, color: BRAND.gold, fontSize: 24, fontWeight: 800 }}>
          {slide.rightTitle}
        </div>
      </div>

      {slide.rows.map((row, idx) => {
        const sp = spring({ frame: Math.max(0, frame - 16 - idx * 55), fps, config: { damping: 16, stiffness: 115 } });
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
            <div style={{ padding: '22px 24px', borderRadius: 16, background: BRAND.terracottaSoft, border: `1px solid ${BRAND.borderLight}`, fontSize: 23, fontWeight: 800, color: BRAND.ink }}>
              {row.label}
            </div>
            <div style={{ padding: '22px 24px', borderRadius: 16, background: BRAND.espresso, fontSize: 23, color: '#ffffff', lineHeight: 1.4 }}>
              {row.left}
            </div>
            <div style={{ padding: '22px 24px', borderRadius: 16, background: '#472c25', fontSize: 23, color: BRAND.ivory, lineHeight: 1.4 }}>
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
  // Exact linear Band 5.0 -> 9.0 plot geometry: 4 band units across PLOT_HEIGHT = 280px (70px per 1.0 band)
  const PLOT_HEIGHT = 280;
  const MIN_BAND = 5.0;
  const MAX_BAND = 9.0;
  const yTicks = [9.0, 8.0, 7.0, 6.0, 5.0];
  const barPx = (band: number, sp: number) =>
    Math.max(4, Math.round(((Math.min(MAX_BAND, Math.max(MIN_BAND, band)) - MIN_BAND) / (MAX_BAND - MIN_BAND)) * PLOT_HEIGHT * sp));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', gap: 32, fontSize: 22, fontWeight: 800, color: BRAND.ink }}>
        <span>
          <span style={{ display: 'inline-block', width: 20, height: 20, borderRadius: 6, background: BRAND.gold, border: `1px solid ${BRAND.terracotta}`, marginRight: 10, verticalAlign: '-3px' }} />
          {isTh ? 'Academic Reading & Listening' : 'Academic Reading & Listening'}
        </span>
        <span>
          <span style={{ display: 'inline-block', width: 20, height: 20, borderRadius: 6, background: BRAND.terracotta, marginRight: 10, verticalAlign: '-3px' }} />
          {isTh ? 'General Training Reading (เกณฑ์สูงกว่า)' : 'General Training Reading (Stricter curve)'}
        </span>
      </div>

      <div
        style={{
          padding: '44px 36px 26px',
          borderRadius: 24,
          background: BRAND.espresso,
          color: BRAND.ivory
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '104px 1fr', gap: 16 }}>
          {/* Y-Axis Band Scale 5.0 - 9.0 pinned to exact same PLOT_HEIGHT baseline */}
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
                  Band {tick.toFixed(1)}
                </span>
              );
            })}
          </div>

          {/* Shared Plot Area with aligned horizontal gridlines + bars anchored at Band 5.0 bottom */}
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

            <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: PLOT_HEIGHT, alignItems: 'end', paddingLeft: 18 }}>
              {slide.series.map((pt, idx) => {
                const sp = spring({ frame: Math.max(0, frame - 20 - idx * 50), fps, config: { damping: 14, stiffness: 95 } });
                const acadH = barPx(pt.acad, sp);
                const gtH = barPx(pt.gt, sp);
                return (
                  <div key={pt.label} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 18, height: PLOT_HEIGHT }}>
                    <div style={{ position: 'relative', width: 64, height: acadH, borderRadius: '10px 10px 0 0', background: BRAND.gold }}>
                      <span style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', paddingBottom: 6, fontSize: 23, fontWeight: 900, color: BRAND.gold, whiteSpace: 'nowrap' }}>
                        {pt.acad.toFixed(1)}
                      </span>
                    </div>
                    <div style={{ position: 'relative', width: 64, height: gtH, borderRadius: '10px 10px 0 0', background: BRAND.terracotta, border: `1.5px solid ${BRAND.gold}`, borderBottom: 0 }}>
                      <span style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', paddingBottom: 6, fontSize: 23, fontWeight: 900, color: '#ffffff', whiteSpace: 'nowrap' }}>
                        {pt.gt.toFixed(1)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* X-Axis Labels aligned below the plot area */}
          <div />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', paddingLeft: 18, paddingTop: 12 }}>
            {slide.series.map((pt) => (
              <div key={pt.label} style={{ textAlign: 'center', fontSize: 23, fontWeight: 800, color: '#ffffff' }}>
                {pt.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p style={{ margin: 0, fontSize: 22, fontWeight: 600, color: BRAND.inkSoft, lineHeight: 1.45 }}>{slide.footnote}</p>
    </div>
  );
}

function WorkedExampleSlide({ slide }: { slide: VideoSlideWorkedExample }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const highlightIntensity = spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 16, stiffness: 115 } });
  const answerSp = spring({ frame: Math.max(0, frame - (65 + slide.steps.length * 75)), fps, config: { damping: 14, stiffness: 115 } });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ padding: '28px 34px', borderRadius: 22, background: BRAND.espresso, color: '#ffffff' }}>
        <p style={{ margin: 0, fontSize: 27, lineHeight: 1.52 }}>
          {renderInlineHighlighted(slide.prompt, slide.highlightWords, highlightIntensity)}
        </p>
        <p style={{ margin: '16px 0 0', fontSize: 27, fontWeight: 700, color: BRAND.gold, lineHeight: 1.48 }}>
          {renderInlineHighlighted(slide.statement, slide.highlightWords, highlightIntensity)}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(2, slide.steps.length)}, 1fr)`, gap: 20 }}>
        {slide.steps.map((st, idx) => {
          const sp = spring({ frame: Math.max(0, frame - (60 + idx * 75)), fps, config: { damping: 15, stiffness: 115 } });
          return (
            <div
              key={st}
              style={{
                padding: '24px 28px',
                borderRadius: 18,
                background: BRAND.canvasSoft,
                border: `1.5px solid ${BRAND.borderLight}`,
                fontSize: 24,
                fontWeight: 600,
                color: BRAND.ink,
                lineHeight: 1.5,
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
          padding: '24px 32px',
          borderRadius: 20,
          background: BRAND.sage,
          color: '#ffffff',
          fontSize: 30,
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

function RoadmapSlide({ slide }: { slide: VideoSlideRoadmap }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
      {slide.milestones.map((m, idx) => {
        const sp = spring({ frame: Math.max(0, frame - 16 - idx * 60), fps, config: { damping: 15, stiffness: 115 } });
        return (
          <div
            key={m.phase}
            style={{
              padding: '30px 32px',
              borderRadius: 22,
              background: BRAND.espresso,
              border: `1.5px solid ${BRAND.borderDark}`,
              opacity: sp,
              transform: `translateY(${interpolate(sp, [0, 1], [20, 0])}px)`
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.gold, letterSpacing: 1, textTransform: 'uppercase' }}>
              {m.phase}
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: '#ffffff', margin: '8px 0 10px' }}>
              {m.title}
            </div>
            <div style={{ fontSize: 23, color: BRAND.ivoryMuted, lineHeight: 1.45 }}>{m.detail}</div>
          </div>
        );
      })}
    </div>
  );
}

export const LessonVideoComposition: React.FC<LessonVideoTrackProps> = ({
  epNumber,
  lang,
  subtitle,
  targetBadge,
  slides,
  realAudioUrl
}) => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeline = slides.reduce<
    { slide: TeachingVideoSlide; from: number; durationFrames: number }[]
  >((acc, slide) => {
    const prev = acc[acc.length - 1];
    const from = prev ? prev.from + prev.durationFrames : 0;
    const durationFrames = Math.max(fps * 15, Math.round(slide.durationSec * fps));
    return [...acc, { slide, from, durationFrames }];
  }, []);

  const totalFrames = timeline.reduce((sum, item) => sum + item.durationFrames, 0) || 1;
  const globalProgressPct = Math.min(100, (globalFrame / totalFrames) * 100);
  const trackLabel = lang === 'th' ? `IELTS / ${epNumber} · ไทย` : `IELTS / ${epNumber} · EN`;

  return (
    <AbsoluteFill
      style={{
        background: BRAND.canvas,
        fontFamily: "'Plus Jakarta Sans Variable', 'Noto Sans Thai Variable', system-ui, sans-serif",
        color: BRAND.ink
      }}
    >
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
          <img src="/focus-owl.svg" alt="" width={42} height={42} />
          <span style={{ fontSize: 28, fontWeight: 800, color: BRAND.espresso, letterSpacing: -0.6 }}>
            EloFocus
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 21, fontWeight: 800, color: BRAND.terracotta, letterSpacing: 0.4 }}>
            {trackLabel}
          </span>
          {!realAudioUrl && (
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
            eyebrow={slide.eyebrow}
            headline={slide.headline}
            slideIdx={idx}
            totalSlides={slides.length}
          >
            {slide.kind === 'hero' && <HeroSlide slide={slide} targetBadge={targetBadge} />}
            {slide.kind === 'diagram' && <DiagramSlide slide={slide} />}
            {slide.kind === 'comparison' && <ComparisonSlide slide={slide} />}
            {slide.kind === 'chart' && <ChartSlide slide={slide} lang={lang} />}
            {slide.kind === 'worked_example' && <WorkedExampleSlide slide={slide} />}
            {slide.kind === 'roadmap' && <RoadmapSlide slide={slide} />}
          </SlideShell>
        </Sequence>
      ))}

      {/* Global episode progress bar (monotonically advances 0% -> 100% across all slides) */}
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
    </AbsoluteFill>
  );
};
