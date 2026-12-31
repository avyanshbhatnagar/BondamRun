// Home screen: the selected runner flees the Dosa down the same lane of a curved tawa.
const Chase=(()=>{const R=1.5,CY=-1.85,ARC=.6,root=new THREE.Group(),tilt=new THREE.Group();root.add(tilt);tilt.rotation.x=.34;
const M=(c,e)=>new THREE.MeshStandardMaterial({color:c,emissive:e||0,roughness:.45,metalness:.55});
const dome=new THREE.Mesh(new THREE.SphereGeometry(R,48,12,0,Math.PI*2,0,ARC),M(0x2b2d3a,0x0c0d14));dome.position.y=CY;tilt.add(dome);
const rim=new THREE.Mesh(new THREE.TorusGeometry(R*Math.sin(ARC),.035,8,64),M(0x8b93b8,0x151a33));rim.rotation.x=Math.PI/2;rim.position.y=CY+R*Math.cos(ARC);tilt.add(rim);
// Places an object on the tawa: x across, t radians from the crown towards the player.
const put=(o,x,t,lift)=>{const r=Math.sqrt(R*R-x*x)+lift;o.position.set(x,CY+r*Math.cos(t),r*Math.sin(t));o.rotation.x=t};
const dashes=[];for(let i=0;i<14;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(.035,.012,.13),M(0xffc43a,0x6b4a00));tilt.add(d);dashes.push(d)}
let runner,hunter,key='';
function mount(src,size){const g=new THREE.Group(),m=src.clone();m.visible=true;m.position.set(0,0,0);m.rotation.set(0,0,0);m.updateMatrixWorld(true);
let b=new THREE.Box3().setFromObject(m);const k=size/(b.max.y-b.min.y);m.scale.multiplyScalar(k);m.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(m);const mid=(b.max.y-b.min.y)*.62;m.position.y=-b.min.y-mid;
const inner=new THREE.Group();inner.add(m);g.add(inner);g.body=inner;g.mid=mid;tilt.add(g);return g}
function update(s){const k=CH[sel].i+gearSel;if(k!==key){key=k;dressOrbs();if(runner)tilt.remove(runner);runner=mount(ORB[CH[sel].i],.56)}
if(!hunter)hunter=mount(ORB.dosa,.82);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;if(still)s=0;
dashes.forEach((d,i)=>{const t=ARC*.92-((s*.55+(i>>1)/7)%1)*ARC*1.84;put(d,i%2?.27:-.27,t,.008)});
put(runner,0,.27,0);const run=runner.body;const flip=moveSel=='flip'&&s%2<.7;run.position.y=runner.mid+Math.abs(Math.sin(s*9))*.07+(flip?Math.sin(s%2/.7*Math.PI)*.16:0);run.rotation.set(-.32,.3,Math.sin(s*9)*.09);
if(moveSel=='dance')run.rotation.z=Math.sin(s*6)*.3;else if(flip)run.rotation.z=s%2/.7*Math.PI*2;else if(moveSel=='chill')run.rotation.y+=Math.sin(s)*.5;
put(hunter,0,-.27+Math.sin(s*1.7)*.07,0);const h=hunter.body;h.position.y=hunter.mid+Math.abs(Math.sin(s*6))*.05;h.rotation.set(.16,-.5,Math.sin(s*6)*.07)}
root.position.y=.12;root.visible=false;IS.add(root);ORB.chase=root;ORBK.push('chase');return{update}})();
