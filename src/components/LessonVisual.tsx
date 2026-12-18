import React from 'react';

interface LessonVisualProps {
  lessonId: string;
  isThai: boolean;
}

/**
 * Custom animated SVG visual diagrams, shapes & mental-model infographics
 * tailored to each GMAT Focus lesson to boost memory retention.
 */
export const LessonVisual: React.FC<LessonVisualProps> = ({ lessonId, isThai }) => {
  switch (lessonId) {
    case 'qr-number-properties':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'แผนภาพจำไว: กฎจำนวนเรียงติดกัน & กับดัก 0 / 1' : 'Visual Memory Map: Consecutive Integers & 0 / 1 Traps'}
          </div>
          <svg viewBox="0 0 640 200" className="lesson-svg" role="img" aria-label="Number Properties Diagram">
            <defs>
              <linearGradient id="npGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9c4b36" />
                <stop offset="100%" stopColor="#602a22" />
              </linearGradient>
            </defs>
            {/* 3 Consecutive Integer Blocks */}
            {[
              { x: 24, label: 'n − 1', sub: 'e.g. 2', delay: '0s' },
              { x: 150, label: 'n', sub: 'e.g. 3', delay: '0.15s' },
              { x: 276, label: 'n + 1', sub: 'e.g. 4', delay: '0.3s' }
            ].map((b) => (
              <g key={b.label} className="svg-float" style={{ animationDelay: b.delay }}>
                <rect x={b.x} y="26" width="102" height="66" rx="14" fill="url(#npGrad)" />
                <text x={b.x + 51} y="56" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {b.label}
                </text>
                <text x={b.x + 51} y="78" textAnchor="middle" fill="#f5e5dd" fontSize="12" fontWeight="600">
                  {b.sub}
                </text>
              </g>
            ))}
            <text x="138" y="64" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="800">×</text>
            <text x="264" y="64" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="800">×</text>
            {/* Arrow to Divisible by 6 */}
            <path d="M390 59 L442 59" stroke="#9c4b36" strokeWidth="4" strokeLinecap="round" className="svg-dash" />
            <polygon points="442,51 458,59 442,67" fill="#9c4b36" />
            <rect x="466" y="20" width="150" height="78" rx="16" fill="#36201c" stroke="#efaf77" strokeWidth="2.5" />
            <text x="541" y="52" textAnchor="middle" fill="#efaf77" fontSize="20" fontWeight="800">÷ 3! = ÷ 6</text>
            <text x="541" y="76" textAnchor="middle" fill="#CBD5E1" fontSize="12.5" fontWeight="600">
              {isThai ? 'หารลงตัวเสมอ (เศษ 0)' : 'Always Divisible!'}
            </text>

            {/* Bottom 2 Trap Pills */}
            <rect x="24" y="124" width="286" height="54" rx="12" fill="rgba(133, 62, 48,0.12)" stroke="#9c4b36" strokeWidth="1.5" />
            <text x="167" y="148" textAnchor="middle" fill="#9c4b36" fontSize="15" fontWeight="800">0 = EVEN INTEGER ✓</text>
            <text x="167" y="167" textAnchor="middle" fill="#475569" fontSize="12">
              {isThai ? 'ศูนย์เป็นจำนวนคู่ (ไม่ใช่บวกและไม่ลบ)' : 'Zero is even (neither + nor −)'}
            </text>

            <rect x="330" y="124" width="286" height="54" rx="12" fill="rgba(234,88,12,0.12)" stroke="#EA580C" strokeWidth="1.5" />
            <text x="473" y="148" textAnchor="middle" fill="#a4390e" fontSize="15" fontWeight="800">1 ≠ PRIME (Smallest = 2)</text>
            <text x="473" y="167" textAnchor="middle" fill="#475569" fontSize="12">
              {isThai ? '2 คือจำนวนเฉพาะคู่เพียงตัวเดียว' : '2 is the ONLY even prime number'}
            </text>
          </svg>
        </div>
      );

    case 'qr-ratios-percents':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'แผนภาพคานงัด (Teeter-Totter) แก้โจทย์ผสมและค่าเฉลี่ยใน 10 วินาที' : 'Teeter-Totter Weighted Average Balance Beam'}
          </div>
          <svg viewBox="0 0 640 205" className="lesson-svg" role="img" aria-label="Weighted Average Teeter-Totter">
            {/* Fulcrum Triangle */}
            <polygon points="320,122 294,166 346,166" fill="#36201c" />
            <text x="320" y="188" textAnchor="middle" fill="#9c4b36" fontSize="15" fontWeight="800">
              Avg = $14/kg
            </text>

            {/* Animated Balance Beam */}
            <g className="svg-tilt">
              <line x1="90" y1="120" x2="550" y2="120" stroke="#9c4b36" strokeWidth="7" strokeLinecap="round" />
              {/* Left Weight */}
              <rect x="64" y="48" width="126" height="62" rx="14" fill="#1E3A5F" />
              <text x="127" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">Robusta $10</text>
              <text x="127" y="97" textAnchor="middle" fill="#94A3B8" fontSize="12">Distance = 4</text>

              {/* Right Weight */}
              <rect x="450" y="48" width="126" height="62" rx="14" fill="#EA580C" />
              <text x="513" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">Arabica $18</text>
              <text x="513" y="97" textAnchor="middle" fill="#FFEDD5" fontSize="12">Distance = 4</text>

              {/* Center Pivot */}
              <circle cx="320" cy="120" r="10" fill="#efaf77" stroke="#36201c" strokeWidth="3" />
            </g>

            {/* Distance Arrows */}
            <text x="225" y="106" textAnchor="middle" fill="#9c4b36" fontSize="13.5" fontWeight="800">← 4 →</text>
            <text x="415" y="106" textAnchor="middle" fill="#a4390e" fontSize="13.5" fontWeight="800">← 4 →</text>
            <rect x="210" y="12" width="220" height="30" rx="15" fill="rgba(133, 62, 48,0.14)" />
            <text x="320" y="32" textAnchor="middle" fill="#9c4b36" fontSize="13" fontWeight="800">
              {isThai ? 'ระยะเท่ากัน (4:4) → ผสม 1:1 ทันที!' : 'Equal Distance (4:4) → 1:1 Split!'}
            </text>
          </svg>
        </div>
      );

    case 'qr-rates-work':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'ภาพจำงานร่วมกัน: บวกที่ "อัตรา" (1/A + 1/B) ไม่ใช่บวกเวลา!' : 'Combined Work Visual: Always Add Rates, Never Times'}
          </div>
          <svg viewBox="0 0 640 195" className="lesson-svg" role="img" aria-label="Combined Work Rate Diagram">
            <rect x="24" y="26" width="160" height="58" rx="14" fill="#9c4b36" />
            <text x="104" y="51" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="800">Machine A: 6h</text>
            <text x="104" y="71" textAnchor="middle" fill="#f5e5dd" fontSize="13">Rate = 1/6 / hr</text>

            <rect x="24" y="106" width="160" height="58" rx="14" fill="#2563EB" />
            <text x="104" y="131" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="800">Machine B: 3h</text>
            <text x="104" y="151" textAnchor="middle" fill="#DBEAFE" fontSize="13">Rate = 1/3 / hr</text>

            {/* Pipes */}
            <path d="M184 55 C235 55, 240 95, 290 95" fill="none" stroke="#9c4b36" strokeWidth="5" className="svg-dash" />
            <path d="M184 135 C235 135, 240 95, 290 95" fill="none" stroke="#2563EB" strokeWidth="5" className="svg-dash" />

            {/* Combined Tank */}
            <rect x="292" y="32" width="146" height="126" rx="16" fill="#36201c" stroke="#efaf77" strokeWidth="2.5" />
            <rect x="298" y="108" width="134" height="44" rx="10" fill="rgba(239, 175, 119,0.32)" className="svg-fill-rise" />
            <text x="365" y="62" textAnchor="middle" fill="#E2E8F0" fontSize="13.5" fontWeight="700">1/6 + 1/3</text>
            <text x="365" y="88" textAnchor="middle" fill="#efaf77" fontSize="18.5" fontWeight="800">= 1/2 / hr</text>
            <text x="365" y="136" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="800">Total: 2 hrs</text>

            {/* Formula Box */}
            <rect x="454" y="42" width="168" height="106" rx="14" fill="rgba(234,88,12,0.12)" stroke="#EA580C" strokeWidth="1.5" />
            <text x="538" y="70" textAnchor="middle" fill="#a4390e" fontSize="12.5" fontWeight="800">705+ SHORTCUT</text>
            <text x="538" y="99" textAnchor="middle" fill="#0F172A" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              (A × B) / (A + B)
            </text>
            <text x="538" y="126" textAnchor="middle" fill="#475569" fontSize="12.5">(6 × 3) / (6 + 3) = 2h</text>
          </svg>
        </div>
      );

    case 'qr-algebra-inequalities':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'มองค่าสัมบูรณ์ |x − 3| < 5 เป็นระยะทางบนเส้นจำนวน (จุดกลาง 3 รัศมี 5)' : 'Absolute Value as Distance on a Number Line: |x − 3| < 5'}
          </div>
          <svg viewBox="0 0 640 175" className="lesson-svg" role="img" aria-label="Absolute Value Number Line">
            <line x1="40" y1="95" x2="600" y2="95" stroke="#94A3B8" strokeWidth="3" />
            {/* Highlighted Interval (-2 to 8) */}
            <line x1="140" y1="95" x2="500" y2="95" stroke="#9c4b36" strokeWidth="10" strokeLinecap="round" className="svg-dash" />
            {/* Open Circles at -2 and 8 */}
            <circle cx="140" cy="95" r="9" fill="#FFFFFF" stroke="#9c4b36" strokeWidth="4" />
            <circle cx="500" cy="95" r="9" fill="#FFFFFF" stroke="#9c4b36" strokeWidth="4" />
            {/* Center dot at 3 */}
            <circle cx="320" cy="95" r="9" fill="#EA580C" />
            {/* Labels */}
            <text x="140" y="128" textAnchor="middle" fill="#9c4b36" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">−2</text>
            <text x="320" y="128" textAnchor="middle" fill="#a4390e" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">3 (Center)</text>
            <text x="500" y="128" textAnchor="middle" fill="#9c4b36" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">8</text>
            {/* Radius Arcs */}
            <path d="M148 78 Q230 34 312 78" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="230" y="48" textAnchor="middle" fill="#a4390e" fontSize="13.5" fontWeight="800">Radius = 5</text>
            <path d="M328 78 Q410 34 492 78" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="410" y="48" textAnchor="middle" fill="#a4390e" fontSize="13.5" fontWeight="800">Radius = 5</text>
            <text x="320" y="158" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700">
              {isThai ? 'จำนวนเต็มในช่วงนี้: −1, 0, 1, 2, 3, 4, 5, 6, 7 → รวม 9 ตัว' : 'Integers in (−2, 8): −1 through 7 → 9 integers'}
            </text>
          </svg>
        </div>
      );

    case 'qr-combinatorics-prob':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'กฎส่วนเติมเต็ม: P(อย่างน้อย 1) = 1 − P(ไม่เกิดเลย) เร็วกว่า 5 เท่า' : 'Complement Rule Visual: P(At Least One) = 1 − P(None)'}
          </div>
          <svg viewBox="0 0 640 180" className="lesson-svg" role="img" aria-label="Complement Probability Visual">
            {/* Full Bar */}
            <rect x="40" y="46" width="560" height="58" rx="14" fill="#9c4b36" />
            <rect x="530" y="46" width="70" height="58" rx="14" fill="#EA580C" />
            <text x="285" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
              P(At Least One) = 15/16
            </text>
            <text x="565" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">1/16</text>
            <text x="565" y="128" textAnchor="middle" fill="#a4390e" fontSize="12.5" fontWeight="800">P(None)</text>
            <text x="285" y="128" textAnchor="middle" fill="#9c4b36" fontSize="13.5" fontWeight="700">
              {isThai ? 'ไม่ต้องเสียเวลานับกรณี 1, 2, 3, 4 หัว — แค่ลบกรณีออกก้อยล้วนทิ้ง!' : 'Skip counting 1, 2, 3, 4 heads — just subtract the 1 zero-head case!'}
            </text>
          </svg>
        </div>
      );

    case 'vr-cr-core':
    case 'vr-cr-weaken-strengthen':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'สะพานตรรกะ CR: ทุกคำตอบอยู่ที่ "ช่องว่างระหว่างเหตุกับข้อสรุป"' : 'CR Argument Bridge: Every Answer Lives Inside the Logical Gap'}
          </div>
          <svg viewBox="0 0 640 190" className="lesson-svg" role="img" aria-label="CR Argument Bridge">
            {/* Premise */}
            <rect x="20" y="44" width="166" height="82" rx="16" fill="#1E3A5F" />
            <text x="103" y="76" textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="800">PREMISE (เหตุ)</text>
            <text x="103" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">Facts &amp; Evidence</text>

            {/* Logical Gap */}
            <rect x="218" y="34" width="204" height="102" rx="18" fill="rgba(234,88,12,0.14)" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="7 5" className="svg-float" />
            <g transform="translate(248, 55)">
              <path d="M7 1 L13 12 H1 Z" fill="none" stroke="#EA580C" strokeWidth="1.8" strokeLinejoin="round" />
              <line x1="7" y1="5" x2="7" y2="8.2" stroke="#EA580C" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="7" cy="10.3" r="0.9" fill="#EA580C" />
            </g>
            <text x="330" y="68" textAnchor="middle" fill="#a4390e" fontSize="14.5" fontWeight="800">LOGICAL GAP</text>
            <text x="320" y="92" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">Assumption = Bridge</text>
            <text x="320" y="114" textAnchor="middle" fill="#475569" fontSize="12">Weaken = Break Bridge</text>

            {/* Conclusion */}
            <rect x="454" y="44" width="166" height="82" rx="16" fill="#9c4b36" />
            <text x="537" y="76" textAnchor="middle" fill="#f5e5dd" fontSize="12" fontWeight="800">CONCLUSION</text>
            <text x="537" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">Author’s Claim</text>

            <path d="M186 85 L214 85" stroke="#64748B" strokeWidth="3.5" />
            <path d="M424 85 L450 85" stroke="#9c4b36" strokeWidth="3.5" />

            <text x="320" y="168" textAnchor="middle" fill="#9c4b36" fontSize="13.5" fontWeight="800">
              {isThai ? 'Negation Test: ปฏิเสธช้อยส์แล้วสะพานพัง → คือ Necessary Assumption!' : 'Negation Test: Negate choice → if the bridge collapses, lock it in!'}
            </text>
          </svg>
        </div>
      );

    case 'vr-rc-mechanics':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'แผนที่โครงสร้างบทความ RC: โฟกัสที่คำเปลี่ยนทิศทาง (HOWEVER / YET)' : 'Active Passage Map: Track Paragraph Roles & Contrast Pivots'}
          </div>
          <svg viewBox="0 0 640 175" className="lesson-svg" role="img" aria-label="RC Passage Structure Map">
            <rect x="20" y="34" width="175" height="96" rx="14" fill="#1E3A5F" />
            <text x="107" y="64" textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="800">PARAGRAPH 1</text>
            <text x="107" y="88" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="800">Old Assumption</text>
            <text x="107" y="110" textAnchor="middle" fill="#CBD5E1" fontSize="12">Background / Theory</text>

            {/* Pivot Badge */}
            <rect x="204" y="64" width="44" height="36" rx="10" fill="#EA580C" className="svg-float" />
            <text x="226" y="87" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="800">BUT</text>

            <rect x="256" y="34" width="175" height="96" rx="14" fill="#9c4b36" />
            <text x="343" y="64" textAnchor="middle" fill="#f5e5dd" fontSize="12" fontWeight="800">PARAGRAPH 2</text>
            <text x="343" y="88" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="800">New Evidence</text>
            <text x="343" y="110" textAnchor="middle" fill="#f5e5dd" fontSize="12">80% of Questions Here!</text>

            <path d="M431 82 L455 82" stroke="#9c4b36" strokeWidth="3.5" />

            <rect x="458" y="34" width="162" height="96" rx="14" fill="#2563EB" />
            <text x="539" y="64" textAnchor="middle" fill="#DBEAFE" fontSize="12" fontWeight="800">PARAGRAPH 3</text>
            <text x="539" y="88" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="800">Author Verdict</text>
            <text x="539" y="110" textAnchor="middle" fill="#DBEAFE" fontSize="12">Measured / Qualified</text>
          </svg>
        </div>
      );

    case 'di-data-sufficiency':
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'ผังตัดสินใจ AD / BCE สำหรับ Data Sufficiency (หนีกับดักข้อ C)' : 'Data Sufficiency AD / BCE Decision Flowchart'}
          </div>
          <svg viewBox="0 0 640 205" className="lesson-svg" role="img" aria-label="DS AD/BCE Flowchart">
            {/* Top Node */}
            <rect x="210" y="14" width="220" height="44" rx="12" fill="#36201c" />
            <text x="320" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">Test Statement (1) ALONE</text>

            {/* Left Branch: Sufficient -> AD */}
            <path d="M250 58 L155 102" stroke="#9c4b36" strokeWidth="3.5" className="svg-dash" />
            <rect x="52" y="104" width="206" height="78" rx="14" fill="rgba(133, 62, 48,0.14)" stroke="#9c4b36" strokeWidth="2" />
            <text x="155" y="130" textAnchor="middle" fill="#9c4b36" fontSize="15" fontWeight="800">Sufficient ✓ → A or D</text>
            <text x="155" y="152" textAnchor="middle" fill="#334155" fontSize="12.5">Test (2) alone:</text>
            <text x="155" y="170" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">Yes → D  |  No → A</text>

            {/* Right Branch: Insufficient -> BCE */}
            <path d="M390 58 L485 102" stroke="#EA580C" strokeWidth="3.5" className="svg-dash" />
            <rect x="382" y="104" width="206" height="78" rx="14" fill="rgba(234,88,12,0.12)" stroke="#EA580C" strokeWidth="2" />
            <text x="485" y="130" textAnchor="middle" fill="#a4390e" fontSize="15" fontWeight="800">Not Sufficient → B, C, E</text>
            <text x="485" y="152" textAnchor="middle" fill="#334155" fontSize="12.5">Test (2) alone → Yes: B</text>
            <text x="485" y="170" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700">Combine (1)+(2) → C or E</text>
          </svg>
        </div>
      );

    default:
      return (
        <div className="visual-stage">
          <div className="visual-caption">
            {isThai ? 'สูตรลับ Data Insights: Sort ตาราง • เช็กหน่วยกราฟ • ใช้เครื่องคิดเลขอย่างฉลาด' : 'Data Insights 5-Format Strategy Blueprint'}
          </div>
          <svg viewBox="0 0 640 175" className="lesson-svg" role="img" aria-label="DI Strategy Grid">
            {[
              { x: 18, title: 'Table (TA)', tip: 'Sort Column First!', color: '#9c4b36' },
              { x: 172, title: 'Graphics (GI)', tip: 'Check Axis Units!', color: '#2563EB' },
              { x: 326, title: 'MSR Tabs', tip: 'Map Tabs in 45s', color: '#EA580C' },
              { x: 480, title: 'Two-Part', tip: 'Same Value OK!', color: '#36201c' }
            ].map((b, i) => (
              <g key={b.title} className="svg-float" style={{ animationDelay: `${i * 0.12}s` }}>
                <rect x={b.x} y="34" width="142" height="104" rx="16" fill={b.color} />
                <text x={b.x + 71} y="76" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">{b.title}</text>
                <text x={b.x + 71} y="106" textAnchor="middle" fill="#E2E8F0" fontSize="12.5" fontWeight="600">{b.tip}</text>
              </g>
            ))}
          </svg>
        </div>
      );
  }
};
