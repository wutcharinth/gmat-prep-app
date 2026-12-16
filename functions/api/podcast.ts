interface Env {
  GEMINI_API_KEY?: string;
  GMAT_SYNC?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  };
}

interface DialogueTurn {
  speaker: 'MaleHost' | 'FemaleHost';
  text: string;
  style?: string;
}

interface PodcastPayload {
  lessonId?: string;
  title?: string;
  summary?: string;
  rules?: string[];
  trap?: string;
  formulas?: string[];
  lang?: 'th' | 'en';
  format?: 'deep_dive' | 'brief' | 'trap_quiz';
  followUpQuestion?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  const apiKey = env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'GEMINI_API_KEY not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  let body: PodcastPayload;
  try {
    body = (await request.json()) as PodcastPayload;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  const lessonId = (body.lessonId || 'lesson').slice(0, 64);
  const lang = body.lang === 'en' ? 'en' : 'th';
  const format =
    body.format === 'brief' || body.format === 'trap_quiz' ? body.format : 'deep_dive';
  const followUp = (body.followUpQuestion || '').trim().slice(0, 300);

  const deepDive = format === 'deep_dive' && !followUp;
  const cacheKey = `podcast:${deepDive ? 'v3' : 'v2'}:${lessonId}:${lang}:${format}`;

  // Serve cached full episode immediately (skip cache for interactive follow-up Q&A)
  if (!followUp && env.GMAT_SYNC) {
    try {
      const cached = await env.GMAT_SYNC.get(cacheKey);
      if (cached) {
        return new Response(cached, {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'X-Podcast-Cache': 'HIT'
          }
        });
      }
    } catch {
      // Proceed to generate
    }
  }

  // Step 1: Script a lively 2-host conversation using Gemini 3.8 Flash
  const formatDirective =
    format === 'brief'
      ? 'Keep it crisp and commute-friendly: exactly 5 turns total, max 2 short sentences per turn (~45 seconds spoken).'
      : format === 'trap_quiz'
        ? 'Format as a fun 6-turn GMAT Trap Challenge: FemaleHost guesses a common 600-level trap answer, MaleHost playfully catches the trap and reveals the 705+ shortcut with a tiny numerical example.'
        : 'Write a 14-turn deep dive, about 450–550 English words or 2200–2800 Thai characters. Teach the main idea intuitively. Work through a complete GMAT-style example with both the standard method and a shortcut. Have the co-host try a plausible wrong answer and explain the trap. Give the listener a second question to try, walk through the solution, check the answer and end with a concrete takeaway.';

  const scriptPrompt = followUp
    ? lang === 'th'
      ? `คุณกำลังเขียนบทสนทนาสั้น 4 รอบระหว่าง 2 พิธีกรพอดแคสต์ GMAT ("MaleHost" พิธีกรชายสายกลยุทธ์ 705+ และ "FemaleHost" พิธีกรหญิงช่างสงสัย) เพื่อตอบคำถามที่ผู้เรียนยกมือถามกลางรายการ
บทเรียน: ${body.title || lessonId}
สรุปบทเรียน: ${body.summary || ''}
คำถามของผู้เรียน: "${followUp}"
กติกา:
- ตอบภาษาไทยที่เป็นธรรมชาติ ฟังสนุก ชัดเจน ยกตัวอย่างตัวเลขจริงสั้น ๆ ให้เห็นภาพทันที
- ห้ามเรียกชื่อเฉพาะส่วนตัวและห้ามใช้อีโมจิหรือสัญลักษณ์ Markdown พิเศษ
- ส่งกลับเป็น JSON array เท่านั้น: [{"speaker":"MaleHost"|"FemaleHost","text":"...","style":"warm and clear"}]`
      : `Write a lively 4-turn Interactive Q&A dialogue between two GMAT podcast hosts ("MaleHost", warm 705+ strategist, and "FemaleHost", curious co-host) answering a listener who just jumped in!
Lesson: ${body.title || lessonId}
Summary: ${body.summary || ''}
Listener Question: "${followUp}"
Rules:
- Natural spoken English with a concrete tiny number example for crystal clarity.
- Do not use personal host names, markdown symbols, or emojis.
- Return ONLY a JSON array: [{"speaker":"MaleHost"|"FemaleHost","text":"...","style":"warm and engaging"}]`
    : lang === 'th'
      ? `เขียนบทสนทนาพอดแคสต์ระหว่าง 2 พิธีกร ("MaleHost" พิธีกรชายสาย GMAT 705+ เสียงอบอุ่นเข้าใจง่าย และ "FemaleHost" พิธีกรหญิงช่างซักถามแทนคนเรียน)
บทเรียน: ${body.title || lessonId}
ภาพรวม: ${body.summary || ''}
กฎหลัก: ${(body.rules || []).slice(0, 4).join(' | ')}
สูตร: ${(body.formulas || []).slice(0, 4).join(', ')}
กับดักหลัก: ${body.trap || ''}
รูปแบบ: ${formatDirective}
กติกา:
- ภาษาไทยธรรมชาติ สนุก กระชับ อธิบาย "ทำไม" ไม่ใช่แค่ท่องสูตร พร้อมตัวอย่างเลขง่าย ๆ ที่คิดตามในหัวได้ทันที
- ห้ามใส่ชื่อเฉพาะส่วนตัวของพิธีกร และห้ามใช้สัญลักษณ์ Markdown เช่น *, #, backtick หรืออีโมจิ
- ${deepDive ? 'อธิบายทีละขั้นตอนให้ครบทั้งสองตัวอย่าง' : 'แต่ละรอบไม่เกิน 2 ประโยคสั้น ๆ'}
- ส่งกลับเป็น JSON array เท่านั้น: [{"speaker":"MaleHost"|"FemaleHost","text":"...","style":"warm and energetic"}]`
      : `Write a lively 2-host Audio Overview podcast script between two hosts ("MaleHost", an encouraging 705+ GMAT strategist, and "FemaleHost", an insightful co-host asking clarifying questions).
Lesson: ${body.title || lessonId}
Summary: ${body.summary || ''}
Core Rules: ${(body.rules || []).slice(0, 4).join(' | ')}
Formulas: ${(body.formulas || []).slice(0, 4).join(', ')}
Classic Trap: ${body.trap || ''}
Format: ${formatDirective}
Rules:
- Conversational, crystal-clear spoken English explaining WHY the trick works with quick mental-math numbers.
- Do not invent personal names for the hosts. No markdown asterisks, hashes, or emojis.
- ${deepDive ? 'Let both hosts explain the reasoning in detail.' : 'Keep each turn to 1–2 short sentences.'}
- Return ONLY a JSON array: [{"speaker":"MaleHost"|"FemaleHost","text":"...","style":"warm and energetic"}]`;

  let turns: DialogueTurn[] = [];
  try {
    const scriptResp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: scriptPrompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 3200,
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingBudget: 0 }
          }
        })
      }
    );

    if (scriptResp.ok) {
      const sData = (await scriptResp.json()) as {
        candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
      };
      const parts = sData.candidates?.[0]?.content?.parts || [];
      const textPart = parts.find((p) => !p.thought && typeof p.text === 'string' && p.text.trim().length > 0);
      const rawJson = textPart?.text || '[]';
      const jsonMatch = rawJson.match(/\[[\s\S]*\]/);
      const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : rawJson) as DialogueTurn[];
      if (Array.isArray(parsed)) {
        turns = parsed
          .filter((t) => t && typeof t.text === 'string' && t.text.trim().length > 0)
          .slice(0, deepDive ? 18 : 8)
          .map((t, idx) => {
            const isFemale =
              t.speaker === 'FemaleHost' || (idx % 2 === 1 && t.speaker !== 'MaleHost');
            return {
              speaker: isFemale ? 'FemaleHost' : 'MaleHost',
              text: t.text.replace(/[*_`#]/g, '').trim(),
              style: t.style || (isFemale ? 'curious and upbeat' : 'warm, confident coach')
            };
          });
      }
    }
  } catch {
    // Fallback script below
  }

  // Avoid storing a short generic fallback as the full lesson for 90 days.
  if (deepDive && turns.length < 8) {
    return Response.json({ error: 'Deep dive unavailable. Try lesson narration or retry later.' }, { status: 503 });
  }

  if (turns.length < 2) {
    turns =
      lang === 'th'
        ? [
            {
              speaker: 'MaleHost',
              text: `สวัสดีครับ ยินดีต้อนรับสู่ GMAT Audio Overview วันนี้เราจะมาเจาะลึกเรื่อง ${body.title || 'บทเรียนนี้'} กันแบบเข้าใจแก่นครับ`,
              style: 'warm and energetic'
            },
            {
              speaker: 'FemaleHost',
              text: `หัวใจสำคัญของบทนี้คืออะไรคะ แล้วจุดไหนที่คนสอบมักเสียคะแนนฟรีบ่อยที่สุด?`,
              style: 'curious and bright'
            },
            {
              speaker: 'MaleHost',
              text: `${body.summary || ''} และอย่าลืมระวังกับดักสำคัญครับ: ${body.trap || 'เช็กเงื่อนไขโจทย์ให้ครบก่อนเลือกคำตอบเสมอครับ'}`,
              style: 'clear, encouraging coach'
            }
          ]
        : [
            {
              speaker: 'MaleHost',
              text: `Welcome to your GMAT Focus Audio Overview! Today we are breaking down ${body.title || 'this core topic'} so the trick clicks permanently.`,
              style: 'warm and energetic'
            },
            {
              speaker: 'FemaleHost',
              text: `Love it! What is the biggest mental shortcut and the classic trap we need to watch out for?`,
              style: 'curious and bright'
            },
            {
              speaker: 'MaleHost',
              text: `${body.summary || ''} And watch this high-frequency trap: ${body.trap || 'Always double-check boundary cases before locking in your answer.'}`,
              style: 'clear, encouraging coach'
            }
          ];
  }

  // Step 2: Synthesize 2-speaker studio podcast WAV via Gemini 3.8 Flash TTS
  let audioBase64: string | null = null;
  let mimeType = 'audio/wav';
  let ttsModelUsed = 'gemini-3.8-flash-tts';

  const maleVoice = lang === 'en' ? 'Puck' : 'Charon';
  const femaleVoice = lang === 'en' ? 'Aoede' : 'Kore';

  const ttsParts = turns.map((t) => ({
    text: t.text,
    speechMetadata: {
      speaker: t.speaker,
      style: t.style || (t.speaker === 'MaleHost' ? 'warm and confident coach' : 'curious and upbeat')
    }
  }));

  for (const model of ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts']) {
    try {
      const ttsResp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: ttsParts }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                multiSpeakerVoiceConfig: {
                  speakerVoiceConfigs: [
                    { speaker: 'MaleHost', voiceConfig: { prebuiltVoiceConfig: { voiceName: maleVoice } } },
                    { speaker: 'FemaleHost', voiceConfig: { prebuiltVoiceConfig: { voiceName: femaleVoice } } }
                  ]
                }
              }
            }
          })
        }
      );

      if (ttsResp.ok) {
        const ttsData = (await ttsResp.json()) as {
          candidates?: { content?: { parts?: { inlineData?: { mimeType?: string; data?: string } }[] } }[];
        };
        const inline = ttsData.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inline?.data) {
          audioBase64 = inline.data;
          mimeType = inline.mimeType || 'audio/wav';
          ttsModelUsed = model;
          break;
        }
      }
    } catch {
      // Try fallback model
    }
  }

  const responsePayload = JSON.stringify({
    lessonId,
    lang,
    format,
    turns,
    audioBase64,
    mimeType,
    modelUsed: ttsModelUsed,
    generatedAt: Date.now()
  });

  // Cache full episodes in Cloudflare KV for 90 days for instant replay across devices
  if (!followUp && audioBase64 && env.GMAT_SYNC) {
    try {
      await env.GMAT_SYNC.put(cacheKey, responsePayload, { expirationTtl: 60 * 60 * 24 * 90 });
    } catch {
      // Non-fatal cache miss
    }
  }

  return new Response(responsePayload, {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'X-Podcast-Cache': 'MISS'
    }
  });
};
