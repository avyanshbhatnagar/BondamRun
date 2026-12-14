const gAl=new THREE.SphereGeometry(.75,10,8),mAl=M(0xf0c23a,{roughness:.9});
function spill(){const l=new THREE.Mesh(gAl,mAl);l.scale.y=.6;S.add(l);AL.push({m:l,a:dg/D+phi,x:[-1,0,1][Math.random()*3|0]*LW,armed:false})}
function clrAl(){AL.forEach(l=>S.remove(l.m));AL=[]}
function aloo(dt){const L=Math.floor(dist/(TAU*D));
if(L!=ll){ll=L;msg(L%2?'Lap done! The Dosa hunts his aloo. Crush it first!':'The Dosa is spilling aloo again...')}
if(L%2==0){sp8-=dt;if(sp8<=0&&AL.length<14){sp8=1.5;spill()}}
for(let i=AL.length-1;i>=0;i--){const l=AL[i],th=nrm(l.a-phi),arc=th*D;if(th<0)l.armed=true;if(!l.armed)continue;
if(Math.abs(arc)<Math.max(1.4,speed*dt)&&Math.abs(px-l.x)<1.5&&py<.7){S.remove(l.m);AL.splice(i,1);cr++;coins+=FZ?10:5;gap=Math.min(GM,gap+1.5);collectFx('aloo');beep(220,.12,'square',.06)}
else if(arc>0&&arc>=dg-.8){S.remove(l.m);AL.splice(i,1);gap-=2;fo=.35;shake=.4;beep(140,.2,'sawtooth',.06);if(gap<3)return gameOver()}}}
const ln=t=>'<div>'+t+'</div>';
function finCard(head,stats,lines){$('fin').innerHTML='<div class="dm">'+head+'</div><div class="gst">'+stats.map(s=>'<div><b>'+s[0]+'</b><small>'+s[1]+'</small></div>').join('')+'</div><div class="gl" id="gl">'+lines+'</div>'}
function finOnline(r){if(!r)return '';if(r.error)return ln('<small>⚠️ Run not sent to the league ('+esc(r.error=='offline'?'offline':r.error.replace(/_/g,' '))+').</small>');
let s='';if(r.daily)s+=ln('🗓️ Daily Tawa: best '+fmt(r.daily.best)+' m · '+(r.daily.rank?'#'+r.daily.rank:'100+')+' today');
if(r.challenge)s+=ln('⚔️ Challenge: '+(r.challenge.rank==1?'🥇 you lead':'#'+r.challenge.rank)+' with '+fmt(r.challenge.best)+' m');
s+=ln(DIV_IC[r.week.division]+' '+r.week.name+' League: #'+r.week.rank+' · '+fmt(r.week.dist)+' m this week'+(r.week.moved>0?' · promoted ⬆️':r.week.moved<0?' · relegated ⬇️':''));
if(r.streak.extended)s+=ln('🔥 Streak: '+r.streak.days+' day'+(r.streak.days==1?'':'s')+'!');
if(r.best===r.dist&&r.rank)s+=ln('🌍 All-time rank #'+r.rank);return s}
<<<<<<< HEAD
function goButtons(){if(DELHI||runEv=='delhi'){$('gox').innerHTML='';return}const r=lastFinish,b=[];
=======
function goButtons(){const r=lastFinish,b=[];
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
if(runEv!='chase')b.push('<button class="gob hot" data-g="brag">📸 Brag Card</button>');
if(!online()&&ACCT_API&&runEv!='chase')b.push('<button class="gob" data-g="signin">🏆 Sign In to Join the League</button>');
if(r&&r.result)b.push('<button class="gob" data-g="chal">⚔️ Challenge Friends</button>');
if(runEv!='chase')b.push('<button class="gob" data-g="share">📤 Share</button>');
$('gox').innerHTML=b.join('')}
function fin2(){const d=Math.floor(dist);let x='';
if(runEv!='chase'){if(prevBest>0&&d<prevBest&&d>=prevBest*.75)x+=ln('😤 Only <b>'+fmt(prevBest-d)+' m</b> short of your best!');else if(prevBest>0&&d>prevBest)x+=ln('🎉 New personal best: +'+fmt(d-prevBest)+' m!');
const nx=GH[GHi];if(nx&&nx.n!='Your best')x+=ln('👻 '+esc(nx.n)+' was only '+fmt(nx.d-d)+' m ahead.')}
if(nmRun)x+=ln('⚡ '+nmRun+' close call'+(nmRun==1?'':'s'));
$('gl').innerHTML+=x+(online()&&runEv!='chase'?'<span id="fon">'+ln('<small>Sending to the league…</small>')+'</span>':'');sv();goButtons();
netRunFinish(d).then(r=>{const e=$('fon');if(e)e.innerHTML=finOnline(r);goButtons();if(r&&!r.error&&st=='over'){netDrop('chs','friends','team','teams','league','lb_all','lb_daily')}})}
function pop(t){const d=document.createElement('div');d.className='vt';d.textContent=t;d.style.cssText='left:0;right:0;margin:0 auto;width:max-content;top:64%;font-size:18px';document.body.appendChild(d);setTimeout(()=>d.remove(),800)}
function collectFx(kind){const d=document.createElement('div');d.className='collect-fx '+kind;d.setAttribute('aria-hidden','true');for(let i=0;i<8;i++){const p=document.createElement('i'),a=i*Math.PI/4;p.style.setProperty('--dx',Math.cos(a)*34+'px');p.style.setProperty('--dy',Math.sin(a)*34+'px');p.style.animationDelay=(i%2)*35+'ms';d.appendChild(p)}document.body.appendChild(d);setTimeout(()=>d.remove(),650)}
function nearMiss(){nmc++;nmRun++;coins+=1;gap=Math.min(GM,gap+.3);maxNm=Math.max(maxNm,nmRun);if(nmc%5==0){coins+=5;pop('🔥 Combo x'+nmc+'  +5');buzz([14,25,14])}else{pop(nmc>1?'Close! x'+nmc:'Close!');buzz(12)}beep(1400,.05,'sine',.03)}
// Ghost targets: distances to beat during this run (your best, friends, challenge or daily rivals).
<<<<<<< HEAD
let GH=[],GHi=0,TUT=false,lastDeath='',msHit=0,leadOn=1,delhiFlag=null,pilotTape=null,pilotGround=null;
function buildDelhiWorld(){
if(delhiWorld)return;
const root=new THREE.Group(),half=5.2,theme=pilotRoute.data.theme||'city',natural=['woods','pasture','desert','volcano','mountain'].includes(theme);
const path=pilotRoute.data.coordinates.map((c,i)=>({c,d:pilotRoute.distanceAt(i)}));
if(theme==='mountain'||theme==='volcano'){for(let d=20;d<pilotRoute.data.distance;d+=20){const p=pilotRoute.sample(d);path.push({c:[p.lon,p.lat],d})}path.sort((a,b)=>a.d-b.d)}
const coords=path.map(p=>p.c);
function band(offsetA,offsetB,mat,y){
const v=[],idx=[];
coords.forEach((c,i)=>{const p=pilotRoute.local(c[0],c[1]),a=coords[Math.max(0,i-1)],b=coords[Math.min(coords.length-1,i+1)],pa=pilotRoute.local(a[0],a[1]),pb=pilotRoute.local(b[0],b[1]),dx=pb.x-pa.x,dz=pb.z-pa.z,n=Math.hypot(dx,dz)||1,rx=-dz/n,rz=dx/n;
const height=DelhiPilot.height(p.x,p.z,theme)+y;v.push(p.x+rx*offsetA,height,p.z+rz*offsetA,p.x+rx*offsetB,height,p.z+rz*offsetB);
if(i){const k=i*2;idx.push(k-2,k-1,k,k-1,k+1,k)}});
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();root.add(new THREE.Mesh(g,mat))
}
if(natural||theme==='coast'){
const terrain=theme==='coast'?0x2995bd:theme==='desert'?0xc6a06b:theme==='volcano'?0x4c5541:0x719f59;
pilotGround=new THREE.Mesh(new THREE.PlaneGeometry(500,500),new THREE.MeshBasicMaterial({color:terrain,side:THREE.DoubleSide}));pilotGround.rotation.x=-Math.PI/2;pilotGround.position.y=-6;root.add(pilotGround);
if(theme!=='mountain'&&theme!=='volcano'){
band(half,180,new THREE.MeshBasicMaterial({color:terrain,side:THREE.DoubleSide}),.001);
band(-180,-half,new THREE.MeshBasicMaterial({color:theme==='coast'?0x81ae72:terrain,side:THREE.DoubleSide}),.001)
}
}
band(-half,half,M(natural?0x8c745a:0x34363a,{roughness:.95,side:THREE.DoubleSide}),.015);
band(half,half+1.6,M(natural?0xb5a076:0xb9a98e,{roughness:1,side:THREE.DoubleSide}),.025);
band(-half-1.6,-half,M(natural?0xb5a076:0xb9a98e,{roughness:1,side:THREE.DoubleSide}),.025);
const sceneryCount=Math.ceil(pilotRoute.data.distance/30)*2,sceneryPart=new THREE.Object3D();
function sceneryMesh(geometry,material){const mesh=new THREE.InstancedMesh(geometry,material,sceneryCount);root.add(mesh);return mesh}
const buildings=sceneryMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:1}));
const awnings=sceneryMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:1}));
const windows=sceneryMesh(new THREE.BoxGeometry(1,1,1),M(0x527781,{roughness:.5}));
const people=sceneryMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:1}));
const heads=sceneryMesh(new THREE.SphereGeometry(.25,8,6),M(0xb67c54,{roughness:1}));
const cars=sceneryMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:.6}));
const roofs=sceneryMesh(new THREE.BoxGeometry(1,1,1),M(0xbedce0,{roughness:.45}));
const trunks=natural?sceneryMesh(new THREE.CylinderGeometry(.3,.4,1,6),M(0x775139,{roughness:1})):null;
const foliage=natural?sceneryMesh(new THREE.ConeGeometry(1,1,7),M(theme==='desert'?0x668d52:theme==='volcano'?0x365742:0x3f824d,{roughness:1})):null;
const peaks=theme==='volcano'||theme==='mountain'?sceneryMesh(new THREE.ConeGeometry(1,1,6),M(theme==='volcano'?0x655b51:0x758883,{roughness:1})):null;
const peakCaps=theme==='volcano'?sceneryMesh(new THREE.ConeGeometry(1,1,6),M(0xd76b30,{roughness:1})):null;
const shopNames=pilotId==='hyderabad'?['BIRYANI','CHAI','FRUIT','SWEETS']:theme==='france'?['CAFE','FLEURS','PAIN','FRUIT']:['CHAI','FRUIT','SWEETS','CAFE'];
const shopSigns=shopNames.map(text=>sceneryMesh(new THREE.PlaneGeometry(3.2,.9),new THREE.MeshBasicMaterial({map:label([text]),side:THREE.DoubleSide})));
const walls=[0xf1ad78,0x61b9b0,0xf2cc66,0xe98887,0x9b94cc,0xa9d88b],canopies=[0xd84c32,0x238b88,0xe4ad36,0x9c53ad],shirts=[0x4888a2,0xd06b42,0x76a85b,0x9b6aaa],carColors=[0xf0cd48,0x50a7c7,0xd85848,0x69ae67];
const roadPoints=coords.map(c=>pilotRoute.local(c[0],c[1])),signCounts=shopSigns.map(()=>0);
let sceneryUsed=0,carsUsed=0,treesUsed=0,peaksUsed=0,groundY=0;
function place(mesh,i,x,y,z,sx,sy,sz,angle,color){sceneryPart.position.set(x,y+groundY,z);sceneryPart.rotation.set(0,angle,0);sceneryPart.scale.set(sx,sy,sz);sceneryPart.updateMatrix();mesh.setMatrixAt(i,sceneryPart.matrix);if(color!==undefined)mesh.setColorAt(i,new THREE.Color(color))}
for(let d=0;d<pilotRoute.data.distance;d+=30){
const p=pilotRoute.sample(d),q=pilotRoute.local(p.lon,p.lat),b=p.bearing*Math.PI/180,rx=Math.cos(b),rz=Math.sin(b);
groundY=DelhiPilot.height(q.x,q.z,theme);
for(const side of [-1,1]){
if(theme==='coast'&&side===1)continue;
if(natural){
if(peaks&&side===1&&d%150===0){for(let offset=55;offset<=115;offset+=20){const x=q.x+rx*offset,z=q.z+rz*offset;if(!DelhiPilot.sceneryClear(roadPoints,x,z,15,half))continue;const n=peaksUsed++,h=22+n%3*4;place(peaks,n,x,h/2,z,14,h,14,0);if(peakCaps)place(peakCaps,n,x,h*.91,z,3,h*.18,3,0);break}}
if(Math.round(d/30)%3===0){const offset=9,x=q.x+rx*side*offset,z=q.z+rz*side*offset;if(DelhiPilot.sceneryClear(roadPoints,x,z,.6,half)){const n=sceneryUsed++;place(people,n,x,.8,z,.5,1.2,.35,-b,shirts[n%shirts.length]);place(heads,n,x,1.65,z,1,1,1,-b)}}
if((theme==='pasture'||theme==='desert')&&Math.round(d/30)%3!==0)continue;
for(let offset=13;offset<=37;offset+=4){const x=q.x+rx*side*offset,z=q.z+rz*side*offset;if(!DelhiPilot.sceneryClear(roadPoints,x,z,3.5,half))continue;
const n=treesUsed++,height=5+n%4;place(trunks,n,x,height*.3,z,1,height*.6,1,0);place(foliage,n,x,height*.8,z,3,height*.8,3,0);break}
continue
}
let offset=13;
for(;offset<=33;offset+=4){
const clear=(o,r)=>DelhiPilot.sceneryClear(roadPoints,q.x+rx*side*o,q.z+rz*side*o,r+.25,half);
if(clear(offset,Math.hypot(3.5,4))&&clear(offset-4,Math.hypot(1.1,3.4))&&clear(offset-5.65,.4))break
}
if(offset>33)continue;
const n=sceneryUsed++,height=pilotId==='dubai'?12+(n%4)*4:5+(n%4)*1.5,bx=q.x+rx*side*offset,bz=q.z+rz*side*offset;
place(buildings,n,bx,height/2,bz,7,height,8,-b,walls[n%walls.length]);
place(awnings,n,q.x+rx*side*(offset-4),2.4,q.z+rz*side*(offset-4),2.2,.35,6.8,-b,canopies[n%canopies.length]);
place(windows,n,q.x+rx*side*(offset-4.06),3.8,q.z+rz*side*(offset-4.06),.08,1.1,3.5,-b);
place(people,n,q.x+rx*side*(offset-5.65),.8,q.z+rz*side*(offset-5.65),.5,1.2,.35,-b,shirts[n%shirts.length]);
place(heads,n,q.x+rx*side*(offset-5.65),1.65,q.z+rz*side*(offset-5.65),1,1,1,-b);
const type=n%shopSigns.length;place(shopSigns[type],signCounts[type]++,q.x+rx*side*(offset-4.06),3.05,q.z+rz*side*(offset-4.06),1,1,1,-b+side*Math.PI/2);
if(n%2===0){const x=q.x+rx*side*(offset-4),z=q.z+rz*side*(offset-4),j=carsUsed++;place(cars,j,x,.55,z,1.7,.8,3.4,-b,carColors[j%carColors.length]);place(roofs,j,x,1.15,z,1.3,.5,1.8,-b)}
}}
for(const mesh of [buildings,awnings,windows])mesh.count=natural?0:sceneryUsed;
for(const mesh of [people,heads])mesh.count=sceneryUsed;
for(const mesh of [cars,roofs])mesh.count=carsUsed;
if(natural){trunks.count=treesUsed;foliage.count=treesUsed}
if(peaks)peaks.count=peaksUsed;if(peakCaps)peakCaps.count=peaksUsed;
shopSigns.forEach((mesh,i)=>mesh.count=signCounts[i]);
for(let d=0;d<pilotRoute.data.distance;d+=28){
const p=pilotRoute.sample(d),q=pilotRoute.local(p.lon,p.lat),dash=new THREE.Mesh(new THREE.BoxGeometry(.14,.035,3.8),M(0xe5dcc4,{roughness:1}));
dash.position.set(q.x,DelhiPilot.height(q.x,q.z,theme)+.045,q.z);dash.rotation.y=-p.bearing*Math.PI/180;root.add(dash)
}
function label(lines,width=512,height=128){
const c=document.createElement('canvas');c.width=width;c.height=height;const x=c.getContext('2d');
x.fillStyle='#153f31';x.fillRect(0,0,width,height);x.strokeStyle='#f6d46b';x.lineWidth=8;x.strokeRect(4,4,width-8,height-8);
x.fillStyle='#fff9df';x.textAlign='center';x.textBaseline='middle';x.font='bold '+(lines.length>1?30:37)+'px sans-serif';
lines.forEach((s,i)=>x.fillText(s,width/2,height*(i+1)/(lines.length+1),width-28));
const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t
}
function sign(distance,top,bottom){
const p=pilotRoute.sample(distance),q=pilotRoute.local(p.lon,p.lat),g=new THREE.Group();
const b=p.bearing*Math.PI/180,rx=Math.cos(b),rz=Math.sin(b);
let position=null;
for(const side of [1,-1]){for(let offset=10;offset<=34;offset+=4){const x=q.x+rx*side*offset,z=q.z+rz*side*offset;if(DelhiPilot.sceneryClear(roadPoints,x,z,2.5,half)){position={x,z};break}}if(position)break}
if(!position)return;
[-2.2,2.2].forEach(x=>{const post=new THREE.Mesh(new THREE.BoxGeometry(.16,2.5,.16),M(0x56514a));post.position.set(x,1.25,0);g.add(post)});
const board=new THREE.Mesh(new THREE.PlaneGeometry(4.8,1.55),new THREE.MeshBasicMaterial({map:label([top,bottom]),side:THREE.DoubleSide}));
board.position.y=2.28;g.add(board);g.position.set(position.x,DelhiPilot.height(q.x,q.z,theme),position.z);g.rotation.y=-b;root.add(g)
}
let at=0,lastSign=-Infinity;
for(let i=1;i<pilotRoute.data.steps.length-1;i++){
at+=pilotRoute.data.steps[i-1].distance;
const s=pilotRoute.data.steps[i],m=s.maneuver;
if(m.type==='arrive'||m.type==='depart')continue;
const position=Math.max(10,at-60);if(position-lastSign<30)continue;
const street=s.name||(pilotId==='delhi'?'RED FORT AREA':'ROUTE AHEAD');sign(position,DelhiPilot.maneuverText(m).toUpperCase(),street);lastSign=position
}
function indiaGate(){
const p=pilotRoute.sample(28),q=pilotRoute.local(p.lon,p.lat),g=new THREE.Group(),stone=M(0xc9a775,{roughness:1});
[-5.2,-2.8,2.8,5.2].forEach(x=>{const c=new THREE.Mesh(new THREE.BoxGeometry(1.05,6.8,1.05),stone);c.position.set(x,3.4,0);g.add(c)});
const lintel=new THREE.Mesh(new THREE.BoxGeometry(12,1.5,1.1),stone);lintel.position.y=7;g.add(lintel);
const top=new THREE.Mesh(new THREE.BoxGeometry(8,1.2,1.2),stone);top.position.y=8.2;g.add(top);
const title=new THREE.Mesh(new THREE.PlaneGeometry(6.6,.65),new THREE.MeshBasicMaterial({map:label(['INDIA GATE']),side:THREE.DoubleSide}));
title.position.set(0,5.3,.57);g.add(title);g.position.set(q.x+9,0,q.z);root.add(g)
}
function redFort(){
const p=pilotRoute.sample(pilotRoute.data.distance),q=pilotRoute.local(p.lon,p.lat),g=new THREE.Group(),brick=M(0x8e392d,{roughness:1}),sand=M(0xb65a40,{roughness:1});
const wall=new THREE.Mesh(new THREE.BoxGeometry(20,5,2),brick);wall.position.y=2.5;g.add(wall);
[-8,8].forEach(x=>{const t=new THREE.Mesh(new THREE.BoxGeometry(3,8,3),sand);t.position.set(x,4,0);g.add(t);const cap=new THREE.Mesh(new THREE.ConeGeometry(2.4,1.6,4),brick);cap.position.set(x,8.8,0);cap.rotation.y=Math.PI/4;g.add(cap)});
const gate=new THREE.Mesh(new THREE.BoxGeometry(4,3.2,.25),M(0x38241b));gate.position.set(0,1.6,1.13);g.add(gate);
const tag=new THREE.Mesh(new THREE.PlaneGeometry(9,1.1),new THREE.MeshBasicMaterial({map:label(['RED FORT','Route endpoint nearby']),side:THREE.DoubleSide}));
tag.position.set(0,9.1,0);g.add(tag);
const flagCanvas=document.createElement('canvas');flagCanvas.width=180;flagCanvas.height=120;const f=flagCanvas.getContext('2d');
f.fillStyle='#ff9933';f.fillRect(0,0,180,40);f.fillStyle='#fff';f.fillRect(0,40,180,40);f.fillStyle='#138808';f.fillRect(0,80,180,40);
f.strokeStyle='#000080';f.lineWidth=2;f.beginPath();f.arc(90,60,15,0,Math.PI*2);f.stroke();for(let i=0;i<24;i++){const a=i*Math.PI/12;f.beginPath();f.moveTo(90,60);f.lineTo(90+15*Math.cos(a),60+15*Math.sin(a));f.stroke()}
const flagGroup=new THREE.Group(),pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,5,8),M(0xd2c6a9)),cloth=new THREE.Mesh(new THREE.PlaneGeometry(3,2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(flagCanvas),side:THREE.DoubleSide}));
pole.position.set(-5.5,10.5,0);cloth.position.set(-4,8.9,.05);flagGroup.add(pole,cloth);flagGroup.visible=false;g.add(flagGroup);delhiFlag={group:flagGroup,cloth,since:0};
const b=p.bearing*Math.PI/180;g.position.set(q.x+Math.sin(b)*18,0,q.z-Math.cos(b)*18);g.rotation.y=-b;root.add(g)
}
if(pilotId==='delhi'){indiaGate();redFort()}
else{
const p=pilotRoute.sample(pilotRoute.data.distance),q=pilotRoute.local(p.lon,p.lat),b=p.bearing*Math.PI/180,g=new THREE.Group();
if(pilotId==='hyderabad'){
const stadium=new THREE.Group(),wall=M(0xe4c49a,{roughness:1}),seats=M(0x397d91,{roughness:1}),trim=M(0xe76f42,{roughness:1});
const approach=new THREE.Mesh(new THREE.BoxGeometry(10.4,.04,23),M(0x34363a,{roughness:1}));approach.position.set(q.x+Math.sin(b)*10,.015,q.z-Math.cos(b)*10);approach.rotation.y=-b;root.add(approach);
const base=new THREE.Mesh(new THREE.BoxGeometry(27,.3,8),M(0x9b947d,{roughness:1}));base.position.y=-.15;stadium.add(base);
const facade=new THREE.Mesh(new THREE.BoxGeometry(24,5,4),wall);facade.position.y=2.5;stadium.add(facade);
[2.1,3.2,4.3].forEach(y=>{const row=new THREE.Mesh(new THREE.BoxGeometry(22,.55,.3),seats);row.position.set(0,y,2.1);stadium.add(row)});
const roof=new THREE.Mesh(new THREE.BoxGeometry(25,.65,5),trim);roof.position.y=5.35;stadium.add(roof);
const entrance=new THREE.Mesh(new THREE.BoxGeometry(4,2.6,.3),M(0x385961));entrance.position.set(0,1.3,2.2);stadium.add(entrance);
[-11,11].forEach(x=>{const post=new THREE.Mesh(new THREE.BoxGeometry(.25,8,.25),M(0xdad7ca));post.position.set(x,4,0);stadium.add(post);const lights=new THREE.Mesh(new THREE.BoxGeometry(2,.7,.4),M(0xffe6a1,{emissive:0x665122}));lights.position.set(x,8.2,0);stadium.add(lights)});
const title=new THREE.Mesh(new THREE.PlaneGeometry(10,1.25),new THREE.MeshBasicMaterial({map:label(['PJR STADIUM','Nearby finish']),side:THREE.DoubleSide}));title.position.set(0,6.35,2.2);stadium.add(title);
stadium.position.set(q.x+Math.sin(b)*18,0,q.z-Math.cos(b)*18);stadium.rotation.y=-b;stadium.userData.landmark='pjr-stadium';root.add(stadium)
}
[-5.2,5.2].forEach(x=>{const post=new THREE.Mesh(new THREE.BoxGeometry(.2,3,.2),M(0xffffff));post.position.set(x,1.5,0);g.add(post)});
const tapeMaterial=M(0xe83e36),left=new THREE.Mesh(new THREE.BoxGeometry(5.2,.22,.12),tapeMaterial),right=new THREE.Mesh(new THREE.BoxGeometry(5.2,.22,.12),tapeMaterial);
left.position.set(-2.6,1.5,0);right.position.set(2.6,1.5,0);g.add(left,right);
const board=new THREE.Mesh(new THREE.PlaneGeometry(7,1),new THREE.MeshBasicMaterial({map:label(['FINISH']),side:THREE.DoubleSide}));board.position.y=3;g.add(board);
g.position.set(q.x,DelhiPilot.height(q.x,q.z,theme),q.z);g.rotation.y=-b;root.add(g);pilotTape={left,right}
}
delhiWorld=root;delhiWorldId=pilotId;S.add(root)
}
function pilotHeightAt(m){const p=pilotRoute.sample(m),q=pilotRoute.local(p.lon,p.lat);return DelhiPilot.height(q.x,q.z,pilotRoute.data.theme)}
function pilotPoint(m){const p=pilotRoute.sample(m),q=pilotRoute.local(p.lon,p.lat),y=DelhiPilot.height(q.x,q.z,pilotRoute.data.theme),ahead=Math.min(pilotRoute.data.distance,p.distance+5),behind=Math.max(0,p.distance-5),pitch=Math.atan2(pilotHeightAt(ahead)-pilotHeightAt(behind),ahead-behind||1);return {x:q.x,y,z:q.z,b:p.bearing,pitch}}
let pilotMapDistance=-1;
function pilotMap(){
const d=delhiRun.distance;if(pilotMapDistance>=0&&Math.abs(d-pilotMapDistance)<5&&d!==pilotRoute.data.distance)return;pilotMapDistance=d;
const c=$('pilotMapCanvas'),ctx=c.getContext('2d'),{points,project}=DelhiPilot.projectRoute(pilotRoute,c.width,c.height,15);
const current=pilotRoute.sample(d),at=project(pilotRoute.local(current.lon,current.lat));
ctx.clearRect(0,0,c.width,c.height);ctx.lineCap='round';ctx.lineJoin='round';
function stroke(end,color){ctx.beginPath();const start=project(points[0]);ctx.moveTo(start.x,start.y);for(let i=1;i<=end;i++){const p=project(points[i]);ctx.lineTo(p.x,p.y)}if(color==='#ffb02e')ctx.lineTo(at.x,at.y);ctx.strokeStyle=color;ctx.lineWidth=5;ctx.stroke()}
stroke(points.length-1,'#93a9a8');stroke(current.segment,'#ffb02e');
const finish=project(points[points.length-1]);ctx.fillStyle='#ff6761';ctx.beginPath();ctx.arc(finish.x,finish.y,5,0,Math.PI*2);ctx.fill();
ctx.save();ctx.translate(at.x,at.y);ctx.rotate(current.bearing*Math.PI/180);ctx.fillStyle='#fff';ctx.strokeStyle='#57310c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(5,6);ctx.lineTo(0,3);ctx.lineTo(-5,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
$('pilotPercent').textContent=Math.floor(d/pilotRoute.data.distance*100)+'%';
}
function pilotHUD(){
if(!DELHI)return;
const d=delhiRun.distance,steps=pilotRoute.data.steps;let at=0,next=null;
for(let i=1;i<steps.length-1;i++){at+=steps[i-1].distance;if(at>=d&&!['arrive','depart'].includes(steps[i].maneuver.type)){next={step:steps[i],at};break}}
const where=next?Math.max(0,Math.ceil(next.at-d))+' m · '+DelhiPilot.maneuverText(next.step.maneuver)+' · '+(next.step.name||(pilotId==='delhi'?'Red Fort area':'Route ahead')):'Finish sight ahead';
$('pilotHud').textContent=where;pilotMap()
}
function pilotMeters(m){return Number(m).toLocaleString('en-IN',{maximumFractionDigits:1})}
function pilotSpeedLimit(distance){
let at=0,limit=45;const steps=pilotRoute.data.steps;
for(let i=1;i<steps.length-1;i++){at+=steps[i-1].distance;const m=steps[i].maneuver,delta=Math.abs(at-distance);
if(m.modifier==='uturn'&&delta<180)limit=Math.min(limit,24);
else if((m.modifier||'').includes('left')||(m.modifier||'').includes('right')){if(delta<100)limit=Math.min(limit,30)}
else if((m.type||'').includes('roundabout')&&delta<120)limit=Math.min(limit,30)
}
return limit
}
function finishDelhi(won){
if(st=='over')return;
if(!won)delhiRun.finish();
const isDelhi=pilotId==='delhi';
lastFinish=null;runReq=null;st='over';oa=0;cl=0;mstop();$('pz').style.display='none';$('say').style.display='none';$('go').querySelector('h1').textContent=won?(isDelhi?'Delhi Pilot Complete!':'Route Complete!'):'Route Run Ended';$('gox').innerHTML='';
let reward=0;
if(won){
if(isDelhi&&!delhiAwarded&&delhiRun.awardOnce()){reward=DelhiPilot.finishReward(pilotRoute.data.distance);delhiAwarded=true;try{localStorage.setItem('b3delhi-awarded','1')}catch(e){}}
else if(!isDelhi&&!routeWins.includes(pilotId)&&delhiRun.awardOnce()){reward=DelhiPilot.finishReward(pilotRoute.data.distance);routeWins.push(pilotId)}
}
gc+=coins+reward;sv();
if(won){
const message=isDelhi?'🏁 Near Red Fort — route complete':'🏁 '+esc(pilotRoute.data.title)+' — finish tape crossed';
const action=isDelhi?'<button class="mini" id="pilotFlagBtn">🇮🇳 Raise the Flag</button><span id="pilotCelebrate" aria-live="polite"></span><small>Route ends near Red Fort, not at an entrance. Delhi pilot runs do not affect league, daily, challenge, quest or season records.</small>':'<small>Route runs do not affect league, daily, challenge, quest or season records.</small>';
finCard(message,[[pilotMeters(pilotRoute.data.distance)+' m','Finite route'],['+'+(coins+reward)+' GC',reward?'Coins + first finish':'Coins earned'],[fmt(gc)+' GC','Total']],action);
if(isDelhi)$('pilotFlagBtn').onclick=()=>{delhiFlag.group.visible=true;delhiFlag.since=gclk;$('pilotFlagBtn').disabled=true;$('pilotCelebrate').textContent='🇮🇳 Flag Raised!';collectFx('coin')}
else collectFx('coin')
}
else finCard('The Dosa caught you!',[[fmt(delhiRun.distance)+' m','Distance'],['+'+coins+' GC','Coins earned'],[fmt(gc)+' GC','Total']],'<small>No league or quest progress was recorded. Retry starts at the route beginning.</small>');
setTimeout(()=>{document.body.classList.add('pilot-ended');$('go').style.display='flex'},won?500:1900)
}
function buildGhosts(){const g=[],me=acct&&acct.user&&acct.user.username;
if(DELHI){GH=[];GHi=0;return}
=======
let GH=[],GHi=0,TUT=false,lastDeath='',msHit=0,leadOn=1;
function buildGhosts(){const g=[],me=acct&&acct.user&&acct.user.username;
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
if(runEv=='chal'&&chal){chal.rows.forEach(r=>{if(r.best)g.push({n:r.username==me?'Your best':r.username,d:r.best})})}
else if(runEv=='daily'){const B=NET.lb_daily;if(B){B.rows.forEach(r=>{if(r.username!=me)g.push({n:r.username,d:r.best})});if(B.me)g.push({n:'Your best',d:B.me.best})}}
else if(runEv!='chase'){if(best>0)g.push({n:'Your best',d:best});((NET.friends||{}).friends||[]).forEach(f=>{if(f.best)g.push({n:f.username,d:f.best})})}
GH=g.sort((a,b)=>a.d-b.d);GHi=0}
function start(ev){if(st=='intro')return;if(st=='menu'&&!guideSeen()){guideEv=typeof ev=='string'?ev:undefined;tab='guide';$('ov').style.display='flex';menu();return}introEv=typeof ev=='string'?ev:undefined;try{actx()}catch(e){}
st='intro';introT=0;introStart=performance.now();try{KI.setChar(CH[sel].i,CH[sel].i+(sel==mergedIdx?mgKeyStr():''))}catch(e){}KI.reset();document.body.classList.add('intro');$('ov').style.display=$('go').style.display='none';$('say').style.display='none';$('cap').style.opacity=0}
function drawIntro(A){KI.update(introT,A);R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);R.render(KI.sc,KI.cam);
const c=$('cap'),tx=introT<.4?'':(introT<2.5?'A quiet meal for our Bonda...':(introT<INTRO_T?'...but the Dosa has found him.':''));if(c.textContent!==tx)c.textContent=tx;c.style.opacity=tx?1:0}
<<<<<<< HEAD
const BLOBF=['','hue-rotate(10deg) saturate(1.6) brightness(1.25)','hue-rotate(85deg) saturate(1.2) brightness(.9)','hue-rotate(8deg) saturate(1.25) brightness(1.2)','grayscale(.85) brightness(1.2)','brightness(.55) sepia(.4)','','hue-rotate(250deg) saturate(1.6) brightness(.85)',''],BODYC={bonda:'#c98a30',zap:'#ffcf3f',turtle:'#3f9a3a',chilli:'#d9a238',kaapi:'#c4c8ce',grill:'#7a3b1f',party:'#c98a30',mystery:'#6a3fb0',merge:'#6a3fb0',trail:'#d9a04b',sunset:'#e48b52'};
function pauseRun(){if(st!='run')return;if(DELHI)delhiRun.pause();st='pause';try{AC&&AC.suspend()}catch(e){}$('pz').style.display='flex'}
function resumeRun(){if(st!='pause')return;if(DELHI)delhiRun.resume();st='run';try{AC&&AC.resume()}catch(e){}$('pz').style.display='none'}
function bankRun(){if(DELHI)return;try{recordRun();gc+=coins;sv();netRunFinish(dist)}catch(e){}}
function restartRun(){if(st!='pause')return;try{AC&&AC.resume()}catch(e){}$('pz').style.display='none';bankRun();beginRun(runEv)}
function quitRun(){if(st!='pause'&&st!='run')return;try{AC&&AC.resume()}catch(e){}$('pz').style.display='none';if(DELHI)delhiRun.quit();bankRun();CHASE=0;chEnded=0;$('mn').onclick()}
function disposePilotWorld(){
if(!delhiWorld)return;
S.remove(delhiWorld);const geometries=new Set(),materials=new Set(),textures=new Set();
delhiWorld.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{materials.add(m);if(m.map)textures.add(m.map)})});
textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());delhiWorld=null;delhiWorldId=null;delhiFlag=null;pilotTape=null;pilotGround=null
}
function beginRun(ev){
const routeId=typeof ev==='string'&&ev.startsWith('route:')?ev.slice(6):null,selected=routeId&&AdditionalRouteData.find(r=>r.id===routeId);
if(routeId&&!selected){st='menu';document.body.classList.remove('intro');$('ov').style.display='flex';msg('Route not available');return}
runEv=ev;DELHI=ev=='delhi'||!!selected;
if(DELHI){pilotId=selected?selected.id:'delhi';pilotRoute=selected?DelhiRoute.create(selected):DelhiRoute;delhiRun=new DelhiPilot.Run(pilotRoute.data.distance);delhiRun.start();pilotMapDistance=-1;if(delhiWorld&&delhiWorldId!==pilotId)disposePilotWorld();buildDelhiWorld();delhiWorld.visible=true;if(delhiFlag)delhiFlag.group.visible=false;if(pilotTape){pilotTape.left.position.set(-2.6,1.5,0);pilotTape.right.position.set(2.6,1.5,0);pilotTape.left.rotation.z=pilotTape.right.rotation.z=0}runReq=null;lastFinish=null}else if(delhiWorld)delhiWorld.visible=false;document.body.classList.toggle('delhi-pilot',DELHI);document.body.classList.remove('pilot-ended');$('go').querySelector('h1').textContent=DELHI?'Route Run':'Clang! 🍳';$('pz').style.display='none';document.body.classList.remove('intro');$('cap').style.opacity=0;bCh=bSb=bTm=bJl=bJm=0;sbShield=false;lastBt='';$('buffs').innerHTML='';endChase=false;if(selAv)selAv.visible=false;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
phi=px=tx=lane=py=vy=t=coins=stun=shake=fo=dist=oa=cl=vt=0;gh=vs=false;chEnded=0;CHASE=ev=='chase'?1:0;BBQ=ev=='bbq'?1:0;FEST=ev=='festive'?1:0;bmisT=2+Math.random()*2;lastCause='';slipT=0;ghPrev=false;st='run';mus('run');speed=17;cm=CH[sel].m*(1+.03*(upg[sel]||0));
RM=DELHI?{}:ev=='daily'?{}:ev=='chal'&&chal?Object.fromEntries(chal.mods.split(',').filter(Boolean).map(k=>[k,1])):Object.assign({},mo);
runSeed=ev=='daily'?dailySeed(today()):ev=='chal'&&chal?chal.seed:(ev=='chase'||ev=='festive')?null:crypto.getRandomValues(new Uint32Array(1))[0];
seedLayout(runSeed);oilStart=700+(runSeed==null?Math.random():mulberry(runSeed^0x51ED27)())*600;
FZ=DELHI?0:BBQ?1:RM.fz?1:0;OL=DELHI?0:BBQ?1:RM.ol?1:0;strt=DELHI?0:RM.st?1:0;AM=DELHI?0:ev=='aloo'?1:(CHASE?0:RM.al?1:0);
const mods=[strt&&'st',FZ&&'fz',OL&&'ol',AM&&'al',RM.bo&&'bo'].filter(Boolean).join(',');runKind=DELHI||CHASE?null:ev=='daily'?'daily':ev=='chal'?'challenge':'free';
if(!DELHI)netRunStart(runKind,runKind=='challenge'?{code:chal.code}:runKind=='free'?{seed:runSeed==null?undefined:runSeed,mods}:{});
prevBest=best;nmc=nmRun=0;msHit=0;leadOn=0;buildGhosts();try{TUT=!localStorage.getItem('b3tut')}catch(e){TUT=false}
clrAl();cr=0;sp8=0;dxp=0;ll=0;T.visible=!DELHI&&!strt;GP.visible=!DELHI&&!!strt;applyBG();$('bonda').style.filter=BLOBF[sel==mergedIdx&&mg&&mg.ia!==undefined?mg.ia:sel]||'';if(sel==mergedIdx&&mg&&mg.kb)$('bonda').style.setProperty('--mgc',BODYC[mg.kb]||'#6a3fb0');$('bonda').className=['','','','mirchi','','','party','','mg'][sel]||'';$('bhorn').style.display=sel==1?'block':'none';gap=CHASE?8:14;dg=gap;dosa.visible=!CHASE;bon.visible=CHASE;bon.scale.set(1,1,1);$('say').style.display='none';initRows();$('ov').style.display=$('go').style.display='none';st='run';pilotHUD()}
=======
const BLOBF=['','hue-rotate(10deg) saturate(1.6) brightness(1.25)','hue-rotate(85deg) saturate(1.2) brightness(.9)','hue-rotate(8deg) saturate(1.25) brightness(1.2)','grayscale(.85) brightness(1.2)','brightness(.55) sepia(.4)','','hue-rotate(250deg) saturate(1.6) brightness(.85)',''],BODYC={bonda:'#c98a30',zap:'#ffcf3f',turtle:'#3f9a3a',chilli:'#d9a238',kaapi:'#c4c8ce',grill:'#7a3b1f',party:'#c98a30',mystery:'#6a3fb0',merge:'#6a3fb0'};
function pauseRun(){if(st!='run')return;st='pause';try{AC&&AC.suspend()}catch(e){}$('pz').style.display='flex'}
function resumeRun(){if(st!='pause')return;st='run';try{AC&&AC.resume()}catch(e){}$('pz').style.display='none'}
function bankRun(){try{recordRun();gc+=coins;sv();netRunFinish(dist)}catch(e){}}
function restartRun(){if(st!='pause')return;try{AC&&AC.resume()}catch(e){}$('pz').style.display='none';bankRun();beginRun(runEv)}
function quitRun(){if(st!='pause'&&st!='run')return;try{AC&&AC.resume()}catch(e){}$('pz').style.display='none';bankRun();CHASE=0;chEnded=0;$('mn').onclick()}
function beginRun(ev){runEv=ev;$('pz').style.display='none';document.body.classList.remove('intro');$('cap').style.opacity=0;bCh=bSb=bTm=bJl=bJm=0;sbShield=false;lastBt='';$('buffs').innerHTML='';endChase=false;if(selAv)selAv.visible=false;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
phi=px=tx=lane=py=vy=t=coins=stun=shake=fo=dist=oa=cl=vt=0;gh=vs=false;chEnded=0;CHASE=ev=='chase'?1:0;BBQ=ev=='bbq'?1:0;FEST=ev=='festive'?1:0;bmisT=2+Math.random()*2;lastCause='';slipT=0;ghPrev=false;st='run';mus('run');speed=17;cm=CH[sel].m*(1+.03*(upg[sel]||0));
RM=ev=='daily'?{}:ev=='chal'&&chal?Object.fromEntries(chal.mods.split(',').filter(Boolean).map(k=>[k,1])):Object.assign({},mo);
runSeed=ev=='daily'?dailySeed(today()):ev=='chal'&&chal?chal.seed:(ev=='chase'||ev=='festive')?null:crypto.getRandomValues(new Uint32Array(1))[0];
seedLayout(runSeed);oilStart=700+(runSeed==null?Math.random():mulberry(runSeed^0x51ED27)())*600;
FZ=BBQ?1:RM.fz?1:0;OL=BBQ?1:RM.ol?1:0;strt=RM.st?1:0;AM=ev=='aloo'?1:(CHASE?0:RM.al?1:0);
const mods=[strt&&'st',FZ&&'fz',OL&&'ol',AM&&'al',RM.bo&&'bo'].filter(Boolean).join(',');runKind=CHASE?null:ev=='daily'?'daily':ev=='chal'?'challenge':'free';
netRunStart(runKind,runKind=='challenge'?{code:chal.code}:runKind=='free'?{seed:runSeed==null?undefined:runSeed,mods}:{});
prevBest=best;nmc=nmRun=0;msHit=0;leadOn=0;buildGhosts();try{TUT=!localStorage.getItem('b3tut')}catch(e){TUT=false}
clrAl();cr=0;sp8=0;dxp=0;ll=0;T.visible=!strt;GP.visible=!!strt;applyBG();$('bonda').style.filter=BLOBF[sel==mergedIdx&&mg&&mg.ia!==undefined?mg.ia:sel]||'';if(sel==mergedIdx&&mg&&mg.kb)$('bonda').style.setProperty('--mgc',BODYC[mg.kb]||'#6a3fb0');$('bonda').className=['','','','mirchi','','','party','','mg'][sel]||'';$('bhorn').style.display=sel==1?'block':'none';gap=CHASE?8:14;dg=gap;dosa.visible=!CHASE;bon.visible=CHASE;bon.scale.set(1,1,1);$('say').style.display='none';initRows();$('ov').style.display=$('go').style.display='none';st='run'}
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
function chaseEnd(won){if(st=='over')return;endChase=true;CHASE=0;st='over';chEnded=!won;mstop();
const qm=recordRun();
gc+=coins+(won?45:12);sv();
sayLine=won?'Gotcha!':'';
finCard(won?'🏆 Caught the Bonda!':'😮‍💨 The Bonda got away.',[[fmt(dist)+' m','Distance'],['+'+(coins+(won?45:12)),'GC Earned'],[fmt(gc),'GC Total']],qm);
fin2();setTimeout(()=>$('go').style.display='flex',won?2800:700)}
function gotSauce(kd){buzz(15);if(kd=='chutney'){bCh=7;beep(800,.15,'triangle',.07);msg('🟢 Green Chutney! Speed boost')}else if(kd=='sambhar'){bSb=15;sbShield=true;beep(300,.2,'triangle',.07);msg('🍲 Sambhar! One-hit shield, but oil and hits hurt more')}else{bTm=6;beep(1100,.15,'triangle',.07);msg('🍅 Tomato chutney! Fast, but it burns')}}
function gotPower(k){fo=0;buzz(20);if(k=='jalebi'){bJl=8;beep(1000,.18,'triangle',.07);msg('🌀 Jalebi Magnet! Coins fly to you')}else if(k=='lassi'){gap=Math.min(GM,gap+6);beep(520,.25,'sine',.08);msg('🥭 Mango Lassi! The Dosa falls back')}else{bJm=10;beep(1300,.18,'triangle',.07);msg('🟤 Gulab Jamun! Double coins')}}
function hit(ty){if(!CHASE&&ty=='low'&&hasImm(CH[sel],'low')){beep(500,.06,'sine');return}if(!CHASE&&sbShield){sbShield=false;beep(400,.12,'triangle',.07);buzz([18,30,18]);msg('🍲 Sambhar shield absorbed the hit!');stun=.3;return}stun=.6;shake=.6;nmc=0;if(CHASE){beep(200,.15,'square',.05);gap=Math.min(14,gap+4);if(gap>=14)chaseEnd(false)}else{lastCause=ty;yelp(ty);buzz(40);gap-=(bSb>0?10:5);fo=.7;beep(120,.25,'sawtooth',.08);if(gap<3||OL){if(lifeSavers>0){lifeSavers--;sv();gap=8;fo=0;buzz([30,40,30]);msg('🛟 Life Saver used!')}else gameOver()}}}
function recordRun(){const bef=QST.map(q=>q.v()>=q.t);totCr+=cr;maxCoins=Math.max(maxCoins,coins);if(FZ)frenzyBest=Math.max(frenzyBest,Math.floor(dist));if(BBQ)bbqBest=Math.max(bbqBest,Math.floor(dist));best=Math.max(best,Math.floor(dist));seasonNow().xp+=Math.floor(dist/10);try{localStorage.setItem('b3',best)}catch(e){}
let qm='';QST.forEach((q,i)=>{if(!TQ.includes(q.id)&&q.v()>=q.t&&!bef[i])qm+=ln('🎯 '+q.n+' is ready to claim!')});{let g2='';[500,1500,4000,9000,20000].forEach((x,i)=>{const n=Math.floor(dist/x);if(n>0){souv[i]+=n;g2+=(g2?', ':'')+'+'+n+' '+SV[i].n}});if(g2)qm+=ln('🎁 '+g2)}return qm}
const DEATH={nut:['Bowled over by a rolling coconut!','Coconut 1, Bonda 0.','That coconut had places to be.'],sauce:['Burned by tomato chutney: too fast, too hot!','Chutney gone wrong: the spice beat the speed.','Too much sauce, not enough Bonda!'],ghee:['SPLAT! Bonda oil meets Dosa steel!','Slipped on oil, landed in the pan. Classic.','Too slippery to survive the Dosa!','Oil spill, bad skill!'],idli:['Bonked by a rogue idli — soft, steamed, deadly!','Idli ambush! A fluffy end for a crispy Bonda.','Flattened by a flying idli!'],low:['Too hot to handle — chilli-roasted Bonda!','That chilli had a PhD in heat.','Spicy surprise! The Bonda burned out.'],any:['Ripped apart and dipped in boiling sambar!','Crushed under the frying pan of destiny!','Bonda today, chutney tomorrow!','Folded, flipped, and fried!','The Dosa served you with extra ghee!']};
const TAUNTS=['Not so crispy now, huh?','Fresh off the tawa, golden till the end!','Hot, round... and mine!','Nobody out-runs the Dosa!'];
function deathMsg(){const c=DEATH[lastCause]||[],pool=(c.length&&Math.random()<.65)?c:DEATH.any;return pool[Math.random()*pool.length|0]}
function ensureAv(){const k=CH[sel].i+(sel==mergedIdx?mgKeyStr():'');if(selAv&&selAvKind===k)return;if(selAv)S.remove(selAv);selAv=mkOrb(CH[sel].i);selAv.rotation.set(0,Math.PI,0);selAv.scale.multiplyScalar(1.3);selAv.userData.bs=selAv.scale.x;selAv.visible=false;S.add(selAv);selAvKind=k;selAv.updateMatrixWorld(true);selAvY=-new THREE.Box3().setFromObject(selAv).min.y}
<<<<<<< HEAD
function gameOver(){if(st=='over')return;if(DELHI)return finishDelhi(false);endChase=false;const qm=recordRun();
gc+=coins;sv();mstop();st='over';rows.forEach(r=>{if(Math.abs(r.prev*D)<8)r.items.forEach(i=>i.m.visible=false)});gap=1.7;oa=0;cl=0;bon.visible=true;sayLine=dist>15000?'You put up a good fight.':TAUNTS[Math.random()*TAUNTS.length|0];
finCard(lastDeath=esc(deathMsg()),[[fmt(dist)+' m','Distance'],['+'+fmt(coins),'GC Earned'],[fmt(best)+' m','Best']],qm);fin2();setTimeout(()=>$('go').style.display='flex',2800)}
function step(dt){t+=dt;speed=DELHI?DelhiPilot.speed(dist,cm,pilotSpeedLimit(dist)):Math.min((17+t*(FZ?.7:.35))*cm*(FZ?1.35:1),56);stun-=dt;bCh=Math.max(0,bCh-dt);bSb=Math.max(0,bSb-dt);if(bSb<=0)sbShield=false;if(bTm>0){bTm=Math.max(0,bTm-dt);gap-=dt*1.6;if(gap<3&&!CHASE){if(lifeSavers>0){lifeSavers--;sv();gap=8;msg('🛟 Life Saver used!')}else{lastCause='sauce';return gameOver()}}}const sp=speed*(stun>0?.55:1)*(gh?(bSb>0?.12:.4):1)*(bCh>0?1.3:1)*(bTm>0?1.45:1);if(gh){gap+=dt*(CHASE?1.2:(bSb>0?-2.4:-1.2));if(CHASE?gap>=14:gap<3){if(!CHASE&&lifeSavers>0){lifeSavers--;sv();gap=8;msg('🛟 Life Saver used!')}else{lastCause='ghee';return CHASE?chaseEnd(false):gameOver()}}}if(gh)slipT=Math.max(slipT,.35);else slipT=Math.max(0,slipT-dt);mGhee.opacity=.5+.12*Math.sin(t*5);ghPrev=gh;gh=false;vs=false;
if(DELHI){if(delhiRun.advance(sp*dt)){dist=delhiRun.distance;phi=-dist/D;pilotHUD();finishDelhi(true);return}dist=delhiRun.distance;phi=-dist/D}else{phi-=sp*dt/D;dist=-phi*D}
gap=Math.min(CHASE?14:GM,gap+dt*(CHASE?.4:.5));bJl=Math.max(0,bJl-dt);bJm=Math.max(0,bJm-dt);
vy-=28*dt;py+=vy*dt;if(py<0){py=0;vy=0}
px+=(tx-px)*Math.min(1,dt*12);
for(const r of rows){let arc;if(DELHI){if(r.pilotDistance<dist-25){r.pilotDistance+=N*PILOT_SP;gen(r,r.pilotDistance>=pilotRoute.data.distance);r.items.forEach(it=>it.m.position.x=it.x)}r.prev=(dist-r.pilotDistance+dg)/D;arc=r.prev*D-dg}else{const th=nrm(r.a-phi);if(r.prev>0&&th<0)gen(r);r.prev=th;arc=th*D}
=======
function gameOver(){if(st=='over')return;endChase=false;const qm=recordRun();
gc+=coins;sv();mstop();st='over';rows.forEach(r=>{if(Math.abs(r.prev*D)<8)r.items.forEach(i=>i.m.visible=false)});gap=1.7;oa=0;cl=0;bon.visible=true;sayLine=dist>15000?'You put up a good fight.':TAUNTS[Math.random()*TAUNTS.length|0];
finCard(lastDeath=esc(deathMsg()),[[fmt(dist)+' m','Distance'],['+'+fmt(coins),'GC Earned'],[fmt(best)+' m','Best']],qm);fin2();setTimeout(()=>$('go').style.display='flex',2800)}
function step(dt){t+=dt;speed=Math.min((17+t*(FZ?.7:.35))*cm*(FZ?1.35:1),56);stun-=dt;bCh=Math.max(0,bCh-dt);bSb=Math.max(0,bSb-dt);if(bSb<=0)sbShield=false;if(bTm>0){bTm=Math.max(0,bTm-dt);gap-=dt*1.6;if(gap<3&&!CHASE){if(lifeSavers>0){lifeSavers--;sv();gap=8;msg('🛟 Life Saver used!')}else{lastCause='sauce';return gameOver()}}}const sp=speed*(stun>0?.55:1)*(gh?(bSb>0?.12:.4):1)*(bCh>0?1.3:1)*(bTm>0?1.45:1);if(gh){gap+=dt*(CHASE?1.2:(bSb>0?-2.4:-1.2));if(CHASE?gap>=14:gap<3){if(!CHASE&&lifeSavers>0){lifeSavers--;sv();gap=8;msg('🛟 Life Saver used!')}else{lastCause='ghee';return CHASE?chaseEnd(false):gameOver()}}}if(gh)slipT=Math.max(slipT,.35);else slipT=Math.max(0,slipT-dt);mGhee.opacity=.5+.12*Math.sin(t*5);ghPrev=gh;gh=false;vs=false;
phi-=sp*dt/D;dist=-phi*D;gap=Math.min(CHASE?14:GM,gap+dt*(CHASE?.4:.5));bJl=Math.max(0,bJl-dt);bJm=Math.max(0,bJm-dt);
vy-=28*dt;py+=vy*dt;if(py<0){py=0;vy=0}
px+=(tx-px)*Math.min(1,dt*12);
for(const r of rows){const th=nrm(r.a-phi);if(r.prev>0&&th<0)gen(r);r.prev=th;const arc=th*D;
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
for(const it of r.items){if(it.type=='coin')it.m.children.forEach(c=>c.rotation.y=t*4);
const hl=it.m.userData.halo;if(hl){const s=1+.12*Math.sin(t*6+it.lane);hl.scale.set(s,s,1)}
if(it.type=='nut'&&!it.done){const n=it.m.children[0];n.rotation.z+=dt*7;n.position.y=.6+Math.abs(Math.sin(t*7))*.15}
if(POWER.includes(it.type)&&!it.done){it.m.children[0].rotation.y+=dt*2.5;it.m.position.y=Math.sin(t*4+it.lane)*.15}
<<<<<<< HEAD
if(it.type=='idli'){if(!it.trig&&arc<0&&arc>(DELHI?-60:-30)){it.trig=1;const o=[-1,0,1].filter(l=>l!=it.lane);it.tx=o[it.alt*2|0]*LW}
it.x+=(it.tx-it.x)*Math.min(1,dt*3);it.m.position.x=(DELHI?0:D)+it.x;it.m.children[0].position.y=.04+(it.trig&&Math.abs(it.x-it.tx)>.15?Math.abs(Math.sin(t*12))*.5:0)}
=======
if(it.type=='idli'){if(!it.trig&&arc<0&&arc>-30){it.trig=1;const o=[-1,0,1].filter(l=>l!=it.lane);it.tx=o[it.alt*2|0]*LW}
it.x+=(it.tx-it.x)*Math.min(1,dt*3);it.m.position.x=D+it.x;it.m.children[0].position.y=.04+(it.trig&&Math.abs(it.x-it.tx)>.15?Math.abs(Math.sin(t*12))*.5:0)}
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
if(it.type=='vada'){const c=it.m.children[0],ud=it.m.userData;c.position.y=.9+Math.abs(Math.sin(t*6))*.5;c.scale.setScalar(1+.12*Math.sin(t*10));const sp2=Math.min(1,Math.max(0,(arc+42)/24));ud.gm.scale.set(ud.sx*sp2,sp2,1);ud.drops.forEach((d,k)=>{const f=(t*1.4+k*.37)%1;d.position.y=1.2-f*1.15;d.scale.setScalar(Math.max(.2,1-f*.6))});if(arc>-40&&arc<6)vs=true;if(Math.abs(arc)<5.5&&Math.abs(px-ud.gx)<ud.gw&&py<.05&&sp2>.7&&!(!CHASE&&hasImm(CH[sel],'ghee'))){if(!ghPrev&&!gh){slipT=.5;shake=Math.max(shake,.5);gap+=CHASE?1.5:(bSb>0?-3:-1.5);beep(180,.3,'sawtooth',.05);msg('🛢️ SLIP!')}gh=true}continue}
if(it.type=='sauce'){if(it.done)continue;if(it.t0===undefined&&arc>-70)it.t0=t;const fl=it.t0===undefined?0:(t-it.t0)*16;it.m.position.z=fl;it.m.position.y=1.5+Math.sin(t*3+fl*.2)*.35;it.m.rotation.y+=dt*3;it.m.rotation.z=Math.sin(t*5)*.25;const ea=arc+fl;if(Math.abs(ea)<2&&Math.abs(px-it.x)<1.6){it.done=true;it.m.visible=false;collectFx('sauce');gotSauce(it.kd)}else if(ea>6){it.done=true;it.m.visible=false}continue}
if(it.type=='souv'&&!it.done)it.m.rotation.y+=dt*2.5;
const pick=it.type=='coin'||it.type=='knife'||it.type=='panipuri'||it.type=='souv'||POWER.includes(it.type);if(it.done||Math.abs(arc)>(pick?(bJl>0?6:3.2):Math.max(1.1,speed*dt)))continue;
const dx=Math.abs(px-it.x);
if(pick){if(dx<(bJl>0?4.6:1.4)){it.done=true;it.m.visible=false;if(it.type=='coin'){coins+=(FZ?6:3)*(bJm>0?2:1);if(FEST)festiveCoins++;gap=CHASE?Math.max(1.2,gap-.5):Math.min(GM,gap+.6);collectFx('coin');beep(900,.07,'sine')}else if(it.type=='knife'){knives++;collectFx('knife');beep(1200,.08,'triangle');pop('+1 🔪 Knife')}else if(it.type=='souv'){souv[it.tr]++;collectFx('souv');beep(900+it.tr*180,.14,'triangle',.07);msg('🎁 '+SV[it.tr].e+' '+SV[it.tr].n)}else if(POWER.includes(it.type)){collectFx(it.type);gotPower(it.type)}else{panipuris++;collectFx('panipuri');beep(700,.1,'sine');pop('+1 🥙 Panipuri')}}}
else if(dx<1.25&&py<(it.type=='idli'?1:.8)){it.done=true;hit(it.type)}
<<<<<<< HEAD
else if(!it.nm&&!CHASE&&!DELHI&&dx<2.6){it.nm=1;nearMiss()}}}vt-=dt;if(vs&&vt<=0){vt=.09;vada()}if(AM)aloo(dt)
if(!DELHI&&GHi<GH.length&&dist>=GH[GHi].d){pop('👻 Passed '+GH[GHi].n+'!');beep(1000,.12,'triangle',.06);GHi++;while(GHi<GH.length&&dist>=GH[GHi].d)GHi++}
if(TUT&&t>10){TUT=false;try{localStorage.setItem('b3tut','1')}catch(e){}}
if(!CHASE){if(gap>=GM-.5&&!leadOn){leadOn=1;pop('💨 Big Lead! The Dosa is far behind')}else if(gap<12)leadOn=0}
if(!DELHI&&!CHASE&&Math.floor(dist/500)>msHit){msHit=Math.floor(dist/500);pop('🎉 '+fmt(msHit*500)+' m!');beep(1250,.14,'triangle',.07);buzz(25)}
if(CHASE){bmisT-=dt;if(bmisT<=0){bmisT=2.5+Math.random()*3;if(Math.random()<.6){gap=Math.max(1,gap-(2+Math.random()*3));msg('The Bonda stumbled!')}}if(gap<=1.5)return chaseEnd(true);if(dist>2500)return chaseEnd(false)}}
function draw(A){if(st=='intro'){drawIntro(A);return}const w=innerWidth,h=innerHeight,run=st=='run'||st=='pause';
if(DELHI&&delhiFlag&&delhiFlag.group.visible){delhiFlag.cloth.position.y=8.9+3*Math.min(1,Math.max(0,(gclk-delhiFlag.since)/1.5));delhiFlag.cloth.rotation.y=Math.sin(A*5)*.12}
if(DELHI&&pilotTape){const n=Math.min(1,Math.max(0,(dist-delhiRun.length+10)/10));pilotTape.left.position.x=-2.6-3*n;pilotTape.right.position.x=2.6+3*n;pilotTape.left.rotation.z=n*.8;pilotTape.right.rotation.z=-n*.8}
T.rotation.y=phi;gt.offset.y=-phi*D/40;for(const l of AL){const q=nrm(l.a-phi);l.m.position.set(strt?l.x:-D+(D+l.x)*Math.cos(q),.4,strt?q*D:(D+l.x)*Math.sin(q))}
if(DELHI){for(const r of rows){const p=pilotPoint(r.pilotDistance);r.g.position.set(p.x,p.y,p.z);r.g.rotation.y=-p.b*Math.PI/180;if(r.g.children[0])r.g.children[0].visible=false;r.items.forEach(it=>it.m.position.x=it.x)}}
else for(const r of rows){const q=nrm(r.a-phi);if(r.g.children[0])r.g.children[0].visible=true;if(strt){r.g.position.set(-D,0,q*D);r.g.rotation.y=0}else{r.g.position.set(-D,0,0);r.g.rotation.y=-q}}
carts.forEach(c=>c.visible=!DELHI);
=======
else if(!it.nm&&!CHASE&&dx<2.6){it.nm=1;nearMiss()}}}vt-=dt;if(vs&&vt<=0){vt=.09;vada()}if(AM)aloo(dt)
if(GHi<GH.length&&dist>=GH[GHi].d){pop('👻 Passed '+GH[GHi].n+'!');beep(1000,.12,'triangle',.06);GHi++;while(GHi<GH.length&&dist>=GH[GHi].d)GHi++}
if(TUT&&t>10){TUT=false;try{localStorage.setItem('b3tut','1')}catch(e){}}
if(!CHASE){if(gap>=GM-.5&&!leadOn){leadOn=1;pop('💨 Big Lead! The Dosa is far behind')}else if(gap<12)leadOn=0}
if(!CHASE&&Math.floor(dist/500)>msHit){msHit=Math.floor(dist/500);pop('🎉 '+fmt(msHit*500)+' m!');beep(1250,.14,'triangle',.07);buzz(25)}
if(CHASE){bmisT-=dt;if(bmisT<=0){bmisT=2.5+Math.random()*3;if(Math.random()<.6){gap=Math.max(1,gap-(2+Math.random()*3));msg('The Bonda stumbled!')}}if(gap<=1.5)return chaseEnd(true);if(dist>2500)return chaseEnd(false)}}
function draw(A){if(st=='intro'){drawIntro(A);return}const w=innerWidth,h=innerHeight,run=st=='run'||st=='pause';
T.rotation.y=phi;gt.offset.y=-phi*D/40;for(const l of AL){const q=nrm(l.a-phi);l.m.position.set(strt?l.x:-D+(D+l.x)*Math.cos(q),.4,strt?q*D:(D+l.x)*Math.sin(q))}for(const r of rows){const q=nrm(r.a-phi);if(strt){r.g.position.set(-D,0,q*D);r.g.rotation.y=0}else{r.g.position.set(-D,0,0);r.g.rotation.y=-q}}
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
let tg=px;if(AM&&st!='over')for(const l of AL){const a2=nrm(l.a-phi)*D;if(l.armed&&a2>0&&a2<dg+8)tg=l.x}
dxp=AM?dxp+(tg-dxp)*.12:px;const th=dg/D,rad=D+dxp;
const ov=st=='over';let hj=0;if(!ov)for(const r of rows){const d=r.prev*D-dg;if(Math.abs(d)<3.4)for(const it of r.items)if(it.type!='coin'&&Math.abs(dxp-it.x)<2.1)hj=Math.max(hj,2*(1-(d/3.4)**2))}
dosa.position.set(strt?dxp:-D+rad*Math.cos(th),(ov?0:Math.abs(Math.sin(A*10))*.25)+hj,strt?dg:rad*Math.sin(th));dosa.rotation.y=(strt?0:-th)+(AM&&AL.length?Math.sin(A*5)*.5:0);{const f=AM?1-Math.min(.7,AL.length*.06):1;fill.scale.set(f,f*.7,f)}
<<<<<<< HEAD
if(DELHI){const caught=ov&&!delhiRun.completed,lag=caught?dg-Math.min(1,oa/1.1)*(dg+4):dg,target=dist-lag,p=pilotPoint(target),b=p.b*Math.PI/180,extra=Math.min(0,target);
dosa.position.set(p.x+Math.sin(b)*extra+Math.cos(b)*dxp,p.y+(ov?0:Math.abs(Math.sin(A*10))*.25)+hj,p.z-Math.cos(b)*extra+Math.sin(b)*dxp);dosa.rotation.y=-b+(caught&&oa>.8?Math.PI:0);
if(caught&&!cl&&oa>1.05){cl=1;panHit();$('say').textContent='Caught you!';$('say').style.display='block'}}
=======
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
legs.forEach((l,i)=>l.rotation.x=ov?0:Math.sin(A*10+i*3.14)*.9);
const sl=Math.min(1,Math.max(0,(oa-.9)/.25));arm.rotation.x=ov?-.4*(1-sl)-2.3*sl:-.6+Math.sin(A*5)*.6;
if(CHASE){const thB=-dg/D,radB=D+dxp;let hjB=0;for(const r of rows){const d=r.prev*D+dg;if(Math.abs(d)<3.4)for(const it of r.items)if(it.type!='coin'&&Math.abs(dxp-it.x)<2.1)hjB=Math.max(hjB,2*(1-(d/3.4)**2))}
bon.position.set(strt?dxp:-D+radB*Math.cos(thB),.97+Math.abs(Math.sin(A*10))*.2+hjB,strt?-dg:radB*Math.sin(thB));bon.rotation.y=(strt?0:-thB)+Math.PI;
const phB=A*9;bLegs.forEach((l,i)=>l.rotation.x=Math.sin(phB+i*Math.PI)*.6);bArms.forEach((a,i)=>a.rotation.x=-Math.sin(phB+i*Math.PI)*.6)}
else{bLegs.forEach(l=>l.rotation.x=0);bArms.forEach(a=>a.rotation.x=0)}
<<<<<<< HEAD
if(ov&&!chEnded&&!DELHI){if(!cl&&oa>1.15){cl=1;panHit();buzz(150);shake=1;fo=.9;$('say').textContent=sayLine;$('say').style.display='block'}const sq=oa>1.15?Math.max(.3,1-(oa-1.15)*8):1;if(endChase){bon.position.set(px,.97*sq,0);bon.scale.set(1+(1-sq)*.6,sq,1+(1-sq)*.6)}else{ensureAv();bon.visible=false;selAv.visible=true;const bs=selAv.userData.bs;selAv.position.set(px,selAvY*sq,0);selAv.scale.set(bs*(1+(1-sq)*.6),bs*sq,bs*(1+(1-sq)*.6));updClip(selAv)}}
panBg();carts.forEach(c=>{const u=c.userData;u.varm.rotation.z=Math.sin(A*5+u.ph)*.6;u.awn.rotation.z=Math.sin(A*1.5+u.ph)*.015;u.steam.forEach((m,k)=>{const f=(A*.5+u.ph*.1+k*.33)%1;m.position.set(-.45+Math.sin(f*6+k)*.1,1.7+f*1.1,0);m.scale.setScalar(.6+f);m.material.opacity=.3*(1-f)})});
cam.fov=70+(run?speed*.4+((bCh>0||bTm>0)?6:0):0);cam.updateProjectionMatrix();
if(ov&&!chEnded&&!DELHI){const e0=Math.min(1,oa),e=e0*e0*(3-2*e0);cam.position.set(px+2.6*e+(Math.random()-.5)*shake*.4,1.7+.6*e,-4.2*e);cam.lookAt(px-(strt?0:3.3)*(1-e),1.2+.2*e,-25+26.2*e)}
else if(DELHI){const p=pilotPoint(dist),b=p.b*Math.PI/180;cam.position.set(p.x+Math.cos(b)*px+(Math.random()-.5)*shake*.4,p.y+1.7+py+(run?Math.sin(A*14*cm)*.06:0),p.z+Math.sin(b)*px);cam.rotation.set(p.pitch-.05+vy*.004,-b,(px-tx)*.03+Math.sin(A*22)*slipT*.45);pl.position.set(cam.position.x,p.y+4,cam.position.z-4);if(pilotGround){pilotGround.position.x=p.x;pilotGround.position.z=p.z}}
else{cam.position.set(px+(Math.random()-.5)*shake*.4,1.7+py+(run?Math.sin(A*14*cm)*.06:0),0);cam.rotation.set(-.05+vy*.004+slipT*.12*Math.sin(A*17),strt?0:.13,(px-tx)*.03+Math.sin(A*22)*slipT*.45);pl.position.set(px,4,-4)}
R.setScissorTest(false);R.setViewport(0,0,w,h);R.render(S,cam);
$('mid').style.visibility=ov?'hidden':'visible';if(!ov){const b=$('mir').getBoundingClientRect();rc.aspect=b.width/b.height;rc.updateProjectionMatrix();
if(DELHI){rc.position.set(cam.position.x,cam.position.y+.3,cam.position.z);rc.lookAt(dosa.position.x,dosa.position.y+2.3,dosa.position.z)}else{rc.position.set(px,2,0);rc.lookAt(dosa.position.x,2.3,dosa.position.z)}
R.setScissorTest(true);R.setScissor(b.left,h-b.bottom,b.width,b.height);R.setViewport(b.left,h-b.bottom,b.width,b.height);R.render(S,rc)}
{const bt=(bCh>0?'<div class="bf ch">🥥 Chutney '+Math.ceil(bCh)+'s · speed up</div>':'')+(bSb>0?'<div class="bf sb">🍲 Sambhar '+Math.ceil(bSb)+'s'+(sbShield?' · shield ready':' · shield used')+' · oil ×3, damage ×2</div>':'')+(bTm>0?'<div class="bf tm">🍅 Tomato '+Math.ceil(bTm)+'s · fast but burning</div>':'')+(bJl>0?'<div class="bf jl">🌀 Magnet '+Math.ceil(bJl)+'s</div>':'')+(bJm>0?'<div class="bf jm">🟤 Double Coins '+Math.ceil(bJm)+'s</div>':'');if(bt!==lastBt){$('buffs').innerHTML=bt;lastBt=bt}}
$('sc').textContent=DELHI?pilotMeters(dist)+' / '+pilotMeters(pilotRoute.data.distance)+' m':Math.floor(dist)+' m';if(DELHI)pilotHUD();{const g=$('ghs'),n=run&&GH[GHi],tx=n?'👻 '+n.n+' · '+fmt(Math.ceil(n.d-dist))+' m':'';if(g.textContent!==tx){g.textContent=tx;g.style.display=tx?'block':'none'}}
{const c=$('cap'),tx=TUT&&run?(t<3.3?'Swipe ← → (or arrow keys) to change lanes':t<6.6?'Swipe up, tap or press Space to jump':'Coins refill the DOSA GAP bar. Hits drain it. Empty = CLANG!'):'';if(st!='intro'&&c.textContent!==tx){c.textContent=tx;c.style.opacity=tx?1:0}}
{const al=$('al'),Lp=Math.floor(dist/(TAU*D));al.style.display=(AM||CHASE)?'block':'none';if(AM)al.textContent=Lp%2?'🥔 '+AL.length+' aloo left · crushed '+cr:'Lap '+(Lp+1)+': Dosa is spilling aloo...';else if(CHASE)al.textContent='🍳 Chasing the Bonda — '+Math.ceil(dg)+'m to catch'}$('cn').textContent='🟡 '+coins;
const gf=$('gf');if(CHASE){gf.style.width=Math.max(0,Math.min(100,(14-gap)/12.5*100))+'%';gf.style.background=gap<4?'#5fbf4e':gap<8?'#ffb02e':'#e63a1e'}else{gf.style.width=Math.max(0,Math.min(100,(gap-3)/(GM-3)*100))+'%';gf.style.background=gap<7?'#e63a1e':gap<12?'#ffb02e':'#4fc06a'}$('gb').classList.toggle('urgent',st=='run'&&!CHASE&&gap<7);
$('fl').style.opacity=fo;$('bonda').style.display=ov&&!DELHI?'none':'block';$('bonda').style.transform='translate('+(px-tx)*-10+'px,'+(run?Math.sin(A*14*cm)*5:0)+'px)'}
function loop(now){requestAnimationFrame(loop);if(runEv=='delhi')lastFinish=null;const dt=Math.min((now-last)/1000,.05);last=now;
=======
if(ov&&!chEnded){if(!cl&&oa>1.15){cl=1;panHit();buzz(150);shake=1;fo=.9;$('say').textContent=sayLine;$('say').style.display='block'}const sq=oa>1.15?Math.max(.3,1-(oa-1.15)*8):1;if(endChase){bon.position.set(px,.97*sq,0);bon.scale.set(1+(1-sq)*.6,sq,1+(1-sq)*.6)}else{ensureAv();bon.visible=false;selAv.visible=true;const bs=selAv.userData.bs;selAv.position.set(px,selAvY*sq,0);selAv.scale.set(bs*(1+(1-sq)*.6),bs*sq,bs*(1+(1-sq)*.6));updClip(selAv)}}
panBg();carts.forEach(c=>{const u=c.userData;u.varm.rotation.z=Math.sin(A*5+u.ph)*.6;u.awn.rotation.z=Math.sin(A*1.5+u.ph)*.015;u.steam.forEach((m,k)=>{const f=(A*.5+u.ph*.1+k*.33)%1;m.position.set(-.45+Math.sin(f*6+k)*.1,1.7+f*1.1,0);m.scale.setScalar(.6+f);m.material.opacity=.3*(1-f)})});
cam.fov=70+(run?speed*.4+((bCh>0||bTm>0)?6:0):0);cam.updateProjectionMatrix();
if(ov&&!chEnded){const e0=Math.min(1,oa),e=e0*e0*(3-2*e0);cam.position.set(px+2.6*e+(Math.random()-.5)*shake*.4,1.7+.6*e,-4.2*e);cam.lookAt(px-(strt?0:3.3)*(1-e),1.2+.2*e,-25+26.2*e)}
else{cam.position.set(px+(Math.random()-.5)*shake*.4,1.7+py+(run?Math.sin(A*14*cm)*.06:0),0);cam.rotation.set(-.05+vy*.004+slipT*.12*Math.sin(A*17),strt?0:.13,(px-tx)*.03+Math.sin(A*22)*slipT*.45)}pl.position.set(px,4,-4);
R.setScissorTest(false);R.setViewport(0,0,w,h);R.render(S,cam);
$('mid').style.visibility=ov?'hidden':'visible';if(!ov){const b=$('mir').getBoundingClientRect();rc.aspect=b.width/b.height;rc.updateProjectionMatrix();
rc.position.set(px,2,0);rc.lookAt(dosa.position.x,2.3,dosa.position.z);
R.setScissorTest(true);R.setScissor(b.left,h-b.bottom,b.width,b.height);R.setViewport(b.left,h-b.bottom,b.width,b.height);R.render(S,rc)}
{const bt=(bCh>0?'<div class="bf ch">🥥 Chutney '+Math.ceil(bCh)+'s · speed up</div>':'')+(bSb>0?'<div class="bf sb">🍲 Sambhar '+Math.ceil(bSb)+'s'+(sbShield?' · shield ready':' · shield used')+' · oil ×3, damage ×2</div>':'')+(bTm>0?'<div class="bf tm">🍅 Tomato '+Math.ceil(bTm)+'s · fast but burning</div>':'')+(bJl>0?'<div class="bf jl">🌀 Magnet '+Math.ceil(bJl)+'s</div>':'')+(bJm>0?'<div class="bf jm">🟤 Double Coins '+Math.ceil(bJm)+'s</div>':'');if(bt!==lastBt){$('buffs').innerHTML=bt;lastBt=bt}}
$('sc').textContent=Math.floor(dist)+' m';{const g=$('ghs'),n=run&&GH[GHi],tx=n?'👻 '+n.n+' · '+fmt(Math.ceil(n.d-dist))+' m':'';if(g.textContent!==tx){g.textContent=tx;g.style.display=tx?'block':'none'}}
{const c=$('cap'),tx=TUT&&run?(t<3.3?'Swipe ← → (or arrow keys) to change lanes':t<6.6?'Swipe up, tap or press Space to jump':'Coins refill the DOSA GAP bar. Hits drain it. Empty = CLANG!'):'';if(st!='intro'&&c.textContent!==tx){c.textContent=tx;c.style.opacity=tx?1:0}}
{const al=$('al'),Lp=Math.floor(dist/(TAU*D));al.style.display=(AM||CHASE)?'block':'none';if(AM)al.textContent=Lp%2?'🥔 '+AL.length+' aloo left · crushed '+cr:'Lap '+(Lp+1)+': Dosa is spilling aloo...';else if(CHASE)al.textContent='🍳 Chasing the Bonda — '+Math.ceil(dg)+'m to catch'}$('cn').textContent='🟡 '+coins;
const gf=$('gf');if(CHASE){gf.style.width=Math.max(0,Math.min(100,(14-gap)/12.5*100))+'%';gf.style.background=gap<4?'#5fbf4e':gap<8?'#ffb02e':'#e63a1e'}else{gf.style.width=Math.max(0,Math.min(100,(gap-3)/(GM-3)*100))+'%';gf.style.background=gap<7?'#e63a1e':gap<12?'#ffb02e':'#4fc06a'}$('gb').classList.toggle('urgent',st=='run'&&!CHASE&&gap<7);
$('fl').style.opacity=fo;$('bonda').style.display=ov?'none':'block';$('bonda').style.transform='translate('+(px-tx)*-10+'px,'+(run?Math.sin(A*14*cm)*5:0)+'px)'}
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
if(st=='run')step(dt);else if(st=='menu')phi-=dt*12/D;else if(st=='intro'){introT=(performance.now()-introStart)/1000;if(introT>=INTRO_T)beginRun(introEv)}else oa+=dt;
dg+=(gap-dg)*Math.min(1,dt*6);shake=Math.max(0,shake-dt*1.5);fo=Math.max(0,fo-dt*2);if(st!='pause')gclk+=dt;document.body.classList.toggle('playing',st=='run'||st=='pause');if(st!='menu')draw(gclk);drawOrbs(dt)}
requestAnimationFrame(loop);
function rs(){fitBgTex();R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();IR.setSize(innerWidth,innerHeight)}addEventListener('resize',rs);rs();
function mv(d){if(st=='run'){lane=Math.max(-1,Math.min(1,lane+d));tx=lane*LW;beep(300,.05)}}
function jump(){if(st=='run'&&py<.05){vy=10;beep(500,.08)}}
addEventListener('keydown',e=>{const k=e.key;if(st=='intro'){if(introT>.3)beginRun(introEv);return}
if((k=='Escape'||k=='p'||k=='P')&&(st=='run'||st=='pause')){st=='run'?pauseRun():resumeRun();return}
if(k=='ArrowLeft'||k=='a'||k=='A')mv(-1);else if(k=='ArrowRight'||k=='d'||k=='D')mv(1);
else if(k=='ArrowUp'||k=='w'||k=='W'||k==' ')jump();
if((k==' '||k=='Enter')&&st!='run'&&$('go').style.display!='none'||(k=='Enter'&&st=='menu'))start(st=='menu'?undefined:runEv)});
let sx=0,sy=0;addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});
<<<<<<< HEAD
addEventListener('pointerup',e=>{if(st!='run')return;if(e.target&&e.target.closest&&e.target.closest('#pbtn,#pz,#pilotCredit'))return;const dx=e.clientX-sx,dy=e.clientY-sy;
if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1);else if(dy<25)jump()});
$('rt').onclick=()=>beginRun(runEv);
$('gox').onclick=async e=>{if(DELHI||runEv=='delhi')return;const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g,d=Math.floor(dist);
=======
addEventListener('pointerup',e=>{if(st!='run')return;if(e.target&&e.target.closest&&e.target.closest('#pbtn,#pz'))return;const dx=e.clientX-sx,dy=e.clientY-sy;
if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1);else if(dy<25)jump()});
$('rt').onclick=()=>beginRun(runEv);
$('gox').onclick=async e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g,d=Math.floor(dist);
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
if(g=='brag')openBrag();
else if(g=='signin'){$('mn').onclick();tab='me';acctMode='up';menu()}
else if(g=='share'){const s=prof&&prof.streak?' 🔥'+prof.streak:'';share(runEv=='daily'?'🍳 Bondam Run · Daily Tawa #'+(today()-DAY0+1)+'\n🏃 '+fmt(d)+' m'+s+'\nSame layout for everyone today. Beat me!':'🍳 I ran '+fmt(d)+' m from the Masala Dosa in Bondam Run!'+s,gameUrl())}
else if(g=='chal'){const r=lastFinish;if(!r||!r.result)return;b.disabled=true;try{const c=await api('/api/challenges',{method:'POST',body:{result:r.result}});r.result=null;goButtons();netDrop('chs');share('🍳 I ran '+fmt(d)+' m on this Bondam Run layout. Beat me! Code '+c.code,gameUrl()+'?c='+c.code)}catch(x){b.disabled=false;msg(acctWhy(x))}}};
$('pg').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target&&/^acP?2?$|^acU$/.test(e.target.id||''))acctGo()});
$('pbtn').onclick=e=>{e.stopPropagation();pauseRun()};$('pzr').onclick=resumeRun;$('pzq').onclick=restartRun;$('pzm').onclick=quitRun;
setTimeout(()=>{try{R.compile(KI.sc,KI.cam)}catch(e){}},2500);
addEventListener('pointerup',()=>{if(st=='intro'&&introT>.5)beginRun(introEv)});
<<<<<<< HEAD
$('mn').onclick=()=>{$('go').style.display='none';$('ov').style.display='flex';st='menu';DELHI=false;document.body.classList.remove('delhi-pilot','pilot-ended');$('pilotHud').textContent='';if(delhiWorld)delhiWorld.visible=false;$('go').querySelector('h1').textContent='Clang! 🍳';gap=dg=14;bon.visible=false;$('say').style.display='none';strt=0;T.visible=true;GP.visible=false;$('bonda').style.filter='';$('bonda').className='';$('bhorn').style.display='none';tab=runEv=='chal'&&chal?'cd':'home';if(tab=='cd')chView=chal.code;chal=null;RM={};mus('menu');menu()};
=======
$('mn').onclick=()=>{$('go').style.display='none';$('ov').style.display='flex';st='menu';gap=dg=14;bon.visible=false;$('say').style.display='none';strt=0;T.visible=true;GP.visible=false;$('bonda').style.filter='';$('bonda').className='';$('bhorn').style.display='none';tab=runEv=='chal'&&chal?'cd':'home';if(tab=='cd')chView=chal.code;chal=null;RM={};mus('menu');menu()};
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
applyMg();if(pendingCode){if(online()){tab='cd';chView=pendingCode}else{tab='me';acctMode='up'}}menu();setTimeout(goOnline,300);try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st=='run')pauseRun()}else if(online()&&st=='menu')loadProfile().then(()=>{if(st=='menu'&&tab=='home')safeMenu()})});addEventListener('online',()=>{if(online())cloudSync()});setTimeout(()=>{['audio/menu.mp3','audio/run.mp3'].forEach(u=>fetch(u).catch(()=>{}))},400);
['pointerup','touchend','click','keydown'].forEach(v=>addEventListener(v,()=>{if(st=='menu'&&!MS&&!musFail)mus('menu')}));
let ipe=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ipe=e});
function tryInstall(){if(ipe){ipe.prompt()}else{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.navigator.standalone;msg(ios?'Tap Share, then "Add to Home Screen"':'Use your browser menu to Install App')}}
