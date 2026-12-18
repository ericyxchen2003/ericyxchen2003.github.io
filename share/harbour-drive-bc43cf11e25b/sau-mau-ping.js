// Install the surveyed sheet before construction of the road and collision indexes.
(() => {
  const data=HKSauMauPing, map=HKMAP, north=HKNorth;
  const [left,top,right,bottom]=data.bounds;
  const replaced=new Set(data.seamBuildingIds);
  const keep=b=>!replaced.has(b.id);
  map.buildings=map.buildings.filter(keep);
  north.buildings=north.buildings.filter(keep).concat(data.buildings);
  for(const k of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[k].push(...data[k]);
  for(const [key,rows] of Object.entries(data.nodes))north.nodes[key].push(...rows);
  map.terrain.sauMauPing=data.terrain;
  const approach=north.decks.find(b=>b.id===data.approach.id);
  for(const p of north.piers){
    const q=approach.p.findIndex(a=>Math.hypot(a[0]-p[0],a[1]-p[1])<.25);
    if(q>=0&&Math.abs(approach.p[q][2]-p[2])<1)p[2]=data.approach.p[q][2];
  }
  approach.p=data.approach.p;
  north.land=data.land;
  north.bounds[2]=Math.max(north.bounds[2],right);
  const outside=map.outsideExtension, edge=map.extensionEdge;
  const inside=(x,z)=>x>=left&&x<=right&&z>=top&&z<=bottom&&data.outlines.some(p=>HKSanPoKong.contains(p,x,z));
  map.outsideExtension=(x,z)=>!inside(x,z)&&outside(x,z);
  map.extensionEdge=(a,b)=>edge(a,b)||data.outlines.some(r=>r.some(([x,z],i)=>{
    const [u,v]=r[(i+1)%r.length],dx=u-x,dz=v-z;
    return [a,b].every(([px,pz])=>Math.abs(dx*(pz-z)-dz*(px-x))<=.2*Math.hypot(dx,dz));
  }));
})();
