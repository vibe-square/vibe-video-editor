(()=>{
'use strict';
const $=id=>document.getElementById(id), v=$('film'), c=$('stage').getContext('2d',{alpha:false}), end=14.8;
const pad=i=>String(i).padStart(2,'0'), txt=(id,s)=>$(id).textContent=s;
const icon=(id,s)=>$(id).querySelector('use').setAttribute('href','#'+s);
const cues=[[0, "你有没有这种感觉？", "这种感觉"], [48, "明明拍的时候很认真", "很认真"], [90, "结果一剪出来", "一剪出来"], [130, "还是像干巴巴地念稿", "干巴巴"], [177, "连自己都看不下去", "看不下去"], [220, "其实呢，把一条普通原片", "普通原片"], [281, "剪成有大片感", "大片感"], [318, "真没你想象中的那么玄学", "玄学"]];
const opts=Object.keys(styles).map(Number).sort((a,b)=>a-b);
let n=opts[0], auto=false, done=false, busy=false, shown=false, scrub=false, resume=false, last=-1, seq=0;
const back=document.createElement('canvas');back.width=1280;back.height=720;
const ctx=back.getContext('2d');
const shade=c.createLinearGradient(0,518,0,720);shade.addColorStop(0,'#0000');shade.addColorStop(1,'#0005');
function subtitle(t){
 const [_,s,key]=cues.filter(row=>row[0]/25<=t+.0001).pop(), start=s.indexOf(key);
 c.save();c.fillStyle=shade;c.fillRect(0,518,1280,202);
 c.lineJoin='round';c.textBaseline='middle';c.textAlign='center';
 const chars=Array.from(s,(x,i)=>{
   const focus=i>=start&&i<start+key.length, size=focus?64:51;
   return {x,size,focus,w:(/[？、，！]/.test(x)?.68:1)*size+2.7};
 });
 let x=(1280-chars.reduce((acc,a)=>acc+a.w,0))/2;
 for(const item of chars){item.left=x+item.w/2;x+=item.w}
 for(let k=0;k<3;k++)for(const a of chars){
   c.font='900 '+a.size+'px "Lantinghei SC","PingFang SC",sans-serif';
   if(k<2){c.strokeStyle='#16130f';c.lineWidth=k?9:11;c.strokeText(a.x,a.left,609+(k?0:3))}
   else{c.fillStyle=a.focus?'#ffda29':'#fff';c.fillText(a.x,a.left,609)}
 }
 c.restore();
}
function badge(){
 c.save();c.font='650 25px "PingFang SC", sans-serif';c.textBaseline='middle';
 const name=styles[n].name,w=c.measureText(name).width+81;
 c.fillStyle='rgba(14,14,17,.90)';c.beginPath();c.roundRect(24,22,w,51,8);c.fill();
 c.fillStyle='#dcff56';c.font='bold 21px Menlo,monospace';c.fillText(pad(n),39,48);
 c.fillStyle='#fff';c.font='650 25px "PingFang SC",sans-serif';c.fillText(name,86,49);c.restore();
}
function scene(i,t){
 ctx.save();ctx.fillStyle='#111';ctx.fillRect(0,0,1280,720);
 try{styles[i].draw(ctx,v,t,window.hits)}finally{ctx.restore()}
}
function draw(t,force=false){
 if(!n||v.readyState<2||v.seeking)return;
 t=Math.min(14.76,Math.max(0,t));
 if(last===t&&!force)return;
 scene(n,t);c.drawImage(back,0,0);subtitle(t);badge();last=t;
 $('notice').hidden=true;shown=true;
}
const wave=$('track'), wc=wave.getContext('2d');
function timeline(t){
 txt('now',t.toFixed(2).padStart(5,'0'));if(!scrub)$('seek').value=t;
 const w=wave.width,h=wave.height,x=t/end*w,step=7;
 wc.clearRect(0,0,w,h);
 for(let i=0;i<w;i+=step){
   const h1=(.07+.76*envelope[Math.floor(i/w*envelope.length)]/100)*h;
   wc.fillStyle=i<x?'#dcff56':'#737378';wc.fillRect(i,(h-h1)/2,3.8,h1)
 }
 // Measured percussive onsets along the top, with the quieter break marked at half height.
 for(const [index,hit] of window.hits.entries()){
   const h0=hit>=11.72&&hit<13.35?3:index%2?5:9;
   wc.fillStyle=hit<t?'#dcff56':'#a5a5a9';wc.fillRect(Math.round(hit/end*w),0,1.6,h0)
 }
 wc.fillStyle='#dcff56';wc.fillRect(Math.min(w-3,x),3,3,h-6)
}
new ResizeObserver(()=>{
 wave.width=Math.max(1,2*wave.clientWidth);wave.height=78;timeline(done?end:v.currentTime)
}).observe($('wave'));
function details(){
 const st=styles[n];txt('tag',pad(n));txt('name',st.name);txt('line',st.line);txt('later',st.later);
 for(const b of $('cuts').children){const active=+b.dataset.num===n;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)}
}
function setAuto(yes){
 auto=yes;$('all').classList.toggle('active',yes);$('all').querySelector('span').textContent=yes?'取消连播':'全部连播';
}
function state(){icon('play',done?'replay':v.paused?'go':'hold')}
function play(){
 if(done){choose(n);return}
 const ticket=++seq;
 v.play().catch(e=>{if(ticket===seq&&e.name!=='AbortError'){txt('notice','点画面开始播放');$('notice').hidden=false}})
}
function choose(i,keep=false){
 if(!keep)setAuto(false);
 n=i;details();done=false;last=-1;v.pause();v.currentTime=0;
 timeline(0);play()
}
function compare(i){
 setAuto(false);n=i;details();draw(v.currentTime,true)
}
function move(by){choose(opts[(opts.indexOf(n)+opts.length+by)%opts.length])}
function toggle(){if(v.paused||done)play();else v.pause()}
function finish(){
 if(done||scrub||v.seeking)return;
 done=true;v.pause();state();timeline(end);
 if(auto&&n!==opts.at(-1))choose(opts[opts.indexOf(n)+1],true);
 else setAuto(false)
}
function loop(){
 requestAnimationFrame(loop);
 if(!shown&&v.readyState>=2)initial();
 if(v.seeking||done||!shown)return;
 const t=v.currentTime;
 if(t>=end-.003){finish();return}
 if(!v.paused){draw(t);timeline(t)}
}
function initial(){
 if(shown||busy||v.readyState<2)return;
 busy=true;
 for(const i of opts){
  const mini=$('mini'+i);scene(i,0);
  const m=mini.getContext('2d');m.imageSmoothingQuality='high';m.drawImage(back,0,0,mini.width,mini.height)
 }
 draw(0,true);busy=false
}
for(const i of opts){
 const button=document.createElement('button');button.className='cut';button.dataset.num=i;
 button.innerHTML='<canvas class="art" width="320" height="180" id="mini'+i+'"></canvas><span class="label"><small>'+pad(i)+'</small><strong></strong></span>';
 button.querySelector('strong').textContent=styles[i].name;
 button.title='点击从头播放 · Shift + 点击保留当前进度';button.onclick=e=>e.shiftKey?compare(i):choose(i);$('cuts').appendChild(button)
}
$('all').onclick=()=>{if(auto)setAuto(false);else{setAuto(true);choose(opts[0],true)}};
$('picture').onclick=$('play').onclick=toggle;
$('prev').onclick=()=>move(-1);$('forward').onclick=()=>move(1);
$('volume').onclick=()=>{v.muted=!v.muted;icon('volume',v.muted?'mute':'sound')};
$('fullscreen').onclick=async()=>{
 const deck=$('deck');
 if(document.fullscreenElement)return document.exitFullscreen();
 if(deck.requestFullscreen)try{return await deck.requestFullscreen()}catch{}
 deck.classList.toggle('full')
};
const slider=$('seek');
slider.oninput=()=>{
 if(!scrub){resume=!v.paused;scrub=true;v.pause()}
 done=false;v.currentTime=+slider.value;timeline(v.currentTime);state()
};
slider.onchange=slider.onpointercancel=()=>{if(scrub){scrub=false;if(resume)play()}};
v.addEventListener('seeked',()=>{draw(v.currentTime,true);timeline(v.currentTime)});
v.onvolumechange=()=>icon('volume',v.muted?'mute':'sound');
v.onpause=()=>{state();if(v.currentTime>=end-.025&&!v.seeking)finish()};
v.onplay=state;v.onended=finish;v.ontimeupdate=()=>{if(!done&&v.currentTime>=end)finish()};
v.onerror=()=>{txt('notice','无法读取配乐预览，请保留页面与原素材的相对位置');$('notice').hidden=false};
document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause()});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
 if(e.target===slider&&e.key.startsWith('Arrow'))return;
 const key=e.key.toLowerCase();
 if(opts.includes(+key))e.shiftKey?compare(+key):choose(+key);
 else if(key===' ')toggle();
 else if(key==='arrowleft')move(-1);
 else if(key==='arrowright')move(1);
 else if(key==='m')$('volume').click();
 else if(key==='f')$('fullscreen').click();
 else if(key==='escape')$('deck').classList.remove('full');
 else return;e.preventDefault()
});
if(opts.length){details();v.addEventListener('loadeddata',initial);initial();loop()}
})();
