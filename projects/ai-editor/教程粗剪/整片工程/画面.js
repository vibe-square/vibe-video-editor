// Scene resolver. Times inside lesson rows stay in the unspliced tutorial clock.
(()=>{
const stage=document.getElementById('screen'),c=stage.getContext('2d',{alpha:false}),v=document.getElementById('tutor'),{rows,subs}=edit;
const ink='#161c28',grey='#5d6570',cream='#f6f2eb',red='#f15520',pale='#ffd5b9',white='#fffefa',subtle='#dbd6cc',sun='#ffda60',font='"PingFang SC","Hiragino Sans GB",sans-serif';
const ease=(x,a=0,b=1)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},fmt=n=>('0'+n).slice(-2),blend=(x,y,u)=>x+(y-x)*u;
const rect=(x,y,w,h,col,r=0)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const text=(str,x,y,size=32,col=ink,weight=600,align='left',max=1300)=>{c.font=weight+' '+size+'px '+font;c.fillStyle=col;c.textBaseline='middle';c.textAlign=align;c.fillText(str,x,y,max)};
const dot=(x,y,h,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,h,0,Math.PI*2);c.fill()};
function img(im,x,y,w,h,r=0,crop=null){
 c.save();if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.clip()}
 if(crop)c.drawImage(im,...crop,x,y,w,h);else c.drawImage(im,x,y,w,h);c.restore()
}
function fit(im,x,y,w,h,color=white,pad=12,crop=null){
 const iw=crop?.[2]||im.width,ih=crop?.[3]||im.height;
 const s=Math.min((w-pad*2)/iw,(h-pad*2)/ih);
 if(color)rect(x,y,w,h,color,10);
 img(im,x+(w-iw*s)*.5,y+(h-ih*s)*.5,iw*s,ih*s,0,crop)
}
const S=['01 白字细描边','02 黄字重音','03 薄荷黑底','04 暖白宋体','05 蓝白贴纸','06 手写批注'];
const cardNames=['白字细描边','黄字重音','薄荷黑底','暖白宋体','蓝白贴纸','手写批注'];
const meetings=[['GPT 6.3 Astra','极高','01   02'],['Gemini Neon','Extra High','03   04'],['Claude Code','Opus 5.5 高','05   06']];
const students=['GPT 6.3 Astra','GPT 6.3 Astra','Gemini Neon','Gemini Neon','Claude Opus','Claude Opus'];
const orangeWords=['粗剪','字幕','镜头','准备素材','Whisper','SRT','六条','第二个','音乐','卡点','节奏感','精剪','创意','风格','小样','鼓点','波形','判断','审美','优化','灵感库','素材库','录屏','高亮','提示词','修改','片头','复用','AGENTS.md','40 秒','片子','工程'];
function captions(f){
 const cue=subs.findLast(s=>s[0]<=f);if(!cue||f>=cue[1])return;
 const lines=cue[2].split('\n');
 c.save();c.font='700 39px '+font;c.textBaseline='middle';c.textAlign='left';c.lineJoin='round';
 lines.forEach((s,j)=>{
  const word=orangeWords.find(w=>s.includes(w))||'',k=s.indexOf(word);
  const width=c.measureText(s).width,x=640-width/2,y=lines.length===1?666:646+j*45;
  c.shadowColor='#10141b77';c.shadowBlur=4;c.lineWidth=6;c.strokeStyle='#11141ae6';c.strokeText(s,x,y);
  c.shadowBlur=0;c.fillStyle='#fff';c.fillText(s,x,y);
  if(word){c.fillStyle=sun;c.fillText(word,x+c.measureText(s.slice(0,k)).width,y)}
 });
 c.restore();
}
function header(title,section,dark=false){
 rect(51,44,6,37,red);text(section,72,63,22,dark?'#ffac7f':'#c94313',700);
 c.font='700 22px '+font;const q=c.measureText(section).width+94;
 rect(q,49,1.5,27,dark?'#697078':'#c7c4bd');text(title,q+22,63,30,dark?white:ink,660,'left',980-q);
}
function note(str,x=54,y=564,max=776){text(str,x,y,30,ink,610,'left',max)}
function band(x,y,w,h){rect(x,y,w,h,'#ff9c222c',4);rect(x,y,5,h,red,2)}
function surface(dark){
 rect(0,0,1280,720,dark?'#11151e':cream);
 for(let i=0;i<1280;i+=68)for(let j=0;j<720;j+=68)rect(i,j,1.6,1.6,dark?'#ffffff19':'#4f403522')
}
function tiles(vlist,x,y,w,h,sel,titles){
 const cols=vlist.length<4?vlist.length:3,lines=Math.ceil(vlist.length/cols);
 const tw=(w-14*(cols-1))/cols,th=(h-14*(lines-1))/lines;
 vlist.forEach((im,j)=>{
  const px=x+j%cols*(tw+14),py=y+Math.floor(j/cols)*(th+14);
  rect(px-3,py-3,tw+6,th+6,sel===j?red:'#373c43',6);
  img(im,px,py,tw,th,4);if(titles){rect(px,py+th-43,tw,43,'#090d14ec');text(titles[j],px+12,py+th-22,22,sel===j?sun:white)}
 })
}
function graph(series,x,y,w,h,u,markers=[]){
 const at=u*series.length;
 rect(x,y,w,h,ink,12);
 const s=w/(series.length+2);series.forEach((p,k)=>{const hh=3+p*h*.0075;rect(x+s*(k+1),y+(h-hh)*.5,Math.max(1,s*.58),hh,k<=at?red:'#727980',1.5)});
 for(const u of markers){rect(x+u*w-1,y+3,2,h-6,'#f9ca775e');dot(x+u*w,y+h-14,4,sun)}
 rect(x+u*w-1,y,3,h,white)
}
const styles=['粗剪','字幕','配乐','精剪','选样','优化','完成'];
const activePerson=new Set(['ask','rough','srt','focus','brief','reject','model','down','songs','choice','prompt','hits','team','ready','full','rules','library']);
const mob=new Map();
function keys(frame){
 if(frame<1009)return ['intro',frame];
 if(frame>=9640&&frame<10082)return ['pair',frame-9640+96];
 let f=frame-1009-(frame>=10082?442:0),t=f/25;
 const r=rows.findLast(r=>r[0]<=f),[a,k,name,ref,i,b]=r,local=(f-a)/25;
 let names=[];
 const refAt=(z,time)=>{if(z.startsWith('sub'))return z;const [hz,n]=bank[z];return z+'/'+Math.max(0,Math.min(n-1,Math.floor(time*hz+1e-4)))};
 if(ref)names.push(refAt(ref,local));
 if(k==='compare')names.push('sub5');
 if(k==='reel')names=['intro/'+(318+f-a)];
 if(k==='brief'&&t>=107.48)names.push('license/0');
 if(k==='recap')names=(t<337.76?['v0/18','v2/20','v3/38','v1/123','v4/91','v5/93']:['v7/110','v8/81','v9/88','v10/93','v11/39']);
 if(k==='full')names.push('v7/72');
 if(k==='files')names.push('again/24','m1/11');
 if(k==='ask'&&t>=29.32)names.push('styles/14');
 if(k==='beat')names=['intro/'+(f-a)];
 if(k==='library')names=['v3/107','v8/119','v2/52'];
 return ['tutorial',f,r,names]
}
const assets=new Map(),paths=new Map();
function pathsFor(frame){
 if(mob.has(frame))return mob.get(frame);
 const [k,f,r,names]=keys(frame);
 const refs=k==='intro'?['intro/'+f]:k==='pair'?['pair/'+pairView.info(f).ref]:names;
 const q=refs.map(name=>{
 if(!paths.has(name))paths.set(name,name.startsWith('pair/')?'五处改稿/原片取帧/'+name.slice(5)+'.jpg':name.startsWith('sub')?'../粗剪与选样/字幕样张/'+S[+name[3]]+'.jpg':'整片工程/取帧/'+name+'.jpg');
 return paths.get(name)
 });mob.set(frame,q);return q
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
  item.last=n;if(!item.loaded)pending.push(item.p)
 }}
 if(assets.size>72)for(let [p,i] of assets)if(i.last<f-5||i.last>f+65)assets.delete(p);
 return Promise.all(pending)
}
function ready(f){return pathsFor(f).every(path=>{let item=assets.get(path);if(item?.error)throw Error(item.error);return item?.loaded})}
function wantsVideo(frame){
 if(frame<1009||frame>=9640&&frame<10082)return false;
 const [,,r]=keys(frame);return activePerson.has(r[1])||r[1]==='person'
}
function present(p){
 let w=blend(1280,348,p),h=blend(720,491,p),x=blend(0,878,p),y=blend(0,111,p);
 const r=blend(1920,728,p),sh=r*h/w;
 img(v,x,y,w,h,14*p,[blend(0,498,p),blend(0,32,p),r,sh])
}
const beatView=document.createElement('canvas');
beatView.width=1920;beatView.height=1080;
const beatContext=beatView.getContext('2d',{alpha:false});
function tutorial(f,r,ims){
 const [a,k,title,id,i,b]=r,t=f/25,l=(f-a)/25,u=(f-a)/(b-a),im=ims[0];
 const sec=t<14.48?'准备素材':t<45.68?'01   粗剪':t<71.36?'02   字幕':t<92?'片头与录屏':t<180.92?'03   配乐':t<255.16?'04   精剪':t<343.24?'05   选样':t<345.24?'06   优化':'07   完成';
 const dark=['reel','sample','compare','play','styleResult','demo','multi','take','recap','files'].includes(k);
 surface(dark);
 if(k==='person'){present(0);return}
 if(k==='rail'){
  const [start,end]=rails.span(i);
  rails.render(start+(end-start)*Math.min(1,u*1.025));img(rails.cam,0,0,1280,720);return
 }
 if(k==='demo'){
  const seq=i<7?i:i-7;
  header(title,i===6?'回看    /    03':(i<7?'第一轮':'第二轮')+'    /    '+fmt(seq+1),true);
  const author=i<6?students[i]:i===6?'Gemini Neon':'';
  text(author,1225,63,23,'#d6d4ce',550,'right');
  img(im,166,91,948,533,7);return
 }
 if(k==='sample'){
  header(cardNames[i],'字幕样式    /    '+fmt(i+1),true);
  for(let j=0;j<6;j++)rect(1007+37*j,60,30,4,j===i?red:'#535862');
  img(im,174,97,932,524,8);return
 }
 if(k==='songs'){
  const n=i===10?1:i, name=i===7?'PSYCHOPATHIC':i===6?'Bad Habit (Phonk Version)':title;
  const [start,samples]=beds[i],stop=beds[i+1]?.[0]||178.78;
  header(t<134.28?'十首候选':i===10?'最终选择':'逐首试听',sec);
  const y=157,row=63.2;
  rect(53,110,779,491,ink,15);
  const srcy=Math.max(0,Math.min(638-227,row*n-80));
  img(im,82,y+6,722,275,5,[0,srcy,597,227]);rect(82,457,720,1,'#464c57');
  text(t<134.28?'10 首':fmt(n+1),84,500,30,'#ff9265',750);text(t<134.28?'按口播顺序试听':name,188,500,33,white,650,'left',598);
  graph(samples,86,536,708,46,Math.max(0,Math.min(1,(t-start)/(stop-start))));
 }else if(k==='files'){
  header('片头口播与操作录屏',sec,true);
  [ims[1],ims[2],im].forEach((pic,j)=>{
   const x=50+397*j,y=161+26*(1-ease(l,j*.11,j*.11+.33));rect(x,y,377,349,'#242b36',9);
   fit(pic,x+8,y+10,361,248,null,0);
   text(['口播.MOV','选择音乐.mp4','看一下这6条小样.mp4'][j],x+19,y+305,25,white,550)
  })
 }else if(k==='take'){
  header(title,'原片    /    口播.MOV',true);
  img(im,275,96,730,512,10);text(i?'保留最后一遍':'原始录制',1032,586,20,i?sun:white)
 }else if(k==='reel'){
  archivePlayer.paint(c,318+f-a,im,false)
 }else if(k==='recap'){
  header(t<337.76?'第一轮  ·  六种风格':'第二轮  ·  五种风格',title,true);
  tiles(ims,82,111,1116,470,k==='recap'&&t>339.65?0:-1)
 }else if(k==='styleResult'){
  header('推荐 02 · 黄字重音',sec,true);
  fit(im,345,96,590,518,white,7)
 }else if(k==='play'){
  header(title,'粗剪    /    无字幕',true);img(im,161,98,958,523,8);
 }else if(k==='compare'){
  header('两款字幕对照',sec,true);tiles(ims,50,167,1180,328,t>=66.36?0:-1);
  text('02    黄字重音',53,551,29,t>=66.36?sun:white);text('06    手写批注',653,551,29,white);
 }else if(k==='reply'){
  header('用第二个',sec);fit(im,126,210,1028,274,white,41)
 }else if(k==='beat'){
  header('让切点落在鼓点上','片头    /    节奏');
  const at=(f-a)/25;
  beatContext.setTransform(1.5,0,0,1.5,0,0);
  archivePlayer.paint(beatContext,f-a,im,false);
  img(beatView,284,107,712,401,8);
  graph(traceAudio.slice(0,178),65,524,1150,80,at/7.12,hits.filter((h,i)=>h<7.12&&i%2===0).map(h=>h/7.12))
 }else if(k==='multi'){
  header(title,i?'第二轮':'第一轮',true);fit(im,93,96,1094,529,null,0)
 }else if(k==='ask'){
  header('给 AI 的第一条提示词',sec);
  fit(im,50,120,785,168,white,21);
  const active=t<23.12?0:t<24.6?1:t<29.32?2:3;
  const todo=['指定口播和脚本','只留最后一次完整口播','用 Whisper 输出 SRT','同一句话，比较六款字幕'];
  todo.forEach((str,j)=>{
   if(j>active)return;
   const y=343+68*j;rect(55,y-23,47,45,j===active?red:ink,6);
   text(fmt(j+1),78,y,21,white,650,'center');text(str,129,y,29,j===active?'#c34315':ink,620)
  });
  if(ims[1])fit(ims[1],572,313,260,253,white,6)
 }else if(k==='rough'||k==='srt'||k==='focus'||k==='reject'||k==='model'||k==='down'||k==='choice'||k==='ready'){
  const headings={rough:'只保留最后一遍',srt:'检查 SRT 时间码',focus:'高亮操作位置',reject:'GPT 的回复',model:'切换到 Claude',down:'已加入试听页',choice:'确定曲目与起点',ready:'六款开场小样'};
  header(headings[k],sec);
  let w=785,h=486,y=113;
  if(k==='focus'||k==='choice'||k==='model'){h=230;y=223}
  fit(im,50,y,w,h,k==='ready'?'#121212':white,14);
  if(k==='focus'){const j=ease(l,.2,.6);rect(89,387,199*j,44,'#ffb83245',7);rect(94,427,185*j,4,red,2);dot(295,413,6+3*Math.cos(l*5),red);note('只标出这次需要点的地方',54,544)}
  if(k==='model')rect(413,327,114*ease(l,1.22,1.56),4,red);
  if(k==='rough')rect(152,232,164*ease(l,1.2,1.6),4,red)
 }else if(k==='brief'){
  header('把选曲条件说清楚',sec);fit(im,50,122,784,152,white,14);
  if(ims[1])fit(ims[1],50,284,784,212,white,12);
  if(t>=110.48)note('鼓点清晰，给口播留出空间')
 }else if(k==='prompt'){
  header('把要求写进同一条提示词',sec);
  fit(im,50,118,790,411,white,15);
  const j=t<191.16?0:t<196.6?1:t<202.88?2:t<210.12?3:t<217.84?4:t<226.96?5:6;
  const lines=[
    [185.4,91,72,286],[191.16,387,72,187],[193.76,27,92,55],[195.32,92,92,94],
    [196.6,197,92,93],[197.96,300,92,160],[200.04,470,92,105],[201.16,27,112,86],
    [202.88,27,142,121],[204.84,157,142,88],[206.6,256,142,207],
    [210.12,472,142,104],[211.14,27,162,26],[211.92,53,162,78],
    [225.44,53,212,82],[226.96,27,242,197]
  ];
  const [when,x,y,w]=lines.findLast(a=>t>=a[0]),scale=381/310;
  const bx=445+scale*(x-305),by=133+y*scale,span=w*scale*(.35+.65*ease(t,when,when+.16));
  rect(bx-3,by-12,span+6,24,'#ffa02042',3);
  rect(bx,by+10,span,2.7,red,1);
  note(['40 秒口播，从零找风格','六种方向，拉开差异','列出风格名、画面和录屏处理','同一段开头，约 14 秒','真实口播、真实台词','先做预览，不渲染','按需使用 Remotion'][j],53,573,778)
 }else if(k==='hits'){
  header('从音乐波形量鼓点',sec);
  const marks=hits.filter(h=>h<4.24);
  graph(traceAudio.slice(0,106),50,145,784,325,Math.min(1,l/4.22),marks.map(h=>h/4.24));
  const beat=marks.filter(h=>h<=l).at(-1);
  if(beat)note('最近的鼓点     '+beat.toFixed(3)+' s')
 }else if(k==='team'){
  header('三个模型分工',sec);
  meetings.forEach(([model,effort,n],j)=>{
   const appear=t>=[234.8,236.72,239.08][j],y=122+j*113;
   rect(52,y,778,99,white,8);text(fmt(j+1),78,y+48,28,red);
   if(appear){text(model,144,y+48,30);text(effort,428,y+48,23,grey);if(t>=241.48)text(n,785,y+48,25,ink,650,'right')}
   else rect(149,y+46,135,5,subtle,3)
  });
  if(t>=243.24)note('Gemini 和 Claude 通过 Antigravity 运行',53,525);
  else if(t>=241.48)note('每个模型制作两条',53,525)
 }else if(k==='full'){
  header('选择 01《字里有戏》',sec);img(ims[1],52,108,707,398,8);
  if(t>=341.4)fit(im,411,495,419,119,white,4)
 }else if(k==='rules'){
  header('把踩过的坑留给下一个项目',sec);
  rect(52,126,770,443,ink,13);
  text(t>=351.92?'AGENTS.md':'剪辑复盘',88,192,39,white,680);
  ['剪口避开字音，保留完整表达','按口播校对字幕和专有名词','逐段检查画面、声音和录屏隐私'].forEach((s,j)=>{
   if(t>=350.04+j*.72){text(fmt(j+1),90,284+j*75,23,'#ff8b58');text(s,152,284+j*75,29,white,550)}
  })
 }else if(k==='library'){
  header('把喜欢的片子收进来','灵感库');
  ['画面构图','光影变化','剪辑节奏'].forEach((s,j)=>{
   if(t<375.48+j*1.7)return;const y=110+163*j;
   rect(52,y,768,148,white,8);img(ims[j],64,y+8,235,132,5);text(s,340,y+72,31);
   if(t>=382.24)text('✓',778,y+72,33,red,700,'right')
  })
 }
 if(activePerson.has(k)){
  const pos=rows.indexOf(r);
  let q=1;
  if(rows[pos-1]?.[1]==='person')q=ease(l,0,.33);
  if(rows[pos+1]?.[1]==='person')q=ease((b-f)/25,0,.33);
  present(q)
 }
}
function paint(f){
 const [part,j,r]=keys(f),imgs=pathsFor(f).map(p=>assets.get(p).im);
 c.setTransform(1.5,0,0,1.5,0,0);
 c.save();
 if(part==='intro')archivePlayer.paint(c,j,imgs[0]);
 else if(part==='pair')pairView.draw(j,imgs[0]);
 else{tutorial(j,r,imgs);captions(f)}
 c.restore();stage.dataset.frame=f;stage.dataset.scene=r?.[1]||part;
}
window.movie={warm,ready,paint,keys,wantsVideo}
})();
