// 整片 02 画面引擎：参考教学实操风格（全幅真实界面 + 局部放大高亮 + 描边光标 + 灵活圆形人像 + 简洁章标）
(()=>{
const stage=document.getElementById('screen'),c=stage.getContext('2d',{alpha:false}),v=document.getElementById('tutor'),{rows,subs}=edit;
const ink='#141820',darkBg='#0e1218',orange='#f15520',orangeHi='#ff8347',sun='#ffda60',white='#fffefa',green='#3ad67d';
const font='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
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

// Full-bleed camera on real UI screenshot/recording with UI-locked coordinate mapper
function cam(im,cx=0.5,cy=0.5,zoom=1){
 const z=Math.max(1,zoom),vw=1/z,vh=1/z;
 const vx=clamp(cx-vw/2,0,1-vw),vy=clamp(cy-vh/2,0,1-vh);
 const iw=im.width,ih=im.height;
 c.drawImage(im,vx*iw,vy*ih,vw*iw,vh*ih,0,0,1280,720);
 return {
  pt:(nx,ny)=>[(nx-vx)/vw*1280,(ny-vy)/vh*720],
  box:(nx,ny,nw,nh)=>[(nx-vx)/vw*1280,(ny-vy)/vh*720,nw/vw*1280,nh/vh*720]
 };
}

// UI-locked translucent amber/orange highlight box + optional left bar or underline
function hiBox(m,nx,ny,nw,nh,p=1,accent=orange,fill='rgba(255,156,34,0.22)',mode='box'){
 if(p<=0.01)return;
 const [x,y,w,h]=m.box(nx,ny,nw,nh);
 c.save();
 if(mode==='line'){
  rect(x,y,w*p,h,fill,4);
  rect(x,y+h-3,w*p,3.2,accent,2);
 }else if(mode==='frame'){
  rect(x,y,w,h,fill,8);
  c.shadowColor='rgba(241,85,32,0.45)';c.shadowBlur=14;
  strokeRect(x,y,w,h,accent,3.2*clamp(p*1.2,0.5,1),8);
 }else{
  rect(x,y,w*p,h,fill,6);
  rect(x,y,4.5,h,accent,2);
  strokeRect(x,y,w*p,h,'rgba(241,85,32,0.55)',1.5,6);
 }
 c.restore();
}

// Compact floating callout tag attached to UI coordinates
function hiTag(m,nx,ny,label,col=orange,align='left'){
 const [x,y]=m.pt(nx,ny);
 c.save();
 c.font='700 20px '+font;
 const tw=c.measureText(label).width,pad=14,bw=tw+pad*2,bh=34;
 const bx=clamp(align==='center'?x-bw/2:align==='right'?x-bw:x,20,1260-bw);
 const by=clamp(y-bh/2,16,604-bh);
 c.shadowColor='rgba(0,0,0,0.42)';c.shadowBlur=12;c.shadowOffsetY=4;
 rect(bx,by,bw,bh,'rgba(18,22,30,0.92)',8);
 c.shadowBlur=0;c.shadowOffsetY=0;
 strokeRect(bx,by,bw,bh,col,2,8);
 dot(bx+11,by+bh/2,4.5,col);
 text(label,bx+22,by+bh/2+0.5,19,white,680,'left',bw-26);
 c.restore();
}

// Prominent black-filled, white-outlined pointer cursor with click spark (reference style)
function pointer(sx,sy,clickP=0){
 const sc=clickP>0&&clickP<1?1-0.14*Math.sin(clickP*Math.PI):1;
 c.save();
 c.translate(sx,sy);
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
 c.moveTo(0,0);
 c.lineTo(0,39);
 c.lineTo(10.5,29.5);
 c.lineTo(18.5,45.5);
 c.lineTo(25.2,42.2);
 c.lineTo(17.2,26.2);
 c.lineTo(31,25.5);
 c.closePath();
 c.lineJoin='round';
 c.lineWidth=5.4;c.strokeStyle='#ffffff';c.stroke();
 c.shadowBlur=0;c.shadowOffsetY=0;
 c.fillStyle='#12151c';c.fill();
 c.restore();
}

// Compact top-left step badge modeled after Douyin teaching reference
function badge(num,stageLabel,subTitle,dotIdx=-1,dotTotal=0){
 c.save();
 const x=24,y=18,r=27;
 c.font='700 22px '+font;const wSub=c.measureText(subTitle).width;
 c.font='600 13px '+font;const wCat=c.measureText(stageLabel).width;
 const pillW=Math.max(150,Math.max(wSub,wCat+26)+78),pillH=54;
 c.shadowColor='rgba(0,0,0,0.42)';c.shadowBlur=14;c.shadowOffsetY=4;
 rect(x+14,y,pillW,pillH,'rgba(16,20,28,0.88)',27);
 c.shadowBlur=0;c.shadowOffsetY=0;
 strokeRect(x+14,y,pillW,pillH,'rgba(255,255,255,0.16)',1.4,27);
 // Orange step circle
 const g=c.createLinearGradient(x,y,x+r*2,y+r*2);
 g.addColorStop(0,'#ff7f45');g.addColorStop(1,orange);
 c.fillStyle=g;c.beginPath();c.arc(x+r,y+r,r,0,Math.PI*2);c.fill();
 c.strokeStyle='rgba(255,255,255,0.88)';c.lineWidth=2.5;c.stroke();
 if(num.includes('/')){
  const [a,b]=num.split('/');
  text(a,x+r,y+r-6,20,white,800,'center');
  text('/'+b,x+r,y+r+12,11,'rgba(255,255,255,0.86)',700,'center');
 }else{
  text(num,x+r,y+r+0.5,17,white,800,'center');
 }
 const tx=x+r*2+13;
 text(stageLabel,tx,y+15,13,'#ffbd88',700,'left',pillW-66);
 text(subTitle,tx,y+36,21,white,700,'left',pillW-66);
 if(dotTotal>0){
  const dy=y+49;
  for(let j=0;j<dotTotal;j++){
   const active=j===dotIdx;
   rect(tx+j*12,dy-2,active?10:4,3.5,active?sun:'rgba(255,255,255,0.28)',2);
  }
 }
 c.restore();
}

// Single-stream circular presenter portrait (smooth morph from/to fullscreen, corner glide)
const CORNERS={
 TR:{cx:1154,cy:134,r:94},
 BR:{cx:1154,cy:544,r:94},
 BL:{cx:114,cy:548,r:86}
};
const pipCorner={
 prep_mouth:'BR',prep_screens:'BR',prep_5min:'TR',prep_process:'TR',prep_stumble:'TR',prep_retake:'TR',
 rc_send:'TR',rc_prompt:'BR',rc_done:'TR',rc_srt:'BL',rc_reply:'TR',rc_hl:'TR',
 mus_brief:'TR',mus_refuse:'TR',mus_switch:'TR',mus_got:'TR',songs:'BL',choice:'BL',
 prompt:'TR',hits:'TR',multi:'BL',team:'TR',ready:'TR',full:'BL',rules:'BR',library:'TR'
};

function drawPersonFull(){
 img(v,0,0,1280,720,0,[0,0,1920,1080]);
}

function drawPersonCircle(cx,cy,r,morphP=1){
 // morphP=0 -> fullscreen 1280x720; morphP=1 -> circular portrait at (cx,cy,r)
 if(morphP<=0.005){drawPersonFull();return}
 const px=lerp(640,cx,morphP),py=lerp(360,cy,morphP);
 const rad=lerp(760,r,morphP);
 // Source crop smoothly tightens onto face (square 900x900 centered on speaker, minimal headroom)
 const sx=lerp(0,510,morphP),sy=lerp(0,30,morphP),sw=lerp(1920,900,morphP),sh=lerp(1080,900,morphP);
 const dw=lerp(1280,r*2,morphP),dh=lerp(720,r*2,morphP);
 c.save();
 if(morphP>0.15){
  c.shadowColor=`rgba(0,0,0,${(0.45*morphP).toFixed(2)})`;
  c.shadowBlur=26*morphP;c.shadowOffsetY=8*morphP;
  c.fillStyle='#10141c';
  c.beginPath();c.arc(px,py,rad,0,Math.PI*2);c.fill();
  c.shadowBlur=0;c.shadowOffsetY=0;
 }
 c.beginPath();c.arc(px,py,rad,0,Math.PI*2);c.clip();
 c.drawImage(v,sx,sy,sw,sh,px-dw/2,py-dh/2,dw,dh);
 c.restore();
 if(morphP>0.15){
  c.save();
  c.strokeStyle=`rgba(255,250,242,${(0.88*morphP).toFixed(2)})`;
  c.lineWidth=3.5;
  c.beginPath();c.arc(px,py,rad-1.2,0,Math.PI*2);c.stroke();
  c.restore();
 }
}

// Waveform bar helper (for beat & hits overlays)
function beatBar(series,x,y,w,h,u,markers=[]){
 c.save();
 c.shadowColor='rgba(0,0,0,0.45)';c.shadowBlur=18;
 rect(x,y,w,h,'rgba(14,18,26,0.88)',14);
 c.shadowBlur=0;
 strokeRect(x,y,w,h,'rgba(255,255,255,0.16)',1.5,14);
 const at=u*series.length,s=(w-28)/(series.length+2);
 series.forEach((p,k)=>{
  const hh=4+p*(h-22)*0.0082;
  rect(x+14+s*(k+1),y+(h-hh)*0.5,Math.max(1.5,s*0.58),hh,k<=at?orange:'rgba(255,255,255,0.28)',1.5);
 });
 for(const m of markers){
  const mx=x+14+m*(w-28);
  rect(mx-1,y+8,2,h-16,'rgba(255,218,96,0.42)');
  dot(mx,y+h-12,m<=u?5.2:3.8,m<=u?sun:'rgba(255,218,96,0.55)');
 }
 rect(x+14+u*(w-28)-1.5,y+6,3,h-12,white,1.5);
 c.restore();
}

// Captions (identical 246 calibrated subs, crisp yellow keyword highlight, bottom safe zone)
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
const students=['GPT 6.3 Astra','GPT 6.3 Astra','Gemini Neon','Gemini Neon','Claude Opus','Claude Opus'];
const mob=new Map(),assets=new Map(),paths=new Map();

// Resolve frame keys for every global frame 0..11382
function keys(frame){
 if(frame<1009)return ['intro',frame];
 if(frame>=9640&&frame<10082)return ['pair',frame-9640+96];
 const f=frame-1009-(frame>=10082?442:0),t=f/25;
 const r=rows.findLast(row=>row[0]<=f),[a,k,name,ref,i,b]=r,local=(f-a)/25;
 const refAt=(z,time,offset=0,rateOverride=null,maxCap=null)=>{
  if(z.startsWith('sub'))return z;
  const [hz,n]=bank[z];
  const cap=maxCap===null?n-1:Math.min(n-1,maxCap);
  const idx=clamp(Math.floor(offset+time*(rateOverride||hz)+1e-4),0,cap);
  return z+'/'+idx;
 };
 let names=[];
 if(k==='prep_mouth')names=[refAt('prep_rec',local,15,15,50)];
 else if(k==='prep_screens')names=[refAt('prep_bin',local,38,28,88)];
 else if(k==='prep_5min')names=[refAt('prep_rec',local,46,15,76)];
 else if(k==='prep_process')names=[refAt('prep_rec',local,72,15,112)];
 else if(k==='prep_stumble')names=[refAt('prep_retake',local,0,15,36)];
 else if(k==='prep_retake')names=[refAt('prep_retake',local,34,15,82)];
 else if(k==='rc_send')names=[refAt('rc_type',local,0,8,28)];
 else if(k==='rc_prompt')names=[refAt('rc_prompt',local,0,0.6,7)];
 else if(k==='rc_reply')names=[refAt('rc_reply',local,10,11,36)];
 else if(k==='rc_hl')names=[refAt('rc_hl',local,0,4,28)]; // Strictly <=28 to exclude hover path tooltip at 34..42
 else if(k==='mus_brief')names=[refAt('mus_brief',local,0,0.5,5)];
 else if(k==='mus_refuse')names=[refAt('mus_refuse',local,8,2.5,20)]; // Strictly zoomed section 8..20
 else if(k==='mus_switch')names=[refAt('mus_switch',local,6,8.5,24)];
 else if(k==='mus_got')names=[refAt('mus_got',local,2,4.5,10)];
 else if(k==='compare')names=['sub1','sub5'];
 else if(k==='reel')names=['intro/'+(318+f-a)];
 else if(k==='beat')names=['intro/'+(f-a)];
 else if(k==='hits')names=['prompt/0'];
 else if(k==='recap')names=(t<337.76?['v0/18','v2/20','v3/38','v1/95','v4/65','v5/72']:['v7/80','v8/60','v9/60','v10/60','v11/45']);
 else if(k==='full')names=['make/0','v7/72'];
 else if(k==='library')names=['v3/95','v8/72','v2/52'];
 else if(ref)names=[refAt(ref,local)];
 return ['tutorial',f,r,names];
}

function pathsFor(frame){
 if(mob.has(frame))return mob.get(frame);
 const [k,f,r,names]=keys(frame);
 const refs=k==='intro'?['intro/'+f]:k==='pair'?['pair/'+pairView.info(f).ref]:names;
 const q=refs.map(name=>{
  if(!paths.has(name)){
   const p=name.startsWith('pair/')?'五处改稿/原片取帧/'+name.slice(5)+'.jpg'
    :name.startsWith('sub')?'../粗剪与选样/字幕样张/'+S[+name[3]]+'.jpg'
    :name.startsWith('intro/')?'整片工程/取帧/'+name+'.jpg'
    :'整片工程/取帧02/'+name+'.jpg';
   paths.set(name,p);
  }
  return paths.get(name);
 });
 mob.set(frame,q);return q;
}

function warm(f,count=23){
 const pending=[];
 for(let n=f;n<Math.min(11383,f+count);n++){
  for(const path of pathsFor(n)){
   let item=assets.get(path);
   if(!item){
    const im=new Image();im.src=path;item={im,loaded:false};
    item.p=im.decode().then(()=>{item.loaded=true},()=>{item.error=path});
    assets.set(path,item);
   }
   item.last=n;if(!item.loaded)pending.push(item.p);
  }
 }
 if(assets.size>84)for(let [p,i] of assets)if(i.last<f-6||i.last>f+68)assets.delete(p);
 return Promise.all(pending);
}
function ready(f){return pathsFor(f).every(path=>{let item=assets.get(path);if(item?.error)throw Error(item.error);return item?.loaded})}
function wantsVideo(frame){
 if(frame<1009||frame>=9640&&frame<10082)return false;
 const [,,r]=keys(frame);return r[1]==='person'||Boolean(pipCorner[r[1]]);
}

const beatView=document.createElement('canvas');
beatView.width=1920;beatView.height=1080;
const beatCtx=beatView.getContext('2d',{alpha:false});

function drawTilesGrid(vlist,x,y,w,h,sel,labels){
 const cols=vlist.length<=3?vlist.length:3,lines=Math.ceil(vlist.length/cols);
 const gap=16,tw=(w-gap*(cols-1))/cols,th=(h-gap*(lines-1))/lines;
 vlist.forEach((im,j)=>{
  const px=x+(j%cols)*(tw+gap),py=y+Math.floor(j/cols)*(th+gap);
  c.save();
  if(sel>=0&&sel!==j)c.globalAlpha=0.55;
  rect(px-3,py-3,tw+6,th+6,sel===j?orange:'rgba(255,255,255,0.18)',10);
  img(im,px,py,tw,th,8);
  if(labels){
   rect(px,py+th-40,tw,40,'rgba(10,13,20,0.86)',0);
   text(labels[j],px+14,py+th-20,20,sel===j?sun:white,650);
  }
  c.restore();
 });
}

function tutorial(f,r,ims){
 const [a,k,title,id,i,b]=r,t=f/25,l=(f-a)/25,u=(f-a)/(b-a),im=ims[0];
 rect(0,0,1280,720,darkBg);

 if(k==='person'){drawPersonFull();return}
 if(k==='rail'){
  const [start,end]=rails.span(i);
  rails.render(start+(end-start)*Math.min(1,u*1.025));
  img(rails.cam,0,0,1280,720);
  return;
 }

 // ---- 0. 准备素材 (00:40.36 - 00:54.84) ----
 if(k==='prep_mouth'){
  const zIn=ease(l,0,0.42);
  const m=cam(im,lerp(0.50,0.36,zIn),lerp(0.50,0.29,zIn),lerp(1.06,1.36,zIn));
  hiBox(m,0.052,0.120,0.292,0.062,ease(l,0.28,0.62),orange,'rgba(241,85,32,0.18)','frame');
  hiTag(m,0.052,0.214,'片头口播原片 · 口播.MOV',orange,'left');
  const pMove=ease(l,0.15,0.72);
  const [px,py]=m.pt(lerp(0.46,0.19,pMove),lerp(0.36,0.155,pMove));
  pointer(px,py,l>0.72&&l<1.12?(l-0.72)/0.4:0);
  badge('准备','准备素材','片头口播原片',0,4);
 }else if(k==='prep_screens'){
  const zIn=ease(l,0,0.34);
  const m=cam(im,lerp(0.36,0.38,zIn),lerp(0.29,0.35,zIn),lerp(1.36,1.28,zIn));
  hiBox(m,0.052,0.184,0.292,0.312,ease(l,0.12,0.45),orangeHi,'rgba(255,156,34,0.16)','frame');
  hiTag(m,0.052,0.525,'5 条操作录屏素材',orangeHi,'left');
  const pGlide=ease(l,0.08,1.25);
  const [px,py]=m.pt(0.22,lerp(0.22,0.44,pGlide));
  pointer(px,py,0);
  badge('准备','准备素材','多段操作录屏',1,4);
 }else if(k==='prep_5min'){
  const zIn=ease(l,0,0.40);
  const m=cam(im,lerp(0.38,0.46,zIn),lerp(0.35,0.68,zIn),lerp(1.28,1.35,zIn));
  // Highlight 00:04:48:24 duration & full 5-min timeline strip
  hiBox(m,0.383,0.517,0.044,0.025,ease(l,0.18,0.48),sun,'rgba(255,218,96,0.28)','frame');
  hiBox(m,0.083,0.762,0.822,0.068,ease(l,0.22,0.62),orange,'rgba(241,85,32,0.20)','frame');
  hiTag(m,0.49,0.728,'口播原片总长 04:48（约 5 分钟）',orange,'center');
  const pMove=ease(l,0.12,0.58);
  const [px,py]=m.pt(lerp(0.28,0.405,pMove),lerp(0.58,0.532,pMove));
  pointer(px,py,l>0.58&&l<0.96?(l-0.58)/0.38:0);
  badge('准备','原始素材','一共五分钟 · 时间线',2,4);
 }else if(k==='prep_process'){
  const zOut=ease(l,0,0.42);
  const m=cam(im,lerp(0.46,0.50,zOut),lerp(0.68,0.48,zOut),lerp(1.35,1.12,zOut));
  hiBox(m,0.352,0.062,0.425,0.428,ease(l,0.15,0.45),'rgba(255,255,255,0.65)','rgba(255,255,255,0.04)','frame');
  hiTag(m,0.356,0.462,'实拍录制过程',green,'left');
  badge('准备','原始素材','实际录制过程',2,4);
 }else if(k==='prep_stumble'){
  const zIn=ease(l,0,0.36);
  const m=cam(im,lerp(0.50,0.54,zIn),lerp(0.48,0.58,zIn),lerp(1.12,1.26,zIn));
  // Highlight waveform pauses/stumbles along the middle of the timeline
  hiBox(m,0.43,0.764,0.26,0.066,ease(l,0.2,0.55),sun,'rgba(255,218,96,0.22)','frame');
  hiTag(m,0.56,0.725,'中途卡顿 / 停顿气口',sun,'center');
  const pMove=ease(l,0.15,1.1);
  const [px,py]=m.pt(lerp(0.45,0.62,pMove),0.79);
  pointer(px,py,0);
  badge('准备','原始素材','中途卡顿与重来',3,4);
 }else if(k==='prep_retake'){
  const zIn=ease(l,0,0.35);
  const m=cam(im,lerp(0.54,0.53,zIn),lerp(0.58,0.59,zIn),lerp(1.26,1.24,zIn));
  hiBox(m,0.58,0.764,0.24,0.066,ease(l,0.18,0.52),green,'rgba(58,214,125,0.20)','frame');
  hiTag(m,0.70,0.725,'重新录制 · 直到满意',green,'center');
  const [px,py]=m.pt(lerp(0.62,0.69,ease(l,0.1,1.6)),0.79);
  pointer(px,py,l>0.4&&l<0.78?(l-0.4)/0.38:0);
  badge('准备','原始素材','重新录制到满意',3,4);

 // ---- 1. 01 粗剪 ----
 }else if(k==='rc_send'){
  const zIn=ease(l,0,0.55);
  const m=cam(im,lerp(0.50,0.515,zIn),lerp(0.52,0.18,zIn),lerp(1.08,1.85,zIn));
  badge('01/07','粗剪与字幕','发送粗剪指令',0,4);
 }else if(k==='rc_prompt'){
  const zIn=ease(l,0,0.35);
  const m=cam(im,0.515,lerp(0.18,0.155,zIn),lerp(1.85,2.55,zIn));
  // Timed progressive highlights locked directly to lines in rc_prompt/4.jpg
  const segs=[
   [20.76,0.415,0.061,0.165,0.015,'告诉 AI 素材路径与口播脚本'],
   [23.12,0.580,0.061,0.055,0.015,'自动粗剪，只留最后一遍'],
   [24.60,0.466,0.075,0.072,0.015,'Whisper 产出 SRT 字幕'],
   [29.32,0.415,0.088,0.215,0.016,'同一句话生成 6 种字幕样式挑选']
  ];
  const activeIdx=t<23.12?0:t<24.60?1:t<29.32?2:3;
  segs.forEach(([st,x,y,w,h],j)=>{
   if(t<st)return;
   const isCur=j===activeIdx;
   hiBox(m,x,y,w,h,ease(t,st,st+0.22),isCur?orange:'rgba(241,85,32,0.45)',isCur?'rgba(255,156,34,0.30)':'rgba(255,156,34,0.12)','line');
   if(j===1&&t>=23.12)hiBox(m,0.415,0.075,0.052,0.015,ease(t,23.12,23.34),isCur?orange:'rgba(241,85,32,0.45)',isCur?'rgba(255,156,34,0.30)':'rgba(255,156,34,0.12)','line');
   if(j===3&&t>=29.32)hiBox(m,0.556,0.075,0.078,0.015,ease(t,29.32,29.55),orange,'rgba(255,156,34,0.30)','line');
  });
  const cur=segs[activeIdx];
  const [px,py]=m.pt(cur[1]+cur[3]*0.65,cur[2]+cur[4]+0.008);
  pointer(px,py,0);
  hiTag(m,0.415,0.128,cur[5],orange,'left');
  badge('01/07','粗剪与字幕','粗剪提示词',1,4);
 }else if(k==='rc_done'){
  const pan=ease(t,37.0,37.48);
  const m=cam(im,0.46,lerp(0.32,0.46,pan),lerp(1.75,1.82,pan));
  if(t<37.08){
   hiBox(m,0.352,0.168,0.178,0.020,ease(t,34.4,34.8),orange,'rgba(255,156,34,0.28)','line');
   hiTag(m,0.538,0.178,'保留最后一遍 · 40.36 秒',orange,'left');
   const [px,py]=m.pt(0.472,0.184);
   pointer(px,py,t>34.7&&t<35.1?(t-34.7)/0.4:0);
  }else{
   hiBox(m,0.352,0.566,0.168,0.020,ease(t,37.08,37.45),sun,'rgba(255,218,96,0.30)','line');
   hiTag(m,0.530,0.576,'AI 推荐 02 黄字重音',orange,'left');
   const [px,py]=m.pt(0.412,0.580);
   pointer(px,py,t>37.4&&t<37.8?(t-37.4)/0.4:0);
  }
  badge('01/07','粗剪与字幕','查看粗剪结果',2,4);
 }else if(k==='rc_srt'){
  const zIn=ease(l,0,0.34);
  const m=cam(im,lerp(0.56,0.62,zIn),lerp(0.40,0.34,zIn),lerp(1.35,1.62,zIn));
  hiBox(m,0.515,0.095,0.145,0.280,ease(l,0.18,0.55),orange,'rgba(255,156,34,0.16)','frame');
  const [px,py]=m.pt(0.605,lerp(0.14,0.29,ease(l,0.2,1.6)));
  pointer(px,py,0);
  badge('01/07','粗剪与字幕','核对字幕 SRT',3,4);
 }else if(k==='rc_prev'){
  cam(im,0.5,0.5,1.02);
  badge('01/07','粗剪与字幕','预览粗剪视频',3,4);

 // ---- 2. 02 字幕 ----
 }else if(k==='sample'){
  // Full-bleed dark focus on high-res subtitle sample card (no double face PiP)
  rect(0,0,1280,720,'#0c0f15');
  img(im,96,44,1088,612,12);
  strokeRect(96,44,1088,612,i===1?orange:'rgba(255,255,255,0.16)',i===1?3.5:1.5,12);
  // Subtle style chip in top-right (above image top edge)
  const tagTxt=fmt(i+1)+' '+cardNames[i]+(i===1?' · 推荐':'');
  c.font='700 20px '+font;const tw=c.measureText(tagTxt).width+32;
  rect(1184-tw,22,tw,40,i===1?orange:'rgba(20,24,34,0.90)',20);
  text(tagTxt,1184-tw/2,42,19,white,700,'center');
  // Outlined cursor gently pointing to the subtitle line on entry
  const pIn=ease(l,0.08,0.42);
  pointer(lerp(820,760,pIn),lerp(565,535,pIn),l>0.38&&l<0.74?(l-0.38)/0.36:0);
  badge('02/07','字幕样式',cardNames[i],i,6);
 }else if(k==='compare'){
  rect(0,0,1280,720,'#0c0f15');
  const picked=t>=66.36;
  drawTilesGrid(ims,56,128,1168,360,picked?0:-1,['02 黄字重音'+(picked?'  ✓ 最终选用':''),'06 手写批注']);
  if(picked){
   const pMove=ease(t,66.36,66.75);
   pointer(lerp(720,380,pMove),lerp(420,340,pMove),t>66.75&&t<67.15?(t-66.75)/0.4:0);
  }
  badge('02/07','字幕对比',picked?'选用 02 黄字重音':'02 与 06 对比',picked?1:0,2);
 }else if(k==='rc_reply'){
  const zIn=ease(l,0,0.34);
  const m=cam(im,lerp(0.42,0.31,zIn),lerp(0.76,0.85,zIn),lerp(1.45,2.08,zIn));
  hiBox(m,0.165,0.892,0.140,0.032,ease(l,0.15,0.48),orange,'rgba(255,156,34,0.26)','frame');
  const pMove=ease(l,0.2,1.1);
  const [px,py]=m.pt(lerp(0.24,0.445,pMove),lerp(0.905,0.935,pMove));
  pointer(px,py,l>1.15&&l<1.55?(l-1.15)/0.4:0);
  badge('02/07','字幕样式','回复确认 02',1,2);

 // ---- 2.5 录屏与片头 ----
 }else if(k==='rc_hl'){
  // Strictly uses frames 0..28 (zero hover tooltip with local user path!)
  const zIn=ease(l,0,0.45);
  const m=cam(im,lerp(0.40,0.30,zIn),lerp(0.68,0.72,zIn),lerp(1.35,1.82,zIn));
  const hlP=ease(l,1.2,1.75);
  if(hlP>0){
   hiBox(m,0.165,0.716,0.130,0.044,hlP,orange,'rgba(255,184,50,0.32)','frame');
   hiTag(m,0.305,0.738,'录屏只需高亮关键操作位',orange,'left');
   const [px,py]=m.pt(lerp(0.36,0.215,ease(l,1.1,1.7)),lerp(0.78,0.742,ease(l,1.1,1.7)));
   pointer(px,py,l>1.8&&l<2.2?(l-1.8)/0.4:0);
  }
  badge('精剪','剪辑策略','录屏局部高亮',0,2);
 }else if(k==='reel'){
  archivePlayer.paint(c,318+f-a,im,false);
  badge('精剪','剪辑策略','片头精剪示例',1,2);

 // ---- 3. 03 配乐 ----
 }else if(k==='beat'){
  // Full-bleed live intro + floating dark glass beat bar (Douyin 26:15 style)
  beatCtx.setTransform(1.5,0,0,1.5,0,0);
  archivePlayer.paint(beatCtx,f-a,im,false);
  img(beatView,0,0,1280,720);
  const at=(f-a)/25;
  beatBar(traceAudio.slice(0,178),76,518,1128,84,at/7.12,hits.filter((h,j)=>h<7.12&&j%2===0).map(h=>h/7.12));
  badge('03/07','寻找配乐','动作踩在鼓点上',0,4);
 }else if(k==='mus_brief'){
  const pan=ease(t,107.6,108.15);
  const m=cam(im,0.485,lerp(0.14,0.49,pan),lerp(1.88,1.82,pan));
  if(t<107.8){
   hiBox(m,0.352,0.045,0.185,0.072,ease(l,0.35,0.85),orange,'rgba(255,156,34,0.22)','frame');
   hiTag(m,0.548,0.080,'NCS · Pixabay · Unminus 三个曲库',orange,'left');
   const [px,py]=m.pt(0.41,lerp(0.058,0.108,ease(l,0.5,2.4)));
   pointer(px,py,0);
  }else{
   hiBox(m,0.352,0.498,0.288,0.098,ease(t,107.9,108.35),green,'rgba(58,214,125,0.20)','frame');
   hiTag(m,0.495,0.466,'免费可商用 · 优先重鼓点',green,'center');
   const [px,py]=m.pt(0.422,0.545);
   pointer(px,py,t>108.4&&t<108.8?(t-108.4)/0.4:0);
  }
  badge('03/07','寻找配乐','三个商用曲库',1,4);
 }else if(k==='mus_refuse'){
  const m=cam(im,0.51,0.53,1.16);
  hiBox(m,0.382,0.374,0.390,0.125,ease(l,0.25,0.65),orange,'rgba(241,85,32,0.18)','frame');
  hiBox(m,0.382,0.688,0.340,0.062,ease(l,1.8,2.2),orange,'rgba(241,85,32,0.22)','frame');
  hiTag(m,0.382,0.342,'即便可商用，GPT 仍拒绝代下载',orange,'left');
  const [px,py]=m.pt(0.47,lerp(0.42,0.71,ease(l,1.5,2.3)));
  pointer(px,py,0);
  badge('03/07','寻找配乐','GPT 拒绝下载',2,4);
 }else if(k==='mus_switch'){
  const m=cam(im,0.49,0.79,1.86);
  hiBox(m,0.435,0.722,0.125,0.025,ease(l,0.15,0.48),orange,'rgba(255,156,34,0.30)','frame');
  hiBox(m,0.525,0.922,0.088,0.028,ease(l,0.55,0.90),green,'rgba(58,214,125,0.28)','frame');
  hiTag(m,0.568,0.734,'切换为 Claude Opus 5.5',orange,'left');
  const [px,py]=m.pt(0.495,0.738);
  pointer(px,py,l>0.48&&l<0.88?(l-0.48)/0.4:0);
  badge('03/07','寻找配乐','切换 Claude 下载',2,4);
 }else if(k==='mus_got'){
  const m=cam(im,0.49,0.41,1.76);
  hiBox(m,0.352,0.295,0.288,0.205,ease(l,0.15,0.50),green,'rgba(58,214,125,0.16)','frame');
  hiTag(m,0.495,0.264,'下载完成 · 纯伴奏 320 kbps',green,'center');
  badge('03/07','寻找配乐','曲目下载完成',3,4);
 }else if(k==='songs'){
  // Full-bleed real Music Preview web app (Douyin 10:15 style!)
  const m=cam(im,0.5,0.5,1.0);
  const n=i===10?1:i;
  const rowY=0.206+n*0.0772;
  const isPick=n===1;
  hiBox(m,0.570,rowY,0.405,0.072,1,isPick?sun:orangeHi,isPick?'rgba(255,218,96,0.16)':'rgba(255,131,71,0.10)','frame');
  if(isPick){
   hiTag(m,0.562,rowY+0.036,i===10?'✓ 最终选定 · 130 BPM':'★ 鼓点重 · 备选',sun,'right');
  }
  const [px,py]=m.pt(0.645,rowY+0.042);
  pointer(px,py,l<0.42?l/0.42:0);
  badge('03/07','配乐试听',t<134.28?'十首候选曲目':i===10?'选定 Hide Your Heart':fmt(n+1)+' '+title,n,10);
 }else if(k==='choice'){
  const m=cam(im,0.56,0.24,1.92);
  hiBox(m,0.545,0.195,0.132,0.034,ease(l,0.15,0.5),orange,'rgba(255,156,34,0.28)','frame');
  hiTag(m,0.542,0.162,'选定曲目，开头跳过 16s',orange,'left');
  const [px,py]=m.pt(0.612,0.214);
  pointer(px,py,l>0.48&&l<0.86?(l-0.48)/0.38:0);
  badge('03/07','寻找配乐','确定曲目与 16 秒起点',3,4);

 // ---- 4. 04 精剪 ----
 }else if(k==='prompt'){
  if(i===0){
   // Full-bleed zoomed Orca prompt bubble (Douyin 05:10 style!)
   const pan=ease(t,202.5,203.2);
   const m=cam(im,0.542,lerp(0.695,0.742,pan),2.55);
   // Exact normalized boxes measured from grid_prompt.jpg
   const pLines=[
    [185.40,0.445,0.665,0.136,0.015,'40 秒口播，从零找风格'],
    [191.16,0.582,0.665,0.095,0.015,'六种差别大、冒险有创意的风格'],
    [195.32,0.409,0.682,0.088,0.015,'不要常规模板'],
    [196.60,0.498,0.682,0.175,0.015,'列出名字、画面和录屏处理'],
    [202.88,0.409,0.727,0.266,0.015,'直接做成能动的小样，做同一段 14 秒'],
    [210.12,0.409,0.744,0.125,0.015,'真实口播画面与真实台词']
   ];
   const cur=pLines.findLast(x=>t>=x[0])||pLines[0];
   hiBox(m,cur[1],cur[2],cur[3],cur[4],ease(t,cur[0],cur[0]+0.22),orange,'rgba(255,156,34,0.34)','line');
   hiTag(m,0.408,0.606,cur[5],orange,'left');
   const [px,py]=m.pt(cur[1]+cur[3]*0.55,cur[2]+cur[4]+0.008);
   pointer(px,py,0);
   badge('04/07','精剪包装','精剪提示词',0,4);
  }else{
   const m=cam(im,0.542,0.798,2.62);
   const isRemotion=t>=226.96;
   if(!isRemotion){
    hiBox(m,0.422,0.786,0.068,0.015,ease(l,0.12,0.45),orange,'rgba(255,156,34,0.34)','line');
    hiTag(m,0.408,0.762,'全程不做渲染 · 实时预览',orange,'left');
    const [px,py]=m.pt(0.456,0.804);pointer(px,py,0);
   }else{
    hiBox(m,0.409,0.812,0.108,0.015,ease(t,226.96,227.3),orange,'rgba(255,156,34,0.34)','line');
    hiTag(m,0.408,0.762,'按需使用 Remotion Skill',orange,'left');
    const [px,py]=m.pt(0.465,0.830);pointer(px,py,0);
   }
   badge('04/07','精剪包装','实时小样与 Remotion',2,4);
  }
 }else if(k==='hits'){
  // Darkened real prompt background + sleek floating beat-measurement panel (Douyin 26:15 style)
  cam(im,0.542,0.742,2.2);
  rect(0,0,1280,720,'rgba(12,16,24,0.82)');
  const marks=hits.filter(h=>h<4.24);
  const beat=marks.filter(h=>h<=l).at(-1);
  rect(72,138,874,400,'rgba(18,22,32,0.94)',18);
  strokeRect(72,138,874,400,'rgba(255,255,255,0.14)',1.5,18);
  text('Hide Your Heart · 波形鼓点检测',104,186,26,white,700);
  text('130 BPM  ·  从 00:16.00 对齐',104,222,18,'#ffbd88',600);
  beatBar(traceAudio.slice(0,106),104,256,810,180,Math.min(1,l/4.22),marks.map(h=>h/4.24));
  text(beat?'当前踩点  '+beat.toFixed(3)+' s':'正在检测重拍…',104,486,24,sun,700);
  badge('04/07','精剪包装','从波形量鼓点',1,4);
 }else if(k==='multi'){
  const m=cam(im,0.5,0.5,1.0);
  if(i===0){
   if(t>=222.24){
    hiBox(m,0.036,0.118,0.135,0.056,ease(t,222.24,222.6),sun,'rgba(255,218,96,0.22)','frame');
    const [px,py]=m.pt(0.11,0.168);pointer(px,py,0);
   }else{
    hiBox(m,0.735,0.095,0.242,0.755,ease(l,0.3,0.75),orange,'rgba(241,85,32,0.12)','frame');
    const [px,py]=m.pt(0.84,lerp(0.18,0.68,ease(l,0.4,3.2)));pointer(px,py,0);
   }
   badge('04/07','精剪包装','六个小样同页预览',1,4);
  }else{
   badge('05/07','第二轮试映','五款实拍风小样',0,5);
  }
 }else if(k==='team'){
  // Real Orca prompt zoomed on paragraph 4 (pushed up so bottom glass cards never overlap!)
  const m=cam(im,0.542,0.885,2.55);
  hiBox(m,0.409,0.812,0.270,0.052,ease(l,0.15,0.5),orange,'rgba(255,156,34,0.20)','frame');
  const cards=[
   ['01 · 02','GPT 6.3 Astra','极高',234.80,false],
   ['03 · 04','Gemini Neon','Extra High',236.72,true],
   ['05 · 06','Claude Code','Opus 5.5 高',239.08,true]
  ];
  const showAg=t>=243.24;
  cards.forEach(([idxStr,model,lvl,when,isAg],j)=>{
   if(t<when)return;
   const pIn=ease(t,when,when+0.26);
   const cx=72+j*310,cy=470+14*(1-pIn),cw=292,ch=116;
   c.save();c.globalAlpha=pIn;
   c.shadowColor='rgba(0,0,0,0.45)';c.shadowBlur=18;c.shadowOffsetY=6;
   rect(cx,cy,cw,ch,'rgba(16,20,28,0.92)',14);
   c.shadowBlur=0;c.shadowOffsetY=0;
   strokeRect(cx,cy,cw,ch,showAg&&isAg?orange:'rgba(255,255,255,0.18)',showAg&&isAg?2.5:1.5,14);
   rect(cx+16,cy+14,66,24,orange,6);
   text(idxStr,cx+49,cy+26,13,white,700,'center');
   if(showAg&&isAg){
    rect(cx+cw-114,cy+14,98,24,'rgba(255,218,96,0.18)',6);
    text('Antigravity',cx+cw-65,cy+26,13,sun,700,'center');
   }
   text(model,cx+16,cy+64,23,white,700);
   text(lvl,cx+16,cy+94,16,'#b8c0cc',600);
   c.restore();
  });
  const [px,py]=m.pt(lerp(0.45,0.61,ease(t,235,245)),0.838);
  pointer(px,py,0);
  badge('04/07','精剪包装','三模型并行分工',3,4);
 }else if(k==='ready'){
  const m=cam(im,0.48,0.47,1.68);
  hiBox(m,0.352,0.398,0.288,0.180,ease(l,0.2,0.6),green,'rgba(58,214,125,0.14)','frame');
  hiTag(m,0.352,0.368,'6 款动态小样全部就绪',green,'left');
  badge('04/07','精剪包装','小样生成完成',3,4);

 // ---- 5. 05 选样 ----
 }else if(k==='demo'){
  // Full-bleed real preview web app (Douyin 18:20 / 22:09 style!)
  const m=cam(im,0.5,0.5,1.0);
  const isR1=i<7,seq=i===6?2:(isR1?i:i-7),total=isR1?6:5;
  // Click pointer on corresponding sidebar thumbnail at entry
  const thumbY=isR1?0.16+seq*0.128:0.17+seq*0.145;
  if(l<0.95){
   const [px,py]=m.pt(0.84,thumbY);
   pointer(px,py,l<0.45?l/0.45:0);
  }
  const stageTxt=i===6?'回看 03 · 像素风':(isR1?'第一轮试映':'第二轮试映');
  badge('05/07',stageTxt,fmt(seq+1)+' '+title,seq,total);
  // Subtle author chip in top-right when Round 1
  if(isR1){
   const au=i===6?'Gemini Neon':students[i];
   c.font='600 17px '+font;const aw=c.measureText(au).width+28;
   rect(1254-aw,22,aw,34,'rgba(16,20,28,0.86)',17);
   strokeRect(1254-aw,22,aw,34,'rgba(255,255,255,0.18)',1.2,17);
   text(au,1254-aw/2,39,16,'#e4e7ed',650,'center');
  }
 }else if(k==='recap'){
  rect(0,0,1280,720,'#0c0f15');
  const isR2=t>=337.76,pick01=t>=339.65;
  const labels=isR2?['01 字里有戏'+(pick01?'  ✓':''),'02 银幕首映','03 逆光特写','04 剪辑台现场','05 撕掉念稿']
   :['01 撕纸放映社','02 剪辑闯关记','03 墨破长卷','04 水银折叠场','05 深夜劫持台','06 光影巨字'];
  drawTilesGrid(ims,68,94,1144,492,pick01?0:-1,labels);
  badge('05/07','两轮对比',isR2?'第二轮 · 克制实拍':'第一轮 · 高创意风格',isR2?1:0,2);
 }else if(k==='full'){
  const m=cam(im,0.57,0.72,1.98);
  hiBox(m,0.612,0.788,0.088,0.036,ease(l,0.2,0.55),orange,'rgba(255,156,34,0.28)','frame');
  hiTag(m,0.610,0.754,'定选 01《字里有戏》剪全稿',orange,'left');
  // Mini preview of 01 字里有戏 cleanly docked top-left below badge
  if(ims[1]){
   c.save();c.shadowColor='rgba(0,0,0,0.5)';c.shadowBlur=18;
   rect(28,104,312,178,orange,12);
   img(ims[1],32,108,304,170,9);
   c.restore();
  }
  const [px,py]=m.pt(0.656,0.808);
  pointer(px,py,l>0.5&&l<0.88?(l-0.5)/0.38:0);
  badge('05/07','定版全稿','选定 01 字里有戏',1,2);

 // ---- 7. 07 完成 + 复盘 ----
 }else if(k==='rules'){
  // Full-bleed native 1600x900 dark code editor AGENTS.md (zero left sidebar clipping!)
  const m=cam(im,0.50,0.50,1.0);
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
  // Sleek dark-mode Inspiration Library window (generous caption clearance)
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

 // ---- Floating Circular Presenter Portrait with smooth morph & corner glide ----
 const cornerKey=pipCorner[k];
 if(cornerKey){
  const pos=rows.indexOf(r);
  const prevKind=rows[pos-1]?.[1],nextKind=rows[pos+1]?.[1];
  let morph=1;
  if(prevKind==='person')morph=ease(l,0,0.34);
  else if(nextKind==='person')morph=ease((b-f)/25,0,0.34);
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

function paint(f){
 const [part,j,r]=keys(f),imgs=pathsFor(f).map(p=>assets.get(p).im);
 c.setTransform(1.5,0,0,1.5,0,0);
 c.save();
 if(part==='intro')archivePlayer.paint(c,j,imgs[0]);
 else if(part==='pair')pairView.draw(j,imgs[0]);
 else{tutorial(j,r,imgs);captions(f)}
 c.restore();
 stage.dataset.frame=f;stage.dataset.scene=r?.[1]||part;
}
window.movie={warm,ready,paint,keys,wantsVideo};
})();
