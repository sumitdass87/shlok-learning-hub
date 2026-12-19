"""Make natural Odia word clips with AI4Bharat Indic Parler-TTS (runs on this PC, no internet once downloaded).

One-time setup (the model is free but gated: log in to Hugging Face and accept its terms first):
    pip install git+https://github.com/huggingface/parler-tts.git soundfile lameenc
    hf auth login

Run from the site folder:
    python tools/make_odia_audio.py            # makes missing Odia clips
    python tools/make_odia_audio.py --force    # remakes all Odia clips
    python tools/make_odia_audio.py --only numbers:3 objects:cup   # remake a few

Saves assets/audio/<section>/or/<id>.mp3 and refreshes assets/js/audio-clips.js.
"""
import json
import sys
from pathlib import Path

import numpy as np
import torch
import lameenc
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer

ROOT = Path(__file__).resolve().parent.parent
WORDS = ROOT / "tools" / "audio-words.json"
AUDIO = ROOT / "assets" / "audio"
MODEL = "ai4bharat/indic-parler-tts"
SPEAKER = "Debjani"  # AI4Bharat's recommended female Odia speaker (Manas is the male one)
DESCRIPTION = (f"{SPEAKER} speaks slowly and clearly with a warm, cheerful and expressive voice, "
               "in a very close-sounding environment with no background noise. "
               "The recording is of very high quality.")


def trim(audio: np.ndarray, sr: int) -> np.ndarray:
    """Cut leading/trailing near-silence, keep a short pad."""
    level = np.abs(audio)
    thresh = max(level.max() * 0.03, 1e-4)
    idx = np.where(level > thresh)[0]
    if len(idx) == 0:
        return audio
    pad = int(0.12 * sr)
    return audio[max(idx[0] - pad, 0): min(idx[-1] + pad, len(audio))]


def to_mp3(audio: np.ndarray, sr: int, path: Path) -> None:
    pcm = (np.clip(audio, -1, 1) * 32767).astype(np.int16)
    enc = lameenc.Encoder()
    enc.set_bit_rate(64)
    enc.set_in_sample_rate(sr)
    enc.set_channels(1)
    enc.set_quality(2)
    path.write_bytes(enc.encode(pcm.tobytes()) + enc.flush())


def write_manifest(words) -> int:
    clips = {}
    for w in words:
        f = AUDIO / w["section"] / w["lang"] / f"{w['id']}.mp3"
        if f.exists() and f.stat().st_size > 0:
            clips[f"{w['section']}:{w['lang']}:{w['id']}"] = f.relative_to(ROOT).as_posix()
    (ROOT / "assets" / "js" / "audio-clips.js").write_text(
        "// Made by tools/make_audio.py and tools/make_odia_audio.py. Lists the saved word clips.\n"
        "// Voices: Hindi = Microsoft hi-IN-SwaraNeural (edge-tts); Odia = AI4Bharat Indic Parler-TTS, "
        f"speaker {SPEAKER}\n"
        "const AUDIO_CLIPS = " + json.dumps(clips, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8")
    return len(clips)


def main() -> None:
    force = "--force" in sys.argv
    only = set(sys.argv[sys.argv.index("--only") + 1:]) if "--only" in sys.argv else None
    words = json.loads(WORDS.read_text(encoding="utf-8"))
    todo = []
    for w in words:
        if w["lang"] != "or":
            continue
        if only is not None and f"{w['section']}:{w['id']}" not in only:
            continue
        out = AUDIO / w["section"] / "or" / f"{w['id']}.mp3"
        if out.exists() and out.stat().st_size > 0 and not force and only is None:
            continue
        todo.append((w, out))
    print(f"{len(todo)} Odia clips to make.")

    if todo:
        device = "cuda" if torch.cuda.is_available() else "cpu"
        print(f"Loading {MODEL} on {device} (first time downloads about 3.5 GB)...")
        model = ParlerTTSForConditionalGeneration.from_pretrained(MODEL).to(device)
        tok = AutoTokenizer.from_pretrained(MODEL)
        desc_tok = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
        sr = model.config.sampling_rate
        desc = desc_tok(DESCRIPTION, return_tensors="pt").to(device)

        for w, out in todo:
            torch.manual_seed(7)  # same settings give the same voice each run
            text = w["text"] + "।"  # end mark helps the model finish cleanly
            p = tok(text, return_tensors="pt").to(device)
            with torch.no_grad():
                gen = model.generate(input_ids=desc.input_ids, attention_mask=desc.attention_mask,
                                     prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask,
                                     max_new_tokens=500)
            audio = trim(gen.cpu().numpy().squeeze().astype(np.float32), sr)
            out.parent.mkdir(parents=True, exist_ok=True)
            to_mp3(audio, sr, out)
            print(f"  made {out.relative_to(ROOT)}  ({w['en']} = {w['text']}, {len(audio) / sr:.1f}s)")

    print(f"Done. {write_manifest(words)} clips listed in assets/js/audio-clips.js.")


if __name__ == "__main__":
    main()
