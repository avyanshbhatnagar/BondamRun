(function(root){
  'use strict';
  const data={
    source:{
      url:'https://router.project-osrm.org/route/v1/driving/77.2295,28.6129;77.2410,28.6562?steps=true&geometries=geojson&overview=full',
      retrieved:'2026-12-14',
      osm:'https://www.openstreetmap.org/copyright',
      osmLicense:'https://opendatacommons.org/licenses/odbl/1-0/',
      osrm:'https://routing.openstreetmap.de/about.html',
      osrmLicense:'https://github.com/Project-OSRM/osrm-backend/blob/master/LICENSE.TXT',
      attribution:'© OpenStreetMap contributors · ODbL 1.0 · route calculated by OSRM.'
    },
    start:[77.227663,28.612962],
    finish:[77.238301,28.655243],
    distance:6755.9,
    license:'ODbL 1.0',
    coordinates:[
      [77.227663,28.612962],[77.227666,28.613021],[77.227681,28.613224],[77.227755,28.614064],[77.227912,28.614568],[77.228068,28.614785],[77.228379,28.614975],[77.229097,28.615304],[77.229538,28.615507],[77.229595,28.615533],[77.229658,28.61556],[77.229906,28.61567],[77.230782,28.616063],[77.231103,28.61616],[77.231264,28.616181],[77.231508,28.616174],[77.231771,28.616096],[77.232007,28.615946],[77.232628,28.61555],[77.232715,28.615542],[77.232839,28.61553],[77.233052,28.61556],[77.233162,28.61562],[77.234094,28.616902],[77.235234,28.618471],[77.236408,28.620085],[77.236642,28.620407],[77.236822,28.620655],[77.236911,28.620778],[77.23698,28.620871],[77.237089,28.621018],[77.237324,28.621323],[77.237612,28.621661],[77.237942,28.622102],[77.238185,28.622427],[77.238524,28.622881],[77.238611,28.622996],[77.239144,28.623709],[77.239253,28.623855],[77.239979,28.624826],[77.239995,28.624852],[77.240102,28.624991],[77.240165,28.625073],[77.240273,28.625237],[77.24034,28.625339],[77.240428,28.625487],[77.240487,28.625594],[77.240616,28.62577],[77.24099,28.626281],[77.241119,28.626482],[77.24117,28.62658],[77.241261,28.626775],[77.2413,28.627003],[77.24129,28.627461],[77.241288,28.627535],[77.241284,28.627619],[77.241276,28.627769],[77.241255,28.628019],[77.241244,28.628201],[77.241224,28.628738],[77.241178,28.629304],[77.241084,28.630331],[77.241057,28.630619],[77.241034,28.63082],[77.240951,28.631576],[77.240893,28.632306],[77.240891,28.632329],[77.240836,28.632939],[77.240823,28.633445],[77.240818,28.633969],[77.240826,28.634554],[77.240823,28.634634],[77.240816,28.635002],[77.240813,28.635129],[77.240823,28.635853],[77.240871,28.636495],[77.240933,28.63697],[77.240944,28.637216],[77.240986,28.637624],[77.241019,28.637957],[77.241042,28.638521],[77.241056,28.63895],[77.241057,28.63912],[77.241016,28.639363],[77.240829,28.639898],[77.240779,28.640047],[77.240719,28.640231],[77.240649,28.640379],[77.240548,28.640667],[77.240513,28.640743],[77.240422,28.641006],[77.240416,28.641068],[77.240421,28.641153],[77.240444,28.641255],[77.240484,28.641454],[77.24049,28.641536],[77.240321,28.644238],[77.240274,28.644948],[77.240193,28.646392],[77.240154,28.646991],[77.240072,28.648151],[77.240017,28.648325],[77.239844,28.648586],[77.239729,28.648743],[77.239053,28.649715],[77.238955,28.649827],[77.238074,28.65097],[77.237648,28.651525],[77.237606,28.651597],[77.237526,28.651705],[77.237288,28.652024],[77.236719,28.65286],[77.236462,28.653293],[77.236429,28.653692],[77.236461,28.654573],[77.236469,28.654642],[77.236726,28.655945],[77.236738,28.65605],[77.236855,28.656955],[77.236885,28.657359],[77.236898,28.657534],[77.236915,28.657874],[77.236902,28.658382],[77.236857,28.658583],[77.236823,28.658733],[77.236794,28.658798],[77.236674,28.659065],[77.236608,28.659205],[77.23645,28.659538],[77.236215,28.659805],[77.236174,28.659899],[77.236114,28.660039],[77.23607,28.660138],[77.236249,28.66013],[77.236297,28.66003],[77.236335,28.659953],[77.236574,28.65946],[77.236749,28.659099],[77.23684,28.65887],[77.236894,28.658672],[77.236941,28.658404],[77.236955,28.657877],[77.236953,28.6578],[77.236922,28.657255],[77.236892,28.656724],[77.23685,28.65598],[77.236933,28.655975],[77.237418,28.655947],[77.237825,28.655923],[77.237798,28.655658],[77.237943,28.655484],[77.23808,28.655395],[77.23823,28.655317],[77.238295,28.65525]
    ],
    steps:[
      {name:'',distance:713.5,duration:66.1,maneuver:{type:'depart',modifier:'right',bearing_before:0,bearing_after:3,location:[77.227663,28.612962]}},
      {name:'Tilak Marg',distance:1372.1,duration:93.8,maneuver:{type:'exit roundabout',modifier:'slight left',bearing_before:125,bearing_after:97,exit:4,location:[77.232628,28.61555]}},
      {name:'Bahadur Shah Zafar Marg',distance:1629.2,duration:110.7,maneuver:{type:'new name',modifier:'straight',bearing_before:26,bearing_after:32,location:[77.240487,28.625594]}},
      {name:'Netaji Subhash Marg',distance:2345.8,duration:188.1,maneuver:{type:'new name',modifier:'straight',bearing_before:343,bearing_after:343,location:[77.240779,28.640047]}},
      {name:'Netaji Subhash Marg',distance:502,duration:45.5,maneuver:{type:'continue',modifier:'uturn',bearing_before:338,bearing_after:337,location:[77.236114,28.660039]}},
      {name:'',distance:193.3,duration:69.6,maneuver:{type:'turn',modifier:'left',bearing_before:182,bearing_after:94,location:[77.23685,28.65598]}},
      {name:'',distance:0,duration:0,maneuver:{type:'arrive',modifier:'left',bearing_before:139,bearing_after:0,location:[77.238301,28.655243]}}
    ]
  };
  function create(data){
  const R=6371008.8,rad=Math.PI/180;
  const hav=(a,b)=>{const p1=a[1]*rad,p2=b[1]*rad,dp=(b[1]-a[1])*rad,dl=(b[0]-a[0])*rad;const h=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return 2*R*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))};
  const cumulative=[0];
  for(let i=1;i<data.coordinates.length;i++)cumulative.push(cumulative[i-1]+hav(data.coordinates[i-1],data.coordinates[i]));
  const geometryLength=cumulative[cumulative.length-1],scale=data.distance/geometryLength;
  function coordinateAt(meters){
    const clamped=Math.max(0,Math.min(data.distance,meters)),d=clamped===data.distance?geometryLength:clamped/scale;
    let lo=0,hi=cumulative.length-1;
    while(lo+1<hi){const mid=(lo+hi)>>1;if(cumulative[mid]<d)lo=mid;else hi=mid}
    const seg=Math.min(lo,cumulative.length-2),a=data.coordinates[seg],b=data.coordinates[seg+1],len=cumulative[seg+1]-cumulative[seg],f=len?(d-cumulative[seg])/len:0;
    return {lon:a[0]+(b[0]-a[0])*f,lat:a[1]+(b[1]-a[1])*f,segment:seg,f,distance:clamped};
  }
  function sample(meters){
    const p=coordinateAt(meters),before=coordinateAt(Math.max(0,p.distance-5)),after=coordinateAt(Math.min(data.distance,p.distance+5));
    const dlon=(after.lon-before.lon)*Math.cos((after.lat+before.lat)*rad/2),dlat=after.lat-before.lat;
    const bearing=(Math.atan2(dlon,dlat)/rad+360)%360;
    return Object.assign(p,{bearing});
  }
  function local(lon,lat){
    const lat0=data.start[1]*rad,lon0=data.start[0]*rad;
    return {x:(lon*rad-lon0)*R*Math.cos(lat0),z:-(lat*rad-lat0)*R};
  }
  function distanceAt(index){return cumulative[index]*scale}
  return {data,sample,local,geometryLength,distanceAt};
  }
  const api=create(data);
  api.create=create;
  root.DelhiRoute=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
