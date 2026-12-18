import React from 'react';

interface DeepDiveVisualProps {
  lessonId: string;
  subIdx: number;
  isThai: boolean;
}

/**
 * Visual-first inline explainer diagrams for every Deep-Dive sub-chapter across all 10 lessons.
 * Designed so learners grasp WHY a formula or logic framework works in 5 seconds before reading prose.
 */
export const DeepDiveVisual: React.FC<DeepDiveVisualProps> = ({ lessonId, subIdx, isThai }) => {
  const key = `${lessonId}:${subIdx}`;

  switch (key) {
    /* ==================== QUANT 1: NUMBER PROPERTIES ==================== */
    case 'qr-number-properties:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'ภาพอธิบายทีละขั้น: ทำไมสูตรนับตัวประกอบจึงต้อง "+1"?' : 'Visual Proof: Why Does Factor Counting Add "+1" to Every Exponent?'}</span>
          </div>

          {/* Part A: Factor Tree -> Choice Boxes */}
          <svg viewBox="0 0 640 245" className="lesson-svg" role="img" aria-label="Factor Tree and +1 Choice Boxes for 180">
            {/* Step 1: Factor Tree 180 */}
            <text x="16" y="20" fill="#9c4b36" fontSize="11.5" fontWeight="800">
              {isThai ? 'ขั้นที่ 1: แตก 180 เป็นตัวประกอบเฉพาะ' : 'STEP 1: PRIME DNA OF 180'}
            </text>
            <rect x="64" y="30" width="64" height="30" rx="10" fill="#36201c" />
            <text x="96" y="50" textAnchor="middle" fill="#efaf77" fontSize="14" fontWeight="800">180</text>
            <line x1="82" y1="60" x2="54" y2="86" stroke="#94A3B8" strokeWidth="2" />
            <line x1="110" y1="60" x2="138" y2="86" stroke="#94A3B8" strokeWidth="2" />
            <rect x="26" y="86" width="54" height="26" rx="8" fill="#E2E8F0" />
            <text x="53" y="103" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">18</text>
            <rect x="112" y="86" width="54" height="26" rx="8" fill="#E2E8F0" />
            <text x="139" y="103" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">10</text>
            <line x1="53" y1="112" x2="53" y2="132" stroke="#94A3B8" strokeWidth="1.8" />
            <line x1="139" y1="112" x2="139" y2="132" stroke="#94A3B8" strokeWidth="1.8" />
            <text x="53" y="146" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">2 × 3²</text>
            <text x="139" y="146" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">2 × 5¹</text>
            <rect x="16" y="160" width="160" height="34" rx="10" fill="rgba(133, 62, 48,0.14)" stroke="#9c4b36" strokeWidth="1.6" />
            <text x="96" y="182" textAnchor="middle" fill="#853e30" fontSize="13.5" fontWeight="800">180 = 2² × 3² × 5¹</text>

            {/* Arrow to Step 2 */}
            <path d="M184 118 L206 118" stroke="#9c4b36" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="204,113 214,118 204,123" fill="#9c4b36" />

            {/* Step 2: Choice Boxes explaining +1 */}
            <text x="224" y="20" fill="#2563EB" fontSize="11.5" fontWeight="800">
              {isThai ? 'ขั้นที่ 2: เลือกกำลังได้ตั้งแต่ "0" ถึงเลขชี้กำลัง (จึงต้อง +1!)' : 'STEP 2: PICK EXPONENT 0 UP TO POWER (THAT IS WHY +1!)'}
            </text>

            {/* Prime 2 box */}
            <rect x="224" y="32" width="124" height="72" rx="12" fill="#FFFFFF" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="286" y="50" textAnchor="middle" fill="#853e30" fontSize="11.5" fontWeight="800">Prime 2²</text>
            <text x="286" y="70" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">2⁰ · 2¹ · 2²</text>
            <text x="286" y="92" textAnchor="middle" fill="#9c4b36" fontSize="11.5" fontWeight="800">
              {isThai ? '2+1 = 3 ทางเลือก' : '2+1 = 3 choices'}
            </text>

            {/* Prime 3 box */}
            <rect x="360" y="32" width="124" height="72" rx="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
            <text x="422" y="50" textAnchor="middle" fill="#1D4ED8" fontSize="11.5" fontWeight="800">Prime 3²</text>
            <text x="422" y="70" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">3⁰ · 3¹ · 3²</text>
            <text x="422" y="92" textAnchor="middle" fill="#2563EB" fontSize="11.5" fontWeight="800">
              {isThai ? '2+1 = 3 ทางเลือก' : '2+1 = 3 choices'}
            </text>

            {/* Prime 5 box */}
            <rect x="496" y="32" width="128" height="72" rx="12" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.8" />
            <text x="560" y="50" textAnchor="middle" fill="#C2410C" fontSize="11.5" fontWeight="800">Prime 5¹</text>
            <text x="560" y="70" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">5⁰ · 5¹</text>
            <text x="560" y="92" textAnchor="middle" fill="#EA580C" fontSize="11.5" fontWeight="800">
              {isThai ? '1+1 = 2 ทางเลือก' : '1+1 = 2 choices'}
            </text>

            {/* Total Multiply Bar */}
            <rect x="224" y="114" width="400" height="34" rx="10" fill="#36201c" />
            <text x="424" y="136" textAnchor="middle" fill="#efaf77" fontSize="13.5" fontWeight="800">
              {isThai ? 'จำนวนตัวประกอบทั้งหมด = 3 × 3 × 2 = 18 ตัว (รวม 2⁰=1 ด้วย!)' : 'Total Factors = 3 × 3 × 2 = 18 factors (2⁰ = 1 means "skip 2"!)'}
            </text>

            {/* Part B: Why Perfect Square = ODD factors (36) */}
            <rect x="224" y="158" width="400" height="76" rx="12" fill="rgba(234,88,12,0.08)" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="236" y="177" fill="#C2410C" fontSize="11.5" fontWeight="800">
              {isThai ? 'ทำไมกำลังสองสมบูรณ์ (เช่น 36 = 6²) มีตัวประกอบเป็น "เลขคี่ตัว" เสมอ?' : 'WHY PERFECT SQUARES (e.g. 36 = 6²) ALWAYS HAVE ODD FACTORS:'}
            </text>
            <text x="236" y="198" fill="#0F172A" fontSize="12" fontWeight="700">
              (1×36) · (2×18) · (3×12) · (4×9)  +  [ 6×6 → นับ 6 แค่ตัวเดียว! ]
            </text>
            <text x="236" y="220" fill="#853e30" fontSize="12" fontWeight="800">
              {isThai ? '4 คู่ (8 ตัว) + ตัวกลางจับคู่ตัวเอง (1 ตัว) = 9 ตัว (เลขคี่เสมอ!)' : '4 pairs (8) + solo square root 6 (1) = 9 total factors (ALWAYS ODD!)'}
            </text>
          </svg>

          {/* 2 Mini Concrete Examples */}
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>{isThai ? 'ตัวอย่างเร็ว 1: 72 มีกี่ตัวประกอบ?' : 'Quick Example 1: Factors of 72?'}</strong>
              <span className="mono">72 = 2³ × 3² → (3+1)(2+1) = 4 × 3 = 12</span>
            </div>
            <div className="dd-mini-ex">
              <strong>{isThai ? 'ตัวอย่างเร็ว 2: ตัวประกอบของ 36 คือ?' : 'Quick Example 2: Factors of 36 (square)?'}</strong>
              <span className="mono">36 = 2² × 3² → (2+1)(2+1) = 3 × 3 = 9 (ODD!)</span>
            </div>
          </div>
        </div>
      );

    case 'qr-number-properties:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'วงล้อวัฏจักรหลักหน่วย (วนรอบละ 4 ตำแหน่งเสมอ)' : '4-Slot Units-Digit Cycle Wheel (Divide Power by 4)'}</span>
          </div>
          <svg viewBox="0 0 640 165" className="lesson-svg" role="img" aria-label="Units digit cycle of 7">
            {/* 4 cycle nodes */}
            {[
              { x: 40, rem: 'Rem 1', pow: '7¹', val: '7', active: false },
              { x: 185, rem: 'Rem 2', pow: '7² = 49', val: '9', active: true },
              { x: 330, rem: 'Rem 3', pow: '7³ = 343', val: '3', active: false },
              { x: 475, rem: 'Rem 0 (4th!)', pow: '7⁴ = 2401', val: '1', active: false }
            ].map((n, i) => (
              <g key={n.rem}>
                <rect
                  x={n.x}
                  y="24"
                  width="124"
                  height="84"
                  rx="14"
                  fill={n.active ? 'rgba(133, 62, 48,0.16)' : '#FFFFFF'}
                  stroke={n.active ? '#9c4b36' : '#CBD5E1'}
                  strokeWidth={n.active ? '2.5' : '1.5'}
                />
                <text x={n.x + 62} y="45" textAnchor="middle" fill={n.active ? '#853e30' : '#64748B'} fontSize="11.5" fontWeight="800">{n.rem}</text>
                <text x={n.x + 62} y="75" textAnchor="middle" fill={n.active ? '#9c4b36' : '#36201c'} fontSize="24" fontWeight="800">{n.val}</text>
                <text x={n.x + 62} y="97" textAnchor="middle" fill="#64748B" fontSize="11">{n.pow}</text>
                {i < 3 && <path d={`M${n.x + 126} 66 L${n.x + 143} 66`} stroke="#9c4b36" strokeWidth="2.5" />}
              </g>
            ))}
            <rect x="40" y="122" width="559" height="32" rx="10" fill="#36201c" />
            <text x="320" y="143" textAnchor="middle" fill="#efaf77" fontSize="13" fontWeight="800">
              {isThai ? 'ตัวอย่าง 7²⁰²⁶: เอา 2026 ÷ 4 → เหลือเศษ 2 → จิ้มช่องที่ 2 = 9 ทันที!' : 'Example 7²⁰²⁶: 2026 ÷ 4 leaves Remainder 2 → Slot 2 = 9 instantly!'}
            </text>
          </svg>
        </div>
      );

    case 'qr-number-properties:2':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'ภาพนับเลข 5 ใน n! & เส้นบรรจบเศษเหลือ 2 เงื่อนไข' : 'Trailing Zeros 5-Counter & Dual-Remainder Intersection'}</span>
          </div>
          <svg viewBox="0 0 640 170" className="lesson-svg" role="img" aria-label="Trailing zeros in 30! and remainder overlap">
            <rect x="16" y="16" width="296" height="138" rx="14" fill="#FFFFFF" stroke="#9c4b36" strokeWidth="1.6" />
            <text x="30" y="38" fill="#853e30" fontSize="12" fontWeight="800">
              {isThai ? 'ศูนย์ต่อท้ายของ 30! = นับจำนวนเลข 5' : 'TRAILING ZEROS IN 30! (COUNT 5s)'}
            </text>
            <text x="30" y="62" fill="#0F172A" fontSize="12" fontWeight="700">5 · 10 · 15 · 20 · [25 = 5×5!] · 30</text>
            <rect x="30" y="74" width="268" height="28" rx="8" fill="rgba(234,88,12,0.12)" />
            <text x="164" y="92" textAnchor="middle" fill="#C2410C" fontSize="12" fontWeight="800">
              {isThai ? '25 แถมเลข 5 เพิ่มอีก 1 ตัว! (⌊30/25⌋ = 1)' : '25 gives a BONUS 5! (⌊30/25⌋ = 1)'}
            </text>
            <rect x="30" y="110" width="268" height="32" rx="8" fill="#36201c" />
            <text x="164" y="131" textAnchor="middle" fill="#efaf77" fontSize="13" fontWeight="800">⌊30/5⌋ + ⌊30/25⌋ = 6 + 1 = 7 zeros</text>

            <rect x="328" y="16" width="296" height="138" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.6" />
            <text x="342" y="38" fill="#1D4ED8" fontSize="12" fontWeight="800">
              {isThai ? 'เศษเหลือ 2 เงื่อนไข: ไล่จากตัวหารใหญ่!' : '2 REMAINDERS: LIST BIGGER DIVISOR!'}
            </text>
            <text x="342" y="62" fill="#0F172A" fontSize="12" fontWeight="700">N ÷ 5 rem 3 → 3,  8,  13,  18...</text>
            <text x="342" y="84" fill="#853e30" fontSize="12" fontWeight="800">
              {isThai ? 'เช็ก ÷ 4 เศษ 1: เลข 13 ตรงเป๊ะ!' : 'Test ÷ 4 rem 1: 13 matches BOTH!'}
            </text>
            <rect x="342" y="110" width="268" height="32" rx="8" fill="#36201c" />
            <text x="476" y="131" textAnchor="middle" fill="#efaf77" fontSize="12.5" fontWeight="800">N = LCM(4,5)·m + 13 = 20m + 13</text>
          </svg>
        </div>
      );

    /* ==================== QUANT 2: RATIOS & PERCENTS ==================== */
    case 'qr-ratios-percents:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'ทำไม +20% แล้ว −20% ถึงไม่ได้กลับมา 100 เท่าเดิม?' : 'Why +20% Then −20% Does NOT Return to 100'}</span>
          </div>
          <svg viewBox="0 0 640 135" className="lesson-svg" role="img" aria-label="Successive percent multiplier chain">
            <rect x="20" y="32" width="118" height="62" rx="14" fill="#36201c" />
            <text x="79" y="57" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">START</text>
            <text x="79" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">100</text>

            <path d="M142 63 L212 63" stroke="#9c4b36" strokeWidth="3" />
            <text x="177" y="52" textAnchor="middle" fill="#9c4b36" fontSize="12" fontWeight="800">× 1.20</text>

            <rect x="218" y="32" width="132" height="62" rx="14" fill="rgba(133, 62, 48,0.15)" stroke="#9c4b36" strokeWidth="2" />
            <text x="284" y="57" textAnchor="middle" fill="#853e30" fontSize="11" fontWeight="700">NEW BASE!</text>
            <text x="284" y="80" textAnchor="middle" fill="#853e30" fontSize="20" fontWeight="800">120</text>

            <path d="M354 63 L424 63" stroke="#EA580C" strokeWidth="3" />
            <text x="389" y="52" textAnchor="middle" fill="#EA580C" fontSize="12" fontWeight="800">× 0.80</text>

            <rect x="430" y="32" width="190" height="62" rx="14" fill="rgba(234,88,12,0.14)" stroke="#EA580C" strokeWidth="2" />
            <text x="525" y="57" textAnchor="middle" fill="#C2410C" fontSize="11" fontWeight="800">FINAL (−4% NET!)</text>
            <text x="525" y="80" textAnchor="middle" fill="#C2410C" fontSize="20" fontWeight="800">96  (≠ 100)</text>

            <text x="320" y="120" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="700">
              {isThai ? 'คิดเร็วใน 5 วิ: 1.2 × 0.8 = 0.96 → ลดลงสุทธิ 4% (ฐานตอนลดใหญ่กว่าตอนเพิ่ม!)' : '5-Second Multiplier: 1.2 × 0.8 = 0.96 → Net 4% decrease!'}
            </text>
          </svg>
        </div>
      );

    case 'qr-ratios-percents:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'คานงัดสารผสม (Alligation): วัดระยะห่างแล้ว "สลับฝั่ง" ได้อัตราส่วนทันที' : 'Mixture Teeter-Totter: Measure Gaps, Then FLIP for Exact Weight Ratio'}</span>
          </div>
          <svg viewBox="0 0 640 148" className="lesson-svg" role="img" aria-label="Teeter-totter mixture diagram">
            <line x1="70" y1="68" x2="570" y2="68" stroke="#36201c" strokeWidth="4" strokeLinecap="round" />
            <circle cx="70" cy="68" r="10" fill="#9c4b36" />
            <circle cx="240" cy="68" r="12" fill="#2563EB" />
            <circle cx="570" cy="68" r="10" fill="#EA580C" />
            <text x="70" y="45" textAnchor="middle" fill="#853e30" fontSize="13.5" fontWeight="800">A: 20%</text>
            <text x="240" y="42" textAnchor="middle" fill="#1D4ED8" fontSize="14" fontWeight="800">Mix: 30%</text>
            <text x="570" y="45" textAnchor="middle" fill="#C2410C" fontSize="13.5" fontWeight="800">B: 50%</text>
            <text x="155" y="92" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">Gap = 10</text>
            <text x="405" y="92" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">Gap = 20</text>
            <rect x="80" y="106" width="480" height="32" rx="10" fill="#36201c" />
            <text x="320" y="127" textAnchor="middle" fill="#efaf77" fontSize="13" fontWeight="800">
              {isThai ? 'สลับฝั่งระยะห่าง → ปริมาณ A : B = 20 : 10 = 2 : 1 (A หนักกว่าเพราะ 30% ใกล้ 20%)' : 'FLIP gaps → Weight A : B = 20 : 10 = 2 : 1 (Heavier on A side!)'}
            </text>
          </svg>
        </div>
      );

    case 'qr-ratios-percents:2':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'เชื่อมอัตราส่วน 2 ชุดด้วย ค.ร.น. ของตัวแปรร่วม (B)' : 'Bridge Two Ratios Using LCM of the Shared Term (B)'}</span>
          </div>
          <svg viewBox="0 0 640 135" className="lesson-svg" role="img" aria-label="Ratio bridging with LCM">
            <rect x="20" y="20" width="175" height="58" rx="12" fill="#FFFFFF" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="107" y="44" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">A : B = 2 : 3</text>
            <text x="107" y="64" textAnchor="middle" fill="#64748B" fontSize="11.5">× 4 →  8 : 12</text>

            <rect x="232" y="20" width="175" height="58" rx="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
            <text x="319" y="44" textAnchor="middle" fill="#1D4ED8" fontSize="12.5" fontWeight="800">B : C = 4 : 5</text>
            <text x="319" y="64" textAnchor="middle" fill="#64748B" fontSize="11.5">× 3 → 12 : 15</text>

            <rect x="444" y="20" width="176" height="58" rx="12" fill="#36201c" />
            <text x="532" y="44" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">LOCKED B = 12</text>
            <text x="532" y="66" textAnchor="middle" fill="#efaf77" fontSize="15" fontWeight="800">A:B:C = 8:12:15</text>

            <text x="320" y="112" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">
              {isThai ? 'ยอดรวม = 8+12+15 = 35 ส่วน → คำตอบของ "จำนวนรวม" ต้องหาร 35 ลงตัวเสมอ!' : 'Total = 8+12+15 = 35 parts → Total integer count MUST be a multiple of 35!'}
            </text>
          </svg>
        </div>
      );

    /* ==================== QUANT 3: RATES & WORK ==================== */
    case 'qr-rates-work:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'วิธีสมมติถังน้ำ ค.ร.น. (LCM Tank): เลิกตั้งเศษส่วน 1/A + 1/B!' : 'LCM Work Tank: Turn Messy Fractions Into Whole Units/Hour'}</span>
          </div>
          <svg viewBox="0 0 640 142" className="lesson-svg" role="img" aria-label="LCM work tank diagram">
            <rect x="20" y="20" width="150" height="72" rx="12" fill="rgba(133, 62, 48,0.13)" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="95" y="44" textAnchor="middle" fill="#853e30" fontSize="12" fontWeight="800">Pipe A (4 hrs)</text>
            <text x="95" y="72" textAnchor="middle" fill="#36201c" fontSize="16" fontWeight="800">+3 units/hr</text>

            <rect x="190" y="20" width="150" height="72" rx="12" fill="rgba(37,99,235,0.12)" stroke="#2563EB" strokeWidth="1.8" />
            <text x="265" y="44" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="800">Pipe B (6 hrs)</text>
            <text x="265" y="72" textAnchor="middle" fill="#36201c" fontSize="16" fontWeight="800">+2 units/hr</text>

            <rect x="360" y="20" width="260" height="72" rx="12" fill="#36201c" />
            <text x="490" y="44" textAnchor="middle" fill="#94A3B8" fontSize="11.5" fontWeight="700">SMART TANK = LCM(4, 6) = 12 UNITS</text>
            <text x="490" y="72" textAnchor="middle" fill="#efaf77" fontSize="16" fontWeight="800">Combined: 5/hr → 12÷5 = 2.4h</text>

            <text x="320" y="122" textAnchor="middle" fill="#C2410C" fontSize="12.5" fontWeight="800">
              {isThai ? 'ถ้ามีท่อระบายน้ำออก (Drain) ให้เอาอัตราไป "ลบ" ออกแทนการบวก!' : 'Draining pipe? Just SUBTRACT its rate (e.g. +3 + 2 − 1 = 4 units/hr)!'}
            </text>
          </svg>
        </div>
      );

    case 'qr-rates-work:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'วิ่งสวนทาง = บวกความเร็ว | วิ่งไล่จับ = ลบความเร็ว' : 'Converging = ADD Speeds | Catch-Up = SUBTRACT Speeds'}</span>
          </div>
          <svg viewBox="0 0 640 135" className="lesson-svg" role="img" aria-label="Relative speed diagram">
            <rect x="20" y="18" width="290" height="98" rx="14" fill="rgba(133, 62, 48,0.12)" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="165" y="42" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">
              {isThai ? 'วิ่งเข้าหากัน (Converging)' : 'TOWARD EACH OTHER'}
            </text>
            <text x="165" y="70" textAnchor="middle" fill="#36201c" fontSize="16" fontWeight="800">60 ──▶   ◀── 40</text>
            <text x="165" y="98" textAnchor="middle" fill="#853e30" fontSize="13" fontWeight="800">Closing Rate = 60 + 40 = 100</text>

            <rect x="330" y="18" width="290" height="98" rx="14" fill="rgba(234,88,12,0.12)" stroke="#EA580C" strokeWidth="1.8" />
            <text x="475" y="42" textAnchor="middle" fill="#C2410C" fontSize="12.5" fontWeight="800">
              {isThai ? 'วิ่งไล่กวด (Catch-Up)' : 'SAME DIRECTION (CATCH-UP)'}
            </text>
            <text x="475" y="70" textAnchor="middle" fill="#36201c" fontSize="16" fontWeight="800">90 ──▶   60 ──▶</text>
            <text x="475" y="98" textAnchor="middle" fill="#C2410C" fontSize="13" fontWeight="800">Catch-Up Rate = 90 − 60 = 30</text>
          </svg>
        </div>
      );

    /* ==================== QUANT 4: ALGEBRA & INEQUALITIES ==================== */
    case 'qr-algebra-inequalities:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? '3 เอกลักษณ์ศักดิ์สิทธิ์ GMAT: แทนเลขทันทีโดยไม่ต้องแก้สมการหา x, y' : '3 Sacred Quadratic Identities: Solve Without Finding x or y'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>Difference of Squares</strong>
              <span className="mono">x² − y² = (x + y)(x − y) → 1001² − 999² = 2000 × 2 = 4000</span>
            </div>
            <div className="dd-mini-ex">
              <strong>Sum Square Shortcut</strong>
              <span className="mono">(x + y)² = x² + 2xy + y² → Knowing (x+y) &amp; xy gives x²+y² instantly!</span>
            </div>
          </div>
        </div>
      );

    case 'qr-algebra-inequalities:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'เส้นจำนวน 4 โซนพฤติกรรมของ x เทียบกับ x² (กับดัก DS อันดับ 1!)' : '4 Number-Line Zones: Where Is x² Smaller Than x?'}</span>
          </div>
          <svg viewBox="0 0 640 132" className="lesson-svg" role="img" aria-label="4 inequality sign zones">
            <rect x="20" y="24" width="142" height="78" rx="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="91" y="48" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">x &lt; −1 (e.g. −2)</text>
            <text x="91" y="78" textAnchor="middle" fill="#36201c" fontSize="13.5" fontWeight="800">x² = 4 &gt; x</text>

            <rect x="174" y="24" width="142" height="78" rx="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="245" y="48" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">−1 &lt; x &lt; 0</text>
            <text x="245" y="78" textAnchor="middle" fill="#36201c" fontSize="13.5" fontWeight="800">x² &gt; 0 &gt; x</text>

            <rect x="328" y="24" width="148" height="78" rx="12" fill="rgba(234,88,12,0.16)" stroke="#EA580C" strokeWidth="2.2" />
            <text x="402" y="46" textAnchor="middle" fill="#C2410C" fontSize="12" fontWeight="800">0 &lt; x &lt; 1 (TRAP!)</text>
            <text x="402" y="68" textAnchor="middle" fill="#C2410C" fontSize="14" fontWeight="800">x² &lt; x !!</text>
            <text x="402" y="88" textAnchor="middle" fill="#7C2D12" fontSize="11">(0.5)² = 0.25 &lt; 0.5</text>

            <rect x="488" y="24" width="132" height="78" rx="12" fill="rgba(133, 62, 48,0.14)" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="554" y="48" textAnchor="middle" fill="#853e30" fontSize="12" fontWeight="800">x &gt; 1 (e.g. 2)</text>
            <text x="554" y="78" textAnchor="middle" fill="#853e30" fontSize="13.5" fontWeight="800">x² = 4 &gt; x</text>
          </svg>
        </div>
      );

    /* ==================== QUANT 5: COMBINATORICS & SETS ==================== */
    case 'qr-combinatorics-prob:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'แยกให้ออกใน 3 วิ: ลำดับสำคัญ (Slot) vs เลือกเป็นทีม (nCr ÷ r!)' : 'Order Matters (Slots) vs. Team Selection (Divide by r!)'}</span>
          </div>
          <svg viewBox="0 0 640 130" className="lesson-svg" role="img" aria-label="Slot vs Combination visual">
            <rect x="20" y="18" width="290" height="94" rx="14" fill="rgba(133, 62, 48,0.12)" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="165" y="42" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">PRESIDENT + VP (ORDER MATTERS)</text>
            <text x="165" y="72" textAnchor="middle" fill="#36201c" fontSize="17" fontWeight="800">[ 5 ] × [ 4 ] = 20 ways</text>
            <text x="165" y="96" textAnchor="middle" fill="#475569" fontSize="11.5">AB ≠ BA (distinct roles)</text>

            <rect x="330" y="18" width="290" height="94" rx="14" fill="rgba(37,99,235,0.12)" stroke="#2563EB" strokeWidth="1.8" />
            <text x="475" y="42" textAnchor="middle" fill="#1D4ED8" fontSize="12.5" fontWeight="800">2-PERSON TEAM (ORDER IGNORED)</text>
            <text x="475" y="72" textAnchor="middle" fill="#36201c" fontSize="17" fontWeight="800">(5 × 4) ÷ 2! = 10 teams</text>
            <text x="475" y="96" textAnchor="middle" fill="#475569" fontSize="11.5">AB = BA (divide duplicates out!)</text>
          </svg>
        </div>
      );

    case 'qr-combinatorics-prob:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'ตาราง 2×2 Double-Set Matrix: ใส่ยอดรวมแล้วหักลบทีละแถว-คอลัมน์' : '2×2 Double-Set Matrix: Rows & Columns Always Sum to Grand Total'}</span>
          </div>
          <div className="dd-matrix-mini mono">
            <div className="dd-mat-row dd-mat-head"><span></span><span>Club B</span><span>Not B</span><span>Total</span></div>
            <div className="dd-mat-row"><span>Club A</span><span className="dd-mat-hl">Both = 18</span><span>27</span><span>45</span></div>
            <div className="dd-mat-row"><span>Not A</span><span>15</span><span>10 (Neither)</span><span>25</span></div>
            <div className="dd-mat-row dd-mat-tot"><span>Total</span><span>33</span><span>37</span><span>70</span></div>
          </div>
        </div>
      );

    /* ==================== VERBAL 1: CR CORE ==================== */
    case 'vr-cr-core:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'สูตร Pre-Think 3 ขั้นก่อนดูช้อยส์ (กันหลงช้อยส์ลวง 100%)' : '3-Step Pre-Thinking Pipeline (Before Reading Choices A–E)'}</span>
          </div>
          <svg viewBox="0 0 640 120" className="lesson-svg" role="img" aria-label="3-step CR pre-thinking">
            {[
              { x: 18, num: '1', title: 'Conclusion', sub: 'Find "Therefore / Thus"', fill: '#36201c', txt: '#efaf77' },
              { x: 226, num: '2', title: 'Spot New Term', sub: 'Premise ≠ Conclusion shift', fill: 'rgba(234,88,12,0.15)', txt: '#C2410C' },
              { x: 434, num: '3', title: 'Predict Bridge', sub: 'State hidden assumption', fill: 'rgba(133, 62, 48,0.15)', txt: '#853e30' }
            ].map((b, i) => (
              <g key={b.num}>
                <rect x={b.x} y="20" width="188" height="78" rx="14" fill={b.fill} stroke={b.txt} strokeWidth="1.6" />
                <text x={b.x + 94} y="48" textAnchor="middle" fill={b.txt} fontSize="13.5" fontWeight="800">{b.num}. {b.title}</text>
                <text x={b.x + 94} y="74" textAnchor="middle" fill={i === 0 ? '#CBD5E1' : '#334155'} fontSize="11.5" fontWeight="600">{b.sub}</text>
                {i < 2 && <path d={`M${b.x + 190} 59 L${b.x + 206} 59`} stroke="#9c4b36" strokeWidth="2.5" />}
              </g>
            ))}
          </svg>
        </div>
      );

    case 'vr-cr-core:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'Negation Test: ปฏิเสธช้อยส์แล้วข้อสรุปพัง → คำตอบที่ถูกต้อง!' : 'Negation Test Flowchart: Only Necessary Assumptions Destroy the Claim'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>{isThai ? 'ปฏิเสธแล้วข้อสรุปพังทลาย' : 'Negated → Conclusion COLLAPSES'}</strong>
              <span className="mono" style={{ color: 'var(--teal-ink)' }}>LOCK IT IN! (Necessary Assumption)</span>
            </div>
            <div className="dd-mini-ex">
              <strong>{isThai ? 'ปฏิเสธแล้วข้อสรุปยังพอไปต่อได้' : 'Negated → Conclusion STILL SURVIVES'}</strong>
              <span className="mono" style={{ color: 'var(--danger)' }}>ELIMINATE! (Nice-to-have / Out of scope)</span>
            </div>
          </div>
        </div>
      );

    /* ==================== VERBAL 2: CR WEAKEN / STRENGTHEN / EVALUATE ==================== */
    case 'vr-cr-weaken-strengthen:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'Variance Test สำหรับโจทย์ Evaluate: คำถามที่ตอบ YES/NO แล้วพลิกผลคนละขั้ว!' : 'Variance Test (Evaluate Questions): One Question Swings Both Ways'}</span>
          </div>
          <svg viewBox="0 0 640 128" className="lesson-svg" role="img" aria-label="Variance test visual">
            <rect x="20" y="34" width="215" height="62" rx="14" fill="#36201c" />
            <text x="127" y="60" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">CANDIDATE QUESTION</text>
            <text x="127" y="80" textAnchor="middle" fill="#efaf77" fontSize="12.5" fontWeight="800">"Will buyers notice drop?"</text>

            <path d="M235 55 L290 36" stroke="#9c4b36" strokeWidth="2.5" />
            <path d="M235 76 L290 96" stroke="#EA580C" strokeWidth="2.5" />

            <rect x="294" y="14" width="326" height="42" rx="10" fill="rgba(133, 62, 48,0.14)" stroke="#9c4b36" strokeWidth="1.6" />
            <text x="457" y="40" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">Answer "NO" → Plan SUCCEEDS (Strengthens!)</text>

            <rect x="294" y="72" width="326" height="42" rx="10" fill="rgba(234,88,12,0.14)" stroke="#EA580C" strokeWidth="1.6" />
            <text x="457" y="98" textAnchor="middle" fill="#C2410C" fontSize="12.5" fontWeight="800">Answer "YES" → Plan FAILS (Weakens!)</text>
          </svg>
        </div>
      );

    case 'vr-cr-weaken-strengthen:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'ระบบติดป้าย 5 บทบาท Boldface: อ่านโครงสร้าง อย่าแปลศัพท์ยาก!' : '5-Role Boldface Structural Tagging Map'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>BF1 = Opponent Claim / Evidence</strong>
              <span className="mono">Signals: "Critics argue...", "Some hold..."</span>
            </div>
            <div className="dd-mini-ex">
              <strong>BF2 = Author’s Counter-Conclusion</strong>
              <span className="mono">Signals: "However, therefore...", "Yet data shows..."</span>
            </div>
          </div>
        </div>
      );

    /* ==================== VERBAL 3: RC MECHANICS ==================== */
    case 'vr-rc-mechanics:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'แผนที่ย่อหน้าละ 5 คำ: จับทิศทางเรื่องภายใน 60 วินาที' : '5-Word Paragraph Map: Track Direction, Skip Dense Jargon'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>P1 → P2 Pivot Structure</strong>
              <span className="mono">P1: Old theory | P2: "HOWEVER" new data challenges it!</span>
            </div>
            <div className="dd-mini-ex">
              <strong>P3 Synthesis / Scope</strong>
              <span className="mono">P3: Refined model + measured conclusion (Main Idea!)</span>
            </div>
          </div>
        </div>
      );

    case 'vr-rc-mechanics:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'เรดาร์ตัดช้อยส์หลอก RC 4 แบบที่เจอบ่อยที่สุด' : '4 High-Frequency RC Trap Killers'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>Extreme Words &amp; Too Narrow</strong>
              <span className="mono">Kill "always / proves / only" or 1-paragraph detail</span>
            </div>
            <div className="dd-mini-ex">
              <strong>True-but-Wrong &amp; Reversed Tone</strong>
              <span className="mono">Check exact author verb: "qualify" ≠ "refute completely"</span>
            </div>
          </div>
        </div>
      );

    /* ==================== DI 1: DATA SUFFICIENCY ==================== */
    case 'di-data-sufficiency:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'กฎทอง Data Sufficiency: "Always NO" ถือว่าเพียงพอ (Sufficient) 100%!' : 'DS Golden Rule: Always YES = Sufficient | Always NO = Sufficient!'}</span>
          </div>
          <svg viewBox="0 0 640 124" className="lesson-svg" role="img" aria-label="Yes No DS sufficiency rules">
            <rect x="20" y="18" width="188" height="86" rx="14" fill="rgba(133, 62, 48,0.14)" stroke="#9c4b36" strokeWidth="1.8" />
            <text x="114" y="48" textAnchor="middle" fill="#853e30" fontSize="13.5" fontWeight="800">ALWAYS YES</text>
            <text x="114" y="72" textAnchor="middle" fill="#853e30" fontSize="12" fontWeight="700">100% SUFFICIENT</text>

            <rect x="226" y="18" width="188" height="86" rx="14" fill="rgba(37,99,235,0.13)" stroke="#2563EB" strokeWidth="1.8" />
            <text x="320" y="48" textAnchor="middle" fill="#1D4ED8" fontSize="13.5" fontWeight="800">ALWAYS NO</text>
            <text x="320" y="72" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700">100% SUFFICIENT!</text>

            <rect x="432" y="18" width="188" height="86" rx="14" fill="rgba(220,38,38,0.11)" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 4" />
            <text x="526" y="48" textAnchor="middle" fill="#B91C1C" fontSize="13.5" fontWeight="800">YES &amp; NO MIX</text>
            <text x="526" y="72" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700">INSUFFICIENT</text>
          </svg>
        </div>
      );

    case 'di-data-sufficiency:1':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'สูตรทดสอบเลข FROZEN: ลองครบ 6 กลุ่มก่อนฟันธงทุกครั้ง!' : 'FROZEN Number-Testing Checklist (Beat Every 705+ DS Trap)'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>F · R · O (Fractions, Roots, One)</strong>
              <span className="mono">Test x = 1/2, √2, and 1</span>
            </div>
            <div className="dd-mini-ex">
              <strong>Z · E · N (Zero, Extremes, Negatives)</strong>
              <span className="mono">Test x = 0, 100, and −2</span>
            </div>
          </div>
        </div>
      );

    /* ==================== DI 2: MSR / TA / GI / TPA ==================== */
    case 'di-msr-ta-gi-tpa:0':
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'Table Analysis + Graphics: กด Sort หามัธยฐานใน 5 วิ & อ่านแกนก่อนคำนวณ' : 'Table Sort Median Trick & Graphics Axis-First Scan'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>Table Analysis Median</strong>
              <span className="mono">Click Sort ↑ → Grab Row (N+1)/2 (Zero calculator needed!)</span>
            </div>
            <div className="dd-mini-ex">
              <strong>Graphics Interpretation</strong>
              <span className="mono">Check Units (K vs M) &amp; "% change" vs "Absolute gap"</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="dd-visual-box">
          <div className="dd-visual-head">
            <span>{isThai ? 'แผนผังจัดการ MSR 3 แท็บ & Two-Part Analysis แบบไม่หลงประเด็น' : 'MSR 45-Second Tab Index & Two-Part Analysis Rule'}</span>
          </div>
          <div className="dd-mini-examples">
            <div className="dd-mini-ex">
              <strong>MSR Tab Index (45s)</strong>
              <span className="mono">Tab 1: Rules &amp; CAPS | Tab 2: Data | Tab 3: Exceptions</span>
            </div>
            <div className="dd-mini-ex">
              <strong>Two-Part Analysis (TPA)</strong>
              <span className="mono">All-or-nothing scoring • Same row CAN be chosen twice!</span>
            </div>
          </div>
        </div>
      );
  }
};
