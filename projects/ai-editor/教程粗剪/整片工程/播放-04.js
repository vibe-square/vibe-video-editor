// 整片 04 分段精准同步播放器：继承已修复首击竞态的 03 播放器逻辑（支持 2× 原声 / 教学与七站配乐 / 10 首独听 / 11 款无报幕先看后评 / 五处改稿重排）
(()=>{
const $=id=>document.getElementById(id),a=$('master'),v=$('tutor'),bar=$('seek'),screen=$('screen');
const {nav,subs,timeline,totalFrames}=edit;
const last=totalFrames-1;
const stamp=f=>String(Math.floor(f/1500)).padStart(2,'0')+':'+String(Math.floor(f/25)%60).padStart(2,'0')+'.'+String((f%25)*4).padStart(2,'0');
const totalStamp=stamp(totalFrames);

function segOf(n){
 let lo=0,hi=timeline.length-1;
 while(lo<=hi){
  const m=(lo+hi)>>1,s=timeline[m];
  if(n<s.g0)hi=m-1;else if(n>=s.g1)lo=m+1;else return s;
 }
 return timeline[timeline.length-1];
}
function isTutor(n){return segOf(n).type==='tutor'}
function tutorPos(n){
 const s=segOf(n);
 if(s.type==='tutor')return Math.max(0,Math.min(9931,s.lf0+(n-s.g0)))/25;
 return Math.max(0,Math.min(9931,s.lf0))/25;
}

let busy=false,running=false,starting=false,loop=false,section=-1,f=0,painted=-1,req=0,tick=0,serial=0,drag=false,resume=false,lo=0,hi=totalFrames,rate=1,archSettled=false;
const archReady=Promise.race([archivePlayer.ready.catch(()=>{}),new Promise(r=>setTimeout(r,1500))]).then(()=>{archSettled=true});
function clock(n){
 f=n;bar.value=n;bar.style.setProperty('--p',n/last*100+'%');
 $('time').textContent=stamp(n)+' / '+totalStamp;
 const i=nav.findLastIndex(row=>row[0]<=n);
 if(i!==section){
  section=i;$('chap').value=i;$('chap').title=nav[i][1];
  document.querySelectorAll('#links button').forEach(b=>b.classList.toggle('at',+b.dataset.idx===(i>=11&&i<=15?11:i===8?7:i)));
 }
 const s=subs.findLast(r=>r[0]<=n);
 $('words').textContent=s&&s[1]>n?s[2].replace('\n',' '):'';
}
function status(s=''){$('notice').textContent=s;$('notice').hidden=!s}
function fail(e){busy=false;pause();status('加载失败，请保留教程粗剪与粗剪与选样两个目录。');console.error(e)}
function paint(n){
 if(n===painted)return true;
 movie.warm(n,60);
 if(!movie.ready(n))return false;
 if(movie.wantsVideo(n)&&(v.seeking||v.readyState<2))return false;
 movie.paint(n);painted=n;clock(n);return true;
}
function controls(){$('play').textContent=running?'Ⅱ':'▶';$('play').ariaLabel=running?'暂停':'播放';$('loop').ariaPressed=String(loop)}
function pause(){running=false;starting=false;cancelAnimationFrame(req);clearTimeout(tick);a.pause();v.pause();controls()}

let lastJump=0;
function video(n){
 const s=segOf(n);
 if(s.type!=='tutor'){
  if(!v.paused)v.pause();
  const target=Math.max(0,Math.min(9931,s.lf0))/25;
  if(!v.seeking&&Math.abs(v.currentTime-target)>.035)v.currentTime=target;
  return;
 }
 if(v.seeking)return;
 const target=Math.max(0,Math.min(9931,s.lf0+(n-s.g0)))/25;
 const dx=target+(a.currentTime-n/25)-v.currentTime;
 if(Math.abs(dx)>.115&&performance.now()-lastJump>500){
  lastJump=performance.now();v.currentTime=target;
 }else{
  const speed=rate*(Math.abs(dx)>.018?Math.max(.90,Math.min(1.10,1+dx*1.75)):1);
  if(Math.abs(v.playbackRate-speed)>.015)v.playbackRate=speed;
 }
 if(v.paused&&!v.ended)v.play().catch(e=>{if(e.name!=='AbortError')fail(e)});
}
function finish(){
 if(!running)return;
 if(loop)goto(lo,true);else{pause();goto(hi-1,false)}
}
function sched(){cancelAnimationFrame(req);clearTimeout(tick);req=requestAnimationFrame(step);tick=setTimeout(step,45)}
function step(){
 if(!running)return;
 cancelAnimationFrame(req);clearTimeout(tick);
 if(a.seeking){sched();return}
 const n=Math.floor(a.currentTime*25+.0001);
 try{
  if(n>=hi||a.ended)return finish();
  video(n);
  if(!paint(n)&&n-painted>2){goto(n,true);return}
  sched();
 }catch(e){fail(e)}
}
function waitUntil(ok){
 const st=performance.now();return new Promise((res,rej)=>{
  function poll(){if(ok())res();else if(performance.now()-st>12000)rej(Error('media timeout'));else setTimeout(poll,16)}
  poll();
 });
}
async function goto(n,run=false){
 n=Math.max(0,Math.min(last,Math.round(n)));
 const my=++serial;pause();busy=true;starting=run;clock(n);
 try{
  const needV=isTutor(n);
  const segT=segOf(n).type;
  const pos=tutorPos(n);
  const readyNow=movie.ready(n)&&!a.seeking&&a.readyState>=2&&Math.abs(a.currentTime-n/25)<=.004&&(!needV||(!v.seeking&&v.readyState>=2&&Math.abs(v.currentTime-pos)<=.009))&&((segT!=='intro'&&segT!=='pair')||archSettled);
  if(!readyNow){
   if(run&&navigator.userActivation?.isActive&&a.paused&&!a.dataset.armed){
    const arm=a.play();a.pause();arm.catch(()=>{});a.dataset.armed='1';
   }
   const prime=movie.warm(n,60);
   if(Math.abs(a.currentTime-n/25)>.004)a.currentTime=n/25;
   if(Math.abs(v.currentTime-pos)>.009)v.currentTime=pos;
   const archWait=(segT==='intro'||segT==='pair')?archReady:Promise.resolve();
   await Promise.all([prime,archWait,waitUntil(()=>my!==serial||(!a.seeking&&a.readyState>=2&&(!needV||(!v.seeking&&v.readyState>=2))))]);
   if(my!==serial)return;
  }else{
   movie.warm(n,60);
  }
  painted=-1;if(!paint(n))throw Error('missing frame '+n);
  status();busy=false;
  if(run){
   running=true;controls();a.playbackRate=rate;v.playbackRate=rate;
   lastJump=performance.now();
   const plays=[a.play()];
   if(needV&&!v.ended)plays.push(v.play());
   await Promise.all(plays);
   if(my!==serial||!running)return;
   a.dataset.armed='1';
   starting=false;
   video(n);sched();
  }
 }catch(e){if(my===serial){starting=false;if(e.name!=='AbortError')fail(e)}}
 finally{if(my===serial&&!running)starting=false}
}
function toggle(){if(running){pause();return}goto(f>=hi-1?lo:f,true)}
function jump(i){
 lo=loop?nav[i][0]:0;hi=loop?nav[i+1]?.[0]||totalFrames:totalFrames;goto(nav[i][0],true);
}
function bounds(){lo=loop?nav[section][0]:0;hi=loop?nav[section+1]?.[0]||totalFrames:totalFrames}
nav.forEach(([s,k],i)=>{
 const opt=document.createElement('option');opt.textContent=stamp(s).slice(0,5)+'　'+k;opt.value=i;$('chap').append(opt);
 if([0,1,2,3,4,5,6,7,9,10,11,16,17].includes(i)){
  const b=document.createElement('button');b.textContent=i===11?'五处改稿':i===0?'第三版片头':k;b.dataset.idx=i;b.onclick=()=>jump(i);$('links').append(b);
 }
});
$('chap').onchange=e=>jump(+e.target.value);$('play').onclick=toggle;screen.onclick=toggle;
$('rate').onchange=e=>{rate=+e.target.value;a.playbackRate=rate;v.playbackRate=rate};
$('loop').onclick=()=>{loop=!loop;bounds();controls()};
$('before').onclick=()=>jump(Math.max(0,section-1));$('after').onclick=()=>jump(Math.min(nav.length-1,section+1));
bar.max=last;
bar.onpointerdown=()=>{drag=true;resume=running;pause()};
bar.oninput=()=>{if(loop){loop=false;bounds();controls()}goto(+bar.value,false)};
function done(){if(drag){drag=false;goto(+bar.value,resume)}}
document.addEventListener('pointerup',done);bar.onpointercancel=done;
$('big').onclick=()=>{
 const d=$('picture');if(document.fullscreenElement)document.exitFullscreen();else if(document.webkitFullscreenElement)document.webkitFullscreenElement();
 else if(d.requestFullscreen)d.requestFullscreen().catch(()=>document.body.classList.toggle('expanded'));
 else if(d.webkitRequestFullscreen)d.webkitRequestFullscreen();else document.body.classList.toggle('expanded');
};
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key===' ')toggle();else if(e.key==='ArrowRight'||e.key==='ArrowLeft')goto(f+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?125:1));
 else if(e.key.toLowerCase()==='f')$('big').click();else if(e.key==='Escape')document.body.classList.remove('expanded');else return;e.preventDefault();
});
a.onended=finish;a.onerror=fail;v.onerror=fail;
a.onpause=()=>{if(running&&!starting&&a.paused&&!a.ended)pause()};
window.preview={goto,pause,jump,segOf,tutorPos,get frame(){return f},get painted(){return painted},get playing(){return running},get busy(){return busy}};
function fromUrl(){
 const param=location.hash.slice(1),vMatch=/^v([1-5])$/i.exec(param);
 const start=vMatch?nav[10+Number(vMatch[1])][0]:param==='tutorial'?1009:Math.round((Number(new URLSearchParams(param).get('t'))||0)*25);
 loop=false;bounds();goto(start);
}
addEventListener('hashchange',fromUrl);
fromUrl();
})();
