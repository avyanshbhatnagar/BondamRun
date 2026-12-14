(function(root){
  'use strict';
  function speed(distance,multiplier,limit){
    const progress=Math.min(1,Math.max(0,distance)/80);
    return Math.min((17+28*progress)*multiplier,limit);
  }
  function sceneryClear(points,x,z,radius,roadHalfWidth){
    const minDistance=radius+roadHalfWidth;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],dx=b.x-a.x,dz=b.z-a.z,length=dx*dx+dz*dz;
      const t=length?Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/length)):0;
      if(Math.hypot(x-(a.x+t*dx),z-(a.z+t*dz))<minDistance)return false;
    }
    return true;
  }
  function maneuverText(maneuver){
    const type=maneuver.type||'',modifier=maneuver.modifier||'';
    if(type.includes('roundabout')||type.includes('rotary'))return 'Roundabout';
    if(modifier==='uturn')return 'U-turn';
    if(modifier.includes('left'))return modifier.includes('slight')?'Slight left':modifier.includes('sharp')?'Sharp left':'Left turn';
    if(modifier.includes('right'))return modifier.includes('slight')?'Slight right':modifier.includes('sharp')?'Sharp right':'Right turn';
    return 'Continue';
  }
  function height(x,z,theme){
    if(theme!=='mountain'&&theme!=='volcano')return 0;
    return 3.5*Math.sin(x/150)+1.5*Math.sin(z/100);
  }
  function spiceLevel(distance){
    return distance<=3000?1:distance<=6000?2:3;
  }
  function finishReward(distance){
    return spiceLevel(distance)*50;
  }
  function projectRoute(route,width,height,padding){
    const points=route.data.coordinates.map(p=>route.local(p[0],p[1]));
    const xs=points.map(p=>p.x),zs=points.map(p=>p.z),minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
    const scale=Math.min((width-2*padding)/(maxX-minX||1),(height-2*padding)/(maxZ-minZ||1));
    const project=p=>({x:width/2+(p.x-(minX+maxX)/2)*scale,y:height/2+(p.z-(minZ+maxZ)/2)*scale});
    return {points,project};
  }
  class Run{
    constructor(length){this.length=length;this.reset()}
    reset(){this.distance=0;this.state='ready';this.rewarded=false;this.completed=false}
    start(){if(this.state==='ready'){this.state='running';return true}return false}
    advance(meters){
      if(this.state!=='running')return false;
      this.distance=Math.min(this.length,this.distance+Math.max(0,meters));
      if(this.distance>=this.length){this.state='finished';this.completed=true;return true}
      return false;
    }
    pause(){if(this.state==='running'){this.state='paused';return true}return false}
    resume(){if(this.state==='paused'){this.state='running';return true}return false}
    quit(){if(this.state==='running'||this.state==='paused'){this.state='quit';return true}return false}
    finish(){if(this.state!=='running'&&this.state!=='paused')return false;this.state='finished';return true}
    retry(){this.reset();return this.start()}
    awardOnce(){if(this.state!=='finished'||!this.completed||this.rewarded)return false;this.rewarded=true;return true}
  }
  root.DelhiPilot={Run,speed,sceneryClear,maneuverText,height,spiceLevel,finishReward,projectRoute};
  if(typeof module!=='undefined'&&module.exports)module.exports={Run,speed,sceneryClear,maneuverText,height,spiceLevel,finishReward,projectRoute};
})(typeof globalThis!=='undefined'?globalThis:this);
