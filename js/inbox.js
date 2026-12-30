// Dares and news. Checked only while the page is visible and no run is in progress.
const dares=new Set();let dareList=[],dareAt=0,newsAt=0;
async function dareChips(){if(!online())return;try{const f=(await netGet('friends','/api/friends')).friends,el=$('dfr');if(el)el.innerHTML=f.slice(0,10).map(x=>'<button class="gob chipf'+(dares.has(x.username)?' on':'')+'" data-g="dp:'+esc(x.username)+'" aria-pressed="'+dares.has(x.username)+'">'+face(x.username)+esc(x.username)+'</button>').join('')}catch(e){}}
async function inbox(){if(document.hidden||st!='menu')return;const t=Date.now();
if(online()&&t-dareAt>=3e5){dareAt=t;try{const l=(await api('/api/challenges')).challenges.filter(c=>c.my_best==null&&c.owner!=acct.user.username),old=new Set(dareList.map(c=>c.code));const fresh=l.filter(c=>!old.has(c.code));dareList=l;if(fresh.length){netDrop('chs');msg('⚔️ '+fresh[0].owner+' dared you!')}if(st=='menu')safeMenu()}catch(e){}}
if(!online())dareList=[];
if(t-newsAt>=18e5){newsAt=t;try{const n=await(await fetch('news.json',{cache:'no-cache'})).json();let seen=0;try{seen=+localStorage.getItem('b3news')||0}catch(e){}if(n.id>seen&&n.text){msg('📣 '+n.text);try{localStorage.setItem('b3news',n.id)}catch(e){}}}catch(e){}}}
setTimeout(inbox,3000);setInterval(inbox,3e4);document.addEventListener('visibilitychange',inbox);
