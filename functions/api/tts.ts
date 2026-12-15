interface Env {
  ELEVENLABS_API_KEY?: string;
  GEMINI_API_KEY?: string;
  GMAT_SYNC?: {
    get(key: string, type: 'arrayBuffer'): Promise<ArrayBuffer | null>;
    getWithMetadata(key: string, type: 'arrayBuffer'): Promise<{ value: ArrayBuffer | null; metadata: Record<string, string> | null }>;
    put(key: string, value: ArrayBuffer | Uint8Array, opts?: { expirationTtl?: number; metadata?: Record<string, string> }): Promise<void>;
  };
}

interface VoiceConfig {
  id: string;
  label: string;
  gender: 'male' | 'female';
  lang: 'th' | 'en';
  geminiVoice: string;
  styleHint: string;
}

const VOICE_MAP: Record<string, VoiceConfig> = {
  'male-th': {
    id: 'd2sp22XmLZjgH0d7NWap',
    label: 'Male Thai',
    gender: 'male',
    lang: 'th',
    geminiVoice: 'Charon',
    styleHint: 'warm, clear, conversational'
  },
  'male-en': {
    id: 'nnthePCX6vYRLXKINRBo',
    label: 'Male Eng',
    gender: 'male',
    lang: 'en',
    geminiVoice: 'Puck',
    styleHint: 'warm, confident, conversational'
  },
  'female-th': {
    id: 'hpp4J3VqNfWAUOO0d1Us',
    label: 'Female Thai',
    gender: 'female',
    lang: 'th',
    geminiVoice: 'Kore',
    styleHint: 'warm, friendly, conversational'
  },
  'female-en': {
    id: 'EXAVITQu4vr4xnSDxMaL',
    label: 'Female Eng',
    gender: 'female',
    lang: 'en',
    geminiVoice: 'Aoede',
    styleHint: 'reassuring, clear, conversational'
  }
};

const PROFILE_ALIAS: Record<string, string> = {
  'oui-th': 'male-th',
  'oui-en': 'male-en'
};

/**
 * Normalize GMAT math symbols, formulas, and markdown so TTS voices read smoothly
 * and naturally instead of stumbling or sounding mechanical.
 */
function normalizeForSpeech(raw: string, lang: 'th' | 'en'): string {
  let s = raw
    .replace(/\*\*|__|`|#{1,6}\s*/g, '')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\times/g, lang === 'th' ? ' คูณ ' : ' times ')
    .replace(/\\cdot/g, lang === 'th' ? ' คูณ ' : ' times ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, lang === 'th' ? '$1 ส่วน $2' : '$1 over $2')
    .replace(/\\sqrt\{([^}]+)\}/g, lang === 'th' ? 'รากที่สองของ $1' : 'square root of $1')
    .replace(/\\le|\\leq/g, lang === 'th' ? ' น้อยกว่าหรือเท่ากับ ' : ' less than or equal to ')
    .replace(/\\ge|\\geq/g, lang === 'th' ? ' มากกว่าหรือเท่ากับ ' : ' greater than or equal to ')
    .replace(/\\rightarrow/g, lang === 'th' ? ' นำไปสู่ ' : ' leads to ');

  if (lang === 'th') {
    s = s
      .replace(/(\d)\s*[–—-]\s*(\d)/g, '$1 ถึง $2')
      .replace(/705\+/g, '705 บวก')
      .replace(/675\+/g, '675 บวก')
      .replace(/695\+/g, '695 บวก')
      .replace(/⇒|→|⟶/g, ' จะได้ว่า ')
      .replace(/⇔/g, ' ก็ต่อเมื่อ ')
      .replace(/≠/g, ' ไม่เท่ากับ ')
      .replace(/≤/g, ' น้อยกว่าหรือเท่ากับ ')
      .replace(/≥/g, ' มากกว่าหรือเท่ากับ ')
      .replace(/×/g, ' คูณ ')
      .replace(/÷/g, ' หารด้วย ')
      .replace(/√/g, 'รากที่สองของ ')
      .replace(/²/g, ' กำลังสอง')
      .replace(/³/g, ' กำลังสาม')
      .replace(/⁴/g, ' กำลังสี่')
      .replace(/¹/g, ' กำลังหนึ่ง')
      .replace(/•|\|/g, ', ')
      .replace(/\s+/g, ' ');
  } else {
    s = s
      .replace(/\|([^|]{1,24})\|/g, 'absolute value of $1')
      .replace(/⌊([^⌋]+)⌋/g, 'floor of $1')
      .replace(/\b(\w+)!/g, '$1 factorial')
      .replace(/\bnC_?r\b/g, 'n choose r')
      .replace(/\bnP_?r\b/g, 'n permute r')
      .replace(/\bkm\/hr?\b/gi, 'kilometers per hour')
      .replace(/\bAD\s*\/\s*BCE\b/g, 'A D over B C E')
      .replace(/(\d)\s*[–—-]\s*(\d)/g, '$1 to $2')
      .replace(/705\+/g, '705 plus')
      .replace(/675\+/g, '675 plus')
      .replace(/695\+/g, '695 plus')
      .replace(/⇒|→|⟶/g, ', which gives ')
      .replace(/⇔/g, ' if and only if ')
      .replace(/≠/g, ' is not equal to ')
      .replace(/≤/g, ' less than or equal to ')
      .replace(/≥/g, ' greater than or equal to ')
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ')
      .replace(/√/g, 'square root of ')
      .replace(/²/g, ' squared')
      .replace(/³/g, ' cubed')
      .replace(/⁴/g, ' to the fourth')
      .replace(/¹/g, ' to the first')
      .replace(/—/g, ', ')
      .replace(/•|\|/g, ', ')
      .replace(/\s+/g, ' ');
  }

  return s.trim();
}

function base64ToUint8Array(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 28);
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
  waitUntil?: (p: Promise<unknown>) => void;
}) => {
  const { request, env } = context;
  const cachePut = (key: string, data: ArrayBuffer | Uint8Array, contentType: string, provider: string) => {
    if (!env.GMAT_SYNC) return;
    const len = data.byteLength;
    if (len <= 200 || len >= 10 * 1024 * 1024) return;
    const p = env.GMAT_SYNC
      .put(key, data, { expirationTtl: 60 * 60 * 24 * 30, metadata: { contentType, provider } })
      .catch(() => {});
    if (typeof context.waitUntil === 'function') {
      context.waitUntil(p);
    }
  };

  let body: { text?: string; voiceProfile?: string; voiceId?: string; lang?: string };
  try {
    body = (await request.json()) as { text?: string; voiceProfile?: string; voiceId?: string; lang?: string };
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  const rawText = (body.text ?? '').trim().slice(0, 4800);
  if (!rawText) {
    return new Response(JSON.stringify({ error: 'Text is required' }), { status: 400 });
  }

  const lang = body.lang === 'en' ? 'en' : 'th';
  const normalizedReq = body.voiceProfile ? (PROFILE_ALIAS[body.voiceProfile] || body.voiceProfile) : '';
  const profileKey =
    normalizedReq && VOICE_MAP[normalizedReq]
      ? normalizedReq
      : lang === 'th'
        ? 'male-th'
        : 'male-en';
  const chosen = VOICE_MAP[profileKey];
  const elevenVoiceId = body.voiceId || chosen.id;
  const spokenText = normalizeForSpeech(rawText, chosen.lang);

  // 0. Check Cloudflare KV Audio Cache (instant replay & saves ElevenLabs/Gemini quota!)
  const cacheKey = `tts_v5:${profileKey}:${elevenVoiceId}:${await sha256Hex(spokenText)}`;
  if (env.GMAT_SYNC) {
    try {
      const hit = await env.GMAT_SYNC.getWithMetadata(cacheKey, 'arrayBuffer');
      if (hit?.value && hit.value.byteLength > 200) {
        return new Response(hit.value, {
          status: 200,
          headers: {
            'Content-Type': hit.metadata?.contentType || 'audio/mpeg',
            'Cache-Control': 'public, max-age=86400',
            'X-TTS-Provider': `${hit.metadata?.provider || 'cached'}:HIT`
          }
        });
      }
    } catch {
      // Proceed to synthesize
    }
  }

  let elDiag = '';

  // 1. Primary: ElevenLabs Latest Models with Official Thai & English Support!
  //    (a) Eleven v4 (/v1/text-to-dialogue, 90+ languages incl. Thai, most natural & expressive)
  //    (b) Eleven v3 (/v1/text-to-speech/{id}, 70+ languages incl. Thai, language_code enforced)
  if (env.ELEVENLABS_API_KEY) {
    const elKey = env.ELEVENLABS_API_KEY.trim();

    // 1a. Try Eleven v4 via Text to Dialogue API (supports single-speaker & 90+ langs incl. Thai)
    try {
      const v4Resp = await fetch('https://api.elevenlabs.io/v1/text-to-dialogue?output_format=mp3_44100_128', {
        method: 'POST',
        headers: {
          'xi-api-key': elKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg'
        },
        body: JSON.stringify({
          model_id: 'eleven_v4',
          language_code: chosen.lang,
          apply_text_normalization: 'auto',
          inputs: [
            {
              text: spokenText.slice(0, 1950),
              voice_id: elevenVoiceId
            }
          ]
        })
      });

      if (v4Resp.ok) {
        const bytes = await v4Resp.arrayBuffer();
        const provider = `elevenlabs-v4:${chosen.label}`;
        cachePut(cacheKey, bytes, 'audio/mpeg', provider);
        return new Response(bytes, {
          status: 200,
          headers: {
            'Content-Type': 'audio/mpeg',
            'Cache-Control': 'public, max-age=86400',
            'X-TTS-Provider': provider
          }
        });
      } else {
        const errBody = await v4Resp.text().catch(() => '');
        const codeMatch = errBody.match(/"status"\s*:\s*"([^"]+)"/) || errBody.match(/"code"\s*:\s*"([^"]+)"/);
        elDiag = `v4:${v4Resp.status}:${codeMatch ? codeMatch[1] : 'err'}`;
      }
    } catch {
      elDiag = 'v4:network_err';
    }

    // 1b. Try Eleven v3 via standard Text to Speech API (70+ languages incl. Thai!)
    try {
      const v3Resp = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(elevenVoiceId)}?output_format=mp3_44100_128`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': elKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg'
          },
          body: JSON.stringify({
            text: spokenText,
            model_id: 'eleven_v3',
            language_code: chosen.lang,
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.78
            }
          })
        }
      );

      if (v3Resp.ok) {
        const bytes = await v3Resp.arrayBuffer();
        const provider = `elevenlabs-v3:${chosen.label}`;
        cachePut(cacheKey, bytes, 'audio/mpeg', provider);
        return new Response(bytes, {
          status: 200,
          headers: {
            'Content-Type': 'audio/mpeg',
            'Cache-Control': 'public, max-age=86400',
            'X-TTS-Provider': provider
          }
        });
      } else {
        const errBody = await v3Resp.text().catch(() => '');
        const codeMatch = errBody.match(/"status"\s*:\s*"([^"]+)"/) || errBody.match(/"code"\s*:\s*"([^"]+)"/);
        elDiag += `${elDiag ? ';' : ''}v3:${v3Resp.status}:${codeMatch ? codeMatch[1] : 'err'}`;
      }
    } catch {
      elDiag += `${elDiag ? ';' : ''}v3:network_err`;
    }
  }

  // 2. High-quality Studio Fallback: Full Gemini 3.8 Flash TTS first (with runaway-duration guard), then Flash-Lite TTS
  if (env.GEMINI_API_KEY) {
    const bcp47 = chosen.lang === 'th' ? 'th-TH' : 'en-US';
    // Guard against occasional generative TTS looping: max ~1.8x normal speaking time
    const maxAllowedSec = Math.max(48, Math.ceil(spokenText.length * 0.115));
    const attempts = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
    let fallbackBytes: Uint8Array | null = null;
    let fallbackMime = 'audio/wav';
    let fallbackProvider = '';

    for (const model of attempts) {
      try {
        const gmUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
        const gmResp = await fetch(gmUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': env.GEMINI_API_KEY.trim()
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: spokenText,
                    speechMetadata: { style: chosen.styleHint }
                  }
                ]
              }
            ],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                languageCode: bcp47,
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: chosen.geminiVoice }
                }
              }
            }
          })
        });

        if (gmResp.ok) {
          const data = (await gmResp.json()) as {
            candidates?: { content?: { parts?: { inlineData?: { mimeType?: string; data?: string } }[] } }[];
          };
          const inline = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;
          if (inline?.data) {
            const audioBytes = base64ToUint8Array(inline.data);
            const mimeType = inline.mimeType || 'audio/wav';
            const provider = `${model}:${chosen.label}`;
            const estWavSec = mimeType.includes('wav') ? (audioBytes.byteLength - 44) / 48000 : 0;

            if (estWavSec > maxAllowedSec) {
              // Keep shortest fallback only if all retries fail, but do NOT cache runaway audio
              if (!fallbackBytes || audioBytes.byteLength < fallbackBytes.byteLength) {
                fallbackBytes = audioBytes;
                fallbackMime = mimeType;
                fallbackProvider = provider;
              }
              continue;
            }

            cachePut(cacheKey, audioBytes, mimeType, provider);
            return new Response(audioBytes, {
              status: 200,
              headers: {
                'Content-Type': mimeType,
                'Cache-Control': 'public, max-age=86400',
                'X-TTS-Provider': provider,
                ...(elDiag ? { 'X-ElevenLabs-Diag': elDiag } : {})
              }
            });
          }
        }
      } catch {
        // Try next Gemini model
      }
    }

    if (fallbackBytes) {
      return new Response(fallbackBytes, {
        status: 200,
        headers: {
          'Content-Type': fallbackMime,
          'Cache-Control': 'no-store',
          'X-TTS-Provider': `${fallbackProvider}:UNVERIFIED`,
          ...(elDiag ? { 'X-ElevenLabs-Diag': elDiag } : {})
        }
      });
    }
  }

  return new Response(JSON.stringify({ error: 'TTS providers unavailable', diag: elDiag }), {
    status: 502,
    headers: { 'Content-Type': 'application/json' }
  });
};
