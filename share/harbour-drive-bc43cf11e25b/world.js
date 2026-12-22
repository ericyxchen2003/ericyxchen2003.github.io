/* All dimensions are in metres. Local +X is east and +Z is south. */
window.HKWorld = (() => {
  "use strict";
  const T = THREE, TAU = 2 * Math.PI;
  const lerp = (a,b,t) => a + (b-a)*t;
  const limit = (n,a,b) => Math.max(a,Math.min(b,n));
  function rng(seed) {
    let state = seed >>> 0;
    return () => { state=(Math.imul(1664525,state)+1013904223)>>>0; return state/4294967296; };
  }
  function terrainSampler(g) {
    return (x,z) => {
      const u=limit((x-g.x)/g.step,0,g.nx-1), v=limit((z-g.z)/g.step,0,g.nz-1);
      const i=Math.min(Math.floor(u),g.nx-2), j=Math.min(Math.floor(v),g.nz-2), k=j*g.nx+i;
      return lerp(lerp(g.values[k],g.values[k+1],u-i),lerp(g.values[k+g.nx],g.values[k+g.nx+1],u-i),v-j);
    };
  }
  // Two slip roads can share a single graph vertex at the end of a wider
  // carriageway. Carry its outside shoulders into the fork, then taper them
  // back to the surveyed widths. Hand-fitted junctions already have edges.
  function flareForks(decks){
    const nodes=new Map();
    for(const d of decks){
      if(d.l<=0||d.p.length<2)continue;
      for(const dir of [1,-1]){
        const p=dir===1?d.p[0]:d.p.at(-1),q=dir===1?d.p[1]:d.p.at(-2);
        const key=p[0]+','+p[1]+','+d.l;
        if(!nodes.has(key))nodes.set(key,[]);
        nodes.get(key).push({d,p,dir,angle:Math.atan2(q[1]-p[1],q[0]-p[0])});
      }
    }
    for(const rows of nodes.values()){
      if(rows.length!==3||rows.some(({d})=>d.original.edges||d.forkFootprint||d.portal))continue;
      const [stem,a,b]=rows.sort((a,b)=>b.d.w-a.d.w);
      if(stem.d.w<=a.d.w+.5||stem.d.w>a.d.w+b.d.w+.5)continue;
      if([a,b].some(r=>Math.abs(r.p[2]-stem.p[2])>.35||Math.cos(r.angle-stem.angle)>-.8))continue;
      const spread=Math.sin(b.angle-a.angle);
      if(Math.abs(spread)<.05||Math.abs(spread)>.66)continue;
      for(const r of [a,b]){
        const {d,p,dir}=r,side=Number((r===a?-1:1)*dir*spread>0);
        const normal=d.w*.5+.43,delta=(stem.d.w-d.w)*.5;
        d.edges??=d.p.map(()=>[normal,normal]);
        for(let i=0;i<d.p.length;i++){
          const q=d.p[i],t=limit(1-Math.hypot(q[0]-p[0],q[1]-p[1])/Math.min(20,delta/Math.abs(spread)*1.6),0,1);
          d.edges[i][side]=Math.max(d.edges[i][side],normal+delta*t);
        }
      }
    }
  }
  function groundSampler(grid){
    const elevation=terrainSampler(grid);
    const original=(x,z)=>Math.max(1.5,elevation(x,z));
    const patch=grid.relief;
    if(!patch)return original;
    function readPatch(p,fallback){
      const {nx,nz,step}=p, values=new Float32Array(nx*nz);
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)values[j*nx+i]=original(p.x+i*step,p.z+j*step);
      for(const [j,i,encoded] of p.rows){
        const bytes=atob(encoded);
        for(let k=0;k<bytes.length;k+=2){
          const cm=(bytes.charCodeAt(k)|bytes.charCodeAt(k+1)<<8)<<16>>16;
          values[j*nx+i+k/2]+=cm*.01;
        }
      }
      return (x,z)=>{
        const u=(x-p.x)/step,v=(z-p.z)/step;
        if(u<0||v<0||u>nx-1||v>nz-1)return fallback(x,z);
        const i=Math.min(nx-2,Math.floor(u)),j=Math.min(nz-2,Math.floor(v)),k=j*nx+i,a=u-i,b=v-j;
        if(a+b<=1)return values[k]*(1-a-b)+values[k+1]*a+values[k+nx]*b;
        return values[k+nx+1]*(a+b-1)+values[k+1]*(1-b)+values[k+nx]*(1-a);
      };
    }
    const sampleMain=readPatch(patch,original),main=patch.inset?
      ((x,z)=>sampleMain(limit(x,patch.x,patch.x+(patch.nx-1)*patch.step),limit(z,patch.z,patch.z+(patch.nz-1)*patch.step))):sampleMain;
    const southern=patch.inset?readPatch(patch.inset,main):main;
    const north=grid.north;
    let natural=southern;
    if(north){
      const data=atob(north.cm),v=new Int16Array(north.nx*north.nz);
      for(let i=0;i<v.length;i++)v[i]=data.charCodeAt(i*2)|(data.charCodeAt(i*2+1)<<8);
      for(const [start,encoded] of window.HKHoManTin?.terrain||[]){
        const row=atob(encoded);
        for(let k=0;k<row.length;k++)v[start+k]+=(row.charCodeAt(k)<<24)>>24;
      }
      function triangle(values,nx,nz,u,w){
        u=limit(u,0,nx-1);w=limit(w,0,nz-1);
        const i=Math.min(nx-2,Math.floor(u)),j=Math.min(nz-2,Math.floor(w)),a=u-i,b=w-j,k=j*nx+i;
        if(a+b<=1)return values[k]*(1-a-b)+values[k+1]*a+values[k+nx]*b;
        return values[k+nx+1]*(a+b-1)+values[k+1]*(1-b)+values[k+nx]*(1-a);
      }
      const coarse=(x,z)=>triangle(v,north.nx,north.nz,(x-north.x)/north.step,(z-north.z)/north.step)*.01;
      // One metre divides both the 2 m southern and the 5 m northern mesh.
      // Identical edge vertices keep the wheels and terrain watertight.
      const strip=grid.join={x:north.x,z:patch.z-10,step:1,nx:(north.nx-1)*north.step+1,nz:11};
      const transition=new Float32Array(strip.nx*strip.nz);
      for(let i=0;i<strip.nx;i++){
        const x=strip.x+i,correction=southern(x,patch.z)-coarse(x,patch.z);
        for(let j=0;j<strip.nz;j++){
          const t=j/(strip.nz-1);
          transition[j*strip.nx+i]=coarse(x,strip.z+j)+t*t*(3-2*t)*correction;
        }
      }
      const baseGrid=(x,z)=>z>=patch.z?southern(x,z):z<=strip.z?coarse(x,z):triangle(transition,strip.nx,strip.nz,x-strip.x,z-strip.z);
      // Survey sheets overlap. Index them once, keeping later surveys first
      // and applying their exact edge rules before interpolating a height.
      const surveyRows=new Map(),cellSize=256;
      for(const p of [grid.west,grid.coast,grid.shamShuiPo,grid.kaiTak,grid.hungHom,grid.toKwaWan,grid.kowloonTong,grid.kowloonCity,grid.shekKipMei,grid.caldecottBank,grid.cheungShaWan,grid.laiChiKok,grid.stonecutters,grid.lokFu,grid.wongTaiSin,grid.diamondHill,grid.tszWanShan,grid.ngauChiWan,grid.kowloonBay,grid.jordanValley,grid.ngauTauKok,grid.kwunTong,grid.sauMauPing,grid.lamTin,grid.yauTong,grid.fourShun,grid.kennedyTown,grid.sanPoKongGrade].filter(Boolean)){
        // At clipped island roads a wheel or bridge abutment can extend beyond the survey.
        const halo=p===grid.kennedyTown?12:p===grid.kowloonTong?18:p===grid.lokFu?10:p===grid.wongTaiSin?5:0;
        const southHalo=p===grid.kennedyTown?halo:0;
        const westHalo=p===grid.cheungShaWan?20:p===grid.lokFu||p===grid.wongTaiSin?0:halo;
        const bytes=atob(p.cm), values=p.unsigned?new Uint16Array(p.nx*p.nz):new Int16Array(p.nx*p.nz);
        for(let i=0;i<values.length;i++)values[i]=bytes.charCodeAt(i*2)|(bytes.charCodeAt(i*2+1)<<8);
        if(p===grid.kennedyTown){p.fitSmithfield?.(values);p.fitCentral?.(values);p.fitSummits?.(values);p.fitPavilions?.(values);p.fitSaiWanHo?.(values);}
        if(p===grid.shekKipMei)p.fitPlots?.(values);
        if(p===grid.hungHom)p.fitApproaches?.(values);
        if(p===grid.kowloonTong)window.HKShekKipMeiParks?.levelCourts?.(p,values);
        const westOfNorth=p===grid.west||p===grid.coast;
        const left=p.x-westHalo,right=westOfNorth?north.x:p.x+(p.nx-1)*p.step+halo;
        const top=p.z-halo,bottom=p.z+(p.nz-1)*p.step+southHalo;
        const survey={p,values,left,right,top,bottom,westOfNorth};
        for(let j=Math.floor(top/cellSize);j<=Math.floor(bottom/cellSize);j++){
          if(!surveyRows.has(j))surveyRows.set(j,new Map());
          const row=surveyRows.get(j);
          for(let i=Math.floor(left/cellSize);i<=Math.floor(right/cellSize);i++){
            if(!row.has(i))row.set(i,[]);
            row.get(i).unshift(survey);
          }
        }
      }
      let lastI,lastJ,localSurveys;
      natural=(x,z)=>{
        const i=Math.floor(x/cellSize),j=Math.floor(z/cellSize);
        if(i!==lastI||j!==lastJ){
          lastI=i;lastJ=j;localSurveys=surveyRows.get(j)?.get(i);
        }
        if(localSurveys)for(const s of localSurveys){
          if(x<s.left||x>s.right||z<s.top||z>s.bottom||s.westOfNorth&&x===s.right)continue;
          const p=s.p;
          if(p===grid.kennedyTown&&z<(x>=6300?1000:x>2190?40:x>1900?420:x>40?1000:420))continue;
          if(p===grid.shamShuiPo&&x>=-850&&z>=-4120||p===grid.wongTaiSin&&x<2750&&z> -5270)continue;
          const y=triangle(s.values,p.nx,p.nz,(x-p.x)/p.step,(z-p.z)/p.step)*.01;
          if(p===grid.kennedyTown&&x>2383&&x<2405&&z>4274&&z<4336)return p.gapCutting?.(x,z,y)??y;
          if(p===grid.kennedyTown&&x>1655&&x<1676&&z>3632&&z<3647)return p.valleyApproach?.(x,z,y)??y;
          if(p===grid.kennedyTown&&x>2045&&x<2081&&z>1920&&z<1947)return p.taiHangFork?.(x,z,y)??y;
          if(p===grid.kennedyTown&&x>1933&&x<2019&&z>995&&z<1072)return p.hingFatApproach?.(x,z,y)??y;
          return p===grid.kennedyTown&&x>-1855&&x< -1828&&z>3224&&z<3276?p.kellettLanding?.(x,z,y)??y:y;
        }
        return baseGrid(x,z);
      };
      const station=window.HKHungHom?.stationTerrain;
      if(station){
        const prior=natural,bytes=atob(station.cm),values=new Int16Array(station.nx*station.nz);
        for(let i=0;i<values.length;i++)values[i]=bytes.charCodeAt(i*2)|(bytes.charCodeAt(i*2+1)<<8);
        const {x:x0,z:z0,nx,nz,step}=station,x1=x0+(nx-1)*step,z1=z0+(nz-1)*step;
        natural=(x,z)=>{
          const y=prior(x,z);
          if(x<x0||x>x1||z<z0||z>z1)return y;
          return Math.min(y,triangle(values,nx,nz,(x-x0)/step,(z-z0)/step)*.01);
        };
      }
    }
    if(window.HKGreenIsland){
      const mainland=natural;
      natural=(x,z)=>{
        const island=HKGreenIsland.heightAt(x,z);
        return island===undefined?mainland(x,z):Math.max(-.65,island);
      };
    }
    if(window.HKSSPSixModels)natural=HKSSPSixModels.terraces(natural);
    const parkGround=window.HKDetails?.parkTerrain(natural) || natural;
    const base=window.HKFrontages?.arcadeTerrain(parkGround) || parkGround;
    const tunnel=window.HKUnderpass?.create(grid.salisbury,base);
    const ground=tunnel?.ground || base;
    ground.underpass=tunnel;
    const northern=new Set(window.HKNorth?.decks||[]);
    const decks=patch.decks.map(d=>{
      const margin=d.portal?Math.max(d.w,...d.portal.map(p=>p[7]+.5)):Math.max(d.w,d.liningHalfWidth||0);
      return {...d,original:d,bounds:[
        Math.min(...d.p.map(q=>q[0]))-margin,Math.min(...d.p.map(q=>q[1]))-margin,
        Math.max(...d.p.map(q=>q[0]))+margin,Math.max(...d.p.map(q=>q[1]))+margin]};
    });
    flareForks(decks);
    // 40 m survey cells, well inside ±32768 per axis. One lookup for
    // overhead clearance, even where several road layers overlap.
    const cellId=(i,j)=>i*65536+j;
    const nearby=(x,z)=>localDecks.get(cellId(Math.floor(x/40),Math.floor(z/40)));
    const byId=new Map(decks.map(d=>[d.id,[d]])),localDecks=new Map();
    for(const d of decks)for(let i=Math.floor(d.bounds[0]/40);i<=Math.floor(d.bounds[2]/40);i++)
      for(let j=Math.floor(d.bounds[1]/40);j<=Math.floor(d.bounds[3]/40);j++){
        const k=cellId(i,j),row=localDecks.get(k);if(row)row.push(d);else localDecks.set(k,[d]);
      }
      // Rendering uses the same station and signed normal as the clearance test.
      ground.deckEdge=(x,z,id,sign,outer)=>{
        const d=byId.get(id)?.[0];if(!d?.edges)return outer;
        let best=Infinity,width=outer;
        for(let i=1;i<d.p.length;i++){
          const a=d.p[i-1],b=d.p[i],dx=b[0]-a[0],dz=b[1]-a[1];
          const t=limit(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
          const dist=(x-a[0]-t*dx)**2+(z-a[1]-t*dz)**2;
          if(dist<best){best=dist;const k=Number(sign>0);width=lerp(d.edges[i-1][k],d.edges[i][k],t);}
        }
        return width;
      };
    function deckHeight(x,z,layer,roadId,insideOnly=false,applySeam=true,candidates=roadId!=null?byId.get(roadId):nearby(x,z)){
      let nearest=Infinity,result;
      if(!candidates)return;
      for(const d of candidates){
        if(d.l!==layer||(roadId!=null&&d.id!==roadId))continue;
        if(x<d.bounds[0]||z<d.bounds[1]||x>d.bounds[2]||z>d.bounds[3])continue;
        if(insideOnly&&d.flushFromZ!==undefined&&z>=d.flushFromZ)continue;
        if(insideOnly&&d.forkFootprint&&!inside([x,z],d.forkFootprint))continue;
        for(let i=1;i<d.p.length;i++){
          const a=d.p[i-1],b=d.p[i],dx=b[0]-a[0],dz=b[1]-a[1];
          const along=((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1);
          if(insideOnly&&!d.forkFootprint&&((i===1&&along<0)||(i===d.p.length-1&&along>1)))continue;
          const t=limit(along,0,1);
          const gap=(x-a[0]-t*dx)**2+(z-a[1]-t*dz)**2;
          const side=Number(dx*(z-a[1])-dz*(x-a[0])>0);
          const edge=d.portal?lerp(d.portal[i-1][7],d.portal[i][7],t):d.edges&&insideOnly?lerp(d.edges[i-1][side],d.edges[i][side],t):d.w*.5+.43;
          if(gap<nearest&&(!insideOnly||d.forkFootprint||gap<=edge**2)){
            nearest=gap;result=lerp(a[2],b[2],t);
            if(d.portal){
              const crossfall=1-lerp(d.portal[i-1][5],d.portal[i][5],t);
              result+=crossfall*(ground(x,z)-ground(a[0]+dx*t,a[1]+dz*t));
            }else if(d.bank&&northern.has(d.original)){
              const px=a[0]+t*dx,pz=a[1]+t*dz;
              let total=0,shift=0;
              for(let idx=0;idx<2;idx++){
                const bank=idx===0?d.p[0]:d.p.at(-1);
                if(!d.bank[idx])continue;
                const dist=Math.hypot(px-bank[0],pz-bank[1]),other=idx===0?d.p.at(-1):d.p[0];
                const span=Math.hypot(bank[0]-other[0],bank[1]-other[1]);
                const far=Math.min(1,Math.hypot(px-other[0],pz-other[1])/Math.max(.001,Math.min(24,span)));
                const w=Math.max(0,1-dist/24)**2*far;
                total+=w;shift+=w*(ground(x-px+bank[0],z-pz+bank[1])-bank[2]);
              }
              result+=shift/Math.max(1,total);
            }else if(d.bank){
              const px=a[0]+t*dx,pz=a[1]+t*dz,end=d.p.at(-1);
              const startGap=d.bank[0]?Math.hypot(px-d.p[0][0],pz-d.p[0][1]):Infinity;
              const endGap=d.bank[1]?Math.hypot(px-end[0],pz-end[1]):Infinity,from=Math.min(startGap,endGap);
              if(from<28){
                const bank=startGap<endGap?d.p[0]:end,u=from/28;
                result+=(ground(x-px+bank[0],z-pz+bank[1])-bank[2])*(1-u*u*(3-2*u));
              }
            }
            if(d.tangents){
              const g=d.tangents[i-1],h=d.tangents[i];
              result+=lerp(g[0],h[0],t)*(x-a[0]-t*dx)+lerp(g[1],h[1],t)*(z-a[1]-t*dz);
            }
            if(d.landings){
              for(const [ox,oz,y,gx,gz,inner,outer,worldSpace] of d.landings){
                const dist=worldSpace?Math.hypot(x-ox,z-oz):Math.hypot(a[0]+t*dx-ox,a[1]+t*dz-oz);
                if(dist>=outer)continue;
                const w=limit((outer-dist)/(outer-inner),0,1);
                result=lerp(result,y+gx*(x-ox)+gz*(z-oz),w*w*(3-2*w));
              }
            }
            if(d.finalTies){
              const px=a[0]+t*dx,pz=a[1]+t*dz;
              let closest=null,dist=Infinity;
              for(const tie of d.finalTies){
                const gap=Math.hypot(px-tie[0],pz-tie[1]);
                if(gap<dist){dist=gap;closest=tie;}
              }
              const [ox,oz,y,gx,gz,bank,inner,transition=20]=closest;
              const blend=limit(1-Math.max(0,dist-inner)/transition,0,1);
              if(blend>0)result=lerp(result,bank?ground(x,z):y+gx*(x-ox)+gz*(z-oz),blend*blend*(3-2*blend));
            }
            if(d.forkPlane){
              const [ox,oz,y,gx,gz]=d.forkPlane;
              const bank=d.forkBank, distance=bank?Math.hypot(x-bank[0],z-bank[1]):0;
              const blend=limit((10-distance)/5,0,1);
              result=lerp(result,y+gx*(x-ox)+gz*(z-oz),blend*blend*(3-2*blend));
            }
            if(applySeam&&d.westJoin&&Math.abs(x-d.westJoin.x)<d.westJoin.blend){
              const tie=d.westJoin,sz=z-(x-tie.x)*tie.dzDx;
              const y=tie.oldLayer?deckHeight(tie.x,sz,tie.oldLayer,tie.oldId):ground(tie.x,sz);
              const east=deckHeight(tie.x,sz,layer,d.id,false,false);
              if(y!==undefined&&east!==undefined){
                const u=Math.min(1,Math.abs(x-tie.x)/tie.blend);
                result+=(y-east)*(1-u*u*(3-2*u));
              }
            }
            if(d.join&&Math.abs(z-d.join.z)<8){
              const tie=d.join,sx=x-(z-tie.z)*tie.dxDz;
              const y=tie.oldLayer?deckHeight(sx,tie.z,tie.oldLayer,tie.oldId):ground(sx,tie.z);
              if(y!==undefined){
                const blend=Math.min(1,Math.abs(z-tie.z)/8);
                result=lerp(y,result,blend*blend*(3-2*blend));
              }
            }
            if(d.gradeAxis){
              const [ax,az,bx,bz,lo,hi,ease]=d.gradeAxis,dx=bx-ax,dz=bz-az;
              const u=limit(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
              result=lerp(lo,hi,ease?u*u*(3-2*u):u);
            }
            if(d.groundRamp){
              const [ox,oz,dx,dz,start,end,plateau]=d.groundRamp;
              const u=limit(((x-ox)*dx+(z-oz)*dz-start)/(end-start),0,1);
              result=lerp(plateau,ground(x,z),u*u*(3-2*u));
            }
            if(d.fans)for(const [cx,cz,y,gx,gz,inner,outer] of d.fans){
              const u=limit((outer-Math.hypot(x-cx,z-cz))/(outer-inner),0,1);
              result=lerp(result,y+gx*(x-cx)+gz*(z-cz),u*u*(3-2*u));
            }
          }
        }
      }
      return result;
    }
    ground.surface=(x,z,layer=0,roadId)=>{
      if (layer===-1 && window.HKWestTunnels && (roadId==null || HKWestTunnels.ids.has(roadId))) {
        const pavement=HKWestTunnels.floorAt(x,z);
        if (pavement!==undefined) return pavement;
      }
      if (layer===-2 && tunnel) return tunnel.floor(x,z);
      return layer?(deckHeight(x,z,layer,roadId)??(ground(x,z)+4.4*layer)):ground(x,z);
    };
    ground.maxLayer=Math.max(2,...patch.decks.map(d=>d.l));
    ground.overhead=(x,z,level)=>{
      const candidates=nearby(x,z);
      if(!candidates)return;
      if(level)return deckHeight(x,z,level,undefined,true,true,candidates);
      let lowest=Infinity;
      for(let layer=1;layer<=ground.maxLayer;layer++){
        const y=deckHeight(x,z,layer,undefined,true,true,candidates);if(y!==undefined)lowest=Math.min(lowest,y);
      }
      return Number.isFinite(lowest)?lowest:undefined;
    };
    return ground;
  }
  function canvasTexture(w,h,paint,repeat=false){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;paint(canvas.getContext('2d'),w,h);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex;
  }
  // Each texture covers eight real window bays by eight storeys. The variants
  // distinguish older concrete tenements, stone hotels and curtain-wall towers.
  const facadeStyles=[
    ['#c3b7a2','#dfd8c5','#657d7c','#476368','flat'],
    ['#c3b9a9','#ded5c3','#738b89','#546c70','balcony'],
    ['#aabbad','#d6dfd0','#638682','#405e61','flat'],
    ['#859d9c','#d6dfce','#72969b','#436571','glass'],
    ['#bbac9b','#e2cbbb','#9b9184','#5c7176','balcony'],
    ['#acaaa1','#dbd9c7','#758c90','#445f68','stone'],
    ['#8b9fa0','#bbc8bf','#82a0a5','#4b6b79','glass'],
    ['#ddd4bb','#eee6d3','#8c9b95','#526e74','stone']
  ];
  function facadeTexture(st,seed){
    return canvasTexture(512,512,(c,w,h)=>{
      c.fillStyle=st[0];c.fillRect(0,0,w,h);const rand=rng(seed);
      for(let f=0;f<8;f++)for(let b=0;b<8;b++){
        const x=b*64,y=f*64, mode=st[4], glass=mode==='glass', balcony=mode==='balcony';
        const left=glass?2:mode==='stone'?11:7, top=glass?3:10, winW=64-2*left, winH=glass?48:balcony?34:31;
        // Recessed aluminium frames, alternating roller blinds and small
        // fittings all share the existing atlas and window-light coordinates.
        const rect=(dx,dy,w,h,tint)=>{c.fillStyle=tint;c.fillRect(x+dx,y+dy,w,h);};
        rect(0,0,64,64,'rgba(53,43,37,'+rand()*.09+')');
        rect(0,0,64,1,'#58493866');rect(0,1,64,glass?2:3,st[1]);
        if(!glass){
          rect(0,4,64,2,'#3733303b');rect(0,6,64,2,'#37333018');
          rect(0,6,1,58,'#56493935');rect(1,6,1,58,'#ffffff33');
          if(mode==='stone')for(let j=19;j<64;j+=15)rect(0,j,64,1,'#56493932');
        }
        if(!glass){
          // Stone joints, drips and louvres remain part of a single mipmapped wall.
          if(mode==='flat')for(let j=9;j<64;j+=5)rect(0,j,64,1,'#3a33301c');
          const streak=c.createLinearGradient(0,y+top+winH,0,y+64);
          streak.addColorStop(0,'#382f298c');streak.addColorStop(1,'#382f2900');
          rect(left,top+winH,1+rand()*2,20,streak);
          rect(62-left,top+winH,1,20,streak);
          if(rand()<.24){rect(2,4,3,60,'#383e3e5a');rect(2,4,1,60,'#fff7e398');}
        }
        rect(left-2,top-1,winW+4,winH+4,'#344248');
        const g=c.createLinearGradient(x,y+top,x+3,y+top+winH);
        g.addColorStop(0,'#213742');g.addColorStop(.32,st[2]);g.addColorStop(1,st[3]);
        rect(left,top,winW,winH,g);
        for(const u of [left,33]){
          const width=31-left;
          rect(u,top,width,winH,'rgba(28,38,49,'+rand()*.32+')');
          if(rand()<.48){
            const drop=Math.floor(3+rand()*(winH-3));
            rect(u,top,width,drop,glass?'#c2dfec56':rand()<.5?'#f3e4c89a':'#b7cfceac');
            for(let j=2;j<drop;j+=3)rect(u,top+j,width,1,'#263e5128');
            rect(u,top+drop,width,1,'#28333889');
          }
          rect(u+1,top,1,winH,'#ffffff52');
          rect(u,top,width,3,'#10233256');
          if(!glass&&rand()<.28)rect(u+width*.5,top,1,winH,'#c4c8ba');
        }
        rect(31,top,2,winH,st[1]);rect(left-2,top+winH,winW+4,2,st[1]);
        if(glass){
          rect(1,53,62,10,st[3]);rect(1,53,62,2,'#1b323f8a');
          rect(2,6,60,1,'#d5f0fb77');rect(2,38,60,1,'#ffffff52');
        }else{
          rect(left-2,top+winH+2,winW+4,3,'#28272c4a');
          rect(left,top+winH+5,winW,2,'#28272c21');
        }
        if(balcony){
          rect(2,40,60,15,'#435451');rect(2,40,60,3,st[1]);
          for(let j=6;j<60;j+=6)rect(j,43,2,11,st[1]);
          rect(2,54,60,5,st[1]);rect(2,59,60,4,'#29283268');
        }else if(!glass&&rand()<.56){
          const u=rand()<.5?10:37;
          rect(u+2,48,18,12,'#5148377a');rect(u,46,18,11,'#cecbb8');
          rect(u,46,18,1,'#f2eee3');rect(u,56,18,1,'#777c76');
          for(let j=0;j<4;j++)rect(u+11,48+j*2,5,1,'#686f70');
          c.fillStyle='#666e72';c.beginPath();c.arc(x+u+5.5,y+51.5,4,0,TAU);c.fill();
          for(let j=0;j<3;j++)rect(u+2,49+j*2,7,1,'#c2c4b9');
        }
      }
    },true);
  }
  class Batch {
    constructor(textured=true){this.p=[];this.uv=textured?[]:null;this.colors=[];this.idx=[];}
    vert(p,u,v,color){this.xyz(p[0],p[1],p[2],u,v,color);}
    xyz(x,y,z,u,v,color){
      this.p.push(x,y,z);
      if(this.uv)this.uv.push(u,v);
      this.colors.push(color.r,color.g,color.b);
    }
    quad(a,b,c,d,col,uv=[0,0,1,1],bottom=col){
      const i=this.p.length/3;this.vert(a,uv[0],uv[1],bottom);this.vert(b,uv[2],uv[4]??uv[1],bottom);this.vert(c,uv[2],uv[3],col);this.vert(d,uv[0],uv[3],col);
      this.idx.push(i,i+1,i+2,i,i+2,i+3);
    }
    shopHours(hours){
      this.hours??=[];
      for(let i=0;i<4;i++)this.hours.push(...hours);
    }
    mesh(mat,scene,cast=false,receive=true){
      if(!this.idx.length)return;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
      if(this.hours||mat.map||mat.emissiveMap||mat.alphaMap||mat.isShaderMaterial)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
      g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3));
      g.setIndex(this.idx);
      if(!mat.isMeshBasicMaterial||mat.envMap)g.computeVertexNormals();
      HKScenery.ownGeometry(g);HKScenery.packStatic(g);
      g.computeBoundingSphere();
      if(this.hours)g.setAttribute('shopHours',new T.Float32BufferAttribute(this.hours,2));
      const m=new T.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=receive;scene.add(m);return m;
    }
  }
  const color = c=>new T.Color(c);
  function tileBins(tile=160,plainIndex=-1){
    const bins=new Map();
    return {get(x,z,k){const key=tile?Math.floor(x/tile)+'/'+Math.floor(z/tile)+'/'+k:k;if(!bins.has(key))bins.set(key,{k,buf:new Batch(k!==plainIndex)});return bins.get(key).buf;},
      build(mats,scene,cast=false){for(const {k,buf} of bins.values())buf.mesh(mats[k],scene,cast);bins.clear();}};
  }
  function center(poly){let x=0,z=0;for(const p of poly){x+=p[0];z+=p[1];}return [x/poly.length,z/poly.length];}
  // Test a whole block of fixed meshes before Three walks its members for
  // the windscreen or a mirror. Each box encloses the actual batch extents.
  function groupStaticScenery(scene,drivingCamera,smallFixtures){
    const small=new Set(smallFixtures),cells=new Map(),sphere=new T.Sphere(),box=new T.Box3();
    for(const mesh of scene.children.slice()){
      if(!mesh.isMesh||mesh.children.length||!mesh.frustumCulled)continue;
      const source=mesh.isInstancedMesh?mesh:mesh.geometry;
      if(!source.boundingSphere)source.computeBoundingSphere();
      mesh.updateMatrixWorld();
      sphere.copy(source.boundingSphere).applyMatrix4(mesh.matrixWorld);
      if(sphere.isEmpty()||sphere.radius>500)continue;
      const {x,z}=sphere.center,isSmall=small.has(mesh)||mesh.userData.streetDetail;
      // A sphere enclosing a long row of lamps extends into adjacent blocks.
      // Use the actual batch extent, computed once at scene construction.
      if(!source.boundingBox)source.computeBoundingBox();
      box.copy(source.boundingBox).applyMatrix4(mesh.matrixWorld);
      const size=isSmall?160:320;
      const key=Math.floor(x/size)+'/'+Math.floor(z/size)+'/'+!!isSmall;
      let cell=cells.get(key);
      if(!cell){
        const group=new T.Group();
        group.matrixAutoUpdate=false;group.matrixWorldAutoUpdate=false;scene.add(group);
        cell={group,bounds:new T.Box3(),isSmall,items:[]};cells.set(key,cell);
      }
      cell.bounds.union(box);cell.group.add(mesh);cell.items.push({mesh,box:box.clone()});
    }
    // Static shop lettering has its own large atlases. Looking across the
    // harbour should not upload Nathan Road shop fronts in one frame.
    // Keep the building silhouettes and the unrestricted inspection view.
    const lettering=[];
    scene.traverse(mesh=>{
      if(!mesh.isMesh||mesh.name!=='Site lettering'&&!mesh.parent?.userData.bays)return;
      mesh.updateWorldMatrix(true,false);
      if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
      const bounds=mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
      bounds.expandByScalar(1000);
      lettering.push({mesh,bounds});
    });
    const blocks=[...cells.values()],hidden=[],frustum=new T.Frustum(),clip=new T.Matrix4();
    scene.onBeforeRender=(renderer,_scene,camera)=>{
      frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      const range=camera===drivingCamera?350:camera.userData.trafficMirror?105:Infinity;
      const shadows=renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate;
      if(range!==Infinity||camera.userData.preparing){
        const {x,z}=camera.position;
        for(const {mesh,bounds} of lettering){
          if(mesh.visible&&(x<bounds.min.x||x>bounds.max.x||z<bounds.min.z||z>bounds.max.z)){
            mesh.visible=false;hidden.push(mesh);
          }
        }
      }
      for(const {group,bounds,isSmall,items} of blocks){
        // The shadow pass uses the same scene with a separate camera. Let its
        // own frustum decide on refresh frames so off-screen casters survive.
        if(isSmall&&bounds.distanceToPoint(camera.position)>range||!shadows&&!frustum.intersectsBox(bounds)){
          group.visible=false;hidden.push(group);
        }else if(!shadows&&items.length>1){
          // A long street or a flat terrain patch can have a very loose
          // bounding sphere. Reject only batches wholly outside this view.
          for(const item of items)if(item.mesh.visible&&!frustum.intersectsBox(item.box)){
            item.mesh.visible=false;hidden.push(item.mesh);
          }
        }
      }
    };
    scene.onAfterRender=()=>{
      for(const group of hidden)group.visible=true;
      hidden.length=0;
    };
  }
  function inside(pt,poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
  function ringPath(c,ring){if(!ring||ring.length<3)return;c.moveTo(ring[0][0],ring[0][1]);for(let i=1;i<ring.length;i++)c.lineTo(ring[i][0],ring[i][1]);c.closePath();}
  function polygons(c,rows,style){c.fillStyle=style;for(const p of rows||[]){c.beginPath();ringPath(c,p.p);for(const h of p.holes||[])ringPath(c,h);c.fill('evenodd');}}
  // Draw all connected carriageways in a common surface so joining ways
  // share their asphalt, including where OSM splits a changing lane count.
  function groundRoadRibbons(roads){
    const approaches=new Map(),rows=[],at=p=>p[0]+','+p[1];
    for(const r of roads){if(r.l!==0||r.p.length<2)continue;
      const ends=[0,r.p.length-1].map((i,k)=>{
        const a=r.p[i],b=r.p[k?i-1:i+1],len=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
        const e={x:(b[0]-a[0])/len,z:(b[1]-a[1])/len,w:r.w/2,key:at(a)};
        if(!approaches.has(e.key))approaches.set(e.key,[]);approaches.get(e.key).push(e);return e;
      });rows.push({r,ends});
    }
    function joinWidth(end){
      const neighbors=approaches.get(end.key),rank=neighbors.map(e=>({e,angle:e.x*end.x+e.z*end.z})).filter(x=>x.angle<-.38).sort((a,b)=>a.angle-b.angle);
      return rank.length?(end.w+rank[0].e.w)/2:end.w;
    }
    const ribbons=[];
    for(const {r,ends} of rows){const distances=[0];for(let i=1;i<r.p.length;i++)distances.push(distances.at(-1)+Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1]));
      const total=distances.at(-1),w=r.w*.5,start=joinWidth(ends[0]),end=joinWidth(ends[1]),blend=Math.max(.01,Math.min(11,total*.5)),v=[];
      for(let i=1;i<r.p.length;i++){const a=r.p[i-1],b=r.p[i],len=distances[i]-distances[i-1],n=Math.max(1,Math.ceil(len/4.5));
        for(let j=i===1?0:1;j<=n;j++){const t=j/n,d=distances[i-1]+t*len,ww=w+(start-w)*Math.max(0,1-d/blend)+(end-w)*Math.max(0,1-(total-d)/blend);v.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t),ww]);}
      }ribbons.push({id:r.id,v,arcade:r.en==='Nathan Road',s:r.cls==='service'?.9:r.cls==='primary'?2.55:r.cls==='residential'?1.55:2.05});
    }
    return ribbons;
  }
  // Bin the road surface into texture-pixel tiles. A junction is still painted as a
  // single union, while Canvas never has to tessellate unrelated streets together.
  function paintRoadNetwork(c,ribbons,bounds){
    const [x0,z0,x1,z1]=bounds,cw=c.canvas.width,ch=c.canvas.height;
    const tilePx=256,cols=Math.ceil(cw/tilePx),rows=Math.ceil(ch/tilePx);
    const sx=(x1-x0)/cw,sz=(z1-z0)/ch,dx=tilePx*sx,dz=tilePx*sz;
    const cells=Array.from({length:cols*rows},()=>[]);
    for(const road of ribbons){
      for(let i=1;i<road.v.length;i++){
        const a=road.v[i-1],b=road.v[i],pad=Math.max(a[2],b[2])+road.s+Math.max(sx,sz);
        const col0=Math.max(0,Math.floor((Math.min(a[0],b[0])-pad-x0)/dx));
        const col1=Math.min(cols-1,Math.floor((Math.max(a[0],b[0])+pad-x0)/dx));
        const row0=Math.max(0,Math.floor((Math.min(a[1],b[1])-pad-z0)/dz));
        const row1=Math.min(rows-1,Math.floor((Math.max(a[1],b[1])+pad-z0)/dz));
        if(col0>col1||row0>row1)continue;
        const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        if(!len)continue;
        const segment={a,b,side:road.s,nx:(a[1]-b[1])/len,nz:(b[0]-a[0])/len};
        for(let row=row0;row<=row1;row++)for(let col=col0;col<=col1;col++)cells[row*cols+col].push(segment);
      }
    }
    function paint(pavement,style){
      c.fillStyle=style;
      for(let i=0;i<cells.length;i++){
        if(!cells[i].length)continue;
        const px=(i%cols)*tilePx,py=Math.floor(i/cols)*tilePx;
        c.save();c.beginPath();c.rect(x0+px*sx,z0+py*sz,Math.min(tilePx,cw-px)*sx,Math.min(tilePx,ch-py)*sz);c.clip();
        c.beginPath();
        const caps=new Set();
        for(const {a,b,side,nx,nz} of cells[i]){
          const margin=pavement?side:0,aw=a[2]+margin,bw=b[2]+margin;
          for(const p of [a,b])if(!caps.has(p)){
            caps.add(p);const r=p[2]+margin;c.moveTo(p[0]+r,p[1]);c.arc(p[0],p[1],r,0,TAU);c.closePath();
          }
          c.moveTo(a[0]+nx*aw,a[1]+nz*aw);c.lineTo(a[0]-nx*aw,a[1]-nz*aw);
          c.lineTo(b[0]-nx*bw,b[1]-nz*bw);c.lineTo(b[0]+nx*bw,b[1]+nz*bw);c.closePath();
        }
        c.fill();c.restore();
      }
    }
    const t=document.createElement('canvas');t.width=t.height=96;const tc=t.getContext('2d'),r=rng(47),pix=tc.createImageData(96,96);
    for(let i=0;i<pix.data.length;i+=4){const n=(r()-.5)*10;pix.data[i]=83+n;pix.data[i+1]=89+n;pix.data[i+2]=89+n;pix.data[i+3]=255;}tc.putImageData(pix,0,0);
    const pattern=c.createPattern(t,'repeat');pattern.setTransform(new DOMMatrix().scale(.14));
    const slab=document.createElement('canvas');slab.width=slab.height=32;
    const sc=slab.getContext('2d');sc.fillStyle='#b9b2a3';sc.fillRect(0,0,32,32);
    sc.strokeStyle='#a69f92';sc.lineWidth=1;sc.strokeRect(.5,.5,31,15.5);sc.strokeRect(-15.5,16.5,32,16);sc.strokeRect(16.5,16.5,32,16);
    const paving=c.createPattern(slab,'repeat');paving.setTransform(new DOMMatrix().scale(.065));
    c.save();c.globalAlpha=.95;paint(true,paving);c.globalAlpha=.97;paint(false,pattern);c.restore();
  }
  // Keep the surveyed edge vertices when simplifying distant terrain. A fine
  // neighbour can then meet a coarse tile without opening a slit in a hillside.
  function distantTerrain(ax,az,bx,bz,step,height,uvAt){
    const nx=Math.ceil((bx-ax)/step),nz=Math.ceil((bz-az)/step);
    const stride=Math.max(2,Math.round(20/step)),positions=[],uv=[],index=[],vertices=new Map();
    function vertex(i,j){
      const key=j*(nx+1)+i;
      if(vertices.has(key))return vertices.get(key);
      const x=lerp(ax,bx,i/nx),z=lerp(az,bz,j/nz),id=positions.length/3;
      positions.push(x,height(x,z),z);uv.push(...uvAt(x,z));vertices.set(key,id);return id;
    }
    for(let j=0;j<nz;j+=stride)for(let i=0;i<nx;i+=stride){
      const u=Math.min(nx,i+stride),v=Math.min(nz,j+stride);
      const a=vertex(i,j),b=vertex(i,v),c=vertex(u,v),d=vertex(u,j);
      if(i&&j&&u<nx&&v<nz){index.push(a,b,d,b,c,d);continue;}
      const edge=[a];
      if(!i)for(let k=j+1;k<v;k++)edge.push(vertex(i,k));
      edge.push(b);
      if(v===nz)for(let k=i+1;k<u;k++)edge.push(vertex(k,v));
      edge.push(c);
      if(u===nx)for(let k=v-1;k>j;k--)edge.push(vertex(u,k));
      edge.push(d);
      if(!j)for(let k=u-1;k>i;k--)edge.push(vertex(k,j));
      const x=lerp(ax,bx,(i+u)/(2*nx)),z=lerp(az,bz,(j+v)/(2*nz)),mid=positions.length/3;
      positions.push(x,height(x,z),z);uv.push(...uvAt(x,z));
      for(let k=0;k<edge.length;k++)index.push(mid,edge[k],edge[(k+1)%edge.length]);
    }
    const geo=new T.BufferGeometry();geo.setIndex(index);
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    return geo;
  }
  function* landMesh(map,height,scene,ribbons,stream,basePhotos,bake,surfaces){
    const tiles=[];
    const kaiCuts=window.HKKaiTak?.tunnelPortalCells||[];
    const portalCells=[...(window.HKHungHom?.portals?.cells||[]),...(window.HKToKwaWan?.portalCells||[]),...(window.HKKowloonTong?.portalCells||[]),...(window.HKKaiTak?.portalCells||[]),...(window.HKShekKipMei?.portalCells||[]),...(window.HKCheungShaWan?.portalCells||[]),...(window.HKLaiChiKok?.portalCells||[]),...kaiCuts,...(window.HKSanPoKong?.portalCells||[]),...(window.HKDiamondHill?.portalCells||[])];
    let sheet=0;
    function groundTile(bounds,aerial){
    const [x0,z0,x1,z1]=bounds, w=x1-x0,h=z1-z0;
    const region=sheet++, page=window.HK_GROUND_TILES?.[region];
    const tex=page&&!bake?basePhotos[region].base:canvasTexture(aerial?aerial.width:2048,aerial?aerial.height:2048,(c,cw,ch)=>{
      c.scale(cw/w,ch/h);c.translate(-x0,-z0);polygons(c,map.land,'#c7c3ad');polygons(c,map.parks,'#92ac76');polygons(c,map.plazas,'#d8cbb5');polygons(c,map.piers,'#bebcb1');
      c.strokeStyle='#d6cfb9';c.lineCap='round';c.lineJoin='round';
      for(const path of map.paths||[]){c.beginPath();c.lineWidth=path.w||2;c.moveTo(...path.p[0]);for(const pt of path.p.slice(1))c.lineTo(...pt);c.stroke();}
      if(aerial){c.globalCompositeOperation='source-atop';c.globalAlpha=.68;c.drawImage(aerial,x0,z0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over';}
      if(region===7)polygons(c,window.HKKowloonGarden?.features.filter(f=>f.kind==='pond'),'#739686');
      for(const path of window.HKMongKokPlaces?.walks||[]){c.strokeStyle='#bcb4a3';c.lineWidth=path.w;c.beginPath();c.moveTo(...path.p[0]);for(const pt of path.p.slice(1))c.lineTo(...pt);c.stroke();}
      window.HKHarbourPlaces?.paint(c);
      window.HKFrontages?.paintPavement(c);
      if(map.elementsDeck)polygons(c,[map.elementsDeck],'#9d9e97');
      if(region===6&&window.HKKaiTakParks?.pitch){
        const [a,b,d]=HKKaiTakParks.pitch, width=Math.hypot(b[0]-a[0],b[1]-a[1]),length=Math.hypot(d[0]-b[0],d[1]-b[1]);
        c.save();c.translate((a[0]+d[0])/2,(a[1]+d[1])/2);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
        const oval=r=>{c.beginPath();c.roundRect(-r,-42-r,2*r,84+2*r,r);};
        oval(46);c.fillStyle='#ac6658';c.fill();c.strokeStyle='#dfbcb0';c.lineWidth=.19;
        for(let lane=1;lane<9;lane++){oval(46-lane*1.22);c.stroke();}
        oval(35);c.fillStyle='#698c5b';c.fill();c.strokeStyle='#d6d6ba';c.lineWidth=.35;
        c.strokeRect(-width/2,-length/2,width,length);c.beginPath();c.moveTo(-width/2,0);c.lineTo(width/2,0);c.stroke();
        c.beginPath();c.arc(0,0,9.15,0,TAU);c.stroke();
        for(const sign of [-1,1])c.strokeRect(-20.16,sign*length/2,40.32,-sign*16.5);
        c.restore();
      }
      if(region===8)window.HKShekKipMeiParks?.paintCourts(c);
      if((region===15||region===16)&&window.HKWongTaiSinSites){
        polygons(c,HKWongTaiSinSites.ponds,'#79998c');
        polygons(c,[HKWongTaiSinSites.busApron],'#747973');
      }
      if(region===9||region===15||region===16)window.HKSanPoKongSites?.paintCourts?.(c);
      if(region===18||region===17)window.HKTszWanShanSites?.paint?.(c);
      if(region===17||region===16)window.HKDiamondHillSites?.paint?.(c);
      if(region===15){window.HKLokFuSites?.paintCourts(c);polygons(c,window.HKLokFuSites?.pools,"#73aeb4");}
      if(region===13)window.HKLaiChiKokParks?.paintCourts(c);
      if(region===9)window.HKKowloonBaySites?.paint(c);
      if(region===21)HKJordanValleySites.paint?.(c);
      paintRoadNetwork(c,ribbons,bounds);
      if(region===20)HKKennedyTownSites.paint(c);
      height.underpass?.cutTerrain(c);window.HKNorthWorks?.cutTerrain(c);
      c.save();c.globalCompositeOperation='destination-out';polygons(c,window.HKMongKokPlaces?.mouths,'#fff');c.restore();
    });
    if(bake){bake(region,bounds,tex.image);tex.dispose();return;}
    if(!page){tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;tex.anisotropy=4;}
    const mat=new T.MeshLambertMaterial({map:tex,alphaTest:.3}),materials=new Map();
    if(!page)surfaces?.bind(mat);
    function groundMaterial(x,z){
      if(!page)return mat;
      const ix=Math.floor((x-x0)/320),iz=Math.floor((z-z0)/320),k=ix+','+iz;
      if(!materials.has(k)){
        const m=mat.clone();surfaces?.bind(m);materials.set(k,m);
        stream.putTerrain(m,page.tiles[k],x0+(ix+.5)*320,z0+(iz+.5)*320,basePhotos[region]);
      }
      return materials.get(k);
    }
    function tile(ax,az,bx,bz,step,overview=false){
      const dx=bx-ax,dz=bz-az;
      const material=groundMaterial((ax+bx)/2,(az+bz)/2);
      function terrain(geo){
        geo.computeVertexNormals();HKScenery.ownGeometry(geo);HKScenery.packStatic(geo);const ground=new T.Mesh(geo,material);
        ground.receiveShadow=true;ground.name='Terrain';scene.add(ground);return ground;
      }
      if(overview&&!HKScenery.compact)
        return terrain(distantTerrain(ax,az,bx,bz,step,height,(x,z)=>[(x-x0)/w,1-(z-z0)/h]));
      let geo=new T.PlaneGeometry(dx,dz,Math.ceil(dx/step),Math.ceil(dz/step));
      const midX=(ax+bx)/2,midZ=(az+bz)/2;
      const pos=geo.attributes.position,uv=geo.attributes.uv;
      for(let i=0;i<pos.count;i++){
        let x=Math.fround(midX+pos.getX(i));
        const z=Math.fround(midZ-pos.getY(i));
        if(x>=2385&&x<=2410&&z>=4275&&z<=4335&&step===5&&map.terrain.kennedyTown?.gapVertex)
          x=Math.fround(map.terrain.kennedyTown.gapVertex(x,z));
        pos.setXYZ(i,x,height(x,z),z);uv.setXY(i,(x-x0)/w,1-(z-z0)/h);
      }
      const cuts=overview?[]:portalCells.filter(([x,z])=>x>=ax&&x<bx&&z>=az&&z<bz);
      if(cuts.length){
        const nx=Math.ceil(dx/step),rows=new Map(cuts.map(([x,z,tris])=>[Math.round((z-az)/step)*nx+Math.round((x-ax)/step),tris]));
        const vertices=Array.from(pos.array),uvs=Array.from(uv.array),indices=[],original=geo.index.array;
        for(let k=0;k<original.length/6;k++){
          const clipped=rows.get(k);
          if(!clipped){indices.push(...original.subarray(k*6,k*6+6));continue;}
          for(let j=0;j<clipped.length;j+=2){
            const x=clipped[j],z=clipped[j+1];
            indices.push(vertices.length/3);vertices.push(x,height(x,z),z);uvs.push((x-x0)/w,1-(z-z0)/h);
          }
        }
        geo.dispose();geo=new T.BufferGeometry();geo.setIndex(indices);
        geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
      }
      return terrain(geo);
    }
    function tiled(ax,az,bx,bz,step){
      const masks=[];
      if(region<21&&map.terrain.jordanValley)masks.push(HKJordanValley.bounds);
      if(region<22&&map.terrain.ngauTauKok)masks.push(HKNgauTauKok.bounds);
      if(region<23&&map.terrain.kwunTong)masks.push(HKKwunTong.bounds);
      if(region<24&&map.terrain.sauMauPing)masks.push(HKSauMauPing.bounds);
      if(region<25&&map.terrain.lamTin)masks.push(HKLamTin.bounds);
      if(region<26&&map.terrain.yauTong)masks.push(HKYauTong.bounds);
      if(region<27&&map.terrain.fourShun)masks.push(HKFourShun.bounds);
      if(region<19&&map.terrain.ngauChiWan)masks.push(HKNgauChiWan.bounds);
      if(region<18&&map.terrain.tszWanShan)masks.push(HKTszWanShan.bounds);
      if(region<17&&map.terrain.diamondHill)masks.push(HKDiamondHill.bounds);
      if(region<16&&map.terrain.wongTaiSin)masks.push(...HKWongTaiSin.sheets);
      if(region<15&&map.terrain.lokFu)masks.push(HKLokFu.bounds);
      if(region<14&&map.terrain.stonecutters)masks.push(HKStonecutters.bounds);
      if(region<13&&map.terrain.laiChiKok)masks.push(HKLaiChiKok.bounds);
      if(region<12&&map.terrain.cheungShaWan)masks.push(HKCheungShaWan.bounds);
      clip(ax,az,bx,bz,0);
      function clip(ax,az,bx,bz,i){
      if(ax>=bx||az>=bz)return;
      if(i===masks.length)return drawTiles(ax,az,bx,bz,step);
      const [left,top,right,bottom]=masks[i];
      const x=Math.max(ax,left),z=Math.max(az,top),u=Math.min(bx,right),v=Math.min(bz,bottom);
      if(x>=u||z>=v)return clip(ax,az,bx,bz,i+1);
      clip(ax,az,x,bz,i+1);clip(u,az,bx,bz,i+1);
      clip(x,az,u,z,i+1);clip(x,v,u,bz,i+1);
      }
    }
    function drawTiles(ax,az,bx,bz,step){
      const span=step*80;
      for(let z=az;z<bz;){
        const endZ=Math.min(z+span,bz,z0+(Math.floor((z-z0)/320)+1)*320);
        for(let x=ax;x<bx;){
          const endX=Math.min(x+span,bx,x0+(Math.floor((x-x0)/320)+1)*320);
          tiles.push([tile,x,z,endX,endZ,step]);x=endX;
        }
        z=endZ;
      }
    }
    function partition(ax,az,bx,bz,step,p){
      if(!p){tiled(ax,az,bx,bz,step);return;}
      const east=p.x+(p.nx-1)*p.step,south=p.z+(p.nz-1)*p.step;
      tiled(ax,az,bx,p.z,step);tiled(ax,south,bx,bz,step);
      tiled(ax,p.z,p.x,south,step);tiled(east,p.z,bx,south,step);
      partition(p.x,p.z,east,south,p.step,p.inset);
    }
    if(region===16){
      for(const sheet of HKWongTaiSin.sheets)tiled(...sheet,5);
    }else if(region===10){
      tiled(x0,z0,x1,-4120,5);tiled(x0,-4120,-850,-3840,5);
    }else if(region===9){
      const city=HKKowloonCity.bounds,wan=HKToKwaWan.bounds;
      tiled(x0,z0,x1,city[1],5);tiled(city[2],city[1],x1,wan[1],5);tiled(wan[2],wan[1],x1,z1,5);
    }else if(region===8){
      const [left,top]=HKKowloonCity.bounds;
      tiled(x0,z0,x1,top,5);tiled(x0,top,left,z1,5);
    }else if(region===14)tiled(x0,z0,x1,z1,10);
    else if(region>=3)tiled(x0,z0,x1,z1,map.terrain.west.step);
    else if(z0===map.terrain.relief.z)partition(x0,z0,x1,z1,5,map.terrain.relief);
    else if(z1<=window.HKNorth.photoBounds?.[1]) tiled(x0,z0,x1,z1,map.terrain.north.step);
    else {
      const join=map.terrain.join;
      tiled(x0,z0,x1,join.z,map.terrain.north.step);
      tiled(x0,join.z,x1,z1,join.step);
    }
    }
    const south=map.southBounds||map.bounds;
    groundTile(south,window.HK_AERIAL);
    if(map.terrain.north){
      const mid=window.HKNorth.photoBounds||[map.bounds[0],map.bounds[1],map.bounds[2],south[1]];
      groundTile(mid,window.HK_NORTH_AERIAL);
      if(mid[1]>map.terrain.north.z)groundTile([mid[0],map.terrain.north.z,mid[2],mid[1]],window.HK_MK_AERIAL);
      if(map.terrain.west)groundTile(HKTaiKokTsui.bounds,window.HK_WEST_AERIAL);
      if(map.terrain.coast)groundTile(HKWestKowloon.bounds,window.HK_COAST_AERIAL);
      if(map.terrain.hungHom)groundTile(HKHungHom.bounds,window.HK_HUNG_AERIAL);
      if(map.terrain.toKwaWan)groundTile(HKToKwaWan.bounds,window.HK_TKW_AERIAL);
      if(map.terrain.kowloonCity)groundTile(HKKowloonCity.bounds,window.HK_KC_AERIAL);
      if(map.terrain.kowloonTong)groundTile(HKKowloonTong.bounds,window.HK_KT_AERIAL);
      if(map.terrain.kaiTak)groundTile(HKKaiTak.bounds,window.HK_KAI_AERIAL);
      if(map.terrain.shamShuiPo)groundTile(HKShamShuiPo.bounds,window.HK_SSP_AERIAL);
      if(map.terrain.shekKipMei)groundTile(HKShekKipMei.bounds,window.HK_SKM_AERIAL);
      if(map.terrain.cheungShaWan)groundTile(HKCheungShaWan.bounds,window.HK_CSW_AERIAL);
      if(map.terrain.laiChiKok)groundTile(HKLaiChiKok.bounds,window.HK_LCK_AERIAL);
      if(map.terrain.stonecutters)groundTile(HKStonecutters.bounds,window.HK_SCI_AERIAL);
      if(map.terrain.lokFu)groundTile(HKLokFu.bounds,window.HK_LF_AERIAL);
      if(map.terrain.wongTaiSin)groundTile(HKWongTaiSin.bounds,window.HK_WTS_AERIAL);
      if(map.terrain.diamondHill)groundTile(HKDiamondHill.bounds,window.HK_DH_AERIAL);
      if(map.terrain.tszWanShan)groundTile(HKTszWanShan.bounds,window.HK_TWS_AERIAL);
      if(map.terrain.ngauChiWan)groundTile(HKNgauChiWan.bounds,window.HK_NCW_AERIAL);
      if(map.terrain.kennedyTown)groundTile(HKKennedyTown.bounds,window.HK_KDT_AERIAL);
      if(map.terrain.jordanValley)groundTile(HKJordanValley.bounds,window.HK_JV_AERIAL);
      if(map.terrain.ngauTauKok)groundTile(HKNgauTauKok.bounds,window.HK_NTK_AERIAL);
      if(map.terrain.kwunTong)groundTile(HKKwunTong.bounds,window.HK_KWT_AERIAL);
      if(map.terrain.sauMauPing)groundTile(HKSauMauPing.bounds,window.HK_SMP_AERIAL);
      if(map.terrain.lamTin)groundTile(HKLamTin.bounds,window.HK_LTM_AERIAL);
      if(map.terrain.yauTong)groundTile(HKYauTong.bounds,window.HK_YTG_AERIAL);
      if(map.terrain.fourShun)groundTile(HKFourShun.bounds,window.HK_FSN_AERIAL);
    }
    const bank=map.terrain.caldecottBank;
    if(bank&&!bake){
      const dx=(bank.nx-1)*bank.step,dz=(bank.nz-1)*bank.step;
      const geo=new T.PlaneGeometry(dx,dz,bank.nx-1,bank.nz-1);
      geo.rotateX(-Math.PI/2);geo.translate(bank.x+dx/2,0,bank.z+dz/2);
      const pos=geo.attributes.position;
      for(let i=0;i<pos.count;i++)pos.setY(i,height(pos.getX(i),pos.getZ(i)));
      geo.computeVertexNormals();
      const photo=new T.TextureLoader().load(HKScenery.url('caldecott-bank.webp'));
      photo.colorSpace=T.SRGBColorSpace;photo.anisotropy=4;
      const hill=new T.Mesh(geo,new T.MeshLambertMaterial({map:photo}));
      hill.name='Caldecott Road hillside';hill.receiveShadow=true;scene.add(hill);
    }
    for(const [draw,ax,az,bx,bz,step] of tiles){
      if(step<20&&!portalCells.some(([x,z])=>x>=ax&&x<bx&&z>=az&&z<bz)){
        const overview=draw(ax,az,bx,bz,HKScenery.compact?Math.max(24,step):step,true);
        stream.putGround((ax+bx)/2,(az+bz)/2,Math.max(bx-ax,bz-az)/2,overview,()=>draw(ax,az,bx,bz,step));
      }else draw(ax,az,bx,bz,step);
      yield;
    }
  }
  function seaWall(map,height,scene,inTunnel){
    const batch=new Batch(),light=color('#afa99b'),dark=color('#788986');
    window.HKNorthPoint?.skyline(batch,color);
    // Extend the scenery beyond the drivable sheets, stitching the edges
    // to fitted terrain. Both ridges share the existing seawall draw.
    for(const ridge of [window.HKKennedyTown?.ridgeBackdrop,window.HKWongTaiSin?.ridgeBackdrop]){
      if(!ridge)continue;
      const offset=batch.p.length/3;
      const lionRock=ridge===window.HKWongTaiSin?.ridgeBackdrop;
      const low=color(lionRock?'#475d46':'#597262'),high=color(lionRock?'#777965':'#455f52'),tint=new T.Color();
      for(let i=0;i<ridge.p.length;i+=3){
        const x=ridge.p[i],z=ridge.p[i+2],value=ridge.p[i+1];
        const y=value===-3?height(x,z)-.12:value;
        // Match the woodland and exposed rock in the adjoining aerial tiles.
        tint.lerpColors(low,high,limit(lionRock?(y-220)/275:y/350,0,1));
        if(lionRock)tint.multiplyScalar(.98+.16*Math.sin(.71*x+.23*z)+.08*Math.cos(.17*x-.59*z));
        batch.vert([x,y,z],0,0,tint);
      }
      for(const i of ridge.i)batch.idx.push(offset+i);
    }
    for(const area of [...map.land,...map.piers]){for(const ring of [area.p,...(area.holes||[])])for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/7));
      if(map.extensionEdge?.(a,b)||map.bounds.some((v,k)=>Math.abs(a[k%2]-v)<.1&&Math.abs(b[k%2]-v)<.1))continue;
      for(let k=0;k<n;k++){
        const p=[lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)],q=[lerp(a[0],b[0],(k+1)/n),lerp(a[1],b[1],(k+1)/n)];
        const bottom=inTunnel.seaWallBase(p,q),left=height(...p)-.08,right=height(...q)-.08;
        if(bottom>=Math.max(left,right))continue;
        batch.quad([p[0],bottom,p[1]],[q[0],bottom,q[1]],[q[0],Math.max(bottom,right),q[1]],[p[0],Math.max(bottom,left),p[1]],light,[0,0,1,1],dark);
      }
    }}batch.mesh(flatBatch(),scene,false);
  }
  function waterGeometry(tunnel){
    let plane;
    const extent=Math.max(3250,...HKMAP.bounds.map(v=>Math.abs(v)+1500));
    if(tunnel){
      const boundary=new T.Shape();boundary.moveTo(-extent,-extent);boundary.lineTo(extent,-extent);
      boundary.lineTo(extent,extent);boundary.lineTo(-extent,extent);boundary.closePath();
      const hole=new T.Path();for(const [i,[x,z]] of tunnel.waterHole.entries()){if(i)hole.lineTo(x,-z);else hole.moveTo(x,-z);}
      hole.closePath();boundary.holes.push(hole);
      for(const poly of window.HKWestTunnels?.water||window.HKNorthWorks?.water||[]){
        const cut=new T.Path(poly.p.map(([x,z])=>new T.Vector2(x,-z)));cut.closePath();boundary.holes.push(cut);
      }
      plane=new T.ShapeGeometry(boundary);
      const p=plane.attributes.position,uv=plane.attributes.uv;
      for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/6500,.5+p.getY(i)/6500);
    }else plane=new T.PlaneGeometry(2*extent,2*extent);
    return plane;
  }
  function sea(scene,tunnel){
    const tex=canvasTexture(512,512,(c,w,h)=>{
      c.fillStyle='#568e90';c.fillRect(0,0,w,h);const rand=rng(217);
      for(let i=0;i<11500;i++){const x=rand()*w,y=rand()*h,len=1+rand()**3*28;c.strokeStyle=rand()>.46?'rgba(212,232,209,'+(rand()*.38)+')':'rgba(22,76,86,'+(rand()*.34)+')';c.lineWidth=.6+rand()*.9;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.6,y-1,x+len,y-1+rand()*1.2);c.stroke();}
    },true);tex.repeat.set(90,90);
    const m=new T.Mesh(waterGeometry(tunnel),new T.MeshLambertMaterial({map:tex,color:0xeefbfb}));
    if(!HKScenery.compact)HKCityFinish.harbour(m.material);
    m.rotation.x=-Math.PI/2;m.position.y=-.65;scene.add(m);return tex;
  }
  function flatBatch(){return new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});}
  function nightFixtures(){
    const fixtures=new Batch();
    function litQuad(a,b,c,d,tint){
      fixtures.quad(a,b,c,d,color(tint));
    }
    function litPanel(at,u,y,d,w,h,tint){
      if(w>0&&h>0)litQuad(at(u-w/2,y-h/2,d),at(u+w/2,y-h/2,d),at(u+w/2,y+h/2,d),at(u-w/2,y+h/2,d),tint);
    }
    function wallWash(a,b,c,d,tint){
      const base=color(tint),shade=new T.Color(),start=fixtures.p.length/3;
      // A small vertex gradient softens the beam on the wall in the same draw as the lamp.
      const spread=[0,.45,1,.45,0],falloff=[[0,.06],[.14,1],[.5,.48],[.78,.14],[1,0]];
      for(const [row,[v,power]] of falloff.entries()){
        for(const [col,weight] of spread.entries()){
          const u=col/4;
          const p=a.map((value,k)=>lerp(lerp(value,b[k],u),lerp(d[k],c[k],u),v));
          fixtures.vert(p,0,0,shade.copy(base).multiplyScalar(weight*power));
          if(row&&col){const k=start+row*5+col;fixtures.idx.push(k-6,k-5,k,k-6,k,k-1);}
        }
      }
    }
    function finish(scene){
      const emit=fixtures.mesh(HKModels.nightMaterial,scene,false,false);
      if(emit){emit.name='街景 · 夜間照明';emit.renderOrder=-1;}
    }
    return {litQuad,litPanel,wallWash,finish};
  }
  let instanceKit;
  function instances(scene,smallFixtures){
    const dict=new Map(),dummy=new T.Object3D(), planeMat=instanceKit?.material||flatBatch();planeMat.vertexColors=false;
    const geometries=instanceKit?.geometries||{box:new T.BoxGeometry(1,1,1),leaf:new T.IcosahedronGeometry(1,0),crown:new T.IcosahedronGeometry(1,1),pole:new T.CylinderGeometry(1,1,1,7),tank:new T.CylinderGeometry(.9,1,1,10),dome:new T.SphereGeometry(1,36,14,0,Math.PI*2,0,Math.PI/2),ring:new T.CylinderGeometry(1,1,1,36,1,true)};
    if(!instanceKit){instanceKit={material:planeMat,geometries};for(const g of Object.values(geometries))g.userData.shared=true;}
    const add=(key,x,y,z,w,h,d,shade,angle=0)=>{
      const small=smallFixtures && (Math.max(w,h,d)<=3 || key==='pole'&&w<.18&&d<.18&&h<12);
      // Streamed groups are already partitioned into 200 m blocks.
      const groupKey=smallFixtures===undefined?key:Math.floor(x/180)+'/'+Math.floor(z/180)+'/'+key+(small?'/small':'');
      if(!dict.has(groupKey))dict.set(groupKey,{key,small,rows:[]});dict.get(groupKey).rows.push([x,y,z,w,h,d,shade,angle]);};
    const fixtures=nightFixtures(),windows=new Batch(),shutters=new Batch();
    const shopPanel=(at,u,y,d,w,h,tint,hours)=>{
      windows.quad(at(u-w/2,y-h/2,d),at(u+w/2,y-h/2,d),at(u+w/2,y+h/2,d),at(u-w/2,y+h/2,d),color(tint));
      windows.shopHours(hours);
    };
    const shopShutter=(at,u,y,d,w,h,hours)=>{
      shutters.quad(at(u-w/2,y-h/2,d),at(u+w/2,y-h/2,d),at(u+w/2,y+h/2,d),at(u-w/2,y+h/2,d),color('#ffffff'));
      shutters.shopHours(hours);
    };
    const flush=()=>{
      const display=windows.mesh(HKShopLights.display,scene,false,false);
      shutters.mesh(HKShopLights.shutter,scene,false);
      if(display)display.name='地舖櫥窗';
      fixtures.finish(scene);
      for(const {key,small,rows} of dict.values()){
        const m=new T.InstancedMesh(geometries[key],planeMat,rows.length);
        const tint=new T.Color();
        rows.forEach(([x,y,z,w,h,d,col,a],i)=>{dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,a,0);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,tint.set(col));});
        m.castShadow=true;m.receiveShadow=true;m.computeBoundingSphere();scene.add(m);
        if(small)smallFixtures.push(m);
      }
      dict.clear();
    };
    return {add,litPanel:fixtures.litPanel,litQuad:fixtures.litQuad,wallWash:fixtures.wallWash,shopPanel,shopShutter,flush};
  }
  function wallMaterials(occlude,basePhotos){
    function facade(style,seed){
      const windows=canvasTexture(128,128,c=>{
        const random=rng(seed),glass=style[4]==='glass';
        c.fillStyle='#000';c.fillRect(0,0,128,128);
        const left=glass?.5:style[4]==='stone'?2.75:1.75,top=glass?.75:2.5,h=glass?12:style[4]==='balcony'?8.5:7.75;
        const rooms=['#d69959','#ffdba3','#92c2d7','#bc936e','#f3bf85'];
        for(let y=0;y<128;y+=16)for(let x=0;x<128;x+=16){
          if(random()>(glass?.43:.33))continue;
          c.fillStyle=rooms[Math.floor(random()*rooms.length)];
          c.fillRect(x+left,y+top,7.7-left,h);
          if(random()>.22)c.fillRect(x+8.4,y+top,7.6-left,h);
          // Break up solid glowing rectangles with a transom and unlit sill.
          c.fillStyle='#1a2029b3';c.fillRect(x+left,y+top+h-1,16-left*2,1);
          if(random()<.58)c.fillRect(x+left,y+top+h*.29,16-left*2,.7);
        }
      },true);
      return HKCityFinish.facade(occlude(new T.MeshLambertMaterial({map:facadeTexture(style,seed),emissive:0xffffff,
        emissiveMap:windows,emissiveIntensity:0,vertexColors:true,side:T.DoubleSide})),style[4]);
    }
    const facades=facadeStyles.map((s,i)=>facade(s,1520+i));
    function roofMat(i){
      const mat=occlude(flatBatch());
      mat.map=basePhotos[i].base;basePhotos[i].material=mat;
      return mat;
    }
    const mallGlass=facade(['#768f99','#bdc8cd','#61909e','#3e6978','glass'],554);
    return [...facades,roofMat(0),occlude(flatBatch()),roofMat(1),roofMat(2),mallGlass,...(window.HKTaiKokTsui?[roofMat(3)]:[]),...(window.HKWestKowloon?[roofMat(4)]:[]),...(window.HKHungHom?[roofMat(5)]:[]),...(window.HKToKwaWan?[roofMat(6)]:[]),...(window.HKKowloonCity?[roofMat(7)]:[]),...(window.HKKowloonTong?[roofMat(8)]:[]),...(window.HKKaiTak?[roofMat(9)]:[]),...(window.HKShamShuiPo?[roofMat(10)]:[]),...(window.HKShekKipMei?[roofMat(11)]:[]),...(window.HKCheungShaWan?[roofMat(12)]:[]),...(window.HKLaiChiKok?[roofMat(13)]:[]),...(window.HKLokFu?[roofMat(15)]:[]),...(window.HKWongTaiSin?[roofMat(16)]:[]),...(window.HKDiamondHill?[roofMat(17)]:[]),...(window.HKTszWanShan?[roofMat(18)]:[]),...(window.HKNgauChiWan?[roofMat(19)]:[]),...(window.HKKennedyTown?[roofMat(20)]:[]),...(window.HKJordanValley?[roofMat(21)]:[]),...(window.HKNgauTauKok?[roofMat(22)]:[]),...(window.HKKwunTong?[roofMat(23)]:[]),...(window.HKSauMauPing?[roofMat(24)]:[]),...(window.HKLamTin?[roofMat(25)]:[]),...(window.HKYauTong?[roofMat(26)]:[]),...(window.HKFourShun?[roofMat(27)]:[])];
  }
  function wallBreaks(len,count,cuts){
    const breaks=Array.from({length:count+1},(_,k)=>k/count);
    if(cuts){
      for(const [left,right] of cuts)breaks.push(limit(left/len,0,1),limit(right/len,0,1));
      breaks.sort((a,b)=>a-b);
    }
    return breaks;
  }
  function shopOpeningTop(cuts,mid,frontages){
    return cuts.reduce((top,[left,right,index])=>
      mid>=left&&mid<=right?Math.max(top,frontages.head(index)):top,-Infinity);
  }
  function* buildingGeometry(map,buildings,height,scene,props,mats,frontages){
    const bins=tileBins(0),south=map.southBounds||map.bounds;

    const roofWhite=color('#e3dfce');
    function unclose(p){return p.length>2&&p[0][0]===p.at(-1)[0]&&p[0][1]===p.at(-1)[1]?p.slice(0,-1):p;}
    let count=0;
    for(const b of buildings){
      if(++count%6===0)yield;
      if(!b.p||b.p.length<3||window.HKTaiWoModels?.replaces(b)||window.HKYauYatModels?.replaces(b)||window.HKSKMModels?.replaces(b)||window.HKHMTModels?.replaces(b)||window.HKTKWModels?.replaces(b)||window.HKKowloonPair?.replaces(b)||window.HKHungRenew?.replaces(b)||window.HKSSPSixModels?.replaces(b)||window.HKSSPModels?.replaces(b)||window.HKYTMModels?.replaces(b)||window.HKTaiModels?.replaces(b)||window.HKKennedyTownModels?.replaces(b)||window.HKTsimModels?.replaces(b)||window.HKJordanModels?.replaces(b)||window.HKYauModels?.replaces(b)||window.HKMKModels?.replaces(b)||window.HKFourShunModels?.replaces(b)||window.HKYauTongModels?.replaces(b)||window.HKLamTinModels?.replaces(b)||window.HKSauMauPingModels?.replaces(b)||window.HKKwunTongModels?.replaces(b)||window.HKNgauTauKokModels?.replaces(b)||window.HKJordanValleyModels?.replaces(b)||window.HKKowloonBayModels?.replaces(b)||window.HKSaiYingPun?.replaces(b)||window.HKShekTongTsui?.replaces(b)||window.HKKennedyRenew?.replaces(b)||window.HKWTSEightModels?.replaces(b)||window.HKNgauChiWanModels?.replaces(b)||window.HKTszWanShanModels?.replaces(b)||window.HKDiamondHillModels?.replaces(b)||window.HKSanPoKongModels?.replaces(b)||window.HKWongTaiSinModels?.replaces(b)||window.HKLokFuModels?.replaces(b)||window.HKLaiChiKokModels?.replaces(b)||window.HKCheungShaWanModels?.replaces(b)||window.HKShekKipMeiModels?.replaces(b)||window.HKShamShuiPoModels?.replaces(b)||window.HKKaiTakModels?.replaces(b)||window.HKKowloonSevenModels?.replaces(b)||window.HKKowloonElevenModels?.replaces(b)||window.HKKowloonTongModels?.replaces(b)||window.HKKowloonCityModels?.replaces(b)||window.HKHoManTinModels?.replaces(b)||window.HKToKwaWanModels?.replaces(b)||window.HKHungModels?.replaces(b)||HKModels.isReplacedBuilding(b)||window.HKCoastModels?.replaces(b))continue;
      const ring=unclose(b.p), holes=(b.holes||[]).map(unclose), rings=[ring,...holes];
      const rand=rng(7417+Math.imul(Number(b.id)||0,2654435761));
      const [cx,cz]=center(ring),r=rand(),h=Math.max(1.2,b.h||8),buildingHeight=b.sourceH||h;
      const low=b.basePD??b.modelBasePD??(height(cx,cz)+(b.base||0));
      const top=Number.isFinite(b.top)?b.top:low+h;
      const raised=(b.base||0)>2;
      const style=window.HKHoManTinModels?.style(b)??window.HKToKwaWanModels?.style(b)??window.HKHungModels?.style(b)??window.HKCoastModels?.style(b)??(b.foundation?5:buildingHeight>67?(r<.42?3:r<.67?6:r<.85?7:5):buildingHeight<8?5:Math.floor(r*8));
      const mid=window.HKNorth?.photoBounds||[south[0],map.bounds[1],south[2],south[1]];
      const kc=window.HKKowloonCity?.bounds;
      const kt=window.HKKowloonTong?.bounds;
      const onTong=kt && cx>=kt[0] && cx<=kt[2] && cz>=kt[1] && cz<=kt[3];
      const kai=window.HKKaiTak?.bounds;
      const district=b.id>=22000000&&window.HKFourShun?27:b.id>=21000000&&window.HKYauTong?26:b.id>=20000000&&window.HKLamTin?25:b.id>=19000000&&window.HKSauMauPing?24:b.id>=18000000&&window.HKKwunTong?23:b.id>=17000000&&window.HKNgauTauKok?22:b.id>=16000000&&window.HKJordanValley?21:b.id>=15000000&&window.HKKowloonBay?9:b.id>=14000000&&window.HKKennedyTown?20:b.id>=13000000&&window.HKNgauChiWan?19:b.id>=12000000&&window.HKTszWanShan?18:b.id>=11000000&&window.HKDiamondHill?17:b.id>=10000000&&window.HKSanPoKong?9:b.id>=9000000&&window.HKWongTaiSin?16:b.id>=8000000&&window.HKLokFu?15:b.id>=7000000&&window.HKLaiChiKok?13:b.id>=6000000&&window.HKCheungShaWan?12:b.id>=5000000&&window.HKShekKipMei?11:b.id>=4000000&&window.HKShamShuiPo?10:b.id>=3000000&&kai?9:kc && cx>=kc[0] && cx<=kc[2] && cz>=kc[1] && cz<kc[3]?7:onTong?8:map.terrain.toKwaWan && cx>=HKToKwaWan.bounds[0] && cz<=HKToKwaWan.bounds[3]?6:map.terrain.hungHom && cx>=HKHungHom.bounds[0]?5:map.terrain.west && cx<mid[0]?(map.terrain.coast&&cz>=HKWestKowloon.bounds[1]?4:3):cz<mid[1]?2:cz<south[1]?1:0;
      const [x0,z0,x1,z1]=district===27?HKFourShun.bounds:district===26?HKYauTong.bounds:district===25?HKLamTin.bounds:district===24?HKSauMauPing.bounds:district===23?HKKwunTong.bounds:district===22?HKNgauTauKok.bounds:district===21?HKJordanValley.bounds:district===20?HKKennedyTown.bounds:district===19?HKNgauChiWan.bounds:district===18?HKTszWanShan.bounds:district===17?HKDiamondHill.bounds:district===16?HKWongTaiSin.bounds:district===15?HKLokFu.bounds:district===13?HKLaiChiKok.bounds:district===12?HKCheungShaWan.bounds:district===11?HKShekKipMei.bounds:district===10?HKShamShuiPo.bounds:district===9?kai:district===8?kt:district===7?kc:district===6?HKToKwaWan.bounds:district===5?HKHungHom.bounds:district===4?HKWestKowloon.bounds:district===3?HKTaiKokTsui.bounds:district===2?[mid[0],map.terrain.north.z,mid[2],mid[1]]:district===1?mid:south;
      const roofIndex=[8,10,11,13,14,15,16,17,18,19,20,21,22,23,null,24,25,26,27,28,29,30,31,32,33,34,35,36][district];
      const walls=bins.get(cx,cz,b.stationDeck?9:style),roof=bins.get(cx,cz,b.stationDeck?9:roofIndex);
      const tint=color('#ffffff').multiplyScalar(.87+rand()*.24),base=tint.clone().multiplyScalar(.71);
      // Vary the aggregate and glazing per building without new materials.
      const warmth=Math.sin(cx*7.8+cz*3.4);
      tint.r*=1+.10*warmth;tint.b*=1-.12*warmth;
      base.r*=1+.08*warmth;base.b*=1-.11*warmth;
      rand(); // Preserve the original seeded roof palette draw before the window offset.
      const uvOffset=Math.floor(rand()*8)/8;
      // Narrow, shared-batch returns catch light even at a grazing angle.
      // Keep them above signs, away from raised podiums and roof cut-outs.
      const ledges=!HKScenery.compact&&!raised&&!b.foundation&&!b.slice&&h>10&&!b.stationDeck;
      const outward=ledges?Math.sign(ring.reduce((sum,p,i)=>{
        const next=ring[(i+1)%ring.length];return sum+p[0]*next[1]-p[1]*next[0];
      },0)):0;
      let longest=0,rot=0;
      for(const p of rings)for(let j=0;j<p.length;j++){
        const a=p[j],e=p[(j+1)%p.length],dx=e[0]-a[0],dz=e[1]-a[1],len=Math.hypot(dx,dz);if(len<.06)continue;
        if(len>longest&&p===ring){longest=len;rot=-Math.atan2(dz,dx);}
        // Sample each facade down to the local slope, including valleys between its corners.
        const count=raised?1:Math.max(1,Math.ceil(len/4));
        const foot=t=>{const x=lerp(a[0],e[0],t),z=lerp(a[1],e[1],t);return [x,raised?low:Math.min(height(x,z)-.55,low),z];};
        const glazed=style===3||style===6||style===12;
        const bays=len/(glazed?2.1:3.05),u=(bays>=.8?Math.round(bays):bays)/8;
        const v=(top-low)/(8*(glazed?3.65:3.1));
        const cuts=p===ring?frontages.cuts.get(b)?.get(j):null;
        const breaks=wallBreaks(len,count,cuts);
        if(outward&&p===ring&&len>6.5&&len<100){
          const trim=bins.get(cx,cz,9),reach=glazed?.105:style===1||style===4?.31:.18;
          const strip=(p,y,d)=>[p[0]+outward*dz*d/len,y,p[1]-outward*dx*d/len];
          const sill=color(glazed?'#8da6ab':'#ddcfba'),soffit=color('#6b6660');
          const floor=glazed?3.65:3.1;
          const clearance=Math.max(low+5,height(...a)+4.6,height(...e)+4.6);
          for(let y=low+floor*2;y<Math.min(top-.4,low+16);y+=floor*(glazed?2:1)){
            if(y<clearance)continue;
            trim.quad(strip(a,y,reach),strip(e,y,reach),strip(e,y+.12,reach),strip(a,y+.12,reach),sill);
            trim.quad(strip(a,y,0),strip(e,y,0),strip(e,y,reach),strip(a,y,reach),soffit);
            trim.quad(strip(a,y+.12,0),strip(e,y+.12,0),strip(e,y+.12,reach),strip(a,y+.12,reach),sill);
          }
        }
        for(let k=1;k<breaks.length;k++){
          const t0=breaks[k-1],t1=breaks[k];if(t1-t0<1e-7)continue;
          const start=foot(t0),end=foot(t1),mid=len*(t0+t1)*.5;
          if(cuts){
            const cap=shopOpeningTop(cuts,mid,frontages);
            if(cap>=top)continue;
            if(cap>Math.min(start[1],end[1])){
              start[1]=Math.max(start[1],cap);end[1]=Math.max(end[1],cap);
            }
          }
          // Anchor floors to the building, not to a sloping pavement or cutout.
          const scale=v/Math.max(.01,top-low);
          walls.quad(start,end,[end[0],top,end[2]],[start[0],top,start[2]],tint,
            [uvOffset+u*t0,(start[1]-low)*scale,uvOffset+u*t1,v,(end[1]-low)*scale],base);
        }
        if(h>5&&!b.slice&&!b.foundation)roof.quad([a[0],top-.35,a[1]],[e[0],top-.35,e[1]],[e[0],top+.23,e[1]],[a[0],top+.23,a[1]],roofWhite,[(a[0]-x0)/(x1-x0),1-(a[1]-z0)/(z1-z0),(e[0]-x0)/(x1-x0),1-(e[1]-z0)/(z1-z0)]);
      }
      const contour=ring.map(p=>new T.Vector2(...p)), holeVectors=holes.map(p=>p.map(q=>new T.Vector2(...q))), faces=T.ShapeUtils.triangulateShape(contour,holeVectors);
      const roofColor=b.stationDeck?color('#c0bba9'):roofWhite;
      const index=roof.p.length/3;for(const p of [contour,...holeVectors].flat())roof.vert([p.x,top,p.y],(p.x-x0)/(x1-x0),1-(p.y-z0)/(z1-z0),roofColor);
      for(const f of faces)roof.idx.push(index+f[2],index+f[1],index+f[0]);
      if(raised){
        const underside=bins.get(cx,cz,9),i=underside.p.length/3,soffit=color('#a19e93');
        for(const p of [contour,...holeVectors].flat())underside.vert([p.x,low,p.y],0,0,soffit);
        for(const f of faces)underside.idx.push(i+f[0],i+f[1],i+f[2]);
      }
      if(b.slice||b.foundation||h<6||longest<7||!inside([cx,cz],ring)||holes.some(p=>inside([cx,cz],p)))continue;
      // Place equipment only where its corners fit the actual surveyed roof.
      function roofBox(x,z,w,d,hh,col){
        const ct=Math.cos(rot),st=Math.sin(rot);
        for(const u of [-w*.53,w*.53])for(const v of [-d*.53,d*.53]){const p=[x+ct*u+st*v,z-st*u+ct*v];if(!inside(p,ring)||holes.some(hole=>inside(p,hole)))return;}
        props.add('box',x,top+hh/2,z,w,hh,d,col,rot);
        props.add('box',x,top+hh+.07,z,w+.18,.14,d+.18,'#ddd8c9',rot);
        if(w>4)props.add('box',x,top+hh+.22,z,w*.54,.25,d*.54,'#8f9a96',rot);
      }
      roofBox(cx,cz,limit(longest*.22,2.4,13),limit(longest*.15,1.8,8),limit(h*.032,1.2,3.7),'#abae9f');
      for(let j=0;j<Math.min(6,Math.floor(longest/9));j++){const a=ring[Math.floor(rand()*ring.length)],u=.2+rand()*.52;roofBox(lerp(cx,a[0],u),lerp(cz,a[1],u),1.25+rand()*2,1.15+rand(),.68+rand()*.6,'#899a95');}
    }
    bins.build(mats,scene,true);
  }
  // At a bifurcation the two OSM ways leave one graph node, but the two
  // physical lanes leave side by side. Both slabs share an edge up to the nose.
  function forkDeck(road,height,batch){
    const {rows,nose}=road.fork;
    const asphalt=color('#52595b'),concrete=color('#aeb3af'),coping=color('#c5beb0'),
      underside=color('#848b89'),yellow=color('#e0b862'),white=color('#e5e2cf');
    function section(row,i){
      const [outer,inner]=row,width=Math.hypot(inner[0]-outer[0],inner[1]-outer[1]);
      function point(across,lift){
        const t=across/width,x=lerp(outer[0],inner[0],t),z=lerp(outer[1],inner[1],t);
        return [x,height.surface(x,z,road.l,road.id)+lift,z];
      }
      // The median parapets start with a low nose after pavement separates.
      const rise=limit((i-nose)/(rows.length-1-nose),0,1);
      return {point,width,rise};
    }
    let prev=section(rows[0],0);
    for(let i=1;i<rows.length;i++){
      const cur=section(rows[i],i);
      const strip=(a,b,c,d,shade)=>batch.quad(prev.point(...a),prev.point(...b),cur.point(...c),cur.point(...d),shade);
      const u=prev.width,v=cur.width;
      strip([0,.004],[u,.004],[v,.004],[0,.004],asphalt);
      strip([u,-.73],[0,-.73],[0,-.73],[v,-.73],underside);
      for(const inner of [false,true]){
        if(inner&&i<=nose)continue;
        const a=inner?u:0,b=inner?v:0,sign=inner?-1:1;
        const h0=inner?.87*prev.rise:.87,h1=inner?.87*cur.rise:.87;
        strip([a,-.73],[a,h0],[b,h1],[b,-.73],concrete);
        strip([a,h0],[a+.42*sign,h0],[b+.42*sign,h1],[b,h1],coping);
        strip([a+.42*sign,h0],[a+.42*sign,.004],[b+.42*sign,.004],[b+.42*sign,h1],concrete);
        strip([a+.66*sign,.019],[a+.77*sign,.019],[b+.77*sign,.019],[b+.66*sign,.019],yellow);
      }
      if(road.fork.turn==='keep-left'&&i<=nose&&i%4===2)
        strip([u-.10,.019],[u,.019],[v,.019],[v-.10,.019],white);
      prev=cur;
    }
  }

  function roadsAndFurniture(map,height,scene,props,hasSpace,ribbons,signals,stands,decks,bake,surfaces) {
    const crosswalks=HKCrosswalks.prepare(map,ribbons);
    // Asphalt and solid paint use vertex colours. Only stencils need UVs.
    let bins=tileBins(150,0);
    const mat=flatBatch(),roadCol=color('#52595b'),minorCol=color('#626665'),curb=color('#c5beb0'),mark=color('#e5e2cf'),yellow=color('#e0b862');
    const pointsByKey=new Map(), key=p=>p[0]+','+p[1];
    const forkNodes=new Set(map.roads.filter(r=>r.fork).map(r=>key(r.p[0])));
    for(const r of map.roads)for(let i=1;i<r.p.length;i++)for(const p of [r.p[i-1],r.p[i]])pointsByKey.set(key(p),(pointsByKey.get(key(p))||0)+1);
    const cornerCuts=surfaces?.prepare(map,pointsByKey,crosswalks);
    const terrace=map.buildings.filter(b=>b.stationDeck);
    const terraceBounds=terrace.map(b=>[Math.min(...b.p.map(p=>p[0])),Math.min(...b.p.map(p=>p[1])),
      Math.max(...b.p.map(p=>p[0])),Math.max(...b.p.map(p=>p[1]))]);
    const inTerrace=(x,z)=>terrace.some((b,i)=>{
      const [x0,z0,x1,z1]=terraceBounds[i];
      return x>=x0&&x<=x1&&z>=z0&&z<=z1&&inside([x,z],b.p)&&!b.holes?.some(p=>inside([x,z],p));
    });
    const junctions=new Map();
    for(const j of window.HKHungHom?.stationJunctions||[])for(const id of j.ids){
      if(!junctions.has(id))junctions.set(id,[]);
      junctions.get(id).push(j);
    }
    const inJunction=(r,x,z)=>junctions.get(r.id)?.some(j=>Math.abs(j.x-x)<12&&Math.abs(j.z-z)<12&&inside([x,z],j.p));
    let currentRoad;
    const roadY=(x,z,layer)=>(height.surface?.(x,z,layer,currentRoad?.id)??(height(x,z)+4.4*(layer||0)));
    const roadSearch=new Map(), cell=p=>Math.floor(p/44);
    for(const r of map.roads){
      if(r.l<0)continue;
      for(let i=1;i<r.p.length;i++){
        const a=r.p[i-1],b=r.p[i],pad=Math.max(8,r.w/2+1.25);
        const minx=cell(Math.min(a[0],b[0])-pad),maxx=cell(Math.max(a[0],b[0])+pad),minz=cell(Math.min(a[1],b[1])-pad),maxz=cell(Math.max(a[1],b[1])+pad);
        const segment={a,b,r};
        for(let ix=minx;ix<=maxx;ix++)for(let iz=minz;iz<=maxz;iz++){let k=ix+'/'+iz;if(!roadSearch.has(k))roadSearch.set(k,[]);roadSearch.get(k).push(segment);}
      }
    }
    function nearest(x,z){
      let found=null,dist=Infinity;
      for(const s of roadSearch.get(cell(x)+'/'+cell(z))||[]){
        const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],den=dx*dx+dz*dz;if(den<.02)continue;
        const t=limit(((x-s.a[0])*dx+(z-s.a[1])*dz)/den,0,1),px=s.a[0]+t*dx,pz=s.a[1]+t*dz,d=Math.hypot(x-px,z-pz);
        if(d<dist){dist=d;const len=Math.sqrt(den);found={x:px,z:pz,dx:dx/len,dz:dz/len,r:s.r,dist:d};}
      }return found;
    }
    // Tile construction can run long after the initial street furniture pass.
    // Retain only the cells consulted by streamed spans and portal paint.
    function releaseSearch(){
      for(const [k,segments] of roadSearch){
        if(!mouths.has(k)&&!segments.some(({r})=>r.l>0||r.sharedEdgePaint))roadSearch.delete(k);
      }
    }
    function sharedRoad(x,z,owner,y,ux=0,uz=0,tip=false){
      for(const {a,b,r} of roadSearch.get(cell(x)+'/'+cell(z))||[]){
        if(r===owner)continue;
        if(r.fork&&!inside([x,z],r.fork.outline))continue;
        const dx=b[0]-a[0],dz=b[1]-a[1],t=limit(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
        // The neighbouring, opposing span has its own rim. Keep the median visible.
        if(owner.medianRail&&r.medianRail&&ux*dx+uz*dz<-.8*Math.hypot(dx,dz))continue;
        const gap=Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);
        if(gap>r.w/2+(tip?-.45:1.25))continue;
        // A neighbouring way's rounded search cap is not a traffic lane.
        // Don't punch holes in the outside fence at a continuous join.
        if((t===0||t===1)&&owner.l>0&&r.l>0&&gap>r.w/2-.05)continue;
        if(Math.abs(height.surface(x,z,r.l,r.id)-y)<1.2)return true;
      }
      return false;
    }
    // A yellow kerb line ends at a branch while the slip and through roads
    // still share pavement. Keep the outer lines on both sides of the fork.
    const mouths=new Map();
    for(const r of map.roads.filter(r=>r.portal))for(let i=1;i<r.portal.length;i++){
      const a=r.portal[i-1],b=r.portal[i];
      if(a[6]===1&&b[6]===1)continue;
      const pad=Math.max(a[7],b[7])+1;
      for(let u=cell(Math.min(a[0],b[0])-pad);u<=cell(Math.max(a[0],b[0])+pad);u++)
        for(let v=cell(Math.min(a[1],b[1])-pad);v<=cell(Math.max(a[1],b[1])+pad);v++){
          const k=u+'/'+v;if(!mouths.has(k))mouths.set(k,[]);mouths.get(k).push({r,a,b});
        }
    }
    function sharedPortalPaint(a,b,layer,lift,side){
      const x=(a[0]+b[0])/2,z=(a[2]+b[2])/2;
      // Suppress the interior kerb markings up to the actual divider nose.
      // Underground lanes are deliberately absent from the street search.
      if(currentRoad?.forkWalls?.some(f=>f.side===side && Math.hypot(x-f.x,z-f.z)<f.reach))return true;
      const nearby=mouths.get(cell(x)+'/'+cell(z));
      if(!nearby&&!currentRoad?.sharedEdgePaint)return false;
      const y=layer?(a[1]+b[1])/2:((roadY(a[0],a[2],0)+lift)+(roadY(b[0],b[2],0)+lift))/2;
      if(currentRoad?.sharedEdgePaint&&sharedRoad(x,z,currentRoad,y))return true;
      if(!nearby)return false;
      if(currentRoad?.portal)return sharedRoad(x,z,currentRoad,y);
      return nearby.some(({a,b,r})=>{
        const dx=b[0]-a[0],dz=b[1]-a[1],t=limit(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
        return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)<lerp(a[7],b[7],t)&&Math.abs(height.surface(x,z,r.l,r.id)-y)<.55;
      });
    }
    // Clip paint to the same terrain triangles as the asphalt. A long marking
    // across a ramp or a kerb must not form a chord floating above the surface.
    function groundMark(points,shade,uvAt,lift=uvAt?.031:.025,target=bins){
      const clip=(list,distance)=>{
        const result=[];let p=list.at(-1),a=distance(p);
        for(const q of list){const b=distance(q);
          if((a<0)!==(b<0)){const t=a/(a-b);result.push([lerp(p[0],q[0],t),lerp(p[1],q[1],t)]);}
          if(b>=0)result.push(q);p=q;a=b;
        }return result;
      };
      let sumX=0,sumZ=0,minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
      for(const [x,z] of points){
        sumX+=x;sumZ+=z;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);
      }
      const cx=sumX/points.length,cz=sumZ/points.length;
      const relief=map.terrain.relief,inner=relief?.inset;
      const west=map.terrain.laiChiKok;
      const onWest=west&&cx>=west.x&&cz>=west.z&&cx<=west.x+(west.nx-1)*west.step&&cz<=west.z+(west.nz-1)*west.step;
      const grid=onWest?west:map.terrain.north&&cz<relief.z?(cz>=map.terrain.join.z?map.terrain.join:map.terrain.north):inner&&cx>=inner.x&&cx<=inner.x+(inner.nx-1)*inner.step&&cz>=inner.z&&cz<=inner.z+(inner.nz-1)*inner.step?inner:relief||map.terrain;
      const step=grid.step;
      const x0=grid.x+Math.floor((minX-grid.x)/step)*step,z0=grid.z+Math.floor((minZ-grid.z)/step)*step;
      const batch=target.get(cx,cz,uvAt?1:0);
      function paint(tri){
        for(const visible of height.underpass?.surfacePaint(tri)||[tri]){
          if(window.HKNorthWorks?.excavated(visible.reduce((v,p)=>v+p[0],0)/visible.length,visible.reduce((v,p)=>v+p[1],0)/visible.length))continue;
          const start=batch.p.length/3;
          for(const p of visible){
            const uv=uvAt?.(p[0],p[1]);
            batch.xyz(p[0],height(p[0],p[1])+lift,p[1],uv?.[0]??0,uv?.[1]??0,shade);
          }
          for(let q=1;q<visible.length-1;q++)batch.idx.push(start,start+q,start+q+1);
        }
      }
      // Most short dashes already lie on one terrain triangle. Their original
      // polygon is exactly the result of clipping against that triangle.
      if(maxX<=x0+step&&maxZ<=z0+step){
        const diagonal=x0+z0+step;
        if(points.every(p=>p[0]+p[1]<=diagonal)||points.every(p=>p[0]+p[1]>=diagonal)){paint(points);return;}
      }
      for(let x=x0;x<maxX;x+=step)for(let z=z0;z<maxZ;z+=step){
        let row=points;
        for(const test of [p=>p[0]-x,p=>x+step-p[0],p=>p[1]-z,p=>z+step-p[1]]){row=clip(row,test);if(row.length<3)break;}
        if(row.length<3)continue;
        for(const sign of [1,-1]){
          const tri=clip(row,p=>(step-(p[0]-x)-(p[1]-z))*sign);
          if(tri.length>=3)paint(tri);
        }
      }
    }
    // Ribbons share mitred vertices on curves. Short subdivisions follow the DEM.
    function ribbon(a,b,na,nb,left,right,lift,shade,layer=0){
      if(layer===0&&lift<.13&&!currentRoad?.taxiLane&&!currentRoad?.edgePavement)return;
      const detailed=layer>0&&currentRoad?.surveyMesh;
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(length/(detailed?1.4:4)));
      const batch=bins.get((a[0]+b[0])/2,(a[1]+b[1])/2,0);
      let lastA,lastB,previous;
      const strips=detailed?Math.max(1,Math.ceil(Math.abs(right-left)/1.4)):1;
      for(let i=0;i<=n;i++){
        const t=i/n,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t),nx=lerp(na[0],nb[0],t),nz=lerp(na[1],nb[1],t);
        const outer=(currentRoad?.w||0)/2+.43;
        const fit=off=>layer>0?off*(height.deckEdge?.(x,z,currentRoad.id,off,outer)??outer)/outer:off;
        const l=fit(left),r=fit(right),ax=x+nx*l,az=z+nz*l,bx=x+nx*r,bz=z+nz*r;
        const offset=layer?(lift<.02?-.010:lift<.13?.004:.019):lift;
        // Ground paint samples elevation after clipping to terrain triangles.
        const pa=[ax,layer?roadY(ax,az,layer)+offset:0,az],pb=[bx,layer?roadY(bx,bz,layer)+offset:0,bz];
        const shared=i&&shade===yellow&&(layer>0?
          sharedRoad((lastA[0]+ax)*.5,(lastA[2]+az)*.5,currentRoad,(lastA[1]+pa[1])*.5,(b[0]-a[0])/length,(b[1]-a[1])/length):
          sharedPortalPaint(lastA,pa,layer,lift,left>0?1:0));
        let row;
        if(strips>1){
          row=Array.from({length:strips+1},(_,k)=>{
            if(!k)return pa;if(k===strips)return pb;
            const xx=lerp(ax,bx,k/strips),zz=lerp(az,bz,k/strips);
            return [xx,roadY(xx,zz,layer)+offset,zz];
          });
        }
        if(i&&!shared){
          if(row){for(let k=1;k<=strips;k++)batch.quad(previous[k-1],previous[k],row[k],row[k-1],shade);}
          else if(layer===0)groundMark([lastA,lastB,pb,pa].map(p=>[p[0],p[2]]),shade,undefined,lift<.02?.008:lift<.13?.016:.025);
          else batch.quad(lastA,lastB,pb,pa,shade);
        }lastA=pa;lastB=pb;previous=row;
      }
    }
    function rect(x,z,dx,dz,halfLength,halfWidth,off,col,l=0,lift=.14){
      const n=[-dz,dx];ribbon([x-dx*halfLength,z-dz*halfLength],[x+dx*halfLength,z+dz*halfLength],n,n,off-halfWidth,off+halfWidth,lift,col,l);
    }
    const deckIds=new Set(map.terrain.relief?.decks.map(d=>d.id));
    const normalsByRoad=new Map();
    function drawSection(section,fixtures){
      const [id,first,last,startOffset]=section,r=map.roads[id];
      currentRoad=r;
      if(r.fork){forkDeck(r,height,bins.get(...r.p[0],0));return;}
      const p=r.p,w=r.w*.5,lanes=r.lanes||Math.max(1,Math.round(r.w/3.45));
      if(r.platformOutline&&first===1){
        const outline=r.platformOutline,poly=outline.map(([x,z])=>new T.Vector2(x,z));
        const batch=bins.get(...outline[0],0),y=roadY(...outline[0],r.l);
        const top=color('#818583'),soffit=color('#777d7b');
        for(const [a,b,c] of T.ShapeUtils.triangulateShape(poly,[])){
          for(const [dy,col,order] of [[-.04,top,[c,b,a]],[-.70,soffit,[a,b,c]]]){
            const start=batch.p.length/3;
            for(const j of order)batch.vert([poly[j].x,y+dy,poly[j].y],0,0,col);
            batch.idx.push(start,start+1,start+2);
          }
        }
      }
      let normals=normalsByRoad.get(r);
      if(!normals){
        normals=p.map((a,i)=>{
          const pre=p[Math.max(0,i-1)],post=p[Math.min(p.length-1,i+1)],n0=new T.Vector2(-(a[1]-pre[1]),a[0]-pre[0]).normalize(),n1=new T.Vector2(-(post[1]-a[1]),post[0]-a[0]).normalize();
          const mid=n0.clone().add(n1).normalize(),scale=1/Math.max(.65,Math.abs(mid.dot(i===0?n1:n0)));return [mid.x*scale,mid.y*scale];
        });
        normalsByRoad.set(r,normals);
      }
      let offset=startOffset;
      for(let i=first;i<=last;i++){
        const a=p[i-1],b=p[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.08)continue;
        const ux=dx/len,uz=dz/len,na=normals[i-1],nb=normals[i],j0=pointsByKey.get(key(a))>=3,j1=pointsByKey.get(key(b))>=3;
        const side=r.l>0?.43:r.cls==='service'?.5:1.45;
        if(!r.portal&&!r.tunnelPavement&&!window.HKWestTunnels?.ids.has(r.id)){
          // Elevated shoulders sit under the rail. At a merge the two decks
          // overlap and exposed shoulders must read as continuous asphalt.
          ribbon(a,b,na,nb,-w-side,w+side,.01,r.l>0?roadCol:curb,r.l);
          ribbon(a,b,na,nb,-w,w,.084,r.cls==='service'?minorCol:roadCol,r.l);
        }
        if(r.l>0&&deckIds.has(r.id)){
          const edge=w+side,batch=bins.get((a[0]+b[0])/2,(a[1]+b[1])/2,0),count=Math.ceil(len/3);
          const slab=color('#848b89'),girder=color('#707977'), parapet=color('#aeb3af');
          let prev=null;
          for(let q=0;q<=count;q++){
            const t=q/count,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t),nx=lerp(na[0],nb[0],t),nz=lerp(na[1],nb[1],t);
            const row=[-1,1].map(s=>{
              const rim=height.deckEdge?.(x,z,r.id,s,edge)??edge,xx=x+s*nx*rim,zz=z+s*nz*rim,top=roadY(xx,zz,r.l)-.011;
              const thick=.72,inner=(rim-(r.thinRailSide===s ? .14 : .42))*s,lip=(rim+.04)*s;
              // A short wall may have its tip across a lane while its centre
              // is already clear (steep, oblique merges at Metropolis Drive).
              const blocked=sharedRoad(xx,zz,r,top,ux,uz,true);
              return {blocked,low:[xx,top-thick,zz],top:[xx,top,zz],rail:[xx,top+.88,zz],
                inner:[x+nx*inner,top+.88,z+nz*inner],toe:[x+nx*inner,top+.03,z+nz*inner],
                beam:[x+nx*inner,top-thick-.36,z+nz*inner],lip:[x+nx*lip,top-thick-.22,z+nz*lip]};
            });
            if(prev){
              batch.quad(prev[0].low,prev[1].low,row[1].low,row[0].low,slab);
              for(const k of [0,1]){
                const mid=prev[k].top.map((v,i)=>(v+row[k].top[i])*.5);
                if(r.railOpenings?.some(([x,z,radius])=>Math.hypot(mid[0]-x,mid[2]-z)<radius))continue;
                if(r.railEndZ!==undefined&&mid[2]>r.railEndZ)continue;
                if(row[k].blocked||prev[k].blocked||sharedRoad(mid[0],mid[2],r,mid[1],ux,uz)||inJunction(r,mid[0],mid[2]))continue;
                if(mid[1]>13.2&&mid[1]<14.95&&inTerrace(mid[0],mid[2]))continue;
                batch.quad(prev[k].top,row[k].top,row[k].low,prev[k].low,girder);
                batch.quad(prev[k].rail,row[k].rail,row[k].top,prev[k].top,parapet);
                batch.quad(prev[k].inner,row[k].inner,row[k].rail,prev[k].rail,curb);
                batch.quad(prev[k].toe,row[k].toe,row[k].inner,prev[k].inner,parapet);
                if(q%3===1){
                  const u=k===0?1:-1,inset=r.thinRailSide===-u ? .148 : .428,px=mid[0]+nx*inset*u,pz=mid[2]+nz*inset*u;
                  fixtures.add('box',px,mid[1]+.67,pz,.24,.095,.025,'#dfc379',-Math.atan2(uz,ux));
                }
                batch.quad(prev[k].low,row[k].low,row[k].lip,prev[k].lip,girder);
                batch.quad(prev[k].lip,row[k].lip,row[k].beam,prev[k].beam,slab);
              }
            }
            prev=row;
          }
        }
        // Round road ends fill the joining wedges at intersections.
        if(r.l>0&&(j0||j1)){
          for(const end of [j0?a:null,j1?b:null])if(end){const batch=bins.get(...end,0),idx=batch.p.length/3;batch.vert([end[0],roadY(...end,r.l)+.006,end[1]],0,0,roadCol);
            for(let q=0;q<=12;q++){const t=q/12*TAU,x=end[0]+Math.cos(t)*w,z=end[1]+Math.sin(t)*w;batch.vert([x,roadY(x,z,r.l)+.006,z],0,0,roadCol);if(q)batch.idx.push(idx,idx+q+1,idx+q);}
          }
        }
        const cut=cornerCuts?.get(r)?.[i];
        const skipStart=Math.max(cut?.[0]||0,j0?Math.max(4,w*.9):0);
        const skipEnd=Math.max(cut?.[1]||0,j1?Math.max(4,w*.9):0);
        if(lanes>=2){
          for(let d=1.35+((8.4-offset%8.4)%8.4);d<len-.5;d+=8.4){if(d<skipStart||d>len-skipEnd)continue;
            for(let k=1;k<lanes;k++){
              const off=-w+r.w*k/lanes,px=a[0]+ux*d-uz*off,pz=a[1]+uz*d+ux*off;
              if(r.l||!crosswalks.overlaps(px,pz,1.38))rect(px,pz,ux,uz,Math.min(1.38,d-(cut?.[0]||0),len-d-(cut?.[1]||0)),.075,0,mark,r.l);
            }
          }
        }
        if(r.cls!=='service'&&(!r.l||len>2.8)){
          const s=Math.min(len,skipStart),e=forkNodes.has(key(b))?len:Math.max(0,len-skipEnd);
          if(e-s>(r.l?1.5:.08)){
            const pa=[a[0]+ux*s,a[1]+uz*s],pb=[a[0]+ux*e,a[1]+uz*e];
            const normalAt=t=>r.l?[-uz,ux]:[lerp(na[0],nb[0],t),lerp(na[1],nb[1],t)];
            const start=normalAt(s/len),end=normalAt(e/len);
            for(const side of [-1,1]){
              const off=side*(w-.29);
              if(junctions.has(r.id)&&(inJunction(r,(pa[0]+pb[0])/2,(pa[1]+pb[1])/2)||sharedRoad((pa[0]+pb[0])/2+start[0]*off,(pa[1]+pb[1])/2+start[1]*off,r,roadY(...pa,r.l))))continue;
              ribbon(pa,pb,start,end,off-.057,off+.057,.138,yellow,r.l);
              if(lanes>=2&&r.cls!=='residential')ribbon(pa,pb,start,end,off-side*.21-.05,off-side*.21+.05,.138,yellow,r.l);
            }
          }
        }
        if(lanes>=2&&len>26&&r.cls!=='service'&&(!cut||len/2>Math.max(skipStart,skipEnd)+2)){
          const direction=r.one===-1?-1:1,nn=[-uz,ux],off=(r.one?direction*(r.w/lanes*.5-w):-w*.52),d=len*.50;
          const x=a[0]+ux*d+nn[0]*off,z=a[1]+uz*d+nn[1]*off,bb=bins.get(x,z,0);
          function xy(u,v){const xx=x+ux*u*direction+nn[0]*v,zz=z+uz*u*direction+nn[1]*v;return [xx,roadY(xx,zz,r.l)+.024,zz];}
          const shaft=[xy(-1.9,-.12),xy(-1.9,.12),xy(.18,.12),xy(.18,-.12)],tip=[xy(1.65,0),xy(-.08,-.62),xy(-.08,.62)];
          if(!r.l){if(!crosswalks.overlaps(x,z,2))for(const face of [shaft,tip])groundMark(face.map(p=>[p[0],p[2]]),mark);}
          else{bb.quad(...shaft,mark);const index=bb.p.length/3;for(const q of tip)bb.vert(q,0,0,mark);bb.idx.push(index,index+1,index+2);}
        }
        offset+=len;
      }
      return offset;
    }
    if(bake){
      releaseSearch(); // Apply the same lookup lifetime as late-loaded geometry.
      const tiles=HKRoadTiles.partition(map.roads);
      for(const [index,tile] of tiles.entries()){
        const mesh=new Batch(),reflectors=[];
        bins={get:()=>mesh};
        for(const section of tile.sections){
          if(HKRoadTiles.bakeDeck(map.roads[section[0]]))
            drawSection(section,{add:(shape,x,y,z,w,h,d,shade,angle)=>reflectors.push(x,y,z,angle)});
        }
        if(mesh.idx.length)bake(index,mesh,reflectors);
      }
      return;
    }
    // Complete the fans between the differently oriented ends of adjoining ways.
    const byRoad=new Map(map.roads.map(r=>[r.id,r]));
    for(const j of window.HKHungHom?.stationJunctions||[]){
      const r=byRoad.get(j.ids[0]);if(!r)continue;
      const y=height.surface(j.x,j.z,r.l,r.id)-.012,batch=bins.get(j.x,j.z,0);
      const index=batch.p.length/3;
      batch.vert([j.x,y,j.z],0,0,roadCol);
      const nearest=j.ids.map(id=>byRoad.get(id)).filter(Boolean);
      for(const [x,z] of j.p){
        let owner=r,gap=Infinity;
        for(const peer of nearest)for(let k=1;k<peer.p.length;k++){
          const a=peer.p[k-1],b=peer.p[k],dx=b[0]-a[0],dz=b[1]-a[1];
          const t=limit(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
          const dist=Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);
          if(dist<gap){gap=dist;owner=peer;}
        }
        batch.vert([x,height.surface(x,z,owner.l,owner.id)-.012,z],0,0,roadCol);
      }
      for(let k=0;k<j.p.length;k++)batch.idx.push(index,index+1+k,index+1+(k+1)%j.p.length);
    }
    for(const [x,z,survey,angle,width,id,fitLayer,footing] of map.terrain.relief?.piers||[]){
      const deck=fitLayer?height.surface(x,z,fitLayer,id):survey;
      const bottom=footing??(height(x,z)-.18),top=deck-.78,shaft=top-bottom-.48;
      if(shaft<1.1)continue;
      props.add('box',x,bottom+shaft/2,z,1.16,shaft,1.5,'#90958e',angle);
      props.add('box',x,top-.24,z,1.38,.48,width,'#92978e',angle);
      for(const side of [-1,1]){
        const across=side*width*.29;
        props.add('box',x+Math.sin(angle)*across,top+.055,z+Math.cos(angle)*across,.82,.12,.64,'#4e5753',angle);
      }
    }
    for(const rank of stands)HKTaxiStands.paint(rank,groundMark,color);
    byRoad.clear();
    const white=color('#f2eee1');
    const cached=map===window.HKMAP&&window.HKStreetLayout;
    const tiles=cached?.roadTiles&&cached.signature===HKTraffic.signature(map)?cached.roadTiles:HKRoadTiles.partition(map.roads);
    const paint=HKScenery.compact?HKRoadTiles.crossingTiles(map.roads,tiles,crosswalks.sites):null;
    const inks={amber:color('#ffcb32'),white,stud:color('#e3e6e0'),refuge:curb};
    HKCrosswalks.draw(paint?{sites:paint.fixed,diagonals:crosswalks.diagonals}:crosswalks,groundMark,inks,props,height);
    currentRoad=null;
    for(const h of signals.heads)rect(h.x,h.z,h.dx,h.dz,.10,Math.max(.55,h.width/2-.24),0,white);
    const letters=new T.MeshLambertMaterial({map:canvasTexture(1024,512,HKCrosswalks.stencil),alphaTest:.32,side:T.DoubleSide});
    const materials=[mat,letters];
    const paintStart=scene.children.length;
    bins.build(materials,scene);
    for(let i=paintStart;i<scene.children.length;i++)scene.children[i].userData.streetDetail=true;
    const localRoadGroups=new Map();
    const updateRoads=HKRoadTiles.stream(tiles,function* drawTile(tile,index){
      const parent=new T.Group();
      scene.add(parent);localRoadGroups.set(index,parent);
      const surface=new Batch(false),localBins={get:()=>surface};
      let reflectors;
      const fixtures={add(...row){reflectors??=instances(parent);reflectors.add(...row);}};
      const deck=decks?.get(index);
      if(deck)HKRoadTiles.addDeck(deck,mat,parent,fixtures);
      for(const section of tile.sections){
        if(deck&&HKRoadTiles.bakeDeck(map.roads[section[0]]))continue;
        // Dense ramps can contain dozens of segments. Return to the frame
        // scheduler between them without restarting lane-marking distances.
        const [id,first,last,start]=section;
        let offset=start;
        const fork=map.roads[id].fork;
        for(let i=first;i<=last;i++){
          const sharedBins=bins;bins=localBins;
          offset=drawSection(fork?section:[id,i,i,offset],fixtures);
          bins=sharedBins;
          yield;
          if(fork)break;
        }
      }
      // Build local paint in the road job, including tiles with baked decks.
      // Never leave a shared batch bound across a yield or cancellation.
      const sites=paint?.local.get(tile);
      if(sites){
        const words=new Batch(),target={get:(x,z,k)=>k?words:surface};
        const mark=(p,shade,uv)=>groundMark(p,shade,uv,undefined,target);
        for(const site of sites){
          HKCrosswalks.draw({sites:[site],diagonals:[]},mark,inks,fixtures,height);
          yield;
        }
        words.mesh(letters,parent);
      }
      surface.mesh(mat,parent);reflectors?.flush();
      parent.updateMatrixWorld(true);parent.matrixWorldAutoUpdate=false;
    },{radius:HKRoadTiles.drivingRadius,
      // Asphalt is already present on the ground sheet. Subpixel paint on
      // distant surface streets can wait; bridges and portals keep their full silhouette.
      tileRadius:(tile,range,inspecting)=>tile.paintOnly&&!HKScenery.compact&&!inspecting?Math.min(range,500):range,
      firstRadius:HKScenery.compact?165:320,release(index){
      HKScenery.removeGroup(localRoadGroups.get(index));
      localRoadGroups.delete(index);
    }});
    return {nearest,releaseSearch,updateRoads,streetLights:HKStreetLights.build(map,height,scene,props,hasSpace,sharedRoad)};
  }
  // Temporary index shared by the seawall and planting. A bore can sit above, below or across
  // the terrain sheet at its mouth. Compare the plant volume with the lined
  // passage, leaving real trees over deep tunnels undisturbed.
  function tunnelClearance(roads,height){
    const bins=new Map(),cell=x=>Math.floor(x/40),key=(i,j)=>i*65536+j;
    for(const r of roads){
      if(!(r.l<0))continue;
      const p=r.portal||r.profile||r.p;
      const radius=i=>r.liningWidths?.[i]??r.liningEnds?.[i]?.[2]??r.portal?.[i]?.[7]??(r.w*.5+.2);
      for(let i=1;i<p.length;i++){
        const a=p[i-1],b=p[i],w=Math.max(radius(i-1),radius(i)),pad=w+6;
        const row={r,a,b,w};
        for(let u=cell(Math.min(a[0],b[0])-pad);u<=cell(Math.max(a[0],b[0])+pad);u++)
          for(let v=cell(Math.min(a[1],b[1])-pad);v<=cell(Math.max(a[1],b[1])+pad);v++){
            const k=key(u,v);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(row);
          }
      }
    }
    const inTunnel=(x,y,z,h)=>{
      const rows=bins.get(key(cell(x),cell(z)));if(!rows)return false;
      for(const {r,a,b,w} of rows){
        const dx=b[0]-a[0],dz=b[1]-a[1],t=limit(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
        const px=a[0]+dx*t,pz=a[1]+dz*t;
        if((x-px)**2+(z-pz)**2>(w+h*.45)**2)continue;
        const floor=height.surface(px,pz,r.l,r.id);
        if(y-.05*h<=floor+5.65&&y+h*1.06>=floor-.12)return true;
      }
      return false;
    };
    // A shoreline can cross a shallow tube several times. Test the entire
    // wall span (at most 7 m) against the same profiles used by north.js.
    // Keep the exposed part of the quay above the 5.55 m tunnel crown.
    inTunnel.seaWallBase=(p,q)=>{
      const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;
      const rows=bins.get(key(cell(x),cell(z)));
      let bottom=-1;
      if(!rows)return bottom;
      const radius=Math.hypot(q[0]-x,q[1]-z);
      for(const {r,a,b,w} of rows){
        if(!r.covered||r.boreStation===undefined)continue;
        const dx=b[0]-a[0],dz=b[1]-a[1],t=limit(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
        if((x-a[0]-dx*t)**2+(z-a[1]-dz*t)**2<=(w+radius)**2)
          bottom=Math.max(bottom,Math.max(a[2],b[2])+5.65);
      }
      return bottom;
    };
    return inTunnel;
  }
  function greenery(map,height,nearest,props,hasSpace,life,registerPost,inTunnel){
    const rand=rng(489),podium=map.elementsDeck;
    const deckBounds=podium&&new T.Box2().setFromPoints(podium.p.map(p=>new T.Vector2(...p)));
    function tree(x,z,scale,planted=false){
      const r=nearest(x,z);if(r&&r.dist<r.r.w*.53+.9)return;
      const y=height(x,z),h=scale*(5+rand()*3.1),shade=rand();
      if(deckBounds&&x>=deckBounds.min.x&&x<=deckBounds.max.x&&z>=deckBounds.min.y&&z<=deckBounds.max.y&&inside([x,z],podium.p))return;
      const garden=window.HKKowloonGarden;
      if(garden&&z< -3900&&x>1760&&x<2230&&(inside([x,z],garden.templeTerrace)||garden.features.some(f=>inside([x,z],f.p))))return;
      if(x> -3260&&x< -3000&&z> -4350&&z< -4170&&window.HKLaiChiKokSites?.garden.some(f=>inside([x,z],f.p)))return;
      if(window.HKKennedyTown?.onIsland(x,z)&&(HKKennedyTownSites.onTrack(x,z)||
        HKKennedyTownSites.pitches.some(q=>inside([x,z],q.p))||HKKennedyTownSites.pools.some(q=>inside([x,z],q.p))))return;
      if(window.HKTszWanShanSites?.clearPlanting?.(x,z)||window.HKDiamondHillSites?.clearPlanting?.(x,z)||!hasSpace(x,z)||window.HKDetails?.clearPlanting(x,z)||window.HKShekKipMeiParks?.onCourt?.(x,z)||window.HKSanPoKongSites?.onCourt?.(x,z)||window.HKLokFuSites?.onCourt?.(x,z)||window.HKLaiChiKokParks?.onCourt?.(x,z))return;
      if([[-1,0],[1,0],[0,1],[0,-1],[0,0]].some(([a,b])=>(height.overhead(x+a*h*.33,z+b*h*.33)??Infinity)<y+h*1.12))return;
      // Preserve the seeded layout and the original trunk collider.
      const a=rand()*TAU,w=.82+rand()*.24,patch=rand();
      // Keep the approach to the Tam Kung temple stair clear. Do this
      // after consuming the tree seed so the next street stays unchanged.
      if((x-1637)**2+(z-2893)**2<4.3**2||inTunnel(x,y,z,h))return;
      if(window.HKMetro?.clearTree(x,y,z,h))return;
      if(x> -1940&&x< -1730&&z> -4650&&z< -4440&&window.HKCheungShaWanModels?.onTrack(x,z))return;
      if(x> -980&&x<400&&z> -5750&&z< -4780&&window.HKTaiWoModels?.clear(x,z))return;
      if(x>260&&x<620&&z> -4560&&z< -3660&&window.HKYauYatModels?.clear(x,z))return;
      if(x>195&&x<395&&window.HKMKModels?.onPitch(x,z))return;
      if(x>690&&x<930&&z> -1580&&z< -1150&&window.HKYTMModels?.clearTree(x,z))return;
      if(x< -400&&x> -900&&window.HKTaiModels?.clearTree(x,z))return;
      if(((x>620&&x<826)||(x> -49&&x<20))&&window.HKTsimModels?.inPool(x,z))return;
      if(window.HKKwunTongSites&&x>4938&&x<4962&&(x-4950)**2+(z+1665)**2<75)return;
      if(window.HKJordanValleySites&&x>4910&&x<5064&&z> -3230&&z< -3060){
        if(Math.abs(z+3169+(x-4982)*.723)<20)return;
        if(Math.abs(.82*(x-5030)-.573*(z+3094))<30&&Math.abs(.573*(x-5030)+.82*(z+3094))<18)return;
      }
      if(x>3700&&x<4300&&z> -3555&&z< -3290&&window.HKKowloonBaySites?.courts.some(([,ring])=>inside([x,z],ring)))return;
      if(x>3648&&window.HKNorthPoint?.clearTree(x,z))return;
      if(z>2300&&window.HKWanNine?.clearTree(x,z))return;
      if(window.HKSaiYingPun?.clearTree(x,z))return;
      if(window.HKShekTongTsui?.clearTree(x,z))return;
      if(window.HKCausewayRenew?.clearTree(x,z)||window.HKWanChaiRenew?.clearTree(x,z)||window.HKKennedyRenew?.clearTree(x,z)||window.HKWestRidges?.clearTree(x,z)||window.HKMidFive?.clearTree(x,z))return;
      if(window.HKWTSEightModels?.clearTree(x,z))return;
      if(window.HKNgauChiWanModels?.clearTree(x,z))return;
      if(window.HKFourShunModels?.clearTree(x,z))return;
      if(window.HKKowloonSevenModels?.clearTree(x,z)||window.HKKowloonElevenModels?.clearTree(x,z)||window.HKWongTaiSinModels?.clearTree(x,z)||window.HKSanPoKongModels?.clearTree(x,z)||window.HKDiamondHillModels?.clearTree(x,z)||window.HKLokFuRenew?.clearTree(x,z)||window.HKKaiTakModels?.clearTree(x,z)||window.HKHMTModels?.clearTree(x,z)||window.HKTKWModels?.clearTree(x,z)||window.HKHungRenew?.clearTree(x,z)||window.HKSSPSixModels?.clearTree(x,z))return;
      registerPost('pole',x,y+h*.33,z,.13*scale,h*.65,.13*scale);
      life.tree(x,y,z,h,shade,a,w);
      if(!planted&&patch<.62){
        for(const sign of [-1,1]){
          const xx=x+Math.cos(a)*.89*sign,zz=z+Math.sin(a)*.89*sign;
          if(!hasSpace(xx,zz)||hasSpace(xx,zz,true))continue;
          const r=.57+patch*.4;
          props.add('leaf',xx,height(xx,zz)+.176,zz,r,.49,r*.81,sign>0?'#689646':'#45805a',a);
        }
      }
    }
    for(const [x,z] of map.nodes?.trees||[])tree(x,z,.83+rand()*.35,true);
    for(const park of map.parks){
      const p=park.p,xx=p.map(v=>v[0]),zz=p.map(v=>v[1]),x0=Math.min(...xx),x1=Math.max(...xx),z0=Math.min(...zz),z1=Math.max(...zz);
      const woodland=park.kind==='wood'||park.kind==='forest', count=Math.min(1700,Math.ceil((x1-x0)*(z1-z0)/(woodland?113:410)));
      for(let i=0;i<count;i++){const x=lerp(x0,x1,rand()),z=lerp(z0,z1,rand());if(inside([x,z],p)&&!(park.holes||[]).some(h=>inside([x,z],h)))tree(x,z,.8+rand()*.45);}
    }
    // Keep all existing seeded street trees stable. Only their extra hillside
    // neighbours use the surveyed roadside belt and the same instanced crowns.
    for(const [x,z] of window.HKKennedyTown?.hillTrees||[])tree(x,z,1.06+rand()*.48,true);
    for(const [x,z] of window.HKYauYatModels?.trees||[])tree(x,z,.78+rand()*.24,true);
    for(const [x,z] of window.HKTaiWoModels?.trees||[])tree(x,z,.84+rand()*.26,true);
    for(const [x,z] of window.HKCheungShaWanModels?.trees||[])tree(x,z,.75+rand()*.22,true);
    for(const [x,z] of window.HKStonecutters?.hillTrees||[])tree(x,z,1.06+rand()*.41,true);
  }
  // Check the full painted junction, including the blended approach widths.
  function pedestrianSpace(map,ribbons,height){
    // 32 m cells. Both axes are well within +/-32768 cells on the city map.
    const cellKey=(i,j)=>i*65536+j, cell=(x,z)=>cellKey(Math.floor(x/32),Math.floor(z/32)), grid=new Map();
    // Cells share offsets into one double-precision table, even across district seams.
    // Share the end point of each segment with the next. Each point stores
    // x, z, road half-width, furniture width, and paved width.
    const stride=5, count=ribbons.reduce((n,{v})=>n+v.length,0);
    const data=new Float64Array(count*stride);
    let offset=0;
    const radius=.45;
    for(const {v,s:walkWidth,arcade} of ribbons){
      // Pave up to the Nathan Road shopfronts without widening the street furniture zone.
      const finish=arcade?6.8:walkWidth;
      for(let i=0;i<v.length;i++){
        const [bx,bz,bw]=v[i],item=offset-stride;
        data[offset++]=bx;data[offset++]=bz;data[offset++]=bw;
        data[offset++]=walkWidth;data[offset++]=finish;
        if(!i)continue;
        const [ax,az,aw]=v[i-1],reach=Math.max(aw,bw)+finish+radius;
        for(let ix=Math.floor((Math.min(ax,bx)-reach)/32);ix<=Math.floor((Math.max(ax,bx)+reach)/32);ix++){
          for(let iz=Math.floor((Math.min(az,bz)-reach)/32);iz<=Math.floor((Math.max(az,bz)+reach)/32);iz++){
            const key=cellKey(ix,iz);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(item);
          }
        }
      }
    }
    const land=[...map.land,...map.piers];
    const buildings=new Map();
    for(const b of map.buildings){
      const xs=b.p.map(p=>p[0]),zs=b.p.map(p=>p[1]);
      const item={b,minX:Math.min(...xs)-radius,maxX:Math.max(...xs)+radius,minZ:Math.min(...zs)-radius,maxZ:Math.max(...zs)+radius};
      for(let ix=Math.floor(item.minX/32);ix<=Math.floor(item.maxX/32);ix++)
        for(let iz=Math.floor(item.minZ/32);iz<=Math.floor(item.maxZ/32);iz++){
          const key=cellKey(ix,iz);
          if(!buildings.has(key))buildings.set(key,[]);
          buildings.get(key).push(item);
        }
    }
    const contains=(area,p)=>inside(p,area.p)&&!(area.holes||[]).some(h=>inside(p,h));
    function allows(x,z,walkwayOnly=false){
      if(height.underpass?.blocks(x,z,0,.95))return false;
      let onWalkway=false;
      const deck=height.overhead?.(x,z);
      if(deck!==undefined&&deck<height(x,z)+2.3)return false;
      for(const i of grid.get(cell(x,z))||[]){
        const j=i+stride,rx=x-data[i],rz=z-data[i+1],dx=data[j]-data[i],dz=data[j+1]-data[i+1];
        const half=Math.max(data[i+2],data[j+2]);
        const t=limit((rx*dx+rz*dz)/(dx*dx+dz*dz||1),0,1);
        const gap=(rx-t*dx)**2+(rz-t*dz)**2;
        if(gap<=(half+radius)**2)return false;
        if(gap<=(half+data[i+3]-.16)**2||(walkwayOnly==='promenade'&&gap<=(half+data[i+4]-.36)**2))onWalkway=true;
      }
      if(walkwayOnly&&!onWalkway)return false;
      if(!land.some(a=>contains(a,[x,z])))return false;
      for(const {b,minX,maxX,minZ,maxZ} of buildings.get(cell(x,z))||[]){
        if(x<minX||x>maxX||z<minZ||z>maxZ)continue;
        if(b.base>2&&b.basePD>height(x,z)+2)continue;
        if([[x,z],[x-radius,z-radius],[x+radius,z-radius],[x-radius,z+radius],[x+radius,z+radius]].some(p=>contains(b,p)))return false;
      }
      return true;
    }
    function query(index,x0,z0,x1,z1){
      const rows=new Set();
      for(let i=Math.floor(x0/32);i<=Math.floor(x1/32);i++)
        for(let j=Math.floor(z0/32);j<=Math.floor(z1/32);j++)
          for(const row of index.get(cellKey(i,j))||[])rows.add(row);
      return rows;
    }
    // Materialize only the local kerb paint window when it moves.
    allows.roadSegments=(...bounds)=>Array.from(query(grid,...bounds),i=>{
      const j=i+stride,ax=data[i],az=data[i+1],dx=data[j]-ax,dz=data[j+1]-az;
      return {ax,az,dx,dz,aw:data[i+2],bw:data[j+2],walkWidth:data[i+4],lengthSq:dx*dx+dz*dz};
    });
    allows.outlines=query.bind(null,buildings);
    allows.insideAt=(x,y,z,owner)=>(buildings.get(cell(x,z))||[]).some(({b})=>
      b!==owner&&!b.foundation&&y>=(b.basePD??height(x,z))&&y<=(b.top??(height(x,z)+b.h))&&contains(b,[x,z]));
    // Intersect the outward ray with actual wall edges (including courtyards).
    // This gives boxed-in lanes a bracket without putting a pole on the asphalt.
    allows.wallMount=(x,z,nx,nz,half,y)=>{
      const reach=half+4,seen=new Set();let nearest=Infinity;
      for(const d of [0,reach*.5,reach]){
        for(const {b} of buildings.get(cell(x+nx*d,z+nz*d))||[]){
          if(seen.has(b)||b.foundation)continue;seen.add(b);
          const floor=height(x,z);
          if((b.base||0)>2&&(b.basePD??(floor+b.base))>y-.3)continue;
          if((b.top??(floor+(b.h||0)))<y+.25)continue;
          for(const ring of [b.p,...(b.holes||[])]){
            for(let j=0,i=ring.length-1;j<ring.length;i=j++){
              const a=ring[i],b=ring[j],dx=b[0]-a[0],dz=b[1]-a[1],det=nx*dz-nz*dx;
              if(Math.abs(det)<.001)continue;
              const ax=a[0]-x,az=a[1]-z,t=(ax*dz-az*dx)/det,u=(ax*nz-az*nx)/det;
              if(t>=half-.35&&t<=reach&&u>=0&&u<=1)nearest=Math.min(nearest,t);
            }
          }
        }
      }
      return nearest;
    };
    return allows;
  }
  // Each streamed block owns its street-name canvases, including their GPU copies.
  function drawStreetNames(rows,parent){
    const mats=new Map(),signMeshes=new Map();
    function roadSignMaterial(text,sub){
      const key=[text,sub].join('|');if(mats.has(key))return mats.get(key);
      const scale=HKScenery.compact ? .5 : 1;
      const tex=canvasTexture(512*scale,128*scale,c=>{
        c.scale(scale,scale);
        c.fillStyle='#ebeee5';c.fillRect(0,0,512,128);
        c.fillStyle='#314340';c.fillRect(0,0,512,7);c.fillRect(0,121,512,7);
        c.textAlign='center';c.font='bold 49px "PingFang HK",sans-serif';c.fillText(text,256,58,475);
        c.font='600 33px Arial,sans-serif';c.fillText(sub,256,104,470);
      });
      const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide});mats.set(key,mat);return mat;
    }
    function sign(x,y,z,ux,uz,w,h,mat){
      if(!signMeshes.has(mat))signMeshes.set(mat,new Batch());const buf=signMeshes.get(mat),white=color('#ffffff');
      const a=[x-ux*w*.5,y-h*.5,z-uz*w*.5],b=[x+ux*w*.5,y-h*.5,z+uz*w*.5];
      buf.quad(a,b,[b[0],y+h*.5,b[2]],[a[0],y+h*.5,a[2]],white);
    }
    for(const [x,y,z,ux,uz,zh,en] of rows)sign(x,y,z,ux,uz,2.0,.49,roadSignMaterial(zh,en));
    for(const [mat,buf] of signMeshes)buf.mesh(mat,parent,false);
    const materials=[...mats.values()];
    parent.addEventListener('removed',function dispose(){
      parent.removeEventListener('removed',dispose);
      for(const mat of materials){
        const texture=mat.map;texture.dispose();mat.dispose();
        texture.image.width=texture.image.height=1;
      }
    });
  }
  function streetDetails(map,height,nearest,scene,props,hasSpace,frontages,stream,sim,life){
    const rnd=rng(593);
    const coats=['#50788b','#e8c3a8','#486b65','#bb796a','#637b93','#e1dec8','#b2a668','#7792a6'];
    function bystander(x,z,ux,uz,side,waiting=false){
      // A shift along the kerb often finds a place beyond the junction mouth.
      const spot=[[0,0],[-1.8,0],[1.8,0],[0,.85],[-3,.85],[3,.85]].map(([along,out])=>
        [x+ux*along-uz*out*side,z+uz*along+ux*out*side]).find(([px,pz])=>hasSpace(px,pz,true));
      if(!spot)return;
      [x,z]=spot;
      const h=.92+rnd()*.16,coat=coats[Math.floor(rnd()*coats.length)];
      life.pedestrian(x,z,ux,uz,side,h,coat,waiting);
    }
    const placed=[], plates=[], flags=HKDetails.atlas(.5,2), flagMesh=HKDetails.signBatch(),flagByOperator=new Map();
    const stopGroup=new T.Group();stopGroup.name='巴士站牌';stopGroup.userData.stops=[];
    const stops=[...HK_DETAIL_DATA.stops,...(window.HK_STOPS||[]),...(window.HKMongKokPlaces?.stops||[])];
    function stopFace(entry,x,y,z,ux,uz,w,h){
      for(const side of [-1,1]){
        const point=(u,v)=>[x+ux*u*side-uz*.080*side,y+v,z+uz*u*side+ux*.080*side];
        flagMesh.quad(entry,[point(-w/2,-h/2),point(w/2,-h/2),point(w/2,h/2),point(-w/2,h/2)]);
      }
    }
    for(const [x,z,name,en,kmbRoutes,stopId] of stops){
      const s=nearest(x,z);if(!s||s.r.l!==0||s.dist>19||s.r.w<4)continue;
      const side=(x-s.x)*(-s.dz)+(z-s.z)*s.dx<0?-1:1,off=(s.r.w*.5+1.15)*side;
      const px=s.x-s.dz*off,pz=s.z+s.dx*off,ux=s.dx,uz=s.dz,angle=-Math.atan2(uz,ux),y=height(px,pz);
      if(![-.48,0,.48].every(d=>hasSpace(px+ux*d,pz+uz*d))||placed.some(p=>Math.hypot(p[0]-px,p[1]-pz)<(stopId?3.3:12)))continue;
      const overhead=height.overhead?.(px,pz);if(overhead!==undefined&&overhead-y<3.4)continue;
      const record=window.HKBusStops?.[Math.round(x*10)+','+Math.round(z*10)];
      const operator=kmbRoutes?.length?'kmb':record?.[0]||'unknown';
      const routes=kmbRoutes?.length?kmbRoutes:record?.slice(1);
      const city=operator==='citybus',joint=operator==='joint';
      placed.push([px,pz]);stopGroup.userData.stops.push({x:px,z:pz,name,en,routes,stopId,operator});
      const tint=city?'#ffcc27':(operator==='kmb'||joint)?'#b63338':'#3b6964';
      props.add('pole',px,y+1.51,pz,.059,3.02,.059,'#b5b8ab');
      if(!flagByOperator.has(operator))flagByOperator.set(operator,flags.add((c,w,h)=>{
        if(city||joint){
          c.fillStyle='#ffcf26';c.fillRect(0,0,w,h);
          c.fillStyle='#133977';c.fillRect(0,h*.78,w,h*.22);
          c.fillStyle='#ce303c';c.fillRect(0,h*.72,w,h*.06);
          c.scale(w/h,1);
          HKDetails.lettering(c,joint?'九巴・城巴':'城巴',h/2,h*.29,'bold 31px','#19366b',h*.94);
          HKDetails.lettering(c,joint?'KMB / Citybus':'Citybus',h/2,h*.57,'bold 23px','#19366b',h*.94);
          return;
        }
        c.fillStyle=tint;c.beginPath();c.ellipse(w/2,h/2,w*.49,h*.48,0,0,TAU);c.fill();
        c.fillStyle='#f6f2df';c.beginPath();c.ellipse(w/2,h*.54,w*.418,h*.365,0,0,TAU);c.fill();
        c.scale(w/h,1);HKDetails.lettering(c,operator==='kmb'?'KMB':'BUS',h/2,57,'bold 33px',tint,99);
        HKDetails.lettering(c,operator==='kmb'?'九龍巴士':'巴士站',h/2,84,'bold 14px',tint,90);
      }));
      const flag=flagByOperator.get(operator);
      stopFace(flag,px,y+2.90,pz,ux,uz,.64,.66);
      plates.push({px,pz,y:y+1.99,ux,uz,tint,city,name,en,routes});
      if(rnd()<.62&&[.35,1.8,3,4.3,5.65].every(d=>[-.87,.87].every(o=>hasSpace(px+ux*d-uz*o,pz+uz*d+ux*o)))){
        const xx=px+ux*3,zz=pz+uz*3;
        for(const n of [-2.0,2.0])for(const l of [-.47,.47]){const fx=xx+ux*n-uz*l,fz=zz+uz*n+ux*l;props.add('pole',fx,height(fx,fz)+1.19,fz,.055,2.38,.055,'#818f88');}
        props.add('box',xx,y+2.46,zz,5.2,.16,1.72,'#bbc7bd',angle);
        props.add('box',xx+uz*.77*side,y+2.39,zz-ux*.77*side,5.1,.11,.10,city?'#f3c536':(operator==='kmb'||joint)?'#a43a3a':'#51776b',angle);
        props.add('box',xx,y+.49,zz,3.3,.12,.46,'#85948c',angle);
        for(const u of [-1.35,-.45,.45,1.35])props.add('box',xx+ux*u,y+.57,zz+uz*u,.05,.24,.41,'#bbc3b8',angle);
        for(const u of [-1.26,1.26])props.add('box',xx+ux*u,y+.23,zz+uz*u,.16,.46,.34,'#626e6d',angle);
        for(let d=1;d<=5;d+=.5)life.reserve(px+ux*d,pz+uz*d,.63);
        const back=.50*side;
        props.add('box',xx-uz*back,y+1.04,zz+ux*back,3.3,.07,.07,'#b2beb4',angle);
      }
      life.furniture(props,px-ux*1.72,pz-uz*1.72,ux,uz,side,0);
      for(let i=0;i<1+Math.floor(rnd()*4);i++){
        const d=1+rnd()*6.5,o=(rnd()-.4)*1.15;
        rnd(); // Preserve the original street layout seed after changing poses.
        bystander(px+ux*d-uz*o,pz+uz*d+ux*o,ux,uz,side,true);
      }
    }
    window.HKHungHom?.drawWuhuSigns(height,props,flags,flagMesh);
    flagMesh.finish(stopGroup);scene.add(stopGroup);
    // Group stop names by location, rather than survey order, so a page
    // cannot stretch across the city. Operators and Wuhu signs stay resident.
    const stopPages=HKDetails.atlas(.5,8,true);
    function paintStop({tint,city,name,en,routes}){
      return (c,w,h)=>{
        c.fillStyle='#f0eedd';c.fillRect(0,0,w,h);c.fillStyle=tint;c.fillRect(0,0,w,65);
        c.scale(w/166,1);HKDetails.lettering(c,name||'巴士站',83,23,'bold 24px',city?'#18356d':'#fff8e8',153);
        HKDetails.lettering(c,en||'BUS STOP',83,51,'bold 13px',city?'#18356d':'#f8ebdf',154);
        HKDetails.lettering(c,routes?.length?routes.slice(0,5).join('  '):'巴 士 站',83,94,'bold 26px','#283938',155);
      };
    }
    function split(rows){
      if(rows.length<=32){
        for(const stop of rows)stopFace(stopPages.add(paintStop(stop)),stop.px,stop.y,stop.pz,stop.ux,stop.uz,.83,.63);
        return;
      }
      let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
      for(const {px,pz} of rows){
        left=Math.min(left,px);right=Math.max(right,px);top=Math.min(top,pz);bottom=Math.max(bottom,pz);
      }
      rows.sort(right-left>bottom-top?(a,b)=>a.px-b.px:(a,b)=>a.pz-b.pz);
      const cut=32*Math.round(rows.length/64);
      split(rows.slice(0,cut));split(rows.slice(cut));
    }
    split(plates);
    flagMesh.finish(stopGroup);
    const byMaterial=new Map(stopGroup.children.map(mesh=>[mesh.material,mesh]));
    for(const page of stopPages.pages){
      const mesh=page.mesh=byMaterial.get(page.mat);
      mesh.geometry.computeBoundingBox();
      page.bounds=mesh.geometry.boundingBox;
      // Also covers rapid camera changes and the unrestricted inspector.
      mesh.onBeforeRender=page.ensure;
    }
    let lastX=Infinity,lastZ=Infinity,lastRange;
    function updateStops(x,z,range){
      if(lastRange===range&&Math.abs(x-lastX)<40&&Math.abs(z-lastZ)<40)return;
      lastX=x;lastZ=z;lastRange=range;
      const retain=range===undefined?1450:Math.max(1450,range+320);
      for(const page of stopPages.pages){
        const {min,max}=page.bounds,d=Math.max(min.x-x,x-max.x,min.z-z,z-max.z);
        // Match the existing 1000 m lettering cutoff, with a margin for
        // the exterior camera and movement between neighbourhood refreshes.
        page.mesh.visible=range!==undefined||d<1100;
        if(d>retain)page.release();
      }
    }
    const boardPositions=[];
    for(const [x,z] of map.nodes.crossings||[]){
      const s=nearest(x,z);if(!s||s.r.l!==0||s.r.w<6||s.dist>10)continue;
      const side=(x-s.x)*(-s.dz)+(z-s.z)*s.dx<0?-1:1,w=s.r.w*.5+1.1,ux=s.dx,uz=s.dz,angle=-Math.atan2(uz,ux),px=s.x-uz*w*side,pz=s.z+ux*w*side,y=height(px,pz);
      if(boardPositions.some(p=>Math.hypot(p[0]-px,p[1]-pz)<11))continue;boardPositions.push([px,pz]);
      if(s.r.n&&rnd()<.4&&[-1,0,1].every(d=>hasSpace(px+ux*d,pz+uz*d))){
        props.add('pole',px,y+1.28,pz,.058,2.56,.058,'#888e84');
        const rows=stream.bucket(px,pz).streetNames??=[];
        rows.push([px,y+2.17,pz,ux,uz,s.r.n,s.r.en||'']);
      }
      if(boardPositions.length%3===1)life.furniture(props,px-ux*2,pz-uz*2,ux,uz,side,1+boardPositions.length%2);
      if(rnd()<.78)bystander(px+ux*.9,pz+uz*.9,ux,uz,side);
      for(const direction of [-1,1]){const n=3+Math.floor(rnd()*4);
        for(let j=0;j<n;j++){const d=direction*(3.5+j*1.55),xx=px+ux*d,zz=pz+uz*d,yy=height(xx,zz),near=nearest(xx,zz);if(!near||![0,.52,1.04,1.55].every(q=>hasSpace(xx+ux*q*direction,zz+uz*q*direction)))break;
          props.add('pole',xx,yy+.47,zz,.041,.94,.041,'#919b92');if(j+1<n)for(const level of [.50,.90])props.add('box',xx+ux*.775*direction,yy+level,zz+uz*.775*direction,1.55,.055,.055,'#a5ada2',angle);
        }
      }
    }
    for(const b of map.buildings){
      if(window.HKMongKokStreets?.owners.has(b.id))continue;
      if(b.foundation||b.slice||(b.base||0)>2||(b.h||0)<7||window.HKKennedyTownModels?.replaces(b)||window.HKFourShunModels?.replaces(b)||window.HKYauTongModels?.replaces(b)||window.HKLamTinModels?.replaces(b)||window.HKSauMauPingModels?.replaces(b)||window.HKKwunTongModels?.replaces(b)||window.HKNgauTauKokModels?.replaces(b)||window.HKJordanValleyModels?.replaces(b)||window.HKKowloonBayModels?.replaces(b)||window.HKSaiYingPun?.replaces(b)||window.HKShekTongTsui?.replaces(b)||window.HKKennedyRenew?.replaces(b)||window.HKWTSEightModels?.replaces(b)||window.HKNgauChiWanModels?.replaces(b)||window.HKTszWanShanModels?.replaces(b)||window.HKDiamondHillModels?.replaces(b)||window.HKSanPoKongModels?.replaces(b)||window.HKWongTaiSinModels?.replaces(b)||window.HKLokFuModels?.replaces(b)||window.HKLaiChiKokModels?.replaces(b)||window.HKCheungShaWanModels?.replaces(b)||window.HKShekKipMeiModels?.replaces(b)||window.HKShamShuiPoModels?.replaces(b)||window.HKKaiTakModels?.replaces(b)||window.HKKowloonSevenModels?.replaces(b)||window.HKKowloonElevenModels?.replaces(b)||window.HKKowloonTongModels?.replaces(b)||window.HKKowloonCityModels?.replaces(b)||window.HKHoManTinModels?.replaces(b)||window.HKToKwaWanModels?.replaces(b)||window.HKHungModels?.replaces(b)||HKModels.isReplacedBuilding(b)||rnd()>.48)continue;
      const ring=b.p;let chosen=null;
      for(let i=0;i<ring.length;i++){
        const p=ring[i],q=ring[(i+1)%ring.length],dx=q[0]-p[0],dz=q[1]-p[1],len=Math.hypot(dx,dz);
        if(len<5||len>38)continue;
        const x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,s=nearest(x,z);
        if(!s||s.dist<s.r.w*.45||s.dist>s.r.w*.5+6||s.r.l!==0||s.r.w>18)continue;
        if(!chosen||s.dist<chosen.s.dist)chosen={x,z,s,dx:dx/len,dz:dz/len,len};
      }
      if(!chosen)continue;const {x,z,s,dx,dz,len}=chosen;
      const tenant=Math.floor(rnd()*HKStreetShops.tenants.length),blade=rnd()<.35;
      if(frontages.owners.has(b.id)||window.HKTsimModels?.replaces(b)||window.HKJordanModels?.replaces(b)||window.HKYauModels?.replaces(b)||window.HKMKModels?.replaces(b)||window.HKTaiWoModels?.replaces(b)||window.HKYauYatModels?.replaces(b)||window.HKSKMModels?.replaces(b)||window.HKHMTModels?.replaces(b)||window.HKTKWModels?.replaces(b)||window.HKKowloonPair?.replaces(b)||window.HKHungRenew?.replaces(b)||window.HKSSPSixModels?.replaces(b)||window.HKSSPModels?.replaces(b)||window.HKYTMModels?.replaces(b)||window.HKTaiModels?.replaces(b))continue;
      const side=dx*(s.z-z)-dz*(s.x-x)>=0?1:-1;
      const w=Math.min(len*.77,5.7),nx=-dz*side,nz=dx*side;
      const at=(u,d)=>[x+nz*u+nx*d,z-nx*u+nz*d];
      const front=[at(-w/2,.44),at(0,.44),at(w/2,.44)];
      const floor=front.map(([px,pz])=>height(px,pz));
      const y=height(x,z),base=Math.min(y,...floor)-.12;
      stream.bucket(x,z).shops.push({x,z,y,nx,nz,w,tenant,blade,base});
      // Include the display and its returns only where the whole shopfront
      // clears the road and the rank apron. Never block a through lane.
      if(front.every(([px,pz])=>hasSpace(px+nx*.6,pz+nz*.6))){
        sim.addStructure({p:[at(-w/2,0),front[0],front[2],at(w/2,0)],basePD:base,top:y+3});
      }
    }
    // Space bystanders along the broad promenade between stops.
    for(const b of frontages.bays){
      if(b.index%3!==1)continue;
      const {nx,nz,seed}=b;
      life.pedestrian(b.x+nx*2.18,b.z+nz*2.18,-nz,nx,1,.93+(seed%15)*.01,coats[seed%coats.length],false,true);
    }
    return updateStops;
  }
  function ferry(scene,x,z,rotation){
    const group=new T.Group(),mat=c=>new T.MeshLambertMaterial({color:c});
    function box(w,h,d,c,xx,y,zz){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(xx,y,zz);group.add(m);}
    function deck(w,length,y,depth,c){
      const s=new T.Shape();s.moveTo(-w/2,-length*.32);s.quadraticCurveTo(-w/2,-length*.47,0,-length/2);s.quadraticCurveTo(w/2,-length*.47,w/2,-length*.32);s.lineTo(w/2,length*.32);s.quadraticCurveTo(w/2,length*.47,0,length/2);s.quadraticCurveTo(-w/2,length*.47,-w/2,length*.32);s.closePath();const geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:5});geo.rotateX(-Math.PI/2);const mesh=new T.Mesh(geo,mat(c));mesh.position.y=y;group.add(mesh);
    }
    deck(8.5,31,-1,1.8,'#285b50');deck(8.7,31,.82,.3,'#c3b797');box(6.3,1.75,21,'#305e53',0,1.95,0);deck(8.3,28,2.85,.26,'#e1dcc7');box(6,1.5,19.4,'#456a68',0,3.85,0);
    for(const side of [-1,1])for(let i=-5;i<=5;i++)box(.13,1.65,.16,'#e6e2cf',side*3.08,3.85,i*1.75);
    deck(7.4,25,4.68,.35,'#eeead8');box(4.2,1.38,4.3,'#d3d4bd',0,5.68,-4);box(3.85,.61,.1,'#45656b',0,5.81,-6.18);box(1,1.45,1.4,'#7d785e',0,5.55,1);
    group.position.set(x,0,z);group.rotation.y=rotation;scene.add(group);return group;
  }
  function trafficLamps(system,scene,height,props,hasSpace){
    const black='#303a37',pole='#687772',faces=system.lampHeads,positions=new T.Object3D();
    // The lens faces approaching traffic. Only its front cap is visible outside the housing.
    const bulbGeometry=new T.CircleGeometry(.116,HKScenery.compact?8:12);
    if(!HKScenery.compact)bulbGeometry.attributes.position.setZ(0,.032);
    const bulbMaterial=new T.MeshBasicMaterial(),tiles=new Map();
    const on=[color('#ff554a'),color('#ffd14f'),color('#50ee95')],off=[color('#603b38'),color('#58513d'),color('#304e42')];
    for(const h of faces){
      const key=Math.floor(h.x/400)+','+Math.floor(h.z/400);
      if(!tiles.has(key))tiles.set(key,[]);
      tiles.get(key).push(h);
    }
    const signalTiles=[];
    for(const heads of tiles.values()){
      const bulbs=new T.InstancedMesh(bulbGeometry,bulbMaterial,heads.length*3);
      heads.forEach((h,i)=>{
        const dx=Math.sin(h.yaw),dz=-Math.cos(h.yaw);
        let x=h.poleX,z=h.poleZ;
        if(!hasSpace(x,z)){
          const dir=Math.atan2(z-h.z,x-h.x);
          search:for(let r=.65;r<24;r+=.7)for(const turn of [0,.45,-.45,1,-1,1.57,-1.57,2.3,-2.3,Math.PI]){
            const xx=x+Math.cos(dir+turn)*r,zz=z+Math.sin(dir+turn)*r;
            if(hasSpace(xx,zz)){x=xx;z=zz;break search;}
          }
        }
        const y=height(x,z);
        props.add('pole',x,y+1.60,z,.084,3.2,.084,pole);
        props.add('box',x,y+3.30,z,.48,1.21,.28,black,-h.yaw);
        for(let j=0;j<3;j++){
          const cy=y+3.70-j*.39;props.add('box',x-dx*.1,cy+.155,z-dz*.1,.36,.07,.40,black,-h.yaw);
          positions.position.set(x-dx*.151,cy,z-dz*.151);positions.rotation.y=-h.yaw;positions.updateMatrix();bulbs.setMatrixAt(i*3+j,positions.matrix);bulbs.setColorAt(i*3+j,off[j]);
        }
      });
      bulbs.computeBoundingSphere();bulbs.userData.streetDetail=true;scene.add(bulbs);
      signalTiles.push({bulbs,heads,cache:new Array(heads.length)});
    }
    const lineMat=new T.MeshBasicMaterial({color:0xff7366,side:T.DoubleSide,transparent:true,opacity:.8,depthWrite:false});
    const lineGeometry=new T.BufferGeometry();
    lineGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(18),3));
    lineGeometry.setIndex([0,1,2,0,2,3,0,4,5,0,5,1]);
    const line=new T.Mesh(lineGeometry,lineMat);line.frustumCulled=false;line.visible=false;scene.add(line);
    let age=1;
    return (dt,approach,eye,snap)=>{
      age+=dt;
      if(age>.13||snap||!eye){
        age=0;
        for(const {bulbs,heads,cache} of signalTiles){
          const {center,radius}=bulbs.boundingSphere;
          if(eye&&Math.hypot(eye.x-center.x,eye.z-center.z)>radius+550)continue;
          let changed=false;
          heads.forEach((h,i)=>{
            const phase=system.phaseFor(h);if(cache[i]===phase)return;cache[i]=phase;changed=true;
            const lit=[phase==='red'||phase==='redAmber',phase==='amber'||phase==='redAmber',phase==='green'];
            for(let j=0;j<3;j++)bulbs.setColorAt(i*3+j,lit[j]?on[j]:off[j]);
          });
          if(changed)bulbs.instanceColor.needsUpdate=true;
        }
      }
      line.visible=!!approach;
      if(approach){const {head:h,phase}=approach;
        const points=lineGeometry.attributes.position,half=Math.max(.8,(h.width-.42)/2);
        const dx=Math.sin(h.yaw),dz=-Math.cos(h.yaw);
        for(let i=0;i<4;i++){
          const across=(i===0||i===3)?-half:half,along=i<2?-.21:.21;
          const x=h.x-dz*across+dx*along,z=h.z+dx*across+dz*along;
          const y=height(x,z)+.10;points.setXYZ(i,x,y,z);
          if(i<2)points.setXYZ(i+4,x,y+.10,z);
        }
        points.needsUpdate=true;
        lineMat.color.set(phase==='red'?0xff7467:phase==='green'?0x6cdca2:0xffcd59);
      }
    };
  }
  function addSky(scene){
    // A two-colour ramp covers the first frame while the panorama decodes.
    const ramp=new T.DataTexture(new Uint8Array([213,223,220,255,114,164,192,255]),1,2,T.RGBAFormat);
    ramp.colorSpace=T.SRGBColorSpace;ramp.magFilter=T.LinearFilter;ramp.needsUpdate=true;
    const panorama={value:ramp},uniforms={panorama,skyHaze:{value:scene.fog.color},day:{value:1},twilight:{value:0},solar:{value:new T.Vector3(0,1,0)}};
    const material=new T.ShaderMaterial({
      side:T.BackSide,depthWrite:false,uniforms,
      vertexShader:`varying vec2 skyUV;varying vec3 ray;
        void main(){skyUV=vec2(uv.x,2.0*uv.y-1.0);ray=position;
          vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0);gl_Position=p.xyww;}`,
      fragmentShader:`uniform sampler2D panorama;uniform vec3 skyHaze;uniform float day,twilight;uniform vec3 solar;
        varying vec2 skyUV;varying vec3 ray;
        void main(){
          vec3 dir=normalize(ray),cloud=texture2D(panorama,skyUV).rgb;
          float h=clamp(dir.y,0.0,1.0),alignment=dot(dir,solar);
          float relief=dot(cloud,vec3(.22,.64,.14));
          vec3 night=mix(vec3(.025,.043,.078),vec3(.003,.009,.028),smoothstep(0.0,.85,h))*(.75+.55*relief);
          vec3 sky=mix(night,cloud,day);
          float facing=smoothstep(-.8,1.0,alignment);
          vec3 dusk=mix(vec3(.34,.19,.21),vec3(.98,.43,.18),facing);
          dusk=mix(dusk,vec3(.066,.099,.21),smoothstep(0.0,.62,h))*(.76+.52*relief);
          sky=mix(sky,dusk,twilight*.88);
          float sunlight=smoothstep(-.065,.025,solar.y);
          sky+=sunlight*vec3(1.0,.74,.43)*(.22*pow(max(alignment,0.0),56.0)+smoothstep(.99986,.99997,alignment));
          sky+=(1.0-day)*(1.0-twilight)*vec3(.75,.82,.96)*smoothstep(.99992,.99998,-alignment);
          // Fade the sub-horizon sky into the sea when its far edge is clipped.
          sky=mix(skyHaze,sky,smoothstep(-.004,.041,dir.y));
          gl_FragColor=vec4(sky,1.0);
          #include <colorspace_fragment>
        }`
    });
    new T.TextureLoader().load(HKScenery.url('day-sky.webp'),tex=>{
      tex.colorSpace=T.SRGBColorSpace;tex.wrapS=T.RepeatWrapping;
      panorama.value=tex;ramp.dispose();
    });
    const sky=new T.Mesh(new T.SphereGeometry(1,24,14),material);
    sky.name='維港日空';sky.frustumCulled=false;sky.renderOrder=1000;scene.add(sky);
    return uniforms;
  }
  function nightLighting(scene,streetLights){
    const {heads}=streetLights;
    const glow=new T.MeshBasicMaterial({color:0xffeac0,transparent:true,depthWrite:false});
    const fixtures=new T.InstancedMesh(new T.BoxGeometry(.38,.035,.91),glow,heads.length),dummy=new T.Object3D();
    heads.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.rotation.y=p.angle;dummy.updateMatrix();fixtures.setMatrixAt(i,dummy.matrix);});
    fixtures.name='街燈燈頭';fixtures.computeBoundingSphere();scene.add(fixtures);
    // A tiny soft halo keeps a thin, foreshortened lens legible at street
    // distance. Depth testing hides sources behind the actual city geometry.
    const positions=new Float32Array(heads.length*3);
    heads.forEach((p,i)=>positions.set([p.x,p.y-.035,p.z],i*3));
    const points=new T.BufferGeometry();points.setAttribute('position',new T.BufferAttribute(positions,3));
    const haloMat=new T.PointsMaterial({color:0xffdfac,size:1.1,transparent:true,depthWrite:false,
      fog:false,blending:T.AdditiveBlending,toneMapped:false});
    haloMat.onBeforeCompile=shader=>{
      shader.uniforms.hkHaze={value:scene.fog.density};
      shader.vertexShader='varying float hkHaloFade; uniform float hkHaze;\n'+shader.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
        float haze=length(mvPosition.xyz)*hkHaze;
        hkHaloFade=exp(-haze*haze);
        gl_PointSize=clamp(gl_PointSize,3.0,24.0);`);
      shader.fragmentShader='varying float hkHaloFade;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        float r=length(gl_PointCoord*2.0-1.0);
        diffuseColor.a*=hkHaloFade*(1.0-smoothstep(0.0,1.0,r))*(1.0-smoothstep(0.14,0.92,r));
        #include <opaque_fragment>`);
    };
    const halos=new T.Points(points,haloMat);halos.name='街燈光暈';scene.add(halos);
    const beam=new T.SpotLight(0xfff1d4,0,54,.51,.65,2);
    scene.add(beam,beam.target);
    const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
    const models=new Map(),lenses=[];
    let playerLens,headlightMode='auto';
    const playerMaterial=material.clone();
    function fitVehicle(model,kind){
      if(!models.has(kind)){
        const batch=new Batch();
        const custom=kind==='modely'?HKModelY:kind==='mifa7'?HKMifa7:kind==='hybrid'?HKComfortHybrid:null;
        if(custom)for(const side of [-1,1])for(const tail of [false,true]){
          const panels=custom.lampPanels(side,tail,true);
          for(const panel of panels)batch.quad(...panel,color(tail?'#ca3733':'#fff3cf'));
        }
        const lights=custom?[]:
          kind==='player'?[[.588,.687,-2.387,.28,.12],[.652,.621,2.377,.18,.074]]:
          kind==='bus'?[[.91,.77,-5.90,.33,.12],[.95,.82,5.86,.18,.16]]:
          kind==='npc-minibus'?[[.685,.803,-3.535,.298,.135],[.839,.87,3.538,.126,.105]]:
          kind==='npc-hybrid'?[[.565,.724,-2.263,.336,.16],[.674,1.066,2.251,.121,.103]]:
          kind==='npc-mifa7'?[[.70,.65,-2.493,.162,.081],[.39,1.019,2.45,.78,.04]]:
          kind==='npc-modely'?[[.628,.544,-2.42,.15,.044],[.346,.981,2.426,.692,.034]]:
          [[.55,.75,-2.25,.36,.13],[.607,.772,2.335,.31,.073]];
        for(const [x,y,z,w,h] of lights)for(const side of [-1,1]){
          const a=side*x-w/2,b=a+w,lo=y-h/2,hi=y+h/2;
          batch.quad([a,lo,z],[b,lo,z],[b,hi,z],[a,hi,z],color(z<0?'#fff3cf':'#ca3733'));
        }
        models.set(kind,batch.mesh(material,new T.Group(),false,false));
      }
      streetLights.bind(model);
      if(kind==='player'||kind==='hybrid'||kind==='mifa7'||kind==='modely'){
        playerLens??=new T.Mesh(models.get(kind).geometry,playerMaterial);
        playerLens.geometry=models.get(kind).geometry;model.add(playerLens);
        return;
      }
      const lens=models.get(kind).clone();lens.visible=amount>.01;model.add(lens);
      lenses.push(lens);
    }
    let amount=0;
    function setAmount(value){
      amount=value;const on=value>.01;
      fixtures.visible=on;glow.opacity=value;halos.visible=on;haloMat.opacity=.77*value;
      streetLights.setAmount(value);
      material.opacity=value;for(const lens of lenses)lens.visible=on;
    }
    function follow(car,underground){
      const ambientStrength=underground?1:amount;
      const strength=headlightMode==='auto'?ambientStrength:Number(headlightMode==='on');
      beam.visible=strength>.01;
      playerLens.visible=beam.visible;playerMaterial.opacity=strength;
      beam.intensity=1850*strength;
      if(beam.visible){
        beam.position.set(0,.68,-2.39).applyQuaternion(car.quaternion).add(car.position);
        beam.target.position.set(0,-.62,-23).applyQuaternion(car.quaternion).add(car.position);
      }
    }
    return {fitVehicle,setAmount,follow,get mode(){return headlightMode;},get on(){return beam.visible;},
      setHeadlights(mode){headlightMode=mode;}};
  }
  function* sceneSteps(canvas,map,sim,signals,height=groundSampler(map.terrain),decks){
    const compact=HKScenery.compact;
    // A windscreen only 8 cm from the eye shares the depth buffer with
    // towers 2 km away. Linear perspective loses the gap between wall and
    // glazing well before the distant mesh replaces the street frontage.
    const renderer=new T.WebGLRenderer({canvas,antialias:!compact,logarithmicDepthBuffer:true,powerPreference:'high-performance',alpha:false});
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
    renderer.setClearColor(0xc3d6cf);
    const scene=new T.Scene();scene.matrixAutoUpdate=false;scene.fog=new T.FogExp2(0xd3dbd1,compact ? .00194 : .00066);
    const cam=new T.PerspectiveCamera(65,1,.08,compact?900:2100),sky=addSky(scene);
    cam.userData.driving=true;
    const hemi=new T.HemisphereLight(0xf4f6ee,0xa8aea3,1.60);scene.add(hemi);
    const sun=new T.DirectionalLight(0xfff1db,2.12);const shadowSize=compact?1024:2048;
    sun.shadow.mapSize.set(shadowSize,shadowSize);Object.assign(sun.shadow.camera,{left:-205,right:205,top:205,bottom:-205,near:1,far:740});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00026;sun.shadow.normalBias=.20;scene.add(sun,sun.target);
    const pivot={value:new T.Vector3()}, params={value:new T.Vector2(1,1)}, depth={value:150}, vanish={value:60};
    // A feathered, screen-space cutaway reveals the taxi only on faces between
    // the camera and its roof. Distant streets keep their full building height.
    function occlude(mat){
      const original=mat.onBeforeCompile;
      mat.onBeforeCompile=(shader,renderer)=>{original.call(mat,shader,renderer);
        Object.assign(shader.uniforms,{uFocus: pivot,uResolution:params,uFocusDepth:depth,uRadius:vanish});
        shader.vertexShader='varying float vSightDepth;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvSightDepth=-mvPosition.z;');
        shader.fragmentShader='varying float vSightDepth; uniform vec3 uFocus; uniform vec2 uResolution; uniform float uFocusDepth; uniform float uRadius;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
          if (vSightDepth < uFocusDepth-2.8) {
            vec2 d=gl_FragCoord.xy-uFocus.xy; d.y*=1.03;
            float fade=smoothstep(uRadius*.68,uRadius,length(d));
            if(fade<.999){float tile=mod(2.0*mod(gl_FragCoord.x,2.0)+3.0*mod(gl_FragCoord.y,2.0),4.0)*.25;
              if(fade<tile+.17)discard;}
          }`);};mat.needsUpdate=true;return mat;
    }
    yield;
    window.HKDetails?.prepare(map.buildings);
    const ribbons=groundRoadRibbons(map.roads);
    const frontages=HKFrontages.context(map,height),interiors=HKFrontages.interiorAtlas();
    const pavementSpace=pedestrianSpace(map,ribbons,height);
    const hasSpace=(x,z,walkwayOnly=false)=>pavementSpace(x,z,walkwayOnly)&&
      !sim.taxiStands.some(rank=>Math.abs(x-rank.x)<20&&Math.abs(z-rank.z)<20&&HKTaxiStands.inApproach(rank,x,z));
    hasSpace.wallMount=pavementSpace.wallMount;
    // The district overview is used on both the ground and the roofs.
    const prepareTexture=texture=>renderer.initTexture(texture);
    const photos=HKScenery.districtPhotos(window.HK_BASE_GROUNDS,prepareTexture),basePhotos=photos.sheets;
    const mats=wallMaterials(occlude,basePhotos),street=window.HKMongKokStreets;
    const horizon=HKStreetLife.horizon(scene,map,height,sky,compact,HKModels.roomMask());
    const towerTints=['#6c8e9e','#91a1a2','#668494','#8597a3','#a69c8e','#839d9c'];
    const skyMat=HKModels.dimmable(occlude(flatBatch()),HKModels.roomMask(),.71);
    const stream=HKScenery.create(scene,function* buildBlock(c){
      const g=new T.Group(),props=instances(g),signs=HKDetails.signBatch(g);
      const tst=window.HKTsimModels?.batch(g,signs,height);
      const jordan=window.HKJordanModels?.batch(g,signs,height);
      const yau=window.HKYauModels?.batch(g,signs,height);
      const mk=window.HKMKModels?.batch(g,signs,height);
      const tai=window.HKTaiModels?.batch(g,signs,height);
      const ytm=window.HKYTMModels?.batch(g,signs,height);
      const skm=window.HKSKMModels?.batch(g,signs,height);
      const twp=window.HKTaiWoModels?.batch(g,signs,height);
      const yyt=window.HKYauYatModels?.batch(g,signs,height);
      const ssp=window.HKSSPModels?.batch(g,signs,height);
      const kai=window.HKKaiTakModels?.batch(g,signs,height);
      const seven=window.HKKowloonSevenModels?.batch(g,signs,height);
      const eleven=window.HKKowloonElevenModels?.batch(g,signs,height);
      const lok=window.HKLokFuRenew?.batch(g,signs,height);
      const wts=window.HKWongTaiSinModels?.batch(g,signs,height);
      const spk=window.HKSanPoKongModels?.batch(g,signs,height);
      const dh=window.HKDiamondHillModels?.batch(g,signs,height);
      const syp=window.HKSaiYingPun?.batch(g,signs,height);
      const stt=window.HKShekTongTsui?.batch(g,signs,height);
      const ktw=window.HKKennedyRenew?.batch(g,signs,height);
      const we=window.HKWTSEightModels?.batch(g,signs,height);
      const ncw=window.HKNgauChiWanModels?.batch(g,signs,height);
      const tws=window.HKTszWanShanModels?.batch(g,signs,height);
      const hmt=window.HKHMTModels?.batch(g,signs,height);
      const tkw=window.HKTKWModels?.batch(g,signs,height);
      const pair=window.HKKowloonPair?.batch(g,signs,height);
      const hung=window.HKHungRenew?.batch(g,signs,height);
      const six=window.HKSSPSixModels?.batch(g,signs,height);
      const csw=window.HKCheungShaWanModels?.batch(g,signs,height);
      const wan=window.HKWanChaiRenew?.batch(g,signs,props,height,false);
      const eastPoint=window.HKEastPointRenew?.batch(g,signs,props,height,false);
      const bayRenew=window.HKCausewayRenew?.batch(g,signs,props,height,false);
      const valleyRenew=window.HKValleyRenew?.batch(g,signs,props,height,false);
      const northPoint=window.HKNorthPoint?.batch(g,signs,props,height,false);
      const hangRenew=window.HKTaiHangRenew?.batch(g,signs,props,height,false);
      const mid=window.HKMidFive?.batch(g,signs,props,height,false);
      const lck=window.HKLaiChiKokModels?.batch(g,signs,height);
      const fsn=window.HKFourShunModels?.batch(g,signs,height);
      let complete=false;
      try{
        for(let i=0;i<c.props.length;i++){
          props.add(...c.props[i]);
          if(i%128===127)yield;
        }
        yield* buildingGeometry(map,c.buildings,height,g,props,mats,frontages);
        yield;
        for(let i=0;i<c.shops.length;i++){
          HKStreetShops.draw(c.shops[i],props,signs,interiors);
          if(i%6===5)yield;
        }
        if(street){
          let count=0;
          for(const b of c.buildings){
            if(++count%6===0||window.HKLaiChiKokModels?.replaces(b)||window.HKCheungShaWanModels?.replaces(b)||window.HKTaiWoModels?.replaces(b)||window.HKYauYatModels?.replaces(b)||window.HKSKMModels?.replaces(b)||window.HKHMTModels?.replaces(b)||window.HKTKWModels?.replaces(b)||window.HKKowloonPair?.replaces(b)||window.HKHungRenew?.replaces(b)||window.HKSSPSixModels?.replaces(b)||window.HKSSPModels?.replaces(b)||window.HKYTMModels?.replaces(b)||window.HKTaiModels?.replaces(b)||window.HKKennedyTownModels?.replaces(b)||window.HKTsimModels?.replaces(b)||window.HKJordanModels?.replaces(b)||window.HKYauModels?.replaces(b)||window.HKMKModels?.replaces(b)||window.HKFourShunModels?.replaces(b)||window.HKYauTongModels?.replaces(b)||window.HKLamTinModels?.replaces(b)||window.HKSauMauPingModels?.replaces(b)||window.HKKwunTongModels?.replaces(b)||window.HKNgauTauKokModels?.replaces(b)||window.HKJordanValleyModels?.replaces(b)||window.HKKowloonBayModels?.replaces(b)||window.HKSaiYingPun?.replaces(b)||window.HKShekTongTsui?.replaces(b)||window.HKKennedyRenew?.replaces(b)||window.HKWTSEightModels?.replaces(b)||window.HKNgauChiWanModels?.replaces(b))yield;
            if(northPoint?.draw(b)||valleyRenew?.draw(b)||hangRenew?.draw(b)||bayRenew?.draw(b)||eastPoint?.draw(b)||wan?.draw(b)||mid?.draw(b)||tst?.draw(b)||jordan?.draw(b)||yau?.draw(b)||mk?.draw(b)||tai?.draw(b)||ytm?.draw(b)||twp?.draw(b)||yyt?.draw(b)||skm?.draw(b)||kai?.draw(b)||seven?.draw(b)||eleven?.draw(b)||lok?.draw(b)||wts?.draw(b)||spk?.draw(b)||dh?.draw(b)||syp?.draw(b)||stt?.draw(b)||ktw?.draw(b)||we?.draw(b)||ncw?.draw(b)||tws?.draw(b)||hmt?.draw(b)||tkw?.draw(b)||pair?.draw(b)||hung?.draw(b)||six?.draw(b)||ssp?.draw(b)||csw?.draw(b)||lck?.draw(b))continue;
            window.HKCoastModels?.building(b,props,signs,height,g);
            window.HKHungModels?.building(b,props,signs,height,g,mats);
            window.HKKennedyTownModels?.building(b,props,signs,height,g);
            window.HKJordanValleyModels?.building(b,props,signs,height,g);
            window.HKNgauTauKokModels?.building(b,props,signs,height,g);
            window.HKKwunTongModels?.building(b,props,signs,height,g);
            window.HKSauMauPingModels?.building(b,props,signs,height,g);
            window.HKLamTinModels?.building(b,props,signs,height,g);
            window.HKYauTongModels?.building(b,props,signs,height,g);
            fsn?.draw(b);
          window.HKKowloonBayModels?.building(b,props,signs,height,g);
            window.HKLokFuModels?.building(b,props,signs,height,g);
            window.HKShekKipMeiModels?.building(b,props,signs,height,g);
            window.HKShamShuiPoModels?.building(b,props,signs,height,g);
            window.HKKowloonTongModels?.orient(b,sim);
            window.HKKowloonTongModels?.building(b,props,signs,height,g);
            window.HKKowloonCityModels?.building(b,props,signs,height,g);
            window.HKToKwaWanModels?.building(b,props,signs,height,g);
            window.HKHoManTinModels?.building(b,props,signs,height,g);
          }
          for(const r of c.facades)if(!window.HKNorthPoint?.owns(r[5])&&!window.HKValleyRenew?.owns(r[5])&&!window.HKTaiHangRenew?.owns(r[5])&&!window.HKCausewayRenew?.owns(r[5])&&!window.HKEastPointRenew?.owns(r[5])&&!window.HKWanChaiRenew?.owns(r[5])&&!window.HKMidFive?.owns(r[5])&&(!window.HKAdmiralty?.owns(r[5])||r[4]==='admMtr')&&(!window.HKCentralRenew?.owns(r[5])||r[4]==='cenMtr')&&!window.HKSheungWan?.owns(r[5])&&!window.HKKowloonTongModels?.owns(r[5])&&!window.HKKaiTakModels?.owns(r[5])&&!window.HKKowloonSevenModels?.owns(r[5])&&!window.HKKowloonElevenModels?.owns(r[5])&&!window.HKWongTaiSinModels?.owns(r[5])&&!window.HKSanPoKongModels?.owns(r[5])&&!window.HKDiamondHillModels?.owns(r[5])&&!window.HKSaiYingPun?.owns(r[5])&&!window.HKShekTongTsui?.owns(r[5])&&!window.HKKennedyRenew?.owns(r[5])&&!window.HKWTSEightModels?.owns(r[5])&&!window.HKNgauChiWanModels?.owns(r[5])&&!window.HKTszWanShanModels?.owns(r[5])&&!window.HKLokFuRenew?.owns(r[5])&&!window.HKHMTModels?.owns(r[5])&&!window.HKTKWModels?.owns(r[5])&&!window.HKKowloonPair?.owns(r[5])&&!window.HKHungRenew?.owns(r[5])&&!window.HKSSPSixModels?.owns(r[5])&&!window.HKLaiChiKokModels?.owns(r[5])&&!window.HKCheungShaWanModels?.owns(r[5])&&!window.HKMKModels?.owns(r[5])&&!window.HKTaiWoModels?.owns(r[5])&&!window.HKYauYatModels?.owns(r[5])&&!window.HKSKMModels?.owns(r[5])&&!window.HKSSPModels?.customBase(r[5])&&!window.HKYTMModels?.owns(r[5])&&!window.HKTaiModels?.owns(r[5]))street.storefront(r,props,signs,height,interiors);
          for(const r of c.stalls)street.stall(r,props,height,signs,hasSpace);
          for(const [sourceX,sourceZ,ref,mount] of c.entrances){
            if(mount==='facade'||window.HKSaiYingPun?.exit(sourceX,sourceZ,ref)||window.HKShekTongTsui?.exit(sourceX,sourceZ,ref)||window.HKKaiTakModels?.exit(sourceX,sourceZ,ref)||window.HKHMTModels?.exit(sourceX,sourceZ,ref)||window.HKTKWModels?.exit(sourceX,sourceZ,ref)||window.HKKowloonPair?.exit(sourceX,sourceZ,ref)||window.HKLaiChiKokModels?.exit(sourceX,sourceZ,ref)||window.HKCheungShaWanModels?.exit(sourceX,sourceZ,ref)||window.HKSKMModels?.exit(sourceX,sourceZ,ref)||window.HKSSPModels?.exit(sourceX,sourceZ,ref)||window.HKMKModels?.exit(sourceX,sourceZ,ref))continue;
            let x=sourceX,z=sourceZ;
            const island=window.HKKennedyTown?.onIsland(x,z);
            // Surveyed exits can sit just inside a podium. Put their street signs
            // on the nearest clear pavement while keeping the mapped exit in place.
            if(island&&!hasSpace(x,z)){
              search:for(let r=.75;r<=12;r+=.75)for(let i=0;i<16;i++){
                const angle=i*Math.PI/8,px=sourceX+r*Math.cos(angle),pz=sourceZ+r*Math.sin(angle);
                if(hasSpace(px,pz)&&hasSpace(px-.95,pz)&&hasSpace(px+.95,pz)){x=px;z=pz;break search;}
              }
            }
            if(!hasSpace(x,z))continue;
            const y=height(x,z);
            const station=window.HKWestExits?.[Math.round(sourceX*10)+','+Math.round(sourceZ*10)] || (island && (sourceX>=6750?(sourceZ<2550?['杏花邨','Heng Fa Chuen']:['柴灣','Chai Wan']):sourceX>=5900?['筲箕灣','Shau Kei Wan']:sourceX>2080?['天后','Tin Hau']:sourceX>1160?['銅鑼灣','Causeway Bay']:sourceX>0?(sourceZ>1830?['灣仔','Wan Chai']:['會展','Exhibition Centre']):sourceX>-700?['金鐘','Admiralty']:sourceX>-1550?(sourceZ<1440?['香港','Hong Kong']:['中環','Central']):sourceX>-2200?['上環','Sheung Wan']:sourceX>-3120?['西營盤','Sai Ying Pun']:sourceX>-3900?['香港大學','HKU']:['堅尼地城','Kennedy Town']));
            if(station&&window.HKCoastModels){HKCoastModels.entrance(props,signs,x,y,z,ref,station);continue;}
            props.add('box',x,y+1.70,z,.19,3.4,.19,'#7f8d90');
            props.add('box',x,y+3.05,z,.94,.85,.21,'#a52a39');
            street.entrance(signs,x,y+3.05,z,ref);
          }
        }
        window.HKKaiTakModels?.park(c,props,signs,height,g);
        window.HKKennedyTownModels?.courts(c,props,signs,height,g);
        window.HKStonecuttersModels?.draw(c,g,height,Batch,false,signs);
        yield;
        northPoint?.finish();valleyRenew?.finish();hangRenew?.finish();bayRenew?.finish();eastPoint?.finish();wan?.finish();mid?.finish();
        yield;
        kai?.finish(c.skyGarden);seven?.finish(c.sevenSites);eleven?.finish(c.elevenSites);lok?.finish(c.lokSites);wts?.finish(c.wtsSites);spk?.finish(c.spkSites);dh?.finish(c.dhSites);syp?.finish(c.sypSites);stt?.finish(c.sttSites);ktw?.finish(c.kennedySites);we?.finish(c.weSites);ncw?.finish(c.ncwSites);tws?.finish(c.twsSites);hmt?.finish();tkw?.finish();pair?.finish();hung?.finish();six?.finish(c.sixSites);
        fsn?.finish();
        tst?.finish(c.tstGardens);
        jordan?.finish(c.jordanPark);yau?.finish();mk?.finish();tai?.finish();ytm?.finish();twp?.finish();yyt?.finish();skm?.finish();ssp?.finish();csw?.finish();lck?.finish();
        yield;
        signs.finish(g);
        yield;
        props.flush();
        life.build(c,g);
        if(c.streetNames)drawStreetNames(c.streetNames,g);
        streetLights.bind(g);complete=true;return g;
      }finally{
        if(!complete)HKScenery.removeGroup(g);
      }
    },(buildings,cell,outer)=>{
      const batch=new Batch(),group=new T.Group(),fixtures=nightFixtures();
      const tst=window.HKTsimModels?.batch(group,null,height,true);
      const jordan=window.HKJordanModels?.batch(group,null,height,true);
      const yau=window.HKYauModels?.batch(group,null,height,true);
      const mk=window.HKMKModels?.batch(group,null,height,true);
      const tai=window.HKTaiModels?.batch(group,null,height,true);
      const ytm=window.HKYTMModels?.batch(group,null,height,true);
      const skm=window.HKSKMModels?.batch(group,null,height,true);
      const twp=window.HKTaiWoModels?.batch(group,null,height,true);
      const yyt=window.HKYauYatModels?.batch(group,null,height,true);
      const ssp=window.HKSSPModels?.batch(group,null,height,true);
      const kai=window.HKKaiTakModels?.batch(group,null,height,true);
      const seven=window.HKKowloonSevenModels?.batch(group,null,height,true);
      const eleven=window.HKKowloonElevenModels?.batch(group,null,height,true);
      const lok=window.HKLokFuRenew?.batch(group,null,height,true);
      const wts=window.HKWongTaiSinModels?.batch(group,null,height,true);
      const spk=window.HKSanPoKongModels?.batch(group,null,height,true);
      const dh=window.HKDiamondHillModels?.batch(group,null,height,true);
      const syp=window.HKSaiYingPun?.batch(group,null,height,true);
      const stt=window.HKShekTongTsui?.batch(group,null,height,true);
      const ktw=window.HKKennedyRenew?.batch(group,null,height,true);
      const we=window.HKWTSEightModels?.batch(group,null,height,true);
      const ncw=window.HKNgauChiWanModels?.batch(group,null,height,true);
      const tws=window.HKTszWanShanModels?.batch(group,null,height,true);
      const hmt=window.HKHMTModels?.batch(group,null,height,true);
      const tkw=window.HKTKWModels?.batch(group,null,height,true);
      const pair=window.HKKowloonPair?.batch(group,null,height,true);
      const hung=window.HKHungRenew?.batch(group,null,height,true);
      const six=window.HKSSPSixModels?.batch(group,null,height,true);
      const csw=window.HKCheungShaWanModels?.batch(group,null,height,true);
      const wan=window.HKWanChaiRenew?.batch(group,null,fixtures,height,true);
      const eastPoint=window.HKEastPointRenew?.batch(group,null,fixtures,height,true);
      const bayRenew=window.HKCausewayRenew?.batch(group,null,fixtures,height,true);
      const valleyRenew=window.HKValleyRenew?.batch(group,null,fixtures,height,true);
      const northPoint=window.HKNorthPoint?.batch(group,null,fixtures,height,true);
      const hangRenew=window.HKTaiHangRenew?.batch(group,null,fixtures,height,true);
      const mid=window.HKMidFive?.batch(group,null,fixtures,height,true);
      const lck=window.HKLaiChiKokModels?.batch(group,null,height,true);
      const fsn=window.HKFourShunModels?.batch(group,null,height,true);
      for(const b of buildings){
        if(HKModels.isReplacedBuilding(b)||((b.h<6||b.foundation)&&!b.podiumPart&&!window.HKJordanModels?.replaces(b)&&!window.HKYauModels?.replaces(b)&&!window.HKMKModels?.replaces(b)&&!window.HKSKMModels?.replaces(b)&&!window.HKTaiWoModels?.replaces(b)&&!window.HKYauYatModels?.replaces(b)&&!window.HKHMTModels?.replaces(b)&&!window.HKHungRenew?.replaces(b)&&!window.HKSSPSixModels?.replaces(b)&&!window.HKSSPModels?.replaces(b)&&!window.HKYTMModels?.replaces(b)&&!window.HKTaiModels?.replaces(b)&&!window.HKKowloonCityModels?.replaces(b)&&!window.HKKowloonTongModels?.replaces(b)&&!window.HKKaiTakModels?.replaces(b)&&!window.HKKowloonSevenModels?.replaces(b)&&!window.HKKowloonElevenModels?.replaces(b)&&!window.HKShamShuiPoModels?.replaces(b)&&!window.HKShekKipMeiModels?.replaces(b)&&!window.HKCheungShaWanModels?.replaces(b)&&!window.HKKennedyTownModels?.replaces(b)&&!window.HKFourShunModels?.replaces(b)&&!window.HKYauTongModels?.replaces(b)&&!window.HKLamTinModels?.replaces(b)&&!window.HKSauMauPingModels?.replaces(b)&&!window.HKKwunTongModels?.replaces(b)&&!window.HKNgauTauKokModels?.replaces(b)&&!window.HKJordanValleyModels?.replaces(b)&&!window.HKKowloonBayModels?.replaces(b)&&!window.HKSaiYingPun?.replaces(b)&&!window.HKShekTongTsui?.replaces(b)&&!window.HKKennedyRenew?.replaces(b)&&!window.HKWTSEightModels?.replaces(b)&&!window.HKNgauChiWanModels?.replaces(b)&&!window.HKTszWanShanModels?.replaces(b)&&!window.HKDiamondHillModels?.replaces(b)&&!window.HKSanPoKongModels?.replaces(b)&&!window.HKWongTaiSinModels?.replaces(b)&&!window.HKLokFuModels?.replaces(b)&&!window.HKLaiChiKokModels?.replaces(b)))continue;
        // Keep landmark replacements, tower crowns and podiums. At
        // skyline scale batch ordinary low blocks by their original rings,
        // with the same roof elevations but without individual shop cuts.
        const simple=outer&&b.h>=6&&b.h<75&&!b.foundation&&!b.podiumPart&&!b.base;
        if(!simple){
          if(northPoint?.draw(b)||valleyRenew?.draw(b)||hangRenew?.draw(b)||bayRenew?.draw(b)||eastPoint?.draw(b)||wan?.draw(b)||mid?.draw(b)||tst?.draw(b)||jordan?.draw(b)||yau?.draw(b)||mk?.draw(b)||tai?.draw(b)||ytm?.draw(b)||twp?.draw(b)||yyt?.draw(b)||skm?.draw(b)||kai?.draw(b)||seven?.draw(b)||eleven?.draw(b)||lok?.draw(b)||wts?.draw(b)||spk?.draw(b)||dh?.draw(b)||syp?.draw(b)||stt?.draw(b)||ktw?.draw(b)||we?.draw(b)||ncw?.draw(b)||tws?.draw(b)||hmt?.draw(b)||tkw?.draw(b)||pair?.draw(b)||hung?.draw(b)||six?.draw(b)||ssp?.draw(b)||csw?.draw(b)||lck?.draw(b))continue;
          if(window.HKFourShunModels?.replaces(b)){fsn.draw(b);continue;}
          window.HKHungModels?.lights(b,fixtures);
          window.HKKennedyTownModels?.lights(b,fixtures,height);
          window.HKKowloonBayModels?.lights(b,fixtures,height);
          window.HKLokFuModels?.lights(b,fixtures,height);
          window.HKShekKipMeiModels?.lights(b,fixtures);
          window.HKShamShuiPoModels?.lights(b,fixtures);
          window.HKKowloonTongModels?.orient(b,sim);
          window.HKKowloonTongModels?.lights(b,fixtures);
          window.HKKowloonCityModels?.lights(b,fixtures);
          window.HKToKwaWanModels?.lights(b,fixtures);
          window.HKHoManTinModels?.lights(b,fixtures);
          if(window.HKKennedyTownModels?.distant(b,batch,group,height)||window.HKYauTongModels?.distant(b,batch,group,height)||window.HKLamTinModels?.distant(b,batch,group,height)||window.HKSauMauPingModels?.distant(b,batch,group,height)||window.HKKwunTongModels?.distant(b,batch,group,height)||window.HKNgauTauKokModels?.distant(b,batch,group,height)||window.HKJordanValleyModels?.distant(b,batch,group,height)||window.HKKowloonBayModels?.distant(b,batch,group,height)||window.HKLokFuModels?.distant(b,batch,group,height)||window.HKShekKipMeiModels?.distant(b,batch,group,height)||window.HKShamShuiPoModels?.distant(b,batch,group,height)||window.HKKowloonTongModels?.distant(b,batch,group,height)||window.HKKowloonCityModels?.distant(b,batch,group,height)||window.HKHoManTinModels?.distant(b,batch,group)||window.HKToKwaWanModels?.distant(b,batch,group)||window.HKHungModels?.distant(b,batch,group)||window.HKCoastModels?.distant(b,batch,group))continue;
        }
        const p=b.p,[cx,cz]=center(p),top=b.top??(height(cx,cz)+b.h),base=(b.base||0)>2?b.basePD:Math.min(height(cx,cz)-1,b.basePD??Infinity);
        const lit=b.h>48||window.HKHoManTinModels?.style(b)!==undefined||window.HKToKwaWanModels?.style(b)!==undefined||window.HKHungModels?.style(b)!==undefined||
          window.HKCoastModels?.styled(b)||street?.owners.has(b.id)||frontages.owners.has(b.id);
        const shade=color(b.h>60?towerTints[Math.abs(b.id||0)%towerTints.length]:'#aea999'),shopEdges=simple?null:frontages.cuts.get(b);
        const baseTint=shade.clone().multiplyScalar(b.h>60?.49:.71);
        for(let i=0;i<p.length;i++){
          const [x,z]=p[i],[u,v]=p[(i+1)%p.length];
          const u0=(i%11)/16,v0=((b.id%13)+.5)/16;
          const len=Math.hypot(u-x,v-z),cuts=shopEdges?.get(i);
          const uv=lit?[u0,v0,u0+len/46,v0+(top-base)/56]:[0,0,0,0];
          if(!cuts){
            batch.quad([x,base,z],[u,base,v],[u,top,v],[x,top,z],shade,uv,baseTint);
            continue;
          }
          const breaks=wallBreaks(len,1,cuts);
          for(let k=1;k<breaks.length;k++){
            const a=breaks[k-1],b=breaks[k];
            if(b-a<1e-7)continue;
            const low=Math.max(base,shopOpeningTop(cuts,len*(a+b)*.5,frontages));
            if(low>=top)continue;
            const x0=lerp(x,u,a),z0=lerp(z,v,a),x1=lerp(x,u,b),z1=lerp(z,v,b);
            const sectionUV=lit?[u0+a*len/46,v0+(low-base)/56,u0+b*len/46,uv[3]]:uv;
            batch.quad([x0,low,z0],[x1,low,z1],[x1,top,z1],[x0,top,z0],shade,sectionUV,baseTint);
          }
        }
        const loops=[p,...(b.holes||[])].map(r=>r.map(q=>new T.Vector2(...q))),index=batch.p.length/3;
        for(const q of loops.flat())batch.vert([q.x,top,q.y],0,0,shade);
        for(const [a,b,c] of T.ShapeUtils.triangulateShape(loops[0],loops.slice(1)))batch.idx.push(index+c,index+b,index+a);
      }
      northPoint?.finish();valleyRenew?.finish();hangRenew?.finish();bayRenew?.finish();eastPoint?.finish();wan?.finish();mid?.finish();
      kai?.finish(cell.skyGarden);seven?.finish(cell.sevenSites);eleven?.finish(cell.elevenSites);lok?.finish(cell.lokSites);wts?.finish(cell.wtsSites);spk?.finish(cell.spkSites);dh?.finish(cell.dhSites);syp?.finish(cell.sypSites);stt?.finish(cell.sttSites);ktw?.finish(cell.kennedySites);we?.finish(cell.weSites);ncw?.finish(cell.ncwSites);tws?.finish(cell.twsSites);hmt?.finish();tkw?.finish();pair?.finish();hung?.finish();six?.finish(cell.sixSites);
      window.HKStonecuttersModels?.draw(cell,group,height,Batch,true);
      tst?.finish();jordan?.finish();yau?.finish();mk?.finish();tai?.finish();ytm?.finish();twp?.finish();yyt?.finish();skm?.finish();ssp?.finish();csw?.finish();lck?.finish();
      fsn?.finish();
      batch.mesh(skyMat,group);fixtures.finish(group);return group.children.length?group:null;
    },prepareTexture,photos);
    window.HKKaiTakModels?.allot(stream);
    window.HKKowloonSevenModels?.allot(stream);
    window.HKKowloonElevenModels?.allot(stream);
    window.HKLokFuRenew?.allot(stream);
    window.HKWongTaiSinModels?.allot(stream);
    window.HKSanPoKongModels?.allot(stream);
    window.HKDiamondHillModels?.allot(stream);
    window.HKSaiYingPun?.allot(stream);
    window.HKShekTongTsui?.allot(stream);
    window.HKKennedyRenew?.allot(stream);
    window.HKWTSEightModels?.allot(stream);
    window.HKNgauChiWanModels?.allot(stream);
    window.HKTszWanShanModels?.allot(stream);
    window.HKKennedyTownModels?.allot(stream);
    for(const b of map.buildings){if(b.p?.length>=3)stream.bucket(...center(b.p)).buildings.push(b);}
    window.HKSSPSixModels?.allot(stream);
    stream.bucket(-205,-1053).jordanPark=true;
    for(const [x,z,east] of [[804,-422,true],[646,-339,false]])(stream.bucket(x,z).tstGardens??=[]).push(east);
    for(const type of ['facades','stalls','entrances'])for(const row of street?.data[type]||[])stream.bucket(row[0],row[1])[type].push(row);
    yield;
    const water=sea(scene,height.underpass);height.underpass?.draw(scene);
    const tunnelChaseRange=window.HKNorthWorks?.tunnels(scene,height);
    const surfaces=HKStreetSurfaces.create(pavementSpace);
    yield* landMesh(map,height,scene,ribbons,stream,basePhotos,null,surfaces);
    const inTunnel=tunnelClearance(map.roads,height);
    seaWall(map,height,scene,inTunnel);
    yield;
    // Register only ground-supported, solid poles, once at layout time.
    // Streaming and mirror passes must never add or remove colliders.
    function registerPost(key,x,y,z,w,h,d){
      if(key!=='pole'||h<.85||w>.25||d>.25)return;
      const bottom=y-h/2;
      if(Math.abs(bottom-height(x,z))>.45||!hasSpace(x,z))return;
      const radius=Math.max(w,d);
      life.reserve(x,z,radius,sim.addPost(x,z,bottom,y+h/2,radius));
    }
    const life=HKStreetLife.create(scene,stream,height,hasSpace,compact);
    const smallFixtures=[],props=instances(scene,compact?null:smallFixtures);
    const addStatic=props.add;
    props.add=(...row)=>{registerPost(...row);addStatic(...row);};
    const {nearest,releaseSearch,updateRoads,streetLights}=roadsAndFurniture(map,height,scene,props,hasSpace,ribbons,signals,sim.taxiStands,decks,null,surfaces);
    // Terrain, crossing paint and the pavement index now own their finished data.
    ribbons.length=0;
    const metro=window.HKMetro?.create(scene,height);
    const updateScenery=stream.update;
    // Reserve CPU time for the main view on slower devices. Use the cost of
    // submitting that view alone, so a busy streamer cannot throttle itself.
    let drawCost=3;
    const budget=HKScenery.frameBudget();
    stream.update=(x,z,dx,dz,immediate,radius,eye,tickStart=performance.now())=>{
      // Cap combined background work: road, bridge and ground jobs can
      // otherwise all take their full time slice at the same intersection.
      // Include simulation time in the shared deadline. Road jobs still
      // advance one step and the closest block keeps its minimum slice.
      const start=performance.now();
      const allowance=budget.pressure?1.2:limit(6.5-drawCost,1.35,2.6);
      const deadline=immediate||radius!==undefined?Infinity:
        Math.min(start+allowance,tickStart+10-drawCost);
      // The inspection camera can orbit far outside the 80 m street mask.
      // Keep texture detail near the lens while loading blocks around its target.
      metro?.update(x,z,immediate,radius);
      updateStops(x,z,radius);
      surfaces.update(eye?.x??x,eye?.z??z);
      decks?.update(x,z,dx,dz,radius);
      const roadsChanged=updateRoads(x,z,immediate,dx,dz,radius,Math.min(1.5,deadline-performance.now()));
      const bridgesChanged=updateBridges?.(x,z,immediate,dx,dz,radius,Math.min(.8,deadline-performance.now()));
      return updateScenery(x,z,dx,dz,immediate,radius,deadline)||roadsChanged||bridgesChanged;
    };
    yield;
    HKRailMarks.install(scene,map.buildings,nearest,height,pavementSpace.insideAt);
    const lights=nightLighting(scene,streetLights);
    const localProps={add(...row){registerPost(...row);stream.bucket(row[1],row[3]).props.push(row);}};
    window.HKStonecuttersModels?.register(stream);
    window.HKCoastModels?.landscape(localProps,height,hasSpace);
    window.HKHungModels?.landscape(localProps,height,hasSpace,props);
    yield;
    greenery(map,height,nearest,localProps,hasSpace,life,registerPost,inTunnel);
    if(map===window.HKMAP&&window.HKTimesSquare){
      sim.addStructure(HKTimesSquare.terrace);
      HKTimesSquare.plant(life);
    }
    yield;
    const updateStops=streetDetails(map,height,nearest,scene,localProps,hasSpace,frontages,stream,sim,life);
    releaseSearch();
    yield;
    const updateBridges=street?.bridges(scene,height,{Batch,flatBatch,color,instances},props);
    const updateDropBay=HKTaxiStands.draw(scene,sim.taxiStands,height,props);
    if(sim.tollPoints?.length)HKTollGantries.draw(scene,sim.tollPoints,height,props,HKTaxiService.harbourToll,map.roads);
    const drawLamps=trafficLamps(signals,scene,height,props,hasSpace);props.flush();
    HKFrontages.draw(frontages,scene,height,{tileBins,flatBatch,color},interiors);
    yield;
    const landmarks=HKModels.addLandmarks(scene,height,map.buildings);
    const timedLandmarks=landmarks.filter(item=>item.setTime);
    const handled=new Set();for(const item of landmarks||[])item.mesh?.traverse(o=>{if(!o.isMesh)return;for(const mat of [].concat(o.material))if(!handled.has(mat)){handled.add(mat);occlude(mat);}});
    for(const island of window.HKGreenIsland?.islands||[]){
      const mesh=island.mesh(compact);
      scene.add(mesh);
      landmarks.push({name:island.sight.name,en:island.sight.en,mesh});
    }
    // Pack once, before any view has uploaded buffers. Exclude streamed
    // street cells, dynamic vehicles and the cockpit from this pass.
    scene.traverse(o=>{
      if(!o.isMesh||o.isInstancedMesh||o.geometry.index||!o.geometry.attributes.color)return;
      HKScenery.packStatic(o.geometry);
      HKScenery.indexPanels(o.geometry);
    });
    return function initializeDriver(){
      const car=new T.Group(),fleet=new Map();
      let playerTaxi,vehicleId;
      scene.add(car);
      // Keep moving shadows attached to the wheels; the large static city shadow
      // map is refreshed only when its footprint moves.
      const contactTex=canvasTexture(96,192,c=>{
        c.shadowColor='#11191c';c.shadowBlur=11;c.fillStyle='#10171b';c.beginPath();c.roundRect(11,14,74,164,14);c.fill();
        c.shadowBlur=4;c.beginPath();c.roundRect(15,17,66,158,12);c.fill();
      });
      const contactMat=new T.MeshBasicMaterial({map:contactTex,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
      function addContact(group,bus,mini){
        group.traverse(o=>{if(o.isMesh)o.castShadow=false;});
        const blob=new T.Mesh(new T.PlaneGeometry(bus?3.23:mini?2.7:2.38,bus?13.75:mini?8.13:5.64),contactMat);
        blob.rotation.x=-Math.PI/2;blob.position.set(0,.018,.035);group.add(blob);
      }
      addContact(car,false);
      if(!compact)groupStaticScenery(scene,cam,smallFixtures);
      const driver=HKCockpit.create(renderer,scene,eye=>{
        horizon.visible=!eye;
        if(!compact)stream.mirrorTerrain(eye);
      });
      function setVehicle(id){
        if(id===vehicleId&&playerTaxi)return;
        if(!fleet.has(id))fleet.set(id,HKModels.createPlayerTaxi(id));
        if(playerTaxi)car.remove(playerTaxi.car);
        vehicleId=id;playerTaxi=fleet.get(id);car.add(playerTaxi.car);
        playerTaxi.car.traverse(o=>{if(o.isMesh)o.castShadow=false;});
        lights.fitVehicle(car,id==='comfort'?'player':id);
        driver.setVehicle(id);
      }
      setVehicle(sim.state.vehicle?.id??'comfort');
      const vessels=[ferry(scene,-300,410,.72),ferry(scene,-520,280,1.48)];
      streetLights.bind(scene);
      const focus=new T.Vector3(sim.state.x,0,sim.state.z),look=new T.Vector3(),v=new T.Vector3(),size=new T.Vector2(),sunFocus=new T.Vector2(1e8,1e8);
      const presets=[
        {name:'第一身駕駛席'},
        {name:'正後方跟車',angle:0},
        {name:'右後方跟車',angle:.58},
        {name:'左後方跟車',angle:-.58},
        {name:'車頭正面跟車',angle:Math.PI}
      ];
      let mode=0,orbitOffset=0,zoom=1,driverZoom=1,clock=0,routeObj=null,lastPath=null,shadowTime=0,traffic=null,trafficMeshes=[];
      const windowMats=mats.filter(m=>m.emissiveMap),sunOffset=new T.Vector3();
      const fogNight=color('#28394e'),fogDay=color('#c5d9e5'),fogDusk=color('#c49b91');
      const skyNight=color('#96b2de'),skyDay=color('#e2f2ff'),groundNight=color('#666b85'),groundDay=color('#a09792');
      const sunDay=color('#fff1db'),sunDusk=color('#ffac70');
      let lastQuarter=-1;
      function setTime(minutes){
        const quarter=Math.floor(minutes*4);if(quarter===lastQuarter)return;
        lastQuarter=quarter;
        const light=HKDayCycle.lighting(minutes);
        sky.day.value=light.day;sky.twilight.value=light.twilight;
        sky.solar.value.set(light.east,light.up,light.south).normalize();
        HKCityFinish.setTime(light,sky.solar.value);
        window.HKTimesSquare?.setTime(minutes);
        sunOffset.copy(sky.solar.value);sunOffset.y=Math.max(.09,sunOffset.y);sunOffset.normalize().multiplyScalar(390);
        if(renderer.shadowMap.enabled&&!sun.visible&&light.day>.001)renderer.shadowMap.needsUpdate=true;
        sun.visible=light.day>.001;sun.intensity=2.48*light.day;sun.color.copy(sunDay).lerp(sunDusk,light.twilight);
        hemi.color.copy(skyNight).lerp(skyDay,light.day);hemi.groundColor.copy(groundNight).lerp(groundDay,light.day);
        hemi.intensity=lerp(.70,1.48,light.day);
        scene.fog.color.copy(fogNight).lerp(fogDay,light.day).lerp(fogDusk,light.twilight*.73);
        for(const m of windowMats)m.emissiveIntensity=light.lamps*.64;
        metro?.setTime(minutes,light.lamps);
        HKShopLights.setTime(minutes,light.day);
        lights.setAmount(light.lamps);HKModels.setNightLighting(light.lamps);
        for(const item of timedLandmarks)item.setTime(minutes,light.lamps);
      }
      setTime(HKDayCycle.defaultStart);
      function roadway(x,z,level){
        return height.surface?.(x,z,level)??(height(x,z)+4.4*level);
      }
      function groundCar(mesh,c,player=false){
        const x=c.x,z=c.z,yaw=c.yaw,dx=Math.sin(yaw),dz=-Math.cos(yaw);
        let level=c.layer??c.l??0;
        if(player&&c.layer==null){const r=sim.nearestRoad(x,z);level=r?.road?.l||0;}
        const axles=player?playerTaxi.axles:null;
        const front=axles?.front??(c.kind==='tram'?2:c.kind==='bus'?2.9:c.kind==='minibus'?1.98:1.36);
        const rear=axles?.rear??front,across=axles?.halfTrack??(c.kind==='bus'?.92:.76);
        const wheels=(f,s)=>roadway(x+dx*f-dz*s,z+dz*f+dx*s,level);
        const fr=wheels(front,across),fl=wheels(front,-across),rr=wheels(-rear,across),rl=wheels(-rear,-across);
        const y=((fr+fl)*rear+(rr+rl)*front)*.5/(front+rear);
        mesh.rotation.order='YXZ';mesh.position.set(x,y+.04,z);mesh.rotation.y=-yaw;
        mesh.rotation.x=Math.atan2((fr+fl-rr-rl)*.5,front+rear);
        mesh.rotation.z=Math.atan2((fr+rr-fl-rl)*.5,across*2);
      }
      function routeDraw(route){
        if(lastPath===route?.points)return;
        lastPath=route?.points;if(routeObj){scene.remove(routeObj);routeObj.geometry.dispose();routeObj.material.dispose();routeObj=null;}
        if(!route||route.arrived)return;
        const buf=new Batch(),c=color('#6edece');
        for(let i=1;i<route.points.length;i++){
          const a=route.points[i-1],b=route.points[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.1)continue;const nx=-dz/len*.32,nz=dx/len*.32;
          const level=route.layers?.[i-1]||0;
          for(let d=0;d<len;d+=6){const e=Math.min(len,d+4),p=[a[0]+dx*d/len,a[1]+dz*d/len],q=[a[0]+dx*e/len,a[1]+dz*e/len];
            const corner=(p,side)=>{const x=p[0]+side*nx,z=p[1]+side*nz;return [x,roadway(x,z,level)+.075,z];};
            buf.quad(corner(p,-1),corner(p,1),corner(q,1),corner(q,-1),c);}
        }
        routeObj=buf.mesh(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),scene,false,false);
      }
      function setLens(){
        const inside=mode===0;
        // Leave enough horizontal road visible in portrait orientation.
        const portraitFov=2*Math.atan(Math.tan(Math.PI/7)/cam.aspect)*180/Math.PI;
        cam.fov=inside?limit(Math.max(65,portraitFov)*driverZoom,48,98):44;
        cam.near=inside ? .08 : .15;cam.updateProjectionMatrix();
        driver.cabin.visible=inside;car.visible=!inside;
        canvas.dataset.view=inside?'driver':'chase';
      }
      let previousExtra=false,shadowWait=0;
      function syncShadows(){
        const enabled=HKScenery.graphics.shadows==='on';
        if(enabled===renderer.shadowMap.enabled)return;
        // Changing the light's shadow flag also updates Three's material variants.
        sun.castShadow=renderer.shadowMap.enabled=enabled;
        renderer.shadowMap.needsUpdate=enabled&&sun.visible;
        if(!enabled&&sun.shadow.map){
          sun.shadow.map.dispose();
          sun.shadow.map=null;
        }
      }
      function resize(){
        syncShadows();
        const w=canvas.clientWidth,h=canvas.clientHeight;
        if(!w||!h)return;
        const ratio=budget.ratio(w,h);
        if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))
          renderer.setDrawingBufferSize(w,h,ratio);
        // Dynamic main-view changes must not reallocate three mirror targets.
        const mirrorRatio=compact?HKScenery.renderRatio(w,h):1;
        driver.resizeMirrors(mirrorRatio*HKScenery.graphics.mirror/100,w,h);
        cam.aspect=w/h;setLens();renderer.getDrawingBufferSize(size);params.value.copy(size);
      }
      resize();window.addEventListener('resize',resize);
      let currentSignal=null,redCrossed=false,lastFront=null,forceSnap=true,chaseRange=Infinity;
      // Exercise the real material variants in a one-pixel offscreen pass.
      // Substituting a basic material leaves shaders and shop atlases cold
      // until a first turn brings them into a mirror.
      const warmCamera=new T.OrthographicCamera(-1050,1050,1050,-1050,1,1500);
      warmCamera.userData.preparing=true;
      const warmTarget=new T.WebGLRenderTarget(1,1);
      const lastWarm=new T.Vector2(Infinity,Infinity);
      // Spend spare desktop time on one distant skyline cell or one
      // permanent landmark. No cloned geometry or new render targets.
      const stage=compact?null:new T.Scene();
      const pendingLandmarks=[],compiled=new WeakSet();
      // Borrow just the solid mesh. Rendering its children as well would
      // upload an entire page of street signs alongside the facade.
      const proxy=stage&&new T.Mesh();
      if(proxy)proxy.frustumCulled=false;
      if(stage){
        stage.matrixWorldAutoUpdate=false;stage.fog=scene.fog;
        for(const o of scene.children)if(o.isLight)stage.children.push(o);
        for(const item of landmarks){
          if(!item.mesh||!Number.isFinite(item.x)||!Number.isFinite(item.z))continue;
          const parts=[];
          item.mesh.traverse(o=>{
            if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.name!=='Site lettering'&&
               !Array.isArray(o.material)&&!o.material.map&&o.material.visible)parts.push(o);
          });
          if(parts.length)pendingLandmarks.push({x:item.x,z:item.z,parts});
        }
      }
      function warmTurn(x,z,dx,dz){
        const keep=stage.children.length;
        let best=Infinity,index=-1;
        for(let i=0;i<pendingLandmarks.length;i++){
          const p=pendingLandmarks[i],a=p.x-x,b=p.z-z;
          const d=a*a+b*b;
          if(d>2350*2350)continue;
          const score=d-2*(a*dx+b*dz);
          if(score<best){best=score;index=i;}
        }
        if(index>=0){
          const item=pendingLandmarks[index];
          x=item.x;z=item.z;
          const part=item.parts.pop();
          proxy.geometry=part.geometry;proxy.material=part.material;
          proxy.matrixWorld.copy(part.matrixWorld);
          proxy.receiveShadow=part.receiveShadow;
          stage.children.push(proxy);
          if(!item.parts.length)pendingLandmarks.splice(index,1);
        }else{
          const sky=stream.nextSky();
          if(!sky)return false;
          stage.children.push(sky);
          x=sky.userData.centerX;z=sky.userData.centerZ;
        }
        const target=renderer.getRenderTarget();
        try{
          warmCamera.up.set(0,0,-1);warmCamera.position.set(x,1150,z);warmCamera.lookAt(x,0,z);
          // The back buffer and a linear target use different shader
          // variants. Compile the former before binding the latter.
          if(index>=0&&!target&&!compiled.has(proxy.material)){
            renderer.compile(stage,warmCamera);
            compiled.add(proxy.material);
          }
          renderer.setRenderTarget(warmTarget);renderer.render(stage,warmCamera);
        }finally{
          renderer.setRenderTarget(target);stage.children.length=keep;
        }
        return true;
      }
      function warmDeparture(x,z){
        if(compact||Math.hypot(x-lastWarm.x,z-lastWarm.y)<400)return;
        lastWarm.set(x,z);warmCamera.up.set(0,0,-1);warmCamera.position.set(x,1150,z);warmCamera.lookAt(x,0,z);
        const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
        try{
          renderer.shadowMap.needsUpdate=false;
          renderer.setRenderTarget(warmTarget);renderer.render(scene,warmCamera);
        }finally{
          renderer.setRenderTarget(target);renderer.shadowMap.needsUpdate=shadow;
        }
      }
      function frame(dt,active,braking=false,glance=0,elapsed=dt,lastTickMs=0,frameStart=performance.now()){
        const driving=active&&!forceSnap&&!document.hidden;
        const resized=budget.sample(elapsed,driving,previousExtra||lastTickMs>=14);
        if(resized)resize();
        // The first driving frame has the chosen rank's position and road level.
        if(!traffic&&window.HKTraffic){
          traffic=HKTraffic.create(map,sim,signals,lastQuarter/4);
          trafficMeshes=traffic.vehicles.map(v=>{
            if(v.kind==='tram')return null;
            const mesh=HKModels.createVehicle(v.kind,v.color,v.operator,v.model);
            addContact(mesh,v.kind==='bus',v.kind==='minibus');
            const lens=v.kind==='bus'?'bus':v.model==='comfort'||v.model==='sedan'?'saloon':'npc-'+v.model;
            lights.fitVehicle(mesh,lens);
            scene.add(mesh);
            return mesh;
          });
        }
        updateDropBay(sim.state.taxi);
        const state=sim.state,p=presets[mode];clock+=dt;
        if(active)metro?.advance(dt);
        if(mode!==0)playerTaxi.update(state,active?dt:0,braking);
        const lead=85+Math.abs(state.speed)*5;
        const ahead=state.speed>=0&&sim.routeAhead(lead);
        const direction=state.speed<0?-1:1;
        const streamStart=performance.now();
        const dx=ahead?ahead[0]-state.x:direction*Math.sin(state.yaw)*lead;
        const dz=ahead?ahead[1]-state.z:-direction*Math.cos(state.yaw)*lead;
        stream.update(state.x,state.z,dx,dz,forceSnap,undefined,undefined,frameStart);
        const streamMs=performance.now()-streamStart;
        if(forceSnap)warmDeparture(state.x,state.z);
        if(active||forceSnap)life.update(state.x,state.z);
        if(traffic&&active)traffic.step(dt,state,lastQuarter/4);
        for(let i=0;i<trafficMeshes.length;i++){
          const npc=traffic.vehicles[i],visible=npc.active!==false&&Math.hypot(npc.x-state.x,npc.z-state.z)<HKTraffic.drawDistance;
          let mesh=trafficMeshes[i];
          if(!mesh){
            if(!visible)continue;
            mesh=trafficMeshes[i]=HKTrams.model(npc);scene.add(mesh);
          }
          mesh.visible=visible;
          if(visible){groundCar(mesh,npc);if(npc.kind==='tram')mesh.userData.destination(npc.outbound);}
        }
        HKCityFinish.setCovered(state.layer<0);
        groundCar(car,state,true);lights.follow(car,state.layer<0);
        const fx=state.x+sim.body.halfLength*Math.sin(state.yaw),fz=state.z-sim.body.halfLength*Math.cos(state.yaw);
        redCrossed=false;
        if(active&&state.layer===0&&state.speed>0&&currentSignal&&currentSignal.distance<5&&lastFront){
          const h=currentSignal.head,delta=Math.hypot(fx-lastFront[0],fz-lastFront[1]);
          const before=(lastFront[0]-h.x)*h.dx+(lastFront[1]-h.z)*h.dz,after=(fx-h.x)*h.dx+(fz-h.z)*h.dz;
          if(delta<5&&before<0&&after>=0){
            const t=-before/(after-before);
            const x=lastFront[0]+t*(fx-lastFront[0]),z=lastFront[1]+t*(fz-lastFront[1]);
            const lateral=Math.abs((x-h.x)*h.dz-(z-h.z)*h.dx);
            const phase=t*dt<currentSignal.secondsLeft?currentSignal.phase:signals.phaseFor(h);
            redCrossed=lateral<=h.width/2&&(phase==='red'||phase==='redAmber');
          }
        }
        lastFront=[fx,fz];
        currentSignal=state.layer!==0?null:signals.approach(fx,fz,state.yaw,76);
        drawLamps(dt,mode===0?currentSignal:null,state,forceSnap);
        const k=forceSnap?1:1-Math.exp(-dt*8);focus.x=lerp(focus.x,state.x+Math.sin(state.yaw)*state.speed*.26,k);focus.z=lerp(focus.z,state.z-Math.cos(state.yaw)*state.speed*.26,k);
        focus.y=lerp(focus.y,car.position.y,k);const aspectPad=cam.aspect<.84?1.18:1;
        const busy=resized||stream.uploaded||streamMs>2||performance.now()-frameStart>5;
        const distance=sunFocus.distanceTo(v.set(focus.x,focus.z,0));
        const due=distance>28||shadowTime>4;
        shadowWait=due?shadowWait+dt:0;
        // Don't do the city shadow pass on the same frame as a large
        // upload unless the view moved too far, or the wait has expired.
        const shadowPass=renderer.shadowMap.enabled&&sun.visible;
        const refreshShadow=forceSnap||shadowPass&&renderer.shadowMap.needsUpdate||
          due&&(!shadowPass||!busy||distance>40||shadowWait>=.18);
        let mirrored=false,mirrorMs=0;
        if(mode===0){
          depth.value=-1; // Street-level geometry must remain solid.
          const start=performance.now();
          mirrored=driver.update(car,state,cam,dt,glance,forceSnap,busy||(shadowPass&&refreshShadow),budget.pressure);
          if(mirrored)mirrorMs=performance.now()-start;
        }else{
          const a=p.angle+orbitOffset-state.yaw,ideal=6.8*zoom*aspectPad;
          look.set(car.position.x,car.position.y+.86,car.position.z);
          const rise=1.15*zoom;
          let range=ideal;
          if(state.layer===-1&&window.HKWestTunnels)range=HKWestTunnels.chaseRange(state.x,state.z,a,ideal,height);
          const linedTunnel=state.layer===-13||state.layer===-14||state.layer===-9||state.layer===-7||state.layer===-5||state.layer===-12;
          if(linedTunnel&&tunnelChaseRange)range=tunnelChaseRange(look,a,ideal,rise);
          // Retract immediately at a wall, ease out after clearing the corner.
          // Sweep the elevated path as well when the camera is close to the roof.
          const ceiling=linedTunnel?rise*range/ideal:rise;
          const safe=sim.cameraRange(look,a,range,ceiling);
          chaseRange=forceSnap?safe:Math.min(safe,chaseRange+dt*5);
          range=chaseRange;
          let lift=linedTunnel?rise*range/ideal:rise;
          if(!linedTunnel&&range<ideal){
            lift+=Math.min(1.65,(ideal-range)*.62);
            const clear=sim.cameraRange(look,a,range,lift);
            lift*=clear/range;range=clear;
          }
          cam.position.set(look.x+Math.sin(a)*range,look.y+lift,look.z+Math.cos(a)*range);
          cam.lookAt(look);cam.updateMatrixWorld();
          v.set(car.position.x,car.position.y+.9,car.position.z).project(cam);
          pivot.value.set((v.x+1)*.5*size.x,(v.y+1)*.5*size.y,0);
          depth.value=-v.copy(car.position).applyMatrix4(cam.matrixWorldInverse).z;
          vanish.value=size.y*.36;
        }
        if(refreshShadow){sunFocus.set(focus.x,focus.z);sun.target.position.copy(focus);sun.position.copy(focus).add(sunOffset);renderer.shadowMap.needsUpdate=shadowPass;shadowTime=shadowWait=0;}
        shadowTime+=dt;forceSnap=false;water.offset.x=clock*.0008;water.offset.y=clock*.00022;
        vessels[0].position.x=-305+Math.sin(clock*.012)*56;vessels[0].position.z=405+Math.sin(clock*.012)*45;
        if(compact&&window.HKGreenIsland){
          const far=HKGreenIsland.mobileFar(cam);
          if(cam.far!==far){cam.far=far;cam.updateProjectionMatrix();}
        }
        routeDraw(sim.route);
        const prepared=stage&&driving&&!busy&&!mirrored&&!refreshShadow&&!budget.pressure&&
          !renderer.shadowMap.needsUpdate&&performance.now()-frameStart+drawCost<9&&warmTurn(state.x,state.z,dx,dz);
        const submit=performance.now();renderer.render(scene,cam);
        const mainMs=performance.now()-submit;
        previousExtra=busy||prepared||mirrored||(shadowPass&&refreshShadow)||!driving;
        if(driving&&!resized&&!(shadowPass&&refreshShadow))drawCost=lerp(drawCost,Math.min(13,mainMs),.12);
      }
      return {frame,setTime,setVehicle,resize,stream,setPhoneDisplay:driver.setPhoneDisplay,
        prepareDeparture(x,z){updateStops(x,z);decks?.update(x,z);return stream.prepareDeparture(x,z);},get headlightMode(){return lights.mode;},get headlightsOn(){return lights.on;},
        setHeadlights(mode){lights.setHeadlights(mode);lights.follow(car,sim.state.layer<0);},
        get redCrossed(){return redCrossed;},get currentSignal(){return mode===0?currentSignal:null;},resetCamera(){forceSnap=true;currentSignal=null;lastFront=null;},
        orbitCar(delta){if(mode!==0)orbitOffset-=delta;},
        cameraMode(){
          mode=(mode+1)%presets.length;orbitOffset=0;setLens();forceSnap=true;
          return presets[mode].name;
        },zoomBy(n){
        if(mode===0){driverZoom=limit(driverZoom*n,.78,1.18);setLens();}else zoom=limit(zoom*n,.48,1.8);
      },get stats(){return renderer.info.render;},height};
    };
  }
  async function prepare(canvas,map,sim,signals,height,waitForSelection){
    await waitForSelection?.();
    const cache=window.HKStreetLayout;
    const decks=map===window.HKMAP&&cache?.signature===HKTraffic.signature(map)?HKRoadTiles.deckCache(cache.deckRegions):null;
    const steps=sceneSteps(canvas,map,sim,signals,height,decks);
    let deadline=performance.now()+12;
    let step;
    while(!(step=steps.next()).done){
      if(performance.now()<deadline)continue;
      await new Promise(resolve=>setTimeout(resolve,0));
      await waitForSelection?.();
      deadline=performance.now()+12;
    }
    return step.value;
  }
  function create(canvas,map,sim,signals,height,initializeDriver){
    if(!initializeDriver){
      const steps=sceneSteps(canvas,map,sim,signals,height);
      let step;
      do{step=steps.next();}while(!step.done);
      initializeDriver=step.value;
    }
    return initializeDriver();
  }
  return {create,prepare,terrainSampler,groundSampler,tunnelClearance,waterGeometry,bakeDecks(map,height,emit){
    roadsAndFurniture(map,height,null,null,null,groundRoadRibbons(map.roads),null,null,null,emit);
  },bakeGround(map,emit){
    for(const _ of landMesh(map,groundSampler(map.terrain),null,groundRoadRibbons(map.roads),null,null,emit)){}
  }};
})();
