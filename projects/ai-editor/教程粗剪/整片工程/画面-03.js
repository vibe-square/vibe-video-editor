// 整片 03 画面引擎：全面落实第 1–13 项修订
// 1. 准备素材 2x 5s 独立插段 | 2. 七站独立插段无口播字幕 | 3/4/6. 全片零模糊放大 + 原生文字高亮卡片(暗遮罩不压底部字幕)
// 5. 六款真实字幕 3x2 始终同屏对比 | 7. 录屏与片头差异段直放真实教学录屏(无小窗/无额外特效) | 8. 原创视频切点×鼓点波形动画
// 9. 十首候选先引出再纯试听5s再评价 | 10/11. 精剪写需求零特效零剧透 | 12/13. 两轮11款样片先看后评
(()=>{
const stage=document.getElementById('screen'),c=stage.getContext('2d',{alpha:false}),v=document.getElementById('tutor');
const {rows,subs,timeline,demos,totalFrames}=edit;
const darkBg='#0e1218',orange='#f15520',orangeHi='#ff8347',sun='#ffda60',white='#fffefa',green='#3ad67d',muted='#a7b0c0';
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

// Dark scrim ONLY behind upper card area (y=0..608, soft fade-out above bottom captions y>=614!)
function cardBackdrop(alpha=0.66){
 const g=c.createLinearGradient(0,556,0,612);
 g.addColorStop(0,`rgba(9,12,18,${alpha})`);
 g.addColorStop(1,'rgba(9,12,18,0)');
 rect(0,0,1280,556,`rgba(9,12,18,${alpha})`);
 c.fillStyle=g;c.fillRect(0,556,1280,56);
}

// Native crisp text highlight card (zero screenshot scaling, clean desktop + 390x844 mobile readability)
// segments: array of {t: string, hl?: boolean, dim?: boolean, br?: boolean}
function drawPromptCard(cfg){
 const {x=58,y=92,w=968,h=470,tag='提示词原文',title='',page='',segments=[],footer='',accent=orange}=cfg;
 cardBackdrop(cfg.scrim??0.66);
 c.save();
 c.shadowColor='rgba(0,0,0,0.52)';c.shadowBlur=32;c.shadowOffsetY=12;
 rect(x,y,w,h,'rgba(17,21,30,0.96)',18);
 c.shadowBlur=0;c.shadowOffsetY=0;
 strokeRect(x,y,w,h,'rgba(255,255,255,0.16)',1.6,18);
 // Card header bar
 rect(x,y,w,56,'rgba(255,255,255,0.045)',18);
 rect(x,y+38,w,18,'rgba(255,255,255,0.045)',0);
 rect(x,y+55,w,1,'rgba(255,255,255,0.10)');
 // Left tag pill
 c.font='700 15px '+font;const tw=c.measureText(tag).width+24;
 rect(x+24,y+14,tw,28,accent,14);
 text(tag,x+24+tw/2,y+28.5,14,white,700,'center');
 text(title,x+36+tw,y+28.5,21,white,700,'left',w-tw-150);
 if(page){
  c.font='700 15px '+mono;const pw=c.measureText(page).width+22;
  rect(x+w-pw-24,y+14,pw,28,'rgba(255,255,255,0.09)',14);
  text(page,x+w-24-pw/2,y+28.5,14,sun,700,'center');
 }
 // Wrapped native typography with clause-level inline highlight
 const padX=32,bodyX=x+padX,maxW=w-padX*2;
 const fSize=cfg.fontSize||26,lineH=cfg.lineH||44;
 let cx=bodyX,cy=y+92;
 for(const seg of segments){
  if(seg.br){cx=bodyX;cy+=lineH+(seg.gap||8);continue}
  const weight=seg.hl?700:500;
  c.font=weight+' '+fSize+'px '+font;
  // Break keeping ASCII tokens and trailing punctuation attached to previous token (no orphan leading punctuation!)
  const tokens=seg.t.match(/(?:[A-Za-z0-9_.\-\/]+|\s+|.)[，。、！？：；,.!?;:）】》」]*/g)||[];
  for(const tk of tokens){
   const kw=c.measureText(tk).width;
   if(cx+kw>bodyX+maxW&&cx>bodyX&&tk.trim()!==''){cx=bodyX;cy+=lineH}
   if(tk.trim()===''&&cx===bodyX)continue;
   if(seg.hl){
    rect(cx-2,cy-fSize*0.60,kw+4,fSize*1.20,'rgba(241,85,32,0.34)',6);
    rect(cx-1,cy+fSize*0.56,kw+2,3,sun,1.5);
   }
   c.fillStyle=seg.hl?'#fff6dc':seg.dim?'rgba(215,222,235,0.48)':'rgba(242,245,250,0.88)';
   c.textBaseline='middle';c.textAlign='left';
   c.fillText(tk,cx,cy);
   cx+=kw;
  }
 }
 if(footer){
  rect(x+24,y+h-56,w-48,1,'rgba(255,255,255,0.09)');
  dot(x+32,y+h-28,4.5,accent);
  text(footer,x+48,y+h-28,19,'#ffd3a8',650,'left',w-80);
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
 rc_prompt:'TR',rc_done:'TR',rc_srt:'TR',rc_reply:'TR',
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
  const si=seg.meta.song,b=beds03[si],mKey='m'+si;
  const [,n]=bank[mKey],maxIdx=Math.min(n-1,si===1?75:si===3?40:n-1);
  const uSong=clamp((frame-b.g0)/Math.max(1,b.g1-b.g0),0,1);
  const idx=clamp(Math.floor(uSong*maxIdx+1e-4),0,maxIdx);
  return ['music_solo',frame-seg.g0,seg,[mKey+'/'+idx]];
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
 else if(k==='rc_reply')names=[refAt('rc_reply',local,10,11,36)];
 else if(k==='rc_teach')names=[refAt('rc_teach',local,0,15,309,'03:')];
 else if(k==='subs6')names=['sub0','sub1','sub2','sub3','sub4','sub5'];
 else if(k==='mus_brief')names=[refAt('mus_brief',local,0,0.5,5)];
 else if(k==='mus_refuse')names=[refAt('mus_refuse',local,8,2.5,20)];
 else if(k==='mus_switch')names=[refAt('mus_switch',local,6,8.5,24)];
 else if(k==='mus_got')names=[refAt('mus_got',local,2,4.5,10)];
 else if(k==='songs'){
  if(i<10){
   const bInfo=beds03[i],[,n]=bank[ref],maxIdx=Math.min(n-1,i===1?75:i===3?40:n-1);
   const uSong=clamp((frame-bInfo.g0)/Math.max(1,bInfo.g1-bInfo.g0),0,1);
   names=[ref+'/'+clamp(Math.floor(uSong*maxIdx+1e-4),0,maxIdx)];
  }else{
   names=[refAt(ref,local,0,null,75)];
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
   const p=name.startsWith('pair/')?'五处改稿/原片取帧/'+name.slice(5)+'.jpg'
    :name.startsWith('sub')?'../粗剪与选样/字幕样张/'+S[+name[3]]+'.jpg'
    :name.startsWith('intro/')?'整片工程/取帧/'+name+'.jpg'
    :name.startsWith('03:')?'整片工程/取帧03/'+name.slice(3)+'.jpg'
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
 if(assets.size>96)for(let [p,i] of assets)if(i.last<f-8||i.last>f+72)assets.delete(p);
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
// Item 8: Original Procedural Video-Cut <-> Beat Alignment Animation
// ============================================================
function drawBeatCutAnim(l){
 // l in 0..7.12s synced to Hide Your Heart from 16.0s (real hits from timing.js!)
 const totalDur=7.12,u=clamp(l/totalDur,0,1);
 const beatList=hits.filter(h=>h>=0.15&&h<=totalDur);
 // Major cut beats (every 2nd beat = bar/phrase cut)
 const cutBeats=beatList.filter((_,idx)=>idx%2===0);
 let shotIdx=0;
 for(let j=0;j<cutBeats.length;j++)if(l>=cutBeats[j])shotIdx=j+1;
 const lastBeat=beatList.filter(h=>h<=l).at(-1)??-1;
 const beatPulse=lastBeat>=0?Math.exp(-Math.max(0,l-lastBeat)*9.5):0;
 const lastCut=cutBeats.filter(h=>h<=l).at(-1)??-1;
 const cutPulse=lastCut>=0?Math.exp(-Math.max(0,l-lastCut)*7.5):0;

 rect(0,0,1280,720,'#0c1017');
 // Subtle dark engineering grid
 c.fillStyle='rgba(255,255,255,0.035)';
 for(let gx=40;gx<1280;gx+=48)for(let gy=40;gy<720;gy+=48)c.fillRect(gx,gy,2,2);

 // Top visual monitor: rhythmic shot cut visualizer (NO intro video replay!)
 const mx=64,my=88,mw=936,mh=216;
 rect(mx,my,mw,mh,'#141925',16);
 strokeRect(mx,my,mw,mh,cutPulse>0.35?sun:'rgba(255,255,255,0.14)',cutPulse>0.35?2.8:1.5,16);

 const shotPalette=['#1d293d','#2a1f28','#182b27','#2c2419','#1f2238','#2c1c22','#192935','#262033'];
 const shotTitles=['抛出痛点','强拍切近景','关键词落拍','节奏切换','画面推进','重拍转场','强拍定格','收拍衔接'];
 const curColor=shotPalette[shotIdx%shotPalette.length];
 rect(mx+16,my+16,mw-32,mh-32,curColor,12);
 // Dynamic geometric motion inside monitor reacting to real beat pulse
 c.save();
 c.beginPath();c.roundRect(mx+16,my+16,mw-32,mh-32,12);c.clip();
 const cx=mx+mw/2,cy=my+mh/2;
 const ringR=54+beatPulse*34;
 c.strokeStyle=`rgba(255,218,96,${(0.18+beatPulse*0.55).toFixed(2)})`;
 c.lineWidth=3+beatPulse*3;
 c.beginPath();c.arc(cx,cy,ringR,0,Math.PI*2);c.stroke();
 c.strokeStyle=`rgba(241,85,32,${(0.15+cutPulse*0.60).toFixed(2)})`;
 c.lineWidth=2;
 c.beginPath();c.arc(cx,cy,ringR+36,0,Math.PI*2);c.stroke();
 // Crisp shot title & beat counter inside monitor
 const sc=1+cutPulse*0.06;
 c.translate(cx,cy);c.scale(sc,sc);
 text(`镜头 ${fmt(shotIdx+1)} · ${shotTitles[shotIdx%shotTitles.length]}`,0,-14,34,white,800,'center');
 text(cutPulse>0.35?'⚡ 鼓点切镜落点':'镜头随重拍切换 · 130 BPM',0,30,18,cutPulse>0.35?sun:'#ffd2a4',650,'center');
 c.restore();
 // Cut flash badge top-right of monitor
 rect(mx+mw-174,my+26,144,30,cutPulse>0.3?orange:'rgba(14,18,26,0.82)',15);
 text(`第 ${fmt(shotIdx+1)} 镜 · 切点`,mx+mw-102,my+41,14,white,700,'center');

 // Bottom Dual-Track NLE Timeline (Video Track V1 aligned vertically to Audio Track A1!)
 const tx=64,ty=324,tw=1152,th=258;
 rect(tx,ty,tw,th,'#121620',16);
 strokeRect(tx,ty,tw,th,'rgba(255,255,255,0.14)',1.5,16);

 const trackX=tx+138,trackW=tw-162;
 // Time ruler
 rect(tx,ty,tw,34,'rgba(255,255,255,0.035)',16);
 rect(tx,ty+20,tw,14,'rgba(255,255,255,0.035)',0);
 text('时间轴 · 130 BPM',tx+18,ty+18,14,'#a8b2c4',700);
 for(let sec=0;sec<=7;sec++){
  const sx=trackX+(sec/totalDur)*trackW;
  rect(sx,ty+22,1.5,12,'rgba(255,255,255,0.28)');
  text(sec+'s',sx+4,ty+16,12,'#8d97aa',600);
 }

 // Track V1: Video Clips segmented EXACTLY at cutBeats!
 const vY=ty+50,vH=76;
 text('V1 视频轨',tx+18,vY+26,17,white,700);
 text('镜头切点',tx+18,vY+50,13,'#9aa4b6',600);
 rect(trackX,vY,trackW,vH,'rgba(255,255,255,0.03)',10);
 const bounds=[0,...cutBeats,totalDur];
 for(let j=0;j<bounds.length-1;j++){
  const bx=trackX+(bounds[j]/totalDur)*trackW+2;
  const bw=Math.max(8,((bounds[j+1]-bounds[j])/totalDur)*trackW-4);
  const active=l>=bounds[j]&&l<bounds[j+1];
  const past=l>=bounds[j+1];
  rect(bx,vY+6,bw,vH-12,active?'rgba(241,85,32,0.34)':past?'rgba(241,85,32,0.16)':'rgba(95,112,145,0.18)',8);
  strokeRect(bx,vY+6,bw,vH-12,active?sun:past?orange:'rgba(255,255,255,0.20)',active?2.4:1.2,8);
  if(bw>44)text('镜'+fmt(j+1),bx+bw/2,vY+vH/2,15,active?sun:white,700,'center',bw-8);
 }

 // Track A1: Real Hide Your Heart Waveform + Beat Markers
 const aY=ty+148,aH=92;
 text('A1 音乐轨',tx+18,aY+32,17,white,700);
 text('真实鼓点',tx+18,aY+58,13,'#ffbd88',600);
 rect(trackX,aY,trackW,aH,'rgba(255,255,255,0.03)',10);
 const series=traceAudio.slice(0,178);
 const stepW=trackW/(series.length+1);
 series.forEach((amp,k)=>{
  const hh=5+amp*(aH-24)*0.0082;
  const kx=trackX+stepW*(k+0.5);
  const played=k/series.length<=u;
  rect(kx,aY+(aH-hh)/2,Math.max(2,stepW*0.56),hh,played?orange:'rgba(255,255,255,0.24)',1.5);
 });

 // Vertical dashed/glow alignment lasers connecting EVERY cutBeat from Audio -> Video!
 for(const cb of cutBeats){
  const bx=trackX+(cb/totalDur)*trackW;
  const hit=l>=cb,fresh=hit&&l-cb<0.28;
  rect(bx-1,vY+2,2,aY+aH-vY-4,fresh?sun:hit?'rgba(255,218,96,0.45)':'rgba(255,255,255,0.16)');
  // Diamond cut marker between V1 & A1
  const dy=vY+vH+11;
  c.save();c.translate(bx,dy);c.rotate(Math.PI/4);
  const ds=fresh?7:5;
  rect(-ds,-ds,ds*2,ds*2,fresh?sun:hit?orange:'#697387',1.5);
  c.restore();
 }

 // Live Playhead across both tracks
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
// Item 5: All 6 Real Subtitle Styles ALWAYS Displayed Together (3x2)
// ============================================================
function drawSubs6(lf,ims){
 const lt=lf/25;
 rect(0,0,1280,720,'#0c0f15');
 // Determine active mode from exact subtitle times (lf):
 // #49 [1183..1228] style 0 | #50-#51 [1228..1332] style 1 | #52 [1332..1422] style 2
 // #53 [1422..1458] style 3 | #54-#55 [1458..1527] style 4 | #56-#57 [1527..1590] style 5
 // #58-#59 [1590..1659] compare 02 & 06 | #60-#61 [1659..1724] pick 02
 let mode='single',activeSet=[],pickFinal=false;
 if(lf<1228)activeSet=[0];
 else if(lf<1332)activeSet=[1];
 else if(lf<1422)activeSet=[2];
 else if(lf<1458)activeSet=[3];
 else if(lf<1527)activeSet=[4];
 else if(lf<1590)activeSet=[5];
 else if(lf<1659){mode='compare';activeSet=[1,5]}
 else{mode='pick';activeSet=[1];pickFinal=true}

 // 3 columns x 2 rows of crisp 1920x1080 real subtitle samples!
 // Each card 384 x 216 (16:9 exact), gaps 20px, total 1192 x 452, positioned y=100..552 (plenty of clear room for badge top & captions bottom!)
 const cw=384,ch=216,gapX=20,gapY=22,ox=44,oy=102;
 ims.forEach((im,j)=>{
  const col=j%3,row=Math.floor(j/3);
  const px=ox+col*(cw+gapX),py=oy+row*(ch+gapY);
  const isAct=activeSet.includes(j);
  c.save();
  c.globalAlpha=isAct?1:0.38;
  if(isAct){
   c.shadowColor=pickFinal?'rgba(255,218,96,0.48)':'rgba(241,85,32,0.45)';
   c.shadowBlur=22;
  }
  rect(px-4,py-4,cw+8,ch+8,isAct?(pickFinal?sun:orange):'rgba(255,255,255,0.14)',12);
  c.shadowBlur=0;
  img(im,px,py,cw,ch,9);
  // Crisp label chip at top-left of each tile (never overlaps bottom subtitle in sample!)
  const lbl=fmt(j+1)+' '+cardNames[j]+(pickFinal&&j===1?'  ✓ 选用':mode==='compare'&&isAct?'  · 对比':'');
  c.font='700 15px '+font;const lw=c.measureText(lbl).width+20;
  rect(px+10,py+10,lw,26,isAct?(pickFinal?orange:'#161b26ee'):'rgba(14,18,26,0.82)',13);
  if(isAct)strokeRect(px+10,py+10,lw,26,pickFinal?sun:orange,1.5,13);
  text(lbl,px+10+lw/2,py+23.5,14,isAct?white:'#cfd6e2',700,'center');
  c.restore();
 });

 // Pointing cursor on active style(s)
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
// Live Music Waveform Overlay (for both 5s solo audition & active song rows)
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
 // Live dancing bars centered around current playback frame!
 const bx=x+18,by=isSolo?y+48:y+36,bw=w-36,bh=isSolo?48:28;
 const nBars=isSolo?64:40,step=bw/nBars;
 for(let k=0;k<nBars;k++){
  const bi=clamp(Math.floor(k/nBars*song.bars.length),0,song.bars.length-1);
  const amp=song.bars[bi];
  const hh=Math.max(4,(amp/100)*bh);
  const played=bi<=idx;
  const isNear=Math.abs(bi-idx)<=2;
  rect(bx+k*step+1,by+(bh-hh)/2,Math.max(2,step-2.5),hh,isNear?sun:played?(isGold?'#d3fa68':orange):'rgba(255,255,255,0.24)',1.5);
 }
 // Playhead line inside bar
 rect(bx+u*bw-1,by,2.5,bh,white,1);
 c.restore();
}

// ============================================================
// Main Tutorial Scene Renderer (strictly 1.0x bitmaps + native text cards!)
// ============================================================
function tutorial(lf,r,ims,gFrame){
 const [a,k,title,id,i,b]=r,t=lf/25,l=(lf-a)/25,u=(lf-a)/(b-a),im=ims[0];
 rect(0,0,1280,720,darkBg);

 if(k==='person'){drawPersonFull();return}
 if(k==='rc_teach'){fullUI(im);return}

 // ---- 0. 准备素材 (1.0x native Jianying UI, ZERO blurry zoom!) ----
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

 // ---- 1. 01 粗剪 (Items 3 & 6: 1.0x background + dark scrim + native text prompt card!) ----
 }else if(k==='rc_prompt'){
  fullUI(im);
  // Speech phases (tutorial local sec t):
  // #32-#33 [17.92..20.76] 字幕加上去/提示词非常简单 -> s0
  // #34 [20.76..23.12] 我们把素材在哪告诉它 -> s1
  // #35 [23.12..24.60] 把这条视频粗剪了 -> s2
  // #36-#38 [24.60..29.32] 用 Whisper 把字幕 SRT 产出，字幕以这个为准 -> s3
  // #39-#40 [29.32..33.76] 生成六条字幕在一起让我来选择 -> s4
  const ph=t<20.76?0:t<23.12?1:t<24.60?2:t<29.32?3:4;
  drawPromptCard({
   tag:'提示词原文',title:'01 粗剪与字幕生成',page:'PROMPT',
   fontSize:25,lineH:42,h:468,
   segments:[
    {t:'项目在 projects/ai-editor 中，其中 口播.MOV 是口播，脚本.md 是我的台词，',hl:ph===1,dim:ph>1},
    {t:'把这条口播粗剪了，只留最后的内容，',hl:ph===2,dim:ph!==0&&ph!==2},
    {br:true,gap:10},
    {t:'用 Whisper 产出字幕 SRT，',hl:ph===3,dim:ph!==0&&ph!==3},
    {t:'同时给字幕出 6 种不同的样式，用同一句话做示范，和粗剪放一起让我挑选。',hl:ph===4,dim:ph!==0&&ph!==4},
    {br:true,gap:10},
    {t:'我选好字幕之后，把字幕加到视频中。',hl:ph===0,dim:ph>0}
   ],
   footer:['一句话把粗剪、SRT 与字幕选样写清','① 指明口播原片与台词脚本位置','② 自动去除口误重录，只留最后一遍','③ Whisper 生成 SRT，字幕以录音为准','④ 同一句话产出 6 款样式方便挑选'][ph]
  });
  badge('01/07','粗剪与字幕','粗剪提示词',0,4);
 }else if(k==='rc_done'){
  fullUI(im);
  const showRec=t>=37.08;
  drawPromptCard({
   tag:'AI 执行结果',title:'粗剪完成 · 40.36 秒',page:'40.36s',
   fontSize:24,lineH:40,h:452,accent:showRec?orange:green,
   segments:[
    {t:'粗剪完成，只保留了最后一遍完整口播，时长 ',dim:showRec},
    {t:'40.36 秒，1080p，25fps。',hl:!showRec,dim:showRec},
    {br:true,gap:10},
    {t:'· 播放粗剪视频   · 查看 Whisper 字幕 SRT   · 查看六款高清字幕样张',dim:true},
    {br:true,gap:10},
    {t:'字幕已对照脚本校正，共 22 条。',dim:showRec},
    {br:true,gap:10},
    {t:'我推荐 02 黄字重音，适合这条教学类口播，能突出关键信息。',hl:showRec,dim:!showRec},
   ],
   footer:showRec?'AI 推荐 02 黄字重音，接下来逐项核对结果':'5 分钟口播已自动剪成 40.36 秒顺畅版本'
  });
  badge('01/07','粗剪与字幕','查看粗剪结果',1,4);
 }else if(k==='rc_srt'){
  fullUI(im);
  drawPromptCard({
   tag:'SRT 时间码',title:'口播-粗剪.srt（共 22 条）',page:'SRT',
   fontSize:21,lineH:40,h:452,accent:green,
   segments:[
    {t:'1   00:00:00,000 --> 00:00:01,920    你有没有这种感觉？',hl:l<0.7},
    {br:true,gap:8},
    {t:'2   00:00:01,920 --> 00:00:03,600    明明拍的时候很认真',hl:l>=0.7&&l<1.3},
    {br:true,gap:8},
    {t:'3   00:00:03,600 --> 00:00:05,200    结果一剪出来',hl:l>=1.3},
    {br:true,gap:8},
    {t:'4   00:00:05,200 --> 00:00:07,080    还是像干巴巴地念稿',dim:true},
    {br:true,gap:8},
    {t:'5   00:00:07,080 --> 00:00:08,800    连自己都看不下去',dim:true},
   ],
   footer:'核对 Whisper 自动听写字词与起止时间码'
  });
  badge('01/07','粗剪与字幕','核对字幕 SRT',2,4);
 }else if(k==='rc_prev'){
  fullUI(im);
  badge('01/07','粗剪与字幕','预览粗剪视频',3,4);

 // ---- 2. 02 字幕 (Item 5: ALL 6 styles simultaneously in 3x2!) ----
 }else if(k==='subs6'){
  drawSubs6(lf,ims);
 }else if(k==='rc_reply'){
  fullUI(im);
  drawPromptCard({
   tag:'用户回复',title:'确认字幕样式',page:'02',
   fontSize:28,lineH:48,h:280,y:178,accent:orange,
   segments:[
    {t:'就用 02，把字幕加到视频中。',hl:true}
   ],
   footer:'选定 02 黄字重音，简单清晰、重点突出'
  });
  badge('02/07','字幕样式','回复确认 02',1,2);

 // ---- 3. 03 配乐 (Item 8: Beat-Cut Animation + Item 6: Native Prompt Cards + Item 9: 5s Solo Music) ----
 }else if(k==='beat_anim'){
  drawBeatCutAnim(l);
 }else if(k==='mus_brief'){
  fullUI(im);
  // #80-#81 [103.96..107.76] 去这三个网站找十首歌曲
  // #82-#83 [107.76..110.48] 这几个站内的音乐呢，都是可以商用的
  // #84-#85 [110.48..114.64] 我们主要找这种鼓点重的，会多一些节奏感
  const ph=t<107.76?0:t<110.48?1:2;
  drawPromptCard({
   tag:'提示词原文',title:'03 配乐选曲要求',page:'PROMPT',
   fontSize:24,lineH:40,h:472,
   segments:[
    {t:'去 NCS、Pixabay Music、Unminus 找 10 首能直接用的歌，',hl:ph===0,dim:ph>0},
    {t:'风格要 Phonk 或者 Funk，重鼓点，轻人声，',hl:ph===2,dim:ph!==2},
    {br:true,gap:10},
    {t:'全部放进一个网页，让我试，每点一个，配合粗剪一起播放，提示曲风和拍速。',dim:true},
    {br:true,gap:12},
    {t:'授权核对：',dim:ph!==1},
    {t:'NCS（免费可商用 · 需署名） · Pixabay Music（免费可商用） · Unminus（免费可商用）',hl:ph===1,dim:ph!==1}
   ],
   footer:['指定 3 个免费可商用曲库，一次筛选 10 首','三站均支持创作者视频商用（注意按平台要求署名）','重鼓点 + 轻人声，给口播留出清晰空间'][ph]
  });
  badge('03/07','寻找配乐','选曲提示词',1,4);
 }else if(k==='mus_refuse'){
  fullUI(im);
  drawPromptCard({
   tag:'小插曲 · GPT 回复',title:'版权策略限制无法代下载',page:'GPT',
   fontSize:25,lineH:44,h:372,y:126,accent:orange,
   segments:[
    {t:'这 10 首音乐原则上都可以用于你的口播视频，但需要遵守各自的授权条件。',dim:true},
    {br:true,gap:16},
    {t:'即使平台明确允许免费下载和商用，我仍不能主动从外部网站获取受版权保护的音乐。',hl:true}
   ],
   footer:'即便是可商用曲库，GPT 依然拒绝代为下载音频'
  });
  badge('03/07','寻找配乐','GPT 拒绝下载',2,4);
 }else if(k==='mus_switch'){
  fullUI(im);
  drawPromptCard({
   tag:'切换模型',title:'GPT 6.3 Astra  →  Claude Opus 5.5 高',page:'Claude',
   fontSize:26,lineH:46,h:316,y:152,accent:green,
   segments:[
    {t:'模型已切换为 Claude Opus 5.5 高',hl:true},
    {br:true,gap:18},
    {t:'指令：「去下载这 10 首音乐，完善这个 HTML」',dim:false}
   ],
   footer:'在同一个对话线程直接切模型继续执行'
  });
  badge('03/07','寻找配乐','切换 Claude 下载',2,4);
 }else if(k==='mus_got'){
  fullUI(im);
  drawPromptCard({
   tag:'下载完成',title:'Claude 已接入配乐试听网页',page:'10 首',
   fontSize:24,lineH:42,h:370,y:128,accent:green,
   segments:[
    {t:'· NCS 纯伴奏 320 kbps：Hide Your Heart / Rally Up! / FAVHELLA / Dangerous / Bad Habit / PSYCHOPATHIC',hl:true},
    {br:true,gap:16},
    {t:'· Unminus 器乐：Athon   · 其余 3 首补齐后共 10 首同步试听',dim:false}
   ],
   footer:'点击右侧曲目即可与 40 秒粗剪同步试听'
  });
  badge('03/07','寻找配乐','曲目下载完成',3,4);
 }else if(k==='songs'){
  const m=fullUI(im);
  const n=i===10?1:i;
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
   drawSongVisualizer(beds03[i],gFrame,false,isGold);
  }
  const [px,py]=m.pt(0.645,rowY+0.042);
  pointer(px,py,l<0.42?l/0.42:0);
  badge('03/07','配乐试听',t<134.28?'十首候选曲目':showFinal?'最终选定 Hide Your Heart':fmt(n+1)+' '+title,n,10);
 }else if(k==='choice'){
  fullUI(im);
  drawPromptCard({
   tag:'发送给 GPT',title:'确定背景音乐与切入起点',page:'16.0s',
   fontSize:28,lineH:48,h:284,y:174,accent:orange,
   segments:[
    {t:'音乐选择 Hide Your Heart，开头跳过 16s',hl:true}
   ],
   footer:'保留最带感的 130 BPM 鼓点段，与口播第 0 秒对齐'
  });
  badge('03/07','寻找配乐','确定曲目与 16s 起点',3,4);

 // ---- 4. 04 精剪 (Items 6, 10, 11: Native 3-page static prompt card, ZERO beat effects, ZERO premature preview!) ----
 }else if(k==='prompt'){
  fullUI(im);
  if(i===0){
   // Covers lf 4635..5446 (t=185.40..217.84): Page 1/3 (t < 202.88) & Page 2/3 (t >= 202.88, including beat/waveform lines!)
   if(t<202.88){
    // #125-#127 [185.40..191.16] 40s口播没有思路
    // #128-#130 [191.16..196.60] 6种差别大冒险有创意，不要常规
    // #131-#133 [196.60..202.88] 每种告诉我名字、一句话画面、录屏处理
    const ph=t<191.16?0:t<196.60?1:2;
    drawPromptCard({
     tag:'精剪提示词',title:'明确素材与创意方向',page:'1 / 3',
     fontSize:23,lineH:39,h:474,
     segments:[
      {t:'录屏素材在 projects/ai-editor/素材下，粗剪后的口播在 口播-02黄字重音.mp4，音乐选择 02-hideyourheart.mp3，开头跳过 16s。',dim:true},
      {br:true,gap:10},
      {t:'我要给这条 40s 的口播做剪辑，但我没有思路，',hl:ph===0,dim:ph!==0},
      {t:'给我 6 种差别大、冒险、有创意的剪辑风格，不要平均常规的。',hl:ph===1,dim:ph!==1},
      {br:true,gap:10},
      {t:'每种告诉我名字，一句话说清画面是什么样的，后面放录屏的时候打算怎么处理？',hl:ph===2,dim:ph!==2}
     ],
     footer:['从 40 秒口播出发，明确当前没有固定风格预设','要求 6 种差异化、冒险方向，拒绝平庸模板','先定名字、画面语言和后续录屏方案'][ph]
    });
   }else{
    // Page 2/3 (t=202.88..217.84): covers #134-#141 INCLUDING Item 10 "动作要踩在音乐的鼓点上 / 鼓点从波形里……" statically!
    const ph=t<210.12?0:t<213.60?1:2;
    drawPromptCard({
     tag:'精剪提示词',title:'动态小样范围与真实素材',page:'2 / 3',
     fontSize:26,lineH:46,h:428,y:106,
     segments:[
      {t:'直接做成能动的小样，6 种都做同一段，从第一句做到差不多 14s 结束的段落，',hl:ph===0,dim:ph!==0},
      {br:true,gap:18},
      {t:'用我真实的口播画面和真实要说的字，',hl:ph===1,dim:ph!==1},
      {br:true,gap:18},
      {t:'动作踩在音乐的鼓点上，鼓点从波形里量。',hl:ph===2,dim:ph!==2}
     ],
     footer:['统一做前 14 秒动态小样，方便横向比较','坚持用真实口播与实说台词，不做假占位','要求动作踩在音乐鼓点上，从音频波形实测节拍'][ph]
    });
   }
   badge('04/07','精剪包装','精剪提示词',t<202.88?0:1,4);
  }else{
   // Page 3/3 (lf 5446..5761, t=217.84..230.44): Item 11 — STILL WRITING PROMPT! Static text card ONLY, ZERO preview page/thumbnails!
   const ph=t<221.88?0:t<225.44?1:t<226.96?2:3;
   drawPromptCard({
    tag:'精剪提示词',title:'同页预览、不渲染与技能',page:'3 / 3',
    fontSize:26,lineH:46,h:428,y:106,
    segments:[
     {t:'6 个小样放进同一个页面中让我预览，能挨个看，',hl:ph===0,dim:ph!==0},
     {t:'每个小样左上角写上名字，全部做完让我来挑，',hl:ph===1,dim:ph!==1},
     {t:'全程不做渲染。',hl:ph===2,dim:ph!==2},
     {br:true,gap:20},
     {t:'如果需要可以使用 Remotion Skill。',hl:ph===3,dim:ph!==3}
    ],
    footer:['需求：6 款小样放进同一个网页方便逐个对比','每个小样左上角标清风格名，全部做完再选','选风格阶段只在浏览器实时预览，不渲染导出','可按需调用 Remotion Skill 完成动态编排'][ph]
   });
   badge('04/07','精剪包装','精剪提示词',2,4);
  }
 }else if(k==='team'){
  fullUI(im);
  cardBackdrop(0.66);
  // Top prompt quote strip
  rect(58,92,968,144,'rgba(17,21,30,0.96)',16);
  strokeRect(58,92,968,144,'rgba(255,255,255,0.16)',1.5,16);
  rect(82,110,126,26,orange,13);
  text('提示词 · 分工',145,123.5,14,white,700,'center');
  text('这 6 条小样，分别安排 3 个 Agent 一起去做，每个模型做两个，',82,168,23,'#fff6dc',700);
  text('其中 Gemini 和 Claude 用 Antigravity 来跑。',82,204,23,t>=243.24?sun:'#d4dbe8',t>=243.24?700:550);

  // 3 clean native model allocation cards (ZERO blurry prompt zoom!)
  const cards=[
   ['01 · 02','GPT 6.3 Astra','极高',234.80,false],
   ['03 · 04','Gemini Neon','Extra High',236.72,true],
   ['05 · 06','Claude Code','Opus 5.5 高',239.08,true]
  ];
  const showAg=t>=243.24;
  cards.forEach(([idxStr,model,lvl,when,isAg],j)=>{
   const visible=t>=when;
   const pIn=visible?ease(t,when,when+0.26):0.25;
   const cx=58+j*330,cy=268+(visible?12*(1-pIn):0),cw=308,ch=224;
   c.save();c.globalAlpha=visible?pIn:0.28;
   c.shadowColor='rgba(0,0,0,0.48)';c.shadowBlur=22;c.shadowOffsetY=8;
   rect(cx,cy,cw,ch,'rgba(17,21,30,0.96)',16);
   c.shadowBlur=0;c.shadowOffsetY=0;
   strokeRect(cx,cy,cw,ch,showAg&&isAg?sun:visible?orange:'rgba(255,255,255,0.14)',showAg&&isAg?2.6:1.6,16);
   rect(cx+20,cy+20,76,28,orange,8);
   text(idxStr,cx+58,cy+34,15,white,700,'center');
   if(showAg&&isAg){
    rect(cx+cw-126,cy+20,106,28,'rgba(255,218,96,0.18)',8);
    strokeRect(cx+cw-126,cy+20,106,28,sun,1.3,8);
    text('Antigravity',cx+cw-73,cy+34,14,sun,700,'center');
   }
   text(model,cx+20,cy+98,28,white,750);
   text(lvl,cx+20,cy+138,20,'#b8c2d2',600);
   if(t>=241.48){
    rect(cx+20,cy+170,cw-40,34,'rgba(255,255,255,0.06)',8);
    text('负责 2 款动态小样',cx+34,cy+187,16,'#ffd3a8',650);
   }
   c.restore();
  });
  badge('04/07','精剪包装','三模型并行分工',3,4);

 // ---- 5. 05 选样 (Items 12 & 13: ready AFTER rail4, then 11 watch-first-critique-after demos!) ----
 }else if(k==='ready'){
  fullUI(im);
  drawPromptCard({
   tag:'6 款就绪',title:'第一轮 6 款动态小样全部生成完成',page:'01–06',
   fontSize:23,lineH:42,h:416,y:112,accent:green,
   segments:[
    {t:'01 撕纸放映社   ·   02 水银折叠场',hl:false},{t:'    （GPT 6.3 Astra）',dim:true},
    {br:true,gap:14},
    {t:'03 剪辑闯关记   ·   04 墨破长卷',hl:false},{t:'      （Gemini Neon）',dim:true},
    {br:true,gap:14},
    {t:'05 深夜劫持台   ·   06 光影巨字',hl:false},{t:'      （Claude Opus 5.5）',dim:true}
   ],
   footer:'全部为前 14.8 秒浏览器实时动态小样，接下来逐个试看与点评'
  });
  badge('05/07','第一轮试映','六款小样就绪',0,6);
 }else if(k==='demo'){
  const dm=demos[i];
  const m=fullUI(im);
  const isR1=dm.round===1,seq=dm.seq,total=isR1?6:5;
  const inEval=gFrame>=dm.solo1;
  const thumbY=isR1?0.16+seq*0.128:0.17+seq*0.145;
  if(!inEval&&l<0.95){
   const [px,py]=m.pt(0.84,thumbY);
   pointer(px,py,l<0.42?l/0.42:0);
  }
  const stageTxt=(isR1?'第一轮试映':'第二轮试映')+(inEval?' · 点评':'');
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
   tag:'定版指令',title:'选定 01《字里有戏》渲染全稿',page:'01',
   fontSize:25,lineH:42,h:388,y:112,accent:orange,
   segments:[
    {t:'两轮对比下来，只有 01《字里有戏》节奏、实拍感与卡点最匹配。',dim:true},
    {br:true,gap:14},
    {t:'指令：「OK，继续剪全稿。」',hl:true}
   ],
   footer:'将 14 秒开场小样完整扩展到 40.36 秒全片'
  });
  if(ims[1]){
   c.save();c.shadowColor='rgba(0,0,0,0.52)';c.shadowBlur=18;
   rect(696,262,296,166,orange,12);
   img(ims[1],700,266,288,158,9);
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

 // ---- Single-stream circular presenter portrait (never shown during standalone inserts!) ----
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
  // Standalone 7-station transition (NO speech, NO PiP, NO captions!)
  const ri=obj.meta.rail,dur=obj.g1-obj.g0,u=val/Math.max(1,dur-1);
  const [start,end]=rails.span(ri);
  rails.render(start+(end-start)*Math.min(1,u*1.02));
  img(rails.cam,0,0,1280,720);
 }else if(part==='prep2x'){
  // Standalone 5s 2x real recording demo (NO speech, NO PiP, NO captions!)
  fullUI(imgs[0]);
  const p=val/124;
  // Compact 2x indicator top-left + subtle progress bar top-right
  c.save();
  c.shadowColor='rgba(0,0,0,0.45)';c.shadowBlur=12;
  rect(24,18,224,42,'rgba(16,20,28,0.88)',21);
  c.shadowBlur=0;
  strokeRect(24,18,224,42,orange,1.8,21);
  rect(34,26,46,26,orange,13);
  text('2×',57,39.5,16,white,800,'center');
  text('实拍录制过程',92,39.5,17,white,700);
  // Subtle progress bar top-right
  rect(1078,28,178,22,'rgba(16,20,28,0.82)',11);
  rect(1084,35,166,8,'rgba(255,255,255,0.16)',4);
  rect(1084,35,Math.max(6,166*p),8,sun,4);
  c.restore();
 }else if(part==='music_solo'){
  // Standalone 5s pure music audition (NO speech, NO PiP, NO captions, ZERO premature verdict!)
  const si=obj.meta.song,song=beds03[si];
  const m=fullUI(imgs[0]);
  const rowY=0.206+si*0.0772;
  hiBox(m,0.570,rowY,0.405,0.072,1,orangeHi,'rgba(255,131,71,0.12)','frame');
  drawSongVisualizer(song,f,true,false);
  badge('03/07','原曲纯试听',fmt(si+1)+' '+song.name,si,10);
 }else if(part==='demo_solo'){
  // Standalone 5.2s-5.6s real dynamic sample preview BEFORE critique (NO tutorial speech/captions/PiP!)
  const di=obj.meta.demo,dm=demos[di],dur=obj.g1-obj.g0,p=val/Math.max(1,dur-1);
  fullUI(imgs[0]);
  const stageTxt=(dm.round===1?'第一轮试映':'第二轮试映')+' · 样片实看';
  badge('05/07',stageTxt,fmt(dm.seq+1)+' '+dm.name,dm.seq,dm.round===1?6:5);
  // Subtle top-right author + preview progress bar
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
