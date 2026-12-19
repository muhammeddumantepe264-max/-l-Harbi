import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
const $=i=>document.getElementById(i),R=Math.random,rnd=(a,b)=>a+R()*(b-a),A=28,L=A-1.2;
const rd=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;document.body.prepend(rd.domElement);
const sc=new T.Scene();sc.background=new T.Color(0x3a2418);sc.fog=new T.Fog(0x3a2418,25,68);
const cam=new T.PerspectiveCamera(48,1,.1,100);
const co=new EffectComposer(rd,new T.WebGLRenderTarget(innerWidth,innerHeight,{type:T.HalfFloatType,samples:4})),bl=new UnrealBloomPass(new T.Vector2(256,256),.5,.4,1.15);co.addPass(new RenderPass(sc,cam));co.addPass(bl);co.addPass(new OutputPass());
const fit=()=>{rd.setSize(innerWidth,innerHeight);co.setPixelRatio(rd.getPixelRatio());co.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',fit);fit();
sc.add(new T.HemisphereLight(0xffb27a,0x2b2a4a,.7));const rim=new T.DirectionalLight(0x6fa8ff,.9);rim.position.set(12,8,-14);sc.add(rim);
const sun=new T.DirectionalLight(0xffa860,2.2);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:70});sun.shadow.camera.updateProjectionMatrix();sc.add(sun,sun.target);
const mat=(c,e=0)=>new T.MeshStandardMaterial({color:c,roughness:.7,emissive:e}),bx=(w,h,d)=>new T.BoxGeometry(w,h,d);
// zemin
const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');g.scale(2,2);
g.fillStyle='#b9824f';g.fillRect(0,0,256,256);
for(let i=0;i<2600;i++){g.fillStyle=`rgba(${R()<.5?'255,220,170':'90,50,20'},${rnd(.03,.1)})`;g.fillRect(R()*256,R()*256,rnd(1,3),rnd(1,3))}
g.strokeStyle='rgba(60,30,10,.25)';g.lineWidth=2;g.strokeRect(0,0,256,256);
g.setTransform(1,0,0,1,0,0);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${R()<.5?'255,225,180':'70,40,15'},${rnd(.05,.16)})`;g.fillRect(R()*512,R()*512,1,1)}
const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(12,12);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
const gr=new T.Mesh(new T.PlaneGeometry(2*A+4,2*A+4),new T.MeshStandardMaterial({map:tx,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;sc.add(gr);
const wm=new T.MeshStandardMaterial({map:tx,color:0x8a6a55,roughness:1});
for(const[x,z,w,d]of[[0,-A,2*A+2,1],[0,A,2*A+2,1],[-A,0,1,2*A],[A,0,1,2*A]]){const m=new T.Mesh(bx(w,3,d),wm);m.position.set(x,1.5,z);m.castShadow=m.receiveShadow=true;sc.add(m)}
const cc=document.createElement('canvas');cc.width=cc.height=128;const cg=cc.getContext('2d');
for(let i=0;i<4;i++){cg.fillStyle=i%2?'#7a5330':'#946a40';cg.fillRect(0,i*32,128,32)}
cg.strokeStyle='#3d2812';cg.lineWidth=5;cg.strokeRect(2,2,124,124);cg.beginPath();cg.moveTo(4,4);cg.lineTo(124,124);cg.moveTo(124,4);cg.lineTo(4,124);cg.stroke();
for(let i=0;i<300;i++){cg.fillStyle=`rgba(0,0,0,${rnd(.03,.1)})`;cg.fillRect(R()*128,R()*128,rnd(1,6),1)}
const ct_=new T.CanvasTexture(cc);ct_.colorSpace=T.SRGBColorSpace;ct_.anisotropy=8;
const dm=new T.MeshStandardMaterial({color:0x8a5c38,roughness:1,flatShading:true});
for(let i=0;i<28;i++){const a=i/28*6.28+rnd(-.1,.1),d=A+rnd(7,18),sz=rnd(5,11),m=new T.Mesh(new T.SphereGeometry(1,10,6),dm);m.scale.set(sz*1.6,sz*.45,sz);m.position.set(Math.sin(a)*d,-.5,Math.cos(a)*d);m.rotation.y=rnd(0,3);sc.add(m)}
const og=new T.Mesh(new T.PlaneGeometry(240,240),new T.MeshStandardMaterial({color:0x6e4a30,roughness:1}));og.rotation.x=-Math.PI/2;og.position.y=-.05;sc.add(og);
const OB=[],crate=new T.MeshStandardMaterial({map:ct_,roughness:.85}),barrel=new T.MeshStandardMaterial({color:0x9a3f2b,metalness:.5,roughness:.45}),band=mat(0x2a2a2a,0x331100);
for(let i=0;i<30;i++){let x,z;do{x=rnd(-A+3,A-3);z=rnd(-A+3,A-3)}while(Math.hypot(x,z)<6);
 let m,r;if(R()<.35){m=new T.Group();const c=new T.Mesh(new T.CylinderGeometry(.7,.7,1.4,14),barrel),b=new T.Mesh(new T.CylinderGeometry(.72,.72,.12,14),band);b.position.y=.2;m.add(c,b);m.position.set(x,.7,z);r=.8}
 else{const s=rnd(1.4,2.6),h=rnd(1,2.6);m=new T.Mesh(bx(s,h,s),crate);m.position.set(x,h/2,z);m.rotation.y=rnd(0,3);r=s*.72}
 m.traverse(o=>o.castShadow=o.receiveShadow=true);sc.add(m);OB.push({x,z,r})}
const rockM=new T.MeshStandardMaterial({color:0x7d6a5a,roughness:1,flatShading:true}),cactM=mat(0x4f7a3a),FL=[];
for(let i=0;i<14;i++){let x,z;do{x=rnd(-A+3,A-3);z=rnd(-A+3,A-3)}while(Math.hypot(x,z)<5);const s_=rnd(.5,1.1),m=new T.Mesh(new T.IcosahedronGeometry(s_,1),rockM);m.scale.y=.7;m.position.set(x,s_*.5,z);m.rotation.set(rnd(0,3),rnd(0,3),0);m.castShadow=m.receiveShadow=true;sc.add(m);OB.push({x,z,r:s_*.85})}
for(let i=0;i<9;i++){let x,z;do{x=rnd(-A+3,A-3);z=rnd(-A+3,A-3)}while(Math.hypot(x,z)<6);const g=new T.Group(),c=(r,l)=>new T.Mesh(new T.CapsuleGeometry(r,l,4,8),cactM),b=c(.22,1.4);b.position.y=1;g.add(b);
 for(const sd of[-1,1]){const a=c(.12,.5);a.position.set(sd*.4,1.3+R()*.3,0);a.rotation.z=-sd*.3;g.add(a)}
 g.position.set(x,0,z);g.rotation.y=rnd(0,6);g.traverse(o=>o.castShadow=true);sc.add(g);OB.push({x,z,r:.5})}
for(const[x,z]of[[-12,-12],[12,-12],[-12,12],[12,12]]){const b=new T.Mesh(new T.CylinderGeometry(.6,.6,1.2,14),barrel),f=new T.Mesh(new T.IcosahedronGeometry(.35,1),new T.MeshBasicMaterial({color:new T.Color(4,1.6,.3)})),l=new T.PointLight(0xff8a2a,30,12,2);
 b.position.set(x,.6,z);f.position.set(x,1.5,z);l.position.set(x,1.9,z);b.castShadow=true;sc.add(b,f,l);FL.push({f,l,ph:rnd(0,6)});OB.push({x,z,r:.8})}
const DN=140,dpA=new Float32Array(DN*3);for(let i=0;i<DN;i++){dpA[i*3]=rnd(-20,20);dpA[i*3+1]=rnd(.2,8);dpA[i*3+2]=rnd(-20,20)}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dpA,3));
const dust=new T.Points(dg,new T.PointsMaterial({size:.1,color:0xffd9a0,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));dust.frustumCulled=false;sc.add(dust);
function flick(t,dt){for(const q of FL){const k=.8+Math.sin(t*13+q.ph)*.12+Math.sin(t*7.3+q.ph)*.1;q.l.intensity=30*k;q.f.scale.set(1,k*1.4,1)}
 for(let i=0;i<DN;i++)if((dpA[i*3]+=dt*.7)>20)dpA[i*3]=-20;dg.attributes.position.needsUpdate=true;dust.position.set(ct.x,0,ct.z)}
const push=(p,r)=>{for(const o of OB){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz),m=o.r+r;if(d<m&&d>0){p.x+=dx/d*(m-d);p.z+=dz/d*(m-d)}}p.x=Math.max(-L,Math.min(L,p.x));p.z=Math.max(-L,Math.min(L,p.z))};
// oyuncu
const pl=new T.Group(),gun=new T.Group(),tip=new T.Object3D(),gb=new T.Mesh(bx(.12,.16,1),mat(0x1b1b1b)),cap=(r,l,c)=>new T.Mesh(new T.CapsuleGeometry(r,l,4,10),mat(c)),
 lg=c=>{const g=new T.Group(),k=cap(.13,.38,c);k.position.y=-.38;g.add(k);return g},cl=0x556b3c;
const body=cap(.3,.45,cl),vest=new T.Mesh(bx(.64,.5,.44),mat(0x2c3626)),pack=new T.Mesh(bx(.46,.55,.26),mat(0x3b3322)),head=new T.Mesh(new T.SphereGeometry(.24,18,14),mat(0xd9a67a)),
 helm=new T.Mesh(new T.SphereGeometry(.28,18,10,0,6.283,0,1.7),mat(0x2f3a28)),visor=new T.Mesh(bx(.3,.06,.1),new T.MeshStandardMaterial({color:0x111111,emissive:0x44ccff,emissiveIntensity:2})),
 legA=lg(0x343b2a),legB=lg(0x343b2a),armR=cap(.09,.4,cl),armL=cap(.09,.4,cl),
 mfm=new T.Mesh(new T.SphereGeometry(.2,10,8),new T.MeshBasicMaterial({color:new T.Color(5,3,1)})),mfl=new T.PointLight(0xffa040,0,10,2);
body.position.y=1.2;vest.position.y=1.25;pack.position.set(0,1.25,-.32);head.position.y=1.93;helm.position.y=1.97;visor.position.set(0,1.93,.2);
legA.position.set(-.17,.8,0);legB.position.set(.17,.8,0);armR.position.set(.34,1.25,.2);armL.position.set(-.26,1.25,.3);armR.rotation.x=armL.rotation.x=1.45;
gun.position.set(.34,1.2,.4);gb.scale.z=.6;gb.position.z=.24;tip.position.z=.57;tip.add(mfm,mfl);gun.add(gb,tip);
pl.add(body,vest,pack,head,helm,visor,legA,legB,armR,armL,gun);pl.traverse(o=>o.castShadow=true);sc.add(pl);
const W=[
{n:'PİSTOL',dmg:34,rate:.26,mag:12,rel:1,spr:.025,pel:1,rng:24,len:.6,col:0xffe08a,f:2600,v:.25},
{n:'SMG',dmg:15,rate:.075,mag:35,rel:1.4,spr:.08,pel:1,rng:22,len:.9,col:0xffb347,f:2200,v:.22},
{n:'POMPALI',dmg:17,rate:.85,mag:6,rel:2,spr:.22,pel:9,rng:12,len:1,col:0xff8a3d,f:1400,v:.5},
{n:'TÜFEK',dmg:48,rate:.17,mag:20,rel:1.7,spr:.02,pel:1,rng:30,len:1.4,col:0x9be7ff,f:3000,v:.35}];
const P={pos:pl.position,hp:100,ang:0,w:0,mag:[],rl:0,ft:0,mf:0,shake:0},EN=[],FX=[];
let wave=0,queue=0,spawnT=0,waveT=1,score=0,run=false,time=0,AC,NB,best=0;
try{best=+localStorage.col||0}catch(e){}
const TY=[{hp:60,sp:2.3,s:1,c:0x6f8f4e,pts:10,dm:10},{hp:30,sp:4.2,s:.8,c:0xa8c050,pts:15,dm:7},{hp:240,sp:1.5,s:1.45,c:0x5a3d6a,pts:50,dm:20}];
// ses
function snd(f,d,v){if(!AC)return;const t=AC.currentTime,n=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();n.buffer=NB;fl.type='lowpass';fl.frequency.value=f;
 gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(fl);fl.connect(gn);gn.connect(AC.destination);n.start(t,0,d);
 const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+d);og.gain.setValueAtTime(v,t);og.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(og);og.connect(AC.destination);o.start(t);o.stop(t+d)}
// efekt
const sg=bx(.09,.09,.09),sm={},tg=bx(.05,.05,1),tm=new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.2)});
function spark(x,y,z,n,c,s=4,lf=.4){const m0=sm[c]||(sm[c]=new T.MeshBasicMaterial({color:c}));for(let i=0;i<n;i++){const m=new T.Mesh(sg,m0),l=rnd(lf*.6,lf*1.4);m.position.set(x,y,z);sc.add(m);FX.push({m,life:l,max:l,v:new T.Vector3(rnd(-1,1)*s,rnd(1,4),rnd(-1,1)*s)})}}
function tracer(o,dx,dz,len){const m=new T.Mesh(tg,tm);m.position.set(o.x+dx*len/2,o.y,o.z+dz*len/2);m.rotation.y=Math.atan2(dx,dz);m.scale.set(1,1,len);sc.add(m);FX.push({m,life:.07,max:.07,t:1,len})}
function fx(dt){for(let i=FX.length-1;i>=0;i--){const p=FX[i];p.life-=dt;if(p.life<=0){sc.remove(p.m);if(p.d)p.m.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});FX.splice(i,1);continue}const k=p.life/p.max;
 if(p.d){p.m.rotation.x=-(1-k)*1.5;p.m.position.y=-(1-k)*.5}else if(p.t)p.m.scale.set(k,k,p.len);else{p.m.position.addScaledVector(p.v,dt);p.v.y-=9*dt;if(p.m.position.y<.05){p.m.position.y=.05;p.v.set(0,0,0)}p.m.scale.setScalar(k)}}}
// atış
const SP=[],spg=new T.CircleGeometry(1,10),spm=new T.MeshBasicMaterial({color:0x4a0d08,transparent:true,opacity:.75,depthWrite:false});let spi=0;
function splat(x,z,s_){let m=SP[spi%60];if(!m){m=new T.Mesh(spg,spm);m.rotation.x=-Math.PI/2;sc.add(m);SP[spi%60]=m}m.position.set(x+rnd(-.2,.2),.03+(spi%60)*.0004,z+rnd(-.2,.2));spi++;m.scale.set(s_*rnd(.7,1.2),s_*rnd(.7,1.2),1);m.rotation.z=rnd(0,6)}
const casing=()=>spark(P.pos.x+Math.cos(P.ang)*.5,1.2,P.pos.z-Math.sin(P.ang)*.5,1,0xe0a83a,2,1.3);
const mz=new T.Vector3();
function rayC(ox,oz,dx,dz,cx,cz,r){const fx_=cx-ox,fz=cz-oz,t=fx_*dx+fz*dz;if(t<0)return null;const d2=fx_*fx_+fz*fz-t*t;if(d2>r*r)return null;return Math.max(0,t-Math.sqrt(r*r-d2))}
function shoot(){const w=W[P.w];tip.getWorldPosition(mz);let base=P.ang;
 if(ai.on){let bd=.2,ba=null;for(const e of EN){const a=Math.atan2(e.p.x-P.pos.x,e.p.z-P.pos.z),d=Math.atan2(Math.sin(a-base),Math.cos(a-base));if(Math.abs(d)<bd){bd=Math.abs(d);ba=d}}if(ba!==null)base+=ba*.7}
 for(let i=0;i<w.pel;i++){const a=base+rnd(-w.spr,w.spr),dx=Math.sin(a),dz=Math.cos(a);let best=w.rng,hit=null,t;
  for(const o of OB)if((t=rayC(mz.x,mz.z,dx,dz,o.x,o.z,o.r))!==null&&t<best){best=t;hit=null}
  for(const e of EN)if((t=rayC(mz.x,mz.z,dx,dz,e.p.x,e.p.z,e.r))!==null&&t<best){best=t;hit=e}
  tracer(mz,dx,dz,best);if(hit)hurt(hit,w.dmg,dx,dz);else if(best<w.rng)spark(mz.x+dx*best,1,mz.z+dz*best,4,0xffd27a,3)}
 P.mf=.06;mfm.scale.setScalar(rnd(.9,1.7));casing();P.shake=Math.max(P.shake,w.pel>1?.5:.15);snd(w.f,.14+w.v*.3,w.v);navigator.vibrate&&navigator.vibrate(8)}
function hurt(e,d,dx,dz){e.hp-=d;e.fl=.08;e.p.x+=dx*.12;e.p.z+=dz*.12;spark(e.p.x,1.2,e.p.z,4,0x8a1c14,3);if(R()<.5)splat(e.p.x+dx*.4,e.p.z+dz*.4,rnd(.3,.6));
 if(e.hp<=0){score+=e.pts;spark(e.p.x,1,e.p.z,16,e.col,5);spark(e.p.x,1,e.p.z,8,0x8a1c14,4);FX.push({m:e.m,life:.9,max:.9,d:1});EN.splice(EN.indexOf(e),1);splat(e.p.x,e.p.z,rnd(.9,1.5));snd(500,.12,.15)}}
function reload(){const w=W[P.w];if(P.rl<=0&&P.mag[P.w]<w.mag){P.rl=w.rel;snd(700,.05,.2)}}
function swap(){P.w=(P.w+1)%W.length;P.rl=0;gb.scale.z=W[P.w].len;gb.position.z=W[P.w].len*.4;tip.position.z=W[P.w].len*.95;snd(900,.04,.2)}
// düşman
function spawn(){const r=R(),ty=TY[wave>=3&&r<.15?2:wave>=2&&r<.4?1:0],a=rnd(0,6.28),d=rnd(13,17),m=new T.Group(),
 bm=new T.MeshStandardMaterial({color:ty.c,roughness:.8}),cl=mat([0x4a3b30,0x3b4a55,0x5a2f2f][Math.floor(R()*3)]),eye=new T.MeshStandardMaterial({color:0,emissive:0xff2a10,emissiveIntensity:7}),
 cp=(rr,ll,mm)=>new T.Mesh(new T.CapsuleGeometry(rr,ll,4,8),mm),lg=()=>{const g=new T.Group(),k=cp(.13,.4,cl);k.position.y=-.38;g.add(k);return g},
 torso=cp(.3,.45,cl),head=new T.Mesh(new T.SphereGeometry(.24,14,10),bm),jaw=new T.Mesh(bx(.2,.08,.12),mat(0x5a1010)),e1=new T.Mesh(new T.SphereGeometry(.05,8,6),eye),e2=e1.clone(),
 a1=cp(.09,.55,bm),a2=cp(.09,.55,bm),l1=lg(),l2=lg();
 torso.position.y=1.15;torso.rotation.x=.25;head.position.set(0,1.85,.18);jaw.position.set(0,1.68,.3);e1.position.set(-.1,1.9,.38);e2.position.set(.1,1.9,.38);
 a1.position.set(-.4,1.3,.45);a2.position.set(.4,1.3,.45);a1.rotation.x=a2.rotation.x=Math.PI/2;l1.position.set(-.17,.8,0);l2.position.set(.17,.8,0);
 m.add(torso,head,jaw,e1,e2,a1,a2,l1,l2);m.rotation.order='YXZ';m.scale.setScalar(ty.s);m.traverse(o=>o.castShadow=true);m.position.set(P.pos.x+Math.sin(a)*d,0,P.pos.z+Math.cos(a)*d);push(m.position,0);sc.add(m);
 EN.push({m,p:m.position,hp:ty.hp*(1+wave*.08),sp:ty.sp*(1+wave*.02),r:.5*ty.s+.1,dm:ty.dm,t:0,fl:0,bm,cl,l1,l2,a1,a2,pts:ty.pts,col:ty.c,ph:rnd(0,6)})}
function hurtP(n){P.hp-=n;P.shake=.5;$('dmg').style.opacity=1;setTimeout(()=>$('dmg').style.opacity=0,120);navigator.vibrate&&navigator.vibrate(30);if(P.hp<=0)end()}
function banner(t){const b=$('bn');b.textContent=t;b.classList.remove('s');void b.offsetWidth;b.classList.add('s')}
function end(){run=false;if(score>best){best=score;try{localStorage.col=best}catch(e){}}$('res').textContent=`Skor ${score} · Dalga ${wave} · En iyi ${best}`;$('over').classList.remove('hide')}
function reset(){for(const e of EN)sc.remove(e.m);EN.length=0;for(const m of SP)m&&m.scale.setScalar(0);P.hp=100;P.pos.set(0,0,0);P.mag=W.map(w=>w.mag);P.w=0;P.rl=0;wave=0;queue=0;waveT=.8;score=0;gb.scale.z=W[0].len;gb.position.z=W[0].len*.4;tip.position.z=W[0].len*.95;run=true}
// girdi
const mv={x:0,y:0},ai={x:0,y:0,m:0,on:false,a:0},keys={},ms={on:false,x:0,z:0,down:false};
function stick(el,cb){const k=el.firstElementChild;let id=null,cx=0,cy=0;
 const f=e=>{if(e.pointerId!==id)return;const rr=el.clientWidth/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy)||1,s=Math.min(m,rr);dx=dx/m*s;dy=dy/m*s;k.style.transform=`translate(${dx}px,${dy}px)`;cb(dx/rr,dy/rr,true)};
 el.onpointerdown=e=>{id=e.pointerId;el.setPointerCapture(id);const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;f(e)};el.onpointermove=f;
 el.onpointerup=el.onpointercancel=e=>{if(e.pointerId!==id)return;id=null;k.style.transform='';cb(0,0,false)}}
stick($('L'),(x,y)=>{mv.x=x;mv.y=y});stick($('R'),(x,y,on)=>{ai.m=Math.hypot(x,y);ai.on=on&&ai.m>.15;ai.a=Math.atan2(x,y)});
$('sw').onpointerdown=swap;$('rl').onpointerdown=reload;
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='KeyR')reload();if(e.code==='KeyQ')swap()});addEventListener('keyup',e=>keys[e.code]=0);
const ray=new T.Raycaster(),pn=new T.Plane(new T.Vector3(0,1,0),0),hv=new T.Vector3();
rd.domElement.onpointermove=e=>{if(e.pointerType!=='mouse')return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:-(e.clientY/innerHeight)*2+1},cam);if(ray.ray.intersectPlane(pn,hv)){ms.on=true;ms.x=hv.x;ms.z=hv.z}};
rd.domElement.onpointerdown=e=>{if(e.pointerType==='mouse')ms.down=true};addEventListener('pointerup',()=>ms.down=false);
$('go').onclick=()=>{AC=new(window.AudioContext||window.webkitAudioContext)();NB=AC.createBuffer(1,AC.sampleRate*.6,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;$('menu').classList.add('hide');reset()};
$('again').onclick=()=>{$('over').classList.add('hide');reset()};
// döngü
function update(dt){time+=dt;const w=W[P.w];
 let mx=mv.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),mz_=mv.y+(keys.KeyS?1:0)-(keys.KeyW?1:0);const ml=Math.hypot(mx,mz_);if(ml>1){mx/=ml;mz_/=ml}
 P.pos.x+=mx*5.2*dt;P.pos.z+=mz_*5.2*dt;push(P.pos,.45);
 if(ai.on)P.ang=ai.a;else if(ms.on)P.ang=Math.atan2(ms.x-P.pos.x,ms.z-P.pos.z);else if(ml>.1)P.ang=Math.atan2(mx,mz_);
 pl.rotation.y=P.ang;const sw_=ml>.1?Math.sin(time*12)*.7:0;legA.rotation.x=sw_;legB.rotation.x=-sw_;
 P.ft-=dt;if(P.rl>0){P.rl-=dt;if(P.rl<=0)P.mag[P.w]=w.mag}
 else if((ai.on&&ai.m>.35||ms.down||keys.Space)&&P.ft<=0){if(P.mag[P.w]>0){P.mag[P.w]--;P.ft=w.rate;shoot()}else reload()}
 P.mf-=dt;mfm.visible=P.mf>0;mfl.intensity=P.mf>0?40:0;
 if(queue>0){if((spawnT-=dt)<=0&&EN.length<24){spawn();queue--;spawnT=Math.max(.35,1-wave*.06)}}
 else if(!EN.length&&(waveT-=dt)<=0){wave++;queue=4+wave*3;waveT=2.5;P.hp=Math.min(100,P.hp+25);banner('DALGA '+wave)}
 for(const e of EN){const dx=P.pos.x-e.p.x,dz=P.pos.z-e.p.z,d=Math.hypot(dx,dz)||1;e.m.rotation.y=Math.atan2(dx,dz);
  if(d>1)e.p.x+=dx/d*e.sp*dt,e.p.z+=dz/d*e.sp*dt;
  for(const o of EN)if(o!==e){const ox=e.p.x-o.p.x,oz=e.p.z-o.p.z,od=Math.hypot(ox,oz),mn=e.r+o.r;if(od<mn&&od>0){e.p.x+=ox/od*(mn-od)*.5;e.p.z+=oz/od*(mn-od)*.5}}
  push(e.p,e.r);e.p.y=Math.abs(Math.sin(time*e.sp*3+e.ph))*.12;const q=Math.sin(time*e.sp*3+e.ph);e.l1.rotation.x=q*.8;e.l2.rotation.x=-q*.8;e.a1.rotation.x=Math.PI/2+q*.15;e.a2.rotation.x=Math.PI/2-q*.15;e.t-=dt;if(d<1.1&&e.t<=0){e.t=.7;hurtP(e.dm)}
  e.fl-=dt;e.bm.emissive.setHex(e.fl>0?0xff2200:0);e.cl.emissive.setHex(e.fl>0?0xff2200:0)}
 $('hp').firstChild.style.width=Math.max(0,P.hp)+'%';$('wave').textContent='DALGA '+wave;$('score').textContent=score;$('wn').textContent=w.n;
 $('am').textContent=P.rl>0?'YENİLENİYOR':P.mag[P.w]+'/'+w.mag}
const ct=new T.Vector3();let last=performance.now();
rd.setAnimationLoop(t=>{const dt=Math.min((t-last)/1000,.05);last=t;if(run)update(dt);fx(dt);
 const ax=ai.on?Math.sin(ai.a)*2.5:0,az=ai.on?Math.cos(ai.a)*2.5:0;ct.x+=(P.pos.x+ax-ct.x)*(1-Math.exp(-7*dt));ct.z+=(P.pos.z+az-ct.z)*(1-Math.exp(-7*dt));
 const h=innerWidth<innerHeight?18:10.5,s=P.shake*.35;P.shake=Math.max(0,P.shake-dt*2.5);
 cam.position.set(ct.x+rnd(-s,s),h,ct.z+h*.85+rnd(-s,s));cam.lookAt(ct.x,0,ct.z-1.5);
 sun.position.set(P.pos.x-10,18,P.pos.z+8);sun.target.position.copy(P.pos);flick(t/1000,dt);co.render(dt)});
