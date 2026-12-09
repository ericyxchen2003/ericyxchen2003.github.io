// Surveyed building outlines. The pool's rising zinc shell and the temple's
// two tiled halls use the same streamed geometry and night fixtures as Kowloon.
window.HKKennedyTownModels=(()=>{
  const sites=HKKennedyTownSites,{faces,shell,badge}=HKCoastModels.geometry;
  const groups=new Map(Object.entries(sites.groups).flatMap(([kind,ids])=>ids.map(id=>[id,kind])));
  const replaces=b=>!b.foundation&&groups.has(b.id);
  function pavilion(b,kind,group,signs,lights,height,far){
    const walls=faces(b.p),front=walls[sites.fronts[b.id]]||walls[0],base=b.basePD,top=b.top;
    const pool=kind==='pool',eaves=base+(top-base)*(pool?.65:.62);
    const mesh=group&&shell(b.n,group);
    const center=b.p.reduce(([x,z],[a,c])=>[x+a/b.p.length,z+c/b.p.length],[0,0]);
    for(const f of walls){
      const a=f.at(-f.w/2,0,0),b=f.at(f.w/2,0,0);
      mesh?.quad([a[0],Math.min(base,height(a[0],a[2])-.2),a[2]],[b[0],Math.min(base,height(b[0],b[2])-.2),b[2]],f.at(f.w/2,eaves,0),f.at(-f.w/2,eaves,0),pool?'#7a9eaa':'#b9b2a1');
      if(pool&&f.w>2){
        mesh?.quad(f.at(-f.w/2,base+.9,.08),f.at(f.w/2,base+.9,.08),f.at(f.w/2,eaves-.28,.08),f.at(-f.w/2,eaves-.28,.08),'#557784');
        if(!far){
          const bays=Math.ceil(f.w/3.1);
          for(let i=0;i<bays;i++){
            const u=f.w*(i/bays-.5);
            mesh?.quad(f.at(u,base+.8,.14),f.at(u+.12,base+.8,.14),f.at(u+.12,eaves,.14),f.at(u,eaves,.14),'#c2ceca');
          }
          lights?.litPanel(f.at,0,eaves-.55,.18,f.w*.85,.13,'#d3e9eb');
        }
      }
    }
    if(pool&&mesh){
      // Three concentric eaves strips follow the tapered harbour-side footprint.
      const ring=(p,t)=>[p[0]*(1-t)+center[0]*t,eaves+(top-eaves)*Math.sin(t*Math.PI/2),p[1]*(1-t)+center[1]*t];
      const bands=far?3:9;
      for(let i=0;i<b.p.length;i++){
        const a=b.p[i],c=b.p[(i+1)%b.p.length];
        for(let j=0;j<bands;j++)mesh.quad(ring(a,j/bands),ring(c,j/bands),ring(c,(j+1)/bands),ring(a,(j+1)/bands),j%3?'#c9d2d0':'#adbebd');
      }
    }else if(!pool){
      const at=(u,y,v)=>[center[0]+.78*u+.625*v,y,center[1]+.625*u-.78*v];
      for(const u of [-3.6,3.4]){
        for(const sign of [-1,1]){
          const p=(du,v,h)=>at(u+sign*du,eaves+h,v);
          mesh?.quad(p(3.4,-4.9,.25),p(3.4,4.9,.25),p(1.55,4.65,.73),p(1.55,-4.65,.73),'#596b60');
          mesh?.quad(p(1.55,-4.65,.73),p(1.55,4.65,.73),p(0,4.5,2.16),p(0,-4.5,2.16),'#738377');
          for(const v of [-4.52,4.52])mesh?.tri(p(3.38,v,.25),p(0,v,2.18),p(0,v,.22),'#c5b6a7');
        }
        // Raised ceramic ridge and its turned-up ends.
        for(let i=0;i<8;i++){
          const a=-4.75+i*1.1875,c=a+1.1875,crest=v=>eaves+2.54+.65*(Math.abs(v)/4.75)**5;
          mesh?.quad(at(u-.16,crest(a),a),at(u-.16,crest(c),c),at(u+.16,crest(c),c),at(u+.16,crest(a),a),'#b98259');
        }
      }
      if(!far){
        mesh?.quad(front.at(-1.12,base,.1),front.at(1.12,base,.1),front.at(1.12,base+2.7,.1),front.at(-1.12,base+2.7,.1),'#843d35');
        lights?.litPanel(front.at,0,base+3.1,.19,2.5,.16,'#edbe75');
      }
    }
    if(!far&&signs&&b.n)badge(front,signs,pool?eaves-.9:base+3.3,.27,Math.min(front.w*.92,pool?8:3.4),pool?1:.64,[b.n,b.en,pool?'#366574':'#874d41']);
    mesh?.finish();
  }
  // The granite verandahs at High Street and the red-brick schools keep
  // their surveyed walls, heights and courtyards under the detailed facade.
  function historicBlock(b,kind,group,signs,lights,height,far){
    const granite=kind==='granite',church=kind==='kauYan'||kind==='rhenish';
    const wall=granite?'#9d9989':church?'#a5836c':kind==='midSchool'?'#ddceae':'#a56250',trim=granite?'#c7bcaa':'#e3d2b6';
    const mesh=group&&shell(b.n,group),walls=faces(b.p);
    const rings=[b.p,...(b.holes||[])].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z)));
    if(mesh){
      const vertices=rings.flat();
      for(const t of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1))){
        mesh.tri(...t.map(i=>[vertices[i].x,b.top,vertices[i].y]),granite?'#97998a':'#786e64');
      }
    }
    const panel=(f,l,r,y,h,d,col)=>mesh?.quad(f.at(l,y,d),f.at(r,y,d),f.at(r,h,d),f.at(l,h,d),col);
    const floor=b.basePD,top=b.top,h=top-floor;
    for(const f of [...walls,...(b.holes||[]).flatMap(faces)]){
      const l=-f.w/2,r=-l,a=f.at(l,floor,0),c=f.at(r,floor,0);
      if(!b.base){a[1]=Math.min(floor,height(a[0],a[2])-.25);c[1]=Math.min(floor,height(c[0],c[2])-.25);}
      mesh?.quad(a,c,f.at(r,top,0),f.at(l,top,0),wall);
      if(f.w<2.8||h<3)continue;
      panel(f,l,r,top-.38,top,.14,trim);
      const levels=kind==='midMuseum'?4:kind==='midUniversity'?3:kind==='market1906'?2:Math.max(1,Math.min(4,Math.round(h/(church?8:4.8)))),rise=(h-.6)/levels;
      const count=Math.max(1,Math.round(f.w/(granite?4.35:3.45))),bay=f.w/count;
      for(let level=0;level<levels;level++){
        const sill=floor+level*rise+.55,arch=Math.min(bay*.34,rise*.29),spring=sill+rise*.55;
        panel(f,l,r,sill-.28,sill-.13,.11,trim);
        for(let i=0;i<count;i++){
          const u=l+(i+.5)*bay,half=bay*(granite?.38:.31);
          panel(f,u-half,u+half,sill,spring,.055,'#424e4d');
          const segments=church?2:far?3:8;
          for(let j=0;j<segments;j++){
            const rim=(index,extra,d)=>{
              const angle=Math.PI*index/segments;
              return f.at(u+Math.cos(angle)*(half+extra),spring+Math.sin(angle)*(arch+extra)*(church?1.52:1),d);
            };
            mesh?.tri(f.at(u,spring,.055),rim(j,0,.055),rim(j+1,0,.055),'#424e4d');
            mesh?.quad(rim(j,0,.12),rim(j,.20,.12),rim(j+1,.20,.12),rim(j+1,0,.12),trim);
          }
          if(!far){
            for(const side of [-1,1])panel(f,u+side*half-.10,u+side*half+.10,sill,spring,.13,trim);
            if(!granite)panel(f,u-.055,u+.055,sill,spring,.12,trim);
            if((i+level)%4===0)lights?.litPanel(f.at,u,(sill+spring)/2,.09,half*1.38,(spring-sill)*.77,'#dfc69c');
          }
        }
      }
    }
    const front=walls[sites.fronts[b.id]]||walls[0];
    if(signs&&!far&&b.n&&front.w>6)badge(front,signs,Math.min(top-.6,floor+3.6),.21,Math.min(front.w*.82,7.8),.65,[b.n,b.en,granite?'#555b55':'#744e43']);
    if(mesh&&kind==='midMuseum'){
      // Twin verandahs follow the bowed north-east frontage of Kom Tong Hall.
      for(const f of walls){
        const [x,,z]=f.at(0,0,0);
        if(z>=1554.5||x< -1978||f.w<1.2)continue;
        const l=-f.w/2,r=-l;
        for(const y of [floor+h*.27,floor+h*.53]){
          mesh.quad(f.at(l,y,0),f.at(r,y,0),f.at(r,y,1.05),f.at(l,y,1.05),trim);
          panel(f,l,r,y-.21,y,1.05,trim);
          panel(f,l,r,y+.77,y+.89,1.01,'#405248');
          if(!far){
            const pickets=Math.ceil(f.w/.67);
            for(let i=0;i<pickets;i++){
              const u=l+(i+.5)*f.w/pickets;
              panel(f,u-.035,u+.035,y,y+.8,1.01,'#405248');
            }
          }
        }
        const cy=floor+h*.27,cap=floor+h*.82;
        const at=(i,y)=>f.at(.25*Math.cos(i*Math.PI/3),y,.78+.25*Math.sin(i*Math.PI/3));
        for(let i=0;i<6;i++)mesh.quad(at(i,cy),at(i+1,cy),at(i+1,cap),at(i,cap),'#dac8b1');
      }
    }
    if(mesh&&kind==='midUniversity'){
      // The clock turret sits over the main entrance facing Bonham Road.
      const cx=-3315,cz=1293;
      const ring=(i,h,r)=>[cx+r*Math.cos(i*Math.PI/4),top+h,cz+r*Math.sin(i*Math.PI/4)];
      for(let i=0;i<8;i++){
        for(const [y,z,r,t,color] of [[0,2.7,3,3,wall],[2.7,3,3.2,3.2,trim],[3,4.4,3,2.45,'#647a70'],[4.4,5.5,2.45,1.26,'#71857a'],[5.5,6.3,1.26,.21,'#546c62']]){
          mesh.quad(ring(i,y,r),ring(i+1,y,r),ring(i+1,z,t),ring(i,z,t),color);
        }
      }
      for(const [tx,tz] of [[-3354,1293],[-3352,1302],[-3278,1297],[-3279,1305]]){
        const tur=(i,r,h)=>[tx+r*Math.cos(i*Math.PI/4),top+h,tz+r*Math.sin(i*Math.PI/4)];
        for(let i=0;i<8;i++){
          mesh.quad(tur(i,1.7,0),tur(i+1,1.7,0),tur(i+1,1.7,1.8),tur(i,1.7,1.8),trim);
          mesh.tri(tur(i,1.85,1.8),tur(i+1,1.85,1.8),[tx,top+3.35,tz],'#668075');
        }
      }
      for(let i=0;i<12;i++){
        const dial=j=>[cx+.9*Math.cos(j*Math.PI/6),top+1.4+.9*Math.sin(j*Math.PI/6),cz-3.02];
        mesh.tri([cx,top+1.4,cz-3.02],dial(i),dial(i+1),'#e7dfc7');
      }
      mesh.quad([cx-.07,top+1.35,cz-3.03],[cx+.07,top+1.35,cz-3.03],[cx+.07,top+2.1,cz-3.03],[cx-.07,top+2.1,cz-3.03],'#4f5149');
    }
    if(mesh&&b.id===14130232){
      // The nave and transepts on the surveyed Caine Road cathedral footprint.
      const ridge=(a,c,width,rise)=>{
        const dx=c[0]-a[0],dz=c[1]-a[1],len=Math.hypot(dx,dz);
        const eave=(p,side)=>[p[0]+side*dz/len*width,top+.08,p[1]-side*dx/len*width];
        const crest=p=>[p[0],top+rise,p[1]];
        for(const side of [-1,1])mesh.quad(eave(a,side),eave(c,side),crest(c),crest(a),'#656f70');
        for(const p of [a,c])mesh.tri(eave(p,1),crest(p),eave(p,-1),trim);
      };
      ridge([-1664,1901],[-1658,1839],8.6,5.4);
      ridge([-1675,1859],[-1648,1862],6.1,4.8);
    }
    if(mesh&&b.id===14123210){
      // The survey traces the circular entrance at Bonham Road and Western Street.
      const base=height(-3037.6,1307.5)+.10,roof=base+4.5;
      for(const f of walls){
        const [x,,z]=f.at(0,0,0);
        if(x< -3044||x> -3033||z<1300||z>1311)continue;
        const l=-f.w/2,r=-l;
        mesh.quad(f.at(l,roof,1.15),f.at(r,roof,1.15),f.at(r,roof+.55,1.15),f.at(l,roof+.55,1.15),'#e9d9be');
        mesh.quad(f.at(l,roof+.55,0),f.at(l,roof+.55,1.15),f.at(r,roof+.55,1.15),f.at(r,roof+.55,0),'#c6baa6');
        if(!far)for(let j=0;j<8;j++){
          const ring=(i,y,rad)=>f.at(rad*Math.cos(i*Math.PI/4),y,.85+rad*Math.sin(i*Math.PI/4));
          for(const [lo,hi,radius] of [[base,base+.28,.28],[base+.28,roof-.36,.2],[roof-.36,roof,.30]]){
            mesh.quad(ring(j,lo,radius),ring(j+1,lo,radius),ring(j+1,hi,radius),ring(j,hi,radius),'#e7d8bc');
          }
        }
      }
    }
    mesh?.finish();
  }

  function stairs(path,moving,height,mesh,granite=false,levels){
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<.15)continue;
      const extent=granite?1.90:moving?.70:1.0,steps=Math.max(1,Math.ceil(len/(granite?.57:.40)));
      const at=(t,off,y)=>[a[0]+dx*t+dz/len*off,y,a[1]+dz*t-dx/len*off];
      const level=t=>levels?levels[i-1]+(levels[i]-levels[i-1])*t+.19:height(a[0]+dx*t,a[1]+dz*t)+.14;
      for(let j=0;j<steps;j++){
        const t=j/steps,v=(j+1)/steps,y=level(t),h=level(v);
        if(granite){
          const slabs=['#a7a197','#92938b','#b1aca2','#9c9b94'];
          const edges=j%2?[-extent,-1.15,-.12,.83,extent]:[-extent,-.70,.35,1.25,extent];
          for(let k=1;k<edges.length;k++){
            const l=edges[k-1]+.012,r=edges[k]-.012;
            mesh.quad(at(t,l,y),at(t,r,y),at(v,r,y),at(v,l,y),slabs[(j+k)%slabs.length]);
          }
        }else mesh.quad(at(t,-extent,y),at(t,extent,y),at(v,extent,y),at(v,-extent,y),moving?'#758685':'#a39786');
        mesh.quad(at(v,-extent,y),at(v,extent,y),at(v,extent,h),at(v,-extent,h),'#5d6866');
      }
      if(moving){
        for(const side of [-extent,extent]){
          const y=level(0),h=level(1);
          mesh.quad(at(0,side,y),at(1,side,h),at(1,side,h+.80),at(0,side,y+.80),'#a6bab4');
          mesh.quad(at(0,side,y+.80),at(1,side,h+.80),at(1,side,h+.91),at(0,side,y+.91),'#344847');
        }
      }
    }
  }
  function waterfrontBuilding(b,kind,group,signs,fixtures,height,far){
    const office=kind==='westpoint',tower=office&&b.base>2;
    const mesh=group&&shell(office?'西港中心':'港島西廢物轉運站',group);
    const walls=faces(b.p),floor=b.basePD,top=b.top;
    if(mesh)HKCoastModels.geometry.cap(mesh,b.p.map(([x,z])=>[x,top,z]),office?'#999d97':'#c3ccc3');
    for(const f of walls){
      const left=-f.w/2,right=-left;
      const a=f.at(left,floor,0),c=f.at(right,floor,0);
      if(!b.base){a[1]=Math.min(a[1],height(a[0],a[2])-.25);c[1]=Math.min(c[1],height(c[0],c[2])-.25);}
      mesh?.quad(a,c,f.at(right,top,0),f.at(left,top,0),office?'#c6c1ae':'#a3b2a6');
      if(f.w<2.8)continue;
      const pitch=office?3.85:5.2;
      for(let y=floor+.75;y+2.2<top;y+=pitch){
        const h=office?2.45:1.48,shade=office?'#51656f':'#647c77';
        mesh?.quad(f.at(left+.26,y,.05),f.at(right-.26,y,.05),f.at(right-.26,y+h,.05),f.at(left+.26,y+h,.05),shade);
        if(!far&&f.w>4&&Math.round((y-floor)/pitch)%3===1)fixtures?.litPanel(f.at,-f.w*.12,y+h*.5,.08,f.w*.25,h*.86,'#d6c5a2');
      }
      if(office&&!far){
        for(let u=left+.15;u<right-.1;u+=3.05)
          mesh?.quad(f.at(u,floor,.11),f.at(u+.14,floor,.11),f.at(u+.14,top,.11),f.at(u,top,.11),'#c1bcae');
      }
    }
    if(tower&&mesh){
      const crown=(angle,latitude)=>[-3111.8+8*Math.cos(latitude)*Math.cos(angle),top+6.6*Math.sin(latitude),881.6+8*Math.cos(latitude)*Math.sin(angle)];
      for(let i=0;i<16;i++)for(let j=0;j<4;j++){
        const a=i*Math.PI/8,c=(i+1)*Math.PI/8,lo=j*Math.PI/8,hi=(j+1)*Math.PI/8;
        mesh.quad(crown(a,lo),crown(c,lo),crown(c,hi),crown(a,hi),(i+j)%3?'#849daa':'#a9b9bb');
      }
    }
    mesh?.finish();
    const f=walls[sites.fronts[b.id]]||walls[0];
    if(!far&&signs&&f.w>5&&(office&&!tower||b.id===14248028))
      badge(f,signs,floor+3.2,.22,Math.min(f.w*.82,7.5),.85,office?['西港中心','THE WESTPOINT','#585651']:['港島西廢物轉運站','ISLAND WEST TRANSFER STATION','#3b605a']);
  }
  function shoreHut(b,group,height,far){
    if(!group)return;
    const mesh=shell('西環泳棚・沿岸棚屋',group),walls=faces(b.p);
    const floor=b.basePD,eaves=floor+2.8;
    for(const f of walls){
      const left=-f.w/2,right=-left,a=f.at(left,floor,0),c=f.at(right,floor,0);
      a[1]=Math.min(floor,height(a[0],a[2])-.18);c[1]=Math.min(floor,height(c[0],c[2])-.18);
      mesh.quad(a,c,f.at(right,eaves,0),f.at(left,eaves,0),'#759782');
      if(!far&&f.w>3){
        mesh.quad(f.at(-.50,floor,.045),f.at(.50,floor,.045),f.at(.50,floor+2.12,.045),f.at(-.50,floor+2.12,.045),'#426453');
        for(let u=left+.25;u<right-.13;u+=.50){
          if(Math.abs(u)<.65)continue;
          mesh.quad(f.at(u,floor,.035),f.at(u+.04,floor,.035),f.at(u+.04,eaves,.035),f.at(u,eaves,.035),'#627f6f');
        }
      }
    }
    const p=b.p;
    const len=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);
    const start=len(p[0],p[1])<len(p[1],p[2])?0:1;
    const [a,c,d,e]=[0,1,2,3].map(i=>[p[(i+start)%4][0],eaves,p[(i+start)%4][1]]);
    const ridge=(a,b)=>[(a[0]+b[0])/2,eaves+.82,(a[2]+b[2])/2];
    const g=ridge(a,c),h=ridge(e,d);
    mesh.quad(a,g,h,e,'#86aaa5');mesh.quad(c,d,h,g,'#779a93');
    mesh.tri(a,c,g,'#72917c');mesh.tri(d,e,h,'#72917c');
    mesh.finish();
  }
  function westernMarket(b,group,signs,lights,height,far){
    const eaves=b.top-3.1;
    historicBlock({...b,top:eaves},'market1906',group,null,lights,height,far);
    const front=faces(b.p).filter(f=>f.w>12).sort((a,c)=>c.at(0,0,0)[2]-a.at(0,0,0)[2])[0];
    if(signs&&!far)badge(front,signs,b.basePD+5.65,.39,6.5,.82,['西港城','WESTERN MARKET','#743e35']);
    if(!group)return;
    const mesh=shell('西港城・斜頂與角樓',group);
    const base=b.basePD;
    const door=(u,h,d)=>front.at(u,base+h,d);
    mesh.quad(door(-2.55,0,.21),door(2.55,0,.21),door(2.55,3.0,.21),door(-2.55,3.0,.21),'#32443f');
    for(const side of [-1,1]){
      const l=side<0?-2.90:2.55;
      mesh.quad(door(l,0,.28),door(l+.35,0,.28),door(l+.35,3,.28),door(l,3,.28),'#d8c8ac');
    }
    for(let i=0;i<12;i++){
      const rim=(j,r)=>door(Math.cos(j*Math.PI/12)*r,3+Math.sin(j*Math.PI/12)*r*.67,.3);
      mesh.tri(door(0,3,.21),rim(i,2.55),rim(i+1,2.55),'#425550');
      mesh.quad(rim(i,2.55),rim(i,2.9),rim(i+1,2.9),rim(i+1,2.55),'#d8c8ac');
    }
    const at=(u,y,v)=>[-2022.6+.965*u-.262*v,y,962.45+.262*u+.965*v];
    for(const side of [-1,1]){
      mesh.quad(at(12.4*side,eaves,-24.2),at(12.4*side,eaves,24.2),at(0,b.top,20.6),at(0,b.top,-20.6),'#626d70');
      mesh.tri(at(-12.4,eaves,24.2*side),at(12.4,eaves,24.2*side),at(0,b.top,20.6*side),'#768080');
      for(const end of [-1,1]){
        const p=(i,y,r)=>at(11.2*side+Math.cos(i*Math.PI/5)*r,y,22.6*end+Math.sin(i*Math.PI/5)*r);
        for(let i=0;i<10;i++){
          for(const [lo,hi,r,col] of [[b.basePD,eaves,1.45,'#a45948'],[eaves-.75,eaves-.42,1.56,'#ddcdb1'],[eaves,eaves+.40,1.64,'#d9c9ae']])
            mesh.quad(p(i,lo,r),p(i+1,lo,r),p(i+1,hi,r),p(i,hi,r),col);
          for(let y=b.basePD+1.8;y<eaves-1;y+=2.25)
            mesh.quad(p(i,y,1.48),p(i+1,y,1.48),p(i+1,y+.30,1.48),p(i,y+.30,1.48),'#dbcbb6');
          mesh.tri(p(i,eaves+.4,1.65),p(i+1,eaves+.4,1.65),p(i,b.top+.3,0),'#576a70');
        }
      }
    }
    mesh.finish();
  }
  function manMoHall(b,group,signs,lights,height,far){
    const walls=faces(b.p),front=walls.reduce((a,c)=>a.at(0,0,0)[2]<c.at(0,0,0)[2]?a:c);
    const mesh=group&&shell(b.n,group),floor=b.basePD,eaves=b.top-2.1;
    for(const f of walls){
      const l=-f.w/2,r=-l,a=f.at(l,floor,0),c=f.at(r,floor,0);
      a[1]=Math.min(floor,height(a[0],a[2])-.2);c[1]=Math.min(floor,height(c[0],c[2])-.2);
      mesh?.quad(a,c,f.at(r,eaves,0),f.at(l,eaves,0),'#d4c9ae');
    }
    const half=Math.min(1.6,front.w*.26);
    mesh?.quad(front.at(-half,floor,.08),front.at(half,floor,.08),front.at(half,eaves-.45,.08),front.at(-half,eaves-.45,.08),'#954138');
    if(!far){
      const panel=(l,r,bottom,top,depth,col)=>mesh?.quad(front.at(l,bottom,depth),front.at(r,bottom,depth),front.at(r,top,depth),front.at(l,top,depth),col);
      for(const side of [-1,1]){
        const u=side*(half+.16);
        panel(u-.13,u+.13,floor,eaves-.55,.18,'#a69c87');
        if(front.w>8){
          const bay=side*front.w*.31;
          panel(bay-.85,bay+.85,floor+1.04,floor+2.72,.10,'#706c58');
          for(const delta of [-.6,-.2,.2,.6])panel(bay+delta-.05,bay+delta+.05,floor+1.04,floor+2.72,.13,'#954c3f');
          panel(bay-.85,bay+.85,floor+1.83,floor+1.94,.14,'#954c3f');
        }
      }
      if(b.id===14253963){
        // Granite drum platforms flank the three-bay entrance on Hollywood Road.
        for(const side of [-1,1]){
          const u=side*(half+1.4),l=u-.8,r=u+.8;
          mesh?.quad(front.at(l,floor+.64,.2),front.at(r,floor+.64,.2),front.at(r,floor+.64,1.4),front.at(l,floor+.64,1.4),'#b4aa95');
          for(const edge of [l,r])mesh?.quad(front.at(edge,floor,.2),front.at(edge,floor,1.4),front.at(edge,floor+.64,1.4),front.at(edge,floor+.64,.2),'#a49b87');
          mesh?.quad(front.at(l,floor,1.4),front.at(r,floor,1.4),front.at(r,floor+.64,1.4),front.at(l,floor+.64,1.4),'#9e9787');
        }
      }
      if(signs)badge(front,signs,eaves-.62,.24,Math.min(3.4,front.w*.72),.69,[b.n,b.en,'#794536']);
      lights?.litPanel(front.at,0,eaves-1.15,.20,half*1.4,.13,'#efb96c');
    }
    if(!mesh)return;
    // Interpolate across the four surveyed walls. Each hall has its own
    // transverse tiled ridges and raised finials above the street elevation.
    const corners=b.p.slice().sort((a,c)=>a[1]-c[1]);
    const [left,right]=corners.slice(0,2).sort((a,c)=>a[0]-c[0]);
    const [backLeft,backRight]=corners.slice(2).sort((a,c)=>a[0]-c[0]);
    const at=(u,v,y)=>{
      const xy=i=>(1-v)*((1-u)*left[i]+u*right[i])+v*((1-u)*backLeft[i]+u*backRight[i]);
      return [xy(0),y,xy(1)];
    };
    const bays=b.id===14124518?1:b.id===14123068?3:2;
    for(let j=0;j<bays;j++){
      const mid=(j+.5)/bays;
      for(const side of [-1,1]){
        const v=mid+side*.50/bays,shoulder=mid+side*.23/bays;
        mesh.quad(at(-.025,v,eaves),at(1.025,v,eaves),at(1.025,shoulder,eaves+.53),at(-.025,shoulder,eaves+.53),'#576d61');
        mesh.quad(at(-.025,shoulder,eaves+.53),at(1.025,shoulder,eaves+.53),at(1.025,mid,b.top-.3),at(-.025,mid,b.top-.3),'#738875');
        for(const u of [0,1])
          mesh.tri(at(u,v,eaves),at(u,mid,eaves),at(u,mid,b.top-.30),'#c8bba0');
      }
      for(let i=0;i<8;i++){
        const u=i/8,t=(i+1)/8,y=u=>b.top+.52*Math.pow(Math.abs(2*u-1),4);
        mesh.quad(at(u,mid-.012,y(u)),at(t,mid-.012,y(t)),at(t,mid+.012,y(t)),at(u,mid+.012,y(u)),'#bb8e62');
      }
    }
    mesh.finish();
  }
  function commercialBlock(b,kind,group,signs,lights,height,far){
    const ferry=kind==='ferryHall',shun=kind==='shunTak',tower=shun&&b.top>100;
    const officeColours={14091648:'#507675',14160684:'#45717b',14160927:'#64857b',14187759:'#4d6577',14256770:'#707d83'};
    const glass=ferry?'#658589':shun?'#455d68':(officeColours[b.id]||'#647478');
    const frame=tower?'#ad5048':ferry?'#c3ccc4':'#c1bcae';
    const mesh=group&&shell(b.n||b.en,group),floor=b.basePD,top=b.top,wall=faces(b.p);
    if(mesh)HKCoastModels.geometry.cap(mesh,b.p.map(([x,z])=>[x,top,z]),ferry?'#a2aaa1':'#9fa9a5');
    for(const f of wall){
      const left=-f.w/2,right=-left,a=f.at(left,floor,0),c=f.at(right,floor,0);
      if(!ferry&&!b.base){a[1]=Math.min(a[1],height(a[0],a[2])-.2);c[1]=Math.min(c[1],height(c[0],c[2])-.2);}
      mesh?.quad(a,c,f.at(right,top,0),f.at(left,top,0),frame);
      if(f.w<2.8)continue;
      const pitch=ferry?4.15:3.65;
      for(let y=floor+.56;y+1.2<top;y+=pitch){
        const hi=Math.min(top-.32,y+pitch*(tower?.9:.71));
        mesh?.quad(f.at(left+.14,y,.05),f.at(right-.14,y,.05),f.at(right-.14,hi,.05),f.at(left+.14,hi,.05),glass);
        if(!far&&Math.round((y-floor)/pitch)%4===1)
          lights?.litPanel(f.at,0,(hi+y)*.5,.083,f.w*.38,(hi-y)*.67,'#c9c6a9');
      }
      if(tower){
        for(let y=floor+16;y<top-.4;y+=21.9)
          mesh?.quad(f.at(left,y,.14),f.at(right,y,.14),f.at(right,y+.65,.14),f.at(left,y+.65,.14),'#bb514b');
      }
      if(ferry&&mesh){
        const feet=Math.max(1,Math.ceil(f.w/22));
        for(let i=0;i<feet;i++){
          const u=left+(i+.5)*f.w/feet;
          mesh.quad(f.at(u-.48,-1,-.35),f.at(u+.48,-1,-.35),f.at(u+.48,floor,-.35),f.at(u-.48,floor,-.35),'#687976');
        }
      }
    }
    if(b.id===14232051&&mesh){
      for(const [x,z] of [[-1858,788],[-1780,809]]){
        const p=(i,r,dy)=>[x+Math.cos(i*Math.PI/16)*r,top+dy,z+Math.sin(i*Math.PI/16)*r];
        for(let i=0;i<32;i++){
          mesh.tri([x,top+.04,z],p(i,13.2,.04),p(i+1,13.2,.04),'#667f70');
          mesh.quad(p(i,10.4,.08),p(i+1,10.4,.08),p(i+1,10.8,.08),p(i,10.8,.08),'#e6dfc2');
        }
        for(const [u,v,w,h] of [[-2,0,.8,5],[2,0,.8,5],[0,0,4,.8]]){
          const pt=(i,j)=>[x+u+i*w/2,top+.1,z+v+j*h/2];
          mesh.quad(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1),'#eee6c8');
        }
      }
    }
    const front=wall[sites.fronts[b.id]]||wall[0];
    if(!far&&signs&&front.w>4){
      const label=b.id===14256770?['荷李活道一尚酒店','DASH LIVING ON HOLLYWOOD']:ferry?['港澳碼頭','MACAU FERRY TERMINAL']:[b.n,b.en];
      badge(front,signs,floor+Math.min(4,(top-floor)*.58),.20,Math.min(front.w*.75,10),.91,[...label,tower?'#944d44':'#405c60']);
    }
    mesh?.finish();
  }
  function parkOutbuilding(b,group,height){
    if(!group)return;
    const mesh=shell(b.n||'香港公園附屬構築物',group);
    HKCoastModels.geometry.cap(mesh,b.p.map(([x,z])=>[x,b.top,z]),'#a4a59c');
    // The survey gives the roof height for these structures. Follow the slope
    // below the eaves so the downhill side has a plinth instead of extra floors.
    const wallBase=b.kind==='Temporary Structure'?b.top-2.6:b.basePD;
    for(const face of faces(b.p)){
      const count=Math.ceil(face.w/2);
      for(let i=0;i<count;i++){
        const left=face.w*(i/count-.5),right=face.w*((i+1)/count-.5);
        const foot=u=>{
          const [x,,z]=face.at(u,0,0);
          return [x,Math.min(wallBase,height(x,z)-.3),z];
        };
        mesh.quad(foot(left),foot(right),face.at(right,wallBase,0),face.at(left,wallBase,0),'#8f9084');
      }
      const left=-face.w/2,right=face.w/2;
      mesh.quad(face.at(left,wallBase,0),face.at(right,wallBase,0),face.at(right,b.top-.14,0),face.at(left,b.top-.14,0),'#d2cfbe');
      mesh.quad(face.at(left,b.top-.14,0),face.at(right,b.top-.14,0),face.at(right,b.top,0),face.at(left,b.top,0),'#abaea5');
    }
    mesh.finish();
  }
  function draw(b,group,signs,fixtures,height,far){
    const kind=groups.get(b.id);
    if(b.id===14003840||HKCentralModels.owns(kind)){
      HKCentralModels.draw(b,kind,group,signs,fixtures,height,far,sites.fronts[b.id]);
    }else if(kind==='admParkOutbuilding'){
      parkOutbuilding(b,group,height);
    }else if(kind==='centralHeritage'||kind==='centralChurch'||kind==='admHeritage'){
      historicBlock(b,kind==='centralChurch'?'rhenish':([14123632,14235341,14262373].includes(b.id)?'redBrick':'granite'),group,signs,fixtures,height,far);
    }else if(['midUniversity','midMuseum','midSchool','midCampus'].includes(kind)){
      historicBlock(b,kind,group,signs,fixtures,height,far);
    }else if(kind==='midCaritas'||kind==='midEstate'){
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,kind==='midEstate'?'estate':'school',sites.fronts[b.id],kind==='midEstate'?['#c8bdaf','#778482']:['#dbd1bd','#918573']);
    }else if(kind==='centralSchool'||kind==='centralCivic'){
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,kind==='centralSchool'?'school':'mall',sites.fronts[b.id],['#d9d6c8','#83949a']);
    }else if(kind==='centralOffice'||kind==='admCommercial'||kind==='admPodium'){
      commercialBlock(b,kind,group,signs,fixtures,height,far);
    }else if(kind==='market1906'){
      westernMarket(b,group,signs,fixtures,height,far);
    }else if(kind==='manMo'){
      manMoHall(b,group,signs,fixtures,height,far);
    }else if(['shunTak','ferryHall','swOffice'].includes(kind)){
      commercialBlock(b,kind,group,signs,fixtures,height,far);
    }else if(kind==='swEstate'||kind==='swCivic'){
      const civic=kind==='swCivic';
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,civic?'mall':'estate',sites.fronts[b.id],civic?['#cba285','#86736c']:['#c4bcad','#738d95']);
    }else if(kind==='shoreHut'){
      shoreHut(b,group,height,far);
    }else if(kind==='westpoint'||kind==='transfer'){
      waterfrontBuilding(b,kind,group,signs,fixtures,height,far);
    }else if(['redBrick','granite','kauYan','rhenish'].includes(kind)){
      historicBlock(b,kind,group,signs,fixtures,height,far);
    }else if(kind==='sypMarket'||kind==='centreMarket'){
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,'mall',sites.fronts[b.id],kind==='sypMarket'?['#c7b69f','#676e59']:['#d9ba98','#976f54']);
    }else if(kind==='towers'){
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,'estate',sites.fronts[b.id],['#b4c4c3','#758b92']);
    }else if(kind==='school'){
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,'school',sites.fronts[b.id],['#e1d8bf','#a48c71']);
      if(b.id===14124274&&group){
        const mesh=shell('般咸道官立小學・弧形樓梯',group);
        // The central stair's curve is already part of the surveyed E-shaped building.
        for(const f of faces(b.p)){
          const [x,,z]=f.at(0,0,0);
          if(x< -2691||x> -2683||z<1274)continue;
          for(const h of [.32,.62,.92]){
            const y=b.basePD+h*(b.top-b.basePD),half=f.w/2;
            mesh.quad(f.at(-half,y,.35),f.at(half,y,.35),f.at(half,y+.18,.35),f.at(-half,y+.18,.35),'#f5ead7');
          }
        }
        for(let i=0;i<6;i++){
          const tip=(j,y)=>[-2687+.065*Math.cos(j*Math.PI/3),y,1276+.065*Math.sin(j*Math.PI/3)];
          mesh.quad(tip(i,b.top),tip(i+1,b.top),tip(i+1,b.top+3.8),tip(i,b.top+3.8),'#9eaaa6');
        }
        mesh.finish();
      }
    }else if(kind==='depot'){
      const mesh=group&&shell('屈地街電車廠',group),walls=faces(b.p);
      const roof=b.p.map(([x,z])=>[x,b.top,z]);
      if(mesh)HKCoastModels.geometry.cap(mesh,roof,'#aeb9b2');
      for(const f of walls){
        const left=-f.w/2,right=f.w/2,base=b.basePD,top=b.top;
        mesh?.quad(f.at(left,base-.2,0),f.at(right,base-.2,0),f.at(right,top,0),f.at(left,top,0),'#c4c4ac');
        if(f.w<5)continue;
        const bays=Math.max(1,Math.floor(f.w/6)),pitch=f.w/bays;
        for(let i=0;i<bays;i++){
          const u=left+(i+.5)*pitch,w=pitch*.82,y=base+Math.min(4.7,(top-base)*.72);
          mesh?.quad(f.at(u-w/2,base+.15,.05),f.at(u+w/2,base+.15,.05),f.at(u+w/2,y,.05),f.at(u-w/2,y,.05),'#506362');
          if(!far)fixtures?.litPanel(f.at,u,y+.14,.12,w*.55,.12,'#eadcae');
        }
      }
      const f=walls[sites.fronts[b.id]]||walls[0];
      if(!far&&signs&&f.w>7)badge(f,signs,b.top-1,.14,Math.min(f.w*.9,15),1.5,['香港電車・屈地街車廠','HONG KONG TRAMWAYS','#305e46']);
      mesh?.finish();
    }else if(kind==='shekMarket'){
      HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,'mall',sites.fronts[b.id],['#c4a397','#975c54']);
    }else if(kind==='pool'||kind==='temple')pavilion(b,kind,group,signs,fixtures,height,far);
    else HKLokFuModels.drawBlock(b,group,signs,fixtures,height,far,kind==='municipal'?'mall':'hospital',sites.fronts[b.id],kind==='municipal'?['#c6aea0','#895c4b']:['#d6cbb7','#7d9293']);
  }
  const elevatedFlights=new Map(HKKennedyTownPlaces.bridges.map(b=>[b.id,b]));
  function allot(stream){
    stream.bucket(-971,1591).cenotaph=true;
    stream.bucket(-1065.8,1660.5).jacksonStatue=true;
    for(const pool of sites.centralPools)(stream.bucket(...pool[0]).centralPools||=[]).push(pool);
    stream.bucket(-854,1168).centralWheel=true;
    const shore=[
      ['landing',-5417.6,1780.5],['stairGate',-5355.0,1799.0],
      ['arch',-4834.9,1538.8],['transferGate',-5159.4,1619.8],
      ['cargoGate',-3645.6,767.3]
    ];
    sites.cargo.forEach(([x,z,yaw],i)=>shore.push(['berth',x,z,i,yaw]));
    for(const item of shore)(stream.bucket(item[1],item[2]).westernShore||=[]).push(item);
    for(const flight of sites.flights){
      const cell=stream.bucket(...flight.p[0]);
      (cell.islandSteps||=[]).push(flight);
    }
    for(const stop of [[-1228,2154,'堅尼地道','Kennedy Road'],[-1327,2306,'麥當勞道','MacDonnell Road'],[-1454,2507,'梅道','May Road']]){
      (stream.bucket(stop[0],stop[1]).peakStops||=[]).push(stop);
    }
    const wires=new Set();
    for(const run of sites.tramRuns){
      for(let j=1;j<run.p.length;j++){
        const a=run.p[j-1],b=run.p[j],key=a.join()+'/'+b.join();
        if(wires.has(key))continue;
        wires.add(key);
        const cell=stream.bucket((a[0]+b[0])/2,(a[1]+b[1])/2);
        (cell.tramWires||=[]).push([a,b]);
      }
    }
    for(const platform of sites.platforms||[]){
      const cell=stream.bucket(...platform.p[0]);(cell.tramPlatforms||=[]).push(platform);
    }
    for(const {p} of sites.pitches){
      const c=stream.bucket(...p[0]);(c.kennedyCourts||=[]).push(p);
    }
  }
  function waterfront(item,props,signs,height,group){
    const [kind,x,z,index]=item,base=height(x,z);
    const yaw=item[4]??({landing:-.62,stairGate:-1.20,arch:.28,transferGate:.31,cargoGate:-1.28})[kind];
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const at=(u,h,v)=>[x+c*u+s*v,h,z-s*u+c*v];
    const box=(u,y,v,w,h,d,col)=>props.add('box',...at(u,y,v),w,h,d,col,yaw);
    const pole=(u,y,v,d,h,col)=>props.add('pole',...at(u,y,v),d,h,d,col);
    if(kind==='landing'){
      // The timber walk meets the last stone step and continues over the water.
      const y=base+.23,wood='#977959',metal='#9aaba7';
      for(let i=0;i<37;i++)box(8.0-i*.42,y,0,.395,.15,1.8,i%4?wood:'#aa8a66');
      for(const side of [-.81,.81]){
        box(.45,y-.16,side,15.7,.20,.14,'#685d4c');
        for(let i=0;i<=6;i++){
          const u=7.8-i*2.55;
          pole(u,(y-1.7)/2,side,.15,y+1.7,'#6d6759');
          pole(u,y+.52,side,.065,1.04,metal);
        }
        box(.15,y+1.02,side,15.5,.065,.065,metal);
      }
    }else if(kind==='arch'){
      const stone='#c1b6a0',trim='#ddd3bb',rise=1.65;
      for(const u of [-1.44,1.44]){
        box(u,base+.13,0,.72,.26,.81,trim);box(u,base+rise/2,0,.49,rise,.56,stone);
        box(u,base+rise,0,.68,.19,.7,trim);
      }
      const mesh=shell('東華痘局拱門',group);
      const arc=(i,r,v)=>at(Math.cos(i*Math.PI/18)*r,base+rise+Math.sin(i*Math.PI/18)*r,v);
      for(let i=0;i<18;i++){
        for(const v of [-.29,.29])mesh.quad(arc(i,1.19,v),arc(i+1,1.19,v),arc(i+1,1.71,v),arc(i,1.71,v),i%3?stone:trim);
        for(const r of [1.19,1.71])mesh.quad(arc(i,r,-.29),arc(i+1,r,-.29),arc(i+1,r,.29),arc(i,r,.29),stone);
      }
      mesh.finish();box(2.65,base+.53,.22,1.45,1.06,.57,stone);
      for(const side of [-1,1])badge({at:(u,y,v)=>at(side*u,y,side*v)},signs,base+3.11,.32,1.77,.40,['東華痘局','TUNG WAH','#7e715f']);
    }else if(kind==='berth'){
      const paint=['#984f43','#586f72','#ae9470','#6e8170'];
      for(let j=0;j<3;j++){
        const u=(j-1)*8,v=0;
        const [cx,,cz]=at(u,0,v),ground=height(cx,cz);
        box(u,ground+1.29,v,6.06,2.58,2.44,paint[(index+j)%4]);
        if((index+j)%3===0)box(u,ground+3.87,v,6.06,2.58,2.44,paint[(index+j+1)%4]);
      }
      for(const u of [-8,8])pole(u,base+.35,-5,.52,.7,'#736c5a');
    }else{
      const stair=kind==='stairGate',cargo=kind==='cargoGate',span=stair?2.25:6.6,h=stair?2.7:3.2;
      const col=stair?'#457962':'#647974';
      for(const side of [-1,1])box(side*span/2,base+h/2,0,.18,h,.18,col);
      box(0,base+h,0,span+.26,.5,.2,col);
      const title=stair?['西環鐘聲泳棚','SAI WAN SWIMMING SHED']:cargo?['西區公眾貨物裝卸區','WESTERN DISTRICT PUBLIC CARGO WORKING AREA']:['港島西廢物轉運站','ISLAND WEST TRANSFER STATION'];
      for(const sign of [-1,1])badge({at:(u,y,v)=>at(sign*u,y,sign*v)},signs,base+h,.115,span,.45,[...title,col]);
      if(!stair)box(0,base+.95,0,span,.12,.16,'#cfb367');
    }
  }
  function courts(cell,props,signs,height,group){
    if(cell.centralPools||cell.cenotaph||cell.jacksonStatue)HKCentralModels.square(cell,props,signs,height,group);
    if(cell.centralWheel)HKCentralModels.wheel(props,group,height);
    for(const item of cell.westernShore||[])waterfront(item,props,signs,height,group);
    for(const [x,z,zh,en] of cell.peakStops||[]){
      const y=height(x,z),face={at:(u,h,d)=>[x+.84*u+.54*d,h,z+.54*u-.84*d]};
      for(const u of [-1.05,1.05])props.add('pole',...face.at(u,y+1.16,0),.09,2.32,.09,'#314c43');
      props.add('box',x,y+2,z,2.5,.65,.12,'#415e50',-.57);
      badge(face,signs,y+2,.08,2.46,.61,[zh,en,'#415e50']);
    }
    if(cell.islandSteps){
      const mesh=shell('街道石級及扶手電梯',group);
      for(const {p,moving,granite,span} of cell.islandSteps){
        const bridge=elevatedFlights.get(span);
        if(bridge){
          const fit=window.HKFootbridgeFit?.ways[span],path=fit?.p||bridge.p;
          const levels=fit?.levels||bridge.p.map((q,i)=>height(...q)+bridge.h[i]+.18);
          stairs(path,moving,height,mesh,granite,levels);
        }else stairs(p,moving,height,mesh,granite);
      }
      mesh.finish();
    }
    if(cell.tramWires){
      const wire=shell('電車架空電纜',group),track=shell('嵌入式電車鋼軌',group);
      for(const [a,b] of cell.tramWires){
        const y=height(...a)+5.62,h=height(...b)+5.62;
        wire.quad([a[0],y-.035,a[1]],[b[0],h-.035,b[1]],[b[0],h+.035,b[1]],[a[0],y+.035,a[1]],'#514f46');
        const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
        if(len<.01)continue;
        const steps=Math.ceil(len/2.5);
        const rail=(t,side)=>{
          const x=a[0]+t*dx+side*dz/len,z=a[1]+t*dz-side*dx/len;
          return [x,height(x,z)+.158,z];
        };
        for(const side of [-.5335,.5335]){
          for(let i=0;i<steps;i++){
            const t=i/steps,u=(i+1)/steps;
            track.quad(rail(t,side-.055),rail(u,side-.055),rail(u,side+.055),rail(t,side+.055),'#adb1aa');
          }
        }
      }
      wire.finish();track.finish();
    }
    for(const platform of cell.tramPlatforms||[]){
      const a=platform.p[0],b=platform.p.at(-1),dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<3)continue;
      const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,y=height(x,z),angle=Math.atan2(-dz,dx);
      props.add('box',x,y+.11,z,len,.22,.85,'#b9b3a4',angle);
      const wide=platform.terminus;
      const rx=x+dx*.26,rz=z+dz*.26,ry=height(rx,rz);
      props.add('pole',rx,ry+1.6,rz,.09,3.2,.09,'#496653');
      props.add('box',rx,ry+2.66,rz,.54,.76,.11,'#426748',angle);
      if(wide){
        props.add('box',x,y+1.18,z,2.45,2.35,1.02,'#517763',angle);
        props.add('box',x,y+1.65,z,2.52,.69,1.07,'#95aa9e',angle);
        props.add('box',x,y+2.42,z,3.05,.17,1.4,'#eee3cb',angle);
        const at=(u,h,d)=>[x+dx/len*u-dz/len*d,h,z+dz/len*u+dx/len*d];
        badge({at},signs,y+2.1,.55,2.38,.43,platform.terminus==='WMT'?['上環（西港城）','WESTERN MARKET','#355c46']:['石塘咀電車總站','SHEK TONG TSUI','#355c46']);
      }
    }
    for(const p of cell.kennedyCourts||[]){
      for(const [x,z] of p){
        const y=height(x,z);props.add('pole',x,y+3.6,z,.12,7.2,.12,'#778582');
        props.add('box',x,y+7.15,z,.87,.29,.48,'#c7c5b4');
      }
      if(p===sites.pitches[0].p){
        const f=faces(p).sort((a,b)=>b.w-a.w)[0];
        badge(f,signs,height(...p[0])+2.0,.25,5.4,.87,['堅尼地城臨時遊樂場','KENNEDY TOWN TEMPORARY RECREATION GROUND','#537d6d']);
      }
    }
  }
  return {replaces,allot,courts,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,props,height,false);},
    lights(b,props,height){if(replaces(b))draw(b,null,null,props,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,null,height,true);return true;}};
})();
