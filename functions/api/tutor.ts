interface Env {
  GEMINI_API_KEY?: string;
}

interface TutorBody {
  message?: string;
  languageMode?: string;
  structuredExplain?: boolean;
  history?: { role: 'user' | 'assistant'; text: string }[];
  imageBase64?: string;
  imageMimeType?: string;
  imageName?: string;
  pdfBase64?: string;
  pdfName?: string;
  pdfExcerpt?: string;
}

interface GeminiPart {
  text?: string;
  inline_data?: {
    mime_type: string;
    data: string;
  };
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  let body: TutorBody = {};
  try {
    body = (await context.request.json()) as TutorBody;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  const apiKey = context.env.GEMINI_API_KEY;
  const isThai = body.languageMode !== 'EN_EXAM';
  const hasMedia = Boolean(body.imageBase64 || body.pdfBase64);

  // Route OCR / Photo / PDF parsing -> gemini-3.5-flash-lite; deep 675-705+ reasoning -> gemini-3.8-flash
  const model = hasMedia ? 'gemini-3.5-flash-lite' : 'gemini-3.8-flash';

  if (apiKey && body.structuredExplain && body.message) {
    try {
      const prompt = isThai
        ? `คุณคือติวเตอร์ GMAT 705+ อธิบายโจทย์ต่อไปนี้เป็นภาษาไทยแบบ "เห็นภาพชัดเจนทีละขั้น" (คนอ่านเข้าใจทันทีใน 15 วินาที)
ส่งกลับเป็น JSON object เท่านั้น ตามโครงสร้างนี้:
{
  "goal": "สรุปสั้นๆ 1 บรรทัดว่าโจทย์ถามอะไรและให้เงื่อนไขอะไรมา",
  "visualDiagram": "แผนภาพข้อความแบบเห็นภาพสั้นๆ 1–3 บรรทัด เช่น [72] -> [2^3 × 3^2] -> [+2] -> [2^4 × 3^2] -> [12 × 12]",
  "steps": [
    { "title": "ชื่อขั้นสั้นๆ", "equation": "สมการหรือสูตรสำคัญในรูป LaTeX เช่น $n = 2^2 \\\\times 3 = 12$ (หรือเว้นว่างถ้าเป็น Verbal)", "detail": "คำอธิบายภาษาไทยธรรมชาติเข้าใจง่าย 1–2 ประโยค" }
  ],
  "shortcut": "ทางลัดคิดไวระดับ 705+ ใน 1–2 ประโยค",
  "trap": "จุดกับดักที่คนมักตอบผิดในข้อนี้"
}
กติกา: มี steps 3–4 ขั้น, ภาษาไทยธรรมชาติเหมือนคนสอนจริง, ใช้ $...$ สำหรับสูตรคณิตศาสตร์เท่านั้น
ข้อมูลโจทย์:
${body.message.slice(0, 3200)}`
        : `You are an elite GMAT 705+ visual tutor. Explain this question clearly step-by-step so the logic clicks visually in 15 seconds.
Return ONLY a JSON object with this exact shape:
{
  "goal": "1-line summary of what the question asks and key constraints",
  "visualDiagram": "Compact 1-3 line visual ASCII/arrow schematic showing the transformation or logic flow",
  "steps": [
    { "title": "Short step title", "equation": "Key LaTeX equation like $n = 2^2 \\\\times 3 = 12$ (or empty string for Verbal)", "detail": "Crisp 1-2 sentence explanation" }
  ],
  "shortcut": "Fastest 705+ mental shortcut in 1-2 sentences",
  "trap": "Main trap choice to avoid"
}
Question data:
${body.message.slice(0, 3200)}`;

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent`,
        {
          method: 'POST',
          headers: {
            'x-goog-api-key': apiKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.25,
              maxOutputTokens: 1600,
              responseMimeType: 'application/json',
              thinkingConfig: { thinkingBudget: 0 }
            }
          })
        }
      );

      if (resp.ok) {
        const data = (await resp.json()) as {
          candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
        };
        const rawText = (data.candidates?.[0]?.content?.parts || [])
          .filter((p) => !p.thought && typeof p.text === 'string')
          .map((p) => p.text)
          .join('');
        const match = rawText.match(/\{[\s\S]*\}/);
        if (match) {
          const structured = JSON.parse(match[0]);
          return new Response(JSON.stringify({ structured, provider: 'gemini-3.8-flash' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
      }
    } catch {
      // Fall through to standard tutor
    }
  }

  if (apiKey) {
    try {
      const systemPrompt = isThai
        ? `คุณคือติวเตอร์ GMAT Focus Edition ระดับท็อป (เป้าหมาย 675–705+ / 95th–99th percentile) สำหรับนักเรียนไทย
- อธิบายเป็นภาษาไทยที่เข้าใจง่าย กระชับ เป็นโครงสร้างชัดเจน (คงศัพท์/โจทย์ GMAT ที่สำคัญเป็นภาษาอังกฤษคู่กัน)
- หากผู้ใช้ส่งรูปภาพโจทย์หรือไฟล์ PDF ให้อ่านโจทย์ (OCR) ให้ครบถ้วนก่อน แล้วจึงเฉลยอย่างแม่นยำ
- โครงสร้างคำตอบทุกครั้ง:
  1. สรุปโจทย์ / เป้าหมาย (1–2 บรรทัด)
  2. วิธีทำทีละขั้น (Formal Method)
  3. ทางลัดทำไวระดับ 705+ (Shortcut / Estimation / Elimination)
  4. กับดักที่คนไทยมักพลาด (Trap Warning)
- ห้ามใช้สัญลักษณ์ LaTeX ซับซ้อนที่อ่านยาก ให้ใช้สัญลักษณ์คณิตศาสตร์ที่อ่านง่ายบนมือถือ (เช่น x², √, ×, ÷, ≤, ≥)`
        : `You are an elite GMAT Focus Edition tutor specializing in 675–705+ (95th–99th percentile) mastery across Quantitative Reasoning, Verbal Reasoning (CR/RC), and Data Insights (DS/MSR/TA/GI/TPA).
- If an image or PDF is attached, accurately transcribe/OCR the question first, then solve it cleanly.
- Structure every problem walkthrough clearly:
  1. Target & Key Constraints
  2. Step-by-Step Formal Method
  3. 705+ Fast Shortcut (Smart Numbers / Backsolving / Negation Test / AD-BCE)
  4. Classic 700-Level Trap to Avoid
- Keep formatting clean and mobile-friendly (use plain Unicode math like x², √, ×, ÷, ≤, ≥ instead of raw LaTeX).`;

      const contents: { role: 'user' | 'model'; parts: GeminiPart[] }[] = [];

      // Include up to 6 recent turns for conversational context
      if (Array.isArray(body.history)) {
        for (const h of body.history.slice(-6)) {
          if (!h.text?.trim()) continue;
          contents.push({
            role: h.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: h.text.slice(0, 1200) }]
          });
        }
      }

      const currentParts: GeminiPart[] = [];
      if (body.imageBase64 && body.imageMimeType) {
        currentParts.push({
          inline_data: {
            mime_type: body.imageMimeType,
            data: body.imageBase64
          }
        });
      }
      if (body.pdfBase64) {
        currentParts.push({
          inline_data: {
            mime_type: 'application/pdf',
            data: body.pdfBase64
          }
        });
      }

      const userPromptText =
        (body.message ?? '').trim() ||
        (body.imageBase64
          ? isThai
            ? 'ช่วยอ่านโจทย์จากรูปนี้ (OCR) และอธิบายวิธีทำทีละขั้นพร้อมทางลัดและกับดักสำคัญให้หน่อยครับ'
            : 'Please OCR this GMAT question image and provide a step-by-step solution, 705+ shortcut, and trap warning.'
          : isThai
            ? `ช่วยสรุปและอธิบายเนื้อหา/โจทย์สำคัญในไฟล์ PDF "${body.pdfName ?? ''}" ให้เข้าใจง่ายครับ`
            : `Please analyze this GMAT PDF "${body.pdfName ?? ''}" and explain the key concepts or problems clearly.`);

      currentParts.push({ text: userPromptText });
      contents.push({ role: 'user', parts: currentParts });

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: {
            'x-goog-api-key': apiKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 1400
            }
          })
        }
      );

      if (resp.ok) {
        const data = (await resp.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const replyText = data.candidates?.[0]?.content?.parts
          ?.map((p) => p.text ?? '')
          .join('')
          .trim();

        if (replyText) {
          return new Response(
            JSON.stringify({
              reply: replyText,
              modelUsed: model,
              audioSummary: replyText.replace(/[*#_`]/g, '').slice(0, 600)
            }),
            {
              status: 200,
              headers: { 'Content-Type': 'application/json' }
            }
          );
        }
      }
    } catch {
      // Fall through to structured offline GMAT fallback below
    }
  }

  // Graceful fallback if Gemini key is unavailable or temporarily unreachable
  const fallback = isThai
    ? 'แนวทางวิเคราะห์โจทย์ GMAT 705+:\n1. แยกสิ่งที่โจทย์กำหนด (Given) และสิ่งที่โจทย์ถาม (Target) ให้ชัด\n2. เช็กกับดักหลัก: 0 เป็นเลขคู่, 1 ไม่ใช่จำนวนเฉพาะ, √(x²) = |x|, และใน DS คำตอบ "No เสมอ" ถือว่าเพียงพอ\n3. ลองแทนเลขสวย (Smart Numbers) หรือตัดช้อยส์ก่อนตั้งสมการยาวครับ'
    : 'GMAT 705+ Approach:\n1. Separate Given constraints from the exact Target question.\n2. Check classic traps: 0 is even, 1 is not prime, √(x²)=|x|, and Definite NO is sufficient in DS.\n3. Try Smart Numbers or Backsolving before heavy algebra.';

  return new Response(
    JSON.stringify({
      reply: fallback,
      modelUsed: 'offline-fallback',
      audioSummary: fallback
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
};
