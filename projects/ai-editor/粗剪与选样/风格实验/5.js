// 分镜5：0雪花滚屏劫持，0.88拍锁台，问号/这种感觉｜1.92频道旋钮逐拍咔哒调谐、撕裂收敛，2.75锁定“很认真”｜4.35帧同步断裂上下错开“剪”｜5.2荧屏僵硬行列，图文电视方块逐拍落“干巴巴/念稿”｜7.11磁带坍缩，上下黑幕夹到脸，“看不下去”刻在幕上｜8.96旋钮猛拧夺回信号亮场，“普通原片”台标｜11.72画面冲出荧屏满画幅“大片感”｜12.72扫描线余辉落版“玄学”
(()=>{
const M=Math,W=1280,H=720,cl=(x,a,b)=>M.min(b,M.max(a,x)),E=x=>1-M.pow(1-cl(x,0,1),3),
L=(b,t)=>{let h=-9;for(const x of b)if(x<=t)h=x;return h},HF='"Heiti SC","PingFang SC",sans-serif';
let nz,sl;
function init(c){nz=document.createElement('canvas');nz.width=320;nz.height=180;let g=nz.getContext('2d');
for(let y=0;y<180;y++)for(let x=0;x<320;x+=2){const r=M.random()*255|0;g.fillStyle=`rgb(${r},${r},${r})`;g.fillRect(x,y,2,1)}
const s=document.createElement('canvas');s.width=2;s.height=4;g=s.getContext('2d');g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,2,2,2);sl=c.createPattern(s,'repeat')}
let tube;
function V(c,v,x,y,w,h,bd){
 if(v.readyState<2)return;
 const sh=826,sw=sh*w/h,sx=865-sw/2;
 // One source pass. Split only the display signal into non-overlapping raster bands.
 if(!tube){tube=document.createElement('canvas');tube.width=1280;tube.height=720}
 const sc=tube.getContext('2d');
 sc.drawImage(v,sx,0,sw,sh,0,0,w,h);
 sc.fillStyle='rgba(0,155,118,.13)';sc.fillRect(0,0,w,h);
 for(const [a,e,d] of bd||[[y,y+h,0]])if(e>a)c.drawImage(tube,0,a-y,w,e-a,x+d,a,w,e-a)
}
function T(c,s,x,y,z,col,bg){c.font=`900 ${z}px ${HF}`;if(bg){const w=c.measureText(s).width;c.fillStyle=bg;c.fillRect(x-8,y-z*.9,w+16,z*1.12)}
c.shadowColor=col;c.shadowBlur=6;c.fillStyle=col;c.fillText(s,x,y);c.shadowBlur=0}
function knob(c,x,y,r,a,n){c.strokeStyle='#8a7a66';c.lineWidth=2;for(let i=0;i<n;i++){const q=-3.77+i*4.4/(n-1),o=r+(i%4?14:22);
c.beginPath();c.moveTo(x+M.cos(q)*(r+8),y+M.sin(q)*(r+8));c.lineTo(x+M.cos(q)*o,y+M.sin(q)*o);c.stroke()}
const g=c.createRadialGradient(x-r*.3,y-r*.4,2,x,y,r);g.addColorStop(0,'#7a726a');g.addColorStop(.6,'#2b2724');g.addColorStop(1,'#0c0b0a');
c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.save();c.translate(x,y);c.rotate(a);c.strokeStyle='rgba(0,0,0,.5)';
for(let i=0;i<36;i++){c.rotate(M.PI/18);c.beginPath();c.moveTo(r*.82,0);c.lineTo(r,0);c.stroke()}c.fillStyle='#e8dcc0';c.fillRect(-3,-r*.9,6,r*.5);c.restore()}
function body(c,t,b,P){let a1=-1.4*(1-E(t/.878));for(const x of b)if(x>=1.9&&x<=2.8)a1+=.5*E((t-x)/.12);a1+=2.4*E((t-8.962)/.3);
const a2=-.9+1.8*E((t-8.962)/.4)-(t<8.962?.6*E((t-7.114)/.6):0);
let g=c.createLinearGradient(0,34,0,654);g.addColorStop(0,'#3d2c20');g.addColorStop(.5,'#23180f');g.addColorStop(1,'#110b07');
c.fillStyle=g;c.beginPath();c.roundRect(70,34,1140,620,40);c.fill();c.strokeStyle='rgba(255,200,150,.05)';c.lineWidth=2;
for(let i=0;i<26;i++){const y=48+i*23;c.beginPath();c.moveTo(72,y);c.bezierCurveTo(400,y-8+M.sin(i)*12,800,y+12,1208,y);c.stroke()}
c.fillStyle='#0d0d0f';c.beginPath();c.roundRect(98,52,800,518,44);c.fill();c.strokeStyle='#4a4038';c.lineWidth=3;c.stroke();
c.fillStyle='#1a1512';c.beginPath();c.roundRect(918,52,268,580,20);c.fill();knob(c,1052,200,76,a1,24);knob(c,1052,375,44,a2,12);
c.fillStyle='#050404';for(let i=0;i<9;i++)c.fillRect(950,460+i*17,204,7);for(let i=0;i<40;i++)c.fillRect(110+i*19.5,588,9,48);
c.fillStyle=`rgba(255,40,30,${.7+.3*P})`;c.shadowColor='#f22';c.shadowBlur=8+8*P;c.beginPath();c.arc(958,108,6,0,7);c.fill();c.shadowBlur=0}
window.styles[5]={name:"深夜劫持台",line:"你被困在一台老电视里，画面错位、信号收窄，说到“大片感”才冲出荧屏。",
later:"旋钮一转，电视边框退出画面。「搭配音乐录屏」的选曲区占满屏幕，荧光绿框跟着鼠标选歌，操作结束再切台。",
draw(c,v,t,b){if(!nz)init(c);c.textAlign='left';c.textBaseline='alphabetic';
const P=M.exp(-(t-L(b,t))*8),f=E((t-11.72)/.5),X=118*(1-f),Y=72*(1-f),w=760+520*f,h=478+242*f,fy=y=>Y+h*y/827,q=M.exp(-M.max(0,t-4.346)*5),fr=M.floor(t*24);
c.fillStyle='#060509';c.fillRect(0,0,W,H);
if(f<1){const a=w/760,d=h/478;c.setTransform(a,0,0,d,X-118*a,Y-72*d);body(c,t,b,P);c.setTransform(1,0,0,1,0,0)}
c.save();c.beginPath();c.roundRect(X,Y,w,h,34*(1-f));c.clip();c.fillStyle='#000';c.fillRect(X,Y,w,h);
let bd=null,na=t<.878?.24:t<1.92?.09:t<7.114?.058:t<8.962?.16:.04;
if(t<.878){
const lock=1-E(t/.878),roll=Y+h*(.05+.85*E(t/.878));
V(c,v,X,Y,w,h);
c.globalAlpha=.6*lock;c.drawImage(nz,0,fr*11%120,320,26,X,roll-19,w,38);c.globalAlpha=1;
}else{
if(t>=1.92&&t<2.75){const A=26*(1-(t-1.92)/.83);bd=[];for(let i=0;i<12;i++)bd.push([Y+i*h/12,Y+(i+1)*h/12,(i>=3&&i<=8?0:A*M.sin(i*1.9+t*11))])}
if(t>=4.346&&t<5.2){const ct=fy(600);bd=[[Y,ct,-70*q-5],[ct,Y+h,70*q+5]];na+=.13*q}
if(t>=7.114&&t<8.962){bd=[];for(let i=0;i<16;i++)bd.push([Y+i*h/16,Y+(i+1)*h/16,(i>=4&&i<=10?0:7*M.sin(i*.8+t*5))])}
V(c,v,X,Y,w,h,bd)}
c.globalAlpha=na;c.drawImage(nz,fr*97%160,fr*53%90,160,90,X,Y,w,h);c.globalAlpha=1;
if(t>=5.2&&t<7.08){c.fillStyle='rgba(0,0,0,.22)';for(let y=Y;y<Y+h;y+=24)c.fillRect(X,y,w,6)}
const s=t>=7.114&&t<9.3?E((t-7.114)/.6)*(1-E((t-8.962)/.25)):0;
if(s>0){const a=(fy(190)-Y)*s,e=(Y+h-fy(580))*s;c.fillStyle='#030303';c.fillRect(X,Y,w,a);c.fillRect(X,Y+h-e,w,e);
c.globalAlpha=.35;c.drawImage(nz,0,fr*31%90,320,40,X,Y+a-14,w,14);c.drawImage(nz,0,fr*17%90,320,40,X,Y+h-e,w,14);c.globalAlpha=1;
c.fillStyle='rgba(200,255,220,.8)';c.fillRect(X,Y+a-2,w,2);c.fillRect(X,Y+h-e,w,2);if(t>=7.76)T(c,'看不下去',X+24,Y+a-22,52,'#9dffb5')}
if(t>=8.962&&t<9.8){c.fillStyle=`rgba(225,255,235,${ .16*M.exp(-(t-8.962)*6)})`;c.fillRect(X,Y,w,h)}
const tx=X+28;
if(t<1.92)T(c,'?',tx,Y+250,168+32*E((t-b[0])/.14),'#ffe14d');
if(t>=.94&&t<1.92)T(c,'这种感觉',tx,Y+330,44,'#000','#4de8ff');
if(t>=2.75&&t<3.6)T(c,'很认真',tx,Y+260,70,'#ffe14d');
if(t>=4.36&&t<5.2){c.globalCompositeOperation='screen';T(c,'剪',tx-14*q-4,Y+330,210,'#f33');T(c,'剪',tx+14*q+4,Y+330,210,'#3ff');c.globalCompositeOperation='source-over'}
if(t>=5.2&&t<7.08)[['干',5.68,0,0],['巴',5.726,1,0],['巴',5.95,2,0],['念',6.28,0,1],['稿',6.412,1,1]].forEach(([z,k,i,j])=>{if(t>=k)T(c,z,tx+i*80,Y+190+j*96,62,j?'#fff':'#000',j?'#d0208a':'#ffe14d')});
if(t>=10.1&&t<11.72)T(c,'普通原片',tx,Y+300,50,'#fff','rgba(0,40,160,.85)');
const rgb=(z,x,y,n,o)=>{c.globalCompositeOperation='screen';T(c,z,x-o,y,n,'#f22');T(c,z,x+o,y,n,'#2ff');c.globalCompositeOperation='source-over'};
if(t>=11.8&&t<12.72)rgb('大片感',X+w*.03,Y+h*.42,w*.11,3+16*M.exp(-(t-11.8)*6));
if(t>=13.94)rgb('玄学',40,330,170,t<14.032?14:2+12*M.exp(-(t-14.032)*7));
c.fillStyle=sl;c.fillRect(X,Y,w,h);
if(f<1){
const reflection=c.createLinearGradient(0,Y,0,Y+h*.22);
reflection.addColorStop(0,'rgba(220,255,250,.25)');reflection.addColorStop(1,'rgba(255,255,255,0)');
c.fillStyle=reflection;c.fillRect(X,Y,w,h*.22);
c.strokeStyle='#b7f7e84d';c.lineWidth=4;c.beginPath();c.roundRect(X+6,Y+5,w-12,h-10,31*(1-f));c.stroke();
}
const rb=Y+(t*140)%(h+200)-100,gg=c.createLinearGradient(0,rb,0,rb+100);gg.addColorStop(0,'rgba(220,255,230,0)');gg.addColorStop(.5,'rgba(220,255,230,.06)');gg.addColorStop(1,'rgba(220,255,230,0)');c.fillStyle=gg;c.fillRect(X,rb,w,100);
const vg=c.createRadialGradient(X+w/2,Y+h/2,h*.4,X+w/2,Y+h/2,w*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.7)');c.fillStyle=vg;c.fillRect(X,Y,w,h);
c.fillStyle='rgba(255,255,255,.04)';c.beginPath();c.moveTo(X,Y);c.lineTo(X+w*.55,Y);c.lineTo(X+w*.25,Y+h);c.lineTo(X,Y+h);c.fill();c.restore()}};
})();
