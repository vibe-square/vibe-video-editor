// 分镜6：0黑台单束顶光开光圈罩脸，巨型问号出框，竖排小字“这种感觉”｜1.92光刃横划，2.75“很认真”字距逐拍收紧｜4.35巨字“剪”砸下，4.57斜刀劈开字与画面｜5.2稿纸方格逐拍落“干巴巴/念稿”｜7.11两扇巨型黑景片合拢夹脸，竖刻“看不下去”｜8.96景片升空满台亮起，留白小字“普通原片”｜11.72体积光斜照+推镜，巨字“大片感”｜12.87灯排降下收光，13.94“玄学”描边后实填
(()=>{
const M=Math,W=1280,H=720,cl=(x,a,b)=>M.min(b,M.max(a,x)),E=x=>1-M.pow(1-cl(x,0,1),3),SG='"Songti SC",serif',HT='"Heiti SC","PingFang SC",sans-serif';
function V(c,v,z,dx,dy){if(v.readyState<2)return;const sh=827/z,sw=sh*16/9,sx=cl(865-sw*.59,0,1920-sw),sy=cl(390-sh/2,0,827-sh);c.drawImage(v,sx,sy,sw,sh,dx,dy,W,H)}
function T(c,s,x,y,z,f,col,a,st){c.globalAlpha=cl(a,0,1);c.font=`${f==HT?900:600} ${z}px ${f}`;if(st){c.lineWidth=st;c.strokeStyle=col;c.strokeText(s,x,y)}else{c.fillStyle=col;c.fillText(s,x,y)}c.globalAlpha=1}
function beam(c,a,y,x1,x2,x3,x4){c.globalCompositeOperation='lighter';const g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,`rgba(255,238,210,${a})`);g.addColorStop(1,'rgba(255,238,210,0)');
c.fillStyle=g;c.beginPath();c.moveTo(x1,y);c.lineTo(x2,y);c.lineTo(x3,H);c.lineTo(x4,H);c.fill();c.globalCompositeOperation='source-over'}
window.styles[6]={name:"光影巨字",line:"一束顶光照住你，巨大的“剪”字被斜刀劈开，两面黑墙合拢，再被整排舞台灯拉起。",
later:"两面黑墙向外滑开，「粗剪录屏」的指令区原色铺开。光束从输入框移到生成结果，只压暗无关区域，全程保留操作过程。",
draw(c,v,t,b){c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#000';c.fillRect(0,0,W,H);
const z=1+.1*E((t-11.72)/.6),cu=t>4.5&&t<5.3?E((t-4.568)/.18)*(1-E((t-5.03)/.2)):0,
cut=()=>{c.beginPath();c.moveTo(-10,-10);c.lineTo(600,-10);c.lineTo(250,730);c.lineTo(-10,730);c.clip()};
V(c,v,z,0,0);if(cu>0){c.save();cut();c.fillStyle='rgba(28,12,7,'+(.72*cu)+')';c.fillRect(0,0,600,720);c.restore()}
let D=.92,r=320+120*E((t-.188)/.3);
if(t>8.9){const f=E((t-8.962)/.6);D-=.5*f;r+=480*f}
if(t>12.8){const f=E((t-12.874)/.5);D+=.5*f;r-=540*f}
const g=c.createRadialGradient(753,335,r*.35,753,335,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${D})`);c.fillStyle=g;c.fillRect(0,0,W,H);
if(t<1.92){beam(c,.13+.07*E((t-b[0])/.3),-50,624,838,1140,310);T(c,'?',230,558,718,SG,'#ffefcf',.55+.4*E((t-b[0])/.25),4);for(let i=0;i<4;i++){const a=E((t-.94-i*.06)/.2);T(c,'这种感觉'[i],470,175+i*44-(1-a)*16,30,SG,'#fff',a)}}
if(t>=1.92&&t<3.6){c.fillStyle='#fff';c.fillRect(0,436,600*E((t-1.92)/.35),2);
const sp=165+45*(1-E((t-2.75)/.18))+30*(1-E((t-2.95)/.15));for(let i=0;i<3;i++)T(c,'很认真'[i],300+(i-1)*sp,420,160,SG,'#fff',t<2.75?0:E((t-2.75)/.12))}
if(t>=4.36&&t<5.2){const k=1+.043*(1-E((t-4.36)/.14));
for(const s of[0,1]){c.save();if(s){c.beginPath();c.moveTo(600,-10);c.lineTo(1280,-10);c.lineTo(1280,730);c.lineTo(250,730);c.clip()}else cut();
c.translate(300+(s?12:-40)*cu,540+(s?-18:32)*cu);c.scale(k,k);T(c,'剪',0,0,493,HT,'#eee',1);c.restore()}
if(t>4.568){c.strokeStyle=`rgba(255,255,255,${M.exp(-(t-4.568)*5)})`;c.lineWidth=2;c.beginPath();c.moveTo(600,-10);c.lineTo(250,730);c.stroke()}}
if(t>=5.2&&t<7.08){const u=E((t-5.2)/.35);c.strokeStyle='rgba(210,70,50,.7)';c.lineWidth=1.5;c.beginPath();
for(let i=0;i<5;i++){c.moveTo(40+i*130,100);c.lineTo(40+i*130,100+390*u)}for(let j=0;j<4;j++){c.moveTo(40,100+j*130);c.lineTo(40+520*u,100+j*130)}c.stroke();
[['干',5.68,0,0],['巴',5.726,1,0],['巴',5.95,2,0],['念',6.28,0,1],['稿',6.412,1,1]].forEach(([s,k,i,j])=>{const a=E((t-k)/.08);T(c,s,105+i*130,208+j*130-(1-a)*24,110,SG,'#f4efe4',t<k?0:a)})}
if(t>=7.08&&t<9.6){const u=E((t-7.114)/.5),up=E((t-8.962)/.45)*760,lr=584*u,rl=1280-350*u;
c.fillStyle='#0c0c0c';c.fillRect(lr-700,-up,700,H);c.fillRect(rl,-up,400,H);c.fillStyle='rgba(255,235,210,.35)';c.fillRect(lr-2,-up,2,H);c.fillRect(rl,-up,2,H);
for(let i=0;i<4;i++)T(c,'看不下去'[i],lr-270,-up+188+i*122,118,HT,'#b1aca2',t<7.76?0:E((t-7.76-i*.05)/.15))}
if(t>=10.1&&t<11.72){c.fillStyle='rgba(255,255,255,.8)';c.fillRect(80,330,320*E((t-10.1)/.35),1);for(let i=0;i<4;i++)T(c,'普通原片'[i],110+i*64,312,40,SG,'#e8e8e8',E((t-10.1-i*.05)/.25))}
if(t>=11.72&&t<13.4){beam(c,.25*E((t-11.72)/.4)*(1-E((t-12.874)/.4)),-10,560,760,1120,330);
if(t>=11.8){const a=1-E((t-12.874)/.4),k=1+.095*(1-E((t-11.8)/.22));c.save();c.translate(256,535);c.scale(k,k);T(c,'大',0,0,492,SG,'#fff',a);c.restore();
T(c,'片',546,260,87,SG,'#fff',t<11.954?0:a*E((t-11.954)/.15));T(c,'感',546,360,87,SG,'#fff',t<12.18?0:a*E((t-12.18)/.15))}}
if(t>=12.874){const y=-20+140*E((t-12.874)/.5);beam(c,.18,y,640,870,1020,490);c.fillStyle='#1a1a1a';c.fillRect(420,y-8,700,10);
c.fillStyle='#fff3dc';c.shadowColor='#ffcf8a';c.shadowBlur=14;for(let i=0;i<9;i++){c.beginPath();c.arc(450+i*80,y+5,5,0,7);c.fill()}c.shadowBlur=0;
if(t>=13.94){const k=1+.08*(1-E((t-13.94)/.15));c.save();c.translate(300,470);c.scale(k,k);T(c,'玄学',0,0,250,SG,'#fff',1,1.5);T(c,'玄学',0,0,250,SG,'#fff',t<14.032?0:E((t-14.032)/.12));c.restore()}}}};
})();
