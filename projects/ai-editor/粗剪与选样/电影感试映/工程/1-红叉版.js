/*
 * ============================================================================
 * window.films[1] —— 《字里有戏》
 * 8 句逐句分镜表（严格按实拍时间、关键词秒数与实测强拍 window.hits 设计）
 * ============================================================================
 * 句1 | 0.00 - 1.92  | 「你有没有这种感觉？」
 *     | 画面功能：真实抓人开场
 *     | 关键词/强拍：「这种感觉」0.94 -> 强拍 0.878 进巨字，1.576 / 1.798 穿字推入
 *     | 镜头与节奏：0.00-0.878 先用干净真人近景直接对视开口（cx=640, top=52, h=900）；
 *     |   0.878 强拍切至纯黑空间 80% 宽极粗黑体镂空「这种感觉」，透过粗笔画清晰露出
 *     |   说话的眼镜、双眸与白卫衣高光；1.576 起沿眼神方向有动机地穿字推入大特写，
 *     |   1.88 前完全破开，不长时间遮脸。
 *
 * 句2 | 1.92 - 3.60  | 「明明拍的时候很认真」
 *     | 画面功能：认真拍
 *     | 关键词/强拍：「很认真」2.75 -> 强拍 2.720 落巨字
 *     | 镜头与节奏：1.88-2.72 承接穿字落稳于温暖电影感真人近景特写（h=1010, top=50），
 *     |   镜头定住不乱晃，右侧暖钨丝主光凸显认真神态；2.720 强拍利落切入纯黑空间
 *     |   三字巨型镂空「很认真」，中间「认」字宽笔画完整框住眼镜与眼神，暖金描边微亮，
 *     |   定格稳住至 3.60。
 *
 * 句3 | 3.60 - 5.20  | 「结果一剪出来」
 *     | 画面功能：剪辑动作
 *     | 关键词/强拍：「剪」4.36 -> 强拍 4.346 实切错位
 *     | 镜头与节奏：3.60 切回稍宽自然中近景（h=770），恢复真实桌面空间感；
 *     |   4.346 强拍执行干脆的叙事跳剪（人物左移至 cx=465, h=855，完整露脸无遮挡），
 *     |   右侧浮现深石墨哑光实拍场记板质感色块与单字「剪」，一道暖琥珀竖向剪口刀锋
 *     |   自上而下利落劈开色块并使右半沉降错位，直白讲清“一剪出来”。
 *
 * 句4 | 5.20 - 7.08  | 「还是像干巴巴地念稿」
 *     | 画面功能：僵硬的稿子
 *     | 关键词/强拍：「干巴巴」5.68 -> 强拍 5.726 巨字；「念稿」6.28 -> 强拍 6.412 落纸稿
 *     | 镜头与节奏：5.20 瞬间褪去暖色沦为冷灰平淡光（h=830），视觉先给“落差感”；
 *     |   5.726 强拍切纯黑巨字镂空「干巴巴」，笔画内人像呈冷灰低饱和，呼应参考片 5-6s 节奏；
 *     |   6.32 转入深邃黑棚双区空间：左 45% 完整真人抠像（cx=320, h=855, cut:true），
 *     |   右侧 6.412 亮出「念稿」标题与微透视米白棉纸讲稿（带淡桌面反光），
 *     |   纸面排布呆板墨迹行与机械逐行卡拍的灰冷读稿条。
 *
 * 句5 | 7.08 - 8.80  | 「连自己都看不下去」
 *     | 画面功能：自嘲
 *     | 关键词/强拍：「看不下去」7.76 -> 强拍 7.800 与 8.038 朱红双笔划叉
 *     | 镜头与节奏：延续同一黑色实景空间不硬切，左侧真人抠像微推至 h=885 并回暖肤色，
 *     |   清晰看清自嘲神情；7.800 强拍右侧标题利落换为「看不下去」，两笔带笔锋纹理的
 *     |   朱红审稿叉先后卡在 7.800 与 8.038 划过米白稿纸，稿纸微微后退入暗影并定住。
 *
 * 句6 | 8.80 - 11.24 | 「其实呢，把一条普通原片」
 *     | 画面功能：回原片
 *     | 关键词/强拍：「普通原片」10.10 -> 强拍 10.106 落标题
 *     | 镜头与节奏：8.80 空间轮廓光回暖，左侧保持完整自然肤色真人抠像（cx=320, cut:true），
 *     |   右侧稿纸退场、换入一张全新微透视米白原片卡（含淡淡底部反光，借鉴参考片 9-10s），
 *     |   卡面呈现平淡无修饰的冷灰画框与一整条未切开的平直原始单轨＋真实 H.voice 细铅笔波纹；
 *     |   10.106 强拍正上方稳落干净标题「普通原片」，绝不提前预告下句。
 *
 * 句7 | 11.24 - 12.72| 「剪成有大片感」
 *     | 画面功能：双手在 11.8 秒打开，实拍的大转变
 *     | 关键词/强拍：「大片感」11.80 -> 11.720 破字起手，11.954 穿字爆发
 *     | 镜头与节奏：11.24-11.72 原片卡利落退场，人物从左侧收拢回居中蓄势；
 *     |   11.720 双手即将张开瞬间，极粗黑底巨字「大片感」闪现，透过三字巨笔可见双手
 *     |   向两侧打开的电影暖金高反差实拍；11.954 强拍巨字向外爆裂破开，全画幅呈现
 *     |   完整电影调色实拍（cx=640, h=760, top=56，双手完全在画内无裁切），
 *     |   暖金侧逆光＋青黑暗部层次＋细微胶片颗粒，形成压倒性前后对比，无黑边。
 *
 * 句8 | 12.72 - 14.80| 「真没你想象中的那么玄学」
 *     | 画面功能：揭晓与电影落版
 *     | 关键词/强拍：「玄学」13.94 -> 强拍 14.032 落版标题，14.260 暖金剪口线破除玄学
 *     | 镜头与节奏：12.72 借鉴参考片 14s 构图，收束至左侧电影暖逆光真人抠像（cx=320, cut:true）
 *     |   ＋右侧微透视暗色剪辑操作屏（含细腻底反光）：上半屏实时演示灰冷原片到暖金青黑
 *     |   电影光的平滑光影拉帘（不叠第二路人像），下半屏呈现多轨暖金精剪色块、真实
 *     |   H.voice 活波纹、真实 window.hits 强拍标与随 t 推进的金色播放头；
 *     |   14.032 强拍上方漂亮落版「没那么玄学」，14.260 同款暖金剪口线轻划「玄学」
 *     |   呼应句3「剪」，照亮下方实操轨道后稳稳收住至 14.80。
 * ============================================================================
 */
(function () {
  "use strict";

  const W = 1280;
  const Hh = 720;

  const DEFAULT_HITS = [
    0.188, 0.412, 0.652, 0.878, 1.11, 1.338, 1.576, 1.798,
    2.032, 2.26, 2.5, 2.72, 2.95, 3.184, 3.422, 3.646,
    3.878, 4.108, 4.346, 4.568, 4.802, 5.03, 5.268, 5.492,
    5.726, 5.95, 6.192, 6.412, 6.644, 6.874, 7.114, 7.338,
    7.57, 7.8, 8.038, 8.26, 8.498, 8.722, 8.962, 9.184,
    9.418, 9.648, 9.884, 10.106, 10.336, 10.568, 10.806, 11.03,
    11.264, 11.49, 11.72, 11.954, 12.18, 12.414, 12.642, 12.874,
    13.104, 13.35, 13.576, 13.798, 14.032, 14.26, 14.5, 14.72
  ];

  // ── Math & Easing Helpers ──────────────────────────────────────────────────
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }

  function lerp(a, b, u) {
    return a + (b - a) * u;
  }

  function invLerp(a, b, x) {
    return clamp((x - a) / (b - a), 0, 1);
  }

  function easeOutCubic(u) {
    const k = 1 - clamp(u, 0, 1);
    return 1 - k * k * k;
  }

  function easeOutQuart(u) {
    const k = 1 - clamp(u, 0, 1);
    return 1 - k * k * k * k;
  }

  function easeInOutCubic(u) {
    const x = clamp(u, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function easeInCubic(u) {
    const x = clamp(u, 0, 1);
    return x * x * x;
  }

  function rr(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function makeRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function getHits(b) {
    if (Array.isArray(b) && b.length) return b;
    if (Array.isArray(window.hits) && window.hits.length) return window.hits;
    return DEFAULT_HITS;
  }

  function voiceAt(H, sec) {
    const arr = H && H.voice;
    if (!arr || !arr.length) {
      return 0.25 + 0.35 * Math.abs(Math.sin(sec * 7.3) * Math.cos(sec * 3.1));
    }
    const idx = clamp(Math.floor(sec * 50), 0, arr.length - 1);
    return clamp((Number(arr[idx]) || 0) / 100, 0, 1);
  }

  function makeCanvas(w, h) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    return cv;
  }

  // ── Cached Offscreen Canvases & Static Procedural Textures ─────────────────
  let cache = null;

  function ensureCache() {
    if (cache) return cache;

    const maskCanvas = makeCanvas(W, Hh);
    const maskCtx = maskCanvas.getContext("2d");

    const cardW = 580;
    const cardH = 340;
    const cardCanvas = makeCanvas(cardW, cardH);
    const cardCtx = cardCanvas.getContext("2d");

    const reflH = 88;
    const reflCanvas = makeCanvas(cardW, reflH);
    const reflCtx = reflCanvas.getContext("2d");

    const spliceW = 400;
    const spliceH = 340;
    const spliceCanvas = makeCanvas(spliceW, spliceH);
    const spliceCtx = spliceCanvas.getContext("2d");

    // 1. Pre-rendered warm cotton archival paper texture
    const paperTex = makeCanvas(cardW, cardH);
    const pc = paperTex.getContext("2d");
    const pg = pc.createLinearGradient(0, 0, cardW, cardH);
    pg.addColorStop(0, "#f5f1e7");
    pg.addColorStop(0.55, "#ede7da");
    pg.addColorStop(1, "#e2dac9");
    pc.fillStyle = pg;
    pc.fillRect(0, 0, cardW, cardH);

    // Subtle paper fiber grain (deterministic)
    const rngP = makeRng(20261227);
    pc.fillStyle = "rgba(120, 108, 90, 0.045)";
    for (let i = 0; i < 1600; i++) {
      const px = rngP() * cardW;
      const py = rngP() * cardH;
      const pw = 1 + rngP() * 2.4;
      const ph = 0.8 + rngP() * 1.4;
      pc.fillRect(px, py, pw, ph);
    }
    pc.strokeStyle = "rgba(155, 142, 120, 0.055)";
    pc.lineWidth = 0.7;
    for (let i = 0; i < 140; i++) {
      const x1 = rngP() * cardW;
      const y1 = rngP() * cardH;
      const len = 8 + rngP() * 26;
      const ang = (rngP() - 0.5) * 0.45;
      pc.beginPath();
      pc.moveTo(x1, y1);
      pc.lineTo(x1 + Math.cos(ang) * len, y1 + Math.sin(ang) * len);
      pc.stroke();
    }
    // Gentle paper edge shading
    const pv = pc.createRadialGradient(
      cardW * 0.44, cardH * 0.36, cardW * 0.14,
      cardW * 0.5, cardH * 0.5, cardW * 0.72
    );
    pv.addColorStop(0, "rgba(255, 253, 248, 0.28)");
    pv.addColorStop(0.75, "rgba(0, 0, 0, 0)");
    pv.addColorStop(1, "rgba(92, 80, 64, 0.13)");
    pc.fillStyle = pv;
    pc.fillRect(0, 0, cardW, cardH);

    // 2. Pre-rendered architectural dark studio cyclorama backdrop
    const studioBg = makeCanvas(W, Hh);
    const sc = studioBg.getContext("2d");
    const sbg = sc.createLinearGradient(0, 0, 0, Hh);
    sbg.addColorStop(0, "#050609");
    sbg.addColorStop(0.55, "#0a0c11");
    sbg.addColorStop(0.76, "#0d1016");
    sbg.addColorStop(0.77, "#11141c");
    sbg.addColorStop(1, "#050608");
    sc.fillStyle = sbg;
    sc.fillRect(0, 0, W, Hh);

    // Subtle soft studio overhead cone on the cyclorama wall
    const wallGlow = sc.createRadialGradient(640, 120, 40, 640, 260, 680);
    wallGlow.addColorStop(0, "rgba(180, 195, 220, 0.06)");
    wallGlow.addColorStop(0.55, "rgba(120, 138, 165, 0.025)");
    wallGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    sc.fillStyle = wallGlow;
    sc.fillRect(0, 0, W, 554);

    // Whisper-soft studio tabletop horizon edge at y = 550
    const hor = sc.createLinearGradient(0, 546, 0, 560);
    hor.addColorStop(0, "rgba(255, 255, 255, 0)");
    hor.addColorStop(0.35, "rgba(210, 222, 242, 0.045)");
    hor.addColorStop(1, "rgba(0, 0, 0, 0)");
    sc.fillStyle = hor;
    sc.fillRect(0, 546, W, 14);

    // 3. Deterministic 35mm fine film grain tiles (4 frames cycled cleanly by frame index)
    const grainTiles = [];
    for (let f = 0; f < 4; f++) {
      const gt = makeCanvas(256, 256);
      const gc = gt.getContext("2d");
      const rngG = makeRng(7701 + f * 997);
      for (let i = 0; i < 3600; i++) {
        const x = (rngG() * 256) | 0;
        const y = (rngG() * 256) | 0;
        const bright = rngG() > 0.5;
        const a = 0.02 + rngG() * 0.045;
        gc.fillStyle = bright
          ? "rgba(255, 248, 232, " + a.toFixed(3) + ")"
          : "rgba(10, 14, 22, " + (a * 1.15).toFixed(3) + ")";
        gc.fillRect(x, y, 1.5, 1.5);
      }
      grainTiles.push(gt);
    }

    cache = {
      maskCanvas,
      maskCtx,
      cardW,
      cardH,
      cardCanvas,
      cardCtx,
      reflH,
      reflCanvas,
      reflCtx,
      spliceW,
      spliceH,
      spliceCanvas,
      spliceCtx,
      paperTex,
      studioBg,
      grainTiles
    };
    return cache;
  }

  // ── Optical Grading & Film Grain Overlays ─────────────────────────────────
  function drawWarmKeyVignette(c, intensity) {
    c.save();
    // Subtle warm optical glow from upper-right key light
    c.globalCompositeOperation = "screen";
    const key = c.createRadialGradient(930, 145, 30, 820, 260, 680);
    key.addColorStop(0, "rgba(255, 206, 142, " + (0.14 * intensity).toFixed(3) + ")");
    key.addColorStop(0.52, "rgba(255, 178, 102, " + (0.055 * intensity).toFixed(3) + ")");
    key.addColorStop(1, "rgba(0, 0, 0, 0)");
    c.fillStyle = key;
    c.fillRect(0, 0, W, Hh);

    // Deep cinema edge falloff (keeps face luminous & crisp)
    c.globalCompositeOperation = "multiply";
    const vig = c.createRadialGradient(640, 285, 260, 640, 355, 810);
    vig.addColorStop(0, "rgba(255, 255, 255, 1)");
    vig.addColorStop(0.68, "rgba(235, 232, 228, 1)");
    vig.addColorStop(1, "rgba(" +
      Math.round(lerp(255, 148, intensity)) + "," +
      Math.round(lerp(255, 158, intensity)) + "," +
      Math.round(lerp(255, 175, intensity)) + ", 1)");
    c.fillStyle = vig;
    c.fillRect(0, 0, W, Hh);
    c.restore();
  }

  function heroRoom(c,letters=1){
    c.save();
    const bg=c.createLinearGradient(0,0,1180,400);
    bg.addColorStop(0,'#091e24');bg.addColorStop(.5,'#141821');bg.addColorStop(1,'#1f1011');
    c.fillStyle=bg;c.fillRect(0,0,1280,720);
    c.font='1000 365px "PingFang SC","Heiti SC",sans-serif';
    c.textBaseline='middle';c.textAlign='center';
    c.fillStyle='#f5e5cb';
    c.save();
    c.globalAlpha=letters;c.lineJoin='round';c.strokeStyle='#f5e5cb';c.lineWidth=12;
    for(const [word,x] of [['大',225],['片',1055]]) { c.fillText(word,x,286);c.strokeText(word,x,286); }
    c.restore();
    const backlight=c.createRadialGradient(858,215,0,858,215,540);
    backlight.addColorStop(0,'#fff9ea');backlight.addColorStop(.18,'#f9b466ba');backlight.addColorStop(1,'#cc662400');
    c.globalCompositeOperation='screen';c.fillStyle=backlight;c.fillRect(0,0,1280,720);c.restore();
  }

  function drawCinemaBlockbusterGrade(c, intensity, time) {
    const ch = ensureCache();
    c.save();

    // Rich warm-gold side key on face & wide-open hands
    c.globalCompositeOperation = "screen";
    const warm = c.createRadialGradient(840, 195, 25, 720, 290, 690);
    warm.addColorStop(0, "rgba(255, 204, 128, " + (0.21 * intensity).toFixed(3) + ")");
    warm.addColorStop(0.45, "rgba(248, 166, 86, " + (0.095 * intensity).toFixed(3) + ")");
    warm.addColorStop(1, "rgba(0, 0, 0, 0)");
    c.fillStyle = warm;
    c.fillRect(0, 0, W, Hh);

    // Subtle cool teal optical fill along left edge
    const cool = c.createRadialGradient(130, 410, 20, 180, 400, 480);
    cool.addColorStop(0, "rgba(62, 148, 176, " + (0.12 * intensity).toFixed(3) + ")");
    cool.addColorStop(1, "rgba(0, 0, 0, 0)");
    c.fillStyle = cool;
    c.fillRect(0, 0, W, Hh);

    // Deep cinema shadow vignette (teal-obsidian edges, luminous center)
    c.globalCompositeOperation = "multiply";
    const vig = c.createRadialGradient(640, 300, 240, 640, 360, 820);
    vig.addColorStop(0, "rgba(255, 252, 246, 1)");
    vig.addColorStop(0.62, "rgba(232, 232, 236, 1)");
    vig.addColorStop(1, "rgba(" +
      Math.round(lerp(255, 110, intensity)) + "," +
      Math.round(lerp(255, 134, intensity)) + "," +
      Math.round(lerp(255, 152, intensity)) + ", 1)");
    c.fillStyle = vig;
    c.fillRect(0, 0, W, Hh);

    // Fine deterministic 35mm film grain
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 0.42 * intensity;
    const tile = ch.grainTiles[Math.floor(time * 25) & 3];
    for (let gx = 0; gx < W; gx += 256) {
      for (let gy = 0; gy < Hh; gy += 256) {
        c.drawImage(tile, gx, gy);
      }
    }

    c.restore();
  }

  function drawColdFlatOverlay(c, intensity) {
    c.save();
    c.globalCompositeOperation = "multiply";
    c.fillStyle = "rgba(216, 224, 236, " + (0.28 * intensity).toFixed(3) + ")";
    c.fillRect(0, 0, W, Hh);
    c.restore();
  }

  // ── Giant Bold Cutout Text Through Obsidian Stencil Wall ──────────────────
  // Renders live video cleanly onto `c` first, then punches bold typography
  // windows through an obsidian studio wall on `maskCanvas` via destination-out.
  function drawStencilCutout(c, v, H, opts) {
    const ch = ensureCache();
    const mc = ch.maskCtx;

    // 1. Draw the single live shot cleanly on main canvas
    c.save();
    if(opts.shot.cut) heroRoom(c,1-opts.wallAlpha);
    H.shot(c, v, opts.shot);
    // Catch the edges of the lettering with soft light from the sides.
    const wash=c.createLinearGradient(0,0,1280,0);
    wash.addColorStop(0,"rgba(255,248,228,.84)");wash.addColorStop(.28,"rgba(255,248,226,.36)");
    wash.addColorStop(.45,"rgba(255,255,255,.07)");wash.addColorStop(.55,"rgba(255,255,255,.07)");
    wash.addColorStop(.72,"rgba(255,248,226,.36)");wash.addColorStop(1,"rgba(255,248,226,.84)");
    c.globalAlpha=opts.wallAlpha??1;
    c.fillStyle=wash;c.fillRect(0,0,W,Hh);c.globalAlpha=1;
    if (opts.grade) opts.grade(c);
    c.restore();

    const wallAlpha = opts.wallAlpha == null ? 1 : clamp(opts.wallAlpha, 0, 1);
    if (wallAlpha <= 0.002) return;

    const text = opts.text;
    const chars = Array.from(text);
    const fontSize = opts.fontSize || 310;
    const targetW = opts.targetW || 1040;
    const centerY = opts.centerY == null ? 314 : opts.centerY;
    const zoom = opts.zoom == null ? 1 : opts.zoom;
    const pivotX = opts.pivotX == null ? 640 : opts.pivotX;
    const pivotY = opts.pivotY == null ? centerY : opts.pivotY;
    const strokeExpand = opts.strokeExpand == null ? 0.05 : opts.strokeExpand;
    const edgeColor = opts.edgeColor || "rgba(255, 228, 190, 0.22)";

    // 2. Build the obsidian wall with carved transparent letter windows
    mc.save();
    mc.setTransform(1, 0, 0, 1, 0, 0);
    mc.clearRect(0, 0, W, Hh);
    mc.globalCompositeOperation = "source-over";
    mc.globalAlpha = 1;
    mc.filter = "none";

    // Rich obsidian matte wall (deep black with whisper of sculptural studio depth)
    const bg = mc.createRadialGradient(640, centerY, 90, 640, centerY, 820);
    bg.addColorStop(0, opts.wallCenter || "#08090d");
    bg.addColorStop(1, "#030406");
    mc.fillStyle = bg;
    mc.fillRect(0, 0, W, Hh);

    mc.translate(pivotX, pivotY);
    mc.scale(zoom, zoom);
    mc.translate(-pivotX, -pivotY);

    mc.font = "900 " + fontSize + "px 'Heiti SC', 'PingFang SC', 'Arial Black', sans-serif";
    mc.textAlign = "center";
    mc.textBaseline = "middle";
    mc.lineJoin = "round";
    mc.miterLimit = 2;

    // Distribute characters cleanly across targetW
    const widths = chars.map(function (chStr) {
      return Math.max(fontSize * 0.88, mc.measureText(chStr).width);
    });
    const sumW = widths.reduce(function (a, b) { return a + b; }, 0);
    let gap = chars.length > 1 ? (targetW - sumW) / (chars.length - 1) : 0;
    gap = clamp(gap, -fontSize * 0.045, fontSize * 0.14);
    const actualSpan = sumW + gap * (chars.length - 1);
    const positions = [];
    let curX = 640 - actualSpan * 0.5;
    for (let i = 0; i < chars.length; i++) {
      positions.push(curX + widths[i] * 0.5);
      curX += widths[i] + gap;
    }

    // Punch transparent glyph windows through the black wall
    mc.globalCompositeOperation = "destination-out";
    mc.fillStyle = "#ffffff";
    mc.strokeStyle = "#ffffff";
    mc.lineWidth = fontSize * strokeExpand;
    for (let i = 0; i < chars.length; i++) {
      mc.strokeText(chars[i], positions[i], centerY);
      mc.fillText(chars[i], positions[i], centerY);
    }

    // Razor-thin specular chamfer strictly on the black wall rim (never touches live face!)
    if (opts.edgeColor !== "none") {
      mc.globalCompositeOperation = "source-atop";
      mc.strokeStyle = edgeColor;
      mc.lineWidth = fontSize * strokeExpand + 3.4;
      for (let i = 0; i < chars.length; i++) {
        mc.strokeText(chars[i], positions[i], centerY);
      }
    }

    mc.restore();

    // 3. Composite the obsidian stencil wall over the live shot
    c.save();
    c.globalAlpha = wallAlpha;
    c.drawImage(ch.maskCanvas, 0, 0, W, Hh);
    c.restore();
  }

  // ── Dark Studio Stage Backdrop + Behind-Speaker Rim Light ──────────────────
  function drawStudioStage(c, rimOpts) {
    const ch = ensureCache();
    c.save();
    c.drawImage(ch.studioBg, 0, 0, W, Hh);

    if (rimOpts) {
      const rx = rimOpts.x == null ? 320 : rimOpts.x;
      const ry = rimOpts.y == null ? 310 : rimOpts.y;
      const rr1 = rimOpts.r == null ? 430 : rimOpts.r;
      const rg = c.createRadialGradient(rx, ry, 25, rx, ry, rr1);
      rg.addColorStop(0, rimOpts.inner);
      rg.addColorStop(0.5, rimOpts.mid);
      rg.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = rg;
      c.fillRect(0, 0, W, Hh);
    }
    c.restore();
  }

  // ── Right-Side Architectural Headline (Above Card / Screen) ───────────────
  function drawRightTitle(c, x, y, text, opts) {
    const alpha = opts.alpha == null ? 1 : clamp(opts.alpha, 0, 1);
    if (alpha <= 0.002) return;

    const slideY = opts.slideY || 0;
    const size = Math.min(86,(opts.size || 52)*1.58);
    const color = opts.color || "#f3efe7";
    const accent = opts.accent || null;

    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y + slideY);

    if (accent) {
      c.fillStyle = accent;
      rr(c, -18, -size * 0.44, 5, size * 0.84, 2.5);
      c.fill();
    }

    c.font = "800 " + size + "px 'Heiti SC', 'PingFang SC', sans-serif";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillStyle = color;
    c.fillText(text, 0, 0);

    // Subtle thin architectural underline below the headline
    if (opts.ruleColor) {
      const tw = c.measureText(text).width;
      const ruleW = Math.min(opts.ruleMax || 260, tw * (opts.ruleScale || 1));
      c.fillStyle = opts.ruleColor;
      c.fillRect(0, size * 0.62, ruleW, 2);
    }

    c.restore();
  }

  // ── Tilted Physical Card / Panel Renderer with Realistic Floor Reflection ─
  function drawTiltedCard(c, srcCanvas, cw, ch, opts) {
    const alpha = opts.alpha == null ? 1 : clamp(opts.alpha, 0, 1);
    if (alpha <= 0.002) return;

    const cacheObj = ensureCache();
    const rc = cacheObj.reflCtx;
    const reflH = cacheObj.reflH;

    const cx = opts.cx;
    const cy = opts.cy;
    const sx = opts.scaleX == null ? 1 : opts.scaleX;
    const sy = opts.scaleY == null ? 1 : opts.scaleY;
    const tilt = opts.tilt == null ? 0.018 : opts.tilt;
    const radius = opts.radius == null ? 10 : opts.radius;
    const reflStrength = opts.reflStrength == null ? 0.13 : opts.reflStrength;

    // 1. Soft studio floor contact shadow & subtle ambient table bounce
    c.save();
    c.globalAlpha = alpha;
    const shY = cy + ch * sy * 0.5 + 14;
    const sh = c.createRadialGradient(cx, shY, 10, cx, shY, cw * sx * 0.56);
    sh.addColorStop(0, "rgba(0, 0, 0, 0.62)");
    sh.addColorStop(0.65, "rgba(0, 0, 0, 0.22)");
    sh.addColorStop(1, "rgba(0, 0, 0, 0)");
    c.fillStyle = sh;
    c.beginPath();
    c.ellipse(cx, shY, cw * sx * 0.52, 22, -tilt, 0, Math.PI * 2);
    c.fill();

    if (opts.floorBounce) {
      const fb = c.createRadialGradient(cx, shY + 12, 10, cx, shY + 12, cw * sx * 0.45);
      fb.addColorStop(0, opts.floorBounce);
      fb.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = fb;
      c.beginPath();
      c.ellipse(cx, shY + 12, cw * sx * 0.45, 24, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();

    // 2. Faint glossy studio-floor reflection (strictly fades out before y = 608)
    if (reflStrength > 0.005) {
      rc.save();
      rc.setTransform(1, 0, 0, 1, 0, 0);
      rc.clearRect(0, 0, cacheObj.cardW, reflH);
      rc.globalCompositeOperation = "source-over";
      rc.translate(0, reflH);
      rc.scale(1, -1);
      rc.drawImage(srcCanvas, 0, ch - reflH, cw, reflH, 0, 0, cw, reflH);

      rc.setTransform(1, 0, 0, 1, 0, 0);
      rc.globalCompositeOperation = "destination-in";
      const rg = rc.createLinearGradient(0, 0, 0, reflH * 0.82);
      rg.addColorStop(0, "rgba(255, 255, 255, " + reflStrength.toFixed(3) + ")");
      rg.addColorStop(0.5, "rgba(255, 255, 255, " + (reflStrength * 0.32).toFixed(3) + ")");
      rg.addColorStop(1, "rgba(255, 255, 255, 0)");
      rc.fillStyle = rg;
      rc.fillRect(0, 0, cw, reflH);
      rc.restore();

      c.save();
      // Hard clip reflection safely above the subtitle zone (y = 630..696)
      c.beginPath();
      c.rect(0, 0, W, 610);
      c.clip();
      c.globalAlpha = alpha;
      const topReflY = cy + ch * sy * 0.5 + 4;
      c.translate(cx, topReflY);
      c.transform(sx, -tilt, 0.055, sy * 0.62, 0, 0);
      c.drawImage(cacheObj.reflCanvas, 0, 0, cw, reflH, -cw * 0.5, 0, cw, reflH);
      c.restore();
    }

    // 3. Card body with crisp 3D thickness edge and subtle perspective tilt
    c.save();
    c.globalAlpha = alpha;
    c.translate(cx, cy);
    c.transform(sx, -tilt, 0.007, sy, 0, 0);

    // 3D physical thickness rim on right and bottom
    c.fillStyle = opts.edgeDepthColor || "rgba(138, 128, 112, 0.55)";
    rr(c, -cw * 0.5 + 4, -ch * 0.5 + 3.5, cw, ch, radius);
    c.fill();

    // Main card surface
    c.drawImage(srcCanvas, 0, 0, cw, ch, -cw * 0.5, -ch * 0.5, cw, ch);

    // Soft directional studio light sheen across the surface
    if (opts.sheen) {
      rr(c, -cw * 0.5, -ch * 0.5, cw, ch, radius);
      c.clip();
      const sg = c.createLinearGradient(-cw * 0.5, -ch * 0.5, cw * 0.5, ch * 0.5);
      sg.addColorStop(0, opts.sheen);
      sg.addColorStop(0.45, "rgba(255, 255, 255, 0)");
      sg.addColorStop(1, "rgba(0, 0, 0, 0.09)");
      c.fillStyle = sg;
      c.fillRect(-cw * 0.5, -ch * 0.5, cw, ch);
    }

    c.restore();
  }

  // ── Prop 1 (4.346 - 5.20): Tactile Film-Splice Block 「剪」 ────────────────
  function drawSpliceBlock(c, time) {
    const ch = ensureCache();
    const sc = ch.spliceCtx;
    const sw = ch.spliceW;
    const sh = ch.spliceH;

    const pCut = easeOutQuart(invLerp(4.346, 4.535, time));
    const pBlade = easeOutCubic(invLerp(4.346, 4.465, time));
    const pIn = easeOutCubic(invLerp(4.33, 4.42, time));
    if (pIn <= 0.001) return;

    // Render crisp dark slate + sculptural 「剪」 onto offscreen canvas
    sc.save();
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.clearRect(0, 0, sw, sh);

    const cardX = 34;
    const cardY = 24;
    const cw = sw - 68;
    const chh = sh - 48;

    rr(sc, cardX, cardY, cw, chh, 12);
    const bg = sc.createLinearGradient(cardX, cardY, cardX + cw, cardY + chh);
    bg.addColorStop(0, "#1c1f27");
    bg.addColorStop(0.5, "#12141a");
    bg.addColorStop(1, "#0b0d12");
    sc.fillStyle = bg;
    sc.fill();

    // Fine machined slate inner framing lines
    sc.strokeStyle = "rgba(246, 224, 190, 0.16)";
    sc.lineWidth = 1.5;
    rr(sc, cardX + 1, cardY + 1, cw - 2, chh - 2, 11);
    sc.stroke();

    // Subtle vertical film-sprocket ticks along left & right edges (pure geometric craft, no text)
    sc.fillStyle = "rgba(255, 255, 255, 0.075)";
    for (let sy = cardY + 26; sy < cardY + chh - 26; sy += 34) {
      rr(sc, cardX + 14, sy, 10, 16, 2);
      sc.fill();
      rr(sc, cardX + cw - 24, sy, 10, 16, 2);
      sc.fill();
    }

    // Sculptural single bold character 「剪」
    sc.font = "900 184px 'Heiti SC', 'PingFang SC', sans-serif";
    sc.textAlign = "center";
    sc.textBaseline = "middle";
    const tg = sc.createLinearGradient(0, cardY + 50, 0, cardY + chh - 40);
    tg.addColorStop(0, "#faf6ee");
    tg.addColorStop(1, "#d8cfbe");
    sc.fillStyle = tg;
    sc.fillText("剪", sw * 0.5, sh * 0.5 + 4);
    sc.restore();

    // Composite onto main canvas split cleanly into Left and Right halves!
    const destX = 815;
    const destY = 175;
    const midX = sw * 0.5;

    const leftDx = -6 * pCut;
    const leftDy = -5 * pCut;
    const rightDx = 7 * pCut;
    const rightDy = 18 * pCut;

    c.save();
    c.globalAlpha = pIn;

    // Soft studio drop shadow behind split block
    c.fillStyle = "rgba(0, 0, 0, 0.42)";
    rr(c, destX + 42 + leftDx, destY + 34 + leftDy, midX - 34, sh - 48, 12);
    c.fill();
    rr(c, destX + midX + rightDx + 6, destY + 34 + rightDy, midX - 34, sh - 48, 12);
    c.fill();

    // Left half
    c.drawImage(ch.spliceCanvas, 0, 0, midX, sh, destX + leftDx, destY + leftDy, midX, sh);

    // Right half (cleanly dropped along the cut!)
    c.drawImage(
      ch.spliceCanvas,
      midX, 0, sw - midX, sh,
      destX + midX + rightDx, destY + rightDy, sw - midX, sh
    );

    // Razor-sharp warm-amber vertical editorial cut blade
    const bladeX = destX + midX + 0.5;
    const bladeTop = destY - 12;
    const bladeLen = (sh + 34) * pBlade;

    const bladeGlow = c.createLinearGradient(bladeX - 18, 0, bladeX + 18, 0);
    bladeGlow.addColorStop(0, "rgba(246, 178, 86, 0)");
    bladeGlow.addColorStop(0.5, "rgba(246, 186, 98, 0.34)");
    bladeGlow.addColorStop(1, "rgba(246, 178, 86, 0)");
    c.fillStyle = bladeGlow;
    c.fillRect(bladeX - 18, bladeTop, 36, bladeLen);

    const bladeCore = c.createLinearGradient(0, bladeTop, 0, bladeTop + bladeLen);
    bladeCore.addColorStop(0, "rgba(255, 226, 168, 0.15)");
    bladeCore.addColorStop(0.15, "#f7c26d");
    bladeCore.addColorStop(0.85, "#f7c26d");
    bladeCore.addColorStop(1, "rgba(255, 226, 168, 0.2)");
    c.fillStyle = bladeCore;
    c.fillRect(bladeX - 1.5, bladeTop, 3, bladeLen);

    c.restore();
  }

  // ── Prop 2 (6.32 - 8.80): Physical Off-White Cotton Manuscript Paper ──────
  function renderManuscriptCard(time) {
    const ch = ensureCache();
    const cc = ch.cardCtx;
    const cw = 544;
    const chh = 326;

    cc.save();
    cc.setTransform(1, 0, 0, 1, 0, 0);
    cc.clearRect(0, 0, ch.cardW, ch.cardH);

    rr(cc, 0, 0, cw, chh, 10);
    cc.clip();

    // Warm cotton paper base
    cc.drawImage(ch.paperTex, 0, 0, cw, chh);

    // Subtle printed manuscript margin border & vertical binder rule
    cc.strokeStyle = "rgba(118, 108, 92, 0.16)";
    cc.lineWidth = 1;
    cc.strokeRect(22, 22, cw - 44, chh - 44);
    cc.beginPath();
    cc.moveTo(64, 22);
    cc.lineTo(64, chh - 22);
    cc.stroke();

    // Subtle folded corner crease at top-right
    cc.fillStyle = "rgba(128, 114, 92, 0.12)";
    cc.beginPath();
    cc.moveTo(cw - 44, 0);
    cc.lineTo(cw, 44);
    cc.lineTo(cw - 44, 44);
    cc.closePath();
    cc.fill();
    cc.fillStyle = "rgba(255, 253, 248, 0.72)";
    cc.beginPath();
    cc.moveTo(cw - 44, 0);
    cc.lineTo(cw, 44);
    cc.lineTo(cw - 38, 38);
    cc.closePath();
    cc.fill();

    // Only the words already spoken are printed on this sheet.
    const lines=['你有没有这种感觉？','明明拍的时候很认真','结果一剪出来','还是像干巴巴地念稿'];
    cc.textAlign='left';cc.textBaseline='middle';
    cc.font='600 43px "Songti SC", "STSong", serif';
    const focus=time<6.644?0:time<6.874?1:time<7.338?2:3;
    lines.forEach((line,i)=>{
      const y=68+i*64;
      if(i===focus && time<7.8){
        cc.fillStyle='#fbd67d';cc.fillRect(80,y-24,cc.measureText(line).width+14,51);
      }
      cc.fillStyle='#211f1d';cc.fillText(line,87,y+1);
      cc.fillStyle='rgba(88,74,50,.24)';cc.fillRect(79,y+30,425,1);
    });

    // Decisive hand-brushed vermilion editorial cross-out 「✕」 at 7.800 & 8.038
    const s1 = easeOutQuart(invLerp(7.80, 7.97, time));
    const s2 = easeOutQuart(invLerp(8.038, 8.21, time));

    if (s1 > 0.001) {
      drawBrushSlash(cc, 96, 52, cw - 74, chh - 46, s1, "#c43828", 13);
    }
    if (s2 > 0.001) {
      drawBrushSlash(cc, cw - 84, 54, 106, chh - 48, s2, "#b83022", 12);
    }

    // Slight dim recoil once rejected (7.95..8.80)
    const dim = easeOutCubic(invLerp(7.92, 8.35, time));
    if (dim > 0.001) {
      cc.fillStyle = "rgba(14, 16, 22, " + (0.24 * dim).toFixed(3) + ")";
      cc.fillRect(0, 0, cw, chh);
    }

    cc.restore();
    return { canvas: ch.cardCanvas, w: cw, h: chh };
  }

  function drawBrushSlash(ctx, x1, y1, x2, y2, progress, color, width) {
    const ex = lerp(x1, x2, progress);
    const ey = lerp(y1, y2, progress);
    const mx = lerp(x1, ex, 0.5);
    const my = lerp(y1, ey, 0.5) - 10 * progress;

    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = color;

    // Main bold ink body
    ctx.globalAlpha = 0.88;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, ex, ey);
    ctx.stroke();

    // Subtle dry-brush outer bristle streak
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = width * 0.38;
    ctx.beginPath();
    ctx.moveTo(x1 + 3, y1 + 5);
    ctx.quadraticCurveTo(mx + 2, my + 4, ex - 2, ey + 5);
    ctx.stroke();

    ctx.restore();
  }

  // ── Prop 3 (8.80 - 11.24): Off-White Archival Raw-Footage Card ────────────
  function renderRawFootageCard(time, H, videoSource) {
    const ch = ensureCache();
    const cc = ch.cardCtx;
    const cw = 544;
    const chh = 326;

    cc.save();
    cc.setTransform(1, 0, 0, 1, 0, 0);
    cc.clearRect(0, 0, ch.cardW, ch.cardH);

    rr(cc, 0, 0, cw, chh, 10);
    cc.clip();

    // Warm archival cotton card stock
    cc.drawImage(ch.paperTex, 0, 0, cw, chh);

    // Gallery margin border
    cc.strokeStyle = "rgba(122, 114, 100, 0.22)";
    cc.lineWidth = 1.2;
    rr(cc, 16, 16, cw - 32, chh - 32, 6);
    cc.stroke();

    // Upper frame: Plain, flat, ungraded raw-camera frame (abstract room tones, NO duplicate person!)
    const fx = 34;
    const fy = 32;
    const fw = cw - 68;
    const fh = 152;
    cc.save();
    rr(cc, fx, fy, fw, fh, 5);
    cc.clip();

    // A live crop of the actual desk and microphone stand, kept clear of the presenter.
    const roomY=702+16*invLerp(8.8,11.72,time);
    cc.drawImage(videoSource,1235,roomY,430,430*fh/fw,fx,fy,fw,fh);

    // Subtle inner frame edge
    cc.strokeStyle = "rgba(92, 96, 104, 0.28)";
    cc.lineWidth = 1.2;
    rr(cc, fx + 0.5, fy + 0.5, fw - 1, fh - 1, 5);
    cc.stroke();
    cc.restore();

    // Lower section: One single continuous, uncut, flat raw clip track + live H.voice graphite wave
    const tx = 34;
    const ty = 204;
    const tw = cw - 68;
    const th = 86;

    // Quiet paper track bed
    cc.fillStyle = "rgba(112, 106, 96, 0.10)";
    rr(cc, tx, ty, tw, th, 6);
    cc.fill();

    // Single unbroken monotonous raw-video strip (zero cuts!)
    cc.fillStyle = "#c7c4bc";
    rr(cc, tx + 8, ty + 10, tw - 16, 26, 4);
    cc.fill();
    cc.strokeStyle = "rgba(94, 90, 82, 0.28)";
    cc.lineWidth = 1;
    rr(cc, tx + 8.5, ty + 10.5, tw - 17, 25, 4);
    cc.stroke();

    // Plain uncut audio bar with real live H.voice waveform in quiet graphite
    const waveX = tx + 10;
    const waveY = ty + 46;
    const waveW = tw - 20;
    const waveH = 30;
    cc.fillStyle = "rgba(92, 88, 82, 0.08)";
    rr(cc, waveX, waveY, waveW, waveH, 3);
    cc.fill();

    const barCount = 74;
    const step = waveW / barCount;
    const spanSec = 2.6;
    const startSec = 8.75;
    for (let i = 0; i < barCount; i++) {
      const sampleSec = startSec + (i / barCount) * spanSec;
      const amp = voiceAt(H, sampleSec);
      const bh = 3 + amp * (waveH - 8);
      const bx = waveX + i * step + 1.5;
      const by = waveY + (waveH - bh) * 0.5;
      cc.fillStyle = sampleSec <= time
        ? "rgba(68, 70, 74, 0.72)"
        : "rgba(104, 102, 98, 0.36)";
      cc.fillRect(bx, by, Math.max(2, step - 2.6), bh);
    }

    // Quiet unadorned grey playhead moving evenly across the single uncut track
    const playP = invLerp(8.80, 11.24, time);
    const px = tx + 10 + playP * (tw - 20);
    cc.fillStyle = "rgba(64, 68, 74, 0.78)";
    cc.fillRect(px - 1, ty + 4, 2, th - 8);
    cc.beginPath();
    cc.moveTo(px - 5, ty + 3);
    cc.lineTo(px + 5, ty + 3);
    cc.lineTo(px, ty + 9);
    cc.closePath();
    cc.fill();

    cc.restore();
    return { canvas: ch.cardCanvas, w: cw, h: chh };
  }

  // ── Prop 4 (12.72 - 14.80): Dark Cinema Editing Workspace Panel ───────────
  function renderDarkEditorPanel(time, hits, H, videoSource) {
    const ch = ensureCache();
    const cc = ch.cardCtx;
    const cw = 576;
    const chh = 332;

    cc.save();
    cc.setTransform(1, 0, 0, 1, 0, 0);
    cc.clearRect(0, 0, ch.cardW, ch.cardH);

    rr(cc, 0, 0, cw, chh, 14);
    cc.clip();

    // Brushed obsidian-slate chassis
    const bg = cc.createLinearGradient(0, 0, cw, chh);
    bg.addColorStop(0, "#151923");
    bg.addColorStop(0.55, "#0d1017");
    bg.addColorStop(1, "#080a0f");
    cc.fillStyle = bg;
    cc.fillRect(0, 0, cw, chh);

    // Subtle glass-bezel top rim light
    const rim = cc.createLinearGradient(0, 0, cw, 0);
    rim.addColorStop(0, "rgba(246, 200, 124, 0.12)");
    rim.addColorStop(0.45, "rgba(255, 224, 168, 0.34)");
    rim.addColorStop(1, "rgba(116, 176, 206, 0.18)");
    cc.strokeStyle = rim;
    cc.lineWidth = 1.6;
    rr(cc, 1, 1, cw - 2, chh - 2, 13);
    cc.stroke();

    // ── Upper Half: Live Color-Grading Light Stage Wipe (Flat Raw -> Cinema Gold/Teal) ──
    const mx = 22;
    const my = 20;
    const mw = cw - 44;
    const mh = 148;
    const wipeU = easeInOutCubic(invLerp(13.02, 13.86, time));
    const wipeX = mx + lerp(mw * 0.84, mw * 0.22, wipeU);

    cc.save();
    rr(cc, mx, my, mw, mh, 8);
    cc.clip();

    // Left (Before): Flat grey raw room lighting
    const roomY=702+14*invLerp(12.72,14.8,time);
    cc.drawImage(videoSource,1235,roomY,430,430*mh/mw,mx,my,mw,mh);

    // Right (After): Rich cinema amber-key & deep teal-shadow architectural light stage
    cc.save();
    cc.beginPath();
    cc.rect(wipeX, my, mx + mw - wipeX, mh);
    cc.clip();

    cc.filter='contrast(1.23) saturate(1.18) brightness(0.94)';
    cc.drawImage(videoSource,1235,roomY,430,430*mh/mw,mx,my,mw,mh);
    cc.filter='none';

    // Dramatic warm golden cinema key beam sweeping across the stage
    const keyBeam = cc.createRadialGradient(
      mx + mw * 0.72, my + 24, 12,
      mx + mw * 0.68, my + 62, 270
    );
    keyBeam.addColorStop(0, "rgba(255, 206, 126, 0.78)");
    keyBeam.addColorStop(0.38, "rgba(236, 152, 74, 0.32)");
    keyBeam.addColorStop(0.75, "rgba(116, 72, 42, 0.08)");
    keyBeam.addColorStop(1, "rgba(0, 0, 0, 0)");
    cc.fillStyle = keyBeam;
    cc.fillRect(mx, my, mw, mh);

    // Cinema teal secondary backlight edge
    const tealFill = cc.createRadialGradient(
      mx + mw * 0.25, my + mh * 0.85, 10,
      mx + mw * 0.28, my + mh * 0.75, 210
    );
    tealFill.addColorStop(0, "rgba(62, 168, 196, 0.42)");
    tealFill.addColorStop(1, "rgba(0, 0, 0, 0)");
    cc.fillStyle = tealFill;
    cc.fillRect(mx, my, mw, mh);

    cc.restore();

    // Crisp warm-gold vertical grading-wipe divider
    const wg = cc.createLinearGradient(wipeX - 10, 0, wipeX + 10, 0);
    wg.addColorStop(0, "rgba(246, 192, 108, 0)");
    wg.addColorStop(0.5, "rgba(246, 192, 108, 0.32)");
    wg.addColorStop(1, "rgba(246, 192, 108, 0)");
    cc.fillStyle = wg;
    cc.fillRect(wipeX - 10, my, 20, mh);
    cc.fillStyle = "#f5c16c";
    cc.fillRect(wipeX - 1, my, 2, mh);

    // Subtle monitor inner border
    cc.strokeStyle = "rgba(255, 255, 255, 0.11)";
    cc.lineWidth = 1;
    rr(cc, mx + 0.5, my + 0.5, mw - 1, mh - 1, 8);
    cc.stroke();
    cc.restore();

    // ── Lower Half: Multi-Track Cinema Editing Timeline ────────────────────
    const tx = 22;
    const ty = 184;
    const tw = cw - 44;
    const th = 128;

    cc.fillStyle = "#0a0d13";
    rr(cc, tx, ty, tw, th, 8);
    cc.fill();
    cc.strokeStyle = "rgba(255, 255, 255, 0.065)";
    cc.lineWidth = 1;
    rr(cc, tx + 0.5, ty + 0.5, tw - 1, th - 1, 8);
    cc.stroke();

    const tlIn = tx + 10;
    const tlW = tw - 20;
    const glowBoost = easeOutCubic(invLerp(14.24, 14.44, time));

    // Lane rails
    cc.fillStyle = "rgba(255, 255, 255, 0.025)";
    rr(cc, tlIn, ty + 10, tlW, 34, 4);
    cc.fill();
    rr(cc, tlIn, ty + 52, tlW, 36, 4);
    cc.fill();
    rr(cc, tlIn, ty + 96, tlW, 22, 4);
    cc.fill();

    // Playhead progress across timeline during 12.72..14.80 (mapped cleanly across 0.12..0.92)
    const playP = lerp(0.10, 0.92, invLerp(12.72, 14.799, time));
    const playX = tlIn + playP * tlW;

    // Lane 1: Sculpted edited video clip blocks with real rhythmic cut proportions
    const clips = [
      { a: 0.00, b: 0.14, c0: "#243747", c1: "#192632", hi: "#4e819e" },
      { a: 0.148, b: 0.28, c0: "#392b1e", c1: "#261d14", hi: "#c78b46" },
      { a: 0.288, b: 0.43, c0: "#203341", c1: "#15232e", hi: "#4f8ca8" },
      { a: 0.438, b: 0.59, c0: "#583d20", c1: "#3b2814", hi: "#e8a956" },
      { a: 0.598, b: 0.78, c0: "#7a5324", c1: "#4e3416", hi: "#f6c16c" },
      { a: 0.788, b: 1.00, c0: "#24434f", c1: "#162c35", hi: "#6ec0d6" }
    ];

    for (let i = 0; i < clips.length; i++) {
      const cl = clips[i];
      const bx = tlIn + cl.a * tlW;
      const bw = (cl.b - cl.a) * tlW;
      const active = playP >= cl.a && playP <= cl.b;
      const cg = cc.createLinearGradient(bx, ty + 12, bx, ty + 42);
      cg.addColorStop(0, cl.c0);
      cg.addColorStop(1, cl.c1);
      cc.fillStyle = cg;
      rr(cc, bx, ty + 12, bw, 30, 4);
      cc.fill();

      // Top cinema highlight edge on each edited clip
      cc.fillStyle = cl.hi;
      cc.globalAlpha = active ? 0.95 : (0.48 + 0.24 * glowBoost);
      rr(cc, bx + 2, ty + 12, bw - 4, 3, 1.5);
      cc.fill();
      cc.globalAlpha = 1;
    }

    // Lane 2: Real live H.voice audio waveform in warm ivory & gold
    const barCount = 86;
    const step = tlW / barCount;
    const winStart = 12.60;
    const winDur = 2.25;
    for (let i = 0; i < barCount; i++) {
      const frac = i / barCount;
      const sSec = winStart + frac * winDur;
      const amp = voiceAt(H, sSec);
      const bh = 4 + amp * 26;
      const bx = tlIn + i * step + 1.2;
      const by = ty + 70 - bh * 0.5;
      const passed = bx <= playX;
      cc.fillStyle = passed
        ? (glowBoost > 0.1 ? "rgba(248, 202, 126, 0.90)" : "rgba(242, 224, 192, 0.86)")
        : "rgba(130, 144, 166, 0.34)";
      rr(cc, bx, by, Math.max(2, step - 2.4), bh, 1);
      cc.fill();
    }

    // Lane 3: Real measured music beat markers from window.hits
    for (let i = 0; i < hits.length; i++) {
      const ht = hits[i];
      if (ht < 12.62 || ht > 14.78) continue;
      const hf = invLerp(12.62, 14.78, ht);
      const hx = tlIn + lerp(0.06, 0.96, hf) * tlW;
      const near = Math.abs(time - ht) < 0.085;
      const passed = time >= ht;

      cc.save();
      cc.translate(hx, ty + 107);
      cc.rotate(Math.PI * 0.25);
      const sz = near ? 4.4 : 3.0;
      cc.fillStyle = near
        ? "#ffe09c"
        : passed
          ? "rgba(244, 186, 98, 0.85)"
          : "rgba(154, 168, 188, 0.32)";
      cc.fillRect(-sz, -sz, sz * 2, sz * 2);
      cc.restore();
    }

    // Active luminous golden playhead
    const pg = cc.createLinearGradient(playX - 8, 0, playX + 8, 0);
    pg.addColorStop(0, "rgba(248, 194, 108, 0)");
    pg.addColorStop(0.5, "rgba(248, 194, 108, 0.28)");
    pg.addColorStop(1, "rgba(248, 194, 108, 0)");
    cc.fillStyle = pg;
    cc.fillRect(playX - 8, ty + 4, 16, th - 8);

    cc.fillStyle = "#f7c56e";
    cc.fillRect(playX - 1, ty + 6, 2, th - 12);
    cc.beginPath();
    cc.moveTo(playX - 5.5, ty + 4);
    cc.lineTo(playX + 5.5, ty + 4);
    cc.lineTo(playX, ty + 11);
    cc.closePath();
    cc.fill();

    cc.restore();
    return { canvas: ch.cardCanvas, w: cw, h: chh };
  }

  // ── Finale Title Lockup 「没那么玄学」 with Golden Editorial Splice Line ──
  function drawFinaleTitle(c, x, y, time) {
    const pIn = easeOutQuart(invLerp(13.92, 14.12, time));
    if (pIn <= 0.002) return;

    const pSlash = easeOutQuart(invLerp(14.26, 14.44, time));
    const slideY = (1 - pIn) * 16;
    const size = 56;

    c.save();
    c.globalAlpha = pIn;
    c.translate(x, y + slideY);

    // Warm cinema accent bar on left
    c.fillStyle = "#f4be6a";
    rr(c, -18, -size * 0.44, 5, size * 0.84, 2.5);
    c.fill();

    c.font = "800 " + size + "px 'Heiti SC', 'PingFang SC', sans-serif";
    c.textAlign = "left";
    c.textBaseline = "middle";

    const partA = "没那么";
    const partB = "玄学";
    const wA = c.measureText(partA).width;
    const wB = c.measureText(partB).width;

    // 「没那么」 in crisp luminous warm ivory
    c.fillStyle = "#f6f2e9";
    c.fillText(partA, 0, 0);

    // 「玄学」 in warm cinema gold, subtly sliced & settled at 14.260 callback to 「剪」
    const bx = wA + 4;
    const dimB = lerp(1, 0.72, pSlash);
    const shiftTopX = 3 * pSlash;
    const shiftBotX = -2 * pSlash;

    // Upper half of 「玄学」
    c.save();
    c.beginPath();
    c.rect(bx - 10, -size * 0.65, wB + 26, size * 0.66);
    c.clip();
    c.fillStyle = "rgba(246, 194, 108, " + dimB.toFixed(3) + ")";
    c.fillText(partB, bx + shiftTopX, 0);
    c.restore();

    // Lower half of 「玄学」
    c.save();
    c.beginPath();
    c.rect(bx - 10, 1, wB + 26, size * 0.65);
    c.clip();
    c.fillStyle = "rgba(246, 194, 108, " + dimB.toFixed(3) + ")";
    c.fillText(partB, bx + shiftBotX, 0);
    c.restore();

    // Sleek warm-amber editorial splice slash sweeping across 「玄学」 on beat 14.260
    if (pSlash > 0.002) {
      const sx1 = bx - 8;
      const slen = (wB + 20) * pSlash;
      const sg = c.createLinearGradient(sx1, 0, sx1 + slen, 0);
      sg.addColorStop(0, "rgba(255, 214, 142, 0.45)");
      sg.addColorStop(0.5, "#ffd589");
      sg.addColorStop(1, "#f4b254");
      c.fillStyle = sg;
      rr(c, sx1, -1.5, slen, 3.2, 1.6);
      c.fill();
    }

    // Refined thin baseline rule anchoring headline to the dark editing screen below
    const totalW = wA + wB + 6;
    const rg = c.createLinearGradient(0, 0, totalW, 0);
    rg.addColorStop(0, "rgba(246, 194, 108, 0.55)");
    rg.addColorStop(1, "rgba(246, 194, 108, 0.08)");
    c.fillStyle = rg;
    c.fillRect(0, size * 0.60, totalW * pIn, 2);

    c.restore();
  }

  // ── Register Film [1]: 《字里有戏》 ─────────────────────────────────────────
  window.films = window.films || {};
  window.films[1] = {
    name: "字里有戏",
    line: "你从黑底巨字里露面。说到「念稿」，右侧的台词纸被一笔划掉。",
    later: "真人留在左侧，右侧放大正在操作的窗口。一次操作做完，再切回全屏。",

    draw: function (c, v, t, b, H) {
      if (!v || !H) return;
      ensureCache();

      const time = clamp(Number(t) || 0, 0, 14.799);
      const hits = getHits(b);

      c.save();
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
      c.filter = "none";

      // =====================================================================
      // 句1 (0.00 - 1.92): 你有没有这种感觉？
      //   0.000 - 0.878: 真实近景开口对视
      //   0.878 - 1.576: 强拍切纯黑巨字镂空「这种感觉」透出眼镜与双眸
      //   1.576 - 1.880: 随强拍 1.576/1.798 穿字推入大特写
      // =====================================================================
      if (time < 0.878) {
        H.shot(c, v, {
          cx: 640,
          top: 52,
          height: 1220,
          cut: false,
          filter: "contrast(1.07) saturate(1.06) brightness(1.01)"
        });
        drawWarmKeyVignette(c, 0.52);
      } else if (time < 1.88) {
        const settle = easeOutQuart(invLerp(0.878, 0.99, time));
        const pushU = easeInOutCubic(invLerp(1.576, 1.88, time));
        const zoom = lerp(1.055, 1.0, settle) + Math.pow(pushU, 1.75) * 2.85;
        const wallAlpha = 1 - easeInOutCubic(invLerp(0.28, 0.92, pushU));

        const shotHeight = lerp(1820, 1280, pushU);
        const shotTop = lerp(46, 50, pushU);

        drawStencilCutout(c, v, H, {
          text: "这种感觉",
          fontSize: 266,
          targetW: 1036,
          centerY: 314,
          pivotX: 640,
          pivotY: 268,
          zoom: zoom,
          wallAlpha: wallAlpha,
          strokeExpand: 0.048,
          edgeColor: "rgba(255, 224, 180, 0.22)",
          shot: {
            cx: 640,
            top: shotTop,
            height: shotHeight,
            cut: false,
            filter: "contrast(1.14) saturate(1.10) brightness(1.04)"
          },
          grade: function (ctx) {
            drawWarmKeyVignette(ctx, lerp(0.45, 0.82, pushU));
          }
        });
      }

      // =====================================================================
      // 句2 (1.88 - 3.60): 明明拍的时候很认真
      //   1.880 - 2.720: 暖电影光大特写定镜，凸显认真拍摄感
      //   2.720 - 3.600: 强拍切三字巨型镂空「很认真」，中间「认」字宽笔画框住双眸
      // =====================================================================
      else if (time < 2.72) {
        H.shot(c, v, {
          cx: 640,
          top: 50,
          height: 1280,
          cut: false,
          filter: "contrast(1.11) saturate(1.11) brightness(1.02)"
        });
        drawWarmKeyVignette(c, 0.84);
      } else if (time < 3.60) {
        const settle = easeOutQuart(invLerp(2.72, 2.84, time));
        drawStencilCutout(c, v, H, {
          text: "很认真",
          fontSize: 332,
          targetW: 1024,
          centerY: 316,
          zoom: lerp(1.05, 1.0, settle),
          wallAlpha: 1,
          strokeExpand: 0.052,
          edgeColor: "rgba(255, 214, 152, 0.26)",
          shot: {
            cx: 640,
            top: 38,
            height: 1760,
            cut: false,
            filter: "contrast(1.16) saturate(1.14) brightness(1.05)"
          },
          grade: function (ctx) {
            drawWarmKeyVignette(ctx, 0.55);
          }
        });
      }

      // =====================================================================
      // 句3 (3.60 - 5.20): 结果一剪出来
      //   3.600 - 4.346: 切回中近景桌面空间
      //   4.346 - 5.200: 强拍跳剪至左中露全脸 + 右侧实体「剪」色块被暖金剪口一刀错位
      // =====================================================================
      else if (time < 4.346) {
        H.shot(c, v, {
          cx: 640,
          top: 56,
          height: 1190,
          cut: false,
          filter: "contrast(1.05) saturate(1.02)"
        });
        drawWarmKeyVignette(c, 0.32);
      } else if (time < 5.20) {
        H.shot(c, v, {
          cx: 465,
          top: 54,
          height: 1010,
          cut: false,
          filter: "contrast(1.08) saturate(0.96)"
        });

        // Subtle atmospheric dark veil strictly on the right side behind the splice slate
        const veil = c.createLinearGradient(690, 0, 1080, 0);
        veil.addColorStop(0, "rgba(7, 9, 13, 0)");
        veil.addColorStop(0.45, "rgba(7, 9, 13, 0.64)");
        veil.addColorStop(1, "rgba(7, 9, 13, 0.88)");
        c.fillStyle = veil;
        c.fillRect(680, 0, 600, Hh);

        drawSpliceBlock(c, time);
      }

      // =====================================================================
      // 句4 前段 (5.20 - 6.32): 还是像干巴巴...
      //   5.200 - 5.726: 瞬间褪色冷灰平淡光，感受“干巴巴”的落差
      //   5.726 - 6.320: 强拍切纯黑巨字镂空「干巴巴」（呼应参考片 5-6s 节点）
      // =====================================================================
      else if (time < 5.726) {
        H.shot(c, v, {
          cx: 640,
          top: 56,
          height: 1160,
          cut: false,
          filter: "saturate(0.24) contrast(0.93) brightness(0.98)"
        });
        drawColdFlatOverlay(c, 0.9);
      } else if (time < 6.32) {
        const settle = easeOutQuart(invLerp(5.726, 5.83, time));
        drawStencilCutout(c, v, H, {
          text: "干巴巴",
          fontSize: 336,
          targetW: 1020,
          centerY: 316,
          zoom: lerp(1.048, 1.0, settle),
          wallAlpha: 1,
          strokeExpand: 0.06,
          edgeColor: "rgba(184, 202, 224, 0.18)",
          wallCenter: "#07090d",
          shot: {
            cx: 640,
            top: 38,
            height: 1760,
            cut: false,
            filter: "saturate(0.22) contrast(1.16) brightness(1.06)"
          }
        });
      }

      // =====================================================================
      // 句4 后段 & 句5 (6.32 - 8.80): ...地念稿 / 连自己都看不下去
      //   深黑棚空间：左45%完整真人抠像 + 右侧微透视米白棉纸讲稿（淡底反光）
      //   6.412 强拍落「念稿」+ 呆板逐行读稿条
      //   7.800 & 8.038 强拍换「看不下去」+ 朱红审稿双笔划叉
      // =====================================================================
      else if (time < 8.80) {
        const warmBack = easeInOutCubic(invLerp(7.08, 7.62, time));
        const personSat = lerp(0.46, 0.96, warmBack);
        const personH = lerp(855, 882, easeOutCubic(invLerp(7.08, 7.68, time)));
        const personCx = lerp(320, 326, easeOutCubic(invLerp(7.08, 7.68, time)));

        drawStudioStage(c, {
          x: personCx,
          y: 300,
          r: 430,
          inner: "rgba(" +
            Math.round(lerp(132, 188, warmBack)) + "," +
            Math.round(lerp(150, 174, warmBack)) + "," +
            Math.round(lerp(178, 158, warmBack)) + ", 0.16)",
          mid: "rgba(96, 112, 134, 0.05)"
        });

        // Right-side physical manuscript card
        const cardIn = easeOutQuart(invLerp(6.32, 6.52, time));
        const recoil = easeOutCubic(invLerp(7.88, 8.32, time));
        const paper = renderManuscriptCard(time);

        drawTiltedCard(c, paper.canvas, paper.w, paper.h, {
          cx: 912 + (1 - cardIn) * 24,
          cy: 378 + (1 - cardIn) * 10 + recoil * 5,
          scaleX: lerp(1.0, 0.975, recoil),
          scaleY: lerp(1.0, 0.975, recoil),
          tilt: 0.017,
          radius: 10,
          alpha: cardIn,
          reflStrength: lerp(0.13, 0.075, recoil),
          floorBounce: "rgba(232, 222, 200, " + lerp(0.06, 0.03, recoil).toFixed(3) + ")",
          edgeDepthColor: "rgba(148, 138, 122, 0.52)",
          sheen: "rgba(255, 252, 245, 0.12)"
        });

        // Right-side title: 「念稿」 (6.412..7.799) -> 「看不下去」 (7.800..8.80)
        if (time < 7.80) {
          const tIn = easeOutQuart(invLerp(6.38, 6.56, time));
          const tOut = 1 - invLerp(7.68, 7.79, time);
          drawRightTitle(c, 650, 146, "念稿", {
            alpha: tIn * tOut,
            slideY: (1 - tIn) * 14,
            size: 52,
            color: "#dce2ec",
            accent: "#8896ab",
            ruleColor: "rgba(164, 178, 198, 0.28)"
          });
        } else {
          const t2 = easeOutQuart(invLerp(7.80, 7.98, time));
          drawRightTitle(c, 650, 146, "看不下去", {
            alpha: t2,
            slideY: (1 - t2) * 14,
            size: 54,
            color: "#f7f3eb",
            accent: "#cc4232",
            ruleColor: "rgba(204, 66, 50, 0.42)"
          });
        }

        // Left 45% full unobstructed live portrait cutout
        H.shot(c, v, {
          cx: personCx,
          top: 54,
          height: personH,
          cut: true,
          filter: "contrast(1.05) saturate(" + personSat.toFixed(2) + ") brightness(1.02)"
        });
      }

      // =====================================================================
      // 句6 (8.80 - 11.24): 其实呢，把一条普通原片
      //   借鉴参考片 9-10s：左45%完整自然抠像 + 右侧微透视米白原片卡（淡底反光）
      //   10.106 强拍正上方落「普通原片」；卡面展现未修饰单轨与真实 H.voice 波纹
      // =====================================================================
      else if (time < 11.24) {
        const wake = easeOutCubic(invLerp(8.80, 9.25, time));
        drawStudioStage(c, {
          x: 320,
          y: 305,
          r: 445,
          inner: "rgba(212, 196, 172, " + lerp(0.11, 0.17, wake).toFixed(3) + ")",
          mid: "rgba(130, 126, 120, 0.055)"
        });

        // Outgoing manuscript sweeps cleanly off right-back during 8.80..9.02
        if (time < 9.03) {
          const outU = easeInCubic(invLerp(8.80, 9.02, time));
          const oldPaper = renderManuscriptCard(8.79);
          drawTiltedCard(c, oldPaper.canvas, oldPaper.w, oldPaper.h, {
            cx: 912 + outU * 58,
            cy: 383 + outU * 14,
            scaleX: lerp(0.975, 0.93, outU),
            scaleY: lerp(0.975, 0.93, outU),
            tilt: 0.017,
            radius: 10,
            alpha: 1 - outU,
            reflStrength: 0.07 * (1 - outU),
            edgeDepthColor: "rgba(140, 130, 114, 0.45)"
          });
        }

        // Incoming off-white archival raw-footage card (8.94..11.24)
        const cardIn = easeOutQuart(invLerp(8.94, 9.22, time));
        if (cardIn > 0.002) {
          const rawCard = renderRawFootageCard(time, H, v);
          drawTiltedCard(c, rawCard.canvas, rawCard.w, rawCard.h, {
            cx: 912 + (1 - cardIn) * 32,
            cy: 378 + (1 - cardIn) * 14,
            scaleX: lerp(0.96, 1.0, cardIn),
            scaleY: lerp(0.96, 1.0, cardIn),
            tilt: 0.018,
            radius: 10,
            alpha: cardIn,
            reflStrength: 0.135,
            floorBounce: "rgba(235, 228, 212, 0.065)",
            edgeDepthColor: "rgba(154, 146, 132, 0.56)",
            sheen: "rgba(255, 253, 248, 0.14)"
          });
        }

        // Keyword title 「普通原片」 lands strictly on beat 10.106 (keyword @ 10.10)
        if (time >= 10.06) {
          const tIn = easeOutQuart(invLerp(10.06, 10.24, time));
          drawRightTitle(c, 650, 146, "普通原片", {
            alpha: tIn,
            slideY: (1 - tIn) * 14,
            size: 54,
            color: "#f4f0e7",
            accent: "#b5aca0",
            ruleColor: "rgba(218, 210, 196, 0.34)"
          });
        }

        // Left 45% crisp natural-color cutout portrait
        H.shot(c, v, {
          cx: 320,
          top: 54,
          height: 855,
          cut: true,
          filter: "contrast(1.06) saturate(0.98) brightness(1.02)"
        });
      }

      // =====================================================================
      // 句7 (11.24 - 12.72): 剪成有大片感（双手在 11.80 打开，实拍大转变）
      //   11.24 - 11.72: 原片卡利落退场，人物稳步收拢至画幅中央蓄势
      //   11.72 - 12.14: 11.80 双手打开瞬间！极粗黑底巨字「大片感」闪现并于
      //                  11.954 强拍向外破开，直入完整电影感实拍
      //   12.14 - 12.72: 全画幅电影大片实拍（cx=640, h=760，双手完整在画内）
      // =====================================================================
      else if (time < 11.72) {
        const gU = easeInOutCubic(invLerp(11.24, 11.68, time));
        const cardOut = easeInCubic(invLerp(11.24, 11.48, time));
        const personCx = lerp(320, 640, gU);
        const personH = lerp(855, 765, gU);

        drawStudioStage(c, {
          x: personCx,
          y: 295,
          r: lerp(445, 560, gU),
          inner: "rgba(246, 194, 118, " + lerp(0.16, 0.24, gU).toFixed(3) + ")",
          mid: "rgba(182, 126, 68, " + lerp(0.05, 0.09, gU).toFixed(3) + ")"
        });

        // Outgoing raw card + title retreat cleanly off right
        if (cardOut < 0.998) {
          const rawCard = renderRawFootageCard(time, H, v);
          drawTiltedCard(c, rawCard.canvas, rawCard.w, rawCard.h, {
            cx: 912 + cardOut * 95,
            cy: 378 + cardOut * 10,
            scaleX: lerp(1.0, 0.94, cardOut),
            scaleY: lerp(1.0, 0.94, cardOut),
            tilt: 0.018,
            radius: 10,
            alpha: 1 - cardOut,
            reflStrength: 0.13 * (1 - cardOut),
            edgeDepthColor: "rgba(154, 146, 132, 0.5)"
          });
          drawRightTitle(c, 650 + cardOut * 48, 146, "普通原片", {
            alpha: 1 - cardOut,
            size: 54,
            color: "#f4f0e7",
            accent: "#b5aca0",
            ruleColor: "rgba(218, 210, 196, 0.34)"
          });
        }

        // Single cutout portrait gliding into heroic center before hands burst open
        H.shot(c, v, {
          cx: personCx,
          top: lerp(54, 56, gU),
          height: personH,
          cut: true,
          filter: "contrast(" + lerp(1.06, 1.14, gU).toFixed(2) +
            ") saturate(" + lerp(0.98, 1.14, gU).toFixed(2) +
            ") brightness(1.03)"
        });
      } else if (time < 12.14) {
        // 11.720 - 11.954: Giant 「大片感」 cutout framing the 11.80 hand-opening burst
        // 11.954 - 12.140: Explosive zoom-open straight into full-frame cinema live-action!
        const hitSettle = easeOutQuart(invLerp(11.72, 11.83, time));
        const burstU = easeInOutCubic(invLerp(11.954, 12.14, time));
        const zoom = lerp(1.07, 1.0, hitSettle) + Math.pow(burstU, 1.6) * 3.1;
        const wallAlpha = 1 - easeInOutCubic(invLerp(0.12, 0.92, burstU));

        drawStencilCutout(c, v, H, {
          text: "大片感",
          fontSize: 342,
          targetW: 1068,
          centerY: 318,
          pivotX: 640,
          pivotY: 295,
          zoom: zoom,
          wallAlpha: wallAlpha,
          strokeExpand: 0.056,
          edgeColor: "rgba(255, 206, 126, 0.34)",
          shot: {
            cx: 640,
            top: 56,
            height: 832,
            cut: true,
            filter: "contrast(1.17) saturate(1.18) brightness(1.03)"
          },
          grade: function (ctx) {
            drawCinemaBlockbusterGrade(ctx, 1.0, time);
          }
        });
      } else if (time < 12.72) {
        // Full-frame movie-grade live-action payoff (both wide-open hands 100% visible!)
        heroRoom(c);
        H.shot(c, v, {
          cx: 640,
          top: 56,
          height: 832,
          cut: true,
          filter: "contrast(1.16) saturate(1.18) brightness(1.02)"
        });
        drawCinemaBlockbusterGrade(c, 1.0, time);
      }

      // =====================================================================
      // 句8 (12.72 - 14.80): 真没你想象中的那么玄学
      //   借鉴参考片 14s：左45%电影暖逆光真人抠像 + 右侧暗色剪辑操作屏（淡底反光）
      //   13.02-13.86 屏幕上方演示原片灰到电影暖金青黑调色拉帘
      //   14.032 强拍落版「没那么玄学」，14.260 暖金剪口线划破「玄学」稳稳收住
      // =====================================================================
      else {
        const settleU = easeOutQuart(invLerp(12.72, 13.02, time));
        const panelIn = easeOutQuart(invLerp(12.78, 13.08, time));
        const personCx = lerp(520, 320, settleU);
        const personH = lerp(795, 850, settleU);

        drawStudioStage(c, {
          x: personCx,
          y: 295,
          r: 470,
          inner: "rgba(248, 192, 110, 0.24)",
          mid: "rgba(74, 138, 166, 0.08)"
        });

        // Subtle cinema teal-amber atmospheric depth behind right editing screen
        const rGlow = c.createRadialGradient(935, 345, 30, 935, 375, 420);
        rGlow.addColorStop(0, "rgba(244, 186, 104, " + (0.095 * panelIn).toFixed(3) + ")");
        rGlow.addColorStop(0.55, "rgba(62, 136, 168, " + (0.06 * panelIn).toFixed(3) + ")");
        rGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        c.fillStyle = rGlow;
        c.fillRect(520, 0, 760, Hh);

        // Right-side dark obsidian editing workspace panel
        const editor = renderDarkEditorPanel(time, hits, H, v);
        drawTiltedCard(c, editor.canvas, editor.w, editor.h, {
          cx: 916 + (1 - panelIn) * 34,
          cy: 378 + (1 - panelIn) * 14,
          scaleX: lerp(0.96, 1.0, panelIn),
          scaleY: lerp(0.96, 1.0, panelIn),
          tilt: 0.017,
          radius: 14,
          alpha: panelIn,
          reflStrength: 0.155,
          floorBounce: "rgba(244, 188, 108, 0.065)",
          edgeDepthColor: "rgba(42, 48, 60, 0.72)",
          sheen: "rgba(255, 240, 212, 0.075)"
        });

        // Finale title lockup 「没那么玄学」 landing on keyword 「玄学」(13.94 -> beat 14.032)
        drawFinaleTitle(c, 636, 144, time);

        // Left 45% cinema-graded full cutout portrait
        H.shot(c, v, {
          cx: personCx,
          top: 54,
          height: personH,
          cut: true,
          filter: "contrast(1.13) saturate(1.14) brightness(1.03)"
        });

        // Subtle warm golden cinema rim glow kissing the left speaker's contour
        c.save();
        c.globalCompositeOperation = "screen";
        const rimKiss = c.createRadialGradient(personCx + 95, 195, 15, personCx + 60, 240, 290);
        rimKiss.addColorStop(0, "rgba(255, 206, 136, 0.13)");
        rimKiss.addColorStop(1, "rgba(0, 0, 0, 0)");
        c.fillStyle = rimKiss;
        c.fillRect(0, 0, 620, Hh);

        // Fine deterministic 35mm cinema grain unifying the finale frame
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 0.22;
        const tile = ensureCache().grainTiles[Math.floor(time * 25) & 3];
        for (let gx = 0; gx < W; gx += 256) {
          for (let gy = 0; gy < Hh; gy += 256) {
            c.drawImage(tile, gx, gy);
          }
        }
        c.restore();
      }

      c.restore();
    }
  };
})();
