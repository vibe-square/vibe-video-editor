(() => {
'use strict';
const $=id=>document.getElementById(id), v=$('film'), a=$('mix'), stage=$('stage'), g=stage.getContext('2d',{alpha:false}), bar=$('seek'), wave=$('track'), wc=wave.getContext('2d');
const fps=25, count=1009, end=count/fps, last=count-1;

const marks=[
 [0,'干巴巴地念稿','字里有戏'],[130,'撕掉稿纸','念稿与撕纸'],[220,'普通原片到大片','手势揭幕'],
 [318,'没那么玄学','棚灯揭幕'],[370,'反复改了十几版','改稿快剪'],[506,'剪气口、加字幕、调节奏','实操'],[610,'审片优化','调整构图'],
 [678,'打开成片','回看结果'],[784,'从平淡到大片','收尾'],[946,'直接开始','结尾']];
const edits=[[408,454]];
let isOld=false, watching=-1;
const stamp=f=>(f/fps).toFixed(2).padStart(5,'0'),clamp=f=>Math.max(0,Math.min(last,Math.round(f)));
const icon=(id,n)=>$(id).querySelector('use').setAttribute('href','#'+n);
const canvas=(w,h)=>{let el=document.createElement('canvas');el.width=w;el.height=h;return el};
let frame=-1,requested=0,ended=false,loop=false,part=-1,scrub=false,resume=false,lock=-1;
let mounted=false,epoch=0,running=false,bad=false,raf=0,vfc=0,hold=false,videoReady=false;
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
 // The raw matte loses the opaque center of the hoodie during hand motion.
 if(mediaFrame>=749&&mediaFrame<=752){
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
 const img=new Image();img.src='工程/录屏/'+name+'.png';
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
  const img=new Image();img.src='工程/第三版/底片/'+n+'.jpg';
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
  $('line').textContent=cue?.s||'';
  label.setTransform(1.5,0,0,1.5,-336,-924);
  label.clearRect(224,616,840,96);
  if(cue)writeTitles(label,pulse?cue.glyphs.map((glyph,i)=>({...glyph,emph:glyph.emph && i>=4*pulse-3 && i<=4*pulse-1})):cue.glyphs);
  selectRow('words',cue?subtitles.indexOf(cue):-1);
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
function paint(c,f){
 mediaFrame=f;
 c.save();c.fillStyle='#0e0e0e';c.fillRect(0,0,1280,720);
 const t=f/fps;
 try{
  if(!isOld&&f>=408&&f<454)cutHistory(c,f,archive);
  else if(f>=318&&f<370)retakeReveal(c,v,t,H);
  else if(f>=678&&f<784)retakeFilm(c,v,t,H);
  else if(f>=946)retakeSlate(c,v,t,H);
  else if(f<370)films[1].draw(c,v,t,hits,H);
  else if(f>=506&&f<784)featureDesk(c,v,t,H);
  else featureAuthor(c,v,t,H);
 }finally{c.restore()}
 lettering(c,f);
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
 paint(g,f);
 frame=f;stage.dataset.frame=f;stage.dataset.version=isOld?2:3;
 const k=marks.findLastIndex(x=>f>=x[0]);
 if(k!==part||frame===0){part=k;selectRow('chapters',k)}
 $('position').textContent=stamp(f);
 timeline(ended?count:f);message('');
}
function cutControl(){
 const name=watching>=0?'回到全稿':'看快剪';
 $('fromCut').querySelector('span').textContent=name;
 $('fromCut').setAttribute('aria-pressed',String(watching>=0));
 $('fromCut').title=watching>=0?'继续正常播放':'从前一句开始，连看快剪和前后衔接';
}
function controls(){
 document.body.classList.toggle('playing',running);
 icon('toggle',running?'pause':ended?'replay':'play');$('toggle').setAttribute('aria-label',running?'暂停':ended?'重播':'播放');
 icon('volume',a.muted?'mute':'sound');$('volume').setAttribute('aria-label',a.muted?'开启声音':'静音');
 $('loop').setAttribute('aria-pressed',String(loop));
}
function stop(){
 epoch++;running=false;hold=false;videoReady=false;
 if(vfc&&v.cancelVideoFrameCallback)v.cancelVideoFrameCallback(vfc);
 cancelAnimationFrame(raf);vfc=0;raf=0;
 v.pause();a.pause();if(v.playbackRate!==a.playbackRate)v.playbackRate=a.playbackRate;controls()
}

function finish(){
 watching=-1;cutControl();
 stop();ended=true;draw(last);timeline(count);controls();
 if(loop)jump(marks[lock][0],true)
}
function offEnd(t){
 if(watching>=0&&t*fps>=506-.001){
   watching=-1;cutControl();jump(505);return true
 }
 if(loop&&lock>=0&&t*fps>=(marks[lock+1]?.[0]??count)-.001){jump(marks[lock][0],true);return true}
 return false;
}
function onVideoFrame(_,meta){
 if(!running)return;
 if(offEnd(meta.mediaTime))return;
 if(meta.mediaTime>=end){v.pause();return}
 draw(Math.floor(meta.mediaTime*fps+.0001));
 vfc=v.requestVideoFrameCallback(onVideoFrame);
}
function tick(){
 if(!running)return;
 if(!v.seeking&&v.readyState>=2){
   if(offEnd(a.currentTime))return;
   if(a.ended||a.currentTime>=end||v.currentTime>end+.15){finish();return}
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
function jump(f,play=false,seq=-1){
 if(!mounted||bad)return;
 watching=seq;cutControl();
 stop();ended=f>=count;requested=clamp(f);if(loop)lock=marks.findLastIndex(x=>requested>=x[0]);
 const time=requested/fps+(requested ? .002 : 0);
 timeline(ended?count:requested);
 v.currentTime=time;a.currentTime=time;
 if(!v.seeking)draw(requested,true);
 if(play)start();else controls();
}
function selectRow(id,i){
 const root=$(id), item=root.children[i];
 const current=root.querySelector('[aria-current=true]');
 if(current===item)return;
 current?.removeAttribute('aria-current');
 if(!item)return;
 item.setAttribute('aria-current','true');
 if(!root.hidden){
  const r=root.getBoundingClientRect(),s=item.getBoundingClientRect();
  if(s.top<r.top||s.bottom>r.bottom)root.scrollTop+=s.top-r.top-r.height*.39;
 }
}
function row(f,label){
 const el=document.createElement('button'),time=document.createElement('time'),s=document.createElement('span');
 time.textContent=stamp(f);s.textContent=label;el.append(time,s);return el;
}
for(const [id,list] of [['chapters',marks],['words',speech]]){
 for(const [f,label] of list){
  const b=row(f,label);
  if(id==='chapters'&&f===370)b.classList.add('updated');
  b.onclick=()=>jump(f,id==='chapters'||running);
  $(id).append(b)
 }
}
function tab(id){
 for(const b of $('tabs').children){$(b.dataset.tab).hidden=b.dataset.tab!==id;b.setAttribute('aria-pressed',b.dataset.tab===id)}
 const active=$(id).querySelector('[aria-current=true]');
 if(active){const root=$(id);root.scrollTop+=active.getBoundingClientRect().top-root.getBoundingClientRect().top-root.clientHeight*.4}
}
for(const b of $('tabs').children)b.onclick=()=>tab(b.dataset.tab);
cutControl();
$('fromCut').onclick=()=>{
 if(watching>=0){watching=-1;cutControl();return}
 loop=false;lock=-1;jump(370,true,0)
};
$('compare').onclick=()=>{
 if(!mounted||bad)return;
 isOld=!isOld;maskFrame=-1;
 $('compare').textContent=isOld?'回到新版':'对比上版';
 $('compare').setAttribute('aria-pressed',String(isOld));
 $('edition').textContent=isOld?'全稿 · 第二版':'全稿 · 第三版';
 if(!v.seeking)draw(Math.max(0,frame),true);
};
$('fromStart').onclick=()=>jump(0,true);
const key='ai-editor/01/full/review-3',edit=$('editor');
let notes=[],noteAt=0;
try{const n=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(n))notes=n.filter(x=>Number.isInteger(x.f)&&typeof x.text==='string')}catch{}
function updateNotes(save=false){
 if(save)try{localStorage.setItem(key,JSON.stringify(notes))}catch{$('status').textContent='仅此窗口有效，请复制保存'}
 $('quantity').textContent=notes.length||'';
 $('remarks').replaceChildren();$('copy').disabled=!notes.length;
 if(!notes.length){const p=document.createElement('p');p.textContent='点「写批注」记录当前画面的修改意见';$('remarks').append(p)}
 for(const n of notes){
  const box=document.createElement('div'),b=row(n.f,n.text),del=document.createElement('button');
  box.className='remark';b.className='jumpNote';b.onclick=()=>jump(n.f);
  del.className='del';del.textContent='×';del.title='删除这一条';
  del.onclick=()=>{notes=notes.filter(x=>x!==n);updateNotes(true)};
  box.append(b,del);$('remarks').append(box)
 }
}
function addNote(){
 if(!mounted||bad)return;
 stop();noteAt=clamp(frame);
 $('at').textContent=stamp(noteAt)+' 秒';$('quote').textContent=$('line').textContent;
 $('noteText').value='';edit.showModal();$('noteText').focus();
}
$('add').onclick=addNote;
$('cancel').onclick=()=>edit.close();
$('noteForm').onsubmit=e=>{
 e.preventDefault();const text=$('noteText').value.trim();if(!text)return;
 notes.push({text,f:noteAt});notes.sort((a,b)=>a.f-b.f);updateNotes(true);edit.close();tab('notes')
};
$('copy').onclick=async()=>{
 const s=notes.map(n=>stamp(n.f)+' 秒  '+n.text).join('\n');
 try{await navigator.clipboard.writeText(s);$('copy').textContent='已复制';setTimeout(()=>$('copy').textContent='复制全部',1400)}
 catch{window.prompt('复制批注',s)}
};
updateNotes();
$('picture').onclick=$('toggle').onclick=toggle;
$('prev').onclick=()=>jump((v.seeking?requested:frame)-1);
$('nextFrame').onclick=()=>jump((v.seeking?requested:frame)+1);
$('loop').onclick=()=>{watching=-1;cutControl();loop=!loop;lock=loop?part:-1;controls()};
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

v.onseeked=()=>{if(mounted)draw(requested,true)};
a.onended=()=>{if(running)finish()};
v.onerror=a.onerror=()=>fail('无法加载口播或配乐，请保留原有文件夹结构。');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop()});
document.addEventListener('keydown',e=>{
 if($('editor').open||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
 const k=e.key.toLowerCase();
 if(e.repeat&&!k.startsWith('arrow'))return;
 if(k===' '||(k==='enter'&&e.target===stage))toggle();
 else if(k==='arrowleft'||k==='arrowright')jump((v.seeking?requested:frame)+(k==='arrowleft'?-1:1)*(e.shiftKey?fps:1));
 else if(k==='n')addNote();else if(k==='b')$('compare').click();
 else if(k==='l')$('loop').click();else if(k==='m')$('volume').click();else if(k==='f')$('full').click();
 else if(k==='escape')$('deck').classList.remove('max');else return;
 e.preventDefault()
});
new ResizeObserver(()=>{wave.width=Math.max(1,wave.clientWidth*2);wave.height=78;timeline(ended?count:Math.max(0,frame))}).observe($('wave'));

function waitFor(el,level,evt){
 if(el.error)return Promise.reject(el.error);
 if(el.readyState>=level)return Promise.resolve();
 return new Promise((ok,no)=>{el.addEventListener(evt,ok,{once:true});el.addEventListener('error',no,{once:true})})
}
function locate(){
 const target=Number(new URLSearchParams(location.hash.slice(1)).get('t'));
 if(Number.isFinite(target))jump(clamp(target*fps))
}
window.addEventListener('hashchange',locate);
Promise.all([...images,waitFor(v,2,'loadeddata'),waitFor(a,1,'loadedmetadata')]).then(()=>{
 if(![window.cutHistory,window.styles[3]?.draw,window.retakeFilm,window.retakeSlate,window.retakeReveal].every(x=>typeof x==='function'))throw Error('三段新版未就绪');
 if(typeof window.featureDesk!=='function'||typeof window.featureAuthor!=='function')throw Error('未载入分镜');
 const ratio=stage.clientWidth>1280?1.5:stage.clientWidth<=1080?.875:1;
 stage.width=1280*ratio;stage.height=720*ratio;g.scale(ratio,ratio);
 prepareFonts();mounted=true;controls();
 if(location.hash.startsWith('#t='))locate();else draw(0,true)
}).catch(error=>{console.error(error);fail('载入失败，请检查口播、录屏和工程文件是否齐全。')});
})();
