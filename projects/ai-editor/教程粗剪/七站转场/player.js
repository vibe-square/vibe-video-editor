import {render,engine,hit,span,end,state,lock,spacing} from './stage.js';
import {chapters} from './plates.js';
const $=id=>document.getElementById(id),canvas=$('film'),container=$('display');
const bar=$('seek'),play=$('play');
let time=0,mode=-1,bounds=[0,end],running=false,repeat=false,prev=0,rate=1,raf=0;
const fmt=t=>'0:'+String(Math.floor(t)).padStart(2,'0')+'.'+Math.floor(t*10+1e-5)%10;
function draw(v){
 time=Math.min(end,Math.max(0,v));render(time);
 const active=state(time).far>.14?-1:Math.round(state(time).at);
 for(let [i,b] of [...$('stops').children].entries()){
  b.classList.toggle('active',i===active);b.classList.toggle('chosen',mode===i)
 }
 bar.value=time;bar.style.setProperty('--done',(100*time/end)+'%');
 $('clock').textContent=fmt(time)+' / '+fmt(end);
 canvas.dataset.time=time.toFixed(3);canvas.dataset.station=active;
 $('route').classList.toggle('chosen',mode<0);
 $('mode').textContent=mode<0?'整条路线':'单段 · '+chapters[mode][0]
}
function fit(){
 const width=container.getBoundingClientRect().width;
 if(width<10)return;
 const w=Math.round(Math.min(2560,Math.max(1360,width*Math.min(devicePixelRatio||1,2))));
 engine.setSize(w,Math.round(w*9/16),false);draw(time)
}
function tick(now){
 if(!running)return;let delta=(now-prev)*.001;prev=now;
 if(delta<0)delta=0;
 let v=time+Math.min(delta,.16)*rate;
 if(v>=bounds[1]){v=bounds[1];if(repeat)v=bounds[0];else pause()}
 draw(v);if(running)raf=requestAnimationFrame(tick)
}
function pause(){running=false;cancelAnimationFrame(raf);play.textContent='▶';play.setAttribute('aria-label','播放')}
function start(){
 pause();if(time>=bounds[1]-.0001||time<bounds[0])draw(bounds[0]);
 running=true;prev=performance.now();play.textContent='Ⅱ';play.setAttribute('aria-label','暂停');
 raf=requestAnimationFrame(tick)
}
function toggle(){if(running)pause();else start()}
function jump(i,run=true){
 pause();mode=i;bounds=i<0?[0,end]:span(i);draw(run?bounds[0]:lock(i)+1.67);if(run)start()
}
chapters.forEach(([s],i)=>{
 const b=document.createElement('button');b.innerHTML='<small>0'+(i+1)+'</small>'+s;b.onclick=()=>jump(i);$('stops').appendChild(b)
});
play.onclick=toggle;$('route').onclick=()=>jump(-1);
$('loop').onclick=()=>{$('loop').setAttribute('aria-pressed',String(repeat=!repeat))};
$('speed').onchange=e=>{rate=+e.target.value};
function fullscreen(){
 const el=$('display');
 if(document.fullscreenElement)document.exitFullscreen();
 else if(document.webkitFullscreenElement)document.webkitExitFullscreen();
 else if(el.requestFullscreen)el.requestFullscreen().catch(()=>document.body.classList.toggle('wide'));
 else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();
 else document.body.classList.toggle('wide')
}
$('full').onclick=fullscreen;
function seek(t){
 pause();if(t<bounds[0]||t>bounds[1]){mode=-1;bounds=[0,end]}draw(t)
}
bar.max=end;bar.oninput=()=>seek(+bar.value);
canvas.onclick=e=>{const i=hit(e.clientX,e.clientY);if(i<0||(+canvas.dataset.station===i&&time<bounds[1]-.001))toggle();else jump(i)};
canvas.onmousemove=e=>{canvas.style.cursor=hit(e.clientX,e.clientY)>=0?'pointer':'default'};
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=e.key;
 if(k===' '){toggle()}else if(/^[1-7]$/.test(k))jump(+k-1);
 else if(k==='0')jump(-1);
 else if(k==='ArrowLeft'||k==='ArrowRight')seek(time+(k==='ArrowRight'?1:-1)*(e.shiftKey?.4:.04));
 else if(k.toLowerCase()==='f')fullscreen();else if(k==='Escape')document.body.classList.remove('wide');else return;e.preventDefault()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)prev=performance.now()});
new ResizeObserver(fit).observe(container);
window.seven={draw,seek,pause,start,jump,span,lock,end,get t(){return time},get running(){return running}};
fit();$('loading').hidden=true;
if(location.hash==='#still')jump(0,false);else start();
