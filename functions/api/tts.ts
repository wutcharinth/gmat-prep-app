interface Env {
  ELEVENLABS_API_KEY?: string;
  GEMINI_API_KEY?: string;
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
    styleHint: 'Warm, articulate Thai male GMAT coach speaking naturally, clearly, and encouragingly'
  },
  'male-en': {
    id: 'nnthePCX6vYRLXKINRBo',
    label: 'Male Eng',
    gender: 'male',
    lang: 'en',
    geminiVoice: 'Puck',
    styleHint: 'Warm, confident male GMAT coach speaking clear English at a natural study pace'
  },
  'female-th': {
    id: 'hpp4J3VqNfWAUOO0d1Us', // Bella — Professional, Bright, Warm (multilingual v2)
    label: 'Female Thai',
    gender: 'female',
    lang: 'th',
    geminiVoice: 'Kore',
    styleHint: 'Warm, bright, articulate Thai female GMAT educator speaking naturally, clearly, and encouragingly'
  },
  'female-en': {
    id: 'EXAVITQu4vr4xnSDxMaL', // Sarah — Mature, Reassuring, Confident
    label: 'Female Eng',
    gender: 'female',
    lang: 'en',
    geminiVoice: 'Aoede',
    styleHint: 'Warm, reassuring, articulate female GMAT educator speaking clear English at a natural study pace'
  }
};

// Backward-compatible aliases for any cached older sessions
const PROFILE_ALIAS: Record<string, string> = {
  'oui-th': 'male-th',
  'oui-en': 'male-en'
};

function base64ToUint8Array(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;

  let body: { text?: string; voiceProfile?: string; voiceId?: string; lang?: string };
  try {
    body = (await request.json()) as { text?: string; voiceProfile?: string; voiceId?: string; lang?: string };
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  const text = (body.text ?? '').trim().slice(0, 1400);
  if (!text) {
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

  // 1. Primary: ElevenLabs multilingual voices (Male Thai / Male Eng / Female Thai / Female Eng)
  if (env.ELEVENLABS_API_KEY) {
    try {
      const elResp = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(elevenVoiceId)}`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': env.ELEVENLABS_API_KEY.trim(),
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg'
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.48,
              similarity_boost: 0.8
            }
          })
        }
      );

      if (elResp.ok) {
        return new Response(elResp.body, {
          status: 200,
          headers: {
            'Content-Type': 'audio/mpeg',
            'Cache-Control': 'public, max-age=86400',
            'X-TTS-Provider': `elevenlabs:${chosen.label}`
          }
        });
      }
    } catch {
      // Fall through cleanly to Gemini 3.8 Neural TTS
    }
  }

  // 2. High-quality Neural Studio Fallback: Gemini 3.8 Flash-Lite TTS (132 languages incl. Thai & English)
  if (env.GEMINI_API_KEY) {
    try {
      const gmUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent`;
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
                  text,
                  speechMetadata: { style: chosen.styleHint }
                }
              ]
            }
          ],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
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
          return new Response(audioBytes, {
            status: 200,
            headers: {
              'Content-Type': inline.mimeType || 'audio/wav',
              'Cache-Control': 'public, max-age=86400',
              'X-TTS-Provider': `gemini-3.8-flash-lite-tts:${chosen.label}`
            }
          });
        }
      }
    } catch {
      // Fall through to client Web Speech fallback
    }
  }

  return new Response(JSON.stringify({ error: 'TTS providers unavailable' }), {
    status: 502,
    headers: { 'Content-Type': 'application/json' }
  });
};
