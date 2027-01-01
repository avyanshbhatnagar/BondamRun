// Shows each player's runner in place of their initial.
const runners={},shots={};let SR,faceWait=0;
function charShot(key){if(shots[key])return shots[key];const g=ORB[key];if(!g)return '';SR=SR||new THREE.WebGLRenderer({alpha:true,antialias:true});SR.setSize(96,96);
const vis=IS.children.map(o=>o.visible),gv=worn.g&&worn.g.visible;IS.children.forEach(o=>{if(!o.isLight)o.visible=o===g});if(worn.g)worn.g.visible=false;g.rotation.set(-.16,.5,0);SR.render(IS,icam);
const url=SR.domElement.toDataURL();IS.children.forEach((o,i)=>o.visible=vis[i]);if(worn.g)worn.g.visible=gv;return shots[key]=url}
async function paintFaces(){if(!online())return;const els=[...document.querySelectorAll('.face[data-u]:not(.pic)')],need=[...new Set(els.map(e=>e.dataset.u.toLowerCase()).filter(n=>!(n in runners)))].slice(0,40);
if(need.length){need.forEach(n=>runners[n]=null);try{const r=(await api('/api/runners?names='+encodeURIComponent(need.join(',')))).runners;Object.assign(runners,r)}catch(e){need.forEach(n=>delete runners[n]);return}}
els.forEach(e=>{const i=runners[e.dataset.u.toLowerCase()],c=i!=null&&CH[i],u=c&&charShot(c.i);if(u){e.classList.add('pic');e.innerHTML='<img alt="" src="'+u+'">'}});if(need.length==40)queueFaces()}
function queueFaces(){clearTimeout(faceWait);faceWait=setTimeout(paintFaces,150)}
new MutationObserver(queueFaces).observe(document.body,{childList:true,subtree:true});
