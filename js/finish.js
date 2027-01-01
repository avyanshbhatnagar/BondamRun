// Remaining redesign pieces: map path, account tiles, gear pictures and the add-friend circle.
const LANDMARK={delhi:'🏰',hyderabad:'🕌',mumbai:'🌉',paris:'🗼',dubai:'🏙️',london:'🎡',york:'🗽',tokyo:'⛩️',rome:'🏛️',sydney:'⛵',singapore:'🦁',agra:'🕌',jaipur:'🏯',forest:'🌳',park:'🌳',trail:'🥾',marine:'🌊',beach:'🏖️',harbour:'⚓',river:'🛶',lake:'🦢',fort:'🏰',bridge:'🌉',temple:'🛕',market:'🛍️',garden:'🌷',hill:'⛰️'};
let TR,thumbs={};
// A picture of the selected runner wearing one kind of gear.
function gearThumb(gear){const key=CH[sel].i+gear;if(thumbs[key])return thumbs[key];
TR=TR||new THREE.WebGLRenderer({alpha:true,antialias:true});TR.setSize(96,96);
const g=ORB[CH[sel].i],keep=gearSel;if(!g)return '';gearSel=gear;dressOrbs();
const vis=IS.children.map(o=>o.visible);IS.children.forEach(o=>{if(!o.isLight)o.visible=o===g});g.rotation.set(-.16,.5,0);TR.render(IS,icam);
const url=TR.domElement.toDataURL();IS.children.forEach((o,i)=>o.visible=vis[i]);gearSel=keep;dressOrbs();return thumbs[key]=url}
const tile=(a,icon,name)=>'<button class="tl" data-a="'+a+'"><span>'+icon+'</span>'+name+'</button>';
function mapPath(pg){const rows=[...pg.querySelectorAll('.route-entry')];if(!rows.length||pg.querySelector('.mpath'))return;
const d=document.createElement('div');d.className='mpath';
d.innerHTML=rows.map(r=>{const b=r.querySelector('[data-a]'),h=r.querySelector('.route-heading'),name=((h&&h.firstElementChild)||h||r).textContent.replace(/[\d.]+\s*km.*$/,'').trim(),k=Object.keys(LANDMARK).find(k=>r.textContent.toLowerCase().includes(k));return b?'<button data-a="'+esc(b.dataset.a)+'"><span>'+(LANDMARK[k]||'🏁')+'</span><small>'+esc(name.split('·')[0].slice(0,34))+'</small></button>':''}).join('');
const list=pg.querySelector('.route-list');if(list)list.before(d)}
function accountTiles(pg){const seg=pg.querySelector('[data-a^="theme:"]');if(!seg||pg.querySelector('.tiles'))return;
const th=document.documentElement.dataset.theme||'auto',nextTh={auto:'light',light:'dark',dark:'auto'}[th],fi=FONTS.findIndex(f=>f[0]==fontSel);
const d=document.createElement('div');d.className='tiles';
d.innerHTML=tile('theme:'+nextTh,'🌗',{auto:'Night',light:'Light',dark:'Dark'}[th])+tile('font:'+FONTS[(fi+1)%FONTS.length][0],'Aa',FONTS[fi][1])+tile('mus',MUTE?'🔇':'🔊','Sound')+tile('tab:guide','❓','How to Play')+tile('install','📲','Install')+(online()?tile('acctout','🚪','Sign Out'):'');
// Replace the appearance, font, help and app sections with the tiles.
let n=seg.closest('#pg > *');const start=n.previousElementSibling||n;start.before(d);n=start;while(n){const next=n.nextElementSibling;n.remove();n=next}}
function gearPics(pg){pg.querySelectorAll('[data-a^="gear:"]').forEach(b=>{if(b.querySelector('img'))return;const g=b.dataset.a.slice(5),u=gearThumb(g);if(u){b.innerHTML='<img alt="" width="56" height="56" src="'+u+'">';b.setAttribute('aria-label',g=='none'?'No gear':g);b.classList.add('pic')}})}
function addCircle(pg){const c=pg.querySelector('.crew');if(c&&!c.querySelector('.plus'))c.insertAdjacentHTML('beforeend','<button class="pal plus" aria-label="Add a friend">+</button>')}
const decorate=()=>{const pg=$('pg');pg.classList.toggle('shoptiles',tab=='shop'&&(shopView=='items'||shopView=='work'));mapPath(pg);accountTiles(pg);gearPics(pg);addCircle(pg)};
new MutationObserver(decorate).observe($('pg'),{childList:true,subtree:true});
$('pg').addEventListener('click',e=>{if(e.target.closest('.plus')){openFriends()}});
