const PODCAST_META: Record<string, { title: string; desc: string }> = {
  'master-overview': {
    title: 'EP 00: เจาะลึก GMAT Focus 705+ ฉบับเต็ม',
    desc: 'พอดแคสต์เจาะลึก GMAT ภาษาไทย พร้อมภาพอินโฟกราฟิก 7 ฉากและบทถอดเสียงซิงค์เวลาจริง 22 ช่วง'
  },
  'master-overview-en': {
    title: 'EP 00: Complete GMAT Focus 705+ Deep Dive',
    desc: 'An English overview of all three GMAT sections, scoring, pacing and study strategy.'
  },
  'qr-number-properties': {
    title: 'GMAT Podcast บทที่ 1: สมบัติของจำนวน การหารลงตัว และเศษเหลือ',
    desc: 'พอดแคสต์เจาะลึก Quant 705+ เรื่องแยกตัวประกอบเฉพาะ +1 วัฏจักรหลักหน่วย และเศษเหลือ พร้อมภาพประกอบและสคริปต์ซิงค์'
  },
  'qr-ratios-percents': {
    title: 'GMAT Podcast บทที่ 2: อัตราส่วน ร้อยละ และค่าเฉลี่ยถ่วงน้ำหนัก',
    desc: 'พอดแคสต์เจาะลึก Quant 705+ เทคนิคเลข 100 คานงัดสารผสม Alligation และกับดักร้อยละต่อเนื่อง'
  },
  'qr-rates-work': {
    title: 'GMAT Podcast บทที่ 3: อัตราเร็ว งาน และความเร็วสัมพัทธ์',
    desc: 'พอดแคสต์เจาะลึก Quant 705+ เทคนิคถังงาน ค.ร.น. ความเร็วเฉลี่ยไป-กลับ และความเร็วสัมพัทธ์'
  },
  'qr-algebra-inequalities': {
    title: 'GMAT Podcast บทที่ 4: พีชคณิต อสมการ และค่าสัมบูรณ์',
    desc: 'พอดแคสต์เจาะลึก Quant 705+ 3 เอกลักษณ์กำลังสอง ค่าสัมบูรณ์ และโซนกับดักเศษส่วน 0 < x < 1'
  },
  'qr-combinatorics-prob': {
    title: 'GMAT Podcast บทที่ 5: การนับ ความน่าจะเป็น และเซตซ้อนทับ',
    desc: 'พอดแคสต์เจาะลึก Quant 705+ สูตร At least one = 1 - P(None) และตาราง Double-Set Matrix 2x2'
  },
  'vr-cr-core': {
    title: 'GMAT Podcast บทที่ 6: Critical Reasoning — โครงสร้างเหตุผลและสมมติฐาน',
    desc: 'พอดแคสต์เจาะลึก Verbal 705+ เทคนิค Pre-Think 3 ขั้น และ Negation Test ทดสอบ Assumption'
  },
  'vr-cr-weaken-strengthen': {
    title: 'GMAT Podcast บทที่ 7: CR ระดับสูง — หักล้าง สนับสนุน ประเมิน และ Boldface',
    desc: 'พอดแคสต์เจาะลึก Verbal 705+ Reverse Causation, Alternate Cause, Variance Test และ 5 บทบาท Boldface'
  },
  'vr-rc-mechanics': {
    title: 'GMAT Podcast บทที่ 8: Reading Comprehension — อ่านจับโครงสร้างไว',
    desc: 'พอดแคสต์เจาะลึก Verbal 705+ แผนที่ย่อหน้าละ 5 คำ และจับตา Pivot Words (However / Yet)'
  },
  'di-data-sufficiency': {
    title: 'GMAT Podcast บทที่ 9: Data Sufficiency — AD/BCE และโจทย์ Yes/No',
    desc: 'พอดแคสต์เจาะลึก Data Insights 705+ กฎ Definite NO = เพียงพอ, ป้องกัน C-Trap และเทคนิค FROZEN'
  },
  'di-msr-ta-gi-tpa': {
    title: 'GMAT Podcast บทที่ 10: เจาะลึก MSR, ตาราง, กราฟ และ Two-Part Analysis',
    desc: 'พอดแคสต์เจาะลึก Data Insights 705+ สแกน MSR 45 วิแรก, Sort ตาราง และจับเพดานเงื่อนไข'
  }
};

function escAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const onRequest = async (context: {
  request: Request;
  next: () => Promise<Response>;
}) => {
  const url = new URL(context.request.url);
  const podcastId = url.searchParams.get('podcast');

  // Only rewrite HTML root requests carrying a known ?podcast=<id> share parameter
  if (!podcastId || !PODCAST_META[podcastId] || url.pathname.startsWith('/api/')) {
    return context.next();
  }

  const resp = await context.next();
  const ct = resp.headers.get('content-type') || '';
  if (!ct.includes('text/html')) {
    return resp;
  }

  const meta = PODCAST_META[podcastId];
  const fullTitle = `${meta.title} | EloFocus`;
  const shareUrl = `${url.origin}/?podcast=${encodeURIComponent(podcastId)}`;

  // Use Cloudflare Pages runtime HTMLRewriter when available
  const Rewriter = (globalThis as unknown as {
    HTMLRewriter?: new () => {
      on(selector: string, handler: { element?: (el: { setInnerContent(c: string): void; append(c: string, opts?: { html?: boolean }): void }) => void }): {
        transform(r: Response): Response;
      };
    };
  }).HTMLRewriter;

  if (!Rewriter) {
    return resp;
  }

  const ogTags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escAttr(fullTitle)}" />`,
    `<meta property="og:description" content="${escAttr(meta.desc)}" />`,
    `<meta property="og:url" content="${escAttr(shareUrl)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escAttr(fullTitle)}" />`,
    `<meta name="twitter:description" content="${escAttr(meta.desc)}" />`
  ].join('');

  return new Rewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(fullTitle);
      }
    })
    .on('head', {
      element(el) {
        el.append(ogTags, { html: true });
      }
    })
    .transform(resp);
};
