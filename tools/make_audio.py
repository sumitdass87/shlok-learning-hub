"""Make the natural Hindi and Odia word clips for Shlok's Learning Hub.

Run on a PC with internet, from the site folder:
    pip install edge-tts
    python tools/make_audio.py

It reads tools/audio-words.json, saves one MP3 per word in assets/audio/<section>/<lang>/<id>.mp3,
and writes assets/js/audio-clips.js listing the clips that exist, so the pages only try those.
The website itself never contacts any voice service; it only plays these saved files.
Re-run with --force to remake clips after changing a spelling.
"""
import asyncio
import json
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
WORDS = ROOT / "tools" / "audio-words.json"
AUDIO = ROOT / "assets" / "audio"
MANIFEST = ROOT / "assets" / "js" / "audio-clips.js"

# Preferred voices, best first. Female voices, gentle for a young listener.
WANTED = {
    "hi": ["hi-IN-SwaraNeural", "hi-IN-MadhurNeural"],
    "or": ["or-IN-SubhasiniNeural", "or-IN-SukantNeural"],
}
RATE = "-15%"  # a little slower for a 4-year-old


async def main(force: bool) -> None:
    available = {v["ShortName"] for v in await edge_tts.list_voices()}
    voices = {}
    for lang, names in WANTED.items():
        voices[lang] = next((n for n in names if n in available), None)
        print(f"{lang}: {voices[lang] or 'NO VOICE AVAILABLE'}")

    words = json.loads(WORDS.read_text(encoding="utf-8"))
    made = skipped = failed = 0
    for w in words:
        voice = voices.get(w["lang"])
        if not voice:
            skipped += 1
            continue
        out = AUDIO / w["section"] / w["lang"] / f"{w['id']}.mp3"
        if out.exists() and out.stat().st_size > 0 and not force:
            continue
        out.parent.mkdir(parents=True, exist_ok=True)
        try:
            await edge_tts.Communicate(w["text"], voice, rate=RATE).save(str(out))
            made += 1
            print(f"  made {out.relative_to(ROOT)}  ({w['en']} = {w['text']})")
        except Exception as e:  # keep going; the page falls back for any missing clip
            failed += 1
            print(f"  FAILED {w['section']}/{w['lang']}/{w['id']}: {e}")

    clips = {}
    for w in words:
        f = AUDIO / w["section"] / w["lang"] / f"{w['id']}.mp3"
        if f.exists() and f.stat().st_size > 0:
            clips[f"{w['section']}:{w['lang']}:{w['id']}"] = f.relative_to(ROOT).as_posix()
    MANIFEST.write_text(
        "// Made by tools/make_audio.py. Lists the saved Hindi and Odia word clips.\n"
        "// Voices: " + ", ".join(f"{k}={v}" for k, v in voices.items() if v) + "\n"
        "const AUDIO_CLIPS = " + json.dumps(clips, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    print(f"Done: {made} made, {skipped} skipped (no voice), {failed} failed, {len(clips)} clips listed.")


if __name__ == "__main__":
    asyncio.run(main("--force" in sys.argv))
