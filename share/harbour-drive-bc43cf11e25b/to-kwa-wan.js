// Install the surveyed sheet before construction of the road and collision indexes.
(() => {
  const data=HKToKwaWan, map=HKMAP, north=HKNorth;
  const [left,top,right,bottom]=data.bounds;
  // Sheung Kin Street ends on a narrow two-way carriageway without a turning circle.
  // Keep local arrivals and departures, but don't send through traffic here to reverse.
  for(const road of data.roads)if(road.id==='tkw138949124')road.noTurnaround=true;
  // Ease the acute right from northbound To Kwa Wan Road into Ma Tau Kok
  // Road. The opposite approach rejoins the slip at the surveyed node.
  for(const r of data.roads)if(r.id==='tkw737078842')
    r.turnIn={from:[2426.6,-2700.9],via:[[2432,-2704.5],[2434,-2704],[2434.7,-2702.3]],turn:'right',reach:8};
  // These opposite one-way traces share a slab over Prince Edward Road West.
  // Both run with the centre seam on their positive normal. Their centres
  // separate by up to 3.94 m here. Leave room for the 15 cm apron inset on
  // each half and taper back to independent rims at the ramp splits.
  const sharedSpan=new Set(['tkw44820798','tkw767474178']);
  for(const road of data.roads)if(sharedSpan.has(road.id))road.fittedApron=true;
  for(const deck of data.decks)if(sharedSpan.has(deck.id)){
    const rim=deck.w/2+.43;
    deck.edges=deck.p.map(([x])=>{
      const blend=Math.max(0,Math.min(1,(x-1678)/12,(2006-x)/12));
      return [rim,rim+(2.18-rim)*blend];
    });
  }
  const replaced=new Set(data.seamBuildingIds);
  map.buildings=map.buildings.filter(b=>!replaced.has(b.id));
  north.buildings=north.buildings.filter(b=>!replaced.has(b.id)).concat(data.buildings);
  for(const k of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[k].push(...data[k]);
  for(const [key,rows] of Object.entries(data.nodes))north.nodes[key].push(...rows);
  map.terrain.toKwaWan=data.terrain;
  north.land=data.land;
  const outside=map.outsideExtension, edge=map.extensionEdge;
  map.outsideExtension=(x,z)=>!(x>=left&&x<=right&&z>=top&&z<=bottom)&&outside(x,z);
  map.extensionEdge=(a,b)=>edge(a,b)||(a[1]===top&&b[1]===top&&Math.min(a[0],b[0])>=left)||
    (a[0]===right&&b[0]===right&&Math.min(a[1],b[1])>=top);
})();
