// Install the east sheet before navigation, terrain and collision indexes are built.
(() => {
  const map=HKMAP, north=HKNorth, east=HKHungHom;
  const [seam,top,right,bottom]=east.bounds;
  for(const d of [...map.terrain.relief.decks,...north.decks])if(east.oldDecks[d.id])d.p=east.oldDecks[d.id];
  const removedPiers=new Set((east.oldPiersRemoved||[]).map(p=>p.join(',')));
  for(const source of [map.terrain.relief,north])source.piers=source.piers.filter(p=>!removedPiers.has(p[0]+','+p[1]));
  const lifts=new Map(east.oldPiers.map(([x,z,y])=>[x+','+z,y]));
  for(const p of [...map.terrain.relief.piers,...north.piers]){
    const y=lifts.get(p[0]+','+p[1]);if(y!==undefined)p[2]=y;
  }
  const ends=new Map();
  for(const r of [...map.roads,...north.roads]) for(const p of [r.p[0],r.p.at(-1)]){
    if(p[0]===seam)ends.set((r.osm??String(r.id).match(/\d+/)?.[0])+','+p[1],r);
  }
  const roads=new Map(east.roads.map(r=>[r.id,r]));
  for(const d of east.decks) for(const [a,b] of [[d.p[0],d.p[1]],[d.p.at(-1),d.p.at(-2)]]){
    const peer=ends.get(roads.get(d.id).osm+','+a[1]);
    if(peer&&a[0]===seam&&a[0]!==b[0]){
      const far=a===d.p[0]?d.p.at(-1):d.p[0];
      d.westJoin={x:seam,dzDx:(b[1]-a[1])/(b[0]-a[0]),blend:Math.min(8,Math.abs(far[0]-seam)),oldId:peer.id,oldLayer:peer.l};
    }
  }
  // Preserve the two inside wheel tracks where the median narrows over
  // Chatham Road North and on Fat Kwong Street Flyover. Both carriageways
  // have room for these widths without moving the surveyed centrelines.
  for(const d of east.decks){
    if(!d.edges)continue;
    if(d.id==='hh45241820'||d.id==='hh225231463'){
      for(const e of d.edges)e[0]=Math.max(e[0],3.06);
    }
    if(d.id==='hh1518755736'||d.id==='hh1518755737'){
      for(const e of d.edges)e[1]=Math.max(e[1],1.58);
    }
  }

  // Reconcile the 5 m terrain grid with the kerbs at the bridge bearings.
  // Keep the lower road low enough for traffic under Fat Kwong Street.
  east.terrain.fitApproaches=values=>{
    const {x,z,step,nx}=east.terrain;
    function plane(cx,cz,y,gx,gz,inner,outer,nxAxis=1,nzAxis=0,stretch=1,back=-Infinity){
      for(let j=Math.floor((cz-outer-z)/step);j<=(cz+outer-z)/step;j++){
        for(let i=Math.floor((cx-outer-x)/step);i<=(cx+outer-x)/step;i++){
          const dx=x+i*step-cx,dz=z+j*step-cz,k=j*nx+i;
          if(dx+dz<back)continue; // Stop at the diagonal grid edge above Chatham Road North.
          const dist=Math.hypot(dx*nxAxis+dz*nzAxis,(dz*nxAxis-dx*nzAxis)*stretch);
          const t=Math.max(0,Math.min(1,(outer-dist)/(outer-inner)));
          values[k]+=Math.round((100*(y+gx*dx+gz*dz)-values[k])*t*t*(3-2*t));
        }
      }
    }
    plane(1531,-1542,9.81,.02,-.03,10,18);
    plane(1538,-1534.5,14.46,-.012,-.012,2.85,16,.725,.689,.31,-4);
    plane(1507.4,-1563.6,19.35,-.098,-.098,6,13);
    plane(1605,-1464,14.29,-.025,-.065,5,14);
    plane(1998,-1426,9.4,-.019,.02,4,9,1,0,.61);
    plane(1689.2,-681.3,7.83,-.069,.093,7,14);
  };
  const detailed=new Set();
  for(const d of east.decks){
    if(d.l<=0)continue;
    // Fit the short slip roads to the same plane as the through lanes.
    // Exclude the lower slip under the junction and the high spans over it.
    if(d.p.some(([x,z,h])=>h>12&&h<25&&Math.hypot(x-1464,z+688)<54)&&
       !['hh101558260','hh33613816','hh85404040','hh1384347585'].includes(d.id)){
      d.landings=[[1464,-688,19.58,.026,.024,26,59,true]];
    }
    if(d.id==='hh85404040'||d.id==='hh1384347585'){
      // Hung Lai Road falls away from the common landing, reaching grade to the north.
      const start=d.id==='hh85404040'?0:Math.hypot(1467.9-1450.8,725.9-695.1);
      for(const p of d.p){
        const s=start+Math.hypot(p[0]-d.p[0][0],p[1]-d.p[0][1]);
        p[2]=19.0664-.138*Math.max(0,s-6);
      }
      d.landings=[[1450.8,-695.1,19.0664,.026,.024,4,11,true]];
    }
    if(d.id==='hh1237546163'||d.id==='hh757842002')
      d.landings=[[1471.2,-856.2,20.062,0,.025,24,43,true]];
    if(['hh891843005','hh1207652538','hh1384717388'].includes(d.id))
      d.landings=[[1685.9,-676.2,8.516,-.069,.093,10,26,true]];
    // Tie each end to the *local* sloping foot of the ramp.
    if(d.id==='hh45729482')d.landings=[[1538,-1534.5,14.44,-.084,-.084,8,23]];
    if(d.id==='hh754570575')d.finalTies=[[1989.9,-1208.5,0,0,0,true,2,11]];
    if(d.id==='hh225231463'){
      d.landings=[[1594.1,-1643.5,14.31,.061,-.119,34,78]];
      d.finalTies=[[1594.1,-1643.5,0,0,0,true,0,2.5]];
    }
    if(d.finalTies||['hh45729482','hh1518755736','hh1518755737'].includes(d.id))detailed.add(d.id);
  }

  for(const r of east.roads)if(detailed.has(r.id))r.surveyMesh=true;
  // Match the bearings to the fitted carriageways, retaining the column centres.
  const caps=new Map([['1465.83,-684.27',19.72],['1412.71,-683.82',20.97],['1473.13,-834.29',20.61],
    ['1451.03,-674.93',19.56],['1622.94,-1450.43',16.5]]);
  for(const p of east.piers)p[2]=caps.get(p[0]+','+p[1])??p[2];
  const replaced=new Set(east.seamBuildingIds);
  map.buildings=map.buildings.filter(b=>!replaced.has(b.id));
  north.buildings=north.buildings.filter(b=>!replaced.has(b.id)).concat(east.buildings);
  for(const k of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[k].push(...east[k]);
  if(east.portals){
    const works=east.portals,keys=rows=>new Set(rows.map(p=>p.join(',')));
    const cuts=keys(works.oldCuts),walls=keys(works.oldBarriers);
    north.excavations=north.excavations.filter(q=>!cuts.has(q.p[0].join(',')));
    north.barriers=north.barriers.filter(q=>!walls.has(q.p[0].join(','))).concat(works.blocked);
    for(const r of [...map.roads,...north.roads])if(works.roads[r.id])r.portal=works.roads[r.id];
    for(const d of [...map.terrain.relief.decks,...north.decks])if(works.roads[d.id]){
      d.portal=works.roads[d.id];d.p=d.portal.map(p=>p.slice(0,3));
    }
  }
  for(const [k,rows] of Object.entries(east.nodes))north.nodes[k].push(...rows);
  map.terrain.hungHom=east.terrain;north.land=east.land;
  north.bounds=[north.bounds[0],north.bounds[1],right,north.bounds[3]];
  const outside=map.outsideExtension,edge=map.extensionEdge;
  map.outsideExtension=(x,z)=>outside(x,z)||(x>seam&&(z<top||z>bottom||x>right));
  east.drawWuhuSigns=(height,props,atlas,signs)=>{
    const approach=roads.get('hh844368172')?.portal,covered=roads.get('hh151396680')?.portal;
    if(!approach||!covered)return;
    const label=atlas.add((c,w,h)=>{
      c.fillStyle='#235184';c.fillRect(0,0,w,h);
      c.strokeStyle='#eaf2ee';c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);
      HKDetails.lettering(c,'蕪湖街下通道',w*.43,43,'bold 56px','#fff',w*.77);
      HKDetails.lettering(c,'Wuhu Street Underpass',w*.43,94,'600 32px','#fff',w*.77);
      c.fillStyle='#fff';c.beginPath();
      for(const [i,[u,v]] of [[0,-32],[9,-32],[9,4],[23,4],[4,29],[-16,4],[-2,4],[-2,-32]].entries()){
        if(i)c.lineTo(w*.9+u,h*.51+v);else c.moveTo(w*.9+u,h*.51+v);
      }
      c.fill();
    });
    function face(row,w,h,base,advance){
      const [x,z,,nx,nz]=row,dx=nz,dz=-nx;
      const at=(u,v)=>[x+nx*u-dx*.16,base+v,z+nz*u-dz*.16];
      signs.quad(label,[at(-w/2,0),at(w/2,0),at(w/2,h),at(-w/2,h)]);
      const angle=-Math.atan2(nz,nx);
      props.add('box',x,base+h/2,z,w+.08,h+.08,.18,'#57656c',angle);
      if(advance){
        const u=row[7]+.75,px=x+nx*u,pz=z+nz*u,foot=height(px,pz),top=base+h*.57;
        props.add('pole',px,(foot+top)/2,pz,.105,top-foot+.04,.105,'#758185');
        props.add('box',x+nx*u/2,top,z+nz*u/2,u,.15,.14,'#758185',angle);
      }
    }
    const split=approach.at(-1),mouth=covered[0];
    face(split,4.35,1.28,split[2]+5.4,true);
    face(mouth,3.45,.73,mouth[2]+5.84,false);
  };
  map.extensionEdge=(a,b)=>edge(a,b)||(Math.abs(a[0]-seam)<.1&&Math.abs(b[0]-seam)<.1&&(a[1]+b[1])/2<top)||
    ((a[0]+b[0])/2>=seam&&[top,bottom].some(z=>Math.abs(a[1]-z)<.1&&Math.abs(b[1]-z)<.1));
})();
