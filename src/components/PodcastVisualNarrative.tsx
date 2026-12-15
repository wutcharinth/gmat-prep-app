import React from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  Calculator,
  CheckCircle2,
  Clock,
  Layers,
  Mic,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  XCircle
} from 'lucide-react';
import {
  MASTER_OVERVIEW_SCENES,
  type MasterPodcastTurn,
  type MasterSceneId
} from '../data/masterPodcastOverview';

interface PodcastVisualNarrativeProps {
  activeSceneId: MasterSceneId;
  activeTurn: MasterPodcastTurn;
  activeTurnIndex: number;
  totalTurns: number;
  isPlaying: boolean;
  isThai: boolean;
  onSelectScene: (startSec: number) => void;
}

const formatSec = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const PodcastVisualNarrative: React.FC<PodcastVisualNarrativeProps> = ({
  activeSceneId,
  activeTurn,
  activeTurnIndex,
  totalTurns,
  isPlaying,
  isThai,
  onSelectScene
}) => {
  const activeScene =
    MASTER_OVERVIEW_SCENES.find((s) => s.id === activeSceneId) || MASTER_OVERVIEW_SCENES[0];

  const isMale = activeTurn.speaker === 'MaleHost';

  return (
    <div className="story-stage">
      {/* Top 6-Scene Interactive Story Timeline */}
      <div className="story-timeline" role="tablist" aria-label="Podcast visual story chapters">
        {MASTER_OVERVIEW_SCENES.map((scene) => {
          const isCurrent = scene.id === activeSceneId;
          const isPast = scene.index < activeScene.index;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => onSelectScene(scene.startSec)}
              className={`story-scene-pill ${isCurrent ? 'active' : isPast ? 'past' : ''}`}
            >
              <span className="story-scene-num mono">{scene.index}</span>
              <span className="story-scene-label">{isThai ? scene.shortTh : scene.shortEn}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Visual Scene Canvas */}
      <div key={activeSceneId} className="story-canvas story-scene-enter">
        {/* Scene Header Strip */}
        <div className="story-canvas-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
            <span className="story-badge-teal mono">
              SCENE {activeScene.index}/6 • {formatSec(activeScene.startSec)}–{formatSec(activeScene.endSec)}
            </span>
            <span className="story-badge-amber">{activeScene.statBadge}</span>
          </div>

          <div className={`story-speaker-pill ${isMale ? 'coach' : 'pim'}`}>
            <Mic size={11} />
            <span>{isMale ? (isThai ? 'Male Voice (ชาย)' : 'Male Voice') : (isThai ? 'Female Voice (หญิง)' : 'Female Voice')}</span>
            {isPlaying && (
              <span className="eq-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </div>
        </div>

        <h3 className="story-canvas-headline">
          {isThai ? activeScene.headlineTh : activeScene.headlineEn}
        </h3>

        {/* Bespoke Animated Visual Infographic per Scene */}
        <div className="story-graphic-box">
          {activeSceneId === 'evolution' && (
            <div className="story-grid-compare">
              <div className="story-mini-card muted">
                <span className="story-mini-eyebrow">GMAT รุ่นเก่า (Classic)</span>
                <strong className="mono" style={{ fontSize: 20, color: '#94A3B8', textDecoration: 'line-through' }}>
                  3 ชม. 7 น.
                </strong>
                <div className="story-mini-list">
                  <span className="story-strike">
                    <XCircle size={13} color="#F87171" /> AWA (เขียนเรียงความ)
                  </span>
                  <span className="story-strike">
                    <XCircle size={13} color="#F87171" /> Sentence Correction
                  </span>
                </div>
              </div>

              <div className="story-arrow-center" aria-hidden="true">
                <ArrowRight size={20} color="#2DD4BF" />
              </div>

              <div className="story-mini-card highlight">
                <span className="story-mini-eyebrow" style={{ color: '#5EEAD4' }}>GMAT Focus 2026</span>
                <strong className="mono" style={{ fontSize: 22, color: '#FFFFFF' }}>
                  2 ชม. 15 น.
                </strong>
                <div className="story-mini-list">
                  <span>
                    <CheckCircle2 size={13} color="#2DD4BF" /> ตัดเรื่องท่องจำ เหลือ 3 ทักษะธุรกิจ
                  </span>
                  <span>
                    <CheckCircle2 size={13} color="#2DD4BF" /> ใช้จริงสำหรับ Harvard / Wharton / INSEAD
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeSceneId === 'sections' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="story-grid-3">
                {[
                  { code: 'QR', name: 'Quantitative', q: '21 ข้อ', time: '45 น.', note: 'เลข & ตรรกะ (ไม่ใช้ Calc)', color: '#2DD4BF' },
                  { code: 'VR', name: 'Verbal', q: '23 ข้อ', time: '45 น.', note: 'CR + RC (ไร้แกรมมาร์ SC)', color: '#60A5FA' },
                  { code: 'DI', name: 'Data Insights', q: '20 ข้อ', time: '45 น.', note: 'DS • MSR • ตาราง • กราฟ', color: '#FB923C' }
                ].map((sec) => (
                  <div key={sec.code} className="story-pillar" style={{ borderColor: `${sec.color}55` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mono" style={{ fontWeight: 800, fontSize: 12, color: sec.color }}>{sec.code}</span>
                      <span className="mono" style={{ fontSize: 11, color: '#CBD5E1' }}>{sec.time}</span>
                    </div>
                    <strong style={{ fontSize: 18, color: '#FFFFFF', marginTop: 2 }}>{sec.q}</strong>
                    <span style={{ fontSize: 11.5, color: '#CBD5E1' }}>{sec.name}</span>
                    <span style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>{sec.note}</span>
                  </div>
                ))}
              </div>
              <div className="story-footer-strip">
                <span><Layers size={13} color="#2DD4BF" /> เลือกเรียงลำดับพาร์ตเองได้ 6 แบบ</span>
                <span><Clock size={13} color="#FBBF24" /> พักเบรก 10 นาที 1 ครั้ง</span>
              </div>
            </div>
          )}

          {activeSceneId === 'scoring' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Precision 205-805 Scale Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94A3B8', marginBottom: 6 }} className="mono">
                  <span>205</span>
                  <span>565 (Avg)</span>
                  <span style={{ color: '#5EEAD4', fontWeight: 800 }}>675 (Top 5%)</span>
                  <span style={{ color: '#FBBF24', fontWeight: 800 }}>705+ (Top 1%)</span>
                  <span>805</span>
                </div>
                <div className="story-scale-track">
                  <div className="story-scale-fill" style={{ width: '84%' }} />
                  <span className="story-scale-dot" style={{ left: '78%' }} title="675" />
                  <span className="story-scale-dot gold" style={{ left: '84%' }} title="705+" />
                </div>
              </div>

              {/* Equal-Weight 3-Section Split for 695-705+ */}
              <div className="story-grid-3">
                {[
                  { label: 'Quant เป้า', val: '85+', sub: 'สเกล 60–90', pct: 84, color: '#2DD4BF' },
                  { label: 'Verbal เป้า', val: '84+', sub: 'สเกล 60–90', pct: 80, color: '#60A5FA' },
                  { label: 'DI เป้า', val: '82+', sub: 'สเกล 60–90', pct: 74, color: '#FB923C' }
                ].map((b) => (
                  <div key={b.label} className="story-pillar" style={{ borderColor: `${b.color}45` }}>
                    <span style={{ fontSize: 11.5, color: '#CBD5E1' }}>{b.label}</span>
                    <strong className="mono" style={{ fontSize: 20, color: b.color }}>{b.val}</strong>
                    <div style={{ height: 5, borderRadius: 99, background: 'rgba(255,255,255,0.1)', overflow: 'hidden', marginTop: 4 }}>
                      <div style={{ height: '100%', width: `${b.pct}%`, background: b.color, borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 10.5, color: '#94A3B8', marginTop: 2 }}>{b.sub} • น้ำหนักเท่ากัน</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSceneId === 'cat_edit' && (
            <div className="story-grid-2-even">
              {/* SVG Adaptive CAT Curve + Unanswered Cliff */}
              <div className="story-mini-card" style={{ padding: 12 }}>
                <span className="story-mini-eyebrow" style={{ color: '#5EEAD4', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <TrendingUp size={13} /> เส้นทาง CAT ปรับระดับอัตโนมัติ
                </span>
                <svg viewBox="0 0 260 104" width="100%" style={{ marginTop: 4, display: 'block' }} aria-label="CAT adaptive curve">
                  <line x1="16" y1="86" x2="246" y2="86" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                  <line x1="16" y1="24" x2="246" y2="24" stroke="rgba(45,212,191,0.22)" strokeDasharray="3 3" strokeWidth="1" />
                  <text x="195" y="19" fill="#5EEAD4" fontSize="9.5" fontWeight="700">โซน 705+</text>
                  <path
                    d="M 20 72 L 62 56 L 104 42 L 142 48 L 182 28 L 222 22"
                    fill="none"
                    stroke="#2DD4BF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 182 28 L 238 82"
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="2.4"
                    strokeDasharray="4 3"
                    strokeLinecap="round"
                  />
                  <circle cx="222" cy="22" r="4.5" fill="#2DD4BF" />
                  <circle cx="238" cy="82" r="4.5" fill="#F87171" />
                  <text x="160" y="97" fill="#FCA5A5" fontSize="9.5" fontWeight="700">ปล่อยว่าง = ดิ่งแรง!</text>
                </svg>
              </div>

              {/* Bookmark & 3-Edit Shield */}
              <div className="story-mini-card highlight" style={{ padding: 12, justifyContent: 'space-between' }}>
                <span className="story-mini-eyebrow" style={{ color: '#5EEAD4', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <BookmarkCheck size={13} /> Question Review & Edit
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 6 }}>
                  <div className="story-rule-row">
                    <ShieldAlert size={14} color="#FCA5A5" style={{ flexShrink: 0 }} />
                    <span>ห้ามปล่อยข้อว่างเด็ดขาด — ต้องกดเลือกคำตอบทุกข้อ</span>
                  </div>
                  <div className="story-rule-row">
                    <Clock size={14} color="#FBBF24" style={{ flexShrink: 0 }} />
                    <span>ห้ามจมข้อยากเกิน <strong>2.5 นาที</strong> — ปักธงแล้วไปต่อ</span>
                  </div>
                  <div className="story-rule-row">
                    <CheckCircle2 size={14} color="#2DD4BF" style={{ flexShrink: 0 }} />
                    <span>ย้อนกลับมาแก้คำตอบได้สูงสุด <strong>3 ข้อ / พาร์ต</strong></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSceneId === 'data_insights' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="story-grid-2-even">
                <div className="story-mini-card muted" style={{ padding: 11 }}>
                  <span className="story-mini-eyebrow" style={{ color: '#FCA5A5', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <XCircle size={13} /> Quantitative Reasoning
                  </span>
                  <strong style={{ fontSize: 15, color: '#FFFFFF', marginTop: 2 }}>ห้ามใช้เครื่องคิดเลข</strong>
                  <span style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 2 }}>เน้นประมาณค่า เลขสวย และตัดช้อยส์ไว</span>
                </div>
                <div className="story-mini-card highlight" style={{ padding: 11 }}>
                  <span className="story-mini-eyebrow" style={{ color: '#5EEAD4', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calculator size={13} /> Data Insights (DI)
                  </span>
                  <strong style={{ fontSize: 15, color: '#FFFFFF', marginTop: 2 }}>มีเครื่องคิดเลขบนหน้าจอ!</strong>
                  <span style={{ fontSize: 11.5, color: '#CCFBF1', marginTop: 2 }}>กด Sort ตาราง • เช็กหน่วย K/M • ตัด AD/BCE</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  'Data Sufficiency (AD/BCE)',
                  'Multi-Source Reasoning',
                  'Table Analysis (Sort)',
                  'Graphics Interpretation',
                  'Two-Part Analysis'
                ].map((tag) => (
                  <span key={tag} className="story-di-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeSceneId === 'roadmap' && (
            <div className="story-grid-3">
              {[
                {
                  step: 'ขั้น 1',
                  title: 'เรียนบทภาพ 10 บท',
                  desc: 'เข้าใจแก่น ทางลัด 705+ และกับดักหลักก่อนลุยโจทย์',
                  color: '#2DD4BF'
                },
                {
                  step: 'ขั้น 2',
                  title: 'ฝึกจับเวลา + Error Log',
                  desc: 'จดสาเหตุทุกข้อที่พลาด อุดรอยรั่วซ้ำซากให้หมด',
                  color: '#60A5FA'
                },
                {
                  step: 'ขั้น 3',
                  title: 'สอบ CAT 4–6 ชุด + ฟังทวน',
                  desc: 'จำลองเวลาจริง 2 ชม. 15 น. + เปิดพอดแคสต์ทบทวนระหว่างเดินทาง',
                  color: '#FB923C'
                }
              ].map((st) => (
                <div key={st.step} className="story-pillar" style={{ borderColor: `${st.color}55` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: 11.5, fontWeight: 800, color: st.color }}>{st.step}</span>
                    <Target size={14} color={st.color} />
                  </div>
                  <strong style={{ fontSize: 14.5, color: '#FFFFFF', marginTop: 4 }}>{st.title}</strong>
                  <span style={{ fontSize: 11.8, color: '#CBD5E1', lineHeight: 1.45, marginTop: 3 }}>{st.desc}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Synchronized Subtitle / Story Beat Caption */}
        <div className="story-caption-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <Sparkles size={13} color="#2DD4BF" />
            <span className="mono" style={{ fontSize: 11, fontWeight: 800, color: '#5EEAD4' }}>
              {activeTurnIndex + 1}/{totalTurns}
            </span>
          </div>
          <p className="story-caption-text">{activeTurn.keyTakeaway}</p>
        </div>
      </div>
    </div>
  );
};
