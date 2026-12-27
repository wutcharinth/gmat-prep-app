import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const load = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const edits = load('./ielts-audio-edits.json');
const podcast = load('../shared/ielts-audio-release.json');
const release = load('../shared/video-release.json');

for (const [lesson, edit] of Object.entries(edits)) {
  test(lesson + ' uses the edited clock and keeps its previous URL', () => {
    const id = lesson.endsWith('-en') ? lesson : lesson + '-th';
    const board = load('../shared/storyboards/' + id + '.full.json');
    const video = release.videos[id];
    assert.ok(release.originals.versions[id]);
    assert.notEqual(video.sha, release.originals.versions[id]);
    assert.ok(Math.abs(video.duration - podcast[lesson].duration) < 0.1);
    assert.ok(Math.abs(board.clipEndSec - video.duration) < 0.1);
    let prev = 0;
    for (const [a, b] of edit.removeSeconds) {
      assert.ok(prev < a && a < b);
      assert.ok(Number.isInteger(a * 24) && Number.isInteger(b * 24));
      prev = b;
    }
    let end = 0;
    for (const slide of board.slides) {
      assert.ok(Math.abs(end - slide.startSec) < 0.1);
      assert.ok(slide.endSec > slide.startSec);
      end = slide.endSec;
    }
    assert.ok(Math.abs(end - board.clipEndSec) < 0.1);
  });
}
