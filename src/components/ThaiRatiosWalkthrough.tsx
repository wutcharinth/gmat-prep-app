import { useEffect, useId, useRef, useState } from 'react';
import { Headphones } from 'lucide-react';
import type { FormEvent } from 'react';
import './thai-ratios-walkthrough.css';

interface ThaiRatiosWalkthroughProps {
  /** Override if the host uses a different route to the full episode. */
  podcastHref?: string;
}

const defaultPodcastHref = 'https://elofocus.com/?podcast=qr-ratios-percents';
const steps = ['ราคาเดิม', 'ขึ้นราคา', 'ลดราคา', 'ลองทำเอง'] as const;
const worked = [
  {
    title: 'เริ่มที่ 100 บาท',
    detail: 'ร้านขึ้นราคา 20% แล้วจัดโปรลด 25% ลองคิดทีละรอบว่าแต่ละเปอร์เซ็นต์ใช้ราคาไหนเป็นฐาน',
    note: 'ฐานเริ่มต้นคือราคาเดิม',
  },
  {
    title: 'ขึ้น 20% จากราคาเดิม',
    detail: 'รอบแรกใช้ 100 บาทเป็นฐาน จึงเพิ่ม 20 บาท ราคาใหม่เป็น 120 บาท',
    note: '100 + (20% × 100) = 120 บาท',
  },
  {
    title: 'ลด 25% จากราคาใหม่',
    detail: 'รอบนี้ฐานคือ 120 บาท ส่วนลดจึงเป็น 30 บาท ไม่ใช่ 30% ราคาเหลือ 90 บาท หรือลดลง 10% จากราคาเดิม',
    note: '120 − (25% × 120) = 90 บาท',
  },
] as const;

const prices = [
  { label: 'ราคาเดิม', value: '฿100', change: 'ฐานเริ่มต้น', width: '83.33%' },
  { label: 'หลังขึ้นราคา', value: '฿120', change: '+20% จาก ฿100', width: '100%' },
  { label: 'หลังลดราคา', value: '฿90', change: '−25% จาก ฿120', width: '75%' },
] as const;
const options = [
  { value: '180', label: '180 บาท' },
  { value: '198', label: '198 บาท' },
  { value: '200', label: '200 บาท' },
] as const;

export function ThaiRatiosWalkthrough({ podcastHref = defaultPodcastHref }: ThaiRatiosWalkthroughProps) {
  const id = useId();
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState('');
  const [submitted, setSubmitted] = useState('');
  const sectionHeading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);
  const isPractice = step === steps.length - 1;

  function focusHeading() {
    sectionHeading.current?.focus({ preventScroll: true });
    sectionHeading.current?.scrollIntoView({ block: 'nearest' });
  }

  useEffect(() => {
    if (shouldFocus.current) {
      focusHeading();
      shouldFocus.current = false;
    }
  }, [step]);

  function goTo(next: number) {
    if (next < 0 || next >= steps.length || next === step) return;
    shouldFocus.current = true;
    setStep(next);
  }

  function restart() {
    setChoice('');
    setSubmitted('');
    if (step === 0) focusHeading();
    else goTo(0);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (choice) setSubmitted(choice);
  }

  return (
    <section lang="th" className="elo-ratio-walk" aria-labelledby={`${id}-title`}>
      <header className="elo-ratio-walk__header">
        <span className="elo-ratio-walk__kicker">บทเรียนย่อยแบบทีละขั้น</span>
        <h2 id={`${id}-title`}>เปอร์เซ็นต์เปลี่ยนฐานอย่างไร?</h2>
        <p>ตามราคาหนึ่งชิ้นจากก่อนขึ้นราคาจนถึงวันลดราคา แล้วลองใช้วิธีเดียวกันกับโจทย์ใหม่</p>
      </header>

      <ol className="elo-ratio-walk__progress" aria-label="ขั้นของบทเรียน">
        {steps.map((label, index) => (
          <li key={label} aria-current={index === step ? 'step' : undefined} data-complete={index < step}>
            <span aria-hidden="true">{index + 1}</span> {label}
          </li>
        ))}
      </ol>

      <div className="elo-ratio-walk__stage">
        <p className="elo-ratio-walk__step-count">ขั้นที่ {step + 1} จาก {steps.length}</p>
        <h3 id={`${id}-stage`} tabIndex={-1} ref={sectionHeading}>
          {isPractice ? 'ลองอีกโจทย์ด้วยตัวเอง' : worked[step].title}
        </h3>
        {isPractice ? (
          <form className="elo-ratio-walk__practice" onSubmit={submit}>
            <fieldset>
              <legend>สินค้า 200 บาท ขึ้นราคา 10% แล้วลด 10% จากราคาใหม่ เหลือเท่าไร?</legend>
              <div className="elo-ratio-walk__options">
                {options.map(({ value, label }) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name={`${id}-amount`}
                      value={value}
                      checked={choice === value}
                      onChange={() => { setChoice(value); setSubmitted(''); }}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className="elo-ratio-walk__button elo-ratio-walk__button--primary" disabled={!choice}>
              ตรวจคำตอบ
            </button>
            <div className="elo-ratio-walk__feedback" role="status">
              {submitted === '198' ? (
                <p data-feedback="correct"><strong>ถูกต้อง: 198 บาท</strong><br />200 บาทขึ้นเป็น 220 บาท แล้วลด 22 บาท เพราะ 10% รอบหลังคิดจาก 220 บาท</p>
              ) : submitted ? (
                <p data-feedback="retry"><strong>ยังไม่ใช่ ลองอีกครั้ง</strong><br />ลองหาราคาใหม่หลังขึ้น 10% ก่อน แล้วค่อยใช้ราคาใหม่นั้นเป็นฐานส่วนลด</p>
              ) : null}
            </div>
          </form>
        ) : (
          <>
            <p className="elo-ratio-walk__explanation">{worked[step].detail}</p>
            <ol className="elo-ratio-walk__prices" aria-label="ราคาแต่ละรอบที่เปิดแล้ว">
              {prices.slice(0, step + 1).map(({ label, value, change, width }, index) => (
                <li key={label} className={index === step ? 'elo-ratio-walk__current-price' : undefined}>
                  <div className="elo-ratio-walk__price-line">
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                  <div className="elo-ratio-walk__scale" aria-hidden="true">
                    <span style={{ width }} />
                  </div>
                  <small>{change}</small>
                </li>
              ))}
            </ol>
            <p className="elo-ratio-walk__note">{worked[step].note}</p>
          </>
        )}
      </div>

      <nav className="elo-ratio-walk__controls" aria-label="ควบคุมขั้นตอน">
        <button type="button" className="elo-ratio-walk__button" onClick={() => goTo(step - 1)} disabled={step === 0}>
          ย้อนกลับ
        </button>
        {!isPractice ? (
          <button type="button" className="elo-ratio-walk__button elo-ratio-walk__button--primary" onClick={() => goTo(step + 1)}>
            {step === 2 ? 'ไปลองทำเอง' : 'ถัดไป'}
          </button>
        ) : null}
        <button type="button" className="elo-ratio-walk__restart" onClick={restart}>เริ่มใหม่</button>
      </nav>

      <footer className="elo-ratio-walk__footer">
        <a href={podcastHref}>ฟังพอดแคสต์อัตราส่วนและเปอร์เซ็นต์ฉบับเต็ม <Headphones size={16} aria-hidden="true" /></a>
      </footer>
    </section>
  );
}

export default ThaiRatiosWalkthrough;
