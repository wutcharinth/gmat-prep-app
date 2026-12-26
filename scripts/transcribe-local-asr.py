#!/usr/bin/env python3
"""
Local, free ASR transcription tool (faster-whisper + ffmpeg PCM decoding).

Produces Mac-compatible timestamped ASR JSON:
{
  "schemaVersion": 1,
  "language": "th" | "en",
  "model": "...",
  "audioPath": "...",
  "audioDurationSec": 1698.516,
  "segments": [
    { "id": 0, "start": 0.0, "end": 4.2, "text": "...", "words": [{"start": 0.0, "end": 0.5, "word": "..."}] }
  ]
}

Zero paid APIs, zero external uploads, safe for both Linux VM and macOS.
"""

import argparse
import json
import os
import subprocess
import sys
import time
import numpy as np
from faster_whisper import WhisperModel

DEFAULT_PROMPTS = {
    "en": (
        "EloFocus IELTS 2026 Master Guide, IELTS on Computer, Writing on Paper, "
        "IDP Thailand Silom 6 October 2026, Academic, General Training, Band 8.0, "
        "One Skill Retake, Listening, Reading, TFNG, YNNG, Writing Task 1, Task 2, "
        "PEEL, Speaking Part 1 Part 2 Part 3, overall band rounding .25 .75."
    ),
    "th": (
        "EloFocus คู่มือ IELTS 2026, IELTS on Computer, Writing on Paper, IDP สีลม 6 ตุลาคม 2026, "
        "Academic, General Training, Band 8.0, Band 6.5, One Skill Retake, Listening, Reading, "
        "TFNG, YNNG, Writing Task 1, Writing Task 2, PEEL, Speaking Part 1 Part 2 Part 3, "
        "ปัดเศษ .25 .75, คำศัพท์, Collocations, Overview."
    ),
}


def probe_duration(audio_path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            audio_path,
        ],
        text=True,
    ).strip()
    return float(out)


def decode_pcm_chunk(audio_path: str, start_sec: float, duration_sec: float) -> np.ndarray:
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-ss",
        f"{start_sec:.3f}",
        "-t",
        f"{duration_sec:.3f}",
        "-i",
        audio_path,
        "-f",
        "f32le",
        "-acodec",
        "pcm_f32le",
        "-ac",
        "1",
        "-ar",
        "16000",
        "-",
    ]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32)


def main() -> int:
    ap = argparse.ArgumentParser(description="Local faster-whisper ASR transcriber")
    ap.add_argument("--audio", required=True, help="Path to local audio file (.m4a/.mp3/.wav)")
    ap.add_argument("--lang", required=True, choices=["th", "en"], help="Audio language")
    ap.add_argument("--out", required=True, help="Output transcript JSON path")
    ap.add_argument("--model", default="", help="Whisper model (default: base.en for en, small for th)")
    ap.add_argument("--beam-size", type=int, default=2, help="Beam size (default: 2)")
    ap.add_argument("--threads", type=int, default=max(1, os.cpu_count() or 2), help="CPU threads")
    ap.add_argument("--start-sec", type=float, default=0.0, help="Start offset in seconds")
    ap.add_argument("--duration-sec", type=float, default=0.0, help="Max duration in seconds (0 = full file)")
    ap.add_argument("--chunk-sec", type=float, default=0.0, help="Chunk window in seconds (0 = auto: 28s for th, 210s for en)")
    ap.add_argument("--no-word-timestamps", action="store_true", help="Disable word-level timestamps for speed")
    ap.add_argument("--vad", action="store_true", help="Enable Silero VAD (disabled by default to prevent Thai clipping)")
    args = ap.parse_args()

    audio_path = os.path.abspath(os.path.expanduser(args.audio))
    if not os.path.isfile(audio_path):
        print(f"ERROR: audio file not found: {audio_path}", file=sys.stderr)
        return 1

    full_duration = probe_duration(audio_path)
    start_sec = max(0.0, args.start_sec)
    end_sec = full_duration if args.duration_sec <= 0 else min(full_duration, start_sec + args.duration_sec)
    model_name = args.model or ("base.en" if args.lang == "en" else "small")
    chunk_sec = args.chunk_sec if args.chunk_sec > 0 else (20.0 if args.lang == "th" else 210.0)
    prompt = DEFAULT_PROMPTS[args.lang]

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    t0 = time.time()
    print(f"[ASR] Loading faster-whisper model={model_name} lang={args.lang} chunk={chunk_sec:.0f}s threads={args.threads}...", flush=True)
    model = WhisperModel(model_name, device="cpu", compute_type="int8", cpu_threads=args.threads)

    all_segments = []
    seg_id = 0
    cursor = start_sec
    while cursor < end_sec - 0.05:
        win = min(chunk_sec, end_sec - cursor)
        c0 = time.time()
        pcm = decode_pcm_chunk(audio_path, cursor, win)
        if pcm.size == 0:
            break
        segments, _ = model.transcribe(
            pcm,
            language=args.lang,
            beam_size=args.beam_size,
            vad_filter=args.vad,
            word_timestamps=not args.no_word_timestamps,
            initial_prompt=None if args.lang == "th" else prompt,
            condition_on_previous_text=False,
            repetition_penalty=1.08,
            no_repeat_ngram_size=3 if args.lang == "th" else 0,
            temperature=0.0 if args.beam_size == 1 else [0.0, 0.2, 0.4],
            compression_ratio_threshold=2.4,
            no_speech_threshold=0.85,
        )
        chunk_count = 0
        for s in segments:
            text = s.text.strip()
            if not text:
                continue
            seg_start = round(min(end_sec, cursor + max(0.0, float(s.start))), 3)
            seg_end = round(min(end_sec, max(seg_start, cursor + float(s.end))), 3)
            if seg_start >= end_sec:
                continue
            words = []
            if not args.no_word_timestamps and s.words:
                for w in s.words:
                    wt = (w.word or "").strip()
                    if wt:
                        ws = round(min(end_sec, cursor + max(0.0, float(w.start))), 3)
                        we = round(min(end_sec, max(ws, cursor + float(w.end))), 3)
                        words.append({"start": ws, "end": we, "word": wt})
            all_segments.append(
                {
                    "id": seg_id,
                    "start": seg_start,
                    "end": seg_end,
                    "text": text,
                    "words": words,
                }
            )
            seg_id += 1
            chunk_count += 1

        elapsed = time.time() - c0
        print(
            f"[ASR] {args.lang} [{cursor:.0f}s..{cursor + win:.0f}s / {end_sec:.0f}s] -> "
            f"{chunk_count} segs in {elapsed:.1f}s ({win / max(elapsed, 0.1):.2f}x RT)",
            flush=True,
        )

        # Save progressive checkpoint after every chunk
        payload = {
            "schemaVersion": 1,
            "language": args.lang,
            "model": model_name,
            "audioPath": audio_path,
            "audioDurationSec": round(full_duration, 3),
            "transcribedStartSec": round(start_sec, 3),
            "transcribedEndSec": round(cursor + win, 3),
            "wordTimestamps": not args.no_word_timestamps,
            "segments": all_segments,
        }
        with open(args.out, "w", encoding="utf-8") as f:
            json.dump(payload, f, ensure_ascii=False, indent=2)

        cursor += win

    print(f"[ASR] Done: {len(all_segments)} segments saved to {args.out} in {time.time() - t0:.1f}s", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
