import React, { useEffect, useState } from 'react';
import { Player } from '@remotion/player';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  Check,
  Clock,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';
import type { LanguageMode, StudyTrack, UserState } from '../types/gmat';
import { OnboardingIntro } from '../remotion/OnboardingIntro';
import { GoogleSignInPanel, type SignedInUser } from './GoogleSignInPanel';
import { StudyOwlMascot } from './StudyOwlMascot';

type PainPoint = 'QUANT' | 'VERBAL' | 'DI' | 'PACING';

interface OnboardingModalProps {
  open: boolean;
  initialTargetScore: number;
  initialLanguageMode: LanguageMode;
  initialStudyTrack: StudyTrack;
  onComplete: (prefs: {
    targetScore: number;
    languageMode: LanguageMode;
    studyTrack: StudyTrack;
    signedInUser?: SignedInUser;
    savedState?: UserState | null;
  }) => void;
  onSkip: () => void;
}

function useAnimatedNumber(target: number, active: boolean, durationMs = 680): number {
  const [val, setVal] = useState(Math.max(545, target - 90));
  useEffect(() => {
    if (!active) return;
    const start = Math.max(545, target - 90);
    const startTs = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - startTs) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round((start + (target - start) * eased) / 5) * 5);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, durationMs]);
  return val;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  open,
  initialTargetScore,
  initialLanguageMode,
  initialStudyTrack,
  onComplete,
  onSkip
}) => {
  const [step, setStep] = useState(0);
  const [targetScore, setTargetScore] = useState(initialTargetScore);
  const [pain, setPain] = useState<PainPoint>('DI');
  const [languageMode, setLanguageMode] = useState<LanguageMode>(initialLanguageMode);
  const [studyTrack, setStudyTrack] = useState<StudyTrack>(initialStudyTrack);

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setTargetScore(initialTargetScore);
    setLanguageMode(initialLanguageMode);
    setStudyTrack(initialStudyTrack);
  }, [open, initialTargetScore, initialLanguageMode, initialStudyTrack]);

  // Celebratory confetti on the "Aha!" personalized blueprint step (Step 3)
  useEffect(() => {
    if (open && step === 3) {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.58 },
        colors: ['#0D9488', '#2DD4BF', '#FB923C', '#2563EB']
      });
    }
  }, [open, step]);

  const animatedTarget = useAnimatedNumber(targetScore, open && step === 3);

  if (!open) return null;

  const isThai = languageMode !== 'EN_EXAM';
  const totalSteps = 5;

  const sectionSum = targetScore >= 705 ? 255 : targetScore >= 685 ? 252 : 246;
  const qTarget = targetScore >= 705 ? 86 : 85;
  const vTarget = targetScore >= 705 ? 85 : 84;
  const dTarget = Math.max(81, sectionSum - qTarget - vTarget);

  const painFeedback: Record<PainPoint, { titleTh: string; titleEn: string; fixTh: string; fixEn: string }> = {
    QUANT: {
      titleTh: 'ปลดล็อกกับดักเลข 705+ ด้วยแผนภาพ & ทางลัด 15 วิ',
      titleEn: 'Crush 705+ Quant traps with visual models & 15-sec shortcuts',
      fixTh: 'ทุกบทมีแผนภาพจำไว คลังสูตรลัด และเปรียบเทียบวิธีเต็ม vs ทางลัด (Smart Numbers / Backsolving)',
      fixEn: 'Every lesson pairs animated diagrams with Formal vs. Fast Shortcut comparisons.'
    },
    VERBAL: {
      titleTh: 'อ่านเร็วขึ้น 2 เท่าโดยไม่ต้องแปลไทยทีละคำ',
      titleEn: 'Read twice as fast with Active Passage Mapping & Pre-Thinking',
      fixTh: 'เริ่มจากโหมดอธิบายไทยช่วยจับโครงสร้าง CR/RC แล้วค่อยไต่สู่โหมดอังกฤษ 100%',
      fixEn: 'Start with Thai-assisted CR/RC structure cues, then graduate cleanly to 100% English.'
    },
    DI: {
      titleTh: 'พิชิต Data Insights ครบทั้ง 5 รูปแบบ (1/3 ของคะแนน!)',
      titleEn: 'Master all 5 Data Insights formats (1/3 of your total score!)',
      fixTh: 'ฝึกตารางกดเรียงได้ กราฟเลือกคำตอบ เอกสารหลายแท็บ และเครื่องคิดเลข DI เหมือนห้องสอบจริง',
      fixEn: 'Train on sortable tables, interactive charts, MSR tabs, and the official DI calculator.'
    },
    PACING: {
      titleTh: 'คุมเวลาอยู่หมัดด้วยกฎ 1 นาที & สิทธิ์แก้ 3 ข้อ/พาร์ท',
      titleEn: 'Lock down pacing with the 1-Min Check & 3-Edit Review',
      fixTh: 'จับเวลาทุกข้อพร้อมแจ้งเตือนสีส้ม/แดง และฝึกตัดใจปักธงใน ชุดสอบสั้น',
      fixEn: 'Live amber/red pacing alerts and authentic 3-edit section review across six mini mock slots.'
    }
  };

  const handleFinish = (signedInUser?: SignedInUser, savedState?: UserState | null) => {
    onComplete({ targetScore, languageMode, studyTrack, signedInUser, savedState });
  };

  return (
    <div className="onboard-backdrop" role="dialog" aria-modal="true" aria-label="EloFocus · GMAT 705+ Onboarding">
      <div className="onboard-card">
        {/* Top Progress Dots & Language/Skip */}
        <div className="onboard-top">
          <div className="onboard-dots" aria-label={`Step ${step + 1} of ${totalSteps}`}>
            {[0, 1, 2, 3, 4].map((idx) => (
              <span
                key={idx}
                className={`onboard-dot ${idx === step ? 'active' : idx < step ? 'done' : ''}`}
              />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setLanguageMode((m) => (m === 'EN_EXAM' ? 'TH_ASSIST' : 'EN_EXAM'))}
            >
              {isThai ? 'EN' : 'ไทย'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onSkip}>
              {isThai ? 'ข้าม' : 'Skip'}
            </button>
          </div>
        </div>

        {/* Animated Step Body */}
        <div key={step} className="onboard-step-anim">
          {/* STEP 0: SPLITBILL-AI STYLE PROBLEM HOOK + REMOTION REEL */}
          {step === 0 && (
            <div className="onboard-center">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'center' }}>
                <StudyOwlMascot mood="hero" size={88} isThai={isThai} />
              </div>

              <span className="eyebrow">EloFocus · GMAT 705+</span>
              <h2 className="onboard-title" style={{ fontSize: 24 }}>
                {isThai ? (
                  <>
                    เตรียมสอบ GMAT ไม่ควรรู้สึกเหมือน{' '}
                    <span className="highlighter">เดาสุ่มในความมืด</span>
                  </>
                ) : (
                  <>
                    Prepping for GMAT 705+ shouldn&apos;t feel like{' '}
                    <span className="highlighter">guessing in the dark</span>.
                  </>
                )}
              </h2>

              <div
                style={{
                  width: '100%',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-plush)',
                  background: '#091B30'
                }}
              >
                <Player
                  component={OnboardingIntro}
                  inputProps={{ targetScore, isThai }}
                  durationInFrames={180}
                  compositionWidth={720}
                  compositionHeight={360}
                  fps={30}
                  autoPlay
                  loop
                  controls={false}
                  style={{ width: '100%', display: 'block', aspectRatio: '2 / 1' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, width: '100%' }}>
                {[
                  { Icon: BookOpen, label: isThai ? 'เรียนเป็นขั้น' : 'Visual steps' },
                  { Icon: Target, label: isThai ? 'ฝึกครบ 8 แบบ' : '8-format drills' },
                  { Icon: Clock, label: isThai ? 'ฝึกจับเวลา' : 'Timed practice' }
                ].map(({ Icon, label }, i) => (
                  <div
                    key={label}
                    className="shadow-plush"
                    style={{
                      borderRadius: 14,
                      border: '1px solid var(--border)',
                      background: 'var(--surface-2)',
                      padding: '10px 8px',
                      textAlign: 'center',
                      animation: `itemStaggerIn 0.35s var(--ease-spring) ${i * 65}ms both`
                    }}
                  >
                    <Icon size={17} color="var(--teal)" style={{ margin: '0 auto 4px' }} />
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-2)' }}>{label}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sheen hover-lift"
                style={{ width: '100%', height: 48, borderRadius: 16, fontSize: 15 }}
                onClick={() => setStep(1)}
              >
                {isThai ? 'เริ่มวางแผน 60 วินาที' : 'Build My 705+ Plan'} <ArrowRight size={17} />
              </button>
            </div>
          )}

          {/* STEP 1: TARGET SCORE CHIP CHOICE (AUTO-ADVANCE LIKE SPLITBILL-AI) */}
          {step === 1 && (
            <div className="onboard-center">
              <StudyOwlMascot mood="peek" size={88} isThai={isThai} />
              <span className="eyebrow">{isThai ? 'ขั้นที่ 1 / 3' : 'Step 1 of 3'}</span>
              <h2 className="onboard-title">
                {isThai ? 'เป้าหมายคะแนน GMAT Focus ของคุณคือเท่าไร?' : 'What is your target GMAT Focus score?'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'แตะเลือกเป้าหมาย ระบบจะคำนวณเป้ารายพาร์ท QR / VR / DI ให้ทันที'
                  : 'Tap your goal—we will calculate your exact QR / VR / DI benchmark.'}
              </p>

              <div className="onboard-choice-stack">
                {[
                  { score: 655, label: '655+ (91st Percentile)', sub: isThai ? 'แข็งแกร่งสำหรับ MBA ชั้นนำทั้งไทยและต่างประเทศ' : 'Strong for Top 25 MBA & International Programs' },
                  { score: 675, label: '675+ (95th Percentile)', sub: isThai ? 'ระดับท็อป 5% — แข่งขันได้สูงใน Top 15 / INSEAD / LBS' : 'Top 5% globally — competitive for Top 15 / INSEAD / LBS' },
                  { score: 695, label: '695+ (98th Percentile)', sub: isThai ? 'ระดับหัวกะทิ — เป้าหมายยอดนิยมสำหรับ M7 & ทุนการศึกษา' : 'Elite tier — strong M7 & merit scholarship range' },
                  { score: 705, label: '705+ (99th Percentile)', sub: isThai ? 'ระดับท็อป 1% ของโลก (เทียบเท่า 750 ระบบเก่า)' : 'Top 1% worldwide (concordant to Classic 750+)' }
                ].map((opt, i) => {
                  const selected = targetScore === opt.score;
                  return (
                    <button
                      key={opt.score}
                      type="button"
                      className={`onboard-select-card pressable ${selected ? 'selected' : ''}`}
                      style={{ animation: `itemStaggerIn 0.3s var(--ease-spring) ${i * 45}ms both` }}
                      onClick={() => {
                        setTargetScore(opt.score);
                        window.setTimeout(() => setStep(2), 240);
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong className="mono">{opt.label}</strong>
                        {selected && <Check size={16} color="var(--teal)" />}
                      </div>
                      <p>{opt.sub}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: BIGGEST BOTTLENECK CHIP CHOICE (AUTO-ADVANCE) */}
          {step === 2 && (
            <div className="onboard-center">
              <StudyOwlMascot mood="thinking" size={88} isThai={isThai} />
              <span className="eyebrow">{isThai ? 'ขั้นที่ 2 / 3' : 'Step 2 of 3'}</span>
              <h2 className="onboard-title">
                {isThai ? 'ส่วนไหนที่รู้สึกว่าท้าทายที่สุดตอนนี้?' : 'Which part slows you down the most?'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'เลือก 1 ข้อที่อยากแก้ก่อน เราจะจัดลำดับบทเรียนและทางลัดให้ตรงจุด'
                  : 'Pick the biggest bottleneck so we can tailor your opening roadmap.'}
              </p>

              <div className="onboard-choice-stack">
                {([
                  { id: 'QUANT' as PainPoint, Icon: Calculator, label: isThai ? 'โจทย์เลขยาก & กับดัก (Quant)' : 'Hard Quant Traps & Formulas', sub: isThai ? 'อยากได้แผนภาพจำไวและทางลัดทำเสร็จใน 60 วิ' : 'Want visual models & 60-sec shortcuts' },
                  { id: 'VERBAL' as PainPoint, Icon: BookOpen, label: isThai ? 'อ่านบทความ & ตรรกะอังกฤษไม่ทัน (Verbal)' : 'Verbal CR Logic & Dense RC Reading', sub: isThai ? 'อยากได้คำอธิบายไทยช่วยปูโครงสร้างก่อนสอบอังกฤษล้วน' : 'Want bilingual structure cues & Negation Test mastery' },
                  { id: 'DI' as PainPoint, Icon: BarChart3, label: isThai ? 'วิเคราะห์ข้อมูล 5 รูปแบบ (Data Insights)' : 'Data Insights (DS, MSR, Tables, Charts)', sub: isThai ? 'อยากฝึกตารางกดเรียง กราฟ และหนีกับดักข้อ C' : 'Want authentic interactive DI widgets & C-trap defense' },
                  { id: 'PACING' as PainPoint, Icon: Clock, label: isThai ? 'บริหารเวลาไม่ทันในห้องสอบ (Pacing)' : 'Timing Pressure & Careless Mistakes', sub: isThai ? 'อยากฝึกกฎ 1 นาที สิทธิ์แก้ 3 ข้อ และ Streaks Method' : 'Want pacing alerts, 3-edit review & Streaks training' }
                ]).map(({ id, Icon, label, sub }, i) => {
                  const selected = pain === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`onboard-select-card pressable ${selected ? 'selected' : ''}`}
                      style={{ display: 'flex', alignItems: 'center', gap: 12, animation: `itemStaggerIn 0.3s var(--ease-spring) ${i * 45}ms both` }}
                      onClick={() => {
                        setPain(id);
                        window.setTimeout(() => setStep(3), 240);
                      }}
                    >
                      <div className="onboard-feat-ico">
                        <Icon size={18} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <strong>{label}</strong>
                        <p>{sub}</p>
                      </div>
                      {selected && <Check size={16} color="var(--teal)" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: "AHA!" SCORE MATH & PERSONALIZED BLUEPRINT REVEAL */}
          {step === 3 && (
            <div className="onboard-center">
              <StudyOwlMascot mood="celebrate" size={92} isThai={isThai} />
              <span className="eyebrow">{isThai ? 'แผนพิชิตคะแนนของคุณ' : 'Your Personalized Blueprint'}</span>
              <h2 className="onboard-title">
                {isThai ? 'สมการคะแนนที่จะพาคุณไปถึงเป้า:' : 'The exact math to hit your goal:'}
              </h2>

              <div
                className="shadow-plush"
                style={{
                  width: '100%',
                  borderRadius: 18,
                  padding: '18px 16px',
                  background: 'linear-gradient(145deg, var(--navy) 0%, var(--navy-2) 100%)',
                  color: '#FFFFFF'
                }}
              >
                <div className="mono tabular" style={{ fontSize: 52, fontWeight: 800, color: '#2DD4BF', lineHeight: 1 }}>
                  {animatedTarget}+
                </div>
                <div style={{ fontSize: 12.5, color: '#CBD5E1', marginTop: 6, fontWeight: 600 }}>
                  {isThai
                    ? `ผลรวม 3 พาร์ท ≈ ${sectionSum}+ (QR ${qTarget} • VR ${vTarget} • DI ${dTarget})`
                    : `Combined 3-Section Sum ≈ ${sectionSum}+ (QR ${qTarget} • VR ${vTarget} • DI ${dTarget})`}
                </div>
              </div>

              <div className="shadow-plush" style={{ width: '100%', padding: '14px 16px', borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', textAlign: 'left' }}>
                <strong style={{ display: 'block', fontSize: 14.2, color: 'var(--teal)', marginBottom: 4 }}>
                  <Sparkles size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                  {isThai ? painFeedback[pain].titleTh : painFeedback[pain].titleEn}
                </strong>
                <p style={{ fontSize: 13.2, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                  {isThai ? painFeedback[pain].fixTh : painFeedback[pain].fixEn}
                </p>
              </div>

              {/* Quick Language + Track Toggles */}
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <div className="seg-tabs" style={{ flex: 1 }}>
                  {(['TH_ASSIST', 'EN_HINT', 'EN_EXAM'] as LanguageMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`seg-tab ${languageMode === m ? 'active' : ''}`}
                      style={{ flex: 1, padding: '6px 8px', fontSize: 12 }}
                      onClick={() => setLanguageMode(m)}
                    >
                      {m === 'TH_ASSIST' ? 'TH+EN' : m === 'EN_HINT' ? 'EN+Hint' : '100% EN'}
                    </button>
                  ))}
                </div>
                <div className="seg-tabs" style={{ flex: 1 }}>
                  <button
                    type="button"
                    className={`seg-tab ${studyTrack === 'FAST_TRACK' ? 'active' : ''}`}
                    style={{ flex: 1, padding: '6px 8px', fontSize: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                    onClick={() => setStudyTrack('FAST_TRACK')}
                  >
                    <Zap size={12} /> 20h Core
                  </button>
                  <button
                    type="button"
                    className={`seg-tab ${studyTrack === 'DEEP_MASTERY' ? 'active' : ''}`}
                    style={{ flex: 1, padding: '6px 8px', fontSize: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                    onClick={() => setStudyTrack('DEEP_MASTERY')}
                  >
                    <Target size={12} /> 3–6 Mo
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sheen hover-lift"
                style={{ width: '100%', height: 48, borderRadius: 16, fontSize: 15 }}
                onClick={() => setStep(4)}
              >
                {isThai ? 'ยอดเยี่ยม! ไปบันทึกความคืบหน้า' : 'Sounds perfect — Save My Progress'} <ArrowRight size={17} />
              </button>
            </div>
          )}

          {/* STEP 4: GOOGLE / GMAIL CLOUD SIGN-IN */}
          {step === 4 && (
            <div className="onboard-center">
              <StudyOwlMascot mood="hero" size={82} isThai={isThai} />
              <span className="eyebrow">{isThai ? 'ขั้นตอนสุดท้าย' : 'Final Step'}</span>
              <h2 className="onboard-title">
                {isThai ? 'เข้าสู่ระบบเพื่อบันทึกความคืบหน้าอัตโนมัติ' : 'Sign In to Save & Sync Your Progress'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'ซิงค์คะแนน บทเรียน สมุดข้อผิด และผลสอบสั้น ระหว่างมือถือกับคอมพิวเตอร์ตลอดเวลา'
                  : 'Keep your lessons, review history, XP, and mini mocks synced automatically across phone & computer.'}
              </p>

              <GoogleSignInPanel
                isThai={isThai}
                onSuccess={(user, savedState) => handleFinish(user, savedState)}
                onContinueGuest={() => handleFinish()}
              />
            </div>
          )}
        </div>

        {/* Footer Back Button (steps 1-4) */}
        {step > 0 && (
          <div className="onboard-footer">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft size={15} /> {isThai ? 'ย้อนกลับ' : 'Back'}
            </button>
            {step === 4 ? (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleFinish()}>
                {isThai ? 'เริ่มใช้งานแบบไม่ล็อกอิน →' : 'Start as Guest →'}
              </button>
            ) : (
              <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>
                {step + 1} / {totalSteps}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
