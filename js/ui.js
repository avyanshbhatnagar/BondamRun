// Shared markup helpers for menu pages; icons are 3D orbs when one exists, otherwise emoji.
const fmt=n=>(n|0).toLocaleString('en-IN');
const sec=(ic,t,aside)=>'<h2 class="sh">'+(ORBK.includes(ic)?'<b class="orb" data-k="'+ic+'"></b>':'<span class="em">'+ic+'</span>')+t+(aside?'<small>'+aside+'</small>':'')+'</h2>';
const btn=(a,label,cls,extra)=>'<button class="mini'+(cls?' '+cls:'')+'" data-a="'+a+'"'+(extra||'')+'>'+label+'</button>';
const bar=(p,cls)=>'<div class="qbar"><i class="'+(cls||'')+'" style="width:'+Math.round(Math.max(0,Math.min(1,p))*100)+'%"></i></div>';
const chip=(t,cls)=>'<span class="chip'+(cls?' '+cls:'')+'">'+t+'</span>';
const rankRow=(i,name,val,cls)=>'<div class="rw2'+(cls?' '+cls:'')+'"><span class="lb"><b class="rk'+(i<3?' r'+(i+1):'')+'">'+(i+1)+'</b><span>'+name+'</span></span><b class="val">'+val+'</b></div>';
function applyTheme(){let t='auto';try{t=localStorage.getItem('b3theme')||'auto'}catch(e){}if(t=='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',t);return t}
applyTheme();
function isStandalone(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}}
function installBanner(){if(isStandalone())return'';let d=false;try{d=localStorage.getItem('b3nid')=='1'}catch(e){}if(d)return'';const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
return '<div class="ibn"><span>📲 '+(ios?'Add Bondam Run to your Home Screen for the full-screen app.':'Install Bondam Run as an app on your phone.')+'</span>'+btn('install',ios?'How':'Install')+btn('dismissib','✕','alt icon',' aria-label="Dismiss"')+'</div>'}
function home(){const t=spinLeft(),C=CH[sel],md=MK.filter(m=>mo[m[0]]).map(m=>m[1]),on=online()&&prof,ev=curEvent();
const chBanner=pendingCode?'<div class="ibn"><span>⚔️ You were challenged! Code <b>'+esc(pendingCode)+'</b></span>'+btn('chview:'+esc(pendingCode),'Open')+'</div>':'';
const strip='<div class="today">'
+'<button class="tcard tc-daily'+(on&&prof.played_today?' done':'')+'" data-a="daily"><b class="orb" data-k="calendar"></b><span><b>Daily Tawa</b><small>'+(on?(prof.played_today?'Done ✓ · 🔥 '+prof.streak:'🔥 '+prof.streak+' · Run Today'):'#'+(today()-DAY0+1)+' · Same for All')+'</small></span></button>'
+'<button class="tcard tc-ev" data-a="tab:ev"><b class="orb" data-k="event"></b><span><b>'+esc(ev.n)+'</b><small>Today\'s Event</small></span></button>'
+'<button class="tcard tc-spin'+(t?'':' ready')+'" data-a="spin"><b class="orb" data-k="spin"></b><span><b>Free Spin</b><small>'+(t?'In '+Math.floor(t/36e5)+'h '+Math.floor(t%36e5/6e4)+'m':'Ready!')+'</small></span></button></div>';
return '<div class="hm">'+(chBanner||installBanner())+strip
+'<div class="stage"><button class="help" data-a="tab:guide" aria-label="How to Play">?</button><div class="hero"><div class="tw"></div><div class="hc" data-a="secrettap"><b class="orb" data-k="'+C.i+'"></b></div></div><button class="cname" data-a="tab:shop">'+esc(C.n)+'<small>Change ▸</small></button></div>'
<<<<<<< HEAD
+'<section class="delhi-card"><div class="delhi-card-top"><span class="delhi-tag">🏁 City Route Pilot</span></div><div class="delhi-route-art" aria-hidden="true"><span>🇮🇳</span><i></i><span>🏰</span></div><h2>India Gate to Red Fort</h2><p>A high-speed Delhi chase with real road turns.</p><div class="delhi-facts"><span>🛣️ 6.76 km</span><span>🏆 '+(delhiAwarded?'Completed ✓':'First Finish: '+DelhiPilot.finishReward(DelhiRoute.data.distance)+' GC')+'</span></div><button class="pb wide" data-a="delhi">Run the Route →</button><button class="mini route-list-link" data-a="tab:routes">Explore All Routes</button><small>Starts and ends near the landmarks · Independent of Daily Tawa</small></section>'
+'<div class="low"><div class="bestrow">'+chip('🏁 Best '+fmt(best)+' m','gold')+(on?chip(DIV_IC[prof.division]+' '+esc(prof.name)+' League'):'')+'</div><div class="ms" style="--msf:'+Math.max(0,Math.min(1,(best-500)/1500)).toFixed(3)+'">'+[500,1000,1500,2000].map(m=>'<i class="nd'+(best>=m?' on':'')+'" title="'+m+' m milestone">'+(m<1000?m:m/1000+'K')+'</i>').join('')+'</div>'
+'<div class="rw"><button class="modechip'+(md.length?' on':'')+'" data-a="tab:md"><span class="em">🎛️</span><span>Modes<small>'+(md.length?esc(md.join(' + ')):'Standard')+'</small></span></button><button class="pb" data-a="play">▶ Play</button></div></div></div>'}
function lockMsg(c){if(c.req=='secret')return'🔒 Secret: hidden on Home';if(c.req=='merge')return'🔒 Made in the Merger';const q=QST.find(x=>x.id==c.req);return'🔒 Quest: '+(q?q.n:'Special Event')}
function routeArt(id,theme){
const trees='<path fill="#356d46" d="M8 48l9-23 9 23zm20 0l8-20 8 20zm69 0l8-24 10 24z"/><path stroke="#805437" stroke-width="3" d="M17 47v9m19-9v9m69-9v9"/>';
const city='<path fill="#e67e65" d="M5 25h19v31H5z"/><path fill="#f3b84e" d="M25 18h18v38H25z"/><path fill="#70aaa1" d="M45 29h17v27H45z"/><path fill="#f9edc9" d="M10 31h5v5h-5zm20-6h5v5h-5zm20 10h5v5h-5z"/>';
let scene=city,sky='#b5dce7',ground='#a4c67f';
if(theme==='coast'){scene=city+'<path fill="#45a3c6" d="M72 36h48v24H72z"/><path fill="#fff5c8" d="M88 43h19v2H88zm18 8h10v2h-10z"/>';ground='#80b7a3'}
else if(theme==='woods'){scene=trees;sky='#c2dfc1';ground='#7db56c'}
else if(theme==='pasture'){scene='<path fill="#8fc479" d="M0 50Q28 20 60 49Q88 18 120 47v14H0z"/>'+trees;sky='#c6e4eb';ground='#a8d082'}
else if(theme==='mountain'||theme==='volcano'){scene='<path fill="'+(theme==='volcano'?'#70655d':'#7b9693')+'" d="M0 57L31 17l26 40L79 25l41 32z"/>'+(theme==='volcano'?'<path fill="#e97d42" d="M25 25l6-8 7 11-7-3z"/>':'')+trees;sky='#c3d9d8';ground='#90b87f'}
else if(id==='delhi')scene='<path fill="#a94b39" d="M15 31h53v25H15zM12 22h12v34H12zm47 0h12v34H59z"/><path fill="#f1b15d" d="M10 22l8-7 8 7zm47 0l8-7 8 7z"/><path fill="#512f29" d="M35 42h14v14H35z"/>';
else if(id==='hyderabad')scene=city+'<path fill="#e8e1cd" d="M67 36h47v20H67z"/><path fill="#477a98" d="M72 39h37v5H72zm0 8h37v4H72z"/><path stroke="#e8e1cd" stroke-width="3" d="M72 36V23m37 13V23"/>';
return '<svg class="route-art" viewBox="0 0 120 78" aria-hidden="true"><path fill="'+sky+'" d="M0 0h120v78H0z"/><circle cx="97" cy="14" r="7" fill="#ffe59a"/><path fill="'+ground+'" d="M0 48h120v30H0z"/>'+scene+'<path fill="#665c55" d="M49 50h20l39 28H14z"/><path fill="#fff0b0" d="M58 54h3l2 5h-4zm3 10h4l4 8h-5z"/></svg>'
}
function routeMap(data){
const {points,project}=DelhiPilot.projectRoute(DelhiRoute.create(data),120,78,8),xy=p=>{const q=project(p);return [q.x.toFixed(2),q.y.toFixed(2)]};
const path=points.map(p=>xy(p).join(',')).join(' '),start=xy(points[0]),finish=xy(points[points.length-1]);
return '<svg class="route-map-preview" viewBox="0 0 120 78" role="img" aria-label="Route outline: green is start, red is finish"><rect width="120" height="78" rx="8" fill="#263e3a"/><polyline points="'+path+'" fill="none" stroke="#ffb02e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+start[0]+'" cy="'+start[1]+'" r="3.5" fill="#69df8c"/><circle cx="'+finish[0]+'" cy="'+finish[1]+'" r="3.5" fill="#ff6761"/></svg>'
}
function routeEntry(data,done,description){
const id=data.id,level=DelhiPilot.spiceLevel(data.distance),action=id==='delhi'?'delhi':'route:'+id;
return '<article class="route-entry"><div class="route-previews">'+routeArt(id,data.theme)+routeMap(data)+'</div><div class="route-entry-body"><b>'+esc(data.title)+'</b><small>'+Number(data.distance/1000).toFixed(2)+' km · '+(done?'Completed ✓':'First Finish: '+DelhiPilot.finishReward(data.distance)+' GC')+'</small><small class="route-spice" aria-label="Difficulty: '+level+' of 3 spices, based on distance">'+('🌶️'.repeat(level))+' <span>Spice '+level+'</span></small><small>'+esc(description)+'</small></div>'+btn(action,'Run')+'</article>'
}
let routeSort='featured';
function sortRoutes(value){routeSort=value;const list=$('routeList');if(list)list.innerHTML=routeEntries()}
function routeEntries(){
const descriptions={'delhi':'Dash towards Red Fort through Delhi.','city-5k':'Dash through the heart of London.','woods-10k':'Race through leafy forest bends.','mumbai':'Chase the sea along Marine Drive.','hyderabad':'Pass biryani shops on the way to the stadium.','france':'Race along the Seine through Paris.','uk-pastures':'Wind through the green Cotswolds.','dubai':'Sprint along the waterfront skyline.','bali-volcano':'Climb past a volcano in Bali.','mountain-forest':'Take on a winding mountain forest trail.'};
const routes=[Object.assign({id:'delhi',title:'India Gate to Red Fort',theme:'city'},DelhiRoute.data),...AdditionalRouteData];
if(routeSort!=='featured')routes.sort((a,b)=>{const spice=DelhiPilot.spiceLevel(a.distance)-DelhiPilot.spiceLevel(b.distance),distance=a.distance-b.distance;return routeSort==='spice-up'?spice||distance:routeSort==='spice-down'?-spice||-distance:routeSort==='distance-up'?distance:-distance});
return routes.map(r=>routeEntry(r,r.id==='delhi'?delhiAwarded:routeWins.includes(r.id),descriptions[r.id]||r.description)).join('')
}
function routesPage(){
const options=[['featured','Featured'],['spice-up','Spice: Low to High'],['spice-down','Spice: High to Low'],['distance-up','Distance: Short to Long'],['distance-down','Distance: Long to Short']];
return '<div class="route-heading">'+sec('🏁','World Routes')+'<details class="route-info"><summary aria-label="World Routes information">ⓘ</summary><div>Map data: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · Routes via <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">OSRM</a>. Scenery and hills are illustrative; traffic is not live. Spice levels are based on distance. Check local access and conditions before visiting.</div></details></div><label class="route-sort">Sort By <select class="in" onchange="sortRoutes(this.value)">'+options.map(o=>'<option value="'+o[0]+'"'+(routeSort===o[0]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select></label><div class="route-list" id="routeList">'+routeEntries()+'</div><div class="acts">'+btn('tab:home','← Back to Home','alt')+'</div>'
}
=======
+'<div class="low"><div class="bestrow">'+chip('🏁 Best '+fmt(best)+' m','gold')+(on?chip(DIV_IC[prof.division]+' '+esc(prof.name)+' League'):'')+'</div><div class="ms" style="--msf:'+Math.max(0,Math.min(1,(best-500)/1500)).toFixed(3)+'">'+[500,1000,1500,2000].map(m=>'<i class="nd'+(best>=m?' on':'')+'" title="'+m+' m milestone">'+(m<1000?m:m/1000+'K')+'</i>').join('')+'</div>'
+'<div class="rw"><button class="modechip'+(md.length?' on':'')+'" data-a="tab:md"><span class="em">🎛️</span><span>Modes<small>'+(md.length?esc(md.join(' + ')):'Standard')+'</small></span></button><button class="pb" data-a="play">▶ Play</button></div></div></div>'}
function lockMsg(c){if(c.req=='secret')return'🔒 Secret: hidden on Home';if(c.req=='merge')return'🔒 Made in the Merger';const q=QST.find(x=>x.id==c.req);return'🔒 Quest: '+(q?q.n:'Special Event')}
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
function hasImm(c,type){const im=c&&c.imm;if(!im)return false;return Array.isArray(im)?im.includes(type):im==type}
function upgLv(i){return upg[i]||0}
function upgCost(i){const l=upgLv(i);return{gc:300*(l+1),kn:l+1,pp:Math.floor((l+1)/2)}}
function applyMg(){if(!mg)return;if(!mg.ka&&mg.d){const al={'Chilli Bajji':'Mirchi Bajji'},mt=/Fusion of (.+?) \+ (.+?)( - |$)/.exec(mg.d);if(mt){const fa=CH.findIndex(c=>c.n===(al[mt[1]]||mt[1])),fb=CH.findIndex(c=>c.n===(al[mt[2]]||mt[2]));if(fa>=0&&fb>=0){mg.ka=CH[fa].i;mg.kb=CH[fb].i;mg.ia=fa;mg.ib=fb}}}const c=CH[mergedIdx];c.m=mg.m;c.d=mg.d;if(mg.imm&&mg.imm.length)c.imm=mg.imm;else delete c.imm;try{if(typeof ORB!=='undefined'&&ORB.merge){IS.remove(ORB.merge);const ng=mkOrb('merge');ng.visible=false;IS.add(ng);ORB.merge=ng;selAvKind=''}}catch(e){}}
function bgcPrev(){const a=$('bgA').value,b=$('bgB').value,c=$('bgC').value,m=$('bgM').checked;$('bgprev').style.background='linear-gradient(to bottom,'+a+(m?','+c:'')+','+b+')'}
function bgCreator(){const cl=customBG.map((b,i)=>'<div class="rw2"><span class="lb"><span class="sw dot" style="'+bgSwatch(b)+';width:22px;height:22px;border-radius:7px;margin-right:8px"></span><span>'+esc(b.n)+'</span></span><span class="acts">'+(bgSel==BG.length+i?chip('In Use','gold'):btn('bgbuy:'+(BG.length+i),'Use'))+btn('delgrad:'+i,'✕','danger icon',' aria-label="Delete '+esc(b.n)+'"')+'</span></div>').join('');
return sec('palette','Background Creator')+'<p class="sm">Mix colours into your own sky. The dark strip shows where the tawa sits.</p>'
+'<div id="bgprev" class="bgp" style="background:linear-gradient(to bottom,#f0a04b,#7a4310)"></div>'
+'<div class="rw2 cpk"><label>Top <input type="color" id="bgA" value="#f0a04b" oninput="bgcPrev()"></label><label><input type="checkbox" id="bgM" onchange="bgcPrev()"> Middle <input type="color" id="bgC" value="#d45a3a" oninput="bgcPrev()"></label><label>Bottom <input type="color" id="bgB" value="#7a4310" oninput="bgcPrev()"></label></div>'
+'<div class="rw2"><input id="bgN" class="in" maxlength="14" placeholder="Name your sky">'+btn('savegrad','Save')+'</div>'
+(cl?sec('🖼️','Your Skies',customBG.length+' of 8')+cl:'')+'<div class="acts">'+btn('tab:shop','← Back to Shop','alt')+'</div>'}
function bgSwatch(b){if(b.type=='photo')return 'background:'+(b.img=='kitchen'?'#3a2410':'#8a6a4a')+';font-size:22px;line-height:38px;text-align:center';if(b.type=='gradient')return 'background:linear-gradient(to bottom,'+b.stops.map(hex6).join(',')+')';return 'background:'+hex6(b.sky)}
let mgA=-1,mgB=-1,mgT={speed:true,chilli:true,ghee:true,anvil:true};
function ownedList(){return CH.map((c,i)=>i).filter(i=>i!=mergedIdx&&own.includes(i))}
function mgCompute(){const a=CH[mgA],b=CH[mgB];if(!a||!b||mgA==mgB)return null;const hasL=hasImm(a,'low')||hasImm(b,'low'),hasG=hasImm(a,'ghee')||hasImm(b,'ghee'),lv=Math.max(upg[mgA]||0,upg[mgB]||0),t=mgT;let m=(a.m+b.m)/2;if(t.speed)m=Math.max(a.m,b.m)*1.05;const imm=[];if(t.chilli&&hasL)imm.push('low');if(t.ghee&&hasG)imm.push('ghee');const keepLv=t.anvil?lv:0;const price=300+(t.speed?500:0)+(t.chilli&&hasL?400:0)+(t.ghee&&hasG?400:0)+(t.anvil?200*lv:0);return{a,b,hasL,hasG,lv,m:+m.toFixed(3),imm,keepLv,price}}
function mgBody(){const r=mgCompute();if(!r)return '<p class="sm">Pick two different characters.</p>';
const row=(k,ic,nm,desc,pr,av)=>'<label class="rw2"'+(av?'':' style="opacity:.5"')+'><span class="grow"><b>'+ic+' '+nm+'</b><span class="sub">'+desc+'</span></span><span class="acts">'+chip(av?'+'+pr+' GC':'Not Available')+'<input type="checkbox" '+(mgT[k]&&av?'checked ':'')+(av?'':'disabled ')+'onchange="mgTog(\''+k+'\',this.checked)" aria-label="'+nm+'"></span></label>';
return row('speed','⚡','Speed Boost','Take the faster parent\'s speed +5%. Off: the average of both.',500,true)
+row('chilli','🌶️','Chilli Immunity','Keep chilli immunity from either parent.',400,r.hasL)
+row('ghee','🧈','Ghee Immunity','Keep ghee-slick immunity from either parent.',400,r.hasG)
+row('anvil','⚒️','Anvil Levels','Keep the higher Anvil level (currently '+r.lv+'). 200 GC per level.',200*r.lv,r.lv>0)
+'<div class="rw2 col me"><span class="sub">Base fusion fee 300 GC. Result: speed ×'+r.m.toFixed(2)+(r.imm.length?' · immune to '+r.imm.map(x=>x=='low'?'chillies':'ghee').join(' + '):'')+(r.keepLv?' · Anvil level '+r.keepLv:'')+'</span><b>Total: '+fmt(r.price)+' GC + 1 '+SV[MT].e+' '+SV[MT].n+'</b><span class="sub">You have '+fmt(gc)+' GC and '+souv[MT]+' '+SV[MT].n+'.</span></div><button class="pb wide" data-a="domerge">Merge · '+fmt(r.price)+' GC</button>'}
function mergerPage(){const list=ownedList(),back='<div class="acts">'+btn('tab:shop','← Back to Shop','alt')+'</div>';if(list.length<2)return sec('merge','Merger')+'<div class="empty">Own at least two characters to use the Merger.</div>'+back;
if(!list.includes(mgA))mgA=list[0];if(!list.includes(mgB)||mgB==mgA)mgB=list.find(i=>i!=mgA);
const opt=v=>list.map(i=>'<option value="'+i+'"'+(i==v?' selected':'')+'>'+esc(CH[i].n)+'</option>').join('');
return sec('merge','Merger')+'<p class="sm">Choose two characters, then pick which traits the fusion keeps. The price follows your choices. Merging again replaces the old fusion.</p><div class="rw2"><select id="mgA" class="in" onchange="mgPick()" aria-label="First character">'+opt(mgA)+'</select><b>+</b><select id="mgB" class="in" onchange="mgPick()" aria-label="Second character">'+opt(mgB)+'</select></div><div id="mgbody">'+mgBody()+'</div>'+back}
function mgPick(){mgA=+$('mgA').value;mgB=+$('mgB').value;if(mgA==mgB){mgB=ownedList().find(i=>i!=mgA);$('mgB').value=mgB}$('mgbody').innerHTML=mgBody()}
function mgTog(k,v){mgT[k]=v;$('mgbody').innerHTML=mgBody()}
function shop(){const price=c=>gc>=c?chip('Buy · '+fmt(c)+' GC','buy'):'<span class="chip" title="You need '+fmt(c-gc)+' more GC">🔒 '+fmt(c)+' GC</span>';
return {chars:sec('basket','Characters','Tap to Select')+'<div class="gd">'+CH.map((c,i)=>{const o=own.includes(i),on=sel==i;return '<button class="cd'+(on?' on':'')+(o?'':' locked')+'" data-a="buy:'+i+'"><i class="ico"><b class="orb" data-k="'+c.i+'"></b></i><span class="ti">'+esc(c.n)+'</span><span class="ds">'+esc(c.d)+'</span><span class="st">'+(o?(on?chip('Selected','gold'):chip('Owned','ok')):c.req?chip(lockMsg(c)):price(c.c))+'</span></button>'}).join('')+'</div>'
,skies:sec('palette','Backgrounds')+'<div class="gd">'+allBG().map((b,i)=>{const cu=i>=BG.length,o=cu||bgOwn.includes(i),on=bgSel==i;return '<button class="cd'+(on?' on':'')+(o?'':' locked')+'" data-a="bgbuy:'+i+'"><i class="ico"><span class="sw" style="'+bgSwatch(b)+'">'+(b.type=='photo'?(b.img=='kitchen'?'🍳':'🏙️'):'')+'</span></i><span class="ti">'+esc(b.n)+'</span><span class="st">'+(o?(on?chip('Selected','gold'):chip(cu?'Custom':'Owned','ok')):price(b.c))+'</span></button>'}).join('')+'</div><div class="rw2"><span class="grow">Make your own sky<span class="sub">Mix two or three colours into a gradient.</span></span>'+btn('tab:bgc','Open Creator')+'</div>'
,items:sec('lifesaver','Items')+'<div class="gd"><button class="cd" data-a="buylife"><i class="ico"><b class="orb" data-k="lifesaver"></b></i><span class="ti">Life Saver</span><span class="ds">Rescues you from one otherwise-fatal hit, then keeps you running.</span><span class="st">'+chip('Owned: '+lifeSavers)+' '+price(500)+'</span></button></div>'
,work:sec('anvil','Anvil','Max Level 5')+'<p class="sm">Spend GC, knives and panipuris to make a character permanently 3% faster per level.</p><div class="gd">'+CH.map((c,i)=>i).filter(i=>own.includes(i)).map(i=>{const c=CH[i],l=upgLv(i),mx=l>=5,cost=upgCost(i);return '<button class="cd" data-a="anvil:'+i+'"'+(mx?' disabled':'')+'><i class="ico"><b class="orb" data-k="'+c.i+'"></b></i><span class="ti">'+esc(c.n)+'</span>'+bar(l/5,mx?'done':'')+'<span class="ds">Level '+l+' of 5</span><span class="st">'+(mx?chip('Max Level','ok'):chip(fmt(cost.gc)+' GC · '+cost.kn+' 🔪'+(cost.pp?' · '+cost.pp+' 🥙':'')))+'</span></button>'}).join('')+'</div>'
+souvUI()+sec('merge','Merger')+'<div class="rw2"><span class="grow">'+(mg?esc(CH[mergedIdx].d):'Fuse two characters and choose which traits to keep.')+'</span>'+btn('tab:mrg','Open Merger')+'</div>'}}
let shopView='chars';
function shopPage(){const P=shop();return segBar(shopView,[['chars','Characters'],['skies','Skies'],['items','Items'],['work','Workshop']],'shv')+(shopView=='work'?'<p class="sm">Upgrade, trade and fuse: Anvil levels, souvenirs and the Merger.</p>':'')+P[shopView]}
const MODE_IC={st:'🛣️',fz:'⚡',ol:'❤️',al:'🥔',bo:'🌫️'};
function modes(){return sec('sliders','Modes','Combine Any')+'<p class="sm">Modes change your normal runs. Daily Tawa and challenges always use their own fixed rules.</p><div class="gd">'+MK.map(m=>'<button class="cd'+(mo[m[0]]?' on':'')+'" data-a="mode:'+m[0]+'" aria-pressed="'+!!mo[m[0]]+'"><i class="ico big">'+MODE_IC[m[0]]+'</i><span class="ti">'+m[1]+'</span><span class="ds">'+m[2]+'</span><span class="st">'+(mo[m[0]]?chip('On','gold'):chip('Off'))+'</span></button>').join('')+'</div><div class="acts">'+btn('tab:home','← Back to Play','alt')+(MK.some(m=>mo[m[0]])?btn('modeoff','Turn All Off','alt'):'')+'</div>'}
function qClaimable(){return QST.filter(q=>!TQ.includes(q.id)&&q.v()>=q.t).length}
function curEvent(){const day=Math.floor(Date.now()/864e5)%4;
if(day==0)return{id:'aloo',n:'Aloo Run',d:'Aloo Hunt mode is live — the Dosa spills and re-hunts his filling. Crush every aloo before he gets it back.'};
if(day==1)return{id:'chase',n:'Bonda Hunt',d:'Switch sides for this one: you play as the Dosa! Dodge the same hazards on the tawa while the Bonda flees ahead. It slips up sometimes — close the gap and pounce when it stumbles.'};
if(day==2)return{id:'bbq',n:'Barbeque Ruler',d:'Frenzy speed and One Life, combined — no second chances. Reach 600 m to earn the exclusive Grill Master Bonda.'};
return{id:'festive',n:'Festive Round',d:'Coins everywhere! Collect 150 total across Festive Round runs to earn the exclusive Party Bonda.'}}
function eventPage(){const e=curEvent(),ic={aloo:'🥔',chase:'🍳',bbq:'🔥',festive:'🎉'}[e.id];return sec('event','Today\'s Event','Ends in '+left((today()+1)*86400))+'<div class="rw2 col"><div class="hero-card"><span class="big">'+ic+'</span><span class="grow"><b>'+e.n+'</b><span class="sub">A new event every day.</span></span></div><p class="sm">'+e.d+'</p></div><button class="pb wide" data-a="playevent">Play '+e.n+'</button><div class="acts">'+btn('tab:home','← Back to Play','alt')+'</div>'}
const GUIDE_GOOD=[['🟡','Coins','Bank GC and grow your lead on the Dosa.'],['🔪','Knife','Safe to grab! Used for Anvil upgrades.'],['🥙','Panipuri','Used for Anvil upgrades.'],['🎁','Souvenir','Trade up, sell or use in the Merger.'],['🟢','Green Chutney','Speed boost for 7 seconds.'],['🍲','Sambhar','Blocks one hit, but hits and oil hurt more.'],['🍅','Tomato Chutney','Very fast, but it burns your lead. Risky!'],['🌀','Jalebi','Coin magnet for 8 seconds.'],['🥭','Mango Lassi','The Dosa falls far behind.'],['🟤','Gulab Jamun','Double coins for 10 seconds.']];
const GUIDE_BAD=[['🌶️','Chilli','Jump over it or switch lanes.'],['🍚','Idli','Hops into another lane. Watch where it lands!'],['🥥','Rolling Coconut','Rolls down the tawa. Jump!'],['🛢️','Vada Oil Slick','Slippery and slows you down. Step around it.']];
const TAWA_TIPS=[['Watch the Idli','It hops lanes before it reaches you.'],['Take the Close Call','Near misses earn coins and rebuild a little lead.'],['Use Jalebi','Its magnet pulls nearby coins to you.'],['Keep It Green','The Dosa Gap slowly refills while you run.'],['Grab the Knife','Gold bubble means safe; knives upgrade your gear.'],['Sip the Lassi','It pushes the Dosa back by 6.'],['Jump the Slick','A clean jump over the Vada avoids the spill.']];
let guideEv,guideView='start',guideSwipeStart=null;
const guideSeen=()=>{try{return localStorage.getItem('b3guide')=='1'}catch(e){return true}};
 $('pg').addEventListener('pointerdown',e=>{guideSwipeStart=tab=='guide'&&!e.target.closest('button')?{x:e.clientX,y:e.clientY}:null});
 $('pg').addEventListener('pointerup',e=>{const p=guideSwipeStart;guideSwipeStart=null;if(tab!='guide'||!p||e.target.closest('button'))return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy))return;const views=['start','grab','dodge'],i=views.indexOf(guideView),j=Math.max(0,Math.min(views.length-1,i+(dx<0?1:-1)));if(j!=i){guideView=views[j];menu()}});
 $('pg').addEventListener('pointercancel',()=>{guideSwipeStart=null});
function guidePage(first){const row=g=>'<div class="gi"><span class="gic">'+g[0]+'</span><span class="gbody"><b>'+g[1]+'</b><span class="sub">'+g[2]+'</span></span></div>',tip=TAWA_TIPS[today()%TAWA_TIPS.length],tabBtn=(k,label)=>'<button class="guide-tab'+(guideView==k?' on':'')+'" data-a="guideview:'+k+'" aria-pressed="'+(guideView==k)+'">'+label+'</button>';
const quick='<div class="guide-lead"><b>Outrun the Masala Dosa.</b><span>Collect snacks. Dodge hazards. Keep your lead.</span></div>'
+'<div class="guide-tip"><b>✨ Tawa Tip</b><span>'+tip[0]+': '+tip[1]+'</span></div>'
+'<div class="guide-controls"><div><b>↔</b><span><strong>CHANGE LANES</strong><small>Swipe sideways or press ← → / A D</small></span></div><div><b>↑</b><span><strong>JUMP</strong><small>Swipe up, tap, or press ↑ / Space</small></span></div></div>'
+'<div class="gap-guide"><div class="row"><b>DOSA GAP</b><span class="sub">Hits drain your lead.</span></div><div class="gap-track"><i></i></div><div class="gap-labels"><span>🔴 Caught · &lt;3</span><span>🟠 Close · 3–11</span><span>🟢 Safe · 12+</span></div></div>';
const nextView=guideView=='start'?'grab':'dodge',list=items=>'<div class="glist">'+items.map(row).join('')+'</div>',content=guideView=='grab'?'<div class="gcol good"><h3>✅ Grab These<small>Green ring</small></h3>'+list(GUIDE_GOOD)+'</div>':guideView=='dodge'?'<div class="gcol bad"><h3>⛔ Dodge These<small>Red ring</small></h3>'+list(GUIDE_BAD)+'</div>':quick;
return sec('❓','How to Play')+'<div class="guide-tabs" role="group" aria-label="Guide sections">'+tabBtn('start','Quick Start')+tabBtn('grab','Grab')+tabBtn('dodge','Dodge')+'</div><div class="guide-content">'+content+'</div>'
+'<div class="guide-action">'+(guideView!='dodge'?'<button class="pb wide" data-a="guideview:'+nextView+'">Next: '+(nextView=='grab'?'Grab':'Dodge')+' →</button>':first?'<button class="pb wide" data-a="guidego">Got It, Let\'s Run!</button>':btn('tab:home','← Back to Home','alt'))+'</div>'}
// Season track: a free 28-day reward ladder.
const SEASON_DAYS=28,SEASON_TIER=150,SEASON_R=[{gc:50},{kn:2},{gc:100},{sv:1},{gc:150},{pp:2},{gc:200},{sv:2},{gc:300},{sv:3}];
function seasonNow(){const id=Math.floor((today()-DAY0)/SEASON_DAYS);if(ssn.id!==id)ssn={id,xp:0,cl:[]};return ssn}
function seasonClaimable(){const s=seasonNow();return SEASON_R.filter((r,i)=>s.xp>=(i+1)*SEASON_TIER&&!s.cl.includes(i)).length}
const rewardText=r=>r.gc?'+'+r.gc+' GC':r.kn?'+'+r.kn+' 🔪':r.pp?'+'+r.pp+' 🥙':'+1 '+SV[r.sv].e;
function seasonHtml(){const s=seasonNow(),max=SEASON_R.length*SEASON_TIER,lv=Math.min(SEASON_R.length,Math.floor(s.xp/SEASON_TIER));
return sec('🎟️','Season '+(s.id+1),'Ends in '+left((DAY0+(s.id+1)*SEASON_DAYS)*86400))+'<div class="rw2 col"><div class="row"><b>Tier '+lv+' of '+SEASON_R.length+'</b><span class="sm val">'+fmt(Math.min(s.xp,max))+' / '+fmt(max)+' XP</span></div>'+bar(s.xp/max,'vio')+'<span class="sub">Every 10 m you run earns 1 XP. Claim each tier as you reach it.</span></div>'
+'<div class="stk">'+SEASON_R.map((r,i)=>{const ok=s.xp>=(i+1)*SEASON_TIER,got=s.cl.includes(i);return '<button class="stt'+(got?' got':ok?' ok':'')+'" data-a="sclaim:'+i+'"'+(ok&&!got?'':' disabled')+' aria-label="Tier '+(i+1)+': '+rewardText(r)+(got?', claimed':ok?', ready to claim':'')+'"><small>'+(got?'✓':'Tier '+(i+1))+'</small>'+rewardText(r)+'</button>'}).join('')+'</div>'}
function quests(){return seasonHtml()+sec('target','Quests')+QST.map(q=>{const claimed=TQ.includes(q.id),done=q.v()>=q.t,val=Math.min(q.v(),q.t),p=Math.min(1,q.v()/q.t);
const ci=CH.findIndex(c=>c.req==q.id),rwd=ci>=0?'🔓 '+CH[ci].n:'+'+q.r+' GC';
return '<div class="rw2 col"><div class="row"><b>'+(claimed?'✓ ':'')+q.n+'</b>'+(claimed?chip('Claimed','ok'):done?btn('claim:'+q.id,'Claim '+rwd,'ok'):chip(rwd))+'</div><span class="sub">'+q.d+'</span>'+bar(p,claimed?'done':done?'ready':'')+'<span class="sub r val">'+(claimed?rwd:fmt(val)+' / '+fmt(q.t)+q.u)+'</span></div>'}).join('')}
function menu(){$('pg').scrollTop=0;$('pg').className=tab=='home'?'homepg':'';const pill=(k,v,l,t)=>'<div class="pl" title="'+t+'"><b class="orb" data-k="'+k+'"></b><span>'+v+'<small>'+l+'</small></span></div>';
const who=online()?esc(acct.user.username):'Guest',sub=online()&&prof?DIV_IC[prof.division]+' '+prof.name:(ACCT_API?'Tap to Sign In':'Solo Player');
 $('top').innerHTML='<button class="av'+(tab=='me'?' on':'')+'" data-a="tab:me"><b class="orb" data-k="'+CH[sel].i+'"></b><span>'+who+'<small>'+sub+'</small></span></button>'+pill('coin',fmt(gc),'GC','GC: coins you have banked')+pill('knife',knives,'Knives','Knives: used for Anvil upgrades')+pill('panipuri',panipuris,'Puris','Panipuris: used for Anvil upgrades')+'<button class="pl gear'+(MUTE?' muted':'')+'" data-a="mus" aria-label="'+(MUTE?'Turn Sound On':'Turn Sound Off')+'"><svg class="sound-icon" viewBox="0 0 24 24" aria-hidden="true"><path class="speaker-body" d="M3 9v6h4l5 4V5L7 9H3z"/>'+(MUTE?'<path class="speaker-wave" d="m16 9 5 6m0-6-5 6"/>':'<path class="speaker-wave" d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>')+'</svg></button>';
const openCh=((NET.chs||{}).challenges||[]).filter(c=>c.my_best==null).length;
<<<<<<< HEAD
const NAV=[['shop','basket','Shop','#ff6f61',['bgc','mrg']],['qs','target','Quests','#8a4fd6',[]],['home',CH[sel].i,'Home','#ff9f1c',['ev','md','guide','routes']],['lg','trophy','League','#e8a021',[]],['fr','people','Friends','#3567d8',['cd']]];
$('nav').innerHTML=NAV.map(n=>{const bd=n[0]=='qs'?qClaimable()+seasonClaimable():n[0]=='fr'?openCh:0,on=tab==n[0]||n[4].includes(tab);return '<button class="'+(n[0]=='home'?'play':'')+(on?' on':'')+'" style="--tc:'+n[3]+'" data-a="tab:'+n[0]+'"'+(on?' aria-current="page"':'')+'><i><b class="orb" data-k="'+n[1]+'"></b>'+(bd>0?'<b class="bdg">'+bd+'</b>':'')+'</i><span>'+n[2]+'</span></button>'}).join('');
const el=$('pg');if(tab=='home')el.innerHTML=home();else if(tab=='routes')el.innerHTML=routesPage();else if(tab=='shop')el.innerHTML=shopPage();else if(tab=='md')el.innerHTML=modes();else if(tab=='qs')el.innerHTML=quests();else if(tab=='ev')el.innerHTML=eventPage();else if(tab=='bgc')el.innerHTML=bgCreator();else if(tab=='mrg')el.innerHTML=mergerPage();else if(tab=='guide')el.innerHTML=guidePage(!guideSeen());else if(tab=='me')mePage();else if(tab=='lg')leaguePage();else if(tab=='cd')challengePage();else socialPage()}
const saved=()=>{try{sv()}catch(e){}};
$('ov').onclick=async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const i0=b.dataset.a.indexOf(':'),a=i0<0?b.dataset.a:b.dataset.a.slice(0,i0),v=i0<0?undefined:b.dataset.a.slice(i0+1);
if(a=='tab'){if(v=='guide')guideView='start';tab=v;menu()}else if(a=='guideview'){guideView=v;menu()}else if(a=='play')start();
else if(a=='delhi')start('delhi');
else if(a=='route')start('route:'+v);
=======
const NAV=[['shop','basket','Shop','#ff6f61',['bgc','mrg']],['qs','target','Quests','#8a4fd6',[]],['home',CH[sel].i,'Home','#ff9f1c',['ev','md','guide']],['lg','trophy','League','#e8a021',[]],['fr','people','Friends','#3567d8',['cd']]];
$('nav').innerHTML=NAV.map(n=>{const bd=n[0]=='qs'?qClaimable()+seasonClaimable():n[0]=='fr'?openCh:0,on=tab==n[0]||n[4].includes(tab);return '<button class="'+(n[0]=='home'?'play':'')+(on?' on':'')+'" style="--tc:'+n[3]+'" data-a="tab:'+n[0]+'"'+(on?' aria-current="page"':'')+'><i><b class="orb" data-k="'+n[1]+'"></b>'+(bd>0?'<b class="bdg">'+bd+'</b>':'')+'</i><span>'+n[2]+'</span></button>'}).join('');
const el=$('pg');if(tab=='home')el.innerHTML=home();else if(tab=='shop')el.innerHTML=shopPage();else if(tab=='md')el.innerHTML=modes();else if(tab=='qs')el.innerHTML=quests();else if(tab=='ev')el.innerHTML=eventPage();else if(tab=='bgc')el.innerHTML=bgCreator();else if(tab=='mrg')el.innerHTML=mergerPage();else if(tab=='guide')el.innerHTML=guidePage(!guideSeen());else if(tab=='me')mePage();else if(tab=='lg')leaguePage();else if(tab=='cd')challengePage();else socialPage()}
const saved=()=>{try{sv()}catch(e){}};
$('ov').onclick=async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const i0=b.dataset.a.indexOf(':'),a=i0<0?b.dataset.a:b.dataset.a.slice(0,i0),v=i0<0?undefined:b.dataset.a.slice(i0+1);
if(a=='tab'){if(v=='guide')guideView='start';tab=v;menu()}else if(a=='guideview'){guideView=v;menu()}else if(a=='play')start();
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
else if(a=='shv'){shopView=v;menu()}
else if(a=='mus'){MUTE=!MUTE;if(MG)MG.gain.value=MUTE?0:.7;menu()}
else if(a=='mode'){mo[v]^=1;menu()}
else if(a=='modeoff'){MK.forEach(m=>mo[m[0]]=0);menu()}
else if(a=='guidego'){try{localStorage.setItem('b3guide','1')}catch(e){}start(guideEv)}
else if(a=='theme'){try{if(v=='auto')localStorage.removeItem('b3theme');else localStorage.setItem('b3theme',v)}catch(e){}applyTheme();menu()}
else if(a=='buylife'){if(gc<500)return msg('Need '+(500-gc)+' more GC');gc-=500;lifeSavers++;msg('🛟 Life Saver bought!');menu();saved()}
else if(a=='claim'){const q=QST.find(x=>x.id==v);if(q&&!TQ.includes(v)&&q.v()>=q.t){TQ.push(v);gc+=q.r;const ci=CH.findIndex(c=>c.req==v);if(ci>=0&&!own.includes(ci))own.push(ci);msg(ci>=0?'🔓 '+CH[ci].n+' unlocked!':'+'+q.r+' GC claimed!');menu();saved()}}
else if(a=='sclaim'){const i=+v,s=seasonNow(),r=SEASON_R[i];if(!r||s.cl.includes(i)||s.xp<(i+1)*SEASON_TIER)return;s.cl.push(i);if(r.gc)gc+=r.gc;if(r.kn)knives+=r.kn;if(r.pp)panipuris+=r.pp;if(r.sv!==undefined)souv[r.sv]++;msg('🎟️ '+rewardText(r));menu();saved()}
else if(a=='install'){tryInstall()}
else if(a=='bkshow'){const ta=$('bkta');if(ta){ta.value=saveCode();ta.focus();ta.select();try{navigator.clipboard&&navigator.clipboard.writeText(ta.value)}catch(e){}msg('Save code ready - keep it somewhere safe')}}
else if(a=='bkrestore'){const ta=$('bkta');if(ta&&loadCode(ta.value)){saved();msg('✅ Save restored');menu()}else msg('That save code is not valid')}
else if(a=='dismissib'){try{localStorage.setItem('b3nid','1')}catch(e){}menu()}
else if(a=='playevent'){start(curEvent().id)}
else if(a=='buy'){const i=+v,c=CH[i];if(!own.includes(i)){if(c.req)return msg('Unlock this one through its quest or secret first');if(gc<c.c)return msg('Need '+(c.c-gc)+' more GC');gc-=c.c;own.push(i)}sel=i;saved();menu()}
else if(a=='bgbuy'){const i=+v;if(i<BG.length){const b=BG[i];if(!bgOwn.includes(i)){if(gc<b.c)return msg('Need '+(b.c-gc)+' more GC');gc-=b.c;bgOwn.push(i)}}bgSel=i;msg('Background set!');menu();saved()}
else if(a=='savegrad'){if(customBG.length>=8)return msg('Max 8 custom backgrounds - delete one first');const hx=x=>parseInt(x.slice(1),16),A=hx($('bgA').value),B=hx($('bgB').value),C=hx($('bgC').value),stops=$('bgM').checked?[A,C,B]:[A,B],nmv=($('bgN').value||'').trim().slice(0,14)||('Custom '+(customBG.length+1));customBG.push({n:nmv,type:'gradient',stops,fn:22,ff:100});bgSel=BG.length+customBG.length-1;msg('🎨 Background saved and selected!');menu();saved()}
else if(a=='delgrad'){const i=+v;if(!customBG[i])return;customBG.splice(i,1);const cur=BG.length+i;if(bgSel==cur)bgSel=0;else if(bgSel>cur)bgSel--;menu();saved()}
else if(a=='svbuy'){const i=+v,x=SV[i];if(!x||!x.p)return;if(gc<x.p)return msg('Need '+(x.p-gc)+' more GC');gc-=x.p;souv[i]++;msg('🎁 '+x.e+' '+x.n+' bought');menu();saved()}
else if(a=='svup'){const i=+v;if(souv[i]<3)return msg('Need 3 '+SV[i].n);souv[i]-=3;souv[i+1]++;msg('✨ '+SV[i+1].e+' '+SV[i+1].n+' crafted!');menu();saved()}
else if(a=='svsell'){const i=+v,x=SV[i];if(!x||!x.sell||souv[i]<1)return;souv[i]--;gc+=x.sell;msg('💰 +'+x.sell+' GC');menu();saved()}
else if(a=='domerge'){const rs=mgCompute();if(!rs)return msg('Pick two different characters');if(gc<rs.price)return msg('Need '+(rs.price-gc)+' more GC');if(souv[MT]<1)return msg('Need a '+SV[MT].n+' ('+SV[MT].t+' souvenir)');gc-=rs.price;souv[MT]--;mg={ka:rs.a.i,kb:rs.b.i,ia:mgA,ib:mgB,m:rs.m,imm:rs.imm,lvl:rs.keepLv,d:'Fusion of '+rs.a.n+' + '+rs.b.n+(rs.imm.length?' - immune to '+rs.imm.map(x=>x=='low'?'chillies':'ghee').join(' and '):'')};upg[mergedIdx]=rs.keepLv;applyMg();if(!own.includes(mergedIdx))own.push(mergedIdx);sel=mergedIdx;msg('🔀 Merged Bonda created!');tab='shop';menu();saved()}
else if(a=='anvil'){const i=+v,l=upgLv(i);if(l>=5)return msg('Already max level');const c=upgCost(i);if(gc<c.gc)return msg('Need '+(c.gc-gc)+' more GC');if(knives<c.kn)return msg('Need '+(c.kn-knives)+' more knives');if(panipuris<c.pp)return msg('Need '+(c.pp-panipuris)+' more panipuris');gc-=c.gc;knives-=c.kn;panipuris-=c.pp;upg[i]=l+1;msg('⚒️ Upgraded to level '+(l+1)+'!');menu();saved()}
else if(a=='secrettap'){const now=performance.now();secretTaps=secretTaps.filter(x=>now-x<2500);secretTaps.push(now);if(secretTaps.length>=7){secretTaps=[];if(!secretUnlocked){secretUnlocked=true;const ci=CH.findIndex(c=>c.req=='secret');if(ci>=0&&!own.includes(ci))own.push(ci);msg('✨ You found a secret! Mystery Bonda unlocked!');menu();saved()}}}
else if(a=='spin'){if(spinLeft()>0)return;const g=[10,15,20,30,50,100][Math.random()*6|0];gc+=g;try{localStorage.setItem('b3sp',Date.now())}catch(e){}saved();msg('+'+g+' GC!');menu()}
else await socialAct(a,v)};
function vada(){if(document.querySelectorAll('.vt').length>22)return;const d=document.createElement('div');d.className='vt';d.textContent='Vada!';d.style.left=Math.random()*80+'vw';d.style.top=Math.random()*82+'vh';d.style.fontSize=(18+Math.random()*34)+'px';d.style.rotate=(Math.random()*40-20)+'deg';document.body.appendChild(d);setTimeout(()=>d.remove(),1100);beep(600+Math.random()*300,.05,'triangle',.02)}
<<<<<<< HEAD
function initRows(){if(DELHI){rows.forEach((r,i)=>{r.pilotDistance=80+i*PILOT_SP;r.prev=(dist-r.pilotDistance+dg)/D;gen(r,false);r.items.forEach(it=>it.m.position.x=it.x)});return}rows.forEach(r=>{r.g.children[0].visible=true;r.prev=nrm(r.a-phi);gen(r,Math.abs(r.prev)<.7)})}initRows();
=======
function initRows(){rows.forEach(r=>{r.prev=nrm(r.a-phi);gen(r,Math.abs(r.prev)<.7)})}initRows();
>>>>>>> b7d4189097bffb47ee3da33a3e5707bb46e13d53
