/* 分镜（20.24–31.36，实操主剪）
 * 20.24 [506] 接下来全程实操             -> 黑棚左真人，右侧滑入黑曜石工作台（真实人声波形+下方连续AI输入录屏）
 * 21.60 [540] 从剪气口、加字幕、调节奏    -> 镜头推近全宽工作台；21.884于21.36–21.64语音低谷下刀吸合；22.808字幕落轨呼应typing选建议发送；23.730鼓点与播放头擦亮
 * 24.40 [610] 最后审片优化               -> 同屏切入单路实拍监视器与取景参数，标出24%过高头顶留白（无双人、无音乐列表）
 * 25.68 [642] 一步步带你跑通             -> 实操收紧放大人脸至148%、头顶留白8%不切发并居中，触发跑通确认
 * 27.12 [678] 学会这一套 / 28.08 [702] 以后不管什么素材 -> 切换白色原生result录屏电影级暗棚特写，完整呈现22条字幕已完成窗口
 * 29.44 [736] 直接往里套就能出片          -> 镜头轻推聚焦鼠标连续展开成片文件菜单，30.84–31.32平滑收回左人右空黑棚
 */
(function () {
  var F = '"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",sans-serif';
  var M = '"SF Mono",ui-monospace,Menlo,monospace';
  var HERO = { cx: 320, top: 54, height: 850, cut: true, filter: 'contrast(1.1) saturate(1.1)' };
  var grainCanvas = null, lastCtx = null, lastPat = null, bakedGrain = null;

  function cl(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lr(a, b, p) { return a + (b - a) * p; }
  function sm(a, b, x) { var p = cl((x - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); }
  function eo(p) { p = cl(p, 0, 1); return 1 - (1 - p) * (1 - p) * (1 - p); }
  function eio(p) { p = cl(p, 0, 1); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function tc(t) {
    var s = Math.max(0, t), m = (s / 60) | 0, sc = (s % 60) | 0, fr = Math.round((s - Math.floor(s)) * 25) % 25;
    return (m < 10 ? '0' : '') + m + ':' + (sc < 10 ? '0' : '') + sc + ':' + (fr < 10 ? '0' : '') + fr;
  }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function voiceAt(H, s) {
    var a = H && H.voice;
    return a && a.length ? a[cl((s * 50) | 0, 0, a.length - 1)] || 0 : 0;
  }
  function getGrain(c) {
    if (typeof OffscreenCanvas !== 'function') return null;
    if (!grainCanvas) {
      grainCanvas = new OffscreenCanvas(96, 96);
      var g = grainCanvas.getContext('2d'), h = 1337;
      for (var y = 0; y < 96; y += 2) for (var x = 0; x < 96; x += 2) {
        h = (h * 16807) % 2147483647;
        var v = (h & 255) > 128 ? 255 : 0;
        g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.035)';
        g.fillRect(x, y, 2, 2);
      }
    }
    if (lastCtx !== c) { lastCtx = c; lastPat = c.createPattern(grainCanvas, 'repeat'); }
    return lastPat;
  }
  function drawAmbient(c, k) {
    if (k <= 0.002) return;
    c.save();
    var g1 = c.createRadialGradient(260, 140, 20, 260, 140, 560);
    g1.addColorStop(0, 'rgba(224,168,92,' + (0.12 * k).toFixed(3) + ')');
    g1.addColorStop(1, 'rgba(224,168,92,0)');
    c.fillStyle = g1; c.fillRect(0, 0, 1280, 720);
    var g2 = c.createRadialGradient(1080, 520, 20, 1080, 520, 520);
    g2.addColorStop(0, 'rgba(72,198,218,' + (0.11 * k).toFixed(3) + ')');
    g2.addColorStop(1, 'rgba(72,198,218,0)');
    c.fillStyle = g2; c.fillRect(0, 0, 1280, 720);
    c.restore();
  }
  function drawShell(c, t, title, pills) {
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.68)'; c.shadowBlur = 18; c.shadowOffsetY = 18;
    rr(c, 44, 26, 1192, 582, 14);
    var bg = c.createLinearGradient(44, 26, 44, 608);
    bg.addColorStop(0, '#161923'); bg.addColorStop(1, '#0B0D13');
    c.fillStyle = bg; c.fill();
    c.shadowColor = 'transparent';
    if(!bakedGrain && typeof OffscreenCanvas==='function'){
      bakedGrain=new OffscreenCanvas(1192,582);
      var bgc=bakedGrain.getContext('2d');
      bgc.fillStyle=getGrain(bgc);bgc.fillRect(0,0,1192,582);
    }
    var pat = bakedGrain;
    if (pat) { c.save(); rr(c, 44, 26, 1192, 582, 14); c.clip(); c.drawImage(pat,44,26); c.restore(); }
    rr(c, 44, 26, 1192, 582, 14);
    c.strokeStyle = 'rgba(218,180,114,0.40)'; c.lineWidth = 1.2; c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.03)'; c.fillRect(45, 27, 1190, 44);
    c.fillStyle = 'rgba(218,180,114,0.18)'; c.fillRect(45, 70, 1190, 1);
    for (var i = 0; i < 3; i++) {
      c.beginPath(); c.arc(68 + i * 16, 48, 4.2, 0, 6.283);
      c.fillStyle = i === 0 ? 'rgba(218,180,114,0.65)' : 'rgba(246,241,231,0.22)'; c.fill();
    }
    c.textBaseline = 'middle'; c.textAlign = 'left';
    c.font = '600 22px ' + F; c.fillStyle = '#F5EFE6'; c.fillText(title, 124, 49);
    var px = 248;
    for (var j = 0; j < pills.length; j++) {
      var p = pills[j];
      c.font = '700 23px ' + F;
      var tw = c.measureText(p.label).width + 26;
      rr(c, px, 34, tw, 28, 6);
      c.fillStyle = p.active ? (p.cyan ? 'rgba(82,208,226,0.20)' : 'rgba(218,180,114,0.22)') : 'rgba(255,255,255,0.05)';
      c.fill();
      c.strokeStyle = p.active ? (p.cyan ? 'rgba(98,220,238,0.85)' : 'rgba(226,190,125,0.85)') : 'rgba(255,255,255,0.12)';
      c.lineWidth = 1; c.stroke();
      c.fillStyle = p.active ? (p.cyan ? '#8AEBF7' : '#F6DFB0') : 'rgba(245,239,230,0.52)';
      c.fillText(p.label, px + 13, 49);
      px += tw + 10;
    }
    c.textAlign = 'right'; c.font = '600 17px ' + M;
    c.fillStyle = 'rgba(226,190,125,0.88)'; c.fillText(tc(t), 1212, 49);
    c.restore();
  }
  function drawWorkstation(c, t, H) {
    var T0 = 20.80, T1 = 24.40, SPAN = 3.60, BX = 112, BW = 1094, G0 = 21.36, G1 = 21.64, GD = 0.28;
    function tx(s) { return BX + ((s - T0) / SPAN) * BW; }
    var pWarn = sm(21.62, 21.884, t), pCut = eo((t - 21.884) / 0.22), pSub = eo((t - 22.808) / 0.22), pBeat = sm(23.66, 23.73, t);
    var pills = [];
    if (t >= 21.884) pills.push({ label: '剪气口', active: t < 22.808, cyan: false });
    if (t >= 22.808) pills.push({ label: '加字幕', active: t < 23.73, cyan: false });
    if (t >= 23.73) pills.push({ label: '调节奏', active: true, cyan: true });
    drawShell(c, t, '全程实操', pills);

    c.save();
    rr(c, 68, 78, 1144, 198, 10); c.fillStyle = '#0A0C11'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 1; c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.03)'; c.fillRect(112, 79, BW, 24);
    c.font = '500 13px ' + M; c.textAlign = 'left'; c.textBaseline = 'middle';
    for (var s = 21; s <= 24; s += 0.5) {
      var rx = tx(s);
      c.fillStyle = 'rgba(245,239,230,0.34)'; c.fillRect(rx, 94, 1, 9);
      if (s % 1 === 0) c.fillText(s.toFixed(0) + 's', rx + 4, 89);
    }
    var hits = window.hits || [], bestSpark = 0;
    for (var hi = 0; hi < hits.length; hi++) {
      var hb = hits[hi];
      if (hb < T0 || hb > T1) continue;
      var hx = tx(hb), sp = pBeat > 0 && hb >= 23.7 ? Math.pow(cl(1 - Math.abs(t - hb) / 0.14, 0, 1), 2) : 0;
      if (sp > bestSpark) bestSpark = sp;
      c.fillStyle = pBeat > 0 && hb >= 23.7 ? 'rgba(98,220,238,' + (0.45 + 0.55 * sp).toFixed(2) + ')' : 'rgba(218,180,114,0.28)';
      c.fillRect(hx - 0.5, 96, 1, 7);
      if (pBeat > 0 && hb >= 23.7) {
        c.fillStyle = 'rgba(98,220,238,' + (0.10 + 0.24 * sp).toFixed(2) + ')';
        c.fillRect(hx - 0.5, 103, 1, 168);
        c.save(); c.translate(hx, 91); c.rotate(0.7854);
        var ds = 4 + 3 * sp;
        c.fillStyle = sp > 0.2 ? '#B5F6FF' : '#65D5E8';
        c.fillRect(-ds / 2, -ds / 2, ds, ds);
        c.restore();
      }
    }
    c.font = '700 14px ' + M; c.textAlign = 'center'; c.fillStyle = 'rgba(245,239,230,0.52)';
    c.fillText('A1', 90, 152); c.fillText('T1', 90, 236);

    c.save(); rr(c, BX, 108, BW, 88, 6); c.clip();
    c.fillStyle = '#0F131B'; c.fillRect(BX, 108, BW, 88);
    var xG0 = tx(G0), xRStart = tx(G1 - GD * pCut), pxPlay = tx(cl(t, T0, T1));
    function drawClip(x1, x2, shiftS) {
      if (x2 - x1 < 2) return;
      rr(c, x1 + 1, 111, x2 - x1 - 2, 82, 5);
      c.fillStyle = 'rgba(30,52,66,0.68)'; c.fill();
      c.strokeStyle = 'rgba(98,196,214,0.34)'; c.lineWidth = 1; c.stroke();
      for (var x = x1 + 5; x < x2 - 4; x += 6) {
        var sec = T0 + ((x - BX) / BW) * SPAN + shiftS;
        var amp = voiceAt(H, sec) / 100, bh = Math.max(4, amp * 68);
        var lit = pBeat > 0 && Math.abs(x - pxPlay) < 28 ? (1 - Math.abs(x - pxPlay) / 28) * (0.4 + 0.6 * bestSpark) : 0;
        c.fillStyle = lit > 0.05 ? 'rgba(138,235,247,' + (0.65 + 0.35 * lit).toFixed(2) + ')' : 'rgba(182,216,226,0.72)';
        c.fillRect(x, 152 - bh / 2, 3.2, bh);
      }
    }
    drawClip(BX, xG0, 0);
    if (pCut < 0.99) {
      var gw = xRStart - xG0;
      c.fillStyle = 'rgba(232,155,76,' + ((0.10 + 0.24 * pWarn) * (1 - pCut)).toFixed(3) + ')';
      c.fillRect(xG0, 110, gw, 84);
      for (var gx = xG0 + 4; gx < xRStart - 3; gx += 6) {
        var gs = T0 + ((gx - BX) / BW) * SPAN, gh = Math.max(3, (voiceAt(H, gs) / 100) * 68);
        c.fillStyle = 'rgba(232,175,112,' + (0.45 * (1 - pCut)).toFixed(2) + ')';
        c.fillRect(gx, 152 - gh / 2, 3, gh);
      }
      if (pWarn > 0.05) {
        c.fillStyle = 'rgba(240,185,105,' + (0.85 * pWarn * (1 - pCut)).toFixed(2) + ')';
        c.fillRect(xG0 - 1, 108, 2, 88); c.fillRect(xRStart - 1, 108, 2, 88);
      }
    }
    drawClip(xRStart, BX + BW, GD * pCut);
    if (pCut > 0.05) {
      var cutFlash = cl(1 - (t - 21.884) / 0.34, 0, 1);
      c.fillStyle = 'rgba(244,210,138,' + (0.55 + 0.45 * cutFlash).toFixed(2) + ')';
      c.fillRect(xG0 - 1, 108, 2, 88);
      c.strokeStyle = 'rgba(244,210,138,0.65)'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(xG0 - 6, 114); c.lineTo(xG0 + 6, 124); c.moveTo(xG0 + 6, 114); c.lineTo(xG0 - 6, 124); c.stroke();
    }
    c.restore();

    c.save(); rr(c, BX, 204, BW, 62, 6); c.clip();
    c.fillStyle = '#0E1118'; c.fillRect(BX, 204, BW, 62);
    if (pSub > 0.01) {
      var sy = 208 - (1 - pSub) * 14, subFlash = cl(1 - (t - 22.808) / 0.30, 0, 1);
      var segs = [[BX + 2, xG0 - 3, '全程实操'], [xG0 + 3, BX + BW - 2, '从剪气口、加字幕、调节奏']];
      c.globalAlpha = pSub;
      for (var si = 0; si < segs.length; si++) {
        var sg = segs[si];
        rr(c, sg[0], sy, sg[1] - sg[0], 54, 6);
        c.fillStyle = 'rgba(218,180,114,' + (0.16 + 0.16 * subFlash).toFixed(2) + ')'; c.fill();
        c.strokeStyle = 'rgba(232,196,130,' + (0.55 + 0.40 * subFlash).toFixed(2) + ')'; c.lineWidth = 1.2; c.stroke();
        c.fillStyle = '#E8C582'; c.fillRect(sg[0] + 6, sy, sg[1] - sg[0] - 12, 2.5);
        c.font = '600 24px ' + F; c.textAlign = 'left'; c.textBaseline = 'middle';
        c.fillStyle = '#FAF5EC'; c.fillText(sg[2], sg[0] + 14, sy + 28);
      }
    }
    c.restore();

    c.fillStyle = pBeat > 0 ? 'rgba(138,235,247,' + (0.75 + 0.25 * bestSpark).toFixed(2) + ')' : 'rgba(246,241,231,0.88)';
    c.fillRect(pxPlay - 1, 78, 2 + 1.5 * bestSpark, 194);
    if (bestSpark > 0.08) {
      var pg = c.createRadialGradient(pxPlay, 152, 2, pxPlay, 152, 54 * bestSpark + 14);
      pg.addColorStop(0, 'rgba(138,235,247,' + (0.45 * bestSpark).toFixed(2) + ')');
      pg.addColorStop(1, 'rgba(138,235,247,0)');
      c.fillStyle = pg; c.fillRect(pxPlay - 70, 78, 140, 194);
    }

    var sx = 68, sy2 = 288, sw = 1144, sh = 308;
    var sendGlow = sm(22.75, 23.0, t) * 0.45 + Math.pow(cl(1 - Math.abs(t - 24.186) / 0.22, 0, 1), 2) * 0.55;
    rr(c, sx, sy2, sw, sh, 10); c.fillStyle = '#080A0F'; c.fill();
    var tImg = H && H.screen ? H.screen('typing', t) : null;
    if (tImg) {
      var iw = tImg.naturalWidth || tImg.width, ih = tImg.naturalHeight || tImg.height;
      if (iw > 0 && ih > 0) {
        var sc = Math.min(sw / iw, sh / ih), dw = iw * sc, dh = ih * sc;
        var dx = sx + (sw - dw) / 2, dy = sy2 + (sh - dh) / 2;
        c.save(); rr(c, dx, dy, dw, dh, 8); c.clip();
        c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
        // Keep the recorded caret, Tab chip, prompt box and submission. Re-typeset
        // just the 8 px glyphs so that they survive a full-frame punch in.
        c.translate(dx,dy); c.scale(sc,sc);
        c.drawImage(tImg, 0, 0);
        c.globalCompositeOperation='difference';c.fillStyle='#fff';c.fillRect(0,0,iw,ih);
        c.globalCompositeOperation='lighter';c.fillStyle='#111620';c.fillRect(0,0,iw,ih);
        c.globalCompositeOperation='source-over';
        if (t<24.32) {
          var accepted=t>=22.84;
          c.fillStyle='#141923'; c.fillRect(accepted?17.8:20,15.4,accepted?110.5:108.3,15.2);
          c.textAlign='left'; c.textBaseline='middle';c.font='600 8.65px '+F;
          c.fillStyle=accepted?'#fff8e8':'#bcc3cb';
          c.fillText('就用02，把字幕加到视频中。',20,23.2,107.5);
          if(!accepted){
            c.globalCompositeOperation='lighter'; c.fillStyle='rgba(222,176,100,'+(.19+.55*sm(22.55,22.80,t))+')';
            rr(c,133.8,17.7,19.2,12.4,2);c.fill();
            c.globalCompositeOperation='source-over';c.fillStyle='#f9e4be';c.font='bold 7.4px '+M;c.textAlign='center';
            c.fillStyle=t<22.64?'#634722':'#ae7935';rr(c,134,18,19,12,2);c.fill();c.fillStyle='#ffedce';c.fillText('Tab',143.4,24.1);
          }
        }else{
          c.fillStyle='#141923';c.fillRect(20,15.4,108.3,15.2);
        }
        c.restore();
      }
    }
    rr(c, sx, sy2, sw, sh, 10);
    c.strokeStyle = 'rgba(226,190,125,' + (0.28 + 0.55 * sendGlow).toFixed(2) + ')';
    c.lineWidth = 1.2 + sendGlow; c.stroke();
    c.restore();
  }
  function drawReview(c, v, t, H, leaving) {
    var u = eio((t - 25.104) / 0.692), pOk = sm(25.80, 26.05, t), pConf = sm(26.26, 26.52, t);
    var zoom = lr(1.02, 1.48, u), headPx = lr(106, 34, u), offX = lr(-35, 0, u);
    var pills = [{ label: '调整构图', active: t < 25.68, cyan: false }];
    if (t >= 25.68) pills.push({ label: '复查', active: true, cyan: false });
    drawShell(c, t, '审片优化', pills);

    var mx = 68, my = 78, mw = 800, mh = 450;
    c.save();
    c.save(); rr(c, mx, my, mw, mh, 8); c.clip();
    c.fillStyle = '#080A0F'; c.fillRect(mx, my, mw, mh);
    if(!leaving) H.shot(c, v, {
      cx: mx + mw / 2 + offX, top: my + headPx,
      height: 820 * (mh / 1080) * zoom, cut: false, filter: 'contrast(1.08) saturate(1.08)'
    });
    var warnA = 1 - u;
    if (warnA > 0.02) {
      c.fillStyle = 'rgba(232,155,76,' + (0.20 * warnA).toFixed(3) + ')';
      c.fillRect(mx, my, mw, headPx);
    }
    c.strokeStyle = warnA > 0.25 ? 'rgba(240,178,98,0.85)' : 'rgba(226,190,125,0.68)';
    c.lineWidth = 1.2; c.setLineDash([6, 6]);
    c.beginPath(); c.moveTo(mx, my + headPx); c.lineTo(mx + mw, my + headPx); c.stroke();
    c.setLineDash([]);
    c.strokeStyle = 'rgba(246,241,231,0.16)'; c.lineWidth = 1;
    c.beginPath();
    c.moveTo(mx + mw / 2, my); c.lineTo(mx + mw / 2, my + mh);
    c.moveTo(mx, my + mh / 3); c.lineTo(mx + mw, my + mh / 3);
    c.stroke();
    var br = 18;
    c.strokeStyle = 'rgba(226,190,125,' + (0.42 + 0.48 * u).toFixed(2) + ')'; c.lineWidth = 2;
    [[mx + 14, my + 14, 1, 1], [mx + mw - 14, my + 14, -1, 1], [mx + 14, my + mh - 14, 1, -1], [mx + mw - 14, my + mh - 14, -1, -1]].forEach(function (b) {
      c.beginPath(); c.moveTo(b[0], b[1] + b[3] * br); c.lineTo(b[0], b[1]); c.lineTo(b[0] + b[2] * br, b[1]); c.stroke();
    });
    var headPct = Math.round((headPx / mh) * 100);
    rr(c, mx + mw - 178, my + 14, 162, 34, 6);
    c.fillStyle = 'rgba(10,12,18,0.82)'; c.fill();
    c.strokeStyle = warnA > 0.25 ? 'rgba(232,155,76,0.75)' : 'rgba(226,190,125,0.75)'; c.lineWidth = 1; c.stroke();
    c.font = '700 17px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = warnA > 0.25 ? '#F5BE7C' : '#F4DFB0';
    c.fillText('头顶留白 ' + headPct + '%', mx + mw - 97, my + 32);
    c.restore();
    rr(c, mx, my, mw, mh, 8); c.strokeStyle = 'rgba(218,180,114,0.34)'; c.lineWidth = 1.2; c.stroke();

    var ix = 888, iy = 78, iw = 324, ih = 450;
    rr(c, ix, iy, iw, ih, 10); c.fillStyle = '#0D1017'; c.fill();
    c.strokeStyle = 'rgba(218,180,114,0.26)'; c.lineWidth = 1; c.stroke();
    var rows = [
      ['画面缩放', Math.round(zoom * 100) + '%', cl((zoom - 1.0) / 0.6, 0, 1)],
      ['头顶留白', headPct + '%', cl(headPct / 30, 0, 1)],
      ['水平居中', offX < -0.5 ? Math.round(offX) + 'px' : '0px', cl((offX + 50) / 100, 0, 1)]
    ];
    for (var ri = 0; ri < rows.length; ri++) {
      var ry = iy + 32 + ri * 94, rw = rows[ri];
      c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = '600 24px ' + F;
      c.fillStyle = 'rgba(245,239,230,0.82)'; c.fillText(rw[0], ix + 24, ry);
      c.textAlign = 'right'; c.font = '700 26px ' + M;
      c.fillStyle = ri === 1 && warnA > 0.25 ? '#F2B56B' : '#FAF4E8';
      c.fillText(rw[1], ix + iw - 24, ry);
      var sx = ix + 24, sw = iw - 48, sy = ry + 34, tx2 = sx + sw * rw[2];
      rr(c, sx, sy - 3, sw, 6, 3); c.fillStyle = 'rgba(255,255,255,0.10)'; c.fill();
      rr(c, sx, sy - 3, Math.max(6, tx2 - sx), 6, 3);
      c.fillStyle = ri === 1 && warnA > 0.25 ? '#E89B4C' : '#DFB975'; c.fill();
      c.beginPath(); c.arc(tx2, sy, 8.5, 0, 6.283); c.fillStyle = '#FAF4E8'; c.fill();
      c.strokeStyle = '#DFB975'; c.lineWidth = 2; c.stroke();
    }
    if (pOk > 0.02) {
      c.save(); c.globalAlpha *= pOk;
      rr(c, ix + 24, iy + 318, iw - 48, 42, 8);
      c.fillStyle = 'rgba(218,180,114,0.11)'; c.fill();
      c.strokeStyle = 'rgba(226,190,125,0.40)'; c.lineWidth = 1; c.stroke();
      c.font = '600 18px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#F4DFB0'; c.fillText('人物居中    头顶完整', ix + iw / 2, iy + 340);
      c.restore();
    }
    var pulse = Math.pow(cl(1 - Math.abs(t - 26.50) / 0.22, 0, 1), 2);
    rr(c, ix + 24, iy + 378, iw - 48, 50, 8);
    c.fillStyle = pConf > 0.1 ? 'rgba(224,184,112,' + (0.24 + 0.30 * pulse).toFixed(2) + ')' : 'rgba(255,255,255,0.05)';
    c.fill();
    c.strokeStyle = pConf > 0.1 ? 'rgba(242,208,142,0.92)' : 'rgba(218,180,114,0.32)';
    c.lineWidth = 1.4; c.stroke();
    c.font = '700 20px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = pConf > 0.1 ? '#FFF8EB' : 'rgba(245,239,230,0.58)';
    c.fillText('审片确认', ix + iw / 2, iy + 404);
    if(pConf>0.3){
      c.save();c.globalAlpha*=pConf;c.strokeStyle='#ffdf99';c.lineWidth=3;
      c.beginPath(); c.moveTo(ix+86,iy+403);c.lineTo(ix+94,iy+411);c.lineTo(ix+109,iy+395); c.stroke();c.restore();
    }

    rr(c, 68, 542, 1144, 48, 8); c.fillStyle = '#0C0F15'; c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.07)'; c.lineWidth = 1; c.stroke();
    rr(c, 92, 563, 930, 6, 3); c.fillStyle = 'rgba(255,255,255,0.10)'; c.fill();
    rr(c, 92, 563, 930 * cl(t / 40.36, 0, 1), 6, 3); c.fillStyle = '#DFB975'; c.fill();
    c.font = '600 15px ' + M; c.textAlign = 'right'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(245,239,230,0.68)'; c.fillText('1920×1080  ' + tc(t), 1192, 566);
    c.restore();
  }
  function drawResult(c, t, H, pEnd) {
    var pIn = eo((t - 27.04) / 0.36), pPush = eio((t - 29.03) / 0.46);
    var alpha = sm(27.14,27.38,t) * (1 - sm(0.0, 0.82, pEnd));
    if (alpha <= 0.004) return;
    var rImg = H && H.screen ? H.screen('result', t) : null;
    var iw = rImg ? (rImg.naturalWidth || rImg.width) : 292, ih = rImg ? (rImg.naturalHeight || rImg.height) : 77;
    var ar = iw > 0 && ih > 0 ? iw / ih : 292 / 77;
    var baseW = Math.min(1110, 360 * ar), baseH = baseW / ar;
    var sc = lr(0.94, 1.00, pIn) * lr(.60, 1.06, pPush) * lr(1.00, 0.56, pEnd);
    var cx = lr(895,640,pPush) + pEnd * 680, cy = lr(368,340,pPush);

    c.save();
    c.globalAlpha = alpha;
    if(pPush<1){
      c.save();c.globalAlpha=alpha*(1-pPush);
      c.textAlign='left';c.textBaseline='middle';c.font='700 62px '+F;
      c.fillStyle='#e4bc7c';c.fillRect(572,149,5,59);c.fillText('22',600,181);
      c.fillStyle='#f4eddf';c.fillText('条字幕',688,181);
      c.strokeStyle='#f0cd8e';c.lineWidth=5;c.beginPath();c.moveTo(913,180);c.lineTo(928,195);c.lineTo(959,160);c.stroke();
      c.restore();
    }
    c.translate(cx, cy); c.scale(sc, sc);
    var pad = 10, fx = -baseW / 2 - pad, fy = -baseH / 2 - pad, fw = baseW + pad * 2, fh = baseH + pad * 2;
    c.shadowColor = 'rgba(0,0,0,0.75)'; c.shadowBlur = 24; c.shadowOffsetY = 22;
    rr(c, fx, fy, fw, fh, 14); c.fillStyle = '#12151E'; c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(226,190,125,0.58)'; c.lineWidth = 1.3; c.stroke();
    c.save(); rr(c, -baseW / 2, -baseH / 2, baseW, baseH, 8); c.clip();
    c.fillStyle = '#FFFFFF'; c.fillRect(-baseW / 2, -baseH / 2, baseW, baseH);
    if (rImg && iw > 0 && ih > 0) {
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
      c.drawImage(rImg, -baseW / 2, -baseH / 2, baseW, baseH);
      if(t>=29.03 && t<30.16){
        c.save(); c.translate(-baseW/2,-baseH/2); c.scale(baseW/iw,baseH/ih);
        c.fillStyle='rgba(255,185,28,.34)';c.globalCompositeOperation='multiply';
        c.fillRect(5,59,72*sm(29.03,29.49,t),14);
        c.restore();
      }
    }
    c.restore();
    var rf = c.createLinearGradient(0, fh / 2 + 6, 0, fh / 2 + 34);
    rf.addColorStop(0, 'rgba(246,241,231,0.06)'); rf.addColorStop(1, 'rgba(246,241,231,0)');
    c.fillStyle = rf; c.fillRect(-baseW * 0.45, fh / 2 + 8, baseW * 0.90, 26);
    c.restore();
  }

  window.featureDesk = function (c, v, t, H) {
    H.studio(c);
    var pEnter = eo((t - 20.26) / 0.66), pZoom = eio((t - 21.34) / 0.40), pEnd = eio((t - 30.84) / 0.48);
    drawAmbient(c, pEnter * (1 - pEnd));

    if (t >= 20.26 && t < 24.50) {
      var a12 = t < 24.44 ? pEnter : 0;
      if (a12 > 0.004) {
        var dcx = lr(908 + (1 - pEnter) * 180, 640, pZoom), dcy = lr(304, 317, pZoom), dsc = lr(lr(0.50, 0.54, pEnter), 1.0, pZoom);
        c.save();
        c.beginPath(); c.rect(0,0,1280,720); c.clip();
        c.translate(dcx+485*(1-a12), dcy); c.scale(dsc, dsc); c.translate(-640, -317);
        drawWorkstation(c, t, H);
        c.restore();
      }
    }
    if (t >= 24.44 && t < 27.20) {
      var a3 = 1 - sm(26.956,27.182,t);
      if (a3 > 0.004) {
        c.save(); c.globalAlpha = a3;
        drawReview(c, v, t, H, t>=26.956);
        c.restore();
      }
    }
    if (!H.exitOnly && t >= 27.08 && t < 31.32) drawResult(c, t, H, pEnd);
    if(t>=26.956 && t<29.49) {
      var lean=eio((t-29.03)/.46), land=sm(26.956,27.24,t);
      c.save();
      if(land<1){
        // Keep a single face while the framing guide turns into the live shot.
        var l=lr(68,-12,land), up=lr(78,-10,land);
        rr(c,l,up,lr(800,566,land),lr(450,748,land),8);
        c.clip();
      }
      c.globalAlpha=1-sm(.20,.84,lean);
      H.shot(c,v,{cx:lr(468,274,land)-530*lean,top:lr(112,54,land),
          height:lr(820*450/1080*1.48,850,land),cut:t>=27.16,filter:HERO.filter});
      c.restore();
    }
    if (t < 21.74) {
      var pa = 1 - sm(0.55, 0.96, pZoom);
      if (pa > 0.004) {
        c.save(); c.globalAlpha = pa;
        H.shot(c, v, {
          cx: lr(HERO.cx, -420, pZoom), top: lr(HERO.top, -20, pZoom),
          height: lr(HERO.height, 1080, pZoom), cut: true, filter: HERO.filter
        });
        c.restore();
      }
    } else if (t >= 30.84) {
      var ra = sm(0.05, 0.85, pEnd);
      if (ra > 0.004) {
        c.save(); c.globalAlpha = ra;
        H.shot(c, v, { cx: lr(-260, HERO.cx, pEnd), top: HERO.top, height: HERO.height, cut: true, filter: HERO.filter });
        c.restore();
      }
    }
  };
})();
