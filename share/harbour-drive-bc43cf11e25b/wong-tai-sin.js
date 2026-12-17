// Install the surveyed sheet before construction of the road and collision indexes.
(() => {
  const data=HKWongTaiSin, map=HKMAP, north=HKNorth;
  // The turn at the western end of the north podium is a loading recess.
  // Keep access to the kerb, without planning a U-turn against the wall.
  const spur=north.roads.find(r=>r.id==='lf158466581');
  if(spur)spur.noTurnaround=true;
  const [left,top,right,bottom]=data.bounds;
  data.sheets=[[left,top,right,-5270],[2750,-5270,right,bottom]];
  const replaced=new Set(data.seamBuildingIds);
  const keep=b=>!replaced.has(b.id);
  map.buildings=map.buildings.filter(keep);
  north.buildings=north.buildings.filter(keep).concat(data.buildings);
  for(const k of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[k].push(...data[k]);
  for(const [key,rows] of Object.entries(data.nodes))north.nodes[key].push(...rows);
  map.terrain.wongTaiSin=data.terrain;
  north.land=data.land;
  const outside=map.outsideExtension, edge=map.extensionEdge;
  const inside=(x,z)=>x>=left&&x<=right&&z>=top&&z<=bottom;
  map.outsideExtension=(x,z)=>!inside(x,z)&&outside(x,z);
  map.extensionEdge=(a,b)=>edge(a,b)||[0,1,2,3].some(i=>a[i%2]===data.bounds[i]&&b[i%2]===data.bounds[i]&&inside(...a)&&inside(...b));
})();
