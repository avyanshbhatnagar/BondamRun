const $=i=>document.getElementById(i),TAU=Math.PI*2,nrm=x=>{x%=TAU;return x>Math.PI?x-TAU:x<-Math.PI?x+TAU:x};
const D=60,LW=3.2,SP=10,N=Math.ceil(TAU*D/SP),SKY=0xf0a04b;
const R=new THREE.WebGLRenderer({antialias:true,canvas:$('c')});R.setPixelRatio(Math.min(devicePixelRatio,2));R.localClippingEnabled=true;
const S=new THREE.Scene();S.background=new THREE.Color(SKY);S.fog=new THREE.Fog(SKY,25,115);
const cam=new THREE.PerspectiveCamera(72,1,.1,300),rc=new THREE.PerspectiveCamera(55,1.8,.1,300);cam.rotation.order='YXZ';
S.add(new THREE.HemisphereLight(0xffe2b0,0x4a2a10,.9));
const sun=new THREE.DirectionalLight(0xfff0c8,.8);sun.position.set(-20,40,30);S.add(sun);
const pl=new THREE.PointLight(0xffa040,.7,40);S.add(pl);
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5},o));
function tawaTex(){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
g.fillStyle='#26262b';g.fillRect(0,0,1024,1024);
for(let i=0;i<70;i++){g.strokeStyle='rgba(255,255,255,'+Math.random()*.07+')';g.lineWidth=1+Math.random()*3;g.beginPath();g.arc(512,512,10+i*7.2,0,7);g.stroke()}
for(let i=0;i<170;i++){const x=Math.random()*1024,y=Math.random()*1024,r=6+Math.random()*32,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(210,125,30,.4)');q.addColorStop(1,'rgba(210,125,30,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
g.strokeStyle='rgba(255,190,90,.5)';g.lineWidth=6;g.beginPath();g.arc(512,512,505,0,7);g.stroke();return new THREE.CanvasTexture(c)}
// Rotating tawa: the whole world is a big disc spinning under the player
const T=new THREE.Group();T.position.x=-D;S.add(T);
const disc=new THREE.Mesh(new THREE.CylinderGeometry(130,130,1.2,96),M(0xffffff,{map:tawaTex(),metalness:.5,roughness:.45}));disc.position.y=-.6;T.add(disc);
const rim=new THREE.Mesh(new THREE.TorusGeometry(130,1.6,8,96),M(0x111114,{metalness:.7}));rim.rotation.x=Math.PI/2;T.add(rim);
const hnd=new THREE.Mesh(new THREE.BoxGeometry(50,2,6),M(0x3a2a1a));hnd.position.x=155;T.add(hnd);
[-1.6,1.6].forEach(k=>{const r=new THREE.Mesh(new THREE.RingGeometry(D+k-.07,D+k+.07,128),new THREE.MeshBasicMaterial({color:0xffb050,transparent:true,opacity:.35,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=.02;T.add(r)});
const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#26262b';g.fillRect(0,0,512,512);
for(let i=0;i<40;i++){const r=20+Math.random()*50,x=r+Math.random()*(512-2*r),y=r+Math.random()*(512-2*r),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(210,125,30,.4)');q.addColorStop(1,'rgba(210,125,30,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<16;i++)g.fillRect(0,i*32,512,2);
const tt=new THREE.CanvasTexture(c);tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.repeat.set(5,10);return tt})();
const GP=new THREE.Mesh(new THREE.PlaneGeometry(200,400),M(0xffffff,{map:gt,metalness:.5,roughness:.45}));GP.rotation.x=-Math.PI/2;GP.position.set(0,0,-65);GP.visible=false;S.add(GP);
const mChili=M(0xd7261e),mGreen=M(0x2e9e3a),mIdli=M(0xf2ead2,{roughness:.95}),mVada=M(0xa8641c,{roughness:.8}),mGhee=new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.55}),mCoin=M(0xffd23a,{emissive:0x8a5a00,metalness:.6}),mRidge=M(0x3a3a40),mBlack=M(0x111111,{metalness:.6}),mDosa=M(0xd99a3c,{roughness:.7});
const gChili=new THREE.ConeGeometry(.35,2.4,8),gStem=new THREE.CylinderGeometry(.12,.12,.3,6),gIdli=new THREE.LatheGeometry([[0,.02],[.55,0],[.88,.05],[.95,.18],[.88,.36],[.66,.52],[.34,.6],[.14,.58],[.06,.5],[0,.5]].map(a=>new THREE.Vector2(a[0],a[1])),28),gVada=new THREE.TorusGeometry(.45,.22,10,18),gGhee=new THREE.PlaneGeometry(10.4,10),gCoin=new THREE.CylinderGeometry(.4,.4,.1,14),gRidge=new THREE.BoxGeometry(9.6,.03,.25),gPanipuri=new THREE.SphereGeometry(.4,12,10);
const mKnifeBlade=M(0xc7ccd4,{metalness:.8,roughness:.25}),mKnifeHandle=M(0x3a2a1a),mPanipuri=M(0xd99a3c,{roughness:.6});
const gDrop=new THREE.SphereGeometry(.09,8,6),mDrop=new THREE.MeshBasicMaterial({color:0xffd23a}),mSteelS=M(0xb9c0c8,{metalness:.5,roughness:.35});
// Rows of obstacles riding on the tawa
const rows=[];
for(let i=0;i<N;i++){const g=new THREE.Group(),a=i*SP/D;g.rotation.y=-a;const rg=new THREE.Mesh(gRidge,mRidge);rg.position.set(D,.02,0);g.add(rg);S.add(g);rows.push({g,a,items:[],prev:0})}
// roadside Dosa carts: ambient scenery that scrolls past like Subway Surfers
const carts=[];
function makeCart(){const g=new THREE.Group();
const blue=M(0x2a62a8,{roughness:.6}),wood=M(0x8a5a2a,{roughness:.8}),dark=M(0x1c1c20,{roughness:.5,metalness:.4}),skin=M(0xc58a5a,{roughness:.7});
const body=new THREE.Mesh(new THREE.BoxGeometry(2.4,.9,1.4),blue);body.position.y=.95;g.add(body);
const top=new THREE.Mesh(new THREE.BoxGeometry(2.5,.12,1.5),wood);top.position.y=1.46;g.add(top);
[-1,1].forEach(s2=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.12,14),dark);w.rotation.z=Math.PI/2;w.position.set(s2*1.25,.5,0);g.add(w)});
const pole=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2,6),wood);pole.position.set(0,2.5,-.5);g.add(pole);
const awn=new THREE.Mesh(new THREE.ConeGeometry(1.9,.75,10),M(Math.random()<.5?0xe8742a:0xd0302a,{roughness:.7}));awn.position.set(0,3.5,-.5);g.add(awn);
const tawa=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.08,18),dark);tawa.position.set(-.45,1.56,0);g.add(tawa);
const dosaP=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.04,18),mDosa);dosaP.position.set(-.45,1.62,0);g.add(dosaP);
const vend=new THREE.Group();vend.position.set(.6,1.5,0);
const vb=new THREE.Mesh(new THREE.CylinderGeometry(.28,.34,.9,10),M(0xf0e8d8));vb.position.y=.45;vend.add(vb);
const vh=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),skin);vh.position.y=1.15;vend.add(vh);
const cp=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,.14,10),M(0xffffff));cp.position.y=1.38;vend.add(cp);
const varm=new THREE.Group();varm.position.set(-.3,.8,.1);const va=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.55,6),skin);va.position.set(-.25,0,0);va.rotation.z=Math.PI/2;varm.add(va);vend.add(varm);g.add(vend);
const lamp=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:0xffd890}));lamp.position.set(.9,3.1,.3);g.add(lamp);
const steam=[0,1,2].map(k=>{const sm=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.25,depthWrite:false}));g.add(sm);return sm});
g.userData={varm,steam,awn,ph:Math.random()*6};return g}
rows.forEach((r,i)=>{if(i%3==1){const c=makeCart(),side=(i%2?1:-1);c.position.set(D+side*(6.4+Math.random()*1.4),0,0);c.rotation.y=side>0?-Math.PI/2+.2:Math.PI/2-.2;r.g.add(c);carts.push(c)}});

const SV=[{n:'Curry Leaf Charm',t:'Bronze',e:'🍃',col:0xcd7f32,p:120},{n:'Spice Tin',t:'Silver',e:'🫙',col:0xc4c8d0,p:400},{n:'Brass Davara',t:'Gold',e:'🏺',col:0xffd23a,p:1200},{n:'Golden Tawa',t:'Platinum',e:'🍳',col:0x9ad8e8,p:3600},{n:'Crystal Bonda',t:'Diamond',e:'💎',col:0xd9a6ff,p:0,sell:2500}],MT=SV.length-2;
function mkSouv(t){const g=new THREE.Group(),col=SV[t].col,m1=new THREE.MeshStandardMaterial({color:col,metalness:.6,roughness:.3,emissive:col,emissiveIntensity:.25});
const base=new THREE.Mesh(new THREE.CylinderGeometry(.34,.4,.12,12),M(0x3a2a1a));base.position.y=.06;g.add(base);let top=null;
if(t==0){top=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8),m1);top.scale.set(.5,1.1,.15);top.position.y=.7;top.rotation.z=.4}
else if(t==1){top=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.55,14),m1);top.position.y=.42}
else if(t==2){const bw=new THREE.Mesh(new THREE.CylinderGeometry(.42,.28,.5,16,1,true),m1);bw.position.y=.42;g.add(bw);const bt=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.04,16),m1);bt.position.y=.17;g.add(bt)}
else if(t==3){top=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.07,20),m1);top.position.y=.5;top.rotation.x=1.1;const hd=new THREE.Mesh(new THREE.BoxGeometry(.5,.07,.08),m1);hd.position.set(.62,.3,0);g.add(hd)}
else{top=new THREE.Mesh(new THREE.OctahedronGeometry(.42,0),m1);top.scale.y=1.4;top.position.y=.78}
if(top)g.add(top);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.62,.035,6,18),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.65}));ring.rotation.x=Math.PI/2;ring.position.y=.05;g.add(ring);return g}
function souvUI(){return sec('gift','Souvenirs')+'<p class="sm">Found on the track and earned by distance. Trade 3 of one tier for 1 of the next. The Merger needs one '+SV[MT].t+' souvenir ('+SV[MT].n+'). '+SV[SV.length-1].t+' souvenirs sell for '+fmt(SV[SV.length-1].sell)+' GC.</p>'+SV.map((v,i)=>'<div class="rw2 wrap"><span class="lb grow"><span class="sv-ic">'+v.e+'</span><span><b>'+esc(v.n)+'</b><span class="sub">'+v.t+' · you have '+souv[i]+'</span></span></span><span class="acts">'+(v.p?btn('svbuy:'+i,'Buy · '+fmt(v.p)):'')+(v.sell?btn('svsell:'+i,'Sell · '+fmt(v.sell),'ok',souv[i]<1?' disabled':''):'')+(i<SV.length-1?btn('svup:'+i,'Trade 3 → 1','vio',souv[i]<3?' disabled':''):'')+'</span></div>').join('')}
let puriGeo=null,puriTex=null;
function mkPuri(){if(!puriGeo){puriGeo=new THREE.SphereGeometry(.42,22,16,0,Math.PI*2,.45,Math.PI-.45);const pa=puriGeo.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i),n=1+.025*Math.sin(x*14+y*5)*Math.cos(z*12)+.015*Math.sin(y*17);pa.setXYZ(i,x*n,y*n,z*n)}puriGeo.computeVertexNormals();
const c=document.createElement('canvas');c.width=c.height=64;const cx=c.getContext('2d');cx.fillStyle='#dba74c';cx.fillRect(0,0,64,64);for(let i=0;i<70;i++){cx.fillStyle=Math.random()<.5?'rgba(160,95,25,.45)':'rgba(255,228,150,.5)';cx.beginPath();cx.arc(Math.random()*64,Math.random()*64,1+Math.random()*3,0,7);cx.fill()}puriTex=new THREE.CanvasTexture(c)}
const g=new THREE.Group();g.add(new THREE.Mesh(puriGeo,new THREE.MeshStandardMaterial({map:puriTex,roughness:.75,side:THREE.DoubleSide})));
g.add(new THREE.Mesh(new THREE.SphereGeometry(.36,14,10),new THREE.MeshStandardMaterial({color:0x6a3a14,roughness:1,side:THREE.BackSide})));
const rim=new THREE.Mesh(new THREE.TorusGeometry(.18,.04,8,16),new THREE.MeshStandardMaterial({color:0xe8b95a,roughness:.7}));rim.rotation.x=Math.PI/2;rim.position.y=.378;g.add(rim);return g}
// Seeded layouts: each gen() call gets its own stream from (run seed, call number), so a branch
// decided differently on one device (e.g. a distance threshold) cannot shift every later row.
let RND=Math.random,genSeed=null,genN=0;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function seedLayout(s){genSeed=s==null?null:s>>>0;genN=0}
// Ground rings tell players what to grab (green) and what to dodge (red).
const gHalo=new THREE.RingGeometry(.72,.98,28),mHaloGood=new THREE.MeshBasicMaterial({color:0x5dff7a,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}),mHaloBad=new THREE.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}),mBubble=new THREE.MeshBasicMaterial({color:0xfff2a8,transparent:true,opacity:.22,depthWrite:false});
const GOOD=['knife','panipuri','souv','jalebi','lassi','jamun'],BAD=['low','idli','nut'],POWER=['jalebi','lassi','jamun'];
const mJalebi=M(0xf28c1c,{emissive:0x7a3000,roughness:.35}),mLassi=M(0xffc94a,{roughness:.3,emissive:0x553300}),mGlass=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.35,roughness:.1}),mJamun=M(0x5a1e0c,{roughness:.4}),mNut=M(0x6a4422,{roughness:1}),mNutDot=M(0x2a160a);
function add(r,type,lane){const m=new THREE.Group();
if(type=='low'){const c=new THREE.Mesh(gChili,mChili);c.rotation.z=Math.PI/2;c.position.y=.4;m.add(c);const s=new THREE.Mesh(gStem,mGreen);s.rotation.z=Math.PI/2;s.position.set(1.3,.4,0);m.add(s)}
else if(type=='idli'){const c=new THREE.Mesh(gIdli,mIdli);c.position.y=.04;m.add(c)}
else if(type=='vada'){const c=new THREE.Mesh(gVada,mVada);c.rotation.x=Math.PI/2;c.position.y=.9;m.add(c);const full=RND()<.45,side=RND()<.5?-1:1,gx=full?0:side*1.6,gw=full?5.2:3.4;const g=new THREE.Mesh(gGhee,mGhee);g.rotation.x=-Math.PI/2;g.position.set(-lane*LW+gx,.03,0);g.scale.set(.01,.01,1);m.add(g);const drops=[0,1,2].map(k=>{const d=new THREE.Mesh(gDrop,mDrop);d.position.set((k-1)*.18,1,k%2?.1:-.1);m.add(d);return d});m.userData={gm:g,sx:gw/5.2,gx,gw,drops}}
else if(type=='sauce'){const kd=['chutney','sambhar','tomato'][RND()*3|0],col={chutney:0x8fcf5a,sambhar:0xc8661c,tomato:0xd9302a}[kd];
const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.5,.34,.3,14,1,true),mSteelS);m.add(bowl);const bs=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.03,14),mSteelS);bs.position.y=-.15;m.add(bs);
const sau=new THREE.Mesh(new THREE.SphereGeometry(.48,14,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:col,roughness:.35,emissive:col,emissiveIntensity:.3}));sau.scale.y=.6;sau.position.y=.08;m.add(sau);
for(let k=0;k<3;k++){const dp=new THREE.Mesh(gDrop,new THREE.MeshBasicMaterial({color:col}));dp.position.set((k-1)*.3,.45+k*.12,-.25-k*.22);m.add(dp)}
const ring=new THREE.Mesh(new THREE.TorusGeometry(.66,.04,6,18),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6}));ring.rotation.x=Math.PI/2;ring.position.y=.05;m.add(ring);m.userData={kind:kd}}
else if(type=='souv'){const r0=RND(),tier=r0<.6?0:r0<.88?1:r0<.97?2:r0<.995?3:4;m.add(mkSouv(tier));m.userData={tier}}
else if(type=='knife'){const bl=new THREE.Mesh(new THREE.BoxGeometry(.18,1.1,.04),mKnifeBlade);bl.position.y=.9;m.add(bl);const hd=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.4,8),mKnifeHandle);hd.position.y=.2;m.add(hd);const bb=new THREE.Mesh(new THREE.SphereGeometry(.85,16,12),mBubble);bb.position.y=.7;m.add(bb)}
else if(type=='panipuri'){const b=mkPuri();b.position.y=.45;m.add(b)}
else if(type=='jalebi'){const j=new THREE.Mesh(new THREE.TorusKnotGeometry(.3,.09,56,8,2,3),mJalebi);j.position.y=1;m.add(j)}
else if(type=='lassi'){const gl=new THREE.Mesh(new THREE.CylinderGeometry(.32,.24,.85,16,1,true),mGlass);gl.position.y=.6;m.add(gl);const lq=new THREE.Mesh(new THREE.CylinderGeometry(.28,.22,.7,16),mLassi);lq.position.y=.55;m.add(lq);const st=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.7,6),mChili);st.position.set(.1,1,0);st.rotation.z=-.3;m.add(st)}
else if(type=='jamun'){const bw=new THREE.Mesh(new THREE.CylinderGeometry(.5,.34,.25,14),mSteelS);bw.position.y=.15;m.add(bw);[-.2,.2].forEach(x=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),mJamun);s.position.set(x,.42,0);m.add(s)})}
else if(type=='nut'){const n=new THREE.Group();n.position.y=.6;const s=new THREE.Mesh(new THREE.SphereGeometry(.6,14,10),mNut);n.add(s);[[0,.3,.5],[-.25,.35,.44],[.25,.35,.44]].forEach(p=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.07,6,4),mNutDot);d.position.set(...p);n.add(d)});m.add(n)}
else for(let k=-1;k<=1;k++){const c=new THREE.Mesh(gCoin,mCoin);c.rotation.order='YXZ';c.rotation.x=Math.PI/2;c.position.set(0,1,k*2.6);m.add(c)}
if(GOOD.includes(type)||BAD.includes(type)){const h=new THREE.Mesh(gHalo,GOOD.includes(type)?mHaloGood:mHaloBad);h.rotation.x=-Math.PI/2;h.position.y=.05;m.add(h);m.userData.halo=h}
m.position.x=D+lane*LW;r.g.add(m);r.items.push({type,lane,m,done:false,x:lane*LW,tx:lane*LW,trig:0,gx:m.userData.gx||0,gw:m.userData.gw||5.2,kd:m.userData.kind||'',tr:m.userData.tier||0,alt:type=='idli'?RND():0})}
function gen(r,empty){r.items.forEach(i=>r.g.remove(i.m));r.items=[];RND=genSeed==null?Math.random:mulberry((genSeed^Math.imul(++genN,0x9E3779B1))>>>0);if(empty)return;
const L=[-1,0,1];for(let i=2;i>0;i--){const j=RND()*(i+1)|0,x=L[i];L[i]=L[j];L[j]=x}
<<<<<<< HEAD
if(!DELHI&&RND()<.04){add(r,RND()<.5?'knife':'panipuri',L[0]);return}
if(!CHASE&&dist>100&&RND()<.06){add(r,'sauce',L[0]);return}
if(!CHASE&&dist>150&&RND()<.05){add(r,POWER[RND()*3|0],L[0]);return}
if(!DELHI&&dist>200&&RND()<.025){add(r,'souv',L[0]);return}
=======
if(RND()<.04){add(r,RND()<.5?'knife':'panipuri',L[0]);return}
if(!CHASE&&dist>100&&RND()<.06){add(r,'sauce',L[0]);return}
if(!CHASE&&dist>150&&RND()<.05){add(r,POWER[RND()*3|0],L[0]);return}
if(dist>200&&RND()<.025){add(r,'souv',L[0]);return}
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
if(FEST){if(RND()<.75)add(r,'coin',L[0]);if(RND()<.4)add(r,'coin',L[1]);if(RND()<.12)add(r,'low',L[2]);return}
const p=FZ?.3+RND()*.7:RND();
if(dist>oilStart&&RND()<Math.min(.28,.06+(dist-oilStart)/4500)){add(r,'vada',L[0]);return}
if(p<.3)add(r,'coin',L[0]);else if(p<.62)add(r,dist>400&&RND()<.3?'nut':'low',L[0]);
else if(p<.82){add(r,'idli',L[0]);add(r,'coin',L[1])}
else{add(r,RND()<.5?'idli':'low',L[0]);add(r,'low',L[1]);if(RND()<.5)add(r,'coin',L[2])}}
// The Masala Dosa
const dosa=new THREE.Group();S.add(dosa);
const body=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.05,3.2,16),mDosa);body.position.y=2.2;dosa.add(body);
const fill=new THREE.Mesh(new THREE.SphereGeometry(.62,12,8),M(0xf0c23a));fill.scale.y=.7;fill.position.y=3.85;dosa.add(fill);
[-.3,.3].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.24,10,8),M(0xffffff));e.position.set(x,2.9,-.72);dosa.add(e);
const p=new THREE.Mesh(new THREE.SphereGeometry(.11,8,6),mBlack);p.position.set(x,2.9,-.92);dosa.add(p);
const b=new THREE.Mesh(new THREE.BoxGeometry(.42,.09,.09),mBlack);b.position.set(x,3.22,-.78);b.rotation.z=x<0?-.5:.5;dosa.add(b)});
const legs=[-.35,.35].map(x=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,1,6).translate(0,-.5,0),mBlack);l.position.set(x,1,0);dosa.add(l);return l});
const arm=new THREE.Group();arm.position.set(1,2.6,0);dosa.add(arm);
arm.add(new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1.4,8).translate(0,.7,0),mDosa));
const pan=new THREE.Mesh(new THREE.CylinderGeometry(.95,.85,.16,20),mBlack);pan.position.y=1.9;arm.add(pan);
const bon=new THREE.Group();bon.visible=false;S.add(bon);
const mBonSkin=M(0xb8701f,{roughness:.8});
bon.add(new THREE.Mesh(new THREE.SphereGeometry(.65,16,12),mBonSkin));
[-.22,.22].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.15,8,6),M(0xffffff));e.position.set(x,.2,-.55);bon.add(e);const q=new THREE.Mesh(new THREE.SphereGeometry(.07,6,4),mBlack);q.position.set(x,.2,-.68);bon.add(q)});
const bLegs=[],bArms=[];
[-.24,.24].forEach(x=>{const hip=new THREE.Group();hip.position.set(x,-.47,0);const leg=new THREE.Mesh(new THREE.CylinderGeometry(.07,.055,.42,8),mBonSkin);leg.position.y=-.21;hip.add(leg);const foot=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),mBlack);foot.position.set(0,-.42,.04);hip.add(foot);bon.add(hip);bLegs.push(hip)});
[-.58,.58].forEach(x=>{const sh=new THREE.Group();sh.position.set(x,.11,0);const arm=new THREE.Mesh(new THREE.CylinderGeometry(.06,.045,.38,8),mBonSkin);arm.position.y=-.19;sh.add(arm);const hand=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),mBonSkin);hand.position.y=-.38;sh.add(hand);bon.add(sh);bArms.push(sh)});
