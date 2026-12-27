"""Apply the approved edits to one lossless copy of the original NotebookLM file.

Usage: python3 scripts/edit-ielts-audio.py LESSON_ID ORIGINAL.m4a OUTPUT.m4a
Use the output as both the podcast and the renderer's --audio input.
Cut points refer to the original timeline and are snapped to 24 fps.
"""
import hashlib
import json
import subprocess
import sys
from pathlib import Path


def edit(lesson, source, output):
    spec = json.loads(Path(__file__).with_name("ielts-audio-edits.json").read_text())[lesson]
    if hashlib.sha256(source.read_bytes()).hexdigest() != spec["originalSha256"]:
        raise ValueError("Unexpected source audio")
    cuts = spec["removeSeconds"]
    filters = []
    names = []
    start = 0
    for index, (end, resume) in enumerate(cuts + [(None, None)]):
        graph = f"[0:a]atrim=start={start}"
        if end is not None:
            if not start < end < resume:
                raise ValueError("Invalid cut order")
            graph += f":end={end}"
        graph += ",asetpts=PTS-STARTPTS"
        if index:
            graph += ",afade=t=in:d=0.009"
        if end is not None:
            graph += f",afade=t=out:st={end-start-.009}:d=0.009"
        names.append(f"[s{index}]")
        filters.append(graph + names[-1])
        pickup = spec.get("insertFromSource", {}).get(str(index))
        if pickup:
            a, b = pickup
            names.append(f"[insert{index}]")
            filters.append(
                f"[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,"
                f"afade=t=in:d=0.009,afade=t=out:st={b-a-.009}:d=0.009" + names[-1]
            )
        start = resume
    filters.append("".join(names) + f"concat=n={len(names)}:v=0:a=1[a]")
    subprocess.run([
        "ffmpeg", "-n", "-v", "error", "-i", source, "-filter_complex",
        ";".join(filters), "-map", "[a]", "-c:a", "aac", "-b:a", "112k",
        "-movflags", "faststart", output
    ], check=True)


if __name__ == "__main__":
    edit(sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]))
