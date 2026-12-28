#!/usr/bin/env node
/**
 * Deterministic Native-4K (3840x2160, 25fps CFR) Streaming Exporter for 教程整片-05.html
 * - ZERO edits to any project source file (all 4K canvas/WebGL upgrades applied in-memory by local server)
 * - Exact lossless sequential ffmpeg frame decoding for 教程口播-粗剪01.mp4 (zero browser <video> seek jitter)
 * - Resumable scene-aligned chunks streamed directly as RGBA -> libx264 (yuv420p, High@L5.1, BT.709, closed-GOP)
 * - Zero uncompressed frame pileup on disk; auto-verifies each chunk's exact frame count before marking complete
 */
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawn, execFileSync } = require("child_process");

const ROOT = process.cwd();
const AI_DIR = path.join(ROOT, "projects/ai-editor");
const BASE = path.join(AI_DIR, "教程粗剪");
const WORK = path.join(AI_DIR, ".work/export_v05_4k");
const CHUNKS_DIR = path.join(WORK, "chunks");
const PREFLIGHT_DIR = path.join(WORK, "preflight");
const OUT_MP4 = path.join(AI_DIR, "成片/AI剪辑视频基础教程-4K.mp4");
const TUTOR_MP4 = path.join(BASE, "教程口播-粗剪01.mp4");
const MASTER_WAV = path.join(BASE, "整片工程/审片音轨-05.wav");

fs.mkdirSync(CHUNKS_DIR, { recursive: true });
fs.mkdirSync(PREFLIGHT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4), { recursive: true });

// Load timeline from 段落-04.js
const vmCtx = { window: {} };
vm.createContext(vmCtx);
vm.runInContext(fs.readFileSync(path.join(BASE, "整片工程/段落-04.js"), "utf8"), vmCtx);
const edit = vmCtx.window.edit;
const TOTAL_FRAMES = edit.totalFrames; // 13594

// Scene-aligned resumable chunk definitions (14 chunks covering exact [0..13594))
const CHUNKS = [
  [0, 1009],      // C00: Exact Intro (字里有戏第三版, 0 tutor frames)
  [1009, 2000],   // C01: Prep + 2x + rail0 + 01 粗剪 prompt
  [2000, 3000],   // C02: 01 粗剪 result/SRT/prev + rail1 + 02 字幕六款同屏
  [3000, 4000],   // C03: 02 字幕选定 + rail2 + 03 配乐卡点动画 + prompt
  [4000, 5000],   // C04: GPT拒绝/Claude下载 + 十首试听 S01–S04
  [5000, 6000],   // C05: 十首试听 S04–S08
  [6000, 7000],   // C06: 十首试听 S08–S10 + 选曲 + rail3 + 04 精剪
  [7000, 8000],   // C07: 04 精剪 prompt 1–3
  [8000, 9000],   // C08: 04 精剪分工 + rail4 + R1 样片 01–02
  [9000, 10000],  // C09: R1 样片 02–06
  [10000, 11000], // C10: R1 回看 + R2 样片 01–04
  [11000, 11786], // C11: R2 样片 04–05 + 定版全稿 + rail5 + 修改引入
  [11786, 12228], // C12: Exact Five Revisions (五处改稿 V1–V5, 0 tutor frames)
  [12228, 13594], // C13: rail6 + 07 完成 + 结尾
];

// Verify chunks partition [0, TOTAL_FRAMES) seamlessly
{
  let cur = 0;
  for (const [a, b] of CHUNKS) {
    if (a !== cur || b <= a) throw new Error(`Bad chunk partition at ${a}..${b}, expected ${cur}`);
    cur = b;
  }
  if (cur !== TOTAL_FRAMES) throw new Error(`Chunks end at ${cur}, expected ${TOTAL_FRAMES}`);
}

function segOf(f) {
  let lo = 0, hi = edit.timeline.length - 1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1, s = edit.timeline[m];
    if (f < s.g0) hi = m - 1;
    else if (f >= s.g1) lo = m + 1;
    else return s;
  }
  return edit.timeline[edit.timeline.length - 1];
}

function lfRangeForChunk(gStart, gEnd) {
  let minLf = Infinity, maxLf = -1;
  for (let f = gStart; f < gEnd; f++) {
    const s = segOf(f);
    if (s.type === "tutor") {
      const lf = s.lf0 + (f - s.g0);
      if (lf < minLf) minLf = lf;
      if (lf > maxLf) maxLf = lf;
    }
  }
  return maxLf >= 0 ? [minLf, maxLf] : null;
}

// Lossless sequential RGBA tutor frame reader (0 disk usage, 100% frame-exact!)
class TutorFrameStream {
  constructor(lfMin, lfMax) {
    this.lfMin = lfMin;
    this.lfMax = lfMax;
    this.nextLf = lfMin;
    this.frameBytes = 1920 * 1080 * 4;
    this.cachedLf = -1;
    this.cachedBuf = null;
    this.chunks = [];
    this.buffered = 0;
    this.waiters = [];
    this.ended = false;
    this.err = null;
    const count = lfMax - lfMin + 1;
    this.proc = spawn("ffmpeg", [
      "-v", "error",
      "-ss", (lfMin / 25).toFixed(6),
      "-i", TUTOR_MP4,
      "-frames:v", String(count),
      "-f", "rawvideo", "-pix_fmt", "rgba", "-"
    ], { stdio: ["ignore", "pipe", "pipe"] });
    let errTxt = "";
    this.proc.stderr.on("data", d => { errTxt += d.toString(); });
    this.proc.stdout.on("data", chunk => {
      this.chunks.push(chunk);
      this.buffered += chunk.length;
      if (this.buffered > this.frameBytes * 3) this.proc.stdout.pause();
      this._flush();
    });
    this.proc.stdout.on("end", () => {
      this.ended = true;
      this._flush();
    });
    this.proc.on("close", code => {
      if (code !== 0 && !this.killed) this.err = new Error(`tutor ffmpeg exit ${code}: ${errTxt}`);
      this.ended = true;
      this._flush();
    });
  }
  _flush() {
    while (this.waiters.length > 0) {
      if (this.err) { this.waiters.shift().rej(this.err); continue; }
      if (this.buffered >= this.frameBytes) {
        const out = Buffer.allocUnsafe(this.frameBytes);
        let filled = 0;
        while (filled < this.frameBytes) {
          const head = this.chunks[0];
          const need = this.frameBytes - filled;
          if (head.length <= need) {
            head.copy(out, filled);
            filled += head.length;
            this.chunks.shift();
          } else {
            head.copy(out, filled, 0, need);
            this.chunks[0] = head.subarray(need);
            filled += need;
          }
        }
        this.buffered -= this.frameBytes;
        if (this.buffered <= this.frameBytes * 2) this.proc.stdout.resume();
        this.waiters.shift().res(out);
      } else if (this.ended) {
        this.waiters.shift().rej(new Error(`EOF reading tutor frame at nextLf=${this.nextLf}`));
      } else {
        break;
      }
    }
  }
  _readNext() {
    return new Promise((res, rej) => {
      this.waiters.push({ res, rej });
      this._flush();
    });
  }
  async getFrame(targetLf) {
    if (targetLf === this.cachedLf) return this.cachedBuf;
    if (targetLf < this.nextLf) throw new Error(`Non-monotonic tutor frame request: ${targetLf} < ${this.nextLf}`);
    let buf = null;
    while (this.nextLf <= targetLf) {
      buf = await this._readNext();
      this.cachedLf = this.nextLf;
      this.cachedBuf = buf;
      this.nextLf++;
    }
    return this.cachedBuf;
  }
  close() {
    this.killed = true;
    try { this.proc.kill("SIGKILL"); } catch {}
  }
}

// Build in-memory 4K export HTML directly from 教程整片-05.html (ZERO edits to source files!)
function buildExportHtml(mode) {
  const html05 = fs.readFileSync(path.join(BASE, "教程整片-05.html"), "utf8");
  // Extract exact script stack from 教程整片-05.html up to 画面-04.js (exclude 播放-04.js!)
  const scriptTags = [...html05.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)]
    .map(m => m[0])
    .filter(s => !s.includes("播放-04.js") && !s.includes("addEventListener('error'"));

  const is4k = mode === "4k";
  const W = is4k ? 3840 : 1920;
  const H = is4k ? 2160 : 1080;
  const scaleFactor = is4k ? 3.0 : 1.5;

  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>Export ${mode}</title>
<style>html,body{margin:0;padding:0;background:#000;overflow:hidden}#screen{display:block;width:640px;height:360px}</style>
<canvas id="screen" width="${W}" height="${H}"></canvas>
<canvas id="tutor" width="1920" height="1080" style="display:none"></canvas>
<canvas id="rail" hidden></canvas>
<script>
// Deterministic canvas-backed #tutor proxy + native 4K transform interceptor
(() => {
  const tv = document.getElementById('tutor');
  Object.defineProperties(tv, {
    readyState: { get: () => 4 },
    seeking: { get: () => false },
    paused: { get: () => true },
    ended: { get: () => false },
    videoWidth: { get: () => 1920 },
    videoHeight: { get: () => 1080 }
  });
  window.__tutorCtx = tv.getContext('2d', { alpha: false });
  const sc = document.getElementById('screen');
  const ctx = sc.getContext('2d', { alpha: false, willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const origSetTransform = ctx.setTransform.bind(ctx);
  ctx.setTransform = function(a, b, c, d, e, f) {
    if (arguments.length === 6 && a === 1.5 && b === 0 && c === 0 && d === 1.5 && e === 0 && f === 0) {
      return origSetTransform(${scaleFactor}, 0, 0, ${scaleFactor}, 0, 0);
    }
    return origSetTransform.apply(ctx, arguments);
  };
  window.__stageCtx = ctx;
  window.__exportW = ${W};
  window.__exportH = ${H};
})();
</script>
${scriptTags.join("\n")}
<script>
window.__exporter = {
  async loadTutorFrame(lf) {
    const resp = await fetch('/__tutor_rgba?lf=' + lf);
    if (!resp.ok) throw new Error('tutor fetch failed lf=' + lf + ' status=' + resp.status);
    const buf = await resp.arrayBuffer();
    const imgData = new ImageData(new Uint8ClampedArray(buf), 1920, 1080);
    window.__tutorCtx.putImageData(imgData, 0, 0);
  },
  async renderAndUpload(f) {
    await window.movie.warm(f, 12);
    let tries = 0;
    while (!window.movie.ready(f)) {
      if (++tries > 200) throw new Error('Frame assets not ready at f=' + f);
      await new Promise(r => setTimeout(r, 15));
    }
    const [part, val] = window.movie.keys(f);
    if (part === 'tutor' && window.movie.wantsVideo(f)) {
      await this.loadTutorFrame(val);
    }
    window.movie.paint(f);
    const pixels = window.__stageCtx.getImageData(0, 0, window.__exportW, window.__exportH).data;
    const resp = await fetch('/__frame?f=' + f, {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: pixels
    });
    if (!resp.ok) throw new Error('frame upload failed f=' + f + ' status=' + resp.status);
    return true;
  },
  async renderPngBase64(f) {
    await window.movie.warm(f, 12);
    let tries = 0;
    while (!window.movie.ready(f)) {
      if (++tries > 200) throw new Error('Frame assets not ready at f=' + f);
      await new Promise(r => setTimeout(r, 15));
    }
    const [part, val] = window.movie.keys(f);
    if (part === 'tutor' && window.movie.wantsVideo(f)) {
      await this.loadTutorFrame(val);
    }
    window.movie.paint(f);
    return document.getElementById('screen').toDataURL('image/png').split(',')[1];
  }
};
</script>
</html>`;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
};

function startExportServer({ port, mode, tutorStream, onFrameBuf }) {
  const is4k = mode === "4k";
  const htmlBody = Buffer.from(buildExportHtml(mode), "utf8");
  let oldShotsPatched = null;
  let railsPatched = null;
  if (is4k) {
    oldShotsPatched = fs.readFileSync(path.join(BASE, "整片工程/旧镜头-04.js"), "utf8")
      .replace("const variants=[0,1].map(()=>canvas(1024,576));", "const variants=[0,1].map(()=>canvas(1920,1080));")
      .replace("c.save();c.scale(.8,.8);c.fillStyle='#0e0e0e';", "c.save();c.scale(1.5,1.5);c.fillStyle='#0e0e0e';")
      .replace("const cueStrip=canvas(1260,144),label=cueStrip.getContext('2d');", "const cueStrip=canvas(2520,288),label=cueStrip.getContext('2d');")
      .replace("label.setTransform(1.5,0,0,1.5,-336,-924);", "label.setTransform(3,0,0,3,-672,-1848);")
      .replace("label.restore();label.clearRect(0,0,1260,144);", "label.restore();label.clearRect(0,0,2520,288);");
    railsPatched = fs.readFileSync(path.join(BASE, "整片工程/七站.js"), "utf8")
      .replace("ka.setSize(1920,1080,!1);", "ka.setSize(3840,2160,!1);");
  }

  const srv = http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url, "http://127.0.0.1");
      const pathname = decodeURIComponent(urlObj.pathname);

      if (pathname === "/教程粗剪/__export.html") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Content-Length": htmlBody.length });
        res.end(htmlBody);
        return;
      }

      if (pathname === "/__tutor_rgba") {
        const lf = parseInt(urlObj.searchParams.get("lf"), 10);
        const buf = await tutorStream.getFrame(lf);
        res.writeHead(200, { "Content-Type": "application/octet-stream", "Content-Length": buf.length });
        res.end(buf);
        return;
      }

      if (pathname === "/__frame" && req.method === "POST") {
        const f = parseInt(urlObj.searchParams.get("f"), 10);
        const bufs = [];
        for await (const ch of req) bufs.push(ch);
        const raw = Buffer.concat(bufs);
        await onFrameBuf(f, raw);
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("ok");
        return;
      }

      // Resolve relative to AI_DIR (projects/ai-editor/) so /教程粗剪/... and /粗剪与选样/... both resolve identically to file://!
      const rel = pathname.replace(/^\/+/, "");
      if (is4k && rel === "教程粗剪/整片工程/旧镜头-04.js") {
        const b = Buffer.from(oldShotsPatched, "utf8");
        res.writeHead(200, { "Content-Type": MIME[".js"], "Content-Length": b.length });
        res.end(b);
        return;
      }
      if (is4k && rel === "教程粗剪/整片工程/七站.js") {
        const b = Buffer.from(railsPatched, "utf8");
        res.writeHead(200, { "Content-Type": MIME[".js"], "Content-Length": b.length });
        res.end(b);
        return;
      }

      const fp = path.resolve(AI_DIR, rel);
      if (!fp.startsWith(AI_DIR) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404); res.end("not found: " + rel); return;
      }
      const st = fs.statSync(fp);
      const ct = MIME[path.extname(fp).toLowerCase()] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": ct, "Content-Length": st.size });
      fs.createReadStream(fp).pipe(res);
    } catch (e) {
      res.writeHead(500); res.end(String(e));
    }
  });

  return new Promise(res => srv.listen(port, "127.0.0.1", () => res(srv)));
}

async function withChromePage(url, cdpPort, fn) {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-exp4k-"));
  const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
    "--headless=new", "--remote-debugging-port=" + cdpPort, "--user-data-dir=" + userData,
    "--window-size=800,600", "--no-first-run", "--no-default-browser-check", url
  ], { stdio: "ignore" });
  try {
    let wsUrl = null;
    for (let i = 0; i < 60; i++) {
      await new Promise(r => setTimeout(r, 200));
      try {
        const list = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
        const t = list.find(x => x.type === "page" && x.url.includes("__export.html"));
        if (t) { wsUrl = t.webSocketDebuggerUrl; break; }
      } catch {}
    }
    if (!wsUrl) throw new Error("Chrome page target not ready");
    await new Promise(r => setTimeout(r, 600));
    const ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let cid = 0;
    const pending = new Map();
    const errors = [];
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const p = pending.get(m.id); pending.delete(m.id);
        if (m.error) p.rej(new Error(JSON.stringify(m.error))); else p.res(m.result);
      } else if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails?.text || "exc");
      else if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(m.params.args.map(a => a.value || a.description).join(" "));
    };
    const send = (method, params = {}) => new Promise((res, rej) => {
      const id = ++cid; pending.set(id, { res, rej });
      ws.send(JSON.stringify({ id, method, params }));
    });
    await send("Runtime.enable");
    const evalJs = async expr => {
      const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
      return r.result.value;
    };
    await evalJs(`(async()=>{
      for (let i = 0; i < 200 && (!window.archivePlayer || !window.movie || !window.__exporter); i++) {
        await new Promise(r => setTimeout(r, 50));
      }
      if (!window.archivePlayer || !window.movie) throw new Error('Scripts failed to load');
      await window.archivePlayer.ready;
      return true;
    })()`);
    const out = await fn({ evalJs, errors });
    ws.close();
    return { out, errors };
  } finally {
    try { chrome.kill("SIGKILL"); } catch {}
    try { fs.rmSync(userData, { recursive: true, force: true }); } catch {}
  }
}

function probeFrameCount(mp4Path) {
  if (!fs.existsSync(mp4Path)) return -1;
  try {
    const out = execFileSync("ffprobe", [
      "-v", "error", "-select_streams", "v:0", "-count_frames",
      "-show_entries", "stream=nb_read_frames,width,height,r_frame_rate,pix_fmt",
      "-of", "json", mp4Path
    ], { encoding: "utf8" });
    const st = JSON.parse(out).streams?.[0];
    if (!st) return -1;
    return {
      frames: parseInt(st.nb_read_frames, 10),
      width: st.width, height: st.height,
      fps: st.r_frame_rate, pixFmt: st.pix_fmt
    };
  } catch {
    return -1;
  }
}

async function encodeChunk(chunkIdx, gStart, gEnd, workerSlot) {
  const expected = gEnd - gStart;
  const outMp4 = path.join(CHUNKS_DIR, `chunk_${String(chunkIdx).padStart(2, "0")}.mp4`);
  const tmpMp4 = outMp4 + ".tmp.mp4";

  // Resume check: skip if already exists with exact frame count & 3840x2160!
  const existing = probeFrameCount(outMp4);
  if (existing && existing.frames === expected && existing.width === 3840 && existing.height === 2160) {
    console.log(`[C${String(chunkIdx).padStart(2, "0")}] SKIP (verified ${expected}f, ${(fs.statSync(outMp4).size/1048576).toFixed(1)} MB)`);
    return { chunkIdx, skipped: true, frames: expected };
  }

  const httpPort = 18820 + workerSlot;
  const cdpPort = 9420 + workerSlot;
  const lfSpan = lfRangeForChunk(gStart, gEnd);
  const tutorStream = lfSpan ? new TutorFrameStream(lfSpan[0], lfSpan[1]) : null;

  const ff = spawn("ffmpeg", [
    "-y", "-v", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", "3840x2160", "-r", "25", "-i", "-",
    "-vf", "scale=in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p",
    "-c:v", "libx264", "-preset", "medium", "-crf", "17",
    "-profile:v", "high", "-level:v", "5.1",
    "-pix_fmt", "yuv420p",
    "-g", "50", "-bf", "2",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709:open-gop=0:scenecut=40:vbv-maxrate=45000:vbv-bufsize=90000",
    "-video_track_timescale", "12800",
    "-an", tmpMp4
  ], { stdio: ["pipe", "ignore", "pipe"] });

  let ffErr = "";
  ff.stderr.on("data", d => { ffErr += d.toString(); });
  const ffDone = new Promise((res, rej) => {
    ff.on("close", code => code === 0 ? res() : rej(new Error(`ffmpeg C${chunkIdx} exit ${code}: ${ffErr}`)));
    ff.on("error", rej);
  });

  let writtenFrames = 0;
  const expectBytes = 3840 * 2160 * 4;
  const srv = await startExportServer({
    port: httpPort,
    mode: "4k",
    tutorStream,
    onFrameBuf: async (f, raw) => {
      if (raw.length !== expectBytes) throw new Error(`Bad frame size at f=${f}: ${raw.length}`);
      if (f !== gStart + writtenFrames) throw new Error(`Out-of-order frame: got ${f}, expected ${gStart + writtenFrames}`);
      writtenFrames++;
      if (!ff.stdin.write(raw)) {
        await new Promise(r => ff.stdin.once("drain", r));
      }
    }
  });

  const t0 = Date.now();
  try {
    console.log(`[C${String(chunkIdx).padStart(2, "0")}] START f=${gStart}..${gEnd - 1} (${expected}f, tutor=${lfSpan ? lfSpan[0] + ".." + lfSpan[1] : "none"})`);
    const { errors } = await withChromePage(`http://127.0.0.1:${httpPort}/${encodeURIComponent("教程粗剪")}/__export.html`, cdpPort, async ({ evalJs }) => {
      // Render in batches of 50 frames so we print live progress
      for (let b0 = gStart; b0 < gEnd; b0 += 50) {
        const b1 = Math.min(gEnd, b0 + 50);
        await evalJs(`(async()=>{
          for (let f = ${b0}; f < ${b1}; f++) {
            await window.__exporter.renderAndUpload(f);
          }
          return true;
        })()`);
        if ((b1 - gStart) % 250 === 0 || b1 === gEnd) {
          const dt = (Date.now() - t0) / 1000;
          const fps = (b1 - gStart) / Math.max(0.01, dt);
          console.log(`[C${String(chunkIdx).padStart(2, "0")}] ${b1 - gStart}/${expected}f (${fps.toFixed(2)} fps, ${dt.toFixed(1)}s)`);
        }
      }
    });
    if (errors.length) throw new Error(`Browser errors in C${chunkIdx}: ${errors.join("; ")}`);
    if (writtenFrames !== expected) throw new Error(`Written ${writtenFrames} != expected ${expected}`);
    ff.stdin.end();
    await ffDone;
    const probe = probeFrameCount(tmpMp4);
    if (!probe || probe.frames !== expected) throw new Error(`Probe mismatch on C${chunkIdx}: ${JSON.stringify(probe)}`);
    fs.renameSync(tmpMp4, outMp4);
    const sec = (Date.now() - t0) / 1000;
    const mb = (fs.statSync(outMp4).size / 1048576).toFixed(1);
    console.log(`[C${String(chunkIdx).padStart(2, "0")}] DONE ${expected}f in ${sec.toFixed(1)}s (${(expected / sec).toFixed(2)} fps), ${mb} MB`);
    return { chunkIdx, skipped: false, frames: expected, sec: +sec.toFixed(1), mb: +mb };
  } finally {
    try { ff.stdin.destroy(); ff.kill("SIGKILL"); } catch {}
    if (tutorStream) tutorStream.close();
    srv.close();
    if (fs.existsSync(tmpMp4)) try { fs.unlinkSync(tmpMp4); } catch {}
  }
}

async function runPreflight() {
  console.log("=== PREFLIGHT: Key-shot 4K vs 1080p comparison + 50-frame speed benchmark ===");
  const keyFrames = [
    { name: "kf01_intro_tear", f: 200 },
    { name: "kf02_rail0_webgl", f: 1410 },
    { name: "kf03_prompt_card", f: 1769 },
    { name: "kf04_s02_solo_sync", f: 4546 },
    { name: "kf05_v1_revisions", f: 11850 },
    { name: "kf06_end_person", f: 13550 },
  ];

  // For each key frame, capture 4K PNG and 1080p reference PNG using exact single-frame tutor stream
  for (const mode of ["4k", "1080p"]) {
    // Capture in ascending f order (so tutor lf is monotonic!)
    const lfs = keyFrames.map(k => { const s = segOf(k.f); return s.type === "tutor" ? s.lf0 + (k.f - s.g0) : null; }).filter(x => x !== null);
    const minLf = Math.min(...lfs), maxLf = Math.max(...lfs);
    // For sparse preflight frames, open a tiny on-demand tutor decoder per frame
    const sparseTutor = {
      async getFrame(lf) {
        return execFileSync("ffmpeg", [
          "-v", "error", "-ss", (lf / 25).toFixed(6), "-i", TUTOR_MP4,
          "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgba", "-"
        ], { maxBuffer: 16 * 1024 * 1024 });
      }
    };
    const srv = await startExportServer({ port: 18815, mode, tutorStream: sparseTutor, onFrameBuf: async () => {} });
    try {
      const { errors } = await withChromePage(`http://127.0.0.1:18815/${encodeURIComponent("教程粗剪")}/__export.html`, 9415, async ({ evalJs }) => {
        for (const kf of keyFrames) {
          const b64 = await evalJs(`window.__exporter.renderPngBase64(${kf.f})`);
          const fp = path.join(PREFLIGHT_DIR, `${kf.name}_${mode}.png`);
          fs.writeFileSync(fp, Buffer.from(b64, "base64"));
          console.log(`PREFLIGHT SHOT: ${path.basename(fp)} (f=${kf.f})`);
        }
      });
      if (errors.length) throw new Error(`Preflight ${mode} errors: ${errors.join("; ")}`);
    } finally {
      srv.close();
    }
  }

  // Benchmark 50-frame streaming encode (f=1750..1800) to measure real speed
  const benchMp4 = path.join(PREFLIGHT_DIR, "bench_50f.mp4");
  const lfSpan = lfRangeForChunk(1750, 1800);
  const ts = new TutorFrameStream(lfSpan[0], lfSpan[1]);
  const ff = spawn("ffmpeg", [
    "-y", "-v", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", "3840x2160", "-r", "25", "-i", "-",
    "-vf", "scale=in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p",
    "-c:v", "libx264", "-preset", "medium", "-crf", "17",
    "-profile:v", "high", "-level:v", "5.1", "-pix_fmt", "yuv420p",
    "-g", "50", "-bf", "2",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709:open-gop=0:scenecut=40:vbv-maxrate=45000:vbv-bufsize=90000",
    "-video_track_timescale", "12800", "-an", benchMp4
  ], { stdio: ["pipe", "ignore", "pipe"] });
  const ffDone = new Promise((res, rej) => ff.on("close", c => c === 0 ? res() : rej(new Error("bench exit " + c))));
  const srv = await startExportServer({
    port: 18816, mode: "4k", tutorStream: ts,
    onFrameBuf: async (f, raw) => { if (!ff.stdin.write(raw)) await new Promise(r => ff.stdin.once("drain", r)); }
  });
  const t0 = Date.now();
  try {
    await withChromePage(`http://127.0.0.1:18816/${encodeURIComponent("教程粗剪")}/__export.html`, 9416, async ({ evalJs }) => {
      await evalJs(`(async()=>{ for(let f=1750;f<1800;f++) await window.__exporter.renderAndUpload(f); return true; })()`);
    });
    ff.stdin.end();
    await ffDone;
  } finally {
    ts.close(); srv.close();
  }
  const dt = (Date.now() - t0) / 1000;
  const pr = probeFrameCount(benchMp4);
  const mb = (fs.statSync(benchMp4).size / 1048576).toFixed(2);
  console.log(`BENCHMARK 50f: ${dt.toFixed(2)}s (${(50/dt).toFixed(2)} fps single-worker, ~${(13594/(50/dt)/3/60).toFixed(1)} min @ 3 workers), size=${mb} MB, probe=${JSON.stringify(pr)}`);
}

async function runFullExport(concurrency = 3) {
  console.log(`=== FULL 4K EXPORT (${TOTAL_FRAMES} frames across ${CHUNKS.length} chunks, concurrency=${concurrency}) ===`);
  const tAll = Date.now();
  let nextIdx = 0;
  const results = new Array(CHUNKS.length);

  async function worker(slot) {
    while (true) {
      const idx = nextIdx++;
      if (idx >= CHUNKS.length) break;
      const [g0, g1] = CHUNKS[idx];
      let attempt = 0;
      while (true) {
        try {
          results[idx] = await encodeChunk(idx, g0, g1, slot);
          break;
        } catch (err) {
          attempt++;
          console.error(`[C${String(idx).padStart(2, "0")}] ERROR attempt ${attempt}:`, err.message);
          if (attempt >= 3) throw err;
          await new Promise(r => setTimeout(r, 2000));
        }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, (_, s) => worker(s)));

  // Concat all 14 chunks + mux 审片音轨-05.wav (lossless video copy + 320k AAC 48k stereo + faststart)
  const listPath = path.join(WORK, "concat_list.txt");
  const listTxt = CHUNKS.map((_, i) => `file '${path.join(CHUNKS_DIR, `chunk_${String(i).padStart(2, "0")}.mp4`)}'`).join("\n") + "\n";
  fs.writeFileSync(listPath, listTxt, "utf8");

  console.log("=== CONCAT + MUX FINAL 4K MP4 ===");
  execFileSync("ffmpeg", [
    "-y", "-v", "warning",
    "-f", "concat", "-safe", "0", "-i", listPath,
    "-i", MASTER_WAV,
    "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "copy",
    "-c:a", "aac_at", "-b:a", "320k", "-ar", "48000", "-ac", "2",
    "-movflags", "+faststart",
    "-brand", "mp42",
    OUT_MP4
  ], { stdio: "inherit" });

  const totalSec = ((Date.now() - tAll) / 1000).toFixed(1);
  const finalSize = fs.statSync(OUT_MP4).size;
  console.log(`=== FINAL 4K MP4 COMPLETE: ${OUT_MP4} (${(finalSize / 1048576).toFixed(2)} MB) in ${totalSec}s ===`);
  fs.writeFileSync(path.join(WORK, "export_summary.json"), JSON.stringify({ outMp4: OUT_MP4, sizeBytes: finalSize, totalSec: +totalSec, chunks: results }, null, 2));
}

(async () => {
  const arg = process.argv[2] || "preflight";
  if (arg === "preflight") await runPreflight();
  else if (arg === "full") await runFullExport(parseInt(process.argv[3] || "3", 10));
  else throw new Error("Usage: node export_v05_4k.js [preflight | full [concurrency]]");
})();
