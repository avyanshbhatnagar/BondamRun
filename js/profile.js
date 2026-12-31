// Tap any player to see their stats and send a friend request.
let reqList=[];
function requestsHtml(){return reqList.map(n=>'<div class="rw2 wrap">'+face(n)+'<span class="grow"><b>'+esc(n)+'</b><span class="sub">wants to be friends</span></span><button class="pbtn" data-req="'+esc(n)+'" data-yes="1">Accept</button><button class="pbtn no" data-req="'+esc(n)+'">No</button></div>').join('')}
async function answer(name,accept){try{await api('/api/requests',{method:'POST',body:{username:name,accept}});reqList=reqList.filter(n=>n!=name);netDrop('friends');if(accept)msg('You and '+name+' are now friends!');safeMenu()}catch(e){msg('Could not do that. Try again.')}}
async function showPlayer(name){if(!online())return msg('Sign in to view players.');
let p;try{p=await api('/api/player?name='+encodeURIComponent(name))}catch(e){return msg('Could not load that player.')}
const old=$('pf');if(old)old.remove();
const el=document.createElement('div');el.id='pf';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',p.username);
const label={none:'➕ Add Friend',incoming:'Accept Friend Request',sent:'Friend Request Sent!',friends:'✓ Friends'}[p.status];
el.innerHTML='<div class="pfc">'+(CH[p.sel]?'<div class="herob" style="--aura:#7c4dff"><b class="orb" data-k="'+CH[p.sel].i+'"></b></div>':face(p.username))+'<h2>'+esc(p.username)+'</h2><div class="pfs">'+[[fmt(p.best)+' m','Best run'],['🔥 '+p.streak,'Day streak'],[fmt(p.coins),'Coins']].map(x=>'<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div>'+(label?'<button class="pbtn add"'+(p.status=='sent'||p.status=='friends'?' disabled':'')+'>'+label+'</button>':'')+'<button class="pbtn no x">Close</button></div>';
el.onclick=async e=>{e.stopPropagation();if(e.target==el||e.target.closest('.x'))return el.remove();const b=e.target.closest('.add');if(!b||b.disabled)return;b.disabled=true;
try{const r=await api('/api/requests',{method:'POST',body:{username:p.username}});reqList=reqList.filter(n=>n!=p.username);netDrop('friends');b.textContent=r.status=='friends'?'✓ Friends':'Friend Request Sent!';msg(r.status=='friends'?'You are now friends!':'Friend Request Sent!')}catch(x){b.disabled=false;msg('Could not send the request.')}};
document.body.appendChild(el)}
function playerTap(e){const q=e.target.closest('[data-req]');if(q&&e.type=='click'){e.stopPropagation();return answer(q.dataset.req,!!q.dataset.yes)}
const u=e.target.closest('[data-u]');if(!u||u.closest('#dfr,#pf'))return;if(e.type=='keydown'&&e.key!='Enter')return;e.preventDefault();e.stopPropagation();showPlayer(u.dataset.u)}
document.addEventListener('click',playerTap,true);document.addEventListener('keydown',playerTap,true);
