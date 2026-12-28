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
for(const name of new Set(Object.values(screenMap).filter(s=>!s.startsWith('typing')))){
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
window.archivePlayer={ready:Promise.all(images),sides};
})();
