"""Tạo giọng đọc cho phần Nghe bằng Kokoro-82M (Apache 2.0). Cách dùng: xem README.md cùng thư mục."""
import argparse, json, os, re, subprocess, sys, zlib
from multiprocessing import Pool
from pathlib import Path

import numpy as np

SR = 24000
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "audio" / "v1"
MANIFEST = ROOT / "src" / "data" / "audioManifest.json"

# Chỉ dùng các giọng được chấm từ C trở lên trong bảng giọng của Kokoro. Kokoro không có giọng Úc:
# vai Úc dùng giọng Anh, nhưng khác giọng của vai Anh để hai người trong một hội thoại không bị trùng.
POOL = {
    ("W", "US"): ["af_heart", "af_bella", "af_sarah", "af_aoede", "af_kore"],
    ("M", "US"): ["am_fenrir", "am_puck", "am_michael"],
    ("W", "UK"): ["bf_emma", "bf_isabella"],
    ("M", "UK"): ["bm_george", "bm_fable"],
    ("W", "AU"): ["bf_isabella", "bf_emma"],
    ("M", "AU"): ["bm_fable", "bm_george"],
}
NARRATOR = {
    "US": ["am_michael", "af_aoede", "am_puck"],
    "UK": ["bm_george", "bf_emma", "bf_isabella", "bm_fable"],
}
NARRATOR["AU"] = NARRATOR["UK"]
ROTATE = {"US"}  # giọng Mỹ đủ nhiều để đổi người giữa các bài; bài Nghe Aptis toàn giọng Anh nên đổi qua cờ "rotate"

ONES = "zero one two three four five six seven eight nine".split()


# Từ mà bộ phiên âm hay đọc sai: (biểu thức, phiên âm Mỹ, phiên âm Anh).
FIXES = [
    (r"\bIT\b", "ˌItˈi", "ˌItˈiː"),
    (r"\bLED\b", "ˌɛlˌidˈi", "ˌɛlˌiːdˈiː"),
    (r"\bNguyen\b", "wˈɪn", "wˈɪn"),
    (r"\bAchebe\b", "əʧˈAbA", "əʧˈAbA"),
    (r"\bOrtega\b", "ɔɹtˈAɡə", "ɔːtˈAɡə"),
    (r"\bOkafor\b", "ˈOkəfˌɔɹ", "ˈQkəfˌɔː"),
    (r"\bTamika\b", "təmˈikə", "təmˈiːkə"),
    (r"\bDiaz\b", "dˈiəz", "dˈiːəz"),
    (r"\bMaria\b", "məɹˈiə", "məɹˈiːə"),
    (r"\bAisha\b", "Iˈiʃə", "Iˈiːʃə"),
    (r"\bReyes\b", "ɹˈAɛs", "ɹˈAɛs"),
    (r"\bOsei\b", "OsˈA", "QsˈA"),
    (r"\blive(?= coding)", "lˈIv", "lˈIv"),
    (r"(?<=near )Reading\b", "ɹˈɛdɪŋ", "ɹˈɛdɪŋ"),
    (r"(?<=when you )read\b|\bread(?= the papers)", "ɹˈid", "ɹˈiːd"),
    (r"\bused(?= to (?:last|is)\b)", "jˈust", "jˈuːst"),
]
NAMES = {"A": "ˈA", "B": "bˈi", "C": "sˈi", "D": "dˈi"}
# Chữ cái cuối câu ("Room B.", "apartment 5 C."): viết thành từ đồng âm để dấu chấm không bị coi là viết tắt.
SOUNDS_LIKE = {"B": "bee", "C": "see", "D": "dee", "E": "ee", "F": "eff", "G": "gee", "H": "aitch"}


def say_digits(s):
    return " ".join(ONES[int(c)] for c in s)


def normalize(text):
    t = text.replace("’", "'").replace("“", '"').replace("”", '"')
    t = re.sub(r"\b(\d{3})-(\d{4})\b", lambda m: f"{say_digits(m[1])}, {say_digits(m[2])}", t)
    # Số phòng, chuyến bay ba chữ số: "Room 302" -> "Room three oh two"
    t = re.sub(r"\b([Rr]oom|[Ff]light) (\d{3})\b", lambda m: f"{m[1]} {say_digits(m[2]).replace('zero', 'oh')}", t)
    t = re.sub(r"\b[Tt]he (\d{1,2})\.(\d{2})\b", r"the \1:\2", t)  # giờ tàu viết kiểu Anh: "the 14.20 service"
    t = re.sub(r"\b(\d{1,2}):00\b", r"\1", t)
    t = re.sub(r"\b(\d{1,2}):0(\d)\b", r"\1 oh \2", t)
    t = re.sub(r"\b(\d{1,2}):(\d{2})\b", r"\1 \2", t)
    t = t.replace("flexdeskrentals.com", "flex desk rentals dot com")
    # Cuối câu "five p.m. If": giữ dấu chấm câu sau chữ viết tắt.
    t = re.sub(r"\b([AaPp])\.[Mm]\.(?=\s+[A-Z]|$)", lambda m: f"{m[1].upper()}M.", t)
    t = re.sub(r"\b([AaPp])\.[Mm]\.", lambda m: f"{m[1].upper()}M", t)
    t = re.sub(r"\b([A-Z])(\d{1,2})\b", r"\1 \2", t)
    t = re.sub(r"\b(\d)([A-Z])\b", r"\1 \2", t)
    t = re.sub(r"(?<= )([B-H])(?=[.,?!])", lambda m: SOUNDS_LIKE[m[1]], t)
    return t


def mark_up(text, british):
    """Gắn phiên âm cố định theo cú pháp [chữ](/phiên âm/) của misaki."""
    for pattern, us, uk in FIXES:
        text = re.sub(pattern, lambda m: f"[{m[0]}](/{uk if british else us}/)", text)
    return text


def assign_voices(block):
    seed = zlib.crc32(block["id"].encode())
    used, voices = [], {}
    speakers = list(dict.fromkeys((l["speaker"], l.get("accent") or "US") for l in block["lines"]))
    # Người nói chọn giọng trước, người dẫn lấy giọng còn lại.
    for speaker, accent in sorted(speakers, key=lambda s: s[0] == "Narrator"):
        if speaker == "Narrator":
            pool = NARRATOR[accent]
        else:
            pool = POOL[("W" if speaker.startswith("Woman") else "M", accent)]
            if accent in ROTATE or block.get("rotate"):
                k = seed % len(pool)
                pool = pool[k:] + pool[:k]
        voice = next((v for v in pool if v not in used), pool[0])
        used.append(voice)
        voices[(speaker, accent)] = voice
    return voices


def split_sentences(text, limit=260):
    parts = re.sub(r"""([.!?]["']?)\s+(?=["']?[A-Z0-9])""", "\\1\0", text)
    parts = re.sub(r"\b(Mr|Ms|Mrs|Dr|St|No|Inc|Ltd|Co|Corp|vs)\.\0", r"\1. ", parts).split("\0")
    out = []
    for p in parts:
        if out and len(out[-1]) + len(p) < limit:
            out[-1] += " " + p
        else:
            out.append(p)
    return out


_state = {}


def init(models):
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    from misaki import en, espeak

    so = ort.SessionOptions()
    so.intra_op_num_threads = 1
    session = ort.InferenceSession(str(models / "kokoro-v1.0.onnx"), so, providers=["CPUExecutionProvider"])
    _state["tts"] = Kokoro.from_session(session, str(models / "voices-v1.0.bin"))
    for british in (False, True):
        _state[british] = en.G2P(trf=False, british=british, fallback=espeak.EspeakFallback(british=british))


def phonemes(text, british):
    m = re.match(r"^([A-D]): ?(.*)$", text, re.S)
    letter, body = (m[1], m[2]) if m else (None, text)
    chunks = [_state[british](mark_up(s, british))[0] for s in split_sentences(normalize(body))]
    if letter:
        name = NAMES[letter] + ("ː" if british and letter != "A" else "")
        chunks[0] = f"{name}{LETTER_PAUSES[0]} {chunks[0]}"
    return chunks


def tidy(a):
    """Cắt khoảng lặng hai đầu (chừa lề nhỏ) và đưa mọi giọng về cùng độ to."""
    env = np.convolve(np.abs(a), np.ones(240) / 240, "same")
    idx = np.flatnonzero(env > 0.004)
    if len(idx) == 0:
        raise ValueError("câm")
    a = a[max(0, idx[0] - 720) : idx[-1] + 1680].astype(np.float64)
    voiced = a[np.abs(a) > 0.01]
    a *= 0.085 / np.sqrt(np.mean(voiced**2))
    peak = np.abs(a).max()
    if peak > 0.89:
        a *= 0.89 / peak
    fade = 120
    a[:fade] *= np.linspace(0, 1, fade)
    a[-fade:] *= np.linspace(1, 0, fade)
    return a


# Dấu câu thử lần lượt sau chữ cái phương án, tới khi giọng đọc chịu nghỉ.
LETTER_PAUSES = "…—."


def widen_letter_pause(a, rest=0.38):
    """Giãn khoảng nghỉ sau chữ cái "A.", "B."… cho giống đề thật. Trả None nếu giọng đọc liền không nghỉ."""
    env = np.convolve(np.abs(a), np.ones(240) / 240, "same")
    head = env[: int(1.1 * SR)]
    quiet = head < 0.012
    first = np.argmax(~quiet)
    start = None
    for i in range(first, len(head)):
        if quiet[i]:
            start = i if start is None else start
        elif start is not None:
            if i - start >= int(0.05 * SR):
                extra = int(rest * SR) - (i - start)
                mid = (start + i) // 2
                return np.concatenate([a[:mid], np.zeros(extra), a[mid:]]) if extra > 0 else a
            start = None
    return None


def gap_after(block, i):
    """Khoảng nghỉ sau dòng i, theo nhịp đề thật."""
    line = block["lines"][i]
    if line["speaker"] == "Narrator":
        return 0.7
    if block["part"] in (1, 2):
        return 0.75
    return 0.32


def speak(ph, voice):
    lang = "en-gb" if voice[0] == "b" else "en-us"
    a, _ = _state["tts"].create(ph, voice=voice, speed=1.0, lang=lang, is_phonemes=True, trim=False)
    return tidy(a)


def render(block):
    path = OUT / f"{block['key']}.mp3"
    voices = assign_voices(block)
    pieces, starts, pos = [np.zeros(int(0.15 * SR))], [], int(0.15 * SR)
    lines = block["lines"]
    for i, line in enumerate(lines):
        voice = voices[(line["speaker"], line.get("accent") or "US")]
        british = voice[0] == "b"
        starts.append(round(pos / SR, 2))
        chunks = phonemes(line["text"], british)
        for j, ph in enumerate(chunks):
            if j == 0 and re.match(r"[A-D]:", line["text"]):
                for mark in LETTER_PAUSES:
                    plain = speak(ph.replace(LETTER_PAUSES[0], mark, 1), voice)
                    a = widen_letter_pause(plain)
                    if a is not None:
                        break
                else:
                    a = plain
            else:
                a = speak(ph, voice)
            rest = 0.3 if j + 1 < len(chunks) else gap_after(block, i) if i + 1 < len(lines) else 0.25
            a = np.concatenate([a, np.zeros(int(rest * SR))])
            pieces.append(a)
            pos += len(a)
    pcm = (np.concatenate(pieces) * 32767).astype("<i2").tobytes()
    tmp = path.with_suffix(".tmp")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-",
         "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", "-f", "mp3", str(tmp)],
        input=pcm, check=True,
    )
    os.replace(tmp, path)
    return block["key"], [*starts, round(pos / SR, 2)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lines", type=Path, help="file JSON từ export-lines.mjs")
    ap.add_argument("--models", type=Path, required=True, help="thư mục chứa kokoro-v1.0.onnx và voices-v1.0.bin")
    ap.add_argument("--only", help="chỉ tạo các bài có id khớp biểu thức này (để thử)")
    ap.add_argument("--force", action="store_true", help="tạo lại cả bài đã có")
    ap.add_argument("--jobs", type=int, default=os.cpu_count())
    args = ap.parse_args()

    blocks = json.loads(args.lines.read_text())
    keys = {b["key"] for b in blocks}
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    todo = [b for b in blocks if args.force or b["key"] not in manifest or not (OUT / f"{b['key']}.mp3").exists()]
    if args.only:
        todo = [b for b in todo if re.search(args.only, b["id"])]
    # Bài dài làm trước để các tiến trình kết thúc gần nhau.
    todo.sort(key=lambda b: -sum(len(l["text"]) for l in b["lines"]))

    def save():
        # Bỏ bài không còn trong ngân hàng đề (câu đã sửa lời thoại có khóa mới).
        kept = {k: manifest[k] for k in sorted(manifest) if k in keys}
        MANIFEST.write_text("{\n" + ",\n".join(f'"{k}":{json.dumps(v, separators=(",", ":"))}' for k, v in kept.items()) + "\n}\n")

    with Pool(args.jobs, initializer=init, initargs=(args.models,)) as pool:
        for n, (key, times) in enumerate(pool.imap_unordered(render, todo), 1):
            manifest[key] = times
            if n % 10 == 0 or n == len(todo):
                save()
                print(f"{n}/{len(todo)}", flush=True)
    save()
    for f in OUT.glob("*.mp3"):
        if f.stem not in keys:
            f.unlink()
    print(f"Tổng {sum(f.stat().st_size for f in OUT.glob('*.mp3')) / 1e6:.1f} MB")


if __name__ == "__main__":
    sys.exit(main())
