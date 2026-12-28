/*
 * ============================================================================
 * window.featureAuthor —— 《字里有戏》01 撕纸版全稿（原作者负责两段）
 * ============================================================================
 * 【第一段 14.80 - 20.24：真实改稿溯源，无缝承接开场并交棒后续实操】
 * 句9  | 14.80 - 16.32 | 「为了摸透这套逻辑」
 *      | 画面：延续开场末帧 H.studio + 左侧人物(cx320,top54,h850)；右侧同位黑曜石屏
 *      |       实拍回放 H.screen("before",t) 原稿纸红叉，上方精简标 V1。
 * 句10 | 16.32 - 18.16 | 「我反复改了十几版」
 *      | 画面：16.344 强拍在屏幕上方留白区弹出纸感沟通批注「把纸撕碎」（不遮纸面），
 *      |       持续跨过 17.12；17.12 暖金修订光帘扫过屏面，顺畅切换至 V2 与
 *      |       H.screen("after",t) 真实撕纸单次完整回放。
 * 句11 | 18.16 - 20.24 | 「踩过的坑全部为你避开了」
 *      | 画面：批注于 18.40 退场，V2 撕纸散落后于 19.34-19.57 快速淡出；
 *      |       最后 0.67s(19.57-20.24) 纯留左侧人物(cx320,top54,h850)与 H.studio，
 *      |       右侧完全空出，供 20.24 实操段直接接入。
 *
 * 【第二段 31.36 - 40.36：重构图回原片 -> 金青电影高潮 -> 节奏感镂空 -> 强势开篇】
 * 句19 | 31.36 - 33.24 | 「看到最后，你会彻底明白」
 *      | 画面：承接上帧左侧人物(cx320,top54,h850)+H.studio，31.36-32.26 流畅重构图
 *      |       移至居中大近景(cx640,top48,h940)定镜对视，背景暖光居中收拢。
 * 句20 | 33.24 - 34.96 | 「从一条平淡的口播」
 *      | 画面：干脆切回平淡真实灰窗帘原片(cut:false,cx640,top58,h740)，低饱和平光定镜，
 *      |       直白建立“普通口播”前情反差。
 * 句21 | 34.96 - 37.84 | 「到底怎么剪出有节奏感的大片？」
 *      | 画面：35.030 强拍一刀切入纵深感金与暗青电影实景棚＋暖金主光与青色轮廓光人物，
 *      |       完成强烈实拍蜕变；36.182-37.106 随「节奏感」拍点交由 H.stencil 呈现巨字
 *      |       透真人(progress 0..1)；37.106 破字回归全画幅电影大片高潮定镜。
 * 句22 | 37.84 - 40.36 | 「话不多说，我们直接开始！」
 *      | 画面：38.034 人物利落左移(cx455,h865)让出右侧纵深空间；39.422 强拍才亮出大号
 *      |       暖白与流金落字「直接 / 开始」（绝不提前），39.644 金线横扫定格至 40.36，
 *      |       满光满帧直入正片，无黑屏无断头无营销卡。
 * ============================================================================
 */
(function () {
  "use strict";

  const W = 1280, Hh = 720;
  let tex = null;

  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const inv = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
  const out3 = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
  const out4 = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 4);
  const io3 = (u) => {
    const x = clamp(u, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function rr(c, x, y, w, h, r) {
    const k = Math.min(r, w * 0.5, h * 0.5);
    c.beginPath();
    c.moveTo(x + k, y);
    c.arcTo(x + w, y, x + w, y + h, k);
    c.arcTo(x + w, y + h, x, y + h, k);
    c.arcTo(x, y + h, x, y, k);
    c.arcTo(x, y, x + w, y, k);
    c.closePath();
  }

  function mkCanvas(w, h) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    return cv;
  }

  function ensureTex() {
    if (tex) return tex;

    // 1. Deep architectural amber-and-teal cinema studio background (cached once)
    const cinemaBg = mkCanvas(W, Hh);
    const bc = cinemaBg.getContext("2d");
    const base = bc.createLinearGradient(0, 0, W, Hh);
    base.addColorStop(0, "#06151d");
    base.addColorStop(0.48, "#0c1821");
    base.addColorStop(0.78, "#181517");
    base.addColorStop(1, "#22140d");
    bc.fillStyle = base;
    bc.fillRect(0, 0, W, Hh);

    // Out-of-focus studio depth columns & soft architectural light bays
    const bays = [
      [70, 0, 110, 550, "rgba(42,132,162,0.09)"],
      [220, 0, 76, 550, "rgba(64,164,192,0.06)"],
      [355, 0, 130, 550, "rgba(22,74,96,0.08)"],
      [810, 0, 124, 550, "rgba(232,158,76,0.075)"],
      [975, 0, 96, 550, "rgba(255,196,118,0.10)"],
      [1110, 0, 130, 550, "rgba(218,128,58,0.07)"]
    ];
    for (let i = 0; i < bays.length; i++) {
      const [bx, by, bw, bh, col] = bays[i];
      const g = bc.createLinearGradient(bx, by, bx + bw, by);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.5, col);
      g.addColorStop(1, "rgba(0,0,0,0)");
      bc.fillStyle = g;
      bc.fillRect(bx, by, bw, bh);
    }

    // Soft warm practical tungsten window haze on far right & cool teal haze on left
    const rHaze = bc.createRadialGradient(1040, 210, 20, 990, 250, 540);
    rHaze.addColorStop(0, "rgba(255,194,112,0.22)");
    rHaze.addColorStop(0.5, "rgba(224,132,58,0.08)");
    rHaze.addColorStop(1, "rgba(0,0,0,0)");
    bc.fillStyle = rHaze;
    bc.fillRect(0, 0, W, Hh);

    const lHaze = bc.createRadialGradient(180, 290, 20, 210, 320, 500);
    lHaze.addColorStop(0, "rgba(56,166,198,0.20)");
    lHaze.addColorStop(0.55, "rgba(24,96,126,0.07)");
    lHaze.addColorStop(1, "rgba(0,0,0,0)");
    bc.fillStyle = lHaze;
    bc.fillRect(0, 0, W, Hh);

    // Subtle dark satin studio floor horizon (y = 548)
    const fl = bc.createLinearGradient(0, 540, 0, Hh);
    fl.addColorStop(0, "rgba(6,10,14,0)");
    fl.addColorStop(0.14, "rgba(186,210,224,0.05)");
    fl.addColorStop(0.22, "rgba(8,12,16,0.55)");
    fl.addColorStop(1, "rgba(4,6,9,0.88)");
    bc.fillStyle = fl;
    bc.fillRect(0, 540, W, Hh - 540);

    // 2. Deterministic 4-frame 35mm fine grain tiles
    let seed = 918273;
    const rng = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
    const grains = [];
    for (let f = 0; f < 4; f++) {
      const gcv = mkCanvas(256, 256);
      const gc = gcv.getContext("2d");
      for (let i = 0; i < 2800; i++) {
        const a = 0.02 + rng() * 0.04;
        gc.fillStyle = rng() > 0.5
          ? "rgba(255,248,232," + a.toFixed(3) + ")"
          : "rgba(8,14,20," + (a * 1.15).toFixed(3) + ")";
        gc.fillRect((rng() * 256) | 0, (rng() * 256) | 0, 1.5, 1.5);
      }
      grains.push(gcv);
    }

    // 3. Scratch buffer for tilted screen reflection (fades cleanly above subtitles)
    const refl = mkCanvas(544, 72);
    tex = { cinemaBg, grains, refl, rctx: refl.getContext("2d") };
    return tex;
  }

  function drawCover(c, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth || img.videoWidth || img.width;
    const ih = img.naturalHeight || img.videoHeight || img.height;
    if (!iw || !ih) return;
    const sr = iw / ih, dr = dw / dh;
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (sr > dr) { sw = ih * dr; sx = (iw - sw) * 0.5; }
    else { sh = iw / dr; sy = (ih - sh) * 0.5; }
    c.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function drawEditorScreen(c, img, alpha, dyShift, sweepU) {
    if (!img || alpha <= 0.004) return;
    const tx = ensureTex();
    const cw = 544, ch = 326, cx = 912, cy = 378 + dyShift, tilt = 0.017;

    // Contact shadow + subtle floor reflection clipped strictly above y = 610
    c.save();
    c.globalAlpha = alpha;
    const sh = c.createRadialGradient(cx, cy + 178, 12, cx, cy + 178, 290);
    sh.addColorStop(0, "rgba(0,0,0,0.62)");
    sh.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = sh;
    c.beginPath();
    c.ellipse(cx, cy + 178, 276, 20, -tilt, 0, Math.PI * 2);
    c.fill();

    const rc = tx.rctx;
    rc.setTransform(1, 0, 0, 1, 0, 0);
    rc.clearRect(0, 0, cw, 72);
    rc.globalCompositeOperation = "source-over";
    rc.translate(0, 72);
    rc.scale(1, -1);
    drawCover(rc, img, 0, -ch + 72, cw, ch);
    rc.setTransform(1, 0, 0, 1, 0, 0);
    rc.globalCompositeOperation = "destination-in";
    const rg = rc.createLinearGradient(0, 0, 0, 62);
    rg.addColorStop(0, "rgba(255,255,255,0.14)");
    rg.addColorStop(1, "rgba(255,255,255,0)");
    rc.fillStyle = rg;
    rc.fillRect(0, 0, cw, 72);

    c.save();
    c.beginPath();
    c.rect(0, 0, W, 610);
    c.clip();
    c.translate(cx, cy + ch * 0.5 + 5);
    c.transform(1, -tilt, 0.05, 0.62, 0, 0);
    c.drawImage(tx.refl, -cw * 0.5, 0);
    c.restore();

    // Tilted obsidian monitor bezel + live playback
    c.translate(cx, cy);
    c.transform(1, -tilt, 0.007, 1, 0, 0);
    c.fillStyle = "rgba(38,44,56,0.72)";
    rr(c, -cw * 0.5 + 4, -ch * 0.5 + 3.5, cw, ch, 12);
    c.fill();

    c.save();
    rr(c, -cw * 0.5, -ch * 0.5, cw, ch, 12);
    c.fillStyle = "#0b0e14";
    c.fill();
    c.clip();
    drawCover(c, img, -cw * 0.5 + 6, -ch * 0.5 + 6, cw - 12, ch - 12);

    // Warm golden revision light curtain bridging the 17.12 before -> after handoff
    if (sweepU > 0 && sweepU < 1) {
      const sx = lerp(-cw * 0.58, cw * 0.58, sweepU);
      const wg = c.createLinearGradient(sx - 44, 0, sx + 44, 0);
      wg.addColorStop(0, "rgba(248,194,108,0)");
      wg.addColorStop(0.5, "rgba(255,214,142,0.52)");
      wg.addColorStop(1, "rgba(248,194,108,0)");
      c.fillStyle = wg;
      c.fillRect(sx - 44, -ch * 0.5, 88, ch);
      c.fillStyle = "#ffd992";
      c.fillRect(sx - 1.2, -ch * 0.5, 2.4, ch);
    }
    c.restore();

    // Fine champagne-gold top bezel hairline matching opening style
    const rim = c.createLinearGradient(-cw * 0.5, 0, cw * 0.5, 0);
    rim.addColorStop(0, "rgba(246,200,124,0.14)");
    rim.addColorStop(0.45, "rgba(255,224,168,0.38)");
    rim.addColorStop(1, "rgba(116,176,206,0.18)");
    c.strokeStyle = rim;
    c.lineWidth = 1.6;
    rr(c, -cw * 0.5 + 0.8, -ch * 0.5 + 0.8, cw - 1.6, ch - 1.6, 11.5);
    c.stroke();
    c.restore();
  }

  function drawFeedbackHeader(c, t, fadeOut) {
    const isV2 = t >= 17.12;
    const vSwap = isV2 ? out4(inv(17.12, 17.30, t)) : 1;
    const baseA = fadeOut;

    // Left of header: crisp V1 / V2 badge (x = 646, y = 146 — cleanly above screen y = 215)
    if (baseA > 0.004) {
      c.save();
      c.globalAlpha = baseA;
      c.translate(646, 146 + (1 - vSwap) * 8);
      c.fillStyle = isV2 ? "#f4be6a" : "#9ba6b8";
      rr(c, -16, -24, 5, 48, 2.5);
      c.fill();
      c.font = "700 54px 'PingFang SC', sans-serif";
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.fillStyle = isV2 ? "#f6c472" : "#e5e9f0";
      c.fillText(isV2 ? "V2" : "V1", 0, 1);
      c.fillStyle = isV2 ? "rgba(246,196,114,0.48)" : "rgba(182,194,212,0.28)";
      c.fillRect(0, 34, isV2 ? 120 : 88, 2);
      c.restore();
    }

    // Readable paper-note feedback bubble 「把纸撕碎」 (16.344 -> 18.40, >2.0s, never covers paper!)
    const bIn = out4(inv(16.344, 16.56, t));
    const bOut = 1 - io3(inv(18.18, 18.42, t));
    const bA = bIn * bOut * baseA;
    if (bA > 0.004) {
      const bx = 772, by = 109 + (1 - bIn) * 14, bw = 276, bh = 68;
      c.save();
      c.globalAlpha = bA;
      c.fillStyle = "rgba(0,0,0,0.42)";
      rr(c, bx + 4, by + 6, bw, bh, 12);
      c.fill();

      const pg = c.createLinearGradient(bx, by, bx, by + bh);
      pg.addColorStop(0, "#faf5ea");
      pg.addColorStop(1, "#ece3d1");
      c.fillStyle = pg;
      rr(c, bx, by, bw, bh, 12);
      c.fill();

      // Subtle pointer nib aimed down at the editor screen (stays 26px above paper top)
      c.beginPath();
      c.moveTo(bx + 124, by + bh - 1);
      c.lineTo(bx + 146, by + bh - 1);
      c.lineTo(bx + 135, by + bh + 11);
      c.closePath();
      c.fill();

      c.strokeStyle = isV2 ? "rgba(244,186,96,0.92)" : "rgba(210,186,144,0.72)";
      c.lineWidth = 2;
      rr(c, bx + 1, by + 1, bw - 2, bh - 2, 11);
      c.stroke();

      c.font = "800 38px 'Heiti SC', 'PingFang SC', sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "#1c1916";
      c.fillText("把纸撕碎", bx + bw * 0.5, by + bh * 0.5 + 1);
      c.restore();
    }
  }

  function drawCinemaStage(c, v, H, t, cx, top, height, ignition) {
    const tx = ensureTex();
    c.drawImage(tx.cinemaBg, 0, 0, W, Hh);

    // Layered warm amber key backlight & cool dark-teal rim behind person for true 3D depth
    const amb = c.createRadialGradient(cx + 125, 220, 18, cx + 95, 250, 420);
    amb.addColorStop(0, "rgba(255,204,126," + (0.30 + 0.16 * ignition).toFixed(3) + ")");
    amb.addColorStop(0.45, "rgba(236,148,72,0.12)");
    amb.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = amb;
    c.fillRect(0, 0, W, Hh);

    const teal = c.createRadialGradient(cx - 150, 270, 16, cx - 130, 290, 390);
    teal.addColorStop(0, "rgba(62,182,212,0.28)");
    teal.addColorStop(0.55, "rgba(26,112,142,0.09)");
    teal.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = teal;
    c.fillRect(0, 0, W, Hh);

    H.shot(c, v, {
      cx: cx,
      top: top,
      height: height,
      cut: true,
      filter: "contrast(1.18) saturate(1.20) brightness(1.03)"
    });

    // Subtle cinema optical key kiss + dark teal vignette + deterministic 35mm grain
    c.save();
    c.globalCompositeOperation = "screen";
    const kiss = c.createRadialGradient(cx + 150, 185, 20, cx + 100, 240, 480);
    kiss.addColorStop(0, "rgba(255,206,130," + (0.16 + 0.12 * ignition).toFixed(3) + ")");
    kiss.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = kiss;
    c.fillRect(0, 0, W, Hh);

    c.globalCompositeOperation = "multiply";
    const vig = c.createRadialGradient(cx, 285, 260, 640, 355, 840);
    vig.addColorStop(0, "rgba(255,253,248,1)");
    vig.addColorStop(0.68, "rgba(226,232,238,1)");
    vig.addColorStop(1, "rgba(116,142,160,1)");
    c.fillStyle = vig;
    c.fillRect(0, 0, W, Hh);

    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 0.30;
    const tile = tx.grains[Math.floor(t * 25) & 3];
    for (let gx = 0; gx < W; gx += 256) {
      for (let gy = 0; gy < Hh; gy += 256) c.drawImage(tile, gx, gy);
    }
    c.restore();
  }

  ensureTex();
  window.shotCinema=drawCinemaStage;
  window.featureAuthor = function (c, v, t, H) {
    if (!v || !H) return;
    const inSeg1 = t >= 14.80 && t < 20.24;
    const inSeg2 = t >= 31.36 && t < 40.36;
    if (!inSeg1 && !inSeg2) return;

    c.save();
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.filter = "none";

    // ── Segment 1: 14.80 <= t < 20.24 ──────────────────────────────────────
    if (inSeg1) {
      H.studio(c);

      if (t < 19.336) {
        const fadeOut = 1 - io3(inv(18.876, 19.336, t));
        const key = t < 17.12 ? "before" : "after";
        const img = H.screen ? H.screen(key, t) : null;
        const sweepU = t >= 17.02 && t <= 17.24 ? inv(17.02, 17.24, t) : 0;

        drawEditorScreen(c, img, fadeOut, (1 - fadeOut) * 14, sweepU);
        drawFeedbackHeader(c, t, fadeOut);
      }

      // Left speaker remains anchored identically to opening end & hands off cleanly at 20.24
      H.shot(c, v, {
        cx: 320,
        top: 54,
        height: 850,
        cut: true,
        filter: "contrast(1.13) saturate(1.14) brightness(1.03)"
      });
    }

    // ── Segment 2: 31.36 <= t < 40.36 ──────────────────────────────────────
    else if (t < 33.24) {
      // Smooth motivated reframing from left (cx320,h850) into centered close-up (cx640,h940)
      const u = io3(inv(31.36, 32.26, t));
      const cx = lerp(320, 640, u);
      H.studio(c);

      const centerGlow = c.createRadialGradient(cx, 290, 24, cx, 300, 480);
      centerGlow.addColorStop(0, "rgba(248,194,116," + (0.20 * u).toFixed(3) + ")");
      centerGlow.addColorStop(0.55, "rgba(64,136,166," + (0.07 * u).toFixed(3) + ")");
      centerGlow.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = centerGlow;
      c.fillRect(0, 0, W, Hh);

      H.shot(c, v, {
        cx: cx,
        top: lerp(54, 48, u),
        height: lerp(850, 940, u),
        cut: true,
        filter: "contrast(1.12) saturate(1.12) brightness(1.02)"
      });
    } else if (t < 35.03) {
      // 33.24 - 35.03: Plain, flat, ungraded real grey-curtain raw talking-head footage
      H.shot(c, v, {
        cx: 640,
        top: 58,
        height: 740,
        cut: false,
        filter: "saturate(0.56) contrast(0.92) brightness(0.99)"
      });
      c.save();
      c.globalCompositeOperation = "multiply";
      c.fillStyle = "rgba(218,224,234,0.14)";
      c.fillRect(0, 0, W, Hh);
      c.restore();
    } else if (t < 36.182) {
      // 35.030 strong beat: dramatic leap into lush amber-and-teal cinema stage
      const punch = out4(inv(35.03, 35.49, t));
      const ignite = 1 - out3(inv(35.03, 35.34, t));
      drawCinemaStage(c, v, H, t, 640, 48, lerp(830, 885, punch), ignite);
    } else if (t < 37.106) {
      // 36.182 - 37.106: Keyword 「节奏感」 via host H.stencil (draws full black wall + person)
      H.stencil(c, v, H, "节奏感", inv(36.182, 37.106, t));
    } else if (t < 37.84) {
      // 37.106 - 37.84: Break out into full-frame peak cinema climax
      const land = out4(inv(37.106, 37.36, t));
      drawCinemaStage(c, v, H, t, 640, 46, lerp(930, 900, land), (1 - land) * 0.7);
    } else {
      // 37.84 - 40.36: 「话不多说，我们直接开始！」 — shift left to open stage, launch at 39.422
      const shift = io3(inv(37.95, 38.45, t));
      const hitGo = out4(inv(39.422, 39.644, t));
      const cx = lerp(640, 455, shift);
      const h = lerp(900, 868, shift) + hitGo * 18;
      drawCinemaStage(c, v, H, t, cx, lerp(46, 52, shift), h, hitGo * 0.45);

      // Strictly reveal 「直接开始」 right on beat 39.422 (never prematurely before spoken!)
      if (t >= 39.422) {
        const lineU = out4(inv(39.644, 39.92, t));
        c.save();
        c.globalAlpha = hitGo;
        c.translate(748, 286 + (1 - hitGo) * 18);

        // Luminous warm-gold architectural start bar
        c.fillStyle = "#f5c16c";
        rr(c, -24, -46, 6, 178 * hitGo, 3);
        c.fill();

        c.textAlign = "left";
        c.textBaseline = "middle";
        c.font = "800 76px 'Heiti SC', 'PingFang SC', sans-serif";
        c.fillStyle = "#f7f3ea";
        c.fillText("直接", 0, 0);

        c.font = "900 100px 'Heiti SC', 'PingFang SC', sans-serif";
        const gg = c.createLinearGradient(0, 46, 0, 146);
        gg.addColorStop(0, "#ffe4a8");
        gg.addColorStop(1, "#f2b352");
        c.fillStyle = gg;
        c.fillText("开始", 0, 94);

        // Crisp golden launch rule sweeping right on beat 39.644 (clears bottom subtitles by 160px+)
        const rg = c.createLinearGradient(0, 0, 260, 0);
        rg.addColorStop(0, "#ffd88a");
        rg.addColorStop(1, "rgba(245,193,108,0.08)");
        c.fillStyle = rg;
        c.fillRect(0, 154, 248 * lineU, 3);
        c.restore();
      }
    }

    c.restore();
  };
})();
