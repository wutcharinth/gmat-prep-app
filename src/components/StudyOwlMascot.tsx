import React, { useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

export type MascotMood = 'hero' | 'peek' | 'thinking' | 'celebrate';

interface StudyOwlMascotProps {
  mood?: MascotMood;
  size?: number;
  interactive?: boolean;
  isThai?: boolean;
}

const BOOP_QUOTES_TH = [
  'ค่อยๆ เก็บทีละบท ทำสม่ำเสมอทุกวัน คะแนน 705+ อยู่ไม่ไกล!',
  'เจอโจทย์เลข อย่าลืมลองแทนค่า 0, 1 หรือเลขติดลบเช็กดูด้วยนะ',
  'ข้อ Data Sufficiency ถ้าพิสูจน์ได้ว่า "ไม่ใช่แน่นอน" ก็ถือว่าตอบได้แล้ว!',
  'ข้อไหนติดเกิน 2 นาที ให้เดาแล้วปักธงไว้ก่อน ค่อยกลับมาแก้ทีหลังนะ',
  'กลับมาทบทวนข้อที่เคยตอบผิด ช่วยดันคะแนนขึ้นไวกว่าทำโจทย์ใหม่อย่างเดียว!'
];

const BOOP_QUOTES_EN = [
  'Steady daily practice gets you to 705+!',
  'Always test 0, 1, fractions, and negatives on Quant!',
  'In Data Sufficiency, a definite NO is still sufficient!',
  'Stuck past 2 minutes? Guess, flag it, and move on!',
  'Reviewing missed questions raises scores fastest!'
];

export const StudyOwlMascot: React.FC<StudyOwlMascotProps> = ({
  mood = 'hero',
  size = 96,
  interactive = true,
  isThai = true
}) => {
  const [boopCount, setBoopCount] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
  const [placeBelow, setPlaceBelow] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const handleBoop = () => {
    if (!interactive) return;

    // Measure against sidebar, sticky topbar, and viewport edges so bubble never gets covered
    if (wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect();
      const sidebar = document.querySelector('.sidebar');
      const sidebarRight =
        sidebar && window.getComputedStyle(sidebar).display !== 'none'
          ? sidebar.getBoundingClientRect().right
          : 0;
      const topbar = document.querySelector('.topbar');
      const topbarBottom = topbar ? topbar.getBoundingClientRect().bottom : 0;

      const center = rect.left + rect.width / 2;
      const spaceLeft = center - sidebarRight;
      const spaceRight = window.innerWidth - center;

      if (spaceLeft < 170) {
        setAlign('left');
      } else if (spaceRight < 170) {
        setAlign('right');
      } else {
        setAlign('center');
      }

      setPlaceBelow(rect.top - topbarBottom < 68);
    }

    setBoopCount((c) => c + 1);
    setShowBubble(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setShowBubble(false), 4200);
  };

  const quotes = isThai ? BOOP_QUOTES_TH : BOOP_QUOTES_EN;
  const quote = quotes[boopCount % quotes.length];

  return (
    <div
      ref={wrapRef}
      className={`mascot-wrap mood-${mood} ${interactive ? 'pressable' : ''}`}
      onClick={handleBoop}
      onKeyDown={e => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleBoop();
        }
      }}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label="Elo, the EloFocus owl"
      style={{ width: size, height: size }}
    >
      {showBubble && (
        <div
          className={`mascot-bubble align-${align} ${placeBelow ? 'place-below' : ''}`}
          role="status"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
        >
          <Sparkles size={12} color="#efaf77" style={{ flexShrink: 0 }} />
          <span>{quote}</span>
        </div>
      )}

      <img className="mascot-svg" src="/trail-owl.svg" alt="" width={size} height={size}/>
      {mood === 'celebrate' && <Sparkles size={size * 0.24} className="mascot-celebration" aria-hidden="true"/>}
    </div>
  );
};
