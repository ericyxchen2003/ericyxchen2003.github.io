// Install the shore before the shared building, traffic and routing indexes.
(()=>{
  const west=window.HKWestKowloon,north=window.HKNorth,map=window.HKMAP;
  const [left,top,right,bottom]=west.bounds,oldEnds=new Map(),fresh=new Map(west.roads.map(r=>[r.id,r]));
  // The OSM spur stops at the centre of the Museum Drive turning head.
  // TD links 33342–44 trace the clockwise circulation around the island.
  const spur=fresh.get('k1262589494');
  if(spur){
    const fork=[-1384.8,-659.2];
    spur.p=[spur.p[0],[-1388.8,-649.2],fork];
    const loop={id:'wk-museum-turn',en:spur.en,n:spur.n,one:1,lanes:1,w:5.8,l:0,cls:spur.cls,
      p:[fork,[-1384.7,-664.4],[-1383,-670.9],[-1383.8,-676.1],[-1383.2,-679.7],[-1381.4,-682.8],
        [-1378.8,-685.1],[-1375.7,-686.3],[-1372.3,-686.3],[-1369.1,-685.1],[-1366.5,-682.8],
        [-1365,-679.9],[-1364.5,-676.6],[-1365,-673.3],[-1366.4,-670.4],[-1368.6,-668.1],
        [-1371.4,-666.7],[-1375.6,-665.6],[-1380.5,-663.3],fork]};
    west.roads.push(loop);fresh.set(loop.id,loop);
  }
  const source=r=>r.osm??String(r.id).match(/\d+/)?.[0];
  for(const r of north.roads){
    const precise=west.seamCoordinates[source(r)];
    if(precise)for(const p of r.p)if(p[0]===-850&&p[1]===-1240.4)p[1]=precise;
  }
  const caps=new Map(west.eastPiers.map(([x,z,y])=>[x+','+z,y]));
  for(const pier of north.piers){
    const cap=caps.get(pier[0]+','+pier[1]);if(cap!==undefined)pier[2]=cap;
  }
  for(const d of north.decks){
    const update=west.eastDecks[d.id];if(update)Object.assign(d,update);
  }
  for(const r of [...map.roads,...north.roads])for(const p of [r.p[0],r.p.at(-1)]){
    if(p[0]===right||p[1]===top)oldEnds.set(source(r)+','+p,r);
  }
  for(const d of west.decks)for(const [a,b] of [[d.p[0],d.p[1]],[d.p.at(-1),d.p.at(-2)]]){
    const peer=oldEnds.get(source(fresh.get(d.id))+','+a.slice(0,2));if(!peer)continue;
    if(a[0]===right && a[0]!==b[0])d.westJoin={x:right,dzDx:(b[1]-a[1])/(b[0]-a[0]),oldId:peer.id,oldLayer:peer.l};
    if(a[1]===top && a[1]!==b[1])d.join={z:top,dxDz:(b[0]-a[0])/(b[1]-a[1]),oldId:peer.id,oldLayer:peer.l};
  }
  const podium=west.elements;
  const excluded=new Set(podium.replace);
  const replaced=new Set([...west.seamBuildingIds,...excluded]);
  map.elementsDeck=podium.buildings.find(b=>b.podiumPart==='upper');
  map.buildings=map.buildings.filter(b=>!replaced.has(b.id));
  north.buildings=north.buildings.filter(b=>!replaced.has(b.id)).concat(west.buildings.filter(b=>!excluded.has(b.id)),podium.buildings);
  for(const k of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[k].push(...west[k]);
  for(const [k,rows] of Object.entries(west.nodes))north.nodes[k].push(...rows);
  north.land=west.land;map.terrain.coast=west.terrain;
  const northEnd=window.HKTaiKokTsui.bounds[1];
  map.outsideExtension=(x,z)=>x<right&&(z<northEnd||z>bottom||x<left||(x< -1800&&z< -3000));
  const at=(a,b,axis,value)=>Math.abs(a[axis]-value)<.1&&Math.abs(b[axis]-value)<.1;
  map.extensionEdge=(a,b)=>at(a,b,0,-1800)&&(a[1]+b[1])/2<=-3000 ||
    at(a,b,1,-3000)&&(a[0]+b[0])/2<=-1800 || Math.abs(a[0]-right)<.1&&Math.abs(b[0]-right)<.1&&(a[1]+b[1])/2<=northEnd ||
    (a[0]+b[0])/2<right&&Math.abs(a[1]-northEnd)<.1&&Math.abs(b[1]-northEnd)<.1;
})();
