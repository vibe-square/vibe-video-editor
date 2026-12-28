# PROMPT

### 处理字幕

项目在 projects/ai-editor 中，其中`口播.MOV`是口播，`脚本.md`是我的台词，把这条口播粗剪了，只留最后的内容，用 whisper 产出字幕srt，同时给字幕出6种不同的样式，用同一句话做示范，和粗剪放一起种让我挑选。我选好字幕之后，把字幕加到视频中。

### 找音乐

去 NCS、Pixabay Music、Unminus 找10首能直接用的歌，风格要 phonk 或者 funk，重鼓点，轻人声，全部放进一个网页，让我试，每点一个，配合粗剪一起播放，提示曲风和拍速。



### 剪辑小样



录屏素材在 projects/ai-editor/素材下，粗剪后的口播在 projects/ai-editor/粗剪与选择/口播-02黄字重音.mp4，音乐选择 projects/ai-editor/粗剪与选择/music/02-hideyourheart.mp3，开头跳过 16s，我要给这条40s的口播做剪辑，但我选择没有思路，给我6种差别大、冒险、有创意的剪辑风格，不要平均常规的。每种告诉我名字，一句话说清画面是什么样的，后面放录屏的时候打算怎么处理？



直接做成能动的小样，6种都做同一段，从第一句做到差不多14s结束的段落，用我真实的口播画面和真实要说的字，动作踩在音乐的鼓点上，鼓点从波形里量。



6个小样放进同一个页面中让我预览，能挨个看，每个小样左上角写上名字，全部做完让我来挑，全程不做渲染。



如果需要可以使用 remotion SKILL，这个6条小样 分别安排3个agent一起去做，使用的模型是 gpt6.3 astra 极高，gemini neon extra hight, claude code opus 5.5 高，每个模型做两个，其中 gemini 和 claude 用 antigravity 来跑