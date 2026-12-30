// Brag Card: a poster of your run, drawn on the device and shared as an image (no server, no cost).
let BR=null;
function orbSnapshot(key,size){if(!BR){BR=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});BR.localClippingEnabled=true}
BR.setPixelRatio(1);BR.setSize(size,size,false);const g=ORB[key]||ORB.bonda,vis=ORBK.map(k=>ORB[k].visible),a=icam.aspect;
ORBK.forEach(k=>ORB[k].visible=false);g.visible=true;g.rotation.set(-.12,.45,0);updClip(g);icam.aspect=1;icam.updateProjectionMatrix();
BR.setClearColor(0,0);BR.render(IS,icam);icam.aspect=a;icam.updateProjectionMatrix();ORBK.forEach((k,i)=>ORB[k].visible=vis[i]);return BR.domElement}
function bragData(){const d=Math.floor(dist),tag=runEv=='daily'?'Daily Tawa #'+(today()-DAY0+1):runEv=='chal'?'⚔️ Challenge Run':runEv&&runEv!='chase'?curEvent().n:runEv=='chase'?'Bonda Hunt':'Endless Run';
const st=[['Best',fmt(best)+' m'],['Coins','+'+fmt(coins)]];if(prof&&prof.streak)st.push(['Streak','🔥 '+prof.streak]);else if(nmRun)st.push(['Close Calls','⚡ '+nmRun]);else st.push(['Runner',CH[sel].n.split(' ')[0]]);
return {dist:d,key:CH[sel].i,tag,line:prevBest>0&&d>prevBest?'🎉 New Personal Best!':lastDeath,stats:st,who:online()?acct.user.username:''}}
function bragCanvas(d){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=(s,w)=>g.font=(w||900)+' '+s+'px '+getComputedStyle(document.documentElement).getPropertyValue('--font-display');
const out=(t,x,y,lw,fill)=>{g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#3a1c00';g.strokeText(t,x,y);g.fillStyle=fill||'#fff3d6';g.fillText(t,x,y)};
const pill=(x,y,w,h,r,fill)=>{g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffc35a');gr.addColorStop(.5,'#ef7a2a');gr.addColorStop(1,'#3a1806');g.fillStyle=gr;g.fillRect(0,0,W,H);
g.save();g.translate(W/2,600);for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.fillStyle=i%2?'#ffffff1c':'#ffffff0a';g.beginPath();g.moveTo(0,0);g.lineTo(-110,-1000);g.lineTo(110,-1000);g.closePath();g.fill()}g.restore();
g.save();g.translate(W/2,720);g.scale(1,.32);g.fillStyle='#0006';g.beginPath();g.arc(0,40,400,0,7);g.fill();g.fillStyle='#24242a';g.beginPath();g.arc(0,0,400,0,7);g.fill();g.strokeStyle='#ffb0507a';g.lineWidth=10;g.beginPath();g.arc(0,0,392,0,7);g.stroke();g.restore();
g.drawImage(orbSnapshot(d.key,760),W/2-380,210,760,760);
g.textAlign='center';F(76);out('BONDAM RUN',W/2,118,16);
F(36,800);const tw=g.measureText(d.tag).width+60;pill(W/2-tw/2,148,tw,58,29,'#3a1c00cc');g.fillStyle='#ffd36b';g.fillText(d.tag,W/2,190);
F(190);out(fmt(d.dist)+' m',W/2,1090,22,'#ffffff');
F(40,800);g.fillStyle='#fff3d6';g.fillText(d.line.length>44?d.line.slice(0,42)+'…':d.line,W/2,1150);
const cw=300,gap=24,x0=W/2-(cw*3+gap*2)/2;d.stats.slice(0,3).forEach((s,i)=>{const x=x0+i*(cw+gap);pill(x,1182,cw,92,22,'#00000059');F(26,700);g.fillStyle='#ffd9a0';g.fillText(s[0],x+cw/2,1218);F(38);g.fillStyle='#ffffff';g.fillText(s[1],x+cw/2,1260)});
F(32,800);g.fillStyle='#ffe9c2';g.fillText((d.who?d.who+' · ':'')+'Can you beat me? '+'tinyurl.com/BondamRun',W/2,1322);return c}
function openBrag(){let c;try{c=bragCanvas(bragData())}catch(e){return msg('Could not draw the card')}
let o=$('brag');if(!o){o=document.createElement('div');o.id='brag';o.className='pn';o.setAttribute('role','dialog');o.setAttribute('aria-label','Brag Card');document.body.appendChild(o);
o.onclick=e=>{const b=e.target.closest('[data-b]');if(!b){if(e.target===o)o.style.display='none';return}const k=b.dataset.b,cv=o._c,name='bondam-run-'+Math.floor(dist)+'m.png';
if(k=='close')o.style.display='none';
else if(k=='save'){const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=name;a.click();msg('⬇ Saved to your device')}
else cv.toBlob(bl=>{const f=new File([bl],name,{type:'image/png'}),text='🍳 I ran '+fmt(dist)+' m in Bondam Run! Can you beat me? '+gameUrl();
if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text}).catch(()=>{});else{const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=name;a.click();share(text)}},'image/png')}}
o._c=c;o.innerHTML='<div class="bragbox"><img alt="Your Brag Card: '+fmt(dist)+' metres" src="'+c.toDataURL('image/png')+'"><div class="gob-row"><button data-b="share">📤 Share</button><button data-b="save" class="btn2">⬇ Save</button></div><button data-b="close" class="gob">Close</button></div>';o.style.display='flex'}
