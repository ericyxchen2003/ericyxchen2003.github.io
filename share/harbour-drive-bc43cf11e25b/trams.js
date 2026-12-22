// Passenger services on the surveyed double track. Depot and workshop sidings carry no through traffic.
window.HKTrams=(()=>{
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  function service(raw){
    const p=raw.p,arc=[0];
    for(let j=1;j<p.length;j++)arc.push(arc[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));
    function point(d){
      let lo=0,hi=p.length-1;
      while(hi-lo>1){const mid=(lo+hi)>>1;if(arc[mid]<=d)lo=mid;else hi=mid;}
      const t=clamp((d-arc[lo])/(arc[hi]-arc[lo]||1),0,1);
      return [p[lo][0]+(p[hi][0]-p[lo][0])*t,p[lo][1]+(p[hi][1]-p[lo][1])*t];
    }
    function pose(d){
      const [x,z]=point(d),a=point(d-2),b=point(d+2);
      return {x,z,yaw:Math.atan2(b[0]-a[0],a[1]-b[1])};
    }
    const stops=raw.stops.filter(([i])=>i!==0).map(([i,ref])=>({d:arc[i],ref}));
    const turnRef=raw.terminus==='HVE'?'HVT':raw.terminus;
    return {pose,stops,loop:p[0][0]===p.at(-1)[0]&&p[0][1]===p.at(-1)[1],turnRef,end:arc.at(-1),turn:stops.find(s=>s.ref===turnRef).d,terminus:raw.terminus};
  }
  function create(sim,signals){
    const routes=HKKennedyTownSites.tramRuns.map(service),vehicles=[];
    function position(v,d){
      v.d=d;Object.assign(v,v.route.pose(d));v.outbound=d>v.route.turn+.2;
    }
    for(const [routeIndex,fraction] of [[0,.17],[4,.487],[2,.9998],[1,.976],[3,.35],[5,.49],[6,.52]]){
      const route=routes[routeIndex],v={id:'tram-'+vehicles.length,kind:'tram',number:[24,82,118,36,96,103,132][vehicles.length],
        route,layer:0,height:4.9,halfLength:4.45,halfWidth:1.0,active:false,speed:0,dwell:0};
      position(v,route.end*fraction);v.next=route.stops.filter(s=>s.d<=v.d).length;vehicles.push(v);
    }
    // Reserve crossing turnouts and the tight Whitty Street approach before the leading bogie reaches
    // the opposing track. Without this, two trams can nose into the same
    // triangle from different arms and wait for one another indefinitely.
    const junctions=[[-3464,1022,37],[987,1912,26],[1317,1786,26]];
    function blocked(v,p,player,all){
      for(const [x,z,r] of junctions){
        if((p.x-x)**2+(p.z-z)**2>=r*r)continue;
        if(vehicles.some(o=>o!==v&&o.active&&(o.x-x)**2+(o.z-z)**2<r*r))return true;
      }
      if(Math.hypot(player.x-p.x,player.z-p.z)<8 && sim.trafficOverlap(player.x,player.z,player.yaw,player.layer||0,{...p,layer:0,kind:'tram',height:v.height,halfLength:v.halfLength,halfWidth:v.halfWidth}))return true;
      return all.some(o=>o!==v && o.active!==false && sim.trafficOverlap(p.x,p.z,p.yaw,0,o,v.halfLength,v.halfWidth,v.height));
    }
    function step(dt,player,all){
      const onIsland=HKKennedyTown.onIsland(player.x,player.z);
      for(const v of vehicles){
        if(!onIsland){v.active=false;continue;}
        if(v.dwell>0){v.dwell=Math.max(0,v.dwell-dt);continue;}
        if(!v.active){if(blocked(v,v,player,all))continue;v.active=true;}
        const r=v.route,stop=r.stops[v.next];
        let room=(stop?.d??r.end)-v.d;
        const lamp=signals?.approach(v.x+Math.sin(v.yaw)*v.halfLength,v.z-Math.cos(v.yaw)*v.halfLength,v.yaw,28);
        if(lamp && (lamp.phase==='red'||lamp.phase==='redAmber'||(lamp.phase==='amber'&&lamp.distance>v.speed*v.speed/4+1)))room=Math.min(room,Math.max(0,lamp.distance-1));
        const look=8+v.speed*v.speed/4;
        for(let d=1;d<=look;d+=2){
          if(blocked(v,r.pose(v.d+d),player,all)){room=Math.min(room,Math.max(0,d-2));break;}
        }
        const bend=r.pose(v.d+8).yaw-v.yaw;
        const speed=Math.min(7.2,Math.sqrt(14/Math.max(.05,Math.abs(Math.atan2(Math.sin(bend),Math.cos(bend))))),Math.sqrt(3.2*Math.max(0,room)));
        v.speed=clamp(speed,v.speed-2.1*dt,v.speed+.85*dt);
        const move=Math.min(Math.max(0,room),v.speed*dt);
        if(move>0&&!blocked(v,r.pose(v.d+move),player,all))position(v,v.d+move);
        else v.speed=0;
        if(stop && stop.d-v.d<.035){v.next++;v.dwell=stop.ref==='WTD'?45:stop.ref===r.turnRef?12:5;v.speed=0;}
        if(r.end-v.d<.035 && r.loop){
          // Closed circuit. Stay on the platform throughout the terminus layover.
          v.speed=0;v.dwell=12;v.next=0;position(v,0);
        }else if(r.end-v.d<.035){
          // The rest of the line is beyond the eastern edge of the playable track. Allow time for off-map service.
          v.active=false;v.dwell=35;v.speed=0;v.next=0;position(v,0);
        }
      }
    }
    return {vehicles,step};
  }
  const blinds=new Map();
  function destination(text,en,number){
    const key=number+text;
    if(blinds.has(key))return blinds.get(key);
    const canvas=document.createElement('canvas');canvas.width=384;canvas.height=112;
    const c=canvas.getContext('2d');c.fillStyle='#23271f';c.fillRect(0,0,384,112);
    c.textAlign='center';c.fillStyle='#f8e8b9';c.font='bold 48px sans-serif';c.fillText(text,224,55);
    c.font='bold 23px sans-serif';c.fillText(en,224,90);c.font='bold 47px sans-serif';c.fillText(number,58,72);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    const material=new THREE.MeshBasicMaterial({map:tex});blinds.set(key,material);return material;
  }
  function model(v){
    const g=new THREE.Group(),shell=HKCoastModels.geometry.shell('香港電車 '+v.number,g);
    const lights=HKCoastModels.geometry.shell('車廂夜燈',g);
    const green='#305e46',cream='#e9ddbc',glass='#607a7a',metal='#75796f';
    function box(x,y,z,w,h,l,col){
      const a=x-w/2,b=x+w/2,c=y-h/2,d=y+h/2,e=z-l/2,f=z+l/2;
      shell.quad([a,c,e],[a,d,e],[b,d,e],[b,c,e],col);shell.quad([a,c,f],[b,c,f],[b,d,f],[a,d,f],col);
      shell.quad([a,c,e],[a,c,f],[a,d,f],[a,d,e],col);shell.quad([b,c,e],[b,d,e],[b,d,f],[b,c,f],col);
      shell.quad([a,d,e],[a,d,f],[b,d,f],[b,d,e],col);
    }
    box(0,.35,0,1.46,.49,5.2,'#383d38');
    box(0,1.4,0,1.98,1.85,8.62,green);box(0,3.36,0,2,2.1,8.72,cream);
    box(0,2.46,0,2.04,.32,8.76,green);box(0,4.46,0,1.98,.18,8.7,'#c0beae');
    box(0,4.59,0,1.58,.15,8.33,'#a9ab9f');box(0,3.96,0,2.03,.08,8.73,green);
    for(const side of [-1,1]){
      box(side*1.015,2.28,0,.025,.06,8.55,cream);
      box(side*1.014,3.53,0,.018,.029,8.45,'#a7b1a7');
      for(const axle of [-1.82,1.82]){
        const cx=side*.77;
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6,b=(i+1)*Math.PI/6;
          shell.tri([cx,.35,axle],[cx,.35+.32*Math.cos(a),axle+.32*Math.sin(a)],[cx,.35+.32*Math.cos(b),axle+.32*Math.sin(b)],'#303634');
        }
      }
      for(let i=0;i<10;i++){
        const z=(i-4.5)*.84;
        box(side*1.008,3.52,z,.025,.90,.73,glass);
        const wx=side*1.024;
        lights.quad([wx,3.13,z-.33],[wx,3.13,z+.33],[wx,3.85,z+.33],[wx,3.85,z-.33],'#e8c78a');
        const door=side<0 && (i===0||i===8||i===9);
        box(side*.999,door?1.34:1.73,z,.026,door?1.64:.85,.73,door?'#263e37':glass);
        if(door)box(side*1.017,1.28,z+.16,.03,1.58,.035,cream);
      }
      box(0,3.48,side*4.365,1.76,.82,.032,glass);box(0,3.48,side*4.39,.085,.83,.035,cream);
      box(0,1.74,side*4.32,1.70,.90,.035,glass);
      box(0,1.74,side*4.35,.075,.90,.03,green);
      box(0,1.26,side*4.34,1.78,.052,.035,'#aeb7a6');
      const lz=side*4.38,col=side<0?'#ffe5a0':'#e15742';
      for(let i=0;i<16;i++){
        const angle=i*Math.PI/8,next=(i+1)*Math.PI/8;
        const point=(a,r,z)=>[r*Math.cos(a),.99+r*Math.sin(a),z];
        shell.tri([0,.99,lz],point(angle,.156,lz),point(next,.156,lz),'#d0c6aa');
        const z=lz+.008*side;
        shell.tri([0,.99,z],point(angle,.118,z),point(next,.118,z),col);
        lights.tri([0,.99,z+.007*side],point(angle,.118,z+.007*side),point(next,.118,z+.007*side),col);
      }
      box(0,.55,side*4.35,1.74,.16,.13,'#707975');
    }
    // Side view of the trailing trolley pole and its contact shoe.
    shell.quad([-.025,4.66,-1.2],[-.025,4.74,-1.2],[.025,5.62,2.9],[.025,5.55,2.9],'#454a42');
    box(0,5.61,2.92,.13,.10,.32,metal);shell.finish();lights.finish('night');
    const destinations={HVT:[['跑馬地','HAPPY VALLEY'],['堅尼地城','KENNEDY TOWN']],HVE:[['跑馬地','HAPPY VALLEY'],['筲箕灣','SHAU KEI WAN']],CBT:[['銅鑼灣','CAUSEWAY BAY'],['堅尼地城','KENNEDY TOWN']],WMT:[['西港城','WESTERN MARKET'],['筲箕灣','SHAU KEI WAN']],KTT:[['堅尼地城','KENNEDY TOWN'],['筲箕灣','SHAU KEI WAN']],WST:[['石塘咀','SHEK TONG TSUI'],['北角','NORTH POINT']],WTD:[['屈地街車廠','WHITTY ST DEPOT'],['筲箕灣','SHAU KEI WAN']]};
    const materials=destinations[v.route.terminus].map(([name,en])=>destination(name,en,v.number));
    const board=new THREE.Mesh(new THREE.PlaneGeometry(1.85,.54),materials[0]);board.rotation.y=Math.PI;board.position.set(0,2.81,-4.385);g.add(board);
    g.userData.destination=outbound=>{board.material=materials[Number(outbound)];};
    return g;
  }
  return {create,model};
})();
