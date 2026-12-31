// Dares and news. Checked only while the page is visible and no run is in progress.
const dares=new Set();let dareList=[],dareAt=0,newsAt=0;
async function dareChips(){if(!online())return;try{const f=(await netGet('friends','/api/friends')).friends,el=$('dfr');if(el&&!f.length){el.innerHTML='<small>No friends yet. Tap a player in Ranks to add one.</small>';return}
if(el)el.innerHTML=f.slice(0,10).map(x=>'<button class="gob chipf'+(dares.has(x.username)?' on':'')+'" data-g="dp:'+esc(x.username)+'" aria-pressed="'+dares.has(x.username)+'">'+face(x.username)+esc(x.username)+'</button>').join('')}catch(e){}}
async function inbox(){if(document.hidden||st!='menu')return;const t=Date.now();
if(online()&&t-dareAt>=3e5){dareAt=t;try{const l=(await api('/api/challenges')).challenges.filter(c=>c.my_best==null&&c.owner!=acct.user.username),old=new Set(dareList.map(c=>c.code));const fresh=l.filter(c=>!old.has(c.code));dareList=l;if(fresh.length){netDrop('chs');msg('⚔️ '+fresh[0].owner+' dared you!')}if(st=='menu')safeMenu()}catch(e){}try{const q=(await api('/api/requests')).requests,fresh=q.filter(n=>!reqList.includes(n));reqList=q;if(fresh.length)msg('👋 '+fresh[0]+' wants to be friends!');if(st=='menu')safeMenu()}catch(e){}}
if(online()){try{const v=(await api('/api/teams/invites')).invites,fresh=v.filter(x=>!crewInvites.some(y=>y.name==x.name));crewInvites=v;if(fresh.length)msg('🍳 '+fresh[0].sender+' invited you to '+fresh[0].name);if(fresh.length&&st=='menu')safeMenu()}catch(e){}}
if(!online()){dareList=[];reqList=[];crewInvites=[]}
if(t-newsAt>=18e5){newsAt=t;try{const n=await(await fetch('news.json',{cache:'no-cache'})).json();let seen=0;try{seen=+localStorage.getItem('b3news')||0}catch(e){}if(n.id>seen&&n.text){msg('📣 '+n.text);try{localStorage.setItem('b3news',n.id)}catch(e){}}}catch(e){}}}
setTimeout(inbox,3000);setInterval(inbox,3e4);document.addEventListener('visibilitychange',inbox);

// Push is off until the player turns it on.
const canPush=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const pushOn=()=>{try{return localStorage.getItem('b3push')=='1'&&Notification.permission=='granted'}catch(e){return false}};
function pushMark(on){try{localStorage.setItem('b3push',on?'1':'0')}catch(e){}}
function pushHtml(){return sec('🔔','Dare Alerts')+'<div class="rw2"><span class="grow">Get told when a friend dares you<span class="sub">Only from players you added as friends. On iPhone, install the game first.</span></span>'+btn('push',pushOn()?'Turn Off':'Turn On')+'</div>'}
async function disablePush(){if(!canPush())return;pushMark(false);try{const reg=await navigator.serviceWorker.getRegistration(),sub=reg&&await reg.pushManager.getSubscription();if(!sub)return;await api('/api/push',{method:'POST',body:{endpoint:sub.endpoint,off:true}}).catch(()=>{});await sub.unsubscribe()}catch(e){}}
async function togglePush(){if(pushOn()){await disablePush();return safeMenu()}
if(!canPush())return msg('Alerts are not supported in this browser. On iPhone, install the game first.');
try{if(await Notification.requestPermission()!='granted')return msg('Alerts are blocked in your browser settings.');
await navigator.serviceWorker.register('sw.js');const reg=await navigator.serviceWorker.ready;
const k=(await api('/api/push/key')).key,raw=Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:raw});
await api('/api/push',{method:'POST',body:{endpoint:sub.endpoint}});pushMark(true);msg('🔔 Dare alerts are on!')}catch(e){msg('Could not turn alerts on. Try again later.')}safeMenu()}
