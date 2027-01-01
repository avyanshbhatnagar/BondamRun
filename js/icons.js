function bo(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}
const orbM={skin:M(0xc98a30,{roughness:.7}),white:new THREE.MeshBasicMaterial({color:0xffffff}),black:new THREE.MeshBasicMaterial({color:0x111111}),
gold:M(0xffd23a,{metalness:.6,roughness:.35,emissive:0x4a2e00}),silver:M(0xc7ccd4,{metalness:.8,roughness:.3}),wood:M(0x6b3d18,{roughness:.9}),
blue:M(0x3f6fe0,{metalness:.3}),pink:M(0xd15fae,{metalness:.3}),navy:M(0x2b3a66),green:M(0x2e9e3a,{roughness:.7}),red:M(0xd83a2a)};
const _cq=new THREE.Quaternion(),_cp=new THREE.Vector3(),_cn=new THREE.Vector3();
function updClip(g){const u=g.userData;if(!u.clipA)return;g.updateWorldMatrix(true,true);g.getWorldQuaternion(_cq);g.getWorldPosition(_cp);u.clipA.setFromNormalAndCoplanarPoint(_cn.set(-1,0,0).applyQuaternion(_cq),_cp);u.clipB.setFromNormalAndCoplanarPoint(_cn.set(1,0,0).applyQuaternion(_cq),_cp)}
function mgKeyStr(){return mg&&mg.ka?mg.ka+'/'+mg.kb:''}
const sphP=t=>Math.sqrt(Math.max(0,1-Math.pow(2*t-1,2)))*.85,bL={hx:.32,hy:-.62,ax:.76,ay:.15};
const DESC={
bonda:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0xc98a30,lc:0xc98a30,ro:.55,me:0,L:bL,E:{x:.28,y:.18,r:.13},sc:.62,acc:[]},
zap:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0xffcf3f,lc:0xc98a30,ro:.4,me:.4,L:bL,E:{x:.28,y:.16,r:.12},sc:.62,acc:['crest']},
grill:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0x7a3b1f,lc:0xc98a30,ro:.85,me:0,L:bL,E:{x:.28,y:.18,r:.13},sc:.62,acc:['marks']},
party:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0xc98a30,lc:0xc98a30,ro:.55,me:0,L:bL,E:{x:.28,y:.18,r:.13},sc:.62,acc:['hat']},
mystery:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0x6a3fb0,lc:0x6a3fb0,ro:.25,me:.6,L:bL,E:{x:.28,y:.18,r:.13},sc:.62,acc:['stars']},
trail:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0xd9a04b,lc:0xc98a30,ro:.55,me:0,L:bL,E:{x:.28,y:.18,r:.13},sc:.62,acc:[]},
sunset:{p:sphP,yb:-.85,yt:.85,sx:1,sz:1,col:0xe48b52,lc:0xc98a30,ro:.55,me:0,L:bL,E:{x:.28,y:.18,r:.13},sc:.62,acc:[]},
chilli:{p:t=>Math.sqrt(Math.max(0,1-Math.pow(2*t-1,2)))*.58,yb:-.98,yt:.98,sx:1,sz:1,col:0xd9a238,lc:0xd9a238,ro:.7,me:0,L:{hx:.22,hy:-.86,ax:.6,ay:.12},E:{x:.2,y:.28,r:.13},sc:.55,acc:['stem']},
kaapi:{pts:[[0,.5],[.04,.78],[.12,.9],[.22,1.0],[.26,.52],[.5,.54],[1,.6]],yb:-.66,yt:.675,sx:1,sz:1,col:0xd2d6dc,lc:0xc98a30,ro:.28,me:.4,L:{hx:.34,hy:-.6,ax:.64,ay:.1},E:{x:.2,y:.15,r:.12},sc:.5,acc:['froth']},
turtle:{p:t=>Math.sqrt(Math.max(0,1-t*t)),yb:-.04,yt:.74,sx:1.05,sz:1.2,col:0x3a7a2a,lc:0x8fc24a,ro:.55,me:0,L:{hx:.55,hy:-.1,hz:-.55,ax:.62,ay:-.1,az:.6},E:{x:.17,y:.3,r:.1},sc:.7,acc:['shellrim','tail']}};
function lerpPts(pts,t){for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*(t-a[0])/Math.max(1e-6,b[0]-a[0])}}return pts[pts.length-1][1]}
function mkBlend(g,ka,kb){const A=DESC[ka],B=DESC[kb],av=(x,y)=>(x+y)/2,rf=(d,t)=>d.pts?lerpPts(d.pts,t):d.p(t);
const yb=av(A.yb,B.yb),yt=av(A.yt,B.yt),H=yt-yb,sx=av(A.sx,B.sx),sz=av(A.sz,B.sz),mix=(c1,c2)=>new THREE.Color(c1).lerp(new THREE.Color(c2),.5);
const bm=new THREE.MeshStandardMaterial({color:mix(A.col,B.col),roughness:av(A.ro,B.ro),metalness:av(A.me,B.me)}),lm=new THREE.MeshStandardMaterial({color:mix(A.lc,B.lc),roughness:.6});
const R=y=>{const t=Math.min(1,Math.max(0,(y-yb)/H));return Math.max(.02,(rf(A,t)+rf(B,t))/2)};
const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push(new THREE.Vector2(R(yb+t*H),yb+t*H))}
const body=new THREE.Mesh(new THREE.LatheGeometry(pts,32),bm);body.scale.set(sx,1,sz);g.add(body);
const ex=av(A.E.x,B.E.x),ey=av(A.E.y,B.E.y),er=av(A.E.r,B.E.r),rr=R(ey),ez=rr*sz*Math.sqrt(Math.max(.25,1-Math.pow(ex/(rr*sx),2)))-.02;
[-ex,ex].forEach(x=>{g.add(bo(new THREE.SphereGeometry(er,10,8),orbM.white,x,ey,ez));g.add(bo(new THREE.SphereGeometry(er*.46,8,6),orbM.black,x,ey,ez+er*.8))});
const my=ey-.34;g.userData.face={ex,ey,ez:ez+er*.1,r:er,my,mz:R(my)*sz-.02,fs:1};
const tops=[],surf=[];[A,B].forEach(d=>d.acc.forEach(a=>(['hat','stem','crest','froth'].includes(a)?tops:surf).push(a)));
const offs=tops.length>1?[-.2,.2]:[0],kk=tops.length>1?.75:1;
tops.forEach((a,i)=>{const xo=offs[i]||0;
if(a=='hat'){g.add(bo(new THREE.ConeGeometry(.4*kk,.7*kk,10),M(0xff6fae),xo,yt+.22*kk,0));g.add(bo(new THREE.SphereGeometry(.08*kk,6,6),orbM.gold,xo,yt+.58*kk,0))}
else if(a=='stem'){const st=bo(new THREE.CylinderGeometry(.07*kk,.1*kk,.34*kk,8),M(0x2e8a2a),xo,yt+.05,0);st.rotation.z=-.2;g.add(st);g.add(bo(new THREE.SphereGeometry(.085*kk,8,6),M(0x2e8a2a),xo+.04,yt+.26*kk,0))}
else if(a=='crest'){const cr=bo(new THREE.OctahedronGeometry(.34*kk,0),M(0x3f6fe0,{emissive:0x0a1a55}),xo,yt-.02,0);cr.scale.set(.6,1.4,.45);g.add(cr)}
else{const fr=bo(new THREE.SphereGeometry(.5,18,8,0,Math.PI*2,0,Math.PI/2),M(0xd9b98a,{roughness:.9}),xo,yt-.02,0);fr.scale.set(kk,.45*kk,kk);g.add(fr);[[-.2,.0,.1],[.18,.02,-.1],[0,.04,.2]].forEach(b2=>g.add(bo(new THREE.SphereGeometry(.06*kk,8,6),M(0xefd9b2),xo+b2[0]*kk,yt+.12+b2[1],b2[2]*kk)));[[.05,.45,.05,.1],[-.05,.7,.05,.13]].forEach(a3=>g.add(bo(new THREE.SphereGeometry(a3[3]*kk,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28}),xo+a3[0],yt+a3[1],a3[2])))}});
surf.forEach(a=>{
if(a=='marks'){const gm=M(0x2a1a10);for(let ai=0;ai<7;ai++)for(let hi=0;hi<3;hi++){const an=ai*.9+hi*.3,y=yb+H*[.22,.5,.76][hi];if(Math.cos(an)>.45&&y>yb+H*.33)continue;const rr2=R(y),m2=bo(new THREE.BoxGeometry(.3,.06,.05),gm,Math.sin(an)*rr2*sx,y,Math.cos(an)*rr2*sz);m2.rotation.y=an;g.add(m2)}}
else if(a=='stars'){for(let i=0;i<16;i++){const y=yb+H*(.08+.84*i/15),an=i*2.4;if(Math.cos(an)>.5&&y>yb+H*.4&&y<yb+H*.72)continue;const rr2=R(y);g.add(bo(new THREE.OctahedronGeometry(.07,0),orbM.gold,Math.sin(an)*rr2*sx,y,Math.cos(an)*rr2*sz))}}
else if(a=='shellrim'){const rim=bo(new THREE.TorusGeometry(R(yb+.05),.06,8,24),M(0xd8c68a),0,yb+.05,0);rim.rotation.x=Math.PI/2;rim.scale.set(sx,sz,1);g.add(rim)}
else if(a=='tail'){const tl=bo(new THREE.ConeGeometry(.12,.4,8),lm,0,yb+H*.2,-R(yb+H*.2)*sz-.12);tl.rotation.x=-Math.PI/2;g.add(tl)}});
const LA=(k,d)=>av(A.L[k]||d,B.L[k]||d);
g.userData.arms=g.userData.arms||[];_addLimbs(g,lm,{hx:LA('hx',0),hy:LA('hy',0),hz:LA('hz',0),ax:LA('ax',0),ay:LA('ay',0),az:LA('az',0)});
g.scale.setScalar(av(A.sc,B.sc))}
let _addLimbs=null;
const SNACK={jalebi:[16751903,'ring'],vada:[12155438,'ring'],idli:[16052708,'disc'],samosa:[14260797,'cone'],jamun:[8006166,'ball'],laddu:[16758062,'ball'],modak:[16773316,'drop'],puri:[14198346,'ball'],momo:[15853523,'drop'],tikka:[16761178,'cube'],lassi:[16765514,'cup'],kulfi:[16177064,'cone'],dhokla:[16769357,'cube'],pakora:[13140523,'drop'],rasgulla:[16777215,'ball'],chai:[12876362,'cup']};
function snack(g,k){const [col,sh]=SNACK[k],m=new THREE.MeshStandardMaterial({color:col,roughness:.45}),add=(geo,mat,x,y,z)=>{const o=bo(geo,mat,x,y,z);g.add(o);return o};let z=.74;
if(sh=='ball')add(new THREE.SphereGeometry(.82,18,14),m,0,0,0);
if(sh=='disc'){add(new THREE.SphereGeometry(.88,18,14),m,0,0,0).scale.set(1,.72,.8);z=.66}
if(sh=='ring'){add(new THREE.TorusGeometry(.56,.3,12,28),m,0,0,0);z=.24}
if(sh=='cone'){add(new THREE.ConeGeometry(.9,1.6,k=='kulfi'?16:4),m,0,.08,0).rotation.y=Math.PI/4;z=.52}
if(sh=='drop'){add(new THREE.SphereGeometry(.76,18,14),m,0,-.08,0);add(new THREE.ConeGeometry(.36,.6,12),m,0,.8,0);z=.68}
if(sh=='cube'){add(new THREE.BoxGeometry(1.3,1.2,1),m,0,0,0);z=.52}
if(sh=='cup'){add(new THREE.CylinderGeometry(.68,.5,1.35,20),m,0,0,0);add(new THREE.CylinderGeometry(.7,.7,.12,20),orbM.white,0,.7,0);add(new THREE.CylinderGeometry(.05,.05,.7,8),orbM.gold,.28,1,0).rotation.z=-.3;z=.64}
const ey=sh=='ring'?.52:.16;[-.24,.24].forEach(x=>{add(new THREE.SphereGeometry(.14,10,8),orbM.white,x,ey,z);add(new THREE.SphereGeometry(.07,8,6),orbM.black,x,ey,z+.12)});
_addLimbs(g,m,sh=='ring'||sh=='cone'?{ax:.6}:undefined);g.scale.setScalar(.62)}
function mkOrb(k){_addLimbs=addLimbs;const g=new THREE.Group();
function addLimbs(g,mat,o){mat=mat||orbM.skin;o=o||{};const hx=o.hx!==undefined?o.hx:.32,hy=o.hy!==undefined?o.hy:-.62,ax=o.ax!==undefined?o.ax:.76,ay=o.ay!==undefined?o.ay:.15;const legs=[],arms=[];
[-hx,hx].forEach(x=>{const hip=new THREE.Group();hip.position.set(x,hy,o.hz||0);hip.add(bo(new THREE.CylinderGeometry(.09,.07,.55,8),(x>0&&o.matR?o.matR:mat),0,-.275,0));hip.add(bo(new THREE.SphereGeometry(.1,8,6),orbM.black,0,-.56,.05));g.add(hip);legs.push(hip)});
[-ax,ax].forEach(x=>{const sh=new THREE.Group();sh.position.set(x,ay,o.az||0);sh.add(bo(new THREE.CylinderGeometry(.08,.06,.5,8),(x>0&&o.matR?o.matR:mat),0,-.25,0));sh.add(bo(new THREE.SphereGeometry(.09,8,6),(x>0&&o.matR?o.matR:mat),0,-.5,0));g.add(sh);arms.push(sh)});
g.userData.legs=legs;g.userData.arms=arms}
if(SNACK[k]){snack(g,k)}
else if(k=='bonda'){g.add(bo(new THREE.SphereGeometry(.85,14,10),orbM.skin,0,0,0));[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,8,6),orbM.white,x,.18,.74));g.add(bo(new THREE.SphereGeometry(.06,6,4),orbM.black,x,.18,.86))});addLimbs(g);g.scale.setScalar(.62)}
else if(k=='trail'||k=='sunset'){const trail=k=='trail',skin=M(trail?0xd9a04b:0xe48b52,{roughness:.55}),accent=M(trail?0x32825a:0x9146a5,{roughness:.7});
g.add(bo(new THREE.SphereGeometry(.85,14,10),skin,0,0,0));
const band=bo(new THREE.TorusGeometry(.79,.095,8,24),accent,0,.38,0);band.rotation.x=Math.PI/2;g.add(band);
if(trail){const brim=bo(new THREE.CylinderGeometry(.66,.66,.08,18),accent,0,.73,0);g.add(brim);g.add(bo(new THREE.CylinderGeometry(.4,.5,.25,18),accent,0,.85,0))}
else{const scarf=bo(new THREE.TorusGeometry(.65,.11,8,24),accent,0,-.55,0);scarf.rotation.x=Math.PI/2;g.add(scarf);const tail=bo(new THREE.BoxGeometry(.28,.65,.1),accent,.5,-.75,-.4);tail.rotation.z=.35;g.add(tail)}
[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,8,6),orbM.white,x,.18,.74));g.add(bo(new THREE.SphereGeometry(.06,6,4),orbM.black,x,.18,.86))});addLimbs(g,skin);g.scale.setScalar(.62)}
else if(k=='zap'){g.add(bo(new THREE.SphereGeometry(.85,14,10),M(0xffcf3f,{metalness:.4,emissive:0x5a3a00}),0,0,0));const bolt=bo(new THREE.OctahedronGeometry(.34,0),M(0x3f6fe0,{emissive:0x0a1a55}),0,.74,0);bolt.scale.set(.6,1.4,.45);g.add(bolt);[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.12,8,6),orbM.white,x,.16,.7));g.add(bo(new THREE.SphereGeometry(.055,6,4),orbM.black,x,.16,.82))});addLimbs(g);g.scale.setScalar(.62)}
else if(k=='turtle'){const sh=document.createElement('canvas');sh.width=sh.height=256;const sg=sh.getContext('2d');sg.fillStyle='#17400f';sg.fillRect(0,0,256,256);sg.strokeStyle='#17400f';sg.lineWidth=6;[[128,128],[128,50],[128,206],[60,89],[196,89],[60,167],[196,167]].forEach(h=>{sg.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;sg.lineTo(h[0]+Math.cos(a)*42,h[1]+Math.sin(a)*42)}sg.closePath();sg.fillStyle='hsl('+(100+Math.random()*12)+',48%,'+(30+Math.random()*10)+'%)';sg.fill();sg.stroke()});
const shellM=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(sh),roughness:.55}),skn=M(0x8fc24a,{roughness:.6});
const dome=bo(new THREE.SphereGeometry(1,28,16,0,Math.PI*2,0,Math.PI/2),shellM,0,0,-.1);dome.scale.set(1.05,.74,1.2);g.add(dome);
const belly=bo(new THREE.CylinderGeometry(1,1,.14,28),M(0xd8c68a,{roughness:.7}),0,-.04,-.1);belly.scale.set(1.05,1,1.2);g.add(belly);
const rim=bo(new THREE.TorusGeometry(1,.07,8,28),M(0x2a5a1c),0,0,-.1);rim.rotation.x=Math.PI/2;rim.scale.set(1.05,1.2,1);g.add(rim);
const neck=bo(new THREE.CylinderGeometry(.2,.26,.55,10),skn,0,.08,.98);neck.rotation.x=Math.PI/2;g.add(neck);
const head=bo(new THREE.SphereGeometry(.4,20,14),skn,0,.12,1.32);head.scale.set(1,.9,1.1);g.add(head);
const tail=bo(new THREE.ConeGeometry(.13,.42,8),skn,0,-.02,-1.45);tail.rotation.x=-Math.PI/2;g.add(tail);
[-.17,.17].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.1,10,8),orbM.white,x,.24,1.58));g.add(bo(new THREE.SphereGeometry(.05,8,6),orbM.black,x,.24,1.67))});
addLimbs(g,skn,{hx:.55,hy:-.1,hz:-.55,ax:.62,ay:-.1,az:.6});g.position.z=-.2;g.scale.setScalar(.5)}
else if(k=='basket'){g.add(bo(new THREE.CylinderGeometry(.62,.4,.75,14,1,true),orbM.wood,0,-.08,0));g.add(bo(new THREE.TorusGeometry(.62,.055,8,18),orbM.wood,0,.3,0));g.add(bo(new THREE.TorusGeometry(.5,.045,8,12,Math.PI),orbM.wood,0,.3,0))}
else if(k=='people'){[[-.42,orbM.pink],[.42,orbM.blue]].forEach(([x,mt])=>{g.add(bo(new THREE.SphereGeometry(.26,10,8),mt,x,.35,0));g.add(bo(new THREE.ConeGeometry(.3,.5,10),mt,x,-.22,0));[-.09,.09].forEach(ex=>{g.add(bo(new THREE.SphereGeometry(.065,6,4),orbM.white,x+ex,.37,.21));g.add(bo(new THREE.SphereGeometry(.03,4,4),orbM.black,x+ex,.37,.27))})})}
else if(k=='swords'){[-1,1].forEach(sd=>{const sw=new THREE.Group();const bl=bo(new THREE.ConeGeometry(.1,1.15,4),orbM.silver,0,.5,0);bl.scale.z=.32;sw.add(bl);sw.add(bo(new THREE.BoxGeometry(.34,.08,.08),orbM.gold,0,-.15,0));sw.add(bo(new THREE.CylinderGeometry(.055,.055,.42,8),orbM.wood,0,-.4,0));sw.add(bo(new THREE.SphereGeometry(.08,8,6),orbM.gold,0,-.64,0));sw.rotation.z=sd*.55;g.add(sw)})}
else if(k=='sliders'){[[-.5,-.3],[0,.15],[.5,-.05]].forEach(([x,y])=>{g.add(bo(new THREE.BoxGeometry(.08,1.3,.08),orbM.silver,x,0,0));g.add(bo(new THREE.SphereGeometry(.16,8,6),orbM.gold,x,y,0))})}
else if(k=='id'){g.add(bo(new THREE.BoxGeometry(1.5,1,.08),orbM.blue,0,0,0));g.add(bo(new THREE.CircleGeometry(.2,14),orbM.white,-.48,.1,.05));[.18,-.02,-.22].forEach(y=>g.add(bo(new THREE.BoxGeometry(.5,.07,.05),orbM.white,.28,y,.05)))}
else if(k=='flag'){g.add(bo(new THREE.CylinderGeometry(.04,.04,1.6,6),orbM.silver,-.5,0,0));const c=document.createElement('canvas');c.width=c.height=32;const cx=c.getContext('2d');for(let i=0;i<4;i++)for(let j=0;j<4;j++){cx.fillStyle=(i+j)%2?'#111':'#fff';cx.fillRect(i*8,j*8,8,8)}g.add(bo(new THREE.PlaneGeometry(.9,.6),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}),0,.5,0))}
else if(k=='medal'){const disc=bo(new THREE.CylinderGeometry(.46,.46,.12,18),orbM.gold,0,0,0);disc.rotation.x=Math.PI/2;g.add(disc);g.add(bo(new THREE.TorusGeometry(.3,.045,8,18),orbM.red,0,0,.08));g.add(bo(new THREE.TorusGeometry(.13,.04,8,14),orbM.gold,0,.54,0))}
else if(k=='coin'){const cn=bo(gCoin,orbM.gold,0,0,0);cn.rotation.x=Math.PI/2;cn.scale.set(2.1,2.4,2.1);g.add(cn);const rim=bo(new THREE.TorusGeometry(.62,.07,8,24),orbM.gold,0,0,.12);g.add(rim)}
else if(k=='spin'){const c=document.createElement('canvas');c.width=c.height=128;const cx=c.getContext('2d'),cl=['#e0483a','#3f6fe0','#ffd23a','#2e9e3a','#d15fae','#8a4fd6'];for(let i=0;i<6;i++){cx.fillStyle=cl[i];cx.beginPath();cx.moveTo(64,64);cx.arc(64,64,64,i/6*6.2832,(i+1)/6*6.2832);cx.fill()}const sw2=bo(new THREE.CylinderGeometry(.85,.85,.12,24),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c)}),0,0,0);sw2.rotation.x=Math.PI/2;g.add(sw2)}
else if(k=='target'){const pp=M(0xfff3d6,{roughness:.8}),ink=M(0x3f4a78),wd=M(0x8a5a2a);g.add(bo(new THREE.BoxGeometry(1.1,1.4,.08),pp,0,0,0));g.add(bo(new THREE.BoxGeometry(.6,.2,.12),wd,0,.72,0));[.3,0,-.3].forEach(y=>{g.add(bo(new THREE.BoxGeometry(.18,.12,.04),M(0x3aa14a),-.35,y,.06));g.add(bo(new THREE.BoxGeometry(.5,.08,.04),ink,.12,y,.06))})}
else if(k=='trophy'){g.add(bo(new THREE.CylinderGeometry(.5,.28,.55,16,1,true),orbM.gold,0,.12,0));g.add(bo(new THREE.TorusGeometry(.5,.045,8,16),orbM.gold,0,.39,0));g.add(bo(new THREE.CylinderGeometry(.09,.13,.32,10),orbM.gold,0,-.32,0));g.add(bo(new THREE.CylinderGeometry(.35,.26,.12,14),orbM.gold,0,-.52,0))}
else if(k=='chilli'){const gt=new THREE.SphereGeometry(1,28,20),pa=gt.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i),n=1+.05*Math.sin(x*9+y*4)*Math.cos(z*8+y*6)+.03*Math.sin(y*13+x*5);pa.setXYZ(i,x*n,y*n,z*n)}gt.computeVertexNormals();
const fc=document.createElement('canvas');fc.width=fc.height=128;const fg=fc.getContext('2d');fg.fillStyle='#d9a238';fg.fillRect(0,0,128,128);for(let i=0;i<260;i++){fg.fillStyle=Math.random()<.5?'rgba(140,80,20,.4)':'rgba(255,225,140,.35)';fg.beginPath();fg.arc(Math.random()*128,Math.random()*128,1+Math.random()*3,0,7);fg.fill()}
const bm=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(fc),roughness:.7}),bd=bo(gt,bm,0,0,0);bd.scale.set(.58,.98,.58);bd.rotation.z=.06;g.add(bd);
g.add(bo(new THREE.CylinderGeometry(.07,.1,.34,8),M(0x2e8a2a),.05,1.02,0));g.add(bo(new THREE.SphereGeometry(.085,8,6),M(0x2e8a2a),.1,1.22,0));
[-.2,.2].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,10,8),orbM.white,x,.28,.5));g.add(bo(new THREE.SphereGeometry(.06,8,6),orbM.black,x,.28,.61))});
addLimbs(g,bm,{hx:.22,hy:-.86,ax:.6,ay:.12});g.scale.setScalar(.55)}
else if(k=='kaapi'){const stl=new THREE.MeshStandardMaterial({color:0xd2d6dc,metalness:.4,roughness:.28,emissive:0x34373c});
g.add(bo(new THREE.CylinderGeometry(.6,.5,1.35,28),stl,0,0,0));
const lip=bo(new THREE.TorusGeometry(.6,.05,10,32),stl,0,.675,0);lip.rotation.x=Math.PI/2;g.add(lip);
[-.25,.3].forEach(y=>{const b=bo(new THREE.TorusGeometry(.56+(y+.675)*.075,.025,8,32),stl,0,y,0);b.rotation.x=Math.PI/2;g.add(b)});
g.add(bo(new THREE.CylinderGeometry(.56,.56,.05,24),M(0x4a230f,{roughness:.4}),0,.66,0));
const fr=bo(new THREE.SphereGeometry(.52,20,10,0,Math.PI*2,0,Math.PI/2),M(0xd9b98a,{roughness:.9}),0,.66,0);fr.scale.y=.45;g.add(fr);
[[-.22,.9,.1],[.2,.92,-.12],[.02,.95,.2]].forEach(a=>g.add(bo(new THREE.SphereGeometry(.07,8,6),M(0xefd9b2),a[0],a[1],a[2])));
g.add(bo(new THREE.CylinderGeometry(1.0,.78,.3,32,1,true),new THREE.MeshStandardMaterial({color:0xc4c8ce,metalness:.4,roughness:.3,side:THREE.DoubleSide,emissive:0x2c2f33}),0,-.5,0));
g.add(bo(new THREE.CylinderGeometry(.78,.78,.04,28),stl,0,-.64,0));const dr=bo(new THREE.TorusGeometry(1.0,.04,8,36),stl,0,-.35,0);dr.rotation.x=Math.PI/2;g.add(dr);
[[.1,1.15,.08,.1],[-.1,1.35,.1,.13],[.08,1.55,.1,.16]].forEach(a=>g.add(bo(new THREE.SphereGeometry(a[3],8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28}),a[0],a[1],a[2])));
[-.2,.2].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.12,10,8),orbM.white,x,.15,.5));g.add(bo(new THREE.SphereGeometry(.055,8,6),orbM.black,x,.15,.6))});
addLimbs(g,orbM.skin,{hx:.34,hy:-.6,ax:.64,ay:.1});g.scale.setScalar(.5)}
else if(k=='lifesaver'){const c=document.createElement('canvas');c.width=128;c.height=32;const cx=c.getContext('2d');for(let i=0;i<8;i++){cx.fillStyle=i%2?'#e0483a':'#ffffff';cx.fillRect(i*16,0,16,32)}const tx=new THREE.CanvasTexture(c);tx.wrapS=THREE.RepeatWrapping;g.add(bo(new THREE.TorusGeometry(.5,.22,10,32),new THREE.MeshStandardMaterial({map:tx}),0,0,0))}
else if(k=='event'){const s1=bo(new THREE.OctahedronGeometry(.52,0),M(0xffd23a,{emissive:0x5a3900,metalness:.3}),0,.06,0);s1.scale.set(1,1,.4);g.add(s1);const s2=bo(new THREE.OctahedronGeometry(.52,0),M(0xff6fae,{emissive:0x550022,metalness:.3}),0,.06,0);s2.scale.set(1,1,.4);s2.rotation.z=Math.PI/4;g.add(s2);g.add(bo(new THREE.BoxGeometry(.46,.2,.06),orbM.red,0,-.56,0))}
else if(k=='grill'){g.add(bo(new THREE.SphereGeometry(.85,14,10),M(0x7a3b1f,{roughness:.85}),0,0,0));const gm=M(0x2a1a10);for(let ai=0;ai<7;ai++)for(let hi=0;hi<3;hi++){const a=ai*.9+hi*.3,h=[-.4,.1,.5][hi];if(Math.cos(a)>.45&&h>-.2)continue;const rr=Math.sqrt(.85*.85-h*h)+.005,mk2=bo(new THREE.BoxGeometry(.3,.06,.05),gm,Math.sin(a)*rr,h,Math.cos(a)*rr);mk2.rotation.y=a;g.add(mk2)}[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,8,6),orbM.white,x,.18,.74));g.add(bo(new THREE.SphereGeometry(.06,6,4),orbM.black,x,.18,.86))});addLimbs(g);g.scale.setScalar(.62)}
else if(k=='party'){g.add(bo(new THREE.SphereGeometry(.85,14,10),orbM.skin,0,0,0));g.add(bo(new THREE.ConeGeometry(.4,.7,10),M(0xff6fae),0,1.1,0));g.add(bo(new THREE.SphereGeometry(.08,6,6),orbM.gold,0,1.48,0));[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,8,6),orbM.white,x,.18,.74));g.add(bo(new THREE.SphereGeometry(.06,6,4),orbM.black,x,.18,.86))});addLimbs(g);g.scale.setScalar(.62)}
else if(k=='mystery'){const skin=M(0x6a3fb0,{metalness:.6,roughness:.25,emissive:0x2a1050});g.add(bo(new THREE.SphereGeometry(.85,14,10),skin,0,0,0));for(let i=0;i<16;i++){const y=(i/15)*1.6-.8,rad=Math.sqrt(1-y*y)*.87,a=i*2.4;if(Math.cos(a)>.5&&y>-.15&&y<.5)continue;g.add(bo(new THREE.OctahedronGeometry(.07,0),orbM.gold,Math.sin(a)*rad,y*.85,Math.cos(a)*rad))}[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,8,6),orbM.white,x,.18,.74));g.add(bo(new THREE.SphereGeometry(.06,6,4),orbM.black,x,.18,.86))});addLimbs(g,skin);g.scale.setScalar(.62)}
else if(k=='merge'){if(mg&&mg.ka&&mg.kb&&DESC[mg.ka]&&DESC[mg.kb]){mkBlend(g,mg.ka,mg.kb)}
else{const pur=M(0x6a3fb0,{roughness:.5});g.add(new THREE.Mesh(new THREE.SphereGeometry(.85,16,12,-Math.PI/2,Math.PI),orbM.skin));g.add(new THREE.Mesh(new THREE.SphereGeometry(.85,16,12,Math.PI/2,Math.PI),pur));[-.28,.28].forEach(x=>{g.add(bo(new THREE.SphereGeometry(.13,8,6),orbM.white,x,.18,.74));g.add(bo(new THREE.SphereGeometry(.06,6,4),orbM.black,x,.18,.86))});addLimbs(g,orbM.skin,{matR:pur});g.scale.setScalar(.62)}}
else if(k=='knife'){const kn=new THREE.Group();kn.add(bo(new THREE.BoxGeometry(.3,1.1,.06),orbM.silver,0,.35,0));kn.add(bo(new THREE.CylinderGeometry(.13,.13,.6,10),orbM.wood,0,-.5,0));kn.rotation.z=-.7;kn.scale.setScalar(1.15);g.add(kn)}
else if(k=='panipuri'){const pu=mkPuri();pu.scale.setScalar(1.45);pu.rotation.x=.85;g.add(pu)}
else if(k=='calendar'){g.add(bo(new THREE.BoxGeometry(1.2,1.1,.14),M(0xfff3d6,{roughness:.8}),0,-.1,0));g.add(bo(new THREE.BoxGeometry(1.22,.32,.18),orbM.red,0,.36,0));[-.32,.32].forEach(x=>g.add(bo(new THREE.CylinderGeometry(.06,.06,.32,8),orbM.silver,x,.56,0)));for(let r=0;r<2;r++)for(let c=0;c<3;c++)g.add(bo(new THREE.BoxGeometry(.24,.17,.05),r==1&&c==1?orbM.gold:orbM.navy,-.34+c*.34,0-r*.3,.09))}
else if(k=='palette'){const p=bo(new THREE.CylinderGeometry(.62,.62,.1,28),orbM.wood,0,0,0);p.rotation.x=Math.PI/2;p.scale.set(1.15,1,.9);g.add(p);[[0xd83a2a,-.3,.25],[0xffd23a,.05,.38],[0x3f6fe0,.38,.18],[0x2e9e3a,.32,-.2]].forEach(a=>g.add(bo(new THREE.SphereGeometry(.12,10,8),M(a[0]),a[1],a[2],.06)));g.add(bo(new THREE.CylinderGeometry(.13,.13,.12,14),new THREE.MeshBasicMaterial({color:0x1c120b}),-.25,-.25,.02))}
else if(k=='anvil'){const ir=M(0x4a4f5a,{metalness:.7,roughness:.35});g.add(bo(new THREE.BoxGeometry(1.1,.3,.5),ir,0,.25,0));const horn=bo(new THREE.ConeGeometry(.22,.55,12),ir,.78,.28,0);horn.rotation.z=-Math.PI/2;g.add(horn);g.add(bo(new THREE.BoxGeometry(.4,.4,.36),ir,0,-.1,0));g.add(bo(new THREE.BoxGeometry(.9,.18,.5),ir,0,-.38,0));g.add(bo(new THREE.BoxGeometry(.5,.05,.4),orbM.gold,-.15,.42,0))}
else if(k=='gift'){g.add(bo(new THREE.BoxGeometry(1,.75,.8),M(0x7d49d0,{roughness:.6}),0,-.2,0));g.add(bo(new THREE.BoxGeometry(1.1,.22,.9),M(0x9b6ee6,{roughness:.6}),0,.25,0));g.add(bo(new THREE.BoxGeometry(.2,.99,.92),orbM.gold,0,-.06,0));[-1,1].forEach(s=>{const lp=bo(new THREE.TorusGeometry(.17,.06,8,14),orbM.gold,s*.17,.5,0);lp.rotation.y=s*.5;g.add(lp)})}
g.rotation.set(-.16,.5,0);return g}
const ORBK=['bonda','zap','turtle','chilli','kaapi','lifesaver','basket','people','swords','sliders','id','flag','medal','coin','spin','trophy','target','event','grill','party','mystery','knife','panipuri','merge','calendar','palette','anvil','gift','trail','sunset'];
const IS=new THREE.Scene();IS.add(new THREE.HemisphereLight(0xffffff,0x333333,1.15));const idl=new THREE.DirectionalLight(0xffffff,.55);idl.position.set(1,2,3);IS.add(idl);
ORBK.push(...Object.keys(SNACK));const ORB={};ORBK.forEach(k=>{const g=mkOrb(k);g.visible=false;IS.add(g);ORB[k]=g});
{const g=new THREE.Group(),o=dosa.clone();o.visible=true;o.position.set(0,0,0);o.rotation.set(0,Math.PI,0);const b=new THREE.Box3().setFromObject(o),c=b.getCenter(new THREE.Vector3()),z=b.getSize(new THREE.Vector3()),k=1.6/Math.max(z.x,z.y);o.scale.multiplyScalar(k);o.position.copy(c).multiplyScalar(-k);g.add(o);g.visible=false;IS.add(g);ORB.dosa=g;ORBK.push('dosa')}
let auraSel='#7c4dff';try{auraSel=localStorage.getItem('b3aura')||auraSel}catch(e){}
let gearSel='none',moveSel='run',worn=[];try{gearSel=localStorage.getItem('b3gear')||gearSel;moveSel=localStorage.getItem('b3move')||moveSel}catch(e){}
// Gear is fitted to the selected character's body and eye line.
function dressOrbs(){const g=ORB[CH[sel].i],key=CH[sel].i+gearSel;if(!g||worn.key==key)return;if(worn.g)worn.g.parent.remove(worn.g);worn={key};if(gearSel=='none')return;
const rot=g.rotation.clone(),vis=g.visible;g.rotation.set(0,0,0);g.updateMatrixWorld(true);let body,bv=0;const eyes=[];g.traverse(o=>{if(!o.isMesh||o.material.transparent)return;const b=new THREE.Box3().setFromObject(o),z=b.getSize(new THREE.Vector3()),v=z.x*z.y*z.z;if(v>bv){bv=v;body=b}if(o.material.color&&o.material.color.getHex()==0xffffff&&z.x<.3&&b.max.z>.2)eyes.push(b.getCenter(new THREE.Vector3()))});
const c=body.getCenter(new THREE.Vector3()),r=Math.min((body.max.x-body.min.x)/2,.8),top=body.max.y,ey=eyes.length?eyes[0].y:c.y+.15,ez=eyes.length?Math.max(...eyes.map(e=>e.z)):r;
const gg=new THREE.Group(),M=(col,e)=>new THREE.MeshStandardMaterial({color:col,emissive:e||0,roughness:.3,metalness:.4,side:2}),add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);gg.add(o);return o};
if(gearSel=='crown'){const s=r*.62;add(new THREE.CylinderGeometry(s,s*.85,.17,24,1,true),M(0xffc43a,0x443000),c.x,top-.03,c.z);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;add(new THREE.ConeGeometry(.07,.22,8),M(0xffc43a,0x443000),c.x+Math.cos(a)*s,top+.15,c.z+Math.sin(a)*s)}}
if(gearSel=='phones'){add(new THREE.TorusGeometry(r+.04,.055,8,32,Math.PI),M(0x20242e),c.x,ey,c.z).scale.y=(top-ey+.07)/(r+.04);[-1,1].forEach(d=>add(new THREE.CylinderGeometry(.2,.2,.18,20),M(0x22d3ee,0x0a5a66),c.x+d*(r+.03),ey,c.z).rotation.z=Math.PI/2)}
if(gearSel=='visor'){const m=M(0x22d3ee,0x0e7490);m.transparent=true;m.opacity=.7;add(new THREE.CylinderGeometry(ez+.07,ez+.07,.22,32,1,true,-1.15,2.3),m,c.x,ey,c.z)}
IS.add(gg);gg.updateMatrixWorld(true);g.attach(gg);g.rotation.copy(rot);g.visible=vis;worn.g=gg}
const icam=new THREE.PerspectiveCamera(32,1,.1,10);icam.position.set(0,.12,3.1);icam.lookAt(0,0,0);
const IR=new THREE.WebGLRenderer({canvas:$('ic'),alpha:true,antialias:true});IR.setPixelRatio(Math.min(devicePixelRatio,2));IR.localClippingEnabled=true;
function drawOrbs(dt){const els=[...document.querySelectorAll('.orb')].filter(e=>{const r=e.getBoundingClientRect();e._r=r;return r.width>2&&r.bottom>0&&r.top<innerHeight});
if(!els.length){$('ic').style.display='none';return}$('ic').style.display='block';const h=innerHeight;
if(st=='menu'){const ph=performance.now()/130;ORBK.forEach(k=>{const o=ORB[k];if(o&&o.userData.legs){o.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(ph+i*Math.PI)*.7);o.userData.arms.forEach((a,i)=>a.rotation.x=-Math.sin(ph+i*Math.PI)*.7)}})}
IR.autoClear=false;IR.setScissorTest(false);IR.clear();IR.setScissorTest(true);els.forEach(e=>{const g=ORB[e.dataset.k];if(!g)return;ORBK.forEach(o=>ORB[o].visible=false);g.visible=true;g.rotation.set(-.16,e.dataset.back?Math.PI+.4:.5,0);if(e.dataset.k=='chase'){g.rotation.set(0,0,0);Chase.update(performance.now()/1000)}if(e.dataset.mv){const t=performance.now()/1000;if(moveSel=='dance')g.rotation.z=Math.sin(t*6)*.3;else if(moveSel=='flip')g.rotation.z=t%2<.7?t%2/.7*Math.PI*2:0;else if(moveSel=='chill')g.rotation.y+=Math.sin(t)*.5}updClip(g);const r=e._r;icam.aspect=r.width/r.height;icam.updateProjectionMatrix();
let top=r.top,bot=r.bottom;if($('pg').contains(e)){const p=$('pg').getBoundingClientRect(),c=document.querySelector('#nav .play i'),q=c&&c.getBoundingClientRect();top=Math.max(top,p.top);bot=Math.min(bot,p.bottom);if(q&&r.right>q.left&&r.left<q.right)bot=Math.min(bot,q.top)}if(bot<=top)return;
IR.setViewport(r.left,h-r.bottom,r.width,r.height);IR.setScissor(r.left,h-bot,r.width,bot-top);IR.clearDepth();IR.render(IS,icam)});IR.setScissorTest(false)}
