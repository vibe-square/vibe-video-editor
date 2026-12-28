#!/usr/bin/env python3
"""
Comprehensive Final-MP4 QA for projects/ai-editor/成片/AI剪辑视频基础教程-4K.mp4:
1. Container atoms (moov before mdat faststart), ffprobe exact video/audio specs, full decode error check
2. Full 13,594-frame scan (decoded from final MP4) for exact frame count, black/white flashes, single-frame glitches, segment/chunk start motion
3. Final-MP4 AAC audio verification: loudnorm + 300Hz phone loudnorm, 10-song lip-sync FFT cross-correlation vs 口播-02黄字重音.mp4, global start/mid/end sync vs 审片音轨-05.wav
4. Extract 12 representative 4K frames from final MP4 into 验收截图4K/ + quantitative MAE comparison vs preflight 05 references
"""
import os, json, math, struct, wave, subprocess
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
MP4 = os.path.join(ROOT, "成片/AI剪辑视频基础教程-4K.mp4")
WAV05 = os.path.join(ROOT, "教程粗剪/整片工程/审片音轨-05.wav")
MOUTH_MP4 = os.path.join(ROOT, "粗剪与选样/口播-02黄字重音.mp4")
PREFLIGHT = os.path.join(ROOT, ".work/export_v05_4k/preflight")
SHOTS_OUT = os.path.join(ROOT, "成片/验收截图4K")
WORK = os.path.join(ROOT, ".work/export_v05_4k")
SR = 48000
SPF = 1920
os.makedirs(WORK, exist_ok=True)
os.makedirs(SHOTS_OUT, exist_ok=True)

def run_json(cmd):
    return json.loads(subprocess.check_output(cmd, text=True))

def check_faststart(path):
    atoms = []
    size = os.path.getsize(path)
    with open(path, "rb") as f:
        pos = 0
        while pos + 8 <= size:
            f.seek(pos)
            hdr = f.read(8)
            sz, typ = struct.unpack(">I4s", hdr)
            name = typ.decode("latin1")
            if sz == 1:
                sz = struct.unpack(">Q", f.read(8))[0]
            elif sz == 0:
                sz = size - pos
            atoms.append((name, pos, sz))
            pos += sz
    moov_i = next((i for i, a in enumerate(atoms) if a[0] == "moov"), -1)
    mdat_i = next((i for i, a in enumerate(atoms) if a[0] == "mdat"), -1)
    return {"atoms": [(a[0], a[1]) for a in atoms], "moovBeforeMdat": 0 <= moov_i < mdat_i}

def read_wav_f32(path):
    with wave.open(path, "rb") as w:
        assert w.getframerate() == SR
        arr = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        return arr.reshape(-1, w.getnchannels())[:, :2]

def measure_loudnorm(path, af_prefix=""):
    flt = (af_prefix + "," if af_prefix else "") + "loudnorm=I=-14:TP=-1:LRA=11:print_format=json"
    p = subprocess.run(["ffmpeg", "-v", "info", "-i", path, "-af", flt, "-f", "null", "-"], capture_output=True, text=True)
    txt = p.stderr
    j0 = txt.rfind("{"); j1 = txt.rfind("}") + 1
    return json.loads(txt[j0:j1])

def xcorr_lag_samples(a, b, max_lag=4800):
    a = a.astype(np.float64) - np.mean(a)
    b = b.astype(np.float64) - np.mean(b)
    nfft = 1 << (2 * len(a) - 1).bit_length()
    cc = np.fft.irfft(np.fft.rfft(a, nfft) * np.conj(np.fft.rfft(b, nfft)), nfft)
    vals = np.concatenate([cc[-max_lag:], cc[:max_lag + 1]])
    lags = np.arange(-max_lag, max_lag + 1)
    vals /= (math.sqrt(float(np.sum(a * a) * np.sum(b * b))) + 1e-12)
    i = int(np.argmax(vals))
    return int(lags[i]), round(float(vals[i]), 4)

print("1. Probing MP4 specs & faststart...")
size_bytes = os.path.getsize(MP4)
faststart = check_faststart(MP4)
probe = run_json(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", MP4])
vs = next(s for s in probe["streams"] if s["codec_type"] == "video")
aus = next(s for s in probe["streams"] if s["codec_type"] == "audio")
print(f"   Size: {size_bytes/1048576:.2f} MB ({size_bytes} bytes), faststart={faststart['moovBeforeMdat']}")
print(f"   Video: {vs['codec_name']} {vs.get('profile')} L{vs.get('level')} {vs['width']}x{vs['height']} {vs['pix_fmt']} r={vs['r_frame_rate']} avg={vs['avg_frame_rate']} frames={vs.get('nb_frames')} dur={vs.get('duration')}s color={vs.get('color_space')}/{vs.get('color_primaries')}/{vs.get('color_transfer')}/{vs.get('color_range')}")
print(f"   Audio: {aus['codec_name']} {aus['sample_rate']}Hz {aus['channels']}ch br={int(aus.get('bit_rate',0))/1000:.1f}kbps dur={aus.get('duration')}s")

print("2. Running full-stream decode integrity + 13,594-frame visual continuity scan...")
# Single fast decode pass at 320x180 gray8 -> verifies ZERO decode errors AND scans every single frame!
dec_proc = subprocess.Popen(
    ["ffmpeg", "-v", "error", "-i", MP4, "-vf", "scale=320:180", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
    stdout=subprocess.PIPE, stderr=subprocess.PIPE
)
fbytes = 320 * 180
means = []
diffs = []
prev = None
prev2 = None
flashes = []
blacks = []
whites = []
idx = 0
while True:
    buf = dec_proc.stdout.read(fbytes)
    if not buf:
        break
    assert len(buf) == fbytes, f"Truncated frame at {idx}"
    arr = np.frombuffer(buf, dtype=np.uint8).astype(np.float32)
    m = float(np.mean(arr))
    means.append(m)
    if m < 4.0:
        blacks.append(idx)
    if m > 251.0:
        whites.append(idx)
    if prev is not None:
        d1 = float(np.mean(np.abs(arr - prev)))
        diffs.append(d1)
        if prev2 is not None:
            d0 = diffs[-2]
            d_skip = float(np.mean(np.abs(arr - prev2)))
            if d0 > 35.0 and d1 > 35.0 and d_skip < 6.0:
                flashes.append((idx - 1, round(d0, 2), round(d1, 2), round(d_skip, 2)))
    prev2 = prev
    prev = arr
    idx += 1
dec_err = dec_proc.stderr.read().decode("utf-8", errors="replace").strip()
dec_rc = dec_proc.wait()
print(f"   Decoded frames: {idx} (expected 13594), rc={dec_rc}, decodeErrors={len(dec_err)}")
print(f"   Black frames (<4): {len(blacks)} {blacks[:10]}")
print(f"   White frames (>251): {len(whites)} {whites[:10]}")
print(f"   Single-frame flashes: {len(flashes)} {flashes[:10]}")

# Check segment/chunk starts for unexpected freeze (first 10 frames moving where video/motion expected)
ed = json.loads(open(os.path.join(ROOT, "教程粗剪/整片工程/段落-04.js")).read().split("=", 1)[1].rstrip("; \n"))
beds = json.loads(open(os.path.join(ROOT, "教程粗剪/整片工程/波形-05.js")).read().split("window.beds04=", 1)[1].split(";window.traceAudio=")[0])
chunk_bounds = [0, 1009, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000, 11786, 12228]
seam_checks = []
for b in chunk_bounds:
    if b + 15 < len(diffs):
        win = diffs[b:b+15]
        seam_checks.append({"frame": b, "meanDiff": round(float(np.mean(win)), 3), "maxDiff": round(float(np.max(win)), 3), "minLuma": round(min(means[b:b+15]), 1)})

print("3. Verifying final MP4 AAC audio (loudnorm + 300Hz + 10-song lip-sync + start/mid/end sync)...")
mp4_wav = os.path.join(WORK, "_mp4_audio_48k.wav")
mouth_wav = os.path.join(WORK, "_mouth_48k.wav")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", MP4, "-vn", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", mp4_wav], check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", MOUTH_MP4, "-vn", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", mouth_wav], check=True)
a_mp4 = read_wav_f32(mp4_wav)
a_v05 = read_wav_f32(WAV05)
a_mouth = read_wav_f32(mouth_wav)

ln_mp4 = measure_loudnorm(MP4)
ln_phone = measure_loudnorm(MP4, "highpass=f=300")
print(f"   MP4 loudnorm: I={ln_mp4['input_i']} LUFS, TP={ln_mp4['input_tp']} dBTP | Phone 300Hz: I={ln_phone['input_i']} LUFS")

# Global A/V drift check vs 审片音轨-05.wav at start (5s..15s), mid (260s..270s), end (525s..535s)
global_sync = []
for label, sec0 in [("start_5s", 5), ("mid_260s", 260), ("end_525s", 525)]:
    s0, s1 = sec0 * SR, (sec0 + 10) * SR
    lag, r = xcorr_lag_samples(np.mean(a_mp4[s0:s1], axis=1), np.mean(a_v05[s0:s1], axis=1), max_lag=4800)
    global_sync.append({"zone": label, "lagSamples": lag, "lagMs": round(lag * 1000 / SR, 2), "corr": r})
print("   Global AAC vs WAV05 sync:", global_sync)

# 10-song lip-sync check directly on final MP4 AAC audio!
song_sync = []
for b in beds:
    s0, s1 = b["solo0"] * SPF, b["solo1"] * SPF
    m0, m1 = (b["solo0"] - b["g0"]) * SPF, (b["solo1"] - b["g0"]) * SPF
    lag, r = xcorr_lag_samples(np.mean(a_mp4[s0:s1], axis=1), np.mean(a_mouth[m0:m1], axis=1), max_lag=4800)
    song_sync.append({"idx": b["idx"] + 1, "name": b["name"], "lagSamples": lag, "lagMs": round(lag * 1000 / SR, 2), "corr": r})
    print(f"   MP4 S{b['idx']+1:02d} {b['name']:26s}: lag={lag:+d} samples ({lag*1000/SR:+.2f} ms), r={r:.4f}")

print("4. Extracting 12 representative 4K frames from final MP4 & comparing vs preflight references...")
extract_list = [
    ("01_f00000_start", 0, None),
    ("02_f00200_intro_tear", 200, "kf01_intro_tear_4k.png"),
    ("03_f01009_tutorial_start", 1009, None),
    ("04_f01300_prep2x", 1300, None),
    ("05_f01530_rail0_webgl", 1530, "kf02_rail0_webgl_4k.png"),
    ("06_f01769_prompt_card", 1769, "kf03_prompt_card_4k.png"),
    ("07_f02700_subs6_grid", 2700, None),
    ("08_f03350_beat_anim", 3350, None),
    ("09_f04546_s02_solo_sync", 4546, "kf04_s02_solo_sync_4k.png"),
    ("10_f09050_r1_sample", 9050, None),
    ("11_f11850_v1_revisions", 11850, "kf05_v1_revisions_4k.png"),
    ("12_f13593_last_frame", 13593, None),
]
parity = []
for name, f, ref_name in extract_list:
    out_jpg = os.path.join(SHOTS_OUT, f"{name}.jpg")
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-ss", f"{f/25:.6f}", "-i", MP4,
        "-frames:v", "1", "-q:v", "2", out_jpg
    ], check=True)
    im = Image.open(out_jpg).convert("RGB")
    rec = {"name": name, "frame": f, "size": list(im.size)}
    if ref_name and os.path.exists(os.path.join(PREFLIGHT, ref_name)):
        ref = Image.open(os.path.join(PREFLIGHT, ref_name)).convert("RGB")
        mae = float(np.mean(np.abs(np.asarray(im, dtype=np.float32) - np.asarray(ref, dtype=np.float32))))
        rec["maeVsPreflight4K"] = round(mae, 3)
        print(f"   FRAME {name} (f={f}): {im.size}, MAE vs preflight 4K = {mae:.3f}")
    else:
        print(f"   FRAME {name} (f={f}): {im.size}")
    parity.append(rec)

# Cleanup temp decoded wavs inside WORK
for p in [mp4_wav, mouth_wav]:
    if os.path.exists(p): os.remove(p)

report = {
    "mp4": MP4,
    "sizeBytes": size_bytes,
    "sizeMB": round(size_bytes / 1048576, 2),
    "faststart": faststart,
    "videoStream": {k: vs.get(k) for k in ["codec_name","profile","level","width","height","pix_fmt","r_frame_rate","avg_frame_rate","nb_frames","duration","bit_rate","color_space","color_primaries","color_transfer","color_range"]},
    "audioStream": {k: aus.get(k) for k in ["codec_name","sample_rate","channels","channel_layout","bit_rate","duration"]},
    "decodeScan": {
        "decodedFrames": idx, "exitCode": dec_rc, "errors": dec_err,
        "blackCount": len(blacks), "blacks": blacks[:20],
        "whiteCount": len(whites), "whites": whites[:20],
        "singleFrameFlashCount": len(flashes), "flashes": flashes[:20],
        "seamChecks": seam_checks
    },
    "audioQA": {
        "mp4Loudnorm": ln_mp4,
        "phone300Loudnorm": ln_phone,
        "globalSyncVsWav05": global_sync,
        "tenSongLipSync": song_sync
    },
    "frameParity": parity
}
out_json = os.path.join(ROOT, "成片/验收报告-4K.json")
open(out_json, "w", encoding="utf-8").write(json.dumps(report, ensure_ascii=False, indent=2))
print(f"\nALL FINAL-MP4 VERIFICATION COMPLETE! Report saved to {out_json}")
