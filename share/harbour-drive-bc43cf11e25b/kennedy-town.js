// Merge the western island shoreline and its cross-harbour road connection.
(() => {
  const data=HKKennedyTown,north=HKNorth,map=HKMAP;
  // Shau Kei Wan Typhoon Shelter. Paired sea / basin edges in metres,
  // simplified from OSM 196853717, 196853724 and 4974770. Keep these off
  // the terrain and routing masks: the three heads have separate fairways.
  const arms=[
    [[5823,1204,5830,1214],[5833,1193,5843,1202],[5891,1135,5902,1143],[5904,1125,5910,1132]],
    [[5896,1214,5904,1224],[5902,1208,5913,1218],[5943,1169,5954,1181],[5971,1152,5979,1165],
     [6000,1139,6005,1154],[6018,1134,6021,1150],[6050,1131,6050,1147],[6087,1132,6087,1148],[6094,1136,6094,1144]],
    [[5967,1049,5964,1061],[5977,1045,5972,1067],[6013,1061,6002,1084],[6027,1064,6026,1087],
     [6075,1063,6074,1087],[6098,1063,6096,1089],[6129,1069,6122,1094],[6156,1079,6148,1100],
     [6235,1115,6226,1132],[6301,1145,6293,1163],[6380,1177,6370,1198],[6456,1207,6445,1233],
     [6510,1235,6498,1259],[6557,1278,6537,1290],[6565,1288,6550,1307]]
  ];
  data.skwShelter=arms.map(rows=>{
    const sections=rows.map(([x,z,a,b])=>{
      const t=2.4/Math.hypot(a-x,b-z);
      const at=f=>[x+(a-x)*f,z+(b-z)*f];
      return [at(0),at(.5-t),at(.5+t),at(1)];
    });
    const outline=(i,j)=>sections.map(s=>s[i]).concat(sections.map(s=>s[j]).reverse());
    return {sections,p:outline(0,3),crest:outline(1,2)};
  });
  // The station podium already encloses this duplicate, coplanar tower record.
  // The procedural grandstands replace the survey's solid stadium shell.
  data.buildings=data.buildings.filter(b=>b.id!==14255124&&b.n!=='小西灣運動場');
  // The upper depot shell starts above its wider loading podium.
  const garage=data.buildings.find(b=>b.id===14297066);
  if(garage){
    garage.base=16.6;
    garage.basePD=20.6;
    garage.h=garage.top-garage.basePD;
  }
  // Chamfer the inside corner of Peel Street / Mosque Street. Keep the
  // drawn footprint and the swept collision boundary identical on this bend.
  const kinHing=data.buildings.find(b=>b.id===14065267);
  if(kinHing?.p.length===5)kinHing.p.splice(1,1,[-1939.1,1718.5],[-1938.2,1721.64],[-1934,1726.5]);
  for(const key of ['roads','buildings','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals','land']){
    north[key].push(...data[key]);
  }
  for(const [key,items] of Object.entries(data.nodes))north.nodes[key].push(...items);
  // The short stub west of Tsat Tsz Mui Road cannot accommodate a
  // U-turn. Approach the westbound exit at Westlands inside the apron.
  data.roads.find(r=>r.osm===157811801).noTurnaround=true;
  data.roads.find(r=>r.osm===699493609).turnIn={
    from:[4439.8,1128.9],via:[[4442,1132],[4442.2,1134.4],[4440.2,1136.3]],turn:'right',reach:9
  };
  // At the Hung Hom portal the approach centrelines are 10 m apart.
  // Match the island lane widths so the flared northbound mouth and its
  // jamb leave space for the outside southbound lane.
  for(const [id,w] of [[45740986,12.4],[45740459,6.3],[247846256,6.3]]){
    north.roads.find(r=>r.id===id).w=w;
    north.decks.find(d=>d.id===id).w=w;
  }
  // A crossing is one directed sequence, even where OSM changes lane count
  // or two terrain sheets meet. Share grades with the tyre/route sampler.
  {
    const tubes=north.roads.filter(r=>r.bore&&[-5,-7,-13].includes(r.l));
    const start=new Map(),end=new Set(),decks=new Map(north.decks.map(d=>[d.id,d]));
    const key=p=>p[0]+','+p[1];
    for(const r of tubes){
      start.set(key(r.profile[0]),r);
      end.add(key(r.profile.at(-1)));
    }
    for(const first of tubes){
      if(end.has(key(first.profile[0])))continue;
      const samples=[],chain=[];
      let distance=0,origin;
      for(let r=first;r;r=start.get(key(r.profile.at(-1)))){
        chain.push(r);
        if(r.covered){
          origin??=distance;
          r.boreStation=distance-origin;
          r.tunnelPavement=true;
        }
        for(const point of r.profile){
          const last=samples.at(-1);
          if(last&&key(point)===key(last.p)){
            last.peer=point;
            continue;
          }
          if(last)distance+=Math.hypot(point[0]-last.p[0],point[1]-last.p[1]);
          samples.push({p:point,s:distance,y:point[2]});
        }
      }
      // The old terrain fit repeatedly dipped under short above-ground
      // structures then rose back up. Ease the four ramps from each bank,
      // keeping the road ends and the EHC survey fixed.
      if(first.l!==-13){
        for(const rows of [samples,samples.slice().reverse()]){
          let prev=rows[0];
          for(const row of rows.slice(1)){
            const ds=Math.abs(row.s-prev.s);
            row.y=Math.min(row.y,prev.y+.069*ds);
            const fromBank=rows===samples?row.s:distance-row.s;
            if(fromBank>32&&fromBank<distance/2)row.y=Math.min(row.y,prev.y);
            prev=row;
          }
        }
        for(let pass=0;pass<5;pass++){
          const levels=samples.map(q=>q.y);
          for(let j=1;j<samples.length-1;j++){
            const a=samples[j-1],b=samples[j],c=samples[j+1];
            if(Math.min(b.s,distance-b.s)<25)continue;
            const line=levels[j-1]+(levels[j+1]-levels[j-1])*(b.s-a.s)/(c.s-a.s);
            b.y+=.45*(line-b.y);
          }
        }
        for(const {p,y,peer} of samples){
          p[2]=y;
          if(peer)peer[2]=y;
        }
      }
      for(const r of chain)decks.get(r.id).p=r.profile;
    }
  }
  // Join the concrete sections across sheet boundaries and changes in lane
  // count. Only the outside walls continue through an underground fork.
  const ends=new Map();
  for(const r of north.roads){
    if(!r.bore || (![-5,-7,-12,-13,-14].includes(r.l)))continue;
    const p=r.profile;
    for(const i of [0,p.length-1]){
      const [x,z]=p[i],step=i?-1:1,[u,v]=p[i+step],length=Math.hypot(u-x,v-z);
      const key=[r.l,x,z].join();
      if(!ends.has(key))ends.set(key,[]);
      ends.get(key).push({r,i,step,nx:(z-v)*step/length,nz:(u-x)*step/length});
    }
  }
  for(const rows of ends.values()){
    if(rows.length!==2 && !(rows.length===3 && rows.every(e=>e.r.covered)))continue;
    const [stem,a,b]=rows.sort((a,b)=>b.r.w-a.r.w);
    const nx=stem.nx+(b?0:a.nx),nz=stem.nz+(b?0:a.nz),len=Math.hypot(nx,nz);
    if(len<.5)continue;
    const half=stem.r.w/2+.2;
    for(const e of rows){
      const {r,i,step}=e,p=r.profile,[x,z]=p[i];
      (r.liningEnds??={})[i]=[nx/len,nz/len,half,(e===stem?a:stem).r.id,false];
      if(e===stem)continue;
      const peer=b && (e===a?b:a),span=peer?48:14;
      if(peer){
        const [u,v]=peer.r.profile[peer.i+peer.step];
        const side=(u-x)*e.nx+(v-z)*e.nz>0?1:0;
        // Both centres follow the graph node. The divider begins only
        // once there is room for the two full half widths between them.
        const edge=(r.w+peer.r.w)/2+.35;
        let end=i;
        for(let j=i+step;j>=0&&j<p.length;j+=step){
          const [px,pz]=p[j],q=peer.r.profile;
          if(!q.some(([ax,az],k)=>{
            if(!k)return false;
            const dx=q[k-1][0]-ax,dz=q[k-1][1]-az;
            const t=Math.min(1,Math.max(0,((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz)));
            return Math.hypot(ax+dx*t-px,az+dz*t-pz)<edge;
          }))break;
          end=j;
        }
        const reach=Math.hypot(p[end][0]-x,p[end][1]-z);
        (r.forkWalls??=[]).push({side,peer:peer.r.id,lo:Math.min(i,end),hi:Math.max(i,end),
          x,z,reach});
      }
      if(r.w===stem.r.w)continue;
      r.liningWidths??=p.map(()=>r.w/2+.2);
      for(let j=i;j>=0&&j<p.length;j+=step){
        const t=Math.hypot(p[j][0]-x,p[j][1]-z)/span;
        if(t>=1)break;
        r.liningWidths[j]=half-(half-r.w/2-.2)*t;
      }
    }
  }
  // Central. Fit the driving sampler and the streamed meshes to the same
  // landing planes. Do not change graph layers where two roads merely cross.
  function fitCentral(){
    const deck=id=>data.decks.find(d=>d.id==='kdt'+id);
    const road=id=>data.roads.find(r=>r.id==='kdt'+id);
    // Interpolate by distance around the curve rather than blending a
    // single tangent across both ends of a short ramp.
    function profile(id,levels){
      const d=deck(id);
      let length=0;
      const chain=d.p.map(([x,z],i)=>i?length+=Math.hypot(x-d.p[i-1][0],z-d.p[i-1][1]):0);
      d.p.forEach((p,i)=>{
        const t=chain[i]/length,j=Math.max(1,levels.findIndex(([u])=>u>=t));
        const [a,lo]=levels[j-1],[b,hi]=levels[j];
        p[2]=lo+(hi-lo)*(t-a)/(b-a);
      });
      delete d.landings;
      delete d.fans;
    }
    function join(ids,...plane){
      for(const id of ids)(deck(id).fans??=[]).push(plane);
    }
    // Eastern Corridor. Match shoulder and carriageway heights across
    // the broad bypass fork, the westbound join and the eastern merge.
    join([909080882,909080887,909080880,909080895,909080896,909080881],2384.2,515,19.54,.048,-.031,14,25);
    join([909080873,909080891,909080864],2370,488,18.9,.041,-.038,11,24);
    // The three approach lanes narrow to two in the northbound cutting.
    // Splay the first retaining walls so the outer lanes clear the mouth.
    const easternMouth=road(252479760);
    easternMouth.liningWidths=easternMouth.profile.map(([x,z],i)=>
      Math.max(easternMouth.liningWidths?.[i]??3.35,5.3-1.95*Math.hypot(x-4360.7,z-849.1)/18));
    // Ease the shoulder round the tight bend off King's Road.
    for(const id of [296714152,1247688843])road(id).w=3.7;
    // Lift the two overpasses above the newly opened slip roads. Both
    // corrections taper to zero at the existing bank connections.
    for(const [id,cx,cz,rise] of [[28868164,4640,755,2.1],[28868170,4539,697,1.6]]){
      for(const p of deck(id).p){
        const t=Math.max(0,1-Math.hypot(p[0]-cx,p[1]-cz)/22);
        p[2]+=rise*t*t*(3-2*t);
      }
    }
    // Move the pier along the span clear of the westbound slip road.
    for(const p of north.piers){
      if(p[0]===4658.3&&p[1]===749.2){p[0]=4674;p[1]=755.1;}
    }
    // At Aldrich Bay the first few metres of the slip roads share the
    // main deck. A common plane prevents a step across the running lane.
    join([244379442,254030715,86463835],5743.8,1703.3,18.29,-.004,-.003,28,50);
    join([244380920,254036416,152494934],5736.4,1683.4,18.16,-.006,-.003,25,44);
    join([254036416,152494926,26989255],5779.8,1720.7,17.8,-.006,-.003,36,61);
    // Keep the four North Point slip roads flush until their parapets
    // have diverged from the main line, then descend to the lower deck.
    join([1247688826,1247688827,925402155,925402157,925402156],3307.7,211.8,32.495,.032,-.005,24,46);
    join([974203512,925402162,925402153,1247688828,1498325654],3383.2,212.1,33.762,.017,-.104,37,62);
    join([925402146,925402147,775538256],3891.4,301.6,33.588,.024,.036,24,48);
    join([925402125,925402168,925402164,26994570,925402166],3935.3,333.5,32.705,.014,-.008,66,102);
    // Through lanes descend beyond the old Java Road boundary. Blend
    // the fork across the full carriageway, including the outside lanes.
    join([925402143,925402144,775538257],4062,364,27.26,-.078,-.055,27,54);
    join([925402237,925402238],4626.9,734.5,15.97,-.026,-.009,28,47);
    join([86463866,641466720,641466721],5253.6,1193,21.33,-.022,.025,21,34);
    // At single-lane map cuts the end apron must support the front
    // axle of the vehicle even when its centre is on the last vertex.
    for(const id of [290633066,925402243,925402245,925402293]){
      road(id).w=4.5;
      if(deck(id))deck(id).w=4.5;
    }
    // The elevated return on Kai Yuen Street climbs above the outside
    // edge of the lower bend before crossing its swept vehicle path.
    profile(148214059,[[0,34.2068],[.32,36.73],[1,38.518]]);
    // The level-four roundabout and the short stub to the car park
    // share one podium over the depot. Only the approach climbs.
    profile(289717995,[[0,14.978],[.82,20.53],[1,20.96]]);
    for(const id of [97816067,659517325])profile(id,[[0,20.96],[1,20.96]]);
    for(const pier of data.piers)if(pier[5]==='kdt97816067'||pier[5]==='kdt659517325')pier[2]=20.96;
    deck(148214059).finalTies=[[3471.2,725.7,34.2068,-.14,-.055,false,2,9]];
    // The two 3 m ramp meshes flare to meet a 6.1 m carriageway. Keep
    // the flared edges on the surveyed deck instead of ground + 4.4.
    for(const id of [1536223981,1561367040])deck(id).liningHalfWidth=6;
    // The Rumsey split flares beyond the narrow ramp's original bounds.
    // A height query on the shoulder used to fall back to ground + 8.8 m.
    for(const id of [1121626370,1121626372])deck(id).liningHalfWidth=9;
    deck(1121626372).landings=[];
    join([160554420,1121626366,1121626370,1121626372,1121626368,1121626367,1121626369,664762490],
      -1458,974,12.15,-.090,-.087,16,35);
    join([1121626372,1121626368,1121626367],
      -1436.6,974.1,10.23,-.0834,.055,3.5,9);
    // Keep the main span above the ground slip. Ease its climb over the
    // entire next block instead of climbing at the edge of the fork.
    const main=deck(664762490);
    main.landings=main.landings.slice(0,1);
    main.fans=[];
    for(const p of main.p){
      const t=(p[0]+1441.2)/68.6;
      p[2]=12.36+.143*t+1.46*Math.sin(Math.PI*t);
    }
    join([1121626370,1121626369,664762490],-1441.2,966.4,12.36,.067,-.124,4.8,11);
    // Separate the decks over Kennedy Road and Tramway Lane.
    join([31821616,492673700,722645931,28110765,84832500],-1306,2123,65.64,-.065,.016,14,37);
    profile(42255288,[[0,36.211],[.37,39.98],[.52,40.1],[.83,38.32],[1,38.4]]);
    profile(494518834,[[0,28.199],[1,38.4]]);
    profile(495249764,[[0,38.4],[1,40.103]]);
    join([42255288,494518834,495249764],-1087.7,2040.1,38.4,-.133,-.137,9,18);
    join([31821617],-1309.6,2121.3,61.542,.01,.067,4,16);
    deck(31821617).finalTies=[[-1309.6,2121.3,0,0,0,true,2,6]];
    for(const id of [85392422,156335556])deck(id).finalTies=[[-1698.2,2274.3,0,0,0,true,2.6,10.5]];
    // Re-seat pier caps on the corrected spans, including the Harcourt merge.
    const fits=new Map([925402237,925402146,925402168,925402164,925402155,925402162,909080887,909080880,909080895,909080873,909080891,925402143,925402144,160554420,664762490,28110765,84832500,722645931,85243294,148784057]
      .map(id=>[deck(id).id,deck(id).l]));
    for(const pier of data.piers)if(fits.has(pier[5]))pier[6]=fits.get(pier[5]);
    for(const id of [148784057,85243299])deck(id).liningHalfWidth=6;
    profile(148784057,[[0,11.949],[.47,12.1],[.82,9.05],[1,10.267]]);
    profile(85243299,[[0,5.724],[1,10.267]]);
    join([148784057,85243299,88822725,85243294],-697,1766,9.74,-.049,.055,10,24);
    join([25604861,89063267,89063273],-1627.2,2016.8,111.79,-.04,-.028,7,18);
    join([42257929,31821593],-1156.7,2066,44.68,-.094,.05,8,19);
    // Two short spans of the open slip road merge with surface traffic.
    // Ease the pavement up to the bank before the inner barrier terminates.
    const slip=road(863275810);
    slip.tunnelPavement=true;
    slip.sharedWalls=slip.profile.map(([x])=>x> -1239?1:0);
    deck(863275810).groundRamp=[-1258.4,1008.6,.91,.415,1,31,6.042];
    // Remove the hump in the covered section directly under Man Po Street.
    const bore=road(288198074);
    for(const p of bore.profile){
      const t=p[0]+1171.1;
      if(t>0&&t<140)p[2]=Math.min(p[2],Math.max(4.299-.133*t,-2.81));
    }
    deck(288198074).p=bore.profile;
  }
  fitCentral();

  // Admiralty. The north edge of the Fenwick down ramp runs parallel to
  // Harcourt Road. Taper its shoulder before the neighbouring lane merges.
  function fitAdmiralty(){
    const deck=id=>data.decks.find(d=>d.id==='kdt'+id);
    const road=id=>data.roads.find(r=>r.id==='kdt'+id);
    // Keep both two-lane carriageways on separate centrelines. Move
    // both copies of the intervening node together, retaining connectivity.
    for(const id of [148784054,1115566107])for(const p of road(id).p){
      if(p[0]===-289.1)p[1]=1819.2;
      if(p[0]===-267.7)p[1]=1817;
    }
    const ramp=deck(26321402);
    ramp.p.forEach(([x],i)=>{
      const t=Math.max(0,Math.min(1,(-x-241)/21));
      ramp.edges[i][1]=Math.min(ramp.edges[i][1],3.36-.32*t);
    });
    road(26321402).thinRailSide=1;
    // Follow the whole width of the bank at the Pacific Place and
    // Justice Drive landings, including the triangular end infill.
    for(const [id,x,z,span] of [[741272370,-402.1,2116,4],[41498855,-410.2,2121.6,3],[26434815,-330.3,1967,3]]){
      deck(id).finalTies=[[x,z,0,0,0,true,span,9]];
    }
    // The two directions meet at a tight bend near the Conrad.
    road(41499017).thinRailSide=1;
    // Three lanes taper into two under the northern end of Tamar Park.
    const mouth=road(142227296);
    mouth.liningWidths=mouth.profile.map(([x])=>3.25+1.65*Math.max(0,Math.min(1,(-x-423)/19)));
    deck(142227296).liningHalfWidth=4.91;
  }
  fitAdmiralty();

  function fitWanChai(){
    const deck=id=>data.decks.find(d=>d.id==='kdt'+id);
    const road=id=>data.roads.find(r=>r.id==='kdt'+id);
    // Carry the covered bypass below Expo Drive. Both the crown and the
    // road sampler use this profile. Preserve the two junction elevations.
    for(const id of [661231106,539181194,661231105]){
      const r=road(id);
      for(const p of r.profile){
        const x=p[0];
        if(x< -70||x>105&&id===661231106)continue;
        p[2]=Math.min(p[2],id===661231105?Math.max(-4.18,3.245-.273*(147.4-x)):-4.18);
      }
      deck(id).p=r.profile;
    }
    // Widen the shared fork before separating the ramp from the surface lane.
    const slip=road(1224451697);
    slip.sharedWalls=slip.profile.map(([x])=>x>=201?2:0);
    // Use a common landing plane through the three diverging edges.
    for(const id of [87148772,485146377,1194693257,1194693258]){
      (deck(id).fans??=[]).push([1065.5,1562.3,7.6243,-.0999,-.00438,9,16]);
      deck(id).liningHalfWidth=10;
    }
    // Centre the Arsenal ramp between the adjacent street and the verge.
    // Keep the deck, graph and lamp placement on the same alignment.
    const offset=x=>1.27*Math.max(0,Math.min(1,(x-88.1)/38.7,(168.9-x)/19.7));
    for(const p of [...road(963983493).p,...deck(963983493).p])p[1]+=offset(p[0]);
    for(const p of data.piers)if(p[5]==='kdt963983493')p[1]+=offset(p[0]);
    road(963983493).thinRailSide=-1;
    for(const [i,p] of slip.profile.entries()){
      if(i>3)break;
      const target=5.688-(221.3-p[0])*.014;
      p[2]=Math.max(p[2],target-Math.max(i-2,0)*.18);
    }
    deck(1224451697).p=slip.profile;
  }
  fitWanChai();

  function fitEastPoint(){
    const deck=id=>data.decks.find(d=>d.id==='kdt'+id);
    // The two slip roads share pavement before Gloucester Road widens.
    for(const id of [1194686500,1194686501,491902600]){
      const d=deck(id);
      (d.fans??=[]).push([1226.1,1556.3,7.1038,-.126,-.022,...(id===491902600?[6,15]:[25,31])]);
      d.liningHalfWidth=10;
    }
    // Follow the full width of the approach to the Canal Road flyover.
    deck(462275984).liningHalfWidth=6;
    // The final part of the Canal Road East slip lies flush with the street.
    // Only the raised portion is an overhead obstruction.
    const slip=deck(1389361406);
    slip.flushFromZ=1939;
  }
  fitEastPoint();

  // Leave space for the swept rear corner on the acute Yik Kwan turn.
  // Cut the same small bevel in the rendered and collision footprints.
  const kanHouse=data.buildings.find(b=>b.id===14179752&&!b.foundation);
  kanHouse.p.splice(0,1,[2471.8,2131.25],[2465.2,2130.24],[2460.5,2128.84]);

  // Set back the joined shophouse corners opposite Brown Street together.
  for(const id of [14179126,14179127,14179124]){
    for(const p of data.buildings.find(b=>b.id===id&&!b.foundation).p){
      if(p[1]===1983.75||p[1]===1981.6){p[0]+=.54;p[1]+=.9;}
    }
  }
  // The narrow Tai Tam Reservoir Road bridge was baked into the ground
  // survey. Restore the cutting below it, tapering before both abutments.
  const gapAxis=z=>2396.1+(z-4310.3)*(z<4310.3?5.1/29.3:.7/7.5);
  // Align six interior columns of the existing 5 m terrain mesh with the
  // two kerbs and banks. The original spacing spans most of a carriageway.
  const offsets=[-6.3,-4.45,-3.24,3.12,3.9,6.4];
  data.terrain.gapVertex=(x,z)=>gapAxis(z)+(offsets[(x-2385)/5]??(x-gapAxis(z)));
  data.terrain.gapCutting=(x,z,y)=>{
    const axis=gapAxis(z);
    const dx=x-axis;
    const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
    const w=smooth((z-4274)/12)*smooth((4336-z)/12)*smooth((dx>0?3.84-dx:4.45+dx)/(dx>0?.7:1.18));
    return y+(198.34+.012*(z-4307)+.016*dx-y)*w;
  };
  // Ease the shallow V at the western approach to Wong Nai Chung Gap Road.
  // End the blend before the bank of the elevated section.
  data.terrain.valleyApproach=(x,z,y)=>{
    const dx=x-1665.5,dz=z-3639.5;
    const w=Math.max(0,1-dx*dx/100-dz*dz/49);
    return y+.24*w*w;
  };
  // Ka Ning Path lands at ground level. The Tai Hang fork shares a
  // shallow plane until clear of the road below (Tung Lo Wan Road).
  const fork=[2065.3,1930.3,15.54,.043,-.034,false,7,11];
  data.terrain.taiHangFork=(x,z,y)=>{
    const [ox,oz,h,gx,gz]=fork;
    const w=Math.max(0,Math.min(1,(x-2045)/11,(2081-x)/10,(z-1920)/6,(1947-z)/10));
    return y+w*w*(3-2*w)*(h+gx*(x-ox)+gz*(z-oz)-y);
  };
  for(const [id,tie] of [[291210204,fork],[182195246,[1918.5,1948.3,0,0,0,true,8,11]]]){
    data.decks.find(d=>d.id==='kdt'+id).finalTies=[tie];
    data.roads.find(r=>r.osm===id).surveyMesh=true;
  }

  // Hing Fat Street passes UNDER the slip. Terrain samples had captured
  // the upper pavement for both, burying the short covered carriageway.
  const lowerStreet=data.roads.find(r=>r.osm===1051575046);
  const slip=data.roads.find(r=>r.osm===1051575043);
  slip.l=1;
  slip.surveyMesh=true;
  const next=data.decks.find(d=>d.id==='kdt46765759');
  const bridge={id:slip.id,l:1,w:slip.w,bank:[true,false],p:[]};
  // Ease into the crest from both landings, sampling the vertical curve
  // between the sparse plan vertices used by the routing graph.
  function station(x,z){
    const t=z>1009.4?(z-1009.4)/14.3:(1009.4-z)/21.2;
    const bank=z>1009.4?9:next.p[0][2];
    bridge.p.push([x,z,9.86+(bank-9.86)*t*t*(3-2*t)]);
  }
  for(let i=1;i<slip.p.length;i++){
    const [x,z]=slip.p[i-1],[u,v]=slip.p[i],n=Math.ceil((z-v)/1.3);
    for(let j=0;j<n;j++)station(x+(u-x)*j/n,z+(v-z)*j/n);
  }
  station(...slip.p.at(-1));
  north.decks.push(bridge);
  data.decks.push(bridge);
  for(const p of lowerStreet.profile)p[2]=3.65;
  data.decks.find(d=>d.id===lowerStreet.id).p=lowerStreet.profile;
  data.terrain.hingFatApproach=(x,z,y)=>{
    // Follow the street east to the bend. Fade out before the next deck.
    const axis=x<1964?1008.7-.134*(x-1964):x<1972?1008.7:1008.7+Math.max(0,x-1973)*1.02;
    const side=Math.max(0,Math.abs(z-axis)-(x<1972?4.7:7.2));
    const t=Math.max(0,Math.min(1,(x-1933)/14,(2019-x)/21,1-side/8));
    return y+t*t*(3-2*t)*Math.min(0,3.65+.131*Math.max(0,x-1964)-y);
  };
  // The small Yue Wong shrine stands on a raised terrace on Electric Road.
  const yue=data.buildings.find(b=>b.id===14078934&&!b.foundation);
  yue.top+=6.4-yue.basePD;
  yue.basePD=6.4;

  // Smithfield passes beneath Pok Fu Lam Road. The old hillside grid put
  // the two road surfaces almost level and used older portal elevations for
  // the concrete. Give the two bores one continuous pavement/lining profile.
  for(const [id,westY] of [['kdt26723740',85.903],['kdt52138879',85.4084]]){
    const r=data.roads.find(r=>r.id===id),d=data.decks.find(d=>d.id===id);
    const p=r.profile[0][0]<r.profile.at(-1)[0]?r.profile:r.profile.slice().reverse();
    let s=0;
    const chain=p.map(([x,z],i)=>i?s+=Math.hypot(x-p[i-1][0],z-p[i-1][1]):0);
    // Hold the grade low beneath the five lanes, then ease onto the climb.
    const run=t=>t<=22?0:t<42?(t-22)**2/40:t-32;
    const length=chain.at(-1),rise=(p.at(-1)[2]-westY-.058*length)/run(length);
    p.forEach((a,i)=>a[2]=westY+.058*chain[i]+rise*run(chain[i]));
    d.p=r.profile;
    r.tunnelPavement=true;
    r.litFixtures=true;
  }
  // At the fork each verge meets the bank at a different station.
  // Continue the deck planes over the splayed ends without lifting Peak Road.
  data.terrain.kellettLanding=function(x,z,y){
    function ramp(v){return Math.min(1,Math.max(0,v));}
    if(z<3240){
      const d=.336*(x+1835.9)+.942*(z-3229.5);
      const f=ramp((3236-z)/3)*ramp((z-3226)/3)*ramp((x+1840)/3)*ramp((-1828-x)/3);
      return y+f*(429.35+.085*Math.max(0,d)-y);
    }
    if(z>3253){
      const d=.227*(x+1841.5)-.974*(z-3271.5);
      const t=ramp((z-3253)/12);
      const f=t*t*(3-2*t)*ramp((3276-z)/4)*ramp((x+1853)/9)*ramp((-1841+Math.max(0,z-3261)*.59-x)/1.94);
      return y+f*(426.94+.223*Math.min(6.7,Math.max(0,d))-y);
    }
    return y;
  };
  data.terrain.fitSummits=function(values){
    const {x,z,nx,step}=this;
    // Smooth only the tight western half of the Fung Ha turning circle.
    // Preserve the bridge abutment at the north-east exit.
    for(let i=6265;i<=6285;i+=step)for(let j=3980;j<=4000;j+=step){
      const r=Math.hypot(i-6275,j-3990),u=Math.min(1,Math.max(0,(8-r)/5));
      const k=Math.round((j-z)/step)*nx+Math.round((i-x)/step);
      values[k]=Math.round(values[k]*(1-u)+(6530-3*(i-6275)+7*(j-3990))*u);
    }
    for(const [cx,cz,rise,r] of [[5140,3325,8.4,48],[3873,2822,13.8,58],[4238,3138,7.8,45],[6740,2614,2.5,23],[3463,715,-1.6,11],[-3474,2639,15,68],[-3597,1791,3,32],[-2529,2211,5,42],[-2205,3800,5,45],[-4652,2109,2,18]]){
      const m=Math.round((cx-x)/step),n=Math.round((cz-z)/step),w=Math.ceil(r/step);
      for(let a=m-w;a<=m+w;a++)for(let b=n-w;b<=n+w;b++){
        const t=Math.hypot(x+a*step-cx,z+b*step-cz)/r;
        if(t<1)values[a+b*nx]+=Math.round(50*rise*(1+Math.cos(Math.PI*t)));
      }
    }
  };
  // Level only the footprints of the freestanding viewing structures.
  data.terrain.fitPavilions=function(values){
    const {x,z,nx,step}=this;
    for(const [cx,cz,r,y] of [[-3477,2640,8,493.95],[-1982,2773,8,399.5],[-2744,2435,15,512.5],
        [-2315,2560,9,432.4],[-2686,2416,5,507],[-2629,2428,5,500.5],[-3517,2010,9,308.3]]){
      const m=Math.round((cx-x)/step),n=Math.round((cz-z)/step),w=Math.ceil((r+11)/step);
      for(let a=m-w;a<=m+w;a++)for(let b=n-w;b<=n+w;b++){
        const i=a+b*nx;
        const t=Math.min(1,Math.max(0,(Math.hypot(x+a*step-cx,z+b*step-cz)-r)/11));
        values[i]=Math.round(y*100+(values[i]-y*100)*t*t*(3-2*t));
      }
    }
  };
  // Ease the short depression at the foot of the Eastern Corridor. Keep
  // both ramp landings fixed and blend out before the parallel slip road.
  data.terrain.fitSaiWanHo=function(values){
    const {x,z,nx,step}=this;
    // Preserve the low Shing Wong forecourt without pulling the raised
    // bend on Wang Wa Street down into the courtyard.
    const blend=(i,value,t)=>{
      const u=Math.min(1,Math.max(0,t));
      values[i]=Math.round(values[i]+(value-values[i])*u*u*(3-2*u));
    };
    // The viaduct also left a ridge in the waterfront height samples.
    // Grade the Hoi Yu Street apron from the low sheds toward the road,
    // blending out before the eastern approach. Deck surveys stay intact.
    for(let px=3980;px<=4220;px+=step)for(let pz=360;pz<=505;pz+=step){
      const i=(px-x)/step+nx*((pz-z)/step);
      const inland=pz-417-.30*(px-4090);
      const weight=Math.min((px-3980)/45,(4220-px)/80,(pz-360)/28,(505-pz)/32);
      const grade=390+Math.max(0,inland-8)*2.7+Math.max(0,px-4100)*1.3;
      blend(i,Math.min(values[i],grade),weight);
    }
    for(let a=(6210-x)/step;a<=(6280-x)/step;a++)for(let b=(1975-z)/step;b<=(2060-z)/step;b++){
      const dx=x+a*step-6248,dz=z+b*step-2006,i=a+b*nx;
      blend(i,510,(26-Math.hypot(dx,dz))/14);
      // Ease the eastbound climb into the hairpin at the foot of Ming Wah.
      const offset=dz-19-dx*.18;
      const u=Math.min(1,(dx+36)/24,(29-dx)/10,(offset+12)/7,(40-offset)/23);
      blend(i,520+Math.min(534,Math.max(0,dx+32)*10.8+Math.max(0,offset)*6),u);
    }
    // Blend both wheel paths at Fung Ha Road into the Fei Tsui junction.
    // Limit to the paved cut. The bank immediately to the NW rises by 9 m.
    for(let dx=-15;dx<=15;dx+=5)for(let dz=-10;dz<=15;dz+=5){
      const i=(6435+dx-x)/step+nx*((3770+dz-z)/step);
      blend(i,5700-5*dx-10*dz,(16-Math.hypot(dx,dz))/8);
    }
    // Relax the two short DTM ripples below the split approaches.
    // Keep original deck landing samples fixed and feather the outer rows.
    for(const [cx,cz,radius] of [[6094,2164,70],[6640,1570,47]]){
      const m=Math.round((cx-x)/step),n=Math.round((cz-z)/step),span=Math.ceil(radius/step);
      const row=span*2+1,patch=new Int16Array(row*row);
      for(let pass=0;pass<12;pass++){
        for(let j=-span;j<=span;j++)patch.set(values.subarray(m-span+(n+j)*nx,m+span+1+(n+j)*nx),(j+span)*row);
        for(let a=1;a<row-1;a++)for(let b=1;b<row-1;b++){
          const ix=m+a-span,iz=n+b-span,px=x+ix*step,pz=z+iz*step,k=a+b*row;
          const u=(radius-Math.hypot(px-cx,pz-cz))/22;
          if(u<=0)continue;
          if(px>=6625&&px<6646&&pz<=1565)continue;
          if(px>=6085&&px<=6090&&pz>=2175&&pz<=2180)continue;
          blend(ix+iz*nx,(patch[k-1]+patch[k+1]+patch[k-row]+patch[k+row]+4*patch[k])/8,u);
        }
      }
    }
    for(let a=(5270-x)/step;a<=(5310-x)/step;a++){
      const i=a+nx*((1195-z)/step),u=Math.min(1,(20-Math.abs(x+step*a-5290))/11);
      for(let k=1;k<6;k++){
        const j=i+k*nx,plane=values[i]+(values[i+6*nx]-values[i])*k/6;
        values[j]=Math.round(values[j]+(plane-values[j])*u*u*(3-2*u));
      }
    }
  };
  data.terrain.fitCentral=function(values){
    // The bank of Kennedy Road meets its deck on a skew. Continue the
    // approach gradient under all four wheels, not only along the axis.
    const {x,z,nx,step}=this;
    // Take the
    // sharp trough out of the short turn off Queensway.
    for(const [cx,cz,r,y0,gx,gz] of [[441,1714,8,4.98,0,0],[-329,1974,8,7.54,.054,.004]]){
      const m=Math.round((cx-x)/step),n=Math.round((cz-z)/step),w=Math.ceil(r/step);
      for(let a=m-w;a<=m+w;a++)for(let b=n-w;b<=n+w;b++){
        const dx=x+a*step-cx,dz=z+b*step-cz,i=a+b*nx;
        const u=Math.min(1,Math.max(0,2-2*Math.hypot(dx,dz)/r));
        values[i]=Math.round(values[i]*(1-u)+100*(y0+dx*gx+dz*gz)*u);
      }
    }
    // Ease the tight hairpin where May Road returns to Old Peak Road.
    const l=Math.round((-1698-x)/step),r=Math.round((2272-z)/step);
    for(let a=l-4;a<=l+4;a++)for(let b=r-4;b<=r+4;b++){
      const dx=x+a*step+1698,dz=z+b*step-2272,k=a+b*nx;
      const t=Math.min(1,Math.max(0,(10-Math.hypot(dx,dz))/5));
      values[k]=Math.round(values[k]*(1-t)+(14070-5*dx+5*dz)*t);
    }
    const i=Math.round((-1309.6-x)/step),j=Math.round((2121.3-z)/step);
    for(let a=i-5;a<=i+5;a++)for(let b=j-5;b<=j+5;b++){
      const dx=x+a*step+1309.6,dz=z+b*step-2121.3,k=a+b*nx;
      const t=Math.min(1,Math.max(0,(12-Math.hypot(dx,dz))/6));
      values[k]=Math.round(values[k]*(1-t)+(6154-4*dx-11*dz)*t);
    }
  };
  data.terrain.fitSmithfield=function(values){
    const {x,z,nx,step}=this;
    const ramp=t=>Math.max(0,Math.min(1,t));
    for(let j=Math.ceil((1860-z)/step);z+j*step<1975;j++){
      const b=z+j*step,along=ramp((b-1860)/38)*ramp((1975-b)/30);
      for(let i=Math.ceil((-4025-x)/step);x+i*step< -3975;i++){
        const a=x+i*step,u=a+4006+.123*(b-1915);
        const t=along*ramp((a+4025)/5)*ramp((34-u)/15);
        const k=i+j*nx;
        const desired=9460+4.9*(b-1920);
        values[k]=Math.round(values[k]+t*Math.max(0,desired-values[k]));
      }
    }
  };
  // The height field continues across the harbour, but the land mask
  // cuts it away. Give marine piers an explicit footing below the -0.65 m
  // water plane, shared by the rendered shaft and its collision volume.
  for(const pier of data.piers){
    if(!HKSanPoKong.contains(data.land[0].p,pier[0],pier[1]))pier[7]=-1.25;
  }
  map.terrain.kennedyTown=data.terrain;
  const previousBottom=north.bounds[3],previousOutside=map.outsideExtension;
  north.bounds=[...north.bounds.slice(0,2),Math.max(north.bounds[2],data.bounds[2]),Math.max(previousBottom,data.bounds[3])];
  const [left,top,right,bottom]=data.bounds;
  data.onIsland=(x,z)=>x>=left&&x<=right&&z>=(x>=6300?1000:x>2190?top:x>1900?420:x>40?1000:420)&&z<=bottom;
  const yards=data.restrictedYards.map(ring=>{
    const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]);
    return {ring,w:Math.min(...xs),e:Math.max(...xs),n:Math.min(...zs),s:Math.max(...zs)};
  });
  data.insideYard=(x,z)=>yards.some(y=>x>=y.w&&x<=y.e&&z>=y.n&&z<=y.s&&HKSanPoKong.contains(y.ring,x,z));
  map.outsideExtension=(x,z)=>data.onIsland(x,z)?!HKSanPoKong.contains(data.land[0].p,x,z):
    z>previousBottom||previousOutside(x,z);
})();
