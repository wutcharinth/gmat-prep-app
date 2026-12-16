// Read duration without decoding the audio. Unsupported codecs leave it unset.
export function recordedAudioDuration(buffer: ArrayBuffer): number | undefined {
  const view = new DataView(buffer);
  const fourCC = (at: number) => String.fromCharCode(
    view.getUint8(at), view.getUint8(at + 1), view.getUint8(at + 2), view.getUint8(at + 3)
  );
  const seconds = (duration: number, scale: number) => {
    const s = duration / scale;
    return Number.isFinite(s) && s >= 1 && s <= 86400 ? Math.round(s) : undefined;
  };
  function findBox(start: number, end: number, wanted: string) {
    for (let pos = start; pos + 8 <= end;) {
      let length = view.getUint32(pos);
      const type = fourCC(pos + 4);
      let head = 8;
      if (length === 1) {
        if (pos + 16 > end) break;
        length = Number(view.getBigUint64(pos + 8));
        head = 16;
      } else if (length === 0) {
        length = end - pos;
      }
      if (length < head || !Number.isSafeInteger(length) || pos + length > end) break;
      if (type === wanted) return { start: pos + head, end: pos + length };
      pos += length;
    }
  }
  if (buffer.byteLength >= 12 && fourCC(0) === 'RIFF' && fourCC(8) === 'WAVE') {
    let byteRate = 0, dataSize: number | undefined;
    for (let pos = 12; pos + 8 <= buffer.byteLength;) {
      const type = fourCC(pos);
      const length = view.getUint32(pos + 4, true);
      if (pos + 8 + length > buffer.byteLength) return;
      if (type === 'fmt ' && length >= 16) byteRate = view.getUint32(pos + 16, true);
      if (type === 'data') dataSize = length;
      if (byteRate && dataSize !== undefined) return seconds(dataSize, byteRate);
      pos += 8 + length + (length % 2);
    }
    return;
  }
  const moov = findBox(0, buffer.byteLength, 'moov');
  const mvhd = moov && findBox(moov.start, moov.end, 'mvhd');
  if (!mvhd || mvhd.start + 20 > mvhd.end) return;
  const v = view.getUint8(mvhd.start);
  if (v === 0) return seconds(view.getUint32(mvhd.start + 16), view.getUint32(mvhd.start + 12));
  if (v === 1 && mvhd.start + 32 <= mvhd.end) {
    return seconds(Number(view.getBigUint64(mvhd.start + 24)), view.getUint32(mvhd.start + 20));
  }
}
