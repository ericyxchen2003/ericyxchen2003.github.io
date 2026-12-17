// Install the surveyed sheet before construction of the road and collision indexes.
(() => {
  const data=HKKowloonCity, map=HKMAP, north=HKNorth;
  const [left,top,right,bottom]=data.bounds;
  const replaced=new Set(data.seamBuildingIds);
  const keep=b=>!replaced.has(b.id)||!b.p.some(([x,z])=>Math.abs(x-left)<.15||Math.abs(z-bottom)<.15);
  map.buildings=map.buildings.filter(keep);
  north.buildings=north.buildings.filter(keep).concat(data.buildings);
  for(const k of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[k].push(...data[k]);
  for(const [key,rows] of Object.entries(data.nodes))north.nodes[key].push(...rows);
  // Carpenter Road changes map sheets in the median break at the plaza.
  // Start the U-turn in the open throat before the two centre lines meet.
  const median=north.roads.find(r=>r.id==='tkw961998879');
  if(median)median.turnIn={from:[1837.8,-3835.2],via:[[1825.2,-3838]],turn:'u-turn',reach:2.42};
  map.terrain.kowloonCity=data.terrain;
  north.land=data.land;
  const outside=map.outsideExtension, edge=map.extensionEdge;
  const previousTop=north.bounds[1];
  north.bounds[1]=Math.min(top,previousTop);
  map.outsideExtension=(x,z)=>!(x>=left&&x<=right&&z>=top&&z<=bottom)&&(z<previousTop||outside(x,z));
  map.extensionEdge=(a,b)=>edge(a,b)||(a[1]===top&&b[1]===top&&Math.min(a[0],b[0])>=left)||
    (a[0]===left&&b[0]===left&&Math.max(a[1],b[1])<=previousTop)||(a[0]===right&&b[0]===right&&Math.min(a[1],b[1])>=top);
})();
