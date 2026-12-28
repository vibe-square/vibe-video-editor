(() => {
  'use strict';
  /*
   * 03《剪辑闯关记》14.80~40.36 逐句分镜：
   * 14.80-18.16「为了摸透这套逻辑/我反复改了十几版」：styles[3]首帧衔接→暗色六版列表实录居中滚动(16.135/16.985指针脉冲)，左侧像素小人跳望，17.268落「十几版」。
   * 18.16-20.24「踩过的坑全部为你避开了」：舞台幕开回全屏真人，前景草地切出真实深坑，小人助跑蓄力18.88起跳越坑，19.57落地星爆+「避开了」。
   * 20.24-23.56「接下来全程实操，从剪气口、加字幕」：白底实录居中(21.385接纳/23.303发送脉冲)，21.78下展真实window.voice波形+像素剪刀剪低谷气口+「剪气口」，22.78落「加字幕」。
   * 23.56-26.72「调节奏，最后审片优化，一步步带你跑通」：配乐列表实录聚焦第二行，左指针跟拍、右端音符跃出，小人跳收音符+「调节奏」，24.874右盖像素审片绿勾+「审片优化」。
   * 26.72-31.36「跑通，学会这一套，以后不管什么素材，直接往里套就能出片」：白底成片流程实录，小人集宝石/剪刀/音符撞方块冲向终点城堡，30.10点播放同步通关升旗+「出片」。
   * 31.36-33.24「看到最后，你会彻底明白」：幕开全真人+横版草地世界，小人稳步进场告别旧堡。
   * 33.24-34.96「从一条平淡的口播」：边缘冷色轻压制造平淡反差，草地缓行、单拍板掠过。
   * 34.96-37.84「到底怎么剪出有节奏感的大片？」：冷色褪去切换高能节奏，两侧跟拍律动柱，小人疾跑连收道具，36.32左弹「节奏感」、36.86右弹「大片!」。
   * 37.84-40.36「话不多说，我们直接开始！」：新关城堡与传送门滑入右侧，小人蓄力，38.84左弹「直接」疾冲、39.10右弹「开始!」跃入新关传送门星爆收尾。
   */

  const W = 1280, H = 720, GROUND_Y = 536, FEET_Y = 540;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, p) => a + (b - a) * p;
  const norm = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const easeOut = p => 1 - (1 - p) ** 3;
  const easeIn = p => p * p * p;
  const easeInOut = p => (p < 0.5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2);
  const easeBack = p => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * ((p - 1) ** 3) + c1 * ((p - 1) ** 2);
  };
  const popVal = (t, startT, dur = 0.2) => {
    if (t < startT) return 0;
    const p = norm(t, startT, startT + dur);
    return p >= 1 ? 1 : clamp(easeBack(p), 0.05, 1.12);
  };
  const arcY = (t, t0, t1, height) => {
    if (t <= t0 || t >= t1) return 0;
    const p = (t - t0) / (t1 - t0);
    return 4 * height * p * (1 - p);
  };
  const rect = (c, x, y, w, h, fill) => {
    c.fillStyle = fill;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  let PX = null;
  const getPx = () => {
    if (PX) return PX;
    const {
      blit, SPR, drawPixelFrame, drawPixelPlaque, drawSunnyHills,
      drawVideoSafe, drawPixelBurst, drawHeroCastleSilhouette, drawHeroBanner, grassStrip
    } = window.pixel;
    PX = {
      blit, SPR, drawPixelFrame, drawPixelPlaque, drawSunnyHills,
      drawVideoSafe, drawPixelBurst, drawHeroCastleSilhouette, drawHeroBanner, grassStrip
    };
    return PX;
  };

  const beatState = (b, t, decay = 0.16) => {
    const arr = Array.isArray(b) ? b : [];
    let lo = 0, hi = arr.length - 1, idx = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] <= t) { idx = mid; lo = mid + 1; } else hi = mid - 1;
    }
    const last = idx >= 0 ? arr[idx] : -99;
    const dt = t - last;
    const pulse = dt >= 0 && dt < decay ? (1 - dt / decay) ** 2 : 0;
    return { idx, last, pulse };
  };

  const sprDims = spr => {
    if (!spr) return [16, 16];
    if (Array.isArray(spr)) return [spr[0] ? spr[0].length : 16, spr.length || 16];
    return [spr.width || 16, spr.height || 16];
  };

  const blitCenter = (c, P, spr, cx, cy, scale, flip = false) => {
    const k = Math.max(1, Math.round(scale));
    const [sw, sh] = sprDims(spr);
    P.blit(c, spr, Math.round(cx - (sw * k) / 2), Math.round(cy - (sh * k) / 2), k, !!flip);
  };

  const drawGround = (c, P, sx) => {
    const gw = (P.grassStrip && P.grassStrip.width) || W;
    const ox = -(((Math.round(sx) % gw) + gw) % gw);
    for (let x = ox; x < W; x += gw) c.drawImage(P.grassStrip, x, GROUND_Y);
  };

  const drawSkyClouds = (c, P, sx, alpha = 1, sideOnly = false) => {
    c.save();
    c.globalAlpha = alpha;
    const spots = [
      { x: 110, y: 34, s: 3, sp: 0.16 },
      { x: 460, y: 24, s: 2, sp: 0.11 },
      { x: 840, y: 40, s: 2, sp: 0.14 },
      { x: 1130, y: 28, s: 3, sp: 0.18 }
    ];
    for (let i = 0; i < spots.length; i++) {
      const m = spots[i];
      let x = ((m.x - sx * m.sp) % (W + 180) + (W + 180)) % (W + 180) - 90;
      if (sideOnly && x > 280 && x < 980) continue;
      P.blit(c, P.SPR.cloud, Math.round(x), m.y, m.s, false);
    }
    c.restore();
  };

  const drawHero = (c, P, cx, feetY, scale, mode, flip, t, opts = {}) => {
    const k = Math.max(1, Math.round(scale));
    const groundY = opts.groundY ?? FEET_Y;
    const runHz = opts.runHz ?? 11;
    const air = Math.max(0, groundY - feetY);
    const overVoid = opts.pit && cx > opts.pit[0] + 6 && cx < opts.pit[1] - 6;
    if (!overVoid) {
      const sw = Math.max(20, Math.round((13 * k) * clamp(1 - air / 260, 0.45, 1)));
      c.save();
      c.fillStyle = 'rgba(20, 28, 22, 0.34)';
      c.fillRect(Math.round(cx - sw / 2), groundY - 4, sw, 6);
      c.restore();
    }
    const spr = mode === 'jump'
      ? P.SPR.heroJump
      : mode === 'brace'
        ? P.SPR.heroBrace
        : mode === 'run'
          ? (Math.floor(t * runHz) % 2 ? P.SPR.heroRunA : P.SPR.heroRunB)
          : P.SPR.heroIdle;
    P.blit(c, spr, Math.round(cx - 8 * k), Math.round(feetY - 18 * k), k, !!flip);
  };

  const drawBurstSafe = (c, P, cx, cy, t, hitT, count, radius, seed) => {
    if (t >= hitT && t < hitT + 0.85) {
      P.drawPixelBurst(c, Math.round(cx), Math.round(cy), t, hitT, count, radius, seed);
    }
  };

  const drawPlaque = (c, P, cx, cy, w, h, text, t, t0, t1, cfg = {}) => {
    if (t < t0 || t >= t1) return;
    const enter = popVal(t, t0, cfg.inDur ?? 0.18);
    const outP = t1 - t < 0.14 ? norm(t1 - t, 0, 0.14) : 1;
    const pop = clamp(enter * easeOut(outP), 0.04, 1.12);
    const yOff = cfg.drop ? lerp(cfg.drop, 0, easeBack(norm(t, t0, t0 + 0.22))) : 0;
    c.save();
    c.globalAlpha = clamp(outP * 1.4, 0, 1);
    P.drawPixelPlaque(c, Math.round(cx), Math.round(cy + yOff), Math.round(w), Math.round(h), text, {
      fontSize: cfg.fontSize ?? 40,
      bg: cfg.bg ?? '#ffaa1d',
      hi: cfg.hi ?? '#fff3a8',
      sh: cfg.sh ?? '#9c4314',
      pop
    });
    c.restore();
  };

  const drawCollectible = (c, P, spr, cx, cy, scale, t, collectT, seed) => {
    if (t < collectT) {
      const bob = Math.round(Math.sin(t * 6.5 + seed) * 5);
      blitCenter(c, P, spr, cx, cy + bob, scale, false);
    } else {
      drawBurstSafe(c, P, cx, cy, t, collectT, 12, 46, seed);
    }
  };

  const drawScrCard = (c, P, scr, opts) => {
    const border = opts.border ?? 10;
    const hasImg = !!(scr && scr.naturalWidth > 0 && scr.naturalHeight > 0);
    const sw = hasImg ? scr.naturalWidth : (opts.fallbackW || 300);
    const sh = hasImg ? scr.naturalHeight : (opts.fallbackH || 120);
    const scale = Math.min(opts.maxW / sw, opts.maxH / sh);
    const iw = Math.round(sw * scale);
    const ih = Math.round(sh * scale);
    const fw = iw + border * 2;
    const fh = ih + border * 2;
    const fx = Math.round((opts.cx ?? W / 2) - fw / 2 + (opts.dx || 0));
    const fy = Math.round((opts.topY ?? 14) + (opts.dy || 0));
    const ix = fx + border;
    const iy = fy + border;

    c.save();
    c.fillStyle = 'rgba(18, 12, 10, 0.26)';
    c.fillRect(fx + 8, fy + 10, fw, fh);
    P.drawPixelFrame(
      c, fx, fy, fw, fh,
      opts.frameBg ?? '#885027',
      opts.frameHi ?? '#ffe789',
      opts.frameSh ?? '#3a2422',
      border
    );
    rect(c, ix, iy, iw, ih, opts.innerBg ?? '#ffffff');
    if (hasImg) {
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(scr, 0, 0, sw, sh, ix, iy, iw, ih);
      c.imageSmoothingEnabled = false;
    }
    if (opts.flash > 0.01) {
      c.strokeStyle = opts.flashColor ?? '#ffe46b';
      c.lineWidth = 4;
      c.globalAlpha = clamp(opts.flash, 0, 1);
      c.strokeRect(fx + 2, fy + 2, fw - 4, fh - 4);
    }
    c.restore();
    return { fx, fy, fw, fh, ix, iy, iw, ih };
  };

  const focusRow = (c, card, row, size, w, fill, stroke, alpha=1) => {
    const h = Math.round(card.ih * size);
    const y = Math.round(card.iy + row * card.ih - h / 2);
    const x = card.ix + 4;
    const width = Math.round((card.iw-8)*w);
    c.save();
    c.globalAlpha = alpha;
    rect(c, x, y, width, h, fill);
    for (const u of [x,x+width-4]) rect(c,u,y,4,h,stroke);
    for (const v of [y,y+h-3]) rect(c,x,v,width,3,stroke);
    c.restore();
  };

  const drawPointer = (c, x, y, dir, pulse, color = '#ffd84d') => {
    const s = 4;
    const ox = Math.round(x + dir * Math.round(pulse * 7));
    const oy = Math.round(y);
    const cols = [5, 4, 3, 2, 1];
    c.save();
    for (let i = 0; i < cols.length; i++) {
      const h = cols[i] * 2 - 1;
      const px = ox + dir * i * s;
      const py = oy - ((h * s) >> 1);
      rect(c, px - 2, py - 2, s + 4, h * s + 4, '#3a2422');
    }
    for (let i = 0; i < cols.length; i++) {
      const h = cols[i] * 2 - 1;
      const px = ox + dir * i * s;
      const py = oy - ((h * s) >> 1);
      rect(c, px, py, s, h * s, i === 0 ? '#fff6b8' : color);
    }
    c.restore();
  };

  const drawShutters = (c, openP) => {
    const p = clamp(openP, 0, 1);
    if (p >= 0.999) return;
    const half = Math.ceil((W / 2) * (1 - easeInOut(p)));
    if (half <= 0) return;
    c.save();
    const drawWing = (x, w, rightSide) => {
      rect(c, x, 0, w, H, '#4a2b1d');
      for (let gx = x; gx < x + w; gx += 32) {
        rect(c, gx, 0, 4, H, '#3a2016');
      }
      const trimX = rightSide ? x : x + w - 14;
      rect(c, trimX, 0, 14, H, '#ffe27a');
      rect(c, rightSide ? trimX + 10 : trimX, 0, 4, H, '#b56c2c');
      for (let ry = 28; ry < H; ry += 56) {
        rect(c, trimX + 3, ry, 8, 8, '#7a3f1a');
      }
    };
    drawWing(0, half, false);
    drawWing(W - half, half, true);
    c.restore();
  };

  const drawPit = (c, x, w) => {
    const px = Math.round(x), pw = Math.round(w);
    const depth = H - GROUND_Y;
    c.save();
    const g = c.createLinearGradient(0, GROUND_Y, 0, H);
    g.addColorStop(0, '#131624');
    g.addColorStop(0.55, '#0b0d17');
    g.addColorStop(1, '#070810');
    c.fillStyle = g;
    c.fillRect(px, GROUND_Y, pw, depth);

    const wallW = 14;
    for (let y = GROUND_Y; y < H; y += 20) {
      const alt = ((y - GROUND_Y) / 20) & 1;
      rect(c, px - wallW, y, wallW, 18, alt ? '#6f4024' : '#59321b');
      rect(c, px - 4, y, 4, 18, '#2d180e');
      rect(c, px + pw, y, wallW, 18, alt ? '#59321b' : '#6f4024');
      rect(c, px + pw, y, 4, 18, '#2d180e');
    }
    for (let sx = 0; sx < 32; sx += 16) {
      rect(c, px - 36 + sx, GROUND_Y, 10, 10, '#ffcb3d');
      rect(c, px - 26 + sx, GROUND_Y, 6, 10, '#2c1c16');
      rect(c, px + pw + 6 + sx, GROUND_Y, 10, 10, '#ffcb3d');
      rect(c, px + pw + 16 + sx, GROUND_Y, 6, 10, '#2c1c16');
    }
    for (let sx = px + 10; sx < px + pw - 14; sx += 22) {
      rect(c, sx + 6, 686, 4, 8, '#ff7b54');
      rect(c, sx + 3, 694, 10, 8, '#d9483b');
      rect(c, sx, 702, 16, 10, '#782224');
    }
    c.restore();
  };

  const drawVoicePanel = (c, P, t, b, box, appearP) => {
    const p = easeOut(clamp(appearP, 0, 1));
    if (p <= 0.01) return;
    const h = Math.max(24, Math.round(box.h * p));
    const y = Math.round(box.y + (box.h - h) / 2);
    P.drawPixelFrame(c, box.x, y, box.w, h, '#1b2438', '#73c7ff', '#0d1320', 8);
    if (p < 0.4) return;

    const ix = box.x + 14, iy = y + 12, iw = box.w - 28, ih = h - 24;
    const voice = Array.isArray(window.voice) ? window.voice : [];
    const bars = 68;
    const winSpan = 3.2;
    const startSec = t - winSpan * 0.5;
    const stepW = iw / bars;
    const midY = iy + ih * 0.54;

    c.save();
    rect(c, ix, midY - 1, iw, 2, 'rgba(130, 175, 230, 0.25)');
    let bestDipX = ix + iw * 0.52, bestDipVal = 101;

    for (let i = 0; i < bars; i++) {
      const sec = startSec + (i / bars) * winSpan;
      const idx = Math.floor(sec / 0.02);
      const v0 = idx >= 0 && idx < voice.length ? voice[idx] : 0;
      const v1 = idx + 1 >= 0 && idx + 1 < voice.length ? voice[idx + 1] : v0;
      const amp = clamp(Math.max(v0, v1), 0, 100);
      const isGap = amp < 14;
      const bh = Math.max(4, Math.round((amp / 100) * (ih * 0.86)));
      const bx = Math.round(ix + i * stepW);
      const bw = Math.max(4, Math.floor(stepW - 3));
      const by = Math.round(midY - bh / 2);
      rect(c, bx, by, bw, bh, isGap ? '#ff6464' : amp > 62 ? '#ffd859' : '#53e39c');
      if (isGap && i % 2 === 0) {
        rect(c, bx + (bw >> 1), iy + 2, 2, ih - 4, 'rgba(255, 100, 100, 0.5)');
      }
      if (i >= 18 && i <= 50 && amp < bestDipVal) {
        bestDipVal = amp;
        bestDipX = bx + bw / 2;
      }
    }

    const playX = Math.round(ix + iw * 0.5);
    rect(c, playX - 1, iy, 2, ih, '#ffffff');
    const bs = beatState(b, t, 0.14);
    const scisX = playX;
    const snip = bs.pulse > 0.35 || bestDipVal < 14;
    blitCenter(c, P, snip ? P.SPR.scissorsSnip : P.SPR.scissorsOpen, scisX, iy + 18, 3, false);
    if (bs.pulse > 0.55) {
      drawBurstSafe(c, P, scisX, midY, t, bs.last, 8, 32, bs.idx + 7);
    }
    c.restore();
  };

  const drawCheckBadge = (c, cx, cy, p) => {
    if (p <= 0.02) return;
    c.save();
    c.translate(Math.round(cx), Math.round(cy));
    c.scale(p, p);
    const u = 6;
    const rows = [
      [-5, 10], [-6, 12], [-7, 14], [-7, 14], [-7, 14], [-7, 14],
      [-7, 14], [-7, 14], [-7, 14], [-6, 12], [-5, 10]
    ];
    for (let r = 0; r < rows.length; r++) {
      const [x0, len] = rows[r];
      const ry = (r - 5) * u;
      rect(c, (x0 - 1) * u, ry - 3, (len + 2) * u, u + 6, '#1c3b29');
    }
    for (let r = 0; r < rows.length; r++) {
      const [x0, len] = rows[r];
      const ry = (r - 5) * u;
      rect(c, x0 * u, ry, len * u, u, r < 2 ? '#7cf5b5' : r > 8 ? '#1b8a57' : '#2ecc71');
    }
    const tick = [
      [-4, 0], [-3, 1], [-2, 2], [-1, 1], [0, 0], [1, -1], [2, -2], [3, -3], [4, -4]
    ];
    for (let i = 0; i < tick.length; i++) {
      const [tx, ty] = tick[i];
      rect(c, tx * u - 2, ty * u - 2, u + 6, u + 6, '#145a38');
    }
    for (let i = 0; i < tick.length; i++) {
      const [tx, ty] = tick[i];
      rect(c, tx * u, ty * u, u + 2, u + 2, '#fffef0');
    }
    c.restore();
  };

  const drawFlagpole = (c, P, x, topY, baseY, raiseP, waveStep) => {
    const px = Math.round(x);
    rect(c, px - 6, baseY - 12, 16, 12, '#6d4425');
    rect(c, px - 4, baseY - 12, 12, 4, '#c78c4e');
    rect(c, px - 2, topY, 6, baseY - topY - 10, '#dce6f2');
    rect(c, px - 2, topY, 2, baseY - topY - 10, '#ffffff');
    rect(c, px + 2, topY, 2, baseY - topY - 10, '#7c8ca3');
    rect(c, px - 6, topY - 10, 14, 14, '#ffb703');
    rect(c, px - 4, topY - 8, 6, 6, '#fff6b3');
    const flagY = Math.round(lerp(baseY - 56, topY + 6, easeOut(clamp(raiseP, 0, 1))));
    P.drawHeroBanner(c, px + 4, flagY, waveStep);
  };

  const drawWarpGate = (c, P, x, baseY, t, pulse) => {
    const gx = Math.round(x);
    const gh = 112, gw = 64;
    const topY = baseY - gh;
    c.save();
    rect(c, gx - 8, topY - 8, gw + 16, gh + 8, '#3d284d');
    rect(c, gx - 4, topY - 4, gw + 8, gh + 4, '#8b5fbf');
    rect(c, gx - 4, topY - 4, gw + 8, 8, '#f0d6ff');
    const innerG = c.createLinearGradient(gx, topY + 6, gx, baseY);
    innerG.addColorStop(0, '#fff7ad');
    innerG.addColorStop(0.45, '#59e8ff');
    innerG.addColorStop(1, '#5d47d6');
    c.fillStyle = innerG;
    c.fillRect(gx + 6, topY + 8, gw - 12, gh - 8);
    const band = Math.round(((t * 110) % (gh - 24)));
    rect(c, gx + 10, topY + 12 + band, gw - 20, 8, 'rgba(255,255,255,0.65)');
    blitCenter(c, P, P.SPR.goldStar, gx + gw / 2, topY - 16 - Math.round(pulse * 6), 3, false);
    c.restore();
  };

  const drawSideEq = (c, t, pulse, alpha) => {
    if (alpha <= 0.01) return;
    c.save();
    c.globalAlpha = alpha;
    const cols = [0, 1, 2];
    const colors = ['#ffcf40', '#53e8d8', '#ff7a45'];
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i < cols.length; i++) {
        const wave = 0.35 + 0.65 * Math.abs(Math.sin(t * 7.4 + i * 1.3 + side * 0.9));
        const h = Math.round((32 + 124 * clamp(wave * 0.55 + pulse * 0.72, 0.15, 1)));
        const bx = side === 0 ? 18 + i * 14 : W - 18 - (i + 1) * 14 + 4;
        const by = 516 - h;
        rect(c, bx - 2, by - 2, 12, h + 4, 'rgba(20, 18, 30, 0.6)');
        rect(c, bx, by, 8, h, colors[i]);
        rect(c, bx, by, 8, 6, '#ffffff');
      }
    }
    c.restore();
  };

  const drawSpeedLines = (c, heroX, feetY, t) => {
    c.save();
    for (let i = 0; i < 4; i++) {
      const len = 34 + ((i * 19 + Math.floor(t * 40)) % 36);
      const lx = Math.round(heroX - 38 - len - i * 14);
      const ly = Math.round(feetY - 14 - i * 16);
      rect(c, lx, ly, len, 4, i % 2 ? '#fff4a3' : '#7ef9ff');
    }
    c.restore();
  };

  // --- ACT 1: 14.80-18.16 反复改版·暗色六版风格滚动 ---
  const act1 = (c, P, v, t, b, scr) => {
    const enterP = norm(t, 14.80, 15.14);
    if (enterP <= 0.001) {
      if (window.styles && window.styles[3] && window.styles[3].draw) {
        c.save();
        window.styles[3].draw(c, v, 14.76, b);
        c.restore();
      }
      return;
    }
    if (enterP < 1 && window.styles && window.styles[3] && window.styles[3].draw) {
      c.save();
      window.styles[3].draw(c, v, 14.76, b);
      c.restore();
    }

    const wipeY = enterP < 1 ? Math.round(H * (1 - easeOut(enterP))) : 0;
    c.save();
    if (enterP < 1) {
      c.beginPath();
      c.rect(0, wipeY, W, H - wipeY);
      c.clip();
    }

    const sx = (t - 14.80) * 32;
    P.drawSunnyHills(c, sx);
    drawSkyClouds(c, P, sx, 0.9);
    drawGround(c, P, sx * 0.6);

    const exitP = norm(t, 17.96, 18.16);
    const dy = -Math.round(easeIn(exitP) * 560);
    const s1 = clamp(1 - Math.abs(t - 16.135) / 0.24, 0, 1);
    const s2 = clamp(1 - Math.abs(t - 16.985) / 0.24, 0, 1);
    const scrollPulse = Math.max(s1, s2);

    const card = drawScrCard(c, P, scr, {
      maxW: 940, maxH: 474, topY: 28, dy,
      fallbackW: 302, fallbackH: 160,
      innerBg: '#121622',
      frameBg: '#6e4526', frameHi: '#ffe382', frameSh: '#2e1b18',
      flash: scrollPulse * 0.95, flashColor: '#ffd95e'
    });

    focusRow(c, card, .50, .141, 1, 'rgba(255,218,64,0.14)', '#ffd84d', .84+.16*scrollPulse);
    const rowY = Math.round(card.iy + card.ih * 0.5);
    drawPointer(c, card.fx - 34, rowY, 1, scrollPulse);
    drawPointer(c, card.fx + card.fw + 34, rowY, -1, scrollPulse);
    drawBurstSafe(c, P, card.fx + card.fw, rowY, t, 16.135, 12, 48, 16);
    drawBurstSafe(c, P, card.fx + card.fw, rowY, t, 16.985, 14, 54, 17);

    const heroX = lerp(84, 108, easeOut(norm(t, 15.0, 15.6))) + (exitP > 0 ? easeIn(exitP) * 140 : 0);
    const jump1 = arcY(t, 16.08, 16.50, 58);
    const jump2 = arcY(t, 16.94, 17.38, 64);
    const jump = Math.max(jump1, jump2);
    const heroMode = exitP > 0.05 ? 'run' : jump > 2 ? 'jump' : (t < 15.6 ? 'run' : 'idle');
    drawHero(c, P, heroX, FEET_Y - jump, 4, heroMode, false, t);
    if (jump > 8) blitCenter(c, P, P.SPR.spark, heroX + 26, FEET_Y - jump - 64, 3, false);

    drawPlaque(c, P, 1184, 179, 140, 66, '十几版', t, 17.268, 18.02, {
      fontSize: 34, bg: '#ff9b1a', hi: '#fff1a6', sh: '#91380f'
    });
    drawBurstSafe(c, P, 1184, 179, t, 17.268, 12, 50, 18);

    c.restore();
    if (enterP < 1) {
      rect(c, 0, wipeY - 4, W, 8, '#ffe789');
      rect(c, 0, wipeY + 4, W, 4, '#885027');
    }
    drawShutters(c, 1 - norm(t, 17.94, 18.16));
  };

  // --- ACT 2: 18.16-20.24 回真人·像素小人越真坑 ---
  const act2 = (c, P, v, t, b) => {
    P.drawVideoSafe(c, v, 0, -133, W, H, 1.03, 865, 390);
    drawGround(c, P, 0);
    const pitX = 786, pitW = 208;
    drawPit(c, pitX, pitW);

    let hx = 120, hy = FEET_Y, mode = 'run';
    if (t < 18.74) {
      hx = lerp(110, 742, norm(t, 18.16, 18.74));
      mode = 'run';
    } else if (t < 18.88) {
      hx = 742;
      mode = 'brace';
    } else if (t < 19.57) {
      const jp = norm(t, 18.88, 19.57);
      hx = lerp(742, 1044, jp);
      hy = FEET_Y - arcY(t, 18.88, 19.57, 146);
      mode = 'jump';
    } else if (t < 19.74) {
      hx = 1044;
      mode = 'idle';
    } else {
      hx = lerp(1044, 1226, norm(t, 19.74, 20.24));
      mode = 'run';
    }

    drawHero(c, P, hx, hy, 4, mode, false, t, { pit: [pitX, pitX + pitW] });
    drawCollectible(c, P, P.SPR.goldStar, 940, 376, 3, t, 19.336, 19);
    drawBurstSafe(c, P, 1044, FEET_Y - 12, t, 19.57, 16, 62, 20);
    drawPlaque(c, P, 1088, 214, 196, 74, '避开了', t, 19.57, 20.08, {
      fontSize: 42, bg: '#2cb67d', hi: '#a3ffcf', sh: '#145a3d'
    });
    drawBurstSafe(c, P, 1088, 214, t, 19.57, 14, 58, 21);

    const openIn = norm(t, 18.16, 18.42);
    const closeOut = 1 - norm(t, 20.00, 20.24);
    drawShutters(c, Math.min(openIn, closeOut));
  };

  // --- ACT 3: 20.24-23.56 实操·剪气口真实波形 & 落字幕牌 ---
  const tracking = (t, stage) => {
    const pan = center => (1-Math.cos(Math.PI*norm(t,center-.26,center+.26)))*.5;
    const shift = 730*pan(23.56)+764*pan(26.72);
    const local = [0,730,1494][stage]-shift;
    const sky = (t-20.24)*45+shift*.50;
    return {local, sky, ground:(t-20.24)*42+shift};
  };
  const act3 = (c, P, v, t, b, scr) => {
    const {local, sky:sx, ground} = tracking(t,0);
    P.drawSunnyHills(c, sx);
    drawSkyClouds(c, P, sx, 0.85);
    drawGround(c, P, ground);

    const inP = norm(t, 20.24, 20.48);
    const outP = norm(t, 23.34, 23.56);
    const dx = Math.round((1 - easeOut(inP)) * 120 - easeIn(outP) * 1560);
    const acceptPulse = clamp(1 - Math.abs(t - 21.385) / 0.24, 0, 1);
    const sendPulse = clamp(1 - Math.abs(t - 23.303) / 0.22, 0, 1);

    const card = drawScrCard(c, P, scr, {
      maxW: 990, maxH: 326, topY: 28, dx,
      fallbackW: 184, fallbackH: 62,
      innerBg: '#ffffff',
      flash: Math.max(acceptPulse, sendPulse),
      flashColor: sendPulse > acceptPulse ? '#4ef0a3' : '#ffd859'
    });
    drawBurstSafe(c, P, card.fx + card.fw - 12, card.fy + 26, t, 21.385, 12, 46, 213);
    drawBurstSafe(c, P, card.fx + card.fw - 12, card.fy + card.fh - 20, t, 23.303, 14, 52, 233);

    if (t >= 21.78) {
      const waveP = norm(t, 21.78, 21.98);
      drawVoicePanel(c, P, t, b, { x: 234 + dx, y: 368, w: 812, h: 96 }, waveP);
      drawPlaque(c, P, 122 + dx, 416, 184, 66, '剪气口', t, 21.78, 23.48, {
        fontSize: 36, bg: '#ef5b5b', hi: '#ffbdbd', sh: '#8c2222'
      });
      drawBurstSafe(c, P, 122, 416, t, 21.78, 12, 48, 217);
    }

    if (t >= 22.78) {
      drawPlaque(c, P, 1158 + dx, 416, 184, 66, '加字幕', t, 22.78, 23.48, {
        fontSize: 36, bg: '#ffaa1d', hi: '#fff3a6', sh: '#994312', drop: -62
      });
      drawBurstSafe(c, P, 1158, 416, t, 22.808, 16, 62, 228);
    }

    const hx = local + lerp(160, 1080, norm(t, 20.30, 23.50));
    const hJump = Math.max(arcY(t, 21.66, 22.02, 48), arcY(t, 22.72, 23.08, 52));
    drawCollectible(c, P, P.SPR.scissorsOpen, 615, 474, 3, t, 21.884, 301);
    drawCollectible(c, P, P.SPR.qBlock, 881, 474, 3, t, 22.808, 302);
    drawHero(c, P, hx, FEET_Y - hJump, 4, hJump > 2 ? 'jump' : 'run', false, t);

    drawShutters(c, norm(t, 20.24, 20.46));
  };

  // --- ACT 4: 23.56-26.72 配乐调节奏·音符跳出 & 审片打勾 ---
  const act4 = (c, P, v, t, b, scr) => {
    const {local, sky:sx, ground} = tracking(t,1);
    const bs = beatState(b, t, 0.16);
    P.drawSunnyHills(c, sx);
    drawSkyClouds(c, P, sx, 0.9);
    drawGround(c, P, ground);

    const inP = norm(t, 23.56, 23.86);
    const outP = norm(t, 26.48, 26.72);
    const dx = Math.round((1 - easeOut(inP)) * 1180 - easeIn(outP) * 1560);

    const card = drawScrCard(c, P, scr, {
      maxW: 1016, maxH: 382, topY: 28, dx,
      fallbackW: 230, fallbackH: 90,
      innerBg: '#181c26',
      frameBg: '#4c5b96', frameHi: '#b8dcff', frameSh: '#1e2442'
    });

    focusRow(c,card,.354,.247,1,'rgba(51,222,246,0.18)','#07a9c4',.85+.15*bs.pulse);
    const row2Y = Math.round(card.iy + card.ih * 0.354);
    drawPointer(c, card.fx - 30, row2Y, 1, bs.pulse, '#59f0ff');

    const noteBeats = [23.73, 24.186, 24.652, 25.104, 25.578];
    for (let i = 0; i < noteBeats.length; i++) {
      const dt = t - noteBeats[i];
      if (dt >= 0 && dt < 0.95) {
        const p = dt / 0.95;
        const nx = card.fx + card.fw + 16 + p * 74 + Math.sin(p * 7 + i) * 8;
        const ny = row2Y - p * 128;
        c.save();
        c.globalAlpha = clamp(1 - p * 0.9, 0, 1);
        blitCenter(c, P, P.SPR.musicNote, nx, ny, 3, false);
        c.restore();
      }
    }

    if (t >= 24.874) {
      const cp = popVal(t, 24.874, 0.22);
      drawCheckBadge(c, 1218 + dx, 354, cp);
      drawBurstSafe(c, P, 1218 + dx, 354, t, 24.874, 16, 62, 248);
    }

    drawPlaque(c, P, 218 + dx, 480, 192, 58, '调节奏', t, 23.73, 26.56, {
      fontSize: 34, bg: '#18b5c9', hi: '#a3fbff', sh: '#0c5c6e'
    });
    drawPlaque(c, P, 1046 + dx, 480, 214, 58, '审片优化', t, 24.874, 26.56, {
      fontSize: 34, bg: '#2cb67d', hi: '#a3ffcf', sh: '#145a3d'
    });

    const hx = local + lerp(350, 910, norm(t, 23.62, 26.56));
    const hj = Math.max(arcY(t, 24.04, 24.44, 58), arcY(t, 24.91, 25.31, 62));
    c.save(); c.translate(Math.round(local),0);
    drawCollectible(c, P, P.SPR.musicNote, 458, 464, 3, t, 24.186, 401);
    drawCollectible(c, P, P.SPR.musicNote, 633, 464, 3, t, 25.104, 402);
    c.restore();
    drawHero(c, P, hx, FEET_Y - hj, 4, hj > 2 ? 'jump' : 'run', false, t);
  };

  // --- ACT 5: 26.72-31.36 全流程跑通·通关升旗 & 成片开启 ---
  const act5 = (c, P, v, t, b, scr) => {
    const {local, sky:sx, ground} = tracking(t,2);
    P.drawSunnyHills(c, sx);
    drawSkyClouds(c, P, sx, 0.9);
    drawGround(c, P, ground);

    const inP = norm(t, 26.72, 27.02);
    const dx = Math.round((1 - easeOut(inP)) * 1180);
    const playFlash = clamp(1 - Math.abs(t - 30.10) / 0.28, 0, 1);

    const card = drawScrCard(c, P, scr, {
      maxW: 1040, maxH: 368, topY: 28, dx,
      fallbackW: 290, fallbackH: 102,
      innerBg: '#ffffff',
      flash: playFlash, flashColor: '#ffd84d'
    });
    if (t<30.10) {
      const k = easeOut(norm(t,28.4,28.72));
      focusRow(c,card,.852,.218,.264,'rgba(255,201,34,.13)','#ecae00',k);
      if(k>0) drawPointer(c,card.fx-34,card.iy+card.ih*.852,1,beatState(b,t).pulse);
    }
    drawBurstSafe(c, P, card.fx + card.fw - 28, card.fy + card.fh - 16, t, 30.10, 12, 48, 301);

    c.save(); c.translate(Math.round(local),0);
    P.drawHeroCastleSilhouette(c, 1086, 538, false);
    const raiseP = norm(t, 30.10, 30.92);
    drawFlagpole(c, P, 996, 408, 538, raiseP, Math.floor(t * 8));

    drawCollectible(c, P, P.SPR.filmGem, 306, 452, 3, t, 27.418, 501);
    drawCollectible(c, P, P.SPR.scissorsOpen, 473, 452, 3, t, 28.108, 502);
    drawCollectible(c, P, P.SPR.musicNote, 641, 452, 3, t, 28.800, 503);
    drawCollectible(c, P, P.SPR.qBlock, 808, 438, 3, t, 29.490, 504);

    let hx = lerp(146, 956, norm(t, 26.76, 30.10));
    let hj = Math.max(
      arcY(t, 27.24, 27.60, 56),
      arcY(t, 27.94, 28.30, 56),
      arcY(t, 28.62, 28.98, 56),
      arcY(t, 29.34, 29.74, 68),
      arcY(t, 30.58, 31.02, 54)
    );
    let hMode = hj > 2 ? 'jump' : t < 30.10 ? 'run' : 'idle';
    if (t >= 30.10) hx = 956;
    drawHero(c, P, hx, FEET_Y - hj, 4, hMode, false, t);

    c.restore();
    drawBurstSafe(c, P, 996, 416, t, 30.194, 18, 72, 510);
    drawBurstSafe(c, P, 1142, 430, t, 30.648, 18, 74, 511);
    if (t >= 30.648) {
      blitCenter(c, P, P.SPR.goldStar, 1044, 424 + Math.round(Math.sin(t * 8) * 4), 3, false);
    }

    drawPlaque(c, P, 226, 474, 154, 62, '出片', t, 30.194, 31.34, {
      fontSize: 36, bg: '#ffaa1d', hi: '#fff4a8', sh: '#994312'
    });
    drawBurstSafe(c, P, 226, 474, t, 30.194, 14, 56, 512);
    drawShutters(c, 1 - norm(t, 31.16, 31.36));
  };

  // --- ACT 6: 31.36-40.36 全真人 + 横版游戏世界压轴演出 ---
  const act6 = (c, P, v, t, b) => {
    const bs = beatState(b, t, 0.16);
    P.drawVideoSafe(c, v, 0, -133, W, H, 1.03, 865, 390);

    // 平淡口播冷色微对比 (33.24-34.96)，不遮脸、平滑过渡
    const dullIn = norm(t, 33.24, 33.54);
    const dullOut = 1 - norm(t, 34.96, 35.16);
    const dullAlpha = Math.min(dullIn, dullOut) * 0.28;
    if (dullAlpha > 0.005) {
      c.save();
      const vg = c.createRadialGradient(W / 2, 270, 220, W / 2, 320, 740);
      vg.addColorStop(0, 'rgba(20, 28, 44, 0)');
      vg.addColorStop(1, `rgba(18, 26, 44, ${dullAlpha.toFixed(3)})`);
      c.fillStyle = vg;
      c.fillRect(0, 0, W, GROUND_Y);
      c.restore();
    }

    // 高能节奏金光边框 (34.96-40.36)
    const energyP = norm(t, 34.96, 35.28);
    if (energyP > 0.01) {
      c.save();
      c.globalAlpha = energyP * (0.28 + bs.pulse * 0.22);
      rect(c, 0, 0, W, 6, '#ffd84d');
      rect(c, 0, GROUND_Y - 4, W, 4, '#ffe885');
      c.restore();
    }

    // 连续递增的横版滚动位移（平滑变速，无跳变）
    const worldX = (() => {
      let s = 0;
      const d1 = clamp(t - 31.36, 0, 1.88);
      const d2 = clamp(t - 33.24, 0, 1.72);
      const d3 = clamp(t - 34.96, 0, 2.54);
      const d4 = clamp(t - 37.50, 0, 0.80);
      s += d1 * 92 + d2 * 36 + d3 * 245 + easeOut(d4 / 0.80) * 260;
      return s;
    })();

    drawSkyClouds(c, P, worldX, 0.72, true);
    drawGround(c, P, worldX);

    // 左侧旧堡渐退 (31.36-33.5)
    const oldCastleX = Math.round(22 - (t - 31.36) * 92);
    if (oldCastleX > -220) {
      P.drawHeroCastleSilhouette(c, oldCastleX, 538, true);
    }

    // 平淡期单个普通拍板缓缓掠过 (33.24-34.96)
    if (t >= 33.24 && t < 35.06) {
      const cx = lerp(1180, 920, norm(t, 33.24, 34.96));
      c.save();
      c.globalAlpha = clamp(1 - norm(t, 34.86, 35.06), 0, 0.75);
      blitCenter(c, P, P.SPR.clapperClosed, cx, 476, 3, false);
      c.restore();
    }

    // 两侧跟拍律动柱 (34.96-40.36)
    drawSideEq(c, t, bs.pulse, energyP * 0.9);

    // 节奏大片期高速道具拾取 (35.10-37.50)
    const runnerItems = [
      { spr: P.SPR.scissorsOpen, hitT: 35.490, seed: 601 },
      { spr: P.SPR.musicNote, hitT: 36.414, seed: 602 },
      { spr: P.SPR.filmGem, hitT: 36.874, seed: 603 },
      { spr: P.SPR.goldStar, hitT: 37.336, seed: 604 }
    ];
    for (let i = 0; i < runnerItems.length; i++) {
      const it = runnerItems[i];
      const dt = it.hitT - t;
      const hxAtHit = lerp(390, 520, norm(it.hitT, 34.96, 37.50));
      const ix = hxAtHit + dt * 260 + 900 * (1 - easeOut(norm(t, 34.96, 35.40)));
      if (dt > -0.85 && ix < W + 60) {
        drawCollectible(c, P, it.spr, dt > 0 ? ix : hxAtHit, 468, 3, t, it.hitT, it.seed);
      }
    }

    // 右侧新关城堡与传送门滑入 (37.50-40.36)
    const gateSlide = easeOut(norm(t, 37.50, 38.30));
    if (gateSlide > 0.005) {
      const gateX = Math.round(lerp(1380, 1022, gateSlide));
      P.drawHeroCastleSilhouette(c, gateX + 86, 538, false);
      drawWarpGate(c, P, gateX, 538, t, bs.pulse);
      P.drawHeroBanner(c, gateX + 128, 396, Math.floor(t * 9));
    }

    // 小人全程连续轨迹（无瞬移）
    let hx = 110, hy = FEET_Y, mode = 'run', runHz = 11, visible = true;
    if (t < 33.24) {
      hx = lerp(110, 310, norm(t, 31.36, 33.24));
      mode = 'run';
      runHz = 9;
    } else if (t < 34.96) {
      hx = lerp(310, 390, norm(t, 33.24, 34.96));
      mode = 'run';
      runHz = 5;
    } else if (t < 37.50) {
      hx = lerp(390, 520, norm(t, 34.96, 37.50));
      const hj = Math.max(
        arcY(t, 35.34, 35.66, 62),
        arcY(t, 36.23, 36.59, 68),
        arcY(t, 36.70, 37.04, 72),
        arcY(t, 37.18, 37.48, 56)
      );
      hy = FEET_Y - hj;
      mode = hj > 2 ? 'jump' : 'run';
      runHz = 14;
    } else if (t < 38.30) {
      hx = lerp(520, 300, easeInOut(norm(t, 37.50, 38.30)));
      mode = 'run';
      runHz = 10;
    } else if (t < 38.84) {
      hx = 300;
      mode = 'brace';
      if (Math.floor(t * 14) % 2 === 0) {
        blitCenter(c, P, P.SPR.spark, 266, FEET_Y - 18, 3, false);
        blitCenter(c, P, P.SPR.spark, 334, FEET_Y - 26, 2, true);
      }
    } else if (t < 39.32) {
      hx = lerp(300, 824, easeIn(norm(t, 38.84, 39.32)));
      mode = 'run';
      runHz = 16;
      drawSpeedLines(c, hx, hy, t);
    } else if (t < 39.96) {
      const jp = norm(t, 39.32, 39.96);
      hx = lerp(824, 1054, jp);
      hy = FEET_Y - arcY(t, 39.32, 39.96, 128);
      mode = 'jump';
      drawSpeedLines(c, hx, hy, t);
    } else {
      visible = false;
    }

    if (visible) {
      drawHero(c, P, hx, hy, 4, mode, false, t, { runHz });
    }

    // 关键短牌精确卡点（不提前出、不遮脸、不挡字幕）
    drawPlaque(c, P, 196, 224, 220, 76, '节奏感', t, 36.32, 37.84, {
      fontSize: 44, bg: '#16b8c4', hi: '#9cf9ff', sh: '#0c5c6e'
    });
    drawBurstSafe(c, P, 196, 224, t, 36.32, 18, 86, 363);
    if (t >= 36.32 && t < 37.80) {
      blitCenter(c, P, P.SPR.musicNote, 84, 178 - Math.round(bs.pulse * 10), 3, false);
    }

    drawPlaque(c, P, 1084, 224, 214, 82, '大片!', t, 36.86, 37.84, {
      fontSize: 48, bg: '#ff9b1a', hi: '#fff4a6', sh: '#9c3b10'
    });
    drawBurstSafe(c, P, 1084, 224, t, 36.86, 22, 96, 368);
    if (t >= 36.86 && t < 37.80) {
      blitCenter(c, P, P.SPR.clapperClosed, 1196, 176 - Math.round(bs.pulse * 10), 3, false);
    }

    drawPlaque(c, P, 196, 214, 188, 76, '直接', t, 38.84, 40.50, {
      fontSize: 46, bg: '#ff6b35', hi: '#ffd4a3', sh: '#8f250c'
    });
    drawBurstSafe(c, P, 196, 214, t, 38.84, 16, 76, 388);

    drawPlaque(c, P, 1084, 214, 214, 84, '开始!', t, 39.10, 40.50, {
      fontSize: 48, bg: '#ffb800', hi: '#fff8b8', sh: '#9e4700'
    });
    drawBurstSafe(c, P, 1084, 214, t, 39.10, 22, 98, 391);

    // 跃入新关传送门收尾烟花
    drawBurstSafe(c, P, 1054, 476, t, 39.874, 26, 112, 399);
    drawBurstSafe(c, P, 1054, 420, t, 40.106, 18, 86, 401);

    drawShutters(c, norm(t, 31.36, 31.66));
  };

  window.nextScene = function (c, v, t, b, scr) {
    const P = getPx();
    c.save();
    c.imageSmoothingEnabled = false;
    if (t < 18.16) act1(c, P, v, t, b, scr);
    else if (t < 20.24) act2(c, P, v, t, b);
    else if (t < 23.56) act3(c, P, v, t, b, scr);
    else if (t < 26.72) act4(c, P, v, t, b, scr);
    else if (t < 31.36) act5(c, P, v, t, b, scr);
    else act6(c, P, v, t, b);
    c.restore();
  };
})();
