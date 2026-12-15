interface Env {
  ELEVENLABS_API_KEY?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  const apiKey = env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'ELEVENLABS_API_KEY not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  let body: { text?: string; voiceId?: string; lang?: string };
  try {
    body = (await request.json()) as { text?: string; voiceId?: string; lang?: string };
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  const text = (body.text ?? '').trim().slice(0, 1200);
  if (!text) {
    return new Response(JSON.stringify({ error: 'Text is required' }), { status: 400 });
  }

  // Default to Sarah (multilingual natural voice) or George
  const voiceId = body.voiceId || 'EXAVITQu4vr4xnSDxMaL';

  const elResp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg'
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        stability: 0.48,
        similarity_boost: 0.78
      }
    })
  });

  if (!elResp.ok) {
    return new Response(JSON.stringify({ error: 'ElevenLabs synthesis failed', status: elResp.status }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(elResp.body, {
    status: 200,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=86400'
    }
  });
};
