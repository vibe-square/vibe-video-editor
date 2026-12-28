// 撕纸放映社 ｜ 以粗糙的纸边、复印网点和荧光朱红油墨贯穿
// 时间    口播            分镜
// 0       这种感觉        黑白人物被整块剪下，问号旁边贴上两张大小不同的活字
// 1.92    拍的时候很认真  相纸在四个对焦角中放大，画上两道粗红线
// 3.60    结果一剪出来    剪刀沿虚线咬合，剪断黑色的纸面
// 5.20    干巴巴地念稿    人像移到右边，左侧僵硬的稿纸被盖上红印
// 7.08    看不下去        两张涂黑眼睛的纸挤向中间，保留脸部开口
// 8.80    普通原片        废纸翻走，摊开干净的底片，真人恢复原色
// 11.24   大片感          演员冲破印刷版，一左一右冲出大字
// 12.72   没那么玄学      抽掉衬纸，红笔划掉玄学
(() => {
  const ink='#151312', paper='#f5edda', pop='#ff3926', glue='#e1c78e', tau=Math.PI*2;
  const clamp=n=>Math.max(0,Math.min(n,1));
  const ease=n=>1-(1-clamp(n))**3;
  const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const cutCache=new Map();
  // Jagged contours are locked to paper coordinates, even mid-transition.
  function torn(points,seed,amount=1) {
    const key=seed+':'+points.join();
    if(cutCache.has(key))return cutCache.get(key);
    const r=rng(seed), path=new Path2D();
    path.moveTo(points[0],points[1]);
    for(let i=0;i<points.length;i+=2) {
      const x=points[i], y=points[i+1], a=points[(i+2)%points.length]-x, d=points[(i+3)%points.length]-y;
      const len=Math.hypot(a,d)||1;
      let drift=0;
      for(let j=0;j<len;j+=1+r()*3.8) {
        drift=drift*.82+(r()-.5)*4;
        const s=(drift+(r()-.5)*6)*amount;
        path.lineTo(x+(a*j-d*s)/len,y+(d*j+a*s)/len);
      }
      path.lineTo(x+a,y+d);
    }
    path.closePath();cutCache.set(key,path);return path;
  }
  const portrait=torn([695,463,674,367,689,291,725,236,786,201,895,196,973,220,1034,285,1056,353,1041,455,1010,491,1063,515,1157,639,1238,827,479,827,560,657,614,578,667,547,654,496],316,.91);
  let pulp, mesh;
  function prepare(c){
    if(pulp)return;
    const r=rng(934);
    function tile(w,draw){
      const sheet=document.createElement('canvas');sheet.width=sheet.height=w;
      const ctx=sheet.getContext('2d');draw(ctx);return c.createPattern(sheet,'repeat');
    }
    pulp=tile(640,k=>{
      for(let j=0;j<46000;j++){
        const dark=r()>.43;
        k.fillStyle=dark?'#241502':'#fffbe7';k.globalAlpha=.03+.29*r()**3;
        k.fillRect(r()*640,r()*640,.4+r()*1.6,.5+r()*1.8);
      }
      for(let j=0;j<1900;j++){
        k.fillStyle=r()>.4?'#fffbe7':'#241502';k.globalAlpha=.02+.26*r()**4;
        k.fillRect(r()*640,r()*640,r()**6*28+1,.4+r()*1.2);
      }
      for(let j=0;j<120;j++){
        k.fillStyle=j%2?'#fffbe7':'#241502';k.globalAlpha=.025*r();
        k.fillRect(r()*640,0,r()*7,640);
      }
    });
    mesh=tile(10,k=>{
      k.fillStyle=ink;k.beginPath();
      [[2.5,2.5],[7.5,7.5]].forEach(([x,y])=>{k.moveTo(x+2,y);k.arc(x,y,1.85,0,tau)});
      k.fill();
    });
  }
  function draw(c,v,t,b){
    prepare(c);
    const at=(s,d=.22)=>ease((t-s)/d), beat=(i,d)=>at(b[i],d);
    const enter=(s,d=.16)=> {
      const z=clamp((t-s)/d);return 1+2.1*(z-1)**3+1.1*(z-1)**2;
    };
    function group(x,y,rot,scale,f){
      if(scale<.001)return;
      c.save();c.translate(x,y);c.rotate(rot);c.scale(scale,scale);f();c.restore();
    }
    const fill=(col,path)=>{c.fillStyle=col;c.fill(path)};
    const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    function pen(d,col,width,p=1,len=1200){
      if(p<=0)return;
      c.save();c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';
      if(p<1)c.setLineDash([Math.max(1,p*len),len*2]);
      c.stroke(new Path2D(d));c.restore();
    }
    function sheet(w,h,col,k=1,shade=true){
      const path=torn([-w/2,-h/2,w/2,-h/2,w/2,h/2,-w/2,h/2],k,.79);
      if(shade){
        c.save();c.translate(6,9);fill('#13090066',path);c.translate(-5,-4);fill('#fff8e7',path);c.restore();
      }
      fill(col,path);
    }
    function type(s,x,y,size,color,font='PingFang SC',weight=950,width=999){
      c.font=weight+' '+size+'px "'+font+'", sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.lineJoin='round';c.strokeStyle=c.fillStyle=color;c.lineWidth=size*.032;
      c.strokeText(s,x,y,width);c.fillText(s,x,y,width);
    }
    function letter(s,x,y,z,rot,start,bg,fg,font){
      group(x,y,rot,enter(start),()=>{
        sheet(z*1.11,z*1.19,bg,s.charCodeAt(0));type(s,0,4,z,fg,font);
      });
    }
    function tape(x,y,rot,w){
      group(x,y,rot,1,()=>{
        c.globalAlpha*=.83;sheet(w,47,glue,89,false);
        for(let j=0;j<7;j++)rect(-w*.46,-20+j*6,w*.92,1,'#5b37132a');
      });
    }
    function star(x,y,size,color,n=12,angle=.3){
      group(x,y,angle,size,()=>{
        c.beginPath();for(let i=0;i<2*n;i++){
          const a=i*Math.PI/n, r=i%2?.63:1+.1*Math.sin(72*i);
          c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
        } c.closePath(); c.fillStyle=color;c.fill();
      });
    }
    function rays(){
      const r=rng(56);
      for(let j=0;j<32;j++){
        const a=j*tau/32;
        c.beginPath();c.moveTo(612,380);c.lineTo(612+960*Math.cos(a),380+960*Math.sin(a));
        const end=a+.03+r()*.13;
        c.lineTo(612+960*Math.cos(end),380+960*Math.sin(end));c.closePath();
        c.fillStyle=j%3?pop:paper;c.fill();
      }
    }
    function eye(x,y,rad,progress){
      group(x,y,rad,1,()=>{
        const d='M-120 0 Q-17 -104 123 2 Q-2 100 -120 0L-106 -5';
        fill(paper,new Path2D(d));pen(d,ink,9);
        c.beginPath();c.arc(0,0,47,0,tau);c.fillStyle=ink;c.fill();
        c.beginPath();c.arc(-10,-12,11,0,tau);c.fillStyle=paper;c.fill();
        for(let i=-2;i<=2;i++)pen('M'+(i*41)+' '+(-55+i*i*6)+' l'+(i*8)+' -24',ink,6);
        pen('M-140 22 L128 -57 L-128 47 L131 -17 L-76 72 L121 20',pop,22,progress,1350);
      });
    }
    function stampPortrait(x,y,size,rot,bw){
      group(x,y,rot,size,()=>{
        c.translate(-865,-390);c.lineJoin='round';
        c.save();c.translate(22,21);c.lineWidth=38;c.strokeStyle=ink;c.stroke(portrait);fill(ink,portrait);
        c.translate(-10,-2);c.lineWidth=29;c.strokeStyle=pop;c.stroke(portrait);c.restore();
        c.lineWidth=30;c.strokeStyle=paper;c.stroke(portrait);
        c.clip(portrait);
        c.save();if(bw)c.filter='grayscale(1) contrast(1.43) sepia(.16)';
        c.drawImage(v,420,0,890,826,420,0,890,826);c.restore();
        if(bw){c.globalAlpha=.19;rect(420,0,890,827,mesh);c.globalAlpha=1;}
      });
    }
    c.save();
    const focus=beat(8,.31), cut=beat(15,.25), split=at(4.36,.39), dry=beat(22,.36);
    const shut=beat(30,.34), restart=beat(38,.39), hero=beat(48,.38), last=beat(55,.36);
    const x=565-112*focus-24*cut+388*dry-177*shut-171*restart+171*hero-145*last;
    const size=1.02+.15*focus-.12*cut-.11*dry+.14*shut-.15*restart+.29*hero-.15*last;
    const rot=-.038+.064*focus-.06*cut+.075*dry-.037*shut-.022*restart+.022*hero;
    rect(0,0,1280,720,paper);
    // Each spread enters as a moving physical layer. The performer stays in one clip throughout.
    if(t<b[15]){
      group(122,329,-.22,1,()=>{sheet(398,1000,pop,12);rect(-196,-490,392,980,mesh)});
      group(1015,368,.23,1,()=>{sheet(653,1050,ink,3);});
      star(970,279,275+24*beat(0),pop,17);
      star(290,185,97,ink,9);
      group(280,191,-.24,1,()=>type('?',0,4,153,paper,'Arial Black'));
      if(focus){
        group(1410-411*focus,370,.08,1,()=>{sheet(754,1000,pop,58);rect(-368,-490,741,973,mesh)});
      }
    }else if(t<b[22]){
      rect(0,0,1280,720,pop);rect(0,0,1280,720,mesh);
      for(const side of [-1,1]) group(812+side*69*split,355+side*(248+68*split),-.13+side*.09*split,1,()=>{
        sheet(1750,494,ink,54+side);});
    }else if(t<b[38]){
      rect(0,0,1280,720,ink);
      group(1123,317,.22,1,()=>{sheet(660,1150,pop,93);rect(-326,-510,653,1020,mesh)});
      group(326-650*shut-619*(1-dry),354,-.07,1,()=>{
        group(-7,5,-.093,1,()=>sheet(480,480,'#cfb991',79));
        sheet(477,468,paper,71);
        for(let i=-7;i<8;i++)rect(-219,i*29,438,1.8,'#72634a73');
        for(let i=-6;i<7;i++)rect(-181+i*3,-221,1,440,i===0?'#a22423a8':'#fff1');
        for(let i=0;i<3;i++)rect(-159,-175+i*29,240+i*67,11,ink);
        tape(7,-225,.02,155);if(t>=5.68)type('干巴巴',27,-36,113,ink,'Songti SC',900,352);
      });
    }else{
      if(t<b[48]){
        group(420,336,-.035,1,()=>{
          sheet(739,718,ink,12);
          for(let i=-7;i<8;i++)for(const side of [-1,1])rect(side*327-18,i*51,36,27,paper);
          rect(-274,-299,548,598,'#c7bda8');rect(-274,-299,548,598,mesh);
        });
      }else{
        rect(0,0,1280,720,ink);rays();rect(0,0,1280,720,'#1007023d');
        star(635,365,245+117*hero,paper,20);
        if(last) group(643,1185-last*821,-.059,1,()=>{sheet(1530,827,paper,75);star(-512,23,263,pop,15)});
      }
    }
    stampPortrait(x,310,size,rot,t<b[38]||t>=b[55]);
    if(t<b[8]){
      group(984,296,.16,1-.39*at(.94),()=>{
        type('?',14,18,518,ink,'Arial Black');type('?',0,6,518,paper,'Arial Black');
      });
      letter('感',892,428,148,-.16,.94,paper,ink);
      letter('觉',1054,417,162,.073,b[4],pop,ink,'Songti SC');
      pen('M32 414 Q66 275 271 340 L190 290 L262 342 L180 382',pop,16,beat(1,.34),460);
      pen('M77 459 Q93 368 226 367',paper,7,beat(2),220);
      tape(418,106,-.27,146);
    }else if(t<b[15]){
      for(const [dx,dy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        c.save();c.translate(x,310);c.scale(dx,dy);c.translate(302-focus*85,280-focus*53);
        pen('M-72 0H0V-65',ink,18);pen('M-70 0H0V-64',paper,10);c.restore();
      }
      group(975,297,-.15,focus,()=>{
        sheet(442,220,ink,423);tape(122,-115,.24,129);
        c.strokeStyle=paper;c.lineWidth=8;
        c.beginPath();c.arc(0,0,74,0,tau);c.stroke();
        for(let i=0;i<8;i++)group(0,0,i*tau/8+focus*.54,1,()=>pen('M-46 -53L27 -32',paper,7));
      });
      letter('认',882,362,177,-.17,2.75,paper,ink);
      letter('真',1084,341,182,.058,2.82,ink,pop);
      pen('M756 522 Q993 434 1207 458 L832 529 L1151 496',paper,13,beat(12,.32));
    }else if(t<b[22]){
      c.save();c.setLineDash([21,15]);pen('M690 370L1380 278',paper,5);c.restore();
      group(1010,189,-.14,enter(4.36),()=>type('剪',0,0,201,pop));
      group(1170-336*split,306+45*split,-.13,cut,()=>{
        for(let i of [-1,1])group(0,0,(.43-.385*split)*i,1,()=>{
          const blade=new Path2D('M-165 0 Q-160 -23 -104 -24 L18 -15 L65 -10 L63 10 L0 13 Z');
          fill(i<0?'#bcb6a9':paper,blade);pen('M-147 -3L13 -3',ink,2);
          c.beginPath();c.ellipse(95,0,49,28,0,0,tau);c.strokeStyle=pop;c.lineWidth=17;c.stroke();
        });
        c.beginPath();c.arc(0,0,13,0,tau);c.fillStyle=ink;c.fill();pen('M-7 0H7',paper,4);
      });
    }else if(t<b[38]){
      group(357-650*shut,464,-.21,enter(6.28),()=>{
        c.strokeStyle=pop;c.lineWidth=9;c.strokeRect(-130,-69,260,138);c.lineWidth=3;c.strokeRect(-120,-59,240,118);
        type('念稿',0,5,104,pop,'Songti SC');
      });
    }
    if(shut>0&&restart<1){
      const close=shut-restart;
      for(const s of [-1,1]) group(640+s*(1048-569*close),342,.041*s,1,()=>{
        sheet(508,888,paper,71+s);
        eye(0,-114,.1*s,beat(31,.4));
        const phrase=s<0?'看不':'下去';
        group(0,91,.02,enter(s<0?7.76:7.93),()=>{
          sheet(356,176,ink,39+s);type(phrase,0,3,146,paper);
        });
      });
    }
    if(t>=b[38]&&t<b[48]){
      pen('M868 184 Q1101 67 1175 244 Q1245 404 850 392 Q690 308 856 203 Q1077 53 1206 227',pop,11,beat(40,.48),1520);
      group(998,278,-.12,enter(10.10),()=>type('普通',0,0,145,ink,'Songti SC'));
      group(1008,451,-.055,enter(10.37),()=>{sheet(367,135,ink,12);type('原片',0,3,117,paper)});
    }
    if(t>=b[48]&&t<b[55]){
      const debris=rng(6);
      for(let i=0;i<23;i++){
        const a=debris()*tau,r=355+hero*(180+debris()*470);
        group(640+Math.cos(a)*r,329+Math.sin(a)*r,a+hero*3,1,()=>sheet(93,27,i%2?ink:paper,8,false));
      }
      letter('大',209,310,311,-.12,11.8,pop,ink);
      letter('片',976,238,193,.084,11.88,ink,paper);
      letter('感',1106,409,193,-.072,11.96,paper,ink,'Songti SC');
    }else if(t>=b[55]){
      group(982,319,.095,enter(13.94),()=>{sheet(477,235,ink,76);type('玄学',0,6,205,paper,'Songti SC')});
      pen('M777 134L1194 496 M1178 154L774 458',pop,20,beat(60,.36),1100);
      pen('M784 117 L1142 430',pop,5,beat(60,.21),500);
      star(194,295,103,ink,9);
      group(194,298,-.17,1,()=>type('?',0,0,146,paper,'Arial Black'));
    }
    rect(0,0,1280,720,pulp);
    c.restore();
  }
  window.styles[1]={name:'撕纸放映社',line:'真人变成一张黑白贴纸，剪刀划开画面，红章砸在稿纸上，最后撕出一张电影海报。',later:'沿虚线撕开纸面，放大「粗剪录屏」的对话区。让指令和返回的字幕样张连续滚过，红笔只圈正在看的那一格。',draw};
})();
