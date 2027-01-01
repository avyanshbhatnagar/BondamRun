// Social pages: league boards, friends, challenges, teams and the Me page.
const DIV_IC=['🥉','🥈','🥇','💠','💎'],TEAM_CHEST=[{d:5000,gc:100},{d:15000,gc:250},{d:40000,gc:600}];
let lgView='week',frView='ch';
const modesText=m=>m?m.split(',').map(k=>(MK.find(x=>x[0]==k)||[0,k])[1]).join(' + '):'Standard Rules';
const left=s=>{const t=Math.max(0,s-Date.now()/1000);return t>86400?Math.floor(t/86400)+'d '+Math.floor(t%86400/3600)+'h':Math.floor(t/3600)+'h '+Math.floor(t%3600/60)+'m'};
const loading='<div class="empty">Loading…</div>';
function needAcct(ic,title,why){return sec(ic,title)+'<div class="rw2 col"><span class="sub">'+why+'</span>'+(ACCT_API?'<button class="pb wide" data-a="tab:me">Sign In or Create Account</button><span class="sub">Free and takes 20 seconds. Your progress on this device comes with you.</span>':'<span class="sub">Online play is not switched on in this build.</span>')+'</div>'}
function renderInto(t,html){if(tab===t&&st=='menu')$('pg').innerHTML=html}
function failHtml(e){return '<div class="rw2 col"><span class="err">'+esc(acctWhy(e))+'</span><span class="acts">'+btn('retry','Try Again')+'</span></div>'}
const face=n=>'<i class="face" data-u="'+esc(n)+'" role="button" tabindex="0" aria-label="View '+esc(n)+'" style="--h:'+([...String(n)].reduce((a,c)=>a+c.charCodeAt(0)*7,0)%360)+'">'+esc(String(n)[0].toUpperCase())+'</i>';
function rowsHtml(rows,val,me){if(!rows.length)return '<div class="empty">Nobody yet. Be the first!</div>';const mine=r=>r.me||r.username===me,pod=rows.length>=3;
return (pod?'<div class="podium">'+[1,0,2].map(i=>{const r=rows[i];return '<div class="p'+(i+1)+'">'+face(r.username)+'<span>'+esc(r.username)+(mine(r)?' (You)':'')+'</span><div><b>'+(i+1)+'</b><span>'+val(r)+'</span></div></div>'}).join('')+'</div>':'')+rows.map((r,i)=>pod&&i<3?'':rankRow(i,'<span data-u="'+esc(r.username)+'" role="button" tabindex="0">'+esc(r.username)+'</span>'+(mine(r)?' (You)':''),val(r),mine(r)?'me':'')).join('')}
const segBar=(cur,items,act)=>'<div class="seg" role="tablist">'+items.map(s=>'<button class="'+(cur==s[0]?'on':'')+'" data-a="'+act+':'+s[0]+'" role="tab" aria-selected="'+(cur==s[0])+'">'+s[1]+'</button>').join('')+'</div>';

/* ---------- League tab ---------- */
async function leaguePage(){if(!online()){$('pg').innerHTML=needAcct('trophy','League','Weekly leagues, all-time and daily leaderboards need an account. Solo play works without one.');return}
const head=sec('trophy','League')+tabBubbles(lgView,[['week','Week','trophy','#ffc43a'],['all','All Time','medal','#8b5cff'],['daily','Daily','calendar','#22d3ee'],['teams','Crews','people','#ff4fa3']],'lgv');
$('pg').innerHTML=head+loading;const me=acct.user.username;
try{let body='';
if(lgView=='week'){const L=await netGet('league','/api/league');const n=L.rows.length,mv=L.joined?L.move:0;
body='<div class="rw2 col me"><div class="hero-card"><span class="big">'+DIV_IC[L.division]+'</span><span class="grow"><b>'+L.name+' League</b><span class="sub">Total distance this week · ends in '+left(L.ends)+'</span></span></div><span class="sub">'+(mv?'Top '+mv+' move up 🟢 · bottom '+mv+' move down 🔴.':'Groups of 10 or more promote and relegate each week.')+'</span></div>'
+(L.joined?L.rows.map((r,i)=>rankRow(i,esc(r.username)+(r.me?' (You)':''),fmt(r.dist)+' m',(r.me?'me ':'')+(mv&&i<mv&&L.division<4?'up':mv&&i>=n-mv&&L.division>0?'down':''))).join(''):'<div class="empty">Finish one run this week to join a group of up to 30 players.</div><button class="pb wide" data-a="play">Run Now</button>')}
else if(lgView=='teams'){const T=await netGet('teams','/api/teams/top',120000);body='<p class="sm">Crews ranked by the distance all members ran this week.</p>'+rowsHtml(T.rows.map(r=>({username:r.name,dist:r.dist})),r=>fmt(r.dist)+' m')}
else{const B=await netGet('lb_'+lgView,'/api/leaderboard?board='+lgView);
body=(lgView=='daily'?'<p class="sm">Daily Tawa #'+(B.day-DAY0+1)+': the same obstacle layout for everyone today, standard rules.</p>':'<p class="sm">Best single run in any mode.</p>')+rowsHtml(B.rows,r=>fmt(r.best)+' m',me)
+'<div class="rw2 me"><span class="lb"><b class="rk">'+(B.me?(B.me.rank||'100+'):'–')+'</b><span>You</span></span><b class="val">'+(B.me?fmt(B.me.best)+' m':'No run yet')+'</b></div>'
+(lgView=='daily'?'<button class="pb wide" data-a="daily">Play Daily Tawa</button>':'')}
renderInto('lg',head+body)}catch(e){renderInto('lg',head+failHtml(e))}}

/* ---------- Friends tab: challenges, friends, team ---------- */
async function socialPage(){if(!online()){$('pg').innerHTML=needAcct('swords','Friends & Challenges','Add friends, send challenge links and join a crew with a free account.');return}
$('pg').innerHTML=loading;
try{const [C,F,T]=await Promise.all([netGet('chs','/api/challenges'),netGet('friends','/api/friends'),netGet('team','/api/teams/me')]);
const ch=C.challenges.map(c=>'<div class="rw2 wrap dcard">'+face(c.owner)+'<span class="grow"><b>'+esc(c.owner)+'\'s Challenge</b><span class="sub">'+esc(modesText(c.mods))+' · '+c.players+' player'+(c.players==1?'':'s')+' · '+(c.top==null?'no runs yet':'top '+fmt(c.top)+' m')+' · ends in '+left(c.expires_at)+'</span><span class="sub">You: '+(c.my_best==null?'<b>not played yet</b>':fmt(c.my_best)+' m')+'</span></span><span class="acts">'+btn('chview:'+c.code,'View','alt')+btn('chplay:'+c.code,'Play','ok')+'</span></div>').join('');
const fr=requestsHtml()+'<div class="crew">'+F.friends.map(f=>'<div class="pal">'+face(f.username)+'<b>'+esc(f.username)+'</b><span>'+fmt(f.best)+' m</span><span aria-label="Won '+(f.won|0)+', lost '+(f.lost|0)+'">'+(f.won|0)+' – '+(f.lost|0)+'</span><span class="acts">'+btn('chfr:'+esc(f.username),'⚔️','icon',' aria-label="Dare '+esc(f.username)+'"')+btn('frdel:'+esc(f.username),'✕','danger icon',' aria-label="Remove '+esc(f.username)+'"')+'</span></div>').join('')+'</div>';
const S={ch:sec('swords','Challenges',C.challenges.length?C.challenges.length+' Open':'')+'<p class="sm">Everyone in a challenge runs the exact same obstacle layout. The best distance in 3 days wins.</p>'+(ch||'<div class="empty">No open challenges yet. Start one and send the link!</div>')
+'<div class="rw2">'+btn('chnew','+ New Challenge')+'<input id="chc" class="in code" maxlength="6" placeholder="Code" aria-label="Challenge code">'+btn('chjoin','Join','alt')+'</div>'
,fr:sec('people','Friends',F.friends.length?F.friends.length+' of 50':'')+(fr||'<div class="empty">No friends yet. Search for a username below.</div>')
+'<button class="pbtn add" data-open="friends">🔍 Find Friends</button>'
,team:teamHtml(T.team)},open=C.challenges.filter(c=>c.my_best==null).length;
$('pg').innerHTML='<div class="me-crew">'+hero()+'<b>'+esc(uname)+'</b></div>'+tabBubbles(frView,[['ch','Dares','swords','#ff4fa3'],['fr','Friends','people','#22d3ee'],['team','Crew','flag','#ffc43a']],'frv')+S[frView]}catch(e){renderInto('fr',failHtml(e))}}
function teamHtml(t){if(!t)return invitesHtml()+'<button class="pbtn add" data-open="crews">🔍 Find Crews</button>'+sec('🍳','Crew')+'<p class="sm">Run together: every member\'s distance fills a weekly crew chest.</p><div class="rw2"><input id="tmn" class="in" maxlength="20" placeholder="New crew name" aria-label="New crew name">'+btn('tmnew','Create')+'</div><div class="rw2"><input id="tmc" class="in code" maxlength="6" placeholder="Invite code" aria-label="Crew invite code">'+btn('tmjoin','Join','alt')+'</div>';
if(tchest.w!==t.week)tchest={w:t.week,cl:[]};
const chest='<div class="rings">'+TEAM_CHEST.map((c,i)=>{const got=tchest.cl.includes(i),ok=t.week_dist>=c.d;return '<div><div class="ring" style="--p:'+Math.min(100,t.week_dist/c.d*100)+'%"><span>'+(got?'✓':'🎁')+'</span></div><h3>'+fmt(c.d)+' m</h3>'+(got?chip('Claimed','ok'):ok?btn('tmclaim:'+i,'Claim +'+c.gc,'ok'):chip('+'+c.gc+' coins'))+'</div>'}).join('')+'</div>';
return invitesHtml()+openHtml(t)+'<button class="pbtn add" data-open="crews">🔍 Find Crews</button>'+sec('🍳',esc(t.name),t.rank?'#'+t.rank+' of all crews':'')+'<div class="rw2"><span class="grow"><b>'+fmt(t.week_dist)+' m</b> this week<span class="sub">Invite code <b>'+esc(t.code)+'</b></span></span>'+'<button class="pbtn" data-open="invite" data-code="'+esc(t.code)+'">Invite</button>'+'</div>'+chest
+t.members.map((m,i)=>rankRow(i,esc(m.username)+(m.username==t.owner?' 👑':''),fmt(m.week_dist)+' m',acct&&m.username==acct.user.username?'me':'')).join('')
+'<div class="rw2"><span class="sub grow">Distance counts for the crew you are in when you finish a run.</span>'+btn('tmleave','Leave','danger')+'</div>'}

/* ---------- Challenge detail ---------- */
async function challengePage(){const code=chView;if(!online()){$('pg').innerHTML=needAcct('swords','Challenge '+esc(code||''),'Someone challenged you! Sign in or create a free account to take it on.');return}
$('pg').innerHTML=loading;const back='<div class="acts">'+btn('tab:fr','← Back','alt')+'</div>';
try{const c=await api('/api/challenges/'+code);NET.ch=c;if(pendingCode===c.code)pendingCode=null;
renderInto('cd',sec('swords',esc(c.owner)+'\'s Challenge',c.expired?'Ended':'Ends in '+left(c.expires_at))+'<div class="rw2 col"><div class="row"><span>Code <b>'+c.code+'</b></span>'+chip(esc(modesText(c.mods)))+'</div><span class="sub">Everyone runs the same layout; your best run counts.</span></div>'
+rowsHtml(c.rows,r=>r.best==null?'Not played':fmt(r.best)+' m')
+(c.expired?'':'<button class="pb wide" data-a="chplay:'+c.code+'">Play This Layout</button>')
+'<div class="acts">'+btn('chshare:'+c.code,'Share Link')+btn('tab:fr','← Back','alt')+'</div>')}
catch(e){renderInto('cd',sec('swords','Challenge')+failHtml(e)+back)}}

/* ---------- Me tab ---------- */
function acctUI(){if(!ACCT_API)return '<div class="empty">Accounts are not switched on in this build yet.</div>';
if(online())return '<div class="rw2 col"><div class="hero-card"><b class="orb" data-k="'+CH[sel].i+'"></b><span class="grow"><b>'+esc(acct.user.username)+'</b><span class="sub">Progress is saved to your account and shared across your devices.</span></span></div><span class="acts">'+btn('acctout','Sign Out','alt')+btn('logoutall','Sign Out Everywhere','danger')+'</span></div>';
const up=acctMode=='up';
return '<div class="rw2 col"><span class="sub">'+(pendingCode?'Sign in to play the challenge you were sent. ':'')+'An account saves your progress online and unlocks leagues, friends, challenges and crews. Guests can keep playing solo.</span>'
+segBar(acctMode,[['in','Sign In'],['up','Create Account']],'acctmode')
+'<div class="stack"><input id="acU" class="in" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Username (shown to other players)" aria-label="Username" value="'+esc(acctU)+'">'
+'<input id="acP" class="in" type="password" autocomplete="'+(up?'new-password':'current-password')+'" placeholder="Password (8+ characters)" aria-label="Password">'
+(up?'<input id="acP2" class="in" type="password" autocomplete="new-password" placeholder="Repeat password" aria-label="Repeat password"><span class="sub">There is no password reset yet, so pick one you will remember.</span>':'')+'</div>'
+(acctErr?'<span class="err" role="alert">'+esc(acctErr)+'</span>':'')
+'<button class="pb wide" data-a="acctgo"'+(acctBusy?' disabled':'')+'>'+(acctBusy?'Please Wait…':up?'Create Account':'Sign In')+'</button></div>'}
function streakHtml(){if(!online()||!prof)return '';return sec('🔥','Streak')+'<div class="rw2 wrap"><span class="grow"><b>'+prof.streak+' day'+(prof.streak==1?'':'s')+'</b> '+(prof.played_today?chip('Done Today ✓','ok'):chip('Run Today to Keep It','gold'))+'<span class="sub">🛡️ Shields: '+prof.shields+' of 2. A shield saves your streak if you miss one day.</span></span>'+(prof.shields<2?btn('shield','Buy Shield · 300 coins'):'')+'</div>'}
function mePage(){let th='auto';try{th=localStorage.getItem('b3theme')||'auto'}catch(e){}
$('pg').innerHTML=hero()+sec('id','Account')+acctUI()+streakHtml()
+(online()?pushHtml():'')+sec('🎨','Appearance')+segBar(th,[['auto','Night'],['light','Light'],['dark','Dark']],'theme')
+sec('🔤','Font')+segBar(fontSel,FONTS,'font')
+sec('❓','Help')+'<div class="rw2"><span class="grow">How to Play<span class="sub">Controls, the Dosa Gap, and which foods to grab or dodge.</span></span>'+btn('tab:guide','Open Guide')+'</div>'
+sec('📲','App')+'<div class="rw2"><span class="grow">Install on your phone<span class="sub">Adds Bondam Run to your home screen. On iPhone, use Share → Add to Home Screen.</span></span>'+btn('install','Install')+'</div>'}

/* ---------- actions ---------- */
async function playChallenge(code){try{const c=NET.ch&&NET.ch.code==code?NET.ch:await api('/api/challenges/'+code);if(c.expired)return msg('That challenge has ended');chal={code:c.code,seed:c.seed,mods:c.mods,owner:c.owner,rows:c.rows};start('chal')}catch(e){msg(acctWhy(e))}}
async function socialAct(a,v){const val=id=>(($(id)||{}).value||'').trim(),act=async(fn,ok)=>{try{await fn();if(ok)msg(ok)}catch(e){msg(acctWhy(e))}menu()};
if(a=='acctmode'){acctU=val('acU')||acctU;acctMode=v;acctErr='';menu()}
else if(a=='acctgo')acctGo();
else if(a=='push')togglePush();
else if(a=='acctout')disablePush().finally(acctOut);
else if(a=='logoutall'){if(!confirm('Sign out on every device?'))return true;await disablePush();try{await api('/api/logout-all',{method:'POST'})}catch(e){}acctOut()}
else if(a=='lgv'){lgView=v;menu()}
else if(a=='frv'){frView=v;menu()}
else if(a=='retry'){NET={};menu()}
else if(a=='daily')start('daily');
else if(a=='chview'){chView=v;tab='cd';menu()}
else if(a=='chplay')playChallenge(v);
else if(a=='chshare')share('🍳 Beat me on this Bondam Run layout! Code '+v,gameUrl()+'?c='+v);
else if(a=='chnew')await act(async()=>{const r=await api('/api/challenges',{method:'POST',body:{mods:MK.filter(m=>mo[m[0]]).map(m=>m[0]).join(',')}});netDrop('chs');chView=r.code;tab='cd'},'⚔️ Challenge created - share the link!');
else if(a=='chjoin'){const c=val('chc').toUpperCase();if(!/^[A-Z2-9]{6}$/.test(c))return msg('Codes are 6 letters or numbers'),true;await act(async()=>{await api('/api/challenges/'+c+'/join',{method:'POST'});netDrop('chs');chView=c;tab='cd'})}
else if(a=='chfr')await act(async()=>{const r=await api('/api/challenges',{method:'POST',body:{invite:[v],mods:MK.filter(m=>mo[m[0]]).map(m=>m[0]).join(',')}});netDrop('chs');chView=r.code;tab='cd'},'⚔️ Challenge sent to '+v);
else if(a=='frsearch'){const q=val('q');if(q.length<2)return msg('Type at least 2 letters'),true;try{const r=await api('/api/users/search?q='+encodeURIComponent(q)),known=new Set(((NET.friends||{}).friends||[]).map(f=>f.username));$('res').innerHTML=r.users.length?r.users.map(u=>'<div class="rw2"><b>'+esc(u)+'</b>'+(known.has(u)?chip('Friend','ok'):btn('fradd:'+esc(u),'+ Add'))+'</div>').join(''):'<div class="empty">No players found.</div>'}catch(e){msg(acctWhy(e))}}
else if(a=='fradd')await act(async()=>{await api('/api/requests',{method:'POST',body:{username:v}});msg('Friend Request Sent!');netDrop('friends')},'👥 '+v+' added');
else if(a=='frdel'){if(!confirm('Remove '+v+' from friends?'))return true;await act(async()=>{await api('/api/friends/remove',{method:'POST',body:{username:v}});netDrop('friends')})}
else if(a=='tmnew'){const n=val('tmn');await act(async()=>{await api('/api/teams',{method:'POST',body:{name:n}});netDrop('team','teams');loadProfile()},'🍳 Crew created - invite your friends!')}
else if(a=='tmjoin'){const c=val('tmc').toUpperCase();await act(async()=>{await api('/api/teams/join',{method:'POST',body:{code:c}});netDrop('team','teams');loadProfile()},'🍳 Welcome to the crew!')}
else if(a=='tmleave'){if(!confirm('Leave your crew?'))return true;await act(async()=>{await api('/api/teams/leave',{method:'POST'});netDrop('team','teams')})}
else if(a=='tmshare')share('🍳 Join my Bondam Run crew! Open the game, go to Crew → Crew and enter code '+v,gameUrl());
else if(a=='tmclaim'){const i=+v,t=NET.team&&NET.team.team,c=TEAM_CHEST[i];if(!t||!c||t.week_dist<c.d||tchest.cl.includes(i))return true;if(tchest.w!==t.week)tchest={w:t.week,cl:[]};tchest.cl.push(i);gc+=c.gc;sv();msg('🎁 +'+c.gc+' coins from the team chest!');menu()}
else if(a=='shield'){if(gc<300)return msg('Need '+(300-gc)+' more coins'),true;try{const r=await api('/api/streak/shield',{method:'POST'});gc-=300;sv();prof.shields=r.shields;msg('🛡️ Streak shield ready')}catch(e){msg(acctWhy(e))}menu()}
else return false;
return true}
