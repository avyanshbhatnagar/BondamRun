// After-run and dare result screens, laid out like the redesign.
function bubbleTo(t,icon,name,c){return '<button class="bub" style="--c:'+c+'" data-tab="'+t+'"><span><b class="orb" data-k="'+icon+'"></b></span><small>'+name+'</small></button>'}
function resultsTop(d){const short=prevBest-d;
return '<div class="ar-d">'+fmt(d)+' m</div><div class="ar-s">'+(short>0?fmt(short)+' m to beat your best!':'🎉 New personal best!')+'</div><div class="herob" style="--aura:'+auraSel+'"><b class="orb" data-mv="1" data-k="'+CH[sel].i+'"></b></div>'}
const resultsNav=()=>'<div class="tabs">'+bubbleTo('qs','basket','Chests','#ffc43a')+bubbleTo('qs','target','Quests','#8be04e')+bubbleTo('lg','trophy','Ranks','#8b5cff')+'</div>';
function dareLabel(){const b=document.querySelector('#gox [data-g="chal"]');if(b)b.textContent=dares.size?'⚔️ Dare '+dares.size+' friend'+(dares.size>1?'s':''):'⚔️ Send Dare'}
async function dareResult(code){let c;try{c=await api('/api/challenges/'+code)}catch(e){return}
const me=c.rows.find(x=>x.me),them=c.rows.find(x=>!x.me&&x.best!=null);if(!me||!them||st!='over')return;
const won=me.best>=them.best,gap=Math.abs(me.best-them.best),el=document.createElement('div');el.id='dr';el.setAttribute('role','dialog');el.setAttribute('aria-label','Dare result');
const col=(r,cls,name)=>'<div class="'+cls+'">'+face(r.username)+'<div><b>'+fmt(r.best)+' m</b><span>'+esc(name)+'</span></div></div>';
el.innerHTML='<h2>Dare result</h2><h1>'+(won?'You won! 🎉':'So close!')+'</h1><div class="vs">'+col(me,won?'w':'l','You')+col(them,won?'l':'w',them.username)+'</div><p>'+fmt(gap)+' m '+(won?'ahead':'behind')+'</p><button class="big" data-dr="back">⚔️ Send it back</button><button class="vio" data-dr="see">See my rewards</button><button data-dr="home">🏠 Home</button>';
el.onclick=e=>{const a=e.target.dataset.dr;if(!a)return;el.remove();if(a=='home')$('mn').click();if(a=='back'){dares.add(them.username);dareChips().then(dareLabel)}};document.body.appendChild(el);
netGet('friends','/api/friends').then(r=>{const f=r.friends.find(x=>x.username==them.username),p=el.querySelector('p');if(f)p.textContent+=' · head to head '+(f.won|0)+'–'+(f.lost|0)}).catch(()=>{})}
$('go').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){$('mn').click();tab=b.dataset.tab;menu()}else if(e.target.closest('[data-g^="dp:"]'))setTimeout(dareLabel,0)});
$('rt').addEventListener('click',()=>{const d=$('dr');if(d)d.remove()});
