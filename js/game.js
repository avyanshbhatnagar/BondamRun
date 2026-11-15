const gAl=new THREE.SphereGeometry(.75,10,8),mAl=M(0xf0c23a,{roughness:.9});
function spill(){const l=new THREE.Mesh(gAl,mAl);l.scale.y=.6;S.add(l);AL.push({m:l,a:dg/D+phi,x:[-1,0,1][Math.random()*3|0]*LW,armed:false})}
function clrAl(){AL.forEach(l=>S.remove(l.m));AL=[]}
function aloo(dt){const L=Math.floor(dist/(TAU*D));
if(L!=ll){ll=L;msg(L%2?'Lap done! The Dosa hunts his aloo. Crush it first!':'The Dosa is spilling aloo again...')}
if(L%2==0){sp8-=dt;if(sp8<=0&&AL.length<14){sp8=1.5;spill()}}
for(let i=AL.length-1;i>=0;i--){const l=AL[i],th=nrm(l.a-phi),arc=th*D;if(th<0)l.armed=true;if(!l.armed)continue;
if(Math.abs(arc)<Math.max(1.4,speed*dt)&&Math.abs(px-l.x)<1.5&&py<.7){S.remove(l.m);AL.splice(i,1);cr++;coins+=FZ?10:5;gap=Math.min(GM,gap+1.5);collectFx('aloo');beep(220,.12,'square',.06)}
else if(arc>0&&arc>=dg-.8){S.remove(l.m);AL.splice(i,1);gap-=2;fo=.35;shake=.4;beep(140,.2,'sawtooth',.06);if(gap<3)return gameOver()}}}
const ln=t=>'<div>'+t+'</div>';
function finCard(head,stats,lines){$('fin').innerHTML='<div class="dm">'+head+'</div><div class="gst">'+stats.map(s=>'<div><b>'+s[0]+'</b><small>'+s[1]+'</small></div>').join('')+'</div><div class="gl" id="gl">'+lines+'</div>'}
function finOnline(r){if(!r)return '';if(r.error)return ln('<small>⚠️ Run not sent to the league ('+esc(r.error=='offline'?'offline':r.error.replace(/_/g,' '))+').</small>');
let s='';if(r.daily)s+=ln('🗓️ Daily Tawa: best '+fmt(r.daily.best)+' m · '+(r.daily.rank?'#'+r.daily.rank:'100+')+' today');
if(r.challenge)s+=ln('⚔️ Challenge: '+(r.challenge.rank==1?'🥇 you lead':'#'+r.challenge.rank)+' with '+fmt(r.challenge.best)+' m');
s+=ln(DIV_IC[r.week.division]+' '+r.week.name+' League: #'+r.week.rank+' · '+fmt(r.week.dist)+' m this week'+(r.week.moved>0?' · promoted ⬆️':r.week.moved<0?' · relegated ⬇️':''));
if(r.streak.extended)s+=ln('🔥 Streak: '+r.streak.days+' day'+(r.streak.days==1?'':'s')+'!');
if(r.best===r.dist&&r.rank)s+=ln('🌍 All-time rank #'+r.rank);return s}
function goButtons(){const r=lastFinish,b=[];
if(runEv!='chase')b.push('<button class="gob hot" data-g="brag">📸 Brag Card</button>');
if(!online()&&ACCT_API&&runEv!='chase')b.push('<button class="gob" data-g="signin">🏆 Sign In to Join the League</button>');
if(r&&r.result)b.push('<button class="gob" data-g="chal">⚔️ Challenge Friends</button>');
if(runEv!='chase')b.push('<button class="gob" data-g="share">📤 Share</button>');
$('gox').innerHTML=b.join('')}
function fin2(){const d=Math.floor(dist);let x='';
if(runEv!='chase'){if(prevBest>0&&d<prevBest&&d>=prevBest*.75)x+=ln('😤 Only <b>'+fmt(prevBest-d)+' m</b> short of your best!');else if(prevBest>0&&d>prevBest)x+=ln('🎉 New personal best: +'+fmt(d-prevBest)+' m!');
const nx=GH[GHi];if(nx&&nx.n!='Your best')x+=ln('👻 '+esc(nx.n)+' was only '+fmt(nx.d-d)+' m ahead.')}
if(nmRun)x+=ln('⚡ '+nmRun+' close call'+(nmRun==1?'':'s'));
$('gl').innerHTML+=x+(online()&&runEv!='chase'?'<span id="fon">'+ln('<small>Sending to the league…</small>')+'</span>':'');sv();goButtons();
netRunFinish(d).then(r=>{const e=$('fon');if(e)e.innerHTML=finOnline(r);goButtons();if(r&&!r.error&&st=='over'){netDrop('chs','friends','team','teams','league','lb_all','lb_daily')}})}
function pop(t){const d=document.createElement('div');d.className='vt';d.textContent=t;d.style.cssText='left:0;right:0;margin:0 auto;width:max-content;top:64%;font-size:18px';document.body.appendChild(d);setTimeout(()=>d.remove(),800)}
function collectFx(kind){const d=document.createElement('div');d.className='collect-fx '+kind;d.setAttribute('aria-hidden','true');for(let i=0;i<8;i++){const p=document.createElement('i'),a=i*Math.PI/4;p.style.setProperty('--dx',Math.cos(a)*34+'px');p.style.setProperty('--dy',Math.sin(a)*34+'px');p.style.animationDelay=(i%2)*35+'ms';d.appendChild(p)}document.body.appendChild(d);setTimeout(()=>d.remove(),650)}
function nearMiss(){nmc++;nmRun++;coins+=1;gap=Math.min(GM,gap+.3);maxNm=Math.max(maxNm,nmRun);if(nmc%5==0){coins+=5;pop('🔥 Combo x'+nmc+'  +5');buzz([14,25,14])}else{pop(nmc>1?'Close! x'+nmc:'Close!');buzz(12)}beep(1400,.05,'sine',.03)}
// Ghost targets: distances to beat during this run (your best, friends, challenge or daily rivals).
let GH=[],GHi=0,TUT=false,lastDeath='',msHit=0,leadOn=1;
function buildGhosts(){const g=[],me=acct&&acct.user&&acct.user.username;
if(runEv=='chal'&&chal){chal.rows.forEach(r=>{if(r.best)g.push({n:r.username==me?'Your best':r.username,d:r.best})})}
else if(runEv=='daily'){const B=NET.lb_daily;if(B){B.rows.forEach(r=>{if(r.username!=me)g.push({n:r.username,d:r.best})});if(B.me)g.push({n:'Your best',d:B.me.best})}}
else if(runEv!='chase'){if(best>0)g.push({n:'Your best',d:best});((NET.friends||{}).friends||[]).forEach(f=>{if(f.best)g.push({n:f.username,d:f.best})})}
GH=g.sort((a,b)=>a.d-b.d);GHi=0}
function start(ev){if(st=='intro')return;if(st=='menu'&&!guideSeen()){guideEv=typeof ev=='string'?ev:undefined;tab='guide';$('ov').style.display='flex';menu();return}introEv=typeof ev=='string'?ev:undefined;try{actx()}catch(e){}
st='intro';introT=0;introStart=performance.now();try{KI.setChar(CH[sel].i,CH[sel].i+(sel==mergedIdx?mgKeyStr():''))}catch(e){}KI.reset();document.body.classList.add('intro');$('ov').style.display=$('go').style.display='none';$('say').style.display='none';$('cap').style.opacity=0}
function drawIntro(A){KI.update(introT,A);R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);R.render(KI.sc,KI.cam);
const c=$('cap'),tx=introT<.4?'':(introT<2.5?'A quiet meal for our Bonda...':(introT<INTRO_T?'...but the Dosa has found him.':''));if(c.textContent!==tx)c.textContent=tx;c.style.opacity=tx?1:0}
const BLOBF=['','hue-rotate(10deg) saturate(1.6) brightness(1.25)','hue-rotate(85deg) saturate(1.2) brightness(.9)','hue-rotate(8deg) saturate(1.25) brightness(1.2)','grayscale(.85) brightness(1.2)','brightness(.55) sepia(.4)','','hue-rotate(250deg) saturate(1.6) brightness(.85)',''],BODYC={bonda:'#c98a30',zap:'#ffcf3f',turtle:'#3f9a3a',chilli:'#d9a238',kaapi:'#c4c8ce',grill:'#7a3b1f',party:'#c98a30',mystery:'#6a3fb0',merge:'#6a3fb0'};
function pauseRun(){if(st!='run')return;st='pause';try{AC&&AC.suspend()}catch(e){}$('pz').style.display='flex'}
function resumeRun(){if(st!='pause')return;st='run';try{AC&&AC.resume()}catch(e){}$('pz').style.display='none'}
function bankRun(){try{recordRun();gc+=coins;sv();netRunFinish(dist)}catch(e){}}
function restartRun(){if(st!='pause')return;try{AC&&AC.resume()}catch(e){}$('pz').style.display='none';bankRun();beginRun(runEv)}
function quitRun(){if(st!='pause'&&st!='run')return;try{AC&&AC.resume()}catch(e){}$('pz').style.display='none';bankRun();CHASE=0;chEnded=0;$('mn').onclick()}
function beginRun(ev){runEv=ev;$('pz').style.display='none';document.body.classList.remove('intro');$('cap').style.opacity=0;bCh=bSb=bTm=bJl=bJm=0;sbShield=false;lastBt='';$('buffs').innerHTML='';endChase=false;if(selAv)selAv.visible=false;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
phi=px=tx=lane=py=vy=t=coins=stun=shake=fo=dist=oa=cl=vt=0;gh=vs=false;chEnded=0;CHASE=ev=='chase'?1:0;BBQ=ev=='bbq'?1:0;FEST=ev=='festive'?1:0;bmisT=2+Math.random()*2;lastCause='';slipT=0;ghPrev=false;st='run';mus('run');speed=17;cm=CH[sel].m*(1+.03*(upg[sel]||0));
RM=ev=='daily'?{}:ev=='chal'&&chal?Object.fromEntries(chal.mods.split(',').filter(Boolean).map(k=>[k,1])):Object.assign({},mo);
runSeed=ev=='daily'?dailySeed(today()):ev=='chal'&&chal?chal.seed:(ev=='chase'||ev=='festive')?null:crypto.getRandomValues(new Uint32Array(1))[0];
seedLayout(runSeed);oilStart=700+(runSeed==null?Math.random():mulberry(runSeed^0x51ED27)())*600;
FZ=BBQ?1:RM.fz?1:0;OL=BBQ?1:RM.ol?1:0;strt=RM.st?1:0;AM=ev=='aloo'?1:(CHASE?0:RM.al?1:0);
const mods=[strt&&'st',FZ&&'fz',OL&&'ol',AM&&'al',RM.bo&&'bo'].filter(Boolean).join(',');runKind=CHASE?null:ev=='daily'?'daily':ev=='chal'?'challenge':'free';
netRunStart(runKind,runKind=='challenge'?{code:chal.code}:runKind=='free'?{seed:runSeed==null?undefined:runSeed,mods}:{});
prevBest=best;nmc=nmRun=0;msHit=0;leadOn=0;buildGhosts();try{TUT=!localStorage.getItem('b3tut')}catch(e){TUT=false}
clrAl();cr=0;sp8=0;dxp=0;ll=0;T.visible=!strt;GP.visible=!!strt;applyBG();$('bonda').style.filter=BLOBF[sel==mergedIdx&&mg&&mg.ia!==undefined?mg.ia:sel]||'';if(sel==mergedIdx&&mg&&mg.kb)$('bonda').style.setProperty('--mgc',BODYC[mg.kb]||'#6a3fb0');$('bonda').className=['','','','mirchi','','','party','','mg'][sel]||'';$('bhorn').style.display=sel==1?'block':'none';gap=CHASE?8:14;dg=gap;dosa.visible=!CHASE;bon.visible=CHASE;bon.scale.set(1,1,1);$('say').style.display='none';initRows();$('ov').style.display=$('go').style.display='none';st='run'}
function chaseEnd(won){if(st=='over')return;endChase=true;CHASE=0;st='over';chEnded=!won;mstop();
const qm=recordRun();
gc+=coins+(won?45:12);sv();
sayLine=won?'Gotcha!':'';
finCard(won?'🏆 Caught the Bonda!':'😮‍💨 The Bonda got away.',[[fmt(dist)+' m','Distance'],['+'+(coins+(won?45:12)),'GC Earned'],[fmt(gc),'GC Total']],qm);
fin2();setTimeout(()=>$('go').style.display='flex',won?2800:700)}
function gotSauce(kd){buzz(15);if(kd=='chutney'){bCh=7;beep(800,.15,'triangle',.07);msg('🟢 Green Chutney! Speed boost')}else if(kd=='sambhar'){bSb=15;sbShield=true;beep(300,.2,'triangle',.07);msg('🍲 Sambhar! One-hit shield, but oil and hits hurt more')}else{bTm=6;beep(1100,.15,'triangle',.07);msg('🍅 Tomato chutney! Fast, but it burns')}}
function gotPower(k){fo=0;buzz(20);if(k=='jalebi'){bJl=8;beep(1000,.18,'triangle',.07);msg('🌀 Jalebi Magnet! Coins fly to you')}else if(k=='lassi'){gap=Math.min(GM,gap+6);beep(520,.25,'sine',.08);msg('🥭 Mango Lassi! The Dosa falls back')}else{bJm=10;beep(1300,.18,'triangle',.07);msg('🟤 Gulab Jamun! Double coins')}}
function hit(ty){if(!CHASE&&ty=='low'&&hasImm(CH[sel],'low')){beep(500,.06,'sine');return}if(!CHASE&&sbShield){sbShield=false;beep(400,.12,'triangle',.07);buzz([18,30,18]);msg('🍲 Sambhar shield absorbed the hit!');stun=.3;return}stun=.6;shake=.6;nmc=0;if(CHASE){beep(200,.15,'square',.05);gap=Math.min(14,gap+4);if(gap>=14)chaseEnd(false)}else{lastCause=ty;yelp(ty);buzz(40);gap-=(bSb>0?10:5);fo=.7;beep(120,.25,'sawtooth',.08);if(gap<3||OL){if(lifeSavers>0){lifeSavers--;sv();gap=8;fo=0;buzz([30,40,30]);msg('🛟 Life Saver used!')}else gameOver()}}}
function recordRun(){const bef=QST.map(q=>q.v()>=q.t);totCr+=cr;maxCoins=Math.max(maxCoins,coins);if(FZ)frenzyBest=Math.max(frenzyBest,Math.floor(dist));if(BBQ)bbqBest=Math.max(bbqBest,Math.floor(dist));best=Math.max(best,Math.floor(dist));seasonNow().xp+=Math.floor(dist/10);try{localStorage.setItem('b3',best)}catch(e){}
let qm='';QST.forEach((q,i)=>{if(!TQ.includes(q.id)&&q.v()>=q.t&&!bef[i])qm+=ln('🎯 '+q.n+' is ready to claim!')});{let g2='';[500,1500,4000,9000,20000].forEach((x,i)=>{const n=Math.floor(dist/x);if(n>0){souv[i]+=n;g2+=(g2?', ':'')+'+'+n+' '+SV[i].n}});if(g2)qm+=ln('🎁 '+g2)}return qm}
const DEATH={nut:['Bowled over by a rolling coconut!','Coconut 1, Bonda 0.','That coconut had places to be.'],sauce:['Burned by tomato chutney: too fast, too hot!','Chutney gone wrong: the spice beat the speed.','Too much sauce, not enough Bonda!'],ghee:['SPLAT! Bonda oil meets Dosa steel!','Slipped on oil, landed in the pan. Classic.','Too slippery to survive the Dosa!','Oil spill, bad skill!'],idli:['Bonked by a rogue idli — soft, steamed, deadly!','Idli ambush! A fluffy end for a crispy Bonda.','Flattened by a flying idli!'],low:['Too hot to handle — chilli-roasted Bonda!','That chilli had a PhD in heat.','Spicy surprise! The Bonda burned out.'],any:['Ripped apart and dipped in boiling sambar!','Crushed under the frying pan of destiny!','Bonda today, chutney tomorrow!','Folded, flipped, and fried!','The Dosa served you with extra ghee!']};
const TAUNTS=['Not so crispy now, huh?','Fresh off the tawa, golden till the end!','Hot, round... and mine!','Nobody out-runs the Dosa!'];
function deathMsg(){const c=DEATH[lastCause]||[],pool=(c.length&&Math.random()<.65)?c:DEATH.any;return pool[Math.random()*pool.length|0]}
function ensureAv(){const k=CH[sel].i+(sel==mergedIdx?mgKeyStr():'');if(selAv&&selAvKind===k)return;if(selAv)S.remove(selAv);selAv=mkOrb(CH[sel].i);selAv.rotation.set(0,Math.PI,0);selAv.scale.multiplyScalar(1.3);selAv.userData.bs=selAv.scale.x;selAv.visible=false;S.add(selAv);selAvKind=k;selAv.updateMatrixWorld(true);selAvY=-new THREE.Box3().setFromObject(selAv).min.y}
function gameOver(){if(st=='over')return;endChase=false;const qm=recordRun();
gc+=coins;sv();mstop();st='over';rows.forEach(r=>{if(Math.abs(r.prev*D)<8)r.items.forEach(i=>i.m.visible=false)});gap=1.7;oa=0;cl=0;bon.visible=true;sayLine=dist>15000?'You put up a good fight.':TAUNTS[Math.random()*TAUNTS.length|0];
finCard(lastDeath=esc(deathMsg()),[[fmt(dist)+' m','Distance'],['+'+fmt(coins),'GC Earned'],[fmt(best)+' m','Best']],qm);fin2();setTimeout(()=>$('go').style.display='flex',2800)}
function step(dt){t+=dt;speed=Math.min((17+t*(FZ?.7:.35))*cm*(FZ?1.35:1),56);stun-=dt;bCh=Math.max(0,bCh-dt);bSb=Math.max(0,bSb-dt);if(bSb<=0)sbShield=false;if(bTm>0){bTm=Math.max(0,bTm-dt);gap-=dt*1.6;if(gap<3&&!CHASE){if(lifeSavers>0){lifeSavers--;sv();gap=8;msg('🛟 Life Saver used!')}else{lastCause='sauce';return gameOver()}}}const sp=speed*(stun>0?.55:1)*(gh?(bSb>0?.12:.4):1)*(bCh>0?1.3:1)*(bTm>0?1.45:1);if(gh){gap+=dt*(CHASE?1.2:(bSb>0?-2.4:-1.2));if(CHASE?gap>=14:gap<3){if(!CHASE&&lifeSavers>0){lifeSavers--;sv();gap=8;msg('🛟 Life Saver used!')}else{lastCause='ghee';return CHASE?chaseEnd(false):gameOver()}}}if(gh)slipT=Math.max(slipT,.35);else slipT=Math.max(0,slipT-dt);mGhee.opacity=.5+.12*Math.sin(t*5);ghPrev=gh;gh=false;vs=false;
phi-=sp*dt/D;dist=-phi*D;gap=Math.min(CHASE?14:GM,gap+dt*(CHASE?.4:.5));bJl=Math.max(0,bJl-dt);bJm=Math.max(0,bJm-dt);
vy-=28*dt;py+=vy*dt;if(py<0){py=0;vy=0}
px+=(tx-px)*Math.min(1,dt*12);
for(const r of rows){const th=nrm(r.a-phi);if(r.prev>0&&th<0)gen(r);r.prev=th;const arc=th*D;
for(const it of r.items){if(it.type=='coin')it.m.children.forEach(c=>c.rotation.y=t*4);
const hl=it.m.userData.halo;if(hl){const s=1+.12*Math.sin(t*6+it.lane);hl.scale.set(s,s,1)}
if(it.type=='nut'&&!it.done){const n=it.m.children[0];n.rotation.z+=dt*7;n.position.y=.6+Math.abs(Math.sin(t*7))*.15}
if(POWER.includes(it.type)&&!it.done){it.m.children[0].rotation.y+=dt*2.5;it.m.position.y=Math.sin(t*4+it.lane)*.15}
if(it.type=='idli'){if(!it.trig&&arc<0&&arc>-30){it.trig=1;const o=[-1,0,1].filter(l=>l!=it.lane);it.tx=o[it.alt*2|0]*LW}
it.x+=(it.tx-it.x)*Math.min(1,dt*3);it.m.position.x=D+it.x;it.m.children[0].position.y=.04+(it.trig&&Math.abs(it.x-it.tx)>.15?Math.abs(Math.sin(t*12))*.5:0)}
if(it.type=='vada'){const c=it.m.children[0],ud=it.m.userData;c.position.y=.9+Math.abs(Math.sin(t*6))*.5;c.scale.setScalar(1+.12*Math.sin(t*10));const sp2=Math.min(1,Math.max(0,(arc+42)/24));ud.gm.scale.set(ud.sx*sp2,sp2,1);ud.drops.forEach((d,k)=>{const f=(t*1.4+k*.37)%1;d.position.y=1.2-f*1.15;d.scale.setScalar(Math.max(.2,1-f*.6))});if(arc>-40&&arc<6)vs=true;if(Math.abs(arc)<5.5&&Math.abs(px-ud.gx)<ud.gw&&py<.05&&sp2>.7&&!(!CHASE&&hasImm(CH[sel],'ghee'))){if(!ghPrev&&!gh){slipT=.5;shake=Math.max(shake,.5);gap+=CHASE?1.5:(bSb>0?-3:-1.5);beep(180,.3,'sawtooth',.05);msg('🛢️ SLIP!')}gh=true}continue}
if(it.type=='sauce'){if(it.done)continue;if(it.t0===undefined&&arc>-70)it.t0=t;const fl=it.t0===undefined?0:(t-it.t0)*16;it.m.position.z=fl;it.m.position.y=1.5+Math.sin(t*3+fl*.2)*.35;it.m.rotation.y+=dt*3;it.m.rotation.z=Math.sin(t*5)*.25;const ea=arc+fl;if(Math.abs(ea)<2&&Math.abs(px-it.x)<1.6){it.done=true;it.m.visible=false;collectFx('sauce');gotSauce(it.kd)}else if(ea>6){it.done=true;it.m.visible=false}continue}
if(it.type=='souv'&&!it.done)it.m.rotation.y+=dt*2.5;
const pick=it.type=='coin'||it.type=='knife'||it.type=='panipuri'||it.type=='souv'||POWER.includes(it.type);if(it.done||Math.abs(arc)>(pick?(bJl>0?6:3.2):Math.max(1.1,speed*dt)))continue;
const dx=Math.abs(px-it.x);
if(pick){if(dx<(bJl>0?4.6:1.4)){it.done=true;it.m.visible=false;if(it.type=='coin'){coins+=(FZ?6:3)*(bJm>0?2:1);if(FEST)festiveCoins++;gap=CHASE?Math.max(1.2,gap-.5):Math.min(GM,gap+.6);collectFx('coin');beep(900,.07,'sine')}else if(it.type=='knife'){knives++;collectFx('knife');beep(1200,.08,'triangle');pop('+1 🔪 Knife')}else if(it.type=='souv'){souv[it.tr]++;collectFx('souv');beep(900+it.tr*180,.14,'triangle',.07);msg('🎁 '+SV[it.tr].e+' '+SV[it.tr].n)}else if(POWER.includes(it.type)){collectFx(it.type);gotPower(it.type)}else{panipuris++;collectFx('panipuri');beep(700,.1,'sine');pop('+1 🥙 Panipuri')}}}
else if(dx<1.25&&py<(it.type=='idli'?1:.8)){it.done=true;hit(it.type)}
else if(!it.nm&&!CHASE&&dx<2.6){it.nm=1;nearMiss()}}}vt-=dt;if(vs&&vt<=0){vt=.09;vada()}if(AM)aloo(dt)
if(GHi<GH.length&&dist>=GH[GHi].d){pop('👻 Passed '+GH[GHi].n+'!');beep(1000,.12,'triangle',.06);GHi++;while(GHi<GH.length&&dist>=GH[GHi].d)GHi++}
if(TUT&&t>10){TUT=false;try{localStorage.setItem('b3tut','1')}catch(e){}}
if(!CHASE){if(gap>=GM-.5&&!leadOn){leadOn=1;pop('💨 Big Lead! The Dosa is far behind')}else if(gap<12)leadOn=0}
if(!CHASE&&Math.floor(dist/500)>msHit){msHit=Math.floor(dist/500);pop('🎉 '+fmt(msHit*500)+' m!');beep(1250,.14,'triangle',.07);buzz(25)}
if(CHASE){bmisT-=dt;if(bmisT<=0){bmisT=2.5+Math.random()*3;if(Math.random()<.6){gap=Math.max(1,gap-(2+Math.random()*3));msg('The Bonda stumbled!')}}if(gap<=1.5)return chaseEnd(true);if(dist>2500)return chaseEnd(false)}}
function draw(A){if(st=='intro'){drawIntro(A);return}const w=innerWidth,h=innerHeight,run=st=='run'||st=='pause';
T.rotation.y=phi;gt.offset.y=-phi*D/40;for(const l of AL){const q=nrm(l.a-phi);l.m.position.set(strt?l.x:-D+(D+l.x)*Math.cos(q),.4,strt?q*D:(D+l.x)*Math.sin(q))}for(const r of rows){const q=nrm(r.a-phi);if(strt){r.g.position.set(-D,0,q*D);r.g.rotation.y=0}else{r.g.position.set(-D,0,0);r.g.rotation.y=-q}}
let tg=px;if(AM&&st!='over')for(const l of AL){const a2=nrm(l.a-phi)*D;if(l.armed&&a2>0&&a2<dg+8)tg=l.x}
dxp=AM?dxp+(tg-dxp)*.12:px;const th=dg/D,rad=D+dxp;
const ov=st=='over';let hj=0;if(!ov)for(const r of rows){const d=r.prev*D-dg;if(Math.abs(d)<3.4)for(const it of r.items)if(it.type!='coin'&&Math.abs(dxp-it.x)<2.1)hj=Math.max(hj,2*(1-(d/3.4)**2))}
dosa.position.set(strt?dxp:-D+rad*Math.cos(th),(ov?0:Math.abs(Math.sin(A*10))*.25)+hj,strt?dg:rad*Math.sin(th));dosa.rotation.y=(strt?0:-th)+(AM&&AL.length?Math.sin(A*5)*.5:0);{const f=AM?1-Math.min(.7,AL.length*.06):1;fill.scale.set(f,f*.7,f)}
legs.forEach((l,i)=>l.rotation.x=ov?0:Math.sin(A*10+i*3.14)*.9);
const sl=Math.min(1,Math.max(0,(oa-.9)/.25));arm.rotation.x=ov?-.4*(1-sl)-2.3*sl:-.6+Math.sin(A*5)*.6;
if(CHASE){const thB=-dg/D,radB=D+dxp;let hjB=0;for(const r of rows){const d=r.prev*D+dg;if(Math.abs(d)<3.4)for(const it of r.items)if(it.type!='coin'&&Math.abs(dxp-it.x)<2.1)hjB=Math.max(hjB,2*(1-(d/3.4)**2))}
bon.position.set(strt?dxp:-D+radB*Math.cos(thB),.97+Math.abs(Math.sin(A*10))*.2+hjB,strt?-dg:radB*Math.sin(thB));bon.rotation.y=(strt?0:-thB)+Math.PI;
const phB=A*9;bLegs.forEach((l,i)=>l.rotation.x=Math.sin(phB+i*Math.PI)*.6);bArms.forEach((a,i)=>a.rotation.x=-Math.sin(phB+i*Math.PI)*.6)}
else{bLegs.forEach(l=>l.rotation.x=0);bArms.forEach(a=>a.rotation.x=0)}
if(ov&&!chEnded){if(!cl&&oa>1.15){cl=1;panHit();buzz(150);shake=1;fo=.9;$('say').textContent=sayLine;$('say').style.display='block'}const sq=oa>1.15?Math.max(.3,1-(oa-1.15)*8):1;if(endChase){bon.position.set(px,.97*sq,0);bon.scale.set(1+(1-sq)*.6,sq,1+(1-sq)*.6)}else{ensureAv();bon.visible=false;selAv.visible=true;const bs=selAv.userData.bs;selAv.position.set(px,selAvY*sq,0);selAv.scale.set(bs*(1+(1-sq)*.6),bs*sq,bs*(1+(1-sq)*.6));updClip(selAv)}}
panBg();carts.forEach(c=>{const u=c.userData;u.varm.rotation.z=Math.sin(A*5+u.ph)*.6;u.awn.rotation.z=Math.sin(A*1.5+u.ph)*.015;u.steam.forEach((m,k)=>{const f=(A*.5+u.ph*.1+k*.33)%1;m.position.set(-.45+Math.sin(f*6+k)*.1,1.7+f*1.1,0);m.scale.setScalar(.6+f);m.material.opacity=.3*(1-f)})});
cam.fov=70+(run?speed*.4+((bCh>0||bTm>0)?6:0):0);cam.updateProjectionMatrix();
if(ov&&!chEnded){const e0=Math.min(1,oa),e=e0*e0*(3-2*e0);cam.position.set(px+2.6*e+(Math.random()-.5)*shake*.4,1.7+.6*e,-4.2*e);cam.lookAt(px-(strt?0:3.3)*(1-e),1.2+.2*e,-25+26.2*e)}
else{cam.position.set(px+(Math.random()-.5)*shake*.4,1.7+py+(run?Math.sin(A*14*cm)*.06:0),0);cam.rotation.set(-.05+vy*.004+slipT*.12*Math.sin(A*17),strt?0:.13,(px-tx)*.03+Math.sin(A*22)*slipT*.45)}pl.position.set(px,4,-4);
R.setScissorTest(false);R.setViewport(0,0,w,h);R.render(S,cam);
$('mid').style.visibility=ov?'hidden':'visible';if(!ov){const b=$('mir').getBoundingClientRect();rc.aspect=b.width/b.height;rc.updateProjectionMatrix();
rc.position.set(px,2,0);rc.lookAt(dosa.position.x,2.3,dosa.position.z);
R.setScissorTest(true);R.setScissor(b.left,h-b.bottom,b.width,b.height);R.setViewport(b.left,h-b.bottom,b.width,b.height);R.render(S,rc)}
{const bt=(bCh>0?'<div class="bf ch">🥥 Chutney '+Math.ceil(bCh)+'s · speed up</div>':'')+(bSb>0?'<div class="bf sb">🍲 Sambhar '+Math.ceil(bSb)+'s'+(sbShield?' · shield ready':' · shield used')+' · oil ×3, damage ×2</div>':'')+(bTm>0?'<div class="bf tm">🍅 Tomato '+Math.ceil(bTm)+'s · fast but burning</div>':'')+(bJl>0?'<div class="bf jl">🌀 Magnet '+Math.ceil(bJl)+'s</div>':'')+(bJm>0?'<div class="bf jm">🟤 Double Coins '+Math.ceil(bJm)+'s</div>':'');if(bt!==lastBt){$('buffs').innerHTML=bt;lastBt=bt}}
$('sc').textContent=Math.floor(dist)+' m';{const g=$('ghs'),n=run&&GH[GHi],tx=n?'👻 '+n.n+' · '+fmt(Math.ceil(n.d-dist))+' m':'';if(g.textContent!==tx){g.textContent=tx;g.style.display=tx?'block':'none'}}
{const c=$('cap'),tx=TUT&&run?(t<3.3?'Swipe ← → (or arrow keys) to change lanes':t<6.6?'Swipe up, tap or press Space to jump':'Coins refill the DOSA GAP bar. Hits drain it. Empty = CLANG!'):'';if(st!='intro'&&c.textContent!==tx){c.textContent=tx;c.style.opacity=tx?1:0}}
{const al=$('al'),Lp=Math.floor(dist/(TAU*D));al.style.display=(AM||CHASE)?'block':'none';if(AM)al.textContent=Lp%2?'🥔 '+AL.length+' aloo left · crushed '+cr:'Lap '+(Lp+1)+': Dosa is spilling aloo...';else if(CHASE)al.textContent='🍳 Chasing the Bonda — '+Math.ceil(dg)+'m to catch'}$('cn').textContent='🟡 '+coins;
const gf=$('gf');if(CHASE){gf.style.width=Math.max(0,Math.min(100,(14-gap)/12.5*100))+'%';gf.style.background=gap<4?'#5fbf4e':gap<8?'#ffb02e':'#e63a1e'}else{gf.style.width=Math.max(0,Math.min(100,(gap-3)/(GM-3)*100))+'%';gf.style.background=gap<7?'#e63a1e':gap<12?'#ffb02e':'#4fc06a'}$('gb').classList.toggle('urgent',st=='run'&&!CHASE&&gap<7);
$('fl').style.opacity=fo;$('bonda').style.display=ov?'none':'block';$('bonda').style.transform='translate('+(px-tx)*-10+'px,'+(run?Math.sin(A*14*cm)*5:0)+'px)'}
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;
if(st=='run')step(dt);else if(st=='menu')phi-=dt*12/D;else if(st=='intro'){introT=(performance.now()-introStart)/1000;if(introT>=INTRO_T)beginRun(introEv)}else oa+=dt;
dg+=(gap-dg)*Math.min(1,dt*6);shake=Math.max(0,shake-dt*1.5);fo=Math.max(0,fo-dt*2);if(st!='pause')gclk+=dt;document.body.classList.toggle('playing',st=='run'||st=='pause');if(st!='menu')draw(gclk);drawOrbs(dt)}
requestAnimationFrame(loop);
function rs(){fitBgTex();R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();IR.setSize(innerWidth,innerHeight)}addEventListener('resize',rs);rs();
function mv(d){if(st=='run'){lane=Math.max(-1,Math.min(1,lane+d));tx=lane*LW;beep(300,.05)}}
function jump(){if(st=='run'&&py<.05){vy=10;beep(500,.08)}}
addEventListener('keydown',e=>{const k=e.key;if(st=='intro'){if(introT>.3)beginRun(introEv);return}
if((k=='Escape'||k=='p'||k=='P')&&(st=='run'||st=='pause')){st=='run'?pauseRun():resumeRun();return}
if(k=='ArrowLeft'||k=='a'||k=='A')mv(-1);else if(k=='ArrowRight'||k=='d'||k=='D')mv(1);
else if(k=='ArrowUp'||k=='w'||k=='W'||k==' ')jump();
if((k==' '||k=='Enter')&&st!='run'&&$('go').style.display!='none'||(k=='Enter'&&st=='menu'))start(st=='menu'?undefined:runEv)});
let sx=0,sy=0;addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});
addEventListener('pointerup',e=>{if(st!='run')return;if(e.target&&e.target.closest&&e.target.closest('#pbtn,#pz'))return;const dx=e.clientX-sx,dy=e.clientY-sy;
if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1);else if(dy<25)jump()});
$('rt').onclick=()=>beginRun(runEv);
$('gox').onclick=async e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g,d=Math.floor(dist);
if(g=='brag')openBrag();
else if(g=='signin'){$('mn').onclick();tab='me';acctMode='up';menu()}
else if(g=='share'){const s=prof&&prof.streak?' 🔥'+prof.streak:'';share(runEv=='daily'?'🍳 Bondam Run · Daily Tawa #'+(today()-DAY0+1)+'\n🏃 '+fmt(d)+' m'+s+'\nSame layout for everyone today. Beat me!':'🍳 I ran '+fmt(d)+' m from the Masala Dosa in Bondam Run!'+s,gameUrl())}
else if(g=='chal'){const r=lastFinish;if(!r||!r.result)return;b.disabled=true;try{const c=await api('/api/challenges',{method:'POST',body:{result:r.result}});r.result=null;goButtons();netDrop('chs');share('🍳 I ran '+fmt(d)+' m on this Bondam Run layout. Beat me! Code '+c.code,gameUrl()+'?c='+c.code)}catch(x){b.disabled=false;msg(acctWhy(x))}}};
$('pg').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target&&/^acP?2?$|^acU$/.test(e.target.id||''))acctGo()});
$('pbtn').onclick=e=>{e.stopPropagation();pauseRun()};$('pzr').onclick=resumeRun;$('pzq').onclick=restartRun;$('pzm').onclick=quitRun;
setTimeout(()=>{try{R.compile(KI.sc,KI.cam)}catch(e){}},2500);
addEventListener('pointerup',()=>{if(st=='intro'&&introT>.5)beginRun(introEv)});
$('mn').onclick=()=>{$('go').style.display='none';$('ov').style.display='flex';st='menu';gap=dg=14;bon.visible=false;$('say').style.display='none';strt=0;T.visible=true;GP.visible=false;$('bonda').style.filter='';$('bonda').className='';$('bhorn').style.display='none';tab=runEv=='chal'&&chal?'cd':'home';if(tab=='cd')chView=chal.code;chal=null;RM={};mus('menu');menu()};
applyMg();if(pendingCode){if(online()){tab='cd';chView=pendingCode}else{tab='me';acctMode='up'}}menu();setTimeout(goOnline,300);try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st=='run')pauseRun()}else if(online()&&st=='menu')loadProfile().then(()=>{if(st=='menu'&&tab=='home')safeMenu()})});addEventListener('online',()=>{if(online())cloudSync()});setTimeout(()=>{['audio/menu.mp3','audio/run.mp3'].forEach(u=>fetch(u).catch(()=>{}))},400);
['pointerup','touchend','click','keydown'].forEach(v=>addEventListener(v,()=>{if(st=='menu'&&!MS&&!musFail)mus('menu')}));
let ipe=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ipe=e});
function tryInstall(){if(ipe){ipe.prompt()}else{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.navigator.standalone;msg(ios?'Tap Share, then "Add to Home Screen"':'Use your browser menu to Install App')}}
