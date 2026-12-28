(() => {
  'use strict';
  const $ = s => document.getElementById(s);
  const {fps, frameCount, introEnd, subtitleEnd, cues, chapters} = window.cut03;
  const v=$('film'), seek=$('seek'), canvas=$('stage'), g=canvas.getContext('2d',{alpha:false});
  const wave=$('track'), wc=wave.getContext('2d'), duration=frameCount/fps, last=frameCount-1;
  const fmt = n => (n/fps).toFixed(2).padStart(5,'0');
  const clamp = n => Math.min(last,Math.max(0,n));
  const idx = (list,f) => list.findLastIndex ? list.findLastIndex(x=>x[0]<=f) : list.reduce((n,x,i)=>x[0]<=f?i:n,-1);
  const icon = (id,name) => $(id).querySelector('use').setAttribute('href','#'+name);
  const ready = () => v.readyState>=2 && !v.seeking && assetsReady;
  let frame=-1, chapter=-1, looping=false, loopChapter=0, scrub=false, resume=false, ended=false, assetsReady=false;
  let waiting=false, failed=false, requested=0, pending=0;
  const notice = msg => { $('notice').textContent=msg; $('notice').hidden=!msg };
  const error = msg => {failed=true;v.pause(); notice(msg)};
  const images=new Map(), screen=new Array(frameCount);
  const prepare = async () => {
    const loads=[];
    for(const [start,end,id] of screenClips) {
      if(!images.has(id)){
        const im=new Image();
        images.set(id,im);
        loads.push(new Promise((ok,bad)=>{
          im.onload=ok; im.onerror=bad;
          im.src='改稿对话版工程/屏幕/'+id+'.jpg';
        }));
      }
      screen.fill(images.get(id),start,end);
    }
    try {
      await Promise.all(loads);
      assetsReady=true;
      if (!failed && v.readyState<2) notice('点击载入口播');
      sync();
    } catch {error('未能载入录屏，请检查实时工程中的屏幕目录')}
  };
  pixel.blit($('avatar').getContext('2d'),pixel.SPR.heroIdle,0,0,4,false);
  g.scale(canvas.width/1280,canvas.height/720);
  const shade=g.createLinearGradient(0,518,0,720); shade.addColorStop(0,'#0000');shade.addColorStop(1,'#0005');
  // 只画一层原字幕，底片由安全取景区域裁掉了内嵌字。
  function subtitle(f){
    const [,s,keys]=cues[idx(cues,f)];
    const words=keys.split('|').map(key=>[s.indexOf(key),key.length]);
    g.save();g.fillStyle=shade;g.fillRect(0,518,1280,202);
    g.lineJoin='round';g.textBaseline='middle';g.textAlign='center';
    const letters=Array.from(s,(x,i)=>{
      const focus=words.some(([start,n])=>start>=0 && i>=start && i<start+n),size=focus?64:51;
      return {x,size,focus,w:(/[？、，！]/.test(x)?.68:1)*size+2.7};
    });
    let x=(1280-letters.reduce((t,a)=>t+a.w,0))/2;
    for(const a of letters){a.cx=x+a.w/2;x+=a.w}
    for(let pass=0;pass<3;pass++)for(const a of letters){
      g.font='900 '+a.size+'px "Lantinghei SC","PingFang SC",sans-serif';
      if(pass<2){g.strokeStyle='#16130f';g.lineWidth=pass?9:11;g.strokeText(a.x,a.cx,609+(pass?0:3))}
      else{g.fillStyle=a.focus?'#ffda29':'#fff';g.fillText(a.x,a.cx,609)}
    }
    g.restore();
  }
  // 纯动画和录屏取帧已经在内存里。暂停跳转时直接显示目标帧，避免等 WebKit 回报音轨定位完成。
  const independent = f => (f>=377 && f<454) || (f>=506 && f<784);
  function draw(f,force=false){
    if(!assetsReady || failed || (!ready() && !independent(f)) || (!force && frame===f))return;
    g.save();
    try{
      g.fillStyle='#111';g.fillRect(0,0,1280,720);
      if(f<introEnd) styles[3].draw(g,v,f/fps,hits);
      else nextScene(g,v,f/fps,hits,screen[f]);
    }finally{g.restore()}
    if(f<subtitleEnd)subtitle(f);
    frame=f;
    canvas.dataset.frame=f;
    notice('');
    timebar(ended?frameCount:f);
  }
  function timebar(n) {
    $('now').textContent=fmt(n);
    if(!$('memo').value.trim()) $('stamp').textContent=fmt(clamp(n));
    if(!scrub)seek.value=clamp(n);
    seek.setAttribute('aria-valuetext',fmt(n)+' 秒');
    const next=idx(chapters,clamp(n));
    if(next!==chapter){
      chapter=next;
      Array.from($('blocks').children).forEach((btn,i)=>btn.setAttribute('aria-current',String(i===next)));
      const box=$('blocks'),active=box.children[next];
      if(active&&box.clientHeight && (active.offsetTop<box.scrollTop || active.offsetTop+active.offsetHeight>box.scrollTop+box.clientHeight))box.scrollTop=active.offsetTop-box.clientHeight/2;
    }
    const w=wave.width,h=wave.height,x=n/frameCount*w;
    wc.clearRect(0,0,w,h);
    for(let i=0;i<w;i+=7){
      const height=h*(.055+.72*(voice[Math.floor(i/w*voice.length)]||0)/100);
      wc.fillStyle=i<x?'#dcff56':'#818187';wc.fillRect(i,(h-height)/2,4,height)
    }
    hits.forEach((t,i)=>{
      wc.fillStyle=t*fps<n?'#dcff56':'#9a9aa0';wc.fillRect(Math.round(t/duration*w),0,1.5,i%2?4:8)
    });
    wc.fillStyle='#dcff56';wc.fillRect(Math.min(w-3,x),1,3,h-2);
    for(const note of notes){
      const p=Math.min(w-5,note.f/frameCount*w);
      wc.fillStyle='#ffaf43';wc.fillRect(p-3,h-8,7,8);
    }
  }
  function controls(){
    icon('play',ended?'replay':v.paused?'go':'hold');
    $('play').setAttribute('aria-label',ended?'重播':v.paused?'播放':'暂停');
    icon('volume',v.muted?'mute':'sound');
    $('volume').setAttribute('aria-label',v.muted?'取消静音':'静音');
  }
  function sync(){
    if(!ready())return;
    const f=ended?last:clamp(Math.floor(v.currentTime*fps+.0001));
    draw(f,true);
    if(!v.paused) schedule();
  }
  function onFrame(t){
    waiting=false;
    if(v.paused||v.ended||ended||v.seeking||failed)return;
    const f=clamp(Math.floor(t*fps+.0001));
    if(looping && f>=(chapters[loopChapter+1]?.[0]??frameCount)){
      jump(chapters[loopChapter][0],true);
    }else draw(f);
    schedule();
  }
  function schedule(){
    if(waiting||v.paused||v.ended||failed)return;
    waiting=true;
    if(v.requestVideoFrameCallback)v.requestVideoFrameCallback((_,meta)=>onFrame(meta.mediaTime));
    else requestAnimationFrame(()=>onFrame(v.currentTime));
  }
  function start(){
    if(failed)return;
    if(ended || v.ended){jump(looping?chapters[loopChapter][0]:0,true);return}
    v.play().catch(e=>{if(e.name!=='AbortError'&&!failed)notice('点击画面开始播放')});
  }
  function toggle(){if(v.paused||ended)start();else v.pause()}
  function jump(f,play=false){
    f=clamp(Math.round(f));pending=f;ended=false;
    if(!play)v.pause();
    if(looping)loopChapter=idx(chapters,f);
    timebar(f);
    // 落在帧内而非相邻视频帧的舍入边界上。
    requested=f/fps+.002;
    if(v.readyState>=1)v.currentTime=requested;
    if(play)start();
    else if(independent(f))draw(f,true);
    controls();
  }
  function step(by){jump((v.seeking?pending:Math.max(0,frame))+by)}
  v.onloadedmetadata=()=>{if(requested>0)v.currentTime=requested};
  v.onloadeddata=sync;v.onseeked=sync;
  v.oncanplay=()=>{if(v.paused && !scrub)sync()};
  v.onplay=()=>{ended=false;controls();schedule()};
  v.onplaying=()=>{sync();schedule()};
  v.onpause=()=>{controls();if(!scrub&&!v.ended&&!v.seeking)sync()};
  v.onvolumechange=controls;
  v.onended=()=>{
    if(looping)return jump(chapters[loopChapter][0],true);
    ended=true;controls();draw(last,true);timebar(frameCount);
  };
  v.onerror=()=>error('未能读取配乐预览，请检查项目内的低 16 LU 口播文件');
  $('picture').onclick=$('play').onclick=toggle;
  $('prev').onclick=()=>step(-1);$('forward').onclick=()=>step(1);
  $('repeatBtn').onclick=()=>{
    looping=!looping;loopChapter=Math.max(chapter,0);
    $('repeatBtn').setAttribute('aria-pressed',String(looping));
  };
  $('volume').onclick=()=>{v.muted=!v.muted};
  $('speed').onclick=()=>{
    const rates=[1,1.25,1.5,.5,.75];
    v.playbackRate=rates[(rates.indexOf(v.playbackRate)+1)%rates.length];
    $('speed').textContent=v.playbackRate+'×';$('speed').classList.toggle('changed',v.playbackRate!==1);
  };
  $('fullscreen').onclick=async()=>{
    const deck=$('deck');
    if(document.fullscreenElement)return document.exitFullscreen();
    if(deck.requestFullscreen)try{await deck.requestFullscreen();return}catch{}
    deck.classList.toggle('full');
  };
  seek.oninput=()=>{
    if(!scrub){scrub=true;resume=!v.paused;v.pause()}
    jump(Number(seek.value));
  };
  seek.onchange=seek.onpointercancel=seek.onblur=()=>{if(scrub){scrub=false;if(resume)start()}};
  function tab(id){
    for(const b of document.querySelectorAll('[data-tab]')){
      const on=b.dataset.tab===id;
      b.setAttribute('aria-pressed',String(on));$(b.dataset.tab).hidden=!on;
    }
  }
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
  function row(parent,f,title,caption,play){
    const el=document.createElement('button');el.className='row';el.dataset.frame=f;
    const stamp=document.createElement('time');stamp.textContent=fmt(f);
    const body=document.createElement('span');
    if(caption){
      const b=document.createElement('b'),sub=document.createElement('small');
      b.textContent=title;sub.textContent=caption;body.append(b,sub)
    }else body.textContent=title;
    el.append(stamp,body);el.onclick=()=>jump(f,play);parent.append(el);
  }
  chapters.forEach(([f,label,caption])=>row($('blocks'),f,label,caption,true));
  for(const [f,title,detail] of window.revisions||[])row($('picks'),f,title,detail,false);
  const heading=document.createElement('div');
  heading.className='sub';heading.textContent='Claude Opus 5.5 · 待讨论的建议';
  $('picks').append(heading);
  for(const [f,title,detail] of window.opusReview||[])row($('picks'),f,title,detail,false);
  const memo=$('memo'), key='ai-editor.03.notes.1';
  let notes=[], stamp=0;
  try{
    const stored=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(stored))notes=stored.filter(n=>Number.isInteger(n.f)&&n.f>=0&&n.f<frameCount&&typeof n.text==='string');
  }catch{$('saved').textContent='当前浏览器只保留本次批注'}
  function showNotes(save=false){
    notes.sort((a,b)=>a.f-b.f);
    if(save)try{localStorage.setItem(key,JSON.stringify(notes))}catch{$('saved').textContent='当前浏览器只保留本次批注'}
    $('count').textContent=notes.length||'';$('copyBtn').disabled=!notes.length;
    const list=$('remarks');list.replaceChildren();
    if(!notes.length){
      const p=document.createElement('p');p.textContent='停在想修改的画面，在播放器下方添加批注。';list.append(p);
    }
    notes.forEach((note,i)=>{
      const entry=document.createElement('div');entry.className='annotation';list.append(entry);
      row(entry,note.f,note.text,null,false);
      const del=document.createElement('button');del.textContent='×';del.className='remove';del.title='删除这条批注';
      del.onclick=()=>{notes.splice(i,1);showNotes(true)};
      entry.append(del);
    });
    timebar(Math.max(0,frame));
  }
  const lock=()=>{v.pause();stamp=v.seeking?pending:Math.max(frame,0);$('stamp').textContent=fmt(stamp)};
  memo.onfocus=()=>{if(!memo.value.trim())lock()};
  memo.oninput=()=>{$('save').disabled=!memo.value.trim();if(!memo.value.trim())lock()};
  $('add').onsubmit=e=>{
    e.preventDefault();if(!memo.value.trim())return;
    const note={f:stamp,text:memo.value.trim()};
    notes.push(note);memo.value='';memo.blur();$('save').disabled=true;
    tab('notes');showNotes(true);
    const line=$('remarks').children[notes.indexOf(note)];
    $('remarks').scrollTop=line.offsetTop-$('remarks').clientHeight/2;
  };
  $('copyBtn').onclick=async()=>{
    const out=notes.map(n=>fmt(n.f)+' 秒  '+n.text).join('\n');
    try{await navigator.clipboard.writeText(out);const before=$('saved').textContent;$('saved').textContent='已复制';setTimeout(()=>$('saved').textContent=before,1400)}
    catch{window.prompt('复制以下批注',out)}
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause()});
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.target===memo)return;
    const k=e.key.toLowerCase();
    if(e.repeat && !['arrowleft','arrowright'].includes(k))return;
    if(k===' ')toggle();
    else if(k==='arrowleft'||k==='arrowright')step((k==='arrowright'?1:-1)*(e.shiftKey?fps:1));
    else if(k==='m')$('volume').click();
    else if(k==='f')$('fullscreen').click();
    else if(k==='l')$('repeatBtn').click();
    else if(k==='n'&&!document.fullscreenElement)memo.focus();
    else if(k==='escape')$('deck').classList.remove('full');
    else return;
    e.preventDefault();
  });
  new ResizeObserver(()=>{
    wave.width=Math.max(1,wave.clientWidth*2);wave.height=78;timebar(ended?frameCount:Math.max(frame,0));
  }).observe($('wave'));
  showNotes();controls();
  function fromLink(){
    const s=new URLSearchParams(location.hash.slice(1)).get('t');
    if(s && Number.isFinite(+s))jump(Math.round((+s)*fps));
  }
  window.addEventListener('hashchange',fromLink);
  if(v.error)v.onerror();else {prepare();fromLink()}
})();
