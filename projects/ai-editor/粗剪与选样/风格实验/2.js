// 水银折叠场 ｜ 弯曲的银色镜面和冰蓝、紫罗兰反射光
// 时间    口播            分镜
// 0       这种感觉        真人悬在旋转的水银洞口，浮起一枚液态问号
// 1.92    拍的时候很认真  多圈镜面逐级校准，镜头光圈在真人背后收拢
// 3.60    一剪出来        反光平面斜着分开，前后景深分离
// 5.20    干巴巴地念稿    空间压平，纸张般的直角玻璃片层层竖起
// 7.08    看不下去        左右两翼逐级合拢，只剩人脸的空间
// 8.80    普通原片        玻璃片沿视轴后撤，剩一张透明底片
// 11.24   大片感          冲出隧道进入广阔地平线，光弧在身后升起
// 12.72   没那么玄学      倾斜的镜圈归位，镜面裂开一道切口
(() => {
  const tau=Math.PI*2, {sin,cos,abs,sqrt}=Math;
  const sat=n=>Math.max(0,Math.min(n,1));
  const ease=n=>1-(1-sat(n))**4;
  let hoop,pearl;
  // Bake a polished torus and a sphere from surface normals. The reflection
  // field is shared so small satellites live under the same light as the lens.
  function chrome(n,ball){
    const sheet=document.createElement('canvas');sheet.width=sheet.height=n;
    const ctx=sheet.getContext('2d'),image=ctx.createImageData(n,n),data=image.data;
    const white=(x,w)=>{const q=x/w;return 1/(1+q*q*q*q)};
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const dx=(x+.5)*2/n-1,dy=(y+.5)*2/n-1,rad=sqrt(dx*dx+dy*dy);
      const u=ball?rad:(rad-.844)/.153;
      if(abs(u)>1)continue;
      const z=sqrt(1-u*u),nx=dx/rad*u,ny=dy/rad*u;
      // View vector (0,0,1) reflected around N.
      const rx=2*nx*z,ry=2*ny*z,rz=2*z*z-1;
      const h=ry-.27*rx+.15*sin(rx*4.3+rz*3.4);
      const ceiling=white(h+.51,.32),horizon=white(h-.06,.034),lower=white(h-.61,.105);
      const strip=white(rx+.17*rz-.42*ry+.25,.094);
      const rim=(1-z)**3;
      const spec=white(h+.73,.064)*.78+white(rx-.34*ry-.42,.035)*.63+strip*.38+rim;
      const a=white(h-.31,.094),b=white(h+.16,.061);
      const i=(x+y*n)*4,high=255*spec+220*horizon;
      data[i]=9+high+ceiling*153+lower*109+90*a;
      data[i+1]=12+high+ceiling*205+lower*148+38*a+106*b;
      data[i+2]=32+high+ceiling*237+lower*235+202*a+134*b;
      data[i+3]=255*sat((1-abs(u))*n*(ball?.45:.072));
    }
    ctx.putImageData(image,0,0);return sheet;
  }
  function draw(c,v,t,b){
    if(!hoop){hoop=chrome(1024,false);pearl=chrome(180,true)}
    const at=(s,d=.34)=>ease((t-s)/d),hit=(i,d)=>at(b[i],d);
    const lens=hit(8,.63),cut=hit(15,.39),slash=at(4.36,.47),flat=hit(22,.51);
    const pinch=hit(30,.49),free=hit(38,.56),open=hit(48,.86),end=hit(55,.61);
    const horizontal=flat-pinch,hero=open-end;
    const x=543+97*lens-132*cut+291*flat-159*pinch-123*free+123*open-105*end;
    const y=315+10*hero;
    const zoom=1.025+.138*lens-.118*cut-.084*flat+.121*pinch-.119*free+.262*open-.17*end;
    function local(dx,dy,r,width,height,fn){
      if(width<.00005||height<.00005)return;
      c.save();c.translate(dx,dy);c.rotate(r);c.scale(width,height);fn();c.restore();
    }
    function ramp(g,stops){for(let i=0;i<stops.length;i+=2)g.addColorStop(stops[i],stops[i+1]);return g}
    function metal(y,h){return ramp(c.createLinearGradient(0,y,0,y+h),[
      0,'#334479',.07,'#ace7ff',.14,'#ffffff',.28,'#aeb7f6',.43,'#435cac',.473,'#131a53',.484,'#f9ffff',.52,'#c8f3ff',.6,'#677add',.73,'#141437',.86,'#8c7dff',.95,'#edfaff',1,'#5363a1'
    ])}
    const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    function glow(x,y,w,h,col,alpha=1,angle=0){
      local(x,y,angle,w,h,()=>{
        c.globalAlpha*=sat(alpha);c.globalCompositeOperation='lighter';
        const g=c.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');rect(-1,-1,2,2,g);
      });
    }
    function glint(x,y,power=1){
      glow(x,y,98,5,'#b4ffff',power);glow(x,y,4,39,'#e2ffff',power);
      glow(x,y,30,30,'#91dbff',power*.86);
    }
    function orbit(cx,cy,rx,ry,angle,a=1){
      local(cx,cy,angle,rx,ry,()=>{
        c.globalAlpha*=sat(a);c.drawImage(hoop,-1,-1,2,2);
      });
    }
    function sphere(x,y,rad,a=1){
      c.save();c.globalAlpha*=sat(a);c.drawImage(pearl,x-rad,y-rad,rad*2,rad*2);c.restore();
    }
    function title(text,x,y,size,rot,p,stretch=1){
      local(x,y,rot,p*stretch,p,()=>{
        c.font='900 '+size+'px "'+(text==='?'?'Arial Black':'PingFang SC')+'",sans-serif';
        c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
        const g=metal(-size*.48,size);
        c.strokeStyle='#151438';c.lineWidth=.05*size;c.strokeText(text,0,0);
        for(let i=7;i>=1;i--){
          c.fillStyle=i%3===0?'#94a4ff':'#24285e';c.fillText(text,i*size*.009,i*size*.011);
        }
        c.strokeStyle='#cfeeff';c.lineWidth=.019*size;c.strokeText(text,0,0);
        c.fillStyle=g;c.fillText(text,0,0);
      });
    }
    // A family of confocal rings. Fractional depth controls travel through
    // the opening, never the image plane of the actual speaker.
    const travel=.54*hit(0,.61)+.28*hit(4,.51)+1.5*lens+.4*cut+.96*slash+.5*flat+
      .5*pinch+1.7*free+.34*hit(43,.52)+3.4*open+.7*end;
    const turn=1-lens+cut-flat+.7*(pinch-free)+end*.66;
    const depth=.96-.72*flat+.36*pinch+.24*free-.84*open+.77*end;
    c.save();
    rect(0,0,1280,720,ramp(c.createLinearGradient(0,0,0,720),[
      0,'#030519',.46,'#171549',.62,'#273584',1,'#060924']));
    glow(x,290,791,536,'#493adb',.9);
    glow(1150,173,590,262,'#08b5ff',.55,-.57);
    glow(60,593,423,600,'#9653f9',.52);
    for(let k=0;k<8;k++){
      const z=k+(travel%1),r=145*1.377**z;
      const twist=-.42+.45*z+.52*travel;
      const cx=x+turn*r*.235*sin(twist),cy=y+turn*r*.19*cos(twist);
      const tilt=turn*(twist-.26*z);
      const rx=r*(1.05+.29*turn),ry=r*(.93-.24*turn);
      const alpha=depth*sat(z)*sat(8-z);
      if(k<3||slash<.001||flat>.997){
        orbit(cx,cy,rx,ry,tilt,alpha);
      }else{
        // Part the mirrors along a diagonal shear, without slicing the face.
        const delta=(slash-flat)*183;
        for(const s of [-1,1]){
          c.save();c.translate(s*delta*.62,s*delta);
          c.beginPath();c.moveTo(-150,559);c.lineTo(1450,108);c.lineTo(1450,s*1600);c.lineTo(-150,s*1600);c.closePath();c.clip();
          orbit(cx,cy,rx,ry,tilt,alpha);c.restore();
        }
      }
    }
    // The tunnel meets a wide reflecting horizon as the last lens passes.
    if(hero>0){
      c.save();c.globalAlpha=hero;
      rect(0,0,1280,720,ramp(c.createLinearGradient(0,0,0,720),[
        0,'#050626',.27,'#161e74',.46,'#775abe',.593,'#f9c2e4',.61,'#d5feff',.62,'#4c65bf',.72,'#242465',1,'#020416']));
      glow(640,391,821,351,'#7feaff',.87);
      for(let i=1;i<43;i++){
        const delta=i*i*.18;rect(0,437+delta,1280,.6+delta*.005,i%3?'#bfe8ff46':'#08092955');
      }
      orbit(640,420,501+hero*555,226+hero*132,-.24,.99);
      orbit(654,452,744,399,.27,.79);
      glint(1037,242);glint(150,432);c.restore();
    }
    const glass=(side,j,p,fold)=>{
      const u=j/4;
      const a=1.04-u*.71;
      const off=side<0?(417+542*u):(410+620*u);
      const baseline=x+side*(off+723*(1-p)-fold*(off-243-u*300));
      local(baseline,y,-.10*side*(1-fold),a,a,()=>{
        c.save();c.scale(side,1);
        const face=new Path2D('M-15 -262 L381 -453 L381 520 L-15 255Z');
        c.fillStyle=ramp(c.createLinearGradient(-15,0,377,0),[
          0,'#dfffff',.011,'#7a92d0',.02,'#232b61',.1,'#18193f',.59,'#4453a1',1,'#b2caff']);
        c.strokeStyle='#cdfaff';c.lineWidth=3;c.fill(face);c.stroke(face);
        c.clip(face);
        for(let m=0;m<11;m++){
          const y0=(m-5)*33;
          c.beginPath();c.moveTo(26,y0);c.lineTo(300-m%4*31,y0*1.52);
          c.strokeStyle=m%3?'#9ecaff73':'#7788ff65';c.lineWidth=10;c.stroke();
        }
        c.restore();
      });
    };
    if(flat>0&&free<1){
      for(let j=0;j<5;j++)for(const side of [-1,1])glass(side,j,flat-free,pinch-free);
    }
    // One continuous source, uniform scale. Aperture evolves from an oval
    // into a clear rectangular negative and then opens into a panorama.
    const windowTurn=free-open;
    const rw=288+32*lens-17*cut-25*flat-24*pinch+68*free+138*open-162*end;
    const rh=293+25*lens-18*cut-13*flat+21*pinch-27*free+70*open-44*end;
    const round=(1-windowTurn)*Math.min(rw,rh)+windowTurn*19;
    c.save();c.translate(x,y);
    const iris=new Path2D();iris.roundRect(-rw,-rh,2*rw,2*rh,round);
    c.shadowColor='#131238';c.shadowBlur=34;c.lineWidth=31;c.strokeStyle='#071130';c.stroke(iris);
    c.shadowBlur=0;c.strokeStyle=metal(-rh,rh*2);c.lineWidth=25;c.stroke(iris);
    c.strokeStyle='#f5ffff';c.lineWidth=5;c.stroke(iris);
    c.clip(iris);
    c.drawImage(v,260,0,1210,826,-605*zoom,-390*zoom,1210*zoom,826*zoom);
    const glassShade=c.createRadialGradient(0,-14,165,0,0,Math.max(rw,rh)+25);
    glassShade.addColorStop(0,'#4b67aa00');glassShade.addColorStop(.6,'#322b8233');glassShade.addColorStop(1,'#061356cf');
    rect(-rw,-rh,rw*2,rh*2,glassShade);
    c.restore();
    if(t<b[8]){
      const turn=hit(1,.71),shrink=at(.94);
      title('?',1013,285-85*shrink,358-147*shrink,.18-turn*.31,1);
      title('感觉',1027,422,131,-.09,shrink);
      const q=travel*1.78;
      sphere(144+43*cos(q),274+96*sin(q),79);
      sphere(263+30*cos(q),496-60*sin(q),29);
      sphere(1176-40*sin(q),99+35*cos(q),41);
      glint(986,149-45*shrink);
    }else if(t<b[15]){
      const lock=hit(9,.55),a=at(2.75,.24);
      for(const s of [-1,1]){
        local(640+s*(408+96*(1-lock)),309,s*(.74-lock*.74),1,1,()=>{
          c.beginPath();c.arc(0,0,43,-tau*.25,tau*.25,s>0);c.strokeStyle='#efffff';c.lineWidth=6;c.stroke();
          sphere(0,0,18+6*lock);
        });
      }
      title('认',182,303,174,-.09,a);title('真',1097,303,175,.09,a);
      glint(640+rw*.68,310-rh*.71,lock);
    }else if(t<b[22]){
      const z=at(4.36,.28);
      for(let s of [-1,1])local(1008,299+s*143*(slash+.19),-.267,cut,1,()=>{
        rect(-187,-11,555,22,metal(-11,22));glint(-178,0,1-.6*slash);
      });
      title('剪',1028,309,209,-.26,z);
    }else if(t<b[30]){
      title('干巴巴',281,254,127,-.058,at(5.68,.24));
      title('念稿',294,419,109,-.058,at(6.28,.24));
    }else if(t<b[38]){
      const q=at(7.76,.27);
      title('看不',202,304,127,-.068,q);title('下去',1075,304,127,.068,q);
    }else if(t<b[48]){
      const a=hit(40,.5);
      for(let j=-3;j<=3;j++)for(let side of [-1,1]) {
        const x0=x+side*(rw+35);
        local(x0,y+j*73,0,a,a,()=>{rect(-15,-19,30,38,metal(-19,38));rect(-11,-15,22,30,'#061026')});
      }
      title('普通',1035,244,111,0,at(10.1,.26));title('原片',1035,379,129,0,at(10.38,.28));
    }else if(t<b[55]){
      title('大',158,316,242,0,at(11.8,.51));
      title('片',1121,206,180,0,at(11.91,.53));
      title('感',1121,416,180,0,at(12,.52));
      glow(643,527,800,8,'#8ad6ff',open*.69);
    }else{
      const s=at(13.94,.28),divide=hit(60,.4);
      sphere(128,318,83*end);sphere(203,203,21*end);
      orbit(1033,309,279,101,-.98-.24*divide,.96*(1-.69*s));
      title('玄学',1033,319,150,-.051,s);
      if(divide>0)local(1033,306,-.78,divide,1,()=>{
        rect(-259,-5,518,10,metal(-5,10));glint(165,0,divide);
      });
    }
    c.restore();
  }
  window.styles[2]={name:'水银折叠场',line:'镜面把人卷进银色隧道，两侧越收越紧，说到“大片感”时，整片空间向外翻开。',later:'银环向外扩到画外，露出「搭配音乐录屏」的选曲列表。镜头跟着列表滚动，选中曲目时，银环缩到光标上。',draw};
})();
