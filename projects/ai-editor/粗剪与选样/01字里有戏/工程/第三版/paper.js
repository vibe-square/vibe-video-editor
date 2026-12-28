// 取自电影感试映/工程/1-红叉版.js，保留原纸纹和笔触。
(()=>{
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

    const cardW = 580;
    const cardH = 340;
    const cardCanvas = makeCanvas(cardW, cardH);
    const cardCtx = cardCanvas.getContext("2d");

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


    return cache={cardW,cardH,cardCanvas,cardCtx,paperTex};
  }
  ensureCache();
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
  window.earlierPaper = renderManuscriptCard;
})();