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
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label="GMAT Study Owl Mascot"
      style={{ width: size, height: size }}
    >
      {showBubble && (
        <div
          className={`mascot-bubble align-${align} ${placeBelow ? 'place-below' : ''}`}
          role="status"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
        >
          <Sparkles size={12} color="#2DD4BF" style={{ flexShrink: 0 }} />
          <span>{quote}</span>
        </div>
      )}

      <svg viewBox="0 0 120 120" width={size} height={size} className="mascot-svg">
        <defs>
          <linearGradient id="owlBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#163A63" />
            <stop offset="100%" stopColor="#0B1F3A" />
          </linearGradient>
          <linearGradient id="owlBelly" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id="owlTeal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>

        {/* Soft plush ambient shadow */}
        <ellipse cx="60" cy="111" rx="34" ry="6" fill="rgba(11, 31, 58, 0.14)" />

        {/* Celebrate Sparkles */}
        {mood === 'celebrate' && (
          <g className="mascot-sparkles">
            <path d="M16 26 L19 19 L22 26 L29 29 L22 32 L19 39 L16 32 L9 29 Z" fill="#FB923C" />
            <path d="M101 22 L103 17 L105 22 L110 24 L105 26 L103 31 L101 26 L96 24 Z" fill="#2DD4BF" />
          </g>
        )}

        {/* Owl Ears / Tufts */}
        <path d="M32 34 L24 18 L44 26 Z" fill="#0B1F3A" />
        <path d="M88 34 L96 18 L76 26 Z" fill="#0B1F3A" />

        {/* Plush Rounded Body */}
        <rect x="22" y="26" width="76" height="80" rx="36" fill="url(#owlBody)" />

        {/* Plush Cream Belly */}
        <ellipse cx="60" cy="82" rx="25" ry="20" fill="url(#owlBelly)" />
        {/* Tiny chest feathers */}
        <path d="M51 77 Q55 81 59 77 M61 77 Q65 81 69 77 M56 85 Q60 89 64 85" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Left & Right Wings */}
        <path
          d={mood === 'celebrate' ? 'M23 64 Q8 44 18 32 Q28 40 28 64 Z' : 'M24 58 Q14 72 22 86 Q30 82 29 62 Z'}
          fill="#102C4D"
          className="mascot-wing-l"
        />
        <path
          d={mood === 'celebrate' || mood === 'hero' ? 'M97 64 Q112 44 102 32 Q92 40 92 64 Z' : 'M96 58 Q106 72 98 86 Q90 82 91 62 Z'}
          fill="#102C4D"
          className="mascot-wing-r"
        />

        {/* Graduation Cap (Academic 705+ Touch) */}
        <polygon points="60,8 92,19 60,30 28,19" fill="url(#owlTeal)" />
        <rect x="44" y="24" width="32" height="7" rx="3" fill="#0F766E" />
        <path d="M88 20 L92 33" stroke="#FB923C" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="92" cy="34" r="3" fill="#FB923C" />

        {/* Big Expressive Eyes + Glasses */}
        <g className="mascot-eyes">
          <circle cx="44" cy="54" r="13" fill="#FFFFFF" stroke="#2DD4BF" strokeWidth="2.5" />
          <circle cx="76" cy="54" r="13" fill="#FFFFFF" stroke="#2DD4BF" strokeWidth="2.5" />
          <line x1="57" y1="54" x2="63" y2="54" stroke="#2DD4BF" strokeWidth="2.5" />

          {mood === 'celebrate' ? (
            <>
              <path d="M38 55 Q44 48 50 55" stroke="#0B1F3A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              <path d="M70 55 Q76 48 82 55" stroke="#0B1F3A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx={mood === 'thinking' ? 46 : 44} cy={mood === 'peek' ? 52 : 54} r="5.8" fill="#0B1F3A" />
              <circle cx={mood === 'thinking' ? 78 : 76} cy={mood === 'peek' ? 52 : 54} r="5.8" fill="#0B1F3A" />
              <circle cx={mood === 'thinking' ? 48 : 46} cy="51.5" r="2" fill="#FFFFFF" />
              <circle cx={mood === 'thinking' ? 80 : 78} cy="51.5" r="2" fill="#FFFFFF" />
            </>
          )}
        </g>

        {/* Warm Peach Beak & Cheeks */}
        <ellipse cx="33" cy="64" rx="4.5" ry="2.6" fill="rgba(251, 146, 60, 0.45)" />
        <ellipse cx="87" cy="64" rx="4.5" ry="2.6" fill="rgba(251, 146, 60, 0.45)" />
        <polygon points="60,59 54,67 66,67" fill="#FB923C" />

        {/* Little Feet */}
        <ellipse cx="47" cy="106" rx="7" ry="4" fill="#FB923C" />
        <ellipse cx="73" cy="106" rx="7" ry="4" fill="#FB923C" />
      </svg>
    </div>
  );
};
