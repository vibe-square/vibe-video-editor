// 整片 04 画面引擎：在 03 版 13 项基础上全面落实第 1–9 项修订
// 1. 准备素材 2x 5s 带同步加速原声 | 2. 教学与七站配乐联动(Hide Your Heart 16s) | 3. 真实 SRT 与真实粗剪播放(无假卡)
// 4. 删 S064–S072 录屏/片头差异段 | 5. 音乐试听全段去掉多余自绘鼠标 | 6. 音乐试听内嵌口播 25fps 原速连续无卡顿
// 7. 全部 Prompt 核对原始真实文本 + 原 Prompt 气泡平滑展开过渡到清晰排版卡 | 8. 选样删口播误读名、保留工程名与先看后评
// 9. 五处改稿按片头实说顺序重排（旧 1→4→5→2→3）
(()=>{
const stage=document.getElementById('screen'),c=stage.getContext('2d',{alpha:false}),v=document.getElementById('tutor');
const {rows,subs,timeline,demos,totalFrames}=edit;
const darkBg='#0e1218',orange='#f15520',orangeHi='#ff8347',sun='#ffda60',white='#fffefa',green='#3ad67d';
const font='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const mono='Menlo,Monaco,"SF Mono",monospace';
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const ease=(x,a=0,b=1)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const lerp=(a,b,u)=>a+(b-a)*u;
const fmt=n=>('0'+n).slice(-2);

const rect=(x,y,w,h,col,r=0)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const strokeRect=(x,y,w,h,col,lw=2,r=0)=>{if(w<=0||h<=0)return;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.roundRect(x,y,w,h,r);c.stroke()};
const text=(str,x,y,size=28,col=white,weight=600,align='left',max=1180)=>{c.font=weight+' '+size+'px '+font;c.fillStyle=col;c.textBaseline='middle';c.textAlign=align;c.fillText(str,x,y,max)};
const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};

function img(im,x,y,w,h,r=0,crop=null){
 c.save();
 if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.clip()}
 if(crop)c.drawImage(im,...crop,x,y,w,h);else c.drawImage(im,x,y,w,h);
 c.restore();
}

// 1.0x native full-bleed renderer (ZERO blurry bitmap upscaling!)
function fullUI(im){
 c.drawImage(im,0,0,im.width,im.height,0,0,1280,720);
 return {
  pt:(nx,ny)=>[nx*1280,ny*720],
  box:(nx,ny,nw,nh)=>[nx*1280,ny*720,nw*1280,nh*720]
 };
}

// Dark scrim ONLY behind upper card area (y=0..612, soft fade-out strictly above bottom captions!)
function cardBackdrop(alpha=0.66){
 if(alpha<=0.005)return;
 const g=c.createLinearGradient(0,556,0,612);
 g.addColorStop(0,`rgba(9,12,18,${alpha.toFixed(3)})`);
 g.addColorStop(1,'rgba(9,12,18,0)');
 rect(0,0,1280,556,`rgba(9,12,18,${alpha.toFixed(3)})`);
 c.fillStyle=g;c.fillRect(0,556,1280,56);
}

// Item 7: Smooth origin-to-card reveal from the REAL prompt bubble on the 1.0x screenshot!
// Phase 1 (0.00s..0.18s): highlight real prompt region on original UI with warm glow
// Phase 2 (0.16s..0.48s): smoothly morph card container from original prompt bubble -> readable crisp vector card + dim upper backdrop
// Phase 3 (0.28s..0.50s): crisp native typography fades in (ZERO blurry bitmap scaling!)
function drawPromptCard(cfg){
 const {x=58,y=86,w=968,h=476,tag='真实 Prompt',title='',page='',source='',segments=[],footer='',accent=orange,origin=null,animL=99}=cfg;
 const hasOrigin=Array.isArray(origin)&&origin.length===4;
 // Start origin glow cleanly after person->PiP shrink finishes (~0.30s), morph 0.42..0.72s, crisp text 0.62..0.78s
 const t0=cfg.originDelay??0.28;
 const pScrim=hasOrigin?ease(animL,t0+0.12,t0+0.42):1;
 const pMorph=hasOrigin?ease(animL,t0+0.14,t0+0.44):1;
 const pText=hasOrigin?ease(animL,t0+0.34,t0+0.50):1;
 const pOrigGlow=hasOrigin?ease(animL,t0-0.06,t0+0.08)*(1-ease(animL,t0+0.28,t0+0.44)):0;

 // 1. Highlight exact original prompt region on the real 1.0x UI before morphing
 if(hasOrigin&&pOrigGlow>0.01){
  const ox=origin[0]*1280,oy=origin[1]*720,ow=origin[2]*1280,oh=origin[3]*720;
  c.save();
  rect(ox,oy,ow,oh,`rgba(241,85,32,${(0.24*pOrigGlow).toFixed(3)})`,10);
  c.shadowColor=`rgba(241,85,32,${(0.70*pOrigGlow).toFixed(3)})`;c.shadowBlur=18;
  strokeRect(ox,oy,ow,oh,`rgba(255,180,90,${(0.95*pOrigGlow).toFixed(3)})`,3.2,10);
  c.restore();
 }

 cardBackdrop((cfg.scrim??0.66)*pScrim);

 if(hasOrigin&&pMorph<=0.01)return;

 const ox=hasOrigin?origin[0]*1280:x,oy=hasOrigin?origin[1]*720:y;
 const ow=hasOrigin?origin[2]*1280:w,oh=hasOrigin?origin[3]*720:h;
 const dx=lerp(ox,x,pMorph),dy=lerp(oy,y,pMorph),dw=lerp(ow,w,pMorph),dh=lerp(oh,h,pMorph);
 const rad=lerp(10,18,pMorph);

 // Subtle connector ray during mid-morph
 if(hasOrigin&&pMorph>0.02&&pMorph<0.96){
  c.save();
  c.strokeStyle=`rgba(255,175,90,${(0.35*(1-pMorph)).toFixed(3)})`;
  c.lineWidth=1.5;c.setLineDash([5,5]);
  c.beginPath();
  c.moveTo(ox,oy);c.lineTo(dx,dy);
  c.moveTo(ox+ow,oy+oh);c.lineTo(dx+dw,dy+dh);
  c.stroke();
  c.restore();
 }

 c.save();
 c.shadowColor=`rgba(0,0,0,${(0.52*pMorph).toFixed(3)})`;c.shadowBlur=32*pMorph;c.shadowOffsetY=12*pMorph;
 rect(dx,dy,dw,dh,`rgba(17,21,30,${(0.84+0.12*pMorph).toFixed(3)})`,rad);
 c.shadowBlur=0;c.shadowOffsetY=0;
 strokeRect(dx,dy,dw,dh,pMorph<0.95?orangeHi:'rgba(255,255,255,0.16)',pMorph<0.95?2.2:1.6,rad);

 if(pText>0.02){
  c.beginPath();c.roundRect(dx,dy,dw,dh,rad);c.clip();
  c.globalAlpha=pText;
  // Header bar
  rect(dx,dy,dw,56,'rgba(255,255,255,0.045)',rad);
  rect(dx,dy+38,dw,18,'rgba(255,255,255,0.045)',0);
  rect(dx,dy+55,dw,1,'rgba(255,255,255,0.10)');
  c.font='700 14px '+font;const tw=c.measureText(tag).width+24;
  rect(dx+24,dy+14,tw,28,accent,14);
  text(tag,dx+24+tw/2,dy+28.5,14,white,700,'center');
  text(title,dx+36+tw,dy+28.5,20,white,700,'left',dw-tw-260);
  if(source){
   c.font='500 13px '+mono;const sw=c.measureText(source).width+18;
   const sx=dx+dw-(page?96:24)-sw;
   rect(sx,dy+16,sw,24,'rgba(255,255,255,0.06)',12);
   text(source,sx+sw/2,dy+28.5,12.5,'#b9c4d6',600,'center');
  }
  if(page){
   c.font='700 14px '+mono;const pw=c.measureText(page).width+20;
   rect(dx+dw-pw-24,dy+14,pw,28,'rgba(255,255,255,0.09)',14);
   text(page,dx+dw-24-pw/2,dy+28.5,13.5,sun,700,'center');
  }
  // Body text (strictly clipped to final card coords during fade-in)
  const padX=30,bodyX=dx+padX,maxW=Math.max(200,dw-padX*2);
  const fSize=cfg.fontSize||24,lineH=cfg.lineH||40;
  let cx=bodyX,cy=dy+88;
  for(const seg of segments){
   if(seg.br){cx=bodyX;cy+=lineH+(seg.gap||8);continue}
   const weight=seg.hl?700:500;
   c.font=weight+' '+fSize+'px '+font;
   const tokens=seg.t.match(/(?:[A-Za-z0-9_.\-\/]+|\s+|.)[，。、！？：；,.!?;:）】》」]*/g)||[];
   for(const tk of tokens){
    const kw=c.measureText(tk).width;
    if(cx+kw>bodyX+maxW&&cx>bodyX&&tk.trim()!==''){cx=bodyX;cy+=lineH}
    if(tk.trim()===''&&cx===bodyX)continue;
    if(seg.hl){
     rect(cx-2,cy-fSize*0.58,kw+4,fSize*1.18,'rgba(241,85,32,0.34)',6);
     rect(cx-1,cy+fSize*0.54,kw+2,3,sun,1.5);
    }
    c.fillStyle=seg.hl?'#fff6dc':seg.dim?'rgba(215,222,235,0.48)':'rgba(242,245,250,0.90)';
    c.textBaseline='middle';c.textAlign='left';
    c.fillText(tk,cx,cy);
    cx+=kw;
   }
  }
  if(footer){
   rect(dx+24,dy+dh-52,dw-48,1,'rgba(255,255,255,0.09)');
   dot(dx+32,dy+dh-26,4.5,accent);
   text(footer,dx+48,dy+dh-26,18,'#ffd3a8',650,'left',dw-80);
  }
 }
 c.restore();
}

function hiBox(m,nx,ny,nw,nh,p=1,accent=orange,fill='rgba(255,156,34,0.20)',mode='frame'){
 if(p<=0.01)return;
 const [x,y,w,h]=m.box(nx,ny,nw,nh);
 c.save();
 if(mode==='line'){
  rect(x,y,w*p,h,fill,4);rect(x,y+h-3,w*p,3.2,accent,2);
 }else{
  rect(x,y,w,h,fill,8);
  c.shadowColor='rgba(241,85,32,0.42)';c.shadowBlur=12;
  strokeRect(x,y,w,h,accent,3.0*clamp(p*1.2,0.5,1),8);
 }
 c.restore();
}

function hiTag(m,nx,ny,label,col=orange,align='left'){
 const [x,y]=m.pt(nx,ny);
 c.save();
 c.font='700 19px '+font;
 const tw=c.measureText(label).width,bw=tw+30,bh=34;
 const bx=clamp(align==='center'?x-bw/2:align==='right'?x-bw:x,20,1260-bw);
 const by=clamp(y-bh/2,16,596-bh);
 c.shadowColor='rgba(0,0,0,0.44)';c.shadowBlur=12;c.shadowOffsetY=4;
 rect(bx,by,bw,bh,'rgba(16,20,28,0.93)',8);
 c.shadowBlur=0;c.shadowOffsetY=0;
 strokeRect(bx,by,bw,bh,col,2,8);
 dot(bx+11,by+bh/2,4.5,col);
 text(label,bx+22,by+bh/2+0.5,18.5,white,680,'left',bw-26);
 c.restore();
}

function pointer(sx,sy,clickP=0){
 const sc=clickP>0&&clickP<1?1-0.14*Math.sin(clickP*Math.PI):1;
 c.save();c.translate(sx,sy);
 if(clickP>0&&clickP<1){
  const alpha=1-clickP,r0=8+clickP*10,r1=18+clickP*18;
  c.strokeStyle=`rgba(255,218,96,${(alpha*0.95).toFixed(2)})`;
  c.lineWidth=3.2;c.lineCap='round';
  for(let k=0;k<6;k++){
   const ang=-2.45+k*0.65;
   c.beginPath();c.moveTo(Math.cos(ang)*r0,Math.sin(ang)*r0);
   c.lineTo(Math.cos(ang)*r1,Math.sin(ang)*r1);c.stroke();
  }
 }
 c.scale(sc,sc);
 c.shadowColor='rgba(0,0,0,0.48)';c.shadowBlur=10;c.shadowOffsetY=4;
 c.beginPath();
 c.moveTo(0,0);c.lineTo(0,38);c.lineTo(10,29);c.lineTo(18,44);c.lineTo(24.5,41);c.lineTo(16.8,25.8);c.lineTo(30,25);c.closePath();
 c.lineJoin='round';c.lineWidth=5.2;c.strokeStyle='#ffffff';c.stroke();
 c.shadowBlur=0;c.shadowOffsetY=0;c.fillStyle='#12151c';c.fill();
 c.restore();
}

function badge(num,stageLabel,subTitle,dotIdx=-1,dotTotal=0){
 c.save();
 const x=24,y=18,r=26;
 c.font='700 21px '+font;const wSub=c.measureText(subTitle).width;
 c.font='600 13px '+font;const wCat=c.measureText(stageLabel).width;
 const pillW=Math.max(150,Math.max(wSub,wCat+26)+78),pillH=52;
 c.shadowColor='rgba(0,0,0,0.42)';c.shadowBlur=14;c.shadowOffsetY=4;
 rect(x+14,y,pillW,pillH,'rgba(16,20,28,0.88)',26);
 c.shadowBlur=0;c.shadowOffsetY=0;
 strokeRect(x+14,y,pillW,pillH,'rgba(255,255,255,0.16)',1.4,26);
 const g=c.createLinearGradient(x,y,x+r*2,y+r*2);
 g.addColorStop(0,'#ff7f45');g.addColorStop(1,orange);
 c.fillStyle=g;c.beginPath();c.arc(x+r,y+r,r,0,Math.PI*2);c.fill();
 c.strokeStyle='rgba(255,255,255,0.88)';c.lineWidth=2.4;c.stroke();
 if(num.includes('/')){
  const [a,b]=num.split('/');
  text(a,x+r,y+r-6,19,white,800,'center');
  text('/'+b,x+r,y+r+11,11,'rgba(255,255,255,0.86)',700,'center');
 }else{
  text(num,x+r,y+r+0.5,16,white,800,'center');
 }
 const tx=x+r*2+13;
 text(stageLabel,tx,y+14,13,'#ffbd88',700,'left',pillW-66);
 text(subTitle,tx,y+34,20,white,700,'left',pillW-66);
 if(dotTotal>0){
  const dy=y+47;
  for(let j=0;j<dotTotal;j++){
   const active=j===dotIdx;
   rect(tx+j*11,dy-2,active?9:4,3.2,active?sun:'rgba(255,255,255,0.28)',2);
  }
 }
 c.restore();
}

const CORNERS={TR:{cx:1154,cy:134,r:92},BR:{cx:1154,cy:532,r:92},BL:{cx:114,cy:542,r:86}};
const pipCorner={
 prep_mouth:'BR',prep_screens:'BR',prep_5min:'TR',prep_process:'TR',prep_stumble:'TR',prep_retake:'TR',
 rc_prompt:'TR',rc_done:'TR',rc_srt:'BR',rc_reply:'TR',
 beat_anim:'TR',mus_brief:'TR',mus_refuse:'TR',mus_switch:'TR',mus_got:'TR',songs:'BL',choice:'TR',
 prompt:'TR',team:'TR',ready:'TR',full:'TR',rules:'BR',library:'TR'
};

function drawPersonFull(){img(v,0,0,1280,720,0,[0,0,1920,1080])}
function drawPersonCircle(cx,cy,r,morphP=1){
 if(morphP<=0.005){drawPersonFull();return}
 const px=lerp(640,cx,morphP),py=lerp(360,cy,morphP),rad=lerp(760,r,morphP);
 const sx=lerp(0,510,morphP),sy=lerp(0,30,morphP),sw=lerp(1920,900,morphP),sh=lerp(1080,900,morphP);
 const dw=lerp(1280,r*2,morphP),dh=lerp(720,r*2,morphP);
 c.save();
 if(morphP>0.15){
  c.shadowColor=`rgba(0,0,0,${(0.45*morphP).toFixed(2)})`;c.shadowBlur=26*morphP;c.shadowOffsetY=8*morphP;
  c.fillStyle='#10141c';c.beginPath();c.arc(px,py,rad,0,Math.PI*2);c.fill();
  c.shadowBlur=0;c.shadowOffsetY=0;
 }
 c.beginPath();c.arc(px,py,rad,0,Math.PI*2);c.clip();
 c.drawImage(v,sx,sy,sw,sh,px-dw/2,py-dh/2,dw,dh);
 c.restore();
 if(morphP>0.15){
  c.save();c.strokeStyle=`rgba(255,250,242,${(0.88*morphP).toFixed(2)})`;c.lineWidth=3.4;
  c.beginPath();c.arc(px,py,rad-1.2,0,Math.PI*2);c.stroke();c.restore();
 }
}

const orangeWords=['粗剪','字幕','镜头','准备素材','Whisper','SRT','六条','第二个','音乐','卡点','节奏感','精剪','创意','风格','小样','鼓点','波形','判断','审美','优化','灵感库','素材库','录屏','高亮','提示词','修改','片头','复用','AGENTS.md','40 秒','片子','工程','五分钟','重新录制'];
function captions(f){
 const cue=subs.findLast(s=>s[0]<=f);if(!cue||f>=cue[1])return;
 const lines=cue[2].split('\n');
 c.save();c.font='700 38px '+font;c.textBaseline='middle';c.textAlign='left';c.lineJoin='round';
 lines.forEach((s,j)=>{
  const word=orangeWords.find(w=>s.includes(w))||'',k=s.indexOf(word);
  const width=c.measureText(s).width,x=640-width/2,y=lines.length===1?668:647+j*44;
  c.shadowColor='rgba(10,12,18,0.68)';c.shadowBlur=6;c.lineWidth=6.5;c.strokeStyle='rgba(12,14,20,0.92)';
  c.strokeText(s,x,y);
  c.shadowBlur=0;c.fillStyle='#ffffff';c.fillText(s,x,y);
  if(word){c.fillStyle=sun;c.fillText(word,x+c.measureText(s.slice(0,k)).width,y)}
 });
 c.restore();
}

const S=['01 白字细描边','02 黄字重音','03 薄荷黑底','04 暖白宋体','05 蓝白贴纸','06 手写批注'];
const cardNames=['白字细描边','黄字重音','薄荷黑底','暖白宋体','蓝白贴纸','手写批注'];
const mob=new Map(),assets=new Map(),paths=new Map();

function segOf(n){
 let lo=0,hi=timeline.length-1;
 while(lo<=hi){
  const m=(lo+hi)>>1,s=timeline[m];
  if(n<s.g0)hi=m-1;else if(n>=s.g1)lo=m+1;else return s;
 }
 return timeline[timeline.length-1];
}

// Item 6: Embedded 25fps natural-speed mouth video inside the real music audition UI!
function drawMusicComposite(bgIm,mouthIm,bpm){
 const m=fullUI(bgIm);
 if(mouthIm){
  // Exact 16:9 embedded video player box measured from 取帧02/m0..m9 (40, 85, 664, 374, r=10)
  img(mouthIm,40,85,664,374,10);
  // Crisp matching top-left pill inside video box (keeps original audition webpage look)
  c.save();
  rect(54,98,136,24,'rgba(14,18,24,0.82)',12);
  dot(66,110,3.5,'#c8f560');
  text(`原曲试听 · ${bpm} BPM`,76,110.5,12,'#e8ecf2',650);
  c.restore();
 }
 return m;
}

function keys(frame){
 const seg=segOf(frame);
 const t=seg.type;
 if(t==='intro')return ['intro',frame,seg,[]];
 if(t==='pair')return ['pair',frame-seg.g0+96,seg,[]];
 if(t==='rail')return ['rail',frame-seg.g0,seg,[]];
 if(t==='prep2x'){
  const idx=clamp(frame-seg.g0,0,124);
  return ['prep2x',idx,seg,['03:prep2x/'+idx]];
 }
 if(t==='music_solo'){
  const si=seg.meta.song,b=beds04[si],mKey='m'+si;
  const [,n]=bank[mKey],maxIdx=Math.min(n-1,si===1?75:si===3?40:n-1);
  const uSong=clamp((frame-b.g0)/Math.max(1,b.g1-b.g0),0,1);
  const bgIdx=clamp(Math.floor(uSong*maxIdx+1e-4),0,maxIdx);
  // 1:1 natural 25fps real mouth video starting from 0 for each song!
  const mouthIdx=clamp(frame-b.g0,0,324);
  return ['music_solo',frame-seg.g0,seg,[mKey+'/'+bgIdx,'04:mouth_sub/'+mouthIdx]];
 }
 if(t==='demo_solo'){
  const di=seg.meta.demo,dm=demos[di],dKey=dm.ref;
  const [hz,n]=bank[dKey];
  const elapsed=(frame-dm.g0)/25;
  const idx=clamp(Math.floor(elapsed*hz+1e-4),0,n-1);
  return ['demo_solo',frame-seg.g0,seg,['03:'+dKey+'/'+idx]];
 }
 // Tutor segment
 const lf=seg.lf0+(frame-seg.g0),lt=lf/25;
 const r=rows.findLast(row=>row[0]<=lf),[a,k,name,ref,i,b]=r,local=(lf-a)/25;
 const refAt=(z,time,offset=0,rateOverride=null,maxCap=null,prefix='')=>{
  if(z.startsWith('sub'))return z;
  const [hz,n]=bank[z];
  const cap=maxCap===null?n-1:Math.min(n-1,maxCap);
  const idx=clamp(Math.floor(offset+time*(rateOverride||hz)+1e-4),0,cap);
  return prefix+z+'/'+idx;
 };
 let names=[];
 if(k==='prep_mouth')names=[refAt('prep_rec',local,15,15,50)];
 else if(k==='prep_screens')names=[refAt('prep_bin',local,38,28,88)];
 else if(k==='prep_5min')names=[refAt('prep_rec',local,46,15,76)];
 else if(k==='prep_process')names=[refAt('prep_rec',local,72,15,112)];
 else if(k==='prep_stumble')names=[refAt('prep_retake',local,0,15,36)];
 else if(k==='prep_retake')names=[refAt('prep_retake',local,34,15,82)];
 else if(k==='rc_prompt')names=[refAt('rc_prompt',local,0,0.5,7)];
 else if(k==='rc_srt')names=['04:rc_srt/'+clamp(Math.floor(local*15+1e-4),0,82)];
 else if(k==='rc_prev')names=['04:rc_prev/'+clamp(Math.floor(local*25+1e-4),0,99)];
 else if(k==='rc_reply')names=[refAt('rc_reply',local,10,11,36)];
 else if(k==='subs6')names=['sub0','sub1','sub2','sub3','sub4','sub5'];
 else if(k==='mus_brief')names=[refAt('mus_brief',local,0,0.5,5)];
 else if(k==='mus_refuse')names=[refAt('mus_refuse',local,8,2.5,20)];
 else if(k==='mus_switch')names=[refAt('mus_switch',local,6,8.5,24)];
 else if(k==='mus_got')names=[refAt('mus_got',local,2,4.5,10)];
 else if(k==='songs'){
  if(i<10){
   const bInfo=beds04[i],[,n]=bank[ref],maxIdx=Math.min(n-1,i===1?75:i===3?40:n-1);
   const uSong=clamp((frame-bInfo.g0)/Math.max(1,bInfo.g1-bInfo.g0),0,1);
   const bgIdx=clamp(Math.floor(uSong*maxIdx+1e-4),0,maxIdx);
   // 1:1 natural 25fps real mouth video (for list intro lf<3357 show smooth mouth from 0!)
   const mouthIdx=lf<3357?clamp(lf-3309,0,324):clamp(frame-bInfo.g0,0,324);
   names=[ref+'/'+bgIdx,'04:mouth_sub/'+mouthIdx];
  }else{
   // Final Hide Your Heart confirm recap: 1:1 natural 25fps mouth video!
   names=[refAt(ref,local,0,null,75),'04:mouth_sub/'+clamp(lf-4395,0,324)];
  }
 }else if(k==='demo'){
  const dm=demos[i],[hz,n]=bank[dm.ref];
  const elapsed=Math.max(0,(frame-dm.g0)/25);
  names=['03:'+dm.ref+'/'+clamp(Math.floor(elapsed*hz+1e-4),0,n-1)];
 }else if(k==='demo_recap'){
  names=[refAt('v6',local)];
 }else if(k==='recap'){
  names=(lt<337.76?['v0/18','v2/20','v3/38','v1/95','v4/65','v5/72']:['v7/80','v8/60','v9/60','v10/60','v11/45']);
 }else if(k==='full'){
  names=['make/0','v7/72'];
 }else if(k==='library'){
  names=['v3/95','v8/72','v2/52'];
 }else if(ref){
  names=[refAt(ref,local)];
 }
 return ['tutor',lf,r,names,frame];
}

function pathsFor(frame){
 if(mob.has(frame))return mob.get(frame);
 const [k,val,,names]=keys(frame);
 const refs=k==='intro'?['intro/'+val]:k==='pair'?['pair/'+pairView.info(val).ref]:names;
 const q=refs.map(name=>{
  if(!paths.has(name)){
   const p=name.startsWith('pair/')?'五处改稿/原片取帧/'+name.slice(5).split('_')[0]+'.jpg'
    :name.startsWith('sub')?'../粗剪与选样/字幕样张/'+S[+name[3]]+'.jpg'
    :name.startsWith('intro/')?'整片工程/取帧/'+name+'.jpg'
    :name.startsWith('03:')?'整片工程/取帧03/'+name.slice(3)+'.jpg'
    :name.startsWith('04:')?'整片工程/取帧04/'+name.slice(3)+'.jpg'
    :'整片工程/取帧02/'+name+'.jpg';
   paths.set(name,p);
  }
  return paths.get(name);
 });
 mob.set(frame,q);return q;
}

function warm(f,count=23){
 const pending=[];
 for(let n=f;n<Math.min(totalFrames,f+count);n++){
  for(const path of pathsFor(n)){
   let item=assets.get(path);
   if(!item){
    const im=new Image();item={im,loaded:false};
    item.p=new Promise(res=>{
     im.onload=()=>{item.loaded=true;res()};
     im.onerror=()=>{item.error=path;res()};
     im.src=path;
     if(im.complete&&im.naturalWidth>0){item.loaded=true;res()}
    });
    assets.set(path,item);
   }
   item.last=n;if(!item.loaded)pending.push(item.p);
  }
 }
 if(assets.size>160)for(let [p,i] of assets)if(i.last<f-8||i.last>f+90)assets.delete(p);
 return Promise.all(pending);
}
function ready(f){return pathsFor(f).every(path=>{let item=assets.get(path);if(item?.error)throw Error(item.error);return item?.loaded})}
function wantsVideo(frame){
 const [k,,r]=keys(frame);
 if(k!=='tutor')return false;
 return r[1]==='person'||Boolean(pipCorner[r[1]]);
}

function drawTilesGrid(vlist,x,y,w,h,sel,labels){
 const cols=vlist.length<=3?vlist.length:3,lines=Math.ceil(vlist.length/cols);
 const gap=16,tw=(w-gap*(cols-1))/cols,th=(h-gap*(lines-1))/lines;
 vlist.forEach((im,j)=>{
  const px=x+(j%cols)*(tw+gap),py=y+Math.floor(j/cols)*(th+gap);
  c.save();
  if(sel>=0&&sel!==j)c.globalAlpha=0.52;
  rect(px-3,py-3,tw+6,th+6,sel===j?orange:'rgba(255,255,255,0.18)',10);
  img(im,px,py,tw,th,8);
  if(labels){
   rect(px,py+th-38,tw,38,'rgba(10,13,20,0.88)',0);
   text(labels[j],px+14,py+th-19,19,sel===j?sun:white,650);
  }
  c.restore();
 });
}

// ============================================================
// Video-Cut <-> Beat Alignment Animation (03 配乐)
// ============================================================
function drawBeatCutAnim(l){
 const totalDur=7.12,u=clamp(l/totalDur,0,1);
 const beatList=hits.filter(h=>h>=0.15&&h<=totalDur);
 const cutBeats=beatList.filter((_,idx)=>idx%2===0);
 let shotIdx=0;
 for(let j=0;j<cutBeats.length;j++)if(l>=cutBeats[j])shotIdx=j+1;
 const lastBeat=beatList.filter(h=>h<=l).at(-1)??-1;
 const beatPulse=lastBeat>=0?Math.exp(-Math.max(0,l-lastBeat)*9.5):0;
 const lastCut=cutBeats.filter(h=>h<=l).at(-1)??-1;
 const cutPulse=lastCut>=0?Math.exp(-Math.max(0,l-lastCut)*7.5):0;

 rect(0,0,1280,720,'#0c1017');
 c.fillStyle='rgba(255,255,255,0.035)';
 for(let gx=40;gx<1280;gx+=48)for(let gy=40;gy<720;gy+=48)c.fillRect(gx,gy,2,2);

 const mx=64,my=88,mw=936,mh=216;
 rect(mx,my,mw,mh,'#141925',16);
 strokeRect(mx,my,mw,mh,cutPulse>0.35?sun:'rgba(255,255,255,0.14)',cutPulse>0.35?2.8:1.5,16);

 const shotPalette=['#1d293d','#2a1f28','#182b27','#2c2419','#1f2238','#2c1c22','#192935','#262033'];
 const shotTitles=['抛出痛点','强拍切近景','关键词落拍','节奏切换','画面推进','重拍转场','强拍定格','收拍衔接'];
 const curColor=shotPalette[shotIdx%shotPalette.length];
 rect(mx+16,my+16,mw-32,mh-32,curColor,12);
 c.save();
 c.beginPath();c.roundRect(mx+16,my+16,mw-32,mh-32,12);c.clip();
 const cx=mx+mw/2,cy=my+mh/2,ringR=54+beatPulse*34;
 c.strokeStyle=`rgba(255,218,96,${(0.18+beatPulse*0.55).toFixed(2)})`;
 c.lineWidth=3+beatPulse*3;
 c.beginPath();c.arc(cx,cy,ringR,0,Math.PI*2);c.stroke();
 c.strokeStyle=`rgba(241,85,32,${(0.15+cutPulse*0.60).toFixed(2)})`;
 c.lineWidth=2;
 c.beginPath();c.arc(cx,cy,ringR+36,0,Math.PI*2);c.stroke();
 const sc=1+cutPulse*0.06;
 c.translate(cx,cy);c.scale(sc,sc);
 text(`镜头 ${fmt(shotIdx+1)} · ${shotTitles[shotIdx%shotTitles.length]}`,0,-14,34,white,800,'center');
 text(cutPulse>0.35?'⚡ 鼓点切镜落点':'镜头随重拍切换 · 130 BPM',0,30,18,cutPulse>0.35?sun:'#ffd2a4',650,'center');
 c.restore();
 rect(mx+mw-174,my+26,144,30,cutPulse>0.3?orange:'rgba(14,18,26,0.82)',15);
 text(`第 ${fmt(shotIdx+1)} 镜 · 切点`,mx+mw-102,my+41,14,white,700,'center');

 const tx=64,ty=324,tw=1152,th=258;
 rect(tx,ty,tw,th,'#121620',16);
 strokeRect(tx,ty,tw,th,'rgba(255,255,255,0.14)',1.5,16);
 const trackX=tx+138,trackW=tw-162;
 rect(tx,ty,tw,34,'rgba(255,255,255,0.035)',16);
 rect(tx,ty+20,tw,14,'rgba(255,255,255,0.035)',0);
 text('时间轴 · 130 BPM',tx+18,ty+18,14,'#a8b2c4',700);
 for(let sec=0;sec<=7;sec++){
  const sx=trackX+(sec/totalDur)*trackW;
  rect(sx,ty+22,1.5,12,'rgba(255,255,255,0.28)');
  text(sec+'s',sx+4,ty+16,12,'#8d97aa',600);
 }

 const vY=ty+50,vH=76;
 text('V1 视频轨',tx+18,vY+26,17,white,700);
 text('镜头切点',tx+18,vY+50,13,'#9aa4b6',600);
 rect(trackX,vY,trackW,vH,'rgba(255,255,255,0.03)',10);
 const bounds=[0,...cutBeats,totalDur];
 for(let j=0;j<bounds.length-1;j++){
  const bx=trackX+(bounds[j]/totalDur)*trackW+2;
  const bw=Math.max(8,((bounds[j+1]-bounds[j])/totalDur)*trackW-4);
  const active=l>=bounds[j]&&l<bounds[j+1],past=l>=bounds[j+1];
  rect(bx,vY+6,bw,vH-12,active?'rgba(241,85,32,0.34)':past?'rgba(241,85,32,0.16)':'rgba(95,112,145,0.18)',8);
  strokeRect(bx,vY+6,bw,vH-12,active?sun:past?orange:'rgba(255,255,255,0.20)',active?2.4:1.2,8);
  if(bw>44)text('镜'+fmt(j+1),bx+bw/2,vY+vH/2,15,active?sun:white,700,'center',bw-8);
 }

 const aY=ty+148,aH=92;
 text('A1 音乐轨',tx+18,aY+32,17,white,700);
 text('真实鼓点',tx+18,aY+58,13,'#ffbd88',600);
 rect(trackX,aY,trackW,aH,'rgba(255,255,255,0.03)',10);
 const series=traceAudio.slice(0,178),stepW=trackW/(series.length+1);
 series.forEach((amp,k)=>{
  const hh=5+amp*(aH-24)*0.0082,kx=trackX+stepW*(k+0.5),played=k/series.length<=u;
  rect(kx,aY+(aH-hh)/2,Math.max(2,stepW*0.56),hh,played?orange:'rgba(255,255,255,0.24)',1.5);
 });

 for(const cb of cutBeats){
  const bx=trackX+(cb/totalDur)*trackW,hit=l>=cb,fresh=hit&&l-cb<0.28;
  rect(bx-1,vY+2,2,aY+aH-vY-4,fresh?sun:hit?'rgba(255,218,96,0.45)':'rgba(255,255,255,0.16)');
  const dy=vY+vH+11;
  c.save();c.translate(bx,dy);c.rotate(Math.PI/4);
  const ds=fresh?7:5;
  rect(-ds,-ds,ds*2,ds*2,fresh?sun:hit?orange:'#697387',1.5);
  c.restore();
 }

 const phX=trackX+u*trackW;
 c.save();
 c.shadowColor='rgba(255,255,255,0.65)';c.shadowBlur=10;
 rect(phX-1.5,ty+34,3,th-40,white,1.5);
 c.beginPath();c.moveTo(phX-8,ty+34);c.lineTo(phX+8,ty+34);c.lineTo(phX,ty+45);c.closePath();
 c.fillStyle=sun;c.fill();
 c.restore();

 badge('03/07','配乐原理','视频切点对齐鼓点',0,4);
}

// ============================================================
// All 6 Real Subtitle Styles ALWAYS Displayed Together (3x2)
// ============================================================
function drawSubs6(lf,ims){
 rect(0,0,1280,720,'#0c0f15');
 let mode='single',activeSet=[],pickFinal=false;
 if(lf<1228)activeSet=[0];
 else if(lf<1332)activeSet=[1];
 else if(lf<1422)activeSet=[2];
 else if(lf<1458)activeSet=[3];
 else if(lf<1527)activeSet=[4];
 else if(lf<1590)activeSet=[5];
 else if(lf<1659){mode='compare';activeSet=[1,5]}
 else{mode='pick';activeSet=[1];pickFinal=true}

 const cw=384,ch=216,gapX=20,gapY=22,ox=44,oy=102;
 ims.forEach((im,j)=>{
  const col=j%3,row=Math.floor(j/3),px=ox+col*(cw+gapX),py=oy+row*(ch+gapY);
  const isAct=activeSet.includes(j);
  c.save();
  c.globalAlpha=isAct?1:0.38;
  if(isAct){c.shadowColor=pickFinal?'rgba(255,218,96,0.48)':'rgba(241,85,32,0.45)';c.shadowBlur=22}
  rect(px-4,py-4,cw+8,ch+8,isAct?(pickFinal?sun:orange):'rgba(255,255,255,0.14)',12);
  c.shadowBlur=0;
  img(im,px,py,cw,ch,9);
  const lbl=fmt(j+1)+' '+cardNames[j]+(pickFinal&&j===1?'  ✓ 选用':mode==='compare'&&isAct?'  · 对比':'');
  c.font='700 15px '+font;const lw=c.measureText(lbl).width+20;
  rect(px+10,py+10,lw,26,isAct?(pickFinal?orange:'#161b26ee'):'rgba(14,18,26,0.82)',13);
  if(isAct)strokeRect(px+10,py+10,lw,26,pickFinal?sun:orange,1.5,13);
  text(lbl,px+10+lw/2,py+23.5,14,isAct?white:'#cfd6e2',700,'center');
  c.restore();
 });

 const focusIdx=activeSet[0];
 const fx=ox+(focusIdx%3)*(cw+gapX)+cw*0.76,fy=oy+Math.floor(focusIdx/3)*(ch+gapY)+ch*0.78;
 if(mode==='pick'){
  const pClick=clamp((lf-1662)/10,0,1);
  pointer(fx,fy,pClick<1?pClick:0);
 }else if(mode==='single'){
  pointer(fx,fy,0);
 }

 const subHeading=mode==='pick'?'选用 02 黄字重音':mode==='compare'?'02 与 06 同屏对比':fmt(activeSet[0]+1)+' '+cardNames[activeSet[0]];
 badge('02/07','六款字幕同屏',subHeading,activeSet[0],6);
}

// ============================================================
// Live Music Waveform Overlay (neutral before evaluation!)
// ============================================================
function drawSongVisualizer(song,gFrame,isSolo,isGold=false){
 const idx=clamp(gFrame-song.g0,0,song.bars.length-1);
 const u=idx/Math.max(1,song.bars.length-1);
 const x=isSolo?220:230,y=isSolo?564:516,w=isSolo?840:444,h=isSolo?112:76;
 c.save();
 c.shadowColor='rgba(0,0,0,0.52)';c.shadowBlur=22;
 rect(x,y,w,h,'rgba(14,18,26,0.92)',16);
 c.shadowBlur=0;
 strokeRect(x,y,w,h,isGold?sun:orange,isSolo?2.2:1.5,16);
 if(isSolo){
  const soloElapsed=(gFrame-song.solo0)/25;
  const remain=Math.max(0,5.0-soloElapsed).toFixed(1);
  rect(x+18,y+14,98,24,orange,12);
  text('纯试听 5s',x+67,y+26,13,white,700,'center');
  text(`${fmt(song.idx+1)}  ${song.name}`,x+128,y+26,21,white,750,'left',420);
  text(`${song.bpm} BPM  ·  剩余 ${remain}s`,x+w-20,y+26,15,sun,700,'right');
 }else{
  text(`${fmt(song.idx+1)}  ${song.name}  ·  ${song.bpm} BPM`,x+16,y+20,16,white,700,'left',w-32);
 }
 const bx=x+18,by=isSolo?y+48:y+36,bw=w-36,bh=isSolo?48:28;
 const nBars=isSolo?64:40,step=bw/nBars;
 for(let k=0;k<nBars;k++){
  const bi=clamp(Math.floor(k/nBars*song.bars.length),0,song.bars.length-1);
  const amp=song.bars[bi],hh=Math.max(4,(amp/100)*bh);
  const played=bi<=idx,isNear=Math.abs(bi-idx)<=2;
  rect(bx+k*step+1,by+(bh-hh)/2,Math.max(2,step-2.5),hh,isNear?sun:played?(isGold?'#d3fa68':orange):'rgba(255,255,255,0.24)',1.5);
 }
 rect(bx+u*bw-1,by,2.5,bh,white,1);
 c.restore();
}

// ============================================================
// Main Tutorial Scene Renderer (1.0x bitmaps + verbatim real Prompts with origin morph!)
// ============================================================
function tutorial(lf,r,ims,gFrame){
 const [a,k,title,id,i,b]=r,t=lf/25,l=(lf-a)/25,im=ims[0];
 rect(0,0,1280,720,darkBg);

 if(k==='person'){drawPersonFull();return}

 // ---- 0. 准备素材 ----
 if(k==='prep_mouth'){
  const m=fullUI(im);
  hiBox(m,0.052,0.120,0.292,0.062,ease(l,0.18,0.52),orange,'rgba(241,85,32,0.18)','frame');
  hiTag(m,0.052,0.214,'片头口播原片 · 口播.MOV',orange,'left');
  const pMove=ease(l,0.12,0.68);
  const [px,py]=m.pt(lerp(0.45,0.19,pMove),lerp(0.36,0.155,pMove));
  pointer(px,py,l>0.68&&l<1.06?(l-0.68)/0.38:0);
  badge('准备','准备素材','片头口播原片',0,4);
 }else if(k==='prep_screens'){
  const m=fullUI(im);
  hiBox(m,0.052,0.184,0.292,0.312,ease(l,0.10,0.42),orangeHi,'rgba(255,156,34,0.16)','frame');
  hiTag(m,0.052,0.528,'5 条操作录屏素材',orangeHi,'left');
  const [px,py]=m.pt(0.22,lerp(0.22,0.44,ease(l,0.08,1.2)));
  pointer(px,py,0);
  badge('准备','准备素材','多段操作录屏',1,4);
 }else if(k==='prep_5min'){
  const m=fullUI(im);
  hiBox(m,0.382,0.515,0.048,0.028,ease(l,0.15,0.45),sun,'rgba(255,218,96,0.28)','frame');
  hiBox(m,0.082,0.762,0.824,0.068,ease(l,0.20,0.58),orange,'rgba(241,85,32,0.22)','frame');
  hiTag(m,0.49,0.722,'口播原片总长 00:04:48（约 5 分钟）',orange,'center');
  const pMove=ease(l,0.10,0.55);
  const [px,py]=m.pt(lerp(0.30,0.406,pMove),lerp(0.60,0.530,pMove));
  pointer(px,py,l>0.55&&l<0.92?(l-0.55)/0.37:0);
  badge('准备','原始素材','一共五分钟 · 时间线',2,4);
 }else if(k==='prep_process'){
  const m=fullUI(im);
  hiBox(m,0.352,0.062,0.425,0.428,ease(l,0.15,0.45),'rgba(255,255,255,0.65)','rgba(255,255,255,0.03)','frame');
  hiTag(m,0.356,0.464,'实拍录制过程',green,'left');
  badge('准备','原始素材','实际录制过程',2,4);
 }else if(k==='prep_stumble'){
  const m=fullUI(im);
  hiBox(m,0.43,0.764,0.26,0.066,ease(l,0.18,0.50),sun,'rgba(255,218,96,0.22)','frame');
  hiTag(m,0.56,0.722,'中途卡顿 / 停顿气口',sun,'center');
  const [px,py]=m.pt(lerp(0.45,0.62,ease(l,0.15,1.1)),0.79);
  pointer(px,py,0);
  badge('准备','原始素材','中途卡顿与重来',3,4);
 }else if(k==='prep_retake'){
  const m=fullUI(im);
  hiBox(m,0.58,0.764,0.24,0.066,ease(l,0.16,0.48),green,'rgba(58,214,125,0.22)','frame');
  hiTag(m,0.70,0.722,'重新录制 · 直到满意',green,'center');
  const [px,py]=m.pt(lerp(0.62,0.69,ease(l,0.1,1.6)),0.79);
  pointer(px,py,l>0.4&&l<0.78?(l-0.4)/0.38:0);
  badge('准备','原始素材','重新录制到满意',3,4);

 // ---- 1. 01 粗剪 (Item 7: 100% Verbatim real prompt + origin-to-card morph; Item 3: REAL SRT & REAL rough cut!) ----
 }else if(k==='rc_prompt'){
  fullUI(im);
  const ph=t<20.76?0:t<23.12?1:t<24.60?2:t<29.32?3:4;
  drawPromptCard({
   tag:'真实 Prompt',title:'处理字幕与粗剪',page:'原文',source:'PROMPT.md · 粗剪录屏',
   origin:[0.409,0.052,0.228,0.060],animL:l,
   fontSize:24,lineH:42,h:468,
   segments:[
    {t:'项目在 projects/ai-editor 中，其中 口播.MOV 是口播，脚本.md 是我的台词，',hl:ph===1,dim:ph>1},
    {t:'把这条口播粗剪了，只留最后的内容，',hl:ph===2,dim:ph!==0&&ph!==2},
    {br:true,gap:10},
    {t:'用 whisper 产出字幕srt，',hl:ph===3,dim:ph!==0&&ph!==3},
    {t:'同时给字幕出6种不同的样式，用同一句话做示范，和粗剪放一起种让我挑选。',hl:ph===4,dim:ph!==0&&ph!==4},
    {br:true,gap:10},
    {t:'我选好字幕之后，把字幕加到视频中。',hl:ph===0,dim:ph>0}
   ],
   footer:'原始发送 Prompt（保留原文拼写与文件名，未改写）'
  });
  badge('01/07','粗剪与字幕','真实粗剪 Prompt',0,4);
 }else if(k==='rc_done'){
  fullUI(im);
  const showRec=t>=37.08;
  drawPromptCard({
   tag:'真实回复',title:'粗剪完成 · 40.36 秒',page:'40.36s',source:'粗剪录屏.mp4',
   origin:[0.352,0.165,0.265,0.435],animL:l,
   fontSize:23,lineH:40,h:462,accent:showRec?orange:green,
   segments:[
    {t:'粗剪完成，只保留了最后一遍完整口播，时长 ',dim:showRec},
    {t:'40.36 秒，1080p，25fps。',hl:!showRec,dim:showRec},
    {br:true,gap:8},
    {t:'字幕已对照脚本校正，共 22 条。',dim:showRec},
    {br:true,gap:10},
    {t:'我推荐 02 黄字重音，适合这条教学类口播，能突出关键信息。',hl:showRec,dim:!showRec},
    {br:true,gap:8},
    {t:'直接回复你喜欢的编号（01–06），我再把选好的字幕样式加到整条视频里。',dim:true},
   ],
   footer:'取自粗剪录屏中 AI 实际返回原文'
  });
  badge('01/07','粗剪与字幕','查看粗剪结果',1,4);
 }else if(k==='rc_srt'){
  // Item 3: REAL SRT file open in Orca (NO fake schematic card!)
  const m=fullUI(im);
  hiBox(m,0.498,0.028,0.362,0.945,ease(l,0.08,0.32),green,'rgba(58,214,125,0.05)','frame');
  badge('01/07','粗剪与字幕','真实 SRT 文件',2,4);
 }else if(k==='rc_prev'){
  // Item 3: REAL 25fps 口播-粗剪.mp4 playback inside Orca player!
  fullUI(im);
  badge('01/07','粗剪与字幕','真实粗剪播放',3,4);

 // ---- 2. 02 字幕 (6 styles 3x2 + verbatim reply morph!) ----
 }else if(k==='subs6'){
  drawSubs6(lf,ims);
 }else if(k==='rc_reply'){
  fullUI(im);
  drawPromptCard({
   tag:'真实回复',title:'确认字幕样式',page:'02',source:'粗剪录屏.mp4',
   origin:[0.374,0.625,0.084,0.036],animL:l,
   fontSize:28,lineH:48,h:280,y:178,accent:orange,
   segments:[
    {t:'就用02，把字幕加到视频中。',hl:true}
   ],
   footer:'取自粗剪录屏中实际发送的用户回复原文'
  });
  badge('02/07','字幕样式','回复确认 02',1,2);

 // ---- 3. 03 配乐 (Item 8 beat_anim + Item 7 verbatim prompts + Item 5 NO synthetic cursor + Item 6 25fps real mouth!) ----
 }else if(k==='beat_anim'){
  drawBeatCutAnim(l);
 }else if(k==='mus_brief'){
  fullUI(im);
  const ph=t<107.76?0:t<110.48?1:2;
  drawPromptCard({
   tag:'真实 Prompt',title:'找音乐',page:'原文',source:'PROMPT.md',
   origin:[0.352,0.025,0.285,0.145],animL:l,
   fontSize:25,lineH:44,h:452,
   segments:[
    {t:'去 NCS、Pixabay Music、Unminus 找10首能直接用的歌，',hl:ph===0||ph===1,dim:ph===2},
    {t:'风格要 phonk 或者 funk，重鼓点，轻人声，',hl:ph===2,dim:ph!==2},
    {br:true,gap:14},
    {t:'全部放进一个网页，让我试，每点一个，配合粗剪一起播放，提示曲风和拍速。',dim:true}
   ],
   footer:['来源：PROMPT.md「### 找音乐」原文（一字未改）','三个免费可商用曲库：NCS / Pixabay Music / Unminus','风格要求：phonk 或者 funk，重鼓点，轻人声'][ph]
  });
  badge('03/07','寻找配乐','真实配乐 Prompt',1,4);
 }else if(k==='mus_refuse'){
  fullUI(im);
  drawPromptCard({
   tag:'真实回复 · GPT',title:'音乐获取限制说明',page:'原文',source:'搭配音乐录屏.mp4',
   origin:[0.382,0.125,0.445,0.375],animL:l,
   fontSize:23,lineH:40,h:436,y:102,accent:orange,
   segments:[
    {t:'这 10 首音乐原则上都可以用于你的口播视频，但需要遵守各自的授权条件。',dim:true},
    {br:true,gap:12},
    {t:'这是我自身的音乐获取限制。即使平台明确允许免费下载和商用，我仍不能主动从外部网站获取受版权保护的音乐。',hl:true},
    {br:true,gap:12},
    {t:'这个限制与你是否拥有合法使用权无关。你完全可以按照上述平台的许可自行下载。',dim:true}
   ],
   footer:'取自搭配音乐录屏中 GPT 实际回复原文'
  });
  badge('03/07','寻找配乐','GPT 拒绝下载',2,4);
 }else if(k==='mus_switch'){
  fullUI(im);
  drawPromptCard({
   tag:'真实 Prompt',title:'切换模型并发送下载指令',page:'Claude',source:'搭配音乐录屏.mp4',
   origin:[0.545,0.752,0.095,0.032],animL:l,
   fontSize:26,lineH:46,h:316,y:152,accent:green,
   segments:[
    {t:'GPT 6.3 Astra  →  Claude Opus 5.5',dim:true},
    {br:true,gap:16},
    {t:'去下载这10首音乐，完善这个HTML',hl:true}
   ],
   footer:'取自搭配音乐录屏中切换模型后实际发送原文'
  });
  badge('03/07','寻找配乐','切换 Claude 下载',2,4);
 }else if(k==='mus_got'){
  fullUI(im);
  drawPromptCard({
   tag:'真实回复 · Claude',title:'已下载并接入试听页',page:'7 / 10',source:'搭配音乐录屏.mp4',
   origin:[0.352,0.242,0.285,0.230],animL:l,
   fontSize:23,lineH:40,h:410,y:112,accent:green,
   segments:[
    {t:'我已下载 10 首里的 7 首，放进了试听页。页面打开时默认选中第一首能播放的歌，点歌名就能和粗剪同步播放。',hl:true},
    {br:true,gap:14},
    {t:'剩下 3 首 Pixabay 的歌卡在网站的人机验证上，需要你自己在浏览器里下载。',dim:false}
   ],
   footer:'取自搭配音乐录屏中 Claude 实际返回原文（零虚构）'
  });
  badge('03/07','寻找配乐','曲目下载结果',3,4);
 }else if(k==='songs'){
  // Item 5: ZERO synthetic pointer()! Keep ONLY real cursor in screen recording!
  // Item 6: 25fps natural-speed real mouth_sub composited in (40, 85, 664, 374)!
  const n=i===10?1:i;
  const bpm=beds04[n].bpm;
  const m=drawMusicComposite(ims[0],ims[1],bpm);
  const rowY=0.206+n*0.0772;
  const showFinal=i===10;
  const showShortlist=i===1&&lf>=3564;
  const showBeatPraise=i===1&&lf>=3511&&lf<3564;
  const isGold=showFinal||showShortlist;
  hiBox(m,0.570,rowY,0.405,0.072,1,isGold?sun:orangeHi,isGold?'rgba(255,218,96,0.16)':'rgba(255,131,71,0.10)','frame');
  if(showFinal){
   hiTag(m,0.562,rowY+0.036,'✓ 最终选定 · 130 BPM',sun,'right');
  }else if(showShortlist){
   hiTag(m,0.562,rowY+0.036,'★ 鼓点重 · 进入备选',sun,'right');
  }else if(showBeatPraise){
   hiTag(m,0.562,rowY+0.036,'鼓点重 · 节奏感强',orangeHi,'right');
  }
  if(i<10&&lf>=3357){
   drawSongVisualizer(beds04[i],gFrame,false,isGold);
  }
  badge('03/07','配乐试听',t<134.28?'十首候选曲目':showFinal?'最终选定 Hide Your Heart':fmt(n+1)+' '+title,n,10);
 }else if(k==='choice'){
  fullUI(im);
  drawPromptCard({
   tag:'真实 Prompt',title:'发送选曲与起点',page:'16s',source:'选择音乐HideYourHeart.png',
   origin:[0.548,0.194,0.128,0.036],animL:l,
   fontSize:28,lineH:48,h:284,y:174,accent:orange,
   segments:[
    {t:'音乐选择 hide your heart，开头跳过 16s',hl:true}
   ],
   footer:'取自实际发送给 GPT 的原截图气泡（保留原文大小写）'
  });
  badge('03/07','寻找配乐','确定曲目与 16s 起点',3,4);

 // ---- 4. 04 精剪 (Item 7: 100% Verbatim PROMPT.md + 开始精简PROMPT.png + origin morph; static beat/page-3!) ----
 }else if(k==='prompt'){
  fullUI(im);
  if(i===0){
   if(t<202.88){
    const ph=t<191.16?0:t<196.60?1:2;
    drawPromptCard({
     tag:'真实 Prompt',title:'剪辑小样 · 素材与风格',page:'1 / 3',source:'PROMPT.md · 开始精简PROMPT.png',
     origin:[0.398,0.618,0.278,0.258],animL:l,
     fontSize:21.5,lineH:36,h:484,y:82,
     segments:[
      {t:'录屏素材在 projects/ai-editor/素材下，粗剪后的口播在 projects/ai-editor/粗剪与选择/口播-02黄字重音.mp4，音乐选择 projects/ai-editor/粗剪与选择/music/02-hideyourheart.mp3，开头跳过 16s，',dim:true},
      {t:'我要给这条40s的口播做剪辑，但我选择没有思路，',hl:ph===0,dim:ph!==0},
      {t:'给我6种差别大、冒险、有创意的剪辑风格，不要平均常规的。',hl:ph===1,dim:ph!==1},
      {br:true,gap:8},
      {t:'每种告诉我名字，一句话说清画面是什么样的，后面放录屏的时候打算怎么处理？',hl:ph===2,dim:ph!==2}
     ],
     footer:'原始 Prompt 第 1 段（保留原文「粗剪与选择」「但我选择没有思路」等真实用字）'
    });
   }else{
    // Page 2/3 (static! ZERO beat/waveform animation per Item 10!)
    const ph=t<210.12?0:t<213.60?1:2;
    drawPromptCard({
     tag:'真实 Prompt',title:'剪辑小样 · 范围与真实素材',page:'2 / 3',source:'PROMPT.md · 开始精简PROMPT.png',
     origin:[0.398,0.728,0.278,0.048],animL:Math.max(0,t-202.88),
     fontSize:26,lineH:46,h:428,y:106,
     segments:[
      {t:'直接做成能动的小样，6种都做同一段，从第一句做到差不多14s结束的段落，',hl:ph===0,dim:ph!==0},
      {br:true,gap:18},
      {t:'用我真实的口播画面和真实要说的字，',hl:ph===1,dim:ph!==1},
      {br:true,gap:18},
      {t:'动作踩在音乐的鼓点上，鼓点从波形里量。',hl:ph===2,dim:ph!==2}
     ],
     footer:'原始 Prompt 第 2 段（静态原文展示，不配额外波形特效）'
    });
   }
   badge('04/07','精剪包装','真实精剪 Prompt',t<202.88?0:1,4);
  }else{
   // Page 3/3 (static! ZERO preview page/thumbnails per Item 11!)
   const ph=t<221.88?0:t<225.44?1:t<226.96?2:3;
   drawPromptCard({
    tag:'真实 Prompt',title:'剪辑小样 · 预览与技能',page:'3 / 3',source:'PROMPT.md · 开始精简PROMPT.png',
    origin:[0.398,0.778,0.278,0.042],animL:l,
    fontSize:26,lineH:46,h:428,y:106,
    segments:[
     {t:'6个小样放进同一个页面中让我预览，能挨个看，',hl:ph===0,dim:ph!==0},
     {t:'每个小样左上角写上名字，全部做完让我来挑，',hl:ph===1,dim:ph!==1},
     {t:'全程不做渲染。',hl:ph===2,dim:ph!==2},
     {br:true,gap:20},
     {t:'如果需要可以使用 remotion SKILL，',hl:ph===3,dim:ph!==3}
    ],
    footer:'原始 Prompt 第 3 段（仍在写需求阶段，此时未生成样片）'
   });
   badge('04/07','精剪包装','真实精剪 Prompt',2,4);
  }
 }else if(k==='team'){
  fullUI(im);
  // Verbatim final paragraph of PROMPT.md / 开始精简PROMPT.png morphing from bubble bottom!
  const ph=t<234.80?0:t<241.48?1:t<243.24?2:3;
  drawPromptCard({
   tag:'真实 Prompt',title:'多 Agent 与模型分工',page:'分工',source:'PROMPT.md · 开始精简PROMPT.png',
   origin:[0.398,0.818,0.278,0.062],animL:l,
   fontSize:24,lineH:42,h:440,y:98,
   segments:[
    {t:'如果需要可以使用 remotion SKILL，',dim:true},
    {t:'这个6条小样 分别安排3个agent一起去做，',hl:ph===0,dim:ph>0},
    {br:true,gap:12},
    {t:'使用的模型是 gpt6.3 astra 极高，gemini neon extra hight, claude code opus 5.5 高，',hl:ph===1,dim:ph!==1},
    {br:true,gap:12},
    {t:'每个模型做两个，',hl:ph===2,dim:ph!==2},
    {t:'其中 gemini 和 claude 用 antigravity 来跑',hl:ph===3,dim:ph!==3}
   ],
   footer:'原始 Prompt 尾段（完整保留原文拼写 extra hight / gpt6.3 astra / antigravity）'
  });
  badge('04/07','精剪包装','三模型并行分工',3,4);

 // ---- 5. 05 选样 (Item 8: NO misread name speech; clear project names on screen + 11 watch-first-critique-after!) ----
 }else if(k==='ready'){
  fullUI(im);
  drawPromptCard({
   tag:'真实回复',title:'6 条动态小样都做好了，已在 Chrome 中打开',page:'01–06',source:'6条小样做好了.mp4',
   origin:[0.352,0.312,0.285,0.255],animL:l,
   fontSize:22,lineH:40,h:428,y:106,accent:green,
   segments:[
    {t:'01 撕纸放映社   ·   02 水银折叠场',hl:false},{t:'    （GPT-6.3 Astra）',dim:true},
    {br:true,gap:12},
    {t:'03 剪辑闯关记   ·   04 墨破长卷',hl:false},{t:'      （Gemini Neon XHigh）',dim:true},
    {br:true,gap:12},
    {t:'05 深夜劫持台   ·   06 光影巨字',hl:false},{t:'      （Claude Opus 5.5 High）',dim:true}
   ],
   footer:'取自 6条小样做好了.mp4 实际返回列表，接下来逐款实看与点评'
  });
  badge('05/07','第一轮试映','六款小样就绪',0,6);
 }else if(k==='demo'){
  const dm=demos[i];
  fullUI(im);
  const isR1=dm.round===1,seq=dm.seq,total=isR1?6:5;
  const stageTxt=(isR1?'第一轮试映':'第二轮试映')+' · 点评';
  badge('05/07',stageTxt,fmt(seq+1)+' '+dm.name,seq,total);
  if(dm.author){
   c.font='600 17px '+font;const aw=c.measureText(dm.author).width+28;
   rect(1254-aw,22,aw,34,'rgba(16,20,28,0.88)',17);
   strokeRect(1254-aw,22,aw,34,'rgba(255,255,255,0.18)',1.2,17);
   text(dm.author,1254-aw/2,39,16,'#e4e7ed',650,'center');
  }
 }else if(k==='demo_recap'){
  fullUI(im);
  badge('05/07','回看 03 · 像素风','03 剪辑闯关记',2,6);
  const au='Gemini Neon';
  c.font='600 17px '+font;const aw=c.measureText(au).width+28;
  rect(1254-aw,22,aw,34,'rgba(16,20,28,0.88)',17);
  strokeRect(1254-aw,22,aw,34,'rgba(255,255,255,0.18)',1.2,17);
  text(au,1254-aw/2,39,16,'#e4e7ed',650,'center');
 }else if(k==='multi'){
  fullUI(im);
  badge('05/07','第二轮试映','五款实拍风小样',0,5);
 }else if(k==='recap'){
  rect(0,0,1280,720,'#0c0f15');
  const isR2=t>=337.76,pick01=t>=339.65;
  const labels=isR2?['01 字里有戏'+(pick01?'  ✓':''),'02 银幕首映','03 逆光特写','04 剪辑台现场','05 撕掉念稿']
   :['01 撕纸放映社','02 剪辑闯关记','03 墨破长卷','04 水银折叠场','05 深夜劫持台','06 光影巨字'];
  drawTilesGrid(ims,68,94,1144,492,pick01?0:-1,labels);
  badge('05/07','两轮对比',isR2?'第二轮 · 克制实拍':'第一轮 · 高创意风格',isR2?1:0,2);
 }else if(k==='full'){
  fullUI(im);
  drawPromptCard({
   tag:'真实 Prompt',title:'选定 01《字里有戏》继续剪全稿',page:'01',source:'剪全稿.png',
   origin:[0.618,0.785,0.068,0.036],animL:l,
   fontSize:28,lineH:48,h:340,y:132,accent:orange,
   segments:[
    {t:'OK，继续剪全稿。',hl:true}
   ],
   footer:'取自剪全稿.png 实际发送指令原文'
  });
  if(ims[1]&&l>0.36){
   c.save();c.globalAlpha=ease(l,0.36,0.52);c.shadowColor='rgba(0,0,0,0.52)';c.shadowBlur=18;
   rect(696,246,296,166,orange,12);
   img(ims[1],700,250,288,158,9);
   c.restore();
  }
  badge('05/07','定版全稿','选定 01 字里有戏',1,2);

 // ---- 7. 07 完成 + 复盘 ----
 }else if(k==='rules'){
  const m=fullUI(im);
  if(t<350.0){
   hiBox(m,0.22,0.09,0.34,0.065,ease(l,0.2,0.6),orange,'rgba(241,85,32,0.22)','line');
  }else if(t<352.0){
   hiBox(m,0.22,0.26,0.62,0.30,ease(t,350.0,350.5),orange,'rgba(241,85,32,0.14)','frame');
   const [px,py]=m.pt(0.52,lerp(0.32,0.50,ease(t,350.0,351.8)));pointer(px,py,0);
  }else{
   hiBox(m,0.004,0.414,0.168,0.044,ease(t,352.0,352.4),sun,'rgba(255,218,96,0.26)','frame');
   hiBox(m,0.22,0.60,0.62,0.21,ease(t,352.2,352.7),green,'rgba(58,214,125,0.14)','frame');
   const [px,py]=m.pt(0.11,0.44);
   pointer(px,py,t>352.4&&t<352.8?(t-352.4)/0.4:0);
  }
  badge('07/07','完成与复用','沉淀到 AGENTS.md',0,2);
 }else if(k==='library'){
  rect(0,0,1280,720,'#0e1118');
  rect(46,84,960,504,'#151923',16);
  strokeRect(46,84,960,504,'rgba(255,255,255,0.12)',1.5,16);
  rect(46,84,960,44,'#1c212e',16);
  rect(46,112,960,16,'#1c212e',0);
  ['#ff5f56','#ffbd2e','#27c93f'].forEach((col,j)=>dot(72+j*20,106,5.5,col));
  text('灵感库  ·  Inspiration Vault',148,106,17,'#cfd6e2',650);
  const synced=t>=382.24;
  if(synced){
   rect(828,92,160,28,'rgba(58,214,125,0.18)',14);
   strokeRect(828,92,160,28,green,1.3,14);
   text('✓ AI 同步学习中',908,106,14,green,700,'center');
  }
  const items=[
   ['画面构图','收集高辨识度分镜与景别',375.48],
   ['光影变化','沉淀色调氛围与电影质感',377.18],
   ['剪辑节奏','积累踩点转场与动效语言',378.88]
  ];
  items.forEach(([hd,desc,when],j)=>{
   if(t<when)return;
   const pIn=ease(t,when,when+0.32),y=144+j*142+14*(1-pIn);
   c.save();c.globalAlpha=pIn;
   rect(70,y,912,124,'#1c2230',12);
   strokeRect(70,y,912,124,synced?'rgba(58,214,125,0.45)':'rgba(255,255,255,0.10)',1.5,12);
   img(ims[j],84,y+10,186,104,8);
   text(hd,296,y+44,26,white,700);
   text(desc,296,y+82,18,'#9ea7b8',550);
   if(synced){
    rect(874,y+44,84,36,'rgba(58,214,125,0.16)',18);
    text('已入库',916,y+62,16,green,700,'center');
   }
   c.restore();
  });
  if(synced){
   const pMove=ease(t,382.24,382.8);
   pointer(lerp(760,900,pMove),lerp(240,115,pMove),t>382.8&&t<383.2?(t-382.8)/0.4:0);
  }
  badge('07/07','审美与积累','搭建灵感素材库',1,2);
 }

 // ---- Single-stream circular presenter portrait ----
 const cornerKey=pipCorner[k];
 if(cornerKey){
  const pos=rows.indexOf(r);
  const prevKind=rows[pos-1]?.[1],nextKind=rows[pos+1]?.[1];
  let morph=1;
  if(prevKind==='person')morph=ease(l,0,0.34);
  else if(nextKind==='person')morph=ease((b-lf)/25,0,0.34);
  const target=CORNERS[cornerKey];
  let cx=target.cx,cy=target.cy,rad=target.r;
  const prevCornerKey=pipCorner[prevKind];
  if(prevCornerKey&&prevCornerKey!==cornerKey&&l<0.38){
   const g=ease(l,0,0.38),src=CORNERS[prevCornerKey];
   cx=lerp(src.cx,target.cx,g);cy=lerp(src.cy,target.cy,g);rad=lerp(src.r,target.r,g);
  }
  drawPersonCircle(cx,cy,rad,morph);
 }
}

// ============================================================
// Top-level Global Frame Painter
// ============================================================
function paint(f){
 const [part,val,obj,names]=keys(f);
 const imgs=pathsFor(f).map(p=>assets.get(p).im);
 c.setTransform(1.5,0,0,1.5,0,0);
 c.save();
 if(part==='intro'){
  archivePlayer.paint(c,val,imgs[0]);
 }else if(part==='pair'){
  pairView.draw(val,imgs[0]);
 }else if(part==='rail'){
  const ri=obj.meta.rail,dur=obj.g1-obj.g0,u=val/Math.max(1,dur-1);
  const [start,end]=rails.span(ri);
  rails.render(start+(end-start)*Math.min(1,u*1.02));
  img(rails.cam,0,0,1280,720);
 }else if(part==='prep2x'){
  fullUI(imgs[0]);
  const p=val/124;
  c.save();
  c.shadowColor='rgba(0,0,0,0.45)';c.shadowBlur=12;
  rect(24,18,266,42,'rgba(16,20,28,0.88)',21);
  c.shadowBlur=0;
  strokeRect(24,18,266,42,orange,1.8,21);
  rect(34,26,46,26,orange,13);
  text('2×',57,39.5,16,white,800,'center');
  text('实拍录制过程 · 原声',92,39.5,16.5,white,700);
  rect(1078,28,178,22,'rgba(16,20,28,0.82)',11);
  rect(1084,35,166,8,'rgba(255,255,255,0.16)',4);
  rect(1084,35,Math.max(6,166*p),8,sun,4);
  c.restore();
 }else if(part==='music_solo'){
  // Item 5: NO synthetic pointer; Item 6: 25fps natural-speed mouth_sub; Neutral styling!
  const si=obj.meta.song,song=beds04[si];
  const m=drawMusicComposite(imgs[0],imgs[1],song.bpm);
  const rowY=0.206+si*0.0772;
  hiBox(m,0.570,rowY,0.405,0.072,1,orangeHi,'rgba(255,131,71,0.12)','frame');
  drawSongVisualizer(song,f,true,false);
  badge('03/07','原曲纯试听',fmt(si+1)+' '+song.name,si,10);
 }else if(part==='demo_solo'){
  // Item 8: Standalone dynamic sample preview with clear correct project name in badge!
  const di=obj.meta.demo,dm=demos[di],dur=obj.g1-obj.g0,p=val/Math.max(1,dur-1);
  fullUI(imgs[0]);
  const stageTxt=(dm.round===1?'第一轮试映':'第二轮试映')+' · 样片实看';
  badge('05/07',stageTxt,fmt(dm.seq+1)+' '+dm.name,dm.seq,dm.round===1?6:5);
  const rightLbl=(dm.author?dm.author+'  ·  ':'')+((dur-val)/25).toFixed(1)+'s';
  c.font='600 15px '+font;const rw=Math.max(150,c.measureText(rightLbl).width+32);
  rect(1254-rw,20,rw,38,'rgba(16,20,28,0.86)',19);
  strokeRect(1254-rw,20,rw,38,'rgba(255,255,255,0.18)',1.2,19);
  text(rightLbl,1254-rw/2,35,14,'#e8ecf2',650,'center');
  rect(1254-rw+16,49,rw-32,4,'rgba(255,255,255,0.18)',2);
  rect(1254-rw+16,49,Math.max(4,(rw-32)*p),4,orange,2);
 }else{
  tutorial(val,obj,imgs,f);
  captions(f);
 }
 c.restore();
 stage.dataset.frame=f;
 stage.dataset.scene=part==='tutor'?obj[1]:part;
}
window.movie={warm,ready,paint,keys,wantsVideo};
})();
