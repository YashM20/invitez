"""Vachan demo voice & acoustic filament waveform generator (build-time only).

    uv run --with edge-tts python src/originals/vachan/pipeline/audio.py

Generates clearly-labelled AI neural TTS demo voice clips (English + Hindi) for:
  - The couple's spoken promise (Kavya & Siddharth): `vow-en.m4a`, `vow-hi.m4a`
  - The elders' spoken blessing: `elder-en.m4a`, `elder-hi.m4a`
  - An original, subtle synthesized tanpura-like harmonic bed mixed gently underneath (100% original
    CC0-1.0, zero third-party copyright) + standalone `ambient-tanpura.m4a` loop.

Also writes `src/originals/vachan/audio.manifest.json` with exact caption timings (`start`, `end`,
`speaker`, `text`) and 120-sample normalized amplitude envelopes (`peaks`) so the spun-gold acoustic
filament and timed captions work both live via Web Audio AnalyserNode AND silently when muted.
"""

import asyncio
import json
import math
import os
import struct
import subprocess
import tempfile
import wave

import edge_tts

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT_AUDIO = os.path.join(ROOT, "public/o/vachan/audio")
MANIFEST_PATH = os.path.join(ROOT, "src/originals/vachan/audio.manifest.json")

CLIPS = {
    "vow-en": {
        "lang": "en",
        "kind": "vow",
        "label": "Demo voice (AI TTS — Microsoft Edge Neural en-IN-NeerjaNeural & en-IN-PrabhatNeural)",
        "lines": [
            {
                "speaker": "Kavya",
                "voice": "en-IN-NeerjaNeural",
                "rate": "-10%",
                "pitch": "-1Hz",
                "text": "Before the quiet fire and the people who raised us,",
                "pause_after": 0.45,
            },
            {
                "speaker": "Kavya",
                "voice": "en-IN-NeerjaNeural",
                "rate": "-10%",
                "pitch": "-1Hz",
                "text": "I promise you a home filled with patience, honesty, and laughter.",
                "pause_after": 0.85,
            },
            {
                "speaker": "Siddharth",
                "voice": "en-IN-PrabhatNeural",
                "rate": "-10%",
                "pitch": "-2Hz",
                "text": "Through every season that brings us joy or tests our strength,",
                "pause_after": 0.45,
            },
            {
                "speaker": "Siddharth",
                "voice": "en-IN-PrabhatNeural",
                "rate": "-10%",
                "pitch": "-2Hz",
                "text": "I will walk beside you, always your friend, always your sanctuary.",
                "pause_after": 0.9,
            },
        ],
    },
    "vow-hi": {
        "lang": "hi",
        "kind": "vow",
        "label": "डेमो स्वर (AI TTS — Microsoft Edge Neural hi-IN-SwaraNeural एवं hi-IN-MadhurNeural)",
        "lines": [
            {
                "speaker": "काव्या",
                "voice": "hi-IN-SwaraNeural",
                "rate": "-10%",
                "pitch": "-1Hz",
                "text": "अग्नि और हमारे अपनों की साक्षी में,",
                "pause_after": 0.45,
            },
            {
                "speaker": "काव्या",
                "voice": "hi-IN-SwaraNeural",
                "rate": "-10%",
                "pitch": "-1Hz",
                "text": "मैं वचन देती हूँ कि हमारा घर सदैव स्नेह, धैर्य और विश्वास से भरा रहे।",
                "pause_after": 0.85,
            },
            {
                "speaker": "सिद्धार्थ",
                "voice": "hi-IN-MadhurNeural",
                "rate": "-10%",
                "pitch": "-2Hz",
                "text": "सुख-दुख के हर मोड़ पर, हर बदलते मौसम में,",
                "pause_after": 0.45,
            },
            {
                "speaker": "सिद्धार्थ",
                "voice": "hi-IN-MadhurNeural",
                "rate": "-10%",
                "pitch": "-2Hz",
                "text": "मैं हर कदम पर तुम्हारा मित्र और तुम्हारा संबल बनकर साथ चलूँगा।",
                "pause_after": 0.9,
            },
        ],
    },
    "elder-en": {
        "lang": "en",
        "kind": "elder",
        "label": "Demo voice (AI TTS — Microsoft Edge Neural en-IN-PrabhatNeural)",
        "lines": [
            {
                "speaker": "Smt. Gurmeet & Shri Baldev Singh Bhatia",
                "voice": "en-IN-PrabhatNeural",
                "rate": "-12%",
                "pitch": "-4Hz",
                "text": "May your home always hold warmth, grace, and unhurried laughter.",
                "pause_after": 0.55,
            },
            {
                "speaker": "Smt. Gurmeet & Shri Baldev Singh Bhatia",
                "voice": "en-IN-PrabhatNeural",
                "rate": "-12%",
                "pitch": "-4Hz",
                "text": "Walk gently with one another; our blessings walk with you always.",
                "pause_after": 0.7,
            },
        ],
    },
    "elder-hi": {
        "lang": "hi",
        "kind": "elder",
        "label": "डेमो स्वर (AI TTS — Microsoft Edge Neural hi-IN-MadhurNeural)",
        "lines": [
            {
                "speaker": "श्रीमती गुरमीत एवं श्री बलदेव सिंह भाटिया",
                "voice": "hi-IN-MadhurNeural",
                "rate": "-12%",
                "pitch": "-4Hz",
                "text": "तुम्हारा घर सदा प्रेम, समृद्धि और मधुर मुस्कान से आलोकित रहे।",
                "pause_after": 0.55,
            },
            {
                "speaker": "श्रीमती गुरमीत एवं श्री बलदेव सिंह भाटिया",
                "voice": "hi-IN-MadhurNeural",
                "rate": "-12%",
                "pitch": "-4Hz",
                "text": "सदैव एक-दूसरे का हाथ थामे रहो, हमारा आशीर्वाद हमेशा तुम्हारे साथ है।",
                "pause_after": 0.7,
            },
        ],
    },
}


def run(cmd: list[str]) -> None:
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def probe_duration(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(out)


def extract_peaks(wav_path: str, buckets: int = 120) -> list[float]:
    with wave.open(wav_path, "rb") as wf:
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)
    samples = struct.unpack(f"<{n_frames}h", raw)
    step = max(1, len(samples) // buckets)
    raw_rms: list[float] = []
    for i in range(buckets):
        chunk = samples[i * step : (i + 1) * step]
        if not chunk:
            raw_rms.append(0.0)
            continue
        sq = sum(s * s for s in chunk) / len(chunk)
        raw_rms.append(math.sqrt(sq) / 32768.0)
    peak = max(raw_rms) or 1.0
    return [round(min(1.0, (v / peak) ** 0.78), 3) for v in raw_rms]


def make_tanpura_wav(path: str, duration: float) -> None:
    """Synthesize a warm, quiet Sa-Pa-Sa tanpura-inspired harmonic drone (original CC0)."""
    # D3 (146.83 Hz) Sa, A3 (220.0 Hz) Pa, D4 (293.66 Hz) upper Sa with gentle slow shimmer.
    expr = (
        "0.22*sin(2*PI*146.83*t)*(0.85+0.15*sin(2*PI*0.18*t))"
        "+0.16*sin(2*PI*220.00*t)*(0.82+0.18*sin(2*PI*0.13*t+1.1))"
        "+0.11*sin(2*PI*293.66*t)*(0.78+0.22*sin(2*PI*0.21*t+2.3))"
        "+0.05*sin(2*PI*440.00*t)*(0.75+0.25*sin(2*PI*0.16*t+0.7))"
        "+0.04*sin(2*PI*73.42*t)"
    )
    fade_out = max(0.2, duration - 1.4)
    run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "lavfi",
            "-i",
            f"aevalsrc='{expr}':s=44100:d={duration:.3f}",
            "-af",
            f"lowpass=f=980,highpass=f=65,volume=0.22,afade=t=in:d=1.2,afade=t=out:st={fade_out:.3f}:d=1.4",
            "-ac",
            "1",
            "-ar",
            "44100",
            path,
        ]
    )


async def synth_line(text: str, voice: str, rate: str, pitch: str, mp3_path: str) -> None:
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    await comm.save(mp3_path)


async def build_all() -> None:
    os.makedirs(OUT_AUDIO, exist_ok=True)
    manifest: dict[str, object] = {}

    with tempfile.TemporaryDirectory(prefix="vachan-audio-") as tmp:
        # 1. Ambient tanpura bed loop (24 s seamless-feeling harmonic sanctuary bed)
        amb_wav = os.path.join(tmp, "ambient.wav")
        make_tanpura_wav(amb_wav, 24.0)
        amb_out = os.path.join(OUT_AUDIO, "ambient-tanpura.m4a")
        run(
            [
                "ffmpeg",
                "-y",
                "-i",
                amb_wav,
                "-c:a",
                "aac",
                "-b:a",
                "64k",
                "-movflags",
                "+faststart",
                amb_out,
            ]
        )
        print(f"ambient-tanpura.m4a ({os.path.getsize(amb_out) // 1024} KB)")

        # 2. Spoken clips with subtle warm tanpura bed & exact caption timestamps
        for clip_id, spec in CLIPS.items():
            parts: list[str] = []
            cues: list[dict[str, object]] = []
            lead_in = 0.75
            lead_wav = os.path.join(tmp, f"{clip_id}-lead.wav")
            run(
                [
                    "ffmpeg",
                    "-y",
                    "-f",
                    "lavfi",
                    "-i",
                    f"anullsrc=r=44100:cl=mono:d={lead_in}",
                    lead_wav,
                ]
            )
            parts.append(lead_wav)
            cursor = lead_in

            for idx, line in enumerate(spec["lines"]):
                mp3_path = os.path.join(tmp, f"{clip_id}-{idx}.mp3")
                wav_path = os.path.join(tmp, f"{clip_id}-{idx}.wav")
                await synth_line(
                    line["text"], line["voice"], line["rate"], line["pitch"], mp3_path
                )
                # Trim leading/trailing TTS silence slightly for crisp pacing and warm tone.
                run(
                    [
                        "ffmpeg",
                        "-y",
                        "-i",
                        mp3_path,
                        "-af",
                        "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.2:stop_threshold=-45dB,highpass=f=85,lowpass=f=7600,equalizer=f=240:t=q:w=1.2:g=1.8,acompressor=threshold=-20dB:ratio=2.4:attack=12:release=140",
                        "-ac",
                        "1",
                        "-ar",
                        "44100",
                        wav_path,
                    ]
                )
                dur = probe_duration(wav_path)
                cues.append(
                    {
                        "speaker": line["speaker"],
                        "text": line["text"],
                        "start": round(cursor, 2),
                        "end": round(cursor + dur, 2),
                    }
                )
                parts.append(wav_path)
                cursor += dur

                pause = float(line.get("pause_after", 0.5))
                if pause > 0:
                    p_wav = os.path.join(tmp, f"{clip_id}-{idx}-pause.wav")
                    run(
                        [
                            "ffmpeg",
                            "-y",
                            "-f",
                            "lavfi",
                            "-i",
                            f"anullsrc=r=44100:cl=mono:d={pause}",
                            p_wav,
                        ]
                    )
                    parts.append(p_wav)
                    cursor += pause

            # Concatenate dry voice track so peaks reflect ONLY spoken voice energy!
            concat_txt = os.path.join(tmp, f"{clip_id}-list.txt")
            with open(concat_txt, "w", encoding="utf-8") as f:
                for p in parts:
                    f.write(f"file '{p.replace(os.sep, '/')}'\n")
            voice_wav = os.path.join(tmp, f"{clip_id}-voice.wav")
            run(
                [
                    "ffmpeg",
                    "-y",
                    "-f",
                    "concat",
                    "-safe",
                    "0",
                    "-i",
                    concat_txt,
                    "-ac",
                    "1",
                    "-ar",
                    "44100",
                    voice_wav,
                ]
            )
            total_dur = probe_duration(voice_wav)
            peaks = extract_peaks(voice_wav, buckets=120)

            # Mix subtle warm tanpura pad underneath the voice for emotional resonance
            bed_wav = os.path.join(tmp, f"{clip_id}-bed.wav")
            make_tanpura_wav(bed_wav, total_dur + 0.3)
            out_m4a = os.path.join(OUT_AUDIO, f"{clip_id}.m4a")
            run(
                [
                    "ffmpeg",
                    "-y",
                    "-i",
                    voice_wav,
                    "-i",
                    bed_wav,
                    "-filter_complex",
                    "[0:a]volume=1.05,aecho=0.8:0.7:28:0.12[v];[1:a]volume=0.38[b];[v][b]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.92",
                    "-c:a",
                    "aac",
                    "-b:a",
                    "72k",
                    "-movflags",
                    "+faststart",
                    out_m4a,
                ]
            )
            kb = os.path.getsize(out_m4a) // 1024
            print(f"{clip_id}.m4a  {total_dur:.2f}s  ({kb} KB)  {len(cues)} cues")

            manifest[clip_id] = {
                "src": f"/o/vachan/audio/{clip_id}.m4a",
                "lang": spec["lang"],
                "kind": spec["kind"],
                "label": spec["label"],
                "duration": round(total_dur, 2),
                "cues": cues,
                "peaks": peaks,
            }

    manifest["ambient"] = {
        "src": "/o/vachan/audio/ambient-tanpura.m4a",
        "title": "Sanctuary Tanpura Drone (D–A Harmonic Bed)",
        "artist": "Synthesized originally for Vachan (ffmpeg aevalsrc)",
        "licence": "CC0-1.0",
        "duration": 24.0,
    }

    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print(f"wrote {MANIFEST_PATH}")


if __name__ == "__main__":
    asyncio.run(build_all())
