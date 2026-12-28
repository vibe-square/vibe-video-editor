// All pictures are original vector drawings, in card coordinates.
export const chapters = [
 ['粗剪','剪掉重复'],['字幕','突出关键词'],['配乐','找到节奏'],['精剪','镜头卡点'],
 ['选样','对比风格'],['优化','逐帧打磨'],['完成','导出成片']
];
export const clamp=x=>Math.max(0,Math.min(1,x));
export const ramp=(v,a,b)=>{const k=clamp((v-a)/(b-a));return k*k*(3-2*k)};
export const lerp=(a,b,q)=>a+(b-a)*q;
const ink='#171c28',orange='#fa571e',dark='#c8390a',bone='#f4f2ed',steel='#949799',pale='#ffebe0';
const font='"PingFang SC","Microsoft Yahei",sans-serif';
function pen(c){
 function rect(x,y,w,h,f,r=0){if(!w||!h)return;c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,Math.abs(w/2),Math.abs(h/2)));c.fill()}
 function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function line(x,y,u,v,f,w=2){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function poly(f,...a){c.fillStyle=f;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
 function text(s,x,y,h,f,align='left',weight=650,family=font){
 c.fillStyle=f;c.font=weight+' '+h+'px '+family;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
 function clip(x,y,w,h,fn,r=0){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn();c.restore()}
 function tick(x,y,r,f){c.save();c.lineCap='round';line(x-r*.5,y,x-r*.13,y+r*.35,f,r*.19);line(x-r*.13,y+r*.35,x+r*.52,y-r*.41,f,r*.19);c.restore()}
 return {rect,dot,line,poly,text,clip,tick}
}
const palettes=[
 ['#f7dcc3','#ff5411','#ffad64','#e06c32','#232b3c'],
 ['#bfd6db','#fff7d4','#85b2b5','#49737c','#132d3d'],
 ['#202838','#f8d88e','#43546a','#343f51','#0a1423'],
 ['#f4eae0','#ad9883','#cbb8a5','#9d8d80','#463e39']
];
function landscape(c,x,y,w,h,p=0,offset=0){
 const {rect,dot,line,clip,poly}=pen(c);
 const [sky,sun,far,near,front]=palettes[p];
 clip(x,y,w,h,()=>{
 c.translate(x,y);rect(0,0,w,h,sky);
 dot(w*(.68+offset),.38*h,.224*h,sun);
 poly(far,-5,h*.64,w*.22,h*.31,w*.55,h*.65,w*.86,h*.38,w+5,h*.45,w+5,h,-5,h);
 poly(near,-2,h*.4,w*.12,h*.48,w*.45,h*.72,w*.81,h*.59,w+3,h*.4,w+3,h,-2,h);
 rect(0,h*.74,w,h*.29,sky);
 for(let n=0;n<4;n++)line((.59+offset+n*.021)*w,(.78+n*.056)*h,(.79+offset-n*.02)*w,(.78+n*.056)*h,sun,h*.022);
 poly(front,-1,h*.63,w*.37,h*.85,w*.45,h*.91,-1,h*.91);
 poly(front,w+1,h*.72,w*.78,h*.86,w*.34,h*1.02,w+1,h*1.02);
 for(let n=0;n<3;n++){
 let m=w*(.07+n*.067),l=h*(.48+.075*n);
 poly(front,m-h*.06,l+h*.21,m,l-h*.12,m+h*.06,l+h*.21);
 line(m,l,m,l+h*.31,front,h*.019)
 }
 },5)
}
function cue(c,x,y,h,f=orange){
 const {poly,rect}=pen(c);
 rect(x-3,y,6,h,f,2);poly(f,x-13,y-7,x+13,y-7,x+13,y+7,x,y+21,x-13,y+7)
}
function illustrate(c,i,t){
 const {rect,dot,line,poly,text,clip,tick}=pen(c);
 const a=ramp(t,.02,.5), b=ramp(t,.45,1.13),d=ramp(t,.89,1.54);
 const wave=k=>.2+.74*Math.abs(Math.sin(k*.235)*Math.cos(k*.057)+Math.sin(k*1.78)*.24);
 c.save();c.translate(86,384);
 const W=1036;
 if(i===0){
  // Pull out the repeated part, then close the edit.
  const cut=ramp(t,.3,.85),join=ramp(t,.79,1.29);
  function strip(x,y,w,p,dx){
   clip(x,y,w,135,()=>{for(let k=0;k<4;k++)landscape(c,x+k*177+dx,y,175,135,p,k*.023-.08)},6);
   rect(x,y+145,w,41,p?'#d8dfe1':'#ffe2cf',4);
   for(let j=7;j<w-5;j+=7){let h=wave((j+dx)*.22)*26;rect(x+j,y+165-h*.5,4,h,p?'#40536b':'#db592b',2)}
  }
  const x=359+join*155;strip(0,0,x,0,-51);strip(679-join*151,0,357+join*151,1,-66);
  c.save();c.translate(519,87+cut*143);c.rotate(.11*cut);c.scale(1-.26*cut,1-.26*cut);c.globalAlpha=1-ramp(t,.60,.90);
  strip(-147,-87,294,0,-51);rect(-147,-87,294,186,'rgba(250,71,6,.30)',4);
  for(let r=-100;r<=130;r+=32)line(r-34,47,r,-87,'#ffffff88',6);
  c.restore();
  cue(c,x+6,-15,217);if(join<.99)cue(c,673-151*join,-15,217);
 }else if(i===1){
  const l=ramp(t,.35,1.02);
  rect(0,0,W,196,ink,10);
  const chars=[...'让重点被看见'];const left=265;
  rect(left+68,52,153*l,93,orange,5);
  chars.forEach((ch,j)=>{const q=ramp(t,j*.088,j*.088+.2);c.save();c.globalAlpha=q;
   text(ch,left+34+j*73,98+22*(1-q),61,'white','center');c.restore()});
  if(t<1.22)rect(left+74*Math.min(6,Math.ceil(t/.088))+8,62,4,74,orange);
  for(let j=0;j<3;j++){rect(34,54+j*34,47-j*6,4,'#69717f');rect(954,54+j*34,47-j*6,4,'#69717f')}
  rect(left+69,160,149*l,5,'#ffbd93',2)
 }else if(i===2){
  let cursor=lerp(10,909,ramp(t,0,1.5));
  for(let j=0;j<=8;j++)line(9+j*128,-5,9+j*128,203,'#dad8d1',2);
  for(let j=0;j<94;j++){
   let x=8+j*10.95, l=Math.abs(x-cursor);
   let h=(12+(wave(j)*116+30*Math.sin(j*.06))*(.38+.62*Math.abs(Math.cos(j*.139))))*(.79+.22*a+.38*Math.exp(-l*l/3600));
   rect(x,93-h/2,7,h,x<cursor?orange:'#b7b8b9',3.5)
  }
  for(let k=0;k<4;k++){let x=137+256*k;dot(x,195,6+7*Math.exp(-Math.pow((cursor-x)/52,2)),cursor>=x-2?orange:'#c6c2bb')}
  cue(c,cursor,-8,185,ink)
 }else if(i===3){
  const k=566;
  for(let j=0;j<20;j++){let x=10+j*54;line(x,0,x,j%5===0?22:10,steel,2)}
  for(let j=0;j<3;j++){
   const sig=[-178,105,-80][j],p=ramp(t,j*.29+.1,j*.29+.61),y=40+j*57;
   const edge=k+sig*(1-p),x=[0,133,63][j],end=[932,W,840][j];
   rect(x,y,edge-x-6,44,[ink,'#606a7b','#f69b65'][j],5);
   rect(edge+5,y,end-edge-5,44,['#8992a1','#ffc5a6','#283649'][j],5);
   for(let m=0;m<3;m++)rect(x+13+m*8,y+10,3,24,'#fff8',1);
   if(p>.88)dot(edge,y+22,6,orange)
  }
  cue(c,k,0,214)
 }else if(i===4){
  const sel=ramp(t,.56,1.04);
  for(let j=0;j<3;j++){
   const x=9+j*352,q=ramp(t,j*.085,j*.085+.33);
   c.save();c.translate(x+156,103+24*(1-q));c.globalAlpha=q;
   const zoom=1+sel*(j===1?.075:-.05);c.scale(zoom,zoom);
   if(j===1&&sel>.01){rect(-163,-94,326,188,orange,9);rect(-158,-89,316,178,'white',6)}
   landscape(c,-153,-84,306,168,[1,0,2][j]);c.restore()
  }
  if(sel>0){dot(673,23,28*sel,'white');dot(673,23,23*sel,orange);tick(673,23,19*sel,'white')}
 }else if(i===5){
  const x=85+622*ramp(t,.06,1.35);
  landscape(c,0,0,729,208,3);
  clip(0,0,Math.min(x,729),208,()=>landscape(c,0,0,729,208,0));
  const near=Math.min(694,x);
  rect(near-3,0,6,208,'white');dot(near,105,22,'white');poly(ink,near-14,105,near-4,99,near-4,111);poly(ink,near+14,105,near+4,99,near+4,111);
  for(let j=0;j<3;j++){let y=37+j*67,p=ramp(t,j*.22,j*.22+.62);
   let m=lerp([830,971,828][j],[969,886,923][j],p);
   rect(787,y-4,246,8,'#dbd9d3',4);rect(787,y-4,m-787,8,ink,4);
   dot(m,y,15,orange);dot(m,y,5,'white')
  }
 }else{
  const q=ramp(t,.13,1.46),f=ramp(t,1.19,1.57);
  for(let j=0;j<3;j++){
    const x=(1-q)*j*70,y=(1-q)*(2-j)*14;
    landscape(c,x,y,308,172,[2,1,0][j]);
  }
  const x=154+140*(1-q);dot(x,86,32,'#171c28cc');poly('white',x-7,71,x-7,101,x+16,86);
  rect(502,88,419,16,'#dedcd5',6);rect(502,88,419*q,16,orange,6);
  for(let j=0;j<16;j++)rect(502+26*j,85,3,22,'white');
  dot(988,96,44,ink); if(f>0){dot(988,96,45*f,orange);tick(988,96,34*f,'white')}
 }
 c.restore()
}
export function paint(c,i,active,t=0,q=0,done=false){
 const {rect,dot,text,line,clip}=pen(c);
 const [name,keyword]=chapters[i],num='0'+(i+1);
 const f=ramp(q,.015,.86),enter=ramp(q,.42,.97);
 c.save();rect(0,0,1200,680,'#faf9f5');
 if(active){
  c.globalAlpha=f;rect(0,0,1200,680,'#fffefd');
  rect(0,0,30,680,orange);
  rect(86,65,206,75,pale,39);dot(128,102,9,orange);
 }
 if(f<1){
  c.globalAlpha=1-f;
  rect(489,107,222,103,done?orange:'#eae9e4',18);
  text(num,600,161,69,done?'#fffefa':'#72767b','center',700,'Menlo,monospace');
  for(let z=0;z<7;z++)rect(316+z*83,543,70,12,done&&z<=i?orange:z===i?'#a8a6a2':'#e9e7e2',2);
 }
 c.globalAlpha=1;
 text(name,lerp(600,207,f),lerp(365,105,f),lerp(171,45,f),f>.86?dark:'#555963','center',650);
 if(enter>0){
  c.globalAlpha=enter;
  text(keyword,80,244+42*(1-enter),113,ink,'left',670);
  for(let j=0;j<7;j++)rect(884+j*35,231,23,9,j<=i?orange:'#e6e2db',2);
  line(87,337,1121,337,'#eeeae4',3);
  c.globalAlpha=1;
  clip(67,350,1078*enter,313,()=>illustrate(c,i,t))
 }
 c.restore()
}
