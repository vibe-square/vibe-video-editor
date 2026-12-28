/*
 * 3.js — 剪辑闯关记（16-bit Pixel Side-Scrolling Adventure）
 *
 * 【分镜表】
 * 0.00 - 1.92  你有没有这种感觉？
 *   画面：开场即入晴朗16位像素冒险世界（蓝天白云、绿草阶梯、右侧悬空金色问号砖块、像素勇者沿草地台起跳），
 *         真人以木金像素舞台框居中呈现；0.878拍勇者头顶撞击问号砖块，0.94关键词弹落「这种感觉」像素铭牌与大号像素问号。
 *   节拍：0.188勇者登场 / 0.412奔跑换位 / 0.652起跳 / 0.878顶砖出星 / 0.94「这种感觉」落牌 / 1.11&1.338侧砖微弹即收。
 * 1.92 - 3.60  明明拍的时候很认真
 *   画面：卷轴平滑切入16位像素片场工坊（紫灰砖墙、暖光吊灯、左侧像素三脚架摄影机+勇者对焦、右侧像素打板器），
 *         真人框无缝变为黄铜像素取景框；2.26对焦角标向内收紧，2.50打板啪一声合拢，2.75关键词盖出「很认真」金星铭牌。
 *   节拍：2.032吊灯点亮 / 2.26黄铜角标缩焦 / 2.50打板合拢 / 2.72-2.75「很认真」锁定落牌 / 2.95&3.184勇者点赞星芒。
 * 3.60 - 5.20  结果一剪出来
 *   画面：舞台平滑左移进入像素剪辑断崖桥，右缘出现虚线裁切线与巨型16位银色像素剪刀；
 *         4.346-4.36一刀劈落，右侧像素木桥与胶片悬崖沿切缝硬生生折断右移倾斜，裂出深谷，巨字像素印牌「剪」砸落右上。
 *   节拍：3.646舞台左移拉线 / 3.878&4.108剪刀张合蓄力 / 4.346-4.36劈开断崖+「剪」落印 / 4.568勇者跃谷 / 4.802落地收稳。
 * 5.20 - 7.08  还是像干巴巴地念稿
 *   画面：绚丽色彩瞬间褪为怀旧枯黄纸质像素工坊，真人被框入带装订孔的干硬像素笔记本页，
 *         左右传送带上呆板一致的像素稿纸方块按拍机械步进；5.68左侧落裂纹砖牌「干巴巴」，6.28右侧落呆板卷轴牌「念稿」。
 *   节拍：5.268褪色变格 / 逢拍机械单步前进 / 5.68-5.726「干巴巴」 / 6.192-6.28「念稿」+勇者耷肩叹气。
 * 7.08 - 8.80  连自己都看不下去
 *   画面：两侧厚重16位古堡石铁挡板随强拍分三阶咔嚓合拢，不断挤压画面构图，勇者抵墙苦撑；
 *         挡板严守安全界限（x=458..822），真人脸部全程完整居中无遮挡；7.76-7.80最后重击落锁，右侧石门钉出「看不下去」。
 *   节拍：7.114一阶合拢 / 7.570二阶合拢 / 7.76-7.80三阶锁死+「看不下去」 / 8.038&8.26漫画汗滴轻震即定。
 * 8.80 - 11.24 其实呢，把一条普通原片
 *   画面：8.962金星爆裂震飞碎砖，厚重石门彻底向两侧清空退场，天幕焕然一新为澄澈明净的晴空像素原野；
 *         真人画面舒展为干净通透的蓝白像素胶片原片卡，10.10右侧晴空弹出清爽透明感像素牌「普通原片」。
 *   节拍：8.80-8.962爆裂清场 / 9.648勇者举起原片胶卷 / 10.10-10.106「普通原片」弹入 / 10.568&10.806山坡星灯渐亮。
 * 11.24 - 12.72 剪成有大片感
 *   画面：顺滑展开为1280全宽16位黄金落日英雄全景宽银幕（上下深邃靛蓝镶金像素画幅边，安全承托角标与字幕），
 *         远端两侧升起像素城堡箭楼与飘扬金红旌旗，暖金光束斜洒，11.80弱拍段宏阔舒展浮现鎏金徽章「大片感」。
 *   节拍：11.264&11.49宽银幕宏伟展开 / 11.72-12.72弱拍舒缓持稳 / 11.80「大片感」金徽稳落。
 * 12.72 - 14.80 真没你想象中的那么玄学
 *   画面：全景柔和退回像素木质剧场后台视角，露出左侧拉绳滑轮与吊挂像素云道具，戳破神秘感；
 *         强拍回归后右侧神秘紫雾符文泡鼓起，13.94-14.032勇者拉下木闸戳破气泡，落牌「玄学」并在字下划线，
 *         下方宝箱亮出剪刀、节拍音符、金星三件像素手作法宝，14.26&14.50连亮三星后定格落版至14.80。
 *   节拍：12.72-13.35弱拍显露后台 / 13.576&13.798玄雾鼓起 / 13.94-14.032拉闸破雾+「玄学」落牌 / 14.26&14.50法宝三星定版。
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

  // ---------- Pure Math & Timing Helpers ----------
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function smoothStep(t, t0, t1) {
    if (t <= t0) return 0;
    if (t >= t1) return 1;
    const u = (t - t0) / (t1 - t0);
    return u * u * (3 - 2 * u);
  }
  function easeOutCubic(t, t0, dur) {
    if (t <= t0) return 0;
    const u = clamp((t - t0) / dur, 0, 1);
    return 1 - Math.pow(1 - u, 3);
  }
  function easeOutBack(t, t0, dur, ov) {
    if (t <= t0) return 0;
    const u = clamp((t - t0) / dur, 0, 1);
    const s = ov === undefined ? 1.55 : ov;
    const p = u - 1;
    return 1 + p * p * ((s + 1) * p + s);
  }
  function hitPulse(t, hitT, dur) {
    if (t < hitT) return 0;
    const u = (t - hitT) / (dur || 0.18);
    if (u >= 1) return 0;
    return Math.pow(1 - u, 2.6);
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
  function latestHitPulse(t, hits, tStart, tEnd, dur) {
    let best = 0;
    for (let i = 0; i < hits.length; i++) {
      const h = hits[i];
      if (h < tStart) continue;
      if (h > t || h > tEnd) break;
      const p = hitPulse(t, h, dur);
      if (p > best) best = p;
    }
    return best;
  }
  function hash1(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  // ---------- Offscreen Pixel Art Compiler ----------
  function makeCanvas(w, h) {
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    return cv;
  }
  function makeSprite(rows, pal) {
    const h = rows.length;
    const w = rows[0].length;
    const cv = makeCanvas(w, h);
    const g = cv.getContext('2d');
    for (let y = 0; y < h; y++) {
      const r = rows[y];
      for (let x = 0; x < w; x++) {
        const ch = r[x];
        const col = pal[ch];
        if (col) {
          g.fillStyle = col;
          g.fillRect(x, y, 1, 1);
        }
      }
    }
    return cv;
  }
  function blit(c, spr, x, y, scale, flipX) {
    const sw = spr.width * scale;
    const sh = spr.height * scale;
    c.save();
    c.imageSmoothingEnabled = false;
    if (flipX) {
      c.translate(Math.round(x + sw), Math.round(y));
      c.scale(-1, 1);
      c.drawImage(spr, 0, 0, sw, sh);
    } else {
      c.drawImage(spr, Math.round(x), Math.round(y), sw, sh);
    }
    c.restore();
  }

  // ---------- Handcrafted 16-Bit Pixel Sprites (Cached Once) ----------
  const HERO_PAL = {
    'k': '#1d1824',
    'r': '#1adcc8',
    'R': '#005e6b',
    'y': '#ffd54a',
    'h': '#3a2b2c',
    's': '#ffdbb8',
    'S': '#e3ab82',
    'g': '#75e6ff',
    'w': '#f5f7fa',
    'W': '#cdd6e3',
    'b': '#3b5b99',
    'B': '#263a66',
    'o': '#8a4a24',
    'O': '#572b12'
  };

  const SPR = {};

  // 16x18 Pixel Explorer (white hoodie + glasses + teal scarf & headset)
  SPR.heroIdle = makeSprite([
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...krhhhhhhrk...',
    '...krhhhhhhhrk..',
    '...khhhhhhhhk...',
    '...khsssssshk...',
    '...kskgksgksk...',
    '...ksSssssSsk...',
    '....krrrrrrk....',
    '...kRrrrrrrRk...',
    '...kwwwwwwwwk...',
    '..kskwwWWwwksk..',
    '..kkkwwWWwwkkk..',
    '....kbbbbbbk....',
    '....kbbkkbbk....',
    '....kBBkkBBk....',
    '...kooOkkOook...',
    '...kkkk..kkkk...'
  ], HERO_PAL);

  SPR.heroRunA = makeSprite([
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...krhhhhhhrk...',
    '...krhhhhhhhrk..',
    '...khhhhhhhhk...',
    '...khsssssshk...',
    '...kskgksgksk...',
    '...ksSssssSsk...',
    '..kRrrrrrrrrk...',
    '.kRRkrrrrrrRk...',
    '..kkwwwwwwwwk...',
    '...kwwwWWwwksk..',
    '...kwwwWWwwkkk..',
    '....kbbbbbbk....',
    '...kbbk..kbbk...',
    '..kooOk..kBBk...',
    '..kkkk....kook..',
    '..........kkkk..'
  ], HERO_PAL);

  SPR.heroRunB = makeSprite([
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...krhhhhhhrk...',
    '...krhhhhhhhrk..',
    '...khhhhhhhhk...',
    '...khsssssshk...',
    '...kskgksgksk...',
    '...ksSssssSsk...',
    '...krrrrrrrrk...',
    '..kRRrrrrrrRk...',
    '...kwwwwwwwwk...',
    '..kskwwWWwwwk...',
    '..kkkwwWWwwwk...',
    '....kbbbbbbk....',
    '....kbbkkbbk....',
    '....kBBkkook....',
    '....kook.kkkk...',
    '....kkkk........'
  ], HERO_PAL);

  SPR.heroJump = makeSprite([
    '...........kkk..',
    '.....kkkkkkssk..',
    '....krrrrrrksk..',
    '...krhhhhhhrkk..',
    '...kRRRRRRRRk...',
    '...khhhhhhhhk...',
    '...khsssssshk...',
    '...kskgksgksk...',
    '..kRrrrrrrrrk...',
    '.kRRkrrrrrrRk...',
    '..kkwwwwwwwwk...',
    '..kskwwWWwwwk...',
    '..kkkwwWWwwwk...',
    '....kbbbbbbk....',
    '...kbbk..kbbk...',
    '...kBBk..kooOk..',
    '..kooOk...kkkk..',
    '..kkkk..........'
  ], HERO_PAL);

  SPR.heroBrace = makeSprite([
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...krhhhhhhrk...',
    '..krrhhhhhhrk...',
    '...khhhhhhhhk...',
    '...khsssssshk...',
    '...ksgkskgssk...',
    '...ksSssssSsk...',
    '...krrrrrrRRk...',
    '..kkrrrrrrkRRk..',
    '.kskwwwwwwwkk...',
    '.kkkwwwWWwwwk...',
    '...kwwwWWwwwk...',
    '....kbbbbbbk....',
    '...kbbk..kbbk...',
    '..kBBk....kBBk..',
    '..kook....kooOk.',
    '..kkkk....kkkk..'
  ], HERO_PAL);

  // 16x16 Golden Question Block (active & spent)
  const QB_PAL = {
    'k': '#2e1a12',
    'l': '#fff3a1',
    'y': '#ffca3a',
    'o': '#e0861b',
    'd': '#964710',
    'w': '#ffffff',
    's': '#70340a'
  };
  SPR.qBlock = makeSprite([
    '.kkkkkkkkkkkkkk.',
    'klllllllllllllok',
    'klkllllllllllkok',
    'kllyyyyyyyyyydok',
    'kllyywwwwyyydok.',
    'kllywwwwwwyydok.',
    'kllywwsswwyydok.',
    'kllyysswwwyydok.',
    'kllyyywwwssydok.',
    'kllyyywwssyydok.',
    'kllyyyyyssyydok.',
    'kllyyywwyydodok.',
    'kllyyywwssdodok.',
    'klkooddddddddok.',
    'koddddddddddddok',
    '.kkkkkkkkkkkkkk.'
  ].map(r => (r.length < 16 ? r + 'k' : r)), QB_PAL);

  SPR.qBlockUsed = makeSprite([
    '.kkkkkkkkkkkkkk.',
    'kdddddddddddddkk',
    'kdkddddddddddkdk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kddooooooooooddk',
    'kdksssssssssskdk',
    'kssssssssssssssk',
    '.kkkkkkkkkkkkkk.'
  ], {
    'k': '#241b17', 'd': '#94775c', 'o': '#755c46', 's': '#523e2e'
  });

  // 24x12 Puffy Pixel Cloud
  SPR.cloud = makeSprite([
    '........kkkkkk..........',
    '......kkwwwwwwkk........',
    '.....kwwwwwwwwwwk.......',
    '...kkwwwwwwwwwwwwkkk....',
    '..kwwwwwwwwwwwwwwwwwk...',
    '.kwwwwwwwwwwwwwwwwwwwk..',
    'kwwwwwwwwwwwwwwwwwwwwwk.',
    'kwwwwwbwwwwwwwwwwbwwwwwk',
    'kbbwwbbbwwwwwwwwbbbwwbbk',
    '.kbbbbbbbbbbbbbbbbbbbbk.',
    '..kcccccccccccccccccck..',
    '...kkkkkkkkkkkkkkkkkk...'
  ], {
    'k': '#487fa6', 'w': '#ffffff', 'b': '#e0f4ff', 'c': '#b7e2fa'
  });

  // 16x16 Lush Grass + Soil Tile & Underground Stone Tile
  SPR.grassTile = makeSprite([
    'kkkkkkkkkkkkkkkk',
    'LLLLLLLLLLLLLLLL',
    'LLggggLLgggLLggL',
    'gggggggggggggggg',
    'ggDDggggDDDgggDD',
    'DDkkDDggkkkDDkkD',
    'mmDDmmmmDDmmmmDD',
    'mmmmMMmmmmmmMMmm',
    'mddmMMmmmmddmMmm',
    'mddmmmmmmmddmmmm',
    'mmmmmmddmmmmmmmm',
    'mmMMmmddmmmmMMmm',
    'mmMMmmmmmmmmMMmm',
    'mmmmmmmmddmmmmmm',
    'mddmmmmmddmmddmm',
    'dddddddddddddddd'
  ], {
    'k': '#1d4d2f', 'L': '#8df57a', 'g': '#47c45e', 'D': '#288248',
    'm': '#9c5a32', 'M': '#bd7446', 'd': '#6e3a1d'
  });

  SPR.soilTile = makeSprite([
    'dddddddddddddddd',
    'dmmmmmmddmmmmmmm',
    'dmmmmmmddmmmmmmm',
    'dmmMMmmmmmmMMmmm',
    'dmmMMmmmmmmMMmmm',
    'dmmmmmmmmmmmmmmm',
    'dddmmmmmmmdddmmm',
    'ddmmmmmmmmddmmmm',
    'dmmmmmmMMmmmmmmm',
    'dmmmmmmMMmmmmmmm',
    'dmmddmmmmmmmddmm',
    'dmmddmmmmmmmddmm',
    'dmmmmmmmmmmmmmmm',
    'dmmmmMMmmmmmmmmm',
    'dmmmmMMmmmmmmddm',
    'dddddddddddddddd'
  ], {
    'd': '#261a24', 'm': '#3b2833', 'M': '#4c3442'
  });

  // 16x16 Parchment Brick Tile (Seg 4)
  SPR.paperTile = makeSprite([
    'kkkkkkkkkkkkkkkk',
    'kppppppppppppppk',
    'kpLLLLLLLLLLLLpk',
    'kppppppppppppppk',
    'kpddddddddddddpk',
    'kppppppppppppppk',
    'kpddddddddddpppk',
    'kppppppppppppppk',
    'kpddddddddddddpk',
    'kppppppppppppppk',
    'kppddddddddppppk',
    'kppppppppppppppk',
    'kssssssssssssssk',
    'kssssssssssssssk',
    'kkkkkkkkkkkkkkkk',
    'kkkkkkkkkkkkkkkk'
  ], {
    'k': '#6e6452', 'p': '#e3d7bc', 'L': '#f2ead6', 'd': '#aba088', 's': '#c9bca0'
  });

  // 16x16 Stone Shutter Masonry Tile (Seg 5)
  SPR.stoneTile = makeSprite([
    'kkkkkkkkkkkkkkkk',
    'kLLLLLLLLkLLLLLk',
    'kLmmmmmmmklmmmmk',
    'kLmmmmmmmklmmmmk',
    'kLmmmmmmdklmmmdk',
    'kLdddddddklddddk',
    'kkkkkkkkkkkkkkkk',
    'kLLLLkLLLLLLLLLk',
    'kLmmmkLmmmmmmmmk',
    'kLmmmkLmmmmmmmmk',
    'kLmmdkLmmmmmmmdk',
    'kLdddkLddddddddk',
    'kkkkkkkkkkkkkkkk',
    'kLLLLLLLLkLLLLLk',
    'kLdddddddkLddddk',
    'kkkkkkkkkkkkkkkk'
  ], {
    'k': '#1e1b29', 'L': '#77708f', 'l': '#696280', 'm': '#544e69', 'd': '#3b364d'
  });

  // 20x20 Pixel Film Camera on Tripod (Seg 2)
  SPR.camera = makeSprite([
    '...kkkk..kkkk.......',
    '..kggggkkggggk......',
    '..kgwwgkkggwgk......',
    '..kggggkkggggk......',
    '...kkkkkkkkkk.......',
    '..kddddddddddk.kkk..',
    '..kdmmmmmmdrdkkllk..',
    '..kdmmLLmmdrdkkglk..',
    '..kdmmLLmmdddkkglk..',
    '..kdmmmmmmdddkkllk..',
    '..kddddddddddk.kkk..',
    '...kkkkkkkkkk.......',
    '......kddk..........',
    '.....kdkkdk.........',
    '....kdk..kdk........',
    '...kdk.kk.kdk.......',
    '..kdk..kk..kdk......',
    '.kdk...kk...kdk.....',
    'kdk....kk....kdk....',
    'kk.....kk.....kk....'
  ], {
    'k': '#1b1624', 'g': '#a8b8cc', 'w': '#ffffff', 'd': '#484259',
    'm': '#6b6382', 'L': '#958db0', 'r': '#ff4757', 'l': '#71b8ff'
  });

  // 18x18 Pixel Clapperboard (Open & Closed, Seg 2)
  const CLAP_PAL = {
    'k': '#1b1624', 'w': '#f7f9fc', 'd': '#393647', 'm': '#534f66', 'y': '#ffd54a'
  };
  SPR.clapperOpen = makeSprite([
    '...........kkkkk..',
    '........kkkwwddk..',
    '.....kkkddkwwkdk..',
    '..kkkwwkddkkdkk...',
    '.kddkwwkkdkk......',
    '.kkkdkkk..........',
    '.kkkkkkkkkkkkkkkk.',
    '.kddwwddwwddwwddk.',
    '.kwwddwwddwwddwwk.',
    '.kkkkkkkkkkkkkkkk.',
    '.kmmmmmmmmmmmmmmk.',
    '.kmwwwwwwwwwwwwmk.',
    '.kmmmmmmmmmmmmmmk.',
    '.kmwwyywwwwwwwwmk.',
    '.kmmmmmmmmmmmmmmk.',
    '.kmwwwwwwwwwwwwmk.',
    '.kddddddddddddddk.',
    '.kkkkkkkkkkkkkkkk.'
  ], CLAP_PAL);

  SPR.clapperClosed = makeSprite([
    '..................',
    '..................',
    '..................',
    '.kkkkkkkkkkkkkkkk.',
    '.kwwddwwddwwddwwk.',
    '.kddwwddwwddwwddk.',
    '.kkkkkkkkkkkkkkkk.',
    '.kddwwddwwddwwddk.',
    '.kwwddwwddwwddwwk.',
    '.kkkkkkkkkkkkkkkk.',
    '.kmmmmmmmmmmmmmmk.',
    '.kmwwwwwwwwwwwwmk.',
    '.kmmmmmmmmmmmmmmk.',
    '.kmwwyywwwwwwwwmk.',
    '.kmmmmmmmmmmmmmmk.',
    '.kmwwwwwwwwwwwwmk.',
    '.kddddddddddddddk.',
    '.kkkkkkkkkkkkkkkk.'
  ], CLAP_PAL);

  // 20x20 Pixel Scissors (Open & Snip, Seg 3 & Seg 8)
  const SCIS_PAL = {
    'k': '#1a1824', 'w': '#ffffff', 's': '#c6d4e3', 'd': '#7c8ea3',
    'r': '#eb4034', 'R': '#9e1f19', 'y': '#ffd54a'
  };
  SPR.scissorsOpen = makeSprite([
    '..kkkk......kkkk....',
    '.krrrrk....krrrrk...',
    '.krkkrk....krkkrk...',
    '.krrrrk....krrrrk...',
    '..kRRkk....kkRRk....',
    '...kRRk....kRRk.....',
    '....kRRk..kRRk......',
    '.....kskkkskk.......',
    '......ksyksk........',
    '.....kswsswsk.......',
    '....kswdkkdswk......',
    '...kswdk..kdswk.....',
    '..kswdk....kdswk....',
    '.kswdk......kdswk...',
    '.kddk........kddk...',
    '..kk..........kk....',
    '....................',
    '....................',
    '....................',
    '....................'
  ], SCIS_PAL);

  SPR.scissorsSnip = makeSprite([
    '....kkkk..kkkk......',
    '...krrrrkkrrrrk.....',
    '...krkkrkkrkkrk.....',
    '...krrrrkkrrrrk.....',
    '....kRRkkkkRRk......',
    '.....kRRkkRRk.......',
    '......kskksk........',
    '.......ksyk.........',
    '.......kwwk.........',
    '......kswwsk........',
    '......ksswsk........',
    '......kdswwk........',
    '......kdswdk........',
    '.......kswdk........',
    '.......kddk.........',
    '........kk..........',
    '....................',
    '....................',
    '....................',
    '....................'
  ], SCIS_PAL);

  // 16x18 Stiff Script Paper Block (Seg 4)
  SPR.paperBot = makeSprite([
    '..kkkkkkkkkkkk..',
    '.kppppppppppppk.',
    '.kpLLLLLLLLLLpk.',
    '.kpddddddddddpk.',
    '.kppppppppppppk.',
    '.kpkkpppppkkppk.',
    '.kppppppppppppk.',
    '.kpppkkkkkkpppk.',
    '.kppppppppppppk.',
    '.kpddddddddddpk.',
    '.kppppppppppppk.',
    '.kpddddddddpppk.',
    '.kppppppppppppk.',
    '.kssssssssssssk.',
    '..kkkkkkkkkkkk..',
    '....kdk..kdk....',
    '...kddk..kddk...',
    '...kkkk..kkkk...'
  ], {
    'k': '#3d372c', 'p': '#efe4ca', 'L': '#faf3e1', 'd': '#9c9078', 's': '#cfc1a3'
  });

  // 16x16 Raw Film Clip Gem (Seg 6)
  SPR.filmGem = makeSprite([
    '.kkkkkkkkkkkkkk.',
    'kwwwwwwwwwwwwwwk',
    'kwkwwbbbbbbwwkwk',
    'kwwbbLLLLLLbbwwk',
    'kwkbbLwwwwLbbkwk',
    'kwwbbLwbbwLbbwwk',
    'kwkbbLwwwwLbbkwk',
    'kwwbbLLLLLLbbwwk',
    'kwkbbddddddbbkwk',
    'kwwbbddddddbbwwk',
    'kwkwwbbbbbbwwkwk',
    'kwwwwwwwwwwwwwwk',
    'kddddddddddddddk',
    '.kkkkkkkkkkkkkk.',
    '................',
    '................'
  ], {
    'k': '#224163', 'w': '#ffffff', 'b': '#4ea8f5', 'L': '#9ce0ff', 'd': '#2c6fb0'
  });

  // 16x16 Pixel Music Note & Golden Star (Seg 8 Craft Icons)
  SPR.musicNote = makeSprite([
    '.......kkkkkkkk.',
    '......kbbbbbbbbk',
    '......kbLLLLLLbk',
    '......kbbbbbbbbk',
    '......kbkkkkkbbk',
    '......kbk...kbbk',
    '......kbk...kbbk',
    '......kbk...kbbk',
    '....kkbbk..kkbbk',
    '...kbLLbk.kbLLbk',
    '..kbbLLbk.kbLLbk',
    '..kbbbbbk.kbbbbk',
    '...kkkkk...kkkk.',
    '................',
    '................',
    '................'
  ], {
    'k': '#1e1b2e', 'b': '#3ec4ff', 'L': '#b8f0ff'
  });

  SPR.goldStar = makeSprite([
    '.......kk.......',
    '......kyyk......',
    '......kLLk......',
    '.....kyLLyk.....',
    '.kkkkyyLLyykkkk.',
    'kyyyLLyyyyLLyyyk',
    '.koyyyyyyyyyyok.',
    '..koyyLLLLyyok..',
    '...koyyLLyyok...',
    '...koyyyyyyok...',
    '..koyyykkyyyok..',
    '..koyyk..kyyok..',
    '.koook....koook.',
    '.kkkk......kkkk.',
    '................',
    '................'
  ], {
    'k': '#3d2209', 'y': '#ffd53d', 'L': '#fff8ba', 'o': '#e08914'
  });

  // 8x8 Pixel Sparkle
  SPR.spark = makeSprite([
    '...ww...',
    '...wy...',
    '..wyyw..',
    'wwyyyyww',
    'wwyyyyww',
    '..wyyw..',
    '...yw...',
    '...ww...'
  ], { 'w': '#ffffff', 'y': '#ffe45e' });

  // Pre-bake seamless tiled ground strips for fast 1-call drawing
  const grassStrip = makeCanvas(W, 184);
  {
    const g = grassStrip.getContext('2d');
    g.imageSmoothingEnabled = false;
    const ts = 32;
    for (let x = 0; x < W; x += ts) {
      g.drawImage(SPR.grassTile, x, 0, ts, ts);
      for (let y = ts; y < 184; y += ts) {
        g.drawImage(SPR.soilTile, x, y, ts, ts);
      }
    }
    // Calm darker shading over lower soil for high-contrast subtitles
    const gr = g.createLinearGradient(0, 32, 0, 184);
    gr.addColorStop(0, 'rgba(18, 12, 22, 0.15)');
    gr.addColorStop(0.3, 'rgba(16, 11, 20, 0.52)');
    gr.addColorStop(1, 'rgba(12, 8, 16, 0.72)');
    g.fillStyle = gr;
    g.fillRect(0, 32, W, 152);
  }

  const paperWallStrip = makeCanvas(W, H);
  {
    const g = paperWallStrip.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.fillStyle = '#ddd1b4';
    g.fillRect(0, 0, W, H);
    const ts = 48;
    for (let y = 0; y < H; y += ts) {
      for (let x = 0; x < W; x += ts) {
        g.globalAlpha = 0.45;
        g.drawImage(SPR.paperTile, x, y, ts, ts);
      }
    }
    g.globalAlpha = 1;
    // Calm dark muted bottom shelf for subtitle legibility
    g.fillStyle = '#383228';
    g.fillRect(0, 536, W, H - 536);
    g.fillStyle = '#6e6452';
    g.fillRect(0, 536, W, 6);
  }

  const stoneShutterTex = makeCanvas(520, H);
  {
    const g = stoneShutterTex.getContext('2d');
    g.imageSmoothingEnabled = false;
    const ts = 48;
    for (let y = 0; y < H; y += ts) {
      for (let x = 0; x < 520; x += ts) {
        g.drawImage(SPR.stoneTile, x, y, ts, ts);
      }
    }
    // Iron rivets & dark wooden brace band
    g.fillStyle = '#262236';
    g.fillRect(0, 148, 520, 28);
    g.fillRect(0, 444, 520, 28);
    for (let x = 24; x < 500; x += 48) {
      g.fillStyle = '#9e97b8';
      g.fillRect(x, 156, 12, 12);
      g.fillRect(x, 452, 12, 12);
      g.fillStyle = '#15121f';
      g.fillRect(x + 8, 164, 4, 4);
      g.fillRect(x + 8, 460, 4, 4);
    }
  }

  // ---------- Safe Video Crop & Aspect-Ratio Preserving Draw ----------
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
    // Guarantee hair+face safety margin [670..1060] x [165..575] always fits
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

  function drawVideoSafe(c, v, dx, dy, dw, dh, zoom, focusX, focusY, clipL, clipR) {
    const vw = v ? (v.videoWidth || v.naturalWidth || v.width || 0) : 0;
    const vh = v ? (v.videoHeight || v.naturalHeight || v.height || 0) : 0;
    const crop = computeSafeCrop(dw, dh, zoom * 1.17, focusX, focusY);
    c.save();
    c.beginPath();
    const cl = clipL !== undefined ? Math.max(dx, clipL) : dx;
    const cr = clipR !== undefined ? Math.min(dx + dw, clipR) : dx + dw;
    if (cr <= cl) { c.restore(); return; }
    c.rect(cl, dy, cr - cl, dh);
    c.clip();
    c.imageSmoothingEnabled = true;
    if (v && vw > 0 && vh > 0) {
      const kx = vw / SRC_W;
      const ky = vh / 1080;
      c.drawImage(
        v,
        crop.sx * kx, crop.sy * ky, crop.sw * kx, crop.sh * ky,
        dx, dy, dw, dh
      );
    } else {
      c.fillStyle = '#333';
      c.fillRect(dx, dy, dw, dh);
    }
    c.restore();
  }

  // ---------- Pixel UI Helpers (Handcrafted Retro Plaques & Frames) ----------
  function drawPixelFrame(c, x, y, w, h, borderCol, hiCol, darkCol, thick) {
    const b = thick || 8;
    const rx = Math.round(x), ry = Math.round(y), rw = Math.round(w), rh = Math.round(h);
    c.save();
    c.imageSmoothingEnabled = false;
    // Outer black pixel outline
    c.fillStyle = '#1b1624';
    c.fillRect(rx - b - 4, ry - b - 4, rw + (b + 4) * 2, rh + (b + 4) * 2);
    // Main frame wood/metal body
    c.fillStyle = borderCol;
    c.fillRect(rx - b, ry - b, rw + b * 2, rh + b * 2);
    // Top & left highlight bevel
    c.fillStyle = hiCol;
    c.fillRect(rx - b, ry - b, rw + b * 2, 4);
    c.fillRect(rx - b, ry - b, 4, rh + b * 2);
    // Bottom & right shadow bevel
    c.fillStyle = darkCol;
    c.fillRect(rx - b, ry + rh + b - 4, rw + b * 2, 4);
    c.fillRect(rx + rw + b - 4, ry - b, 4, rh + b * 2);
    // Inner dark bezel
    c.fillStyle = '#1b1624';
    c.fillRect(rx - 4, ry - 4, rw + 8, rh + 8);
    // Corner golden rivets
    const rivets = [
      [rx - b + 2, ry - b + 2],
      [rx + rw + b - 6, ry - b + 2],
      [rx - b + 2, ry + rh + b - 6],
      [rx + rw + b - 6, ry + rh + b - 6]
    ];
    c.fillStyle = hiCol;
    for (let i = 0; i < 4; i++) {
      c.fillRect(rivets[i][0], rivets[i][1], 4, 4);
    }
    c.restore();
  }

  function drawPixelPlaque(c, cx, cy, w, h, text, opts) {
    const o = opts || {};
    const pop = o.pop !== undefined ? o.pop : 1;
    if (pop <= 0.01) return;

    const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
    const str = String(text == null ? '' : text);
    const chars = [...str];
    const len = chars.length;
    const hasSlash = o.slash !== undefined && o.slash !== null;
    const isInv = str === '干巴巴' || str === '念稿';

    const hexLum = hex => {
      if (typeof hex !== 'string' || hex[0] !== '#') return 1;
      const s = hex.length === 4
        ? hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3]
        : hex.slice(1, 7);
      if (s.length !== 6) return 1;
      const n = parseInt(s, 16);
      return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    };

    const compactSide = w && w <= 194 && len >= 3;
    const minFs = (len >= 4 || compactSide) ? 52 : 54;
    let fontSize = Math.max(o.fontSize || minFs, minFs);
    const fontSpec = fs => `700 ${fs}px "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif`;

    c.save();
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.font = fontSpec(fontSize);
    let m = c.measureText(str);
    let inkW = (m.actualBoundingBoxLeft !== undefined && m.actualBoundingBoxRight !== undefined)
      ? (m.actualBoundingBoxLeft + m.actualBoundingBoxRight)
      : m.width;
    let textW = len === 1 && !/[\u4e00-\u9fff]/.test(str)
      ? Math.max(inkW + 8, fontSize * 0.68)
      : Math.max(m.width, inkW);

    const padX = compactSide ? 48 : 56;
    let rw = Math.round(Math.max(w || 0, Math.ceil(textW + padX)));
    const maxAllowedW = compactSide ? 210 : 340;
    if (rw > maxAllowedW && len >= 3) {
      const shrink = (maxAllowedW - padX) / Math.max(1, textW);
      fontSize = Math.max(46, Math.floor(fontSize * shrink));
      c.font = fontSpec(fontSize);
      m = c.measureText(str);
      inkW = (m.actualBoundingBoxLeft !== undefined && m.actualBoundingBoxRight !== undefined)
        ? (m.actualBoundingBoxLeft + m.actualBoundingBoxRight)
        : m.width;
      textW = Math.max(m.width, inkW);
      rw = Math.round(Math.max(w || 0, Math.ceil(textW + padX)));
    }

    const baseMinH = hasSlash ? Math.ceil(fontSize + 52) : Math.ceil(fontSize + 34);
    const rh = Math.round(Math.max(h || 0, baseMinH));

    // Keep on-stage plaques inside screen edges and above subtitle band without trapping sliding plaques
    let drawCx = cx;
    let drawCy = cy;
    const origW = w || rw;
    if (cx - origW / 2 >= -20 && cx + origW / 2 <= 1300) {
      const edgePad = 16;
      drawCx = cl(cx, edgePad + rw / 2, 1280 - edgePad - rw / 2);
    }
    if (cy <= 540 && cy >= 0) {
      drawCy = cl(cy, 12 + rh / 2, 550 - rh / 2);
    }

    // Crisp fast settle without microscopic font distortion
    const raw = cl(pop, 0, 1.15);
    const alpha = cl(raw / 0.3, 0, 1);
    const sc = raw >= 0.88 && raw <= 1.03
      ? 1
      : raw < 0.88
        ? 0.92 + 0.08 * (raw / 0.88)
        : 1 + Math.min(0.02, (raw - 1) * 0.16);
    const slideY = raw < 0.88 ? Math.round((1 - raw / 0.88) * 8) : 0;

    c.globalAlpha *= alpha;
    c.translate(Math.round(drawCx), Math.round(drawCy + slideY));
    if (sc !== 1) c.scale(sc, sc);

    const x = -Math.round(rw / 2);
    const y = -Math.round(rh / 2);
    c.imageSmoothingEnabled = false;

    // Hard stepped pixel drop shadow
    c.fillStyle = 'rgba(12, 16, 28, 0.48)';
    c.fillRect(x + 9, y + 6, rw - 8, rh);
    c.fillRect(x + 5, y + 10, rw, rh - 8);

    // Outer pixel outline (notched 4px corners)
    c.fillStyle = '#141826';
    c.fillRect(x + 4, y, rw - 8, rh);
    c.fillRect(x, y + 4, rw, rh - 8);

    // Thick colorful pixel border
    const frameBg = o.bg || (isInv ? '#a89c82' : '#ffca3a');
    const frameHi = o.hi || (isInv ? '#ebe2cc' : '#fff4a8');
    const frameSh = o.sh || (isInv ? '#6b604b' : '#c96f14');
    c.fillStyle = frameBg;
    c.fillRect(x + 4, y + 4, rw - 8, rh - 8);

    // Pixel frame bevels
    c.fillStyle = frameHi;
    c.fillRect(x + 4, y + 4, rw - 8, 3);
    c.fillRect(x + 4, y + 4, 3, rh - 8);
    c.fillStyle = frameSh;
    c.fillRect(x + 4, y + rh - 7, rw - 8, 3);
    c.fillRect(x + rw - 7, y + 4, 3, rh - 8);

    // Four corner pixel rivets on the bezel
    const studBase = o.stud || '#2d1c14';
    const studGlint = isInv ? '#fffdf5' : '#fff6cc';
    const rivets = [
      [x + 6, y + 6],
      [x + rw - 10, y + 6],
      [x + 6, y + rh - 10],
      [x + rw - 10, y + rh - 10]
    ];
    for (let i = 0; i < 4; i++) {
      c.fillStyle = studBase;
      c.fillRect(rivets[i][0], rivets[i][1], 4, 4);
      c.fillStyle = studGlint;
      c.fillRect(rivets[i][0], rivets[i][1], 2, 2);
    }

    // Dark pixel inner seam
    c.fillStyle = '#141826';
    c.fillRect(x + 12, y + 12, rw - 24, rh - 24);

    // High-contrast clean inner core (dark ink-blue default, warm parchment inverted for 干巴巴/念稿)
    const coreX = x + 14;
    const coreY = y + 14;
    const coreW = rw - 28;
    const coreH = rh - 28;
    c.fillStyle = isInv ? '#f4ecd6' : '#131c31';
    c.fillRect(coreX, coreY, coreW, coreH);
    c.fillStyle = isInv ? '#d6ccb0' : '#0a101f';
    c.fillRect(coreX, coreY, coreW, 2);
    c.fillStyle = isInv ? '#ffffff' : '#253659';
    c.fillRect(coreX, coreY + coreH - 2, coreW, 2);

    // Crisp HD sans-serif Chinese text (no thick stroke, no shadow, optical center)
    c.imageSmoothingEnabled = true;
    c.font = fontSpec(fontSize);
    c.textAlign = 'center';
    const hasMetrics = m.actualBoundingBoxAscent !== undefined && m.actualBoundingBoxDescent !== undefined;
    let tx = 0;
    let ty = o.textOffsetY || 0;
    if (m.actualBoundingBoxLeft !== undefined && m.actualBoundingBoxRight !== undefined) {
      tx = Math.round((m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2);
    }
    if (hasMetrics) {
      c.textBaseline = 'alphabetic';
      ty += Math.round((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    } else {
      c.textBaseline = 'middle';
    }
    if (hasSlash) ty -= 7;

    const textCol = isInv
      ? '#1c1814'
      : (o.textCol && hexLum(o.textCol) >= 0.58 ? o.textCol : '#f7fbff');
    c.fillStyle = textCol;
    c.fillText(str, tx, ty);

    // Red pixel underline cleanly BELOW text (never crossing through characters)
    if (o.slash && o.slash > 0) {
      const sl = cl(o.slash, 0, 1);
      const halfLine = Math.min(Math.round(coreW / 2 - 12), Math.round(textW / 2 + 10));
      const ux0 = -halfLine;
      const uFull = halfLine * 2;
      const uCur = Math.max(6, Math.round(uFull * sl));
      const desc = hasMetrics ? m.actualBoundingBoxDescent : Math.round(fontSize * 0.16);
      const uy = Math.min(coreY + coreH - 11, Math.round(ty + desc + 7));
      c.imageSmoothingEnabled = false;
      c.fillStyle = '#090e1c';
      c.fillRect(ux0 - 2, uy - 2, uCur + 4, 10);
      c.fillStyle = '#ff4338';
      c.fillRect(ux0, uy, uCur, 6);
      c.fillStyle = '#ffaba0';
      c.fillRect(ux0, uy, uCur, 2);
    }

    c.restore();
  }

  function drawPixelBurst(c, cx, cy, t, hitT, count, radius, seed) {
    if (t < hitT) return;
    const u = (t - hitT) / 0.34;
    if (u >= 1) return;
    const ease = 1 - Math.pow(1 - u, 3);
    const alpha = 1 - Math.pow(u, 2);
    c.save();
    c.globalAlpha = clamp(alpha, 0, 1);
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + hash1(seed + i * 7) * 0.5;
      const dist = radius * (0.45 + 0.65 * hash1(seed + i * 13)) * ease;
      const px = cx + Math.cos(ang) * dist;
      const py = cy + Math.sin(ang) * dist + u * u * 26;
      const sc = (i % 2 === 0) ? 2 : 1.5;
      blit(c, SPR.spark, px - 4 * sc, py - 4 * sc, sc, false);
    }
    c.restore();
  }

  // ---------- Pixel World Scenery Renderers ----------
  function drawSunnyHills(c, scrollX) {
    // Vibrant 16-bit sky gradient bands (quantized retro sky)
    const bands = ['#3faef0', '#58bff5', '#78d2fa', '#a6e6ff', '#d4f5ff', '#fff7db'];
    const bh = Math.ceil(540 / bands.length);
    for (let i = 0; i < bands.length; i++) {
      c.fillStyle = bands[i];
      c.fillRect(0, i * bh, W, bh + 1);
    }
    // Distant blocky rounded pixel hills (stepped silhouette)
    const hillCols = ['#6ad479', '#49b85e'];
    const hillSpecs = [
      { cx: 140 - scrollX * 0.25, w: 300, h: 175, col: hillCols[0] },
      { cx: 520 - scrollX * 0.25, w: 380, h: 210, col: hillCols[0] },
      { cx: 960 - scrollX * 0.25, w: 340, h: 185, col: hillCols[0] },
      { cx: 1220 - scrollX * 0.25, w: 280, h: 165, col: hillCols[0] },
      { cx: 80 - scrollX * 0.45, w: 240, h: 118, col: hillCols[1] },
      { cx: 1120 - scrollX * 0.45, w: 310, h: 138, col: hillCols[1] }
    ];
    for (let i = 0; i < hillSpecs.length; i++) {
      const hs = hillSpecs[i];
      const steps = 10;
      for (let s = 0; s < steps; s++) {
        const frac = s / steps;
        const w = Math.round((hs.w * Math.sqrt(1 - frac * frac)) / 8) * 8;
        const y = Math.round((536 - hs.h * frac) / 8) * 8;
        c.fillStyle = hs.col;
        c.fillRect(Math.round(hs.cx - w / 2), y, w, 14);
      }
      // Subtle pixel highlight cap
      c.fillStyle = '#92f295';
      c.fillRect(Math.round(hs.cx - hs.w * 0.16), Math.round(536 - hs.h) + 8, Math.round(hs.w * 0.32), 8);
    }
    // Puffy pixel clouds (staying clear of top-left badge x<295,y<92!)
    blit(c, SPR.cloud, 330 - scrollX * 0.15, 22, 3, false);
    blit(c, SPR.cloud, 1020 - scrollX * 0.15, 42, 4, false);
    blit(c, SPR.cloud, 86 - scrollX * 0.15, 118, 3, false);
    // Ground grass + calm dark soil strip
    c.drawImage(grassStrip, 0, 536);
  }

  function drawStudioCastleBg(c, lampOn) {
    // Cozy 16-bit studio castle brickwork
    c.fillStyle = '#2d243b';
    c.fillRect(0, 0, W, 536);
    const bw = 64, bh = 32;
    for (let row = 0; row < 17; row++) {
      const off = (row % 2) * 32;
      for (let col = -1; col < 21; col++) {
        const bx = col * bw + off;
        const by = row * bh;
        c.fillStyle = ((row + col) % 3 === 0) ? '#3a2f4d' : '#332945';
        c.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
        c.fillStyle = '#473a5e';
        c.fillRect(bx + 2, by + 2, bw - 4, 3);
      }
    }
    // Wooden studio ceiling beam (right of top-left badge)
    c.fillStyle = '#5c3824';
    c.fillRect(295, 0, W - 295, 22);
    c.fillStyle = '#855336';
    c.fillRect(295, 16, W - 295, 6);

    // Two pixel studio spotlights at x=360 and x=920 (hanging cleanly at top)
    const lamps = [355, 925];
    for (let i = 0; i < lamps.length; i++) {
      const lx = lamps[i];
      c.fillStyle = '#1b1624';
      c.fillRect(lx - 18, 22, 36, 20);
      c.fillStyle = '#6c6382';
      c.fillRect(lx - 14, 24, 28, 14);
      c.fillStyle = lampOn > 0 ? '#fff2a6' : '#575266';
      c.fillRect(lx - 10, 36, 20, 6);
      if (lampOn > 0.01) {
        c.save();
        c.globalAlpha = 0.13 * lampOn;
        c.fillStyle = '#ffe994';
        c.beginPath();
        c.moveTo(lx - 12, 42);
        c.lineTo(lx + 12, 42);
        c.lineTo(lx + (i === 0 ? -150 : 195), 536);
        c.lineTo(lx + (i === 0 ? -295 : 55), 536);
        c.closePath();
        c.fill();
        c.restore();
      }
    }

    // Studio wooden stage floor & calm dark under-floor for subtitles
    c.fillStyle = '#73472d';
    c.fillRect(0, 536, W, 24);
    c.fillStyle = '#9e6540';
    c.fillRect(0, 536, W, 6);
    c.fillStyle = '#1d1626';
    c.fillRect(0, 560, W, H - 560);
    for (let x = 0; x < W; x += 64) {
      c.fillStyle = '#4a2b1a';
      c.fillRect(x, 536, 4, 24);
    }
  }

  function drawHeroCastleSilhouette(c, x, baseY, flip) {
    c.save();
    c.translate(Math.round(x), Math.round(baseY));
    if (flip) c.scale(-1, 1);
    // Warm sunlit rimmed 16-bit castle turret
    c.fillStyle = '#241a38';
    c.fillRect(0, -172, 136, 172);
    c.fillRect(-10, -196, 156, 28);
    // Battlements
    for (let i = 0; i < 4; i++) {
      c.fillRect(-10 + i * 42, -218, 26, 24);
    }
    // Golden sunset edge highlights
    c.fillStyle = '#ffbf59';
    c.fillRect(130, -172, 6, 172);
    c.fillRect(140, -196, 6, 28);
    for (let i = 0; i < 4; i++) {
      c.fillRect(10 + i * 42, -218, 6, 24);
    }
    // Arched glowing pixel windows
    c.fillStyle = '#ffe680';
    c.fillRect(36, -138, 22, 34);
    c.fillRect(82, -138, 22, 34);
    c.fillStyle = '#fff9d6';
    c.fillRect(42, -132, 10, 22);
    c.fillRect(88, -132, 10, 22);
    c.restore();
  }

  function drawHeroBanner(c, x, y, waveStep) {
    c.save();
    c.translate(Math.round(x), Math.round(y));
    // Golden pole
    c.fillStyle = '#1b1624';
    c.fillRect(-4, -84, 12, 88);
    c.fillStyle = '#ffd54a';
    c.fillRect(-2, -82, 8, 84);
    c.fillStyle = '#fff5b8';
    c.fillRect(-4, -90, 12, 10);
    // Crimson-gold waving pixel pennant (2 crisp states)
    const dy = waveStep ? 4 : 0;
    c.fillStyle = '#1b1624';
    c.fillRect(6, -80, 62, 30);
    c.fillRect(58, -76 + dy, 26, 22);
    c.fillStyle = '#e63946';
    c.fillRect(8, -76, 56, 22);
    c.fillRect(60, -72 + dy, 20, 14);
    c.fillStyle = '#ffd54a';
    c.fillRect(8, -68, 56, 6);
    c.fillRect(60, -66 + dy, 16, 4);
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
      drawSunnyHills(c, 0);

      // Decorative pixel ivy vines flanking main stage window
      const vx = 296, vy = 80, vw = 688, vh = 456;
      drawPixelFrame(c, vx, vy, vw, vh, '#b86f3b', '#f2bd6b', '#6e3b1b', 10);
      drawVideoSafe(c, v, vx, vy, vw, vh, 1.12, FACE_CX, FACE_CY);

      // Left floating ? block (safely below top-left badge y=92!)
      const lBob = hitPulse(time, 1.338, 0.22) * -14;
      blit(c, SPR.qBlock, 114, 210 + lBob, 4, false);

      // Three floating ? blocks on the right sky (x: 1030, 1106, 1182)
      const bonked = time >= 0.878;
      const centerBounce = hitPulse(time, 0.878, 0.24) * -22;
      const sideBobL = hitPulse(time, 1.11, 0.20) * -12;
      const sideBobR = hitPulse(time, 1.576, 0.20) * -12;
      blit(c, SPR.qBlock, 1024, 164 + sideBobL, 4, false);
      blit(c, bonked ? SPR.qBlockUsed : SPR.qBlock, 1100, 164 + centerBounce, 4, false);
      blit(c, SPR.qBlock, 1176, 164 + sideBobR, 4, false);

      // Giant golden pixel '?' pops right out of the center block on 0.878!
      if (time >= 0.878) {
        const qPop = easeOutBack(time, 0.878, 0.22, 1.9);
        const qRise = easeOutCubic(time, 0.878, 0.22);
        drawPixelPlaque(c, 1132, 116 - qRise * 10, 74, 74, '？', {
          pop: qPop, bg: '#ffde4d', hi: '#fff9bd', sh: '#d47c15',
          fontSize: 52, textCol: '#ffffff', textStroke: '#381c08'
        });
      }
      drawPixelBurst(c, 1132, 178, time, 0.878, 8, 66, 11);

      // Keyword plaque 「这种感觉」 strictly at 0.94!
      if (time >= 0.94) {
        const kPop = easeOutBack(time, 0.94, 0.20, 1.7);
        drawPixelPlaque(c, 1134, 342, 226, 86, '这种感觉', {
          pop: kPop, bg: '#ffca3a', hi: '#fff4a8', sh: '#c96f14',
          fontSize: 42, textCol: '#ffffff'
        });
      }

      // Pixel Hero action: hops onto left grass (0.188), runs to right (0.412..0.652), jumps & head-bonks block (0.652..0.878), lands cleanly!
      let hx = 128, hy = 464, hSpr = SPR.heroIdle, flip = false;
      if (time < 0.188) {
        hx = 92; hy = 464; hSpr = SPR.heroIdle;
      } else if (time < 0.412) {
        const u = easeOutCubic(time, 0.188, 0.20);
        hx = lerp(92, 184, u);
        hy = 464 - Math.sin(u * Math.PI) * 52;
        hSpr = u < 0.9 ? SPR.heroJump : SPR.heroIdle;
      } else if (time < 0.652) {
        // Sprints cleanly along right grass ledge? Wait: hero hops along bottom foreground ledge (y=464) across to x=1100!
        const u = clamp((time - 0.412) / 0.24, 0, 1);
        hx = lerp(184, 1096, u);
        hy = 464;
        hSpr = (Math.floor(u * 6) % 2 === 0) ? SPR.heroRunA : SPR.heroRunB;
      } else if (time < 1.11) {
        // Leap up to bonk the middle '?' block right at 0.878 and land on 1.11!
        const u = clamp((time - 0.652) / (1.11 - 0.652), 0, 1);
        hx = 1096;
        // Peak at u = 0.5 (which is t = 0.881, right on 0.878!)
        const arc = Math.sin(u * Math.PI);
        hy = 464 - arc * 224;
        hSpr = SPR.heroJump;
      } else {
        hx = 1096;
        hy = 464 - hitPulse(time, 1.11, 0.14) * 14;
        hSpr = SPR.heroIdle;
      }
      // Subtle grounded pixel shadow under hero
      c.fillStyle = 'rgba(20, 35, 22, 0.35)';
      c.fillRect(Math.round(hx + 10), 532, 44, 6);
      blit(c, hSpr, hx, hy, 4, flip);

      // Decorative grass tufts on left/right ledges
      c.fillStyle = '#47c45e';
      c.fillRect(42, 524, 16, 12);
      c.fillRect(1024, 524, 20, 12);
      c.fillRect(1214, 524, 16, 12);
    }

    // ==================== SEGMENT 2 (1.92 - 3.60): 明明拍的时候很认真 ====================
    else if (time < 3.60) {
      const lampOn = easeOutCubic(time, 2.032, 0.18);
      drawStudioCastleBg(c, lampOn);

      // Smooth viewport morph from Seg 1 (296,80,688,456) -> Studio Viewfinder (280,80,720,456)
      const morph = easeOutCubic(time, 1.92, 0.22);
      const vx = lerp(296, 280, morph);
      const vy = 80;
      const vw = lerp(688, 720, morph);
      const vh = 456;

      drawPixelFrame(c, vx, vy, vw, vh, '#5b5273', '#9d93bd', '#2f2940', 10);
      drawVideoSafe(c, v, vx, vy, vw, vh, lerp(1.12, 1.15, morph), FACE_CX, FACE_CY);

      // Handcrafted 16-bit Brass Viewfinder Focus Corners (strictly in outer frame corners, never near face!)
      const focusIn = easeOutCubic(time, 2.26, 0.18);
      const locked = time >= 2.72;
      const inset = lerp(18, 42, focusIn);
      const bLen = 40;
      const bCol = locked ? '#ffd54a' : '#f0e6d2';
      const bOut = '#1b1624';
      const corners = [
        [vx + inset, vy + inset, 1, 1],
        [vx + vw - inset, vy + inset, -1, 1],
        [vx + inset, vy + vh - inset, 1, -1],
        [vx + vw - inset, vy + vh - inset, -1, -1]
      ];
      c.save();
      c.imageSmoothingEnabled = false;
      for (let i = 0; i < 4; i++) {
        const [cx, cy, dx, dy] = corners[i];
        c.fillStyle = bOut;
        c.fillRect(dx > 0 ? cx - 2 : cx - bLen - 2, dy > 0 ? cy - 2 : cy - 10, bLen + 4, 12);
        c.fillRect(dx > 0 ? cx - 2 : cx - 10, dy > 0 ? cy - 2 : cy - bLen - 2, 12, bLen + 4);
        c.fillStyle = bCol;
        c.fillRect(dx > 0 ? cx : cx - bLen, dy > 0 ? cy : cy - 8, bLen, 8);
        c.fillRect(dx > 0 ? cx : cx - 8, dy > 0 ? cy : cy - bLen, 8, bLen);
      }
      c.restore();

      // Left side: Pixel Hero operating the Pixel Film Camera on Tripod (strictly below top-left badge!)
      const camJolt = hitPulse(time, 2.26, 0.16) * -6;
      blit(c, SPR.camera, 146, 434 + camJolt, 5, false);
      const hStep = hitPulse(time, 2.95, 0.18) * -12;
      blit(c, time >= 2.95 ? SPR.heroJump : SPR.heroIdle, 64, 464 + hStep, 4, false);
      if (time >= 2.95) {
        drawPixelBurst(c, 96, 430, time, 2.95, 6, 46, 29);
      }

      // Right side: Pixel Clapperboard snaps shut right at beat 2.50!
      const clapClosed = time >= 2.50;
      const clapRecoil = hitPulse(time, 2.50, 0.18) * 10;
      blit(c, clapClosed ? SPR.clapperClosed : SPR.clapperOpen, 1084, 424 + clapRecoil, 5, false);
      drawPixelBurst(c, 1130, 444, time, 2.50, 8, 54, 25);

      drawPixelBurst(c, 1140, 240, time, 2.75, 8, 86, 27);
      // Keyword plaque 「很认真」 strictly at 2.75!
      if (time >= 2.75) {
        const kPop = easeOutBack(time, 2.75, 0.20, 1.75);
        drawPixelPlaque(c, 1140, 240, 218, 90, '很认真', {
          pop: kPop, bg: '#3cb371', hi: '#8df5ad', sh: '#1f6e43',
          fontSize: 48, textCol: '#ffffff'
        });
        // Gleaming pixel gold star atop the plaque on beat 3.184!
        if (time >= 3.184) {
          const sPop = easeOutBack(time, 3.184, 0.18, 2.0);
          const sc = 3 * sPop;
          blit(c, SPR.goldStar, 1140 - 8 * sc, 152 - 8 * sc, sc, false);
        }
      }
    }

    // ==================== SEGMENT 3 (3.60 - 5.20): 结果一剪出来 ====================
    else if (time < 5.20) {
      // Craft-Cut Adventure Bridge biome
      const skyBands = ['#2d3f6b', '#3e578c', '#5778b3', '#80a3d6', '#b7d0f0'];
      for (let i = 0; i < skyBands.length; i++) {
        c.fillStyle = skyBands[i];
        c.fillRect(0, i * 108, W, 110);
      }
      // Deep chasm sky behind the cut at x = 870..950
      const cutDone = easeOutCubic(time, 4.346, 0.22);
      const slideL = easeOutCubic(time, 3.60, 0.24);
      const vx = lerp(280, 148, slideL);
      const vy = lerp(80, 86, slideL);
      const vw = 720;
      const vh = lerp(456, 448, slideL);

      // Left wooden bridge ledge (stays intact under live video!)
      c.drawImage(grassStrip, 0, 0, 892, 184, 0, 534, 892, 186);

      // Right cleaved cliff & discarded pixel film-stage piece (shears cleanly off on 4.346!)
      const shearX = cutDone * 56;
      const shearY = cutDone * 24;
      const shearAng = cutDone * 0.085;

      c.save();
      c.translate(904 + shearX, 534 + shearY);
      c.rotate(shearAng);
      // Cleaved right cliff floor
      c.drawImage(grassStrip, 892, 0, W - 892, 184, 0, 0, W - 892 + 60, 186);
      // Torn wooden frame stump & pixel film-strip chunk sitting on the cleaved cliff
      c.fillStyle = '#1b1624';
      c.fillRect(10, -456, 260, 456);
      c.fillStyle = '#38304d';
      c.fillRect(18, -448, 244, 440);
      // Decorative pixel film-sprocket holes on the cut-off piece
      c.fillStyle = '#1b1624';
      for (let py = -432; py < -20; py += 44) {
        c.fillRect(30, py, 20, 26);
        c.fillRect(228, py, 20, 26);
      }
      // Subtle pixel diagonal cut-lines inside discarded reel chunk
      c.fillStyle = '#4e446b';
      c.fillRect(62, -412, 152, 168);
      c.fillRect(62, -214, 152, 168);
      c.restore();

      // Dark abyss glow inside the newly opened chasm (x: 886..960)
      if (cutDone > 0.01) {
        c.fillStyle = '#140f1f';
        c.fillRect(884, 534, Math.round(64 * cutDone), H - 534);
      }

      // Main intact live video on the left stage (ONLY ONE drawImage(v))
      drawPixelFrame(c, vx, vy, vw, vh, '#c96f32', '#f7b963', '#703714', 10);
      drawVideoSafe(c, v, vx, vy, vw, vh, 1.14, FACE_CX, FACE_CY);

      // Dashed vertical scissor guide-line along x = 888 before the cut completes
      const cutLineX = 888;
      c.save();
      c.fillStyle = cutDone > 0.2 ? '#fff4a8' : '#ffd54a';
      for (let y = 86; y < 536; y += 22) {
        if (cutDone < 0.85) {
          c.fillRect(cutLineX - 3, y, 6, 12);
        }
      }
      // Bright pixel blade slash flash trail right on 4.346 (fades cleanly in 0.22s, zero flicker!)
      const slashFade = hitPulse(time, 4.346, 0.26);
      if (slashFade > 0.01) {
        c.globalAlpha = slashFade;
        c.fillStyle = '#ffffff';
        c.fillRect(cutLineX - 8, 60, 16, 490);
        c.fillStyle = '#ffde59';
        c.fillRect(cutLineX - 16, 70, 32, 470);
      }
      c.restore();

      // Giant handcrafted 16-bit Pixel Scissors descending & snipping!
      let scisY = 76;
      let scisOpen = true;
      if (time < 3.878) {
        scisY = lerp(52, 84, easeOutCubic(time, 3.646, 0.20));
        scisOpen = true;
      } else if (time < 4.108) {
        scisY = lerp(84, 152, easeOutCubic(time, 3.878, 0.16));
        scisOpen = false;
      } else if (time < 4.346) {
        scisY = lerp(152, 134, easeOutCubic(time, 4.108, 0.16));
        scisOpen = true;
      } else {
        scisY = lerp(134, 434, easeOutCubic(time, 4.346, 0.18));
        scisOpen = false;
      }
      blit(c, scisOpen ? SPR.scissorsOpen : SPR.scissorsSnip, cutLineX - 48, scisY, 5, false);
      drawPixelBurst(c, cutLineX, 300, time, 4.346, 10, 90, 43);

      // Keyword giant stamp 「剪」 strictly at 4.36!
      if (time >= 4.36) {
        const kPop = easeOutBack(time, 4.36, 0.20, 1.85);
        drawPixelPlaque(c, 1094, 232, 174, 150, '剪', {
          pop: kPop, bg: '#e63946', hi: '#ff969e', sh: '#8c1622',
          fontSize: 90, textCol: '#ffffff'
        });
      }

      // Pixel Hero stands left, then leaps triumphantly at 4.568 and lands on 4.802!
      let hx = 44, hy = 464, hSpr = SPR.heroIdle;
      if (time >= 4.568 && time < 4.802) {
        const u = (time - 4.568) / (4.802 - 4.568);
        hx = lerp(44, 72, u);
        hy = 464 - Math.sin(u * Math.PI) * 90;
        hSpr = SPR.heroJump;
      } else if (time >= 4.802) {
        hx = 72;
        hy = 464 - hitPulse(time, 4.802, 0.14) * 10;
      }
      blit(c, hSpr, hx, hy, 4, false);
    }

    // ==================== SEGMENT 4 (5.20 - 7.08): 还是像干巴巴地念稿 ====================
    else if (time < 7.08) {
      // Desaturated stiff parchment-factory wall
      c.drawImage(paperWallStrip, 0, 0);

      // Conveyor rails on left (x: 20..280) & right (x: 1000..1260)
      const stepCount = countHitsInRange(time, hits, 5.20, 7.08);
      const stepNudge = latestHitPulse(time, hits, 5.20, 7.08, 0.12);
      const beltRows = [292, 424];
      for (let r = 0; r < beltRows.length; r++) {
        const by = beltRows[r];
        // Left belt
        c.fillStyle = '#5c5344';
        c.fillRect(16, by + 68, 266, 16);
        c.fillStyle = '#8a7e68';
        c.fillRect(16, by + 70, 266, 6);
        // Right belt
        c.fillStyle = '#5c5344';
        c.fillRect(998, by + 68, 266, 16);
        c.fillStyle = '#8a7e68';
        c.fillRect(998, by + 70, 266, 6);
        // Mechanical belt gear teeth ticking strictly on beats
        c.fillStyle = '#3d372c';
        const toothOff = (stepCount % 2) * 16;
        for (let x = 24 + toothOff; x < 270; x += 32) {
          c.fillRect(x, by + 74, 10, 6);
          c.fillRect(x + 982, by + 74, 10, 6);
        }
      }

      // Stiff identical paper-sheet bots marching mechanically in lockstep rows on beats!
      const stepShift = (stepCount % 3) * 18 - stepNudge * 6;
      for (let i = 0; i < 3; i++) {
        const lx = 26 + ((i * 86 + stepShift + 258) % 246) - 10;
        const rx = 1008 + ((i * 86 + stepShift + 258) % 246) - 10;
        blit(c, SPR.paperBot, lx, 294, 4, false);
        blit(c, SPR.paperBot, rx, 294, 4, false);
      }
      // Second lower row on right, while Hero slumps on left!
      for (let i = 0; i < 3; i++) {
        const rx2 = 1008 + ((i * 86 - stepShift + 258) % 246) - 10;
        blit(c, SPR.paperBot, rx2, 426, 4, false);
      }

      // Smooth slide from Seg 3 (148,86,720,448) -> Rigid Notebook Frame (300,86,680,448)
      const m4 = easeOutCubic(time, 5.20, 0.22);
      const vx = lerp(148, 300, m4);
      const vy = 86;
      const vw = lerp(720, 680, m4);
      const vh = 448;

      // Rigid lined notebook border with pixel spiral binder holes on left edge
      drawPixelFrame(c, vx, vy, vw, vh, '#c9bca0', '#f0e6ce', '#7a6f5b', 12);
      // Binder rings along left rim of frame
      c.fillStyle = '#4a4236';
      for (let py = vy + 24; py < vy + vh - 20; py += 44) {
        c.fillRect(vx - 18, py, 14, 10);
        c.fillStyle = '#9c9078';
        c.fillRect(vx - 16, py + 2, 8, 4);
        c.fillStyle = '#4a4236';
      }
      drawVideoSafe(c, v, vx, vy, vw, vh, 1.16, FACE_CX, FACE_CY);

      // Slumped pixel hero on left lower ledge with comic '...' pixel bubble at 6.412
      blit(c, SPR.heroIdle, 114, 464, 4, false);
      if (time >= 6.412) {
        const bPop = easeOutBack(time, 6.412, 0.16, 1.6);
        c.save();
        c.translate(210, 444);
        c.scale(bPop, bPop);
        c.fillStyle = '#3d372c';
        c.fillRect(-34, -20, 68, 36);
        c.fillStyle = '#f5eedc';
        c.fillRect(-30, -16, 60, 28);
        c.fillStyle = '#5c5344';
        c.fillRect(-16, -4, 6, 6);
        c.fillRect(-3, -4, 6, 6);
        c.fillRect(10, -4, 6, 6);
        c.restore();
      }

      // Keyword 1: 「干巴巴」 strictly at 5.68 (left margin, below top-left badge!)
      if (time >= 5.68) {
        const k1 = easeOutBack(time, 5.68, 0.18, 1.4);
        drawPixelPlaque(c, 152, 186, 218, 86, '干巴巴', {
          pop: k1, bg: '#c9b893', hi: '#ede2c7', sh: '#7d7055',
          fontSize: 46, textCol: '#332c22', textStroke: '#f7f0dc', textShadow: '#8c7e62'
        });
      }
      // Keyword 2: 「念稿」 strictly at 6.28 (right margin!)
      if (time >= 6.28) {
        const k2 = easeOutBack(time, 6.28, 0.18, 1.4);
        drawPixelPlaque(c, 1126, 186, 206, 86, '念稿', {
          pop: k2, bg: '#b8aa8c', hi: '#e3d8be', sh: '#6e6450',
          fontSize: 50, textCol: '#2e2820', textStroke: '#f5eedc', textShadow: '#7d725c'
        });
      }
    }

    // ==================== SEGMENT 5 (7.08 - 8.80): 连自己都看不下去 ====================
    else if (time < 8.80) {
      // Deep castle dungeon backdrop behind the closing shutters
      c.fillStyle = '#1d1829';
      c.fillRect(0, 0, W, H);

      // 3 crisp beat-locked ratchet slams compressing the composition!
      // Opening stays strictly >= [458..822], preserving 95px clearance on BOTH sides of face (553..727)!
      const s1 = easeOutCubic(time, 7.114, 0.15);
      const s2 = easeOutCubic(time, 7.570, 0.14);
      const s3 = easeOutCubic(time, 7.800, 0.14);
      const openL = Math.round(300 + s1 * 68 + s2 * 50 + s3 * 40); // 300 -> 368 -> 418 -> 458
      const openR = W - openL;                                     // 980 -> 912 -> 862 -> 822

      // Subtle micro-jolt on the shutters themselves right at each slam (never on the speaker's face!)
      const jolt = (hitPulse(time, 7.114, 0.12) + hitPulse(time, 7.570, 0.12) + hitPulse(time, 7.800, 0.14)) * 5;

      // Top & bottom castle stone lintels framing y=86..534
      c.fillStyle = '#332d45';
      c.fillRect(openL, 0, openR - openL, 86);
      c.fillStyle = '#1b1624';
      c.fillRect(openL, 80, openR - openL, 6);
      c.fillStyle = '#181424';
      c.fillRect(openL, 534, openR - openL, H - 534);
      c.fillStyle = '#5c5373';
      c.fillRect(openL, 534, openR - openL, 8);

      // Single steady live video clipped cleanly to [openL, openR] — face 100% centered & unobstructed!
      drawVideoSafe(c, v, 300, 86, 680, 448, 1.18, FACE_CX, FACE_CY, openL, openR);

      // Left heavy castle stone shutter (edge at openL)
      c.drawImage(stoneShutterTex, 520 - openL, 0, openL, H, -jolt, 0, openL, H);
      // Right heavy castle stone shutter (edge at openR)
      c.drawImage(stoneShutterTex, 0, 0, W - openR, H, openR + jolt, 0, W - openR, H);

      // Calm dark mask over top-left badge region & bottom subtitle region for crisp UI contrast
      c.fillStyle = 'rgba(18, 14, 28, 0.55)';
      c.fillRect(0, 542, W, H - 542);

      // Yellow-black pixel caution chevrons along both inner shutter lips (y=86..534)
      for (let y = 86; y < 534; y += 28) {
        const isY = ((y - 86) / 28) % 2 === 0;
        c.fillStyle = '#1b1624';
        c.fillRect(openL - 18, y, 18, 28);
        c.fillRect(openR, y, 18, 28);
        c.fillStyle = isY ? '#e6a82e' : '#332d45';
        c.fillRect(openL - 14, y + 3, 10, 22);
        c.fillRect(openR + 4, y + 3, 10, 22);
      }

      // Pixel dust puffs at floor on each slam
      drawPixelBurst(c, openL, 532, time, 7.114, 5, 42, 71);
      drawPixelBurst(c, openR, 532, time, 7.114, 5, 42, 72);
      drawPixelBurst(c, openL, 532, time, 7.570, 5, 42, 75);
      drawPixelBurst(c, openR, 532, time, 7.570, 5, 42, 76);
      drawPixelBurst(c, openL, 532, time, 7.800, 7, 56, 78);
      drawPixelBurst(c, openR, 532, time, 7.800, 7, 56, 79);

      // Pixel Hero bracing heroically against the left stone shutter!
      blit(c, SPR.heroBrace, openL - 74, 462, 4, true);

      // Keyword plaque 「看不下去」 bolted squarely onto the right stone shutter strictly at 7.76!
      if (time >= 7.76) {
        const kPop = easeOutBack(time, 7.76, 0.18, 1.65);
        drawPixelPlaque(c, 1044, 288, 316, 100, '看不下去', {
          pop: kPop, bg: '#5e3c6b', hi: '#a77bb8', sh: '#321c3b',
          fontSize: 54, textCol: '#ffdf6b'
        });
        // Comic pixel sweat-drop popping next to plaque on 8.038 & 8.26
        const sw1 = easeOutCubic(time, 8.038, 0.18);
        if (sw1 > 0) {
          c.save();
          c.fillStyle = '#1b1624';
          c.fillRect(1188, 182 + sw1 * 18, 16, 24);
          c.fillStyle = '#75e6ff';
          c.fillRect(1192, 186 + sw1 * 18, 8, 16);
          c.fillStyle = '#ffffff';
          c.fillRect(1192, 188 + sw1 * 18, 4, 6);
          c.restore();
        }
      }
    }

    // ==================== SEGMENT 6 (8.80 - 11.24): 其实呢，把一条普通原片 ====================
    else if (time < 11.24) {
      // Ultra-clean, bright, refreshed morning sky (clearing away all clutter!)
      const skyCols = ['#9ce3ff', '#bceeff', '#dbf7ff', '#f2fcff', '#ffffff'];
      for (let i = 0; i < skyCols.length; i++) {
        c.fillStyle = skyCols[i];
        c.fillRect(0, i * 108, W, 110);
      }
      // Minimal, airy pixel clouds & serene mint hill
      blit(c, SPR.cloud, 360, 20, 3, false);
      blit(c, SPR.cloud, 1054, 52, 3, false);
      c.fillStyle = '#7de091';
      c.fillRect(0, 514, W, 24);
      c.fillStyle = '#a4f5b4';
      c.fillRect(0, 514, W, 6);
      c.drawImage(grassStrip, 0, 536);

      // Smooth opening from Seg 5 doorway (300,86,680,448) -> Crisp Raw-Clip Card (236,82,808,452)
      const openU = easeOutCubic(time, 8.80, 0.36);
      const vx = lerp(300, 236, openU);
      const vy = lerp(86, 82, openU);
      const vw = lerp(680, 808, openU);
      const vh = lerp(448, 452, openU);

      // Clean white-and-sky-blue pixel film card frame (simple raw footage feel!)
      drawPixelFrame(c, vx, vy, vw, vh, '#edf5fa', '#ffffff', '#94b3cc', 10);
      // Clean blue pixel sprocket ticks on outer frame sides
      c.fillStyle = '#70a5cf';
      for (let py = vy + 22; py < vy + vh - 20; py += 44) {
        c.fillRect(vx - 8, py, 6, 18);
        c.fillRect(vx + vw + 2, py, 6, 18);
      }
      drawVideoSafe(c, v, vx, vy, vw, vh, lerp(1.18, 1.10, openU), FACE_CX, FACE_CY);

      // Retreating stone shutters clearing off-screen smoothly at 8.80..9.18 + flying pixel rubble
      if (time < 9.25) {
        const ret = easeOutCubic(time, 8.80, 0.34);
        const shL = Math.round(lerp(458, -40, ret));
        const shR = Math.round(lerp(822, W + 40, ret));
        if (shL > 0) c.drawImage(stoneShutterTex, 520 - shL, 0, shL, H, 0, 0, shL, H);
        if (shR < W) c.drawImage(stoneShutterTex, 0, 0, W - shR, H, shR, 0, W - shR, H);
        // Deterministic bursting brick chunks right at 8.80..9.25
        const bu = clamp((time - 8.80) / 0.42, 0, 1);
        c.save();
        c.globalAlpha = 1 - bu;
        for (let i = 0; i < 12; i++) {
          const side = i % 2 === 0 ? -1 : 1;
          const bx = 640 + side * (160 + bu * (220 + hash1(i * 19) * 240));
          const by = 140 + (i % 6) * 68 - bu * 90 + bu * bu * 240;
          c.fillStyle = '#544e69';
          c.fillRect(Math.round(bx), Math.round(by), 24, 18);
          c.fillStyle = '#1e1b29';
          c.strokeRect(Math.round(bx), Math.round(by), 24, 18);
        }
        c.restore();
        drawPixelBurst(c, 458, 300, time, 8.962, 8, 95, 89);
        drawPixelBurst(c, 822, 300, time, 8.962, 8, 95, 90);
      }

      // Pixel Hero hops happily on the left holding up the sparkling Raw Film Gem at 9.648!
      const hPop = easeOutCubic(time, 9.184, 0.22);
      const heroY = 464 - hitPulse(time, 9.648, 0.20) * 26;
      if (hPop > 0.01) {
        blit(c, time >= 9.648 && time < 9.85 ? SPR.heroJump : SPR.heroIdle, lerp(-70, 92, hPop), heroY, 4, false);
        if (time >= 9.648) {
          const gPop = easeOutBack(time, 9.648, 0.20, 1.8);
          const sc = 4 * gPop;
          blit(c, SPR.filmGem, 124 - 8 * sc, 392 - 8 * sc, sc, false);
        }
      }

      // Keyword plaque 「普通原片」 strictly at 10.10 (exact hit 10.106)!
      if (time >= 10.10) {
        const kPop = easeOutBack(time, 10.10, 0.20, 1.6);
        drawPixelBurst(c, 1152, 266, time, 10.106, 6, 76, 101);
        drawPixelPlaque(c, 1152, 266, 216, 90, '普通原片', {
          pop: kPop, bg: '#ffffff', hi: '#ffffff', sh: '#8ab8db',
          fontSize: 40, textCol: '#1f446b', textStroke: '#ffffff', textShadow: '#b8d7f0'
        });
      }

      // Two quiet stepping stars light up on the right hill at 10.568 & 10.806
      if (time >= 10.568) {
        const p1 = easeOutBack(time, 10.568, 0.16, 1.7);
        blit(c, SPR.goldStar, 1088 - 24 * p1, 466 - 24 * p1, 3 * p1, false);
      }
      if (time >= 10.806) {
        const p2 = easeOutBack(time, 10.806, 0.16, 1.7);
        blit(c, SPR.goldStar, 1172 - 24 * p2, 434 - 24 * p2, 3 * p2, false);
      }
    }

    // ==================== SEGMENT 7 (11.24 - 12.72): 剪成有大片感 ====================
    else if (time < 12.72) {
      // Grand expansion from Seg 6 (236,82,808,452) -> Full-width Hero Cinema Panorama (0,76,1280,476)
      const exp = easeOutCubic(time, 11.24, 0.28);
      const vx = lerp(236, 0, exp);
      const vy = lerp(82, 76, exp);
      const vw = lerp(808, W, exp);
      const vh = lerp(452, 476, exp);

      // Deep royal midnight-indigo cinema backdrop (makes top-left badge & bottom subtitles razor-sharp!)
      c.fillStyle = '#141026';
      c.fillRect(0, 0, W, H);

      // Subtle sunset sky peeking behind the expanding frame during transition
      if (exp < 0.99) {
        const sg = c.createLinearGradient(0, 76, 0, 552);
        sg.addColorStop(0, '#ff8e53');
        sg.addColorStop(0.5, '#ffd166');
        sg.addColorStop(1, '#4c3870');
        c.fillStyle = sg;
        c.fillRect(0, 76, W, 476);
      }

      // Heroic panoramic live video (single draw, dead-center face x=534..746, y=188..432!)
      drawVideoSafe(c, v, vx, vy, vw, vh, lerp(1.10, 1.18, exp), FACE_CX, 385);

      // Warm golden-hour atmospheric side rays & cinematic edge vignette (strictly outer margins, clear of face!)
      c.save();
      const leftGlow = c.createLinearGradient(0, 76, 360, 552);
      leftGlow.addColorStop(0, 'rgba(255, 168, 76, 0.36)');
      leftGlow.addColorStop(1, 'rgba(255, 168, 76, 0)');
      c.fillStyle = leftGlow;
      c.fillRect(0, 76, 380, 476);

      const rightGlow = c.createLinearGradient(W, 76, 900, 552);
      rightGlow.addColorStop(0, 'rgba(255, 198, 92, 0.34)');
      rightGlow.addColorStop(1, 'rgba(255, 198, 92, 0)');
      c.fillStyle = rightGlow;
      c.fillRect(900, 76, 380, 476);
      c.restore();

      // Majestic 16-bit Castle Turrets & Fluttering Hero Banners rising on outer margins (x<210 & x>1070)
      const rise = easeOutCubic(time, 11.264, 0.30);
      const castleOffY = (1 - rise) * 210;
      c.save();
      c.beginPath();
      c.rect(0, 76, W, 476);
      c.clip();
      drawHeroCastleSilhouette(c, 22, 552 + castleOffY, false);
      drawHeroCastleSilhouette(c, W - 22, 552 + castleOffY, true);
      // Stately slow cape/banner toggle aligned to weak beats (11.72, 12.18, 12.642)
      const wave = (time >= 11.72 && time < 12.18) || time >= 12.642 ? 1 : 0;
      drawHeroBanner(c, 102, 356 + castleOffY, wave);
      drawHeroBanner(c, W - 166, 356 + castleOffY, 1 - wave);
      // Pixel Hero standing proudly on the left castle battlement!
      blit(c, SPR.heroIdle, 36, 266 + castleOffY, 4, false);
      c.restore();

      // Ornate Golden 16-Bit Cinema Trim Rails at top (y=72..78) & bottom (y=550..556)
      c.fillStyle = '#141026';
      c.fillRect(0, 0, W, 74);
      c.fillRect(0, 552, W, H - 552);
      // Gleaming gold pixel rails
      c.fillStyle = '#b8761c';
      c.fillRect(0, 72, W, 6);
      c.fillRect(0, 550, W, 6);
      c.fillStyle = '#ffe270';
      c.fillRect(0, 72, W, 3);
      c.fillRect(0, 550, W, 3);
      // Subtle twinkling gold stars in top bar (strictly right of x=310 so top-left badge stays clean!)
      const starXs = [360, 512, 768, 940, 1110, 1218];
      for (let i = 0; i < starXs.length; i++) {
        c.fillStyle = i % 2 === 0 ? '#ffe680' : '#ffffff';
        c.fillRect(starXs[i], 28 + (i % 3) * 14, 4, 4);
      }

      // Keyword Hero Crest 「大片感」 strictly at 11.80 (stately weak-beat reveal, no jarring bounce!)
      if (time >= 11.80) {
        const kFade = easeOutCubic(time, 11.80, 0.28);
        c.save();
        c.globalAlpha = kFade;
        // Golden pixel wing accents flanking the hero crest
        const cx = 1072, cy = 212;
        c.fillStyle = '#1b1624';
        c.fillRect(cx - 178, cy - 18, 356, 36);
        c.fillStyle = '#ffcf47';
        c.fillRect(cx - 174, cy - 14, 348, 28);
        c.fillStyle = '#fff5b8';
        c.fillRect(cx - 170, cy - 10, 340, 8);
        drawPixelPlaque(c, cx, cy, 296, 102, '大片感', {
          pop: lerp(0.88, 1.0, kFade), bg: '#e69b19', hi: '#fff29c', sh: '#8c4b08',
          fontSize: 58, textCol: '#ffffff', textStroke: '#291404'
        });
        c.restore();
      }
    }

    // ==================== SEGMENT 8 (12.72 - 14.80): 真没你想象中的那么玄学 ====================
    else {
      // Charming 16-Bit Wooden Theater Backstage Reveal!
      c.fillStyle = '#2d2338';
      c.fillRect(0, 0, W, 536);
      // Warm wooden backstage planking
      for (let x = 0; x < W; x += 48) {
        c.fillStyle = (x % 96 === 0) ? '#3b2c45' : '#34273e';
        c.fillRect(x, 0, 46, 536);
      }
      // Wooden ceiling rigging rafter (clear of top-left badge!)
      c.fillStyle = '#5c3824';
      c.fillRect(295, 0, W - 295, 22);
      c.fillStyle = '#8a583a';
      c.fillRect(295, 16, W - 295, 6);
      // Backstage stage floor & calm dark subtitle zone
      c.fillStyle = '#73472d';
      c.fillRect(0, 536, W, 22);
      c.fillStyle = '#a36841';
      c.fillRect(0, 536, W, 6);
      c.fillStyle = '#181324';
      c.fillRect(0, 558, W, H - 558);

      // Smooth pullback from panoramic (0,76,1280,476) -> Backstage Stage Frame (148,84,760,452)
      const backU = easeOutCubic(time, 12.72, 0.36);
      const vx = lerp(0, 148, backU);
      const vy = lerp(76, 84, backU);
      const vw = lerp(W, 760, backU);
      const vh = lerp(476, 452, backU);

      // Hanging painted pixel cloud prop on strings in the left wing (exposed as panorama pulls back!)
      if (backU > 0.25) {
        c.save();
        c.globalAlpha = clamp((backU - 0.25) / 0.5, 0, 1);
        // Rope hanging from top (below badge y=92)
        c.fillStyle = '#d9c598';
        c.fillRect(68, 96, 4, 86);
        blit(c, SPR.cloud, 24, 174, 4, false);
        // Wooden backstage pulley wheel at top right of video frame
        c.fillStyle = '#8a583a';
        c.fillRect(928, 22, 16, 20);
        c.fillStyle = '#d9c598';
        c.fillRect(934, 42, 4, 494);
        c.restore();
      }

      // Main framed stage with wooden theater props frame
      drawPixelFrame(c, vx, vy, vw, vh, '#8c5530', '#d9985f', '#4f2c15', 10);
      drawVideoSafe(c, v, vx, vy, vw, vh, lerp(1.18, 1.12, backU), FACE_CX, FACE_CY);

      // Left Wing: Wooden Backstage Lever & Pixel Hero who pulls it right at 13.94!
      const pulled = time >= 13.94;
      if (backU > 0.4) {
        c.save();
        c.globalAlpha = clamp((backU - 0.4) / 0.4, 0, 1);
        // Lever base box
        c.fillStyle = '#1b1624';
        c.fillRect(88, 502, 40, 34);
        c.fillStyle = '#755c46';
        c.fillRect(92, 506, 32, 26);
        // Lever stick (tilts left before 13.94, snaps right at 13.94!)
        c.fillStyle = '#d9c598';
        if (!pulled) {
          c.fillRect(96, 476, 8, 28);
          c.fillStyle = '#e63946';
          c.fillRect(92, 468, 16, 12);
        } else {
          c.fillRect(112, 476, 8, 28);
          c.fillStyle = '#47c45e';
          c.fillRect(108, 468, 16, 12);
        }
        // Pixel Hero next to lever (hops cheerfully when lever flips!)
        const hHop = hitPulse(time, 13.94, 0.22) * -28;
        blit(c, pulled && time < 14.22 ? SPR.heroJump : SPR.heroIdle, 24, 464 + hHop, 4, false);
        c.restore();
      }

      // Right Reveal Board (x: 932..1260):
      // Phase A (13.576..13.94): Mysterious purple rune-bubble inflates humorously before popping!
      if (time >= 13.576 && time < 13.94) {
        const mGrow = easeOutBack(time, 13.576, 0.22, 1.5) + hitPulse(time, 13.798, 0.14) * 0.12;
        const cx = 1094, cy = 248;
        c.save();
        c.translate(cx, cy);
        c.scale(mGrow, mGrow);
        // Pixelated mystical purple aura octagon
        c.fillStyle = '#241438';
        c.fillRect(-94, -74, 188, 148);
        c.fillStyle = '#6c3ba6';
        c.fillRect(-86, -66, 172, 132);
        c.fillStyle = '#9e6be0';
        c.fillRect(-74, -54, 148, 108);
        c.fillStyle = '#e4c7ff';
        c.fillRect(-52, -32, 24, 16);
        blit(c, SPR.spark, -64, -46, 3, false);
        blit(c, SPR.spark, 38, 18, 3, false);
        c.restore();
      }

      // Phase B (13.94..14.80): POP! Mystical bubble bursts into confetti; 「玄学」 slams in with slash + 3 craft tools!
      if (time >= 13.94) {
        drawPixelBurst(c, 1094, 210, time, 13.94, 12, 118, 139);
        const kPop = easeOutBack(time, 13.94, 0.20, 1.75);
        const slashU = easeOutCubic(time, 14.032, 0.18);
        drawPixelPlaque(c, 1094, 200, 260, 104, '玄学', {
          pop: kPop, bg: '#5d3b8c', hi: '#a783d9', sh: '#321c52',
          fontSize: 64, textCol: '#ffffff', slash: slashU
        });

        // Open wooden craft-box shelf revealing the 3 simple craft tools (Scissors + Music Note + Star)!
        const boxU = easeOutBack(time, 14.032, 0.22, 1.45);
        c.save();
        c.translate(1094, 384);
        c.scale(boxU, boxU);
        c.fillStyle = '#1b1624';
        c.fillRect(-146, -64, 292, 128);
        c.fillStyle = '#8c5530';
        c.fillRect(-140, -58, 280, 116);
        c.fillStyle = '#d9985f';
        c.fillRect(-140, -58, 280, 6);
        c.fillStyle = '#2a1f36';
        c.fillRect(-126, -44, 252, 88);
        // Three recessed velvet slots
        c.fillStyle = '#3f2e52';
        c.fillRect(-116, -34, 70, 68);
        c.fillRect(-35, -34, 70, 68);
        c.fillRect(46, -34, 70, 68);
        c.restore();

        // Tool 1: Pixel Scissors (pops on 14.032)
        if (time >= 14.032) {
          const t1 = easeOutBack(time, 14.032, 0.16, 1.8);
          const sc = 3 * t1;
          blit(c, SPR.scissorsOpen, 1013 - 10 * sc, 384 - 10 * sc, sc, false);
        }
        // Tool 2: Pixel Beat Music Note (pops on 14.26)
        if (time >= 14.26) {
          const t2 = easeOutBack(time, 14.26, 0.16, 1.8);
          const sc = 3.2 * t2;
          blit(c, SPR.musicNote, 1094 - 8 * sc, 384 - 8 * sc, sc, false);
          drawPixelBurst(c, 1094, 384, time, 14.26, 6, 46, 142);
        }
        // Tool 3: Pixel Victory Gold Star (pops on 14.50 and locks solid!)
        if (time >= 14.50) {
          const t3 = easeOutBack(time, 14.50, 0.16, 1.9);
          const sc = 3.4 * t3;
          blit(c, SPR.goldStar, 1175 - 8 * sc, 384 - 8 * sc, sc, false);
          drawPixelBurst(c, 1175, 384, time, 14.50, 8, 56, 145);
        }
      }
    }

    c.restore();
  }

  window.pixel = {blit, SPR, drawPixelFrame, drawPixelPlaque, drawSunnyHills, drawVideoSafe, drawPixelBurst, drawHeroCastleSilhouette, drawHeroBanner, grassStrip};
  window.styles[3] = {
    name: '剪辑闯关记',
    line:'一个戴耳机的像素小人跟着你闯关，顶出问号、剪断平台，再冲上城堡。',
    later:'平台横移，把「粗剪录屏」的字幕样张铺满画面。像素小人留在边缘，箭头跟随光标，选定样式才升旗。',
    draw: draw
  };
})();
