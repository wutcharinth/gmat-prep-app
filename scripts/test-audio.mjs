// Run with Node 22.18+ via node --test scripts/test-audio.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { playableAudio, speakText, splitIntoSpeechChunks, stopVoicePlayback } from '../src/utils/voice.ts';
import { onRequestPost } from '../functions/api/podcast.ts';

function fakeSpeech(speak) {
  globalThis.window = { speechSynthesis: { speak, cancel() {} }, SpeechSynthesisUtterance: class {
    constructor(text) { this.text = text; }
  } };
}

test('long fallback reads beyond 1800 characters and ends only after the last part', async () => {
  const script = 'Review each assumption and explain why it matters. '.repeat(90) + 'Final step.';
  const parts = [];
  let requests = 0;
  globalThis.fetch = async () => { requests++; return new Response(null, {status: 503}); };
  fakeSpeech(u => { parts.push(u.text); queueMicrotask(() => u.onend()); });
  await new Promise(resolve => { void speakText(script, 'en', resolve); });
  assert.equal(requests, 1);
  assert.equal(parts.join(' '), script);
  assert.ok(parts.every(part => part.length <= 170));
});

test('failed network and decode chunks finish in sequence before the next audio', async () => {
  const script = ['First', 'Second', 'Third', 'Fourth'].map(word => word + ' idea'.repeat(70) + '.').join(' ');
  assert.equal(splitIntoSpeechChunks(script, 460).length, 4);
  const heard = [];
  let n = 0;
  let playback = 0;
  globalThis.fetch = async () => ++n === 2 ? new Response(null, {status: 503})
    : new Response('audio', {headers: {'Content-Type': 'audio/wav'}});
  globalThis.Audio = class {
    async play() {
      if (++playback === 2) throw Error('Decode error');
      heard.push(playback === 1 ? 'First' : 'Fourth');
      this.onended();
    }
  };
  fakeSpeech(u => setTimeout(() => {
    if (/^(Second|Third)/.test(u.text)) heard.push(u.text.split(' ')[0]);
    u.onend();
  }, 1));
  await new Promise(resolve => { void speakText(script, 'en', resolve); });
  assert.deepEqual(heard, ['First','Second','Third','Fourth']);
});

test('stopping Web Speech prevents late callbacks from restarting it', async () => {
  const pending = [];
  let ended = 0;
  globalThis.fetch = async () => new Response(null, {status: 503});
  fakeSpeech(u => pending.push(u));
  await speakText('การทบทวน '.repeat(300), 'th', () => ended++);
  stopVoicePlayback();
  pending[0].onend();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(pending.length, 1);
  assert.equal(ended, 1);
});

test('raw speech gets a playable WAV header and compressed audio passes through', async () => {
  const wav = playableAudio(new Blob([new Uint8Array(24000)], {type:'audio/L16;codec=pcm;rate=16000'}));
  const view = new DataView(await wav.arrayBuffer());
  assert.equal(wav.type, 'audio/wav');
  assert.equal(view.getUint32(24, true), 16000);
  assert.equal(view.getUint32(40, true), 24000);
  const mp3 = new Blob(['encoded'], {type:'audio/mpeg'});
  assert.equal(playableAudio(mp3), mp3);
});

test('deep dives retain fourteen exchanges and never cache a short fallback', async () => {
  let length = 14;
  const cached = [];
  const env = { GEMINI_API_KEY: 'mock', GMAT_SYNC: {
    get: async () => null, put: async key => cached.push(key)
  }};
  globalThis.fetch = async (_, init) => {
    const speech = JSON.parse(init.body).generationConfig.speechConfig;
    const part = speech ? {inlineData:{data:'AQI='}} :
      {text:JSON.stringify(Array.from({length}, (_,i) => ({text:'Example ' + i})))};
    return Response.json({candidates:[{content:{parts:[part]}}]});
  };
  const request = () => new Request('https://example.test/api/podcast', {
    method:'POST',body:JSON.stringify({lang:'en',lessonId:'demo'})
  });
  const full = await onRequestPost({request:request(),env});
  assert.equal((await full.json()).turns.length, 14);
  length = 3;
  const short = await onRequestPost({request:request(),env});
  assert.equal(short.status, 503);
  assert.deepEqual(cached,['podcast:v3:demo:en:deep_dive']);
});
