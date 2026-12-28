// 《银幕首映》编号2 · Claude · 逐句分镜表（时间按口播秒数）
// 1 | 0.00 你有没有这种感觉？   | 黑暗奢华剧院，从中排座位看出去：宽银幕约占画面宽度的88%，正在放口播；两侧是暗红丝绒大幕，顶上是幕檐和金边，前景是椅背的剪影。镜头极慢推近，0.878 强拍时投影光束亮一下再收住
// 2 | 1.92 明明拍的时候很认真   | 切近银幕，人物胸像更大，暖色自然光。推近在 2.72「很认真」落定，然后不动
// 3 | 3.60 结果一剪出来        | 3.646 起镜头后撤，露出更多空座椅；4.346「剪」那一拍，银幕画面直接切成冷调的放映样片
// 4 | 5.20 还是像干巴巴地念稿   | 冷调样片不动，空座椅泛着冷光。5.68 银幕右上角投出「干巴巴」，6.28 下面再出「念稿」
// 5 | 7.08 连自己都看不下去     | 7.80 起像人往座位里一缩：椅背升起，镜头往下压，银幕光变暗，然后停住
// 6 | 8.80 其实呢，把一条普通原片 | 直接回到自然色的全屏原片，镜头不动
// 7 | 11.24 剪成有大片感        | 11.72 投影灯点亮（全片唯一一次转场），原片冲成铺满整个画面的首映大银幕；暮色天际线在人物背后亮起，暖金色光晕洒到前排椅背上，11.954 落定，双手张开在银幕里
// 8 | 12.72 真没你想象中的那么玄学 | 镜头缓缓后拉，露出整座剧院。13.94 幕檐中间的铜牌刻出「玄学」，场灯回暖；14.26 一笔划掉
(()=>{
const C=x=>x<0?0:x>1?1:x,S3=x=>(x=C(x),x*x*(3-2*x)),O3=x=>1-Math.pow(1-C(x),3),L=(a,b,k)=>a+(b-a)*k,AR=1.9;
const GR={nat:"contrast(1.05) saturate(1.06)",cold:"sepia(.22) hue-rotate(178deg) saturate(.34) contrast(.86) brightness(.9)",pre:"contrast(1.15) saturate(1.22) sepia(.1) brightness(1.05)"};
const SP={nat:[255,214,172],cold:[138,178,232],pre:[255,184,110]};
const rg=(p,a)=>`rgba(${p[0]},${p[1]},${p[2]},${a})`;
let TX=null;
function tex(){ // 丝绒褶皱纹理，只建一次
  if(TX)return TX;const k=document.createElement("canvas");k.width=260;k.height=720;
  const g=k.getContext("2d"),lg=g.createLinearGradient(0,0,260,0);
  for(let i=0;i<=64;i++){const p=i/64,s=.5+.5*Math.cos(p*Math.PI*13+Math.sin(p*7)*1.1);
    lg.addColorStop(p,`rgb(${26+s*100|0},${3+s*14|0},${7+s*15|0})`);}
  g.fillStyle=lg;g.fillRect(0,0,260,720);const vg=g.createLinearGradient(0,0,0,720);
  [[0,.6],[.3,0],[.8,.12],[1,.75]].forEach(([p,a])=>vg.addColorStop(p,`rgba(0,0,0,${a})`));
  g.fillStyle=vg;g.fillRect(0,0,260,720);return TX=k;}
function st(t){ // 每一帧只由 t 决定
  const s={S:1120,cy:360,z:1.25,g:"nat",lift:0,dim:1,lamp:0,house:0};
  if(t<1.92){s.S=L(1120,1150,S3(t/1.92));s.lamp=t>=.878?Math.exp(-(t-.878)*3):0;}
  else if(t<3.6){s.S=1240;s.cy=372;s.z=L(1.3,1.5,O3((t-1.92)/.8));s.lift=10;}
  else if(t<5.2){const k=S3((t-3.646)/.7);s.S=L(1240,1040,k);s.cy=L(372,350,k);s.z=L(1.5,1.2,k);s.lift=L(10,0,k);if(t>=4.346)s.g="cold";}
  else if(t<8.8){const k=S3((t-7.8)/.9);s.S=1040;s.z=1.2;s.g="cold";s.cy=L(350,326,k);s.lift=L(0,-70,k);s.dim=L(1,.6,k);}
  else if(t<11.72)return null;
  else if(t<12.72){s.S=L(1480,1310,O3((t-11.72)/.234))-20*S3((t-11.954)/.766);s.cy=356;s.z=1.2;s.g="pre";s.lift=-10;s.lamp=1.4*Math.exp(-(t-11.72)*4);}
  else{const k=S3((t-12.72)/1.1);s.S=L(1290,1080,k);s.cy=L(356,370,k);s.z=1.2;s.g="pre";s.lift=L(-10,0,k);s.house=S3((t-13.9)/.5);}
  return s;}
function glow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rg(col,a));g.addColorStop(1,rg(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
const upholstery=new Map();
function seats(c,s,sp,yb){
  const tone=Math.round((.5*s.dim+.6*s.house+.3*s.lamp)*14)/14;
  const key=s.g+tone;
  if(!upholstery.has(key)){
    const seat=document.createElement('canvas');seat.width=1280;seat.height=280;
    seatRow(seat.getContext('2d'),{lamp:0,lift:0,dim:tone*2,house:s.house},sp,34);
    upholstery.set(key,seat);
  }
  c.drawImage(upholstery.get(key),0,yb-34+s.lift)
}
function seatRow(c,s,sp,yb){ // 透视排列的丝绒座椅和走道灯
  const br=.35+.5*s.dim+.6*s.house+.3*s.lamp,y0=yb-34+s.lift;
  for(let r=0;r<5;r++){
    const sw=56+r*18+r*r*10,sh=sw*.82,yt=y0+r*20+r*r*15;if(yt>724)break;
    const ax=640-170-r*130,gap=sw*.8,g=c.createLinearGradient(0,yt,0,yt+sh);
    g.addColorStop(0,`rgb(${Math.min(255,60+sp[0]*.35*br)|0},${18+sp[1]*.12*br|0},${20+sp[2]*.1*br|0})`);
    g.addColorStop(.22,"rgb(78,12,18)");g.addColorStop(1,"rgb(6,1,2)");c.fillStyle=g;
    for(const d of[-1,1])for(let px=ax+d*gap/2;px>-sw&&px<1280+sw;px+=d*sw*1.04){
      const x0=d>0?px:px-sw;c.beginPath();c.roundRect(x0+2,yt,sw-4,sh*1.6,[sw*.32,sw*.32,3,3]);c.fillStyle=g;c.fill();
      const sheen=c.createLinearGradient(x0,0,x0+sw,0);
      sheen.addColorStop(0,'rgba(0,0,0,.58)');sheen.addColorStop(.16,'rgba(70,0,14,.08)');sheen.addColorStop(.78,'rgba(70,0,14,.1)');sheen.addColorStop(1,'rgba(0,0,0,.66)');
      c.fillStyle=sheen;c.fill();c.strokeStyle='rgba(225,105,76,.16)';c.lineWidth=1.5;
      c.beginPath();c.roundRect(x0+7,yt+5,sw-14,sh*1.5,[sw*.22,sw*.22,2,2]);c.stroke();}
    c.save();c.globalCompositeOperation="lighter";glow(c,ax,yt+sh*1.1,14+r*6,[255,170,90],.55+.3*s.house);c.restore();}}
// 首映镜头。远景在初次载入时建一次，表演和双手的轮廓仍取自当前帧。
let dusk;
function buildSet(){
  if (dusk) return dusk;
  dusk=document.createElement('canvas'); dusk.width=1520;dusk.height=800;
  const b=dusk.getContext('2d',{alpha:false});
  let seed=8417;
  const rn=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const sky=b.createLinearGradient(0,0,0,700);
  [[0,'#0b1d31'],[.31,'#35536a'],[.53,'#ab7770'],[.68,'#ffa95f'],[.75,'#fdc789'],[1,'#6c3930']].forEach(v=>sky.addColorStop(...v));
  b.fillStyle=sky;b.fillRect(0,0,1520,800);
  // 长焦暮色，远处的云带和灰尘。
  for(let i=0;i<240;i++){
    const x=rn()*1800-140,y=rn()*470,w=20+rn()*280;
    b.save();b.translate(x,y);b.rotate(-.02);b.scale(1,.008+rn()*.047);
    glow(b,0,0,w,rn()<.4?[238,154,107]:[10,28,55],.03+rn()*.10);b.restore()
  }
  glow(b,1080,421,500,[255,154,88],.69);
  glow(b,1080,421,240,[255,188,101],.9);
  glow(b,1080,421,98,[255,239,175],.9);
  b.beginPath();b.arc(1080,421,28,0,2*Math.PI);b.fillStyle='#ffefbf';b.fill();
  const towers=[['#665361','#775a5b'],['#363b4d','#4a4148'],['#172837','#243243'],['#0c1721','#152331']];
  for(let z=0;z<4;z++){
    for(let l=-14;l<1540;){
      const w=10+rn()*(17+23*z),period=3+z*2;
      let top=460+z*64-rn()*(82+84*z);
      if(z===2&&l<347&&l+w>=347)top=165;
      if(z===3&&l<1305&&l+w>=1305)top=221;
      if(Math.abs(l-1080)<155)top=Math.max(top,456+rn()*75);
      const high=top<298;
      b.fillStyle=towers[z][0];b.fillRect(l,top,w,850-top);
      const side=l<1040?l+w*.77:l;
      b.fillStyle=towers[z][1];b.fillRect(side,top,w*.23,850-top);
      b.fillStyle='rgba(255,183,103,'+(.14+rn()*.18)+')';b.fillRect(l<1040?l+w-2:l,top,1+rn()*2,725-top);
      b.fillStyle=towers[z][0];b.fillRect(l+w*.2,top-7,w*.55,8);
      if(high||rn()<.22){
        const tip=high?58:18;
        if(high)b.fillRect(l+w*.32,top-19,w*.36,19);
        b.fillRect(l+w*.5,top-tip,2,tip);
        b.fillStyle='#ff6845';b.fillRect(l+w*.5,top-tip,2.5,2.5);
        glow(b,l+w*.5,top-tip,6,[255,77,38],.6);
      }
      for(let a=l+3;a<l+w-period*.6;a+=period){
        for(let h=top+7;h<795;h+=period*1.38){
          if(rn()<.57)continue;
          const col=rn()>.37?[255,190,110]:[166,202,224];
          b.fillStyle=rg(col,.08+rn()*.69);b.fillRect(a,h,period*.48,period*.53);
          if(rn()>.94)glow(b,a,h,period*1.3,col,.44)
        }
      }
      l+=w+rn()*5
    }
    glow(b,1055,494,450-z*48,[255,150,72],.32);
  }
  const base=b.createLinearGradient(0,480,0,800);base.addColorStop(0,'#07132300');base.addColorStop(1,'#020911ec');b.fillStyle=base;b.fillRect(0,480,1520,320);
  for(let i=0;i<165;i++){
    const x=rn()*1530,y=550+rn()*242,r=(y-545)*.046*rn()+1,col=rn()>.32?[255,161,68]:[126,206,255];
    glow(b,x,y,r*3,col,.42);b.beginPath();b.arc(x,y,r,0,Math.PI*2);b.fillStyle=rg(col,.2+rn()*.58);b.fill()
  }
  // 预先对城市远景作轻度失焦，近处保留发丝。
  const soft=document.createElement('canvas');soft.width=760;soft.height=400;
  soft.getContext('2d').drawImage(dusk,0,0,760,400);
  b.filter='blur(1.6px)';b.drawImage(soft,0,0,1520,800);b.filter='none';
  return dusk
}
function gala(c,v,H,x,y,w,h,t){
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 const slide=O3((t-11.72)/1.9);
 c.drawImage(dusk,x-w*(.024+.016*slide),y-h*.028,w*1.06,h*1.06);
 const scale=h/711,px=640-865*scale,py=y+h*.074-258*scale;
 const p=H.person(v);
 c.filter='contrast(1.08) saturate(1.02) brightness(.95) sepia(.13)';
 c.drawImage(p,px,py,1920*scale,1080*scale);c.filter='none';
 c.globalCompositeOperation='soft-light';
 const tone=c.createLinearGradient(640-w*.21,0,640+w*.22,0);
 tone.addColorStop(0,'#224263');tone.addColorStop(.55,'#937364');tone.addColorStop(1,'#ffb159');
 c.fillStyle=tone;c.fillRect(x,y,w,h);
 c.globalCompositeOperation='screen';
 glow(c,640+w*.19,y+h*.505,h*.3,[255,146,58],.24);
 c.restore()
}

window.films=window.films||{};
window.films[2]={
  name: "银幕首映",
  line: "从红丝绒座椅间望向银幕，双手一张，身后的窗帘换成落日下的城市天际线。",
  later: "银幕铺满画面后接上录屏。操作过程连续播放，完成时拉回放映厅看结果。",
  draw(c,v,t,b,H){
    buildSet();const s=st(t);
    if(!s){H.shot(c,v,{cx:640,top:52,height:900});return;} // 8.80–11.72 自然全屏原片
    const w=s.S,h=w/AR,x=640-w/2,y=s.cy-h/2,sp=SP[s.g],T=tex();
    c.save();
    let g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,"#070405");g.addColorStop(1,"#020101");
    c.fillStyle=g;c.fillRect(0,0,1280,720);
    // 两侧大幕 + 幕檐 + 金边
    c.drawImage(T,x-300,y-90,306,900);
    c.save();c.translate(x+w,0);c.scale(-1,1);c.drawImage(T,-300,y-90,306,900);c.restore();
    c.drawImage(T,0,0,260,240,x-320,y-92,w+640,80);
    g=c.createLinearGradient(0,y-14,0,y-10);g.addColorStop(0,"#f0d08a");g.addColorStop(1,"#6a4a1c");
    c.fillStyle=g;c.fillRect(x-320,y-14,w+640,4);
    // 墙面微光与银幕溢光
    c.save();c.globalCompositeOperation="lighter";
    glow(c,x-110,y+h*.85,170,[255,168,100],.1+.3*s.house);glow(c,x+w+110,y+h*.85,170,[255,168,100],.1+.3*s.house);
    const sg=c.createRadialGradient(640,s.cy,w*.35,640,s.cy,w*.9);
    sg.addColorStop(0,rg(sp,.3*s.dim*(1+s.lamp*.6)));sg.addColorStop(1,rg(sp,0));c.fillStyle=sg;c.fillRect(0,0,1280,720);
    c.restore();
    // 银幕：黑丝绒遮边 + 真人画面裁切
    c.fillStyle="#000";c.fillRect(x-8,y-8,w+16,h+16);
    const cw=Math.min(1920,1080*AR)/s.z,ch=cw/AR,cx=Math.max(0,Math.min(1920-cw,865-cw/2)),cy=Math.max(0,Math.min(1080-ch,251-ch*.066));
    if(s.g==="pre")gala(c,v,H,x,y,w,h,t);
    else {c.filter=GR[s.g];c.drawImage(v,cx,cy,cw,ch,x,y,w,h);c.filter="none";}
    const fg=c.createRadialGradient(640,s.cy,h*.3,640,s.cy,w*.62);
    fg.addColorStop(0,"rgba(0,0,0,0)");fg.addColorStop(1,"rgba(0,0,0,.32)");c.fillStyle=fg;c.fillRect(x,y,w,h);
    if(s.dim<1){c.fillStyle=`rgba(0,0,0,${1-s.dim})`;c.fillRect(x,y,w,h);}
    if(s.g==="pre"&&s.lamp>0){c.save();c.globalCompositeOperation="lighter";c.fillStyle=`rgba(255,220,170,${s.lamp*.055})`;c.fillRect(x,y,w,h);c.restore();}
    // 冷调样片上的投影字：只在关键词说出口那一刻出现
    if(t>=5.68&&t<7.08){c.shadowColor="#081728";c.shadowBlur=9;c.font='700 53px "Heiti SC","PingFang SC"';c.textAlign="right";c.textBaseline="alphabetic";
      c.fillStyle=`rgba(215,230,245,${.85*s.dim*C((t-5.68)/.12)})`;c.fillText("干巴巴",x+w-44,y+84);
      if(t>=6.28){c.fillStyle=`rgba(215,230,245,${.85*s.dim*C((t-6.28)/.12)})`;c.fillText("念稿",x+w-44,y+148);} c.shadowBlur=0;c.shadowColor='transparent';}
    // 投影光束：从身后放映窗打向银幕
    c.save();c.globalCompositeOperation="lighter";
    for(const[q,sp2,a]of[[70,.6,.05],[26,.4,.07]]){
      const bg=c.createLinearGradient(0,-40,0,y+h*sp2),ba=(a+.03*s.lamp)*s.dim;
      bg.addColorStop(0,rg(sp,ba*1.6));bg.addColorStop(1,rg(sp,0));c.fillStyle=bg;c.beginPath();
      c.moveTo(640-q,-40);c.lineTo(640+q,-40);c.lineTo(640+w*(q>40?.5:.3),y+h*sp2);c.lineTo(640-w*(q>40?.5:.3),y+h*sp2);c.fill();}
    c.restore();
    // 地面与座椅
    g=c.createLinearGradient(0,y+h,0,720);g.addColorStop(0,"#0b0405");g.addColorStop(1,"#000");
    c.fillStyle=g;c.fillRect(0,y+h+8,1280,720);
    seats(c,s,sp,y+h);
    // 幕檐铜牌：13.94 才刻出「玄学」，14.26 划掉
    if(t>=13.91){const pw=200,py=y-75;g=c.createLinearGradient(0,py,0,py+56);
      g.addColorStop(0,"#e9c684");g.addColorStop(.5,"#8a6730");g.addColorStop(1,"#5a3f1c");
      c.fillStyle=g;c.fillRect(640-pw/2,py,pw,56);c.strokeStyle="rgba(255,230,170,.5)";c.lineWidth=1;c.strokeRect(640-pw/2+4,py+4,pw-8,48);
      if(t>=13.94){c.globalAlpha=C((t-13.94)/.15);c.font='700 38px "Songti SC"';c.textAlign="center";c.textBaseline="middle";
        c.fillStyle="#2a1808";c.fillText("玄学",640,py+29);const k=C((t-14.26)/.2);
        if(k>0){c.strokeStyle="#8e1a16";c.lineWidth=4;c.beginPath();c.moveTo(598,py+29);c.lineTo(598+84*k,py+28);c.stroke();}
        c.globalAlpha=1;}}
    // 镜头暗角
    const vg=c.createRadialGradient(640,360,320,640,360,820);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.55)");
    c.fillStyle=vg;c.fillRect(0,0,1280,720);
    c.restore();}};
})();
