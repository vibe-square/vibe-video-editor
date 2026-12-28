import * as T from 'three';
import {chapters,paint,ramp,lerp,clamp} from './plates.js';
const canvas=document.querySelector('canvas');
export const engine=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
engine.outputColorSpace=T.SRGBColorSpace;
const scene=new T.Scene(), cam=new T.PerspectiveCamera(30,16/9,.1,155);
const C='#f4581e',R='#be4115',chalk='#f6f2eb';
scene.background=new T.Color(chalk);scene.fog=new T.Fog(chalk,15,42);
const plane=new T.PlaneGeometry(),block=new T.BoxGeometry(),disk=new T.CylinderGeometry(1,1,1,56);
function mat(color){return new T.MeshBasicMaterial({color})}
function add(parent,geom,m,x,y,z,sx,sy,sz=1){
 const obj=new T.Mesh(geom,typeof m==='string'?mat(m):m);obj.position.set(x,y,z);obj.scale.set(sx,sy,sz);parent.add(obj);return obj
}
const box=(parent,...args)=>add(parent,block,...args);
const flat=(parent,m,x,y,z,w,d)=>{let u=add(parent,plane,m,x,y,z,w,d);u.rotation.x=-Math.PI/2;return u};
const makeGroup=(parent,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);parent.add(q);return q};
function label(w,h,fn,dynamic=false){
 const el=document.createElement('canvas');el.width=w;el.height=h;
 const ctx=el.getContext('2d',{alpha:true});fn(ctx);
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;
 tex.anisotropy=dynamic?1:Math.min(4,engine.capabilities.getMaxAnisotropy());
 if(dynamic){tex.generateMipmaps=false;tex.minFilter=T.LinearFilter}
 const material=new T.MeshBasicMaterial({map:tex});return {ctx,tex,material}
}
const N=7,step=4.79,X=i=>(i-3)*step;
const floor=label(1024,1024,c=>{
 c.fillStyle='#f3efe7';c.fillRect(0,0,1024,1024);
 for(let i=0;i<8;i++){
  c.strokeStyle=i%4?'#e4dfd6':'#dbd6cd';c.lineWidth=i%4?1.1:1.45;
  c.beginPath();c.moveTo(i*128+1,0);c.lineTo(i*128+1,1024);c.moveTo(0,i*128+1);c.lineTo(1024,i*128+1);c.stroke()
 }
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  if((i+j)%2)continue;
  c.fillStyle='#bdb8b0';c.fillRect(i*128-4,j*128,10,2);c.fillRect(i*128,j*128-4,2,10)
 }
});
floor.tex.wrapS=floor.tex.wrapT=T.RepeatWrapping;floor.tex.repeat.set(20,20);
flat(scene,floor.material,0,0,0,step*28,step*28);
const shadowLab=label(768,240,c=>{
 c.fillStyle='#3b2317';c.filter='blur(31px)';c.fillRect(83,65,602,93);
 if(!c.getImageData(381,55,1,1).data[3]){
  c.clearRect(0,0,768,240);for(let k=0;k<45;k++){
   c.fillStyle='rgba(70,45,25,.034)';c.fillRect(40+k*2,20+k*2,688-k*4,197-k*4)
  }
 }
});
function shadow(w,density,x,y,z,depth,root=scene){
 const m=shadowLab.material.clone();m.transparent=true;m.depthWrite=false;m.opacity=density;
 return flat(root,m,x,y,z,w,depth)
}
const roadLen=step*10;
shadow(roadLen*1.3,.21,0,.004,-.08,.94);
const surface=mat('#ff773e'),side=mat('#d9470c'),tip=mat('#d9380d');
box(scene,[tip,tip,surface,side,side,side],0,.075,0,roadLen,.146,.44);
const marks=label(2048,96,c=>{
 c.clearRect(0,0,2048,96);
 for(let i=0;i<40;i++){
  let h=i%5===0?40:17;c.fillStyle='#fff4e8';c.fillRect(i*51.2,90-h,3,h)
 }
 for(let n=0;n<3;n++){
 const x=970+n*47;c.strokeStyle='#fff6ec';c.lineWidth=8;c.beginPath();c.moveTo(x,12);c.lineTo(x+20,34);c.lineTo(x,56);c.stroke()
 }
});
marks.material.transparent=true;marks.material.depthWrite=false;
marks.tex.wrapS=T.RepeatWrapping;marks.tex.repeat.set(10,1);
flat(scene,marks.material,0,.15,0,roadLen,.42);
const slots=[],cards=[],fronts=[];
const faceW=3.45,faceH=faceW*680/1200;
const rim=mat('#e3ded6');
const activeFace=label(1200,680,()=>{},true);
const activeEdge=mat(C),edgeDim=mat('#c7c6c1');
const tagFace=label(450,160,()=>{},true);
const tag=makeGroup(scene);
box(tag,['#dc4209','#b8390f','#ff8d5b','#ce4410',C,C].map(mat),0,0,0,1.09,.396,.086);
add(tag,plane,tagFace.material,0,0,.046,1.087,.394);
function drawTag(i){
 const c=tagFace.ctx;c.fillStyle=C;c.fillRect(0,0,450,160);
 c.fillStyle='white';c.font='bold 109px "Helvetica Neue",Arial,sans-serif';c.fillText('0'+(i+1),39,117);
 c.fillStyle='#ffd2bd';c.font='500 69px "Helvetica Neue",Arial,sans-serif';c.fillText('/ 07',216,111);tagFace.tex.needsUpdate=true
}
for(let i=0;i<N;i++){
 const x=X(i);
 // Registration ticks and a branch cut into the base plate.
 flat(scene,'#d6d0c6',x,.008,.46,.035,3.61);
 flat(scene,'#c4bcb2',x,.009,2.22,1.52,.024);
 for(let j=0;j<2;j++)flat(scene,'#c3baae',x+(j-.5)*1.52,.009,2.22,.022,.20);
 const slot=flat(scene,C,x,.012,-.66,.052,.01);slots.push(slot);
 add(scene,disk,'#b73d11',x,.12,0,.359,.238,.359);
 add(scene,disk,'#ff783b',x,.232,0,.358,.035,.358);
 add(scene,disk,'#ffefdc',x,.251,0,.236,.012,.236);
 add(scene,disk,'#ef5921',x,.265,0,.139,.019,.139);
 const idle=label(840,476,c=>{c.scale(.7,.7);paint(c,i,false)});
 const checked=label(840,476,c=>{c.scale(.7,.7);paint(c,i,false,0,0,true)});
 const group=makeGroup(scene,x,0,-1.35);
 const board=makeGroup(group);
 const obj=box(board,rim,0,faceH/2,0,faceW,faceH,.077);
 const layer=add(board,plane,idle.material,0,faceH/2,.042,faceW-.025,faceH-.025);
 fronts.push(layer);
 // Broad soft shadow falls behind to the left, plus a thin contact shadow below the standing edge.
 const cast=shadow(faceW*1.64,.18,-.34,.016,-.58,2.43,group);cast.rotation.z=.03;
 const contact=shadow(faceW*1.40,.37,0,.024,0,.455,group);
 const lip=box(board,edgeDim,0,.021,0,faceW+.06,.043,.17);
 cards.push({group,board,layer,cast,contact,lip,obj,idle,checked})
}
const tracer=makeGroup(scene);
add(tracer,disk,'#cb4413',0,.277,0,.285,.075,.285);
add(tracer,disk,'#fff8ec',0,.322,0,.281,.028,.281);
add(tracer,disk,C,0,.340,0,.124,.02,.124);
const glow=label(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#ff8236cc');g.addColorStop(1,'#ff783500');c.fillStyle=g;c.fillRect(0,0,128,128)
});
glow.material.transparent=true;glow.material.depthWrite=false;
flat(tracer,glow.material,0,.302,0,1.7,1.45);
export const spacing=3.45,first=2.03,lock=i=>first+i*spacing,journey=1.57;
export const span=i=>[i?lock(i)-journey:0,lock(i)+spacing-journey];
export const end=span(6)[1]+2.04;
export function state(t){
 let at=0,far=0,bridge=0;
 if(t<first){
   const p=ramp(t,.36,first);at=3*(1-p);far=1-p
 }else if(t>=span(6)[1]){
   far=ramp(t,span(6)[1],end-.52);at=6-3*far
 }else{
   const i=Math.floor((t-first)/spacing);
   const f=clamp((t-(lock(i)+spacing-journey))/journey);
   at=i+ramp(f,.04,.96);bridge=Math.sin(Math.PI*f)**2
 }
 return {at,far,bridge}
}
let last=-1,lastTime=-2,lastQ=-1;
const tmp=new T.Vector3(),acc=new T.Color(C);
export function render(t){
 const {at,far,bridge}=state(t),x=X(at);
 const dist=11.46+3.4*bridge,dx=-1.17-1.53*bridge;
 const edgeShift=.66*(1-ramp(at,0,1)-ramp(at,5,6));
 const aim=.064+edgeShift;
 cam.position.set(x+lerp(dx+edgeShift,-4.28,far),lerp(4.42+2.1*bridge,12.4,far),lerp(dist,36.1,far));
 cam.lookAt(x+lerp(aim,0,far),lerp(1.45,.75,far),lerp(.95,0,far));
 scene.fog.near=14.3+bridge*5+far*32;scene.fog.far=31+bridge*6+far*30;
 const highlight=far<.62;
 tracer.position.x=x;tracer.visible=highlight;tracer.scale.setScalar(1-ramp(far,.18,.61));
 tag.visible=false;
 for(let i=0;i<N;i++){
  const {board,group,idle,checked,obj,layer,cast,contact,lip}=cards[i];
  const dt=t-lock(i),duration=spacing-journey,
   enter=ramp(dt,-.73,.04),leave=ramp(dt,duration+.025,duration+.72),q=enter*(1-leave);
  const lift=Math.sin(q*Math.PI),active=q>.0001,done=dt>duration;
  const sz=1+.44*q;
  group.position.z=-1.27+q*3.47;group.scale.setScalar(sz);
  group.rotation.y=-.026-.036*q;
  board.position.y=.01+.33*lift;board.rotation.x=-.055*lift;
  cast.material.opacity=.175-.068*lift;contact.material.opacity=.38-.29*lift;
  lip.material=q>.15?activeEdge:edgeDim;obj.material=active?activeEdge:rim;
  if(active)activeEdge.color.copy(rim.color).lerp(acc,q);
  slots[i].position.z=-1.27+1.72*q;slots[i].scale.y=.01+3.47*q;
  layer.material=active?activeFace.material:done?checked.material:idle.material;
  if(!active)continue;
  let local=Math.max(0,dt+.145);
  const k=Math.min(local,1.65);
  if(last!==i||Math.abs(k-lastTime)>.0005||q!==lastQ){
   if(last!==i)drawTag(i);
   lastQ=q;paint(activeFace.ctx,i,true,k,q,done);activeFace.tex.needsUpdate=true;lastTime=k;last=i
  }
  let pin=ramp(dt,-.36,.015)*(1-ramp(dt,duration,duration+.34));
  if(pin>.001){
   tag.visible=true;
   tmp.set(faceW/2-.37,faceH+.27*(1-pin)-.014,.118);
   board.localToWorld(tmp);tag.position.copy(tmp);
   tag.rotation.set(board.rotation.x,group.rotation.y+.04,.012*(1-pin));
   tag.scale.setScalar(sz*pin)
  }
 }
 engine.render(scene,cam)
}
export function hit(cx,cy){
 const ray=new T.Raycaster(),r=canvas.getBoundingClientRect();
 ray.setFromCamera({x:2*(cx-r.left)/r.width-1,y:1-2*(cy-r.top)/r.height},cam);
 const found=ray.intersectObjects(fronts)[0];return found?fronts.indexOf(found.object):-1
}
