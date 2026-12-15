interface Env {
  ELEVENLABS_API_KEY?: string;
  GEMINI_API_KEY?: string;
}

const VOICE_MAP: Record<string, { id: string; label: string; geminiVoice: string }> = {
  'oui-th': {
    id: 'd2sp22XmLZjgH0d7NWap',
    label: 'Oui Wutcharin Thai',
    geminiVoice: 'Charon'
  },
  'oui-en': {
    id: 'nnthePCX6vYRLXKINRBo',
    label: 'Oui Wutcharin',
    geminiVoice: 'Puck'
  }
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
  const profileKey =
    body.voiceProfile && VOICE_MAP[body.voiceProfile]
      ? body.voiceProfile
      : lang === 'th'
        ? 'oui-th'
        : 'oui-en';
  const chosen = VOICE_MAP[profileKey];
  const elevenVoiceId = body.voiceId || chosen.id;

  // 1. Primary: ElevenLabs custom cloned voices (Oui Wutcharin Thai / Oui Wutcharin)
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

  // 2. High-quality Neural Studio Fallback: Gemini 3.8 Flash-Lite TTS (132 languages incl. Thai)
  if (env.GEMINI_API_KEY) {
    try {
      const gmUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY.trim())}`;
      const styleHint =
        lang === 'th'
          ? 'Warm, articulate Thai male GMAT coach speaking naturally, clearly, and encouragingly'
          : 'Warm, confident GMAT coach speaking clearly and encouragingly at a natural study pace';

      const gmResp = await fetch(gmUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text,
                  speechMetadata: { style: styleHint }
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
              'X-TTS-Provider': 'gemini-3.8-flash-lite-tts'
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
