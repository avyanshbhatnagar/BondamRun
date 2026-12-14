// ================= CINEMATIC START: the Bonda enjoys a crispy dosa slice =================
let introT=0,introStart=0,introEv,INTRO_T=4.8;
const KI=(()=>{
const sc=new THREE.Scene();sc.background=new THREE.Color(0x100803);sc.fog=new THREE.Fog(0x100803,8,32);
const cam=new THREE.PerspectiveCamera(38,1,.1,70);
sc.add(new THREE.AmbientLight(0x5a3820,1.1));
const key=new THREE.SpotLight(0xffc27a,2.5,38,.55,.9,1.2);key.position.set(.5,7,3.5);key.target.position.set(0,1,0);sc.add(key);sc.add(key.target);
const fill=new THREE.PointLight(0xff9448,.95,22);fill.position.set(-4.5,3,3.5);sc.add(fill);
const rim=new THREE.PointLight(0x86a6ff,.5,18);rim.position.set(3.5,3.5,-3.5);sc.add(rim);
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function woodT(){const c=cv(512,512),g=c.getContext('2d');g.fillStyle='#4a2a14';g.fillRect(0,0,512,512);for(let q=0;q<5;q++){const y=q*102;g.fillStyle='hsl(25,45%,'+(19+(q%2)*4)+'%)';g.fillRect(0,y,512,100);g.fillStyle='#160a03';g.fillRect(0,y+100,512,3);for(let i=0;i<50;i++){g.strokeStyle='rgba(20,8,0,'+(.1+Math.random()*.2)+')';g.lineWidth=1+Math.random()*1.5;g.beginPath();const yy=y+Math.random()*100;g.moveTo(0,yy);g.bezierCurveTo(150,yy+Math.random()*6-3,350,yy+Math.random()*6-3,512,yy+Math.random()*4-2);g.stroke()}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t}
function tileT(){const c=cv(256,256),g=c.getContext('2d');g.fillStyle='#24150a';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle='hsl(24,38%,'+(13+Math.random()*5)+'%)';g.fillRect(x*64+2,y*64+2,60,60)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,4);return t}
function glowT(){const c=cv(128,128),g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,214,150,1)');gr.addColorStop(.35,'rgba(255,170,80,.45)');gr.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function dosaT(){const c=cv(256,256),g=c.getContext('2d');g.fillStyle='#e2a64a';g.fillRect(0,0,256,256);for(let i=0;i<260;i++){g.fillStyle=Math.random()<.5?'rgba(150,80,20,.35)':'rgba(255,220,130,.3)';g.beginPath();g.arc(Math.random()*256,Math.random()*256,2+Math.random()*9,0,7);g.fill()}for(let i=0;i<60;i++){g.fillStyle='rgba(90,40,8,.55)';g.beginPath();g.arc(Math.random()*256,Math.random()*256,1+Math.random()*2.5,0,7);g.fill()}return new THREE.CanvasTexture(c)}
function skinT(){const c=cv(256,256),g=c.getContext('2d');g.fillStyle='#bd7a2d';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.fillStyle=Math.random()<.55?'rgba(110,55,12,.4)':'rgba(225,170,80,.28)';g.beginPath();g.arc(Math.random()*256,Math.random()*256,1+Math.random()*3.5,0,7);g.fill()}return new THREE.CanvasTexture(c)}
const steel=new THREE.MeshStandardMaterial({color:0x9a9488,metalness:.5,roughness:.4});
const darkM=new THREE.MeshStandardMaterial({color:0x1c1612,roughness:.6,metalness:.3});
const mk=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);return m};
// ---- kitchen shell ----
const wall=mk(new THREE.PlaneGeometry(44,15),new THREE.MeshStandardMaterial({map:tileT(),roughness:.9}),0,5,-7.5);sc.add(wall);
sc.add(mk(new THREE.BoxGeometry(44,2.2,2),new THREE.MeshStandardMaterial({color:0x2a170a,roughness:.8}),0,1.1,-6));
sc.add(mk(new THREE.BoxGeometry(44,.12,2.1),new THREE.MeshStandardMaterial({color:0x6a6862,metalness:.5,roughness:.4}),0,2.26,-6));
[[-6,.8],[-3.2,.65],[4.2,.9],[7,.7],[-9,.6],[10,.8],[1,.5]].forEach(a=>{sc.add(mk(new THREE.CylinderGeometry(a[1],a[1]*.9,a[1]*1.1,16),steel,a[0],2.32+a[1]*.55,-5.9));sc.add(mk(new THREE.CylinderGeometry(a[1]*1.02,a[1]*1.02,.06,16),steel,a[0],2.32+a[1]*1.12,-5.9))});
const rail=mk(new THREE.CylinderGeometry(.04,.04,26,6),steel,0,6.4,-6.9);rail.rotation.z=Math.PI/2;sc.add(rail);
const ladles=[];for(let i=0;i<11;i++){const g=new THREE.Group();g.position.set(-10+i*2,6.4,-6.8);g.add(mk(new THREE.CylinderGeometry(.03,.03,1.5,6),steel,0,-.75,0));const bw=mk(new THREE.SphereGeometry(.28,12,8),steel,0,-1.6,0);bw.scale.y=.6;g.add(bw);sc.add(g);ladles.push(g)}
for(let i=0;i<5;i++){sc.add(mk(new THREE.CylinderGeometry(.22,.22,.6,10),new THREE.MeshStandardMaterial({color:[0x7a3b1f,0x5a6a2a,0x8a6a2a,0x6a2a1a,0x4a5a6a][i],roughness:.6}),-8+i*.7,4.25,-7))}
sc.add(mk(new THREE.BoxGeometry(5,.1,.9),new THREE.MeshStandardMaterial({color:0x3a2210,roughness:.8}),-6.2,3.9,-7));
const stove=mk(new THREE.BoxGeometry(3.2,2.2,2),darkM,9,1.1,-3.4);sc.add(stove);sc.add(mk(new THREE.CylinderGeometry(1.2,1.2,.1,24),darkM,9,2.3,-3.4));
const flame=mk(new THREE.PlaneGeometry(3.4,2.2),new THREE.MeshBasicMaterial({map:glowT(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.7}),9,1.7,-2.3);sc.add(flame);
const lamps=[];[[-4,-3.2],[3.4,-3.8],[-9.5,-4.6],[8,-5]].forEach(a=>{const g=new THREE.Group();g.position.set(a[0],5.9,a[1]);g.add(mk(new THREE.CylinderGeometry(.015,.015,5,4),darkM,0,2.5,0));const shade=mk(new THREE.ConeGeometry(.6,.45,16,1,true),new THREE.MeshStandardMaterial({color:0x2a2018,metalness:.5,roughness:.5,side:THREE.DoubleSide}),0,.1,0);g.add(shade);g.add(mk(new THREE.SphereGeometry(.17,12,8),new THREE.MeshBasicMaterial({color:0xffe3b0}),0,-.08,0));const gl=mk(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:glowT(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),0,-.1,.2);g.add(gl);sc.add(g);lamps.push(g)});
// ---- table, plate, bowls ----
sc.add(mk(new THREE.BoxGeometry(12,.5,12),new THREE.MeshStandardMaterial({map:woodT(),roughness:.7,metalness:.05}),0,-.25,3));
const plate=new THREE.Group();plate.position.set(-1.45,.05,1.45);plate.add(mk(new THREE.CylinderGeometry(1.2,1.0,.09,36),steel,0,.04,0));plate.add(mk(new THREE.CylinderGeometry(.85,.85,.02,28),new THREE.MeshStandardMaterial({color:0xb8b2a4,metalness:.5,roughness:.35}),0,.09,0));
const dT=dosaT(),dMat=new THREE.MeshStandardMaterial({map:dT,roughness:.6,side:THREE.DoubleSide});
function wedge(){return new THREE.CylinderGeometry(.65,.65,.035,24,1,false,Math.PI/2-.45,.9)}
for(let i=0;i<2;i++){const w=mk(wedge(),dMat,i*.25-.2,.14+i*.03,.1);w.rotation.y=i*1.2+.4;plate.add(w)}
sc.add(plate);
[[-3.1,2.3,0xe8741c],[-2.5,.2,0xf0e4b8],[-.9,2.75,0x6a9a2a]].forEach(a=>{const b=new THREE.Group();b.position.set(a[0],.05,a[1]);b.add(mk(new THREE.CylinderGeometry(.34,.26,.2,16,1,true),steel,0,.1,0));b.add(mk(new THREE.CylinderGeometry(.3,.3,.02,16),new THREE.MeshStandardMaterial({color:a[2],roughness:.4}),0,.15,0));sc.add(b)});
// ---- oil puddles with ripples and lamp reflections ----
const rips=[],hls=[];
[[-1.0,1.6,.8],[1.9,1.1,.65],[.2,2.5,.55],[-.4,.1,.5],[2.6,-.4,.4],[-1.3,4.4,.7],[1.2,5.3,.85],[.1,6.6,.6]].forEach(a=>{const g=new THREE.Group();g.position.set(a[0],.012,a[1]);const d=mk(new THREE.CircleGeometry(a[2],32),new THREE.MeshStandardMaterial({color:0x6b3a08,metalness:.65,roughness:.08,transparent:true,opacity:.85,emissive:0x2a1203}),0,0,0);d.rotation.x=-Math.PI/2;g.add(d);
const hm=new THREE.MeshBasicMaterial({color:0xffd7a0,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false});const h=mk(new THREE.CircleGeometry(a[2]*.28,16),hm,-a[2]*.25,.004,-a[2]*.2);h.rotation.x=-Math.PI/2;h.scale.set(1.8,1,1);g.add(h);hls.push(hm);
for(let k=0;k<3;k++){const mat=new THREE.MeshBasicMaterial({color:0xffe2b0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});const m=mk(new THREE.RingGeometry(a[2]*.92,a[2]*1.0,36),mat,0,.006,0);m.rotation.x=-Math.PI/2;g.add(m);rips.push({m,mat,ph:k/3+a[0]*.13,sp:.55+Math.abs(a[1])*.05})}
sc.add(g)});
// ---- the selected character, eating happily and unaware of the Dosa ----
const kb=new THREE.Group();sc.add(kb);
let av=null,avKey='',eyesG=[],eyesP=[],mouth=null,armsA=[],legsA=[];
const FACE={bonda:{ex:.28,ey:.18,ez:.8,r:.17,my:-.17,mz:.82},zap:{ex:.28,ey:.16,ez:.8,r:.16,my:-.17,mz:.82},chilli:{ex:.2,ey:.28,ez:.57,r:.13,my:-.02,mz:.58},kaapi:{ex:.2,ey:.15,ez:.53,r:.12,my:-.13,mz:.58},turtle:{ex:.17,ey:.22,ez:1.66,r:.1,my:.0,mz:1.73},merge:{ex:.17,ey:.11,ez:.5,r:.1,my:-.1,mz:.51,fs:.6}};
FACE.grill=FACE.party=FACE.mystery=FACE.bonda;
function stripEyes(g){const rm=[];g.traverse(o=>{if(o.isMesh&&o.geometry.type=='SphereGeometry'&&o.position.z>.3&&o.material&&o.material.color){const h=o.material.color.getHex();if(h==0xffffff||h==0x111111)rm.push(o)}});rm.forEach(o=>o.parent.remove(o))}
function setChar(kind,kk){if(av&&avKey===kk)return;if(av)kb.remove(av);av=mkOrb(kind);av.rotation.set(0,0,0);stripEyes(av);const f=av.userData.face||FACE[kind]||FACE.bonda;eyesG=[];eyesP=[];
[-1,1].forEach(sd=>{const e=new THREE.Group();e.position.set(sd*f.ex,f.ey,f.ez);const w=mk(new THREE.SphereGeometry(f.r,20,14),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.25}),0,0,0);w.scale.set(1,1.12,.7);e.add(w);const pu=mk(new THREE.SphereGeometry(f.r*.5,12,10),new THREE.MeshStandardMaterial({color:0x140a04,roughness:.2}),0,-f.r*.05,f.r*.55);e.add(pu);e.add(mk(new THREE.SphereGeometry(f.r*.17,6,5),new THREE.MeshBasicMaterial({color:0xffffff}),f.r*.18,f.r*.22,f.r*.9));av.add(e);eyesG.push(e);eyesP.push(pu)});
mouth=mk(new THREE.SphereGeometry(f.r*.9,14,10),new THREE.MeshStandardMaterial({color:0x3c0f08,roughness:.4}),0,f.my,f.mz);mouth.scale.set(1,.5,.45);av.add(mouth);
armsA=av.userData.arms||[];legsA=av.userData.legs||[];av.userData.f=f;
av.scale.setScalar(1);av.updateWorldMatrix(true,true);let bb=new THREE.Box3().setFromObject(av);av.scale.multiplyScalar(2.9/Math.max(.5,bb.max.y-bb.min.y));av.updateWorldMatrix(true,true);bb=new THREE.Box3().setFromObject(av);av.position.y=-bb.min.y+.02;kb.add(av);avKey=kk}
// ---- the Dosa walks in behind him ----
const dk=new THREE.Group();dk.position.set(6.5,0,-2.3);sc.add(dk);
const whiteM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.25}),blackM=new THREE.MeshStandardMaterial({color:0x120a05,roughness:.3}),browM=new THREE.MeshStandardMaterial({color:0x2a1206});
dk.add(mk(new THREE.CylinderGeometry(.62,.98,3.0,24),new THREE.MeshStandardMaterial({map:dT,roughness:.6}),0,1.95,0));
dk.add(mk(new THREE.CylinderGeometry(.6,.6,.14,24),new THREE.MeshStandardMaterial({color:0xe6c04a,roughness:.7}),0,3.46,0));
[-1,1].forEach(sd=>{const e=new THREE.Group();e.position.set(sd*.27,2.75,.6);e.add(mk(new THREE.SphereGeometry(.2,16,12),whiteM,0,0,0));e.add(mk(new THREE.SphereGeometry(.09,10,8),blackM,0,0,.16));dk.add(e);const b=mk(new THREE.BoxGeometry(.42,.08,.07),browM,sd*.27,3.02,.62);b.rotation.z=sd*-.5;dk.add(b)});
dk.add(mk(new THREE.BoxGeometry(.32,.09,.06),blackM,0,2.38,.7));
const legsD=[-1,1].map(sd=>{const g=new THREE.Group();g.position.set(sd*.35,.95,0);g.add(mk(new THREE.CylinderGeometry(.08,.08,.95,8),darkM,0,-.47,0));g.add(mk(new THREE.SphereGeometry(.18,8,6),darkM,0,-.95,.08));dk.add(g);return g});
const armD=new THREE.Group();armD.position.set(.82,2.3,0);armD.add(mk(new THREE.CylinderGeometry(.07,.07,.9,8),darkM,0,-.45,0));const pan=new THREE.Group();pan.position.set(0,-1.0,0);pan.add(mk(new THREE.CylinderGeometry(.75,.65,.12,24),darkM,0,0,0));pan.add(mk(new THREE.BoxGeometry(.95,.08,.12),new THREE.MeshStandardMaterial({color:0x6a4a2a}),.95,0,0));armD.add(pan);dk.add(armD);
// dosa slice held in the right hand
const slO=new THREE.Group(),slI=new THREE.Group();slI.rotation.x=1.15;slO.add(slI);
const sw=mk(new THREE.CylinderGeometry(.65,.65,.035,24,1,false,Math.PI/2-.45,.9),dMat,-.4,0,0);slI.add(sw);
for(let i=0;i<6;i++)slI.add(mk(new THREE.SphereGeometry(.055,8,6),new THREE.MeshStandardMaterial({color:i%2?0xe6c04a:0xc9b040,roughness:.7}),.12+Math.random()*.1,.035,(Math.random()-.5)*.28));
sc.add(slO);
// crumbs, steam
const crumbs=[];for(let i=0;i<20;i++){const m=mk(new THREE.BoxGeometry(.04,.04,.04),new THREE.MeshStandardMaterial({color:0xd9a040}),0,-5,0);m.visible=false;sc.add(m);crumbs.push({m,v:new THREE.Vector3(),life:0})}
const steams=[];for(let i=0;i<7;i++){const m=mk(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0xffe9c8,transparent:true,opacity:.2,depthWrite:false}),0,0,0);sc.add(m);steams.push({m,ph:i/7})}
const potSteam=[0,1,2,3].map(i=>{const m=mk(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:0xffe0b0,transparent:true,opacity:.12,depthWrite:false}),4.2+(i%2)*.2,3.6,-5.9);sc.add(m);return{m,ph:i/4}});
// ---- audio ----
function crunch(){if(!AC)return;const n=AC.currentTime,len=Math.floor(AC.sampleRate*.09),b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2);const sr=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();f.type='bandpass';f.frequency.value=1500+Math.random()*900;f.Q.value=.8;g.gain.value=.5;sr.buffer=b;sr.connect(f);f.connect(g);g.connect(AC.destination);sr.start(n)}
function thump(v){if(!AC)return;const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(90,n);o.frequency.exponentialRampToValueAtTime(40,n+.25);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+.3);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+.32)}
// ---- animation ----
const BC=1.2,down=new THREE.Vector3(0,-1,0),tv=new THREE.Vector3(),vt=new THREE.Vector3(),vh=new THREE.Vector3(),vm=new THREE.Vector3();
let lastBite=-1,lastT=0,shk=0,lastStep=-1;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const lp3=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
function aimArm(pv,T,fs){av.localToWorld(vt.set(T[0]*fs,T[1]*fs,T[2]*fs));const hand=pv.children[1];tv.copy(vt);pv.parent.worldToLocal(tv);tv.sub(pv.position);const L=Math.max(.2,tv.length());tv.normalize();pv.quaternion.setFromUnitVectors(down,tv);pv.scale.set(1,L/.5,1);hand.scale.set(1,.5/L,1)}
function reset(){lastBite=-1;lastT=0;shk=0;lastStep=-1;crumbs.forEach(c=>{c.life=0;c.m.visible=false})}
function spawn(){mouth.getWorldPosition(vm);let n=0;for(const c of crumbs){if(c.life<=0&&n<6){n++;c.life=1.2;c.m.visible=true;c.m.position.set(vm.x+(Math.random()-.5)*.2,vm.y-.1,vm.z+.2);c.v.set((Math.random()-.3)*1.2,1+Math.random()*1.4,.4+Math.random()*.8)}}}
function update(tt,A){
 const dt=Math.max(0,Math.min(.1,tt-lastT));lastT=tt;
 const k=Math.floor(tt/BC),p=(tt%BC)/BC,f=av.userData.f,fs=f.fs||1,ch=Math.sin(tt*15);
 kb.scale.set(1-.01*ch,1+.014*ch,1-.01*ch);kb.updateMatrixWorld(true);
 mouth.scale.set(1,.35+(.5+.5*ch)*.7,.45);
 const bl=x=>{const d=Math.abs(tt-x);return d<.09?1-d/.09:0},env=Math.max(bl(.85),bl(2.3));
 eyesG.forEach(e=>e.scale.set(1,1-.88*env,1));eyesP.forEach(pu=>pu.position.x=.12*f.r*Math.sin(tt*2));
 const rA=[...armsA].reverse().find(a=>a.position.x>0),lA=armsA.find(a=>a.position.x<0);
 const tR=lp3([.95,-.2,.5],[f.ex*.3/fs,f.my/fs+.04,f.mz/fs+.12],sm(0,.35,p)*(1-sm(.8,1,p))),tL=lp3([-.95,-.2,.5],[-.45,-.28,.8],.5+.5*Math.sin(tt*2.2));
 if(rA)aimArm(rA,tR,fs);if(lA)aimArm(lA,tL,fs);
 if(rA){av.updateWorldMatrix(true,true);rA.children[1].getWorldPosition(vh);slO.position.set(vh.x+.02,vh.y+.1,vh.z+.1)}
 slO.rotation.z=-.35+.1*Math.sin(tt*3);slO.scale.setScalar(Math.max(.35,1-.22*Math.floor(Math.min(tt,3.6)/BC)-.05*p));
 if(p>=.4&&lastBite!==k){lastBite=k;crunch();spawn()}
 crumbs.forEach(c=>{if(c.life>0){c.life-=dt;c.v.y-=6*dt;c.m.position.addScaledVector(c.v,dt);if(c.m.position.y<.04){c.m.position.y=.04;c.v.multiplyScalar(0)}if(c.life<=0)c.m.visible=false}});
 legsA.forEach((l,i)=>l.rotation.x=Math.sin(tt*5+i*3)*.06);
 updClip(av);
 // the Dosa approaches
 const w=sm(.7,4.4,tt);dk.position.set(6.5-5.3*w,Math.abs(Math.sin(tt*8))*.07,-2.3);dk.rotation.y=-.45-.2*w;
 legsD.forEach((l,i)=>l.rotation.x=Math.sin(tt*8+i*Math.PI)*.6);armD.rotation.z=.4+1.9*sm(2.6,4.4,tt);
 const sn=Math.floor(tt*8/Math.PI);if(sn!==lastStep&&tt>.9){lastStep=sn;thump(.05+.3*w);shk=.04+.22*w}
 key.intensity=2.5-.6*sm(3.4,4.7,tt);
 // ambience
 rips.forEach(r=>{const g2=((tt*r.sp+r.ph)%1);r.m.scale.setScalar(.25+g2);r.mat.opacity=(1-g2)*.4});
 hls.forEach((m,i)=>m.opacity=.55+.25*Math.sin(tt*2+i*1.7));
 steams.forEach(s2=>{const g2=((tt*.45+s2.ph)%1);s2.m.position.set(-1.45+Math.sin(g2*7+s2.ph*9)*.25,.3+g2*1.3,1.45+Math.cos(g2*5+s2.ph*7)*.2);s2.m.scale.setScalar(.7+g2*1.4);s2.m.material.opacity=.22*(1-g2)});
 potSteam.forEach(s2=>{const g2=((tt*.3+s2.ph)%1);s2.m.position.y=3.4+g2*1.8;s2.m.scale.setScalar(.8+g2*1.6);s2.m.material.opacity=.14*(1-g2)});
 ladles.forEach((g3,i)=>g3.rotation.z=Math.sin(A*.8+i)*.035);lamps.forEach((g3,i)=>g3.rotation.z=Math.sin(A*.6+i*2)*.02);
 flame.material.opacity=.55+.2*Math.sin(A*9)+.1*Math.sin(A*17);
 const a=innerWidth/innerHeight,tn=Math.tan(cam.fov*Math.PI/360),dE=Math.max(2.3/(tn*a),2.1/tn),dS=dE*1.6,e=sm(0,INTRO_T,tt),d=dS+(dE-dS)*e,orb=(1-e)*.5;
 cam.aspect=a;cam.updateProjectionMatrix();
 cam.position.set(Math.sin(orb)*d*.3+Math.sin(tt*.9)*.05+(Math.random()-.5)*shk*.12,1.5+(a<1?1.5:0)+.55*(1-e)+Math.sin(tt*1.3)*.03,Math.cos(orb*.3)*d);
 shk*=.9;cam.lookAt(0,(a<1?.95:1.05)+.1*e,.5);
}
setChar('bonda','bonda');
return{sc,cam,update,reset,setChar}})();
