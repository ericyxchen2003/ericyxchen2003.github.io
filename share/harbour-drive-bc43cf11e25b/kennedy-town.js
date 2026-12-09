// Merge the western island shoreline and its cross-harbour road connection.
(() => {
  const data=HKKennedyTown,north=HKNorth,map=HKMAP;
  for(const key of ['roads','buildings','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals','land']){
    north[key].push(...data[key]);
  }
  for(const [key,items] of Object.entries(data.nodes))north.nodes[key].push(...items);
  map.terrain.kennedyTown=data.terrain;
  const previousBottom=north.bounds[3],previousOutside=map.outsideExtension;
  north.bounds=[...north.bounds.slice(0,3),Math.max(previousBottom,data.bounds[3])];
  const [left,top,right,bottom]=data.bounds;
  data.onIsland=(x,z)=>x>=left&&x<=right&&z>=top&&z<=bottom;
  const yards=data.restrictedYards.map(ring=>{
    const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);
    return {ring,w:Math.min(...xs),e:Math.max(...xs),n:Math.min(...zs),s:Math.max(...zs)};
  });
  data.insideYard=(x,z)=>yards.some(y=>x>=y.w&&x<=y.e&&z>=y.n&&z<=y.s&&HKSanPoKong.contains(y.ring,x,z));
  map.outsideExtension=(x,z)=>data.onIsland(x,z)?!HKSanPoKong.contains(data.land[0].p,x,z):
    z>previousBottom||previousOutside(x,z);
})();
