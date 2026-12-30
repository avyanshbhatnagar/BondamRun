// Online play through the Bondam Run API (Cloudflare Worker): account session, cloud save,
// run submission and cached social data. Guests never call the network.
const ACCT_API=String(window.BONDAM_API||'').replace(/\/+$/,''),ACCT_KEY='bondam.session',CLOUD_KEY='b3cloud';
const ACCT_TXT={name_not_allowed:'Please pick another name: no personal details, rude words or staff titles.',username_taken:'That username is already taken.',invalid_username:'Use 3-20 letters, numbers or underscores.',invalid_credentials:'Wrong username or password.',user_not_found:'No player with that name.',cannot_add_self:'That is you!',friend_limit:'Friend list is full (50).',team_name_taken:'That team name is taken.',invalid_team_name:'Team names: 3-20 letters, numbers, spaces, - or _.',team_not_found:'No team with that code.',team_full:'That team is full (20).',challenge_not_found:'No challenge with that code.',challenge_expired:'That challenge has ended.',shield_limit:'You already hold two shields.'};
const HARD=/admin|moderator|official|support|bondamrun|fuck|porn|nigg|cunt|bitch|chutiya|madarch|bh?enchod|gmail|yahoo|hotmail|outlook|instagram|whatsapp|\d{7}/,SOFT=/^(shit|slut|dick|rape|sex|gandu|system)$/;
function nameBlocked(n){const s=String(n).toLowerCase(),leet=s.replace(/[013457]/g,c=>'oieast'['013457'.indexOf(c)]).replace(/[ _-]/g,'');return HARD.test(leet)||HARD.test(s.replace(/[ _-]/g,''))||s.split(/[ _\-\d]+/).some(w=>SOFT.test(w))}
let acct=null,acctMode='in',acctBusy=false,acctErr='',acctU='';
try{acct=JSON.parse(localStorage.getItem(ACCT_KEY)||'null')}catch(e){}
const online=()=>!!(ACCT_API&&acct&&acct.user);
function acctSave(x){acct=x;try{if(x)localStorage.setItem(ACCT_KEY,JSON.stringify(x));else localStorage.removeItem(ACCT_KEY)}catch(e){}if(!x){cloud.v=0;cloud.h='';cloud.ready=false;prof=null;NET={}}}
async function pwHash(u,p){const enc=new TextEncoder(),k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']),bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:120000,salt:enc.encode('bondam-run:v1:'+u.trim().toLowerCase())},k,256);return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('')}
async function acctCall(path,o){o=o||{};let r;try{r=await fetch(ACCT_API+path,{method:o.method||'GET',headers:Object.assign(o.body?{'Content-Type':'application/json'}:{},o.token?{Authorization:'Bearer '+o.token}:{}),body:o.body?JSON.stringify(o.body):undefined})}catch(x){const e=new Error('offline');e.code='offline';throw e}
const d=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(d.error||'request_failed');e.code=d.error;e.status=r.status;e.retry=d.retry_after;e.body=d;if(r.status===401&&o.token&&acct&&o.token===acct.token){acctSave(null);if(st=='menu')safeMenu()}throw e}return d}
const api=(path,o)=>acctCall(path,Object.assign({token:acct&&acct.token},o||{}));
function acctWhy(e){if(e.code=='too_many_attempts')return 'Too many tries. Please wait '+Math.max(1,Math.ceil((e.retry||900)/60))+' minutes.';if(e.code&&ACCT_TXT[e.code])return ACCT_TXT[e.code];if(navigator.onLine===false||e.code=='offline')return 'You seem to be offline.';return 'Could not reach the server. Please try again.'}
function safeMenu(){const a=document.activeElement;if(a&&a.closest&&a.closest('#pg')&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;menu()}
async function acctGo(){if(acctBusy)return;const u=(($('acU')||{}).value||'').trim(),p=($('acP')||{}).value||'';acctU=u;
const fail=t=>{acctErr=t;menu()};
if(!(window.crypto&&crypto.subtle))return fail('Accounts need a secure (https) page.');
if(!/^[A-Za-z0-9_]{3,20}$/.test(u))return fail(ACCT_TXT.invalid_username);
if(acctMode=='up'&&nameBlocked(u))return fail(ACCT_TXT.name_not_allowed);
if(p.length<8)return fail('Password must be at least 8 characters.');
if(acctMode=='up'&&p!==(($('acP2')||{}).value||''))return fail('The two passwords do not match.');
acctBusy=true;acctErr='';menu();
try{const pw=await pwHash(u,p),r=await acctCall(acctMode=='up'?'/api/register':'/api/login',{method:'POST',body:{username:u,pw}});acctSave({token:r.token,user:r.user});uname=r.user.username;msg(acctMode=='up'?'🎉 Account created!':'👋 Welcome back, '+r.user.username+'!');acctBusy=false;await goOnline();if(pendingCode){tab='cd';chView=pendingCode}else tab='lg'}
catch(e){acctErr=acctWhy(e)}
acctBusy=false;menu()}
function acctOut(){acctSave(null);try{localStorage.removeItem(CLOUD_KEY)}catch(e){}acctErr='';msg('Signed out');menu()}

/* ---------- cloud save: versioned, change-only ---------- */
const cloud={v:0,h:'',busy:false,timer:0,ready:false};
const fnv=s=>{let x=0x811c9dc5;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0}return x.toString(16)+':'+s.length};
try{const c=JSON.parse(localStorage.getItem(CLOUD_KEY)||'null');if(c&&acct&&acct.user&&c.u===acct.user.id){cloud.v=c.v|0;cloud.h=c.h||''}}catch(e){}
function cloudMark(){try{localStorage.setItem(CLOUD_KEY,JSON.stringify({u:acct.user.id,v:cloud.v,h:cloud.h}))}catch(e){}}
function cloudSaveSoon(){if(!online()||!cloud.ready)return;clearTimeout(cloud.timer);cloud.timer=setTimeout(cloudPush,2000)}
async function cloudPush(){if(!online()||!cloud.ready||cloud.busy)return;cloud.busy=true;
try{for(let i=0;i<3;i++){const data=saveObj(),h=fnv(JSON.stringify(data));if(h===cloud.h)break;
try{const r=await api('/api/progress',{method:'POST',body:{data,base:cloud.v}});cloud.v=r.version;cloud.h=h;cloudMark();break}
catch(e){if(e.status!==409||!e.body||!e.body.data)throw e;mergeSave(e.body.data);cloud.v=e.body.version;sv0()}}}catch(e){}
cloud.busy=false}
// Local-only save, used while merging so a cloud write is not scheduled from inside cloudPush.
function sv0(){const r=cloud.ready;cloud.ready=false;try{sv()}finally{cloud.ready=r}}
async function cloudSync(){if(!online())return;try{const r=await api('/api/progress');if(r.data&&r.version!==cloud.v){mergeSave(r.data);sv0()}cloud.v=r.version;cloud.ready=true;cloudMark();await cloudPush()}catch(e){}}

/* ---------- profile, runs, cached social data ---------- */
let prof=null,NET={},pendingCode=null,chView=null;
async function loadProfile(){if(!online())return null;try{prof=await api('/api/profile')}catch(e){}return prof}
async function goOnline(){if(!online())return;try{const r=await api('/api/me');acctSave({token:r.token||acct.token,user:r.user});uname=r.user.username}catch(e){if(e.status===401)return}await Promise.all([cloudSync(),loadProfile()]);if(st=='menu')safeMenu()}
let runReq=null,lastFinish=null;
function netRunStart(kind,body){runReq=null;lastFinish=null;if(!online()||!kind)return;runReq=api('/api/run/start',{method:'POST',body:Object.assign({kind},body||{})}).then(r=>r.run).catch(()=>null)}
async function netRunFinish(d){const req=runReq;runReq=null;if(!req)return null;const tok=await req;if(!tok)return {error:'offline'};
try{const r=await api('/api/run/finish',{method:'POST',body:{run:tok,dist:Math.max(0,Math.floor(d))}});lastFinish=r;if(prof){prof.streak=r.streak.days;prof.shields=r.streak.shields;prof.played_today=true;prof.division=r.week.division;prof.name=r.week.name}NET.lb=null;NET.league=null;NET.friends&&(NET.friendsT=0);return r}
catch(e){return {error:e.code||'offline'}}}
// Social lists are cached for a short while so tab switches do not refetch.
async function netGet(key,path,ttl){const c=NET[key],t=Date.now();if(c&&NET[key+'T']&&t-NET[key+'T']<(ttl||30000))return c;const r=await api(path);NET[key]=r;NET[key+'T']=t;return r}
function netDrop(...keys){keys.forEach(k=>{NET[k]=null;NET[k+'T']=0})}
const DAY0=Math.floor(Date.UTC(2026,10,15)/864e5);
const today=()=>Math.floor(Date.now()/864e5);
function dailySeed(day){let x=0x811c9dc5;for(const ch of 'daily:'+day){x^=ch.charCodeAt(0);x=Math.imul(x,0x01000193)>>>0}return x}
async function share(text,url){const full=text+(url?'\n'+url:'');try{if(navigator.share){await navigator.share({text,url});return}}catch(e){if(e&&e.name=='AbortError')return}try{await navigator.clipboard.writeText(full);msg('📋 Copied - paste it anywhere')}catch(e){prompt('Copy this:',full)}}
const gameUrl=()=>location.origin+location.pathname;
try{const c=new URLSearchParams(location.search).get('c');if(c&&/^[A-Za-z2-9]{6}$/.test(c)){pendingCode=c.toUpperCase();history.replaceState(null,'',location.pathname)}}catch(e){}
