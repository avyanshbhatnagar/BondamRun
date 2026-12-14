'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const route=require('../js/delhi-route.js');
const additionalRoutes=require('../js/route-catalog-data.js');
const {Run,speed,sceneryClear,maneuverText,height,spiceLevel,finishReward,projectRoute}=require('../js/delhi-pilot.js');

test('spice levels classify route distances at the displayed boundaries',()=>{
  assert.equal(spiceLevel(3000),1);
  assert.equal(spiceLevel(3001),2);
  assert.equal(spiceLevel(6000),2);
  assert.equal(spiceLevel(6001),3);
});

test('first-finish rewards increase with the distance-based spice level',()=>{
  assert.equal(finishReward(3000),50);
  assert.equal(finishReward(3001),100);
  assert.equal(finishReward(6000),100);
  assert.equal(finishReward(6001),150);
});

test('route previews and minimaps use the same north-up projected geometry',()=>{
  for(const data of [route.data,...additionalRoutes]){
    const sampled=route.create(data),map=projectRoute(sampled,120,78,8);
    assert.equal(map.points.length,data.coordinates.length,data.id);
    for(const point of map.points){
      const p=map.project(point);
      assert.ok(p.x>=7.999&&p.x<=112.001&&p.y>=7.999&&p.y<=70.001,data.id);
    }
    const start=map.project(map.points[0]),finish=map.project(map.points.at(-1));
    assert.ok(Number.isFinite(start.x)&&Number.isFinite(finish.y),data.id);
  }
  const line=route.create({start:[0,0],distance:100,coordinates:[[0,0],[0,.001]]});
  const map=projectRoute(line,120,78,8);
  assert.ok(map.project(map.points[1]).y<map.project(map.points[0]).y);
});

test('route sampler supports an independent route without changing Delhi',()=>{
  const other=route.create({start:[1,1],finish:[1.01,1],distance:1112,coordinates:[[1,1],[1.01,1]]});
  assert.deepEqual([other.sample(1112).lon,other.sample(1112).lat],[1.01,1]);
  assert.deepEqual([route.sample(0).lon,route.sample(0).lat],route.data.start);
  assert.equal(route.data.distance,6755.9);
  assert.equal(other.distanceAt(1),1112);
});

test('mountain and volcano courses have fictional hills while city courses stay level',()=>{
  assert.equal(height(0,0,'mountain'),0);
  assert.ok(height(200,0,'mountain')>0);
  assert.ok(height(-200,0,'mountain')<0);
  assert.equal(height(200,0,'volcano'),height(200,0,'mountain'));
  assert.equal(height(200,0,'city'),0);
});

test('nine additional bundled routes have usable geometry and match their mapped lengths',()=>{
  assert.equal(additionalRoutes.length,9);
  assert.equal(new Set(additionalRoutes.map(r=>r.id)).size,9);
  assert.ok(additionalRoutes.find(r=>r.id==='city-5k').distance>=4500);
  assert.ok(additionalRoutes.find(r=>r.id==='woods-10k').distance>=9700);
  for(const data of additionalRoutes){
    assert.ok(data.distance>=2000&&data.distance<=10000,data.id);
    assert.ok(data.coordinates.length>=2&&data.coordinates.every(c=>c.length===2&&c.every(Number.isFinite)),data.id);
    assert.deepEqual(data.coordinates[0],data.start,data.id);
    assert.deepEqual(data.coordinates.at(-1),data.finish,data.id);
    assert.ok(Math.abs(data.steps.reduce((sum,s)=>sum+s.distance,0)-data.distance)<2,data.id);
    assert.match(data.source.attribution,/OpenStreetMap/);
    const path=route.create(data);
    assert.ok(Math.abs(path.geometryLength-data.distance)<Math.max(30,data.distance*.02),data.id);
    assert.ok(Number.isFinite(path.sample(data.distance/2).bearing),data.id);
  }
});

test('route directions distinguish right turns and roundabouts',()=>{
  assert.equal(maneuverText({type:'turn',modifier:'right'}),'Right turn');
  assert.equal(maneuverText({type:'fork',modifier:'slight right'}),'Slight right');
  assert.equal(maneuverText({type:'turn',modifier:'sharp left'}),'Sharp left');
  assert.equal(maneuverText({type:'exit roundabout',modifier:'left'}),'Roundabout');
  assert.equal(maneuverText({type:'continue'}),'Continue');
});

test('roadside scenery clears every road segment, including bends and return legs',()=>{
  const road=[{x:0,z:0},{x:0,z:100},{x:10,z:100},{x:10,z:0}];
  assert.equal(sceneryClear(road,-12,50,5,5),true);
  assert.equal(sceneryClear(road,5,50,1,5),false);
  assert.equal(sceneryClear(road,-8,50,4,5),false);
  assert.equal(sceneryClear(road,-5,105,3,5),false);
});

test('accelerates over the first 80 metres while respecting character and turn limits',()=>{
  const start=speed(0,1,45),half=speed(40,1,45),almost=speed(79,1,45),full=speed(80,1,45);
  assert.ok(start<half&&half<almost&&almost<full);
  assert.equal(full,45);
  assert.equal(speed(200,1,45),full);
  assert.equal(speed(80,0.75,45),33.75);
  assert.equal(speed(80,1,24),24);
});

test('captures the finite OSRM route, exact endpoints, length and streets',()=>{
  assert.equal(route.data.distance,6755.9);
  assert.deepEqual(route.data.start,[77.227663,28.612962]);
  assert.deepEqual(route.data.finish,[77.238301,28.655243]);
  assert.equal(route.data.coordinates.length,154);
  assert.ok(Math.abs(route.geometryLength-route.data.distance)<20);
  assert.deepEqual(route.data.steps.map(s=>s.name).filter(Boolean),[
    'Tilak Marg','Bahadur Shah Zafar Marg','Netaji Subhash Marg','Netaji Subhash Marg'
  ]);
  assert.ok(route.data.steps.some(s=>s.maneuver.modifier==='uturn'));
  assert.ok(route.data.steps.some(s=>s.maneuver.modifier==='left'));
  assert.match(route.data.source.attribution,/ODbL 1\.0/);
});

test('path sampling clamps to finite ends and follows real bends and bearings',()=>{
  const start=route.sample(0),early=route.sample(100),turn=route.sample(2300),returnLeg=route.sample(6200),end=route.sample(route.data.distance+100);
  assert.deepEqual([start.lon,start.lat],route.data.start);
  assert.deepEqual([end.lon,end.lat],route.data.coordinates.at(-1));
  assert.ok(early.bearing>0&&early.bearing<120);
  assert.ok(Math.abs(turn.bearing-early.bearing)>20);
  assert.ok(Math.abs(returnLeg.bearing-turn.bearing)>80,'the approach includes the U-turn');
  assert.ok(Math.abs(route.sample(800).lon-route.sample(1800).lon)>0.005);
  assert.ok(Number.isFinite(route.local(turn.lon,turn.lat).x));
});

test('finish and completion reward occur once, failures retry, and pause/quit work',()=>{
  const run=new Run(route.data.distance);
  assert.equal(run.start(),true);
  assert.equal(run.advance(1000),false);
  assert.equal(run.pause(),true);
  assert.equal(run.advance(100),false);
  assert.equal(run.resume(),true);
  assert.equal(run.advance(10000),true);
  assert.equal(run.distance,route.data.distance);
  assert.equal(run.advance(1),false);
  assert.equal(run.awardOnce(),true);
  assert.equal(run.awardOnce(),false);
  assert.equal(run.retry(),true);
  assert.equal(run.distance,0);
  assert.equal(run.finish(),true);
  assert.equal(run.awardOnce(),false,'a failed run cannot earn the finish reward');
  assert.equal(run.retry(),true);
  assert.equal(run.quit(),true);
  assert.equal(run.advance(99),false);
});

test('pilot UI is opt-in and attribution is local; pilot branch skips online/accounting hooks',()=>{
  const html=fs.readFileSync(require.resolve('../index.html'),'utf8');
  const game=fs.readFileSync(require.resolve('../js/game.js'),'utf8');
  const ui=fs.readFileSync(require.resolve('../js/ui.js'),'utf8');
  const routeSource=fs.readFileSync(require.resolve('../js/delhi-route.js'),'utf8');
  assert.match(ui,/data-a="delhi"/);
  assert.match(html,/js\/delhi-route\.js/);
  assert.match(html,/openstreetmap\.org\/copyright/);
  assert.match(routeSource,/opendatacommons\.org\/licenses\/odbl\/1-0/);
  assert.match(routeSource,/routing\.openstreetmap\.de\/about\.html/);
  assert.match(game,/runKind=DELHI\|\|CHASE\?null/);
  assert.match(game,/if\(!DELHI\)netRunStart/);
  assert.match(game,/function bankRun\(\)\{if\(DELHI\)return/);
  assert.match(game,/if\(DELHI\)return finishDelhi\(false\)/);
  const finish=game.slice(game.indexOf('function finishDelhi('),game.indexOf('function buildGhosts('));
  assert.doesNotMatch(finish,/recordRun|netRunStart|netRunFinish|api\(/,'pilot finish has no online or normal-run accounting calls');
  assert.doesNotMatch(routeSource,/fetch\s*\(/,'runtime course data is bundled locally; only the source URL is metadata');
  assert.doesNotMatch(route.data.source.url,/google/i);
});
