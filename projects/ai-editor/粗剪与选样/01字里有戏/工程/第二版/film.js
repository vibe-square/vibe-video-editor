/* 分镜（27.12–31.36，「一个人，三种片场」重剪）
 * 27.12–27.24 [678–680] 学会这一套(起) -> 调用 H.exitReview 收净旧工作台并抽出真人
 * 27.24–28.08 [681–702] 学会这一套     -> 衔接黑棚左人(cx274)，镜头平滑环绕重构图将真人定在摄影中心，黑胶片框边缘渐入
 * 28.08–29.44 [702–736] 以后不管什么素材 -> 28.28起真人胸前左手横扫拨动实体35mm齿孔胶片，28.568鼓点切入橘红落日湖山、29.268鼓点切入蓝调都市夜景散焦，同一人随景实时换光
 * 29.44–30.88 [736–772] 直接往里套就能出片 -> 29.88双手展开，30.08“套”推开胶片框至满屏并融进暗青暖光大片片场，30.58–30.92“出片”双手托起画面并于30.648触发空间光束与变形眩光高潮
 * 30.88–31.36 [772–783] 接下段        -> 光学高潮与大片布景自然退隐，真人平滑回归黑棚左侧(cx320 top54 height850)
 */
(function () {
  var W = 1280, H0 = 720, PITCH = 1344;
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lr(a, b, p) { return a + (b - a) * p; }
  function sm(a, b, x) { var p = cl((x - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); }
  function eio(p) { p = cl(p, 0, 1); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function eioV(p) { p = cl(p, 0, 1); return p <= 0 || p >= 1 ? 0 : (p < 0.5 ? 4 * p * p : 4 * (1 - p) * (1 - p)); }
  function mkC(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  function mkRng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function makeSunset() {
    var cv = mkC(W, H0), c = cv.getContext('2d'), R = mkRng(4207), hy = 434, sx = 768, sy = 394;
    var sky = c.createLinearGradient(0, 0, 0, hy);
    sky.addColorStop(0, '#161121'); sky.addColorStop(0.28, '#461C29'); sky.addColorStop(0.58, '#A93A23');
    sky.addColorStop(0.84, '#EA7B33'); sky.addColorStop(1, '#FECA74');
    c.fillStyle = sky; c.fillRect(0, 0, W, hy);
    for (var i = 0; i < 24; i++) {
      var cx = R() * W, cy = 48 + R() * 250, rw = 160 + R() * 280, rh = 16 + R() * 34;
      c.save(); c.translate(cx, cy); c.scale(1, rh / rw);
      var cg = c.createRadialGradient(0, 0, 10, 0, 0, rw);
      cg.addColorStop(0, cy > 190 ? 'rgba(255,172,88,0.22)' : 'rgba(66,26,38,0.34)');
      cg.addColorStop(0.65, 'rgba(182,66,34,0.12)'); cg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = cg; c.beginPath(); c.arc(0, 0, rw, 0, 6.283); c.fill(); c.restore();
    }
    var sun = c.createRadialGradient(sx, sy, 6, sx, sy, 420);
    sun.addColorStop(0, 'rgba(255,248,220,0.96)'); sun.addColorStop(0.11, 'rgba(255,204,110,0.78)');
    sun.addColorStop(0.36, 'rgba(238,104,38,0.34)'); sun.addColorStop(1, 'rgba(220,70,28,0)');
    c.fillStyle = sun; c.fillRect(0, 0, W, hy + 40);

    var layers = [
      { y: 344, a: 74, f: 0.0042, s: 1.3, c1: '#A14630', c2: '#D8753D', mist: 0.24 },
      { y: 364, a: 68, f: 0.0056, s: 3.7, c1: '#6D2A27', c2: '#9E452F', mist: 0.20 },
      { y: 386, a: 58, f: 0.0068, s: 7.1, c1: '#421A20', c2: '#632926', mist: 0.16 },
      { y: 408, a: 46, f: 0.0085, s: 11.4, c1: '#230F16', c2: '#38171D', mist: 0.11 },
      { y: 428, a: 54, f: 0.0048, s: 16.2, c1: '#10080D', c2: '#1A0C12', mist: 0, edge: true }
    ];
    for (var li = 0; li < layers.length; li++) {
      var L = layers[li];
      c.beginPath(); c.moveTo(0, hy);
      for (var x = 0; x <= W; x += 6) {
        var n = Math.sin(x * L.f + L.s) * 0.50 + Math.sin(x * L.f * 2.17 + L.s * 2.3) * 0.28 +
          Math.sin(x * L.f * 4.7 + L.s * 4.1) * 0.14 + Math.cos(x * L.f * 9.3 + L.s) * 0.08;
        var valley = L.edge ? (1 - Math.exp(-Math.pow((x - 640) / 410, 2))) * 1.35 : (0.55 + 0.45 * Math.abs((x - sx) / 680));
        c.lineTo(x, L.y - (n * 0.5 + 0.5) * L.a * valley);
      }
      c.lineTo(W, hy); c.closePath();
      var mg = c.createLinearGradient(0, L.y - L.a, 0, hy);
      mg.addColorStop(0, L.c1); mg.addColorStop(1, L.c2);
      c.fillStyle = mg; c.fill();
      if (L.mist) {
        var hz = c.createLinearGradient(0, hy - 58, 0, hy);
        hz.addColorStop(0, 'rgba(255,168,86,0)'); hz.addColorStop(1, 'rgba(255,168,86,' + L.mist + ')');
        c.fillStyle = hz; c.fillRect(0, hy - 58, W, 58);
      }
    }
    var lake = c.createLinearGradient(0, hy, 0, H0);
    lake.addColorStop(0, '#D46D32'); lake.addColorStop(0.24, '#7A2D24');
    lake.addColorStop(0.62, '#2B131A'); lake.addColorStop(1, '#0C080E');
    c.fillStyle = lake; c.fillRect(0, hy, W, H0 - hy);
    var refG = c.createRadialGradient(sx, hy + 18, 12, sx, hy + 80, 320);
    refG.addColorStop(0, 'rgba(255,220,140,0.62)'); refG.addColorStop(0.45, 'rgba(242,126,46,0.24)'); refG.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = refG; c.fillRect(0, hy, W, H0 - hy);
    for (var r = 0; r < 230; r++) {
      var p = Math.pow(R(), 1.6), ry = hy + 3 + p * (H0 - hy - 14);
      var spread = 46 + p * 340, rx = sx + (R() - 0.5) * spread * 2;
      var rw2 = (14 + R() * 64) * (0.4 + p * 1.1), rh2 = 1 + p * 2.4;
      var dist = Math.abs(rx - sx) / (spread + 1);
      c.fillStyle = dist < 0.36 ? 'rgba(255,232,168,' + (0.42 * (1 - p * 0.55)).toFixed(2) + ')' : 'rgba(248,142,64,' + (0.20 * (1 - p * 0.6)).toFixed(2) + ')';
      c.fillRect(rx - rw2 / 2, ry, rw2, rh2);
    }
    var vig = c.createRadialGradient(W / 2, H0 / 2, 220, W / 2, H0 / 2, 820);
    vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(6,4,8,0.58)');
    c.fillStyle = vig; c.fillRect(0, 0, W, H0);
    return cv;
  }

  function makeCity() {
    var cv = mkC(W, H0), c = cv.getContext('2d'), R = mkRng(9103);
    var sky = c.createLinearGradient(0, 0, 0, H0);
    sky.addColorStop(0, '#050A17'); sky.addColorStop(0.42, '#0D213E');
    sky.addColorStop(0.76, '#1B3F62'); sky.addColorStop(1, '#081220');
    c.fillStyle = sky; c.fillRect(0, 0, W, H0);
    var cityGlow = c.createRadialGradient(640, 560, 40, 640, 560, 640);
    cityGlow.addColorStop(0, 'rgba(72,168,214,0.22)'); cityGlow.addColorStop(0.55, 'rgba(232,148,74,0.12)'); cityGlow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = cityGlow; c.fillRect(0, 0, W, H0);

    var planes = [
      { n: 26, minH: 180, maxH: 390, col: '#0E2039', winA: 0.34, wS: 3, gap: 6, sideOnly: false },
      { n: 18, minH: 230, maxH: 480, col: '#091527', winA: 0.62, wS: 4.5, gap: 9, sideOnly: false },
      { n: 8, minH: 340, maxH: 590, col: '#050B16', winA: 0.78, wS: 6, gap: 12, sideOnly: true }
    ];
    for (var pi = 0; pi < planes.length; pi++) {
      var P = planes[pi];
      for (var bi = 0; bi < P.n; bi++) {
        var bw = 54 + R() * 112, bh = P.minH + R() * (P.maxH - P.minH);
        var bx = P.sideOnly ? (bi < P.n / 2 ? -20 + R() * 290 : 940 + R() * 320) : -30 + (bi / P.n) * (W + 40) + (R() - 0.5) * 44;
        var by = H0 - bh;
        c.fillStyle = P.col; c.fillRect(bx, by, bw, bh);
        if (R() > 0.55) c.fillRect(bx + bw * 0.16, by - 18 - R() * 28, bw * 0.68, 34);
        c.fillStyle = 'rgba(92,184,228,0.10)'; c.fillRect(bx, by, 1.5, bh);
        var cols = Math.max(2, Math.floor((bw - 14) / P.gap)), rows = Math.floor((bh - 30) / (P.gap * 1.18));
        for (var rr2 = 0; rr2 < rows; rr2++) {
          var flLit = R() > 0.66;
          for (var cc = 0; cc < cols; cc++) {
            if (!(flLit ? R() > 0.32 : R() > 0.87)) continue;
            var wx = bx + 8 + cc * P.gap, wy = by + 16 + rr2 * P.gap * 1.18, warm = R() > 0.28;
            c.fillStyle = warm ? 'rgba(255,' + ((192 + R() * 44) | 0) + ',126,' + (P.winA * (0.45 + R() * 0.55)).toFixed(2) + ')'
              : 'rgba(132,216,244,' + (P.winA * (0.35 + R() * 0.5)).toFixed(2) + ')';
            c.fillRect(wx, wy, P.wS, P.wS * 0.72);
          }
        }
      }
      var mist = c.createLinearGradient(0, 440, 0, H0);
      mist.addColorStop(0, 'rgba(14,34,60,0)'); mist.addColorStop(1, 'rgba(10,24,44,' + (0.28 - pi * 0.06).toFixed(2) + ')');
      c.fillStyle = mist; c.fillRect(0, 440, W, H0 - 440);
    }
    var palette = [[255, 178, 86], [255, 224, 152], [92, 212, 236], [238, 92, 78], [164, 218, 250]];
    for (var k = 0; k < 72; k++) {
      var near = k > 54, rad = near ? 26 + R() * 44 : 7 + R() * 20;
      var kx = near ? (R() > 0.5 ? 20 + R() * 340 : 920 + R() * 340) : R() * W;
      var ky = near ? 240 + R() * 420 : 350 + R() * 330;
      var col = palette[(R() * palette.length) | 0], al = near ? 0.18 + R() * 0.14 : 0.22 + R() * 0.28;
      var bg = c.createRadialGradient(kx, ky, rad * 0.12, kx, ky, rad);
      bg.addColorStop(0, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (al * 0.65).toFixed(2) + ')');
      bg.addColorStop(0.76, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + al.toFixed(2) + ')');
      bg.addColorStop(0.92, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (al * 1.25).toFixed(2) + ')');
      bg.addColorStop(1, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0)');
      c.fillStyle = bg; c.beginPath(); c.arc(kx, ky, rad, 0, 6.283); c.fill();
    }
    var vig = c.createRadialGradient(W / 2, H0 / 2, 240, W / 2, H0 / 2, 820);
    vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(3,7,14,0.62)');
    c.fillStyle = vig; c.fillRect(0, 0, W, H0);
    return cv;
  }

  function makeRail() {
    var pitch = 48, cv = mkC(pitch, 54), c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, 0, 54);
    g.addColorStop(0, '#07080B'); g.addColorStop(0.5, '#0F1116'); g.addColorStop(1, '#06070A');
    c.fillStyle = g; c.fillRect(0, 0, pitch, 54);
    c.fillStyle = 'rgba(255,255,255,0.07)'; c.fillRect(0, 52.5, pitch, 1.5); c.fillRect(0, 0, pitch, 1);
    rr(c, 13, 13, 22, 28, 5); c.fillStyle = 'rgba(230,224,214,0.11)'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 1; c.stroke();
    return cv;
  }

  var bgSunset = makeSunset(), bgCity = makeCity(), railTile = makeRail();
  var motes = (function () {
    var R = mkRng(7331), a = [];
    for (var i = 0; i < 16; i++) a.push({ s: i % 2 ? 1 : -1, y: 150 + R() * 410, r: 6 + R() * 18, d: 60 + R() * 240, a: 0.14 + R() * 0.26, c: i % 3 === 0 });
    return a;
  })();

  window.retakeFilm = function (c, v, t, H) {
    if (t < 27.24) { if (H.exitReview) H.exitReview(c, v, t); return; }
    var pCen = eio((t - 27.28) / 0.80);
    var s1 = eio((t - 28.32) / 0.36), s2 = eio((t - 29.02) / 0.36);
    var vFilm = Math.max(eioV((t - 28.32) / 0.36), eioV((t - 29.02) / 0.36));
    var pOpen = eio((t - 29.88) / 0.44), pHero = eio((t - 29.96) / 0.54);
    var pLift = eio((t - 29.88) / 0.72), pBack = eio((t - 30.88) / 0.44);
    var beatPeak = Math.pow(cl(1 - Math.abs(t - 30.648) / 0.30, 0, 1), 2);
    var pClimax = sm(30.30, 30.648, t) * (1 - pBack);
    var scrollX = (s1 + s2) * PITCH;

    H.studio(c);
    if (scrollX > 0.5 && pBack < 0.995) {
      c.save(); c.globalAlpha = 1 - pBack;
      var x0 = -scrollX, x1 = PITCH - scrollX, x2 = PITCH * 2 - scrollX;
      if (x0 + W > 0) { c.save(); c.translate(x0, 0); H.studio(c); c.restore(); }
      c.fillStyle = '#050608';
      c.fillRect(x0 + W, 0, PITCH - W, H0); c.fillRect(x1 + W, 0, PITCH - W, H0);
      if (x1 < W && x1 + W > 0) c.drawImage(bgSunset, x1, 0);
      if (x2 < W && x2 + W > 0) {
        var cSc = 1 + 0.06 * pHero;
        c.save(); c.translate(x2 + W / 2, H0 / 2); c.scale(cSc, cSc); c.drawImage(bgCity, -W / 2, -H0 / 2); c.restore();
      }
      if (vFilm > 0.04) {
        var barX = s2 > 0 ? x1 + W + 32 : x0 + W + 32;
        var lk = c.createLinearGradient(barX - 150, 0, barX + 150, 0);
        var lc = s2 > 0 ? '90,206,238,' : '255,148,58,';
        lk.addColorStop(0, 'rgba(' + lc + '0)'); lk.addColorStop(0.5, 'rgba(' + lc + (0.34 * vFilm).toFixed(2) + ')'); lk.addColorStop(1, 'rgba(' + lc + '0)');
        c.fillStyle = lk; c.fillRect(barX - 150, 0, 300, H0);
      }
      c.restore();
    }
    if (pHero > 0.004 && pBack < 0.995) {
      c.save(); c.globalAlpha = pHero * (1 - pBack);
      if (H.hero) H.hero(c, 0);
      c.globalCompositeOperation = 'screen';
      var shA = (0.28 + 0.34 * beatPeak) * pHero;
      var ray1 = c.createLinearGradient(1080, 60, 420, 640);
      ray1.addColorStop(0, 'rgba(255,196,112,' + shA.toFixed(2) + ')'); ray1.addColorStop(1, 'rgba(255,160,72,0)');
      c.fillStyle = ray1; c.beginPath(); c.moveTo(960, 0); c.lineTo(1280, 0); c.lineTo(740, H0); c.lineTo(280, H0); c.closePath(); c.fill();
      var ray2 = c.createLinearGradient(160, 620, 820, 120);
      ray2.addColorStop(0, 'rgba(78,206,232,' + (0.22 * pHero + 0.22 * beatPeak).toFixed(2) + ')'); ray2.addColorStop(1, 'rgba(78,206,232,0)');
      c.fillStyle = ray2; c.fillRect(0, 0, W, H0);
      var halo = c.createRadialGradient(640, 470, 60, 640, 470, 460);
      halo.addColorStop(0, 'rgba(255,212,138,' + (0.26 * pClimax).toFixed(2) + ')'); halo.addColorStop(1, 'rgba(255,212,138,0)');
      c.fillStyle = halo; c.fillRect(140, 80, 1000, 600);
      c.restore();
    }

    var wS = s1 * (1 - s2) * (1 - pBack), wN = s2 * (1 - pHero) * (1 - pBack), wH = pHero * (1 - pBack);
    var flt = (wS + wN + wH) < 0.002 ? 'contrast(1.1) saturate(1.1)' :
      'contrast(' + (1.10 + 0.03 * wS + 0.05 * wN + 0.04 * wH).toFixed(2) + ') saturate(' + (1.10 + 0.12 * wS - 0.05 * wN + 0.06 * wH).toFixed(2) +
      ') sepia(' + (0.16 * wS + 0.05 * wH).toFixed(2) + ') hue-rotate(' + (-7 * wS + 8 * wN).toFixed(1) + 'deg) brightness(' + (1 - 0.02 * wS - 0.05 * wN + 0.03 * wH).toFixed(2) + ')';
    var px = lr(lr(274, 640, pCen), 320, pBack);
    var ptop = lr(lr(lr(54, 62, pCen), 48, pLift), 54, pBack);
    var ph = lr(lr(lr(850, 820, pCen), 868, pLift), 850, pBack);
    // Match the two open palms on the spoken 出片, echoing 大片 in the opening.
    if(t>=30.56 && t<31.22){
      const u=1-Math.pow(1-sm(30.55,30.73,t),2);
      const leave=sm(31.0,31.21,t);
      c.save();
      c.globalAlpha=u*(1-leave);
      c.font='1000 274px "PingFang SC",sans-serif';
      c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
      c.fillStyle=c.strokeStyle='#ffedd0';c.lineWidth=8;
      for(const [ch,x] of [['出',223],['片',1054]]){
        const y=265+76*(1-u)-38*leave;
        c.strokeText(ch,x,y);c.fillText(ch,x,y)
      }
      c.restore();
    }
    H.shot(c, v, { cx: px, top: ptop, height: ph, cut: true, filter: flt });

    if (wS + wN > 0.01) {
      c.save(); c.globalCompositeOperation = 'screen';
      if (wS > 0.01) {
        var ws = c.createRadialGradient(840, 360, 30, 840, 360, 420);
        ws.addColorStop(0, 'rgba(255,168,78,' + (0.20 * wS).toFixed(2) + ')'); ws.addColorStop(1, 'rgba(255,120,40,0)');
        c.fillStyle = ws; c.fillRect(0, 0, W, H0);
      }
      if (wN > 0.01) {
        var wn = c.createRadialGradient(420, 380, 20, 420, 380, 420);
        wn.addColorStop(0, 'rgba(84,198,236,' + (0.18 * wN).toFixed(2) + ')'); wn.addColorStop(1, 'rgba(40,120,210,0)');
        c.fillStyle = wn; c.fillRect(0, 0, W, H0);
      }
      c.restore();
    }

    var filmA = sm(27.94, 28.22, t) * (1 - pOpen);
    if (filmA > 0.004) {
      c.save(); c.globalAlpha = filmA;
      var oy = 56 * pOpen, ox = -(scrollX % 48);
      for (var rx = ox - 48; rx < W + 48; rx += 48) {
        c.drawImage(railTile, rx, -oy);
        c.drawImage(railTile, rx, H0 - 54 + oy);
      }
      var sideW = 24 * (1 - pOpen);
      c.fillStyle = 'rgba(6,7,10,0.88)';
      c.fillRect(0, 54 - oy, sideW, H0 - 108 + oy * 2); c.fillRect(W - sideW, 54 - oy, sideW, H0 - 108 + oy * 2);
      c.restore();
    }

    var gradeA = cl(0.76 * pHero + 0.24 * beatPeak, 0, 1) * (1 - pBack);
    if (gradeA > 0.004 && H.grade) H.grade(c, gradeA, t);
    if (pClimax > 0.004) {
      c.save(); c.globalCompositeOperation = 'screen';
      var flA = (0.24 + 0.56 * beatPeak) * pClimax, flY = 446;
      var fl = c.createLinearGradient(60, flY, W - 60, flY);
      fl.addColorStop(0, 'rgba(92,216,242,0)'); fl.addColorStop(0.25, 'rgba(92,216,242,' + (0.34 * flA).toFixed(2) + ')');
      fl.addColorStop(0.5, 'rgba(255,232,172,' + (0.72 * flA).toFixed(2) + ')');
      fl.addColorStop(0.75, 'rgba(255,182,92,' + (0.42 * flA).toFixed(2) + ')'); fl.addColorStop(1, 'rgba(255,168,72,0)');
      c.fillStyle = fl; c.fillRect(60, flY - 2, W - 120, 4);
      var fl2 = c.createRadialGradient(640, flY, 6, 640, flY, 340);
      fl2.addColorStop(0, 'rgba(255,236,184,' + (0.36 * flA).toFixed(2) + ')'); fl2.addColorStop(1, 'rgba(255,180,86,0)');
      c.fillStyle = fl2; c.fillRect(280, flY - 90, 720, 180);
      for (var mi = 0; mi < motes.length; mi++) {
        var m = motes[mi], mx = 640 + m.s * (260 + m.d * (0.45 + 0.55 * pLift)), my = m.y - 26 * pClimax;
        var mg2 = c.createRadialGradient(mx, my, 1, mx, my, m.r);
        var mc = m.c ? '104,220,244,' : '255,204,122,';
        mg2.addColorStop(0, 'rgba(' + mc + (m.a * pClimax).toFixed(2) + ')'); mg2.addColorStop(1, 'rgba(' + mc + '0)');
        c.fillStyle = mg2; c.beginPath(); c.arc(mx, my, m.r, 0, 6.283); c.fill();
      }
      c.restore();
    }
  };
})();
