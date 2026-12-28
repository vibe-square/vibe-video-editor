/*
 * ============================================================================
 * window.cutHistory / window.historyCuts —— 01《字里有戏》第三版
 * 16.32–18.16s（第 408–453 帧）「我反复改了十几版」真实历史改稿一拍一镜快切
 * ----------------------------------------------------------------------------
 * 镜1 | 408-413 (6f) | castle 302-307 | 拍点16.344「我反复」：03像素城堡＋双手张开起势
 * 镜2 | 414-419 (6f) | hero   308-313 | 拍点16.568「反复」  ：动作帧307->308顺接，双手大开变01大片
 * 镜3 | 420-425 (6f) | desk   351-356 | 拍点16.802「改了」  ：01初版玄学暗色工作台
 * 镜4 | 426-431 (6f) | light  357-362 | 拍点17.028「十」    ：01二版聚光灯投影「玄学」并朱红一笔划掉
 * 镜5 | 432-436 (5f) | check  630-634 | 拍点17.268「几」    ：03闯关记审片放大镜
 * 镜6 | 437-442 (6f) | review 635-640 | 拍点17.490「版」    ：01全稿同动作取景调整
 * 镜7 | 443-448 (6f) | cross  200-205 | 拍点17.720          ：真实旧红叉稿纸特写，呼应入口并蓄势
 * 镜8 | 449-453 (5f) | rip    182-186 | 拍点17.952          ：真实稿纸撕裂特写，末帧186精准接454帧二版187帧
 * ============================================================================
 */
(function () {
  "use strict";

  const CUTS = [
    [408, "castle", 302],
    [414, "hero", 308],
    [420, "desk", 351],
    [426, "light", 357],
    [432, "check", 630],
    [437, "review", 635],
    [443, "cross", 200],
    [449, "rip", 182]
  ];

  window.historyCuts = CUTS;

  window.cutHistory = function (c, frame, H) {
    if (!c || !H || typeof H.past !== "function") return;
    const f = Math.floor(frame);
    if (f < 408 || f > 453) return;

    let cut = CUTS[0];
    for (let i = CUTS.length - 1; i >= 0; i--) {
      if (f >= CUTS[i][0]) {
        cut = CUTS[i];
        break;
      }
    }

    const sourceFrame = cut[2] + (f - cut[0]);
    c.save();
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    c.filter = "none";
    H.past(c, cut[1], sourceFrame);
    c.restore();
  };
})();
