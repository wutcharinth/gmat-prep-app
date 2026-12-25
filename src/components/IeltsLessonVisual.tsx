import React from 'react';

interface IeltsLessonVisualProps {
  lessonId: string;
  isThai: boolean;
}

interface VisualCard {
  badge: string;
  title: string;
  detail: string;
  tone?: 'default' | 'accent' | 'danger' | 'ok';
}

interface VisualBoardSpec {
  header: string;
  footer: string;
  cards: VisualCard[];
}

function getVisualSpec(lessonId: string, th: boolean): VisualBoardSpec {
  switch (lessonId) {
    case 'ielts-listening-mechanics':
      return {
        header: th ? 'Listening พาร์ท 1–2 · สูตรหนีกับดักเปลี่ยนคำตอบ' : 'Listening Parts 1–2 · Self-Correction Radar',
        footer: th ? 'สอบคอมพิวเตอร์ 2026: พิมพ์สดระหว่างฟัง + ทวนตัวสะกดและพหูพจน์ -s ใน 2 นาทีท้าย' : '2026 Computer Test: Type live + verify spelling & plural -s in the final 2-minute check',
        cards: [
          { badge: '01', title: th ? 'เดาชนิดคำ' : 'Predict Slot', detail: th ? 'เวลา / คำนามพหูพจน์ / ตัวเลข' : 'Time / Plural noun / Number', tone: 'accent' },
          { badge: '02', title: th ? 'คำตอบล่อ' : 'First Mention', detail: th ? '"7:15" (กับดัก — อย่ารีบเชื่อ!)' : '"7:15" (Trap — hold focus)', tone: 'danger' },
          { badge: '03', title: th ? 'คำเปลี่ยนใจ' : 'Pivot Cue', detail: '"Wait, sorry, actually..."', tone: 'default' },
          { badge: '04', title: th ? 'คำตอบจริง' : 'Final Lock', detail: th ? '"7:30" (ยืนยันหลังคำเปลี่ยนใจ)' : '"7:30" (Confirmed value)', tone: 'ok' }
        ]
      };

    case 'ielts-listening-academic':
      return {
        header: th ? 'Listening พาร์ท 3–4 · จับความเห็นร่วม & คำบอกทางเลคเชอร์' : 'Listening Parts 3–4 · Agreement & Lecture Signposts',
        footer: th ? 'มองล่วงหน้า 1 ข้อเสมอใน Part 4 เพื่อกันหลุดเป็นโดมิโนทั้งพาร์ท' : 'Always track 1 anchor noun ahead in Part 4 to prevent cascade misses',
        cards: [
          { badge: 'Part 3', title: th ? 'ปฏิเสธแบบสุภาพ' : 'Polite Rejection', detail: th ? '"Interesting, though..." = ไม่ตกลง' : '"Interesting, though..." = Rejected', tone: 'danger' },
          { badge: 'Part 3', title: th ? 'เห็นตรงกันจริง' : 'Mutual Confirmation', detail: th ? '"Good call / Agreed" = คำตอบจริง' : '"Good call / Agreed" = Confirmed', tone: 'ok' },
          { badge: 'Part 4', title: th ? 'คำบอกทางเปลี่ยนหัวข้อ' : 'Lecture Signposts', detail: '"Turning now to..." / "Secondly..."', tone: 'accent' },
          { badge: 'Part 4', title: th ? 'จับคำพ้องความหมาย' : 'Paraphrase Lock', detail: th ? 'เสียงพูดเปลี่ยนรูปคำจากโจทย์เสมอ' : 'Audio paraphrases question stem', tone: 'default' }
        ]
      };

    case 'ielts-reading-tfng-ynng':
      return {
        header: th ? 'Reading · กฎทดสอบ 2 ขั้นแยก TRUE / FALSE / NOT GIVEN' : 'Reading · 2-Step Contradiction Test (TFNG / YNNG)',
        footer: th ? 'จับตาคำกำหนดขอบเขตทันที: only, all, every, never, primarily, more than' : 'Flag controlling qualifiers immediately: only, all, every, never, primarily, more than',
        cards: [
          { badge: 'TRUE / YES', title: th ? 'ตรงความหมาย' : 'Matches Meaning', detail: th ? 'หลักฐานในบทความยืนยันตรงกันผ่านคำพ้องความหมาย' : 'Passage confirms the claim via paraphrase', tone: 'ok' },
          { badge: 'FALSE / NO', title: th ? 'ขัดแย้งโดยตรง' : 'Direct Contradiction', detail: th ? 'บทความเขียนแย้งตรง ๆ เช่น Every vs Most' : 'Passage actively proves the opposite (Every vs. Most)', tone: 'danger' },
          { badge: 'NOT GIVEN', title: th ? 'ไม่มีหลักฐานยืนยัน' : 'No Evidence Either Way', detail: th ? 'บทความเงียบหรือไม่เปรียบเทียบประเด็นนั้น' : 'Passage stays silent or omits the comparison', tone: 'accent' }
        ]
      };

    case 'ielts-reading-matching-speed':
      return {
        header: th ? 'Reading 60 นาที · แบ่งเวลา 15 / 20 / 25 นาที (Academic vs GT)' : '60-Min Reading Pacing · 15 / 20 / 25 Split (Academic vs. GT)',
        footer: th ? 'เกณฑ์ Band 8.0 โดยประมาณ (ต่างกันเล็กน้อยตามชุดข้อสอบ): Academic ~35/40  |  General Training ~37/40' : 'Approx. Band 8.0 benchmark (varies slightly by version): Academic ~35/40  |  General Training ~37/40',
        cards: [
          { badge: '15 min', title: th ? 'บทความที่ 1 (Q1–13)' : 'Passage 1 (Q1–13)', detail: th ? 'ง่ายที่สุด — เก็บคะแนนให้ไวและแม่น' : 'Fastest text — build buffer time', tone: 'accent' },
          { badge: '20 min', title: th ? 'บทความที่ 2 (Q14–26)' : 'Passage 2 (Q14–26)', detail: th ? 'Matching Headings: สรุปแก่น 5 คำก่อนดูตัวเลือก' : 'Headings: 5-word gist before reading list', tone: 'default' },
          { badge: '25 min', title: th ? 'บทความที่ 3 (Q27–40)' : 'Passage 3 (Q27–40)', detail: th ? 'เนื้อหาหนาแน่นที่สุด — ใช้เวลาที่กันไว้' : 'Densest text — protect full 25 minutes', tone: 'ok' }
        ]
      };

    case 'ielts-writing-t1-academic':
      return {
        header: th ? 'Academic Writing Task 1 (20 นาที · 170–195 คำ · 33.3%)' : 'Academic Writing Task 1 (20 min · 170–195 words · 33.3%)',
        footer: th ? 'ขาด Overview = ติดเพดาน Task Achievement ที่ Band 5.0 ทันที · ห้ามใส่ความเห็นส่วนตัว' : 'Missing Overview caps Task Achievement at Band 5.0 · Zero personal opinions',
        cards: [
          { badge: 'P1', title: th ? 'คำนำ (Intro)' : 'Introduction', detail: th ? 'เปลี่ยนรูปประโยคโจทย์ 1 ประโยค' : '1-sentence paraphrase', tone: 'default' },
          { badge: 'P2', title: th ? 'ภาพรวม (Overview)' : 'Overview (Mandatory)', detail: th ? 'สรุปเทรนด์หลัก 2–3 จุด (ไม่ยัดเลขย่อย)' : '2–3 big trends (no micro stats)', tone: 'accent' },
          { badge: 'P3', title: th ? 'เนื้อหา 1 (Body 1)' : 'Body Paragraph 1', detail: th ? 'จัดกลุ่มขาขึ้น / ผู้นำ + ตัวเลขสำคัญ' : 'Group 1 (rising/leaders) + key figures', tone: 'ok' },
          { badge: 'P4', title: th ? 'เนื้อหา 2 (Body 2)' : 'Body Paragraph 2', detail: th ? 'จัดกลุ่มขาลง / ตัวเทียบสัดส่วน' : 'Group 2 (falling/contrasts) + ratios', tone: 'default' }
        ]
      };

    case 'ielts-writing-t1-gt':
      return {
        header: th ? 'General Training Task 1 · สเกลคุมโทนจดหมาย 3 ระดับ' : 'General Training Task 1 · 3-Tone Register Calibration',
        footer: th ? 'ขยายครบทั้ง 3 Bullets (1 ย่อหน้าต่อ 1 หัวข้อ) และคุมโทนสม่ำเสมอตั้งแต่ขึ้นต้นจนลงท้าย' : 'Dedicate 1 concise paragraph per bullet and keep register consistent end-to-end',
        cards: [
          { badge: 'Formal', title: 'Dear Sir or Madam,', detail: th ? 'ไม่รู้จักชื่อ · ห้ามใช้รูปย่อ · ลงท้าย Yours faithfully,' : 'Unknown recipient · No contractions · Yours faithfully,', tone: 'accent' },
          { badge: 'Semi-Formal', title: 'Dear Ms. Reed,', detail: th ? 'รู้จักชื่อ (หัวหน้า/เจ้าของบ้าน) · ลงท้าย Yours sincerely / Kind regards,' : 'Named manager/landlord · Polite · Yours sincerely / Kind regards,', tone: 'ok' },
          { badge: 'Informal', title: 'Hi Ben,', detail: th ? 'เพื่อนสนิท · ใช้รูปย่อเป็นกันเอง · ลงท้าย Best / See you soon,' : 'Close friend · Natural contractions · Best / See you soon,', tone: 'default' }
        ]
      };

    case 'ielts-writing-t2-blueprint':
      return {
        header: th ? 'Writing Task 2 (66.7% · 40 นาที) · โครงสร้าง PEEL 1 ย่อหน้า 1 แก่นลึก' : 'Writing Task 2 (66.7% · 40 min) · The PEEL Paragraph Engine',
        footer: th ? 'นาฬิกาทอง: วางโครง 5 นาที → เขียน 270–310 คำใน 30 นาที → ตรวจคำผิด 5 นาที' : 'Golden Clock: 5m Plan → 30m Write (270–310 words) → 5m Proofread',
        cards: [
          { badge: 'P', title: th ? 'Point (ประโยคหลัก)' : 'Point', detail: th ? '1 ประเด็นหลักคมชัดเชื่อมตรงกับโจทย์' : '1 crisp central claim tied to prompt', tone: 'accent' },
          { badge: 'E', title: th ? 'Explain (เหตุและผล)' : 'Explain', detail: th ? 'ขยายกลไก "ทำไม / อย่างไร" ให้เห็นภาพ' : 'Unpack the causal why/how chain', tone: 'default' },
          { badge: 'E', title: th ? 'Example (ตัวอย่างจริง)' : 'Example', detail: th ? 'ตัวอย่างโลกจริงที่จับต้องได้ (ไม่แต่งสถิติปลอม)' : 'Grounded real example (no fake stats)', tone: 'ok' },
          { badge: 'L', title: th ? 'Link (โยงกลับจุดยืน)' : 'Link', detail: th ? 'สรุปเชื่อมกลับไปยัง Thesis อย่างลงตัว' : 'Tie cleanly back to your thesis', tone: 'default' }
        ]
      };

    case 'ielts-writing-lexis-grammar':
      return {
        header: th ? 'เช็กลิสต์ 5 นาทีสุดท้าย · อุด 6 รอยรั่วไวยากรณ์คนไทยสู่ Band 8' : '5-Min Audit · Eliminating the Top 6 Thai L1 Grammar Leaks',
        footer: th ? 'ความแม่นยำของ Collocation + ประโยคไร้จุดผิด ชนะศัพท์ยากที่วางผิดบริบทเสมอ' : 'Natural collocations + error-free clauses beat forced thesaurus words every time',
        cards: [
          { badge: '1 · Articles', title: 'a / an / the', detail: th ? 'คำนามนับได้เอกพจน์ต้องมีตัวนำหน้าเสมอ' : 'Every singular countable noun needs a determiner', tone: 'accent' },
          { badge: '2 · Uncountable', title: th ? 'ห้ามเติม -s' : 'Zero illegal -s', detail: 'research, advice, equipment, information', tone: 'danger' },
          { badge: '3 · SVA', title: th ? 'ผันตามนามหลัก' : 'Head-Noun SVA', detail: 'The growth of platforms has...', tone: 'default' },
          { badge: '4–6 · Syntax', title: th ? 'คำเชื่อม & Collocation' : 'Connectors & Pairs', detail: th ? 'ตัด Although...but · ใช้ ; however, · allocate funding' : 'Drop Although...but · use ; however, · allocate funding', tone: 'ok' }
        ]
      };

    case 'ielts-speaking-p1-p2':
      return {
        header: th ? 'Speaking พาร์ท 2 · สูตรจดคีย์เวิร์ด 4 ช่อง (60 วิ) → เล่าเต็ม 2 นาทีไม่ตัน' : 'Speaking Part 2 · 60-Sec 4-Box Grid → Effortless 2-Min Arc',
        footer: th ? 'ไล่ครบ 4 ช่องจะได้ทั้งอดีต ปัจจุบัน และอนาคต/เงื่อนไข ช่วยอัปคะแนน Grammar อัตโนมัติ' : 'Moving Past → Present → Future triggers Band 8 tense range automatically',
        cards: [
          { badge: '20s · Past', title: th ? '1. ปูเรื่อง (Setup)' : '1. Setup', detail: th ? 'ใคร / ที่ไหน / เริ่มต้นยังไง' : 'Who / Where / Context', tone: 'accent' },
          { badge: '45s · Past', title: th ? '2. เหตุการณ์หลัก' : '2. Core Story', detail: th ? 'รายละเอียดจริง + อุปสรรคและจุดเปลี่ยน' : 'Vivid details + struggle & turning point', tone: 'ok' },
          { badge: '30s · Present', title: th ? '3. ผลกระทบวันนี้' : '3. Impact', detail: th ? 'ความรู้สึกและบทบาทในชีวิตปัจจุบัน' : 'How it feels & matters today', tone: 'default' },
          { badge: '25s · Future', title: th ? '4. แผนอนาคต' : '4. Future Link', detail: th ? 'สิ่งที่อยากต่อยอด (ใช้ If / would)' : 'Next step or recommendation (Conditional)', tone: 'default' }
        ]
      };

    default:
      return {
        header: th ? 'Speaking พาร์ท 3 & การออกเสียง (25%) · วิเคราะห์เชิงลึก + เสียงชัด' : 'Speaking Part 3 & Pronunciation (25%) · Reasoning + Clarity',
        footer: th ? 'สำเนียงไทยไม่ถูกหักคะแนนใน Band 8 หากปล่อยเสียงท้ายคำชัดและเน้นพยางค์ถูก' : 'A Thai accent is never penalized at Band 8 when intelligibility stays effortless',
        cards: [
          { badge: 'Part 3 · 1–2', title: th ? 'จุดยืน & เหตุผล' : 'Stance & Cause', detail: th ? 'ชั่งน้ำหนักมุมมอง + อธิบายเหตุผลระดับสังคม' : 'Nuanced stance + underlying societal cause', tone: 'accent' },
          { badge: 'Part 3 · 3–4', title: th ? 'ตัวอย่างสังคม & อนาคต' : 'Example & Future', detail: th ? 'ขยายพ้นเรื่องส่วนตัว + ประเมินแนวโน้มอนาคต' : 'Real-world trend + nuanced future trade-off', tone: 'default' },
          { badge: 'Sound · 1', title: th ? 'เสียงท้ายคำ (-s / -ed)' : 'Final Consonants', detail: th ? 'ปล่อย -s, -ed, -t, -l ชัดโดยไม่เติมสระเกิน' : 'Release -s, -ed, -t, -l cleanly without extra vowel', tone: 'ok' },
          { badge: 'Sound · 2', title: th ? 'การเน้นพยางค์ & จังหวะ' : 'Stress & Chunking', detail: 'en-VI-ron-ment · e-CON-o-my · CUMF-ter-bul', tone: 'ok' }
        ]
      };
  }
}

export const IeltsLessonVisual: React.FC<IeltsLessonVisualProps> = ({ lessonId, isThai }) => {
  const spec = getVisualSpec(lessonId, isThai);
  const toneBorder = (tone?: VisualCard['tone']) =>
    tone === 'accent'
      ? '#efaf77'
      : tone === 'danger'
        ? 'rgba(248, 113, 113, 0.55)'
        : tone === 'ok'
          ? 'rgba(110, 231, 183, 0.5)'
          : 'rgba(239, 175, 119, 0.25)';

  return (
    <figure
      role="group"
      aria-label={spec.header}
      style={{
        margin: 0,
        padding: '16px 18px',
        borderRadius: 16,
        background: 'linear-gradient(145deg, #241613 0%, #36201c 100%)',
        color: '#fbf6f2',
        display: 'grid',
        gap: 12
      }}
    >
      <figcaption style={{ fontSize: 13.5, fontWeight: 800, color: '#efaf77', lineHeight: 1.4 }}>
        {spec.header}
      </figcaption>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
        {spec.cards.map((c) => (
          <div
            key={c.badge + c.title}
            style={{
              padding: '11px 12px',
              borderRadius: 12,
              background: 'rgba(255, 246, 240, 0.06)',
              border: `1px solid ${toneBorder(c.tone)}`,
              display: 'grid',
              gap: 4,
              alignContent: 'start'
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 800, color: '#efaf77', letterSpacing: 0.4 }}>{c.badge}</span>
            <strong style={{ fontSize: 13.8, color: '#ffffff', lineHeight: 1.35 }}>{c.title}</strong>
            <small style={{ fontSize: 12.2, color: '#dcc8bc', lineHeight: 1.45 }}>{c.detail}</small>
          </div>
        ))}
      </div>
      <small style={{ fontSize: 12.2, color: '#d6c1b4', lineHeight: 1.45 }}>{spec.footer}</small>
    </figure>
  );
};
