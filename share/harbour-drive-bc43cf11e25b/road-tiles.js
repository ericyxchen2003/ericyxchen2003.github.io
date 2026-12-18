// Partition the canonical ways without cutting their geometry at tile edges.
// The distance from the start of a way keeps dashed lines in phase across tiles.
window.HKRoadTiles = (() => {
  const size = 150;
  const cell = (x,z) => Math.floor(x / size) + '/' + Math.floor(z / size);
  function segmentCell(road,i) {
    const a=road.p[i-1],b=road.p[i];
    return road.fork ? cell(...road.p[0]) : cell((a[0]+b[0])/2,(a[1]+b[1])/2);
  }
  // Derive the same owner for cached and freshly partitioned tiles. Never
  // mutate tile sections or their order: baked decks depend on those indices.
  function crossingTiles(roads,tiles,sites){
    const owners=new Map(),local=new Map(),fixed=[];
    for(const tile of tiles){
      const [id,first]=tile.sections[0];
      owners.set(segmentCell(roads[id],first),tile);
    }
    for(const site of sites){
      const tile=owners.get(cell(site.x,site.z));
      // Refuge posts must register their colliders exactly once at startup.
      if(!tile||site.island){fixed.push(site);continue;}
      if(!local.has(tile))local.set(tile,[]);
      local.get(tile).push(site);
    }
    return {fixed,local};
  }
  const drivingRadius = () => HKScenery.smoothDriving ? 390 : HKScenery.compact ? 690 : 2100;
  function partition(roads) {
    const tiles = new Map();
    roads.forEach((road, id) => {
      if (road.l < 0 && !road.bore || road.p.length < 2) return;
      let offset = 0, previous;
      for (let i = 1; i < road.p.length; i++) {
        const a = road.p[i - 1], b = road.p[i];
        const key = segmentCell(road,i);
        let tile = tiles.get(key);
        if (!tile) {
          tile = {bounds: [Infinity, Infinity, -Infinity, -Infinity], sections: [], paintOnly: true};
          tiles.set(key, tile);
        }
        if (road.l !== 0 || road.fork || road.platformOutline || road.edgePavement || road.taxiLane) tile.paintOnly = false;
        if (tile === previous) tile.sections.at(-1)[2] = i;
        else tile.sections.push([id, i, i, offset]);
        previous = tile;
        const pad = road.w / 2 + 3, bounds = tile.bounds;
        for (const p of [a, b]) {
          bounds[0] = Math.min(bounds[0], p[0] - pad);
          bounds[1] = Math.min(bounds[1], p[1] - pad);
          bounds[2] = Math.max(bounds[2], p[0] + pad);
          bounds[3] = Math.max(bounds[3], p[1] + pad);
        }
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len >= .08) offset += len;
      }
    });
    return Array.from(tiles.values());
  }

  function stream(tiles, build, {radius=Infinity, release, firstRadius=320, tileRadius}={}) {
    const jobs = tiles.map((tile, index) => ({tile, index, distance: 0, steps: null, done: false}));
    let pending = [], lastX = Infinity, lastZ = Infinity, lastAimX=Infinity, lastAimZ=Infinity, lastRange, lastInspecting;
    return function update(x, z, immediate, dx=0, dz=0, inspectionRadius, budgetMs=3) {
      const range=Math.max(typeof radius==='function'?radius():radius,inspectionRadius??0), aimX=x+dx, aimZ=z+dz;
      const inspecting=inspectionRadius!==undefined;
      if (immediate || inspecting!==lastInspecting || range!==lastRange || Math.hypot(x - lastX, z - lastZ) > 45 || Math.hypot(aimX-lastAimX,aimZ-lastAimZ)>65) {
        lastX = x; lastZ = z; lastAimX=aimX; lastAimZ=aimZ; lastRange=range; lastInspecting=inspecting;
        pending = [];
        for (const job of jobs) {
          const [west, north, east, south] = job.tile.bounds;
          job.distance = Math.hypot(Math.max(west - x, x - east, 0), Math.max(north - z, z - south, 0));
          job.rank=Math.min(job.distance,60+Math.hypot(Math.max(west-aimX,aimX-east,0),Math.max(north-aimZ,aimZ-south,0)));
          const reach=tileRadius?tileRadius(job.tile,range,inspecting):range;
          if (job.rank > reach + 180 && (job.done || job.steps)) {
            job.steps?.return(); job.steps = null; job.done = false;
            release?.(job.index);
          }
          if (!job.done && job.rank <= reach) pending.push(job);
        }
        pending.sort((a, b) => b.rank - a.rank);
      }
      if (!pending.length) return false;
      const start = performance.now();
      do {
        const job = pending.at(-1);
        job.steps ??= build(job.tile, job.index);
        if (job.steps.next().done) {
          job.done = true; job.steps = null; pending.pop();
        }
      } while (pending.length && (immediate && pending.at(-1).distance <= firstRadius || performance.now() - start < budgetMs));
      return true;
    };
  }
  // Packed vertices are the same float32s as the generated GPU attributes.
  // Browsers without gzip streams use the procedural deck builder instead.
  async function readDecks(compressed) {
    if (!compressed || typeof DecompressionStream !== 'function') return null;
    const source = compressed instanceof Blob ? compressed : new Blob([compressed]);
    const stream = source.stream().pipeThrough(new DecompressionStream('gzip'));
    const buffer = await new Response(stream).arrayBuffer();
    let offset = 0;
    function read(Type, n) {
      const data = new Type(buffer, offset, n);
      offset += data.byteLength;
      return data;
    }
    const [count] = read(Uint32Array, 1), palette = read(Float32Array, count * 3);
    const decks = new Map();
    while (offset < buffer.byteLength) {
      const [tile, vertices, indices, lamps] = read(Uint32Array, 4);
      const position = read(Float32Array, vertices * 3);
      const shades = read(Uint8Array, Math.ceil(vertices / 4) * 4);
      const index = read(Uint32Array, indices);
      for (let i = 1; i < indices; i++) index[i] += index[i - 1];
      decks.set(tile, {position, shades, index, palette, reflectors: read(Float32Array, lamps * 4)});
    }
    return decks;
  }
  function deckCache(manifest){
    if(!manifest||typeof DecompressionStream!=='function')return null;
    const regions=manifest.map(data=>({...data,distance:Infinity})),resident=new Map();
    let pending=0;
    const wanted=[];
    async function load(region){
      region.pending=true;pending++;
      try{
        let source=HKScenery.deckFile?.(region.file);
        if(!source){
          const url=HKScenery.url(region.file,'application/octet-stream','scenery/'+region.file+'?v='+region.version);
          const response=await fetch(url);
          if(!response.ok)throw Error('Missing bridge region');
          source=await response.blob();
        }
        const decks=await readDecks(source);
        if(region.wanted){
          region.decks=decks;
          for(const [id,deck] of decks)resident.set(id,deck);
        }
      }catch{
        // Procedural geometry is available immediately even if a pack fails.
        region.retry=performance.now()+5000;
      }finally{region.pending=false;pending--;}
    }
    function update(x,z,dx=0,dz=0,inspectionRadius=0){
      wanted.length=0;
      const smooth=HKScenery.smoothDriving&&!inspectionRadius;
      // Prefetch beyond the visible road tiles. Otherwise the far tile runs
      // the procedural builder before its baked road section has been requested.
      const preload=smooth?450:HKScenery.compact?1000:drivingRadius()+200;
      for(const region of regions){
        const [w,n,e,s]=region.bounds;
        const ax=x+dx,az=z+dz;
        region.distance=Math.min(Math.hypot(Math.max(w-x,x-e,0),Math.max(n-z,z-s,0)),
          Math.hypot(Math.max(w-ax,ax-e,0),Math.max(n-az,az-s,0))+60);
        region.wanted=region.distance<Math.max(preload,inspectionRadius)+(region.decks?(smooth?120:400):0);
        if(!region.wanted&&region.decks){
          for(const id of region.decks.keys())resident.delete(id);
          region.decks=null;
        }
        if(region.wanted&&!region.decks&&!region.pending&&!(performance.now()<region.retry))wanted.push(region);
      }
      for(const region of wanted.sort((a,b)=>a.distance-b.distance)){
        if(pending>=(smooth?1:2))break;
        load(region);
      }
    }
    return {update,get:id=>resident.get(id),get active(){return regions.filter(r=>r.decks).length;}};
  }
  function addDeck(deck, material, scene, fixtures) {
    const {position, shades, index, palette, reflectors} = deck;
    const color = new Float32Array(position.length);
    for (let i = 0; i < position.length / 3; i++) {
      const k = 3 * shades[i];
      color[3 * i] = palette[k]; color[3 * i + 1] = palette[k + 1]; color[3 * i + 2] = palette[k + 2];
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(position, 3));
    g.setAttribute('color', new THREE.BufferAttribute(color, 3));
    g.setIndex(new THREE.BufferAttribute(index, 1));
    g.computeVertexNormals(); HKScenery.packStatic(g); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, material);
    mesh.receiveShadow = true; scene.add(mesh);
    for (let i = 0; i < reflectors.length; i += 4) {
      fixtures.add('box', reflectors[i], reflectors[i + 1], reflectors[i + 2], .24, .095, .025, '#dfc379', reflectors[i + 3]);
    }
  }
  return {partition, crossingTiles, stream, readDecks, deckCache, addDeck, drivingRadius,
    bakeDeck: road => road.bore || (road.l > 0 && (road.surveyMesh || road.fork))};
})();
