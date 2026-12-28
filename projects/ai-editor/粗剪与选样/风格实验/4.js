/*
 * 4.js — 墨破长卷（Bold Eastern Ink Wash & Xuan Paper）
 *
 * 【分镜表】
 * 0.00 - 1.92  你有没有这种感觉？
 *   画面：温润生宣底纹与远山淡墨开场即现，画面中央一团鲜活墨韵自然吞吐真人；
 *         0.188起右侧大留白处飞白墨笔挥出写意大问号「？」，0.878朱砂点睛落点，0.94左侧竖排楷书「这种感觉」伴朱砂印章定住。
 *   节拍：0.188问号起笔 / 0.412墨韵舒张即收 / 0.652飞白收锋 / 0.878朱砂点睛 / 0.94「这种感觉」落墨 / 1.11盖印静定。
 * 1.92 - 3.60  明明拍的时候很认真
 *   画面：圆融墨韵于2.032收束为工整端庄的宣纸装裱画幅，2.26四枚朱砂包角咔然扣紧，
 *         2.50左右两翼疾笔扫出挺拔墨竹，2.75右侧重重盖下朱砂大印「很认真」，端肃凝神、动静分明。
 *   节拍：2.032画幅收正 / 2.26朱砂包角定格 / 2.50墨竹疾扫 / 2.72-2.75「很认真」朱印落纸 / 2.95印边细朱线收稳。
 * 3.60 - 5.20  结果一剪出来
 *   画面：画卷顺滑左移，右缘3.646绷起细朱裁切线；4.346-4.36一记凌厉斜竖飞白焦墨刀锋劈纸而下，
 *         右侧装裱纸边连同墨竹应声撕裂右移微倾，裂出焦墨深隙，断纸之上狂草大字「剪」炸裂落墨。
 *   节拍：3.646卷移绷线 / 4.108墨锋蓄势 / 4.346-4.36飞白一刀裂纸+巨字「剪」 / 4.568残墨飞溅收止。
 * 5.20 - 7.08  还是像干巴巴地念稿
 *   画面：淋漓墨韵顿干，宣纸骤变刻板呆滞的红格乌丝栏稿纸，真人被框入枯细直线格中；
 *         两侧竖行方格逢拍机械印入呆板枯灰墨块；5.68左侧红格落宋体「干巴巴」，6.28右侧红格落宋体「念稿」与朱笔顿点。
 *   节拍：5.268干格落成 / 逢拍逐格机械填墨 / 5.68-5.726「干巴巴」 / 6.192-6.28「念稿」死板落定。
 * 7.08 - 8.80  连自己都看不下去
 *   画面：左右两幅沉重焦墨卷轴屏风随强拍三阶压拢（7.114 / 7.570 / 7.800），乌云压境般挤压构图，
 *         中缝严守安全余量（x=456..824），真人面部始终通透完整；7.76-7.80右侧重墨上劈出反白飞白竖书「看不下去」。
 *   节拍：7.114一阶压拢 / 7.570二阶压拢 / 7.76-7.80三阶锁缝+反白「看不下去」 / 8.038朱砂斜撇收锋。
 * 8.80 - 11.24 其实呢，把一条普通原片
 *   画面：8.80-8.962清风清水扫墨，沉重焦墨屏风彻底卷散退去，大面积温润洁净生宣留白豁然重启；
 *         真人画幅化作清淡柔和的水墨横卷舒展居中，10.10右侧清雅留白竖落宋体「普通原片」与朱砂引首章。
 *   节拍：8.80-8.962清墨涤空 / 9.648清墨水纹轻展 / 10.10-10.106「普通原片」素雅落字 / 随后留白静蓄。
 * 11.24 - 12.72 剪成有大片感
 *   画面：11.264泼墨洒金横扫全屏，画幅宏阔舒展为1280全宽泥金黑墨电影宽卷（上下焦墨洒金飞白画幅边，衬托角标与字幕），
 *         远端两侧绵延泼墨千里远山与淡金流霞；11.80弱拍段庄重从容展开泥金朱韵大字「大片感」与金笔长划。
 *   节拍：11.264&11.49千里宏卷大开 / 11.72-12.72弱拍恢弘持静 / 11.80「大片感」泥金落题。
 * 12.72 - 14.80 真没你想象中的那么玄学
 *   画面：宏卷柔和收归左主右留白的雅致立轴画廊构图；强拍回归后右侧翻涌一团缥缈灰墨「玄雾」，
 *         13.94-14.032一记爽利斜挥的朱砂飞白巨笔点破迷雾，清空现出「玄学」墨字并朱笔轻破，
 *         14.26&14.50下方依序落墨点、裁线、圆相三笔极简章法并盖压角朱印，澄明定版至14.80。
 *   节拍：12.72-13.35弱拍收卷留白 / 13.576&13.798玄雾聚起 / 13.94-14.032朱笔破雾+「玄学」 / 14.26&14.50三笔章法与压角印定格。
 */
(function () {
  'use strict';

  const W = 1280;
  const H = 720;
  const SRC_W = 1920;
  const SRC_H_SAFE = 824;
  const FACE_CX = 865;
  const FACE_CY = 390;

  const FALLBACK_HITS = [
    0.188, 0.412, 0.652, 0.878, 1.11, 1.338, 1.576, 1.798, 2.032, 2.26, 2.5, 2.72, 2.95, 3.184,
    3.422, 3.646, 3.878, 4.108, 4.346, 4.568, 4.802, 5.03, 5.268, 5.492, 5.726, 5.95, 6.192,
    6.412, 6.644, 6.874, 7.114, 7.338, 7.57, 7.8, 8.038, 8.26, 8.498, 8.722, 8.962, 9.184,
    9.418, 9.648, 9.884, 10.106, 10.336, 10.568, 10.806, 11.03, 11.264, 11.49, 11.72, 11.954,
    12.18, 12.414, 12.642, 12.874, 13.104, 13.35, 13.576, 13.798, 14.032, 14.26, 14.5, 14.72
  ];

  // ---------- Deterministic PRNG & Timing Helpers ----------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function easeOutCubic(t, t0, dur) {
    if (t <= t0) return 0;
    const u = clamp((t - t0) / dur, 0, 1);
    return 1 - Math.pow(1 - u, 3);
  }
  function easeOutQuart(t, t0, dur) {
    if (t <= t0) return 0;
    const u = clamp((t - t0) / dur, 0, 1);
    return 1 - Math.pow(1 - u, 4);
  }
  function easeOutBack(t, t0, dur, ov) {
    if (t <= t0) return 0;
    const u = clamp((t - t0) / dur, 0, 1);
    const s = ov === undefined ? 1.45 : ov;
    const p = u - 1;
    return 1 + p * p * ((s + 1) * p + s);
  }
  function hitPulse(t, hitT, dur) {
    if (t < hitT) return 0;
    const u = (t - hitT) / (dur || 0.2);
    if (u >= 1) return 0;
    return Math.pow(1 - u, 2.8);
  }
  function countHitsInRange(t, hits, tStart, tEnd) {
    let n = 0;
    for (let i = 0; i < hits.length; i++) {
      const h = hits[i];
      if (h < tStart) continue;
      if (h > t || h > tEnd) break;
      n++;
    }
    return n;
  }

  function makeCanvas(w, h) {
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    return cv;
  }

  // ---------- Pre-Baked Offscreen Textures (Zero getImageData, Built Once) ----------

  // 1. Authentic Xuan Paper (生宣纹理: 温润纸色 + 竹帘水印 + 麻纤维 + 矿粉斑)
  const xuanPaper = makeCanvas(W, H);
  {
    const g = xuanPaper.getContext('2d');
    const rnd = mulberry32(4041);
    const bg = g.createRadialGradient(W * 0.5, H * 0.44, 120, W * 0.5, H * 0.5, 860);
    bg.addColorStop(0, '#f5eee0');
    bg.addColorStop(0.65, '#eee4cf');
    bg.addColorStop(1, '#dfd1b6');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Subtle warm organic mottling clouds
    for (let i = 0; i < 24; i++) {
      const rx = rnd() * W;
      const ry = rnd() * H;
      const rr = 90 + rnd() * 210;
      const mg = g.createRadialGradient(rx, ry, 5, rx, ry, rr);
      const warm = rnd() > 0.5;
      mg.addColorStop(0, warm ? 'rgba(205, 184, 146, 0.06)' : 'rgba(255, 250, 238, 0.07)');
      mg.addColorStop(1, 'rgba(220, 200, 165, 0)');
      g.fillStyle = mg;
      g.fillRect(rx - rr, ry - rr, rr * 2, rr * 2);
    }

    // Bamboo laid screen lines (帘纹)
    g.fillStyle = 'rgba(138, 117, 84, 0.032)';
    for (let y = 0; y < H; y += 6) {
      g.fillRect(0, y, W, 1);
    }
    g.fillStyle = 'rgba(138, 117, 84, 0.022)';
    for (let x = 24; x < W; x += 58) {
      g.fillRect(x, 0, 1, H);
    }

    // Fine organic Xuan paper flax fibers
    g.lineCap = 'round';
    for (let i = 0; i < 420; i++) {
      const x1 = rnd() * W;
      const y1 = rnd() * H;
      const len = 10 + rnd() * 34;
      const ang = rnd() * Math.PI * 2;
      const cx = x1 + Math.cos(ang + 0.35) * len * 0.55;
      const cy = y1 + Math.sin(ang + 0.35) * len * 0.55;
      const x2 = x1 + Math.cos(ang) * len;
      const y2 = y1 + Math.sin(ang) * len;
      g.strokeStyle = rnd() > 0.45 ? 'rgba(165, 142, 108, 0.09)' : 'rgba(255, 252, 242, 0.16)';
      g.lineWidth = 0.6 + rnd() * 0.9;
      g.beginPath();
      g.moveTo(x1, y1);
      g.quadraticCurveTo(cx, cy, x2, y2);
      g.stroke();
    }

    // Subtle dark tea-ink bottom breath so yellow-white subtitles remain razor-readable
    const subMist = g.createLinearGradient(0, 540, 0, H);
    subMist.addColorStop(0, 'rgba(26, 22, 18, 0)');
    subMist.addColorStop(0.32, 'rgba(26, 22, 18, 0.14)');
    subMist.addColorStop(1, 'rgba(22, 18, 15, 0.28)');
    g.fillStyle = subMist;
    g.fillRect(0, 540, W, H - 540);
  }

  // 2. Organic Wet-Ink Splash Stamps (墨团 / 破墨掩膜)
  function buildInkBlob(seed, rgbStr, solidCore) {
    const cv = makeCanvas(240, 240);
    const g = cv.getContext('2d');
    const rnd = mulberry32(seed);
    const cx = 120, cy = 120;

    function traceLobe(baseR, freq1, freq2, ph1, ph2) {
      const pts = 24;
      g.beginPath();
      for (let i = 0; i <= pts; i++) {
        const a = (i / pts) * Math.PI * 2;
        const mod = 1
          + 0.14 * Math.sin(a * freq1 + ph1)
          + 0.09 * Math.cos(a * freq2 + ph2)
          + 0.05 * Math.sin(a * 7 + ph1 * 2);
        const r = baseR * mod;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
    }

    // Outer feathered wet capillary halo
    const ph1 = rnd() * 6.28, ph2 = rnd() * 6.28;
    const f1 = 3 + Math.floor(rnd() * 3), f2 = 4 + Math.floor(rnd() * 3);
    for (let k = 0; k < 5; k++) {
      const rr = 104 - k * 7;
      traceLobe(rr, f1, f2, ph1 + k * 0.18, ph2 - k * 0.14);
      g.fillStyle = `rgba(${rgbStr}, ${solidCore ? (0.16 + k * 0.21) : (0.06 + k * 0.08)})`;
      g.fill();
    }
    if (solidCore) {
      traceLobe(76, f1, f2, ph1, ph2);
      g.fillStyle = `rgba(${rgbStr}, 1)`;
      g.fill();
    } else {
      // Dark wet outer edge rim characteristic of Xuan ink wash (墨晕水痕)
      traceLobe(96, f1, f2, ph1, ph2);
      g.strokeStyle = `rgba(${rgbStr}, 0.16)`;
      g.lineWidth = 3;
      g.stroke();
      // Satellite splatter dots
      for (let d = 0; d < 10; d++) {
        const ang = rnd() * Math.PI * 2;
        const dist = 94 + rnd() * 24;
        const rad = 1.4 + rnd() * 3.8;
        g.fillStyle = `rgba(${rgbStr}, ${0.25 + rnd() * 0.45})`;
        g.beginPath();
        g.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, rad, 0, Math.PI * 2);
        g.fill();
      }
    }
    return cv;
  }

  const inkStamps = [
    buildInkBlob(101, '20, 19, 17', false),
    buildInkBlob(202, '24, 22, 20', false),
    buildInkBlob(303, '28, 26, 24', false),
    buildInkBlob(404, '18, 17, 16', false)
  ];
  const maskBlobs = [
    buildInkBlob(101, '0, 0, 0', true),
    buildInkBlob(202, '0, 0, 0', true),
    buildInkBlob(303, '0, 0, 0', true),
    buildInkBlob(404, '0, 0, 0', true)
  ];

  // 3. Dry-Brush Feibai (飞白枯笔纹理) in Scorched Ink, Vermilion & White
  function buildDryBrush(seed, rgbStr) {
    const cv = makeCanvas(512, 84);
    const g = cv.getContext('2d');
    const rnd = mulberry32(seed);
    g.lineCap = 'round';
    const bristles = 46;
    for (let i = 0; i < bristles; i++) {
      const frac = i / (bristles - 1);
      const yBase = 10 + frac * 64 + (rnd() - 0.5) * 3;
      const edgeWeight = 1 - Math.abs(frac - 0.5) * 1.45;
      // Split each bristle into broken dry-paper skip segments (飞白空隙)
      let x = 14 + rnd() * 26;
      const xMax = 496 - rnd() * 34;
      while (x < xMax) {
        const segLen = 28 + rnd() * 115 * (0.4 + Math.max(0, edgeWeight));
        const xEnd = Math.min(xMax, x + segLen);
        const alpha = clamp(0.28 + edgeWeight * 0.62 + (rnd() - 0.5) * 0.25, 0.12, 0.96);
        const lw = clamp(0.9 + edgeWeight * 2.2 + rnd() * 1.1, 0.7, 3.6);
        g.strokeStyle = `rgba(${rgbStr}, ${alpha.toFixed(2)})`;
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(x, yBase + (rnd() - 0.5) * 2.4);
        g.quadraticCurveTo(
          (x + xEnd) * 0.5,
          yBase + (rnd() - 0.5) * 4.2,
          xEnd,
          yBase + (rnd() - 0.5) * 2.4
        );
        g.stroke();
        // Skip gap (more skips toward tail & outer bristles for crisp Feibai!)
        const skipProb = 0.35 + (x / 512) * 0.45 + (1 - Math.max(0, edgeWeight)) * 0.3;
        x = xEnd + (rnd() < skipProb ? (8 + rnd() * 44) : 2);
      }
    }
    return cv;
  }

  const dryBrushInk = buildDryBrush(511, '18, 17, 15');
  const dryBrushRed = buildDryBrush(619, '196, 44, 34');
  const dryBrushGold = buildDryBrush(727, '214, 168, 72');
  const dryBrushWhite = buildDryBrush(833, '246, 239, 224');

  // 4. Distant Misty Ink Mountains (远山泼墨)
  const mountainFar = makeCanvas(W, 240);
  {
    const g = mountainFar.getContext('2d');
    function paintRidge(points, topCol, botCol) {
      const gr = g.createLinearGradient(0, 20, 0, 240);
      gr.addColorStop(0, topCol);
      gr.addColorStop(0.72, botCol);
      gr.addColorStop(1, 'rgba(240, 232, 216, 0)');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(0, 240);
      g.lineTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const cur = points[i];
        const mx = (prev[0] + cur[0]) * 0.5;
        const my = (prev[1] + cur[1]) * 0.5;
        g.quadraticCurveTo(prev[0], prev[1], mx, my);
      }
      const last = points[points.length - 1];
      g.lineTo(last[0], last[1]);
      g.lineTo(W, 240);
      g.closePath();
      g.fill();
    }
    paintRidge(
      [[0, 145], [140, 74], [280, 128], [430, 62], [610, 142], [810, 78], [980, 118], [1135, 52], [1280, 120]],
      'rgba(48, 46, 42, 0.24)', 'rgba(130, 124, 112, 0.06)'
    );
    paintRidge(
      [[0, 178], [115, 116], [245, 162], [355, 134], [520, 195], [760, 188], [940, 124], [1085, 92], [1215, 148], [1280, 135]],
      'rgba(28, 26, 24, 0.42)', 'rgba(84, 78, 70, 0.08)'
    );
  }

  // 5. Obsidian Gold-Leaf Cinema Borders (泥金洒金焦墨画幅边 — Seg 7)
  function buildGoldInkBand(h, flipEdge) {
    const cv = makeCanvas(W, h);
    const g = cv.getContext('2d');
    const rnd = mulberry32(flipEdge ? 902 : 901);
    const solidH = h - 18;
    g.fillStyle = '#151311';
    if (!flipEdge) {
      g.fillRect(0, 0, W, solidH);
      // Ragged brushed dry-ink lower edge
      for (let x = -40; x < W; x += 220) {
        g.drawImage(dryBrushInk, x, solidH - 28, 280, 44);
      }
    } else {
      g.fillRect(0, 18, W, solidH);
      for (let x = -40; x < W; x += 220) {
        g.drawImage(dryBrushInk, x, -4, 280, 44);
      }
    }
    // Delicate sprinkled antique gold-leaf flakes (洒金 — keep top-left x<290 quiet!)
    const goldCols = ['#e8c468', '#c49334', '#fff0b8', '#a87822'];
    for (let i = 0; i < 85; i++) {
      const gx = rnd() * W;
      const gy = flipEdge ? (22 + rnd() * (h - 32)) : (8 + rnd() * (h - 28));
      if (!flipEdge && gx < 295) continue;
      if (flipEdge && gx > 200 && gx < 1080 && gy > 14 && gy < 110) continue;
      g.save();
      g.translate(gx, gy);
      g.rotate(rnd() * Math.PI);
      g.globalAlpha = 0.35 + rnd() * 0.55;
      g.fillStyle = goldCols[Math.floor(rnd() * goldCols.length)];
      const fw = 2 + rnd() * 7;
      const fh = 1.5 + rnd() * 4.5;
      g.fillRect(-fw * 0.5, -fh * 0.5, fw, fh);
      g.restore();
    }
    // Subtle gold hairline accent near inner edge
    g.fillStyle = 'rgba(218, 174, 78, 0.55)';
    g.fillRect(0, flipEdge ? 17 : (solidH - 2), W, 2);
    return cv;
  }
  const goldBorderTop = buildGoldInkBand(86, false);
  const goldBorderBot = buildGoldInkBand(186, true);

  // 6. Heavy Scorched-Ink Scroll Curtain Texture (焦墨屏风 — Seg 5)
  const darkInkPanel = makeCanvas(520, H);
  {
    const g = darkInkPanel.getContext('2d');
    const rnd = mulberry32(555);
    g.fillStyle = '#171514';
    g.fillRect(0, 0, 520, H);
    // Layered vertical dry-brush ink depth strokes
    for (let i = 0; i < 18; i++) {
      g.save();
      g.translate(rnd() * 520, rnd() * H);
      g.rotate(Math.PI * 0.5 + (rnd() - 0.5) * 0.08);
      g.globalAlpha = 0.25 + rnd() * 0.25;
      g.drawImage(dryBrushInk, -260, -40, 520, 80);
      g.restore();
    }
    // Subtle dark misty ink variation
    for (let i = 0; i < 8; i++) {
      g.save();
      g.globalAlpha = 0.14;
      g.drawImage(inkStamps[i % inkStamps.length], rnd() * 420 - 60, rnd() * H - 100, 260, 260);
      g.restore();
    }
  }

  // Reusable Offscreen Video Compositing Buffers (Allocated Once — Zero Per-Frame Alloc!)
  const vBuf = makeCanvas(W, H);
  const vCtx = vBuf.getContext('2d');
  const mBuf = makeCanvas(W, H);
  const mCtx = mBuf.getContext('2d');

  // ---------- Safe Video Crop & Organic Ink-Portal Compositing ----------
  function computeSafeCrop(dstW, dstH, zoom, focusX, focusY) {
    const aspect = dstW / dstH;
    let maxH = SRC_H_SAFE;
    let maxW = maxH * aspect;
    if (maxW > SRC_W) {
      maxW = SRC_W;
      maxH = maxW / aspect;
    }
    const z = Math.max(1, zoom || 1);
    let sw = maxW / z;
    let sh = maxH / z;
    const minScale = Math.max(390 / sw, 410 / sh, 1);
    sw *= minScale;
    sh *= minScale;
    if (sw > maxW) { sw = maxW; sh = maxW / aspect; }
    if (sh > maxH) { sh = maxH; sw = maxH * aspect; }

    let sx = (focusX !== undefined ? focusX : FACE_CX) - sw * 0.5;
    let sy = (focusY !== undefined ? focusY : FACE_CY) - sh * 0.5;
    if (sx > 670) sx = 670;
    if (sx + sw < 1060) sx = 1060 - sw;
    if (sy > 165) sy = 165;
    if (sy + sh < 575) sy = 575 - sh;
    if (sx < 0) sx = 0;
    if (sx + sw > SRC_W) sx = SRC_W - sw;
    if (sy < 0) sy = 0;
    if (sy + sh > SRC_H_SAFE) sy = SRC_H_SAFE - sh;
    return { sx, sy, sw, sh };
  }

  function blitSingleVideo(ctx, v, dx, dy, dw, dh, zoom, focusX, focusY) {
    const vw = v ? (v.videoWidth || v.naturalWidth || v.width || 0) : 0;
    const vh = v ? (v.videoHeight || v.naturalHeight || v.height || 0) : 0;
    const crop = computeSafeCrop(dw, dh, zoom, focusX, focusY);
    ctx.imageSmoothingEnabled = true;
    if (v && vw > 0 && vh > 0) {
      const kx = vw / SRC_W;
      const ky = vh / 1080;
      ctx.drawImage(
        v,
        crop.sx * kx, crop.sy * ky, crop.sw * kx, crop.sh * ky,
        dx, dy, dw, dh
      );
    } else {
      ctx.fillStyle = '#333';
      ctx.fillRect(dx, dy, dw, dh);
    }
  }

  // Draws the single live video cleanly masked inside an organic Xuan-paper ink-wash aperture
  function drawInkMaskedVideo(c, v, dx, dy, dw, dh, zoom, focusX, focusY, maskPainter, rimPainter) {
    mCtx.clearRect(0, 0, W, H);
    mCtx.globalCompositeOperation = 'source-over';
    mCtx.globalAlpha = 1;
    maskPainter(mCtx, dx, dy, dw, dh);

    if (rimPainter) {
      c.save();
      rimPainter(c, dx, dy, dw, dh);
      c.restore();
    }

    vCtx.clearRect(0, 0, W, H);
    vCtx.globalCompositeOperation = 'source-over';
    vCtx.globalAlpha = 1;
    vCtx.save();
    vCtx.filter='grayscale(1) contrast(1.46) sepia(.34)';
    blitSingleVideo(vCtx, v, dx, dy, dw, dh, zoom * (dw>920?1.09:1.22), focusX, focusY);
    vCtx.restore();
    vCtx.globalCompositeOperation='source-atop';
    vCtx.globalAlpha=.16;
    vCtx.drawImage(xuanPaper,0,0);
    vCtx.globalAlpha=1;
    if(dw<920 && rimPainter) {
      // Irregular, tapering edges of a wash. Keep the centre intact around the portrait.
      mCtx.save();
      mCtx.globalCompositeOperation='destination-in';
      const a=mCtx.createRadialGradient(0,0,.47,0,0,1.03);
      a.addColorStop(0,'#000');a.addColorStop(.48,'#000e');a.addColorStop(.8,'#0007');a.addColorStop(1,'#0000');
      mCtx.translate(dx+dw/2,dy+dh/2);mCtx.scale(dw*.51,dh*.53);
      mCtx.fillStyle=a;mCtx.fillRect(-5,-5,10,10);
      mCtx.restore();
    }

    vCtx.globalCompositeOperation = 'destination-in';
    vCtx.drawImage(mBuf, 0, 0);
    vCtx.globalCompositeOperation = 'source-over';

    c.drawImage(vBuf, 0, 0);
  }

  // Organic rounded-ink scroll mask (100% solid interior covering face, softly brushed perimeter!)
  function paintScrollMask(g, x, y, w, h, organicAmt) {
    const pad = organicAmt || 12;
    g.fillStyle = '#000000';
    g.fillRect(x + pad, y + pad, Math.max(1, w - pad * 2), Math.max(1, h - pad * 2));
    // Stamp organic feathered ink blobs around the perimeter so edges melt into Xuan paper
    const step = 64;
    let idx = 0;
    for (let px = x + 28; px <= x + w - 28; px += step) {
      const bTop = maskBlobs[(idx++) % maskBlobs.length];
      const bBot = maskBlobs[(idx++) % maskBlobs.length];
      g.drawImage(bTop, px - 52, y - 16, 104, 88);
      g.drawImage(bBot, px - 52, y + h - 72, 104, 88);
    }
    for (let py = y + 28; py <= y + h - 28; py += step) {
      const bL = maskBlobs[(idx++) % maskBlobs.length];
      const bR = maskBlobs[(idx++) % maskBlobs.length];
      g.drawImage(bL, x - 16, py - 52, 88, 104);
      g.drawImage(bR, x + w - 72, py - 52, 88, 104);
    }
  }

  function paintScrollInkRim(c, x, y, w, h, alpha) {
    c.globalAlpha = alpha || 0.22;
    const step = 88;
    let idx = 0;
    for (let px = x + 30; px <= x + w - 30; px += step) {
      c.drawImage(inkStamps[(idx++) % inkStamps.length], px - 64, y - 34, 128, 110);
      c.drawImage(inkStamps[(idx++) % inkStamps.length], px - 64, y + h - 76, 128, 110);
    }
    for (let py = y + 30; py <= y + h - 30; py += step) {
      c.drawImage(inkStamps[(idx++) % inkStamps.length], x - 34, py - 64, 110, 128);
      c.drawImage(inkStamps[(idx++) % inkStamps.length], x + w - 76, py - 64, 110, 128);
    }
  }

  // ---------- Authentic Eastern Calligraphy, Bamboo, Brush & Seal Helpers ----------
  function drawDryStroke(c, tex, x1, y1, x2, y2, thickness, progress, alpha) {
    const p = clamp(progress === undefined ? 1 : progress, 0, 1);
    if (p <= 0.005) return;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;
    const ang = Math.atan2(dy, dx);
    c.save();
    c.translate(x1, y1);
    c.rotate(ang);
    c.globalAlpha = alpha === undefined ? 1 : alpha;
    const drawLen = len * p;
    const srcW = Math.max(1, tex.width * p);
    c.drawImage(tex, 0, 0, srcW, tex.height, 0, -thickness * 0.5, drawLen, thickness);
    c.restore();
  }

  function drawCalligraphy(c, text, x, y, opts) {
    const o = opts || {};
    const rev = clamp(o.reveal === undefined ? 1 : o.reveal, 0, 1);
    if (rev <= 0.005) return;
    const vertical = !!o.vertical;
    const size = o.size || 56;
    const fontFamily = o.font || '"Kaiti SC", "Songti SC", serif';
    const weight = o.weight || 700;
    const color = o.color || '#181614';
    const bleed = o.bleed || 'rgba(24, 22, 18, 0.16)';
    const gap = o.gap !== undefined ? o.gap : size * 1.12;
    const chars = Array.from(text);

    c.save();
    // Brush-wipe clip along natural calligraphy reading direction
    c.beginPath();
    if (vertical) {
      const totalH = (chars.length - 1) * gap + size * 1.4;
      c.rect(x - size * 1.2, y - size * 0.7, size * 2.4, totalH * rev);
    } else {
      const totalW = (chars.length - 1) * gap + size * 1.6;
      const startX = x - ((chars.length - 1) * gap) * 0.5 - size * 0.8;
      c.rect(startX, y - size * 1.1, totalW * rev, size * 2.2);
    }
    c.clip();

    c.font = `${weight} ${size}px ${fontFamily}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const cx = vertical ? x : (x + (i - (chars.length - 1) * 0.5) * gap);
      const cy = vertical ? (y + i * gap) : y;
      const jitterX = (i % 2 === 0 ? -1 : 1) * (o.handcrafted ? 1.5 : 0);

      // Absorbent Xuan paper soft ink-bleed aura
      c.fillStyle = bleed;
      c.fillText(ch, cx + jitterX - 1.5, cy + 1.5);
      c.fillText(ch, cx + jitterX + 1.5, cy - 1);

      // Crisp stroke halo if dark background
      if (o.outline) {
        c.lineWidth = o.outlineW || 4;
        c.strokeStyle = o.outline;
        c.lineJoin = 'round';
        c.strokeText(ch, cx + jitterX, cy);
      }

      // Main dense ink glyph
      c.fillStyle = color;
      c.fillText(ch, cx + jitterX, cy);
    }

    // Subtle Feibai paper-fiber texture scratch over heroic bold ink glyphs
    if (o.feibai) {
      c.globalAlpha = 0.22;
      if (vertical) {
        const totalH = (chars.length - 1) * gap + size;
        drawDryStroke(c, dryBrushWhite, x, y - size * 0.4, x, y - size * 0.4 + totalH, size * 0.55, 1, 0.25);
      } else {
        const halfW = ((chars.length - 1) * gap + size) * 0.55;
        drawDryStroke(c, dryBrushWhite, x - halfW, y, x + halfW, y, size * 0.48, 1, 0.25);
      }
    }
    c.restore();
  }

  // Carved Cinnabar Stone Seal Stamp (朱砂印章: 残破边缘 + 阳文/阴文)
  function drawSeal(c, text, cx, cy, w, h, progress, opts) {
    const p = clamp(progress === undefined ? 1 : progress, 0, 1);
    if (p <= 0.01) return;
    const o = opts || {};
    const sc = lerp(1.28, 1.0, easeOutCubic(p, 0, 1));
    const alpha = clamp(p * 1.4, 0, 0.94);

    c.save();
    c.translate(cx, cy);
    c.scale(sc, sc);
    c.globalAlpha = alpha;

    const x = -w * 0.5, y = -h * 0.5;
    const red = o.color || '#bd2a20';

    if (o.outlineOnly) {
      c.strokeStyle = red;
      c.lineWidth = 4;
      c.strokeRect(x, y, w, h);
    } else {
      // Solid cinnabar stamp body with rounded carved stone corners
      c.fillStyle = red;
      c.beginPath();
      c.roundRect(x, y, w, h, 4);
      c.fill();
      // Subtle inner carved border line
      c.strokeStyle = 'rgba(246, 239, 224, 0.72)';
      c.lineWidth = 2;
      c.strokeRect(x + 5, y + 5, w - 10, h - 10);
    }

    // Authentic carved stone weathering nicks (残破印痕)
    c.fillStyle = o.paperCol || '#efe5d1';
    c.fillRect(x + 2, y + h * 0.22, 3, 5);
    c.fillRect(x + w - 4, y + h * 0.68, 4, 6);
    c.fillRect(x + w * 0.35, y, 5, 3);
    c.fillRect(x + w * 0.62, y + h - 3, 6, 3);

    // Seal lettering
    const chars = Array.from(text);
    const fs = o.fontSize || Math.min(w * 0.66, (h - 22) / chars.length);
    c.font = `700 ${Math.round(fs)}px "Songti SC", "Kaiti SC", serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = o.outlineOnly ? red : '#f6efe0';
    if (chars.length === 1) {
      c.fillText(chars[0], 0, 2);
    } else {
      const step = (h - 28) / chars.length;
      const startY = -((chars.length - 1) * step) * 0.5 + 2;
      for (let i = 0; i < chars.length; i++) {
        c.fillText(chars[i], 0, startY + i * step);
      }
    }
    c.restore();
  }

  // Expressive Ink-Wash Bamboo Sprig (墨竹 — Seg 2 & Seg 3)
  function drawInkBamboo(c, baseX, baseY, lean, height, progress, alpha) {
    const p = clamp(progress, 0, 1);
    if (p <= 0.01) return;
    c.save();
    c.globalAlpha = alpha === undefined ? 0.85 : alpha;
    const segs = 4;
    let px = baseX, py = baseY;
    for (let i = 0; i < segs; i++) {
      const segP = clamp((p - i * 0.16) / 0.36, 0, 1);
      if (segP <= 0) break;
      const nx = px + lean * (0.8 + i * 0.12);
      const ny = py - height / segs;
      const ex = lerp(px, nx, segP);
      const ey = lerp(py, ny, segP);
      // Culm shaft
      c.strokeStyle = i < 2 ? '#1f1d1b' : '#3a3632';
      c.lineWidth = Math.max(3, 9 - i * 1.4);
      c.lineCap = 'butt';
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(ex, ey);
      c.stroke();
      // Bamboo node joint tick
      if (segP > 0.9) {
        c.strokeStyle = '#121110';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(nx - 7, ny + 1);
        c.lineTo(nx + 7, ny - 1);
        c.stroke();
        // Sharp sword-like ink bamboo leaves springing from nodes 1..3
        if (i >= 1) {
          const leafDir = (i % 2 === 0 ? 1 : -1) * (lean >= 0 ? 1 : -1);
          const leafAngs = [leafDir * 0.42, leafDir * 0.85, leafDir * 1.25];
          for (let l = 0; l < leafAngs.length; l++) {
            const len = 46 + (l === 1 ? 18 : 0);
            const a = -Math.PI * 0.5 + leafAngs[l];
            const tx = nx + Math.cos(a) * len;
            const ty = ny + Math.sin(a) * len;
            c.fillStyle = l === 1 ? 'rgba(24, 22, 20, 0.88)' : 'rgba(54, 50, 45, 0.65)';
            c.beginPath();
            c.moveTo(nx, ny);
            c.quadraticCurveTo(
              nx + Math.cos(a - 0.16) * len * 0.48,
              ny + Math.sin(a - 0.16) * len * 0.48,
              tx, ty
            );
            c.quadraticCurveTo(
              nx + Math.cos(a + 0.14) * len * 0.45,
              ny + Math.sin(a + 0.14) * len * 0.45,
              nx, ny
            );
            c.fill();
          }
        }
      }
      px = nx;
      py = ny;
    }
    c.restore();
  }

  // Expressive Calligraphic Brush Question Mark (写意飞白大问号 — Seg 1)
  function drawBrushQuestionMark(c, cx, cy, curveP, dotP) {
    if (curveP <= 0.01) return;
    c.save();
    c.translate(cx, cy);
    // Sample classic brush '?' arc with variable calligraphic pressure
    const pts = [
      [-64, -78, 12],
      [-48, -118, 24],
      [6, -130, 30],
      [64, -104, 28],
      [74, -46, 22],
      [34, 4, 18],
      [-4, 42, 16],
      [-6, 94, 11]
    ];
    const totalSegs = pts.length - 1;
    const prog = clamp(curveP, 0, 1) * totalSegs;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (let i = 0; i < totalSegs; i++) {
      const u = clamp(prog - i, 0, 1);
      if (u <= 0) break;
      const p0 = pts[i], p1 = pts[i + 1];
      const ex = lerp(p0[0], p1[0], u);
      const ey = lerp(p0[1], p1[1], u);
      const w = lerp(p0[2], p1[2], u);
      // Wet outer ink wash aura
      c.strokeStyle = 'rgba(26, 24, 22, 0.16)';
      c.lineWidth = w + 10;
      c.beginPath();
      c.moveTo(p0[0], p0[1]);
      c.lineTo(ex, ey);
      c.stroke();
      // Main dense ink body
      c.strokeStyle = '#181614';
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(p0[0], p0[1]);
      c.lineTo(ex, ey);
      c.stroke();
      // Dry-brush Feibai hairline along the outer sweep
      if (i >= 2 && i <= 5) {
        c.strokeStyle = 'rgba(242, 234, 217, 0.55)';
        c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(p0[0] + 4, p0[1] - 2);
        c.lineTo(ex + 4, ey - 2);
        c.stroke();
      }
    }
    // Cinnabar Vermilion finishing dot (朱砂点睛!)
    if (dotP > 0.01) {
      const sc = easeOutBack(dotP, 0, 1, 1.8);
      c.save();
      c.translate(-6, 144);
      c.scale(sc, sc);
      c.fillStyle = 'rgba(196, 44, 34, 0.22)';
      c.beginPath();
      c.arc(0, 0, 24, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#c42c22';
      c.beginPath();
      c.ellipse(0, 0, 17, 15, -0.25, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
    c.restore();
  }

  // Deterministic Ink Splatter Spray triggered on sharp beats
  function drawInkSplatter(c, cx, cy, t, hitT, count, spread, seed, color) {
    if (t < hitT) return;
    const u = clamp((t - hitT) / 0.22, 0, 1);
    const ease = 1 - Math.pow(1 - u, 3);
    const rnd = mulberry32(seed);
    c.save();
    c.fillStyle = color || 'rgba(20, 18, 16, 0.82)';
    for (let i = 0; i < count; i++) {
      const ang = rnd() * Math.PI * 2;
      const dist = (18 + rnd() * spread) * ease;
      const rad = 1.6 + rnd() * 5.2;
      const px = cx + Math.cos(ang) * dist;
      const py = cy + Math.sin(ang) * dist;
      c.beginPath();
      c.ellipse(px, py, rad * 1.35, rad * 0.85, ang, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  // ---------- Main Draw Function ----------
  function draw(c, v, t, b) {
    const hits = (b && b.length) ? b : FALLBACK_HITS;
    const time = clamp(t || 0, 0, 14.8);

    c.save();
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    c.imageSmoothingEnabled = true;

    // ==================== SEGMENT 1 (0.00 - 1.92): 你有没有这种感觉？ ====================
    if (time < 1.92) {
      c.drawImage(xuanPaper, 0, 0);
      // Distant misty mountains resting quietly at lower edge
      c.save();
      c.globalAlpha = 0.55;
      c.drawImage(mountainFar, 0, 340);
      c.restore();

      // Living Circular Zen Ink-Bloom swallowing & revealing the speaker right from t = 0!
      const bloomPulse = easeOutCubic(time, 0.412, 0.24) * 26;
      const vx = 310 - bloomPulse * 0.5;
      const vy = 84;
      const vw = 660 + bloomPulse;
      const vh = 452;

      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, 1.12, FACE_CX, FACE_CY,
        function (mg, x, y, w, h) {
          // Solid core guarantees face & hair are 100% opaque and crisp!
          const cx = x + w * 0.5, cy = y + h * 0.5;
          mg.fillStyle = '#000';
          mg.beginPath();
          mg.ellipse(cx, cy, w * 0.40, h * 0.44, 0, 0, Math.PI * 2);
          mg.fill();
          // Layered organic wet-ink lobes ringing the portal
          for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + 0.2;
            const rx = cx + Math.cos(ang) * w * 0.25;
            const ry = cy + Math.sin(ang) * h * 0.24;
            const sz = 215 + (i % 2) * 32;
            mg.drawImage(maskBlobs[i % maskBlobs.length], rx - sz * 0.5, ry - sz * 0.5, sz, sz);
          }
        },
        function (rc, x, y, w, h) {
          const cx = x + w * 0.5, cy = y + h * 0.5;
          rc.globalAlpha = 0.34;
          for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.5;
            const rx = cx + Math.cos(ang) * w * 0.30;
            const ry = cy + Math.sin(ang) * h * 0.28;
            rc.drawImage(inkStamps[i % inkStamps.length], rx - 125, ry - 125, 250, 250);
          }
        }
      );

      // Broken, dry strands wrap the face. Second stroke finishes on the snare.
      c.save();
      c.translate(640, 309); c.scale(1.22,1);
      for(let k=0;k<65;k++){
        c.beginPath();
        const r=214+Math.sin(k*12.79)*19;
        const start=1.87+Math.sin(k)*.12;
        const arc=3.25+1.93*easeOutCubic(time,.188,.64)+Math.cos(k*27)*.15;
        c.strokeStyle=k%5?'rgba(20,17,13,.34)':'rgba(40,34,20,.14)';
        c.lineWidth=k%5?1.25:4;
        for(let j=0;j<=74;j++){
          const q=j/74,theta=start+arc*q;
          const R=211+Math.sin(theta*3.1)*3+(r-211)*(1-q*.8)+Math.sin(4*k+q*29)*1.1;
          c.lineTo(R*Math.cos(theta),R*Math.sin(theta));
        }
        c.stroke()
      }
      c.restore();
      drawInkSplatter(c,388,395,time,0,22,72,512,'rgba(28,18,10,.84)');
      // Hand-brushed Zen Enso ink arc embracing the lower-left rim of the portal (clear of face!)
      drawDryStroke(c, dryBrushInk, 290, 495, 520, 534, 24, 1, 0.55);

      // Right Xuan white-space: Calligraphic Brush '?' sweeps in at 0.188..0.652, vermilion dot on 0.878!
      const qCurve = easeOutQuart(time, 0.188, 0.48);
      const qDot = easeOutCubic(time, 0.878, 0.18);
      drawBrushQuestionMark(c, 1094, 272, qCurve, qDot);
      drawInkSplatter(c, 1088, 416, time, 0.878, 10, 54, 108, 'rgba(196, 44, 34, 0.72)');

      // Left Xuan white-space (strictly below top-left badge y=75!): 「这种感觉」 strictly at 0.94!
      if (time >= 0.94) {
        const rev = easeOutCubic(time, 0.94, 0.24);
        drawCalligraphy(c, '这种感觉', 168, 174, {
          vertical: true, size: 54, gap: 66, reveal: rev, handcrafted: true, feibai: true
        });
        if (time >= 1.11) {
          drawSeal(c, '感', 168, 466, 46, 46, easeOutCubic(time, 1.11, 0.16), { fontSize: 28 });
        }
      }
    }

    // ==================== SEGMENT 2 (1.92 - 3.60): 明明拍的时候很认真 ====================
    else if (time < 3.60) {
      c.drawImage(xuanPaper, 0, 0);

      // Morph smoothly from circular ink bloom into disciplined Scroll Mounting Frame (286,84,708,450)
      const m2 = easeOutCubic(time, 1.92, 0.24);
      const vx = lerp(310, 286, m2);
      const vy = 84;
      const vw = lerp(660, 708, m2);
      const vh = 450;

      // Subtle silk-brocade inner mounting margin on the Xuan paper
      c.save();
      c.globalAlpha = m2;
      c.strokeStyle = 'rgba(138, 118, 88, 0.45)';
      c.lineWidth = 1.5;
      c.strokeRect(vx - 14, vy - 14, vw + 28, vh + 28);
      c.strokeStyle = 'rgba(26, 24, 20, 0.75)';
      c.lineWidth = 3;
      c.strokeRect(vx - 3, vy - 3, vw + 6, vh + 6);
      c.restore();

      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, lerp(1.12, 1.15, m2), FACE_CX, FACE_CY,
        function (mg, x, y, w, h) { paintScrollMask(mg, x, y, w, h, 8); },
        function (rc, x, y, w, h) { paintScrollInkRim(rc, x, y, w, h, 0.14); }
      );

      // Four Vermilion Mounting Corner Brackets (朱砂包角) snapping taut inward on beat 2.26!
      const bSnap = easeOutCubic(time, 2.26, 0.18);
      if (time >= 2.032) {
        const off = lerp(38, 0, bSnap);
        const bl = 34;
        c.save();
        c.strokeStyle = '#bd2a20';
        c.lineWidth = 6;
        c.lineCap = 'square';
        const pts = [
          [vx - 14 - off, vy - 14 - off, 1, 1],
          [vx + vw + 14 + off, vy - 14 - off, -1, 1],
          [vx - 14 - off, vy + vh + 14 + off, 1, -1],
          [vx + vw + 14 + off, vy + vh + 14 + off, -1, -1]
        ];
        for (let i = 0; i < 4; i++) {
          const [px, py, dx, dy] = pts[i];
          c.beginPath();
          c.moveTo(px + dx * bl, py);
          c.lineTo(px, py);
          c.lineTo(px, py + dy * bl);
          c.stroke();
        }
        c.restore();
      }

      // Upright Ink Bamboo Sprigs (墨竹) swept briskly in at beat 2.50 on both margins!
      const bamP = easeOutQuart(time, 2.50, 0.24);
      drawInkBamboo(c, 96, 540, 26, 360, bamP, 0.85);
      drawInkBamboo(c, 186, 546, -16, 260, clamp((bamP - 0.15) / 0.85, 0, 1), 0.55);
      drawInkBamboo(c, 1218, 540, -24, 340, bamP, 0.65);

      // Authoritative Vermilion Carved Stone Seal Plaque 「很认真」 strictly at 2.75!
      if (time >= 2.75) {
        const sP = easeOutCubic(time, 2.75, 0.18);
        drawSeal(c, '很认真', 1118, 272, 114, 278, sP, { fontSize: 64 });
        drawInkSplatter(c, 1118, 272, time, 2.75, 14, 118, 275, 'rgba(189, 42, 32, 0.55)');
        // Fine vermilion alignment accent rule at 2.95
        if (time >= 2.95) {
          const lP = easeOutCubic(time, 2.95, 0.16);
          c.save();
          c.strokeStyle = '#bd2a20';
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(1042, 134);
          c.lineTo(1042, lerp(134, 410, lP));
          c.stroke();
          c.restore();
        }
      }
    }

    // ==================== SEGMENT 3 (3.60 - 5.20): 结果一剪出来 ====================
    else if (time < 5.20) {
      c.drawImage(xuanPaper, 0, 0);

      // Scroll slides smoothly left on 3.60..3.82 -> (162, 86, 696, 448)
      const slide = easeOutCubic(time, 3.60, 0.22);
      const cutU = easeOutQuart(time, 4.346, 0.22);
      const vx = lerp(286, 162, slide);
      const vy = 86;
      const vw = lerp(708, 696, slide);
      const vh = 448;

      // Dark Scorched-Ink Void Chasm revealed between the two cleaved paper halves!
      if (cutU > 0.01) {
        c.save();
        c.fillStyle = '#141210';
        c.beginPath();
        c.moveTo(892, 0);
        c.lineTo(892 + cutU * 74, 0);
        c.lineTo(856 + cutU * 74, H);
        c.lineTo(856, H);
        c.closePath();
        c.fill();
        c.restore();
      }

      // Left intact Xuan scroll holding the SINGLE live video (zero double-video!)
      c.save();
      c.strokeStyle = 'rgba(26, 24, 20, 0.72)';
      c.lineWidth = 3;
      c.strokeRect(vx - 3, vy - 3, vw + 6, vh + 6);
      c.restore();
      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, 1.14, FACE_CX, FACE_CY,
        function (mg, x, y, w, h) { paintScrollMask(mg, x, y, w, h, 8); },
        function (rc, x, y, w, h) { paintScrollInkRim(rc, x, y, w, h, 0.16); }
      );
      // Left margin bamboo remnant
      drawInkBamboo(c, 74, 540, 14, 330, 1, 0.65);

      // Right Sheared Xuan Paper Slab (cleaves away smoothly on 4.346 with slight dramatic tilt!)
      c.save();
      c.translate(904 + cutU * 54, 86 + cutU * 18);
      c.rotate(cutU * 0.055);
      // Clipped Xuan slab representing the cut-off right scroll panel
      c.drawImage(xuanPaper, 904, 0, W - 904, H, 0, -86, W - 904 + 40, H);
      // Severed scroll mounting border & severed bamboo branch riding the cut slab
      c.strokeStyle = 'rgba(138, 118, 88, 0.55)';
      c.lineWidth = 2;
      c.strokeRect(18, 0, 290, 448);
      drawInkBamboo(c, 275, 454, -22, 310, 1, 0.55);
      // Torn raw paper left deckle edge
      drawDryStroke(c, dryBrushInk, 0, -76, -18, 560, 28, 1, 0.72);
      c.restore();

      // Taut crimson guide-thread snapping down the cut seam (3.646..4.346)
      if (time < 4.42) {
        const lineP = easeOutCubic(time, 3.646, 0.22);
        c.save();
        c.globalAlpha = 1 - easeOutCubic(time, 4.346, 0.08);
        c.strokeStyle = '#c42c22';
        c.lineWidth = 2.5;
        c.setLineDash([12, 8]);
        c.beginPath();
        c.moveTo(902, 54);
        c.lineTo(lerp(902, 864, lineP), lerp(54, 558, lineP));
        c.stroke();
        c.restore();
      }

      // Poised dark ink drop gathering at the top of the slash on 4.108
      if (time >= 4.108 && time < 4.55) {
        const gather = easeOutCubic(time, 4.108, 0.18) * (1 - easeOutCubic(time, 4.346, 0.18));
        c.save();
        c.globalAlpha = gather * 0.85;
        c.drawImage(inkStamps[0], 902 - 48, 54 - 48, 96, 96);
        c.restore();
      }

      // Fierce Diagonal-Vertical Feibai Ink-Blade Slash ripping paper right at 4.346!
      const slashP = easeOutQuart(time, 4.346, 0.16);
      if (slashP > 0.01) {
        drawDryStroke(c, dryBrushInk, 914, 24, 862, 578, 58, slashP, 0.96);
        drawDryStroke(c, dryBrushWhite, 912, 34, 864, 568, 14, slashP, 0.65);
        drawInkSplatter(c, 888, 290, time, 4.346, 22, 160, 434, 'rgba(18, 16, 15, 0.85)');
      }

      // Monumental Brush-Calligraphy 「剪」 slashing onto the cleaved right slab strictly at 4.36!
      if (time >= 4.36) {
        const rev = easeOutQuart(time, 4.36, 0.18);
        drawCalligraphy(c, '剪', 1094, 266, {
          size: 146, reveal: rev, color: '#141210', feibai: true, handcrafted: true
        });
        // Crisp crimson sword-dot accent on beat 4.568
        if (time >= 4.568) {
          drawSeal(c, '剪', 1178, 376, 48, 48, easeOutCubic(time, 4.568, 0.14), { fontSize: 28 });
        }
      }
    }

    // ==================== SEGMENT 4 (5.20 - 7.08): 还是像干巴巴地念稿 ====================
    else if (time < 7.08) {
      c.drawImage(xuanPaper, 0, 0);
      // Slight dry desaturated parchment wash over the paper (draining vitality!)
      c.fillStyle = 'rgba(222, 212, 192, 0.42)';
      c.fillRect(0, 0, W, H);

      const m4 = easeOutCubic(time, 5.20, 0.22);
      const vx = lerp(162, 316, m4);
      const vy = 88;
      const vw = lerp(696, 648, m4);
      const vh = 446;

      // Rigid Red-Ruled Traditional Manuscript Grid (死板红格稿纸 / 乌丝栏) on Left & Right!
      const gridAlpha = easeOutCubic(time, 5.268, 0.18);
      const beatSteps = countHitsInRange(time, hits, 5.20, 7.08);
      c.save();
      c.globalAlpha = gridAlpha;

      function drawManuscriptGrid(gx, gy, cols, rows, cw, ch, fillStartIdx) {
        const gw = cols * cw, gh = rows * ch;
        // Double outer crimson rule border
        c.strokeStyle = 'rgba(176, 72, 62, 0.68)';
        c.lineWidth = 2.5;
        c.strokeRect(gx - 4, gy - 4, gw + 8, gh + 8);
        c.lineWidth = 1.2;
        c.strokeRect(gx, gy, gw, gh);
        // Column dividers
        for (let col = 1; col < cols; col++) {
          c.beginPath();
          c.moveTo(gx + col * cw, gy);
          c.lineTo(gx + col * cw, gy + gh);
          c.stroke();
        }
        // Row dividers
        c.strokeStyle = 'rgba(176, 72, 62, 0.36)';
        for (let row = 1; row < rows; row++) {
          c.beginPath();
          c.moveTo(gx, gy + row * ch);
          c.lineTo(gx + gw, gy + row * ch);
          c.stroke();
        }
        // Stiff uniform dry-grey ink blocks stamping mechanically one cell per beat!
        c.fillStyle = 'rgba(84, 78, 70, 0.34)';
        for (let col = 0; col < cols; col++) {
          // Leave center column open for our crisp keyword characters
          if (col === 1) continue;
          for (let row = 0; row < rows; row++) {
            const cellIdx = col * rows + row;
            if ((cellIdx + fillStartIdx) < beatSteps * 2) {
              const bx = gx + col * cw + 14;
              const by = gy + row * ch + 16;
              c.fillRect(bx, by, cw - 28, 7);
              c.fillRect(bx + 4, by + 13, cw - 36, 7);
              c.fillRect(bx, by + 26, cw - 28, 7);
            }
          }
        }
      }

      // Left manuscript block (x: 46..286, y: 102..522 — strictly below top-left badge!)
      drawManuscriptGrid(46, 102, 3, 7, 80, 60, 0);
      // Right manuscript block (x: 994..1234, y: 102..522)
      drawManuscriptGrid(994, 102, 3, 7, 80, 60, 2);
      c.restore();

      // Rigid dry central frame trapping the live video (no organic wet-ink joy here!)
      c.save();
      c.strokeStyle = 'rgba(176, 72, 62, 0.72)';
      c.lineWidth = 2;
      c.strokeRect(vx - 8, vy - 8, vw + 16, vh + 16);
      c.strokeStyle = '#403b34';
      c.lineWidth = 2;
      c.strokeRect(vx - 1, vy - 1, vw + 2, vh + 2);
      c.restore();
      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, 1.16, FACE_CX, FACE_CY,
        function (mg, x, y, w, h) { mg.fillStyle = '#000'; mg.fillRect(x, y, w, h); },
        null
      );

      // Keyword 1: Stiff printed Songti 「干巴巴」 in left center grid column strictly at 5.68!
      if (time >= 5.68) {
        const rev1 = easeOutCubic(time, 5.68, 0.16);
        // Subtle highlighted stiff boxes behind each character
        c.save();
        c.fillStyle = 'rgba(246, 240, 228, 0.85)';
        c.fillRect(128, 164, 76, 176);
        c.restore();
        drawCalligraphy(c, '干巴巴', 166, 194, {
          vertical: true, size: 50, gap: 60, font: '"Songti SC", serif',
          weight: 700, color: '#3b3630', bleed: 'rgba(60,55,48,0.08)', reveal: rev1
        });
      }

      // Keyword 2: Stiff printed Songti 「念稿」 in right center grid column strictly at 6.28!
      if (time >= 6.28) {
        const rev2 = easeOutCubic(time, 6.28, 0.16);
        c.save();
        c.fillStyle = 'rgba(246, 240, 228, 0.85)';
        c.fillRect(1076, 224, 76, 116);
        c.restore();
        drawCalligraphy(c, '念稿', 1114, 254, {
          vertical: true, size: 52, gap: 60, font: '"Songti SC", serif',
          weight: 700, color: '#3b3630', bleed: 'rgba(60,55,48,0.08)', reveal: rev2
        });
        // Dry red metronome check-tick beneath at 6.412
        if (time >= 6.412) {
          c.save();
          c.strokeStyle = '#bd2a20';
          c.lineWidth = 4;
          c.beginPath();
          c.moveTo(1098, 366);
          c.lineTo(1112, 382);
          c.lineTo(1138, 354);
          c.stroke();
          c.restore();
        }
      }
    }

    // ==================== SEGMENT 5 (7.08 - 8.80): 连自己都看不下去 ====================
    else if (time < 8.80) {
      c.drawImage(xuanPaper, 0, 0);

      // 3 crisp beat-locked heavy scorched-ink scroll panels sweeping inward!
      // Opening stays strictly >= [456..824], preserving 96px margin on BOTH sides of face (552..728)!
      const s1 = easeOutQuart(time, 7.114, 0.16);
      const s2 = easeOutQuart(time, 7.570, 0.15);
      const s3 = easeOutQuart(time, 7.800, 0.15);
      const openL = Math.round(316 + s1 * 56 + s2 * 44 + s3 * 40); // 316 -> 372 -> 416 -> 456
      const openR = W - openL;                                     // 964 -> 908 -> 864 -> 824

      // Single live video steady in center, strictly clipped to [openL, openR] — face 100% clear!
      drawInkMaskedVideo(
        c, v, 316, 88, 648, 446, 1.18, FACE_CX, FACE_CY,
        function (mg, x, y, w, h) {
          mg.fillStyle = '#000';
          mg.fillRect(Math.max(x, openL), y, Math.max(1, Math.min(x + w, openR) - Math.max(x, openL)), h);
        },
        null
      );

      // Top & bottom thin dark ink framing bars around the center slit
      c.fillStyle = '#1b1917';
      c.fillRect(openL, 84, openR - openL, 4);
      c.fillRect(openL, 534, openR - openL, 4);

      // Left heavy Scorched-Ink Scroll Curtain (焦墨屏风) + dark rosewood scroll roller at openL
      c.drawImage(darkInkPanel, 520 - openL, 0, openL, H, 0, 0, openL, H);
      // Right heavy Scorched-Ink Scroll Curtain + scroll roller at openR
      c.drawImage(darkInkPanel, 0, 0, W - openR, H, openR, 0, W - openR, H);

      // Antique lacquered wooden scroll-roller shafts along inner edges (openL & openR)
      const rollers = [openL - 14, openR];
      for (let i = 0; i < 2; i++) {
        const rx = rollers[i];
        const rg = c.createLinearGradient(rx, 0, rx + 14, 0);
        rg.addColorStop(0, '#211510');
        rg.addColorStop(0.45, '#6b4229');
        rg.addColorStop(1, '#1a100c');
        c.fillStyle = rg;
        c.fillRect(rx, 0, 14, H);
        // Subtle antique gold end-cap rings
        c.fillStyle = '#c49334';
        c.fillRect(rx, 80, 14, 8);
        c.fillRect(rx, 534, 14, 8);
      }

      // Crisp dark ink impact splatters along the closing edges on each hit
      drawInkSplatter(c, openL, 310, time, 7.114, 8, 65, 711, 'rgba(20, 18, 16, 0.7)');
      drawInkSplatter(c, openR, 310, time, 7.570, 8, 65, 757, 'rgba(20, 18, 16, 0.7)');
      drawInkSplatter(c, openR, 310, time, 7.800, 12, 85, 780, 'rgba(196, 44, 34, 0.6)');

      // White-on-Black Reverse Feibai Calligraphy 「看不下去」 on right dark panel strictly at 7.76!
      if (time >= 7.76) {
        const rev = easeOutQuart(time, 7.76, 0.22);
        drawCalligraphy(c, '看不下去', 1048, 178, {
          vertical: true, size: 64, gap: 78, color: '#f5eee0',
          bleed: 'rgba(245, 238, 224, 0.16)', reveal: rev, handcrafted: true
        });
        // Fierce vermilion diagonal brush flick accent on beat 8.038!
        if (time >= 8.038) {
          drawDryStroke(c, dryBrushRed, 975, 474, 1135, 428, 22, easeOutCubic(time, 8.038, 0.16), 0.92);
        }
      }
    }

    // ==================== SEGMENT 6 (8.80 - 11.24): 其实呢，把一条普通原片 ====================
    else if (time < 11.24) {
      // Luminous, cleansed, wide-open Xuan paper (大留白重启!)
      c.drawImage(xuanPaper, 0, 0);

      // Smoothly expand from Seg 5 center frame (316,88,648,446) -> Serene airy Handscroll (228,84,796,450)
      const openU = easeOutCubic(time, 8.80, 0.38);
      const vx = lerp(316, 228, openU);
      const vy = lerp(88, 84, openU);
      const vw = lerp(648, 796, openU);
      const vh = lerp(446, 450, openU);

      // Gentle fading pale water-wash ripple expanding outward on 8.962 (清风涤墨)
      if (time < 9.65) {
        const wu = clamp((time - 8.80) / 0.72, 0, 1);
        c.save();
        c.globalAlpha = (1 - wu) * 0.24;
        c.strokeStyle = '#6e6a63';
        c.lineWidth = lerp(26, 2, wu);
        c.beginPath();
        c.ellipse(640, 310, 240 + wu * 480, 180 + wu * 260, 0, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }

      // Single live video framed by ultra-delicate pale water-ink edges (清墨淡染 — crisp, clean, minimal!)
      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, lerp(1.18, 1.10, openU), FACE_CX, FACE_CY,
        function (mg, x, y, w, h) { paintScrollMask(mg, x, y, w, h, 14); },
        function (rc, x, y, w, h) { paintScrollInkRim(rc, x, y, w, h, 0.11); }
      );

      // Retreating dark ink curtains rolling swiftly off-screen left & right (8.80..9.18)
      if (time < 9.22) {
        const ret = easeOutQuart(time, 8.80, 0.34);
        const shL = Math.round(lerp(456, -30, ret));
        const shR = Math.round(lerp(824, W + 30, ret));
        if (shL > 0) {
          c.drawImage(darkInkPanel, 520 - shL, 0, shL, H, 0, 0, shL, H);
          c.fillStyle = '#5c3822';
          c.fillRect(shL - 12, 0, 12, H);
        }
        if (shR < W) {
          c.drawImage(darkInkPanel, 0, 0, W - shR, H, shR, 0, W - shR, H);
          c.fillStyle = '#5c3822';
          c.fillRect(shR, 0, 12, H);
        }
      }

      // Delicate graceful pale-ink water curve flowing along right margin at 9.648
      if (time >= 9.648) {
        const rP = easeOutCubic(time, 9.648, 0.30);
        c.save();
        c.strokeStyle = 'rgba(110, 104, 94, 0.28)';
        c.lineWidth = 3;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(1066, 488);
        c.quadraticCurveTo(1078, 305, lerp(1066, 1068, rP), lerp(488, 122, rP));
        c.stroke();
        c.restore();
      }

      // Minimal poised Songti 「普通原片」 + oval leisure seal strictly at 10.10 (hit 10.106)!
      if (time >= 10.10) {
        const rev = easeOutCubic(time, 10.10, 0.24);
        drawSeal(c, '原', 1142, 120, 36, 46, easeOutCubic(time, 10.10, 0.16), { fontSize: 22 });
        drawCalligraphy(c, '普通原片', 1142, 198, {
          vertical: true, size: 54, gap: 68, font: '"Songti SC", serif',
          weight: 600, color: '#24211d', bleed: 'rgba(36, 33, 29, 0.10)', reveal: rev
        });
      }
    }

    // ==================== SEGMENT 7 (11.24 - 12.72): 剪成有大片感 ====================
    else if (time < 12.72) {
      // Grand horizontal ink-and-gold sweep expanding into FULL-WIDTH 1280 Panoramic Hero Cinema Scroll!
      const exp = easeOutQuart(time, 11.24, 0.30);
      const vx = lerp(228, 0, exp);
      const vy = lerp(84, 74, exp);
      const vw = lerp(796, W, exp);
      const vh = lerp(450, 478, exp);

      c.drawImage(xuanPaper, 0, 0);

      // Single heroic panoramic live video (dead center face x=534..746, y=188..432, zero stretch!)
      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, lerp(1.10, 1.18, exp), FACE_CX, 385,
        function (mg, x, y, w, h) {
          mg.fillStyle = '#000';
          mg.fillRect(x, y, w, h);
        },
        null
      );

      // Sweeping Eastern ink mountain ridges & golden-mist chiaroscuro hugging outer left/right wings (clear of face!)
      c.save();
      c.beginPath();
      c.rect(0, 74, W, 478);
      c.clip();
      const wingAlpha = easeOutCubic(time, 11.264, 0.36);

      // Left ink-mist vignette + distant peak silhouette (x: 0..330)
      const lg = c.createLinearGradient(0, 74, 340, 74);
      lg.addColorStop(0, `rgba(18, 16, 14, ${(0.58 * wingAlpha).toFixed(2)})`);
      lg.addColorStop(1, 'rgba(18, 16, 14, 0)');
      c.fillStyle = lg;
      c.fillRect(0, 74, 340, 478);

      // Right ink-mist & warm antique gold-leaf wash (x: 920..1280)
      const rg = c.createLinearGradient(W, 74, 880, 74);
      rg.addColorStop(0, `rgba(20, 17, 13, ${(0.64 * wingAlpha).toFixed(2)})`);
      rg.addColorStop(0.55, `rgba(48, 38, 22, ${(0.28 * wingAlpha).toFixed(2)})`);
      rg.addColorStop(1, 'rgba(20, 17, 13, 0)');
      c.fillStyle = rg;
      c.fillRect(880, 74, 400, 478);

      // Layered misty peaks rising gently along far bottom flanks (strictly outside x: 350..930!)
      const mRise = (1 - wingAlpha) * 80;
      c.globalAlpha = 0.72 * wingAlpha;
      c.drawImage(mountainFar, 0, 0, 360, 240, 0, 348 + mRise, 360, 220);
      c.drawImage(mountainFar, 920, 0, 360, 240, 920, 348 + mRise, 360, 220);

      // Sweeping gold-leaf dragon brushstroke along the lower-left & upper-right panoramic expanse
      drawDryStroke(c, dryBrushGold, 16, 466, 336, 434, 24, wingAlpha, 0.52);
      c.restore();

      // Obsidian & Antique Gold-Leaf Hand-Brushed Cinema Borders (top y:0..86, bottom y:534..720)
      const barSlide = easeOutQuart(time, 11.24, 0.26);
      c.drawImage(goldBorderTop, 0, lerp(-86, 0, barSlide));
      c.drawImage(goldBorderBot, 0, lerp(H, H - 186, barSlide));

      // Monumental Golden-Vermilion Calligraphy 「大片感」 strictly at 11.80 (stately weak-beat reveal!)
      if (time >= 11.80) {
        const rev = easeOutCubic(time, 11.80, 0.34);
        // Antique gold-leaf brush sweep foundation beneath the monumental title
        drawDryStroke(c, dryBrushGold, 926, 266, 1236, 258, 22, rev, 0.85);
        drawCalligraphy(c, '大片感', 1078, 214, {
          vertical: false, size: 76, gap: 82, color: '#f8e6b4',
          bleed: 'rgba(18, 14, 10, 0.55)', outline: 'rgba(20, 16, 12, 0.82)', outlineW: 6,
          reveal: rev, handcrafted: true
        });
        // Refined vermilion seal tucked cleanly beneath the right end
        if (time >= 12.18) {
          drawSeal(c, '片', 1212, 304, 42, 42, easeOutCubic(time, 12.18, 0.22), {
            fontSize: 24, paperCol: '#1b1713'
          });
        }
      }
    }

    // ==================== SEGMENT 8 (12.72 - 14.80): 真没你想象中的那么玄学 ====================
    else {
      c.drawImage(xuanPaper, 0, 0);
      c.save();
      c.globalAlpha = 0.32;
      c.drawImage(mountainFar, 0, 355);
      c.restore();

      // Smooth stately pullback from Panoramic (0,74,1280,478) -> Asymmetric Master Gallery Scroll (96,84,760,452)
      const back = easeOutCubic(time, 12.72, 0.42);
      const vx = lerp(0, 96, back);
      const vy = lerp(74, 84, back);
      const vw = lerp(W, 760, back);
      const vh = lerp(478, 452, back);

      // Single live video nestled inside a refined Xuan scroll frame (face centered at x=476, y=310!)
      drawInkMaskedVideo(
        c, v, vx, vy, vw, vh, lerp(1.18, 1.12, back), FACE_CX, FACE_CY,
        function (mg, x, y, w, h) { paintScrollMask(mg, x, y, w, h, 12); },
        function (rc, x, y, w, h) { paintScrollInkRim(rc, x, y, w, h, 0.16); }
      );

      // Retreating gold cinema borders clearing cleanly off-screen during 12.72..13.10
      if (time < 13.14) {
        const bOut = easeOutCubic(time, 12.72, 0.38);
        c.drawImage(goldBorderTop, 0, lerp(0, -90, bOut));
        c.drawImage(goldBorderBot, 0, lerp(H - 186, H + 10, bOut));
      }

      // Elegant thin ink-wash gallery vertical divider separating scroll & right colophon
      if (back > 0.35) {
        const dA = clamp((back - 0.35) / 0.5, 0, 1);
        c.save();
        c.globalAlpha = 0.25 * dA;
        c.strokeStyle = '#3a3530';
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(884, 96);
        c.lineTo(884, 524);
        c.stroke();
        c.restore();
      }

      // Right Colophon Gallery (x: 896..1250):
      // Phase A (13.576..14.08): Swirling mysterious ink-mist ("玄雾") coils on 13.576 & 13.798, then disperses cleanly on 13.94!
      if (time >= 13.576 && time < 14.24) {
        const fogIn = easeOutCubic(time, 13.576, 0.22);
        const fogOut = easeOutCubic(time, 13.94, 0.26);
        const fogAlpha = fogIn * (1 - fogOut);
        if (fogAlpha > 0.01) {
          const swell = 1 + hitPulse(time, 13.798, 0.16) * 0.1 + fogOut * 0.35;
          c.save();
          c.translate(1068, 250);
          c.scale(swell, swell);
          c.globalAlpha = fogAlpha * 0.52;
          c.drawImage(inkStamps[1], -145, -135, 290, 270);
          c.globalAlpha = fogAlpha * 0.38;
          c.drawImage(inkStamps[2], -95, -110, 230, 230);
          c.restore();
        }
      }

      // Phase B (13.94..14.80): Keyword 「玄学」 + Electrifying Vermilion Penetrating Stroke (朱笔点破)!
      if (time >= 13.94) {
        const rev = easeOutQuart(time, 13.94, 0.20);
        // Expressive calligraphy 「玄学」 revealed cleanly in the cleared Xuan colophon
        drawCalligraphy(c, '玄学', 1068, 224, {
          vertical: false, size: 86, gap: 94, color: '#161412',
          bleed: 'rgba(22, 20, 18, 0.18)', reveal: rev, handcrafted: true, feibai: true
        });
        // Penetrating Diagonal Vermilion Feibai Brush Stroke puncturing the mysticism right on 13.94..14.14!
        const slashP = easeOutQuart(time, 13.94, 0.18);
        drawDryStroke(c, dryBrushRed, 924, 286, 1218, 174, 34, slashP, 0.92);
        drawInkSplatter(c, 1185, 186, time, 14.032, 14, 92, 1403, 'rgba(196, 44, 34, 0.72)');

        // Three Minimalist Ink Craft Structure Marks beneath (点 · 裁 · 成 — simple tangible craft, no extra text!)
        // Mark 1 (14.032): Crisp single ink dot (起笔落点)
        if (time >= 14.032) {
          const m1 = easeOutBack(time, 14.032, 0.16, 1.7);
          c.save();
          c.translate(972, 368);
          c.scale(m1, m1);
          c.fillStyle = '#181614';
          c.beginPath();
          c.ellipse(0, 0, 16, 14, -0.3, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
        // Mark 2 (14.26): Clean decisive vertical cut-stroke (一刀利落)
        if (time >= 14.26) {
          const m2 = easeOutQuart(time, 14.26, 0.16);
          drawDryStroke(c, dryBrushInk, 1068, 330, 1068, 408, 16, m2, 0.9);
        }
        // Mark 3 (14.50): Open completed Zen ink circle (圆满成章) + Final Corner Artist Seal (压角章)!
        if (time >= 14.50) {
          const m3 = easeOutQuart(time, 14.50, 0.18);
          c.save();
          c.strokeStyle = '#181614';
          c.lineWidth = 7;
          c.lineCap = 'round';
          c.beginPath();
          c.arc(1164, 368, 25, -Math.PI * 0.65, -Math.PI * 0.65 + Math.PI * 1.85 * m3);
          c.stroke();
          c.restore();

          // Final Museum-Grade Vermilion Corner Seal locking the composition through 14.80!
          drawSeal(c, '剪', 1178, 470, 56, 56, easeOutCubic(time, 14.50, 0.16), { fontSize: 22 });
        }
      }
    }

    c.restore();
  }

  window.styles[4] = {
    name: '墨破长卷',
    line:'墨圈围住真人，一笔劈开宣纸，稿纸合成窄缝，最后展开一幅洒金长卷。',
    later:'长卷横向展开，露出「粗剪录屏」中间的提示词和返回结果。让整次操作连续播放，朱砂圈跟着鼠标落笔，正文保持原色。',
    draw: draw
  };
})();
