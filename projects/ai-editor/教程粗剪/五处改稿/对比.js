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
const cache=new Map();
function load(f){
 const {ref}=info(f);
 if(!cache.has(ref)){
  const img=new Image();img.src='五处改稿/原片取帧/'+ref+'.jpg';
  const item={img,loaded:false,wait:img.decode().then(()=>{item.loaded=true})};cache.set(ref,item)
 }
 return cache.get(ref)
}
function prime(f,n=26){
 const live=new Set(),jobs=[];
 for(let j=f;j<Math.min(end,f+n);j++){live.add(info(j).ref);jobs.push(load(j).wait)}
 if(cache.size>70)for(const k of cache.keys())if(!live.has(k))cache.delete(k);
 return Promise.all(jobs)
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
function update(f){
 const {i}=info(f);frame=f;bar.value=f;
 $('clock').textContent='00:'+String(Math.floor(f/F)).padStart(2,'0');
 bar.setAttribute('aria-valuetext',(f/F).toFixed(2)+' 秒');
 if(group!==i){group=i;Array.from(chap.children).forEach((el,k)=>{el.classList.toggle('on',k===group);el.setAttribute('aria-current',String(k===group))})}
}
function show(f){
 f=Math.max(0,Math.min(end-1,f));update(f);
 const q=load(f);
 if(q.loaded)draw(f,q.img);else q.wait.then(()=>{if(frame===f)draw(f,q.img)}).catch(error);
 if(f%6===0||!running)prime(f).catch(error);
}
function controls(){
 $('play').textContent=running?'Ⅱ':'▶';$('play').setAttribute('aria-label',running?'暂停':'播放');
 $('loop').setAttribute('aria-pressed',String(loop))
}
function stop(){
 epoch++;running=false;cancelAnimationFrame(raf);a.pause();controls()
}
function error(e){
 stop();$('status').hidden=false;$('status').textContent='载入失败，请保留教程和粗剪与选样的目录结构';console.error(e)
}
function complete(){
 if(loop){run(back,until);return}
 const target=until-1;stop();show(target)
}
function tick(){
 if(!running)return;
 const f=Math.floor(a.currentTime*F+.0001);
 if(!a.seeking){
  if(f>=until||a.ended){complete();return}
  if(f!==frame)show(f);
 }
 raf=requestAnimationFrame(tick);
}
function run(f,to,from=f){
 if(!ready)return;
 // Keep one active audio clock when changing chapters in WebKit.
 cover=false;epoch++;cancelAnimationFrame(raf);until=to;back=from;
 const token=epoch;show(f);running=true;controls();
 a.currentTime=f/F;
 const recover=e=>{
  if(token!==epoch)return;
  stop();
  if(e.name!=='AbortError'&&e.name!=='NotAllowedError')error(e)
 };
 if(!a.paused){raf=requestAnimationFrame(tick);return}
 a.play().then(()=>{if(token===epoch)tick()}).catch(recover)
}
function jump(f){
 cover=false;stop();show(f);
 if(loop&&group>=0){back=first(group);until=last(group)}
 else{back=frame<head?0:head;until=frame>=tail||frame<head?end:tail}
}
function toggle(){
 if(!ready)return;
 if(running){stop();return}
 const f=cover?head:frame>=until-1?back:frame;
 run(f,until,back)
}
function choose(i){
 if(!ready)return;
 run(first(i),loop?last(i):tail)
}
const stamps=[[198,198],[769,770],[993,993],[354,361],[419,419]];
changes.forEach(([title],i)=>{
 const btn=document.createElement('button');btn.innerHTML='<em>V'+(i+1)+'</em>'+title;btn.onclick=()=>choose(i);chap.appendChild(btn);
 const card=document.createElement('article');card.id='v'+(i+1);
 card.innerHTML='<b><em>V'+(i+1)+'</em>'+title+'</b><div></div>';
 originals[i].forEach((f,j)=>{
  const el=document.createElement('a');el.href='五处改稿/历史截图/'+f;el.target='_blank';el.rel='noopener';
  el.textContent=(j?'改后':'改前')+'　'+(stamps[i][j]/25).toFixed(2)+' 秒';
  const pic=new Image();pic.src=el.href;pic.alt=title+(j?'改后':'改前');el.append(pic);card.lastChild.append(el);
 });
 $('pairs').append(card)
});
function gallery(){
 stop();if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
$('all').onclick=()=>{loop=false;run(head,tail)};
$('context').onclick=()=>{loop=false;run(0,end)};
$('gallery').onclick=gallery;$('close').onclick=()=>dlg.close();
$('play').onclick=view.onclick=toggle;
$('still').onclick=()=>{
 const k=group<0?(frame<head?0:4):group;
 jump(first(k)+changes[k][6]-changes[k][3])
};
$('loop').onclick=()=>{
 loop=!loop;
 if(loop){
  if(group<0){choose(frame<head?0:4);return}
  back=first(group);until=last(group)
 }else{back=head;until=group<0?end:tail}
 controls()
};
$('mute').onclick=()=>{a.muted=!a.muted;$('mute').setAttribute('aria-pressed',String(a.muted));$('mute').textContent=a.muted?'开声':'静音'};
$('full').onclick=async()=>{const box=$('deck');if(document.fullscreenElement)return document.exitFullscreen();if(box.classList.contains('big'))return box.classList.remove('big');try{await box.requestFullscreen()}catch{box.classList.add('big')}};
bar.oninput=()=>{if(!drag){resume=running;drag=true}jump(+bar.value)};
bar.onchange=bar.onblur=bar.onpointercancel=()=>{if(drag){drag=false;if(resume)toggle()}};
a.onended=()=>{if(running&&a.ended)complete()};a.onerror=error;
a.onpause=()=>{if(running&&a.paused&&!a.ended)stop()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
document.onkeydown=e=>{
 if(!ready||dlg.open||e.metaKey||e.altKey||e.ctrlKey)return;
 const k=e.key.toLowerCase();
 if(k===' ')toggle();else if(k==='arrowright'||k==='arrowleft')jump(frame+(k==='arrowright'?1:-1));
 else if(k==='l')$('loop').click();else if(k==='f')$('full').click();else if(k==='escape')$('deck').classList.remove('big');
 else if(/^[1-5]$/.test(k))choose(+k-1);else return;e.preventDefault()
};
const poster=head+198-130;
Promise.all([archivePlayer.ready,prime(head),prime(poster,3),a.readyState>=1?true:new Promise((yes,no)=>{a.addEventListener('loadedmetadata',yes,{once:true});a.addEventListener('error',no,{once:true})})]).then(()=>{
 ready=true;$('status').hidden=true;show(poster);
 bar.value=head;$('clock').textContent='00:03';bar.setAttribute('aria-valuetext','3.84 秒');
 if(location.hash==='#photos')gallery();
}).catch(error);
window.addEventListener('hashchange',()=>{if(location.hash==='#photos')gallery()});
})();
