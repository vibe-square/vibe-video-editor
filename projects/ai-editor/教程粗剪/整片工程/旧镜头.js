// 复用第三版的抠像、原录屏索引和历次分镜。每次同步比较只取一次原片帧。
(()=>{
'use strict';
const fps=25,canvas=(w,h)=>{let el=document.createElement('canvas');el.width=w;el.height=h;return el};
let revised=false;
const human=canvas(1920,1080), hc=human.getContext('2d'), mat=canvas(900,880), mc=mat.getContext('2d');
const alpha=mc.createImageData(900,880), rgba=new Uint32Array(alpha.data.buffer);
let mediaFrame=-1,maskFrame=-1;
function person(video){
 if(maskFrame===mediaFrame)return human;
 const data=atob(silhouettes[mediaFrame]);
 let j=0;
 for(let i=0;i<data.length;){
   const opacity=data.charCodeAt(i++), color=(opacity<<24)>>>0;
   if(opacity===0||opacity===255){
     const length=data.charCodeAt(i++)+(data.charCodeAt(i++)<<8);
     rgba.fill(color,j,j+length);j+=length;
   }else rgba[j++]=color;
 }
 if(j!==rgba.length)throw Error('人物轮廓不完整');
 // The raw matte loses the opaque center of the hoodie during hand motion.
 if(revised&&mediaFrame>=749&&mediaFrame<=752){
   for(let y=455;y<667;y++)rgba.fill(0xff000000,y*900+238,y*900+655);
 }
 mc.putImageData(alpha,0,0);
 hc.clearRect(400,200,900,880);
 hc.drawImage(mat,400,200);
 hc.globalCompositeOperation='source-in';
 hc.drawImage(video,400,200,900,880,400,200,900,880);
 hc.globalCompositeOperation='source-over';
 maskFrame=mediaFrame;
 return human;
}
function shot(c,video,{cx=640,top=62,height=720,cut=false,filter='none'}={}){
 const scale=height/820;
 c.save();
 if(filter!=='none')c.filter=filter;
 if(cut)c.drawImage(person(video),400,200,900,880,cx-465*scale,top-60*scale,900*scale,880*scale);
 else c.drawImage(video,cx-865*scale,top-260*scale,1920*scale,1080*scale);
 c.restore();
}

const sources=new Map(), images=[];
for(const name of new Set(Object.values(screenMap))){
 const img=new Image();img.src='../粗剪与选样/01字里有戏/工程/录屏/'+name+'.png';
 sources.set(name,img);images.push(img.decode());
}
const H=Object.freeze({person,shot,voice:window.voice,...introArt,
 cinema(c,vid,t,x,y,h,k){window.shotCinema(c,vid,H,t,x,y,h,k)},
 exitReview(c,vid,t){featureDesk(c,vid,t,{...H,exitOnly:true})},
 screen(key,t){
 if(key==='after')return introArt.proof(t);
 const [i,j]={before:[370,427],typing:[506,609],result:[678,783]}[key];
 return sources.get(screenMap[Math.max(i,Math.min(j,Math.floor(t*fps+.001)))]);
}});
// The video and mix keep running. Archived shots use the clean source pixels
// and mask at the old time. The original scene functions animate them live.
const negatives=new Map();
for(let i=0;i<historyCuts.length;i++){
 const [start,key,source]=historyCuts[i],stop=historyCuts[i+1]?.[0]??454;
 if(['rip','cross'].includes(key))continue;
 for(let n=source;n<source+stop-start;n++){
  if(negatives.has(n))continue;
  const img=new Image();img.src='../粗剪与选样/01字里有戏/工程/第三版/底片/'+n+'.jpg';
  negatives.set(n,img);images.push(img.decode());
 }
}
const archive={past(c,key,n){
 const original=mediaFrame;
 const t=n/fps,src=negatives.get(n);
 mediaFrame=n;
 c.save();
 try{
   switch(key){
    case 'castle':styles[3].draw(c,src,t,hits);break;
    case 'hero':case 'desk':films[1].draw(c,src,t,hits,H);break;
    case 'light':retakeReveal(c,src,t,H);break;
    case 'check':nextScene(c,src,t,hits,null);break;
    case 'review':featureDesk(c,src,t,H);break;
    case 'cross':case 'rip':{
      H.studio(c);
      if(key==='cross'){
        const im=window.earlierPaper(t);
        c.drawImage(im.canvas,0,0,im.w,im.h,156,23,968,580);
      }else{
        const im=H.proof(17.12+(t-6.44)/1.03);
        c.drawImage(im,67,-12,1146,694);
      }
      break;
    }
    default:throw Error(key);
   }
 }finally{c.restore();mediaFrame=original}
}};


const original=canvas(1920,1080),raw=original.getContext('2d',{alpha:false});
const variants=[0,1].map(()=>canvas(1024,576));
function sides(i,f,img){
  raw.drawImage(img,0,0,1920,1080);
  const t=f/25;mediaFrame=f;
  if(f>=749&&f<=752)maskFrame=-1;
  for(let j=0;j<2;j++){
    revised=!!j;
    if(j&&f>=749&&f<=752)maskFrame=-1;
    const c=variants[j].getContext('2d',{alpha:false});
    c.save();c.scale(.8,.8);c.fillStyle='#0e0e0e';c.fillRect(0,0,1280,720);
    try{
      switch(i){
        case 0:(j?films[1]:redCross).draw(c,original,t,hits,H);break;
        case 1:(j?retakeFilm:featureDesk)(c,original,t,H);break;
        case 2:(j?retakeSlate:featureAuthor)(c,original,t,H);break;
        case 3:if(j)retakeReveal(c,original,t,H);else films[1].draw(c,original,t,hits,H);break;
        case 4:if(j)cutHistory(c,f,archive);else featureAuthor(c,original,t,H);break;
      }
    }finally{c.restore()}
  }
  return variants;
}
const stage=document.getElementById('screen');
const subtitles=window.speech.map(([f,s,key])=>{
 const emphases=key.split('|').map(word=>[s.indexOf(word),word.length]);
 const glyphs=Array.from(s,(ch,k)=>{
   const emph=emphases.some(([i,len])=>i>=0&&k>=i&&k<i+len), size=emph?49:40;
   return {ch,size,emph,w:size*(/[？、，！]/.test(ch)?.68:1)+1.5};
 });
 let left=(1280-glyphs.reduce((n,p)=>n+p.w,0))/2;
 for(const p of glyphs){p.cx=left+p.w/2;left+=p.w}
 return {f,s,glyphs};
});

const cueStrip=canvas(1260,144),label=cueStrip.getContext('2d');
let printedCue;
function lettering(c,f){
 const cue=f>=1007?null:subtitles.filter(x=>x.f<=f).at(-1);
 const pulse=(cue?.f===540)?(f<570?1:f<593?2:3):0;
 if(printedCue!==cue||pulse!==lettering.pulse){
  lettering.pulse=pulse;
  printedCue=cue;
  stage.dataset.caption=cue?.s||'';

  label.setTransform(1.5,0,0,1.5,-336,-924);
  label.clearRect(224,616,840,96);
  if(cue)writeTitles(label,pulse?cue.glyphs.map((glyph,i)=>({...glyph,emph:glyph.emph && i>=4*pulse-3 && i<=4*pulse-1})):cue.glyphs);

 }
 if(cue)c.drawImage(cueStrip,224,616,840,96)
}
function writeTitles(c,glyphs){
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 for(let pass=0;pass<3;pass++)for(const p of glyphs){
  c.font='800 '+p.size+'px "Lantinghei SC","PingFang SC",sans-serif';
  if(pass<2){c.strokeStyle='#16130f';c.lineWidth=pass?6:7;c.strokeText(p.ch,p.cx,664+(pass?0:1.5))}
  else{c.fillStyle=p.emph?'#ffda29':'#fff';c.fillText(p.ch,p.cx,664)}
 }
 c.restore()
}
// Warm the font cache before playback, independent of which scene is opened.
function prepareFonts(){
 label.save();
 label.font='800 138px "PingFang SC", "Heiti SC", sans-serif';
 label.transform(1,-.022,.014,1,0,0);
 label.globalCompositeOperation='screen';label.fillText('玄学',5,116);
 label.globalCompositeOperation='source-over';label.fillStyle=label.createLinearGradient(0,0,150,0);label.fillText('玄学',0,116);
 label.restore();
 label.save();
 label.font="700 54px 'PingFang SC', sans-serif";
 label.fillText('V1 V2',0,62);
 for(const {glyphs} of subtitles){
   for(const size of [40,49]){
     label.font='800 '+size+'px "Lantinghei SC","PingFang SC",sans-serif';
     label.fillText(glyphs.filter(g=>g.size===size).map(g=>g.ch).join(''),0,84);
   }
 }
 label.restore();label.clearRect(0,0,1260,144);
}
function paint(c,f,v,showWords=true){
 revised=true;maskFrame=-1;
 mediaFrame=f;
 c.save();c.fillStyle='#0e0e0e';c.fillRect(0,0,1280,720);
 const t=f/fps;
 try{
  if(f>=408&&f<454)cutHistory(c,f,archive);
  else if(f>=318&&f<370)retakeReveal(c,v,t,H);
  else if(f>=678&&f<784)retakeFilm(c,v,t,H);
  else if(f>=946)retakeSlate(c,v,t,H);
  else if(f<370)films[1].draw(c,v,t,hits,H);
  else if(f>=506&&f<784)featureDesk(c,v,t,H);
  else featureAuthor(c,v,t,H);
 }finally{c.restore()}
 if(showWords)lettering(c,f);
}

prepareFonts();
window.archivePlayer={ready:Promise.all(images),sides,paint};
})();
(()=>{
'use strict';
const $=id=>document.getElementById(id),view=$('screen'),c=view.getContext('2d',{alpha:false}),a=$('sound'),bar=$('seek'),dlg=$('proofs'),chap=$('chapters');
const head=96,tail=538,end=610,F=25,first=i=>head+changes[i][5],last=i=>i<4?first(i+1):tail;
const amber='#ffce84',ivory='#fff8ec',quiet='#aeb6bf',sans='"PingFang SC","Hiragino Sans GB",sans-serif';
let cover=true,frame=0,group=-1,until=tail,back=head,loop=false,running=false,raf=0,epoch=0,ready=false,drag=false,resume=false,key='',pair;
function info(f){
 if(f<head||f>=tail){const src=f<head?8535+f:8631+f-tail;return {i:-1,src,ref:'t'+src}}
 const i=changes.findLastIndex((_,i)=>first(i)<=f),src=Math.min(changes[i][4],changes[i][3]+f-first(i));
 return {i,src,ref:'f'+src}
}
function label(s,x,y,size,color=ivory,weight=600,align='left',family=sans){
 c.font=weight+' '+size+'px '+family;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);
}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
const paper=document.createElement('canvas');paper.width=1920;paper.height=1080;
function backdrop(){
 const g=paper.getContext('2d'),grad=g.createLinearGradient(0,0,1920,890);
 grad.addColorStop(0,'#16212a');grad.addColorStop(.39,'#0e1218');grad.addColorStop(.67,'#101216');grad.addColorStop(1,'#291e16');
 g.fillStyle=grad;g.fillRect(0,0,1920,1080);
 let seed=17;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 for(let n=0;n<85000;n++){g.fillStyle=n%2?'#fff1':'#0002';g.fillRect(rnd()*1920,rnd()*1080,1,1)}
}
backdrop();
function sub(text,bright,y=634){
 c.save();c.textAlign='center';c.lineJoin='round';c.textBaseline='middle';
 const h=text.indexOf(bright),arr=Array.from(text,(t,k)=>{
 const hot=!!bright&&h>=0&&k>=h&&k<h+bright.length;
 const font='800 '+(hot?49:41)+'px '+sans;c.font=font;
 return {t,hot,font,w:c.measureText(t).width+1.5}
 });
 let x=640-arr.reduce((n,t)=>n+t.w,0)*.5;
 for(const l of arr){x+=l.w*.5;c.font=l.font;c.lineWidth=6;c.strokeStyle='#0a0a0b';c.strokeText(l.t,x,y);c.fillStyle=l.hot?'#ffdb51':ivory;c.fillText(l.t,x,y);x+=l.w*.5}
 c.restore();view.dataset.subtitle=text
}
function draw(f,img){
 const {i,src,ref}=info(f);
 c.setTransform(1.5,0,0,1.5,0,0);
 if(i===-1){
  c.drawImage(img,0,0,1280,720);
  const text=f>=tail?lesson[2][2]:lesson[src<lesson[1][0]?0:1][2];
  sub(text,'',657);
 }else{
  const [title,left,right]=changes[i];
  if(key!==ref){pair=archivePlayer.sides(i,src,img);key=ref}
  c.drawImage(paper,0,0,1280,720);
  label('V'+(i+1),31,63,63,amber,'italic 700','left','Georgia,serif');
  rect(128,39,1.2,49,'#ffffff44');
  label(title,154,65,47,ivory,750);
  const u=(f-first(i)+1)/(last(i)-first(i));
  for(let j=0;j<5;j++){
    const x=990+j*54;
    rect(x,64,43,4,'#ffffff32');if(j<=i)rect(x,64,43*(j<i?1:u),4,amber)
  }
  for(let j=0;j<2;j++){
    const x=j?648:24,col=j?amber:quiet;
    rect(x,123,5,35,col);
    label(j?'改后':'改前',x+16,141,34,col,600);
    label(j?right:left,x+105,141,36,ivory,600);
    c.drawImage(pair[j],x,176,608,342);
    c.lineWidth=1;c.strokeStyle=j?'#efc38199':'#cde0ef3d';c.strokeRect(x+.5,176.5,607,341);
  }
  const [,words,accent]=speech.filter(([f])=>f<=src).at(-1);
  sub(words,accent,620);
 }
 view.dataset.source=src;view.dataset.frame=f;
}
window.pairView={draw,info};})();