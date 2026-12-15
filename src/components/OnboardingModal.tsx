import React, { useEffect, useState } from 'react';
import { Player } from '@remotion/player';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  Headphones,
  Sparkles,
  Target,
  Timer,
  Zap
} from 'lucide-react';
import type { LanguageMode, StudyTrack, UserState } from '../types/gmat';
import { OnboardingIntro } from '../remotion/OnboardingIntro';
import { GoogleSignInPanel, type SignedInUser } from './GoogleSignInPanel';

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
  const [languageMode, setLanguageMode] = useState<LanguageMode>(initialLanguageMode);
  const [studyTrack, setStudyTrack] = useState<StudyTrack>(initialStudyTrack);

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setTargetScore(initialTargetScore);
    setLanguageMode(initialLanguageMode);
    setStudyTrack(initialStudyTrack);
  }, [open, initialTargetScore, initialLanguageMode, initialStudyTrack]);

  if (!open) return null;

  const isThai = languageMode !== 'EN_EXAM';
  const totalSteps = 5;

  const handleFinish = (signedInUser?: SignedInUser, savedState?: UserState | null) => {
    onComplete({ targetScore, languageMode, studyTrack, signedInUser, savedState });
  };

  return (
    <div className="onboard-backdrop" role="dialog" aria-modal="true" aria-label="GMAT Focus 705+ Onboarding">
      <div className="onboard-card">
        {/* Top Progress & Skip */}
        <div className="onboard-top">
          <div className="onboard-dots" aria-label={`Step ${step + 1} of ${totalSteps}`}>
            {[0, 1, 2, 3, 4].map((idx) => (
              <span
                key={idx}
                className={`onboard-dot ${idx === step ? 'active' : idx < step ? 'done' : ''}`}
              />
            ))}
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onSkip}>
            {isThai ? 'ข้าม' : 'Skip'}
          </button>
        </div>

        {/* Animated Step Body */}
        <div key={step} className="onboard-step-anim">
          {step === 0 && (
            <div className="onboard-center">
              <div
                style={{
                  width: '100%',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-md)',
                  background: '#091B30'
                }}
              >
                <Player
                  component={OnboardingIntro}
                  inputProps={{ targetScore, isThai }}
                  durationInFrames={180}
                  compositionWidth={720}
                  compositionHeight={405}
                  fps={30}
                  autoPlay
                  loop
                  controls={false}
                  style={{ width: '100%', display: 'block', aspectRatio: '16 / 9' }}
                />
              </div>

              <h2 className="onboard-title">
                {isThai ? 'ยินดีต้อนรับสู่ GMAT Focus 705+' : 'Welcome to GMAT Focus 705+'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'เลือกเป้าหมายคะแนน GMAT Focus ของคุณ เพื่อปรับระดับโจทย์และเส้นทาง 4 ขั้นตอนให้เหมาะที่สุด'
                  : 'Pick your target GMAT Focus score so we can calibrate your adaptive drills and 4-phase roadmap.'}
              </p>

              <div className="onboard-pill-grid">
                {[
                  { score: 655, tag: '91st %ile' },
                  { score: 675, tag: '95th %ile' },
                  { score: 695, tag: '98th %ile' },
                  { score: 705, tag: '99th %ile' },
                  { score: 715, tag: '99th+ M7' }
                ].map((opt) => (
                  <button
                    key={opt.score}
                    type="button"
                    className={`onboard-option-pill ${targetScore === opt.score ? 'selected' : ''}`}
                    onClick={() => setTargetScore(opt.score)}
                  >
                    <strong className="mono">{opt.score}+</strong>
                    <span>{opt.tag}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="onboard-center">
              <div className="onboard-icon-badge teal">
                <Globe size={28} />
              </div>
              <h2 className="onboard-title">
                {isThai ? 'เลือกสไตล์ภาษาที่ถนัด' : 'Choose Your Bilingual Study Mode'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'สลับเปลี่ยนได้ตลอดเวลาที่แถบด้านบน — เริ่มจากคำอธิบายไทยแล้วค่อยไต่สู่ภาษาอังกฤษ 100%'
                  : 'Switch anytime from the top bar—start with Thai conceptual clarity and transition to 100% English.'}
              </p>

              <div className="onboard-choice-stack">
                {([
                  {
                    id: 'TH_ASSIST' as LanguageMode,
                    badge: 'TH + EN',
                    title: 'อธิบายภาษาไทย + โจทย์อังกฤษแท้ (แนะนำสำหรับเริ่มต้น)',
                    sub: 'ลดภาระการแปล เข้าใจสูตรลัดและกับดักที่คนไทยมักพลาดได้ไวที่สุด'
                  },
                  {
                    id: 'EN_HINT' as LanguageMode,
                    badge: 'EN + Hint',
                    title: 'English First + On-Demand Thai Hint',
                    sub: 'ฝึกอ่านโจทย์ภาษาอังกฤษก่อน พร้อมปุ่มกดดูคำใบ้ไทยเมื่อสะดุด'
                  },
                  {
                    id: 'EN_EXAM' as LanguageMode,
                    badge: '100% EN',
                    title: '100% Academic English Exam Mode',
                    sub: 'Full test-day immersion for 675–705+ Verbal & DI stamina'
                  }
                ]).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`onboard-select-card ${languageMode === m.id ? 'selected' : ''}`}
                    onClick={() => setLanguageMode(m.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span className="badge badge-teal">{m.badge}</span>
                      {languageMode === m.id && <Check size={16} color="var(--teal)" />}
                    </div>
                    <strong>{m.title}</strong>
                    <p>{m.sub}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="onboard-center">
              <div className="onboard-icon-badge coral">
                <Zap size={28} />
              </div>
              <h2 className="onboard-title">
                {isThai ? 'เลือกแผนการเตรียมสอบของคุณ' : 'Select Your Study Track'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'ปรับเนื้อหาตามเวลาที่คุณมีก่อนวันสอบจริง'
                  : 'Tailor your curriculum depth to match your test timeline.'}
              </p>

              <div className="onboard-choice-stack">
                <button
                  type="button"
                  className={`onboard-select-card ${studyTrack === 'FAST_TRACK' ? 'selected' : ''}`}
                  onClick={() => setStudyTrack('FAST_TRACK')}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span className="badge badge-amber">⚡ 1–2 Months • 20h Core</span>
                    {studyTrack === 'FAST_TRACK' && <Check size={16} color="var(--teal)" />}
                  </div>
                  <strong>{isThai ? 'คอร์สเร่งรัดปูพื้นฐาน & ทางลัด' : 'Fast-Track Foundation (20 Hours)'}</strong>
                  <p>
                    {isThai
                      ? 'เก็บเฉพาะหัวข้อออกสอบบ่อย สูตรลัด กลไกการอ่าน และเทคนิคทำไว'
                      : 'High-yield core math, reading mechanics, formula vault & rapid shortcuts.'}
                  </p>
                </button>

                <button
                  type="button"
                  className={`onboard-select-card ${studyTrack === 'DEEP_MASTERY' ? 'selected' : ''}`}
                  onClick={() => setStudyTrack('DEEP_MASTERY')}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span className="badge badge-teal">🎯 3–6 Months • 15–25h/wk</span>
                    {studyTrack === 'DEEP_MASTERY' && <Check size={16} color="var(--teal)" />}
                  </div>
                  <strong>{isThai ? 'แผนเจาะลึกสู่ 675–705+ (แนะนำ)' : 'Deep 675–705+ Mastery Track (Recommended)'}</strong>
                  <p>
                    {isThai
                      ? 'ครบทุกบท ทุกกรณีพิเศษ พร้อมด่านผ่านบท 80/75/65% และ CAT Mocks 6 ชุด'
                      : 'Full syllabus, mastery gates (80/75/65%), 6 adaptive CAT mocks & deep analytics.'}
                  </p>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="onboard-center">
              <div className="onboard-icon-badge teal">
                <Sparkles size={28} />
              </div>
              <h2 className="onboard-title">
                {isThai ? `พร้อมลุยสู่เป้าหมาย ${targetScore}+ แล้ว!` : `Your ${targetScore}+ Toolkit is Ready!`}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'เครื่องมือระดับโลกทั้งหมดพร้อมใช้งานทันทีทั้งบนมือถือและคอมพิวเตอร์'
                  : 'Everything you need for 95th–99th percentile mastery is unlocked and synced.'}
              </p>

              <div className="onboard-feature-grid">
                {[
                  {
                    icon: Target,
                    title: isThai ? 'โจทย์ครบ 8 รูปแบบ + เครื่องคิดเลข DI' : 'All 8 Formats + DI Calc',
                    sub: isThai ? 'คลังโจทย์ปรับความยาก & สุ่มเลขไม่ซ้ำ' : 'Adaptive + dynamic Quant/DI bank'
                  },
                  {
                    icon: Timer,
                    title: isThai ? 'สอบจำลอง CAT 6 ชุด' : '6 Full CAT Mocks',
                    sub: isThai ? 'เลือกลำดับพาร์ท + แก้ได้ 3 ข้อ/พาร์ท' : '6 section orders + 3-edit review'
                  },
                  {
                    icon: Sparkles,
                    title: isThai ? 'ติวเตอร์ Gemini AI 24 ชม.' : '24/7 Gemini Photo/PDF AI',
                    sub: isThai ? 'ถ่ายรูปโจทย์หรือส่ง PDF เฉลยทันที' : 'Live OCR & 705+ step walkthroughs'
                  },
                  {
                    icon: Headphones,
                    title: isThai ? 'โหมดฟังสรุป & บัตรคำเสียง' : 'Commute Voice Briefings',
                    sub: isThai ? 'ฟังสรุปไทย-อังกฤษได้ระหว่างเดินทาง' : 'Hands-free TH/EN audio study'
                  }
                ].map((f, idx) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.title}
                      className="onboard-feature-item"
                      style={{ animationDelay: `${idx * 75}ms` }}
                    >
                      <div className="onboard-feat-ico">
                        <Icon size={18} />
                      </div>
                      <div>
                        <strong>{f.title}</strong>
                        <span>{f.sub}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="onboard-center">
              <div className="onboard-icon-badge teal">
                <Check size={28} />
              </div>
              <h2 className="onboard-title">
                {isThai ? 'เข้าสู่ระบบเพื่อบันทึกความคืบหน้าอัตโนมัติ' : 'Sign In to Save & Sync Your Progress'}
              </h2>
              <p className="onboard-desc">
                {isThai
                  ? 'ซิงค์คะแนน สมุดจดข้อผิด และผลสอบจำลองระหว่างมือถือกับคอมพิวเตอร์แบบอัตโนมัติ'
                  : 'Keep your projected score, Error Log, and CAT Mocks synced seamlessly across phone & computer.'}
              </p>

              <GoogleSignInPanel
                isThai={isThai}
                onSuccess={(user, savedState) => handleFinish(user, savedState)}
                onContinueGuest={() => handleFinish()}
              />
            </div>
          )}
        </div>

        {/* Footer Nav Buttons */}
        <div className="onboard-footer">
          {step > 0 ? (
            <button type="button" className="btn btn-secondary" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft size={16} /> {isThai ? 'ย้อนกลับ' : 'Back'}
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps - 1 ? (
            <button type="button" className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>
              {step === 3
                ? isThai ? 'ถัดไป: บันทึกความคืบหน้า' : 'Next: Save Progress'
                : isThai ? 'ถัดไป' : 'Next'}{' '}
              <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => handleFinish()}>
              {isThai ? 'เริ่มใช้งานแบบไม่ล็อกอิน →' : 'Start as Guest →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
