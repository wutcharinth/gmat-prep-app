import { useEffect, useId, useRef, useState } from 'react';
import { Headphones } from 'lucide-react';
import type { FormEvent } from 'react';
import './ratios-walkthrough.css';

interface RatiosWalkthroughProps {
  lang: 'en' | 'th';
  podcastHref: string;
}

const worked = [
  {
    price: 100,
    en: {
      step: 'Start', title: 'Start with 100 baht',
      detail: 'A shop raises the price by 20%, then offers a 25% discount. Which price do you use for each percentage?',
      note: 'The original price is the base for the first change.',
      label: 'Original price', change: 'Starting base',
    },
    th: {
      step: 'ราคาเดิม', title: 'เริ่มที่ 100 บาท',
      detail: 'ร้านขึ้นราคา 20% แล้วจัดโปรลด 25% ลองคิดทีละรอบว่าแต่ละเปอร์เซ็นต์ใช้ราคาไหนเป็นฐาน',
      note: 'ฐานเริ่มต้นคือราคาเดิม',
      label: 'ราคาเดิม', change: 'ฐานเริ่มต้น',
    },
  },
  {
    price: 120,
    en: {
      step: 'Increase', title: 'Add 20% of the original price',
      detail: '20% of 100 baht is 20 baht. Add that to the original price to get 120 baht.',
      note: '100 + (20% × 100) = 120 baht',
      label: 'After the increase', change: '+20% of ฿100',
    },
    th: {
      step: 'ขึ้นราคา', title: 'ขึ้น 20% จากราคาเดิม',
      detail: 'รอบแรกใช้ 100 บาทเป็นฐาน จึงเพิ่ม 20 บาท ราคาใหม่เป็น 120 บาท',
      note: '100 + (20% × 100) = 120 บาท',
      label: 'หลังขึ้นราคา', change: '+20% จาก ฿100',
    },
  },
  {
    price: 90,
    en: {
      step: 'Discount', title: 'Take 25% off the new price',
      detail: 'The base is now 120 baht. A 25% discount saves 30 baht, leaving 90 baht. That’s 10% below the original price.',
      note: '120 − (25% × 120) = 90 baht',
      label: 'After the discount', change: '−25% of ฿120',
    },
    th: {
      step: 'ลดราคา', title: 'ลด 25% จากราคาใหม่',
      detail: 'รอบนี้ฐานคือ 120 บาท ส่วนลด 25% จึงเท่ากับ 30 บาท ราคาเหลือ 90 บาท หรือลดลง 10% จากราคาเดิม',
      note: '120 − (25% × 120) = 90 บาท',
      label: 'หลังลดราคา', change: '−25% จาก ฿120',
    },
  },
] as const;

const maxPrice = Math.max(...worked.map(row => row.price));
const options = ['180', '198', '200'];

export function RatiosWalkthrough({ lang, podcastHref }: RatiosWalkthroughProps) {
  const th = lang === 'th';
  const steps = [...worked.map(row => row[lang].step), th ? 'ลองทำเอง' : 'Your turn'];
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
    <section lang={lang} className="elo-ratio-walk" aria-labelledby={`${id}-title`}>
      <header className="elo-ratio-walk__header">
        <span className="elo-ratio-walk__kicker">{th ? 'บทเรียนย่อยแบบทีละขั้น' : 'Step-by-step example'}</span>
        <h2 id={`${id}-title`}>{th ? 'เปอร์เซ็นต์เปลี่ยนฐานอย่างไร?' : 'Which price is the base?'}</h2>
        <p>{th ? 'ตามราคาหนึ่งชิ้นจากก่อนขึ้นราคาจนถึงวันลดราคา แล้วลองใช้วิธีเดียวกันกับโจทย์ใหม่' : 'Follow a price increase and a discount, then try the same method on a new problem.'}</p>
      </header>

      <ol className="elo-ratio-walk__progress" aria-label={th ? 'ขั้นของบทเรียน' : 'Walkthrough steps'}>
        {steps.map((label, index) => (
          <li key={label} aria-current={index === step ? 'step' : undefined} data-complete={index < step}>
            <span aria-hidden="true">{index + 1}</span> {label}
          </li>
        ))}
      </ol>

      <div className="elo-ratio-walk__stage">
        <p className="elo-ratio-walk__step-count">{th ? `ขั้นที่ ${step + 1} จาก ${steps.length}` : `Step ${step + 1} of ${steps.length}`}</p>
        <h3 id={`${id}-stage`} tabIndex={-1} ref={sectionHeading}>
          {isPractice ? (th ? 'ลองอีกโจทย์ด้วยตัวเอง' : 'Try it yourself') : worked[step][lang].title}
        </h3>
        {isPractice ? (
          <form className="elo-ratio-walk__practice" onSubmit={submit}>
            <fieldset>
              <legend>{th ? 'สินค้า 200 บาท ขึ้นราคา 10% แล้วลด 10% จากราคาใหม่ เหลือเท่าไร?' : 'An item costs 200 baht. Its price rises by 10%, then drops by 10% of the new price. What is the final price?'}</legend>
              <div className="elo-ratio-walk__options">
                {options.map(value => (
                  <label key={value}>
                    <input
                      type="radio"
                      name={`${id}-amount`}
                      value={value}
                      checked={choice === value}
                      onChange={() => { setChoice(value); setSubmitted(''); }}
                    />
                    <span>{value} {th ? 'บาท' : 'baht'}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className="elo-ratio-walk__button elo-ratio-walk__button--primary" disabled={!choice}>
              {th ? 'ตรวจคำตอบ' : 'Check answer'}
            </button>
            <div className="elo-ratio-walk__feedback" role="status">
              {submitted === '198' ? (
                <p data-feedback="correct"><strong>{th ? 'ถูกต้อง: 198 บาท' : 'Correct! The final price is 198 baht.'}</strong><br />{th ? '200 บาทขึ้นเป็น 220 บาท แล้วลด 22 บาท เพราะ 10% รอบหลังคิดจาก 220 บาท' : 'The price rises to 220 baht. The discount is 10% of 220, so you subtract 22 baht.'}</p>
              ) : submitted ? (
                <p data-feedback="retry"><strong>{th ? 'ยังไม่ใช่ ลองอีกครั้ง' : 'Try again'}</strong><br />{th ? 'ลองหาราคาใหม่หลังขึ้น 10% ก่อน แล้วค่อยใช้ราคาใหม่นั้นเป็นฐานส่วนลด' : 'Find the price after the 10% increase. Use that new price as the base for the discount.'}</p>
              ) : null}
            </div>
          </form>
        ) : (
          <>
            <p className="elo-ratio-walk__explanation">{worked[step][lang].detail}</p>
            <ol className="elo-ratio-walk__prices" aria-label={th ? 'ราคาแต่ละรอบที่เปิดแล้ว' : 'Prices so far'}>
              {worked.slice(0, step + 1).map((row, index) => (
                <li key={row.price} className={index === step ? 'elo-ratio-walk__current-price' : undefined}>
                  <div className="elo-ratio-walk__price-line">
                    <span>{row[lang].label}</span>
                    <strong>฿{row.price}</strong>
                  </div>
                  <div className="elo-ratio-walk__scale" aria-hidden="true">
                    <span style={{ width: `${row.price / maxPrice * 100}%` }} />
                  </div>
                  <small>{row[lang].change}</small>
                </li>
              ))}
            </ol>
            <p className="elo-ratio-walk__note">{worked[step][lang].note}</p>
          </>
        )}
      </div>

      <nav className="elo-ratio-walk__controls" aria-label={th ? 'ควบคุมขั้นตอน' : 'Walkthrough controls'}>
        <button type="button" className="elo-ratio-walk__button" onClick={() => goTo(step - 1)} disabled={step === 0}>
          {th ? 'ย้อนกลับ' : 'Back'}
        </button>
        {!isPractice ? (
          <button type="button" className="elo-ratio-walk__button elo-ratio-walk__button--primary" onClick={() => goTo(step + 1)}>
            {step === worked.length - 1 ? (th ? 'ไปลองทำเอง' : 'Try it yourself') : (th ? 'ถัดไป' : 'Next')}
          </button>
        ) : null}
        <button type="button" className="elo-ratio-walk__restart" onClick={restart}>{th ? 'เริ่มใหม่' : 'Restart'}</button>
      </nav>

      <footer className="elo-ratio-walk__footer">
        <a href={podcastHref}>{th ? 'ฟังพอดแคสต์อัตราส่วนและเปอร์เซ็นต์ฉบับเต็ม' : 'Listen to the full Ratios and Percentages episode'} <Headphones size={16} aria-hidden="true" /></a>
      </footer>
    </section>
  );
}

export default RatiosWalkthrough;
