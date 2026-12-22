/* X is east, Z is south. Yaw is clockwise from geographic north. */
(function (global) {
  "use strict";
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const magnitude = Math.hypot;
  const key = (x, z) => x + "/" + z;
  // Full-throttle acceleration in m/s² at successive road speeds (km/h).
  // All profiles use the same integrator for pedals, drag and steering.
  const speedBands = [0, 18, 40, 65, 90, 120];
  const handling = {
    comfort: {pull:[2.60,2.85,2.35,1.87,1.42,1.05], lift:.17, drag:.00036, brake:7.5},
    hybrid:  {pull:[3.35,3.25,2.48,1.72,1.30,.94], lift:.48, drag:.00042, brake:7.8},
    modely:  {pull:[5.35,5.46,5.32,4.90,4.12,3.28], lift:1.34, drag:.00032, brake:8.05, wheelbase:2.89},
    mifa7:   {pull:[3.90,3.82,3.40,2.70,1.92,1.18], lift:.90, drag:.00044, brake:7.4}
  };
  function tractiveAcceleration(v, profile) {
    const kmh=v*3.6;
    let i=1;
    while(i<speedBands.length-1 && kmh>speedBands[i])i++;
    const t=clamp((kmh-speedBands[i-1])/(speedBands[i]-speedBands[i-1]),0,1);
    return profile.pull[i-1]+(profile.pull[i]-profile.pull[i-1])*t;
  }
  function pedalSpeed(v, dt, throttle, brake, handbrake, reverseAllowed, profile) {
    if (handbrake) v -= Math.sign(v) * Math.min(Math.abs(v), 12.5 * dt);
    else if (throttle && !brake) v += throttle * (v < 0 ? 7.5 : tractiveAcceleration(v, profile)) * dt;
    else if (brake) {
      if (v > 0.02) v = Math.max(0, v - profile.brake * brake * dt);
      else v = reverseAllowed ? v - 2.8 * brake * dt : 0;
    }
    const lift = v > 0 && !brake ? (1-throttle)*profile.lift*Math.min(1,v/2) : 0;
    const resistance = .14 + profile.drag*v*v + lift;
    v -= Math.sign(v) * Math.min(Math.abs(v), resistance * dt);
    return clamp(v, -4.5, 120 / 3.6);
  }
  // Flat-road figures for the garage, using the driving pedals and no reversing.
  function performanceFigures(id) {
    const profile = handling[id] ?? handling.comfort, dt = 1/90;
    function run(from, to, throttle, brake) {
      let speed=from/3.6, distance=0;
      for(let tick=1;tick<=90*120;tick++){
        speed=pedalSpeed(speed,dt,throttle,brake,false,false,profile);
        distance+=speed*dt;
        if(throttle ? speed>=to/3.6 : speed<=to/3.6) return {seconds:tick*dt,distance};
      }
      return {seconds:Infinity,distance:Infinity};
    }
    return {
      accelerationSeconds:run(0,50,1,0).seconds,
      brakingMetres:run(50,0,0,1).distance,
      coastingSeconds:run(50,30,0,0).seconds
    };
  }
  const CELL = 25;
  const levelBit = layer => 1 << (layer < 0 ? 15 - layer : layer);
  // Collision envelopes follow the solid body and bumpers, excluding folding mirrors.
  function body(halfLength, halfWidth, height) {
    const corners = [];
    for (const u of [-halfLength, 0, halfLength]) {
      for (const v of [-halfWidth, 0, halfWidth]) corners.push([u, v]);
    }
    return {halfLength, halfWidth, height, corners};
  }
  const bodies = {
    comfort: body(2.39, .86, 1.72),
    hybrid: body(2.25, .86, 1.89),
    modely: body(2.40, .96, 1.63),
    mifa7: body(2.47, .95, 1.92),
    sedan: body(2.32, .89, 1.75),
    // The lane planner follows the supported central span on tight bends.
    // Body overhang is still tested against solids and other vehicles.
    minibus: {...body(3.50, 1.04, 2.70), support:body(2.25,.90,2).corners},
    bus: {...body(5.92, 1.29, 4.45), support:body(2.27,.88,2).corners}
  };
  const footprint = id => bodies[id] || bodies.comfort;
  const collisionReach = Math.max(...Object.values(bodies).map(b => magnitude(b.halfLength, b.halfWidth)));
  const mainRoads = new Set(["motorway", "trunk", "primary"]);
  // Game road limits in m/s, shared by route planning and ambient traffic.
  const roadSpeedLimit = road => (mainRoads.has(road.cls) ? 70 : 40) / 3.6;
  const locations = [
    ...(window.HKHungGuide?.places||[]),
    ...(window.HKKennedyTownGuide?.places||[]),
    ...(window.HKFourShunGuide?.places||[]),...(window.HKYauTongGuide?.places||[]),...(window.HKLamTinGuide?.places||[]),...(window.HKSauMauPingGuide?.places||[]),...(window.HKKwunTongGuide?.places||[]),...(window.HKNgauTauKokGuide?.places||[]),...(window.HKJordanValleyGuide?.places||[]),...(window.HKKowloonBayGuide?.places||[]),...(window.HKWTSEightGuide?.places||[]),...(window.HKNgauChiWanGuide?.places||[]),
    ...(window.HKTszWanShanGuide?.places||[]),
    ...(window.HKDiamondHillGuide?.places||[]),
    ...(window.HKSanPoKongGuide?.places||[]),
    ...(window.HKWongTaiSinGuide?.places||[]),
    ...(window.HKLokFuGuide?.places||[]),
    ...(window.HKStonecuttersGuide?.places||[]),
    ...(window.HKLaiChiKokGuide?.places||[]),
    ...(window.HKCheungShaWanGuide?.places||[]),
    ...(window.HKShekKipMeiGuide?.places||[]),
    ...(window.HKYauYatGuide?.places||[]),
    ...(window.HKTaiWoPingGuide?.places||[]),
    ...(window.HKShamShuiPoGuide?.places||[]),
    ...(window.HKSSPSixGuide?.places||[]),
    ...(window.HKKaiTakGuide?.places||[]),
    ...(window.HKKowloonSevenGuide?.places||[]),
    ...(window.HKKowloonElevenGuide?.places||[]),
    ...(window.HKKowloonTongGuide?.places||[]),
    ...(window.HKKowloonCityGuide?.places||[]),
    ...(window.HKToKwaWanGuide?.places||[]),
    ...(window.HKHoManTinGuide?.places||[]),
    ["salisbury", "半島酒店", "The Peninsula", 114.17156, 22.29474, "Salisbury Road"],
    ["ferry", "天星碼頭", "Star Ferry Pier", 114.169194, 22.294144, "Salisbury Road"],
    ["harbour", "海港城", "Harbour City", 114.16877, 22.29831, "Canton Road"],
    ["park", "九龍公園", "Kowloon Park", 114.17041, 22.29806, "Haiphong Road"],
    ["nathan", "彌敦道", "Nathan Road", 114.17227, 22.29821, "Nathan Road"],
    ["mody", "麼地道", "Mody Road", 114.17641, 22.29764, "Mody Road"],
    ["science", "香港科學館", "Science Museum", 114.178691, 22.301191, "Science Museum Road"],
    ...(window.HKTsimGuide?.places||[]),
    ...(window.HKYauGuide?.places||[]),
    ...(window.HKMKGuide?.places||[]),
    ...(window.HKTaiGuide?.places||[]),
    ...(window.HKYTMGuide?.places||[]),
    ...(window.HKJordanGuide?.places||[]),
    ["jordan","佐敦站","Jordan Station",114.17165,22.30522,"Nathan Road"],
    ["temple","廟街近街市街","Temple Street at Market Street",114.17071,22.30900,"Temple Street"],
    ["theatre","油麻地戲院","Yau Ma Tei Theatre",114.16941,22.31225,"Waterloo Road"],
    ["ymt","油麻地站","Yau Ma Tei Station",114.17076,22.31274,"Nathan Road"],
    ["gascoigne","加士居道天橋","Gascoigne Road Flyover",114.17365,22.30823,"Gascoigne Road Flyover"],
    ["qeh","伊利沙伯醫院","Queen Elizabeth Hospital",114.1741822,22.3081725,"Queen Elizabeth Hospital Road"],
    ["nightmarket","廟街夜市牌樓","Temple Street Night Market",114.1696895,22.3053281,"Jordan Road"],
    ["lands","土地審裁處","Lands Tribunal",114.1727267,22.3079919,"Gascoigne Road"],
    ["tinhau","油麻地天后廟","Tin Hau Temple",114.1704075,22.3101772,"Public Square Street"],
    ["redbrick","油麻地紅磚屋","Red Brick Building",114.1695245,22.3123444,"Shanghai Street"],
    ...(window.HKMongKok ? [
      ["langham","朗豪坊","Langham Place",114.16855,22.31830,"Shanghai Street"],
      ["ladies","女人街（登打士街口）","Ladies’ Market",114.17142,22.31570,"Dundas Street"],
      ["sneakers","波鞋街","Sneakers Street",114.17125,22.31825,"Fa Yuen Street"],
      ["electronics","西洋菜南街","Sai Yeung Choi Street South",114.17010,22.31760,"Sai Yeung Choi Street South"],
      ["computer","旺角電腦中心","Mong Kok Computer Centre",114.17109,22.31852,"Nelson Street"],
      ["sino","信和中心","Sino Centre",114.17002,22.31613,"Nathan Road"],
      ["mkbridge","旺角道行人天橋","Mong Kok Road Footbridge",114.16997,22.32092,"Mong Kok Road"],
      ["moko","MOKO 新世紀廣場","MOKO · Mong Kok East",114.17246,22.32225,"Luen Wan Street"],
      ["prince","太子站","Prince Edward Station",114.16810,22.32449,"Nathan Road"],
      ["goldfish","金魚街","Goldfish Market",114.16971,22.32320,"Tung Choi Street"],
      ["flower","花墟","Flower Market",114.17155,22.32565,"Flower Market Road"]
    ] : []),
    ...(window.HKTaiKokTsui ? [
      ["tkt-civic","大角咀市政大廈","Tai Kok Tsui Municipal Services Building",114.163022,22.322197,"Fuk Tsun Street"],
      ["olympic","奧運站","Olympic Station",114.160717,22.317689,"Sham Mong Road"],
      ["oc1","奧海城一期","Olympian City 1",114.158149,22.318874,"Hoi Fan Road"],
      ["oc2","奧海城二期","Olympian City 2",114.162662,22.316792,"Hoi Ting Road"],
      ["oc3","奧海城三期","Olympian City 3",114.164733,22.317286,"Hoi Ting Road"],
      ["metroharbour","港灣豪庭廣場","Metro Harbour Plaza",114.160071,22.324251,"Fuk Lee Street"],
      ["longbeach","浪澄灣","The Long Beach",114.156568,22.319364,"Hoi Fai Road"],
      ["silversea","一號銀海","One SilverSea",114.156674,22.317678,"Hoi Fai Road"]
    ] : []),
    ...(window.HKWestKowloon ? [
      ["palace","香港故宮文化博物館","Hong Kong Palace Museum",114.156187,22.301395,"Museum Drive"],
      ["mplus","M+ 博物館","M+ Museum",114.158944,22.302040,"Museum Drive"],
      ["artpark","藝術公園","Art Park",114.156170,22.301199,"Museum Drive"],
      ["westk-station","香港西九龍站","Hong Kong West Kowloon Station",114.166152,22.304427,"Wui Man Road"],
      ["union-square","環球貿易廣場","International Commerce Centre",114.160543,22.303698,"Station Perimeter Road South"],
      ["elements","圓方","Elements",114.162586,22.304517,"Station Perimeter Road East"],
      ["kowloon-station","九龍站","Kowloon Station",114.160676,22.305624,"Nga Cheung Road"],
      ["austin-station","柯士甸站","Austin Station",114.166404,22.304426,"Wui Cheung Road"]
    ] : []),
    ["gunclub","槍會山軍營（柯士甸道）","Gun Club Hill, Austin Road",114.1759192,22.3034769,"Austin Road"]
  ];

  // The city fits well inside ±32768 cells on either axis. Keep exact
  // coordinate keys for navigation nodes, numeric keys only for grid cells.
  const gridKey=(i,j)=>i*65536+j;
  const emptyCell=Object.freeze([]);
  class Grid {
    constructor() { this.cells = new Map(); }
    insert(object, lowX, lowZ, highX, highZ) {
      for (let x = Math.floor(lowX / CELL); x <= Math.floor(highX / CELL); x++) {
        for (let z = Math.floor(lowZ / CELL); z <= Math.floor(highZ / CELL); z++) {
          const address = gridKey(x, z), row = this.cells.get(address);
          if (row) row.push(object);
          else this.cells.set(address, [object]);
        }
      }
    }
    at(x, z) { return this.cells.get(gridKey(Math.floor(x / CELL), Math.floor(z / CELL))) || emptyCell; }
  }

  function inRing(x, z, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const a = ring[i], b = ring[j];
      if ((a[1] > z) !== (b[1] > z) && x < a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1])) inside = !inside;
    }
    return inside;
  }

  function project(s, x, z) {
    const along = clamp((x - s.a[0]) * s.dx + (z - s.a[1]) * s.dz, 0, s.len);
    const px = s.a[0] + along * s.dx, pz = s.a[1] + along * s.dz;
    return { x: px, z: pz, along, distance: magnitude(px - x, pz - z), segment: s, road: s.road };
  }

  // Small Dijkstra queue. Keeping the route graph at OSM node granularity
  // preserves shared junctions, divided carriageways and one-way streets.
  class Queue {
    constructor() { this.list = []; }
    push(id, cost) {
      let i = this.list.length;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.list[parent][1] <= cost) break;
        this.list[i] = this.list[parent]; i = parent;
      }
      this.list[i] = [id, cost];
    }
    pop() {
      const first = this.list[0], last = this.list.pop();
      if (this.list.length) {
        let i = 0;
        while (i * 2 + 1 < this.list.length) {
          let child = i * 2 + 1;
          if (child + 1 < this.list.length && this.list[child + 1][1] < this.list[child][1]) child++;
          if (last[1] <= this.list[child][1]) break;
          this.list[i] = this.list[child]; i = child;
        }
        this.list[i] = last;
      }
      return first;
    }
  }

  // Oriented rectangle separating-axis test shared by player and traffic.
  function intersects(x, z, yaw, hl, hw, other) {
    const dx = other.x - x, dz = other.z - z, ol = other.halfLength || bodies.sedan.halfLength, ow = other.halfWidth || bodies.sedan.halfWidth;
    const max = hl + ol + 1;
    if (dx * dx + dz * dz > max * max) return false;
    const f = Math.sin(yaw), g = -Math.cos(yaw), u = Math.sin(other.yaw), v = -Math.cos(other.yaw);
    const same = Math.abs(f * u + g * v), cross = Math.abs(g * u - f * v);
    return Math.abs(dx * f + dz * g) <= hl + ol * same + ow * cross &&
      Math.abs(dz * f - dx * g) <= hw + ol * cross + ow * same &&
      Math.abs(dx * u + dz * v) <= ol + hl * same + hw * cross &&
      Math.abs(dz * u - dx * v) <= ow + hl * cross + hw * same;
  }

  // A turn can span both halves of a divided junction. Keep the longest suffix
  // of the travelled edges that can still complete a mapped restriction.
  function turnRules(data) {
    const keys = new Map((data?.keys || []).map((k, i) => [k, i]));
    const states = [];
    function addState() {
      states.push({ next: new Map(), fail: 0, deny: 0 });
      return states.length - 1;
    }
    addState();
    for (const [mask, ...edges] of data?.bans || []) {
      let state = 0;
      for (const edge of edges) {
        if (!states[state].next.has(edge)) states[state].next.set(edge, addState());
        state = states[state].next.get(edge);
      }
      states[state].deny |= mask;
    }
    const queue = [...states[0].next.values()];
    function follow(state, token) {
      while (state && !states[state].next.has(token)) state = states[state].fail;
      return states[state].next.get(token) || 0;
    }
    for (let i = 0; i < queue.length; i++) {
      const parent = states[queue[i]];
      for (const [token, child] of parent.next) {
        const fail = follow(parent.fail, token);
        states[child].fail = fail;
        states[child].deny |= states[fail].deny;
        queue.push(child);
      }
    }
    return {
      token: (road, index) => keys.get(road.id + ':' + index),
      access: road => data?.access?.[road.id] || 0,
      advance(state, token, vehicle) {
        if (token === undefined) return 0;
        const next = follow(state, token);
        return states[next].deny & vehicle ? -1 : next;
      }
    };
  }

  function create(map, groundHeight) {
    const segments = [], nodes = [], nodeIDs = new Map();
    const edges = [], rules = turnRules(map === global.HKMAP ? global.HKTurnData : map.turnData);
    const ground = [...(map.land || []), ...(map.piers || [])];
    // These decks have independently fitted rims on the two sides of their median.
    const deckConnections = new Map(map.roads.filter(r => r.medianRail).map(r => [r.id, new Set([r.id])]));
    let traffic = [];
    const roadsGrid = new Grid(), wallsGrid = new Grid(), transitions = new Grid();
    function nodeFor(point) {
      const address = key(point[0], point[1]);
      if (!nodeIDs.has(address)) {
        nodeIDs.set(address, nodes.length);
        nodes.push({ point, first: -1, levels: 0, half: 0 });
      }
      return nodeIDs.get(address);
    }
    for (const road of map.roads) {
      if (!(road.p && road.p.length > 1) || (Number(road.l) < 0 && !road.underpass)) continue;
      const half = Math.max(1.6, Number(road.w || 6) / 2);
      const speedLimit = roadSpeedLimit(road);
      for (let i = 1; i < road.p.length; i++) {
        const a = road.p[i - 1], b = road.p[i];
        const vx = b[0] - a[0], vz = b[1] - a[1], len = magnitude(vx, vz);
        if (len < 0.04) continue;
        const start = nodeFor(a), end = nodeFor(b), one = Number(road.one || 0);
        const layer = Number(road.l) || 0, bit = levelBit(layer);
        const s = { a, b, start, end, len, half, dx: vx / len, dz: vz / len, road, one, layer, bit, speedLimit };
        for (const node of [nodes[start], nodes[end]]) {
          node.levels |= bit; node.half = Math.max(node.half, half);
        }
        function connect(from, to, index) {
          const edge = { id: edges.length, from, to, segment: s, token: rules.token(road, index) };
          edges.push(edge);
          return edge;
        }
        if (!(rules.access(road) & 1)) {
          if (one !== -1) s.forward = connect(start, end, i);
          if (one !== 1) s.reverse = connect(end, start, -i);
        }
        segments.push(s);
        const pad = half + 3;
        roadsGrid.insert(s, Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad,
          Math.max(a[0], b[0]) + pad, Math.max(a[1], b[1]) + pad);
      }
    }
    if (!segments.length) throw Error("Map contains no drivable roads.");
    // Link outgoing edges in survey order without an expandable array
    // at each shape point. Preserve tie-breaking and dead-end reversals.
    const nextEdge=new Int32Array(edges.length);
    for(let i=edges.length-1;i>=0;i--){
      const node=nodes[edges[i].from];
      nextEdge[i]=node.first;node.first=i;
    }
    nodeIDs.clear(); // Runtime routing already uses numeric node references.
    for (const road of map.roads) {
      const connected = deckConnections.get(road.id);
      if (!connected) continue;
      for (const [x,z] of road.p) {
        for (const s of roadsGrid.at(x,z)) {
          if ((s.a[0]===x && s.a[1]===z) || (s.b[0]===x && s.b[1]===z)) connected.add(s.road.id);
        }
      }
    }
    for (const n of nodes) {
      if ((n.levels & (n.levels - 1)) === 0) continue;
      const [x, z] = n.point;
      const incident=roadsGrid.at(x,z).filter(s=>(s.a[0]===x&&s.a[1]===z)||(s.b[0]===x&&s.b[1]===z));
      const apron=incident.map(s=>s.road.mergeApron).find(p=>p&&p[0]===x&&p[1]===z);
      const reach=Math.max(n.half+bodies.mifa7.halfLength+2,apron?.[2]||0);
      transitions.insert({ x, z, reach, mask: n.levels, incident }, x - reach, z - reach, x + reach, z + reach);
    }
    const detail=map===globalThis.HKMAP?globalThis.HKDetails:null;
    const structures=[...(map.buildings||[]),...(detail?.parkSolids || [])];
    if(map===global.HKMAP&&global.HKMongKokPlaces){
      const rect=(x,z,a,w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)]);
      for(const [x,z,a] of HKMongKokPlaces.stalls)structures.push({p:rect(x,z,a,1.36,.74),h:2.28});
      // drawWalk uses the surveyed supports. An empty fitted list means the
      // span is carried by adjoining structures (e.g. the Western Market loop).
      const fitted=globalThis.HKFootbridgeFit?.ways;
      const integrated=new Set(globalThis.HKWestKowloon?.elements?.integratedPaths);
      for(const b of HKMongKokPlaces.bridges){
        if(integrated.has(String(b.id)))continue;
        for(const [x,z] of fitted?.[b.id]?.posts??b.posts)structures.push({p:rect(x,z,0,.45,.45),h:5.5});
      }
      for(const m of HKMongKokPlaces.mouths)structures.push({...m,h:1});
    }
    for(const [x,z,survey,angle,width,id,fitLayer,footing] of map.terrain?.relief?.piers||[]){
      if(!groundHeight)continue;
      // Use the same final deck profile as the visible pier, including ramps
      // regraded after survey. Otherwise a hidden cap can project into the lane.
      const deck=fitLayer&&groundHeight.surface?groundHeight.surface(x,z,fitLayer,id):survey;
      const base=footing??(groundHeight(x,z)-.18),cap=deck-.78;
      if(cap-base-.48<1.1)continue;
      const rect=(w,d)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>[x+u*Math.cos(angle)+v*Math.sin(angle),z-u*Math.sin(angle)+v*Math.cos(angle)]);
      structures.push({p:rect(.58,.75),basePD:base,top:cap-.48},{p:rect(.69,width/2),base:3,basePD:cap-.48,top:cap+.12});
    }
    for (const b of structures) addStructure(b);
    function addStructure(b) {
      if (!(b.p && b.p.length >= 3)) return;
      let xmin = Infinity, zmin = Infinity, xmax = -Infinity, zmax = -Infinity;
      let sumX=0,sumZ=0;
      for (const [x, z] of b.p) {
        sumX+=x;sumZ+=z;
        xmin = Math.min(xmin, x); xmax = Math.max(xmax, x);
        zmin = Math.min(zmin, z); zmax = Math.max(zmax, z);
      }
      const reach = collisionReach;
      const base=Number(b.base)||0;
      const ground=groundHeight?groundHeight(sumX/b.p.length,sumZ/b.p.length):0;
      const bottom=(groundHeight?(b.basePD??b.modelBasePD):null)??(ground+base);
      const top=(groundHeight?b.top:null)??(bottom+(b.h||10));
      wallsGrid.insert({ b, xmin, zmin, xmax, zmax, bottom, top }, xmin - reach, zmin - reach, xmax + reach, zmax + reach);
    }
    function nearestRoad(x, z, filter) {
      const local = roadsGrid.at(x, z);
      const list = filter || !local.length ? segments : local;
      let best = null;
      for (const s of list) {
        if (filter && !filter(s)) continue;
        const hit = project(s, x, z);
        if (!best || hit.distance < best.distance) best = hit;
      }
      return best;
    }
    function levelsAt(x, z, layer) {
      const base = levelBit(layer);
      let mask = base;
      for (const n of transitions.at(x, z)) {
        if ((n.mask & base) && (x - n.x) ** 2 + (z - n.z) ** 2 <= n.reach ** 2) mask |= n.mask;
      }
      return mask;
    }
    function roadAtLevel(x, z, mask, onPavement = false) {
      let best = null;
      for (const s of roadsGrid.at(x, z)) {
        if (!(mask & s.bit)) continue;
        const hit = project(s, x, z);
        if (onPavement && hit.distance > s.half + .28) continue;
        if (!best || hit.distance < best.distance) best = hit;
      }
      return best;
    }
    function drivingLayer(x, z, levels) {
      const layer = state.layer, currentBit = levelBit(layer);
      if (levels === currentBit) return layer;
      const next = roadAtLevel(x, z, levels);
      if (!next || next.segment.layer === layer || next.distance > next.segment.half + .28) return layer;
      // At an angled fork the rear wheels can still be on the narrow
      // incoming lane after the centre has cleared its last cross-section.
      const from = roadAtLevel(state.x, state.z, currentBit, true) ??
        roadAtLevel(state.x, state.z, currentBit);
      if (!from || from.distance > from.segment.half + playerBody().halfLength) return layer;

      // Nearby ramp mouths can overlap an unrelated street in plan view.
      // The taxi must move onto the outgoing arm of its own junction.
      const target = next.segment;
      const joined = transitions.at(x,z).some(node => {
        if (!node.incident.includes(from.segment) || !node.incident.includes(target) ||
            (x-node.x)**2 + (z-node.z)**2 > node.reach**2) return false;
        const sign = target.a[0] === node.x && target.a[1] === node.z ? 1 : -1;
        return sign * ((x-state.x)*target.dx + (z-state.z)*target.dz) > 0 &&
          sign * ((x-node.x)*target.dx + (z-node.z)*target.dz) > 0;
      });
      if (!joined) return layer;
      if (groundHeight?.surface) {
        const oldY = groundHeight.surface(state.x, state.z, layer, from.road.id);
        const newY = groundHeight.surface(x, z, target.layer, target.road.id);
        // Each tick travels at most 0.38 m. Allow crossfall and small
        // differences between the two sampled surfaces at a real landing.
        if (Math.abs(newY - oldY) > 1) return layer;
      }
      return target.layer;
    }
    function pavementAt(x, z, mask, connected) {
      for (const s of roadsGrid.at(x, z)) {
        if (!(mask & s.bit)) continue;
        if (connected && !connected.has(s.road.id)) continue;
        if (s.road.fork) {
          if (inRing(x,z,s.road.fork.outline)) return true;
          continue;
        }
        const along = clamp((x - s.a[0]) * s.dx + (z - s.a[1]) * s.dz, 0, s.len);
        const ex = x - s.a[0] - along * s.dx, ez = z - s.a[1] - along * s.dz;
        const gap2 = ex * ex + ez * ez;
        let clearance=s.half+.28;
        if(s.road.fittedApron && groundHeight?.deckEdge){
          const side=s.dx*ez-s.dz*ex;
          clearance=groundHeight.deckEdge(x-ex,z-ez,s.road.id,side,s.half+.43)-.15;
        }
        if (gap2 > clearance ** 2) continue;
        if (s.road.medianRail && groundHeight?.deckEdge) {
          const side = s.dx * ez - s.dz * ex;
          const rim = groundHeight.deckEdge(x-ex,z-ez,s.road.id,side,s.half+.43);
          if (gap2 > (rim - .42) ** 2) continue; // inner face of the concrete rail
        }
        return true;
      }
      return false;
    }
    function touchesCar(ring, x, z, fx, fz, L, W) {
      // Clip each footprint edge to the car's rectangle in vehicle coordinates.
      // This catches thin corners and pillars between the tyre contact patches.
      let ex = ring.at(-1)[0] - x, ez = ring.at(-1)[1] - z;
      let a = ex * fx + ez * fz, b = ez * fx - ex * fz;
      for (const point of ring) {
        ex = point[0] - x; ez = point[1] - z;
        const c = ex * fx + ez * fz, d = ez * fx - ex * fz;
        if (Math.max(a, c) >= -L && Math.min(a, c) <= L &&
            Math.max(b, d) >= -W && Math.min(b, d) <= W) {
          // Separating axis normal to the edge. The other two axes are the
          // longitudinal and lateral rectangle axes checked just above.
          const u = c - a, v = d - b;
          if (Math.abs(a * v - b * u) <= L * Math.abs(v) + W * Math.abs(u)) return true;
        }
        a = c; b = d;
      }
      return false;
    }
    function supportedGround(x, z) {
      if (detail?.isPond(x,z)) return false;
      if (!map.land && !map.piers) return true;
      return ground.some(area => inRing(x, z, area.p) &&
        !(area.holes || []).some(hole => inRing(x, z, hole)));
    }
    function playerBody() {
      return footprint(state.vehicle?.id);
    }

    // Register solid street furniture once, independently of visual tile eviction.
    const posts = new Grid();
    function addPost(x, z, bottom, top, radius) {
      const pad = collisionReach + radius;
      const post = {x, z, bottom, top, radius};
      posts.insert(post, x-pad, z-pad, x+pad, z+pad);
      return post;
    }
    function intersectsFootprint(b, x, z, fx, fz, length, width) {
      if (touchesCar(b.p, x, z, fx, fz, length, width)) return true;
      for (const hole of b.holes || []) {
        if (touchesCar(hole, x, z, fx, fz, length, width)) return true;
      }
      return inRing(x, z, b.p) && !b.holes?.some(hole => inRing(x, z, hole));
    }
    // Sweep the chase camera's near plane from the taxi outwards. The same
    // footprints used for driving include courtyards, bridge piers and podiums.
    function cameraRange(target, angle, range, rise) {
      const dx = Math.sin(angle), dz = Math.cos(angle), pad = .24;
      const steps = Math.ceil(range / .25);
      for (let i = 1; i <= steps; i++) {
        const d = range * i / steps, x = target.x + dx*d, z = target.z + dz*d;
        const y = target.y + rise * i / steps;
        for (const {b, xmin, xmax, zmin, zmax, bottom, top} of wallsGrid.at(x, z)) {
          if (x < xmin-pad || x > xmax+pad || z < zmin-pad || z > zmax+pad || y > top+pad) continue;
          if ((b.base > 2 || state.layer < 0) && y < bottom-pad) continue;
          if (intersectsFootprint(b, x, z, 1, 0, pad, pad)) return Math.max(.3, d-.27);
        }
        if (state.layer >= 0 && groundHeight && y < groundHeight(x,z)+pad) return Math.max(.3, d-.27);
      }
      return range;
    }
    function touchesPost(post, x, z, fx, fz, layer, vehicle) {
      const dx = post.x - x, dz = post.z - z;
      const along = Math.max(0, Math.abs(dx*fx + dz*fz) - vehicle.halfLength);
      const across = Math.max(0, Math.abs(dz*fx - dx*fz) - vehicle.halfWidth);
      if (along*along + across*across > post.radius*post.radius) return false;
      const floor = groundHeight?.surface?.(x,z,layer) ?? 0;
      return post.bottom < floor + vehicle.height && post.top > floor;
    }
    function obstructed(x, z, yaw, layer = 0, levels = levelBit(layer), keepToRoad = layer !== 0, checkDeck = true, vehicle = playerBody(), movingPlayer = false) {
      const {halfLength: L, halfWidth: W, corners} = vehicle;
      if (global.HKWestTunnels?.hitsWall(x,z,yaw,layer,groundHeight,L,W)) return "barrier";
      let connected;
      if (layer > 0 && keepToRoad && checkDeck && roadsGrid.at(x,z).some(s => s.road.medianRail)) {
        const owner = roadAtLevel(x,z,levelBit(layer));
        connected = deckConnections.get(owner?.road.id);
      }
      const fx = Math.sin(yaw), fz = -Math.cos(yaw);
      for (const [longitudinal, lateral] of vehicle.support || corners) {
        const cx = x + fx * longitudinal - fz * lateral;
        const cz = z + fz * longitudinal + fx * lateral;
        if (map.bounds && (cx < map.bounds[0] || cz < map.bounds[1] ||
            cx > map.bounds[2] || cz > map.bounds[3])) return "boundary";
        // Allow the three harbour bores and Route 4 beyond the shoreline only on their own pavement.
        if (map.outsideExtension?.(cx,cz) && !((layer===-13||layer===-7||layer===-5||layer===-12||layer>0&&cx>1700&&cz>(cx>2190?40:420)&&cz<1350) && pavementAt(cx,cz,levels))) return "boundary";
        if ((layer===0 && levels===1 && global.HKNorthWorks?.blocked(cx,cz)) || groundHeight?.underpass?.blocks(cx,cz,layer)) return "barrier";
        if (layer===0 && cz>700 && cx< -3550 && global.HKKennedyTown?.insideYard(cx,cz)) return "barrier";
        if (keepToRoad) {
          if (checkDeck && !pavementAt(cx, cz, levels, connected)) return "deck";
        } else if (!supportedGround(cx, cz) && !((levels & ~1) && pavementAt(cx, cz, levels & ~1))) {
          return "water";
        }
        if(layer>=0 && groundHeight?.overhead){
          for(let upper=layer+1;upper<=(groundHeight.maxLayer||2);upper++){
            if(levels&(1<<upper))continue;
            const overhead=groundHeight.overhead(cx,cz,upper);
            if(overhead===undefined)continue;
            const floor=groundHeight.surface(cx,cz,layer);
            if(overhead-floor<Math.max(2.4,vehicle.height+.15)&&overhead>=floor-.15&&!(levelsAt(cx,cz,layer)&(1<<upper)))return "headroom";
          }
        }
      }
      const rx = Math.abs(fx) * L + Math.abs(fz) * W, rz = Math.abs(fz) * L + Math.abs(fx) * W;
      if (!movingPlayer || !state.taxi?.exploring) {
        for (const post of posts.at(x, z)) {
          if (Math.abs(post.x-x) > rx + post.radius || Math.abs(post.z-z) > rz + post.radius) continue;
          if (!touchesPost(post, x, z, fx, fz, layer, vehicle)) continue;
          // Switching back while straddling a post must allow the taxi to
          // clear that post. The first step back into it is solid again.
          if (movingPlayer && touchesPost(post, state.x, state.z, Math.sin(state.yaw), -Math.cos(state.yaw), state.layer, vehicle)) continue;
          return "post";
        }
      }
      let floor;
      for (const { b, xmin, zmin, xmax, zmax, bottom, top } of wallsGrid.at(x, z)) {
        if (x + rx < xmin || x - rx > xmax || z + rz < zmin || z - rz > zmax) continue;
        // The renderer extends ground-level walls down to the local terrain.
        // A raised storey is passable only when the taxi fits underneath it.
        const base = Number(b.base) || 0;
        floor ??= groundHeight?.surface?.(x,z,layer) ?? (layer*4.4+(groundHeight?groundHeight(x,z):0));
        if (((base > 2 || layer < 0) && bottom >= floor + vehicle.height + .06) || top < floor) continue;
        if (intersectsFootprint(b, x, z, fx, fz, L, W)) return "building";
      }
      return "";
    }

    const state = {
      x: 0, z: 0, yaw: 0, speed: 0, steer: 0, roadName: "", roadEn: "", gear: "D",
      odometer: 0, collision: false, collisionKind: "", layer: 0
    };
    const places = [], snaps = new Map();
    for (const [id, name, en, lng, lat, street] of locations) {
      const x = (lng - 114.17) * 103055, z = (22.296 - lat) * 110741;
      const snap = nearestRoad(x, z, s => (s.forward || s.reverse) && (s.road.en || s.road.n) === street) || nearestRoad(x, z);
      places.push({ id, name, en, street, x: snap.x, z: snap.z });
      snaps.set(id, snap);
    }

    let route = null, routeLengths = [], routeProgress = 0, routeSegment = 1, rerouteTime = 0;
    let collisionTime = 0, reverseDelay = 0, streetTimer = 0, deckBlockedTime = 0;
    function updateStreet() {
      const hit = roadAtLevel(state.x, state.z, levelBit(state.layer));
      state.roadName = hit?.road.n || hit?.road.en || "無名道路";
      state.roadEn = hit?.road.en || "";
    }

    function mapPoint(x,z,name,en,street){
      const hit=nearestRoad(x,z,s=>(s.forward||s.reverse)&&(!street||(s.road.en||s.road.n)===street)&&
        (street||(!s.layer&&!['motorway','motorway_link','trunk','trunk_link'].includes(s.road.cls))));
      if(!hit||hit.distance>(street?Infinity:180))return null;
      return {name,en,x:hit.x,z:hit.z,anchor:hit};
    }
    function reset(id = "salisbury") {
      const anchor = (typeof id === "object" ? id?.anchor || snaps.get(id?.id) : snaps.get(id)) || snaps.get("salisbury");
      const s = anchor.segment, direction = s.one || (s.dx >= 0 ? 1 : -1);
      const fx = s.dx * direction, fz = s.dz * direction, yaw = Math.atan2(fx, -fz);
      const lanes = Math.max(1, Number(s.road.lanes) || (s.one ? 1 : 2));
      const offset = Math.max(0, Math.min(s.half - 1.15, s.half * (1 - 1 / lanes)));
      const bay=typeof id==="object"&&id.parking;
      let position=bay?[bay.x,bay.z]:null;
      for (const delta of [0, 3, -3, 8, -8, 15, -15]) {
        if(position)break;
        const along = clamp(anchor.along + delta, 0, s.len);
        for (const side of [offset, offset * 0.65, 0]) {
          const x = s.a[0] + along * s.dx + side * fz, z = s.a[1] + along * s.dz - side * fx;
          if (!obstructed(x, z, yaw, s.layer)) { position = [x, z]; break; }
        }
        if (position) break;
      }
      position ||= [anchor.x, anchor.z];
      Object.assign(state, { x: position[0], z: position[1], yaw:bay?bay.yaw:yaw, speed: 0, steer: 0,
        gear: "D", odometer: 0, collision: false, collisionKind: "", layer: s.layer });
      route = null; collisionTime = 0; reverseDelay = 0; streetTimer = 0; deckBlockedTime = 0;
      updateStreet();
      return state;
    }

    const travelSeconds = (metres, segment) => metres / segment.speedLimit;
    const roadMetres = metres => metres;
    function findPath(from, to, costOf = travelSeconds) {
      return searchRoads(from,to,costOf,false).next().value;
    }
    function* quoteDistance(from,to){
      return (yield* searchRoads(from,to,roadMetres,true))?.cost ?? null;
    }
    function* searchRoads(from,to,costOf,quoteOnly) {
      let batch=0;
      const s = from.segment, t = to.segment;
      const costAt = new Map(), parent = new Map(), queue = new Queue();
      const stride = edges.length + nodes.length;
      let best = Infinity, last = -1, tail = null, direct = false;
      function offer(key, cost, prev) {
        if (cost >= (costAt.get(key) ?? Infinity)) return;
        costAt.set(key, cost); if(!quoteOnly)parent.set(key, prev); queue.push(key, cost);
      }
      function start(edge, metres) {
        if (edge) offer(rules.advance(0, edge.token, 1) * stride + edge.id, costOf(metres, s), -1);
      }
      if (from.along < .001) offer(edges.length + s.start, 0, -1);
      if (s.len - from.along < .001) offer(edges.length + s.end, 0, -1);
      start(s.forward,s.len-from.along);
      start(s.reverse,from.along);
      if (s === t && (to.along >= from.along ? s.forward : s.reverse)) {
        best = costOf(Math.abs(to.along - from.along), s); direct = true;
      }
      while (queue.list.length) {
        if(quoteOnly && ++batch===1200){batch=0;yield;}
        const [key, cost] = queue.pop();
        if (cost >= best) break;
        if (cost !== costAt.get(key)) continue;
        const id = key % stride, prev = edges[id], node = prev ? prev.to : id - edges.length;
        const state = Math.floor(key / stride), first = nodes[node].first;
        if ((node === t.start && to.along < .001) || (node === t.end && t.len - to.along < .001)) {
          best = cost; last = key; tail = null; direct = false; break;
        }
        for (let i=first;i>=0;i=nextEdge[i]) {
          const edge=edges[i];
          // Shape vertices are not turning facilities. Allow reversal at a dead end.
          if (prev && prev.segment === edge.segment && (nextEdge[first] >= 0 || edge.segment.road.noTurnaround)) continue;
          const nextState = rules.advance(state, edge.token, 1);
          if (nextState < 0) continue;
          if (edge.segment === t) {
            const final = cost + costOf(edge === t.forward ? to.along : t.len - to.along, t);
            if (final < best) { best = final; last = key; tail = edge; direct = false; }
          }
          const next = cost + costOf(edge.segment.len, edge.segment);
          if (next < best) offer(nextState * stride + edge.id, next, key);
        }
      }
      if (!Number.isFinite(best)) return null;
      if(quoteOnly)return {cost:best};
      const points = [[from.x, from.z]], layers = [], forkTurns = {};
      function append(point, segment) {
        const p = points.at(-1);
        if (magnitude(point[0] - p[0], point[1] - p[1]) < .001) return;
        // Follow the inside of a tight turn only when the approach and exit match.
        const bend=segment.road.turnIn, prior=points.at(-2);
        if(bend && prior && p[0]===segment.a[0] && p[1]===segment.a[1] &&
            prior[0]===bend.from[0] && prior[1]===bend.from[1] &&
            magnitude(point[0]-p[0],point[1]-p[1])>bend.reach){
          forkTurns[points.length-1]=bend.turn;
          points[points.length-1]=bend.via[0].slice();
          for(const q of bend.via.slice(1)){points.push(q.slice());layers.push(segment.layer);}
        }
        const fork = segment.road.fork;
        if (fork) {
          const along = q => ((q[0]-segment.a[0])*segment.dx+(q[1]-segment.a[1])*segment.dz)/segment.len;
          const start = along(p), end = along(point);
          const middle = ([a,b]) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
          if (start < .0001) {
            forkTurns[points.length-1] = fork.turn;
            if (points.length>1) points[points.length-1] = middle(fork.rows[0]);
          }
          for (let i=1; i<fork.rows.length-1; i++) {
            const t = i/(fork.rows.length-1);
            if (t>start && t<end) {points.push(middle(fork.rows[i])); layers.push(segment.layer);}
          }
        }
        points.push(point); layers.push(segment.layer);
      }
      if (!direct) {
        const steps = [];
        for (let key = last; key >= 0; key = parent.get(key)) {
          const edge = edges[key % stride];
          if (edge) steps.push(edge);
        }
        for (const edge of steps.reverse()) append(nodes[edge.to].point, edge.segment);
      }
      append([to.x, to.z], tail?.segment || t);
      return { points, layers, forkTurns, cost: best };
    }

    function shortestRoadDistance(from,to) {
      return findPath(from,to,roadMetres)?.cost ?? null;
    }
    function currentRoadAnchor() {
      return roadAtLevel(state.x,state.z,levelBit(state.layer)) ||
        nearestRoad(state.x,state.z,s=>s.layer===state.layer);
    }
    function boundaryReturn(){
      for(const edge of map.boundaryReturns||[]){
        if(state.layer!==edge.layer||Math.hypot(state.x-edge.x,state.z-edge.z)>edge.radius)continue;
        if(edge.approaches.has(currentRoadAnchor()?.road.osm))return edge;
      }
    }
    function atBoundaryReturn() { return !!boundaryReturn(); }
    function returnFromBoundary() {
      const edge=boundaryReturn();
      if(Math.abs(state.speed)>.1||!edge)return false;
      const anchor=nearestRoad(edge.x,edge.z,s=>s.road.id===edge.road);
      if(!anchor)return false;
      const s=anchor.segment,yaw=Math.atan2(s.dx,-s.dz);
      for(let i=0;i<s.road.lanes;i++){
        const offset=s.half*(1-(2*i+1)/s.road.lanes);
        const x=anchor.x+offset*s.dz,z=anchor.z-offset*s.dx;
        if(obstructed(x,z,yaw,s.layer)||traffic.some(other=>trafficOverlap(x,z,yaw,s.layer,other)))continue;
        const target=state.taxi?.phase==='hired'?state.taxi.target:route?.target;
        const odometer=state.odometer;
        reset({anchor,parking:{x,z,yaw}});
        state.odometer=odometer;
        if(target)navigate(target,anchor);
        return true;
      }
      return false;
    }
    function previewRoute(id, startAnchor) {
      const target=typeof id==='object'?id:places.find(p=>p.id===id);
      const destination=target?.anchor||snaps.get(target?.id);
      if(!destination)return null;
      const origin=startAnchor||currentRoadAnchor()||nearestRoad(state.x,state.z);
      const path=findPath(origin,destination);
      return path?{...path,target,layer:destination.segment.layer}:null;
    }
    function navigate(id, startAnchor) {
      const path=previewRoute(id,startAnchor);
      if(!path){route=null;return null;}
      const target=path.target;
      const { points, layers } = path;
      routeProgress = 0; routeSegment = 1; rerouteTime = 0; routeLengths = [0];
      for (let i = 1; i < points.length; i++) {
        routeLengths.push(routeLengths[i - 1] + magnitude(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
      }
      const total = routeLengths.at(-1);
      route = { target, destinationLayer:path.layer, points, layers, forkTurns:path.forkTurns, total, remaining: total, arrived: false, progress: 0, nextTurn: "straight", turnDistance: total };
      updateRoute(0);
      return route;
    }

    function updateRoute(dt) {
      if (!route || route.arrived) return;
      const { points, target } = route;
      let nearest = Infinity, progress = 0, score = Infinity, index = 0;
      for (let i = 1; i < points.length; i++) {
        if (route.layers[i - 1] !== state.layer) continue;
        const a = points[i - 1], b = points[i], len = routeLengths[i] - routeLengths[i - 1];
        if (len === 0) continue;
        const dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len;
        const t = clamp((state.x - a[0]) * dx + (state.z - a[1]) * dz, 0, len);
        const distance = magnitude(a[0] + dx * t - state.x, a[1] + dz * t - state.z);
        const along = routeLengths[i - 1] + t;
        const continuityPenalty = Math.max(0, Math.abs(along - routeProgress) - 22) * 0.13;
        if (distance + continuityPenalty < score) {
          nearest = distance; progress = along; score = distance + continuityPenalty; index = i;
        }
      }
      // Keep the last measured distance while off route or between layers.
      // Projecting onto an unrelated segment can jump back to the start.
      if (route.total > 0 && nearest > 23) {
        rerouteTime += dt;
        if (rerouteTime > 1.2) navigate(target);
        return;
      }
      rerouteTime = 0;
      routeProgress = progress;routeSegment = index;
      route.remaining = Math.max(0, route.total - progress);
      route.progress = route.total ? progress / route.total : 1;
      if (magnitude(state.x - target.x, state.z - target.z) < 9 && route.remaining < 16 && state.layer === route.destinationLayer) {
        route.arrived = true; route.remaining = 0; route.progress = 1; route.nextTurn = "arrive"; route.turnDistance = 0;
        return;
      }
      route.nextTurn = "arrive"; route.turnDistance = route.remaining;
      for (let i = Math.max(1, index); i < points.length - 1; i++) {
        const a = points[i - 1], b = points[i], c = points[i + 1];
        const u = Math.atan2(b[0] - a[0], a[1] - b[1]), v = Math.atan2(c[0] - b[0], b[1] - c[1]);
        const turn = Math.atan2(Math.sin(v - u), Math.cos(v - u));
        if (routeLengths[i] >= progress + 1 && route.forkTurns[i]) {
          route.nextTurn = route.forkTurns[i]; route.turnDistance = routeLengths[i] - progress; break;
        }
        if (Math.abs(turn) > 0.62 && routeLengths[i] >= progress + 1) {
          route.nextTurn = Math.abs(turn) > 2.6 ? "u-turn" : turn > 0 ? "right" : "left";
          route.turnDistance = routeLengths[i] - progress;
          break;
        }
      }
    }

    // Look around the next bend while following guidance. Free driving and a
    // driver heading against the route keep the normal heading-based lookahead.
    function routeAhead(distance){
      if(!route||route.arrived||rerouteTime||!routeSegment||route.remaining<20)return null;
      const {points}=route;
      const a=points[routeSegment-1],b=points[routeSegment];
      if(!b||(b[0]-a[0])*Math.sin(state.yaw)-(b[1]-a[1])*Math.cos(state.yaw)<=0)return null;
      const along=Math.min(route.total,routeProgress+distance);
      let i=routeSegment;
      while(i<points.length-1&&routeLengths[i]<along)i++;
      const t=(along-routeLengths[i-1])/(routeLengths[i]-routeLengths[i-1]);
      const x=points[i-1][0]+(points[i][0]-points[i-1][0])*t;
      const z=points[i-1][1]+(points[i][1]-points[i-1][1])*t;
      return Math.hypot(x-state.x,z-state.z)<=distance+25?[x,z]:null;
    }

    function trafficOverlap(x,z,yaw,layer,other,halfLength,halfWidth,bodyHeight){
      halfLength ??= playerBody().halfLength;
      halfWidth ??= playerBody().halfWidth;
      bodyHeight ??= playerBody().height;
      if(other.active===false||!intersects(x,z,yaw,halfLength,halfWidth,other))return false;
      const otherLayer=other.layer||0;
      if(layer===otherLayer)return true;
      if(!groundHeight?.surface)return false;
      const playerY=groundHeight.surface(x,z,layer),otherY=groundHeight.surface(other.x,other.z,otherLayer);
      return playerY<otherY+(other.height??(other.kind==='bus'?4.45:1.75))&&otherY<playerY+bodyHeight;
    }
    // Traffic, spawn positions and passenger stops still use the solid map.
    function drivingObstacle(x, z, yaw, layer, levels, checkDeck = true) {
      return obstructed(x, z, yaw, layer, levels, layer !== 0, checkDeck, playerBody(), true);
    }
    // If neither gear can clear an edge, straighten the taxi on this same span.
    // Check the body throughout the correction, including stationary traffic.
    function freeDeckEdge(direction) {
      const {halfLength: L, halfWidth: W} = playerBody();
      const {x,z,yaw,layer} = state, bit = levelBit(layer);
      const backX=x-direction*.10*Math.sin(yaw), backZ=z+direction*.10*Math.cos(yaw);
      if (drivingObstacle(backX,backZ,yaw,layer,levelsAt(backX,backZ,layer)) !== 'deck') return;
      const hit=roadAtLevel(x,z,bit);
      // On a fork the graph centreline can be on the other side of the nose.
      if (!hit || hit.segment.road.fork || hit.distance > hit.segment.half + W) return;
      const s=hit.segment, forward=Math.sin(yaw)*s.dx-Math.cos(yaw)*s.dz>=0?1:-1;
      const roadYaw=Math.atan2(s.dx*forward,-s.dz*forward);
      const turn=Math.atan2(Math.sin(roadYaw-yaw),Math.cos(roadYaw-yaw));
      const limit=Math.min(hit.distance,2*W+.25);
      for(let shift=0; ; shift=Math.min(shift+.20,limit)){
        const t=hit.distance?shift/hit.distance:0, dx=(hit.x-x)*t, dz=(hit.z-z)*t;
        const tx=x+dx,tz=z+dz;
        if (!drivingObstacle(tx,tz,roadYaw,layer,bit)) {
          const steps=Math.max(1,Math.ceil((shift+L*Math.abs(turn))/.20));
          for(let i=0;i<=steps;i++){
            const u=i/steps, px=x+dx*u,pz=z+dz*u,angle=yaw+turn*u;
            if(drivingObstacle(px,pz,angle,layer,bit,false) ||
              traffic.some(other=>trafficOverlap(px,pz,angle,layer,other))) return;
          }
          Object.assign(state,{x:tx,z:tz,yaw:roadYaw,steer:0});
          collisionTime=0;state.collisionKind='';
          return;
        }
        if(shift>=limit) return;
      }
    }
    function substep(dt, inputs) {
      const throttle = clamp(Number(inputs.throttle || 0), 0, 1), brake = clamp(Number(inputs.brake || 0), 0, 1);
      const steerInput = clamp(Number(inputs.right || 0) - Number(inputs.left || 0), -1, 1);
      const handbrake = Boolean(inputs.handbrake);
      const speed = Math.abs(state.speed);
      const profile = handling[state.vehicle?.id] ?? handling.comfort;
      state.driveDemand = brake && state.speed>0 ? -2*brake : throttle || (speed>1 ? -.12 : 0);
      const desired = steerInput * (0.62 / (1 + speed * 0.09));
      const steeringRate = steerInput ? 1.24 / (1 + Math.min(0.30, speed * 0.017)) : 2.6;
      state.steer += clamp(desired - state.steer, -steeringRate * dt, steeringRate * dt);
      const v = pedalSpeed(state.speed,dt,throttle,brake,handbrake,reverseDelay<=0,profile);
      if (!handbrake) {
        if (!brake) reverseDelay=0;
        else if (state.speed>0.02) reverseDelay=.30;
        else if (reverseDelay>0) reverseDelay-=dt;
      }
      if (v === 0) { state.speed = 0; deckBlockedTime=0; return; }
      const yawRate = v / (profile.wheelbase ?? 2.68) * Math.tan(state.steer);
      const newYaw = state.yaw + clamp(yawRate, -1.72, 1.72) * dt;
      const middle = (state.yaw + newYaw) / 2;
      const x = state.x + Math.sin(middle) * v * dt, z = state.z - Math.cos(middle) * v * dt;
      const levels = levelsAt(x, z, state.layer);
      const layer = drivingLayer(x, z, levels);
      const obstacle = drivingObstacle(x, z, newYaw, layer, levels)
        || (traffic.some(other=>trafficOverlap(x,z,newYaw,layer,other)) ? "traffic" : "");
      if (obstacle) {
        state.speed = 0;
        if (Math.abs(v) > 0.35 || !collisionTime) { collisionTime = 0.65; state.collisionKind = obstacle; }
        if(obstacle==='deck' && state.layer>0 && (throttle||brake) && speed<.1){
          deckBlockedTime+=dt;
          if(deckBlockedTime>=.4){deckBlockedTime=0;freeDeckEdge(Math.sign(v));}
        }else deckBlockedTime=0;
        return;
      }
      deckBlockedTime=0;
      Object.assign(state, { x, z, yaw: Math.atan2(Math.sin(newYaw), Math.cos(newYaw)), speed: v, layer });
      state.odometer += Math.abs(v * dt);
      state.gear = v < -0.01 ? "R" : "D";
    }

    function step(dt, inputs = {}) {
      if (state.taxi?.exploring && state.collisionKind === "post") collisionTime = 0;
      const elapsed = clamp(Number(dt) || 0, 0, 0.15);
      const count = Math.ceil(elapsed * 90);
      for (let i = 0; i < count; i++) substep(elapsed / count, inputs);
      collisionTime = Math.max(0, collisionTime - elapsed);
      state.collision = collisionTime > 0;
      if (!state.collision) state.collisionKind = "";
      streetTimer -= elapsed;
      if (streetTimer <= 0) { updateStreet(); streetTimer = 0.15; }
      updateRoute(elapsed);
      return state;
    }
    reset();
    return { state, places, step, reset, atBoundaryReturn, returnFromBoundary, addPost, addStructure, cameraRange, get body() { return playerBody(); }, nearestRoad, currentRoadAnchor, mapPoint, shortestRoadDistance, quoteDistance, previewRoute, navigate, routeAhead, trafficOverlap, rules,
      // Ambient traffic still follows the carriageway through bends and junctions.
      canOccupy(x, z, yaw, layer = 0, onCarriageway = true, vehicle = playerBody()) {
        return !obstructed(x, z, yaw, layer, levelsAt(x,z,layer), onCarriageway || layer !== 0, true, vehicle);
      },
      setTraffic(vehicles) { traffic = vehicles; }, cancelRoute() { route = null; }, get route() { return route; } };
  }
  global.HKDriving = { create, footprint, intersects, roadSpeedLimit, performanceFigures };
})(typeof window === "object" ? window : globalThis);
