(() => {
'use strict';
const $=id=>document.getElementById(id), v=$('film'), a=$('mix'), stage=$('stage'), g=stage.getContext('2d',{alpha:false}), bar=$('seek'), wave=$('track'), wc=wave.getContext('2d');
const fps=25, count=370, end=count/fps, last=count-1;
const keyWords=[[0,'开场提问'],[130,'像在念稿'],[220,'普通原片'],[281,'大片感']];
const keyFrames=[[33,'这种感觉'],[166,'念稿'],[275,'普通原片'],[308,'双手张开']];
const versions=[1,2,3,4,5],pad=n=>String(n).padStart(2,'0'),stamp=f=>(f/fps).toFixed(2).padStart(5,'0'),clamp=f=>Math.max(0,Math.min(last,Math.round(f)));
const getHash=()=>Number(location.hash.slice(1));
const icon=(id,n)=>$(id).querySelector('use').setAttribute('href','#'+n);
const by=n=>[2,3].includes(n)?'Claude Opus 5.5 High':'Gemini Neon XHigh';
const canvas=(w,h)=>{let el=document.createElement('canvas');el.width=w;el.height=h;return el};
let selected=versions.includes(getHash())?getHash():1,frame=-1,requested=0,ended=false,compare=false,loop=false,queue=false,scrub=false,resume=false;
let posterState=0;
let mounted=false,epoch=0,running=false,busy=false,bad=false,raf=0,vfc=0,hold=false,videoReady=false;
const message=s=>{$('notice').textContent=s;$('notice').hidden=!s};
function fail(s){bad=true;stop();message(s)}
window.addEventListener('error',e=>{if(e.message)fail('画面未能加载，请检查本地工程文件')});

// The source stays intact. The mask is independent tracking data from each source frame.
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
 mc.putImageData(alpha,0,0);
 hc.clearRect(0,0,1920,1080);
 hc.drawImage(mat,400,200);
 hc.globalCompositeOperation='source-in';
 hc.drawImage(video,0,0,1920,1080);
 hc.globalCompositeOperation='source-over';
 maskFrame=mediaFrame;
 return human;
}
function shot(c,video,{cx=640,top=62,height=720,cut=false,filter='none'}={}){
 const scale=height/820;
 c.save();
 if(filter!=='none')c.filter=filter;
 c.drawImage(cut?person(video):video,cx-865*scale,top-260*scale,1920*scale,1080*scale);
 c.restore();
}
const H=Object.freeze({person,shot,voice:window.voice});
const subtitles=window.speech.map(([f,s,key])=>{
 const i=s.indexOf(key);
 const glyphs=Array.from(s,(ch,k)=>{
   const emph=k>=i&&k<i+key.length, size=emph?49:40;
   return {ch,size,emph,w:size*(/[？、，！]/.test(ch)?.68:1)+1.5};
 });
 let left=(1280-glyphs.reduce((n,p)=>n+p.w,0))/2;
 for(const p of glyphs){p.cx=left+p.w/2;left+=p.w}
 return {f,glyphs};
});
let typeLayer,printedTitle,printedCue,titleStrip,cueStrip,printedRatio;
function lettering(c,f,n){
 const cue=subtitles.filter(x=>x.f<=f).at(-1),ratio=stage.width/1280;
 if(!titleStrip||printedRatio!==ratio){
  printedRatio=ratio;printedTitle=printedCue=null;
  typeLayer=canvas(1280*ratio,720*ratio);titleStrip=canvas(304*ratio,88*ratio);cueStrip=canvas(840*ratio,96*ratio);
 }
 // Cache the static lettering. Only the actor and the surroundings change between cues.
 if(printedTitle!==n||printedCue!==cue){
   const layer=typeLayer,l=layer.getContext('2d'); l.setTransform(ratio,0,0,ratio,0,0);l.clearRect(0,0,1280,720);
   writeTitles(l,cue.glyphs,n);
   for(const [strip,x,y] of [[titleStrip,0,0],[cueStrip,224,616]]){
     const ctx=strip.getContext('2d');ctx.globalCompositeOperation='copy';
     ctx.drawImage(layer,x*ratio,y*ratio,strip.width,strip.height,0,0,strip.width,strip.height);
   }
   printedTitle=n;printedCue=cue;
 }
 c.drawImage(titleStrip,0,0,304,88);c.drawImage(cueStrip,224,616,840,96);
}
function writeTitles(c,glyphs,n){
 c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 for(let pass=0;pass<3;pass++)for(const p of glyphs){
  c.font='800 '+p.size+'px "Lantinghei SC","PingFang SC",sans-serif';
  if(pass<2){c.strokeStyle='#16130f';c.lineWidth=pass?6:7;c.strokeText(p.ch,p.cx,664+(pass?0:1.5))}
  else{c.fillStyle=p.emph?'#ffda29':'#fff';c.fillText(p.ch,p.cx,664)}
 }
 c.font='600 24px "PingFang SC",sans-serif';c.textAlign='left';
 const title=films[n].name;
 const w=Math.ceil(c.measureText(title).width)+91;
 c.beginPath();c.roundRect(24,22,w,45,6);c.fillStyle='rgba(13,13,14,.82)';c.fill();
 c.fillStyle='#fffaf1';c.fillText(title,98,44);
 c.font='bold 21px Menlo,monospace';c.fillStyle='#ffd084';c.fillText(pad(n),38,45);
 c.fillStyle='rgba(255,255,255,.35)';c.fillRect(78,34,1.4,20);c.restore();
}
function paint(c,n,f,caption=true){
 mediaFrame=f;
 c.save();c.fillStyle='#0e0e0e';c.fillRect(0,0,1280,720);
 try{films[n].draw(c,v,f/fps,window.hits,H)}finally{c.restore()}
 if(caption)lettering(c,f,n);
}
function timeline(f){
 $('now').textContent=stamp(f);
 if(!scrub)bar.value=f;
 bar.setAttribute('aria-valuetext',stamp(f)+' 秒');
 const {width:w,height:h}=wave,x=f*w/count;
 wc.clearRect(0,0,w,h);
 const step=7;
 for(let i=0;i<w;i+=step){
   let level=0;
   for(let j=Math.floor(i/w*envelope.length);j<Math.ceil((i+step)/w*envelope.length);j++)level=Math.max(level,envelope[j]||0);
   const mag=Math.round(h*(.06+.63*level/100));
   wc.fillStyle=i<x?'#ffd084':'#716f6e';wc.fillRect(i,(h-mag)/2+3,3.8,mag);
 }
 for(const beat of hits){wc.fillStyle=beat*fps<=f?'#ffe2ad':'#949089';wc.fillRect(Math.round(beat/end*w),0,1.5,beat>11.72&&beat<13.35?4:8)}
 wc.fillStyle='#fff8e4';wc.fillRect(Math.min(x,w-3),2,3,h-3)
}
function draw(f,force=false){
 if(!mounted||v.seeking||v.readyState<2||bad)return;
 f=clamp(f);if(frame===f&&!force)return;
 paint(g,selected,f);
 frame=f;stage.dataset.frame=f;stage.dataset.version=selected;
 timeline(ended?count:f);message('');
}
function cueButtons(){
 const head=document.querySelector('#moments .kicker b');
 const heading=compare?'跳到关键帧':'跳到关键句';
 if(head.textContent===heading&&$('jump').childElementCount)return;
 head.textContent=heading;
 $('jump').replaceChildren();
 for(const [f,label] of (compare?keyFrames:keyWords)){
  const btn=document.createElement('button');
  btn.innerHTML='<time>'+stamp(f)+'</time>'+label;
  btn.onclick=()=>jump(f,!compare);$('jump').append(btn)
 }
}
function details(){
 cueButtons();
 const F=films[selected];
 $('index').textContent=pad(selected);$('name').textContent=F.name;$('line').textContent=F.line;$('later').textContent=F.later;$('by').textContent=by(selected);
 for(const btn of $('choices').children){
  const active=Number(btn.dataset.version)===selected;
  btn.setAttribute('aria-current',String(active));
  if(active&&$('choices').scrollWidth>$('choices').clientWidth)
    $('choices').scrollLeft=btn.offsetLeft-$('choices').offsetLeft-12;
 }
 $('mode').textContent=compare?'切换时保留进度':queue?'正在顺序播放':'点击从头播放';
}
function controls(){
 document.body.classList.toggle('playing',running);
 icon('toggle',running?'pause':ended?'replay':'play');$('toggle').setAttribute('aria-label',running?'暂停':ended?'重播':'播放');
 icon('volume',a.muted?'mute':'sound');$('volume').setAttribute('aria-label',a.muted?'开启声音':'静音');
 $('loop').setAttribute('aria-pressed',String(loop));$('compareBtn').setAttribute('aria-pressed',String(compare));
 $('all').setAttribute('aria-pressed',String(queue));$('all').querySelector('span').textContent=queue?'停止连播':'连播五版';
}
function stop(){
 epoch++;running=false;hold=false;videoReady=false;
 if(vfc&&v.cancelVideoFrameCallback)v.cancelVideoFrameCallback(vfc);
 cancelAnimationFrame(raf);vfc=0;raf=0;
 v.pause();a.pause();if(v.playbackRate!==a.playbackRate)v.playbackRate=a.playbackRate;controls()
}
function finish(){
 stop();ended=true;draw(last);timeline(count);controls();
 if(loop){jump(0,true);return}
 if(queue&&selected<5){choose(selected+1,true);return}
 if(queue){queue=false;details();controls()}
}
function onVideoFrame(_,meta){
 if(!running)return;
 if(meta.mediaTime>=end){v.pause();return}
 draw(Math.floor(meta.mediaTime*fps+.0001));
 vfc=v.requestVideoFrameCallback(onVideoFrame);
}
function tick(){
 if(!running)return;
 if(!v.seeking&&v.readyState>=2){
   if(a.currentTime>=end||v.currentTime>end+.15){finish();return}
   if(!v.requestVideoFrameCallback)draw(Math.floor(v.currentTime*fps+.0001));
   const delta=a.currentTime-v.currentTime;
   // Audio is the master. A seek on a slow audio decoder just makes that decoder start over.
   if(videoReady&&!a.seeking&&v.currentTime<end-.04){
     if(!hold&&delta<-.042){hold=true;v.pause()}
     if(hold&&delta>=-.004){
       hold=false;const token=epoch;
       v.play().catch(()=>{if(token===epoch)stop()});
     }
     if(!hold&&delta>.075&&v.playbackRate===a.playbackRate)v.playbackRate=a.playbackRate*1.08;
     else if(delta<.015&&v.playbackRate!==a.playbackRate)v.playbackRate=a.playbackRate;
   }
 }
 raf=requestAnimationFrame(tick)
}
function start(){
 if(!mounted||bad||running)return;
 if(ended){jump(0,true);return}
 const token=++epoch;
 running=true;controls();
 if(!a.seeking&&!v.seeking&&Math.abs(a.currentTime-v.currentTime)>.018)a.currentTime=v.currentTime;
 if(v.requestVideoFrameCallback)vfc=v.requestVideoFrameCallback(onVideoFrame);
 const audio=a.play(),picture=v.play();
 picture.then(()=>{if(token===epoch)videoReady=true},()=>{});
 raf=requestAnimationFrame(tick);
 Promise.all([picture,audio]).catch(err=>{if(token===epoch){stop();if(err.name!=='AbortError')message('点一下画面，开始有声播放')}})
}
function toggle(){
 if(running){stop();draw(Math.floor(v.currentTime*fps+.0001))}
 else start()
}
function jump(f,play=false){
 if(!mounted||bad)return;
 stop();ended=f>=count;requested=clamp(f);
 const time=requested/fps+(requested ? .002 : 0);
 timeline(ended?count:requested);
 v.currentTime=time;a.currentTime=time;
 if(!v.seeking)draw(requested,true);
 if(play)start();else controls();
}
function choose(n,automatic=false){
 if(!mounted||!versions.includes(n))return;
 if(!automatic)queue=false;
 selected=n;details();
 if(compare&&!automatic){draw(frame,true);controls()}
 else jump(0,true)
}
function build(){
 for(const n of versions){
   const btn=document.createElement('button');btn.dataset.version=n;btn.className='option';
   btn.innerHTML='<canvas width="320" height="180" aria-hidden="true"></canvas><span class="label"><small></small><strong></strong></span><span class="pip" aria-hidden="true"><i></i><i></i><i></i></span>';
   btn.querySelector('small').textContent=pad(n)+' · '+([2,3].includes(n)?'Claude':'Neon');
   btn.querySelector('strong').textContent=films[n].name;
   btn.onclick=()=>choose(n);$('choices').append(btn);
 }
 details();controls();
}
function mount(){
 if(mounted||bad||busy||v.readyState<2||a.readyState<1||v.seeking)return;
 busy=true;
 try{
   // Use a single decoded frame for all five live thumbnails. Start the feature back on frame zero.
   if(posterState===0){
     posterState=1;
     v.currentTime=1.322;
     return;
   }
   if(posterState===2){
     const ratio=stage.clientWidth>1280?1.5:stage.clientWidth<=1080?.875:1;
     stage.width=1280*ratio;stage.height=720*ratio;g.scale(ratio,ratio);
     mounted=true;draw(0,true);
     return;
   }

   const temp=canvas(1280,720),c=temp.getContext('2d',{alpha:false});
   for(const n of versions){
     paint(c,n,33,false);
     const thumb=$('choices').children[n-1].querySelector('canvas').getContext('2d');
     thumb.imageSmoothingQuality='high';thumb.drawImage(temp,0,0,320,180);
   }
   posterState=2;v.currentTime=0;
 }finally{busy=false}
}
$('picture').onclick=$('toggle').onclick=toggle;
$('prev').onclick=()=>jump((v.seeking?requested:frame)-1);
$('nextFrame').onclick=()=>jump((v.seeking?requested:frame)+1);
$('compareBtn').onclick=()=>{compare=!compare;if(compare){queue=false;stop()}details();controls()};
$('all').onclick=()=>{if(queue){queue=false;stop();details()}else{queue=true;compare=false;loop=false;choose(1,true)}controls()};
$('loop').onclick=()=>{loop=!loop;if(loop)queue=false;details();controls()};
$('volume').onclick=()=>{a.muted=!a.muted;controls()};
$('rate').onclick=()=>{
 const speeds=[1,1.25,1.5,.5,.75],speed=speeds[(speeds.indexOf(a.playbackRate)+1)%speeds.length];
 v.playbackRate=a.playbackRate=speed;$('rate').textContent=speed+'×'
};
$('full').onclick=async()=>{
 const el=$('deck');
 if(document.fullscreenElement)return document.exitFullscreen();
 if(el.requestFullscreen)try{await el.requestFullscreen();return}catch{}
 el.classList.toggle('max')
};
bar.oninput=()=>{if(!scrub){resume=running;scrub=true}jump(Number(bar.value))};
bar.onchange=bar.onblur=bar.onpointercancel=()=>{if(scrub){scrub=false;if(resume&&!ended)start()}};
v.onseeked=()=>{if(!mounted)return mount();draw(requested,true)};
v.onloadeddata=v.oncanplay=a.onloadedmetadata=a.oncanplay=mount;
v.onerror=a.onerror=()=>fail('无法加载口播或配乐，请把试映文件夹保留在原目录。');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop()});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
 const k=e.key.toLowerCase();
 if(e.repeat&&!k.startsWith('arrow'))return;
 if(k===' '||(k==='enter'&&e.target===stage))toggle();
 else if(k==='arrowleft'||k==='arrowright')jump((v.seeking?requested:frame)+(k==='arrowleft'?-1:1)*(e.shiftKey?fps:1));
 else if(versions.includes(Number(k)))choose(Number(k));
 else if(k==='l')$('loop').click();else if(k==='m')$('volume').click();else if(k==='f')$('full').click();
 else if(k==='escape')$('deck').classList.remove('max');else return;
 e.preventDefault()
});
new ResizeObserver(()=>{wave.width=Math.max(1,wave.clientWidth*2);wave.height=78;timeline(ended?count:Math.max(0,frame))}).observe($('wave'));
window.addEventListener('hashchange',()=>{if(versions.includes(getHash()))choose(getHash())});
build();if(v.error||a.error)v.onerror();else mount();
})();
