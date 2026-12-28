// 《逆光特写》—— window.films[3]
// 动手前已按要求完整读过 ai-jianji 踩坑清单和「我的规矩.md」。本段只做浏览器实时预览，不渲染、不导出。
// 宿主负责画左上角版本名和底部字幕，这里不画字幕、版本名和字幕底板。全片只用唯一一路真人画面，
// 抠像（H.person）和原片（v）在同一帧里始终对齐，保证画面里只有一个人。
//
// ┌────┬────────────┬──────────────────────┬──────────────────────────────────────────────────────────────┬──────────────────────┐
// │ #  │ 起止(秒)    │ 台词                  │ 景别 / 机位 / 光（画面只讲这一句）                              │ 节奏 / 卡点             │
// ├────┼────────────┼──────────────────────┼──────────────────────────────────────────────────────────────┼──────────────────────┤
// │ 1  │ 0.00–1.92  │ 你有没有这种感觉？      │ 人物海报式偏轴近景，人在画面右侧，背后是暗调幕布片场。左后方    │ 0.19 强拍起光，0.94     │
// │    │            │                      │ 暖色逆光勾出发丝和肩线，正脸几乎全暗；0.19 起正面键光慢慢抬起，  │「这种感觉」时脸亮出，    │
// │    │            │                      │ 到 0.94 脸完全亮出，右侧暗部偏冷。                             │ 全程缓慢推近            │
// │ 2  │ 1.92–3.65  │ 明明拍的时候很认真      │ 1.92 硬切中近景，人在左侧，平光、低反差、颜色偏灰。2.72 强拍     │ 先平后狠：一刀切景别，  │
// │    │            │                      │（很认真 2.75）切进特写，右侧键光三帧内打开，光比拉大，背景台灯   │ 同时拉开光比            │
// │    │            │                      │ 光斑变暖，镜头稳稳推近。                                       │                      │
// │ 3  │ 3.65–5.27  │ 结果一剪出来           │ 冷色逆光偏轴近景，人在右侧。4.35「剪」跳切到中景：逆光掉一半，  │ 两次跳切就是「剪」本身 │
// │    │            │                      │ 颜色发灰。4.80 再跳切：光完全变平，背景变成灰纸。               │                      │
// │ 4  │ 5.27–7.08  │ 还是像干巴巴地念稿      │ 硬切黑白证件照：正中构图、顶光、灰纸背景、身后落影。切入时闪一  │ 长停顿，靠表情出冷幽默 │
// │    │            │                      │ 下快门光，之后画面一动不动。5.68 左侧淡入宋体「干巴巴」。        │                      │
// │ 5  │ 7.08–8.80  │ 连自己都看不下去        │ 同一黑白机位极慢地往前蹭。7.80 强拍（看不下去 7.76）急推到脸部  │ 憋住 → 急推 → 定住     │
// │    │            │                      │ 特写后定住，顶光更硬。                                         │                      │
// │ 6  │ 8.80–11.24 │ 其实呢，把一条普通原片   │ 切回彩色原片的完整画面：灰窗帘、显示器、手机支架，不调色、不动。 │ 先静；从「普通原片」起  │
// │    │            │                      │ 10.11「普通原片」起镜头开始缓慢推近。                           │ 缓推蓄力                │
// │ 7  │ 11.24–12.72│ 剪成有大片感           │ 继续推近，房间光略微压暗。11.72 强拍跟着双手打开（11.8），暖阳   │ 蓄力 → 双手打开 → 舒展  │
// │    │            │                      │ 从人身前往两边铺开，换成墙上有窗格光斑的棚拍空间：暖光照出白衣   │                      │
// │    │            │                      │ 纹理，暗部偏冷，空气里有光柱。11.80 左侧淡入宋体「大片感」。     │                      │
// │ 8  │ 12.72–14.80│ 真没你想象中的那么玄学   │ 切到更开的机位，揭开光源：左边墙上就是一扇过曝的窗，光穿过空气  │ 揭晓后收住，不再闪动     │
// │    │            │                      │ 照到人和后墙。13.80 强拍（玄学 13.94）光线略微变强，然后保持。   │                      │
// └────┴────────────┴──────────────────────┴──────────────────────────────────────────────────────────────┴──────────────────────┘
// 全片只有两处宋体短语：「干巴巴」「大片感」，都放在人物身旁的空处，避开宿主的字幕区和版本名区，不提前出现。
(function () {
  'use strict';
  window.films = window.films || {};

  const W = 1280, HH = 720, BW = 1408, BH = 792;
  const RPATCH = [[790, 55], [1170, 15], [1210, 465], [830, 520]];   // 第 7 句墙上窗格光斑
  const WPATCH = [[890, 62], [1232, 26], [1262, 468], [924, 518]];   // 第 8 句墙上窗格光斑
  const WIN = [[85, 125], [285, 170], [285, 585], [85, 640]];        // 第 8 句左墙窗户

  const cl = (x, a, b) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const ss = (a, b, x) => { const u = cl((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const eo = (u) => { u = cl(u, 0, 1); return 1 - Math.pow(1 - u, 3); };
  function mk(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  const FILTER_OK = (() => {
    try { const x = mk(2, 2).getContext('2d'); if (typeof x.filter !== 'string') return false; x.filter = 'blur(1px)'; return x.filter === 'blur(1px)'; }
    catch (e) { return false; }
  })();
  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0; let q = s;
      q = Math.imul(q ^ (q >>> 15), q | 1); q ^= q + Math.imul(q ^ (q >>> 7), q | 61);
      return ((q ^ (q >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rgba(r, g, b, a) { return 'rgba(' + r + ',' + g + ',' + b + ',' + cl(a, 0, 1).toFixed(3) + ')'; }
  function poly(x, p) { x.beginPath(); x.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) x.lineTo(p[i][0], p[i][1]); x.closePath(); }
  function seg(x, a, b) { x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
  function bil(q, u, v) {
    const t0 = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u)];
    const b0 = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u)];
    return [lerp(t0[0], b0[0], v), lerp(t0[1], b0[1], v)];
  }
  function glow(x, cx, cy, r, col, a, op) {
    if (a <= 0.002) return;
    x.save(); x.globalCompositeOperation = op || 'screen';
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, rgba(col[0], col[1], col[2], a));
    g.addColorStop(0.5, rgba(col[0], col[1], col[2], a * 0.42));
    g.addColorStop(1, rgba(col[0], col[1], col[2], 0));
    x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); x.restore();
  }

  // ───────── 静态纹理（只生成一次，用固定种子，每次结果一样） ─────────
  function grain(seed, n, a) {
    const cv = mk(256, 256), x = cv.getContext('2d'), r = rng(seed);
    for (let i = 0; i < n; i++) {
      const v = r(), s = 0.6 + r() * 1.6;
      x.fillStyle = v < 0.5 ? rgba(255, 248, 236, a * r()) : rgba(0, 0, 0, a * r() * 1.3);
      x.fillRect(r() * 256, r() * 256, s, s);
    }
    return cv;
  }
  function tile(x, cv, alpha, op) {
    x.save(); x.globalAlpha = alpha; if (op) x.globalCompositeOperation = op;
    for (let yy = 0; yy < HH + 256; yy += 256) for (let xx = 0; xx < W + 256; xx += 256) x.drawImage(cv, xx, yy);
    x.restore();
  }
  function blobs(x, r, n, cols, a0, a1, r0, r1) {
    for (let i = 0; i < n; i++) {
      const px = r() * W, py = r() * HH, rad = r0 + r() * (r1 - r0), c = cols[(r() * cols.length) | 0], a = a0 + r() * (a1 - a0);
      const g = x.createRadialGradient(px, py, 0, px, py, rad);
      g.addColorStop(0, rgba(c[0], c[1], c[2], a)); g.addColorStop(1, rgba(c[0], c[1], c[2], 0));
      x.fillStyle = g; x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
    }
  }
  function blurInto(dst, src, rad, alpha, op) {
    dst.save(); dst.setTransform(1, 0, 0, 1, 0, 0); dst.globalCompositeOperation = op || 'source-over'; dst.globalAlpha = alpha;
    if (FILTER_OK) { dst.filter = 'blur(' + rad + 'px)'; dst.drawImage(src, 0, 0); dst.filter = 'none'; }
    else {
      const tmp = mk(src.width, src.height), tx = tmp.getContext('2d'), n = 16;
      tx.globalCompositeOperation = 'lighter'; tx.globalAlpha = 1 / (n + 1); tx.drawImage(src, 0, 0);
      for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2, rr = rad * (i % 2 ? 1 : 0.55); tx.drawImage(src, Math.cos(an) * rr, Math.sin(an) * rr); }
      dst.drawImage(tmp, 0, 0);
    }
    dst.restore();
  }
  function paintDark(gt) { // 暗调幕布片场
    const cv = mk(BW, BH), x = cv.getContext('2d'); x.scale(BW / W, BH / HH); const r = rng(11);
    x.fillStyle = '#0b0f12'; x.fillRect(0, 0, W, HH);
    blobs(x, r, 80, [[28, 36, 42], [17, 23, 28], [38, 42, 44], [44, 37, 32], [22, 30, 33]], 0.22, 0.55, 60, 300);
    for (let i = 0; i < 16; i++) { // 幕布的竖向褶皱
      const px = r() * W, wd = 18 + r() * 80, lt = r() < 0.5, col = lt ? [230, 220, 205] : [0, 0, 0], a = 0.02 + r() * 0.035;
      const g = x.createLinearGradient(px - wd, 0, px + wd, 0);
      g.addColorStop(0, rgba(col[0], col[1], col[2], 0)); g.addColorStop(0.5, rgba(col[0], col[1], col[2], a)); g.addColorStop(1, rgba(col[0], col[1], col[2], 0));
      x.fillStyle = g; x.fillRect(px - wd, 0, wd * 2, HH);
    }
    tile(x, gt, 1);
    const v = x.createRadialGradient(W * 0.5, HH * 0.42, HH * 0.25, W * 0.5, HH * 0.5, W * 0.72);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.62)'); x.fillStyle = v; x.fillRect(0, 0, W, HH);
    return cv;
  }
  function paintGray(gt) { // 证件照灰纸背景
    const cv = mk(BW, BH), x = cv.getContext('2d'); x.scale(BW / W, BH / HH); const r = rng(23);
    x.fillStyle = '#86888a'; x.fillRect(0, 0, W, HH);
    blobs(x, r, 40, [[150, 152, 154], [108, 110, 112]], 0.05, 0.12, 100, 320);
    let g = x.createRadialGradient(640, -80, 40, 640, -80, 820);
    g.addColorStop(0, 'rgba(255,255,255,0.38)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, HH);
    g = x.createLinearGradient(0, 380, 0, HH); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.3)'); x.fillStyle = g; x.fillRect(0, 0, W, HH);
    tile(x, gt, 0.8);
    return cv;
  }
  function paintRoom(win, gt) { // 暖阳棚拍房间：灰泥墙和窗格光斑；第 8 句另加左墙窗户
    const cv = mk(BW, BH), x = cv.getContext('2d'); x.scale(BW / W, BH / HH); const r = rng(win ? 71 : 53);
    let g = x.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, '#3b332d'); g.addColorStop(0.55, '#3a3634'); g.addColorStop(1, '#1f252d'); x.fillStyle = g; x.fillRect(0, 0, W, HH);
    blobs(x, r, 110, [[124, 104, 86], [72, 66, 62], [50, 58, 70], [146, 122, 98], [34, 38, 44]], 0.04, 0.13, 24, 170);
    tile(x, gt, 1);
    g = x.createLinearGradient(0, 0, 0, HH);
    g.addColorStop(0, 'rgba(10,14,22,0.32)'); g.addColorStop(0.34, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,10,16,0.5)'); x.fillStyle = g; x.fillRect(0, 0, W, HH);
    const q = win ? WPATCH : RPATCH;
    const L = mk(BW, BH), lx = L.getContext('2d'); lx.scale(BW / W, BH / HH);
    g = lx.createLinearGradient(q[0][0], 0, q[1][0], 0);
    g.addColorStop(0, 'rgba(255,216,154,1)'); g.addColorStop(1, 'rgba(248,168,104,0.82)'); lx.fillStyle = g; poly(lx, q); lx.fill();
    lx.globalCompositeOperation = 'destination-out'; lx.strokeStyle = '#000';
    lx.lineWidth = 17; seg(lx, bil(q, 0.5, 0), bil(q, 0.5, 1));
    lx.lineWidth = 12; seg(lx, bil(q, 0, 1 / 3), bil(q, 1, 1 / 3)); seg(lx, bil(q, 0, 2 / 3), bil(q, 1, 2 / 3));
    lx.lineWidth = 11; poly(lx, q); lx.stroke();
    blurInto(x, L, 5, 0.95, 'screen');
    blurInto(x, L, 34, 0.42, 'screen');
    tile(x, gt, 0.9, 'overlay');
    glow(x, 140, 640, 440, [205, 122, 72], 0.15);
    glow(x, 1240, 40, 520, [84, 112, 152], 0.16);
    if (win) {
      const lw = [[0, 0], [340, 92], [340, 652], [0, 720]];
      g = x.createLinearGradient(0, 0, 340, 0); g.addColorStop(0, '#121416'); g.addColorStop(1, '#25221e');
      x.fillStyle = g; poly(x, lw); x.fill();
      x.save(); poly(x, lw); x.clip(); tile(x, gt, 0.8); x.restore();
      g = x.createLinearGradient(318, 0, 372, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,0.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(318, 0, 54, HH);
      x.fillStyle = '#5d4c3e'; poly(x, [WIN[1], [302, 176], [302, 579], WIN[2]]); x.fill();
      const G = mk(BW, BH), gx = G.getContext('2d'); gx.scale(BW / W, BH / HH);
      g = gx.createLinearGradient(0, WIN[0][1], 0, WIN[3][1]); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#ffe4bc');
      gx.fillStyle = g; poly(gx, WIN); gx.fill();
      for (let i = 0; i < 10; i++) { // 纱帘褶皱
        const u0 = i / 10, u1 = (i + 1) / 10;
        gx.fillStyle = rgba(206, 176, 138, 0.05 + 0.07 * ((i * 7) % 3) / 2);
        poly(gx, [bil(WIN, u0, 0), bil(WIN, u1, 0), bil(WIN, u1, 1), bil(WIN, u0, 1)]); gx.fill();
      }
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(G, 0, 0); x.restore();
      x.strokeStyle = '#3b3029';
      x.lineWidth = 9; seg(x, bil(WIN, 0.5, 0), bil(WIN, 0.5, 1));
      x.lineWidth = 7; seg(x, bil(WIN, 0, 1 / 3), bil(WIN, 1, 1 / 3)); seg(x, bil(WIN, 0, 2 / 3), bil(WIN, 1, 2 / 3));
      x.lineWidth = 12; poly(x, WIN); x.stroke();
      blurInto(x, G, 10, 0.65, 'screen');
      blurInto(x, G, 48, 0.38, 'screen');
      glow(x, 200, 650, 300, [255, 214, 160], 0.18);
    }
    return cv;
  }
  let KIT = null;
  function kit() {
    if (KIT) return KIT;
    const gt = grain(7, 7000, 0.07);
    KIT = { dark: paintDark(gt), gray: paintGray(gt), room: paintRoom(false, gt), win: paintRoom(true, gt) };
    return KIT;
  }

  // ───────── 卡点时间：从实测鼓点里取，取不到就用原来的秒数 ─────────
  function nb(a, x, w) { let best = x, d = w; for (let i = 0; i < a.length; i++) { const e = Math.abs(a[i] - x); if (e < d) { d = e; best = a[i]; } } return best; }
  function af(a, x, w) { for (let i = 0; i < a.length; i++) if (a[i] >= x && a[i] <= x + w) return a[i]; return x; }
  let TM = null, TB = null;
  function times(b) {
    if (TM && TB === b) return TM;
    TB = b;
    const a = Array.isArray(b) && b.length ? b : (Array.isArray(window.hits) ? window.hits : []);
    const m = {
      K2: nb(a, 2.75, 0.1), C3: af(a, 3.60, 0.07), J1: nb(a, 4.36, 0.1), J2: nb(a, 4.80, 0.1),
      C4: af(a, 5.20, 0.08), Z: nb(a, 7.78, 0.1), O: nb(a, 11.76, 0.1), S: nb(a, 13.90, 0.15)
    };
    if (!(m.K2 > 1.95 && m.K2 < m.C3 && m.C3 < m.J1 && m.J1 < m.J2 && m.J2 < m.C4 && m.C4 < 5.4)) { m.K2 = 2.75; m.C3 = 3.6; m.J1 = 4.36; m.J2 = 4.8; m.C4 = 5.2; }
    if (!(m.Z > 7.2 && m.Z < 8.6)) m.Z = 7.78;
    if (!(m.O > 11.4 && m.O < 12.3)) m.O = 11.76;
    if (!(m.S > 13.0 && m.S < 14.3)) m.S = 13.9;
    TM = m; return m;
  }

  // ───────── 人物镜头 ─────────
  // 对应关系：发顶的原图 y≈255 落到画布 top，脸中心原图 x=865 落到画布 cx，比例 s=height/820
  function geo(cx, top, h) { const s = h / 820; return { s, x: cx - 865 * s, y: top - 255 * s, w: 1920 * s, h: 1080 * s, cx, top }; }
  function rawGeo(s, cx, top) {
    const w = 1920 * s, h = 1080 * s;
    const x = cl(cx - 865 * s, W - w, 0), y = cl(top - 255 * s, HH - h, 0);
    return { s, x, y, w, h, cx: x + 865 * s, top: y + 255 * s };
  }
  function put(x, img, g) { x.drawImage(img, g.x, g.y, g.w, g.h); }

  const pool = {};
  function buf(name, ref) {
    const m = ref.getTransform();
    const k = cl(Math.hypot(m.a, m.b) || 1, 1, 3), pw = Math.round(W * k), ph = Math.round(HH * k);
    let o = pool[name];
    if (!o || o.cv.width !== pw || o.cv.height !== ph) { const cv = mk(pw, ph); o = { cv, x: cv.getContext('2d') }; pool[name] = o; }
    const x = o.x;
    x.setTransform(k, 0, 0, k, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    if (FILTER_OK) x.filter = 'none';
    x.clearRect(0, 0, W, HH);
    return x;
  }
  function side(A, x0, x1, c0, c1) { const g = A.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c0); g.addColorStop(1, c1); A.fillStyle = g; A.fillRect(0, 0, W, HH); }
  function vert(A, st) {
    const y0 = st[0][0], y1 = Math.max(st[st.length - 1][0], y0 + 1);
    const g = A.createLinearGradient(0, y0, 0, y1);
    for (let i = 0; i < st.length; i++) g.addColorStop(cl((st[i][0] - y0) / (y1 - y0), 0, 1), st[i][1]);
    A.fillStyle = g; A.fillRect(0, 0, W, HH);
  }
  function flat(A, col) { A.fillStyle = col; A.fillRect(0, 0, W, HH); }

  // 人物抠像 → 调色 → 只在人物身上打光（source-atop）→ 落影 → 边缘逆光（用平移后的轮廓相减，叠加到画面上）
  function subject(c, P, g, o) {
    const A = buf('A', c);
    if (FILTER_OK && o.filter) A.filter = o.filter;
    put(A, P, g);
    if (FILTER_OK) A.filter = 'none';
    if (o.gray && !FILTER_OK) {
      A.globalCompositeOperation = 'saturation'; A.fillStyle = '#808080'; A.fillRect(0, 0, W, HH);
      A.globalCompositeOperation = 'destination-in'; put(A, P, g);
    }
    if (o.shade) { A.globalCompositeOperation = 'source-atop'; o.shade(A, g); }
    A.globalCompositeOperation = 'source-over';
    const Ac = A.canvas;
    if (o.shadow) {
      const S = buf('S', c);
      S.globalAlpha = 0.5; S.drawImage(Ac, 0, o.shadow.dy * 0.55, W, HH); S.drawImage(Ac, 0, o.shadow.dy * 1.35, W, HH);
      S.globalAlpha = 1; S.globalCompositeOperation = 'source-in'; S.fillStyle = '#000'; S.fillRect(0, 0, W, HH);
      c.save(); c.globalAlpha = o.shadow.a; c.drawImage(S.canvas, 0, 0, W, HH); c.restore();
    }
    c.drawImage(Ac, 0, 0, W, HH);
    const r = o.rim;
    if (r && r.a > 0.01) {
      const R = buf('R', c);
      R.drawImage(Ac, 0, 0, W, HH);
      R.globalCompositeOperation = 'destination-out';
      R.globalAlpha = 0.45; R.drawImage(Ac, r.dx * 0.3, r.dy * 0.3, W, HH);
      R.globalAlpha = 0.6; R.drawImage(Ac, r.dx * 0.62, r.dy * 0.62, W, HH);
      R.globalAlpha = 1; R.drawImage(Ac, r.dx, r.dy, W, HH);
      if (r.dx > 0) R.clearRect(0, 0, r.dx + 2, HH);
      if (r.dx < 0) R.clearRect(W + r.dx - 2, 0, -r.dx + 2, HH);
      R.globalCompositeOperation = 'source-in';
      const ty = g.y + 255 * g.s, gr = R.createLinearGradient(0, ty, 0, Math.max(ty + 40, HH));
      gr.addColorStop(0, r.c0); gr.addColorStop(0.42, r.c1); gr.addColorStop(1, 'rgba(0,0,0,0)');
      R.fillStyle = gr; R.fillRect(0, 0, W, HH);
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = cl(r.a, 0, 1); c.drawImage(R.canvas, 0, 0, W, HH); c.restore();
    }
  }

  function bgDraw(c, cv, z, ox, oy, alpha) {
    const dw = W * z, dh = HH * z;
    const x = cl((W - dw) / 2 + (ox || 0), W - dw, 0), y = cl((HH - dh) / 2 + (oy || 0), HH - dh, 0);
    c.save(); if (alpha != null) c.globalAlpha = alpha; c.drawImage(cv, x, y, dw, dh); c.restore();
    return { x, y, z };
  }
  function mp(m, p) { return [m.x + p[0] * m.z, m.y + p[1] * m.z]; }
  function vig(c, a) {
    const g = c.createRadialGradient(640, 370, 230, 640, 370, 800);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, rgba(0, 0, 0, a));
    c.save(); c.fillStyle = g; c.fillRect(0, 0, W, HH); c.restore();
  }
  function beam(c, pts, x0, x1, a, col) {
    c.save(); c.globalCompositeOperation = 'screen';
    const g = c.createLinearGradient(x0, 0, Math.max(x1, x0 + 1), 0);
    g.addColorStop(0, rgba(col[0], col[1], col[2], a)); g.addColorStop(1, rgba(col[0], col[1], col[2], a * 0.25));
    c.fillStyle = g; poly(c, pts); c.fill(); c.restore();
  }
  function vtext(c, str, x, y, size, col, a) {
    if (a <= 0.01) return;
    c.save(); c.globalAlpha = cl(a, 0, 1); c.fillStyle = col;
    c.font = '600 ' + size + 'px "Songti SC","STSong","Songti TC",serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const ch = Array.from(str), st = size * 1.16;
    for (let i = 0; i < ch.length; i++) c.fillText(ch[i], x, y + i * st);
    c.restore();
  }

  // ───────── 1 你有没有这种感觉？ ─────────
  function S1(c, P, t) {
    const u = ss(0, 1.92, t), key = ss(0.19, 0.94, t);
    const g = geo(lerp(812, 798, u), lerp(62, 52, u), lerp(990, 1050, u));
    const bm = bgDraw(c, KIT.dark, 1.05, lerp(-6, -22, u), 0);
    let p = mp(bm, [290, 250]); glow(c, p[0], p[1], 470 * bm.z, [255, 150, 82], 0.20 + 0.07 * key);
    p = mp(bm, [1120, 110]); glow(c, p[0], p[1], 520 * bm.z, [70, 100, 132], 0.10);
    beam(c, [mp(bm, [-60, -40]), mp(bm, [300, -40]), mp(bm, [760, 720]), mp(bm, [200, 720])], 0, 700, 0.05 + 0.02 * key, [255, 190, 130]);
    const fx = g.cx;
    subject(c, P, g, {
      filter: 'contrast(1.16) saturate(0.8) brightness(0.95)',
      shade: (A) => { side(A, fx - 250, fx + 250, rgba(255, 204, 156, 0.06), rgba(5, 10, 20, 0.62)); flat(A, rgba(4, 7, 12, lerp(0.31, 0.06, key))); },
      rim: { dx: 9, dy: 6, a: 0.95, c0: 'rgba(255,200,146,1)', c1: 'rgba(255,160,100,0.55)' }
    });
    vig(c, 0.55);
  }

  // ───────── 2 明明拍的时候很认真 ─────────
  function S2(c, P, t, m) {
    if (t < m.K2) {
      const u = ss(1.92, m.K2, t);
      const g = geo(500, 72, lerp(820, 842, u));
      const bm = bgDraw(c, KIT.dark, 1.04, 14, 0);
      const p = mp(bm, [1070, 290]); glow(c, p[0], p[1], 540 * bm.z, [255, 158, 88], 0.07);
      subject(c, P, g, {
        filter: 'contrast(0.94) saturate(0.72) brightness(0.92)',
        shade: (A) => flat(A, 'rgba(112,122,136,0.10)'),
        rim: { dx: -6, dy: 5, a: 0.22, c0: 'rgba(255,206,160,1)', c1: 'rgba(255,170,120,0.4)' }
      });
      vig(c, 0.5);
    } else {
      const on = eo((t - m.K2) / 0.12), u = ss(m.K2, m.C3, t);
      const g = geo(lerp(548, 538, u), lerp(52, 48, u), lerp(1060, 1110, u));
      const bm = bgDraw(c, KIT.dark, 1.06, lerp(16, 6, u), 0);
      const p = mp(bm, [1070, 290]); glow(c, p[0], p[1], 560 * bm.z, [255, 158, 88], 0.08 + 0.24 * on);
      const fx = g.cx;
      subject(c, P, g, {
        filter: 'contrast(' + (1 + 0.22 * on).toFixed(3) + ') saturate(0.86) brightness(0.95)',
        shade: (A) => side(A, fx - 230, fx + 210, rgba(4, 7, 13, 0.22 + 0.48 * on), rgba(255, 176, 112, 0.03 + 0.13 * on)),
        rim: { dx: -10, dy: 6, a: 0.2 + 0.72 * on, c0: 'rgba(255,206,152,1)', c1: 'rgba(255,164,102,0.55)' }
      });
      vig(c, 0.55);
    }
  }

  // ───────── 3 结果一剪出来 ─────────
  function S3(c, P, t, m) {
    if (t < m.J1) {
      const u = ss(m.C3, m.J1, t);
      const g = geo(lerp(906, 884, u), 58, lerp(930, 952, u));
      const bm = bgDraw(c, KIT.dark, 1.05, lerp(-20, -8, u), 0);
      let p = mp(bm, [1180, 90]); glow(c, p[0], p[1], 540 * bm.z, [96, 134, 184], 0.17);
      p = mp(bm, [260, 520]); glow(c, p[0], p[1], 380 * bm.z, [180, 120, 80], 0.06);
      const fx = g.cx;
      subject(c, P, g, {
        filter: 'contrast(1.18) saturate(0.7) brightness(0.93)',
        shade: (A) => side(A, fx - 240, fx + 220, 'rgba(4,8,14,0.58)', 'rgba(150,182,222,0.06)'),
        rim: { dx: -9, dy: 6, a: 0.85, c0: 'rgba(176,208,255,1)', c1: 'rgba(120,160,220,0.5)' }
      });
      vig(c, 0.55);
    } else if (t < m.J2) {
      const g = geo(700, 66, 850);
      bgDraw(c, KIT.dark, 1.02, 0, 0); bgDraw(c, KIT.gray, 1, 0, 0, 0.5);
      subject(c, P, g, {
        filter: 'contrast(0.97) saturate(0.55) brightness(0.98)',
        shade: (A) => flat(A, 'rgba(128,134,140,0.10)'),
        rim: { dx: -6, dy: 5, a: 0.3, c0: 'rgba(176,208,255,1)', c1: 'rgba(120,160,220,0.4)' }
      });
      vig(c, 0.3);
    } else {
      const g = geo(604, 72, 800);
      bgDraw(c, KIT.dark, 1.0, 0, 0); bgDraw(c, KIT.gray, 1, 0, 0, 0.82);
      subject(c, P, g, { filter: 'contrast(0.92) saturate(0.32) brightness(1.03)', shade: (A) => flat(A, 'rgba(150,150,150,0.12)') });
      vig(c, 0.18);
    }
  }

  // ───────── 4/5 黑白顶光证件照 ─────────
  function bw(c, P, g, hard) {
    const fy = g.y + 390 * g.s, ch = g.y + 540 * g.s, ty = g.y + 255 * g.s;
    subject(c, P, g, {
      gray: true,
      filter: 'grayscale(1) contrast(' + (1.26 + 0.1 * hard).toFixed(3) + ') brightness(1.04)',
      shade: (A) => vert(A, [
        [ty, 'rgba(255,255,255,0.16)'],
        [fy - 20, 'rgba(255,255,255,0)'],
        [ch + 20, rgba(0, 0, 0, 0.26 + 0.1 * hard)],
        [Math.max(HH, ch + 60), rgba(0, 0, 0, 0.4 + 0.08 * hard)]
      ]),
      shadow: { dy: 16, a: 0.28 },
      rim: { dx: 0, dy: 7, a: 0.5, c0: 'rgba(255,255,255,0.95)', c1: 'rgba(255,255,255,0.2)' }
    });
  }
  function S4(c, P, t, m) {
    const g = geo(640, 78, 740);
    bgDraw(c, KIT.gray, 1, 0, 0);
    bw(c, P, g, 0);
    const f = 1 - cl((t - m.C4) / 0.16, 0, 1);
    if (f > 0) { c.save(); c.fillStyle = rgba(255, 255, 255, 0.18 * f * f); c.fillRect(0, 0, W, HH); c.restore(); }
    vtext(c, '干巴巴', 188, 252, 58, '#1c1c1c', 0.88 * ss(5.68, 5.9, t) * (1 - ss(6.98, 7.08, t)));
  }
  function S5(c, P, t, m) {
    const cr = ss(7.08, m.Z, t), zz = eo((t - m.Z) / 0.12);
    const h = lerp(lerp(740, 782, cr), 1180, zz), top = lerp(lerp(78, 74, cr), 40, zz);
    const g = geo(640, top, h);
    bgDraw(c, KIT.gray, 1 + 0.02 * cr + 0.2 * zz, 0, lerp(0, -10, zz));
    bw(c, P, g, zz);
  }

  // ───────── 7 暖阳棚拍（窗在画外左侧） ─────────
  function warm(c, P, g) {
    const bm = bgDraw(c, KIT.room, 1.03 + (g.s - 0.8) * 0.4, -10, 0);
    const q = RPATCH.map((p) => mp(bm, p));
    beam(c, [mp(bm, [-160, -90]), q[0], q[1], q[2], q[3], mp(bm, [-160, 400])], mp(bm, [0, 0])[0], q[1][0], 0.09, [255, 206, 146]);
    const fx = g.cx, ch = g.y + 540 * g.s;
    subject(c, P, g, {
      filter: 'contrast(1.15) saturate(1.06) brightness(1.03)',
      shade: (A) => { side(A, fx - 270, fx + 250, 'rgba(255,184,116,0.17)', 'rgba(14,28,56,0.46)'); vert(A, [[ch, 'rgba(0,0,0,0)'], [HH + 80, 'rgba(10,16,32,0.24)']]); },
      rim: { dx: 10, dy: 6, a: 0.82, c0: 'rgba(255,216,164,1)', c1: 'rgba(255,170,106,0.55)' }
    });
    vig(c, 0.34);
  }

  // ───────── 6/7 原片 → 双手打开，暖阳照进来 ─────────
  function S67(c, v, P, t, m) {
    const u = ss(10.106, 12.72, t);
    const g = rawGeo(lerp(0.815, 0.9, u), 640, lerp(70, 52, u));
    const O = m.O, D = 0.3;
    if (t < O + D) {
      c.drawImage(v, g.x, g.y, g.w, g.h);
      const dim = 0.16 * ss(11.24, O, t);
      if (dim > 0.002) { c.save(); c.fillStyle = rgba(6, 8, 12, dim); c.fillRect(0, 0, W, HH); c.restore(); }
    }
    if (t >= O && P) {
      if (t < O + D) {
        const C = buf('C', c);
        warm(C, P, g);
        const w = eo((t - O) / D) * 1560, f = 110, x0 = g.cx - w / 2 - f, x1 = g.cx + w / 2 + f;
        const e = cl(2 * f / (w + 2 * f), 0.0001, 0.5);
        const gr = C.createLinearGradient(x0, 0, x1, 0);
        gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(e, 'rgba(0,0,0,1)');
        gr.addColorStop(1 - e, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        C.globalCompositeOperation = 'destination-in'; C.fillStyle = gr; C.fillRect(0, 0, W, HH);
        C.globalCompositeOperation = 'source-over';
        c.drawImage(C.canvas, 0, 0, W, HH);
      } else {
        warm(c, P, g);
      }
      vtext(c, '大片感', 150, 176, 58, '#f6e6cf', 0.92 * ss(11.8, 12.02, t));
    }
  }

  // ───────── 8 揭开光源：一扇窗 ─────────
  function S8(c, P, t, m) {
    const u = ss(12.72, 14.8, t), sw = ss(m.S, m.S + 0.5, t);
    const g = geo(lerp(800, 780, u), lerp(70, 60, u), lerp(800, 880, u));
    const bm = bgDraw(c, KIT.win, 1.03 + 0.03 * u, lerp(6, -8, u), 0);
    const q = WPATCH.map((p) => mp(bm, p)), w1 = mp(bm, WIN[1]), w2 = mp(bm, WIN[2]);
    beam(c, [w1, q[0], q[1], q[2], q[3], w2], w1[0], q[1][0], 0.11 + 0.06 * sw, [255, 210, 150]);
    const p = mp(bm, [185, 380]); glow(c, p[0], p[1], 330 * bm.z, [255, 232, 196], 0.06 + 0.08 * sw);
    const fx = g.cx, ch = g.y + 540 * g.s;
    subject(c, P, g, {
      filter: 'contrast(1.14) saturate(1.06) brightness(' + (1.02 + 0.03 * sw).toFixed(3) + ')',
      shade: (A) => { side(A, fx - 280, fx + 240, rgba(255, 186, 118, 0.15 + 0.05 * sw), 'rgba(14,28,56,0.48)'); vert(A, [[ch, 'rgba(0,0,0,0)'], [HH + 80, 'rgba(10,16,32,0.24)']]); },
      rim: { dx: 10, dy: 6, a: 0.72 + 0.22 * sw, c0: 'rgba(255,218,168,1)', c1: 'rgba(255,172,108,0.55)' }
    });
    vig(c, 0.36);
  }

  window.films[3] = {
    name: "逆光特写",
    line: "用黑白近景拍出念稿时的僵硬，双手展开时，让暖光照进画面。",
    later: "从人物视线切到录屏，放大鼠标落点。操作完成后，沿原来的视线切回人物。",
    draw(c, v, t, b, H) {
      kit();
      t = cl(t, 0, 14.799);
      const m = times(b);
      const needP = t < 8.8 || t >= m.O;
      const P = needP ? H.person(v) : null;
      c.save();
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (FILTER_OK) c.filter = 'none';
      if (t < 1.92) S1(c, P, t);
      else if (t < m.C3) S2(c, P, t, m);
      else if (t < m.C4) S3(c, P, t, m);
      else if (t < 7.08) S4(c, P, t, m);
      else if (t < 8.8) S5(c, P, t, m);
      else if (t < 12.72) S67(c, v, P, t, m);
      else S8(c, P, t, m);
      c.restore();
    }
  };
})();
