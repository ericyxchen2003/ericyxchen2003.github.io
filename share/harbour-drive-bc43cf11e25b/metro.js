// Visible MTR rights of way. Rail coordinates are independent of road layers,
// vehicle spawning, navigation and the collision graph.
window.HKMetro=(()=>{
  const T=THREE,clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  // Chainage, half-length, external colour passenger-facing name and concourse base.
  const stations=[
    [[501,98,'#52767c','九龍灣','Kowloon Bay',-6.3],[1677,98,'#287367','牛頭角','Ngau Tau Kok',-7.8],
     [2505,98,'#ac392f','觀塘','Kwun Tong',-7.8]],
    [[350,110,'#487eb0','九龍塘','Kowloon Tong']],[],[],
    [[300,95,'#be7752','杏花邨','Heng Fa Chuen'],[1770,96,'#315a8d','柴灣','Chai Wan']]
  ];
  const routes=HKMetroData.map((data,index)=>{
    const {step,points}=data,end=points.length-1,length=step*end;
    const normals=points.map((p,i)=>{
      const a=points[Math.max(0,i-1)],b=points[Math.min(end,i+1)],x=b[0]-a[0],z=b[1]-a[1],r=1/Math.hypot(x,z);
      return [-z*r,x*r];
    });
    // All meshes, bogies and platform edges use the same cross sections.
    // Negative distances extend the tangent inside the covered approach.
    function at(s){
      const k=clamp(Math.floor(s/step),0,end-1),u=s/step-k,v=1-u;
      const a=points[k],b=points[k+1],n=normals[k],m=normals[k+1];
      const nx=n[0]*v+m[0]*u,nz=n[1]*v+m[1]*u;
      const x=a[0]*v+b[0]*u,z=a[1]*v+b[1]*u,y=a[2]*v+b[2]*u;
      const half=a[3]*v+b[3]*u;
      return {x,z,y,half,p:(d,h=0)=>[x+nx*d,y+h,z+nz*d]};
    }
    return {...data,index,length,at,stops:stations[index]};
  });

  // Keep trees out of track clearances, including the low East Rail banks.
  // Grid by segment so the city-wide planting loop only tests local tracks.
  const treeGrid=new Map(),cell=v=>Math.floor(v/40);
  for(const path of routes)for(let i=1;i<path.points.length;i++){
    const a=path.points[i-1],b=path.points[i];
    const pad=Math.max(a[3],b[3])+7;
    for(let u=cell(Math.min(a[0],b[0])-pad);u<=cell(Math.max(a[0],b[0])+pad);u++)
      for(let v=cell(Math.min(a[1],b[1])-pad);v<=cell(Math.max(a[1],b[1])+pad);v++){
        const key=u*2048+v;
        if(!treeGrid.has(key))treeGrid.set(key,[]);
        treeGrid.get(key).push([a,b]);
      }
  }
  function clearTree(x,y,z,h){
    const tracks=treeGrid.get(cell(x)*2048+cell(z));
    if(!tracks)return false;
    for(const [a,b] of tracks){
      const dx=b[0]-a[0],dz=b[1]-a[1];
      const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);
      const rail=a[2]+t*(b[2]-a[2]);
      if(y>rail+5.9||y+h*1.12<rail-1.55)continue;
      const r=a[3]+t*(b[3]-a[3])+2.22+h*.32;
      if((a[0]+t*dx-x)**2+(a[1]+t*dz-z)**2<r*r)return true;
    }
    return false;
  }

  // Vertex-coloured concrete and trim in one draw per section. UVs are
  // needed only for train skins and bilingual station panels.
  function builder(){
    const pos=[],color=[],uv=[],indices=[],colors=new Map();
    function quad(a,b,c,d,tint,rect){
      const i=pos.length/3;
      let col=colors.get(tint);
      if(!col){col=new T.Color(tint);colors.set(tint,col);}
      pos.push(...a,...b,...c,...d);
      for(let j=0;j<4;j++)color.push(col.r,col.g,col.b);
      indices.push(i,i+1,i+2,i,i+2,i+3);
      if(rect){
        const [x,y,X,Y]=rect;
        uv.push(x,y,X,y,X,Y,x,Y);
      }
    }
    function finish(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setAttribute('color',new T.Float32BufferAttribute(color,3));
      if(uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
      return g;
    }
    return {quad,finish};
  }
  // Extrude the same cross-section on a curve. Inner faces of joined
  // segments are omitted. Widths and offsets may change at either end.
  function strip(m,a,b,d,e,w,W,lo,hi,c,side=c,under=null){
    const l=d-w/2,r=d+w/2,L=e-W/2,R=e+W/2;
    m.quad(a.p(l,hi),a.p(r,hi),b.p(R,hi),b.p(L,hi),c);
    m.quad(a.p(l,lo),a.p(l,hi),b.p(L,hi),b.p(L,lo),side);
    m.quad(b.p(R,lo),b.p(R,hi),a.p(r,hi),a.p(r,lo),side);
    if(under)m.quad(a.p(r,lo),a.p(l,lo),b.p(L,lo),b.p(R,lo),under);
  }
  function bar(m,path,s,len,d,w,lo,hi,tint){
    const a=path.at(s-len/2),b=path.at(s+len/2);
    strip(m,a,b,d,d,w,w,lo,hi,tint,tint,tint);
    for(const q of [a,b])m.quad(q.p(d-w/2,lo),q.p(d+w/2,lo),q.p(d+w/2,hi),q.p(d-w/2,hi),tint);
  }

  const concrete='#b5b2a7',shade='#817f79',steel='#606b70',cream='#deded2',dark='#273337';
  function track(m,path,a,b,s,stop){
    const A=a.half+2.22,B=b.half+2.22;
    const bank=path.banks.some(([l,r])=>s>=l&&s<r);
    const island=stop&&path.index===0;
    const W=stop&&path.index!==0?6.55:A,V=stop&&path.index!==0?6.55:B;
    strip(m,a,b,0,0,W*2,V*2,-.84,-.23,'#676763',concrete,shade);
    strip(m,a,b,0,0,W*2-1,V*2-1,bank?-14:-1.54,-.84,shade,bank?'#76776b':'#a19e96',bank?null:shade);
    if(island){
      // Connect the new through platforms to the existing station footprints.
      // Recessed concourse glazing is above the road and clear of the trains.
      const bottom=stop[5];
      strip(m,a,b,0,0,W*2-2,V*2-2,bottom,-1.55,shade,'#455a63',shade);
      for(const h of [bottom+.36,-2.7]){
        strip(m,a,b,0,0,W*2-1.85,V*2-1.85,h,h+.42,concrete,cream,shade);
      }
      strip(m,a,b,0,0,2*a.half-3.48,2*b.half-3.48,-.23,1.07,'#d4cdaf',shade);
    }
    for(const side of [-1,1]){
      // A single thin strip instead of individual cable segments and insulators.
      if(!stop&&s>30&&s<path.length-30)
        strip(m,a,b,side*a.half,side*b.half,.05,.05,4.97,5.02,'#454747');
      for(const offset of [-.72,.72]){
        strip(m,a,b,side*a.half+offset,side*b.half+offset,.105,.105,-.23,0,'#adb3b2','#574c43');
      }
      if(stop){
        if(!island)strip(m,a,b,side*5.18,side*5.18,2.65,2.65,-.23,1.07,cream,shade);
        const inner=island?-1:1;
        strip(m,a,b,side*(a.half+inner*1.93),side*(b.half+inner*1.93),.23,.23,1.07,1.1,'#dcb441');
        const level=island?5.91:4.82;
        if(side===1)strip(m,a,b,0,0,2*W+1.4,2*V+1.4,level,level+.32,'#b5c0bd',cream,'#6b7778');
        const color=stop[2];
        // Open clerestory between the sill and fascia, no transparent shells.
        for(const [lo,hi,c] of [[-.62,1.18,cream],[1.18,1.46,color],[4.21,level-.22,color],[level-.22,level,cream]]){
          strip(m,a,b,side*W,side*V,.28,.28,lo,hi,c,c,c);
        }
      }else{
        strip(m,a,b,side*(A-.17),side*(B-.17),.34,.34,-.23,.68,concrete,'#bdbcb4');
        strip(m,a,b,side*(A-.17),side*(B-.17),.39,.39,.68,.79,'#cfd1c6',steel);
      }
    }
  }
  function station(m,path,stop,start,end){
    const [mid,len]=stop;
    // The existing footbridge at Kowloon Tong crosses above the tracks.
    const level=path.index?4.82:5.91;
    for(let s=mid-len+2;s<mid+len;s+=6){
      if(s<start||s>=end)continue;
      const w=path.index?6.55:path.at(s).half+2.22;
      for(const side of [-1,1]){
        bar(m,path,s,.34,side*(w-.14),.36,1.43,4.25,cream);
        if(!path.index)bar(m,path,s,.46,side*(w-.97),.3,stop[5]+.05,-1.52,concrete);
      }
      bar(m,path,s,.3,0,w*2,level-.37,level-.01,'#59686c');
      if(!path.index)bar(m,path,s,.57,0,.73,1.07,5.55,concrete);
    }
  }
  function portal(m,path,sign){
    // Full car lengths retire behind the opaque throat, never at its lip.
    const s=sign===1?0:path.length;
    for(let k=0;k<3;k++){
      const a=path.at(s+k*10*sign),b=path.at(s+(k+1)*10*sign);
      const A=a.half+2.3,B=b.half+2.3;
      strip(m,a,b,0,0,2*A+1,2*B+1,4.98,5.59,shade,concrete,dark);
      for(const side of [-1,1])strip(m,a,b,side*A,side*B,.61,.61,-.77,5,shade,shade);
      if(!k)m.quad(a.p(-A,-.25),a.p(A,-.25),a.p(A,5),a.p(-A,5),'#111819');
      if(k===2){
        bar(m,path,s+30*sign,1.2,0,2*B+1.35,4.7,5.85,concrete);
        for(const side of [-1,1])bar(m,path,s+30*sign,1.2,side*B,.93,-.75,4.7,concrete);
      }
    }
  }
  function buildSection(path,i,j,height){
    const m=builder(),start=i*path.step,end=j*path.step;
    const stopAt=s=>path.stops.find(([c,h])=>Math.abs(s-c)<h);
    for(let k=i;k<j;k++){
      const s=(k+.5)*path.step;
      track(m,path,path.at(k*path.step),path.at((k+1)*path.step),s,stopAt(s));
    }
    for(const stop of path.stops){
      station(m,path,stop,start,end);
      for(const sign of [-1,1]){
        const s=Math.round((stop[0]+sign*stop[1])/path.step)*path.step;
        if(s<start||s>=end)continue;
        const w=path.index?6.55:path.at(s).half+2.22;
        bar(m,path,s,.36,0,2*w+1.5,path.index?4.55:5.35,path.index?5.19:6.32,stop[2]);
        if(!path.index)bar(m,path,s,.35,0,2*w-1.75,stop[5],-1.53,concrete);
      }
    }
    for(const [s,d,r] of path.piers){
      if(s<start||s>=end)continue;
      const a=path.at(s),w=a.half+1.96;
      for(const off of r===undefined?[d]:[d,r]){
        const [x,,z]=a.p(off),foot=height(x,z)-a.y-1.1;
        if(foot< -2.5)bar(m,path,s,1.92,off,1.94,foot,-2.45,concrete);
      }
      const l=Math.min(d-1,-w),h=Math.max((r??d)+1,w);
      bar(m,path,s,2.3,(l+h)/2,h-l,-2.5,-1.56,'#a5a49b');
      bar(m,path,s,1.86,0,2*w-1,-1.61,-1.49,steel);
    }
    // Catenary brackets follow the outside of each track. Omit the
    // overhead fittings under the three low highway decks.
    for(let k=i;k<j;k++){
      if(k%4!==2)continue;
      const s=k*path.step;
      if(stopAt(s)||s<36||s>path.length-36||
        (!path.index&&((s>170&&s<240)||(s>880&&s<980)||s>2930)))continue;
      const d=path.at(s).half;
      for(const sign of [-1,1]){
        bar(m,path,s,.19,sign*(d+2.06),.18,.78,5.85,steel);
        bar(m,path,s,.16,sign*(d+.85),2.55,5.42,5.57,steel);
        bar(m,path,s,.12,sign*d,.15,5.02,5.42,dark);
      }
    }
    if(i===0)portal(m,path,1);
    if(j===path.points.length-1&&path.index!==4)portal(m,path,-1);
    return m.finish();
  }

  function texture(w,h,paint){
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;paint(canvas.getContext('2d'));
    const t=new T.CanvasTexture(canvas);
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;
    return t;
  }
  function stationPanel(path,stop){
    const [s,,accent,cn,en]=stop;
    const tex=texture(512,96,c=>{
      c.fillStyle=accent;c.fillRect(0,0,512,96);
      HKRailMarks.paint(c,18,14,83,67);
      c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
      c.font='bold 46px sans-serif';c.fillText(cn+'站',296,33);
      c.font='bold 23px sans-serif';c.fillText(en.toUpperCase(),296,72);
    });
    const m=builder();
    for(const side of [-1,1])for(const delta of [-62,0,62]){
      const point=(u,h)=>{
        const q=path.at(s+delta+u*side);
        return q.p(side*(path.index?6.94:q.half+2.59),path.index?h-1:h);
      };
      m.quad(point(-6,3.59),point(6,3.59),point(6,5.84),point(-6,5.84),0xffffff,[0,0,1,1]);
    }
    const sign=new T.Mesh(m.finish(),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));
    sign.name=cn+'站';return sign;
  }

  // One small opaque atlas per rolling stock type. The doors, reflection
  // bands and interior lights need no transparent panes or individual draws.
  function livery(east,island){
    return texture(1024,256,c=>{
      const stripe=east?'#358eba':'#c62839';
      function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
      function glass(x,y,w,h){
        c.fillStyle='#1c2d37';c.beginPath();c.roundRect(x,y,w,h,5);c.fill();
        fill(x+4,y+4,w-8,h*.65,'#475e6c');
        fill(x+5,y+5,w-10,3,'#ebd9ac');
        fill(x+4,y+h*.60,w-8,4,'#73868a');
      }
      fill(0,0,1024,256,'#fafafa');
      const metal=c.createLinearGradient(0,0,0,156);
      for(const [n,col] of [[0,'#858d8e'],[.12,'#d8dedf'],[.7,'#d5d7d2'],[1,'#929e9e']])metal.addColorStop(n,col);
      fill(0,0,1024,156,metal);
      fill(0,5,1024,7,stripe);
      fill(0,102,1024,13,stripe);
      fill(0,121,1024,2,'#757f82');
      fill(0,144,1024,8,'#536069');
      glass(10,32,44,60);glass(970,32,44,60);
      for(let i=0;i<5;i++){
        const x=74+193*i;
        fill(x,18,100,132,'#4d5d64');
        fill(x+2,21,96,127,metal);
        for(const j of [0,46])glass(x+7+j,31,40,64);
        fill(x+49,20,2,129,'#515961');
        fill(x+3,103,94,11,stripe);
        if(i<4)glass(x+110,32,72,60);
      }
      // The cab and the inset destination display occupy the second row.
      for(const i of [0,1,2,3]){
        const x=i*126;
        fill(x,160,124,96,'#101c24');fill(x+8,171,108,54,'#304855');
        fill(x+12,174,46,46,'#425c69');fill(x+66,174,46,46,'#425c69');
        fill(x+19,162,86,15,'#0c1719');
        c.textAlign='center';c.font='bold 12px sans-serif';c.fillStyle='#ffb43a';
        c.fillText(island?(i>=2?'堅尼地城':'柴灣'):east?(i>=2?'羅湖':'金鐘'):(i>=2?'黃埔':'調景嶺'),x+62,174);
        fill(x,230,124,17,stripe);
        for(const k of [7,95])fill(x+k,229,21,7,i%2?'#ff2525':'#fffce0');
      }
    });
  }
  // The sign of cab selects the head or tail, its magnitude the direction.
  // Local +Z is the cab end. Intermediate cars and cabs share the same
  // scale, coupler height, bogie centres and longitudinal window spacing.
  function carriage(east,cab){
    const m=builder(),half=east?11.52:10.93,nose=cab?1.42:0;
    const sideEnd=half-nose,accent=east?'#2e8ab4':'#b82937',silver='#aebaba';
    function face(a,b,c,d,color,rect){m.quad(a,b,c,d,color,rect||[.64,.08,.69,.13]);}
    function box(x,y,z,w,h,d,col){
      const l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2,t=y+h;
      face([l,t,a],[l,t,b],[r,t,b],[r,t,a],col);
      face([l,y,b],[l,y,a],[r,y,a],[r,y,b],col);
      for(const u of [l,r])face([u,y,a],[u,y,b],[u,t,b],[u,t,a],col);
      for(const v of [a,b])face([l,y,v],[r,y,v],[r,t,v],[l,t,v],col);
    }
    box(0,.47,0,2.74,.52,half*2,'#303a40');
    for(const s of [-1,1]){
      const x=s*1.54,z=s*(half-3.3);
      box(0,.14,z,2.94,.61,2.78,'#20282d');
      box(0,3.75,s*5.9,2.18,.21,4.2,'#889597');
      face([x,.99,-half],[x,.99,sideEnd],[x,3.43,sideEnd],[x,3.43,-half],0xffffff,[.001,.401,.999,.996]);
      face([x,3.43,-half],[x,3.43,sideEnd],[s*1.25,3.76,sideEnd],[s*1.25,3.76,-half],silver);
      if(cab){
        face([x,.99,sideEnd],[s*1.4,.99,half],[s*1.4,3.43,half-.35],[x,3.43,sideEnd],accent);
        face([x,3.43,sideEnd],[s*1.4,3.43,half-.35],[s*1.25,3.76,half-.48],[s*1.25,3.76,sideEnd],accent);
        face([s*1.56,1.81,sideEnd],[s*1.47,1.81,half-.33],[s*1.46,3.28,half-.56],[s*1.56,3.28,sideEnd],dark);
      }
    }
    const end=cab?half-.48:half;
    face([-1.25,3.76,-half],[-1.25,3.76,end],[1.25,3.76,end],[1.25,3.76,-half],'#b9bfbf');
    for(const s of cab?[-1]:[-1,1]){
      const z=s*half;
      face([-1.54,.98,z],[1.54,.98,z],[1.54,3.73,z],[-1.54,3.73,z],steel);
      box(0,1.03,s*(half+.15),2.26,2.34,.34,dark);
    }
    if(cab){
      const u=(Math.abs(cab)-1)*252+(cab<0?126:0);
      face([-1.4,.99,half],[1.4,.99,half],[1.4,3.43,half-.35],[-1.4,3.43,half-.35],0xffffff,
        [(u+1)/1024,.004,(u+123)/1024,.37]);
      face([-1.4,3.43,half-.35],[1.4,3.43,half-.35],[1.25,3.76,end],[-1.25,3.76,end],accent);
    }
    return m.finish();
  }

  // Distance is measured at the centre of the consist. A trapezoidal speed
  // profile gives continuous position and velocity at each dwell.
  function timetable(route,dir){
    const stops=route.stops.map(s=>s[0]);
    if(dir<0)stops.reverse();
    const points=dir>0?[-125,...stops,route.length+125]:[route.length+125,...stops,-125];
    const runs=[],accel=1.1;
    let time=0;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],length=Math.abs(b-a);
      const v=Math.min(route.index?21:19,Math.sqrt(length*accel));
      const ramp=v/accel,duration=length/v+ramp;
      runs.push({a,b,time,ramp,duration,v});
      time+=duration+(i<points.length-1?13:0);
    }
    function at(t){
      for(const r of runs){
        const u=t-r.time,left=r.duration-u;
        if(u<0)return r.a;
        if(left<0)continue;
        if(u<r.ramp)return r.a+dir*.5*accel*u*u;
        if(left<r.ramp)return r.b-dir*.5*accel*left*left;
        return r.a+dir*r.v*(u-r.ramp/2);
      }
      return points.at(-1);
    }
    return {at,time,runs};
  }
  function create(scene,height){
    const group=new T.Group(),steelwork=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    group.name='港鐵 · 地面及架空路段';scene.add(group);
    const cells=[],signs=[],stocks=[],sections=[],carBodies=[];
    let seconds=0,lamps=0,serviceStart=-Infinity,serviceEnd=Infinity,lastX=Infinity,lastZ=Infinity,lastRange=0;
    for(const path of routes){
      for(let i=0;i<path.points.length-1;i+=18){
        const j=Math.min(i+18,path.points.length-1);
        cells.push({path,i,j,p:path.at((i+j)/2*path.step)});
      }
      for(const stop of path.stops)signs.push({path,stop,p:path.at(stop[0])});
      const cycles=[1,-1].map(dir=>({dir,...timetable(path,dir)}));
      sections.push({path,cycles,near:false,epoch:null});
    }
    function stock(k){
      const east=k===1;
      if(!stocks[k]){
        const tex=livery(east,k===2);
        const mat=new T.MeshLambertMaterial({map:tex,vertexColors:true,side:T.DoubleSide,
          emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.36*lamps});
        // The two eight-car fleets share bodies. Only their destination atlases differ.
        const geometry=carBodies[+east]??=[0,1,-1,2,-2].map(c=>carriage(east,c));
        stocks[k]={mat,geometry,pool:[],used:0};
      }
      const set=stocks[k],index=set.used++;
      if(!set.pool[index]){
        const train=new T.Group();
        train.name=k===2?'港島綫 · 8 卡':east?'東鐵綫 · 9 卡':'觀塘綫 · 8 卡';
        for(const [i,g] of set.geometry.slice(0,3).entries()){
          const part=new T.InstancedMesh(g,set.mat,i?1:east?7:6);
          part.boundingSphere=new T.Sphere();part.instanceMatrix.setUsage(T.DynamicDrawUsage);train.add(part);
        }
        group.add(train);set.pool.push(train);
      }
      return set.pool[index];
    }
    const front=new T.Vector3(),rear=new T.Vector3(),up=new T.Vector3(0,1,0),matrix=new T.Matrix4();
    function consist(path,dir,s){
      const fleet=path.index===4?2:path.index?1:0,east=fleet===1,count=east?9:8,pitch=east?23.65:22.46;
      const train=stock(fleet);
      train.visible=true;
      const set=stocks[fleet];
      train.children[1].geometry=set.geometry[dir===1?1:3];
      train.children[2].geometry=set.geometry[dir===1?2:4];
      for(const mesh of train.children)mesh.count=0;
      for(let i=0;i<count;i++){
        const u=s+dir*((count-1)*.5-i)*pitch;
        if(u<12||u>path.length-12)continue;
        const a=path.at(u+dir*7.6),b=path.at(u-dir*7.6);
        front.fromArray(a.p(-dir*a.half));
        rear.fromArray(b.p(-dir*b.half));
        const cab=i===count-1;
        matrix.lookAt(cab?rear:front,cab?front:rear,up);
        matrix.setPosition(front.add(rear).multiplyScalar(.5));
        const mesh=train.children[i===0?1:cab?2:0];
        mesh.setMatrixAt(mesh.count++,matrix);
      }
      for(const mesh of train.children){
        mesh.visible=mesh.count>0;
        if(mesh.visible){
          mesh.instanceMatrix.needsUpdate=true;
          mesh.computeBoundingSphere();
        }
      }
    }
    function update(x,z,immediate=false,inspection){
      const range=inspection!==undefined?Math.max(550,inspection):HKScenery.compact?HKScenery.smoothDriving?425:575:920;
      if(immediate||range!==lastRange||Math.hypot(lastX-x,lastZ-z)>24){
        lastX=x;lastZ=z;lastRange=range;
        const distance=p=>Math.hypot(x-p.x,z-p.z);
        for(const section of sections)section.near=false;
        for(const c of cells){
          const d=distance(c.p);
          if(d<range+120){
            sections[c.path.index].near=true;
            if(!c.mesh){
              c.mesh=new T.Mesh(buildSection(c.path,c.i,c.j,height),steelwork);
              c.mesh.name='港鐵路軌 '+c.path.index+'/'+c.i;
              group.add(c.mesh);
            }
          }else if(c.mesh&&d>range+300){
            group.remove(c.mesh);c.mesh.geometry.dispose();c.mesh=null;
          }
        }
        for(const b of signs){
          const d=distance(b.p);
          if(d<range+75&&!b.mesh){
            b.mesh=stationPanel(b.path,b.stop);group.add(b.mesh);
          }else if(b.mesh&&d>range+275){
            group.remove(b.mesh);b.mesh.geometry.dispose();b.mesh.material.map.dispose();b.mesh.material.dispose();b.mesh=null;
          }
        }
      }
      for(const set of stocks)if(set)set.used=0;
      for(const section of sections){
        if(!section.near)continue;
        const {path,cycles}=section;
        if(section.epoch===null){
          // Seed the first service on approach. Camera turns, tile changes
          // and subsequent visits never reset the departure clock.
          let nearest=Infinity,at=0;
          for(const [i,p] of path.points.entries()){
            const d=(p[0]-x)**2+(p[1]-z)**2;
            if(d<nearest){nearest=d;at=i*path.step;}
          }
          let lo=0,hi=cycles[0].time;
          for(let i=0;i<16;i++){
            const m=(lo+hi)/2;
            if(cycles[0].at(m)<at)lo=m;else hi=m;
          }
          section.epoch=seconds-hi+6;
        }
        const headway=path.index?104:96;
        for(const cycle of cycles){
          if(seconds-cycle.time>=serviceEnd)continue;
          const phase=seconds-section.epoch+(cycle.dir===1?0:headway*.47);
          for(let t=(phase%headway+headway)%headway;t<cycle.time;t+=headway){
            // Gate departures, never remove an in-service train at closing.
            if(seconds-t<serviceStart||seconds-t>=serviceEnd)continue;
            const s=cycle.at(t);
            if(path.index===4&&s>path.stops[1][0])continue;
            if(s< -95||s>path.length+95)continue;
            const p=path.at(clamp(s,0,path.length));
            if(Math.hypot(p.x-x,p.z-z)>range-20)continue;
            consist(path,cycle.dir,s);
          }
        }
      }
      for(const set of stocks)if(set)for(let i=set.used;i<set.pool.length;i++)set.pool[i].visible=false;
    }
    return {update,advance(dt){seconds+=dt;},setTime(minutes,light){
      lamps=light;
      const open=minutes%1440<80||minutes%1440>=345;
      if(open&&serviceEnd!==Infinity){serviceStart=seconds;serviceEnd=Infinity;}
      if(!open&&serviceEnd===Infinity)serviceEnd=seconds?seconds:-Infinity;
      for(const set of stocks)if(set)set.mat.emissiveIntensity=.36*lamps;
    }};
  }
  return {create,routes,timetable,buildSection,clearTree};
})();
