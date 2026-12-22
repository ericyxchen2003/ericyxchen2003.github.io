// Surveyed building outlines. The pool's rising zinc shell and the temple's
// two tiled halls use the same streamed geometry and night fixtures as Kowloon.
window.HKKennedyTownModels=(()=>{
  const sites=HKKennedyTownSites,{faces,shell,badge}=HKCoastModels.geometry;
  const groups=new Map(Object.entries(sites.groups).flatMap(([kind,ids])=>ids.map(id=>[id,kind])));
  const replaces=b=>!b.foundation&&(groups.has(b.id)||window.HKNorthPoint?.owns(b.id)||window.HKValleyRenew?.owns(b.id)||window.HKTaiHangRenew?.owns(b.id)||window.HKCausewayRenew?.owns(b.id)||window.HKEastPointRenew?.owns(b.id)||window.HKWanChaiRenew?.owns(b.id)||window.HKMidFive?.owns(b.id)||window.HKWestRidges?.owns(b.id)||window.HKAdmiralty?.owns(b.id)||window.HKSheungWan?.owns(b.id)||window.HKCentralRenew?.owns(b.id));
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
      const levels=kind==='midMuseum'?4:kind==='midUniversity'?3:Math.max(1,Math.min(4,Math.round(h/(church?8:4.8)))),rise=(h-.6)/levels;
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
      // The north side sits well above Castle Road. Continue the plinth down
      // to the local pavement instead of exposing an unbroken wall of brick.
      if(!far)for(const j of [4,6,7,12,14]){
        const f=walls[j],[x,,z]=f.at(0,0,0),y=height(x,z),w=f.w;
        if(floor-y<3.2)continue;
        panel(f,-w/2,w/2,y-.31,floor,.024,'#8b7163');
        for(let v=floor-.18;v>y;v-=.62)panel(f,-w/2,w/2,v,v+.064,.04,'#c0a487');
        for(const a of [-1,1])panel(f,a*w/2-.11,a*w/2+.11,y-.27,floor,.066,trim);
        if(j===6||j===7){
          panel(f,-1.38,1.38,y-.28,y+3.14,.08,'#59473e');
          for(let a=-1.24;a<1.32;a+=.24)panel(f,a,a+.05,y-.2,y+2.9,.12,'#bf9972');
          panel(f,-1.6,1.6,y+3.08,y+3.35,.17,trim);
          HKTsimModels.geometry.label(signs,f,0,y+2.65,.16,2.64,.6,'孫中山紀念館','DR SUN YAT-SEN MUSEUM','#6a3425');
        }
      }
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
        if(a[0]<-1690&&a[0]>-2000&&a[1]>1500&&a[1]<1890){
          const y=level(0),h=level(1),ribs=Math.ceil(len/3.6);
          for(const side of [-1,1]){
            const u=side*.83;
            mesh.quad(at(0,u,y+2.43),at(0,0,y+2.69),at(1,0,h+2.69),at(1,u,h+2.43),'#91b3ae');
            mesh.quad(at(0,u,y+2.33),at(0,u,y+2.46),at(1,u,h+2.46),at(1,u,h+2.33),'#285853');
            for(let k=0;k<ribs;k++){
              const t=k/ribs,v=y+(h-y)*t;
              mesh.quad(at(t,.7*side,v+.9),at(t+.075/len,.7*side,v+.9),at(t+.075/len,.7*side,v+2.48),at(t,.7*side,v+2.48),'#385e59');
              mesh.quad(at(t,u,v+2.44),at(t,0,v+2.7),at(t,0,v+2.78),at(t,u,v+2.52),'#41625c');
            }
          }
        }
        for(const side of [-extent,extent]){
          const y=level(0),h=level(1);
          mesh.quad(at(0,side,y),at(1,side,h),at(1,side,h+.80),at(0,side,y+.80),'#a6bab4');
          mesh.quad(at(0,side,y+.80),at(1,side,h+.80),at(1,side,h+.91),at(0,side,y+.91),'#344847');
        }
      }
    }
  }
  // Glazed podium on Connaught Road West, service bays on Sai Ning Street.
  // Use the existing near shell and the district's night batch.
  function westEntrance(mesh,signs,fixtures,f,y,office){
    const {rect}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
    const w=Math.min(office?13:19,f.w-.36),n=office?6:3;
    const frame=office?'#564d45':'#3b605a',trim=office?'#c6b18c':'#d8e2dc';
    const h=office?3.74:5.12;
    fixtures?.litPanel(f.at,0,y+h-.12,.54,w-.6,.16,office?'#ffe2ab':'#cce2d9');
    if(!mesh)return;
    block(mesh,f,0,y-.48,w,h+1.8,.08,.16,frame);
    for(let i=0;i<n;i++){
      const u=(i+.5-n*.5)*w/n,span=w/n-.27;
      rect(mesh,f,u,y,span,h-.22,.28,office?'#274655':'#7d928d');
      block(mesh,f,u-span*.5-.08,y-.31,.19,h+.27,.26,.19,trim);
      if(office){
        rect(mesh,f,u,y+1,span,.082,.31,trim);
        rect(mesh,f,u,y+2.65,span,.12,.315,frame);
        if(i===2||i===3)rect(mesh,f,u,y+.81,.066,.88,.33,trim);
      }else{
        for(let j=1;j<=11;j++)rect(mesh,f,u,y+.36*j,span,.069,.31,'#546465');
        rect(mesh,f,u,y+2.8,span,.47,.34,'#304c51');
      }
    }
    block(mesh,f,0,y+h,w+.32,.27,.15,office?1.42:1.16,trim,frame);
    rect(mesh,f,0,y+h+.285,w,.09,.27,trim);
    if(signs)badge(f,signs,y+h+.83,.31,Math.min(w-.66,office?7.54:10.5),.92,
      office?['西 港 中 心','THE WESTPOINT',frame]:['港島西廢物轉運站','ISLAND WEST TRANSFER STATION',frame]);
  }
  function waterfrontBuilding(b,kind,group,signs,fixtures,height,far){
    const office=kind==='westpoint',tower=office&&b.base>2;
    const mesh=group&&shell(office?'西港中心':'港島西廢物轉運站',group);
    const walls=faces(b.p),floor=b.basePD,top=b.top;
    if(mesh)HKCoastModels.geometry.cap(mesh,b.p.map(([x,z])=>[x,top,z]),office?'#999d97':'#c3ccc3');
    const lobby=office&&!tower,workshop=b.id===14248028;
    for(const f of walls){
      const left=-f.w/2,right=-left;
      const a=f.at(left,floor,0),c=f.at(right,floor,0);
      if(!b.base){a[1]=Math.min(a[1],height(a[0],a[2])-.25);c[1]=Math.min(c[1],height(c[0],c[2])-.25);}
      mesh?.quad(a,c,f.at(right,top,0),f.at(left,top,0),office?'#c6c1ae':'#a3b2a6');
      if(f.w<2.8)continue;
      const pitch=office?3.85:5.2;
      const door=lobby&&(f===walls[5]||f===walls[13])||workshop&&f===walls[7];
      if(door&&!far){
        const [x,,z]=f.at(0,0,.5);
        westEntrance(mesh,signs,fixtures,f,height(x,z),office);
      }
      for(let y=floor+.75+(door&&!far?pitch*2:0);y+2.2<top;y+=pitch){
        const h=office?2.45:1.48,shade=office?(tower?'#395a6e':'#536d78'):'#476865';
        mesh?.quad(f.at(left+.26,y,.05),f.at(right-.26,y,.05),f.at(right-.26,y+h,.05),f.at(left+.26,y+h,.05),shade);
        if(!far&&f.w>4&&Math.round((y-floor)/pitch)%3===1)fixtures?.litPanel(f.at,-f.w*.12,y+h*.5,.08,f.w*.25,h*.86,'#d6c5a2');
      }
      if(workshop&&mesh&&!far&&f.w>6){
        const {rect}=HKTsimModels.geometry;
        rect(mesh,f,0,top-.94,f.w,.78,.11,'#276961');
        for(let u=left+.5;u<right;u+=5)rect(mesh,f,u,door?top-11:floor,.34,door?10:top-floor-.97,.15,'#d6d9c8');
      }
      if(office&&!far&&mesh){
        for(let u=left+.15;u<right-.1;u+=3.05)
          HKTsimModels.geometry.rect(mesh,f,u+.07,door?floor+7:floor,.14,top-floor-(door?7:0),.11,'#c1bcae');
        if(tower&&f.w>9)for(const end of [left+.38,right-.38])
          HKJordanModels.geometry.block(mesh,f,end,floor,.75,top-floor,.08,.38,'#e1d9c3','#aba591');
      }
    }
    if(tower&&mesh){
      const crown=(angle,latitude)=>[-3111.8+8*Math.cos(latitude)*Math.cos(angle),top+6.6*Math.sin(latitude),881.6+8*Math.cos(latitude)*Math.sin(angle)];
      for(let i=0;i<16;i++)for(let j=0;j<4;j++){
        const a=i*Math.PI/8,c=(i+1)*Math.PI/8,lo=j*Math.PI/8,hi=(j+1)*Math.PI/8;
        mesh.quad(crown(a,lo),crown(c,lo),crown(c,hi),crown(a,hi),(i+j)%3?'#7191a5':'#adc4cc');
        if(!far){
          const rim=(u,v)=>{const p=crown(u,v);p[1]+=.09;return p;};
          mesh.quad(rim(a,lo),rim(a+.027,lo),rim(a+.027,hi),rim(a,hi),'#dedacd');
          mesh.quad(rim(a,lo),rim(c,lo),rim(c,lo+.02),rim(a,lo+.02),'#d3cbb9');
        }
      }
    }
    mesh?.finish();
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
    if(kind===groups.get(b.id)&&(shun||ferry))HKSheungWan.harbour(b,wall,mesh,signs,lights,far);
    else if(!far&&signs&&front.w>4){
      const label=ferry?['港澳碼頭','MACAU FERRY TERMINAL']:[b.n,b.en];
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
  // Victoria Gap. Use one shell per streamed building, including all fins and
  // coping. The observation deck spans the two cores above the upper station.
  function peakTower(b,group,signs,lights,height,far){
    const m=group&&shell('山頂凌霄閣',group);
    const at=(u,y,d)=>[-2063.2+.9933*u-.1157*d,y,2742+.1157*u+.9933*d];
    const panel=(face,l,r,y,h,d,c)=>m?.quad(face(l,y,d),face(r,y,d),face(r,h,d),face(l,h,d),c);
    const annex=groups.get(b.id)==='peakAnnex';
    const podium=annex?b.top:403.4;
    for(const f of faces(b.p)){
      const w=f.w/2;
      panel(f.at,-w,w,b.basePD,podium,0,'#b1b6b4');
      if(f.w>2){
        panel(f.at,-w,w,397.7,402.5,.06,'#355762');
        panel(f.at,-w,w,401.3,401.55,.1,'#c3cccb');
        if(!far)for(let u=-w;u<w;u+=2.8)panel(f.at,u,u+.14,397.7,402.6,.13,'#a4adab');
        if(annex&&w>4){
          panel(f.at,-w,w,402.5,podium-.25,.11,'#345363');
          if(signs&&!far)badge(f,signs,403.24,.14,6,1,['山頂纜車','THE PEAK TRAM','#345363']);
          lights?.litPanel(f.at,0,402.42,.17,w*1.95,.14,'#ffdfaa');
        }
      }
    }
    if(m)HKCoastModels.geometry.cap(m,b.p.map(([x,z])=>[x,podium,z]),'#868f90');
    if(annex){m?.finish();return;}
    const top=428,underside=u=>409.5+14*Math.pow(u/37,2);
    const slices=far?16:40;
    for(const side of [1,-1]){
      const face=(u,y,d)=>at(side*u,y,side*d);
      for(const x of [-19,19]){
        panel(face,x-4,x+4,403.3,415,8.2,'#9ba6a9');
        for(const edge of [x-4,x+4])m?.quad(face(edge,403.3,0),face(edge,403.3,8.2),face(edge,415,8.2),face(edge,415,0),'#758488');
      }
      panel(face,-15,15,403.4,410,5.6,'#3d5e6b');
      for(let i=0;i<slices;i++){
        const a=-37+74*i/slices,c=-37+74*(i+1)/slices;
        const strip=(h,k,d,col)=>m?.quad(face(a,h(a),d),face(c,h(c),d),face(c,k(c),d),face(a,k(a),d),col);
        const lower=u=>underside(u)+1.05;
        strip(underside,lower,11.55,'#dce2df');
        strip(lower,()=>426.9,11.3,i%3===0?'#40616e':'#476a77');
        if(!far){
          for(const y of [414,418.4,422.8])
            strip(u=>Math.max(y,lower(u)),u=>Math.max(y+.73,lower(u)),11.42,'#acbabb');
          panel(face,a,a+.13,lower(a),426.95,11.5,'#bfcacd');
        }
        m?.quad(face(a,underside(a),11.55),face(c,underside(c),11.55),face(c,underside(c),0),face(a,underside(a),0),i%2?'#899699':'#98a4a6');
      }
      panel(face,-37,37,426.9,top,11.7,'#e2e4de');
      panel(face,-36.8,36.8,top,429.1,10.5,'#7e969e');
      panel(face,-37,37,429.08,429.22,10.64,'#f2f0df');
      if(!far){
        for(let u=-36.8;u<=36.8;u+=2.3)panel(face,u,u+.1,top,429.2,10.63,'#e9eee7');
        for(let i=0;i<38;i++){
          const u=-36.5+1.94*i;
          m?.quad(face(u,underside(u)-.07,0),face(u+.13,underside(u+.13)-.07,0),
            face(u+.13,underside(u+.13)-.07,11.56),face(u,underside(u)-.07,11.56),'#d3d8d1');
        }
        panel(face,-13,13,428,430.6,3.2,'#375368');
        panel(face,-13.5,13.5,430.6,431,3.5,'#ede5d1');
        if(signs)badge({at:face},signs,429.72,3.6,11,1.32,['凌霄閣摩天台','SKY TERRACE 428','#285264']);
      }
      m?.quad(face(37,423.5,11.7),face(37,423.5,-11.7),face(37,top,-11.7),face(37,top,11.7),'#c3cecc');
      lights?.litPanel(face,0,427.3,11.8,73,.32,'#ffe0ac');
      for(const y of [412,416,420,424.6])lights?.litPanel(face,0,y,11.39,Math.sqrt((y-411)/14)*67,1.55,'#ebc58b');
      if(!far&&signs)badge({at:face},signs,416.2,11.68,14,2.45,['山頂凌霄閣','THE PEAK TOWER','#364f60']);
    }
    m?.quad(at(-37,top,-11.7),at(37,top,-11.7),at(37,top,11.7),at(-37,top,11.7),'#bac2bd');
    m?.finish();
  }

  function peakGalleria(b,group,signs,lights,height,far){
    const m=group&&shell('山頂廣場',group),roof=b.top;
    const main=b.id===14167568&&b.p.length>30;
    const walls=faces(b.p);
    for(const f of walls){
      const w=f.w/2;
      const strip=(l,r,y,t,d,c)=>m?.quad(f.at(l,y,d),f.at(r,y,d),f.at(r,t,d),f.at(l,t,d),c);
      strip(-w,w,395.1,roof,0,'#d5c8b6');
      if(w<.7)continue;
      strip(-w,w,397.42,401.8,.04,'#425557');
      strip(-w,w,401.8,402.55,.22,'#af895d');
      for(let y=403;y<roof-1;y+=4.85){
        const h=Math.min(roof-.85,y+3.85);
        strip(-w,w,y,h,.06,'#58747a');
        strip(-w,w,h,h+.44,.29,'#eee9db');
        if(!far&&w>2){
          for(let u=-w;u<w-.18;u+=2.6)strip(u,u+.16,y,h,.17,'#b8ab98');
          lights?.litPanel(f.at,0,h-.56,.15,w*1.9,.34,'#eec696');
        }
      }
      if(!far&&signs&&w>7)badge(f,signs,402.3,.46,9,.95,['山頂廣場','PEAK GALLERIA','#7d5d44']);
    }
    if(m)HKCoastModels.geometry.cap(m,b.p.map(([x,z])=>[x,roof,z]),'#b9b8aa');
    // A continuous upper floor over the public taxi lane. Keep the ground
    // level open and carry the roof light strips around the exit bend.
    if(main){
      window.HKWestRidges?.gem(m,signs,lights,far);
      for(const r of HKKennedyTown.roads){
        if(r.en!=='Peak Terminus Taxi Lane'||r.osm===156335624)continue;
        for(let j=1;j<r.p.length;j++){
          const [x,z]=r.p[j-1],[u,v]=r.p[j],len=Math.hypot(u-x,v-z);
          const dx=(u-x)/len,dz=(v-z)/len;
          const at=(t,y,d)=>[x+dx*t-dz*d,y,z+dz*t+dx*d];
          const exit=r.osm===156335621&&j===r.p.length-1;
          const end=r.osm===245435907?len-10:len+(exit?6:.15);
          for(const h of [403.6,409.1])m?.quad(at(-.15,h,-5),at(end,h,-5),at(end,h,5),at(-.15,h,5),h<405?'#c2b7a5':'#c5c2b5');
          for(const t of [-.15,end])m?.quad(at(t,403.6,-5),at(t,403.6,5),at(t,409.1,5),at(t,409.1,-5),'#ac9b84');
          for(const d of [-5,5])m?.quad(at(-.15,403.6,d),at(end,403.6,d),at(end,409.1,d),at(-.15,409.1,d),'#b6ac98');
          if(far)continue;
          if(exit){
            const sign={at:(u,y,d)=>at(len-4-d,y,u)};
            for(const u of [-1.6,1.6])
              m?.quad(sign.at(u,402,0),sign.at(u+.08,402,0),sign.at(u+.08,403.6,0),sign.at(u,403.6,0),'#485a58');
            if(signs)badge(sign,signs,401.6,.08,4.4,.96,['← 出口','EXIT','#23554b']);
          }
          for(let t=2;t<len&&t<end;t+=7){
            const p=(w,h,d)=>at(t+d,h,w);
            m?.quad(p(-1.8,403.55,-.18),p(1.8,403.55,-.18),p(1.8,403.55,.18),p(-1.8,403.55,.18),'#fff7e2');
            lights?.litPanel(p,0,403.45,0,3.4,.20,'#fff1d6');
          }
        }
      }
    }
    m?.finish();
  }

  // Wan Chai. Keep the surveyed ground polygons for collision and the
  // skyline silhouette in the same streaming cell as the street shell.
  function band(mesh,f,y,h,d,colour,u=0,w=f.w){
    if(!mesh||w<=0)return;
    mesh.quad(f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d),f.at(u-w/2,y+h,d),colour);
  }
  function tier(mesh,ring,x,z,y,scale,upper,ratio,col){
    if(!mesh)return;
    const pt=([u,v],s,h)=>[x+(u-x)*s,h,z+(v-z)*s];
    ring.forEach((a,i)=>{
      const b=ring[(i+1)%ring.length];
      mesh.quad(pt(a,scale,y),pt(b,scale,y),pt(b,ratio,upper),pt(a,ratio,upper),col);
    });
  }
  function circle(x,z,r,n=20){
    return Array.from({length:n},(_,j)=>[x+r*Math.cos(j*2*Math.PI/n),z+r*Math.sin(j*2*Math.PI/n)]);
  }
  function capAt(mesh,p,y,tint){
    if(mesh)HKCoastModels.geometry.cap(mesh,p.map(([x,z])=>[x,y,z]),tint);
  }
  function wanShell(b,m,height,top,col){
    for(const f of faces(b.p)){
      const a=f.at(-f.w/2,b.basePD,0),c=f.at(f.w/2,b.basePD,0);
      if(!b.base){for(const v of [a,c])v[1]=Math.min(v[1],height(v[0],v[2])-.25);}
      m?.quad(a,c,f.at(f.w/2,top,0),f.at(-f.w/2,top,0),col);
    }
    capAt(m,b.p,top,col);
  }
  function convention(b,m,signs,lights,height,far){
    const walls=faces(b.p),north=Math.min(...b.p.map(p=>p[1]));
    const top=north<1350?32:north<1460?35:29;
    wanShell(b,m,height,top,'#c4cbca');
    for(const f of walls){
      if(f.w<2)continue;
      band(m,f,4.3,top-5,.045,'#426779');
      for(let y=9;y<top;y+=5.5){
        band(m,f,y,.44,.14,'#c2d0d1');
        if(!far&&f.w>5)lights?.litPanel(f.at,0,y-.8,.18,.84*f.w,.54,'#b0d7d9');
      }
      if(!far){
        const n=Math.ceil(f.w/4.1);
        for(let i=0;i<n;i++)band(m,f,4,top-4,.18,'#8da6ae',f.w*(i/n-.5),.18);
        if(signs&&f.w>49)badge(f,signs,8.4,.28,18,1.65,['香港會議展覽中心','HONG KONG CONVENTION AND EXHIBITION CENTRE','#315364']);
      }
    }
    if(!b.canopy)return;
    // Continuous curving wings above the two through streets. The rolled
    // front edge, deep blue clerestory and roof ribs share the same section.
    const n=far?16:36,k=far?9:20;
    const pt=(i,j,drop=0)=>{
      const u=i/n*2-1,v=j/k,a=Math.abs(u);
      const z=1255+199*v+77*a**1.8*(1-v)-8*u;
      return [312+u*(92+8*Math.sin(Math.PI*v))+8*v,
        43+26*Math.sin(Math.PI*(.07+.92*v))*(1-.58*a*a)-7*a**3+14*(1-v)*a**4-drop,z];
    };
    for(let i=0;i<n;i++){
      for(let j=0;j<k;j++){
        m?.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),i%3===0?'#acbbc4':'#becbd2');
        if(!far)m?.quad(pt(i,j,-.17),pt(i+.055,j,-.17),pt(i+.055,j+1,-.17),pt(i,j+1,-.17),'#d7dfe2');
      }
      for(const j of [0,k]){
        const a=pt(i,j),c=pt(i+1,j);
        m?.quad(a,c,pt(i+1,j,1.24),pt(i,j,1.24),'#ebedeb');
        const glass=(t,r)=>{const [u,y,v]=pt(t,j,1.24);return [u,y+(28-y)*r,v+(j?-4:6)*r];};
        m?.quad(glass(i,0),glass(i+1,0),glass(i+1,1),glass(i,1),'#315669');
        if(!far){
          if(m){
            const {beam}=HKWestRidges;
            beam(m,a,c,.32,'#f6f2dd');
            beam(m,glass(i,0),glass(i+1,0),.32,'#c0d2d8');
            if(i%2===0){
              beam(m,glass(i,1),glass(i+1,0),.16,'#deebed');
              beam(m,glass(i+1,0),glass(i+2,1),.16,'#deebed');
            }
          }
          for(const r of [.24,.49,.74]){
            const strip=(t,h)=>{const p=glass(t,h);p[2]+=j?.14:-.14;return p;};
            m?.quad(strip(i,r),strip(i+1,r),strip(i+1,r+.025),strip(i,r+.025),'#9fb9c3');
          }
          const post=(t,r)=>{const p=glass(t,r);p[2]+=j?.25:-.25;return p;};
          m?.quad(post(i,0),post(i+.055,0),post(i+.055,1),post(i,1),'#c8d3d9');
        }
      }
    }
    for(const i of [0,n])for(let j=0;j<k;j++){
      const a=pt(i,j),c=pt(i,j+1);
      m?.quad(a,c,[c[0],28,c[2]],[a[0],28,a[2]],'#78949e');
    }
    // Recessed soffit above Expo Drive, clear of double-deckers.
    for(const [z,x,w] of [[1362,314,161],[1474,315,147],[1522,311,129]]){
      const f={at:(u,y,d)=>[x+u,y,z-u*.085+d]};
      m?.quad(f.at(-w/2,14,-12),f.at(w/2,14,-12),f.at(w/2,14,12),f.at(-w/2,14,12),'#9aadb4');
      if(!far){
        for(let u=-w/2+3;u<w/2;u+=7){
          m?.quad(f.at(u,13.86,-11),f.at(u+.42,13.86,-11),f.at(u+.42,13.86,11),f.at(u,13.86,11),'#dce1dc');
          for(const d of [-3.5,3.5]){
            m?.quad(f.at(u+1,13.8,d),f.at(u+6,13.8,d),f.at(u+6,13.8,d+.44),f.at(u+1,13.8,d+.44),'#fff6d8');
            lights?.litPanel(f.at,u+3.5,13.75,d,5,.21,'#fff6d8');
          }
        }
      }
      for(const s of [-1,1]){
        band(m,f,14,18,12*s,'#7593a0',0,w);
        for(let h=15;h<32;h+=4)band(m,f,h,.35,12.1*s,'#d3dcd7',0,w);
      }
    }
  }
  function skyline(b,m,signs,lights,height,far,plaza){
    // Chamfered triangular tower over an irregular retail podium. Hopewell
    // uses the original circular survey, with a wider revolving top floor.
    const x=plaza?368:163.6,z=plaza?1761:2362;
    const ring=plaza?[[340,1741],[345,1736],[392,1756],[393,1763],[349,1790],[343,1787]]:b.p;
    const lo=plaza?21:b.basePD,hi=plaza?309:205;
    if(plaza){
      wanShell(b,m,height,lo,'#b6a98f');
      for(const f of faces(b.p)){
        band(m,f,4.8,12,.03,'#375660');
        for(let y=6;y<18;y+=4)band(m,f,y,.5,.12,'#c8b78e');
        if(!far&&signs&&f.w>36)badge(f,signs,9,.17,12,1.25,['中環廣場','CENTRAL PLAZA','#544b3a']);
      }
    }
    for(const f of faces(ring)){
      band(m,f,lo,hi-lo,0,plaza?'#396079':'#4d6369');
      const interval=far?8.2:4.1;
      for(let y=lo+1;y<hi-1;y+=interval){
        band(m,f,y,far?1.3:.77,.065,plaza?'#889598':'#c3b398');
        if(!far&&f.w>4&&Math.floor(y/interval)%4===1)lights?.litPanel(f.at,0,y+1.48,.11,f.w*.68,.91,'#edcf95');
      }
      if(plaza){
        for(let y=48;y<hi;y+=51){
          band(m,f,y,3,.15,'#c7ab79');
          if(!far){
            for(const d of [.72,1.42,2.12])band(m,f,y+d,.34,.214,'#544f43');
            if(m&&f.w>30&&y+48<hi)for(const s of [-1,1])
              HKWestRidges.beam(m,f.at(s*(f.w/2-.16),y+3,.28),f.at(0,y+51,.28),.24,'#ebca8c');
          }
        }
        const n=Math.ceil(f.w/(far?6:2.5));
        for(let i=0;i<n;i++)band(m,f,lo,hi-lo,.18,i%4?'#81949a':'#c6aa78',f.w*(i/n-.5),i%4?.24:.57);
      }else if(!far)band(m,f,lo,hi-lo,.11,'#b6ab9a',-f.w/2,.32);
    }
    if(plaza){
      tier(m,ring,x,z,309,1,314,1.02,'#ceac68');
      tier(m,ring,x,z,314,1.02,350,.08,'#56778b');
      for(let j=0;j<7;j++)tier(m,ring,x,z,314+j*5,1.03-.13*j,315+j*5,1.005-.13*j,'#dfc78c');
      const mast=circle(x,z,1.65,10);
      tier(m,mast,x,z,346,1,381,.22,'#e1d9c8');
      ['#dc6a71','#d8b762','#7dc8bc','#7eabda'].forEach((c,i)=>{
        const h=349+i*6;
        tier(m,mast,x,z,h,1.25-i*.15,h+5,1.25-i*.15,c);
        if(!far)for(const f of faces(mast).filter((_,k)=>!(k%2)))lights?.litPanel(f.at,0,h+2.5,.38,f.w,4.9,c);
      });
    }else{
      tier(m,ring,x,z,205,1,209,1.12,'#beab91');
      tier(m,ring,x,z,209,1.12,215,1.12,'#344f57');
      tier(m,ring,x,z,215,1.12,217,1.14,'#e4ccab');
      tier(m,ring,x,z,217,1.14,220,.72,'#b69777');
      capAt(m,circle(x,z,16.5),220,'#8d887f');
      for(const y of [209.2,210,213.9,214.7])tier(m,ring,x,z,y,1.135,y+.23,1.135,'#ead0a2');
      for(const f of faces(ring)){
        const d=.12*Math.hypot(f.at(0,0,0)[0]-x,f.at(0,0,0)[2]-z);
        band(m,f,209,6,d+.12,'#c9ae85',-f.w*.56,.21);
        if(!far)lights?.litPanel(f.at,0,212,d+.08,f.w*.91,2.92,'#ffd895');
      }
    }
  }
  const wanLabels={
    wcBlue:['藍屋','BLUE HOUSE','#19527a'],wcGreen:['茂蘿街 7 號','7 MALLORY STREET','#436652'],
    wcPawn:['和昌大押','THE PAWN','#83352b'],wcPost:['舊灣仔郵政局','OLD WAN CHAI POST OFFICE','#345447'],
    wcHung:['洪聖古廟','HUNG SHING TEMPLE','#9e3024'],wcPak:['玉虛宮','PAK TAI TEMPLE','#912a23'],
    wcKhalsa:['錫克廟','KHALSA DIWAN','#354e70']
  };
  function oldQuarter(b,kind,m,signs,lights,height,far){
    const stone=kind==='wcPawn',blue=kind==='wcBlue',post=kind==='wcPost';
    const sikh=kind==='wcKhalsa',temple=kind==='wcHung'||kind==='wcPak',houses=stone||blue||kind==='wcGreen';
    const tint=blue?'#2285c9':stone?'#d9bc91':post?'#e8dcca':sikh?'#f1ead7':temple?'#ad4b37':'#67986f';
    const lo=b.basePD,top=b.top-(houses?0:post?1.8:sikh?3:1.5);
    const walls=faces(b.p),front=walls[sites.fronts[b.id]]||walls.reduce((a,c)=>a.w>c.w?a:c);
    wanShell(b,m,height,top,tint);
    for(const f of walls){
      if(f.w<1.6)continue;
      // The narrow street elevations of the four tenements are shorter
      // than the party walls. Use the kerb-facing normal for shop signs.
      const dx=f.at(0,0,1)[0]-f.at(0,0,0)[0];
      const show=blue?dx<-.84&&f.w>3:stone?f.nz<-.8:post?(dx>.9||f.nz<-.85):f===front;
      const width=f.w,trim=blue?'#a1d2e2':temple?'#ebc977':'#f1deb9',door=temple?'#70221c':post?'#204639':'#284346';
      const levels=houses?4:1,pitch=(top-lo)/levels;
      band(m,f,top-.32,.28,.12,trim);
      if(far)continue;
      for(let j=0;j<levels;j++){
        const floor=lo+j*pitch,n=Math.max(1,Math.round(width/(stone?3.25:2.8)));
        const balcony=j>0&&(show||kind==='wcGreen');
        band(m,f,floor,.2,.08,trim);
        for(let i=0;i<n;i++){
          const u=width*((i+.5)/n-.5),w=width/n*.65;
          const start=floor+(j?.65:.09),h=Math.min(pitch*.65,3.1);
          if(sikh||blue||post){
            const frame=post?'#486250':blue?'#144877':'#c8ac72';
            for(const side of [-1,1]){
              const sx=u+side*(w*.5+.16);
              band(m,f,start,.98*h,.16,frame,sx,.17);
              for(let l=0;l<5;l++)band(m,f,start+.2+l*h*.17,.052,.17,trim,sx,.17);
            }
          }
          if(sikh){
            for(let y=start+3.9;y+2.4<top;y+=3.5){
              band(m,f,y,2.08,.15,'#b89453',u,w*.93);
              band(m,f,y+.1,1.88,.18,'#526776',u,w*.8);
              band(m,f,y,.1,.21,'#fcf6e2',u,w);
              band(m,f,y,2,.21,'#fcf6e2',u,.075);
            }
          }
          band(m,f,start-.08,h+.16,.10,trim,u,w+.15);
          band(m,f,start,h,.12,door,u,w);
          band(m,f,start+h*.75,.075,.14,trim,u,w);
          band(m,f,start,.98*h,.15,trim,u,.064);
          if((i+j+b.id)%3===0)lights?.litPanel(f.at,u,start+h*.45,.135,w*.84,h*.57,'#f4c990');
          if(balcony){
            const v=u-width/(n*2),q=width/n;
            band(m,f,floor,pitch,.53,tint,v,.17);
            if(stone){
              for(let k=0;k<8;k++){
                const arc=t=>f.at(u-q*.46*Math.cos(Math.PI*t/8),floor+pitch-.83+Math.sin(Math.PI*t/8)*.6,.54);
                m?.quad(arc(k),arc(k+1),f.at(u-q*.46*Math.cos(Math.PI*(k+1)/8),floor+pitch,.54),
                  f.at(u-q*.46*Math.cos(Math.PI*k/8),floor+pitch,.54),'#e9cea5');
              }
            }
          }
        }
        if(balcony){
          m?.quad(f.at(-width/2,floor,0),f.at(width/2,floor,0),f.at(width/2,floor,.68),f.at(-width/2,floor,.68),trim);
          band(m,f,floor-.19,.21,.68,tint);
          band(m,f,floor+1,.085,.67,stone?'#6a5140':'#33494a');
          const count=Math.ceil(width/.22);
          for(let k=0;k<count;k++)band(m,f,floor,1,.66,'#35454a',width*(k/count-.5),.035);
        }
      }
      if(show&&width>2.25){
        const y=lo+Math.min(3.42,pitch*.84);
        if(temple){
          for(const side of [-1,1]){
            const col=side*width*.38;
            band(m,f,lo,top-lo,.33,'#691f25',col,.39);
            band(m,f,lo,.62,.34,'#ac9783',col,.6);
            band(m,f,lo+.74,top-lo-.85,.35,'#df9b48',col,.11);
            const lantern=side*Math.min(width*.35,4.4);
            band(m,f,top-1.44,1.25,.46,'#d8a146',lantern,.13);
            band(m,f,top-1,.62,.47,'#e83724',lantern,.48);
            lights?.litPanel(f.at,lantern,top-.69,.48,.45,.58,'#fb6835');
          }
          band(m,f,top-.35,.3,.56,'#915126');
          band(m,f,top-.11,.11,.57,trim);
        }
        if(houses){
          band(m,f,y-.54,1.08,.73,stone?'#483a32':trim);
          m?.quad(f.at(-width/2,y+.55,0),f.at(width/2,y+.55,0),
            f.at(width/2,y+.55,.76),f.at(-width/2,y+.55,.76),trim);
        }
        if(signs&&(!post||dx>.9||f.w>5.55)&&(!blue||b.id===14180386)&&(!stone||b.id===14069155))
          badge(f,signs,y,.78,Math.min(width*.93,stone?4.5:7),.85,wanLabels[kind]);
      }
    }
    if(!houses&&m){
      const x=b.p.reduce((a,p)=>a+p[0],0)/b.p.length,z=b.p.reduce((a,p)=>a+p[1],0)/b.p.length;
      const roof=post?'#9f5444':sikh?'#efe1c4':'#356454';
      tier(m,b.p,x,z,top,1.13,b.top,.48,roof);
      if(temple){
        tier(m,b.p,x,z,top-.26,1.15,top,1.15,'#d7a455');
        const ridge=(u,v)=>front.at(u,b.top+.16+.64*(2*u/front.w)**6+v,-2);
        for(let i=-10;i<10;i++){
          const a=i*front.w/20,c=(i+1)*front.w/20;
          m.quad(ridge(a,-.27),ridge(c,-.27),ridge(c,.2),ridge(a,.2),'#43665d');
          m.quad(ridge(a,.2),ridge(c,.2),ridge(c,.3),ridge(a,.3),'#dbae65');
        }
      }
      tier(m,b.p,x,z,b.top,.48,b.top+.2,0,roof);
      if(sikh){
        const dome=circle(x,z,4);
        for(const [a,r,c,t] of [[0,.78,1,1],[1,1,2.7,.84],[2.7,.84,4.7,.12],[4.7,.12,6,0]])
          tier(m,dome,x,z,b.top+a,r,b.top+c,t,a>4?'#c49446':'#f1e6d4');
      }
    }
  }
  function wanBuilding(b,kind,group,signs,lights,height,far){
    if(kind==='wcHeritage')return historicBlock(b,b.id===14101906?'redBrick':'granite',group,signs,lights,height,far);
    if(kind==='wcPier'||kind==='wcCivic')return commercialBlock(b,kind==='wcPier'?'ferryHall':'swOffice',group,signs,lights,height,far);
    if(b.id===14326984){
      const mesh=group&&shell('灣仔運動場',group);
      // The long east face overlooks the running track.
      const f=faces(b.p).filter(p=>p.w>100).find(p=>p.at(0,0,1)[0]>p.at(0,0,0)[0]);
      if(mesh){
        const span=(y,d,h,t,col)=>mesh.quad(f.at(-f.w/2,y,d),f.at(f.w/2,y,d),f.at(f.w/2,h,t),f.at(-f.w/2,h,t),col);
        span(4,-19.9,14,-19.9,'#a6afac');
        span(4,0,6,0,'#dad4c3');
        span(15,-20,17,1,'#dee6e5');span(17,1,16.3,1,'#448d91');
        for(const side of [-f.w/2,f.w/2]){
          mesh.quad(f.at(side,4,0),f.at(side,6,0),f.at(side,14,-20),f.at(side,4,-20),'#c0bba9');
        }
        for(let i=0;i<16;i++){
          const y=6+i*.5,d=-i*1.25;
          span(y,d,y+.5,d,'#c5cbc6');span(y+.5,d,y+.5,d-1.25,i%4<2?'#3c8b95':'#6aaba4');
        }
        for(let i=-6;i<=6;i++)band(mesh,f,6,10.45,-1,'#b9c6c7',i*11,.36);
        mesh.finish();
      }
      if(signs&&!far)badge(f,signs,16.2,1.1,17,1.4,['灣仔運動場','WAN CHAI SPORTS GROUND','#316468']);
      return;
    }
    if(kind==='wcCampus')return HKLokFuModels.drawBlock(b,group,signs,lights,height,far,'school',sites.fronts[b.id],['#e0cab6','#678589']);
    const m=group&&shell(b.n||wanLabels[kind]?.[0]||'灣仔',group);
    if(kind==='wcHall')convention(b,m,signs,lights,height,far);
    else if(kind==='wcCentral'||kind==='wcRound')skyline(b,m,signs,lights,height,far,kind==='wcCentral');
    else if(wanLabels[kind])oldQuarter(b,kind,m,signs,lights,height,far);
    else{
      const arts=kind==='wcArts',walls=faces(b.p);
      wanShell(b,m,height,b.top,arts?'#cdbfac':'#d1c5b0');
      for(const f of walls){
        if(f.w<2.5)continue;
        for(let y=b.basePD+.56;y+2.2<b.top;y+=4.45){
          band(m,f,y,arts?2.05:3.25,.045,arts?'#60767d':'#395761');
          if(!far&&f.w>4)lights?.litPanel(f.at,0,y+1.2,.095,f.w*.62,1.1,'#e8cfaa');
        }
        if(!far){
          const n=Math.ceil(f.w/(arts?3.1:5.5));
          for(let j=0;j<n;j++)band(m,f,b.basePD,b.top-b.basePD,.16,'#d8d3c8',f.w*(j/n-.5),arts?.6:.26);
          if(signs&&f===walls[sites.fronts[b.id]]&&f.w>6){
            const label=b.id===14235084?['灣仔電腦城','WAN CHAI COMPUTER CENTRE']:arts?['香港演藝學院','HKAPA']:
              b.id===14235093?['循道衛理香港堂','METHODIST CHURCH']:b.id===14234572?['聖母聖衣堂','MOUNT CARMEL CHURCH']:[b.n,b.en||''];
            if(label[0])badge(f,signs,b.basePD+4.1,.36,Math.min(13,f.w*.88),1.24,[...label,'#3a535b']);
          }
        }
      }
    }
    m?.finish();
  }
  // One static atlas entry per design. Neither the LED picture nor the shop
  // windows allocate a render target, video texture or per-frame callback.
  const eastSigns={
    cbBeverley:['金百利商場','ISLAND BEVERLEY','#72364b'],
    cbHangLung:['恒隆中心','HANG LUNG CENTRE','#33434e'],
    cbFashion:['名店坊','FASHION WALK','#24433f'],
    cbLee2:['利園二期','LEE GARDEN TWO','#735343'],
    cbLee3:['利園三期','LEE GARDEN THREE','#564337'],
    cbLee5:['利園五期','LEE GARDEN FIVE','#825d3a'],
    cbLee6:['利園六期','LEE GARDEN SIX','#5a4037'],
    epSogo:['崇光百貨','S O G O','#174378'],epHysan:['希慎廣場','HYSAN PLACE','#323639'],
    epLee:['利園一期','LEE GARDEN ONE','#674932'],
    epWtc:['世貿中心','W T C','#14626e'],epTheatre:['利舞臺廣場','LEE THEATRE','#723d31'],
    epWindsor:['皇室堡','WINDSOR HOUSE','#734254'],epLaforet:['東角','L A F O R E T','#a54667'],
    epZone:['銅鑼灣地帶','CAUSEWAY PLACE','#267c85'],ep535:['TOWER','5 3 5','#22272c'],
    epPearl:['翡翠明珠廣場','J A D E   •   P E A R L','#4f5167'],epSino:['信和廣場','SINO PLAZA','#345576'],
    epCentre:['銅鑼灣中心','CAUSEWAY BAY CENTRE','#a34336'],epCauseway:['銅鑼坊','CAUSEWAY BAY','#a45739'],
    epApple:['蘋果商場','APPLE MALL','#69834e'],epPresident:['總統商場','PRESIDENT','#74303a'],
    epPlaza1:['銅鑼灣廣場一期','CAUSEWAY BAY PLAZA I','#315378'],
    epPlaza2:['銅鑼灣廣場二期','CAUSEWAY BAY PLAZA II','#45586d'],
    epRegal:['富豪香港酒店','REGAL HONGKONG HOTEL','#3d4141'],epLanson:['逸蘭','LANSON PLACE','#6f6156'],
    epExpress:['智選假日酒店','HOLIDAY INN EXPRESS','#245977'],epPark:['柏寧酒店','THE PARK LANE','#4e4b41'],
    epCrowne:['皇冠假日酒店','CROWNE PLAZA','#752e4a']
  };
  function harbourScreen(c,w,h){
    const sky=c.createLinearGradient(0,0,w,h);
    ['#58144c','#bc1947','#fc623e','#ffbe76'].forEach((col,i)=>sky.addColorStop(i/3,col));
    c.fillStyle=sky;c.fillRect(0,0,w,h);
    c.fillStyle='#ffecb1';c.beginPath();c.arc(394,58,44,0,2*Math.PI);c.fill();
    for(let j=0;j<3;j++){
      c.fillStyle=['#e44a56','#a52856','#471c4b'][j];c.beginPath();c.moveTo(175,h);
      for(let i=0;i<38;i++)c.lineTo(175+i*10,72+12*j+12*Math.cos(i*.29+j*2)+4*Math.sin(i*.87));
      c.lineTo(w,h);c.fill();
    }
    for(let i=0;i<37;i++){
      const x=242+i*7,y=94-13*Math.sin(i*7)-5*Math.cos(i*3)-(i===16?43:i===29?34:0);
      c.fillStyle='#331841';c.fillRect(x,y,6,h-y);
      c.fillStyle='#ffa872';
      for(let k=y+3;k<111;k+=4)if((k+i)%3>1)c.fillRect(x+1,k,3,.9);
    }
    for(let i=0;i<11;i++){
      c.strokeStyle='#ffbf78';c.lineWidth=.65;c.beginPath();c.moveTo(0,99+i*3);
      c.bezierCurveTo(160,155,210,25+i*3,329,0);c.stroke();
    }
    HKDetails.lettering(c,'東 角',34,48,'bold 50px','#fff6dd',146,'left');
    HKDetails.lettering(c,'E A S T   P O I N T',36,88,'bold 16px','#ffe6c3',180,'left');
    HKDetails.lettering(c,'H O N G   K O N G',483,111,'bold 10px','#fff4c4',146,'right');
  }
  function screen(signs,f,key,paint,y,d,w,h){
    const tile=HKCoastModels.geometry.artwork(key,paint);
    signs.quad(tile,[f.at(-w/2,y,d),f.at(w/2,y,d),f.at(w/2,y+h,d),f.at(-w/2,y+h,d)]);
  }
  const windowTrades=['fashion','watch','beauty','jewels','shoes','optics','tailor'];
  function shopWindow(m,f,signs,lights,y,u,width,i,trim,hotel,seed){
    const door=i%7===0,l=u-width/2+.09,r=u+width/2-.09;
    if(signs){
      const interiors=HKFrontages.interiorAtlas();
      const trade=door||hotel?'lobby':windowTrades[(seed+i)%windowTrades.length];
      const tag={mat:interiors.material,uv:interiors.uv[trade+((seed+i)&1)]};
      signs.quad(tag,[f.at(l,y+.11,.13),f.at(r,y+.11,.13),f.at(r,y+3,.13),f.at(l,y+3,.13)]);
    }
    for(const side of [-1,1]){
      band(m,f,y,3.57,.18,trim,u+side*(width/2-.09),.18);
      if(door)band(m,f,y+.9,.85,.21,'#efc894',u+side*.19,.07);
    }
    if(door)band(m,f,y,3.1,.17,'#d9b37d',u,.075);
    else band(m,f,y,.31,.17,trim,u,width-.18);
    band(m,f,y+2.97,.08,.2,'#f5dda9',u,width-.36);
    lights?.litPanel(f.at,u,y+3,.23,width-.42,.09,'#ffdf98');
  }
  function eastPointBuilding(b,kind,group,signs,fixtures,height,far){
    const label=eastSigns[kind],walls=faces(b.p),base=b.basePD,top=b.top;
    const sogo=kind==='epSogo',hysan=kind==='epHysan',wtc=kind==='epWtc';
    const hotel=['epRegal','epLanson','epPark','epExpress','epCrowne'].includes(kind);
    const trim=kind.startsWith('cbLee')?'#dbbf93':sogo?'#d4dae0':hotel||kind==='epLee'?'#c69e6d':wtc?'#dce6e4':'#b5bbb9';
    const glass=kind==='cbLee3'?'#3f7779':kind==='cbHangLung'?'#557179':wtc?'#428591':sogo?'#455972':hysan?'#3c6673':hotel?'#486067':'#506d7a';
    // Small clipped tower parts retain the same podium height even when their
    // local base flag is zero. Never stretch a tower façade down to the street.
    const ground=(base<8||b.id===14248189)&&b.id!==14011165&&b.id!==14340223;
    const podium=ground?Math.min(top,base+(hysan?33:wtc?23:b.id===14090994?18.4:b.id===14236896?23:hotel?10:13)):base;
    const front=walls[sites.fronts[b.id]],lights=group?null:fixtures;
    const mesh=group&&shell(label[0],group,'rooms');
    if(mesh){
      capAt(mesh,b.p,top,'#adb4b3');
      for(const f of walls){
        const half=f.w/2,at=f.at;
        if(ground){
          const a=at(-half,base,0),c=at(half,base,0);
          for(const p of [a,c])p[1]=Math.min(base,height(p[0],p[2])-.25);
          mesh.quad(a,c,at(half,podium,0),at(-half,podium,0),sogo?'#dde0d9':hotel?'#b7aa94':'#979c9a');
        }
        const span=top-podium;
        if(span<.01)continue;
        const cols=Math.max(1,Math.round(f.w/(hotel?3.1:2.5)));
        mesh.quad(at(-half,podium,0),at(half,podium,0),at(half,top,0),at(-half,top,0),glass,
                  [0,podium/64,cols/16,top/64]);
        if(f.w<2)continue;
        band(mesh,f,top-.72,.72,.06,trim);
        const vertical=hysan||wtc||kind==='epLee';
        if(!far||f.w>12){
          const pitch=far?12:vertical?4.6:hotel?3.25:4.1;
          for(let y=podium+pitch;y<top-.8;y+=pitch)
            band(mesh,f,y,Math.min(top-y,vertical?.2:hotel?1.08:.59),.055,vertical?'#7a959a':trim);
          const count=far?3:Math.max(1,Math.round(f.w/(vertical?2.8:hotel?8.4:10.5)));
          for(let j=0;j<count;j++){
            const u=(j+.5)*f.w/count-half;
            band(mesh,f,podium,span,.09,vertical&&j%4===0?trim:'#8fa3a7',u,vertical?.22:.31);
          }
        }
        window.HKEastPointRenew?.upper(mesh,b,kind,f,podium,top,far);
        if(hysan&&f.w>22){
          // Deep horizontal sky garden behind a double projecting ledge.
          for(const y of [83,138]){
            if(y<podium||y+6.42>top)continue;
            band(mesh,f,y,6.3,.14,'#213537');
            band(mesh,f,y,1.3,.16,'#536e53');
            band(mesh,f,y+6,.42,.19,trim);
          }
        }
      }
    }
    for(const f of walls){
      if(f.w<.4)continue;
      if(sogo&&b.id===14095197&&f.nz>.94&&f.w>35){
        // One 72 × 19 m face spans the two aligned wings. Anchor the
        // complete sign to one source feature so streams never duplicate it.
        const display={at:(u,y,v)=>f.at(u-17.1,y,v),w:72.9};
        band(mesh,display,19,19.8,.36,'#172732');
        if(signs)screen(signs,display,'east-point-sky',harbourScreen,19.35,.48,72,19);
        lights?.litPanel(display.at,0,19.12,.51,72,.15,'#ffa16e');
      }
      if(!ground){
        if(!far&&f.w>15&&f===front)lights?.litPanel(f.at,0,top-1,.13,f.w*.92,.21,'#ffdfae');
        continue;
      }
      const wide=f.w>26,show=f.w>5.4&&(f===front||wide||f.w>12);
      // Survey base is a structural datum. On the Leighton slope it can
      // be a whole floor below the footway. Seat each shop run locally.
      const [x,,z]=f.at(0,0,1),y=Math.max(base,Math.min(podium-5.55,height(x,z)-.08));
      const signY=Math.min(podium-.93,y+4.56),width=Math.min(f.w*.85,wide?14:9.2);
      band(mesh,f,base,Math.min(5,podium-base),.05,'#36474c');
      band(mesh,f,signY-.93,1.86,.24,label[2]);
      if(!far&&show){
        const bays=2*Math.floor(f.w/7.8)+1,unit=f.w/bays;
        for(let j=-(bays-1)/2;j<=(bays-1)/2;j++)
          shopWindow(mesh,f,signs,lights,y,j*unit,unit,j,trim,hotel,b.id);
        const half=Math.min(f.w/2,hotel?9:16),eave=y+3.48,overhang=hotel?1.85:1.06;
        mesh?.quad(f.at(-half,eave,.12),f.at(half,eave,.12),f.at(half,eave,overhang),f.at(-half,eave,overhang),'#a69273');
        band(mesh,f,eave,.21,overhang,trim,0,half*2);
        lights?.litPanel(f.at,0,eave+.03,overhang+.02,half*2,.085,'#ffe0a2');
        if(signs){
          const plate=hotel||f.w<9||podium-y<7.45?label:[label[1],'',label[2]];
          badge(f,signs,signY,.31,width,1.62,plate);
        }
      }
      if(show&&window.HKEastPointRenew?.detail(mesh,kind,f,y,podium,signs,lights,far,label))continue;
      if(podium<=y+6.2)continue;
      const lo=y+5.65,h=podium-lo;
      band(mesh,f,lo,h,.11,sogo?'#e7e5d9':hysan?'#1d404e':glass);
      band(mesh,f,podium-.4,.4,.18,trim);
      if(far)continue;
      if(!show){
        band(mesh,f,lo,h,.14,'#50636e',0,f.w*.88);
        if(f.w>1.8)for(let z=lo+3;z<podium;z+=3.6)band(mesh,f,z,.26,.18,trim);
        continue;
      }
      const n=Math.max(1,Math.round(f.w/(hysan?2.6:5.5)));
      for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*f.w;
        band(mesh,f,lo,h,.14,hysan?'#84a5ae':trim,u,hysan?.24:.16);
        if((i+1)%4===0&&h>4)lights?.litPanel(f.at,u,lo+h/2,.17,.12,h-.45,hotel?'#ffd99c':'#bde8f4');
      }
      if(hysan&&f.nz<-.98&&f.w>60){
        // Split glass display and champagne-coloured stone on Hennessy Road.
        band(mesh,f,lo,13.7,.2,'#c1b29a',15.8,35.7);
        for(let i=0;i<7;i++)band(mesh,f,lo+i*1.98,.095,.21,'#876d5a',15.8,35.7);
        band(mesh,f,lo+14,.62,.3,'#e3d1ae');
        if(signs)badge({at:(u,y,d)=>f.at(u+15.8,y,d)},signs,lo+7,.32,22,4.8,label);
        lights?.litPanel(f.at,0,lo+14.15,.33,f.w,.18,'#fce8b5');
      }else if(sogo&&wide){
        const count=f.w>65?2:1;
        for(let i=0;i<count;i++){
          const u=count===2?(i-.5)*f.w*.55:0;
          if(signs)screen(signs,{at:(a,y,d)=>f.at(a+u,y,d)},'east-sogo',(c,w,h)=>{
            c.fillStyle='#edeadf';c.fillRect(0,0,w,h);
            HKDetails.lettering(c,'S O G O',w/2,62,'bold 108px','#183b78',465);
          },lo+1.1,.25,Math.min(21,f.w*.65),Math.min(5.3,h-1.2));
        }
        band(mesh,f,lo+.22,.48,.23,'#244f83');
      }else if(wide&&h>4.5&&signs){
        badge(f,signs,lo+h*.5,.24,Math.min(19,f.w*.66),Math.min(h*.78,4.4),label);
      }
    }
    mesh?.finish();
  }
  // The library podium and reading rooms are two measured solids. Keep the
  // stone arch and its fan of glazing on the long elevation facing Victoria Park.
  function libraryCourt(m,height,far){
    // Compass rings and the bronze globe share the podium mesh. The basin
    // is east of the pedestrian stairs and well inside the public forecourt.
    const x=1998,z=1743,y=height(x,z),n=far?12:24;
    function drum(u,v,r,lo,hi,tint){
      const ring=circle(u,v,r,n);
      tier(m,ring,u,v,lo,1,hi,1,tint);
      capAt(m,ring,hi,tint);
    }
    drum(x,z,6.3,y-.7,y+.09,'#c3b8a4');
    drum(x,z,4.25,y+.09,y+.46,'#847862');
    drum(x,z,4.39,y+.46,y+.61,'#d4c9ac');
    drum(x,z,3.94,y+.61,y+.66,'#519799');
    drum(x,z,1,y+.66,y+1.31,'#777574');
    const globe=(i,j,r)=>{
      const a=i*Math.PI*2/n,t=(j/12-.5)*Math.PI;
      return [x+r*Math.cos(a)*Math.cos(t),y+3.04+r*Math.sin(t),z+r*Math.sin(a)*Math.cos(t)];
    };
    for(let j=0;j<12;j++)for(let i=0;i<n;i++){
      const p=(a,b,r=1.8)=>globe(i+a,j+b,r);
      const bronze=Math.sin(7*i+j)+Math.cos(j*1.6+i*.57)>.56;
      m.quad(p(0,0),p(1,0),p(1,1),p(0,1),bronze?'#b9965c':'#47706e');
      if(far)continue;
      if(j%2===0)m.quad(p(0,0,1.82),p(1,0,1.82),p(1,.081,1.82),p(0,.081,1.82),'#e1bd77');
      if(i%3===0)m.quad(p(0,0,1.82),p(.071,0,1.82),p(.071,1,1.82),p(0,1,1.82),'#d4af6a');
    }
    if(!far)for(const [u,v] of [[1991,1742],[1994,1738],[2000,1735],[2005,1739]]){
      const h=height(u,v);
      drum(u,v,.87,h-.25,h+.65,'#a48266');
      drum(u,v,.76,h+.65,h+1.2,'#52734d');
    }
  }
  function centralLibrary(b,m,signs,lights,height,far){
    const walls=faces(b.p),base=b.basePD,top=b.top,podium=b.id===14231733;
    const stone='#e1d3b9',edge='#f6efdb',dark='#9a8066';
    wanShell(b,m,height,top,stone);
    if(m&&podium)libraryCourt(m,height,far);
    for(const f of walls){
      if(f.w<1.4)continue;
      band(m,f,top-.72,.72,.08,edge);
      const face=f.nz<-.73&&f.w>18;
      if(podium){
        if(f.w<4)continue;
        const w=f.w-.4;
        band(m,f,base+.14,4.18,.05,'#354f59',0,w);
        const n=Math.ceil(w/3);
        for(let i=0;i<=n;i++)band(m,f,base,4.45,.13,edge,w*(i/n-.5),.37);
        if(!face)continue;
        band(m,f,base+4.4,2.1,.1,'#baad92');
        const u=w*.5;
        m?.quad(f.at(-u,base+4.35,0),f.at(u,base+4.35,0),f.at(u,base+4.35,2),f.at(-u,base+4.35,2),'#58747b');
        band(m,f,base+4.33,.21,2,'#e1c188',0,w);
        if(!far)for(let j=0;j<4;j++)
          band(m,f,base+4.52+.42*j,.12,.14,edge,0,w-.3);
        lights?.litPanel(f.at,0,base+4.27,1.97,w,.1,'#ffe2ac');
        continue;
      }
      const grand=face&&f.w>40;
      if(!grand){
        if(f.w>4)for(let j=0;j<10;j++){
          const y=base+1.5+j*4.8;
          band(m,f,y,2.55,.06,'#517988',0,f.w-1.3);
          if(!far)band(m,f,y-.21,.22,.15,edge);
        }
        continue;
      }
      const spring=42,r=14.5;
      if(!far)window.HKCausewayRenew?.library(m,f,base,lights);
      band(m,f,base,spring-base,.12,'#305066',0,2*r);
      for(const side of [-1,1]){
        band(m,f,base,spring-base,.24,edge,side*(r+.92),1.84);
        band(m,f,base,spring-base,.28,dark,side*(r+.19),.35);
        band(m,f,base,top-base-.7,.12,'#a8957e',side*(f.w/2-1),.44);
        for(let j=0;j<9;j++)band(m,f,base+1.2+j*4.85,2.55,.16,'#517180',side*18.2,2.6);
      }
      const steps=far?14:32,radial=(i,t,d)=>f.at(t*Math.cos(i*Math.PI/steps),spring+t*Math.sin(i*Math.PI/steps),d);
      for(let i=0;i<steps;i++){
        m?.tri(f.at(0,spring,.12),radial(i,r,.12),radial(i+1,r,.12),'#305066');
        for(const [a,c,y,tint] of [[r,r+.36,.28,dark],[r+.36,r+1.84,.24,edge],[r+1.84,r+2.2,.21,'#bca886']])
          m?.quad(radial(i,a,y),radial(i,c,y),radial(i+1,c,y),radial(i+1,a,y),tint);
        if(!far&&i%2===0)m?.tri(f.at(0,spring,.19),radial(i,r,.19),radial(i+.115,r,.19),'#91afac');
      }
      for(let j=-7;j<=7;j++)band(m,f,base,spring-base,.18,'#87acae',j*1.94,.11);
      for(let j=0;j<11;j++)band(m,f,spring-j*2.85,.14,.2,'#a7bdbb',0,2*r);
      band(m,f,base,2.9,.24,'#856d53',0,r*2);
      if(signs)badge(f,signs,base+1.43,.26,21,2.46,['香港中央圖書館','HONG KONG CENTRAL LIBRARY','#856d53']);
      for(const y of [base+3.1,base+14.3,spring])lights?.litPanel(f.at,0,y,.27,r*2,.14,'#ffe0a1');
    }
  }
  function shrine(b,m,signs,lights,height,far,tin){
    const annex=b.id===14160030;
    const tam=b.id===14212900;
    const f=faces(b.p)[tam?3:annex?3:tin?0:7],y=b.basePD,top=b.top,h=top-y;
    const eave=y+.62*h,half=f.w/2,span=tam?9:annex?6.6:tin?8.1:8.44;
    wanShell(b,m,height,eave,tin?'#ab8271':'#bab29e');
    // Two tiled halls at Tin Hau, a single shallow roof at the smaller shrine.
    for(let j=0;j<(tin&&!annex?2:1);j++){
      const vertex=(i,v)=>f.at((i-.5)*(!tin&&!tam?4.69:f.w+.95),eave+(top-eave)*(.79*(1-Math.abs(v))+.21*(2*i-1)**6),(-j-.5)*span+v*(span*.5+.52));
      for(let i=0;i<12;i++){
        const l=i/12,r=(i+1)/12;
        for(const s of [-1,1]){
          m?.quad(vertex(l,s),vertex(r,s),vertex(r,0),vertex(l,0),i%3?'#485f57':'#567369');
          m?.quad(vertex(l,.08*s),vertex(r,.08*s),vertex(r,0),vertex(l,0),'#dfa252');
          if(!far)m?.quad(vertex(l,s),vertex(r,s),vertex(r,.9*s),vertex(l,.9*s),'#397068');
        }
      }
      for(const i of [0,1])m?.tri(vertex(i,1),vertex(i,-1),vertex(i,0),'#a86f53');
    }
    const inset=tin?1.43:tam?.85:.68,door=eave-y;
    if(!far&&!tam&&!annex)window.HKCausewayRenew?.shrine(m,f,y,eave,top,tin,lights);
    if(!far&&tam){
      window.HKValleyRenew?.shrine(m,f,y,eave,lights);
      // A narrow stair descends from the temple to Blue Pool Road. Cut the
      // stone cheek walls into the bank instead of exposing the underside.
      const w=1.76;
      for(let j=0;j<19;j++){
        const d=.18+j*.34,h=y-.285*j;
        m?.quad(f.at(-w,h,d),f.at(w,h,d),f.at(w,h,d+.34),f.at(-w,h,d+.34),'#d0c6ad');
        band(m,f,h-.31,.31,d+.34,'#847d71',0,w*2);
        for(const s of [-1,1]){
          const a=w*s,c=(w+.32)*s;
          m?.quad(f.at(a,h+.22,d),f.at(a,h+.22,d+.34),f.at(c,h+.22,d+.34),f.at(c,h+.22,d),'#d1c7ae');
          m?.quad(f.at(c,h+.22,d),f.at(c,h+.22,d+.34),f.at(c,h-2.1,d+.34),f.at(c,h-2.1,d),'#948777');
          band(m,f,h-.12,.34,d+.34,'#978f7a',(w+.16)*s,.32);
        }
      }
      for(const s of [-1,1]){
        band(m,f,y,door,.19,'#b32e21',s*2.44,.38);
        band(m,f,y,.48,.21,'#c4bda9',s*2.44,.48);
        band(m,f,y+.37,2.04,.16,'#4c4339',s*4.12,2.03);
        for(let k=-3;k<=3;k++)band(m,f,y+.37,2.04,.2,'#a95333',s*4.12+k*.28,.09);
      }
      band(m,f,eave-.19,.19,.26,'#ba8840');
    }
    if(!far&&tin&&!annex){
      // Stone landing follows the slope down to Tin Hau Temple Road.
      for(let i=0;i<4;i++){
        const v=.16+i*.42,w=3.6+i*.2,level=y-.17*i;
        m?.quad(f.at(-w,level,v),f.at(w,level,v),f.at(w,level,v+.43),f.at(-w,level,v+.43),'#b2aea5');
        band(m,f,level-.78,.78,v+.43,'#918e83',0,w*2);
      }
      for(const s of [-1,1]){
        const u=half*s*.62;
        band(m,f,y+.26,door-.52,.15,'#d2c4a6',u,2.2);
        band(m,f,y+1.14,1.68,.17,'#374341',u,1.52);
        for(let i=-2;i<=2;i++)band(m,f,y+1.14,1.68,.18,'#ad7443',u+i*.29,.062);
        for(const v of [1.62,2.26])band(m,f,y+v,.09,.18,'#ad7443',u,1.52);
        band(m,f,y+.12,door-.12,.19,'#b0442e',s*2.66,.34);
        band(m,f,y,.45,.21,'#908983',s*2.66,.54);
        band(m,f,eave-.32,.21,.22,'#d1a354',s*2.66,.52);
      }
      band(m,f,eave-.12,.15,.22,'#bc844a');
    }
    band(m,f,y,door,.05,'#833c32',0,half*1.8);
    band(m,f,y,door*.8,.08,'#392c25',0,inset*2);
    for(const s of [-1,1]){
      band(m,f,y,door,.12,'#d78640',s*inset,.13);
      band(m,f,y,door,.11,'#b8ad94',s*half*.79,half*.19);
      band(m,f,y+.36,door*.6,.13,'#af3b2a',s*inset*1.23,.29);
      if(!far)lights?.litPanel(f.at,inset*s*1.37,eave-.88,.19,.34,.45,'#ff9e4e');
    }
    if(!annex&&signs)badge(f,signs,eave-door*.115,.22,inset*2,door*.21,tam?['譚公天后廟','TAM KUNG TEMPLE','#83372a']:tin?['天后古廟','TIN HAU TEMPLE','#802d24']:['岳王古廟','YUE WONG TEMPLE','#6d3123']);
  }
  function centreCourt(b,m,height,far){
    // The survey footprint covers the grandstand including its open centre.
    const {x,z,sin,cos,u,v}=sites.bayFields.find(f=>f.id===149401988);
    const inner=(p,y)=>{
      const a=(p[0]-x)*cos+(p[1]-z)*sin,c=(p[1]-z)*cos-(p[0]-x)*sin;
      const k=Math.max(Math.abs(a)/(u+5.6),Math.abs(c)/(v+4.2));
      return [x+(a*cos-c*sin)/k,y,z+(a*sin+c*cos)/k];
    };
    for(const [j,p] of b.p.entries()){
      const q=b.p[(j+1)%b.p.length],a=[p[0],b.top,p[1]],c=[q[0],b.top,q[1]];
      m.quad([p[0],height(...p)-.24,p[1]],[q[0],height(...q)-.24,q[1]],c,a,'#a9b5b2');
      const start=inner(p,b.basePD+.18),end=inner(q,b.basePD+.18),n=far?2:14;
      const row=(s,t,i)=>s.map((y,k)=>y+(t[k]-y)*i/n);
      for(let i=0;i<n;i++)m.quad(row(start,a,i),row(end,c,i),row(end,c,i+1),row(start,a,i+1),i===n-1?'#e7e3d6':i%2?'#396971':'#56858a');
    }
  }
  const publicFronts={
    hangPaul:['聖保祿醫院',"ST. PAUL'S HOSPITAL",'#406683'],
    hangLee:['李陞大坑學校','LI SING TAI HANG SCHOOL','#385542'],
    hangCollege:['公理書院','CCC KUNG LEE COLLEGE','#374d75'],
    hangLight:['香港真光中學','TRUE LIGHT MIDDLE SCHOOL OF HK','#2d5449'],
    hangClub:['香港中華游樂會','CHINESE RECREATION CLUB','#38725a'],
    hangHotel:['維景酒店','METROPARK HOTEL','#755638'],
    hangWing:['勵德邨 · 邨榮樓','TSUEN WING LAU','#724034'],
    cbQueens:['皇仁書院',"QUEEN'S COLLEGE",'#275b48'],
    cbPauls:['聖保祿學校',"ST. PAUL'S CONVENT SCHOOL",'#425d78'],
    cbFire:['銅鑼灣消防局','CAUSEWAY BAY FIRE STATION','#a3352b'],
    cbHall:['銅鑼灣社區中心','CAUSEWAY BAY COMMUNITY CENTRE','#406570'],
    cbMarket:['銅鑼灣街市','CAUSEWAY BAY MARKET','#8f4830'],
    cbStation:['天后站','TIN HAU STATION','#8e303a']
  };
  function causewayBuilding(b,kind,group,signs,fixtures,height,far){
    const lights=group&&!kind.startsWith('hang')?null:fixtures;
    if(kind==='cbPool')return pavilion(b,'pool',group,signs,lights,height,far);
    const m=group&&shell(b.n||kind,group);
    if(kind==='cbLibrary')centralLibrary(b,m,signs,lights,height,far);
    else if(kind==='cbTinHau'||kind==='cbYue')shrine(b,m,signs,lights,height,far,kind==='cbTinHau');
    else if(kind==='cbCentreCourt'){
      if(m)centreCourt(b,m,height,far);
    }else{
      const walls=faces(b.p),label=publicFronts[kind],ground=b.basePD<10||kind.startsWith('hang');
      const tower=!ground,fire=kind==='cbFire',school=kind==='cbQueens'||kind==='cbPauls'||['hangLight','hangLee','hangCollege'].includes(kind);
      const trim=school?'#f5e5c7':'#d3d5cc',top=b.top,y=b.basePD;
      wanShell(b,m,height,top,tower?'#bbcbcd':school?'#d8bd9d':fire?'#ece7dd':'#babab1');
      for(const f of walls){
        if(f.w<1.2)continue;
        const front=f===walls[sites.fronts[b.id]]||
          (kind==='cbMarket'&&f===walls[3])||
          (kind==='cbQueens'&&f===walls[1])||
          (kind==='cbHall'&&f===walls[0])||
          (kind==='cbStation'&&(f===walls[0]||f===walls[14]));
        const major=front||f.w>25;
        if(kind.startsWith('hang')&&major&&!far)window.HKTaiHangRenew?.campus(m,f,kind,y,top,front,lights);
        if(kind.startsWith('cb')&&window.HKCausewayRenew?.publicFace(m,f,kind,b,label,signs,lights,far,front))continue;
        const floor=ground?y+(fire?5.2:4.1):y;
        if(ground&&major){
          const bays=Math.max(1,Math.round(f.w/(fire?5:3.1))),unit=f.w/bays;
          for(let i=0;i<bays;i++){
            const u=(i+.5-bays/2)*unit;
            band(m,f,y,floor-y,.045,fire?'#a43d30':'#345562',u,unit-.36);
            band(m,f,y+1.95,1.05,.07,fire?'#435159':'#629299',u,unit-.6);
            if(!far){
              band(m,f,y,floor-y,.1,trim,(i-bays/2)*unit,.28);
              band(m,f,y,floor-y-1.12,.12,fire?'#712e29':'#9eafae',u,.095);
              if(fire)for(let j=1;j<6;j++)band(m,f,y+.31*j,.044,.115,'#802e26',u,unit-.42);
            }
          }
          band(m,f,floor-1.12,1.12,.15,label[2]);
          if(signs&&front&&f.w>4.2)badge(f,signs,floor-.56,.21,Math.min(f.w-.3,10.8),1.08,label);
          lights?.litPanel(f.at,0,floor-1.24,.19,f.w*.87,.11,'#ffe2a8');
        }
        const rows=Math.max(1,Math.round((top-floor)/(tower?3.05:3.85))),h=(top-floor)/rows;
        if(far&&tower)band(m,f,floor,top-floor-.6,.04,'#709099',0,f.w*.83);
        else for(let i=0;i<rows;i++){
          const v=floor+h*i;
          band(m,f,v+.21*h,h*.56,.055,tower?'#466070':school?'#50776f':'#5d777d',0,f.w*.91);
          if(!far&&f.w>5)band(m,f,v+.16*h,.15,.12,trim);
        }
        if(!far&&f.w>4)for(let i=2.5;i<f.w;i+=school?3.1:2.5)
          band(m,f,floor,top-floor,.16,trim,i-f.w/2,school?.43:.19);
        band(m,f,top-.4,.4,.18,trim);
      }
    }
    m?.finish();
  }
  // Four hollow cylinders in two pairs. Build the annuli and recessed galleries
  // in the same streamed mesh as the walls, not one object per floor or flat.
  function laiTak(b,kind,m,signs,lights,height,far){
    const kit=kind==='hangKit',base=b.basePD,top=b.top;
    // Keep the same ring, storeys and lit windows on phones. The narrow
    // window dividers and the second guard rail are subpixel at street level.
    const compact=!far&&window.HKScenery?.compact;
    const trim=!far&&!compact,rim=compact?1.045:1.035;
    const pair=kit?[[2459.6,1840.6],[2487.7,1824.4]]:[[2457.2,1890.8],[2477.6,1917.3]];
    const dx=(pair[1][0]-pair[0][0])/2,dz=(pair[1][1]-pair[0][1])/2,l=Math.hypot(dx,dz);
    const bridge=([u,v])=>[pair[0][0]+dx+(dx*u-dz*v)/l,pair[0][1]+dz+(dz*u+dx*v)/l];
    const core=[[-5,-5],[5,-5],[5,5],[-5,5]].map(bridge);
    wanShell({...b,p:core},m,height,top+.9,'#d6c8ae');
    const cream='#eee0ca',railing=kit?'#b88678':'#a97f7e',rows=25,h=(top-base)/rows;
    for(const [x,z] of pair){
      const ring=circle(x,z,13.25,far?16:32),walls=faces(ring);
      tier(m,ring,x,z,base-2,1,top,1,cream);
      tier(m,ring,x,z,top,1.02,top,.46,'#b5afa3');
      tier(m,ring,x,z,base,.46,top,.46,'#7c776a');
      for(let i=0;i<rows;i+=far?3:1){
        const y=base+i*h,level=Math.min(top-y,h*(far?3:1));
        tier(m,ring,x,z,y+.13*level,1.005,y+.84*level,1.005,far?'#52616b':'#374d54');
        tier(m,ring,x,z,y+.01,rim,y+.35*level,rim,railing);
        tier(m,ring,x,z,y+.35*level,rim,y+.35*level,1,cream);
        if(trim){
          tier(m,ring,x,z,y+.16,1.045,y+.29,1.045,cream);
          tier(m,ring,x,z,y,.448,y+.84,.448,cream);
        }
      }
      walls.forEach((f,j)=>{
        band(m,f,base,top-base,.16,j%8===0?cream:'#d2c3ae',-f.w/2,j%8===0?1.25:.23);
        if(far)return;
        for(let i=0;i<rows;i++){
          const y=base+i*h;
          if(i===0&&m)window.HKTaiHangRenew?.estate(m,f,j,base,top,kit,compact);
          if(trim&&j%8!==0)band(m,f,y+.34*h,h*.5,.11,'#a4a9a0',.04,.08);
          if((i*13+j*31+i*j*3)%17<5)lights?.litPanel(f.at,0,y+h*.57,.15,f.w*.74,h*.37,(i+j)%4?'#ffd8a1':'#cee6ff');
        }
      });
      tier(m,ring,x,z,top-.8,1.036,top+.1,1.036,cream);
      if(!far&&signs&&x===pair[0][0])badge(walls[16],signs,base+11,.6,4,1.3,
        kit?['勵潔樓','LAI KIT LAU','#6a3736']:['德全樓','TAK CHUEN LAU','#6a3736']);
    }
  }
  function fireDragonHall(b,m,signs,lights,height,far){
    const walls=faces(b.p),y=b.basePD,top=b.top,trim='#f6ecdc',iron='#273938';
    wanShell(b,m,height,top,'#dfd4bd');
    walls.forEach((f,j)=>{
      if(f.w<.6)return;
      const street=j===8||j===9;
      band(m,f,y,1,.035,'#8a8580');
      band(m,f,top-.28,.28,.12,trim);
      const count=Math.max(1,Math.floor(f.w/2.1)),w=f.w/count;
      for(let k=0;k<3;k++){
        const v=y+k*3.55;
        band(m,f,v+3.27,.24,.12,trim);
        if(f.w<1.6)continue;
        for(let i=0;i<count;i++){
          const u=(i+.5-count/2)*w,door=k===0&&street;
          const a=door?v:v+.84,h=door?3.16:2.07;
          band(m,f,a,h,.06,iron,u,w-.41);
          band(m,f,a+.12,h-.25,.07,door?'#635040':'#658083',u,w-.61);
          if(far)continue;
          band(m,f,a-.05,.13,.18,trim,u,w-.21);
          for(const offset of [-.23,0,.23])band(m,f,a,h,.11,iron,u+offset*w,.056);
          for(let n=1;n<4;n++)band(m,f,a+h*n/4,.055,.11,iron,u,w-.43);
          if(j%2||k===0||k===1&&i%2===1)lights?.litPanel(f.at,u,a+h*.55,.086,w-.65,h*.7,'#ffca84');
        }
      }
      if(!far&&street){
        window.HKTaiHangRenew?.dragon(m,f,y,top,signs,lights,j);
        const a=f.w/2;
        m?.quad(f.at(-a,y+3.23,0),f.at(a,y+3.23,0),f.at(a,y+3.23,.84),f.at(-a,y+3.23,.84),'#973326');
        band(m,f,y+3.21,.19,.84,'#be5034');
        band(m,f,y+3.45,.8,.15,'#762922');
        if(signs)badge(f,signs,y+3.87,.18,Math.min(6,f.w-.12),.81,['大坑火龍文化館','TAI HANG FIRE DRAGON HERITAGE CENTRE','#862b21']);
        lights?.litPanel(f.at,0,y+3.14,.73,f.w-.24,.085,'#ffd88a');
        if(j===8){
          for(let i=0;i<count;i++){
            const u=(i+.5-count/2)*w;
            band(m,f,y+.16,.56,.14,'#914132',u,w-.5);
            band(m,f,y+.91,.55,.15,'#e3b775',u,.52);
            band(m,f,y+1.03,.3,.16,'#a23b25',u,.31);
          }
          band(m,f,top-1.03,1.68,.17,trim,0,3.9);
          if(signs)badge(f,signs,top-.13,.2,3.21,1.02,['孔聖義學','1 9 4 9','#665749']);
          // The dragon is a static relief on the spandrel below the top windows.
          for(let i=0;i<54;i++){
            const u=(i/53-.5)*(f.w-.52),v=y+7.28+.29*Math.sin(i*.27);
            const r=(f.w-.52)/53,delta=.29*(Math.sin((i+1)*.27)-Math.sin(i*.27));
            m?.quad(f.at(u,v,.22),f.at(u+r,v+delta,.22),f.at(u+r,v+delta+.21,.22),f.at(u,v+.21,.22),'#b0432a');
            m?.quad(f.at(u,v+.21,.22),f.at(u+r,v+delta+.21,.22),f.at(u+r,v+delta+.29,.22),f.at(u,v+.29,.22),'#e8ae52');
            if(i%3===0)lights?.litPanel(f.at,u,v+.15,.24,.075,.075,'#ffbf5c');
          }
        }
      }
    });
  }
  // Swept hips, coloured fascia and ridge ornaments on a local roof plan.
  function tiledHip(m,p,y,h,tile,far){
    if(!m)return;
    const [x,z]=p.reduce(([a,b],[u,v])=>[a+u/p.length,b+v/p.length],[0,0]);
    const v=(i,t,s,d)=>{const a=p[i],b=p[(i+1)%p.length];
      return [x+(a[0]*(1-t)+b[0]*t-x)*s,y+d*h+.18*h*s*Math.pow(2*t-1,6),z+(a[1]*(1-t)+b[1]*t-z)*s];};
    p.forEach((a,i)=>{
      const n=far?2:Math.max(4,Math.floor(Math.hypot(a[0]-p[(i+1)%p.length][0],a[1]-p[(i+1)%p.length][1])/.38));
      for(let k=0;k<n;k++){
        const strip=(s,d,r,e,c)=>m.quad(v(i,k/n,s,d),v(i,(k+1)/n,s,d),v(i,(k+1)/n,r,e),v(i,k/n,r,e),c);
        strip(1,-.12,1,0,'#97422b');
        strip(1,0,.94,.02,'#d8a247');
        strip(.94,.02,.66,.2,tile);
        strip(.66,.2,.32,.91,!far&&k%4===0?'#596959':tile);
        strip(.32,.91,.28,.97,'#d4a050');
        strip(.28,.97,0,1,tile);
      }
    });
    capAt(m,p,y-.12*h,'#663e31');
  }
  function hawParGarden(m,height){
    if(!m)return;
    // Terraced forecourt. The skew axis follows the central arched loggia.
    const at=(u,v)=>[2592+.81*u+.586*v,2268-.586*u+.81*v];
    const rect=(u,v,w,d)=>[at(u-w,v-d),at(u+w,v-d),at(u+w,v+d),at(u-w,v+d)];
    const bed=(u,v,w,d,y,col)=>{
      const p=rect(u,v,w,d);
      tier(m,p,...at(u,v),58.9,1,y,1,col);
      capAt(m,p,y,col);
    };
    bed(1,1.7,10.1,9.8,59.38,'#beab8b');
    bed(0,1.6,1.53,10,59.42,'#dac8af');
    capAt(m,circle(2592,2268,4.54,24),59.46,'#e0caac');
    for(const side of [-1,1]){
      bed(side*5.5,1,3.1,1,59.45,'#dec7a4');
      for(const v of [-4.2,5.6]){
        const u=side*5.96;
        bed(u,v,3.16,2.9,59.52,'#947452');
        bed(u,v,3.03,2.78,59.59,'#719350');
        for(const edge of [-1,1])bed(u,v+edge*2.56,3.02,.22,60,'#416445');
        for(const edge of [-1,1])bed(u+edge*2.84,v,.22,2.54,60,'#597949');
        const [x,z]=at(u+.78*side,v),trunk=circle(x,z,.18,7);
        tier(m,trunk,x,z,59.59,1,62.47,.73,'#795633');
        tier(m,trunk,x,z,61,.7,62.1,9,'#365f3f');
        tier(m,trunk,x,z,62.1,9,63.23,7,'#507943');
        tier(m,trunk,x,z,63.23,7,64.1,0,'#729347');
      }
      for(let i=0;i<7;i++)bed(side*(3+i*.87),10.36,.13,.18,60.36,'#dbbd99');
      bed(side*5.65,10.36,2.87,.23,59.7,'#a88b69');
      const rail=rect(side*5.65,10.36,2.87,.23);
      tier(m,rail,...at(side*5.65,10.36),60.28,1,60.47,1,'#d4ac86');
      capAt(m,rail,60.47,'#f1ddad');
    }
  }
  function hawParGate(b,m,signs,lights,height,far){
    const y=b.basePD;
    wanShell(b,m,height,y+4.22,'#ba693f');
    tiledHip(m,circle(2600.4,2249.2,3.46,6),y+4.22,2,'#396758',far);
    for(const f of faces(b.p)){
      band(m,f,y,3.27,.14,'#472b21',0,f.w*.74);
      if(m&&!far)window.HKTaiHangRenew?.gate(m,f,y);
      band(m,f,y+3.23,.85,.21,'#8e2c1b');
      for(const s of [-1,1]){
        band(m,f,y,4.1,.2,'#af3820',s*f.w*.44,.21);
        band(m,f,y,.51,.22,'#f4dcae',s*f.w*.44,.27);
        band(m,f,y+2.49,.49,.29,'#d05527',s*.76,.28);
        lights?.litPanel(f.at,s*.76,y+2.72,.3,.25,.43,'#ffc877');
      }
      if(f.nz<-.42&&signs&&!far)badge(f,signs,y+3.65,.26,f.w*.92,.86,['虎豹別墅','HAW PAR MANSION','#802a1d']);
    }
  }
  function hangHeritage(b,kind,m,signs,lights,height,far){
    const lin=kind==='hangLin',haw=kind==='hangHaw';
    const walls=faces(b.p),y=b.basePD,top=b.top,eave=top-(lin?2.65:haw?4.1:5.2);
    const gold='#d6a048',red='#ab3826',ivory='#f1dbac',jade='#356058';
    wanShell(b,m,height,eave,lin?'#b3a993':haw?'#c58253':'#af5436');
    // The temple opens at the sides of its half-octagonal front hall.
    const front=walls[haw?14:10];
    for(const [j,f] of walls.entries()){
      band(m,f,y,.59,.05,'#877c6c');
      band(m,f,eave-.65,.62,.055,lin?jade:ivory);
      band(m,f,eave-.48,.09,.095,gold);
      if(f.w<1.8)continue;
      if(lin){
        if([1,2,3].includes(j))continue;
        band(m,f,y+.65,eave-y-1.33,.075,red,0,f.w-.32);
        if(j===6||j===13){
          band(m,f,y,3.16,.11,'#4d2c21',0,f.w-.76);
          band(m,f,y+.15,2.74,.13,'#a74527',0,f.w-1.26);
          for(let k=-2;k<=2;k++)band(m,f,y+.25,2.63,.14,'#692b1e',k*.32,.072);
          lights?.litPanel(f.at,0,y+2.78,.15,1.76,.09,'#ffc169');
        }
        for(const s of [-1,1]){
          band(m,f,y,.52,.19,'#918773',s*(f.w/2-.21),.41);
          band(m,f,y+.51,3.72,.18,red,s*(f.w/2-.21),.31);
          band(m,f,eave-.74,.22,.24,gold,s*(f.w/2-.21),.48);
        }
        continue;
      }
      const n=Math.max(1,Math.round(f.w/(haw?3.25:3.8))),w=f.w/n,floors=haw?3:2;
      const h=(eave-y-.58)/floors;
      for(let k=0;k<floors;k++){
        const v=y+k*h;
        band(m,f,v+h-.36,.33,.15,ivory);
        for(let i=0;i<n;i++){
          const u=(i+.5-n*.5)*w,r=Math.min(1.8,w*.35),a=v+(k===0?.12:.85),c=v+h-r-.61;
          for(const [d,radius,color] of [[.12,r+.16,ivory],[.14,r,'#284547']]){
            band(m,f,a,c-a,d,color,u,2*radius);
            const arch=t=>f.at(u+radius*Math.cos(t*Math.PI),c+radius*Math.sin(t*Math.PI),d);
            for(let l=0;l<8;l++)m?.tri(f.at(u,c,d),arch(l/8),arch((l+1)/8),color);
          }
          if(!far){
            if(m)window.HKTaiHangRenew?.arcade(m,f,u,v,w,a,c,r,k,haw);
            band(m,f,a,c-a+r,.18,haw?'#863829':red,u,.13);
            band(m,f,c,.095,.19,ivory,u,2*r);
            if(k>0)band(m,f,v+.27,.62,.22,'#e4b885',u,w-.4);
            if((i+k)%2===0)lights?.litPanel(f.at,u,(c+a)/2,.16,1.8*r,c-a,'#ffc982');
          }
          band(m,f,v,h,.26,red,u-w/2+.15,.28);
        }
      }
    }
    if(lin){
      const oct=[[2354.7,1820.5],[2354.7,1815.7],[2358.3,1812.3],[2362.9,1812.1],[2366.9,1815.6],[2367,1820.4],[2363.3,1824.2],[2358.6,1824.2]];
      tiledHip(m,[b.p[1],b.p[2],b.p[3],b.p[4]],eave+.1,2.6,'#5d7666',far);
      tiledHip(m,oct,eave-.26,2.18,jade,far);
      const ridge=circle(2360.9,1818,2.16,8);
      tier(m,ridge,2360.9,1818,eave+1.78,1,eave+2.18,1,red);
      tiledHip(m,circle(2360.9,1818,3.14,8),eave+2.18,.85,jade,far);
      if(!far){
        const panel=walls[13];
        window.HKTaiHangRenew?.lotus(m,walls,y,eave,lights);
        // Carved screen between the two side doors, facing Lin Fa Kung Street West.
        for(const j of [7,8,9,10,11,12]){
          const f=walls[j];
          band(m,f,y+.31,3.24,.1,'#8c3023');
          band(m,f,y+1.32,1.76,.13,'#414643',0,f.w*.85);
          for(const side of [-1,0,1])band(m,f,y+1.3,1.81,.16,'#c08140',f.w*.23*side,.054);
          for(const v of [1.44,2.1,2.43,2.94])band(m,f,y+v,.06,.175,gold,0,f.w*.84);
        }
        for(const j of [6,13]){
          const f=walls[j];
          for(let n=0;n<3;n++){
            const v=.25+.29*n,h=y-.04-.126*n;
            m?.quad(f.at(-1.53,h,v-.28),f.at(1.53,h,v-.28),f.at(1.53,h,v),f.at(-1.53,h,v),'#c8bba3');
            band(m,f,h-.35,.35,v,'#897f72',0,3.06);
          }
        }
        if(signs)badge(panel,signs,eave-1.02,.33,2.7,.86,['蓮花宮','LIN FA KUNG','#79251c']);
        for(const i of [6,13]){
          const f=walls[i];
          for(const u of [-1.37,1.37]){
            const [x,h,z]=f.at(u,eave-1.29,.57),p=circle(x,z,.29,10);
            for(const s of [-1,1]){
              tier(m,p,x,z,h,1,h+s*.3,.65,'#d14023');
              tier(m,p,x,z,h+s*.3,.65,h+s*.4,.52,gold);
            }
            lights?.litPanel(f.at,u,h,.85,.34,.38,'#ff692b');
          }
        }
      }
    }else if(haw){
      tiledHip(m,[[2593,2290],[2611,2277],[2624,2289],[2603,2306]],eave,4.1,'#456956',far);
      tiledHip(m,[[2610,2273],[2620,2274],[2628,2285],[2617,2292]],eave,3.7,jade,far);
      tiledHip(m,[b.p[0],b.p[1],b.p[2],b.p[29]],eave,2.6,jade,far);
      const turret=circle(2613.6,2274.3,3,8);
      tier(m,turret,2613.6,2274.3,eave-.6,1,top-.51,1,'#cc9157');
      for(const f of faces(turret)){
        band(m,f,eave+.5,2,.07,'#445753',0,f.w*.71);
        band(m,f,eave+.5,2,.09,red,0,.093);
      }
      tiledHip(m,circle(2613.6,2274.3,4.12,8),top-.51,2.48,jade,far);
      if(!far){
        hawParGarden(m,height);
        const x=2592,z=2268,p=circle(x,z,3.27),base=height(x,z);
        tier(m,p,x,z,base-1,1,base+.5,1,'#c1ad8b');
        capAt(m,p,base+.5,'#e6cba2');
        capAt(m,circle(x,z,2.9),base+.53,'#609b94');
        tier(m,p,x,z,base+.51,.23,base+1.78,.08,'#ccbea6');
        tier(m,p,x,z,base+1.71,.1,base+2.01,.4,'#e5cba1');
        if(signs)badge(front,signs,y+4.52,.41,5.2,1.08,['虎豹別墅','HAW PAR MANSION','#833f2c']);
      }
    }else{
      tiledHip(m,[[1917,1941],[1925,1926],[1952,1935],[1944,1953]],eave,5.3,jade,far);
      const cross=walls[10];
      band(m,cross,eave-2.9,2.6,.36,ivory,0,.24);
      band(m,cross,eave-1.21,.23,.37,ivory,0,1.7);
      if(signs&&!far)badge(cross,signs,y+6.77,.44,6.3,1.22,['聖馬利亞堂',"ST. MARY'S CHURCH",'#893b28']);
    }
  }
  // Grandstand and paddock follow the bend in the measured footprint.
  // Seats, cantilever, glazed boxes and parapets share a streamed mesh.
  function grandstand(b,kind,m,signs,lights,height,far){
    const terrace=kind==='hvTerrace',museum=kind==='hvMuseum';
    const roof=b.top,walls=faces(b.p);
    wanShell(b,m,height,roof,terrace?'#445558':museum?'#b9af96':'#b5b5ad');
    for(const [index,f] of walls.entries()){
      if(f.w<2)continue;
      const at=f.at,w=f.w/2;
      const [x,,z]=at(0,0,.2);
      const y=Math.max(b.basePD,height(x,z)+.05);
      if(terrace){
        if(index>3)continue;
        window.HKValleyRenew?.stand(m,signs,lights,f,index,roof,far);
        const rim=(h,d,next,over,col)=>{
          m?.quad(at(-w,h,d),at(w,h,d),at(w,next,over),at(-w,next,over),col);
        };
        for(let j=0;j<4;j++){
          const h=roof-8-j*7.1,reach=3.3+j*2.55;
          band(m,f,h-1.4,3.9,.13,'#2b4249');
          if(!far)for(let u=2.6-w;u<w;u+=2.6)band(m,f,h-.8,3.2,.2,'#9faca9',u,.13);
          lights?.litPanel(at,0,h+1.73,.23,f.w*.98,.44,'#ffe2aa');
          rim(h-.45,.1,h-1.8,reach,'#73817d');
          const n=far?2:5;
          for(let s=0;s<n;s++){
            const d=reach*s/n,v=h-s*1.4/n;
            rim(v,d,v,d+reach/n,'#96ac93');
            rim(v,d+reach/n,v-1.4/n,d+reach/n,s%2?'#34625d':'#437770');
          }
          band(m,f,h-1.88,.81,reach+.02,'#f6ebd4');
          band(m,f,h-1.03,.22,reach+.02,'#204d46');
          if(!far)lights?.litPanel(at,0,h-1.93,reach,.98*f.w,.095,'#ffeacf');
        }
        rim(roof-.35,0,roof+1.7,12,'#e1e3db');
        band(m,f,roof+.98,.79,12,'#e8e7dc');
        for(let u=3.5-w;u<w;u+=7){
          m?.tri(at(u,roof-2.9,0),at(u,roof-.34,0),at(u,roof+1.57,11.95),'#bdc7c4');
          if(!far)lights?.litPanel(at,u,roof+1,12.06,2.7,.3,'#fff2cf');
        }
        continue;
      }
      const entrance=kind==='hvStand'&&[10,11,14,19,20].includes(index)||museum&&index===sites.fronts[b.id];
      const base=Math.min(y+5,roof-3);
      const floors=Math.max(1,Math.round((roof-base)/4.15));
      for(let j=0;j<floors;j++){
        const pitch=(roof-base)/floors,h=base+j*pitch;
        band(m,f,h+.1,pitch*.62,.12,j%3?'#45616a':'#496975');
        band(m,f,h+pitch*.72,pitch*.24,.19,'#dddbd0');
        if(!far&&f.w>6&&j%2===0)lights?.litPanel(at,0,h+pitch*.51,.18,f.w*.9,.27,'#ffe0ad');
      }
      if(!far&&f.w>6){
        const n=Math.floor(f.w/3.7);
        for(let j=0;j<n;j++){
          const u=(j+.5)*f.w/n-w;
          band(m,f,y,base-y,.14,'#243e45',u,f.w/n-.35);
          band(m,f,y+.5,2.03,.16,'#577175',u,f.w/n-.59);
          band(m,f,base,roof-base,.24,'#d8d9ca',u,.19);
        }
      }
      if(entrance&&f.w>5){
        if(!far&&!museum)window.HKValleyRenew?.gate(m,signs,lights,f,y,index);
        band(m,f,base-1.84,1.84,.28,'#10355a');
        band(m,f,base-.2,.18,.33,'#e6ae3f');
        if(signs)badge(f,signs,base-1.03,.37,Math.min(13,f.w-.28),1.33,museum?
          ['香港賽馬博物館','HONG KONG RACING MUSEUM','#10355a']:['跑馬地馬場','HAPPY VALLEY RACECOURSE','#10355a']);
        lights?.litPanel(at,0,base-1.87,.34,f.w,.14,'#fff3cb');
      }
    }
  }

  // Opposite stands at Hong Kong Stadium. The two steel arches lift
  // independently of the grass, which stays at the surveyed field level.
  function stadium(b,m,lights,height,far){
    const side=b.id===14224737?-1:1;
    wanShell(b,m,height,22,'#b4b8ac');
    const pt=(u,d,y)=>[1921-.032*u+side*(34+d),y,2560+u+.032*side*(34+d)];
    const sweep=(a,c,h,j,col)=>{
      for(let k=-80;k<80;k+=8){
        const p=(u,d,y)=>pt(u,d,y+16*(1-(u/80)**2));
        m?.quad(p(k,a,h),p(k+8,a,h),p(k+8,c,j),p(k,c,j),col);
      }
    };
    for(let j=0;j<3;j++){
      const v=17.9+j*4.4;
      m?.quad(pt(-72,j*6,v),pt(72,j*6,v),pt(72,j*6+6,v+4.4),pt(-72,j*6+6,v+4.4),j===1?'#bb8954':'#396e68');
    }
    if(m&&!far)window.HKWanNine?.stand(m,pt);
    sweep(0,17,29,31,'#e3e2d5');sweep(17,28,31,27,'#b9c4c6');
    sweep(17,17,31,34,'#e6e9e3');sweep(.1,.1,28.5,29.5,'#e4e5df');
    for(let k=-80;k<=80;k+=16){
      const h=16*(1-(k/80)**2);
      m?.tri(pt(k,26,22),pt(k,26,h+27),pt(k,18,h+30),'#a7b4b7');
      if(!far&&Math.abs(k)<78)lights?.litQuad(...[pt(k-2,0,h+28),pt(k+2,0,h+28),pt(k+2,0,h+29),pt(k-2,0,h+29)],'#fff0cc');
    }
  }

  const valleyFronts={
    hvHQ:['香港賽馬會','THE HONG KONG JOCKEY CLUB','#203c69'],
    hvHospital:['養和醫院','HONG KONG SANATORIUM & HOSPITAL','#275979'],
    hvClub:['跑馬地會所','THE HILLTOP IN THE VALLEY','#1c395b'],
    hvFootball:['香港足球會','HONG KONG FOOTBALL CLUB','#183558'],
    hvMarket:['黃泥涌市政大廈','WONG NAI CHUNG MUNICIPAL SERVICES','#864335'],
    hvPaul:['聖保祿中學',"ST. PAUL’S SECONDARY SCHOOL",'#494962'],
    hvMary:['瑪利曼','MARYMOUNT','#426156'],
    jlSchool:['法國國際學校','FRENCH INTERNATIONAL SCHOOL','#385573'],
    jlSuper:['牛奶公司購物中心','PERKINS ROAD SHOPPING CENTRE','#336252'],
    jlClub:['渣甸山居民協會',"JARDINE’S LOOKOUT RESIDENTS’ ASSN",'#245644']
  };
  function valleyBuilding(b,kind,group,signs,fixtures,height,far){
    // The distant group (including its windows) hides when the street
    // mesh loads. Feed both detail levels through their own batched lights.
    const m=group&&shell(b.n||kind,group),lights=fixtures;
    if(['hvStand','hvTerrace','hvMuseum','hvBox'].includes(kind))grandstand(b,kind,m,signs,lights,height,far);
    else if(kind==='hvField'){
      // The long low structures beside the training loop are covered walks,
      // not apartment blocks. Keep their surveyed outlines and a slim fascia.
      if(!m)return;
      const floor=Math.max(b.basePD,...b.p.map(([x,z])=>height(x,z)));
      const roof=Math.max(floor+2.5,Math.min(b.top,floor+3.6));
      wanShell(b,m,height,roof,'#456653');
      if(b.id===14258013)window.HKValleyRenew?.screen(m,signs,lights,faces(b.p)[11],roof,far);
      for(const f of faces(b.p)){
        if(f.w<.55)continue;
        band(m,f,roof-.42,.42,.11,'#d4d7bf');
        band(m,f,roof-2.46,1.99,.05,'#243d3e');
        if(!far)for(let u=1-f.w/2;u<f.w/2;u+=4)band(m,f,roof-2.52,2.1,.09,'#adbaab',u,.17);
      }
    }
    else if(kind==='hvPitch')stadium(b,m,lights,height,far);
    else if(kind==='hvTam')shrine({...b,basePD:27,top:33.7},m,signs,lights,height,far,false);
    else {
      const walls=faces(b.p),label=valleyFronts[kind],publicBlock=!!label;
      const glass=kind==='hvCliff'||kind==='hvSummit'||kind==='jlDukes',hospital=kind==='hvHospital';
      const cream=kind==='hvMarket'?'#d3a68c':hospital?'#d9dfdc':kind==='jlClub'?'#f0dfbd':kind==='hvLeighton'?'#ccad8d':'#d2ccbc';
      const shade=glass?'#386176':hospital?'#417084':kind==='hvBeverly'?'#536e74':'#506267';
      const hillside=kind==='jlSuper'||kind==='jlClub';
      const front=walls[kind==='jlClub'?0:kind==='hvMarket'?1:sites.fronts[b.id]]||walls.reduce((a,c)=>a.w>c.w?a:c);
      const [x,,z]=front.at(0,0,.4);
      // The 5 m terrain follows the upper bench above some street fronts.
      // Bring those entries to the pavement while preserving their storey count.
      // Keep the roof horizontal. The lower shopfronts step along the grade
      // to a common lintel, with a retaining wall against the uphill bank.
      const base=hillside?Math.max(...b.p.slice(0,kind==='jlClub'?5:3).map(([a,c])=>height(a,c)))+.08:
        b.base?b.basePD:Math.max(b.basePD,height(x,z)+.06);
      const top=publicBlock&&b.h<38?base+b.h:b.top;
      wanShell({...b,basePD:base},m,height,top,glass?shade:cream);
      for(const [i,f] of walls.entries()){
        if(f.w<.68)continue;
        const main=f===front&&publicBlock,ground=publicBlock&&!b.base&&f.w>4&&
          (!hillside||main||i===(kind==='jlClub'?4:0));
        if(!far&&main&&ground)window.HKValleyRenew?.publicFace(m,signs,lights,f,kind,base,top,height);
        if(!publicBlock)window.HKValleyRenew?.towers(m,f,kind,base,top,far);
        const sill=base+(publicBlock&&!b.base?4:0);
        if(ground&&!far){
          const count=Math.max(1,Math.round(f.w/3.8)),w=f.w/count;
          for(let j=0;j<count;j++){
            const u=(j+.5-count*.5)*w;
            const [px,,pz]=f.at(u,0,.14);
            const floor=hillside?Math.min(base,height(px,pz)+.32):base;
            const drop=base-floor;
            band(m,f,floor-.65,4.4+drop,.06,'#213842',u,w-.3);
            band(m,f,floor+.18,2.55,.091,'#62838a',u,w-.5);
            band(m,f,floor,2.78+drop,.11,'#d9ded6',u,.095);
            band(m,f,floor+.75,.1,.12,'#d4d5c9',u,w-.51);
            if(drop>.45){
              band(m,f,floor+2.78,drop-.18,.1,'#436368',u,w-.5);
              band(m,f,floor+2.72,.1,.12,'#cecdbf',u,w-.4);
            }
            lights?.litPanel(f.at,u,base+2.69,.15,w-.53,.13,'#ffdda4');
          }
          band(m,f,base+2.87,1.14,.2,label[2]);
          if(main&&signs){
            const raised=hillside||kind==='hvMarket';
            const span=Math.min(raised?14:12,f.w-.45);
            if(raised)band(m,f,base+2.84,1.18,.75,label[2],0,span+.12);
            badge(f,signs,base+3.46,raised?.79:.24,span,1.06,label);
          }
          m?.quad(f.at(-f.w/2,base+4,0),f.at(f.w/2,base+4,0),f.at(f.w/2,base+4,.95),f.at(-f.w/2,base+4,.95),'#e2dece');
        }
        const rows=Math.max(1,Math.round((top-sill)/(publicBlock?3.84:3.22))),pitch=(top-sill)/rows;
        if(far){
          band(m,f,sill,top-sill-.48,.06,shade,0,f.w*(glass?.99:.81));
          if(glass||hospital)for(let j=4;j<rows;j+=5)band(m,f,sill+j*pitch,.47,.13,'#cedada');
        }else{
          const width=f.w*(glass?.985:publicBlock?.93:.77);
          for(let j=0;j<rows;j++){
            const y=sill+pitch*j;
            band(m,f,y+pitch*.16,pitch*(glass?.81:.61),.052,shade,0,width);
            if(glass||hospital||f.w>4.5)band(m,f,y+.08,glass?.18:.28,.14,glass?'#9eb2b6':'#eee9dd');
            if(f.w>3.2&&(j*23+i*7+b.id)%9<2)
              lights?.litPanel(f.at,0,y+pitch*.52,.085,width*.74,pitch*.4,j%2?'#f6d795':'#c0dbdf');
          }
          if(f.w>3)for(let u=2.4-f.w/2;u<f.w/2-.25;u+=2.4)
            band(m,f,sill,top-sill,.16,glass?'#93adb2':cream,u,glass?.085:.16);
        }
        if(glass&&f.w>2.6)band(m,f,base,top-base,.23,'#bec8ca',.41*f.w,.51);
        band(m,f,top-.47,.47,.16,glass?'#9ebdc4':'#e6decc');
      }
    }
    m?.finish();
  }

  // Sample each rail once at load. Split at regular intervals so no rail,
  // floodlight bank or fence has to keep the entire valley resident.
  function racecourse(stream){
    const line=sites.race[1],n=line.length;
    const side=line.reduce((area,[x,z],i)=>{const [a,b]=line[(i+1)%n];return area+x*b-a*z;},0)>0?-1:1;
    const normal=(a,b)=>{
      const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);
      return [-side*z/l,side*x/l];
    };
    const rails=line.map((p,i)=>{
      const [x,z]=normal(line[(i+n-1)%n],p),[u,v]=normal(p,line[(i+1)%n]);
      const scale=1/(1+x*u+z*v);
      return [p,[p[0]+(x+u)*scale*26,p[1]+(z+v)*scale*26]];
    });
    for(let k=0;k<2;k++){
      let interval=0;
      for(const [i,row] of rails.entries()){
        const a=row[k],b=rails[(i+1)%n][k],dx=b[0]-a[0],dz=b[1]-a[1];
        const length=Math.hypot(dx,dz),steps=Math.ceil(length/9);
        const at=t=>[a[0]+t*dx,a[1]+t*dz];
        for(let j=0;j<steps;j++){
          const start=at(j/steps),end=at((j+1)/steps);
          (stream.bucket(...start).raceRail||=[]).push([start,end]);
        }
        if(k===0){
          while(interval<length){
            const [x,z]=at(interval/length),nx=side*dz/length,nz=-side*dx/length;
            (stream.bucket(x,z).floodlamps||=[]).push([x+nx*1.45,z+nz*1.45,Math.atan2(-dz,dx)]);
            interval+=65;
          }
          interval-=length;
        }
      }
    }
    stream.bucket(2920,3283).lookout=true;
  }
  function valleyFixtures(cell,props,height,group){
    if(cell.raceRail){
      const m=shell('跑馬地 · 賽道圍欄',group);
      for(const [[x,z],[a,b]] of cell.raceRail){
        const h=height(x,z),y=height(a,b);
        m.quad([x,h+1,z],[a,y+1,b],[a,y+1.2,b],[x,h+1.2,z],'#fff9df');
        props.add('box',x,h+.53,z,.11,1.12,.11,'#e5e3d4');
      }
      m.finish();
    }
    for(const [x,z,t] of cell.floodlamps||[]){
      const y=height(x,z),c=Math.cos(t),s=Math.sin(t);
      const at=(u,h,d)=>[x+c*u+s*d,h,z-s*u+c*d];
      props.add('pole',x,y+15,z,.53,30,.53,'#667474');
      props.add('box',x,y+30,z,8.5,3.2,.58,'#454f54',t);
      for(const side of [-1,1])for(let j=-1;j<=1;j++){
        const atSide=(u,h,d)=>at(u,h,d*side);
        props.add('box',...atSide(2.78*j,y+30,.3),2.6,2.95,.12,'#dadccf',t);
        for(const dy of [-.85,0,.85])props.litPanel(atSide,j*2.78,y+30+dy,.38,2.43,.73,'#fff8dc');
      }
    }
    if(cell.lookout){
      const y=height(2920,3283);
      // Keep the concrete survey point and the path at the same elevation.
      const pad=shell('渣甸山 · 測量標',group);
      const rim=circle(2920,3283,2,12);
      tier(pad,rim,2920,3283,y-1.4,1,y+.07,1,'#858476');
      capAt(pad,rim,y+.07,'#b5b1a2');
      // Keep the viewing rail and bench on the local pad, off the trail.
      const seat=(u,v,d)=>[2917.6+u,v,3283+d];
      for(let j=0;j<4;j++)props.add('box',...seat(0,y+.54,-.24+.155*j),2.17,.09,.134,'#955f3b');
      for(const u of [-.83,.83])props.add('box',...seat(u,y+.19,0),.13,.7,.53,'#4e5450');
      pad.finish();
      for(let i=-4;i<=4;i++){
        const x=2920+i;
        props.add('pole',x,height(x,3281)+.65,3281,.085,1.4,.085,'#626d61');
      }
      props.add('box',2920,y+1.02,3281,8.2,.095,.11,'#758073');
      props.add('pole',2920,y+.56,3283,.62,1.32,.62,'#e2dfd2');
      props.add('pole',2920,y+1.04,3283,.63,.32,.63,'#363c3a');
    }
  }

  function taiHangBuilding(b,kind,group,signs,fixtures,height,far){
    const lights=fixtures;
    if(kind==='hangChapel')return historicBlock(b,'kauYan',group,signs,lights,height,far);
    if(publicFronts[kind])return causewayBuilding(b,kind,group,signs,fixtures,height,far);
    const m=group&&shell(b.n,group);
    if(kind==='hangGate')hawParGate(b,m,signs,lights,height,far);
    else if(kind==='hangKit'||kind==='hangChuen')laiTak(b,kind,m,signs,lights,height,far);
    else if(kind==='hangDragon')fireDragonHall(b,m,signs,lights,height,far);
    else hangHeritage(b,kind,m,signs,lights,height,far);
    m?.finish();
  }
  // The street and skyline share the same surveyed shell. Each building
  // has one geometry batch, including parapets, glazing and the canopy.
  const neighbourhoodFronts={
    ...window.HKWanNine?.labels,
    wxYacht:['香港遊艇會','ROYAL HONG KONG YACHT CLUB','#224562','#f0ede2'],
    wxYard:['奇力島  香港遊艇會','ROYAL HONG KONG YACHT CLUB','#214666','#eee8db'],
    wxNorth:['鵝頸街市 北座','BOWRINGTON ROAD MARKET NORTH','#267668','#ebe8db'],
    wxSouth:['鵝頸熟食中心','BOWRINGTON COOKED FOOD CENTRE','#216e5d','#e7e6d8'],
    wxPool:['摩理臣山游泳池','MORRISON HILL SWIMMING POOL','#19527b','#bcd1d7'],
    wxIve:['香港專業教育學院','IVE • MORRISON HILL','#325574','#d8c5a6'],
    wxHall:['禮頓山社區會堂','LEIGHTON HILL COMMUNITY HALL','#715640','#dbc6ad'],
    wxClub:['南華體育會','SOUTH CHINA ATHLETIC ASSOCIATION','#a13734','#e1e0d4'],
    wxBowls:['南華體育會 保齡球場館','SCAA BOWLING CENTRE','#a03632','#d2cfbf'],
    wxOlympic:['奧運大樓','OLYMPIC HOUSE','#295c85','#d4dce1'],
    wxHospital:['東華東院','TUNG WAH EASTERN HOSPITAL','#267064','#e4ded0'],
    wxSport:['掃桿埔運動場','SO KON PO RECREATION GROUND','#367064','#bfcbb5'],
    wxMuseum:['警隊博物館','POLICE MUSEUM','#2d4a58','#eee5cc'],
    wxTennis:['香港網球中心','HONG KONG TENNIS CENTRE','#2a6456','#e5ded1'],
    wxCricket:['香港木球會','HONG KONG CRICKET CLUB','#284a42','#e7e0c9']
  };
  function neighbourhoodBuilding(b,kind,group,signs,lights,height,far){
    const label=neighbourhoodFronts[kind],accent=label[2],stone=label[3];
    const m=group&&shell(label[0],group),walls=faces(b.p);
    const market=kind==='wxNorth'||kind==='wxSouth',yacht=kind==='wxYacht';
    const pool=kind==='wxPool',heritage=kind==='wxMuseum',arc=kind==='wxOlympic';
    const shed=kind==='wxYard',hall=kind==='wxHall',athletic=kind==='wxClub'||kind==='wxBowls';
    const front=walls[sites.fronts[b.id]]||walls[0];
    const [x,,z]=front.at(0,0,.16);
    // Uphill entrances on retaining walls stand above the surveyed lower
    // ground floor. Leave the exposed downhill podium in the original lot.
    const entrance=height(x,z),base=Math.max(b.basePD,entrance-.2);
    const top=Math.max(b.top,base+(heritage?6.6:athletic?6:5));
    const rows=Math.max(1,Math.round((top-base)/(pool||shed?6:4)));
    const rise=(top-base)/rows;
    wanShell(b,m,height,top,stone);
    if(m){
      // A darker inset roof and a pale parapet keep low buildings legible
      // from the flyovers. The ventilators remain inside the roof outline.
      capAt(m,b.p,top+.03,heritage?'#856654':yacht?'#bcc4bf':'#889695');
      for(const f of walls){
        band(m,f,top,.45,.014,stone);
        band(m,f,top+.38,.09,.031,'#c4c3b8');
      }
      const roofs={
        wxNorth:[1057,1946],wxSouth:[1073,1981],wxBowls:[1713,2267],
        wxClub:[1747,2187],wxHospital:[2088,2354],wxOlympic:[1807,2473],
        wxYacht:[1258,1280],wxYard:[1293,1365]
      };
      if(roofs[kind]&&!far){
        const [cx,cz]=roofs[kind];
        const p=[[-4,-2.4],[4,-2.4],[4,2.4],[-4,2.4]].map(([dx,dz])=>[cx+dx,cz+dz]);
        tier(m,p,cx,cz,top,1,top+1.35,1,'#788386');capAt(m,p,top+1.35,'#d6d5c9');
        for(let i=-1;i<=1;i++)capAt(m,circle(cx+i*2.35,cz,.94,10),top+1.4,'#505b5e');
      }
    }
    function awning(f,y,w,depth,tint){
      if(!m)return;
      const a=f.at(-w/2,y,depth),c=f.at(w/2,y,depth);
      m.quad(f.at(-w/2,y,0),f.at(w/2,y,0),c,a,tint);
      m.quad(a,c,f.at(w/2,y+.19,depth),f.at(-w/2,y+.19,depth),tint);
      m.quad(f.at(-w/2,y+.19,0),f.at(w/2,y+.19,0),f.at(w/2,y+.19,depth),f.at(-w/2,y+.19,depth),stone);
    }
    for(const f of walls){
      if(f.w<.4)continue;
      if(m&&!far)window.HKWanNine?.face(m,signs,lights,kind,f,f===front,base,top,height);
      const ribbon=yacht||arc,panes=Math.max(1,Math.round(f.w/(heritage?3.3:market?4.2:2.85)));
      const glass=market?'#384648':ribbon?'#315463':pool?'#44788a':'#49636c';
      for(let j=0;j<rows;j++){
        const edge=base+j*rise,lo=edge+rise*(market?.13:.22),h=rise*(ribbon?.65:.54);
        if(!ribbon&&f.w<1.6)continue;
        if(!far&&athletic&&f.w>5){
          band(m,f,edge+.16,rise*.21,.05,'#b3b6ab');
          for(let k=0;k<panes;k++)band(m,f,edge,rise,.14,'#eeeadb',(k+.02)*f.w/panes-f.w/2,.19);
        }
        if(far||ribbon||pool||market)band(m,f,lo,h,.043,glass,0,f.w*(ribbon?1:.96));
        if(!far){
          for(let i=0;i<panes;i++){
            const step=f.w/panes,u=(i+.5)*step-f.w/2;
            if(market){
              band(m,f,lo-.5,h+.9,.14,stone,u-step*.47,.28);
              if(j>0)for(let k=1;k<5;k++)band(m,f,lo+h*k/5,.09,.13,'#96a399',u,step*.89);
              else{
                band(m,f,lo+.13,.59,.1,'#806b53',u,.88*step);
                for(let k=-1;k<=1;k++)band(m,f,lo+.72,.28,.12,['#bd8154','#c29e50','#698452'][k+1],u+k*step*.27,step*.24);
              }
            }else if(ribbon||pool){
              band(m,f,lo,h,.082,pool?'#a2c6d5':'#c3ced0',u-step*.47,.105);
            }else{
              band(m,f,lo,h,.076,glass,u,step*.73);
              band(m,f,lo-.11,.13,.105,heritage?'#496451':stone,u,step*.84);
              band(m,f,lo,h,.1,'#c5c8bb',u,.08);
            }
          }
          if(yacht||market)awning(f,lo-.24,f.w,yacht?.72:.44,market?'#d8ae4e':'#ede9db');
        }
        if((j===0||!market)&&f.w>2.6&&(f===front||f.w>7))
          lights?.litPanel(f.at,0,lo+h*.65,.087,f.w*(market?.83:.65),market?.17:.32,market?'#ffd499':pool?'#b9e8f1':'#fbe2b8');
      }
      band(m,f,top-.52,.36,.075,yacht?'#f6f1db':heritage?'#57624b':accent);
      if(market)band(m,f,top-.16,.16,.09,'#edc652');
      if(!far&&market&&f!==front&&f.w>25){
        const y=base+rise+.25;
        awning(f,y-.75,f.w*.94,1.05,'#3b7258');
        if(signs)badge(f,signs,y,.24,9.6,1.12,label);
      }
      if(!far&&shed&&f.w>14){
        const n=Math.floor(f.w/5);
        for(let i=0;i<n;i++){
          const u=(i+.5)*f.w/n-f.w/2;
          band(m,f,base,3.22,.132,'#31546a',u,4);
          for(let j=1;j<8;j++)band(m,f,base+j*.39,.048,.146,'#8fa4ae',u,4);
        }
      }
    }
    if(m&&pool){
      // Low ridged natatorium roof with transverse ribs and daylight strips.
      const roof=(x,z)=>[x,top+.18+1.7*(1-Math.pow((x-887)/26,2)),z];
      for(let i=0;i<10;i++){
        const x=861+i*5.2;
        m.quad(roof(x,2147),roof(x+5.2,2147),roof(x+5.2,2202),roof(x,2202),i===3||i===6?'#83adbf':'#c8d4d5');
        if(!far)m.quad(roof(x,2147),roof(x,2202),[x,roof(x,2202)[1]+.21,2202],[x,roof(x,2147)[1]+.21,2147],'#66838d');
      }
    }
    if(m&&heritage){
      const ridge=[[-93,3140],[-65,3133],[-63,3141],[-91,3148]];
      tier(m,ridge,-78,3140,top,1,top+1.65,.56,'#685849');
      capAt(m,ridge.map(([u,v])=>[-78+(u+78)*.56,3140+(v-3140)*.56]),top+1.65,'#786250');
    }
    if(m&&yacht){
      const pole=circle(1254,1274,.125,6);
      tier(m,pole,1254,1274,top,1,top+8,.65,'#e8e2d2');
      m.tri([1254,top+7.85,1274],[1257,top+7.3,1273.4],[1254,top+6.7,1274],'#943645');
    }
    if(!far&&(!hall||b.id===14233246)){
      const w=Math.min(front.w*.85,market?12:pool?13:10);
      const y=Math.min(top-.91,entrance+3.68);
      band(m,front,entrance-.18,y-entrance-.35,.17,'#233d46',0,w);
      for(const side of [-1,0,1])band(m,front,entrance-.22,y-entrance-.3,.21,'#c6c8bb',side*w*.27,.13);
      awning(front,y-.63,w+.3,market?1.38:.96,market?'#d9af43':accent);
      band(m,front,y-.44,1.18,.25,accent,0,w);
      if(market||pool||athletic||hall){
        for(const side of [-1,1]){
          band(m,front,entrance-.28,y+1-entrance,.32,market?'#ddae47':stone,side*(w/2+.21),.46);
          band(m,front,entrance,y+.96-entrance,.33,accent,side*(w/2+.21),.14);
        }
      }
      if(market){
        const side=kind==='wxNorth'?-1:1;
        const [u,,v]=front.at(side*(w*.5+1.1),0,.38);
        const column=circle(u,v,.65,12);
        for(const [h,h1,col] of [[0,2.35,'#26705a'],[2.35,5.15,'#e2b746'],[5.15,5.5,'#287461']])
          tier(m,column,u,v,entrance+h,1,entrance+h1,1,col);
        capAt(m,column,entrance+5.5,'#f4df92');
        if(signs)badge({at:(a,b,d)=>front.at(a+side*(w*.5+1.1),b,d)},signs,entrance+3.75,1.06,1.06,1.34,['鵝頸','MARKET','#2d7353']);
      }
      if(m)window.HKWanNine?.entrance(m,signs,lights,kind,front,entrance,top,y,w,accent);
      if(signs)badge(front,signs,y+.14,.28,w*.96,1.08,label);
      lights?.litPanel(front.at,0,y-.74,.29,w*.84,.13,'#ffdeaf');
    }
    m?.finish();
  }

  function draw(b,group,signs,fixtures,height,far){
    if(window.HKNorthPoint?.owns(b.id))return HKNorthPoint.draw(b,group,signs,fixtures,height,far);
    if(window.HKValleyRenew?.owns(b.id))return HKValleyRenew.draw(b,group,signs,fixtures,height,far);
    if(window.HKTaiHangRenew?.owns(b.id))return HKTaiHangRenew.draw(b,group,signs,fixtures,height,far);
    if(window.HKCausewayRenew?.owns(b.id))return HKCausewayRenew.draw(b,group,signs,fixtures,height,far);
    if(window.HKEastPointRenew?.owns(b.id))return HKEastPointRenew.draw(b,group,signs,fixtures,height,far);
    if(window.HKWanChaiRenew?.owns(b.id))return HKWanChaiRenew.draw(b,group,signs,fixtures,height,far);
    if(window.HKMidFive?.owns(b.id))return HKMidFive.draw(b,group,signs,fixtures,height,far);
    if(window.HKWestRidges?.owns(b.id))return HKWestRidges.draw(b,group,signs,fixtures,height,far);
    const kind=groups.get(b.id);
    if(window.HKAdmiralty?.handles(kind,b.id))return HKAdmiralty.draw(b,kind,group,signs,fixtures,height,far);
    if(window.HKCentralRenew?.handles(kind,b.id))return HKCentralRenew.draw(b,kind,group,signs,fixtures,height,far);
    if(window.HKSheungWan?.handles(kind,b.id))return HKSheungWan.draw(b,kind,group,signs,fixtures,height,far);
    if(neighbourhoodFronts[kind])return neighbourhoodBuilding(b,kind,group,signs,fixtures,height,far);
    if(kind==='epSubstation'){
      // The low buildings inside the balloon loop are not retail frontages.
      if(!group)return;
      const m=shell(b.n,group),top=b.top;
      wanShell(b,m,height,top,'#436455');
      for(const f of faces(b.p)){
        band(m,f,top-.32,.3,.035,'#eadfbc');
        if(far||f.w<1.6)continue;
        const bays=Math.floor(f.w/1.6),pitch=f.w/bays;
        for(let i=0;i<bays;i++){
          const u=pitch*(i-(bays-1)/2);
          band(m,f,top-3.24,2.08,.03,'#233f3b',u,pitch-.26);
          for(let j=0;j<9;j++)band(m,f,top-3.13+j*.22,.085,.05,'#648573',u,pitch-.32);
        }
        if(signs&&f.w>6)badge(f,signs,top-.74,.07,3.8,.64,['怡和街變電站','YEE WO STREET SUBSTATION','#294b46']);
      }
      m.finish();return;
    }
    if(kind==='epTimes')return HKTimesSquare.draw(b,group,signs,fixtures,height,far);
    if(eastSigns[kind])return eastPointBuilding(b,kind,group,signs,fixtures,height,far);
    if(kind?.startsWith('hv')||kind?.startsWith('jl'))return valleyBuilding(b,kind,group,signs,fixtures,height,far);
    if(kind?.startsWith('hang'))return taiHangBuilding(b,kind,group,signs,fixtures,height,far);
    if(kind?.startsWith('cb'))return causewayBuilding(b,kind,group,signs,fixtures,height,far);
    if(kind?.startsWith('wc'))return wanBuilding(b,kind,group,signs,fixtures,height,far);
    if(kind==='peakTower'||kind==='peakAnnex'){
      peakTower(b,group,signs,fixtures,height,far);
    }else if(kind==='peakGalleria'){
      peakGalleria(b,group,signs,fixtures,height,far);
    }else if(kind==='peakHospital'){
      historicBlock(b,'redBrick',group,signs,fixtures,height,far);
    }else if(b.id===14003840||HKCentralModels.owns(kind)){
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
    }else if(['centralOffice','admCommercial','admPodium','shunTak','ferryHall'].includes(kind)){
      commercialBlock(b,kind,group,signs,fixtures,height,far);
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
  // Keep harbour details in local streaming cells, with one double-sided
  // vertex-colour batch for all the hulls in each cell. Sea level is -0.65.
  function bayScenery(stream){
    window.HKCausewayRenew?.allot(stream);
    for(const f of sites.bayFields)(stream.bucket(f.x,f.z).sports||=[]).push(f);
    stream.bucket(1895,1761).victoriaGate=true;
    const water=(x,z,item)=>(stream.bucket(x,z).moorings||=[]).push(item);
    // Berths west of the clubhouse, clear of the cross-harbour portal.
    for(const [i,[x,z]] of [[1190,1250],[1215,1240],[1234,1227],[1257,1210],[1201,1305],[1200,1275]].entries())
      water(x,z,[x,z,4,i]);
    stream.bucket(2543,4388).reservoirDam=true;
    stream.bucket(-59,3202).gapShelter=true;
    window.HKWanNine?.prepare(stream);
    // OSM breakwater 1060180361. Keep the entrances free at both ends.
    for(let i=0;i<8;i++){
      const x=1340+(i+.5)*58.25,z=1135-(i+.5)*16.5;
      water(x,z,[x,z,-1,i]);
    }
    for(const [k,start,end] of [[0,1380,1800],[1,1400,1840],[2,1430,1880],[3,1460,1670]]){
      for(let x=start,j=0;x<=end;x+=26,j++){
        if(j%8===4)continue; // mooring fairways
        const z=1136-.283*(x-1340)+54+k*54+Math.sin(j*7+k)*11;
        water(x,z,[x+Math.sin(k+j*2)*5,z,k,j]);
      }
    }
  }
  function moorings(rows,group){
    const m=shell('銅鑼灣避風塘',group);
    for(const [x,z,k,j] of rows){
      if(k<0){
        const ring=[[x-31,z+1.6],[x+27.4,z-15],[x+31,z-1.6],[x-27.4,z+15]];
        tier(m,ring,x,z,-1,1,1.6,.97,'#868882');
        capAt(m,ring,1.6,'#b1b0a2');
        continue;
      }
      const seed=k*13+j,angle=1.1+Math.sin(seed*4.3)*.29;
      const a=Math.cos(angle),s=Math.sin(angle),size=.84+(seed%5)*.134;
      const pt=(u,v)=>[x+size*(a*u-s*v),z+size*(s*u+a*v)];
      const side=[[-6,-1.9],[2.8,-2.05],[5.5,-1.2],[7,0],[5.5,1.2],[2.8,2.05],[-6,1.9]].map(p=>pt(...p));
      const tint=['#285367','#b56c49','#354856','#3c7370'][seed%4];
      tier(m,side,x,z,-1,.73,.34,1,tint);
      tier(m,side,x,z,.34,1,.6,1,'#f2ece0');
      capAt(m,side,.6,'#d8cfb8');
      const cabin=[pt(-3.8,-1.58),pt(2.6,-1.58),pt(2.6,1.58),pt(-3.8,1.58)];
      tier(m,cabin,x,z,.6,1,1.36,.98,'#f2ecdc');
      tier(m,cabin,x,z,1.36,.98,2.3,.86,'#254654');
      tier(m,cabin,x,z,2.3,.99,2.52,.99,'#f0ecde');
      capAt(m,cabin,2.52,seed%3?'#eee9d7':tint);
      window.HKCausewayRenew?.boat(m,pt,seed,tint);
      if(!window.HKCausewayRenew&&seed%3!==1){
        const [u,v]=pt(.9,0),mast=seed%3?13.8:5.9;
        tier(m,circle(u,v,.115,4),u,v,2.47,1,mast,.65,'#f2eadb');
        m.tri([u,mast,v],[u-.87,mast-.48,v-.85],[u,mast-.7,v],tint);
      }
    }
    m.finish();
  }
  function parkSports(cell,props,signs,height){
    if(cell.victoriaGate){
      const x=1895,z=1760,y=height(x,z),f={at:(u,h,d)=>[x+.83*u+.557*d,h,z-.557*u+.83*d]};
      props.add('box',x,y+1.04,z,10,2.32,.54,'#a99e89',.591);
      if(signs)badge(f,signs,y+1.22,.28,9.4,1.52,['維多利亞公園','VICTORIA PARK','#215443']);
    }
    for(const {x,z,cos:c,sin:s,u,v,t,sport} of cell.sports||[]){
      function bar(a,b,h,w,l,d,col='#edebdd'){
        const px=x+c*a-s*b,pz=z+s*a+c*b;
        props.add('box',px,height(px,pz)+h,pz,w,l,d,col,-t);
      }
      if(sport==='tennis'){
        for(const side of [-1,1])bar(0,side*v,.53,.13,1.06,.13,'#284941');
        bar(0,0,.92,.08,.088,v*2);
        bar(0,0,.48,.05,.8,v*2,'#29494a');
      }else if(sport==='rugby'){
        for(const end of [-1,1]){
          for(const side of [-1,1])bar(end*(u-.36),side*2.8,4.1,.14,8.2,.14);
          bar(end*(u-.36),0,3,.14,.15,5.6);
        }
      }else if(sport==='soccer'){
        for(const end of [-1,1]){
          const w=u>40?3.66:2.48;
          for(const side of [-1,1])bar(end*(u-.36),side*w,1.2,.14,2.4,.14);
          bar(end*(u-.36),0,2.4,.14,.16,w*2);
        }
      }else if(sport==='basketball'){
        for(const end of [-1,1]){
          bar(end*u,0,1.75,.14,3.5,.14,'#204c51');
          bar(end*(u-.65),0,3.48,.15,1.08,1.8);
          bar(end*(u-.85),0,3.07,.45,.1,.55,'#ad563b');
        }
      }
    }
  }
  function allot(stream){
    window.HKNorthPoint?.allot(stream);
    window.HKMidFive?.allot(stream);
    window.HKWestRidges?.allot(stream);
    stream.bucket(-2300,1100).hollywoodPark=true;
    bayScenery(stream);
    racecourse(stream);
    stream.bucket(397,1291).goldenBauhinia=true;
    stream.bucket(340,2291).toyStreet=true;
    stream.bucket(1534,1743).eastPointGate=true;
    stream.bucket(679,2782).loversRock=true;
    stream.bucket(-971,1591).cenotaph=true;
    stream.bucket(-1359,1806).duddell=true;
    stream.bucket(-1065.8,1660.5).jacksonStatue=true;
    for(const pool of sites.centralPools)(stream.bucket(...pool[0]).centralPools||=[]).push(pool);
    stream.bucket(-854,1168).centralWheel=true;
    const shore=[
      ['landing',-5417.6,1780.5],['stairGate',-5355.0,1799.0],
      ['arch',-4834.9,1538.8],['transferGate',-5157.42,1619.47],
      ['cargoGate',-3645.6,767.3]
    ];
    sites.cargo.forEach(([x,z,yaw],i)=>shore.push(['berth',x,z,i,yaw]));
    for(const item of shore)(stream.bucket(item[1],item[2]).westernShore||=[]).push(item);
    for(const flight of sites.flights){
      const cell=stream.bucket(...flight.p[0]);
      (cell.islandSteps||=[]).push(flight);
    }
    for(const stop of [[-1228,2154,'堅尼地道','Kennedy Road'],[-1327,2306,'麥當勞道','MacDonnell Road'],[-1454,2507,'梅道','May Road'],[-1881,2773,'白加道','Barker Road']]){
      (stream.bucket(stop[0],stop[1]).peakStops||=[]).push(stop);
    }
    // Face the receiving road. These are wayfinding boards, not road links
    // through the country parks. The last two numbers are the facing normal.
    for(const board of [
      ['灣仔峽公園','Wan Chai Gap Park',-33.5,3191,.96,.28],
      ['金馬倫山','Mount Cameron',109,3726,.71,-.71],
      ['布力徑','Black’s Link',1917,4171,.8,.6],
      ['黃泥涌水塘公園','Reservoir Park',2536,4315,-.36,-.93],
      ['黃泥涌峽徑','Wong Nai Chung Gap Trail',2853,4209,.38,.93],
      ['金督馳馬徑','Sir Cecil’s Ride',3250.7,2849.2,.8,.6],
      ['渣甸山 · 港島徑','Jardine’s Lookout',2923,3284,-.9,-.43],
      ['摩星嶺徑','Mount Davis Path',-5393.37,2305.64,.857,-.515],
      ['沙灣坳','Sandy Bay Gap',-4212.21,2271.12,.875,.484],
      ['龍虎山郊野公園','Lung Fu Shan Country Park',-3229.4,1767.2,-.832,-.555],
      ['夏力道・往西高山','Harlech Road · High West',-2147.55,2736.22,.242,-.97],
      ['山頂公園','Victoria Peak Garden',-2698.86,2386.65,.193,.981]
    ])(stream.bucket(board[2],board[3]).trailBoards||=[]).push(board);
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
    const [kind,x,z,index]=item,base=height(x,z)+(kind==='arch' ? .61 : 0);
    const yaw=item[4]??({landing:-.62,stairGate:-2.003,arch:.28,transferGate:-1.399,cargoGate:-1.28})[kind];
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
        box(.15,y+.53,side,15.5,.041,.041,metal);
      }
      // Sea ladder and ring buoy at the outer end of the timber walk.
      for(const v of [-.34,.34])pole(-7.55,y-1,v,.077,3.44,metal);
      for(let i=0;i<9;i++)box(-7.55,y-.28*i,0,.082,.057,.73,metal);
      pole(-5.1,y+1.97,.82,.1,4.36,metal);
      box(-5.1,y+4.13,.55,.46,.22,.74,'#e8e0c8');
      const buoy=shell('西環泳棚・礁岸與救生圈',group);
      // Dry shoulder, sloping riprap and dark wet stones follow the coastline
      // in the landing's local coordinates. Keep the centre clear for the pier.
      box(8.88,y-.39,0,1.56,.68,2.03,'#918678');
      for(const side of [-1,1]){
        for(let j=0;j<17;j++){
          const v=side*(2.52+j*1.63),shore=side>0 ? .14*v : Math.max(-3.8,.25*v);
          const edge=(d,h,offset)=>at(shore+d,h,v+offset);
          const ledge=base+.74+.39*Math.sin(3.3*j+side)+j*.08;
          const top=[edge(4.5,ledge,-1.19),edge(4.6,ledge-.23,1.15),
            edge(.18,ledge-.51,1.3),edge(.13,ledge-.34,-1.15)];
          buoy.quad(...top,j%2?'#756e61':'#716f63');
          buoy.quad(top[2],top[3],edge(-2.56,-.86,-1.36),edge(-2.53,-.86,1.36),'#524f49');
          for(let row=0;row<2;row++){
            const a=j*5.27+side+row*2,r=1.09+.24*Math.cos(3*a);
            const x0=shore+(row ? -1.31 : 1.31)+Math.sin(a)*.71;
            const crest=(row ? .15 : ledge)+.36*Math.cos(a)+Math.min(j*.06,.62);
            const pt=(i,upper)=>{
              const t=i*2*Math.PI/5+a,scale=upper ? .63 : 1.3;
              return at(x0+scale*r*Math.cos(t)*1.52+(upper ? .61 : -.71),
                upper ? crest+.41*Math.cos(t)+.19*Math.sin(2*t) : -1.2,v+scale*r*Math.sin(t));
            };
            for(let i=0;i<5;i++){
              buoy.quad(pt(i,false),pt(i+1,false),pt(i+1,true),pt(i,true),row?'#494b48':'#605d55');
              buoy.tri(pt(i,true),pt(i+1,true),at(x0+.67,crest+.3,v),row?'#68685f':j%2?'#938774':'#88857b');
            }
          }
        }
      }
      const ring=(i,r,d)=>at(-4.25+r*Math.cos(i*Math.PI/10),y+.88+r*Math.sin(i*Math.PI/10),d);
      for(let i=0;i<20;i++){
        const paint=i%5===0?'#fff0c7':'#ea5f22';
        for(const d of [.88,1])buoy.quad(ring(i,.25,d),ring(i+1,.25,d),ring(i+1,.43,d),ring(i,.43,d),paint);
        for(const r of [.25,.43])buoy.quad(ring(i,r,.88),ring(i+1,r,.88),ring(i+1,r,1),ring(i,r,1),paint);
      }
      buoy.finish();
    }else if(kind==='arch'){
      const stone='#bfaf97',trim='#e3d6b9',rise=1.65;
      box(.72,base-.6,0,7.43,1.23,3.7,'#968f80');
      for(const side of [-1,1]){
        for(let j=1;j<=3;j++)box(0,base-.41-j*.17,side*(1.68+.32*j),3.44,.88,.34,'#b6ab95');
      }
      for(let i=-4;i<=4;i++)box(.72+i*.81,base+.04,0,.79,.05,3.54,'#c1b7a1');
      for(const u of [-1.44,1.44]){
        box(u,base+.13,0,.72,.26,.81,trim);box(u,base+rise/2,0,.49,rise,.56,stone);
        box(u,base+rise,0,.68,.19,.7,trim);
        for(const h of [.49,.84,1.19])box(u,base+h,0,.507,.046,.578,trim);
      }
      const mesh=shell('東華痘局拱門',group);
      const arc=(i,r,v)=>at(Math.cos(i*Math.PI/18)*r,base+rise+Math.sin(i*Math.PI/18)*r,v);
      for(let i=0;i<18;i++){
        for(const v of [-.29,.29])mesh.quad(arc(i,1.19,v),arc(i+1,1.19,v),arc(i+1,1.71,v),arc(i,1.71,v),i%3?stone:trim);
        for(const r of [1.19,1.71])mesh.quad(arc(i,r,-.29),arc(i+1,r,-.29),arc(i+1,r,.29),arc(i,r,.29),stone);
      }
      mesh.finish();box(2.65,base+.53,.22,1.45,1.06,.57,stone);
      box(2.65,base+1.06,.22,1.55,.1,.68,trim);
      for(const side of [-1,1])badge({at:(u,y,v)=>at(2.65+side*u,y,.22+side*v)},signs,base+.56,.3,1.14,.56,['東華痘局奠基石','1901','#827565']);
      for(const side of [-1,1])badge({at:(u,y,v)=>at(side*u,y,side*v)},signs,base+3.11,.32,1.77,.40,['東華痘局','TUNG WAH','#7e715f']);
    }else if(kind==='berth'){
      const paint=['#984f43','#586f72','#ae9470','#6e8170'];
      for(let j=0;j<3;j++){
        const u=(j-1)*8,v=0;
        const [cx,,cz]=at(u,0,v),ground=height(cx,cz);
        const count=(index+j)%3===0?2:1;
        for(let level=0;level<count;level++){
          const y=ground+1.29+2.58*level;
          box(u,y,v,6.06,2.58,2.44,paint[(index+j+level)%4]);
          for(const end of [-1,1]){
            box(u,y+end*1.195,v,6.09,.122,2.51,'#535d5a');
            for(const side of [-.53,.53])box(u+end*3.05,y,v+side,.06,2.26,.074,'#b9bdb4');
          }
        }
      }
      for(const u of [-8,8])pole(u,base+.35,-5,.52,.7,'#736c5a');
    }else{
      const stair=kind==='stairGate',cargo=kind==='cargoGate',span=stair?2.25:cargo?6.6:7.65,h=stair?2.65:3.85;
      const col=stair?'#24644f':cargo?'#315967':'#367571',edge='#eae3c7',beam=stair?.63:.85;
      for(const side of [-1,1]){
        const u=side*span/2,[px,,pz]=at(u,0,0),foot=height(px,pz)-.21;
        box(u,(foot+base+h)*.5,0,stair?.15:.29,base+h-foot,stair?.16:.32,col);
        box(u,foot+.43,0,stair?.24:.51,.86,stair?.24:.51,'#959285');
        if(!stair){
          for(let j=0;j<3;j++)box(u,foot+.98+j*.28,0,.32,.12,.36,'#f3bb41');
          box(u,base+h+beam*.6,0,.23,.21,.23,'#e68e32');
        }
      }
      box(0,base+h,0,span+.29,beam,.22,col);
      box(0,base+h+beam*.5,0,span+.53,.095,.58,edge);
      const title=stair?['西環鐘聲泳棚','SAI WAN SWIMMING SHED']:cargo?['西區公眾貨物裝卸區','WESTERN DISTRICT PUBLIC CARGO WORKING AREA']:['港島西廢物轉運站','ISLAND WEST TRANSFER STATION'];
      for(const side of [-1,1])badge({at:(u,y,v)=>at(side*u,y,side*v)},signs,base+h,.124,span-.08,beam-.07,[...title,col]);
      if(stair){
        for(const side of [-1,1]){
          box(1.47*side,base+1.03,0,.56,1.77,.06,col);
          for(let j=0;j<4;j++)box(side*(1.22+.156*j),base+1.04,0,.04,1.8,.09,'#86a488');
        }
      }else{
        box(0,base+.96,0,span,.18,.18,'#eee9df');
        for(let i=-3;i<=3;i++)box(i*span/7,base+.96,0,span/14,.19,.2,'#be4331');
        for(const a of [-1,1]){
          const u=(span/2+1.58)*a,[px,,pz]=at(u,0,0),g=height(px,pz);
          box(u,g+.36,0,2.88,1.32,.21,'#a8a598');
          for(let j=-4;j<=4;j++)box(u+.32*j,g+1.63,0,.071,1.31,.09,col);
          box(u,g+2.31,0,2.94,.11,.12,col);
        }
      }
    }
  }
  function courts(cell,props,signs,height,group){
    if(cell.quarryTennis)HKNorthPoint.quarryPark(props,signs);
    if(cell.healthyPlayground)HKNorthPoint.playground(props,signs,height);
    if(cell.siuWalk)HKNorthPoint.siuWalk(cell.siuWalk,props);
    if(cell.eastRidgeSites)HKNorthPoint.ridgeDetails(cell.eastRidgeSites,props,signs,height,group);
    if(cell.siuStadium)HKNorthPoint.siuStadium(group,props,signs);
    if(cell.chaiLake)HKNorthPoint.chaiPark(group,props,false);
    if(cell.chaiCourts)HKNorthPoint.chaiPark(group,props,true);
    if(cell.redoubt)HKNorthPoint.redoubt(group);
    if(cell.armour||cell.bayBeacons)HKNorthPoint.shelterDetails(cell,props);
    if(cell.boardwalk)HKNorthPoint.boardwalk(cell.boardwalk,props);
    if(cell.midFive)HKMidFive.scenery(cell,signs,height,group);
    if(cell.ridgeSites)HKWestRidges.scenery(cell,props,signs,height,group);
    if(cell.hollywoodPark)HKSheungWan.park(group,signs,height);
    if(cell.raceRail||cell.floodlamps||cell.lookout)valleyFixtures(cell,props,height,group);
    if(cell.wanNine)HKWanNine.scenery(cell,props,signs,height,group);
    if(cell.gapShelter){
      // Octagonal park pavilion. The columns have independent foot levels.
      const x=-59,z=3202,y=height(x,z)+3.2,roof=circle(x,z,3.6,8),m=shell('灣仔峽公園',group);
      for(const [u,v] of circle(x,z,2.7,8)){
        const floor=height(u,v);
        props.add('pole',u,(floor+y)/2,v,.114,Math.max(.2,y-floor+.35),.114,'#695746');
      }
      tier(m,roof,x,z,y-.12,1,y+.15,1,'#dfcfab');
      tier(m,roof,x,z,y+.15,1,y+1.55,.07,'#435d50');
      capAt(m,roof,y-.12,'#906d4b');m.finish();
    }
    if(cell.reservoirDam){
      // Follow the curved west bank, sampling the crest at both ends so
      // the railing never bridges the ravine above the public approach.
      const bank=sites.reservoir,m=shell('黃泥涌水塘堤壩',group);
      const arc=[bank[3],bank[2],bank[0],...bank.slice(-3).reverse(),bank.at(-6)];
      for(let i=1;i<arc.length;i++){
        const [x,z]=arc[i-1],[u,v]=arc[i],dx=u-x,dz=v-z,L=Math.hypot(dx,dz),n=Math.ceil(L/4);
        const at=(t,h,d)=>[x+t*dx+d*dz/L,height(x+t*dx,z+t*dz)+h,z+t*dz-d*dx/L];
        for(let j=0;j<n;j++){
          const a=j/n,c=(j+1)/n;
          m.quad(at(a,-1,0),at(a,.37,0),at(c,.37,0),at(c,-1,0),'#9d9986');
          m.quad(at(a,.37,0),at(a,.37,-2),at(c,.37,-2),at(c,.37,0),'#d4c7a8');
          props.add('pole',...at(a,.88,0),.073,1.1,.073,'#546058');
          for(const h of [.85,1.35])m.quad(at(a,h,0),at(c,h,0),at(c,h+.076,0),at(a,h+.076,0),'#475650');
        }
      }
      m.finish();
    }
    if(cell.moorings)moorings(cell.moorings,group);
    if(cell.parkScenes)window.HKCausewayRenew.scenery(cell,group,signs,height);
    if(cell.sports||cell.victoriaGate)parkSports(cell,props,signs,height);
    if(cell.duddell)HKCentralModels.steps(props,group,height);
    if(cell.centralPools||cell.cenotaph||cell.jacksonStatue)HKCentralModels.square(cell,props,signs,height,group);
    if(cell.goldenBauhinia)HKWanChaiRenew.square(signs,height,group,props);
    if(cell.toyStreet)HKWanChaiRenew.market(signs,height,group);
    if(cell.eastPointGate){
      window.HKEastPointRenew?.street(signs,height,group);
      // Keep the centreline clear and set the street plate behind the tramway.
      const x=1534,z=1743,y=height(x,z),face={at:(u,h,d)=>[x+.94*u+.342*d,h,z-.342*u+.94*d]};
      for(const u of [-5,-3,-1,1,3,5]){
        const [a,,c]=face.at(u,0,0),h=height(a,c);
        props.add('pole',a,h+.44,c,.084,.88,.084,'#48555c');
        props.add('pole',a,h+.81,c,.089,.08,.089,'#e7d598');
      }
      props.add('pole',x,y+1.55,z,.065,3.1,.065,'#46525c');
      props.add('box',x,y+2.78,z,2.52,.69,.08,'#314c63',.349);
      if(signs)badge(face,signs,y+2.78,.054,2.46,.61,['東角道','EAST POINT ROAD','#264459']);
    }
    if(cell.loversRock){
      const x=679,z=2782,y=height(x,z),m=shell('姻緣石',group);
      tier(m,circle(x,z,2.8,7),x,z,y-2,1,y+4,.43,'#826755');
      tier(m,circle(x,z,1.3,7),x,z,y+4,1,y+8,.58,'#a77555');
      capAt(m,circle(x,z,.76,7),y+8,'#97684e');
      m.finish();
    }
    if(cell.centralWheel)HKCentralModels.wheel(props,group,height);
    for(const item of cell.westernShore||[])waterfront(item,props,signs,height,group);
    for(const [zh,en,x,z,nx,nz] of cell.trailBoards||[]){
      const y=height(x,z),yaw=Math.atan2(nx,nz);
      const board={at:(u,h,d)=>[x+nz*u+nx*d,h,z-nx*u+nz*d]};
      for(const u of [-1.36,1.36])props.add('box',...board.at(u,y+.92,0),.14,2.5,.17,'#654d39',yaw);
      props.add('box',x,y+1.66,z,2.66,.88,.13,'#463c2d',yaw);
      props.add('box',x,y+2.2,z,3.12,.13,.46,'#68533c',yaw);
      if(signs)badge(board,signs,y+1.66,.08,2.57,.79,[zh,en,'#30594b']);
    }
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
      // On a grade, a level island would float above traffic at the lower end.
      const sections=x>5100&&Math.abs(height(...a)-height(...b))>.36?Math.ceil(len/1.6):1;
      for(let i=0;i<sections;i++){
        const u=(i+.5)/sections-.5,px=x+dx*u,pz=z+dz*u;
        props.add('box',px,height(px,pz)+.11,pz,len/sections,.22,.85,'#b9b3a4',angle);
      }
      const wide=platform.terminus;
      const rx=x+dx*.26,rz=z+dz*.26,ry=height(rx,rz);
      props.add('pole',rx,ry+1.6,rz,.09,3.2,.09,'#496653');
      props.add('box',rx,ry+2.66,rz,.54,.76,.11,'#426748',angle);
      if(wide){
        props.add('box',x,y+1.18,z,2.45,2.35,1.02,'#517763',angle);
        props.add('box',x,y+1.65,z,2.52,.69,1.07,'#95aa9e',angle);
        props.add('box',x,y+2.42,z,3.05,.17,1.4,'#eee3cb',angle);
        const at=(u,h,d)=>[x+dx/len*u-dz/len*d,h,z+dz/len*u+dx/len*d];
        if(platform.terminus==='SKT'){
          const pad=height(6200,2017);
          // Seats and a low, planted centre inside the balloon loop.
          props.add('box',6200,pad+.21,2017,8,.48,4.8,'#a5947b');
          props.add('box',6200,pad+.55,2017,7.55,.42,4.36,'#427053');
          for(const side of [-1,1]){
            props.add('box',6200,pad+.56,2017+side*2.66,5.6,.14,.57,'#906244');
            for(const offset of [-2,2])props.add('box',6200+offset,pad+.28,2017+side*2.66,.23,.52,.43,'#776b60');
          }
        }
        if(platform.terminus==='HVT'||platform.terminus==='NPT'||platform.terminus==='SKT'){
          const wide=Math.min(8.6,len-.48);
          if(wide>3.6){
            props.add('box',x,y+2.61,z,wide,.16,1.38,'#356454',angle);
            props.add('box',x,y+2.73,z,wide,.085,1.41,'#e3dbb8',angle);
            for(const sign of [-1,1]){
              props.add('pole',...at(sign*(wide*.5-.36),y+1.38,0),.085,2.43,.085,'#446054');
              props.litPanel(at,sign*wide*.34,y+2.55,.71,wide*.21,.072,'#fff1bd');
            }
          }
          badge({at:(u,v,d)=>at(-u,v,-d)},signs,y+2.1,.55,2.38,.43,platform.terminus==='SKT'?['筲箕灣總站','SHAU KEI WAN','#355c46']:platform.terminus==='NPT'?['北角總站','NORTH POINT','#355c46']:['跑馬地總站','HAPPY VALLEY','#355c46']);
        }
        badge({at},signs,y+2.1,.55,2.38,.43,platform.terminus==='SKT'?['筲箕灣總站','SHAU KEI WAN','#355c46']:platform.terminus==='NPT'?['北角總站','NORTH POINT','#355c46']:platform.terminus==='HVT'?['跑馬地總站','HAPPY VALLEY','#355c46']:platform.terminus==='CBT'?['銅鑼灣總站','CAUSEWAY BAY','#355c46']:platform.terminus==='WMT'?['上環（西港城）','WESTERN MARKET','#355c46']:['石塘咀電車總站','SHEK TONG TSUI','#355c46']);
      }
    }
    for(const p of cell.kennedyCourts||[]){
      // Keep a single bank of lights at each corner of a marked court.
      if(p[0][0]>700)continue; // Track infield must remain clear.
      const poles=p[0][0]>0?p.filter((_,i)=>i%Math.ceil(p.length/4)===0):p;
      for(const [x,z] of poles){
        const y=height(x,z);props.add('pole',x,y+3.6,z,.12,7.2,.12,'#778582');
        props.add('box',x,y+7.15,z,.87,.29,.48,'#c7c5b4');
      }
      if(p===sites.pitches.find(site=>site.p[0][0]<-4700)?.p){
        const f=faces(p).sort((a,b)=>b.w-a.w)[0];
        badge(f,signs,height(...p[0])+2.0,.25,5.4,.87,['堅尼地城臨時遊樂場','KENNEDY TOWN TEMPORARY RECREATION GROUND','#537d6d']);
      }
    }
  }
  return {shopWindow,replaces,allot,courts,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,props,height,false);},
    lights(b,props,height){if(replaces(b))draw(b,null,null,props,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,null,height,true);return true;}};
})();
