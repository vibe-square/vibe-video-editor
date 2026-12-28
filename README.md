# Vibe Video Editor

用 AI 协助剪辑口播和录屏教程。先对照录音剪掉重录和停顿，用 Whisper 生成字幕，再在浏览器里对比配乐和剪辑小样。选定风格后，沿同一条时间线完成精剪、审片和导出。

首期项目 [《AI 剪辑视频基础教程》](projects/ai-editor/) 保留了从 40 秒片头《字里有戏》到 9 分 03 秒完整教程的制作过程。可以从一个独立动画开始看，也可以沿着字幕、逐句对照表和代码研究某个镜头怎么剪。

## 先看一个能直接运行的例子

克隆仓库后，用支持 WebGL 2 的浏览器打开 [剪辑七站.html](projects/ai-editor/教程粗剪/剪辑七站.html)。这个单文件演示内嵌了 Three.js 和场景资源，无需安装依赖或准备视频素材。在 macOS 上，可以从仓库根目录运行下方命令。

```sh
open -a "Google Chrome" "projects/ai-editor/教程粗剪/剪辑七站.html"
```

镜头沿轨道走过粗剪、字幕、配乐、精剪、选样、优化和完成七站。按 `1`–`7` 单看一站，按 `0` 连播。空格暂停，左右方向键逐帧查看。每一站的动作设计见[转场说明](projects/ai-editor/教程粗剪/七站转场/说明.md)。

## 拆看第一期

| 想了解什么 | 从哪里看 |
| --- | --- |
| 如何处理口误、重录和停顿 | [粗剪说明](projects/ai-editor/教程粗剪/粗剪说明.md) · [剪辑点](projects/ai-editor/教程粗剪/剪辑点.csv) |
| 如何用同一段口播比较不同方案 | [配乐试听](projects/ai-editor/粗剪与选样/配乐试听.html) · [开场试映](projects/ai-editor/粗剪与选样/开场试映.html) |
| 撕纸和改稿快剪怎么做 | [《字里有戏》第三版](projects/ai-editor/粗剪与选样/01字里有戏/全稿预览-第三版.html) · [第三版改动](projects/ai-editor/粗剪与选样/01字里有戏/第三版改动.md) |
| 每句讲解对应哪段录屏 | [完整字幕](projects/ai-editor/教程粗剪/教程整片-04.srt) · [逐句对照表](projects/ai-editor/教程粗剪/整片工程/逐句对照-04.csv) |
| 试听音乐时，画中人物如何对上口型 | [整片 05](projects/ai-editor/教程粗剪/教程整片-05.html) · [同步核验记录](projects/ai-editor/教程粗剪/整片说明-05.md) |

**完整审片需要本地素材。** Git 保存代码、字幕、剪辑记录和说明。原始视频、音乐、混音、取帧图片及部分人物遮罩由本地单独保存。只克隆仓库就能阅读上表中的文档和数据，播放带素材的页面前需按原目录结构恢复项目备份。

整片 05 沿用 04 的画面、时间线和字幕，更新了试听混音。恢复时尤其要核对以下文件，路径相对于 `projects/ai-editor/`。

- `教程粗剪/教程口播-粗剪01.mp4` 和 `教程粗剪/整片工程/审片音轨-05.wav`
- `教程粗剪/整片工程/` 下各版取帧目录和 `教程粗剪/五处改稿/` 的图片
- `粗剪与选样/口播-02黄字重音.mp4`、`粗剪与选样/01字里有戏/工程/silhouette.js` 和对应的录屏、底片资源

恢复后在 Chrome 中打开 `教程整片-05.html`，点击播放。可以在地址末尾加 `#tutorial` 跳到教学段，加 `#t=179.36` 检查第二首音乐试听，或用 `#v1` 至 `#v5` 查看五处改稿。通过 HTTP 预览时，服务器需支持 Range 请求，方便拖动音视频进度。

## 开始下一期

每期在 `projects/` 下独立建目录。先放入口播、脚本和录屏，保留原件。下面以 `next-video` 为例。

```text
projects/next-video/
├── 口播.MOV
├── 脚本.md
├── 素材/          录屏和补充画面
├── 粗剪与选样/    粗剪、SRT 和可比较的小样
├── 成片/          确认后导出的文件和验收记录
└── .work/         可重新生成的临时文件
```

让剪辑助手先读 [AGENTS.md](AGENTS.md)、[剪辑清单](.agents/skills/ai-jianji/SKILL.md) 和 [我的规矩](.agents/skills/ai-jianji/我的规矩.md)。[PROMPT.md](PROMPT.md) 保留了第一期的原始指令。新一期可以从下面这段开始。

> 项目在 `projects/next-video/`。先对照 `口播.MOV` 和 `脚本.md` 做粗剪，重复录制优先保留最后一次完整表达。用 Whisper 听写粗剪，以实际口播为准，交付 SRT 和剪辑点。用同一句话同屏展示六款字幕，等我选好再继续。

确认粗剪后，用同一段口播试听配乐、比较开场。选定风格后再逐句匹配录屏，按新口播的发音、手势和音乐波形安排动作。把每次改稿保存为独立版本，先在浏览器审片，确认后再导出。

## 复现第一期的 4K 导出

[导出脚本](projects/ai-editor/scripts/export_v05_4k.js) 和 [验收脚本](projects/ai-editor/scripts/verify_v05_4k_mp4.py) 绑定了首期 05 版的文件名、分段帧号和试听时间窗。换片时需要重新配置这些数据。

运行环境为 macOS、安装在 `/Applications` 的 Google Chrome、提供全局 `fetch` 和 `WebSocket` 的 Node.js，以及带 `libx264` 和 `aac_at` 编码器的 FFmpeg 和 ffprobe。验收另需 Python 3、NumPy 和 Pillow。

确认整片能正常播放、磁盘空间充足后，在仓库根目录分步执行。**完整导出会覆盖同名 MP4，请先备份已有成片。**

```sh
# 1. 生成关键帧对照图和 50 帧测试片，检查字幕、人物与转场
node projects/ai-editor/scripts/export_v05_4k.js preflight

# 2. 确认预检结果后，分段导出并合成整片
node projects/ai-editor/scripts/export_v05_4k.js full

# 3. 检查成片的帧数、画面、响度和音画同步
python3 projects/ai-editor/scripts/verify_v05_4k_mp4.py
```

成片写入 `projects/ai-editor/成片/AI剪辑视频基础教程-4K.mp4`。历史规格和检查结果见 [4K 导出说明](projects/ai-editor/成片/成片导出说明-4K.md)。

导出脚本会复用帧数匹配的分段。修改画面或素材后，先移走 `.work/export_v05_4k/chunks/` 中的旧分段，避免混入上一版画面。保留 `preflight/` 直到关键帧对照验收结束。

## 归档与提交

- 按原目录备份素材、审片资源和最终成片。只清理能重新生成的缓存，保留需要复用的脚本和剪辑决策。
- 提交前查看 [忽略规则](.gitignore) 并运行 `git diff --cached --name-only`。检查截图、字幕和日志，避免提交私人信息或本机路径。
- 发布前核对[配乐来源与署名](projects/ai-editor/粗剪与选样/music/CREDITS.md)，并确认本期所用素材的授权范围。
