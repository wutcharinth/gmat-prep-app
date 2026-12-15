interface TutorBody {
  message?: string;
  languageMode?: string;
  hasImage?: boolean;
  imageName?: string;
  pdfName?: string;
  pdfExcerpt?: string;
}

export const onRequestPost = async (context: { request: Request }) => {
  let body: TutorBody = {};
  try {
    body = (await context.request.json()) as TutorBody;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  const msg = (body.message ?? '').toLowerCase();
  const isThai = body.languageMode !== 'EN_EXAM';

  let reply = '';

  if (body.pdfName) {
    reply = isThai
      ? `📄 วิเคราะห์ไฟล์ PDF: "${body.pdfName}" เรียบร้อยครับ\n\nแนวทางสรุปสำหรับเป้า 675–705+:\n1. แยกหัวข้อหลักในไฟล์ว่าเป็นพาร์ท Quant (PS), Verbal (CR/RC) หรือ Data Insights (DS/MSR/TA/GI/TPA)\n2. ขีดเส้นใต้เงื่อนไขจำกัด (เช่น positive integer, distinct, at least, percentage change vs value)\n3. หากมีข้อใดที่ทำผิด ให้จดสาเหตุลงสมุด Error Log แล้วใช้โหมด "สร้างควิซเอง" ฝึกย้ำอีก 5 ข้อทันทีครับ\n\nคุณสามารถพิมพ์เลขข้อหรือก๊อปปี้โจทย์จากไฟล์นี้มาถามทีละข้อได้เลยครับ!`
      : `📄 Analyzed "${body.pdfName}".\n\n675–705+ Study Breakdown:\n1. Classify each problem by section & exact GMAT Focus format.\n2. Highlight constraint traps (integer/positive, units, percent vs absolute value).\n3. Log any missed items in your Smart Error Log and run a 5-question targeted drill.\n\nPaste any specific question from this PDF and I’ll walk you through both the formal method and 705+ shortcut!`;
  } else if (body.hasImage) {
    reply = isThai
      ? `📷 ได้รับรูปโจทย์ "${body.imageName ?? 'uploaded image'}" แล้วครับ!\n\nเช็กลิสต์แกะโจทย์ไวระดับ 705+:\n1. **อ่านคำถามบรรทัดสุดท้ายก่อน** เพื่อจับว่าถามค่าแน่นอน (Value) หรือถามเงื่อนไข Yes/No\n2. **สแกนช้อยส์ก่อนคิดเลข**: ถ้าช้อยส์ห่างกันมากให้ประมาณค่า (Estimation) หรือลองแทนค่าช้อยส์กลาง (Backsolving from C)\n3. **เช็กกับดักที่คนไทยมักพลาด**: 0 เป็นเลขคู่, 1 ไม่ใช่จำนวนเฉพาะ, √(x²) = |x|, และใน DS คำตอบ "No เสมอ" ถือว่าเพียงพอ!\n\nหากต้องการให้ผมคำนวณคำตอบเป๊ะ ๆ พิมพ์ตัวเลขหรือข้อความโจทย์สั้น ๆ ต่อได้เลยครับ`
      : `📷 Received problem photo "${body.imageName ?? 'image'}".\n\n705+ Rapid-Solve Checklist:\n1. Read the final question stem first (Value vs. Yes/No).\n2. Scan answer choices for spread—use estimation or backsolve from C.\n3. Watch top traps: 0 is even, √(x²)=|x|, and Definite NO is sufficient in DS.\n\nType the key numbers or stem text below if you want me to compute the exact numerical solution!`;
  } else if (msg.includes('number') || msg.includes('remainder') || msg.includes('จำนวน') || msg.includes('เศษ')) {
    reply = isThai
      ? `⚡ สรุปสูตรลัด Number Properties & Remainders (เป้า 675–705+):\n\n1. **a × b = ห.ร.ม.(a,b) × ค.ร.น.(a,b)** เสมอ\n2. **จำนวนเต็มเรียงติดกัน n ตัว** คูณกันจะหารด้วย **n!** ลงตัวเสมอ (เช่น 3 ตัวติดกันหาร 6 ลงตัว)\n3. **ทางลัดโจทย์เศษเหลือ (Remainder)**: ถ้า n หารด้วย k เหลือเศษ r ให้ลองแทน **n = r** ไปเลย! (เช่น n หาร 7 เหลือเศษ 3 → แทน n = 3 หาคำตอบได้ใน 15 วินาที)\n4. **กับดักที่คนไทยมักพลาด**: 0 เป็นจำนวนคู่ (even), 1 ไม่ใช่จำนวนเฉพาะ และห้ามสมมติว่า x เป็นจำนวนเต็มบวกถ้าโจทย์ไม่ได้บอก!`
      : `⚡ Number Properties & Remainders 705+ Cheat Sheet:\n\n1. a × b = GCD(a,b) × LCM(a,b).\n2. Product of n consecutive integers is ALWAYS divisible by n!.\n3. Remainder Shortcut: If n divided by k leaves remainder r, plug in n = r directly!\n4. Core Traps: 0 is even, 1 is NOT prime, never assume variables are integers unless stated.`;
  } else if (msg.includes('negation') || msg.includes('assumption') || msg.includes('cr')) {
    reply = isThai
      ? `🧠 วิธีใช้ Negation Test พิชิต CR Necessary Assumption (แม่น 100%):\n\n1. หา **ข้อสรุปหลัก (Conclusion)** และ **เหตุผล (Premise)** ให้เจอก่อน\n2. ตัดช้อยส์ที่นอกขอบเขตทิ้งจนเหลือ 2 ตัวสุดท้าย\n3. ลอง **ใส่คำว่า "ไม่" (ปฏิเสธ)** หน้าตัวเลือกนั้น:\n   • ถ้าปฏิเสธแล้ว **ข้อสรุปพังทลายทันที** → ข้อนั้นคือคำตอบที่ถูกต้อง!\n   • ถ้าปฏิเสธแล้วข้อสรุปยังพอไปต่อได้ → ตัดทิ้งได้เลย\n\n💡 ระวังคำปฏิเสธ: ปฏิเสธของ "some" คือ "none" และปฏิเสธของ "all" คือ "not all" ครับ`
      : `🧠 Mastering CR Necessary Assumption via the Negation Test:\n\n1. Isolate the exact Conclusion and Premise gap before reading choices.\n2. Narrow down to your top 2 contenders.\n3. Negate the choice logically: if the argument’s conclusion completely collapses, you found the Necessary Assumption!\n\nTip: Negate "some" as "none" and "all" as "not all".`;
  } else if (msg.includes('ds') || msg.includes('sufficiency') || msg.includes('กับดัก c')) {
    reply = isThai
      ? `📊 เทคนิคทำ Data Sufficiency ไม่ให้ติดกับดักข้อ C:\n\n1. **ใช้ตาราง AD / BCE เสมอ**: เช็กเงื่อนไข (1) แยกเดี่ยวก่อน — ถ้าพอเหลือแค่ A, D ถ้าไม่พอเหลือ B, C, E\n2. **ล้างสมองก่อนเช็ก (2)**: ห้ามเผลอเอาข้อมูลจาก (1) ติดไปใช้ตอนดู (2) เด็ดขาด!\n3. **กฎทองโจทย์ Yes/No**: คำตอบที่ยืนยันว่า **"ไม่เสมอไป (Always NO)" ถือว่าเพียงพอ (Sufficient)** เหมือนคำตอบว่า Yes!\n4. **เช็กกับดักข้อ C**: ถ้าเห็นว่าเอา (1)+(2) มารวมกันแล้วง่ายเกินไป ให้หยุดเช็กซ้ำ 10 วินาทีว่า (2) ตัวเดียวพออยู่แล้วไหม`
      : `📊 Data Sufficiency AD/BCE & C-Trap Defense:\n\n1. Always test (1) ALONE first → locks you into AD or BCE.\n2. Erase (1) completely from memory before testing (2) ALONE.\n3. Yes/No Golden Rule: A definite ALWAYS NO is 100% Sufficient!\n4. C-Trap Check: Whenever (1)+(2) looks suspiciously easy, double-check if (2) alone already suffices.`;
  } else {
    reply = isThai
      ? `🎯 แนวทางวิเคราะห์คำถามของคุณแบบ GMAT 705+:\n\n1. **จับเป้าหมายให้ชัด**: โจทย์ต้องการหาค่าแน่นอน, เปรียบเทียบอัตราส่วน, หรือหาช่องว่างตรรกะ?\n2. **เลือกทางลัดที่เร็วที่สุด**:\n   • Quant → ลองแทนเลขสวย (Smart Numbers เช่น 100) หรือแทนช้อยส์ B/D\n   • Verbal → จับคำเปลี่ยนทิศทาง (however, yet) และตัดช้อยส์นอกขอบเขต\n   • Data Insights → กด Sort ตาราง เช็กหน่วยบนแกนกราฟ และใช้เครื่องคิดเลขเฉพาะจุดที่จำเป็น\n\nพิมพ์โจทย์เต็มหรือแนบรูป/PDF มาได้เลย เดี๋ยวผมแตกวิธีทำให้ทีละขั้นครับ!`
      : `🎯 GMAT 705+ Approach for your question:\n\n1. Identify the exact target (Value, Ratio, Logical Gap, or Data Sufficiency).\n2. Pick the fastest strategy: Smart Numbers/Backsolving for QR, Pre-thinking the gap for VR, and Column Sorting + Unit Checks for DI.\n\nPaste the full problem stem or attach a screenshot/PDF and I’ll break down both the formal solution and shortcut!`;
  }

  return new Response(JSON.stringify({ reply, audioSummary: reply.slice(0, 500) }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
