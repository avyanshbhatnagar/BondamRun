// Pop-ups to find crews and friends, and to invite friends to your crew.
let crewInvites=[];
function invitesHtml(){return crewInvites.map(i=>'<div class="rw2 wrap"><span class="grow"><b>'+esc(i.name)+'</b><span class="sub">'+esc(i.sender)+' invited you</span></span><button class="pbtn" data-join="'+esc(i.name)+'">Join</button><button class="pbtn no" data-nope="'+esc(i.name)+'">No</button></div>').join('')}
function openHtml(t){const mine=acct&&acct.user.username==t.owner;return '<div class="rw2"><span class="grow"><b>'+(t.open?'🔓 Open':'🔒 Invite only')+'</b><span class="sub">'+(t.open?'Anyone can join from search':'Players need an invite or the code')+'</span></span>'+(mine?'<button class="pbtn" data-setopen="'+(t.open?0:1)+'">'+(t.open?'Make Invite Only':'Make Open')+'</button>':'')+'</div>'}
const row=(face,name,sub,attr,label,off)=>'<div class="pkr">'+face+'<span><b>'+esc(name)+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><button class="pbtn" '+attr+(off?' disabled':'')+'>'+label+'</button></div>';
function picker(title,search,load){const old=$('pk');if(old)old.remove();
const el=document.createElement('div');el.id='pk';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',title);
el.innerHTML='<div class="pkc"><div class="pkh"><h2>'+title+'</h2><button class="pbtn no x" aria-label="Close">✕</button></div>'+(search?'<form><input class="in" placeholder="'+search+'" aria-label="'+search+'" maxlength="20" autocapitalize="none"><button class="pbtn">Search</button></form>':'')+'<div class="pkl">Loading…</div></div>';
const list=el.querySelector('.pkl');let n=0;
const show=async q=>{const mine=++n;list.textContent='Loading…';try{const h=await load(q);if(mine==n)list.innerHTML=h}catch(e){if(mine==n)list.textContent='Could not load. Try again.'}};
el.addEventListener('click',e=>{if(e.target==el||e.target.closest('.x'))el.remove()});
const f=el.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();show(f.querySelector('input').value.trim())};
document.body.appendChild(el);show('')}
function openCrews(){picker('Find Crews','Search crew names',async q=>{const r=await api('/api/teams/browse?q='+encodeURIComponent(q)),mine=((NET.team||{}).team||{}).name;
return r.teams.map(t=>row('<i class="face" style="--h:200">🍳</i>',t.name,t.members+'/'+r.max+' members · '+fmt(t.dist)+' m this week','data-join="'+esc(t.name)+'"',t.name==mine?'Joined':t.members>=r.max?'Full':t.open?'Join':'🔒 Invite only',t.name==mine||t.members>=r.max||!t.open)).join('')||'<p>No crews found.</p>'})}
function openFriends(){picker('Find Friends','Search usernames',async q=>{if(q&&q.length<2)return '<p>Type at least 2 letters.</p>';
const [r,f]=await Promise.all([api('/api/users/search?'+(q?'q='+encodeURIComponent(q):'featured=1')),api('/api/friends')]),known=new Set(f.friends.map(x=>x.username));
return r.users.map(u=>row(face(u),u,'','data-add="'+esc(u)+'"',known.has(u)?'✓ Friends':'Add',known.has(u))).join('')||'<p>No players found.</p>'})}
function openInvite(code){picker('Invite Friends','',async()=>{const f=(await api('/api/friends')).friends;
return f.map(x=>row(face(x.username),x.username,'','data-inv="'+esc(x.username)+'"','Invite')).join('')+(f.length?'':'<p>Add friends first, then invite them here.</p>')+'<p>Or share the crew code <b>'+esc(code)+'</b></p>'})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-setopen],[data-open],[data-join],[data-nope],[data-add],[data-inv]');if(!b||b.disabled)return;const d=b.dataset;
if(d.setopen){b.disabled=true;try{await api('/api/teams/open',{method:'POST',body:{open:d.setopen=='1'}});netDrop('team');safeMenu()}catch(x){b.disabled=false;msg('Could not do that. Try again.')}return}
if(d.open)return d.open=='crews'?openCrews():d.open=='friends'?openFriends():openInvite(d.code);
if(d.join&&((NET.team||{}).team)&&!confirm('Leave your current crew and join '+d.join+'?'))return;
b.disabled=true;try{
if(d.add){const r=await api('/api/requests',{method:'POST',body:{username:d.add}});b.textContent=r.status=='friends'?'✓ Friends':'Request Sent';if(r.status!='friends')msg('Friend Request Sent!')}
else if(d.inv){await api('/api/teams/invite',{method:'POST',body:{username:d.inv}});b.textContent='Invited ✓'}
else{const name=d.join||d.nope;await api(d.join?'/api/teams/join':'/api/teams/decline',{method:'POST',body:{name}});crewInvites=d.join?[]:crewInvites.filter(i=>i.name!=name);
if(d.join){netDrop('team','teams');loadProfile();msg('🍳 Welcome to the crew!');const p=$('pk');if(p)p.remove()}safeMenu()}
}catch(x){b.disabled=false;msg('Could not do that. Try again.')}});
