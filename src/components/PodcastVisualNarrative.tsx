import React from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  Calculator,
  CheckCircle2,
  Compass,
  Eye,
  GitBranch,
  Grid,
  Map,
  Mic,
  Scale,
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
      {/* Top 7-Scene Interactive Story Timeline */}
      <div className="story-timeline story-timeline-7" role="tablist" aria-label="Podcast visual story chapters">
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
              <span className="story-scene-num mono">
                {scene.index} • {formatSec(scene.startSec)}
              </span>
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
              SCENE {activeScene.index}/{MASTER_OVERVIEW_SCENES.length} • {formatSec(activeScene.startSec)}–{formatSec(activeScene.endSec)}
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

        {/* Bespoke Animated Visual Infographic matching each of the 7 real NotebookLM scenes */}
        <div className="story-graphic-box">
          {activeSceneId === 'evolution' && (
            <div className="story-grid-compare">
              <div className="story-mini-card muted">
                <span className="story-mini-eyebrow">ภาพจำแบบเดิม</span>
                <strong style={{ fontSize: 16, color: '#94A3B8', textDecoration: 'line-through' }}>
                  ท่องสูตร 100 หน้า • คิดเลขถึกทน
                </strong>
                <div className="story-mini-list">
                  <span className="story-strike">
                    <XCircle size={13} color="#F87171" /> กดปุ่มรัวสู้บอสแบบไร้แผน
                  </span>
                  <span className="story-strike">
                    <XCircle size={13} color="#F87171" /> แข่งคิดเลขเร็วทีละขั้น
                  </span>
                </div>
              </div>

              <div className="story-arrow-center" aria-hidden="true">
                <ArrowRight size={20} color="#2DD4BF" />
              </div>

              <div className="story-mini-card highlight">
                <span className="story-mini-eyebrow" style={{ color: '#5EEAD4' }}>GMAT Focus 2026 (205–805)</span>
                <strong style={{ fontSize: 17, color: '#FFFFFF' }}>
                  Executive Decision Making
                </strong>
                <div className="story-mini-list">
                  <span>
                    <CheckCircle2 size={13} color="#2DD4BF" /> เป้า 675–705+ ด้วยโมเดลความคิด
                  </span>
                  <span>
                    <CheckCircle2 size={13} color="#2DD4BF" /> Roadmap 8–12 สัปดาห์ 3 พาร์ต (QR 21 • VR 23 • DI 20)
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeSceneId === 'quant_tricks' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="story-grid-2-even">
                <div className="story-mini-card highlight" style={{ padding: 11 }}>
                  <span className="story-mini-eyebrow" style={{ color: '#5EEAD4', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Eye size={13} /> แว่นเอกซเรย์ DNA ตัวเลข
                  </span>
                  <strong className="mono" style={{ fontSize: 16.5, color: '#FFFFFF', marginTop: 2 }}>
                    180 = 2² × 3² × 5¹
                  </strong>
                  <span className="mono" style={{ fontSize: 12, color: '#5EEAD4', marginTop: 2 }}>
                    (2+1) × (2+1) × (1+1) = 18 ตัวประกอบ!
                  </span>
                  <span style={{ fontSize: 11, color: '#CBD5E1', marginTop: 2 }}>
                    +1 คือทางเลือก &ldquo;ไม่หยิบเลขนั้นเลย (กำลัง 0)&rdquo; • ตัวประกอบคี่ = กำลังสองสมบูรณ์
                  </span>
                </div>

                <div className="story-mini-card" style={{ padding: 11 }}>
                  <span className="story-mini-eyebrow" style={{ color: '#FDBA74', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Target size={13} /> วัฏจักรหลักหน่วย (วนรอบ 4)
                  </span>
                  <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                    {['7¹ → 7', '7² → 9', '7³ → 3', '7⁴ → 1'].map((step, i) => (
                      <span
                        key={step}
                        className="mono"
                        style={{
                          padding: '4px 8px',
                          borderRadius: 8,
                          fontSize: 11.5,
                          fontWeight: 800,
                          background: i === 1 ? 'rgba(45,212,191,0.22)' : 'rgba(255,255,255,0.08)',
                          border: `1px solid ${i === 1 ? '#2DD4BF' : 'rgba(255,255,255,0.14)'}`,
                          color: i === 1 ? '#5EEAD4' : '#E2E8F0'
                        }}
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                  <span style={{ fontSize: 11.5, color: '#CBD5E1', marginTop: 6 }}>
                    หาหลักหน่วยใน 15 วิ: เอาเลขชี้กำลังหาร 4 ดูเศษ!
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeSceneId === 'scoring' && (
            <div className="story-grid-3">
              <div className="story-pillar" style={{ borderColor: '#2DD4BF55' }}>
                <span className="mono" style={{ fontSize: 11, color: '#5EEAD4', fontWeight: 800 }}>TRAP #1 • หลักหน่วย</span>
                <strong className="mono" style={{ fontSize: 16, color: '#FFFFFF', marginTop: 3 }}>7²⁰²⁶ → 9</strong>
                <span style={{ fontSize: 11.2, color: '#CBD5E1', marginTop: 3 }}>
                  2026 ÷ 4 เหลือเศษ 2 → ตกตัวที่ 2 ของลูป [7, 9, 3, 1]
                </span>
              </div>

              <div className="story-pillar" style={{ borderColor: '#60A5FA55' }}>
                <span className="mono" style={{ fontSize: 11, color: '#93C5FD', fontWeight: 800 }}>TRAP #2 • พีชคณิต</span>
                <strong className="mono" style={{ fontSize: 16, color: '#FFFFFF', marginTop: 3 }}>√(x²) = |x|</strong>
                <span style={{ fontSize: 11.2, color: '#CBD5E1', marginTop: 3 }}>
                  และถ้า x² &lt; x แปลว่า x อยู่ในช่วงเศษส่วน 0 &lt; x &lt; 1 เท่านั้น
                </span>
              </div>

              <div className="story-pillar" style={{ borderColor: '#FB923C55' }}>
                <span className="mono" style={{ fontSize: 11, color: '#FDBA74', fontWeight: 800 }}>TRAP #3 • โยโย่ %</span>
                <strong className="mono" style={{ fontSize: 16, color: '#FFFFFF', marginTop: 3 }}>1.2 × 0.8 = 0.96</strong>
                <span style={{ fontSize: 11.2, color: '#CBD5E1', marginTop: 3 }}>
                  100 → +20% (120) → −20% เหลือ 96! ห้ามบวกลบ % ตรงๆ
                </span>
              </div>
            </div>
          )}

          {activeSceneId === 'cat_edit' && (
            <div className="story-grid-2-even">
              {/* Teeter-Totter Alligation Lever Visual */}
              <div className="story-mini-card highlight" style={{ padding: 12 }}>
                <span className="story-mini-eyebrow" style={{ color: '#5EEAD4', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Scale size={13} /> โมเดลคานงัด Teeter-Totter (ไร้สมการ)
                </span>
                <svg viewBox="0 0 260 92" width="100%" style={{ marginTop: 4, display: 'block' }} aria-label="Teeter totter mixture lever">
                  <line x1="28" y1="48" x2="232" y2="48" stroke="#2DD4BF" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="104,50 94,68 114,68" fill="#FBBF24" />
                  <circle cx="28" cy="48" r="6" fill="#60A5FA" />
                  <circle cx="232" cy="48" r="6" fill="#FB923C" />
                  <text x="16" y="34" fill="#93C5FD" fontSize="11" fontWeight="800">30%</text>
                  <text x="90" y="34" fill="#FBBF24" fontSize="11.5" fontWeight="800">50%</text>
                  <text x="210" y="34" fill="#FDBA74" fontSize="11" fontWeight="800">100%</text>
                  <text x="54" y="64" fill="#CBD5E1" fontSize="10" fontWeight="700">ห่าง 20</text>
                  <text x="154" y="64" fill="#CBD5E1" fontSize="10" fontWeight="700">ห่าง 50</text>
                  <text x="48" y="84" fill="#5EEAD4" fontSize="10.5" fontWeight="800">สลับฝั่ง → สัดส่วน 50 : 20 = 5 : 2</text>
                </svg>
              </div>

              {/* CAT + Double-Set Matrix */}
              <div className="story-mini-card" style={{ padding: 12, justifyContent: 'space-between' }}>
                <span className="story-mini-eyebrow" style={{ color: '#FDBA74', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <BookmarkCheck size={13} /> CAT 3-Edit &amp; Double-Set Matrix
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 6 }}>
                  <div className="story-rule-row">
                    <TrendingUp size={14} color="#2DD4BF" style={{ flexShrink: 0 }} />
                    <span><strong>Review &amp; Edit (3 ข้อ):</strong> ตอบรอบแรกให้แม่นก่อน เพราะ CAT ประเมินทันที</span>
                  </div>
                  <div className="story-rule-row">
                    <CheckCircle2 size={14} color="#60A5FA" style={{ flexShrink: 0 }} />
                    <span><strong>At least 1:</strong> ใช้ 1 − P(ไม่เกิดเลย) • จัดกลุ่มให้มัดกาวแล้วคลาย</span>
                  </div>
                  <div className="story-rule-row">
                    <Grid size={14} color="#FBBF24" style={{ flexShrink: 0 }} />
                    <span><strong>Matrix 2×2:</strong> แทนวงกลมเวนน์ แก้โจทย์เซตซ้อนทับเร็วกว่า 3 เท่า</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSceneId === 'verbal_tricks' && (
            <div className="story-grid-3">
              <div className="story-pillar" style={{ borderColor: '#2DD4BF55' }}>
                <span className="mono" style={{ fontSize: 11, color: '#5EEAD4', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <GitBranch size={12} /> NEGATION TEST
                </span>
                <strong style={{ fontSize: 14, color: '#FFFFFF', marginTop: 3 }}>เติมคำว่า &ldquo;ไม่&rdquo; ทดสอบ Assumption</strong>
                <span style={{ fontSize: 11.2, color: '#CBD5E1', marginTop: 3 }}>
                  ถ้าปฏิเสธช้อยส์แล้วข้อสรุปพังทลาย = คำตอบที่ใช่ (ระวัง ปฏิเสธ &ldquo;ทั้งหมด&rdquo; ≠ &ldquo;ไม่มีเลย&rdquo;)
                </span>
              </div>

              <div className="story-pillar" style={{ borderColor: '#60A5FA55' }}>
                <span className="mono" style={{ fontSize: 11, color: '#93C5FD', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Scale size={12} /> VARIANCE TEST
                </span>
                <strong style={{ fontSize: 14, color: '#FFFFFF', marginTop: 3 }}>ทดสอบสองขั้ว ใช่ / ไม่ใช่</strong>
                <span style={{ fontSize: 11.2, color: '#CBD5E1', marginTop: 3 }}>
                  ใช้กับโจทย์ Evaluate: ถ้าตอบสองขั้วแล้วแผนเหวี่ยงสำเร็จ vs พังพินาศ = ช้อยส์ถูก
                </span>
              </div>

              <div className="story-pillar" style={{ borderColor: '#FB923C55' }}>
                <span className="mono" style={{ fontSize: 11, color: '#FDBA74', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Map size={12} /> RC 5-WORD MAP
                </span>
                <strong style={{ fontSize: 14, color: '#FFFFFF', marginTop: 3 }}>ย่อหน้าละ 5 คำ + Pivot Words</strong>
                <span style={{ fontSize: 11.2, color: '#CBD5E1', marginTop: 3 }}>
                  อ่านแบบ Google Maps จับตา However / Yet — 80% ของคำถามออกตรงจุดเปลี่ยนทิศ!
                </span>
              </div>
            </div>
          )}

          {activeSceneId === 'data_insights' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="story-grid-2-even">
                <div className="story-mini-card highlight" style={{ padding: 11 }}>
                  <span className="story-mini-eyebrow" style={{ color: '#5EEAD4', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <CheckCircle2 size={13} /> กฎเหล็ก Data Sufficiency
                  </span>
                  <strong style={{ fontSize: 14.5, color: '#FFFFFF', marginTop: 2 }}>
                    Definite NO = เพียงพอ (Sufficient)
                  </strong>
                  <span style={{ fontSize: 11.5, color: '#CCFBF1', marginTop: 2 }}>
                    ล้างข้อมูลเงื่อนไข (1) ทิ้งก่อนเช็ก (2) เพื่อป้องกัน C-Trap • ประมาณค่าแทนกด Calc
                  </span>
                </div>

                <div className="story-mini-card" style={{ padding: 11 }}>
                  <span className="story-mini-eyebrow" style={{ color: '#FDBA74', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <ShieldAlert size={13} /> เทคนิคเขย่าอสมการ FROZEN
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 6 }}>
                    {['F: Fractions', 'R: Repeats', 'O: One', 'Z: Zero', 'E: Extremes', 'N: Negatives'].map((tag) => (
                      <span key={tag} className="story-di-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="story-footer-strip">
                <span><Calculator size={13} color="#2DD4BF" /> DI 20 ข้อมี On-Screen Calc แต่ Top 1% เน้นประมาณค่าไว</span>
              </div>
            </div>
          )}

          {activeSceneId === 'roadmap' && (
            <div className="story-grid-3">
              {[
                {
                  step: 'MSR 45 วิ',
                  title: 'สแกนสารบัญทุกแท็บ',
                  desc: 'ทำดัชนี 3 แท็บก่อนอ่านโจทย์ ลดแพนิก + กด Sort ตารางหามัธยฐานทันที',
                  color: '#2DD4BF'
                },
                {
                  step: 'ถอย 1 ก้าว',
                  title: 'มองเห็นแพทเทิร์นเบื้องหลัง',
                  desc: 'แยก % Change ออกจากมูลค่าจริง และมองโครงสร้างก่อนลงมือคำนวณ',
                  color: '#60A5FA'
                },
                {
                  step: 'EXECUTIVE LENS',
                  title: 'จากผู้รับ → ผู้ควบคุมข้อมูล',
                  desc: 'นำโมเดลการตัดสินใจ 705+ ไปใช้ได้จริงทั้งห้องสอบและการบริหารงาน',
                  color: '#FB923C'
                }
              ].map((st) => (
                <div key={st.step} className="story-pillar" style={{ borderColor: `${st.color}55` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: 11, fontWeight: 800, color: st.color }}>{st.step}</span>
                    <Compass size={14} color={st.color} />
                  </div>
                  <strong style={{ fontSize: 14, color: '#FFFFFF', marginTop: 4 }}>{st.title}</strong>
                  <span style={{ fontSize: 11.5, color: '#CBD5E1', lineHeight: 1.45, marginTop: 3 }}>{st.desc}</span>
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
