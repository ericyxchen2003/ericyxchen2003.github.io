/* Install the surveyed northern extract before any scene or routing consumers. */
(() => {
  const map=window.HKMAP, north=window.HKNorth;
  const replaced=new Set(north.remove);
  map.southBounds=map.bounds;
  const southernEnds=new Map();
  for(const r of map.roads)for(const p of [r.p[0],r.p.at(-1)]){
    if(p[1]===map.southBounds[1])southernEnds.set(p[0],r);
  }
  for(const d of north.decks){
    for(const [i,j] of [[0,1],[d.p.length-1,d.p.length-2]]){
      const a=d.p[i],b=d.p[j],old=southernEnds.get(a[0]);
      if(a[1]===map.southBounds[1]&&old&&a[1]!==b[1]){
        d.join={z:a[1],dxDz:(b[0]-a[0])/(b[1]-a[1]),oldId:old.id,oldLayer:old.l};
      }
    }
  }
  map.bounds=north.bounds;
  map.land=north.land;
  map.roads=map.roads.filter(r=>!replaced.has(r.id)).concat(north.roads);
  for(const layer of ['buildings','paths','parks'])map[layer].push(...north[layer]);
  for(const [key,entries] of Object.entries(north.nodes))map.nodes[key].push(...entries);
  map.pedestrianCrossings.push(...north.marks);
  map.diagonalCrossings.push(...north.diagonals);
  map.terrain.north=north.terrain;
  map.terrain.relief.decks.push(...north.decks);
  map.terrain.relief.piers.push(...north.piers);
  map.meta.roadSegments=map.roads.length;
  map.meta.namedRoads=new Set(map.roads.map(r=>r.en||r.n).filter(Boolean)).size;
  map.meta.roadKm=Math.round(map.roads.reduce((total,r)=>total+r.p.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-r.p[i][0],p[1]-r.p[i][1]),0),0)/100)/10;
  map.meta.northBuildingVolumes=north.buildings.length;

  function polygonIndex(polys){
    const bins=new Map(),key=(x,z)=>Math.floor(x/32)+','+Math.floor(z/32);
    for(const poly of polys){
      const xs=poly.p.map(p=>p[0]),zs=poly.p.map(p=>p[1]);
      for(let i=Math.floor(Math.min(...xs)/32);i<=Math.floor(Math.max(...xs)/32);i++)
        for(let j=Math.floor(Math.min(...zs)/32);j<=Math.floor(Math.max(...zs)/32);j++){
          const k=i+','+j;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(poly);
        }
    }
    function inside(p,x,z){
      let yes=false;
      for(let i=0,j=p.length-1;i<p.length;j=i++){
        const a=p[i],b=p[j];
        if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])yes=!yes;
      }
      return yes;
    }
    return (x,z)=>(bins.get(key(x,z))||[]).some(q=>inside(q.p,x,z)&&!(q.holes||[]).some(p=>inside(p,x,z)));
  }
  const blocked=polygonIndex(north.barriers),excavated=polygonIndex(north.excavations.concat(window.HKHungHom?.portals?.cuts||[]));
  function cutTerrain(ctx){
    ctx.save();ctx.globalCompositeOperation='destination-out';
    for(const poly of north.excavations){
      ctx.beginPath();
      for(const ring of [poly.p,...(poly.holes||[])]){
        ctx.moveTo(...ring[0]);for(const p of ring.slice(1))ctx.lineTo(...p);ctx.closePath();
      }
      ctx.fill('evenodd');
    }
    ctx.restore();
  }
  // Each band covers 12 m of wall. The fourth band spans the ceiling,
  // with the lamps baked in to avoid hundreds of lights and distant shimmer.
  function tubeFinish(T){
    const material=new T.MeshBasicMaterial({side:T.DoubleSide});
    if(typeof document==='undefined')return material;
    const c=document.createElement('canvas'),size=window.HKScenery?.compact?512:1024;
    c.width=c.height=size;
    const g=c.getContext('2d');g.scale(size/1024,size/1024);
    function paint(x,y,w,h,tint){g.fillStyle=tint;g.fillRect(x,y,w,h)}
    function shade(top,depth,colors){
      const grad=g.createLinearGradient(0,top,0,top+depth);
      colors.forEach(([k,col])=>grad.addColorStop(k,col));paint(0,top,1024,depth,grad);
    }
    const walls=[
      ['#e6d4ab','#8b4935','#ad6f40',32,12],
      ['#d8e2dd','#247172','#408e95',64,20],
      ['#e7e5cf','#355975','#2d8591',44,14]
    ];
    walls.forEach(([tile,stripe,trim,w,h],j)=>{
      g.save();g.translate(0,256*j);
      paint(0,0,1024,256,tile);
      const step=1024/Math.round(1024/w);
      for(let i=0;i<1024-.01;i+=step){
        paint(i,0,1,226,'#35352c36');
        if(i%256===0)paint(i,0,2,226,'#2f373847');
      }
      for(let i=18;i<226;i+=h)paint(0,i,1024,1,'#49473438');
      paint(0,0,1024,19,'#525655');paint(0,17,1024,3,'#252d2e');
      paint(0,19,1024,2,'#fcf4dd');
      paint(0,171,1024,j===1?14:8,stripe);
      paint(0,188,1024,3,trim);
      paint(0,206,1024,23,j===0?'#766d5f':'#596865');
      paint(0,226,1024,30,'#33383a');
      paint(0,230,1024,2,'#b3ae99');
      for(let i=0;i<1024;i+=512){
        paint(i+38,211,33,8,'#353839');paint(i+42,212,25,5,'#ffe2a1');
        paint(i+400,21,4,205,'#4d4b4555');
        paint(i+404,21,2,205,'#fffef252');
      }
      shade(0,256,[[0,'#090c1199'],[.15,'#ffffff20'],[.38,'#ffffff05'],[.78,'#10172235'],[1,'#09101a9f']]);
      g.restore();
    });
    g.translate(0,768);
    paint(0,0,1024,256,'#414547');
    for(let i=0;i<1024;i+=128){
      paint(i,0,3,256,'#232829');
      paint(i+3,0,2,256,'#525655');
    }
    for(const y of [17,239]){
      paint(0,y-4,1024,8,'#23282a');paint(0,y-2,1024,2,'#767871');
    }
    paint(0,124,1024,8,'#24292a');paint(0,125,1024,3,'#787c75');
    for(const y of [42,214]){
      const warm='#ffebbd';
      shade(y-25,50,[[0,'#ffe7ad00'],[.5,'#ffe9ba96'],[1,'#ffe7ad00']]);
      paint(0,y-6,1024,12,'#202829');
      for(let x=0;x<1024;x+=256){
        paint(x+6,y-5,244,10,'#b1a789');
        paint(x+12,y-4,232,8,warm);paint(x+12,y-2,232,4,'#fffdf1');
      }
    }
    for(let i=0;i<12;i++)paint(110+i*12,91,7,25,'#1c2123');
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=T.RepeatWrapping;tex.anisotropy=2;
    material.map=tex;
    return material;
  }
  // Each wall belongs to its carriageway. Omit a wall where another branch
  // joins at the same elevation, leaving the merge open to the vehicle.
  function tunnels(scene,height){
    const T=window.THREE,lanes=north.roads.filter(r=>r.bore&&!window.HKWestTunnels?.ids.has(r.id)),cells=new Map();
    const tiles=new Map(),cameraWalls=new Map();
    // Keep the undivided tunnel surfaces, but let each camera cull distant
    // stretches independently, including the small rear-view cameras.
    function tile(x,z){
      const id=Math.floor(x/240)+','+Math.floor(z/240);
      if(!tiles.has(id))tiles.set(id,{verts:[],colors:[],lights:[]});
      return tiles.get(id);
    }
    const color=new T.Color(),key=(x,z)=>Math.floor(x/24)+','+Math.floor(z/24);
    for(const r of lanes)for(let i=1;i<r.profile.length;i++){
      const path=r.portal||r.profile,a=path[i-1],b=path[i],margin=Math.max(a[7]||0,b[7]||0,r.w/2)+1,entry={r,a,b};
      for(let u=Math.floor((Math.min(a[0],b[0])-margin)/24);u<=Math.floor((Math.max(a[0],b[0])+margin)/24);u++)
        for(let v=Math.floor((Math.min(a[1],b[1])-margin)/24);v<=Math.floor((Math.max(a[1],b[1])+margin)/24);v++){
          const k=u+','+v;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(entry);
        }
    }
    function overlap(x,y,z,owner){
      return (cells.get(key(x,z))||[]).some(({r,a,b})=>{
        if(r===owner||r.l!==owner.l||owner.liningEnds&&Object.values(owner.liningEnds).some(join=>join[3]===r.id)||(r.portal&&owner.portal&&r.en===owner.en))return false;
        if(owner.forkWalls?.some(f=>f.peer===r.id))return false;
        const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));
        return Math.abs(y-a[2]-t*(b[2]-a[2]))<1&&Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<r.w/2+.45;
      });
    }
    function quad(a,b,c,d,shade){
      const {verts,colors}=tile(a[0],a[2]);
      color.set(shade);for(const p of (d?[a,b,c,a,c,d]:[a,b,c])){verts.push(...p);colors.push(color.r,color.g,color.b);}
    }
    function fixture(a,b,c,d){
      const {lights}=tile(a[0],a[2]);
      for(const p of [a,b,c,a,c,d])lights.push(...p);
    }
    function indexWall(a,b,topA,topB){
      const wall={a,b,topA,topB};
      for(let i=Math.floor(Math.min(a[0],b[0])/24);i<=Math.floor(Math.max(a[0],b[0])/24);i++)
        for(let j=Math.floor(Math.min(a[2],b[2])/24);j<=Math.floor(Math.max(a[2],b[2])/24);j++){
          const k=i+','+j;if(!cameraWalls.has(k))cameraWalls.set(k,[]);
          cameraWalls.get(k).push(wall);
        }
    }
    function lining(a,b,c,d,u,v,row,top,bottom){
      const part=tile(a[0],a[2]),skin=part.skin??={xyz:[],uv:[]};
      const hi=1-(row*256+top)/1024,lo=1-(row*256+bottom)/1024;
      skin.xyz.push(...a,...b,...c,...a,...c,...d);
      skin.uv.push(u,lo,v,lo,v,hi,u,lo,v,hi,u,hi);
    }
    function tube(r,last,section,s0,s1){
      const row=r.l===-5?0:r.l===-7?1:2,u=s0/12,v=s1/12;
      // Use the same corners for the haunch, ceiling and both wall panels.
      for(let k=0;k<2;k++){
        const a=last[k],b=section[k];
        indexWall(a.foot,b.foot,a.cap[1],b.cap[1]);
        lining(a.foot,b.foot,b.spring,a.spring,u,v,row,20,251);
        lining(a.spring,b.spring,b.crown,a.crown,u,v,row,5,20);
      }
      lining(last[0].crown,section[0].crown,section[1].crown,last[1].crown,u,v,3,5,251);
      // Outer concrete protects the crown when exposed above the portal cut.
      quad(last[0].rim,section[0].rim,section[1].rim,last[1].rim,'#a4aaa0');
      // Local points use travel direction, positive across towards the right.
      function frame(s){
        const t=(s-s0)/(s1-s0);
        const a=last[0].foot,b=last[1].foot,c=section[0].foot,d=section[1].foot;
        const left=a.map((p,k)=>p+t*(c[k]-p)),right=b.map((p,k)=>p+t*(d[k]-p));
        const w=Math.hypot(right[0]-left[0],right[2]-left[2]),x=(right[0]-left[0])/w,z=(right[2]-left[2])/w;
        const at=(off,h,along=0)=>[left[0]+x*(w/2+off)+z*along,left[1]+.06+h,left[2]+z*(w/2+off)-x*along];
        return {at,w};
      }
      // Recessed fire cabinet, telephone panel and a locator lamp. Keep all
      // fittings inside the shoulder, including on the narrow two-lane tubes.
      const service=Math.floor(s1/72)*72;
      if(service>s0){
        const {at,w}=frame(service),side=service%144?1:-1;
        function panel(q,h,len,rise,depth,tint){
          const p=(s,y)=>at(side*(w/2-depth),y,s);
          const corners=[p(q,h),p(q+len,h),p(q+len,h+rise),p(q,h+rise)];
          if(tint)quad(...corners,tint);else fixture(...corners);
        }
        panel(-.96,.14,1.92,2.54,.05,'#394348');
        panel(-.83,.26,1.08,2.09,.075,'#b33427');
        panel(.29,.26,.54,2.09,.075,'#607370');
        panel(-.7,1.42,.81,.64,.09,'#282d2c');
        panel(-.42,.83,.25,.27,.1,'#f3dfba');
        panel(.36,1.28,.4,.58,.09,'#ffb32f');
        panel(-.87,2.47,1.74,.115,.10);
      }
      // Lane control heads are part of the static tunnel batch.
      const station=Math.floor((s1+260)/320)*320-260;
      if(station>s0){
        const {at,w}=frame(station);
        const panel=(a,b,y,h,depth,tint)=>quad(at(a,y,depth),at(b,y,depth),at(b,y+h,depth),at(a,y+h,depth),tint);
        panel(-w/2+.21,w/2-.21,5.19,.21,0,'#283233');
        for(let i=0;i<r.lanes;i++){
          const x=w*((i+.5)/r.lanes-.5);
          panel(x-.36,x+.36,4.86,.69,-.05,'#131b1d');
          panel(x-.046,x+.046,5.04,.39,-.08,'#58ff95');
          for(const sign of [-1,1])quad(at(x,4.96,-.09),at(x+sign*.23,5.19,-.09),at(x+sign*.23,5.31,-.09),at(x,5.08,-.09),'#58ff95');
        }
      }
    }
    const openEnds=new Set();
    for(const r of lanes)if(!r.covered){
      for(const p of [r.p[0],r.p.at(-1)])openEnds.add(r.l+','+p);
    }
    for(const r of lanes){
      const lit=r.l===-13||r.l===-14||r.l===-7||r.l===-5||r.l===-12;
      const p=r.portal||r.profile,wuhu=r.portal&&r.en==='Wuhu Street underpass';
      const crossing=r.boreStation!==undefined;
      let last,distance=0;
      const [first,lastRow]=r.liningRange||[0,p.length-1];
      for(let i=first;i<=lastRow;i++){
        const [x,z,y]=p[i],a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
        const join=r.liningEnds?.[i],nx=join?join[0]:r.portal?p[i][3]:-dz/len,nz=join?join[1]:r.portal?p[i][4]:dx/len;
        const section=[-1,1].map(sign=>{
          const u=sign*(((crossing ? join?.[2] : undefined) ?? r.liningWidths?.[i] ?? join?.[2] ?? (r.portal?p[i][7]:r.w/2+.20))+(r.platformWidth?.(x,z,sign)||0)),xx=x+nx*u,zz=z+nz*u;
          const land=height(xx,zz),floor=crossing?y:r.tunnelPavement?height.surface(xx,zz,r.l,r.id):r.portal?y+(1-p[i][5])*(land-height(x,z)):y;
          const rail=r.portal?p[i][6]:1;
          const top=r.covered?floor+5.55:Math.min(r.liningCaps?.[i]??Infinity,Math.max(floor+(y-land>1?.86:.12)*rail,land+.42*rail));
          const inset=r.tunnelPavement||lit ? .025 : 0;
          const spring=crossing?[xx,floor+5.12,zz]:null;
          const crown=crossing?[xx-sign*nx*.42,floor+5.55,zz-sign*nz*.42]:null;
          return {spring,crown,rail,raised:floor>land+.65,soffit:[xx,floor-.72,zz],pavement:[xx,floor+(r.tunnelPavement ? .004 : .012),zz],foot:[xx,floor-.06,zz],cap:[xx,top,zz],rim:[xx+sign*nx*.42,top+.16*rail,zz+sign*nz*.42],band:[xx-sign*nx*inset,y+1.04,zz-sign*nz*inset],stripe:[xx-sign*nx*inset,y+1.15,zz-sign*nz*inset]};
        });
        if(last){
          const previousDistance=distance;
          distance+=Math.hypot(x-p[i-1][0],z-p[i-1][1]);
          if(r.portal||r.tunnelPavement)quad(last[0].pavement,last[1].pavement,section[1].pavement,section[0].pavement,crossing?'#414648':'#52595b');
          if(section.some(q=>q.raised)||last.some(q=>q.raised)){
            quad(last[0].soffit,section[0].soffit,section[1].soffit,last[1].soffit,'#858c86');
            for(const k of [0,1])quad(last[k].soffit,section[k].soffit,section[k].foot,last[k].foot,'#969e95');
          }
          if(crossing)tube(r,last,section,r.boreStation+previousDistance,r.boreStation+distance);
          else for(const k of [0,1]){
            const q=section[k],v=last[k];
            if(q.rail===0&&v.rail===0)continue;
            if(!(r.tunnelPavement&&r.covered)){
              if(r.sharedWalls?.[i] & (1<<k))continue;
              if(r.forkWalls?.some(f=>f.side===k && i>f.lo && i<=f.hi))continue;
              if(overlap((q.foot[0]+v.foot[0])/2,(q.foot[1]+v.foot[1])/2,(q.foot[2]+v.foot[2])/2,r))continue;
            }
            quad(v.foot,q.foot,q.cap,v.cap,wuhu?(r.covered?'#626e70':'#92958c'):(r.covered?'#b6bcb1':'#bdb9a9'));
            if(r.tunnelPavement||lit)indexWall(v.foot,q.foot,v.cap[1],q.cap[1]);
            quad(v.cap,q.cap,q.rim,v.rim,wuhu?'#b2b5aa':'#d6d3c7');
            if(wuhu&&!r.covered){
              // Close the outside of the raised coping down to the actual bank.
              const toe=q=>[q.rim[0],Math.min(q.rim[1],height(q.rim[0],q.rim[2])-.09),q.rim[2]];
              quad(v.rim,q.rim,toe(q),toe(v),'#83897f');
            }
            if(r.covered)quad(v.band,q.band,q.stripe,v.stripe,'#68958d');
            const approach=!r.covered&&r.bore&&[-5,-7,-13].includes(r.l);
            if(approach){
              // A low concrete crash barrier follows the cut, even as it tapers
              // down to street level. Draw the top reveal against the wall.
              const edge=(p,h)=>[p.band[0],Math.min(p.cap[1],p.pavement[1]+h),p.band[2]];
              quad(edge(v,0),edge(q,0),edge(q,.61),edge(v,.61),'#818987');
              quad(edge(v,.61),edge(q,.61),edge(q,.69),edge(v,.69),'#e4e2d3');
            }
            if((wuhu||approach)&&q.rail===1&&Math.floor(distance/8)!==Math.floor(previousDistance/8)){
              // Set the reflectors into the wall, clear of wheels and mirrors.
              const top=Math.min(q.cap[1]-.10,q.pavement[1]+.85),side=k===0?1:-1;
              const marker=(s,h)=>[q.cap[0]+side*nx*.025+s*dx/len,top+h,q.cap[2]+side*nz*.025+s*dz/len];
              if(top>q.pavement[1]+.16)fixture(marker(-.16,-.085),marker(.16,-.085),marker(.16,.035),marker(-.16,.035));
            }
          }
          // Back the flared shoulders where they extend beyond the kerb ribbon.
          if(!crossing && r.liningWidths && (r.liningWidths[i]>r.w/2+1 || r.liningWidths[i-1]>r.w/2+1))
            quad(last[0].foot,last[1].foot,section[1].foot,section[0].foot,'#52595b');
          if(r.platformWidth)quad(last[0].foot,last[1].foot,section[1].foot,section[0].foot,'#8d928b');
          if(r.covered&&!crossing){
            quad(last[0].cap,last[1].cap,section[1].cap,section[0].cap,'#737c79');
            quad(last[0].rim,section[0].rim,section[1].rim,last[1].rim,'#a4aaa0');
            if(i%3===1)for(const k of [0,1]){
              const sign=k===0?1:-1,u=sign*(r.w/2-1.0),origin=[x+nx*u,y+5.45,z+nz*u];
              const v=(t,s)=>[origin[0]+dx/len*t+nx*s,origin[1],origin[2]+dz/len*t+nz*s];
              if(wuhu||lit||r.litFixtures)fixture(v(-.85,-.12),v(.85,-.12),v(.85,.12),v(-.85,.12));
              else quad(v(-.7,-.11),v(.7,-.11),v(.7,.11),v(-.7,.11),'#fff2cf');
            }
          }
        }
        if(i===r.hillMouth || join?.[4] || (r.covered&&(i===0||i===p.length-1)&&
          (wuhu||r.portalFrames||lit&&openEnds.has(r.l+','+x+','+z)))){
          // Face the exposed fill between the soffit and hillside. The entire
          // opening below the beam stays clear, including both shoulder strips.
          const [left,right]=section,head=q=>[q.rim[0],Math.max(q.cap[1]+1.05,height(q.rim[0],q.rim[2])+.35),q.rim[2]];
          if(crossing){
            // Overlap the independently tessellated open approach below
            // the surface, closing small wedges between different normals.
            const sill=(q,s)=>[q.foot[0]+s*dx/len,q.foot[1]-.05,q.foot[2]+s*dz/len];
            quad(sill(left,-1),sill(right,-1),sill(right,1),sill(left,1),'#363e40');
          }
          const lintel=q=>[q.rim[0],q.cap[1],q.rim[2]];
          quad(lintel(left),lintel(right),head(right),head(left),'#87908b');
          const lip=(q,h)=>[q.rim[0],q.cap[1]+h,q.rim[2]];
          const offset=i===0?-.08:.08;
          const front=(q,h)=>[q.rim[0]+dx/len*offset,q.cap[1]+h,q.rim[2]+dz/len*offset];
          quad(lip(left,0),lip(right,0),front(right,0),front(left,0),'#465353');
          quad(front(left,0),front(right,0),front(right,.24),front(left,.24),'#c4c8bd');
          for(const [k,q] of section.entries()){
            if(crossing)quad(q.spring,q.crown,q.cap,null,'#86918f');
            if(r.sharedWalls?.[i===0?1:i] & (1<<k))continue;
            const post=(out,h)=>[q.cap[0]+(k?1:-1)*nx*out+dx/len*offset,q.pavement[1]+h,q.cap[2]+(k?1:-1)*nz*out+dz/len*offset];
            quad(post(0,0),post(.42,0),post(.42,5.55),post(0,5.55),'#7c8784');
          }
        }
        last=section;
      }
    }
    const fork=window.HKKaiTak?.tunnelFork;
    if(fork){
      const rim=fork.boundary,floor=fork.node[2],at=(p,h)=>[p[0],floor+h,p[1]];
      const {verts,colors}=tile(rim[0][0],rim[0][1]);
      const faces=T.ShapeUtils.triangulateShape(rim.map(([x,z])=>new T.Vector2(x,z)),[]);
      for(const [h,shade] of [[.004,'#52595b'],[5.55,'#737c79'],[5.71,'#a4aaa0']]){
        color.set(shade);
        for(const face of faces)for(const i of face){verts.push(...at(rim[i],h));colors.push(color.r,color.g,color.b);}
      }
      for(let i=0;i<rim.length;i++){
        const a=rim[i],b=rim[(i+1)%rim.length];if(!a[2])continue;
        quad(at(a,-.06),at(b,-.06),at(b,5.71),at(a,5.71),'#b6bcb1');
        indexWall(at(a,-.06),at(b,-.06),floor+5.71,floor+5.71);
        // The clockwise outline has the inside of the cut on its right.
        const dx=b[0]-a[0],dz=b[1]-a[1],n=.025/Math.hypot(dx,dz);
        const stripe=(p,h)=>[p[0]+dz*n,floor+h,p[1]-dx*n];
        quad(stripe(a,1.04),stripe(b,1.04),stripe(b,1.15),stripe(a,1.15),'#68958d');
      }
    }
    const liningMaterial=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    const lightMaterial=new T.MeshBasicMaterial({color:0xffe7b5,side:T.DoubleSide});
    const finish=tubeFinish(T);
    for(const {verts,colors,lights,skin} of tiles.values()){
      if(skin){
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(skin.xyz,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(skin.uv,2));
        geo.computeBoundingSphere();
        const mesh=new T.Mesh(geo,finish);
        mesh.name='Yau Ma Tei tunnel structures';scene.add(mesh);
      }
      if(verts.length){
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
        geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        geo.computeVertexNormals();geo.computeBoundingSphere();
        const mesh=new T.Mesh(geo,liningMaterial);
        mesh.name='Yau Ma Tei tunnel structures';scene.add(mesh);
      }
      if(lights.length){
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(lights,3));geo.computeBoundingSphere();
        const mesh=new T.Mesh(geo,lightMaterial);
        mesh.name='Tunnel guide lights';scene.add(mesh);
      }
    }
    // Buffer attributes now own the tunnel mesh. Keep only the camera collision index.
    tiles.clear();
    cells.clear();
    window.HKWestTunnels?.draw(scene,height);
    return function chaseRange(origin,angle,range,rise){
      const dx=Math.sin(angle),dz=Math.cos(angle),x=origin.x,z=origin.z;
      const endX=x+dx*range,endZ=z+dz*range;
      let safe=range;
      for(let i=Math.floor(Math.min(x,endX)/24);i<=Math.floor(Math.max(x,endX)/24);i++)
        for(let j=Math.floor(Math.min(z,endZ)/24);j<=Math.floor(Math.max(z,endZ)/24);j++)
          for(const {a,b,topA,topB} of cameraWalls.get(i+','+j)||[]){
            const wx=b[0]-a[0],wz=b[2]-a[2],det=dx*wz-dz*wx;
            if(Math.abs(det)<.00001)continue;
            const ax=a[0]-x,az=a[2]-z,d=(ax*wz-az*wx)/det,t=(ax*dz-az*dx)/det;
            if(t<0||t>1||d<0||d>range)continue;
            const y=origin.y+rise*d/range;
            if(y>=a[1]+t*(b[1]-a[1])-.2&&y<=topA+t*(topB-topA)+.2)safe=Math.min(safe,Math.max(.25,d-.30));
          }
      return safe;
    };
  }
  window.HKNorthWorks={blocked,excavated,cutTerrain,tunnels,water:north.water};
})();
