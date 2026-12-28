/*
 * ============================================================================
 * window.retakeReveal —— 01《字里有戏》12.72–14.80「真没你想象中的那么玄学」重做
 * ----------------------------------------------------------------------------
 * 12.72 - 12.88 | 承接上一帧 H.hero(1)+居中大片真人+H.grade(1)，零跳变。
 * 12.88 - 13.35 | 借真人右手从胸前向右挥开(12.88-13.28)，顺手势将「大片」布景
 *               | 向右挥走露出暗棚幕后，人物平稳左移让位至 cx320；右侧露出带
 *               | 三脚架与四叶遮扉的真实工业菲涅尔聚光灯，亮起暖光锥照向真人。
 * 13.86 - 14.26 | 说到「玄学」，暖光将「玄学」投影在右侧幕墙光束中（不挡人与灯）。
 * 14.26 - 14.66 | 14.260 强拍一笔带毛边飞白的朱红粗油漆斜划破除「玄学」。
 * 14.66 - 14.80 | 14.72 聚光灯熄灭、灯丝余红褪去并随幕后收暗，无缝交接
 *               | 下一镜 H.studio(c) + 左侧人物(cx320,top54,h850)，右侧留空。
 * ============================================================================
 */
(function () {
  "use strict";

  const W = 1280, Hh = 720;
  const LENS_X = 1012, LENS_Y = 248;
  let assets = null;

  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const inv = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
  const out3 = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
  const out4 = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 4);
  const io3 = (u) => {
    const x = clamp(u, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function mkCanvas(w, h) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    return cv;
  }

  function ensureAssets() {
    if (assets) return assets;

    // 1. Pre-rendered industrial cinema Fresnel spotlight + C-stand tripod (320 x 440)
    // Local origin: lens front center at (72, 118) -> maps cleanly to (LENS_X, LENS_Y)
    const lamp = mkCanvas(320, 440);
    const lc = lamp.getContext("2d");
    const lx = 72, ly = 118, sx = 152;

    // Tripod legs & spreaders (steel tubes with cylindrical specular highlight)
    function tube(x1, y1, x2, y2, w) {
      lc.save();
      lc.lineCap = "round";
      lc.strokeStyle = "#090b0e";
      lc.lineWidth = w + 2.4;
      lc.beginPath(); lc.moveTo(x1, y1); lc.lineTo(x2, y2); lc.stroke();
      const g = lc.createLinearGradient(x1 - w, y1, x1 + w, y1);
      g.addColorStop(0, "#151920"); g.addColorStop(0.45, "#4a5260"); g.addColorStop(1, "#101318");
      lc.strokeStyle = g;
      lc.lineWidth = w;
      lc.beginPath(); lc.moveTo(x1, y1); lc.lineTo(x2, y2); lc.stroke();
      lc.restore();
    }
    // Rear & side tripod legs stopping cleanly above y=422 (screen y=552, safe above subtitles)
    tube(sx, 298, sx - 6, 412, 6);
    tube(sx, 292, sx - 74, 418, 7.5);
    tube(sx, 292, sx + 82, 416, 7.5);
    tube(sx, 356, sx - 44, 376, 4);
    tube(sx, 356, sx + 48, 375, 4);
    // Main vertical stand column + machined locking collars & T-handles
    tube(sx, 178, sx, 366, 10);
    for (const [cy, cw] of [[226, 22], [294, 26], [356, 20]]) {
      const cg = lc.createLinearGradient(sx - cw * 0.5, cy, sx + cw * 0.5, cy);
      cg.addColorStop(0, "#161a21"); cg.addColorStop(0.4, "#545d6c"); cg.addColorStop(1, "#0e1116");
      lc.fillStyle = cg;
      lc.fillRect(sx - cw * 0.5, cy - 8, cw, 16);
      lc.fillStyle = "#6c7687";
      lc.fillRect(sx + cw * 0.5, cy - 2.5, 14, 5);
      lc.fillRect(sx + cw * 0.5 + 11, cy - 8, 4, 16);
    }

    // Coiled heavy-duty black power cable hanging naturally off rear cap
    lc.strokeStyle = "#0b0d11";
    lc.lineWidth = 4.2;
    lc.beginPath();
    lc.moveTo(212, 134);
    lc.bezierCurveTo(246, 170, 224, 248, sx + 8, 286);
    lc.stroke();
    lc.strokeStyle = "rgba(130,142,162,0.28)";
    lc.lineWidth = 1.1;
    lc.stroke();

    // Steel U-yoke + side tilt rosette knob
    lc.strokeStyle = "#262c36";
    lc.lineWidth = 8;
    lc.beginPath();
    lc.moveTo(148, 128); lc.lineTo(148, 182); lc.lineTo(sx + 2, 182);
    lc.stroke();
    lc.strokeStyle = "rgba(180,192,210,0.3)";
    lc.lineWidth = 1.4;
    lc.stroke();

    // Tilted cast-aluminum Fresnel lamp housing & 4-leaf matte-black barn doors
    lc.save();
    lc.translate(lx, ly);
    lc.rotate(-0.18); // Aimed left & gently downward onto left speaker

    // Far-side barn door (behind housing)
    lc.fillStyle = "#11141a";
    lc.beginPath(); lc.moveTo(-2, -32); lc.lineTo(-42, -52); lc.lineTo(-42, 46); lc.lineTo(-2, 32); lc.closePath();
    lc.fill();

    // Cylindrical ribbed housing barrel
    const bodyG = lc.createLinearGradient(0, -44, 0, 44);
    bodyG.addColorStop(0, "#464e5c"); bodyG.addColorStop(0.28, "#252a34");
    bodyG.addColorStop(0.75, "#11141a"); bodyG.addColorStop(1, "#090b0f");
    lc.fillStyle = bodyG;
    lc.beginPath();
    lc.roundRect(0, -42, 132, 84, [8, 18, 18, 8]);
    lc.fill();
    // Cooling fins & rear ventilation ribs
    for (let rx = 18; rx <= 108; rx += 13) {
      lc.fillStyle = "rgba(255,255,255,0.09)"; lc.fillRect(rx, -40, 2, 80);
      lc.fillStyle = "rgba(0,0,0,0.52)"; lc.fillRect(rx + 2, -40, 3.5, 80);
    }
    // Rear grab handle
    lc.strokeStyle = "#3a414d"; lc.lineWidth = 4;
    lc.beginPath(); lc.arc(132, 0, 18, -Math.PI * 0.45, Math.PI * 0.45); lc.stroke();

    // Yoke mounting rosette knob on housing side
    lc.fillStyle = "#323844";
    lc.beginPath(); lc.arc(76, 6, 13, 0, Math.PI * 2); lc.fill();
    lc.strokeStyle = "rgba(210,220,235,0.35)"; lc.lineWidth = 1.4; lc.stroke();
    lc.fillStyle = "#151820";
    lc.beginPath(); lc.arc(76, 6, 5.5, 0, Math.PI * 2); lc.fill();

    // Front bezel + dark unlit glass Fresnel concentric rings
    lc.fillStyle = "#1a1f27";
    lc.beginPath(); lc.ellipse(2, 0, 17, 43, 0, 0, Math.PI * 2); lc.fill();
    lc.fillStyle = "#12151b";
    lc.beginPath(); lc.ellipse(0, 0, 12, 35, 0, 0, Math.PI * 2); lc.fill();
    lc.strokeStyle = "rgba(180,192,208,0.22)"; lc.lineWidth = 1.1;
    for (const s of [0.35, 0.62, 0.86]) {
      lc.beginPath(); lc.ellipse(0, 0, 11 * s, 33 * s, 0, 0, Math.PI * 2); lc.stroke();
    }

    // Articulated top, bottom & near-side matte-black barn doors (遮扉)
    function door(pts, edgeCol) {
      lc.fillStyle = "#14171e";
      lc.beginPath();
      pts.forEach((p, i) => (i ? lc.lineTo(p[0], p[1]) : lc.moveTo(p[0], p[1])));
      lc.closePath();
      lc.fill();
      lc.strokeStyle = edgeCol; lc.lineWidth = 1.3; lc.stroke();
    }
    door([[4, -40], [-48, -82], [-66, -64], [-4, -30]], "rgba(205,214,228,0.26)");
    door([[4, 40], [-46, 84], [-64, 66], [-4, 30]], "rgba(150,162,178,0.18)");
    door([[10, -34], [-34, -46], [-34, 46], [10, 34]], "rgba(215,222,234,0.28)");
    lc.restore();

    // 2. Pre-rendered raw vermilion oil-paint brush slash with rough bristles (400 x 130)
    const slash = mkCanvas(400, 130);
    const sc = slash.getContext("2d");
    let seed = 14260;
    const rng = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);

    function paintStroke(yOff, lw, col, aStart, aEnd) {
      sc.save();
      sc.strokeStyle = col;
      sc.lineWidth = lw;
      sc.lineCap = "round";
      sc.beginPath();
      sc.moveTo(lerp(18, 382, aStart), lerp(94, 34, aStart) + yOff);
      sc.quadraticCurveTo(205, 58 + yOff * 0.9, lerp(18, 382, aEnd), lerp(94, 34, aEnd) + yOff);
      sc.stroke();
      sc.restore();
    }
    // Thick opaque core + impasto highlight + dry-bristle outer streaks
    paintStroke(2, 22, "rgba(148, 22, 16, 0.95)", 0.04, 0.93);
    paintStroke(0, 18, "#d43222", 0.03, 0.95);
    paintStroke(-4, 6.5, "rgba(246, 94, 66, 0.72)", 0.06, 0.88);
    for (let i = 0; i < 20; i++) {
      const off = (rng() - 0.5) * 26;
      const a0 = rng() * 0.14;
      const a1 = 0.78 + rng() * 0.21;
      const cStr = rng() > 0.35 ? "rgba(214,46,32,0.84)" : "rgba(156,24,18,0.75)";
      paintStroke(off, 1.2 + rng() * 3.4, cStr, a0, a1);
    }
    // Tiny organic bristle-flick droplets near entry & whip exit
    sc.fillStyle = "rgba(218, 52, 36, 0.82)";
    for (let i = 0; i < 12; i++) {
      const exit = i >= 5;
      const dx = exit ? 325 + rng() * 64 : 8 + rng() * 44;
      const dy = (exit ? 38 : 92) + (rng() - 0.5) * 32;
      sc.beginPath();
      sc.ellipse(dx, dy, 1.5 + rng() * 3.2, 1 + rng() * 1.8, -0.22, 0, Math.PI * 2);
      sc.fill();
    }

    assets = { lamp, slash };
    return assets;
  }

  function drawLampAndBeam(c, power, rigAlpha) {
    if (rigAlpha <= 0.004) return;
    const { lamp } = ensureAssets();

    // 1. Volumetric warm tungsten light cone from Fresnel lens aimed left onto speaker
    if (power > 0.005) {
      c.save();
      c.globalCompositeOperation = "screen";
      c.globalAlpha = power * rigAlpha;

      // Soft wide barn-door beam cone
      c.beginPath();
      c.moveTo(LENS_X + 6, LENS_Y - 30);
      c.lineTo(170, 32);
      c.lineTo(140, 588);
      c.lineTo(LENS_X + 6, LENS_Y + 34);
      c.closePath();
      const coneG = c.createLinearGradient(LENS_X, LENS_Y, 210, 330);
      coneG.addColorStop(0, "rgba(255, 224, 156, 0.44)");
      coneG.addColorStop(0.28, "rgba(255, 194, 108, 0.22)");
      coneG.addColorStop(0.72, "rgba(242, 158, 72, 0.08)");
      coneG.addColorStop(1, "rgba(242, 148, 60, 0)");
      c.fillStyle = coneG;
      c.fill();

      // Tighter inner bright core shaft
      c.beginPath();
      c.moveTo(LENS_X + 4, LENS_Y - 18);
      c.lineTo(290, 145);
      c.lineTo(255, 445);
      c.lineTo(LENS_X + 4, LENS_Y + 20);
      c.closePath();
      const coreG = c.createLinearGradient(LENS_X, LENS_Y, 280, 300);
      coreG.addColorStop(0, "rgba(255, 244, 210, 0.48)");
      coreG.addColorStop(0.45, "rgba(255, 206, 128, 0.14)");
      coreG.addColorStop(1, "rgba(255, 180, 96, 0)");
      c.fillStyle = coreG;
      c.fill();

      // Soft lit light-pool hitting the dark studio back wall around projected 「玄学」
      const wallPool = c.createRadialGradient(735, 305, 18, 735, 305, 260);
      wallPool.addColorStop(0, "rgba(255, 204, 124, 0.19)");
      wallPool.addColorStop(0.65, "rgba(235, 156, 76, 0.06)");
      wallPool.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = wallPool;
      c.fillRect(420, 40, 620, 540);
      c.restore();
    }

    // 2. Industrial Fresnel lamp rig sprite
    c.save();
    c.globalAlpha = rigAlpha;
    c.drawImage(lamp, LENS_X - 72, LENS_Y - 118);

    // Dynamic glowing incandescent Fresnel lens + inner barn-door tungsten bounce + rear vent leak
    if (power > 0.005) {
      c.save();
      c.translate(LENS_X, LENS_Y);
      c.rotate(-0.18);
      c.globalCompositeOperation = "screen";

      // Hot filament/lens core (shifts deep amber as lamp cools at 14.72)
      const hot = clamp(power * 1.15, 0, 1);
      const lg = c.createRadialGradient(0, 0, 2, 0, 0, 42);
      lg.addColorStop(0, hot > 0.45 ? "rgba(255,253,242," + hot.toFixed(3) + ")" : "rgba(255,152,54," + hot.toFixed(3) + ")");
      lg.addColorStop(0.45, "rgba(255,194,96," + (0.85 * power).toFixed(3) + ")");
      lg.addColorStop(1, "rgba(242,126,38,0)");
      c.fillStyle = lg;
      c.beginPath(); c.ellipse(-2, 0, 22, 42, 0, 0, Math.PI * 2); c.fill();

      // Subtle warm glow leaking from rear cooling vents & kissing inner barn doors
      c.fillStyle = "rgba(255, 168, 72, " + (0.28 * power).toFixed(3) + ")";
      c.fillRect(36, -24, 62, 48);
      const flare = c.createRadialGradient(-6, 0, 4, -6, 0, 96);
      flare.addColorStop(0, "rgba(255, 226, 164, " + (0.55 * power).toFixed(3) + ")");
      flare.addColorStop(1, "rgba(255, 168, 72, 0)");
      c.fillStyle = flare;
      c.fillRect(-102, -96, 192, 192);
      c.restore();
    }
    c.restore();
  }

  function drawProjectedWordAndSlash(c, t, power, rigAlpha) {
    if (t < 13.86 || rigAlpha <= 0.004) return;
    const { slash } = ensureAssets();
    const wordIn = out4(inv(13.86, 14.032, t));
    const slashU = out4(inv(14.26, 14.40, t));
    const wordAlpha = wordIn * power * rigAlpha;

    // 1. Light-projected 「玄学」 sitting clearly inside the spotlight beam (x=575..880, y=225..385)
    if (wordAlpha > 0.004) {
      c.save();
      c.translate(728, 305);
      c.transform(1, -0.022, 0.014, 1, 0, 0);
      const sc = lerp(1.045, 1.0, wordIn);
      c.scale(sc, sc);
      c.font = '800 138px "PingFang SC", "Heiti SC", sans-serif';
      c.textAlign = "center";
      c.textBaseline = "middle";

      const dimAfterSlash = lerp(1, 0.72, slashU);
      // Soft projected optical light bloom behind glyphs
      c.save();
      c.globalCompositeOperation = "screen";
      c.globalAlpha = wordAlpha * 0.42 * dimAfterSlash;
      c.fillStyle = "#ffca7a";
      c.fillText("玄学", 5, 2);
      c.fillText("玄学", -3, -1);
      c.restore();

      // Main crisp projected light glyphs (brighter on lamp-facing right edge)
      const tg = c.createLinearGradient(-150, 0, 150, 0);
      tg.addColorStop(0, "#ebd09c");
      tg.addColorStop(0.55, "#fff4da");
      tg.addColorStop(1, "#fffbef");
      c.globalAlpha = wordAlpha * dimAfterSlash;
      c.fillStyle = tg;
      c.fillText("玄学", 0, 0);
      c.restore();
    }

    // 2. Bold rough-bristle vermilion paint slash triggered on strong beat 14.260
    if (slashU > 0.004) {
      const sx = 528, sy = 240, sw = 400, sh = 130;
      c.save();
      c.globalAlpha = rigAlpha * lerp(0.15, 1, power);
      c.beginPath();
      c.rect(sx, sy, sw * slashU, sh);
      c.clip();
      c.drawImage(slash, sx, sy, sw, sh);
      c.restore();
    }
  }

  ensureAssets();
  window.retakeReveal = function (c, v, t, H) {
    if (!v || !H || t < 12.72 || t >= 14.80) return;

    c.save();
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.filter = "none";

    // Timing curves strictly aligned to hand gesture (12.88-13.28) & measured beats
    const wipeU = io3(inv(12.88, 13.34, t));
    const moveU = io3(inv(12.92, 13.52, t));
    const lampOn = out3(inv(13.06, 13.48, t));
    const lampOff = 1 - out3(inv(14.66, 14.76, t));
    const lampPower = lampOn * lampOff;
    const rigAlpha = out3(inv(12.96, 13.28, t)) * (1 - io3(inv(14.70, 14.79, t)));

    // 1. Backstage studio base + practical Fresnel spotlight + projected 「玄学」 + vermilion slash
    H.studio(c);
    drawLampAndBeam(c, lampPower, rigAlpha);
    drawProjectedWordAndSlash(c, t, lampPower, rigAlpha);

    // 2. Hero 「大片」 backdrop swept cleanly off to the right by the speaker's real right-hand gesture!
    if (wipeU < 0.999) {
      const edgeX = lerp(-60, W + 110, wipeU);
      c.save();
      c.beginPath();
      c.moveTo(edgeX, 0);
      c.lineTo(W + 120, 0);
      c.lineTo(W + 120, Hh);
      c.lineTo(edgeX - 110, Hh);
      c.closePath();
      c.clip();
      c.translate(wipeU * 96, 0);
      H.hero(c, 1);
      c.restore();

      // Subtle warm edge sweep sheen trailing the hand push
      if (wipeU > 0.02) {
        c.save();
        c.globalCompositeOperation = "screen";
        const sg = c.createLinearGradient(edgeX - 55, 0, edgeX + 25, 0);
        sg.addColorStop(0, "rgba(255,216,148,0)");
        sg.addColorStop(0.6, "rgba(255,222,158," + (0.28 * (1 - wipeU)).toFixed(3) + ")");
        sg.addColorStop(1, "rgba(255,216,148,0)");
        c.fillStyle = sg;
        c.fillRect(edgeX - 80, 0, 130, Hh);
        c.restore();
      }
    }

    // 3. Single live speaker smoothly shifting from hero center (640,56,832) to left (320,54,850)
    const cx = lerp(640, 320, moveU);
    const top = lerp(56, 54, moveU);
    const height = lerp(832, 850, moveU);
    const ctr = lerp(1.16, 1.13, moveU).toFixed(2);
    const sat = lerp(1.18, 1.14, moveU).toFixed(2);
    const bri = lerp(1.02, 1.03, moveU).toFixed(2);

    H.shot(c, v, {
      cx: cx,
      top: top,
      height: height,
      cut: true,
      filter: "contrast(" + ctr + ") saturate(" + sat + ") brightness(" + bri + ")"
    });

    // 4. Continuity hero grade fades out as practical right-side Fresnel key light takes over
    const heroGrade = 1 - io3(inv(12.92, 13.46, t));
    if (heroGrade > 0.004) H.grade(c, heroGrade, t);

    // Practical warm key bounce on the speaker's lamp-facing right cheek & shoulder (dies when lamp clicks off!)
    if (lampPower > 0.005 && moveU > 0.1) {
      c.save();
      c.globalCompositeOperation = "screen";
      const keyHit = c.createRadialGradient(cx + 112, 235, 16, cx + 80, 265, 310);
      keyHit.addColorStop(0, "rgba(255, 212, 138, " + (0.22 * lampPower * moveU).toFixed(3) + ")");
      keyHit.addColorStop(0.55, "rgba(246, 166, 78, " + (0.08 * lampPower * moveU).toFixed(3) + ")");
      keyHit.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = keyHit;
      c.fillRect(0, 0, 680, Hh);
      c.restore();
    }

    c.restore();
  };
})();
