/*
 * 37.84-38.48 「话不多说」：承接上一帧 H.cinema(c,v,t,640,46,900,0)，人物居中稳住，无多余晃动与提前露底
 * 38.48-38.84 「我们」(拍点38.500)：镜头平稳推拉重构图，人物右移至(915,56,840)，留出左侧片场前景
 * 38.84-39.20 「直接」(拍点38.958)：写实斜透视木质场记板带快门拖影自左下前景快递入画，仅现粉笔片名「字里有戏」
 * 39.20-39.52 「开始」(抬手39.20/指板39.40/拍点39.184,39.422)：上拍杆绕左端金属铆钉掀开，人物食指指向拍口，下区粉笔写出「开始」
 * 39.52-39.644 「开始」(强拍39.644)：木拍杆加速下劈，在39.644秒最近的画面合板
 * 39.644-39.874 「开始」(反弹与光影回应)：两次细微木拍反弹、手持微震缓冲、缝隙暖光与粉笔灰微粒、电影暖光扫过板面与人物
 * 39.874-40.36 「收尾」(强拍39.874)：合板与光影稳稳定格，人物自然说完并落手，不切黑
 */
(() => {
  const W = 416, BH = 44, BODY_H = 276, PX = 22, PY = -16, DX = 12, DY = 4;
  const CLAP = Math.round(39.644 * 25) / 25, SETTLE = 39.874;
  const FONT = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
  const ss = (a, b, x) => { const u = cl((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const io = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const cv = (w, h) => { const el = document.createElement('canvas'); el.width = w; el.height = h; return el; };

  const A = build();
  function build() {
    let s = 20261227;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

    const makeChalk = (w, h, txt, sz, gap, col, underline) => {
      const m = cv(w, h), x = m.getContext('2d');
      x.font = `600 ${sz}px ${FONT}`;
      x.textAlign = 'center'; x.textBaseline = 'middle';
      const chars = [...txt], span = (chars.length - 1) * gap, cy = underline ? h * 0.43 : h * 0.52;
      const drawChars = (ox, oy, a, blur) => {
        x.save(); x.globalAlpha = a; x.fillStyle = col;
        if (blur) { x.shadowColor = col; x.shadowBlur = blur; }
        chars.forEach((ch, i) => x.fillText(ch, w / 2 - span / 2 + i * gap + ox, cy + oy + (i % 2 ? -1.1 : 1.1)));
        x.restore();
      };
      drawChars(0, 0, 0.28, 7);
      drawChars(0, 0, 0.9, 0);
      drawChars(0.8, -0.5, 0.45, 0);
      if (underline) {
        x.save(); x.strokeStyle = col; x.lineCap = 'round';
        for (let k = 0; k < 2; k++) {
          x.globalAlpha = k ? 0.4 : 0.78; x.lineWidth = k ? 2 : 4.2;
          x.beginPath(); x.moveTo(w * 0.22, h * 0.8 + k);
          x.quadraticCurveTo(w * 0.51, h * 0.75 + k, w * 0.78, h * 0.785 - k);
          x.stroke();
        }
        x.restore();
      }
      x.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 420; i++) {
        x.fillStyle = `rgba(0,0,0,${(0.14 + rnd() * 0.34).toFixed(2)})`;
        x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 1.6, 0.9 + rnd() * 1.4);
      }
      x.globalCompositeOperation = 'source-over';
      return m;
    };

    const makeBar = dir => {
      const m = cv(W, BH), x = m.getContext('2d');
      x.beginPath(); x.moveTo(5, 0); x.lineTo(W, 0); x.lineTo(W, BH);
      x.lineTo(5, BH); x.quadraticCurveTo(0, BH, 0, BH - 5);
      x.lineTo(0, 5); x.quadraticCurveTo(0, 0, 5, 0); x.closePath(); x.clip();
      x.fillStyle = '#e7dfd0'; x.fillRect(0, 0, W, BH);
      for (let i = -2; i < 9; i++) {
        const bx = 54 + i * 62;
        x.fillStyle = i & 1 ? '#ece5d6' : '#16191d';
        x.beginPath();
        x.moveTo(bx, 0); x.lineTo(bx + 34, 0);
        x.lineTo(bx + 34 + dir * 24, BH); x.lineTo(bx + dir * 24, BH);
        x.closePath(); x.fill();
      }
      x.fillStyle = '#171a1f'; x.fillRect(0, 0, 56, BH);
      for (let i = 0; i < 95; i++) {
        x.fillStyle = i % 3 ? 'rgba(65,48,30,0.065)' : 'rgba(255,248,232,0.05)';
        x.fillRect(rnd() * W, rnd() * BH, 28 + rnd() * 130, 1);
      }
      const g = x.createLinearGradient(0, 0, 0, BH);
      g.addColorStop(0, 'rgba(255,246,226,0.22)'); g.addColorStop(0.14, 'rgba(255,255,255,0)');
      g.addColorStop(0.84, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.34)');
      x.fillStyle = g; x.fillRect(0, 0, W, BH);
      return m;
    };

    const makeBoard = () => {
      const m = cv(W, BODY_H), x = m.getContext('2d');
      const bg = x.createLinearGradient(W, 0, 0, BODY_H);
      bg.addColorStop(0, '#252a31'); bg.addColorStop(0.55, '#1a1e24'); bg.addColorStop(1, '#121519');
      x.fillStyle = bg; x.fillRect(0, 0, W, BODY_H);
      for (let i = 0; i < 7; i++) {
        const rx = 70 + rnd() * (W - 140), ry = 105 + rnd() * 145, rr = 55 + rnd() * 75;
        const rg = x.createRadialGradient(rx, ry, 4, rx, ry, rr);
        rg.addColorStop(0, `rgba(224,230,238,${(0.02 + rnd() * 0.028).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(224,230,238,0)');
        x.fillStyle = rg; x.fillRect(rx - rr, ry - rr, rr * 2, rr * 2);
      }
      for (let i = 0; i < 520; i++) {
        x.fillStyle = i % 3 ? 'rgba(245,242,234,0.032)' : 'rgba(0,0,0,0.1)';
        x.fillRect(rnd() * W, rnd() * BODY_H, 1 + rnd() * 1.5, 1 + rnd() * 1.5);
      }
      for (let i = 0; i < 34; i++) {
        x.fillStyle = 'rgba(255,250,240,0.018)';
        x.fillRect(rnd() * W, rnd() * BODY_H, 60 + rnd() * 180, 1);
      }
      x.strokeStyle = 'rgba(232,228,218,0.36)'; x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(22, 84); x.lineTo(W - 22, 84); x.stroke();
      x.strokeStyle = 'rgba(232,228,218,0.14)'; x.lineWidth = 1;
      x.beginPath(); x.moveTo(22, 89); x.lineTo(W - 22, 89);
      x.moveTo(34, 232); x.lineTo(W - 34, 232); x.stroke();
      x.strokeStyle = 'rgba(255,244,224,0.12)'; x.strokeRect(1.5, 1.5, W - 3, BODY_H - 3);
      x.drawImage(makeChalk(360, 74, '字里有戏', 37, 54, '#eeebe2', false), (W - 360) / 2, 7);
      return m;
    };

    const dust = Array.from({ length: 10 }, (_, i) => ({
      x: 68 + i * 35 + (rnd() - 0.5) * 14,
      vx: (rnd() - 0.22) * 34, vy: -(12 + rnd() * 28),
      r: 1.2 + rnd() * 2.1, a: 0.45 + rnd() * 0.4
    }));

    return {
      topBar: makeBar(-1), botBar: makeBar(1), board: makeBoard(),
      start: makeChalk(360, 146, '开始', 88, 118, '#f8f4e8', true), dust
    };
  }

  function drawEdge(c, x, y, h) {
    const g = c.createLinearGradient(x, y, x + DX, y + h);
    g.addColorStop(0, '#c8ad86'); g.addColorStop(0.45, '#9d805c'); g.addColorStop(1, '#5e4933');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + DX, y + DY);
    c.lineTo(x + DX, y + h + DY); c.lineTo(x, y + h); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(42,28,16,0.38)'; c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x + DX * 0.36, y + DY * 0.36); c.lineTo(x + DX * 0.36, y + h + DY * 0.36);
    c.moveTo(x + DX * 0.7, y + DY * 0.7); c.lineTo(x + DX * 0.7, y + h + DY * 0.7);
    c.stroke();
    c.strokeStyle = 'rgba(255,234,198,0.28)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x + 0.5, y); c.lineTo(x + 0.5, y + h); c.stroke();
  }

  function screw(c, x, y, r, ang) {
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.arc(1.2, 1.5, r + 1.8, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(220,210,192,0.45)'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(0, 0, r + 1.1, 0, Math.PI * 2); c.stroke();
    const g = c.createRadialGradient(-r * 0.35, -r * 0.35, 0.5, 0, 0, r);
    g.addColorStop(0, '#eef0f3'); g.addColorStop(0.45, '#9ea5ae'); g.addColorStop(1, '#393f47');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
    c.rotate(ang); c.strokeStyle = 'rgba(20,22,26,0.75)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-r * 0.68, 0); c.lineTo(r * 0.68, 0); c.stroke();
    c.restore();
  }

  function drawHinge(c, sheen) {
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.48)'; c.shadowBlur = 8; c.shadowOffsetX = 3; c.shadowOffsetY = 3;
    const g = c.createLinearGradient(0, -34, 62, 46);
    g.addColorStop(0, '#4f5761'); g.addColorStop(0.45, '#2b3037'); g.addColorStop(1, '#1c2025');
    c.fillStyle = g;
    c.beginPath(); c.arc(PX, PY, 18, Math.PI, 0, false);
    c.lineTo(44, -1); c.lineTo(62, 6); c.lineTo(62, 46); c.lineTo(0, 46); c.lineTo(0, -4);
    c.closePath(); c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = `rgba(255,235,204,${(0.24 + sheen * 0.28).toFixed(2)})`; c.lineWidth = 1.1; c.stroke();
    screw(c, PX, PY, 6.2, -0.55);
    screw(c, 16, 28, 4.2, 0.45);
    screw(c, 46, 28, 4.2, -0.95);
    c.restore();
  }

  function drawUpper(c, ang, sheen, alpha) {
    c.save();
    if (alpha < 1) c.globalAlpha *= alpha;
    c.translate(PX, PY); c.rotate(-ang); c.translate(-PX, -PY);
    if (ang > 0.008) {
      c.fillStyle = '#cbb796';
      c.beginPath(); c.moveTo(20, 0); c.lineTo(W, 0);
      c.lineTo(W + DX, DY); c.lineTo(20 + DX, DY); c.closePath(); c.fill();
    }
    drawEdge(c, W, -BH, BH);
    c.drawImage(A.topBar, 0, -BH);
    if (sheen > 0) {
      c.fillStyle = `rgba(255,232,188,${(sheen * 0.16).toFixed(3)})`;
      c.fillRect(0, -BH, W, BH);
    }
    c.restore();
  }

  window.retakeSlate = function (c, v, t, H) {
    const pan = io(cl((t - 38.48) / 0.7, 0, 1));
    const dt = t - CLAP, u = cl(dt / (SETTLE - CLAP), 0, 1);
    const cx = 640 + 275 * pan, top = 46 + 10 * pan, height = 900 - 60 * pan;
    const glow = dt >= 0 ? 0.44 + 0.42 * (1 - u) * (1 - u) : 0.12 * ss(38.48, 39.44, t);
    H.cinema(c, v, t, cx, top, height, glow);
    if (t < 38.84) return;


    const ent = cl((t - 38.84) / 0.34, 0, 1);
    const eEase = 1 - Math.pow(1 - ent, 3.2) + Math.sin(ent * Math.PI * 1.5) * Math.pow(1 - ent, 2) * 0.055;
    let ang = 0.085 + 0.045 * Math.sin(ent * Math.PI);
    if (t >= 39.2 && t < 39.52) {
      ang = 0.085 + 0.35 * io(cl((t - 39.2) / 0.26, 0, 1)) + 0.022 * ss(39.44, 39.52, t);
    } else if (t >= 39.52 && dt < 0) {
      ang = 0.457 * (1 - Math.pow(cl((t - 39.52) / (CLAP - 39.52), 0, 1), 2.4));
    } else if (dt >= 0) {
      ang = dt < 0.095 ? Math.sin((dt / 0.095) * Math.PI) * 0.056
        : dt < 0.165 ? Math.sin(((dt - 0.095) / 0.07) * Math.PI) * 0.013 : 0;
    }

    const env = dt >= 0 ? Math.pow(1 - u, 2) : 0;
    const recY = dt >= 0 ? Math.sin(dt * 30) * Math.exp(-10 * dt) * 11 * env : 0;
    const recR = dt >= 0 ? Math.sin(dt * 28) * Math.exp(-11 * dt) * 0.024 * env : 0;
    const sheen = dt >= 0 ? 0.32 + 0.68 * (1 - u) * (1 - u) : 0.12 * ss(39.0, 39.45, t);
    const ox = -88 * (1 - eEase), oy = 560 * (1 - eEase) + recY;
    const rot = 0.15 * (1 - eEase) + recR, sc = 1 + 0.065 * (1 - eEase);

    c.save();
    c.translate(94 + ox, 250 + oy);
    c.transform(0.985, -0.058, 0.032, 0.992, 0, 0);
    c.rotate(rot); c.scale(sc, sc);

    c.save();
    c.shadowColor = 'rgba(0,0,0,0.62)'; c.shadowBlur = 34; c.shadowOffsetX = 12; c.shadowOffsetY = 20;
    c.fillStyle = '#0e1013'; c.fillRect(2, 2, W + 4, BH + BODY_H - 2);
    c.restore();

    drawEdge(c, W, 0, BH + BODY_H);
    c.fillStyle = '#2d231a';
    c.beginPath(); c.moveTo(0, BH + BODY_H); c.lineTo(W, BH + BODY_H);
    c.lineTo(W + DX, BH + BODY_H + DY); c.lineTo(DX, BH + BODY_H + DY); c.closePath(); c.fill();

    c.drawImage(A.board, 0, BH);
    if (t >= 39.2) {
      const rv = cl((t - 39.2) / 0.24, 0, 1), rw = 360 * (1 - Math.pow(1 - rv, 2.2));
      c.save();
      c.beginPath(); c.rect(28, BH + 96, rw, 152); c.clip();
      c.globalAlpha = cl(rv * 3.2, 0, 1);
      c.drawImage(A.start, (W - 360) / 2, BH + 98);
      if (dt >= 0) {
        c.globalAlpha = 0.22 * (1 - u) * (1 - u);
        c.drawImage(A.start, (W - 360) / 2, BH + 98);
      }
      c.restore();
    }

    if (dt >= 0) {
      c.save(); c.beginPath(); c.rect(0, BH, W, BODY_H); c.clip();
      const sw = 120 + (1 - u) * 320;
      const sg = c.createLinearGradient(sw - 140, BH, sw + 140, BH + BODY_H);
      sg.addColorStop(0, 'rgba(255,232,188,0)');
      sg.addColorStop(0.5, `rgba(255,232,188,${(0.05 + 0.16 * (1 - u)).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(255,232,188,0)');
      c.fillStyle = sg; c.fillRect(0, BH, W, BODY_H); c.restore();
    }

    c.drawImage(A.botBar, 0, 0);
    if (ang > 0.01) {
      c.fillStyle = 'rgba(236,220,190,0.45)'; c.fillRect(46, 0, W - 46, 2);
      c.fillStyle = `rgba(0,0,0,${(0.32 * (1 - ang / 0.5)).toFixed(2)})`; c.fillRect(54, 0, W - 54, 4);
    }

    drawUpper(c, ang, sheen, 1);
    drawHinge(c, sheen);

    if (dt >= 0 && u < 1) {
      const flash = Math.pow(1 - u, 2);
      const fg = c.createLinearGradient(50, 0, W, 0);
      fg.addColorStop(0, 'rgba(255,226,170,0)');
      fg.addColorStop(0.55, `rgba(255,230,178,${(0.75 * flash).toFixed(3)})`);
      fg.addColorStop(1, `rgba(255,244,210,${(0.9 * flash).toFixed(3)})`);
      c.fillStyle = fg; c.fillRect(50, -3, W - 48, 6);
      const drag = 1 - Math.exp(-11 * dt);
      A.dust.forEach(p => {
        c.fillStyle = `rgba(255,244,220,${(p.a * (1 - u)).toFixed(3)})`;
        c.beginPath(); c.arc(p.x + p.vx * drag, p.vy * drag, p.r * (1 - 0.35 * u), 0, Math.PI * 2); c.fill();
      });
    }
    c.restore();

    if (dt >= 0) H.grade(c, 0.08 + 0.24 * Math.pow(1 - u, 2.2), t);
  };
})();
