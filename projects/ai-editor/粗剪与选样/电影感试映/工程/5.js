/*
 * 《撕掉念稿》逐句分镜表（0.00s – 14.80s · 1280×720 · 25fps · 实拍材质短剧情）
 * ----------------------------------------------------------------------------------------------------------
 * | 句 | 时间(秒)    | 台词 / 关键词(秒)        | 画面内容（单看此栏即可辨出句意）                                         | 景别构图与强拍节奏                      |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 1  | 0.00–1.92   | 你有没有这种感觉？       | 暖白棉纸纤维杂志封面影棚；真人清晰抠像发问，0.94s 背后纸面浮出铅印「这种 | 中近景稍偏右(cx685,h840)；0.188稳住定   |
 * |    |             | 这种感觉 0.94            | 感觉」并被朱红铅笔一笔圈注，像摄影样张直指痛点                           | 格，0.94起笔至1.11强拍收住后静止        |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 2  | 1.92–3.60   | 明明拍的时候很认真       | 切至更亲近的杂志定焦特写，暖柔光打亮棉纸；2.75s 纸面右侧印出「很认真」， | 切左构图近景(cx555,h920)；1.92干脆切换  |
 * |    |             | 很认真 2.75              | 朱红铅笔落双道重划与勾选，呈现认真筹备拍摄的态度                         | 2.72/2.75落字，2.95强拍收笔静止         |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 3  | 3.60–5.20   | 结果一剪出来             | 暖白封面退去、切入略冷实拍房间，一张带折痕与投影的实体稿纸自左压入挤偏人 | 实景偏右受限(cx905,h880)；3.60稿纸入画  |
 * |    |             | 剪 4.36                  | 物；4.36s 稿纸印出「一剪出来」，朱红铅笔斜劈剪辑切口并重划「剪」字       | 3.878定住，4.346/4.36一刀划开4.568收住  |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 4  | 5.20–7.08   | 还是像干巴巴地念稿       | 稿纸摆正逼近、空间进一步收窄，色调发干；5.68s 铅笔生硬括住「干巴巴」，   | 实景再收紧(cx922,h896)；5.268压近定住， |
 * |    |             | 干巴巴 5.68 / 念稿 6.28  | 6.28s 粗重朱红方框死死框住「念稿」，视觉呈现被台词稿束缚的僵硬感         | 5.726与6.412两拍分步机械落笔收住        |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 5  | 7.08–8.80   | 连自己都看不下去         | 稿纸压至极限并微倾显出疲态折痕；7.76s 稿纸底行现「看不下去」，朱红铅笔   | 极窄走廊特写(cx938,h912)；7.114逼近，   |
 * |    |             | 看不下去 7.76            | 干脆利落两道交叉重笔划掉整段僵硬稿纸，留出右侧人物自嘲表情               | 7.76/7.80交叉狠划，8.038收笔稳停        |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 6  | 8.80–11.24  | 其实呢，把一条普通原片   | 彻底撤掉稿纸，切回完整坦诚的原始拍摄房间（灰窗帘、显示器、手机支架自然入 | 完整实景中近景(cx640,h760)；8.80呼吸感  |
 * |    |             | 普通原片 10.10           | 镜、无滤镜）；10.10s 左侧灰帘贴上真实纸质胶带标签「普通原片」，冷静平实  | 切回，10.106轻贴纸签后全程克制不动      |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 7  | 11.24–12.72 | 剪成有大片感             | 11.24s 撤去标签蓄势；11.72–12.42s 随 11.8s 双手向两侧张开，旧房间背景如  | 居中完整手势景(cx640,h780)；11.49定稳， |
 * |    |             | 大片感 11.80(双手张开)   | 厚纸般自中线撕裂卷边退场，露出深暗红影棚实拍海报与左翼竖排「大片感」     | 11.72起撕、11.954大开、12.414彻底清屏   |
 * |----|-------------|--------------------------|--------------------------------------------------------------------------|-----------------------------------------|
 * | 8  | 12.72–14.80 | 真没你想象中的那么玄学   | 切入沉稳电影人物海报近景，深暗红丝绒影棚配暖主光与下摆暗部收束，撤去上句 | 英雄海报近景(cx640,h870)；12.72沉稳推切 |
 * |    |             | 玄学 13.94               | 字样；13.94s 右翼竖排现「玄学」，朱红铅笔一笔斜划破除玄学，定格收尾      | 13.94落字、14.26红笔收锋定格至14.80     |
 * ----------------------------------------------------------------------------------------------------------
 */
(() => {
  "use strict";

  const W = 1280;
  const H_CANVAS = 720;
  const DEFAULT_HITS = [
    0.188, 0.412, 0.652, 0.878, 1.11, 1.338, 1.576, 1.798, 2.032, 2.26, 2.5,
    2.72, 2.95, 3.184, 3.422, 3.646, 3.878, 4.108, 4.346, 4.568, 4.802, 5.03,
    5.268, 5.492, 5.726, 5.95, 6.192, 6.412, 6.644, 6.874, 7.114, 7.338, 7.57,
    7.8, 8.038, 8.26, 8.498, 8.722, 8.962, 9.184, 9.418, 9.648, 9.884, 10.106,
    10.336, 10.568, 10.806, 11.03, 11.264, 11.49, 11.72, 11.954, 12.18, 12.414,
    12.642, 12.874, 13.104, 13.35, 13.576, 13.798, 14.032, 14.26, 14.5, 14.72
  ];

  // Deterministic PRNG (Mulberry32) for static cached textures & jagged paper geometry
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function norm(t, a, b) {
    return clamp((t - a) / (b - a), 0, 1);
  }

  function easeOutCubic(x) {
    const u = 1 - clamp(x, 0, 1);
    return 1 - u * u * u;
  }

  function easeOutQuart(x) {
    const u = 1 - clamp(x, 0, 1);
    return 1 - u * u * u * u;
  }

  function easeInOutCubic(x) {
    const u = clamp(x, 0, 1);
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  }

  function hitNear(hits, target, tol) {
    if (!hits || !hits.length) return target;
    let best = target;
    let bestD = tol;
    for (let i = 0; i < hits.length; i++) {
      const d = Math.abs(hits[i] - target);
      if (d < bestD) {
        bestD = d;
        best = hits[i];
      }
    }
    return best;
  }

  // Lazy static cache (created once on first draw, pure deterministic textures)
  let cache = null;

  function makeCanvas(w, h) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    return cv;
  }

  function drawPaperFibers(ctx, w, h, seed, density, lightAlpha, darkAlpha) {
    const rnd = mulberry32(seed);
    ctx.save();
    // Fine cotton / linen paper fibers
    for (let i = 0; i < density; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const len = 4 + rnd() * 14;
      const ang = rnd() * Math.PI * 2;
      const bend = (rnd() - 0.5) * 3.5;
      const isLight = rnd() > 0.52;
      ctx.strokeStyle = isLight
        ? `rgba(255, 252, 245, ${(lightAlpha * (0.4 + rnd() * 0.6)).toFixed(3)})`
        : `rgba(138, 122, 100, ${(darkAlpha * (0.35 + rnd() * 0.65)).toFixed(3)})`;
      ctx.lineWidth = 0.5 + rnd() * 0.85;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(ang) * len * 0.5 - Math.sin(ang) * bend,
        y + Math.sin(ang) * len * 0.5 + Math.cos(ang) * bend,
        x + Math.cos(ang) * len,
        y + Math.sin(ang) * len
      );
      ctx.stroke();
    }
    // Natural paper pulp flecks (tiny organic speckles)
    const flecks = Math.floor(density * 0.42);
    for (let i = 0; i < flecks; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 0.4 + rnd() * 1.1;
      ctx.fillStyle =
        rnd() > 0.35
          ? `rgba(148, 130, 108, ${(darkAlpha * 0.55 * rnd()).toFixed(3)})`
          : `rgba(255, 253, 248, ${(lightAlpha * 0.7 * rnd()).toFixed(3)})`;
      ctx.fillRect(x, y, r, r * (0.7 + rnd() * 0.7));
    }
    ctx.restore();
  }

  function buildWarmStudioPaper() {
    const cv = makeCanvas(W, H_CANVAS);
    const ctx = cv.getContext("2d");

    // Warm museum rag paper seamless backdrop with soft upper-left studio key light
    const baseGrad = ctx.createLinearGradient(0, 0, W, H_CANVAS);
    baseGrad.addColorStop(0, "#F5EFE4");
    baseGrad.addColorStop(0.52, "#ECE4D5");
    baseGrad.addColorStop(1, "#DED3BF");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H_CANVAS);

    // Broad warm softbox glow upper-left to center
    const keyGlow = ctx.createRadialGradient(390, 210, 40, 460, 270, 860);
    keyGlow.addColorStop(0, "rgba(255, 252, 244, 0.52)");
    keyGlow.addColorStop(0.55, "rgba(250, 243, 230, 0.16)");
    keyGlow.addColorStop(1, "rgba(176, 158, 134, 0.16)");
    ctx.fillStyle = keyGlow;
    ctx.fillRect(0, 0, W, H_CANVAS);

    // Subtle seamless paper curve shadow along bottom sweep
    const sweep = ctx.createLinearGradient(0, 520, 0, H_CANVAS);
    sweep.addColorStop(0, "rgba(130, 114, 92, 0)");
    sweep.addColorStop(1, "rgba(104, 88, 68, 0.14)");
    ctx.fillStyle = sweep;
    ctx.fillRect(0, 520, W, 200);

    // Rich tactile cotton fibers & subtle organic tooth
    drawPaperFibers(ctx, W, H_CANVAS, 5011, 3400, 0.34, 0.16);

    // Subtle large-scale handmade paper clouding (very soft mottled warmth)
    const rnd = mulberry32(5023);
    for (let i = 0; i < 34; i++) {
      const rx = rnd() * W;
      const ry = rnd() * H_CANVAS;
      const rad = 110 + rnd() * 210;
      const g = ctx.createRadialGradient(rx, ry, 0, rx, ry, rad);
      const warm = rnd() > 0.5;
      g.addColorStop(
        0,
        warm ? "rgba(255, 250, 240, 0.055)" : "rgba(156, 138, 114, 0.045)"
      );
      g.addColorStop(1, "rgba(200, 185, 165, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(rx - rad, ry - rad, rad * 2, rad * 2);
    }

    return cv;
  }

  function buildScriptSheetBase() {
    const SW = 700;
    const SH = 510;
    const cv = makeCanvas(SW, SH);
    const ctx = cv.getContext("2d");

    // Clip sheet with folded bottom-right dog-ear corner (38px bevel)
    const dog = 38;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(SW, 0);
    ctx.lineTo(SW, SH - dog);
    ctx.lineTo(SW - dog, SH);
    ctx.lineTo(0, SH);
    ctx.closePath();
    ctx.clip();

    // Base warm cream manuscript bond paper with gentle cylindrical bend light
    const bg = ctx.createLinearGradient(0, 0, SW, 40);
    bg.addColorStop(0, "#E9E1CF");
    bg.addColorStop(0.32, "#F6F1E5");
    bg.addColorStop(0.76, "#EFE8D8");
    bg.addColorStop(1, "#E2D9C5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, SW, SH);

    // Subtle vertical light falloff from studio ceiling lamp
    const vShade = ctx.createLinearGradient(0, 0, 0, SH);
    vShade.addColorStop(0, "rgba(255, 252, 246, 0.28)");
    vShade.addColorStop(0.47, "rgba(255, 252, 246, 0.05)");
    vShade.addColorStop(0.51, "rgba(124, 108, 86, 0.07)");
    vShade.addColorStop(1, "rgba(110, 95, 76, 0.13)");
    ctx.fillStyle = vShade;
    ctx.fillRect(0, 0, SW, SH);

    // Dense natural wood-pulp manuscript fibers
    drawPaperFibers(ctx, SW, SH, 6101, 2400, 0.28, 0.17);

    // Authentic editorial manuscript ruled lines (quiet warm gray)
    ctx.strokeStyle = "rgba(148, 134, 114, 0.24)";
    ctx.lineWidth = 1;
    const lineYs = [96, 176, 254, 350, 448];
    for (let i = 0; i < lineYs.length; i++) {
      ctx.beginPath();
      ctx.moveTo(160, lineYs[i]);
      ctx.lineTo(SW - 34, lineYs[i]);
      ctx.stroke();
    }

    // Traditional vermilion double vertical margin rule on the left of text column
    ctx.strokeStyle = "rgba(196, 62, 46, 0.30)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(202, 24);
    ctx.lineTo(202, SH - 24);
    ctx.stroke();
    ctx.strokeStyle = "rgba(196, 62, 46, 0.16)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(207, 24);
    ctx.lineTo(207, SH - 24);
    ctx.stroke();

    // Realistic horizontal center paper fold crease (y ≈ 246)
    const foldY = 246;
    const foldTop = ctx.createLinearGradient(0, foldY - 24, 0, foldY);
    foldTop.addColorStop(0, "rgba(255, 253, 248, 0)");
    foldTop.addColorStop(0.75, "rgba(255, 253, 248, 0.26)");
    foldTop.addColorStop(1, "rgba(255, 253, 248, 0.62)");
    ctx.fillStyle = foldTop;
    ctx.fillRect(0, foldY - 24, SW, 24);

    const foldBot = ctx.createLinearGradient(0, foldY, 0, foldY + 26);
    foldBot.addColorStop(0, "rgba(96, 80, 60, 0.22)");
    foldBot.addColorStop(0.28, "rgba(108, 92, 70, 0.11)");
    foldBot.addColorStop(1, "rgba(108, 92, 70, 0)");
    ctx.fillStyle = foldBot;
    ctx.fillRect(0, foldY, SW, 26);

    // Subtle secondary diagonal handling crease near upper-right
    ctx.save();
    ctx.translate(540, 82);
    ctx.rotate(0.46);
    const diagC = ctx.createLinearGradient(0, -10, 0, 12);
    diagC.addColorStop(0, "rgba(255, 253, 248, 0)");
    diagC.addColorStop(0.46, "rgba(255, 253, 248, 0.24)");
    diagC.addColorStop(0.54, "rgba(105, 88, 66, 0.11)");
    diagC.addColorStop(1, "rgba(105, 88, 66, 0)");
    ctx.fillStyle = diagC;
    ctx.fillRect(-130, -10, 260, 22);
    ctx.restore();

    // Crisp rim highlight along top and right paper thickness
    ctx.strokeStyle = "rgba(255, 252, 246, 0.85)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0.8);
    ctx.lineTo(SW - 0.8, 0.8);
    ctx.lineTo(SW - 0.8, SH - dog);
    ctx.stroke();

    // Dog-ear shadow cast onto the sheet itself
    ctx.fillStyle = "rgba(86, 72, 54, 0.22)";
    ctx.beginPath();
    ctx.moveTo(SW - dog - 10, SH);
    ctx.lineTo(SW - dog, SH - dog - 6);
    ctx.lineTo(SW, SH - dog);
    ctx.lineTo(SW - dog, SH);
    ctx.closePath();
    ctx.fill();

    // Folded-back dog-ear corner flap
    const dogGrad = ctx.createLinearGradient(
      SW - dog,
      SH - dog,
      SW - dog * 0.45,
      SH - dog * 0.45
    );
    dogGrad.addColorStop(0, "#FAF6EE");
    dogGrad.addColorStop(0.65, "#E8DFCE");
    dogGrad.addColorStop(1, "#C9BDA8");
    ctx.fillStyle = dogGrad;
    ctx.beginPath();
    ctx.moveTo(SW, SH - dog);
    ctx.lineTo(SW - dog, SH - dog + 3);
    ctx.lineTo(SW - dog, SH);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
    return cv;
  }

  function buildCrimsonCinemaStudio() {
    const cv = makeCanvas(W, H_CANVAS);
    const ctx = cv.getContext("2d");

    // Deep obsidian base
    ctx.fillStyle = "#080304";
    ctx.fillRect(0, 0, W, H_CANVAS);

    // Deep velvety oxblood / dark-crimson cinema studio sweep
    const core = ctx.createRadialGradient(640, 275, 45, 640, 320, 680);
    core.addColorStop(0, "#5E1117");
    core.addColorStop(0.28, "#430B10");
    core.addColorStop(0.58, "#230609");
    core.addColorStop(0.84, "#110305");
    core.addColorStop(1, "#060203");
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, W, H_CANVAS);

    // Sculpted upper studio tungsten fresnel spill (separates dark hair & shoulders!)
    const keySpill = ctx.createRadialGradient(640, 230, 16, 640, 245, 360);
    keySpill.addColorStop(0, "rgba(156, 36, 38, 0.42)");
    keySpill.addColorStop(0.45, "rgba(116, 20, 26, 0.20)");
    keySpill.addColorStop(1, "rgba(40, 6, 10, 0)");
    ctx.fillStyle = keySpill;
    ctx.fillRect(0, 0, W, H_CANVAS);

    // Subtle asymmetric studio key warmth from upper-left
    const warmSide = ctx.createRadialGradient(340, 140, 20, 410, 220, 520);
    warmSide.addColorStop(0, "rgba(168, 52, 42, 0.14)");
    warmSide.addColorStop(0.6, "rgba(92, 18, 22, 0.05)");
    warmSide.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = warmSide;
    ctx.fillRect(0, 0, W, H_CANVAS);

    // Heavy hand-painted canvas backdrop subtle tonal depth
    const rnd = mulberry32(7331);
    for (let i = 0; i < 42; i++) {
      const rx = 140 + rnd() * (W - 280);
      const ry = 40 + rnd() * (H_CANVAS - 140);
      const rad = 85 + rnd() * 190;
      const g = ctx.createRadialGradient(rx, ry, 0, rx, ry, rad);
      const bright = rnd() > 0.48;
      g.addColorStop(
        0,
        bright ? "rgba(138, 28, 32, 0.06)" : "rgba(4, 1, 2, 0.11)"
      );
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(rx - rad, ry - rad, rad * 2, rad * 2);
    }

    // Subtle heavy studio backdrop weave + fine 35mm cinema grain
    ctx.save();
    for (let y = 0; y < H_CANVAS; y += 4) {
      const a = 0.012 + rnd() * 0.016;
      ctx.fillStyle = `rgba(255, 196, 182, ${a.toFixed(3)})`;
      ctx.fillRect(0, y, W, 1);
    }
    for (let i = 0; i < 5200; i++) {
      const gx = rnd() * W;
      const gy = rnd() * H_CANVAS;
      const lum = rnd() > 0.5;
      ctx.fillStyle = lum
        ? `rgba(255, 224, 212, ${(0.018 + rnd() * 0.028).toFixed(3)})`
        : `rgba(0, 0, 0, ${(0.04 + rnd() * 0.05).toFixed(3)})`;
      ctx.fillRect(gx, gy, 1.3, 1.3);
    }
    ctx.restore();

    // Rich dark lower studio floor falloff (grounds poster & keeps host subtitles sharp)
    const floor = ctx.createLinearGradient(0, 520, 0, H_CANVAS);
    floor.addColorStop(0, "rgba(6, 2, 3, 0)");
    floor.addColorStop(0.55, "rgba(6, 2, 3, 0.46)");
    floor.addColorStop(1, "rgba(4, 1, 2, 0.84)");
    ctx.fillStyle = floor;
    ctx.fillRect(0, 520, W, 200);

    return cv;
  }

  function buildCurlFiberTex() {
    const cv = makeCanvas(256, H_CANVAS);
    const ctx = cv.getContext("2d");
    drawPaperFibers(ctx, 256, H_CANVAS, 8191, 1600, 0.34, 0.22);
    return cv;
  }

  function buildTearGeometry() {
    const steps = 185; // y from -8 to 728 every 4px
    const ys = new Float32Array(steps);
    const jagL = new Float32Array(steps);
    const jagR = new Float32Array(steps);
    const pulpL = new Float32Array(steps);
    const pulpR = new Float32Array(steps);

    // Smooth deterministic 1D value noise
    const makeNoise = (seed, count) => {
      const rnd = mulberry32(seed);
      const arr = new Float32Array(count + 2);
      for (let i = 0; i < arr.length; i++) arr[i] = rnd() * 2 - 1;
      return (u) => {
        const f = clamp(u, 0, 1) * count;
        const i0 = Math.floor(f);
        const fr = f - i0;
        const s = fr * fr * (3 - 2 * fr);
        return arr[i0] * (1 - s) + arr[i0 + 1] * s;
      };
    };

    const nMacro = makeNoise(9101, 5);
    const nMed = makeNoise(9109, 17);
    const nFine = makeNoise(9127, 54);
    const nTooth = makeNoise(9151, 140);
    const nPulpL = makeNoise(9161, 46);
    const nPulpR = makeNoise(9173, 46);

    for (let i = 0; i < steps; i++) {
      const y = -8 + i * 4;
      const u = i / (steps - 1);
      ys[i] = y;
      const base =
        nMacro(u) * 20 + nMed(u) * 10 + nFine(u) * 4.5 + nTooth(u) * 2.1;
      // Left and right interlock tightly along the same primary tear path
      jagL[i] = base;
      jagR[i] = base + nTooth((u + 0.13) % 1) * 1.4;
      pulpL[i] = 6.5 + (nPulpL(u) * 0.5 + 0.5) * 9.5;
      pulpR[i] = 6.5 + (nPulpR(u) * 0.5 + 0.5) * 9.5;
    }

    // Protruding cotton-fiber whiskers along both torn edges
    const rnd = mulberry32(9203);
    const whiskers = [];
    for (let i = 0; i < 110; i++) {
      const idx = Math.floor(2 + rnd() * (steps - 4));
      whiskers.push({
        idx,
        side: i % 2 === 0 ? -1 : 1,
        len: 5 + rnd() * 14,
        ang: (rnd() - 0.5) * 0.85,
        w: 0.6 + rnd() * 0.9,
        a: 0.35 + rnd() * 0.45
      });
    }

    return { steps, ys, jagL, jagR, pulpL, pulpR, whiskers };
  }

  function ensureCache() {
    if (cache) return cache;
    const actorBuf = makeCanvas(1280, 720);
    cache = {
      warmPaper: buildWarmStudioPaper(),
      scriptBase: buildScriptSheetBase(),
      crimsonStudio: buildCrimsonCinemaStudio(),
      curlFiber: buildCurlFiberTex(),
      tear: buildTearGeometry(),
      actorBuf,
      actorCtx: actorBuf.getContext("2d")
    };
    return cache;
  }

  // Render textured dry-wax / graphite pencil stroke with deterministic progressive draw (0..1)
  function drawPencilPath(ctx, pts, progress, opts) {
    if (progress <= 0.001 || pts.length < 2) return;
    const p = clamp(progress, 0, 1);
    const totalSegs = pts.length - 1;
    const exact = p * totalSegs;
    const fullCount = Math.floor(exact);
    const frac = exact - fullCount;

    const sliced = [];
    for (let i = 0; i <= fullCount && i < pts.length; i++) {
      sliced.push(pts[i]);
    }
    if (fullCount < totalSegs && frac > 0.001) {
      const a = pts[fullCount];
      const b = pts[fullCount + 1];
      sliced.push([a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac]);
    }
    if (sliced.length < 2) return;

    const width = opts.width || 5;
    const baseColor = opts.color || "198, 54, 40";
    const coreColor = opts.coreColor || "152, 32, 22";
    const alpha = opts.alpha !== undefined ? opts.alpha : 0.9;

    const passes = [
      { dx: 0, dy: 0, w: width, a: 0.62 * alpha, c: baseColor, dash: [] },
      { dx: 0.9, dy: -0.7, w: width * 0.58, a: 0.4 * alpha, c: baseColor, dash: [6, 3, 2, 4, 9, 2] },
      { dx: -1.0, dy: 0.8, w: width * 0.5, a: 0.34 * alpha, c: baseColor, dash: [3, 4, 8, 2, 2, 5] },
      { dx: 0.25, dy: 0.25, w: width * 0.34, a: 0.48 * alpha, c: coreColor, dash: [11, 2, 4, 3] }
    ];

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let k = 0; k < passes.length; k++) {
      const ps = passes[k];
      ctx.strokeStyle = `rgba(${ps.c}, ${ps.a.toFixed(3)})`;
      ctx.lineWidth = ps.w;
      ctx.setLineDash(ps.dash);
      ctx.beginPath();
      ctx.moveTo(sliced[0][0] + ps.dx, sliced[0][1] + ps.dy);
      for (let i = 1; i < sliced.length; i++) {
        ctx.lineTo(sliced[i][0] + ps.dx, sliced[i][1] + ps.dy);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Generate hand-drawn organic red-pencil oval circle with natural start/end overshoot
  function makeHandCircle(cx, cy, rx, ry, seed) {
    const rnd = mulberry32(seed);
    const pts = [];
    const N = 46;
    const startAng = -Math.PI * 0.68;
    const sweep = Math.PI * 2.13; // realistic slight hand overshoot
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const a = startAng + u * sweep;
      const wobble = 1 + Math.sin(u * 13.7 + seed) * 0.032 + (rnd() - 0.5) * 0.024;
      const tailLift = u > 0.88 ? (u - 0.88) * 32 : 0;
      pts.push([
        cx + Math.cos(a) * rx * wobble,
        cy + Math.sin(a) * ry * wobble - tailLift * 0.45
      ]);
    }
    return pts;
  }

  // Generate natural slightly bowed pencil line between two points
  function makeHandLine(x0, y0, x1, y1, bow, seed) {
    const rnd = mulberry32(seed);
    const pts = [];
    const N = 18;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const arc = Math.sin(u * Math.PI) * bow;
      const jitter = (rnd() - 0.5) * 1.6;
      pts.push([
        x0 + dx * u + nx * (arc + jitter),
        y0 + dy * u + ny * (arc + jitter)
      ]);
    }
    return pts;
  }

  // Generate hand-drawn stiff pencil box (4 connected strokes)
  function makeHandBox(x, y, w, h, seed) {
    return [
      makeHandLine(x - 3, y, x + w + 4, y + 1, -1.5, seed + 1),
      makeHandLine(x + w + 1, y - 2, x + w - 1, y + h + 3, 1.4, seed + 2),
      makeHandLine(x + w + 3, y + h, x - 4, y + h - 1, 1.6, seed + 3),
      makeHandLine(x, y + h + 2, x + 1, y - 3, -1.2, seed + 4)
    ];
  }

  // Prebuilt hand-drawn pencil geometry (100% deterministic)
  const MARKS = {
    s1Circle: makeHandCircle(262, 232, 168, 56, 101),
    s2Line1: makeHandLine(822, 286, 1118, 280, -3.5, 201),
    s2Line2: makeHandLine(838, 300, 1094, 294, -2.5, 202),
    s2Tick: [
      ...makeHandLine(1126, 266, 1144, 284, 1.2, 203),
      ...makeHandLine(1144, 284, 1178, 232, -2.8, 204).slice(1)
    ],
    // Manuscript local coordinates (sheet 700x510)
    s3CutSlash: makeHandLine(312, 114, 264, 192, -3.2, 301),
    s3Underline: makeHandLine(280, 181, 344, 179, -1.8, 302),
    s4BracketL: [
      ...makeHandLine(238, 206, 220, 206, 0.5, 401),
      ...makeHandLine(220, 206, 220, 260, -0.8, 402).slice(1),
      ...makeHandLine(220, 260, 238, 260, 0.5, 403).slice(1)
    ],
    s4BracketR: [
      ...makeHandLine(464, 206, 482, 206, 0.5, 404),
      ...makeHandLine(482, 206, 482, 260, 0.8, 405).slice(1),
      ...makeHandLine(482, 260, 464, 260, 0.5, 406).slice(1)
    ],
    s4Under: makeHandLine(228, 266, 474, 265, -0.8, 407),
    s4Box: makeHandBox(222, 284, 192, 82, 420),
    s5Cross1: makeHandLine(214, 208, 522, 434, 8, 501),
    s5Cross2: makeHandLine(514, 214, 216, 464, -7, 502),
    s8Slash: makeHandLine(996, 398, 1118, 214, -5.5, 801)
  };

  // Draw cutout actor via high-res 1280x720 offscreen buffer with physically integrated studio lighting
  function drawStudioActor(c, v, H, shotOpts, lightMode, mix) {
    const { actorBuf, actorCtx } = ensureCache();
    actorCtx.save();
    actorCtx.setTransform(1, 0, 0, 1, 0, 0);
    actorCtx.clearRect(0, 0, 1280, 720);
    actorCtx.scale(1, 1);
    actorCtx.filter = "none";

    H.shot(actorCtx, v, {
      cx: shotOpts.cx,
      top: shotOpts.top,
      height: shotOpts.height,
      cut: true,
      filter: shotOpts.filter || "none"
    });

    actorCtx.filter = "none";
    if (mix > 0.001) {
      actorCtx.globalCompositeOperation = "source-atop";
      const cx = shotOpts.cx;

      if (lightMode === "warmPaper") {
        // Subtle magazine softbox bounce from upper-left & gentle lower studio falloff
        const wrap = actorCtx.createLinearGradient(cx - 260, 40, cx + 240, 420);
        wrap.addColorStop(0, `rgba(255, 248, 234, ${(0.09 * mix).toFixed(3)})`);
        wrap.addColorStop(0.55, "rgba(255, 248, 234, 0)");
        wrap.addColorStop(1, `rgba(116, 94, 70, ${(0.08 * mix).toFixed(3)})`);
        actorCtx.fillStyle = wrap;
        actorCtx.fillRect(0, 0, W, H_CANVAS);

        // Gentle lower hoodie depth so white hoodie sits grounded in warm studio
        const bot = actorCtx.createLinearGradient(0, 520, 0, H_CANVAS);
        bot.addColorStop(0, "rgba(96, 78, 58, 0)");
        bot.addColorStop(1, `rgba(74, 58, 42, ${(0.18 * mix).toFixed(3)})`);
        actorCtx.fillStyle = bot;
        actorCtx.fillRect(0, 520, W, 200);
      } else if (lightMode === "crimsonCinema") {
        // Sculpted dark-crimson cinema studio lighting:
        // 1) Face stays luminous; lower white hoodie falls naturally into deep oxblood-black studio shadow
        const lowerFalloff = actorCtx.createLinearGradient(0, 395, 0, H_CANVAS);
        lowerFalloff.addColorStop(0, "rgba(24, 4, 6, 0)");
        lowerFalloff.addColorStop(0.38, `rgba(38, 6, 10, ${(0.28 * mix).toFixed(3)})`);
        lowerFalloff.addColorStop(0.76, `rgba(22, 3, 6, ${(0.56 * mix).toFixed(3)})`);
        lowerFalloff.addColorStop(1, `rgba(10, 2, 3, ${(0.76 * mix).toFixed(3)})`);
        actorCtx.fillStyle = lowerFalloff;
        actorCtx.fillRect(0, 395, W, 325);

        // 2) Subtle directional dark-crimson ambient bounce on outer shoulders (never muddy on face!)
        const leftRim = actorCtx.createLinearGradient(cx - 380, 0, cx - 125, 0);
        leftRim.addColorStop(0, `rgba(148, 24, 30, ${(0.34 * mix).toFixed(3)})`);
        leftRim.addColorStop(0.55, `rgba(98, 14, 20, ${(0.14 * mix).toFixed(3)})`);
        leftRim.addColorStop(1, "rgba(98, 14, 20, 0)");
        actorCtx.fillStyle = leftRim;
        actorCtx.fillRect(0, 240, W, 480);

        const rightRim = actorCtx.createLinearGradient(cx + 380, 0, cx + 125, 0);
        rightRim.addColorStop(0, `rgba(128, 20, 26, ${(0.36 * mix).toFixed(3)})`);
        rightRim.addColorStop(0.55, `rgba(72, 10, 16, ${(0.16 * mix).toFixed(3)})`);
        rightRim.addColorStop(1, "rgba(72, 10, 16, 0)");
        actorCtx.fillStyle = rightRim;
        actorCtx.fillRect(0, 240, W, 480);

        // 3) Subtle warm tungsten cinema key sheen on upper face/hair edge
        const warmKey = actorCtx.createRadialGradient(cx - 35, 165, 20, cx, 210, 270);
        warmKey.addColorStop(0, `rgba(255, 226, 198, ${(0.07 * mix).toFixed(3)})`);
        warmKey.addColorStop(1, "rgba(255, 226, 198, 0)");
        actorCtx.fillStyle = warmKey;
        actorCtx.fillRect(0, 0, W, 460);
      }
    }

    actorCtx.restore();
    c.drawImage(actorBuf, 0, 0, W, H_CANVAS);
  }

  // Subtle studio shadow directly behind actor's shoulders on the paper sweep (pure softbox gradient, zero double-image)
  function drawSoftStudioShadow(c, cx, top, strength) {
    c.save();
    const g = c.createRadialGradient(cx + 42, top + 340, 35, cx + 48, top + 360, 350);
    g.addColorStop(0, `rgba(98, 82, 62, ${(0.17 * strength).toFixed(3)})`);
    g.addColorStop(0.55, `rgba(116, 98, 76, ${(0.07 * strength).toFixed(3)})`);
    g.addColorStop(1, "rgba(116, 98, 76, 0)");
    c.fillStyle = g;
    c.fillRect(cx - 340, 0, 760, H_CANVAS);
    c.restore();
  }

  // Draw crisp letterpress editorial text with subtle paper-ink texture feel
  function drawInkText(c, text, x, y, font, color, alpha, align, letterSpacing) {
    if (alpha <= 0.001) return;
    c.save();
    c.globalAlpha = clamp(alpha, 0, 1);
    c.font = font;
    c.fillStyle = color;
    c.textBaseline = "alphabetic";
    if (!letterSpacing) {
      c.textAlign = align || "left";
      c.fillText(text, x, y);
    } else {
      c.textAlign = "left";
      const chars = Array.from(text);
      let totalW = 0;
      const widths = chars.map((ch) => {
        const w = c.measureText(ch).width;
        totalW += w;
        return w;
      });
      totalW += letterSpacing * Math.max(0, chars.length - 1);
      let curX = align === "center" ? x - totalW / 2 : align === "right" ? x - totalW : x;
      for (let i = 0; i < chars.length; i++) {
        c.fillText(chars[i], curX, y);
        curX += widths[i] + letterSpacing;
      }
    }
    c.restore();
  }

  // Draw vertical prestige cinema poster typography
  function drawVerticalPosterText(c, chars, cx, startY, stepY, font, color, alpha) {
    if (alpha <= 0.001) return;
    c.save();
    c.globalAlpha = clamp(alpha, 0, 1);
    c.font = font;
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (let i = 0; i < chars.length; i++) {
      const y = startY + i * stepY;
      // Subtle grounded studio shadow behind letters
      c.fillStyle = "rgba(0, 0, 0, 0.42)";
      c.fillText(chars[i], cx + 2, y + 3);
      c.fillStyle = color;
      c.fillText(chars[i], cx, y);
    }
    c.restore();
  }

  // Draw the physical manuscript sheet during Shots 3, 4, 5 (3.60s – 8.80s)
  function drawManuscript(c, t, hits, rightX, angleDeg, creaseBoost) {
    const { scriptBase } = ensureCache();
    const SW = scriptBase.width; // 700
    const SH = scriptBase.height; // 510
    const dog = 38;
    const ox = rightX - SW;
    const oy = 92;

    c.save();
    // Pivot slightly near mid-left so tilt feels like a held/pinned physical sheet
    c.translate(ox + SW * 0.5, oy + SH * 0.5);
    c.rotate((angleDeg * Math.PI) / 180);
    c.translate(-SW * 0.5, -SH * 0.5);

    // Multi-layered soft cast shadow onto the muted raw room behind the manuscript
    const shadowLayers = [
      { dx: 30, dy: 20, a: 0.12 },
      { dx: 18, dy: 12, a: 0.18 },
      { dx: 9, dy: 6, a: 0.24 }
    ];
    for (let i = 0; i < shadowLayers.length; i++) {
      const s = shadowLayers[i];
      c.fillStyle = `rgba(14, 12, 10, ${s.a})`;
      c.beginPath();
      c.moveTo(s.dx, s.dy);
      c.lineTo(SW + s.dx, s.dy);
      c.lineTo(SW + s.dx, SH - dog + s.dy);
      c.lineTo(SW - dog + s.dx, SH + s.dy);
      c.lineTo(s.dx, SH + s.dy);
      c.closePath();
      c.fill();
    }

    // Draw cached physical manuscript base (with fold crease, ruled lines, red margin, dog-ear)
    c.drawImage(scriptBase, 0, 0);

    // Clip all printed ink and pencil marks cleanly inside sheet edges
    c.save();
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(SW, 0);
    c.lineTo(SW, SH - dog);
    c.lineTo(SW - dog, SH);
    c.lineTo(0, SH);
    c.closePath();
    c.clip();

    // Extra crease shadow deepen in Shot 5 (frustrated exhausted paper)
    if (creaseBoost > 0.01) {
      const g = c.createLinearGradient(0, 232, 0, 280);
      g.addColorStop(0, "rgba(255, 252, 245, 0)");
      g.addColorStop(0.28, `rgba(255, 252, 245, ${(0.24 * creaseBoost).toFixed(3)})`);
      g.addColorStop(0.36, `rgba(74, 60, 44, ${(0.22 * creaseBoost).toFixed(3)})`);
      g.addColorStop(1, "rgba(74, 60, 44, 0)");
      c.fillStyle = g;
      c.fillRect(0, 232, SW, 48);
    }

    // Line 1 (already spoken in Shot 2): quiet preceding script line
    drawInkText(c, "很认真", 232, 86, '600 30px "Songti SC", serif', "#867D72", 0.72, "left", 4);

    // Line 2 (Shot 3 keyword: 剪 @ 4.36s, beat 4.346 -> settle 4.568)
    const hCut = hitNear(hits, 4.346, 0.08);
    const hCutEnd = hitNear(hits, 4.568, 0.08);
    if (t >= 4.32) {
      const a2 = easeOutCubic(norm(t, 4.32, 4.40));
      drawInkText(c, "一剪出来", 232, 166, '700 48px "Songti SC", serif', "#231E1A", a2, "left", 5);
      const cutP = easeOutCubic(norm(t, hCut, hCutEnd));
      drawPencilPath(c, MARKS.s3CutSlash, cutP, {
        width: 5.8,
        color: "198, 50, 36",
        coreColor: "148, 28, 20"
      });
      const underP = easeOutCubic(norm(t, hCut + 0.08, hCutEnd + 0.06));
      drawPencilPath(c, MARKS.s3Underline, underP, {
        width: 4.4,
        color: "198, 50, 36",
        coreColor: "148, 28, 20"
      });
    }

    // Line 3 (Shot 4 keyword: 干巴巴 @ 5.68s, beat 5.726 -> settle 5.95)
    const hDryEnd = hitNear(hits, 5.95, 0.08);
    if (t >= 5.66) {
      const a3 = easeOutCubic(norm(t, 5.66, 5.74));
      drawInkText(c, "干巴巴", 238, 248, '700 50px "Songti SC", serif', "#1E1A17", a3, "left", 36);
      const brP = easeOutCubic(norm(t, 5.68, hDryEnd - 0.06));
      drawPencilPath(c, MARKS.s4BracketL, brP, {
        width: 3.6,
        color: "58, 52, 46",
        coreColor: "32, 28, 24"
      });
      drawPencilPath(c, MARKS.s4BracketR, brP, {
        width: 3.6,
        color: "58, 52, 46",
        coreColor: "32, 28, 24"
      });
      const unP = easeOutCubic(norm(t, 5.74, hDryEnd));
      drawPencilPath(c, MARKS.s4Under, unP, {
        width: 3.8,
        color: "58, 52, 46",
        coreColor: "32, 28, 24"
      });
    }

    // Line 4 (Shot 4 keyword: 念稿 @ 6.28s, settle beat 6.412)
    const hReadEnd = hitNear(hits, 6.412, 0.08);
    if (t >= 6.26) {
      const a4 = easeOutCubic(norm(t, 6.26, 6.33));
      drawInkText(c, "念稿", 240, 344, '700 66px "Songti SC", serif', "#171412", a4, "left", 16);
      // Rigid 4-sided vermilion cage box drawn sequentially in 0.20s
      const boxTotal = norm(t, 6.28, hReadEnd + 0.07);
      for (let s = 0; s < 4; s++) {
        const segP = easeOutCubic(clamp(boxTotal * 4 - s, 0, 1));
        drawPencilPath(c, MARKS.s4Box[s], segP, {
          width: 4.8,
          color: "196, 48, 36",
          coreColor: "145, 26, 18"
        });
      }
    }

    // Line 5 (Shot 5 keyword: 看不下去 @ 7.76s, beat 7.80 -> settle 8.038)
    const hCant = hitNear(hits, 7.8, 0.08);
    const hCantEnd = hitNear(hits, 8.038, 0.08);
    if (t >= 7.74) {
      const a5 = easeOutCubic(norm(t, 7.74, 7.82));
      drawInkText(c, "看不下去", 232, 440, '700 50px "Songti SC", serif', "#1C1815", a5, "left", 6);
      // Two decisive crossed vermilion red-pencil strike-through strokes across the stiff script
      const c1 = easeOutCubic(norm(t, 7.76, hCant + 0.14));
      const c2 = easeOutCubic(norm(t, hCant + 0.09, hCantEnd + 0.04));
      drawPencilPath(c, MARKS.s5Cross1, c1, {
        width: 7.2,
        color: "200, 48, 35",
        coreColor: "152, 24, 18",
        alpha: 0.86
      });
      drawPencilPath(c, MARKS.s5Cross2, c2, {
        width: 6.8,
        color: "200, 48, 35",
        coreColor: "152, 24, 18",
        alpha: 0.86
      });
    }

    c.restore();
    c.restore();
  }

  // Draw small tactile torn masking-tape label on raw room curtain at 10.10s ("普通原片")
  function drawRawPaperTag(c, t, hits) {
    const hTag = hitNear(hits, 10.106, 0.06);
    if (t < 10.08 || t >= 11.24) return;
    const enter = easeOutQuart(norm(t, hTag - 0.02, hTag + 0.13));
    const exit = 1 - easeOutCubic(norm(t, 11.14, 11.24));
    const alpha = enter * exit;
    if (alpha <= 0.001) return;

    const tx = 86;
    const ty = 258;
    const tw = 248;
    const th = 64;
    const slideX = (1 - enter) * -18;

    c.save();
    c.globalAlpha = alpha;
    c.translate(tx + tw * 0.5 + slideX, ty + th * 0.5);
    c.rotate((-1.3 * Math.PI) / 180);
    c.translate(-tw * 0.5, -th * 0.5);

    // Subtle grounded drop shadow onto gray curtain
    c.fillStyle = "rgba(0, 0, 0, 0.22)";
    c.beginPath();
    c.moveTo(4, 6);
    c.lineTo(tw + 4, 6);
    c.lineTo(tw + 1, th + 6);
    c.lineTo(2, th + 6);
    c.closePath();
    c.fill();

    // Hand-torn matte warm paper tape strip (subtle serrated left & right ends)
    const buildTapePath = () => {
      c.beginPath();
      c.moveTo(4, 0);
      c.lineTo(tw - 5, 0);
      c.lineTo(tw - 1, 13);
      c.lineTo(tw - 6, 26);
      c.lineTo(tw, 41);
      c.lineTo(tw - 5, 53);
      c.lineTo(tw - 2, th);
      c.lineTo(5, th);
      c.lineTo(1, 51);
      c.lineTo(6, 36);
      c.lineTo(0, 22);
      c.lineTo(5, 10);
      c.closePath();
    };

    const g = c.createLinearGradient(0, 0, tw, th);
    g.addColorStop(0, "#ECE5D6");
    g.addColorStop(0.5, "#F3EDE0");
    g.addColorStop(1, "#E5DCCB");
    buildTapePath();
    c.fillStyle = g;
    c.fill();

    // Subtle paper fiber highlight along top tape edge
    c.strokeStyle = "rgba(255, 253, 248, 0.65)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(5, 1);
    c.lineTo(tw - 6, 1);
    c.stroke();

    drawInkText(c, "普通原片", tw * 0.5, 43, '600 32px "Songti SC", serif', "#2B2622", 0.94, "center", 5);
    c.restore();
  }

  // Cache the static room without a person. Mirror only a clear piece of curtain
  // in the part the actor occupies, so there is only one moving silhouette.
  let plate=null;
  function background(v){
    if(!plate){
      plate=makeCanvas(1920,1080);
      const g=plate.getContext('2d');
      g.drawImage(v,0,0,1920,1080);
      g.save();g.translate(850,0);g.scale(-1,1);
      g.drawImage(v,60,0,395,1080,0,0,395,1080);g.restore();
      g.drawImage(v,60,0,395,1080,850,0,395,1080);
    }
    return plate;
  }

  // Compute physical hand-pulled paper tear half-width at vertical position y
  function tearHalfWidth(y, u) {
    if (u <= 0) return 0;
    const base = 785 * Math.pow(u, 0.72);
    // Hands pull outward around y = 385, bowing the rip wider at chest/hand height
    const belly = Math.exp(-Math.pow((y - 385) / 285, 2));
    const bellyEnv = Math.sin(Math.min(1, u * 1.12) * Math.PI);
    return base + belly * 115 * bellyEnv;
  }

  // Draw one half of the tearing raw-room backdrop (pixel-locked!) + 3D curled paper flap & torn cotton pulp
  function drawTearingHalf(c, v, H, shotOpts, side, u) {
    const { tear, curlFiber } = ensureCache();
    const { steps, ys, jagL, jagR, pulpL, pulpR, whiskers } = tear;
    const jag = side < 0 ? jagL : jagR;
    const pulp = side < 0 ? pulpL : pulpR;

    const edgeX = new Float32Array(steps);
    const curlX = new Float32Array(steps);
    const curlEnv = Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.85 + 0.15);
    const maxCurl = lerp(16, 66, easeOutCubic(Math.min(1, u * 2.2))) * (0.62 + 0.38 * curlEnv);

    let anyVisible = false;
    for (let i = 0; i < steps; i++) {
      const y = ys[i];
      const hw = tearHalfWidth(y, u);
      const ex = 640 + side * hw + jag[i] * (0.45 + 0.55 * Math.min(1, u * 4));
      edgeX[i] = ex;
      // Smooth curved fold spine slightly wider at hand-pull belly
      const handBow = 0.78 + 0.34 * Math.exp(-Math.pow((y - 385) / 260, 2));
      const smoothEx = 640 + side * hw;
      curlX[i] = smoothEx + side * (maxCurl * handBow);
      if (side < 0 ? ex > -110 : ex < W + 110) anyVisible = true;
    }
    if (!anyVisible) return;

    const farX = side < 0 ? -160 : W + 160;

    // 1. Soft cast shadow dropped from torn edge onto the revealed dark-crimson studio behind it
    c.save();
    const innerShadows = [
      { off: -22, a: 0.12 },
      { off: -12, a: 0.22 },
      { off: -5, a: 0.36 }
    ];
    for (let k = 0; k < innerShadows.length; k++) {
      const sh = innerShadows[k];
      c.fillStyle = `rgba(0, 0, 0, ${sh.a})`;
      c.beginPath();
      c.moveTo(farX, -12);
      for (let i = 0; i < steps; i++) {
        c.lineTo(edgeX[i] + side * sh.off, ys[i]);
      }
      c.lineTo(farX, H_CANVAS + 12);
      c.closePath();
      c.fill();
    }
    c.restore();

    // 2. Intact outer raw room (strictly pixel-locked at exact shotOpts — ZERO sliding, ZERO ghosting!)
    c.save();
    c.beginPath();
    c.moveTo(farX, -12);
    for (let i = 0; i < steps; i++) {
      c.lineTo(edgeX[i], ys[i]);
    }
    c.lineTo(farX, H_CANVAS + 12);
    c.closePath();
    c.clip();
    H.shot(c, background(v), {
      cx: shotOpts.cx,
      top: shotOpts.top,
      height: shotOpts.height,
      cut: false,
      filter: "none"
    });

    // Subtle darkening cast onto the outer raw room right behind the curled-back paper roll
    const outerShadows = [
      { w: 38, a: 0.10 },
      { w: 22, a: 0.16 },
      { w: 10, a: 0.24 }
    ];
    for (let k = 0; k < outerShadows.length; k++) {
      const os = outerShadows[k];
      c.fillStyle = `rgba(12, 10, 8, ${os.a})`;
      c.beginPath();
      for (let i = 0; i < steps; i++) {
        const px = edgeX[i];
        if (i === 0) c.moveTo(px, ys[i]);
        else c.lineTo(px, ys[i]);
      }
      for (let i = steps - 1; i >= 0; i--) {
        c.lineTo(curlX[i] + side * os.w, ys[i]);
      }
      c.closePath();
      c.fill();
    }
    c.restore();

    // 3. Exposed white cotton-pulp deckle rim along the jagged tear edge
    c.save();
    c.fillStyle = "#EAE2D3";
    c.beginPath();
    for (let i = 0; i < steps; i++) {
      const x = edgeX[i] - side * 1.5;
      if (i === 0) c.moveTo(x, ys[i]);
      else c.lineTo(x, ys[i]);
    }
    for (let i = steps - 1; i >= 0; i--) {
      c.lineTo(edgeX[i] + side * pulp[i], ys[i]);
    }
    c.closePath();
    c.fill();

    // Fine fibrous cotton whiskers protruding off the torn peaks
    c.lineCap = "round";
    for (let i = 0; i < whiskers.length; i++) {
      const wh = whiskers[i];
      if (wh.side !== side) continue;
      const sx = edgeX[wh.idx];
      const sy = ys[wh.idx];
      if (sx < -30 || sx > W + 30) continue;
      c.strokeStyle = `rgba(242, 236, 224, ${wh.a.toFixed(2)})`;
      c.lineWidth = wh.w;
      c.beginPath();
      c.moveTo(sx + side * 2, sy);
      c.lineTo(
        sx - side * Math.cos(wh.ang) * wh.len,
        sy + Math.sin(wh.ang) * wh.len
      );
      c.stroke();
    }
    c.restore();

    // 4. 3D Curled-Back Paper Underside Flap (smooth folded spine, cylindrical studio shading, cotton fibers)
    if (maxCurl > 6) {
      c.save();
      c.beginPath();
      for (let i = 0; i < steps; i++) {
        const px = edgeX[i] + side * (pulp[i] * 0.45);
        if (i === 0) c.moveTo(px, ys[i]);
        else c.lineTo(px, ys[i]);
      }
      for (let i = steps - 1; i >= 0; i--) {
        c.lineTo(curlX[i], ys[i]);
      }
      c.closePath();
      c.clip();

      // Cylindrical lighting gradient across the curled paper roll
      const midIdx = Math.floor(steps * 0.52);
      const xStart = edgeX[midIdx];
      const xEnd = curlX[midIdx];
      const rollGrad = c.createLinearGradient(xStart, 0, xEnd, 0);
      rollGrad.addColorStop(0, "#CFC4B1");
      rollGrad.addColorStop(0.28, "#F5EFE4");
      rollGrad.addColorStop(0.68, "#E0D6C4");
      rollGrad.addColorStop(1, "#9E917D");
      c.fillStyle = rollGrad;
      c.fillRect(Math.min(xStart, xEnd) - 80, 0, Math.abs(xEnd - xStart) + 160, H_CANVAS);

      // Overlay tactile paper fiber texture onto the curled underside
      c.globalAlpha = 0.72;
      c.drawImage(curlFiber, Math.min(xStart, xEnd) - 70, 0);
      c.restore();
    }
  }

  window.films = window.films || {};
  window.films[5] = {
    name: "撕掉念稿",
    line: "红铅笔在台词上圈圈画画。你一张手，稿纸从中间撕开，露出暗红色影棚。",
    later: "沿纸边揭开录屏，用同一支红铅笔圈出点击处，点完就收笔。",

    draw(c, v, rawT, b, H) {
      if (!c || !v || !H || typeof H.shot !== "function") return;
      const t = clamp(rawT, 0, 14.799);
      const hits = Array.isArray(b) && b.length ? b : (window.hits || DEFAULT_HITS);
      const res = ensureCache();
      if(!plate)background(v);

      // =====================================================================
      // SHOT 1 (0.00 – 1.92): 你有没有这种感觉？ · 暖白棉纸杂志封面开场
      // =====================================================================
      if (t < 1.92) {
        c.drawImage(res.warmPaper, 0, 0);

        // Quick crisp shutter settle into beat 0.188, then dead still
        const hOpen = hitNear(hits, 0.188, 0.06);
        const openP = easeOutCubic(norm(t, 0, hOpen));
        const shot1 = {
          cx: 685,
          top: lerp(54, 56, openP),
          height: lerp(854, 840, openP),
          filter: "contrast(1.05) saturate(0.97) brightness(1.02)"
        };

        drawSoftStudioShadow(c, shot1.cx, shot1.top, 0.85);

        // Printed keyword on paper BEHIND actor — strictly on spoken "这种感觉" (0.94s -> beat 1.11)
        const hFeelEnd = hitNear(hits, 1.11, 0.08);
        if (t >= 0.92) {
          const textA = easeOutCubic(norm(t, 0.92, 0.99));
          drawInkText(
            c,
            "这种感觉",
            262,
            254,
            '700 66px "Songti SC", serif',
            "#221D1A",
            textA * 0.92,
            "center",
            6
          );
          const circleP = easeOutCubic(norm(t, 0.94, hFeelEnd + 0.05));
          drawPencilPath(c, MARKS.s1Circle, circleP, {
            width: 5.4,
            color: "198, 52, 38",
            coreColor: "148, 28, 20"
          });
        }

        drawStudioActor(c, v, H, shot1, "warmPaper", 1);
        return;
      }

      // =====================================================================
      // SHOT 2 (1.92 – 3.60): 明明拍的时候很认真 · 杂志定焦特写与红笔重划
      // =====================================================================
      if (t < 3.60) {
        c.drawImage(res.warmPaper, 0, 0);

        // Slightly warmer golden key wash for the earnest shooting moment
        c.save();
        const warmTint = c.createRadialGradient(540, 210, 40, 640, 300, 760);
        warmTint.addColorStop(0, "rgba(255, 245, 224, 0.24)");
        warmTint.addColorStop(1, "rgba(220, 198, 166, 0.06)");
        c.fillStyle = warmTint;
        c.fillRect(0, 0, W, H_CANVAS);
        c.restore();

        // Crisp cut at 1.92 settling cleanly onto beat 2.032, then dead still
        const hSettle2 = hitNear(hits, 2.032, 0.06);
        const s2p = easeOutCubic(norm(t, 1.92, hSettle2));
        const shot2 = {
          cx: 555,
          top: 48,
          height: lerp(932, 920, s2p),
          filter: "contrast(1.06) saturate(0.99) brightness(1.02)"
        };

        drawSoftStudioShadow(c, shot2.cx, shot2.top, 0.9);

        // Printed "很认真" on right paper backdrop strictly on 2.75s (beat 2.72 -> settle 2.95)
        const hEarnest = hitNear(hits, 2.72, 0.06);
        const hEarnestEnd = hitNear(hits, 2.95, 0.08);
        if (t >= 2.72) {
          const textA = easeOutCubic(norm(t, hEarnest, hEarnest + 0.08));
          drawInkText(
            c,
            "很认真",
            968,
            258,
            '700 78px "Songti SC", serif',
            "#1E1A17",
            textA * 0.94,
            "center",
            12
          );
          const l1 = easeOutCubic(norm(t, 2.75, hEarnestEnd - 0.05));
          const l2 = easeOutCubic(norm(t, 2.81, hEarnestEnd + 0.02));
          const tk = easeOutCubic(norm(t, 2.86, hEarnestEnd + 0.07));
          drawPencilPath(c, MARKS.s2Line1, l1, {
            width: 5.4,
            color: "198, 50, 36",
            coreColor: "148, 26, 18"
          });
          drawPencilPath(c, MARKS.s2Line2, l2, {
            width: 4.2,
            color: "198, 50, 36",
            coreColor: "148, 26, 18",
            alpha: 0.85
          });
          drawPencilPath(c, MARKS.s2Tick, tk, {
            width: 5.0,
            color: "198, 50, 36",
            coreColor: "148, 26, 18"
          });
        }

        drawStudioActor(c, v, H, shot2, "warmPaper", 1);
        return;
      }

      // =====================================================================
      // SHOTS 3, 4, 5 (3.60 – 8.80): 念稿的困境 · 实景挤偏 + 实体稿纸步步逼近
      // =====================================================================
      if (t < 8.80) {
        let cx, top, height, filter, rightX, angleDeg, creaseBoost, dimLeft;

        if (t < 5.20) {
          // Shot 3 (3.60 – 5.20): 结果一剪出来
          const h3 = hitNear(hits, 3.878, 0.08);
          const enter3 = easeOutQuart(norm(t, 3.60, h3));
          cx = 905;
          top = 54;
          height = 880;
          filter = "contrast(0.96) saturate(0.84) brightness(0.97)";
          rightX = lerp(310, 588, enter3);
          angleDeg = lerp(-4.2, -1.8, enter3);
          creaseBoost = 0;
          dimLeft = 0.24;
        } else if (t < 7.08) {
          // Shot 4 (5.20 – 7.08): 还是像干巴巴地念稿
          const h4 = hitNear(hits, 5.492, 0.08);
          const push4 = easeOutQuart(norm(t, 5.20, h4));
          cx = lerp(905, 922, push4);
          top = lerp(54, 52, push4);
          height = lerp(880, 896, push4);
          filter = "contrast(0.94) saturate(0.76) brightness(0.95)";
          rightX = lerp(588, 634, push4);
          angleDeg = lerp(-1.8, -0.4, push4); // straightens rigidly like stiff teleprompter
          creaseBoost = 0.25 * push4;
          dimLeft = 0.32;
        } else {
          // Shot 5 (7.08 – 8.80): 连自己都看不下去
          const h5 = hitNear(hits, 7.338, 0.08);
          const push5 = easeOutQuart(norm(t, 7.08, h5));
          cx = lerp(922, 938, push5);
          top = lerp(52, 50, push5);
          height = lerp(896, 912, push5);
          filter = "contrast(0.93) saturate(0.72) brightness(0.93)";
          rightX = lerp(634, 668, push5);
          angleDeg = lerp(-0.4, -2.6, push5); // slight exhausted slump
          creaseBoost = lerp(0.25, 0.85, push5);
          dimLeft = 0.40;
        }

        // Full real room (cut: false) constrained to the right corridor, face 100% unobstructed
        H.shot(c, v, { cx, top, height, cut: false, filter });

        // Grounded ambient room shadow on left behind the encroaching manuscript sheet
        c.save();
        const shadeL = c.createLinearGradient(0, 0, rightX + 120, 0);
        shadeL.addColorStop(0, `rgba(18, 17, 16, ${dimLeft.toFixed(2)})`);
        shadeL.addColorStop(0.76, `rgba(18, 17, 16, ${(dimLeft * 0.52).toFixed(2)})`);
        shadeL.addColorStop(1, "rgba(18, 17, 16, 0)");
        c.fillStyle = shadeL;
        c.fillRect(0, 0, rightX + 120, H_CANVAS);

        // Subtle claustrophobic vignette on right frame edge (never darkening face)
        const shadeR = c.createLinearGradient(W - 140, 0, W, 0);
        shadeR.addColorStop(0, "rgba(16, 15, 14, 0)");
        shadeR.addColorStop(1, "rgba(16, 15, 14, 0.22)");
        c.fillStyle = shadeR;
        c.fillRect(W - 140, 0, 140, H_CANVAS);
        c.restore();

        drawManuscript(c, t, hits, rightX, angleDeg, creaseBoost);
        return;
      }

      // =====================================================================
      // SHOT 6 (8.80 – 11.24): 其实呢，把一条普通原片 · 回归坦诚完整实景
      // =====================================================================
      if (t < 11.24) {
        H.shot(c, v, {
          cx: 640,
          top: 60,
          height: 760,
          cut: false,
          filter: "none"
        });
        drawRawPaperTag(c, t, hits);
        return;
      }

      // =====================================================================
      // SHOT 7 (11.24 – 12.72): 剪成有大片感 · 11.8s 双手张开真实撕裂旧背景
      // =====================================================================
      if (t < 12.72) {
        const hPrepEnd = hitNear(hits, 11.49, 0.06);
        const hTearStart = hitNear(hits, 11.72, 0.05);
        const hTearEnd = hitNear(hits, 12.414, 0.06);

        // Subtle grounded anticipation settle into 11.49, then rock-steady during tear
        const prepP = easeInOutCubic(norm(t, 11.24, hPrepEnd));
        const shot7 = {
          cx: 640,
          top: lerp(60, 58, prepP),
          height: lerp(760, 780, prepP)
        };

        // Before 11.72s: 100% intact raw room — zero premature hint of red studio
        if (t <= hTearStart) {
          H.shot(c, v, {
            cx: shot7.cx,
            top: shot7.top,
            height: shot7.height,
            cut: false,
            filter: "none"
          });
          return;
        }

        const u = norm(t, hTearStart, hTearEnd);
        const lightMix = easeOutCubic(Math.min(1, u * 1.45));

        // Layer 1: Revealed deep dark-crimson cinema studio + poster typography behind tear
        c.drawImage(res.crimsonStudio, 0, 0);

        // Warm studio spotlight swell as the backdrop splits wide open
        c.save();
        const swell = c.createRadialGradient(640, 260, 20, 640, 275, 420);
        swell.addColorStop(0, `rgba(176, 38, 42, ${(0.22 * lightMix).toFixed(3)})`);
        swell.addColorStop(0.55, `rgba(104, 18, 22, ${(0.08 * lightMix).toFixed(3)})`);
        swell.addColorStop(1, "rgba(0, 0, 0, 0)");
        c.fillStyle = swell;
        c.fillRect(0, 0, W, H_CANVAS);
        c.restore();

        // Vertical bone-ivory "大片感" printed on the left crimson studio flank —
        // physically uncovered by the peeling left sheet right after 11.80s!
        drawVerticalPosterText(
          c,
          ["大", "片", "感"],
          178,
          212,
          104,
          '700 78px "Songti SC", serif',
          "#EFE4D3",
          0.92
        );

        // Layer 2: Tearing raw-room backdrop halves (pixel-locked!) + 3D curled paper flaps
        if (u < 0.999) {
          drawTearingHalf(c, v, H, shot7, -1, u);
          drawTearingHalf(c, v, H, shot7, 1, u);
        }

        // Layer 3: Single foreground actor transitioning seamlessly into sculpted cinema studio light
        const ctr = (1 + 0.16 * lightMix).toFixed(3);
        const sat = (1 + 0.05 * lightMix).toFixed(3);
        const brt = (1 - 0.02 * lightMix).toFixed(3);
        const sep = (0.05 * lightMix).toFixed(3);
        shot7.filter = `contrast(${ctr}) saturate(${sat}) brightness(${brt}) sepia(${sep})`;
        drawStudioActor(c, v, H, shot7, "crimsonCinema", lightMix);
        return;
      }

      // =====================================================================
      // SHOT 8 (12.72 – 14.80): 真没你想象中的那么玄学 · 电影海报定格与一笔破玄学
      // =====================================================================
      c.drawImage(res.crimsonStudio, 0, 0);

      // Subtle warm tungsten key halo behind hero close-up shoulders
      c.save();
      const heroGlow = c.createRadialGradient(640, 245, 25, 640, 265, 430);
      heroGlow.addColorStop(0, "rgba(176, 40, 42, 0.24)");
      heroGlow.addColorStop(0.55, "rgba(104, 18, 22, 0.09)");
      heroGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = heroGlow;
      c.fillRect(0, 0, W, H_CANVAS);
      c.restore();

      // Authoritative hero-poster close-up (dead still after clean 12.72 cut!)
      const shot8 = {
        cx: 640,
        top: 48,
        height: 870,
        filter: "contrast(1.17) saturate(1.05) brightness(0.98) sepia(0.05)"
      };
      drawStudioActor(c, v, H, shot8, "crimsonCinema", 1);

      // Right cinema flank: "玄学" lands strictly on 13.94s, struck cleanly through by red pencil on 14.26
      const hMythEnd = hitNear(hits, 14.26, 0.06);
      if (t >= 13.92) {
        const textA = easeOutCubic(norm(t, 13.92, 14.01));
        drawVerticalPosterText(
          c,
          ["玄", "学"],
          1056,
          258,
          104,
          '700 76px "Songti SC", serif',
          "#EFE4D3",
          textA * 0.94
        );
        const slashP = easeOutCubic(norm(t, 13.98, hMythEnd));
        drawPencilPath(c, MARKS.s8Slash, slashP, {
          width: 7.0,
          color: "214, 58, 44",
          coreColor: "162, 32, 24",
          alpha: 0.94
        });
      }
    }
  };
})();
