/* Ambient left-hand traffic, generated on the same directed OSM network as the taxi. */
(function (global) {
  "use strict";
  const colours = ["#557a88", "#d2c8ae", "#f1efe0", "#31464e", "#738579", "#51667a"];
  // One shared fleet. The last column spreads night service over near,
  // middle and far slots without changing the model of a moving vehicle.
  const fleet = [
    ['bus','kmb', 0], ['comfort',null,1], ['modely','#e6e8eb',10], ['sedan',null,2],
    ['sedan',null,16], ['hybrid',null,18], ['sedan',null,14],
    ['sedan',null,3], ['bus','citybus',21], ['mifa7',null,4], ['modely','#244888',5],
    ['minibus','green',11], ['sedan',null,22], ['comfort',null,15], ['minibus','red',6],
    ['modely','#20242b',17], ['bus','kmb',12], ['hybrid',null,7], ['sedan',null,13],
    ['modely','#a31f33',8], ['sedan',null,20], ['mifa7',null,23], ['minibus','green',19],
    ['modely','#8a929a',24], ['bus','kmb',25], ['comfort',null,9]
  ];
  // Game minutes, interpolated across midnight. Peak = the original 26.
  const demand = [[0,13],[120,10],[300,10],[360,16],[450,26],[570,26],
    [660,20],[900,20],[1020,26],[1170,26],[1260,19],[1380,14],[1440,13]];
  function targetCount(minutes) {
    if (!Number.isFinite(minutes)) return fleet.length;
    const t = (minutes % 1440 + 1440) % 1440;
    for (let i=1; i<demand.length; i++) {
      const [end,b] = demand[i], [start,a] = demand[i-1];
      if (t <= end) return Math.round(a+(b-a)*(t-start)/(end-start));
    }
  }
  const drawDistance = 380, recycleDistance = 470;
  const braking = 2.9; // comfortable deceleration in m/s²
  const key = p => p[0] + "/" + p[1];
  const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

  function roadGraph(map, rules) {
    const edges = [], junctions = new Map();
    for (const road of map.roads) {
      if ((road.l < 0 && !road.underpass) || (road.cls === "service" && !road.franchisedBusLane)) continue;
      const lanes = Math.max(1, Number(road.lanes) || (road.one ? 1 : 2));
      // A shared single track offers no separate return lane. Until passing
      // places are mapped, keep ambient through traffic on other streets.
      // Player access and taxi routing still use the original road graph.
      if (!road.one && lanes === 1) continue;
      const half = road.w / 2;
      const speedLimit = global.HKDriving.roadSpeedLimit(road);
      const laneWidth = road.w / lanes, laneCount = road.one ? lanes : Math.max(1, Math.floor(lanes / 2));
      for (let i = 1; i < road.p.length; i++) {
        if (Number(road.one) !== -1) add(road.p[i - 1], road.p[i], i);
        if (Number(road.one) !== 1) add(road.p[i], road.p[i - 1], -i);
      }
      function add(a, b, index) {
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 0.08) return;
        const dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len;
        const edge = { id: edges.length, a, b, len, dx, dz, road, half, laneWidth, laneCount, speedLimit, token: rules.token(road, index) };
        const start = key(a);
        if (!junctions.has(start)) junctions.set(start, []);
        junctions.get(start).push(edge); edges.push(edge);
      }
    }
    return { edges, junctions };
  }

  function compileAccess({edges, junctions}, rules) {
    const masks = new Uint8Array(edges.length);
    for (const mode of [1, 2, 4]) {
      const predecessors = new Map(), exits = new Uint16Array(edges.length), dead = [];
      const allowed = edge => (mode !== 2 || edge.road.w >= 5.8 || edge.road.franchisedBusLane) && !(rules.access(edge.road) & mode);
      for (const edge of edges) {
        if (!allowed(edge)) continue;
        const state = rules.advance(0, edge.token, mode);
        for (const next of junctions.get(key(edge.b)) || []) {
          if (!allowed(next) || edge.dx * next.dx + edge.dz * next.dz <= -.74 || rules.advance(state, next.token, mode) < 0) continue;
          exits[edge.id]++;
          if (!predecessors.has(next.id)) predecessors.set(next.id, []);
          predecessors.get(next.id).push(edge.id);
        }
        if (!exits[edge.id]) dead.push(edge.id);
      }
      // Removing one dead end only affects ways that could turn into it.
      for (let i = 0; i < dead.length; i++) {
        for (const id of predecessors.get(dead[i]) || []) if (--exits[id] === 0) dead.push(id);
      }
      for (let id = 0; id < exits.length; id++) if (exits[id]) masks[id] |= mode;
    }
    return masks;
  }

  // Include geometry, order and turn restrictions so a changed district or a
  // custom map can always fall back to compiling the same legal network.
  function signature(map) {
    let hash = 2166136261;
    const mix = n => { hash = Math.imul(hash ^ n, 16777619); };
    const string = s => { for (let i = 0; i < s.length; i++) mix(s.charCodeAt(i)); };
    for (const road of map.roads) {
      string(String(road.id)); string(road.cls);
      mix(road.l); mix(road.one); mix(road.lanes); mix(road.w * 1000); mix(Boolean(road.underpass));
      mix(Boolean(road.fork)); mix(Boolean(road.surveyMesh)); mix(Boolean(road.bore)); mix(Boolean(road.franchisedBusLane)); mix(road.p.length);
      for (const [x, z] of road.p) { mix(Math.round(x * 1000)); mix(Math.round(z * 1000)); }
    }
    string(JSON.stringify(map === global.HKMAP ? global.HKTurnData : map.turnData) || '');
    return hash >>> 0;
  }

  function create(map, sim, signals, minutes) {
    const rules = sim.rules, graph = roadGraph(map, rules), { edges, junctions } = graph;
    const vehicles = [], tracks = [];
    const tramService=map===global.HKMAP ? global.HKTrams?.create(sim,signals) : null;
    const trams=tramService?.vehicles||[];
    let rng = 18277633;
    function random() {
      rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
      return rng / 4294967296;
    }
    // Only a third distinct arm affects conflict checks. Count inbound-only
    // approaches too, then discard the neighbour strings before driving.
    const arms = new Map(), branching = new Set();
    function registerArm(id, neighbour) {
      if (branching.has(id)) return;
      const pair = arms.get(id);
      if (!pair) arms.set(id, {first: neighbour, second: null});
      else if (neighbour !== pair.first && neighbour !== pair.second) {
        if (pair.second === null) pair.second = neighbour;
        else { branching.add(id); arms.delete(id); }
      }
    }
    for (const edge of edges) {
      const a = key(edge.a), b = key(edge.b);
      registerArm(a, b);
      registerArm(b, a);
    }
    arms.clear();
    const data = map === global.HKMAP && global.HKStreetLayout;
    const packed = data && data.signature === signature(map) ? atob(data.modes) : '';
    const masks = packed.length === edges.length ? Uint8Array.from(packed, ch => ch.charCodeAt(0)) : compileAccess(graph, rules);
    // Tunnel lanes remain in the route graph. Only vehicles that drive in
    // through a portal may occupy them, including after a reset or teleport.
    const span = 160, spawnCells = new Map();
    let padding = 0;
    for (const edge of edges) {
      const road = edge.road;
      if (road.l < 0 || road.bore || road.underpass || road.covered) continue;
      if (!masks[edge.id] || edge.len < 7) continue;
      padding = Math.max(padding, edge.half);
      const mid = edge.len / 2;
      const x = Math.floor((edge.a[0] + edge.dx * mid) / span);
      const z = Math.floor((edge.a[1] + edge.dz * mid) / span);
      const cell = x + "/" + z;
      if (!spawnCells.has(cell)) spawnCells.set(cell, []);
      spawnCells.get(cell).push(edge);
    }
    let lastCell, localEdges;
    function nearbyEdges(player, far) {
      const x = Math.floor(player.x/span), z = Math.floor(player.z/span);
      const n = Math.ceil((far+padding)/span), cell = x + "/" + z + "/" + n;
      if (lastCell !== cell) {
        lastCell = cell;
        localEdges = [];
        for (let i=x-n; i<=x+n; i++) for (let j=z-n; j<=z+n; j++) {
          const entries = spawnCells.get(i + "/" + j);
          if (entries) localEdges.push(...entries);
        }
        localEdges.sort((a,b)=>a.id-b.id);
      }
      return localEdges;
    }
    const mode = { taxi: 1, bus: 2, sedan: 4, minibus: 4 };
    function lane(edge, along, vehicle) {
      const index = Math.min(edge.laneCount - 1, Math.floor(vehicle.laneChoice * edge.laneCount));
      const side = edge.half - edge.laneWidth * (index + 0.5);
      return { x: edge.a[0] + edge.dx * along + edge.dz * side,
        z: edge.a[1] + edge.dz * along - edge.dx * side, edge };
    }
    function chooseNext(edge, vehicle, state) {
      const candidates = [];
      let sum = 0;
      for (const next of junctions.get(key(edge.b)) || []) {
        const dot = edge.dx * next.dx + edge.dz * next.dz;
        if (rules.advance(state, next.token, mode[vehicle.kind]) < 0) continue;
        if (dot < -0.74 || !(masks[next.id] & mode[vehicle.kind])) continue;
        const bending = Math.max(0.06, (dot + 1) / 2);
        const continuous = edge.road.id === next.road.id || (edge.road.en && edge.road.en === next.road.en);
        const weight = (continuous ? 4 : 1) * (0.21 + bending * bending) * (next.road.cls.endsWith("_link") ? 0.55 : 1);
        sum += weight; candidates.push({ next, sum });
      }
      const ticket = random() * sum;
      return candidates.find(c => c.sum >= ticket)?.next;
    }
    function append(track, p) {
      p.turnState ??= track.turnState;
      if (distance(track.points.at(-1), p) > 0.045) track.points.push(p);
    }
    function extend(track, vehicle) {
      if (track.atEnd || track.points.length - track.index > 23) return;
      if (track.index > 0) { track.points.splice(0, track.index); track.index = 0; }
      // Cut back both approaches and join lane tangents across each OSM node.
      // Limiting trim to 38% leaves space on very short junction links.
      for (let run = 0; run < 18 && track.points.length < 44; run++) {
        const edge = track.edge, next = chooseNext(edge, vehicle, track.turnState);
        if (!next) { append(track, lane(edge, edge.len, vehicle)); track.atEnd = true; return; }
        const dot = Math.max(-1, Math.min(1, edge.dx * next.dx + edge.dz * next.dz));
        const trim = (vehicle.kind === "bus" ? 10 : vehicle.kind === "minibus" ? 8.5 : 6.8) * (0.26 + 0.74 * Math.sqrt((1 - dot) / 2));
        const tail = Math.min(trim, edge.len * 0.38, edge.len - track.along);
        const head = Math.min(trim, next.len * 0.38);
        const nextTurn = rules.advance(track.turnState, next.token, mode[vehicle.kind]);
        const a = lane(edge, edge.len - tail, vehicle), b = lane(next, head, vehicle);
        append(track, a);
        const span = distance(a, b), handle = span * 0.39;
        const c = { x: a.x + edge.dx * handle, z: a.z + edge.dz * handle };
        const d = { x: b.x - next.dx * handle, z: b.z - next.dz * handle };
        const samples = Math.max(2, Math.ceil(span / 1.1));
        const conflictNode = branching.has(key(edge.b)) || edge.laneCount !== next.laneCount || dot < .74;
        for (let j = 1; j <= samples; j++) {
          const t = j / samples, u = 1 - t;
          const junctionRadius = conflictNode && j === Math.ceil(samples / 2) ? Math.max(4, edge.half, next.half) : 0;
          append(track, { junctionRadius, x: u*u*u*a.x + 3*u*u*t*c.x + 3*u*t*t*d.x + t*t*t*b.x,
            z: u*u*u*a.z + 3*u*u*t*c.z + 3*u*t*t*d.z + t*t*t*b.z, turnState: t < 0.5 ? track.turnState : nextTurn, edge: t < 0.5 ? edge : next });
        }
        track.turnState = nextTurn;
        track.edge = next; track.along = head;
      }
    }
    function sample(track, forward) {
      let index = track.index, offset = track.offset + forward;
      while (index + 1 < track.points.length) {
        const a = track.points[index], b = track.points[index + 1], len = distance(a, b);
        if (offset < len) return { x: a.x + (b.x - a.x) * offset / len, z: a.z + (b.z - a.z) * offset / len,
          yaw: Math.atan2(b.x - a.x, a.z - b.z), index, offset, turnState: a.turnState, edge: a.edge };
        offset -= len; index++;
      }
      return null;
    }
    function spawn(vehicle, player, near, far, recycling = false) {
      const eligible = [];
      let sum = 0;
      for (const edge of nearbyEdges(player, far)) {
        if (!(masks[edge.id] & mode[vehicle.kind])) continue;
        if (edge.len < (vehicle.kind === "bus" ? 15 : 7) || (vehicle.kind === "bus" && edge.road.w < 7)) continue;
        if (vehicle.kind === "minibus" && (edge.len < 10 || edge.road.w < 5.8)) continue;
        const mid = lane(edge, edge.len / 2, vehicle), radius = distance(mid, player);
        if (radius < near || radius > far) continue;
        sum += Math.min(edge.len, 75);
        eligible.push({ edge, sum });
      }
      if (!eligible.length) return false;
      for (let trial = 0; trial < 60; trial++) {
        const ticket = random() * sum, edge = eligible.find(e => e.sum >= ticket).edge;
        const along = (0.2 + random() * 0.4) * edge.len;
        const pos = lane(edge, along, vehicle), gap = distance(pos, player);
        if (recycling && (gap < near || gap > far)) continue;
        const yaw = Math.atan2(edge.dx, -edge.dz);
        if (gap < 14 || trams.some(v=>v.active && distance(v,pos)<14) || vehicles.some(v => v !== vehicle && v.active !== false && distance(v, pos) < 14)
          || !sim.canOccupy(pos.x, pos.z, yaw, edge.road.l, true, vehicle)) continue;
        const speed = 3.5 + 2.6 * random();
        Object.assign(vehicle, { active: true, x: pos.x, z: pos.z, yaw, layer: edge.road.l, speed, waitingForSignal: null, amberDecision: null });
        const track = { turnState: rules.advance(0, edge.token, mode[vehicle.kind]), edge, along, points: [pos], offset: 0, index: 0, atEnd: false, stopped: 0 };
        pos.turnState = track.turnState;
        tracks[vehicle.id] = track;
        extend(track, vehicle);
        return true;
      }
      return false;
    }
    const player = sim.state;
    let target = targetCount(minutes);
    for (const [i, [model, variant, priority]] of fleet.entries()) {
      const kind = ['comfort','hybrid','mifa7'].includes(model) ? 'taxi' : model === 'modely' ? 'sedan' : model;
      const vehicle = { id:i, kind, model, priority, active:false, x:0, z:0, yaw:0, speed:0, layer:0,
        laneChoice: kind === 'bus' ? .12 : random(), ...HKDriving.footprint(model),
        cruiseFraction: kind === 'bus' ? .90 + random() * .09 : .93 + random() * .07 };
      if (kind === 'sedan') vehicle.color = variant || colours[i % colours.length];
      else if (variant) vehicle.operator = variant;
      const da = i < 7 ? [22, 94] : i < 16 ? [84, 204] : [160, 350];
      if (!(player.layer < 0) && priority < target) {
        if (!spawn(vehicle, player, ...da)) spawn(vehicle, player, 15, 500);
      }
      vehicles.push(vehicle);
    }
    const allVehicles=vehicles.concat(trams);
    sim.setTraffic(allVehicles);
    let lastX = player.x, lastZ = player.z, recycleTimer = 0;

    function cruiseSpeed(v, track, dt) {
      const limit = track.points[track.index].edge.speedLimit;
      const cruise = limit * v.cruiseFraction;
      // Check the planned lane, including short links between long, faster roads.
      const stepRoom = v.speed * dt + .1;
      const horizon = v.speed * v.speed / (2 * braking) + stepRoom;
      let ahead = -track.offset;
      for (let i = track.index + 1; i < track.points.length; i++) {
        ahead += distance(track.points[i - 1], track.points[i]);
        if (ahead >= horizon) break;
        const nextLimit = track.points[i].edge.speedLimit;
        if (nextLimit < limit) {
          const lower = nextLimit * v.cruiseFraction;
          return Math.min(cruise, Math.sqrt(lower * lower + 2 * braking * Math.max(0, ahead - stepRoom)));
        }
      }
      return cruise;
    }
    function collide(p, vehicle, player, margin = 0) {
      const level=p.edge.road.l;
      const body={layer:level,x:p.x,z:p.z,yaw:p.yaw,kind:vehicle.kind,height:vehicle.height,halfLength:vehicle.halfLength+margin,halfWidth:vehicle.halfWidth};
      if(sim.trafficOverlap(player.x,player.z,player.yaw,player.layer||0,body))return true;
      return allVehicles.some(other => other !== vehicle && sim.trafficOverlap(p.x,p.z,p.yaw,level,other,
        vehicle.halfLength+margin,vehicle.halfWidth,vehicle.height));
    }
    function tryLaneChange(v, track, player) {
      // Scan early enough to move one lane before a stationary queue.
      const edge = sample(track, 0)?.edge;
      // Keep the lane through a bore. A stopped driver must not send
      // following buses diagonally across both lanes of a narrow tube.
      if (!edge || edge.road.l < 0 || edge.road.bore || edge.laneCount < 2) return;
      let blocked = false;
      for (let d = 8; d < 29; d += 4) {
        const p = sample(track, d);
        if (p && collide(p, v, player, 0.3)) { blocked = true; break; }
      }
      if (!blocked) return;
      const current = Math.min(edge.laneCount - 1, Math.floor(v.laneChoice * edge.laneCount));
      const along = Math.max(0, Math.min(edge.len, (v.x - edge.a[0]) * edge.dx + (v.z - edge.a[1]) * edge.dz));
      for (const index of [current + 1, current - 1]) {
        if (index < 0 || index >= edge.laneCount) continue;
        const vehicle = { ...v, laneChoice: (index + 0.5) / edge.laneCount };
        const anchor = lane(edge, along, vehicle);
        const next = { turnState: sample(track, 0)?.turnState ?? rules.advance(0, edge.token, mode[vehicle.kind]), edge, along, points: [anchor], offset: 0, index: 0, atEnd: false, stopped: 0 };
        anchor.turnState = next.turnState;
        extend(next, vehicle);
        const points = [{ x: v.x, z: v.z, edge, turnState: anchor.turnState }];
        let end;
        for (let d = 2; d <= 22; d += 2) {
          const pose = sample(next, d);
          if (!pose || pose.edge.road.l < 0 || pose.edge.road.bore) break;
          const t = Math.min(1, d / 15), blend = 1 - t * t * (3 - 2 * t);
          pose.x += (v.x - anchor.x) * blend; pose.z += (v.z - anchor.z) * blend;
          const prev = points.at(-1);
          pose.yaw = Math.atan2(pose.x - prev.x, prev.z - pose.z);
          if (collide(pose, v, player, 0.45) || !sim.canOccupy(pose.x, pose.z, pose.yaw, pose.edge.road.l, true, v)) break;
          points.push(pose); end = pose;
        }
        if (points.length !== 12) continue;
        next.points = points.concat(next.points.slice(end.index + 1));
        v.laneChoice = vehicle.laneChoice; tracks[v.id] = next;
        return;
      }
    }
    // Very short OSM links can make the centre of an offset lane double back
    // during a turn. Rejoin the same legal turn along a swept, continuous arc.
    function repairBend(v, track, player) {
      const here = sample(track, 0);
      if (!here) return;
      for (const reach of [1.5, 2.5, 4, 7, 11, 15]) {
        const end = sample(track, reach);
        if (!end || end.edge.road.l !== here.edge.road.l) continue;
        const span = distance(v, end);
        if (span < Math.max(1, reach * .33) || span > reach + .1) continue;
        // Compare against the turn's pavement corridor. Equal fractions of a
        // folded lane and a smooth arc need not represent the same location.
        const original = [here, ...track.points.slice(here.index + 1, end.index + 1), end];
        if (original.some(p => p.edge.road.l !== here.edge.road.l)) continue;
        const segments = original.slice(1).map((b, i) => {
          const a = original[i], dx = b.x - a.x, dz = b.z - a.z;
          return { a, dx, dz, lengthSq: Math.max(.00001, dx * dx + dz * dz) };
        });
        function withinLane(x, z) {
          return segments.some(({ a, dx, dz, lengthSq }) => {
            const vx = x - a.x, vz = z - a.z;
            const t = Math.max(0, Math.min(1, (vx * dx + vz * dz) / lengthSq));
            return Math.hypot(vx - t * dx, vz - t * dz) <= 2.2;
          });
        }
        const handle = span / 3;
        const chord = Math.atan2(end.x - v.x, v.z - end.z);
        const turn = Math.atan2(Math.sin(chord - v.yaw), Math.cos(chord - v.yaw));
        for (const adjust of [0, .22, .44]) {
          const yaw = v.yaw + Math.max(-adjust, Math.min(adjust, turn));
          const cx = v.x + Math.sin(yaw) * handle, cz = v.z - Math.cos(yaw) * handle;
          const dx = end.x - Math.sin(end.yaw) * handle, dz = end.z + Math.cos(end.yaw) * handle;
          const arc = [here], parts = Math.ceil(reach / .18);
          for (let i = 1; i <= parts; i++) {
            const t = i / parts, u = 1 - t, at = sample(track, t * reach);
            const x = u*u*u*v.x + 3*u*u*t*cx + 3*u*t*t*dx + t*t*t*end.x;
            const z = u*u*u*v.z + 3*u*u*t*cz + 3*u*t*t*dz + t*t*t*end.z;
            const last = arc.at(-1), yaw = Math.atan2(x - last.x, last.z - z);
            const p = { ...at, x, z, yaw };
            if (!withinLane(x, z) ||
                !sim.canOccupy(last.x, last.z, yaw, at.edge.road.l, true, v) ||
                !sim.canOccupy(x, z, yaw, at.edge.road.l, true, v) || collide(p, v, player)) break;
            for (let n = last.index + 1; n <= at.index; n++) {
              if (track.points[n].junctionRadius) p.junctionRadius = track.points[n].junctionRadius;
            }
            arc.push(p);
          }
          if (arc.length !== parts + 1) continue;
          track.points = arc.concat(track.points.slice(end.index + 1));
          track.index = 0; track.offset = 0; track.pass = null; track.ticket = null;
          track.hold = 0; track.blockedByRoad = false; dispatchIn = 0;
          return;
        }
      }
    }
    // Reserve just the planned manoeuvre. Parallel lanes can be used together,
    // whereas crossing paths and two lanes merging into one must take turns.
    const junctionPadding = .55;
    function junctionPlan(v, track) {
      let metres = -track.offset, entry = Infinity, exit = 0, first = null;
      const reach = Math.max(34, stoppingDistance(v) + v.halfLength + 10);
      for (let i = track.index + 1; i < track.points.length; i++) {
        const p = track.points[i];
        metres += distance(track.points[i - 1], p);
        if (metres > (first ? exit + 6 : reach)) break;
        if (!p.junctionRadius) continue;
        const margin = p.junctionRadius + v.halfLength + 1.5;
        if (!first) { first = p; entry = metres - margin; }
        exit = Math.min(reach + 12, Math.max(exit, metres + margin));
      }
      if (!first) return null;
      const path = [], pad = v.halfLength + v.halfWidth + 1;
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let m = Math.max(0, entry); m < exit + 2.6; m += 2.6) {
        const pose = sample(track, Math.min(m, exit));
        if (!pose) break;
        path.push({ at: Math.min(m, exit), x: pose.x, z: pose.z, yaw: pose.yaw, layer: pose.edge.road.l,
          kind: v.kind, height: v.height, halfLength: v.halfLength + junctionPadding, halfWidth: v.halfWidth + .12 });
        x0 = Math.min(x0, pose.x); x1 = Math.max(x1, pose.x);
        z0 = Math.min(z0, pose.z); z1 = Math.max(z1, pose.z);
      }
      if (!path.length) return null;
      return { first, entry, exit, path, x0: x0 - pad, x1: x1 + pad, z0: z0 - pad, z1: z1 + pad };
    }
    function bodyOverlap(a, b, halfLength = a.halfLength) {
      return sim.trafficOverlap(a.x, a.z, a.yaw, a.layer, b, halfLength, a.halfWidth, a.height);
    }
    function conflicts(a, b) {
      if (a.x0 > b.x1 || b.x0 > a.x1 || a.z0 > b.z1 || b.z0 > a.z1) return false;
      return a.path.some(p => b.path.some(q => {
        // Consecutive cars in the same lane already keep their following gap.
        // Two padded ends touching must not make the leader yield to its follower.
        const sharedPadding = Math.cos(p.yaw - q.yaw) > .85 ? junctionPadding : 0;
        return bodyOverlap(p, q, p.halfLength - sharedPadding);
      }));
    }
    function stoppingDistance(v) {
      return v.speed * v.speed / (2 * braking) + v.speed * .3;
    }
    function frontSignal(v) {
      if (v.layer !== 0) return null;
      return signals?.approach(v.x + Math.sin(v.yaw) * v.halfLength, v.z - Math.cos(v.yaw) * v.halfLength, v.yaw, Math.max(47, stoppingDistance(v) + 2));
    }
    let clock = 0, dispatchIn = 0;
    function manageJunctions(player) {
      const requests = [], granted = [];
      for (const v of vehicles) {
        if (v.active === false) continue;
        const track = tracks[v.id];
        track.hold = Infinity;
        const lamp = frontSignal(v);
        const mustStop = lamp && (lamp.phase === 'red' || lamp.phase === 'redAmber' ||
          (lamp.phase === 'amber' && (v.amberDecision?.stop ?? lamp.distance > v.speed * v.speed / 8 + 1.05)));
        if (track.pass) {
          // Give back a pre-entry claim when its owner cannot reach the box.
          // Once inside, retain the claim until the rear clears the exit.
          const beforeEntry = track.passLeft >= track.pass.exit - track.pass.entry - .25;
          const blocked = track.stopped > 3 || (mustStop && lamp.distance <= track.passLeft);
          if (track.passLeft > 0 && !(beforeEntry && blocked)) {
            const pass = track.pass, progress = pass.exit - track.passLeft;
            if (progress > pass.path[0].at) {
              // Keep the current body and the remaining sweep. The rear clears
              // already-travelled pavement progressively, even on long turns.
              while (pass.path.length > 1 && pass.path[1].at <= progress) pass.path.shift();
              Object.assign(pass.path[0], { at: progress, x: v.x, z: v.z, yaw: v.yaw, layer: v.layer });
            }
            granted.push(pass);
            continue;
          }
          track.pass = null;
        }
        const plan = junctionPlan(v, track);
        if (!plan) { track.ticket = null; continue; }
        if (track.ticket?.first !== plan.first) track.ticket = { first: plan.first, at: clock };
        track.hold = Math.max(0, plan.entry);
        if (plan.entry > Math.max(3, v.speed * 1.25, stoppingDistance(v)) || (mustStop && lamp.distance <= plan.exit)) continue;
        requests.push({ v, track, plan });
      }
      requests.sort((a, b) => a.track.ticket.at - b.track.ticket.at || a.plan.entry - b.plan.entry || a.v.id - b.v.id);
      const taxi = { x: player.x, z: player.z, yaw: player.yaw, layer: player.layer || 0, kind: 'taxi', ...sim.body };
      for (const { v, track, plan } of requests) {
        if (granted.some(other => conflicts(plan, other))) continue;
        // A downstream queue keeps the box clear until a whole vehicle fits.
        if (plan.path.some(p => bodyOverlap(p, taxi) || allVehicles.some(other => other !== v && bodyOverlap(p, other)))) continue;
        track.hold = Infinity;
        track.pass = plan;
        track.passLeft = plan.exit;
        track.ticket = null;
        granted.push(plan);
      }
    }
    let exitIndex = vehicles.length, exitTimer = 0;
    function canRecycle(v, radius, keep) {
      return radius > recycleDistance ||
        (radius > keep && tracks[v.id].stopped > 19 && v.waitingForSignal == null);
    }
    function step(dt, player = sim.state, gameMinutes) {
      if (gameMinutes !== undefined) target = targetCount(gameMinutes);
      dt = Math.min(0.15, Math.max(0, dt));
      if (!dt) return;
      const teleport = Math.hypot(player.x - lastX, player.z - lastZ) > 35;
      lastX = player.x; lastZ = player.z;
      recycleTimer -= dt;
      const recycle = recycleTimer <= 0;
      if (recycle) recycleTimer = 0.8;
      tramService?.step(dt,player,allVehicles);
      clock += dt; dispatchIn -= dt;
      if (dispatchIn <= 0 || teleport) { manageJunctions(player); dispatchIn = .22; }
      // Do not feed a queue from behind while the player is underground.
      // Keep simulating the existing fleet, including cars leaving the bore.
      const underground = player.layer < 0;
      // A long crossing can leave the entire pool on the opposite shore.
      // After emerging, refill beyond sight one slot at a time.
      if (underground) { exitIndex = 0; exitTimer = 0; }
      const emerging = !underground && exitIndex < vehicles.length;
      exitTimer -= dt;
      // Recycle at most one slot per interval, even if time skips a shift.
      // Teleports on the surface rebuild the scene, never the portal queue.
      const reset = teleport && !underground && !emerging;
      for (const v of vehicles) {
        const radius = distance(v, player);
        const wanted = v.priority < target;
        if (emerging && exitTimer <= 0 && vehicles[exitIndex] === v) {
          exitIndex++;
          if (wanted && (!v.active || canRecycle(v, radius, drawDistance))) {
            spawn(v, player, drawDistance + 12, recycleDistance - 12, true);
            exitTimer = .24;
          }
        }
        if (teleport && radius < 12) v.active = false;
        if (!wanted) {
          if (!underground && (reset || radius > drawDistance)) v.active = false;
        } else if (reset) {
          if (!v.active || radius > 175) spawn(v, player, v.id < 7 ? 22 : 90, v.id < 7 ? 100 : 330);
        } else if (recycle && !underground && !emerging && exitTimer <= 0 && (!v.active || canRecycle(v, radius, 130))) {
          if (spawn(v, player, drawDistance + 12, recycleDistance - 12, true)) exitTimer = .24;
        }
        if (!v.active) continue;
        let track = tracks[v.id];
        extend(track, v);
        const signal = frontSignal(v);
        if (recycle && track.stopped > 1 && track.blockedByRoad) repairBend(v, track, player);
        if (recycle && !track.pass && !track.ticket && (!signal || signal.distance > 21)) { tryLaneChange(v, track, player); track = tracks[v.id]; }
        const speed = v.speed;
        let desired = cruiseSpeed(v, track, dt);
        const bendDistance = Math.max(v.halfLength, speed * 1.3);
        const tangent = sample(track, bendDistance);
        if (tangent) {
          const bend = Math.abs(Math.atan2(Math.sin(tangent.yaw - v.yaw), Math.cos(tangent.yaw - v.yaw)));
          // Approximate turn radius from the change of heading. A tight turn
          // needs the same cornering speed whichever road it connects to.
          if (bend > .01) desired = Math.min(desired, Math.sqrt(2.4 * bendDistance / bend));
        }
        // Leave room to reverse after a stop in a bore.
        const gap = (v.layer < 0 ? 6 : 2) + speed * 0.35;
        const lookahead = Math.max(9, gap + speed * speed / 6);
        for (let ahead = 1; ahead <= lookahead + 2.5; ahead += 2.5) {
          const p = sample(track, ahead);
          if (!p || collide(p, v, player, 0.14)) {
            desired = Math.min(desired, Math.sqrt(6 * Math.max(0, ahead - 1.25 - gap))); break;
          }
        }

        let stopRoom = track.hold ?? Infinity;
        v.waitingForSignal = null;
        if (signal) {
          if (v.amberDecision?.id !== signal.head.id || signal.phase !== "amber") v.amberDecision = null;
          if (signal.phase === "amber" && !v.amberDecision) {
            // Once a front bumper has committed, continue during amber only
            // when the driver could not bring the vehicle to a safe stop.
            v.amberDecision = { id: signal.head.id, stop: signal.distance > speed * speed / 8 + 1.05 };
          }
          if (signal.phase === "red" || signal.phase === "redAmber" || v.amberDecision?.stop) {
            stopRoom = Math.min(stopRoom, Math.max(0, signal.distance - 0.95));
            v.waitingForSignal = signal.head.id;
          }
        } else { v.amberDecision = null; }
        desired = Math.min(desired, Math.sqrt(2 * braking * stopRoom));
        const rate = desired < speed ? 4.3 : v.kind === "bus" ? 1.1 : 1.6;
        v.speed += Math.max(-rate * dt, Math.min(rate * dt, desired - speed));
        if (stopRoom < .045) v.speed = 0;
        const advance = Math.min(stopRoom, v.speed * dt);
        const pose = sample(track, advance);
        const free = pose && !collide(pose, v, player);
        track.blockedByRoad = free && !sim.canOccupy(pose.x, pose.z, pose.yaw, pose.edge.road.l, true, v);
        if (free && !track.blockedByRoad) {
          v.x = pose.x; v.z = pose.z; v.yaw = pose.yaw; v.layer = pose.edge.road.l;
          track.index = pose.index; track.offset = pose.offset;
          if (track.pass) track.passLeft -= advance;
          if (Number.isFinite(track.hold)) track.hold = Math.max(0, track.hold - advance);
        } else { v.speed = 0; }
        track.stopped = v.speed < 0.3 ? track.stopped + dt : 0;
      }
    }
    return { vehicles:allVehicles, step };
  }
  global.HKTraffic = { create, drawDistance, targetCount, signature, bake(map, sim) {
    return { signature: signature(map), modes: compileAccess(roadGraph(map, sim.rules), sim.rules) };
  } };
})(typeof window === "object" ? window : globalThis);
