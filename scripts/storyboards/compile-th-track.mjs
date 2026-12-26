// Usage: node scripts/storyboards/compile-th-track.mjs scripts/storyboards/ep02.th.txt <local-ASR.json>
// Absolute seconds are curated from each language’s own conversation. A ~pattern additionally
// guards a reveal against an ASR word. Never infer a timing from another language.
import fs from 'node:fs';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';
import { loadAsrTranscriptFile, findCueTimestamp } from '../lib/asr-adapter.mjs';

const [file, transcriptPath] = process.argv.slice(2);
const lang = file.endsWith('.en.txt') ? 'en' : 'th';
const [header, ...rows] = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
const [episodeId, num, title, audioEnd] = header.split('|');
const asr = loadAsrTranscriptFile(transcriptPath);
const words = asr.segments.flatMap(s => s.words);
if (!words.length) throw Error('Word timestamps required for ' + episodeId);

function content(values, offsets, chart) {
  if (values.every(v => v.includes('/@'))) {
    const rows = values.map(v => {
      const [label, left, right] = v.split('/@');
      if (!label || !left || !right) throw Error('Incomplete comparison ' + v);
      return { label, left, right };
    });
    const fields = { kind: 'comparison', leftTitle: lang === 'en' ? 'Evidence' : 'หลักฐาน', rightTitle: lang === 'en' ? 'Implication' : 'สิ่งที่สรุปได้', rows, revealOffsetsSec: offsets };
    if (chart) {
      [fields.leftTitle, fields.rightTitle] = chart.split('/');
      const data = rows.flatMap(r => [Number(r.left), Number(r.right)]);
      fields.barMax = Math.max(...data);
      if (!fields.rightTitle || !data.every(Number.isFinite) || Math.min(...data) < 0 || !fields.barMax)
        throw Error('Invalid paired bar data');
    }
    return fields;
  }
  if (values.every(v => v.includes(':'))) {
    const nodes = values.map(s => ({ title: s.slice(0, s.indexOf(':')), detail: s.slice(s.indexOf(':') + 1) }));
    return { kind: 'diagram', nodes, revealOffsetsSec: offsets };
  }
  return { kind: 'statement', lines: values, lineOffsetsSec: offsets };
}

let section = title;
const rawSlides = rows.map((line, i) => {
  const [t, heading, ...items] = line.split('|');
  const startSec = Number(t);
  const end = Number(rows[i + 1]?.split('|')[0] || asr.durationSec);
  const [h, chart] = heading.split('@@');
  const [label, topic] = h.split('>');
  if (topic) section = label;
  const base = { id: 'ep' + num + '-' + lang + '-' + (i + 1), startSec, eyebrow: section, headline: topic || h };
  const offsets = [], values = [], patterns = [];
  for (const item of items) {
    const [cue, ...text] = item.split(' ');
    const [at, pattern] = cue.split('~');
    const target = Number(at);
    const hit = pattern && findCueTimestamp(asr, pattern, { minSec: startSec - 1, maxSec: end + 1 });
    if (pattern && !hit) throw Error(line + ' missing ' + pattern);
    const word = words.find(w => w.end >= target && w.end <= target + 0.6);
    const sec = Math.max(target, word?.end || target, hit ? hit.sec + 0.35 : 0);
    if (!(sec > startSec && sec < end - 0.5) || !text.length) throw Error(line + ' ' + sec);
    offsets.push(Number((sec - startSec).toFixed(2)));
    values.push(text.join(' '));
    patterns.push(pattern || null);
  }
  if (patterns.some(Boolean)) base.guardEvidence = patterns;
  return { ...base, ...content(values, offsets, chart) };
});

compileEpisodeStoryboard({
  audioEndSec: audioEnd ? Number(audioEnd) : undefined,
  episodeId, epNumber: Number(num), title, lang,
  headerLabel: 'EP ' + num + ' · ' + title + ' (' + lang.toUpperCase() + ')', targetBadge: 'IELTS',
  transcriptPath, outPath: 'shared/storyboards/' + episodeId + '-' + lang + '.full.json', rawSlides
});
