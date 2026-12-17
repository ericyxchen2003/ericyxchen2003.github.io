// Fixtures and their night lighting are fixed in map coordinates.
window.HKStreetLights=(()=>{
  function build(map,height,scene,props,hasSpace,sharedRoad){
    const T=THREE,heads=[],cells=new Map();
    const cell=(x,z)=>Math.floor(x/24)+','+Math.floor(z/24);
    function nearby(x,z,r,visit){
      for(let i=Math.floor((x-r)/24);i<=Math.floor((x+r)/24);i++)
        for(let j=Math.floor((z-r)/24);j<=Math.floor((z+r)/24);j++)
          for(const p of cells.get(i+','+j)||[])visit(p);
    }
    // Longer ways first. At junctions several short ways can share a lantern.
    const ways=[];
    for(const road of map.roads){
      if(road.covered||road.indoor||road.l<0&&!road.underpass)continue;
      // These narrow cuttings have wall fixtures. A freestanding pole based
      // on the tunnel floor sits inside the shoulder or sticks out of the bank.
      if(road.portal&&road.en==='Wuhu Street underpass')continue;
      const sections=[];let total=0;
      const path=road.fork?road.fork.rows.map(([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2]):road.p;
      for(let i=1;i<path.length;i++){
        const a=path[i-1],b=path[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        if(len<.05)continue;
        sections.push({a,start:total,dx:(b[0]-a[0])/len,dz:(b[1]-a[1])/len});
        total+=len;
      }
      if(total>0)ways.push({road,sections,total});
    }
    for(const {road,sections,total} of ways.sort((a,b)=>b.total-a.total)){
      const half=road.w/2,spacing=road.w>=9?34:road.cls==='service'?32:27;
      const count=Math.ceil(total/spacing),interval=total/count;
      function section(at){
        const d=Math.max(0,Math.min(total,at));
        let lo=0,hi=sections.length;
        while(lo+1<hi){const mid=(lo+hi)>>1;if(sections[mid].start<=d)lo=mid;else hi=mid;}
        const {a,start,dx,dz}=sections[lo];
        const row={x:a[0]+dx*(d-start),z:a[1]+dz*(d-start),dx,dz};
        if(road.fork){
          const a=road.fork.rows[lo][0],b=road.fork.rows[lo+1][0];
          const t=(d-start)/((sections[lo+1]?.start??total)-start);
          row.outer=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
        }
        return row;
      }
      for(let k=0;k<count;k++){
        const target=(k+.5)*interval,mid=section(target),floor=height.surface(mid.x,mid.z,road.l,road.id);
        let covered=false;
        nearby(mid.x,mid.z,16,p=>{
          if(Math.abs(p.base-floor)<2&&Math.hypot(mid.x-p.x,mid.z-p.z)<Math.min(16,spacing*.46))covered=true;
        });
        if(covered)continue;
        let head;
        for(const shift of [0,-.2,.2,-.38,.38]){
          const station=target+shift*interval,{x,z,dx,dz,outer}=section(station);
          const side=k%2?1:-1;
          for(const s of (outer?[Math.sign((outer[1]-z)*dx-(outer[0]-x)*dz)]:[side,-side])){
            const elevated=road.l>0;
            const rim=elevated?(height.deckEdge?.(x,z,road.id,s,half+.43)??half+.43):half;
            for(const out of (road.l===0?[1.05,1.7,.67,2.45]:[elevated?-.17:.19])){
              const v=(rim+out)*s;
              const px=outer?outer[0]-dz*out*s:x-dz*v, pz=outer?outer[1]+dx*out*s:z+dx*v;
              if(!road.l&&(!hasSpace(px,pz)||window.HKNorthWorks?.excavated(px,pz)))continue;
              // Keep the public approaches clear. Try the other kerb or
              // shift along this road with the usual lamp spacing rules.
              if(!road.l&&px< -3000&&px> -4500&&pz< -2500&&pz> -3400&&window.HKStonecuttersModels?.atEntrance(px,pz))continue;
              const base=height.surface(px,pz,road.l,road.id);
              if(road.l&&sharedRoad(px,pz,road,base))continue;
              const arm=Math.min(2.15,Math.abs(v)-.35),hx=px+dz*arm*s,hz=pz-dx*arm*s;
              let h=road.w>8?8.3:6.35;
              for(let l=Math.max(1,road.l+1);l<=height.maxLayer;l++){
                for(const [xx,zz] of [[px,pz],[hx,hz]]){
                  const ceiling=height.overhead(xx,zz,l);
                  if(ceiling!==undefined&&ceiling>=base)h=Math.min(h,ceiling-base-1.55);
                }
              }
              if(h<3.6)continue;
              props.add('pole',px,base+h/2,pz,.073,h,.073,'#65716f');
              const angle=Math.atan2(dz*s,-dx*s);
              props.add('box',(px+hx)/2,base+h-.07,(pz+hz)/2,.105,.12,arm,'#747e79',angle);
              props.add('box',hx,base+h-.12,hz,.43,.17,.86,'#909790',angle);
              head={x:hx,y:base+h-.218,z:hz,angle,base,road:road.id,layer:road.l};
              break;
            }
            if(head)break;
          }
          if(head)break;
        }
        if(!head&&road.l===0){
          for(const shift of [0,-.28,.28]){
            const station=target+shift*interval,{x,z,dx,dz}=section(station),base=height(x,z);
            const top=Math.min(base+5.0,(height.overhead(x,z)??Infinity)-1.35);
            if(top-base<3.45)continue;
            for(const s of [-1,1]){
              const nx=-dz*s,nz=dx*s,d=hasSpace.wallMount(x,z,nx,nz,half,top);
              if(!Number.isFinite(d))continue;
              const reach=Math.min(1.7,d-.35),hx=x+nx*(d-reach),hz=z+nz*(d-reach),angle=Math.atan2(nx,nz);
              props.add('box',x+nx*(d-.045),top-.12,z+nz*(d-.045),.26,.46,.16,'#647170',angle);
              props.add('box',x+nx*(d-reach/2),top,z+nz*(d-reach/2),.10,.09,reach,'#808d89',angle);
              props.add('box',hx,top-.10,hz,.43,.14,.85,'#909790',angle);
              head={x:hx,y:top-.184,z:hz,angle,base,road:road.id,layer:road.l};
              break;
            }
            if(head)break;
          }
        }
        if(head){heads.push(head);const key=cell(head.x,head.z);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(head);}
      }
    }
    for(const [x,z] of [...(window.HKHoManTin?.parkLamps||[]),...(window.HKKowloonGarden?.lamps||[]),...(window.HKTongParkLamps||[]),...(window.HKKaiTakParks?.lamps||[]),...(window.HKShamShuiPoParks?.lamps||[]),...(window.HKShekKipMeiParks?.lamps||[]),...(window.HKCheungShaWanParks?.lamps||[]),...(window.HKLaiChiKokParks?.lamps||[]),...(window.HKLokFuSites?.lamps||[])]){
      if(!hasSpace(x,z))continue;
      const base=height(x,z);
      if((height.overhead(x,z)??Infinity)-base<5)continue;
      let covered=false;
      nearby(x,z,12,p=>{if(Math.hypot(p.x-x,p.z-z)<12&&Math.abs(base-p.base)<3)covered=true;});
      if(covered)continue;
      props.add('pole',x,base+2.05,z,.065,4.1,.065,'#52635a');
      props.add('box',x,base+4.1,z,.55,.16,.55,'#6e7c72');
      const head={x,z,y:base+4.01,angle:0,base,road:null,layer:0},key=cell(x,z);
      heads.push(head);
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(head);
    }
    window.HKShekKipMeiParks?.furnish?.(height,props,heads);
    window.HKTszWanShanSites?.furnish?.(height,props,heads);
    window.HKDiamondHillSites?.furnish?.(height,props,heads);
    window.HKSanPoKongSites?.furnish?.(height,props,heads);
    window.HKLokFuSites?.furnish?.(height,props,heads);
    window.HKLaiChiKokParks?.furnish?.(height,props,heads);
    return {heads,nearby,...lightField(heads)};
  }

  // Store only lit 16 × 16 blocks. The final row and column carry the first
  // samples of the next blocks, so hardware filtering works across boundaries.
  const blockSize=16, stride=blockSize+1;
  function packLightBlocks(blocks,ids,lookupWidth,lookupHeight){
    const T=THREE,cols=Math.ceil(Math.sqrt(blocks.length));
    const width=cols*stride,height=Math.ceil(blocks.length/cols)*stride;
    const data=new Uint8Array(width*height*4),addresses=new Uint8Array(ids.length*4);
    // Slot zero is black and is shared by every unlit block.
    for(let id=1;id<blocks.length;id++){
      const source=blocks[id],x=id%cols*stride,y=Math.floor(id/cols)*stride;
      for(let row=0;row<stride;row++){
        const start=row*stride*4;
        data.set(source.subarray(start,start+stride*4),((y+row)*width+x)*4);
      }
    }
    for(let i=0;i<ids.length;i++){
      const x=ids[i]%cols,y=Math.floor(ids[i]/cols);
      addresses[i*4]=x&255;addresses[i*4+1]=y&255;
      addresses[i*4+2]=x>>8;addresses[i*4+3]=y>>8;
    }
    const texture=new T.DataTexture(data,width,height,T.RGBAFormat);
    texture.minFilter=texture.magFilter=T.LinearFilter;texture.needsUpdate=true;
    const lookup=new T.DataTexture(addresses,lookupWidth,lookupHeight,T.RGBAFormat);
    lookup.minFilter=lookup.magFilter=T.NearestFilter;lookup.needsUpdate=true;
    return {texture,lookup};
  }

  // Four height samples share RGBA. The lookup and the lighting texture are
  // fixed for the lifetime of the city, including after station transfers.
  const spacing=5,vertical=4,scale=2.6;
  function bakeField(heads){
    const T=THREE,range=20;
    let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity,bottom=Infinity,top=-Infinity;
    for(const p of heads){
      west=Math.min(west,p.x);east=Math.max(east,p.x);north=Math.min(north,p.z);south=Math.max(south,p.z);
      bottom=Math.min(bottom,p.base);top=Math.max(top,p.y);
    }
    const x0=Math.floor((west-range)/spacing)*spacing,z0=Math.floor((north-range)/spacing)*spacing;
    const y0=Math.floor((bottom-5)/vertical)*vertical;
    const nx=Math.ceil((east+range-x0)/spacing)+1,nz=Math.ceil((south+range-z0)/spacing)+1;
    const ny=Math.ceil((top+4-y0)/vertical)+1,groups=Math.ceil(ny/4);
    const cols=Math.ceil(Math.sqrt(groups*nz/nx));
    const blockCols=Math.ceil(nx/blockSize),blockRows=Math.ceil(nz/blockSize);
    const lookupWidth=cols*blockCols,lookupHeight=Math.ceil(groups/cols)*blockRows;
    const ids=new Uint32Array(lookupWidth*lookupHeight),blocks=[null];
    function add(slot,offset,value){
      let id=ids[slot];
      if(!id){id=ids[slot]=blocks.length;blocks.push(new Uint8Array(stride*stride*4));}
      const block=blocks[id];
      block[offset]=Math.min(255,block[offset]+value);
    }
    for(const p of heads){
      const reach=p.flood?65:range;
      const ix0=Math.max(0,Math.ceil((p.x-reach-x0)/spacing)),ix1=Math.min(nx-1,Math.floor((p.x+reach-x0)/spacing));
      const iz0=Math.max(0,Math.ceil((p.z-reach-z0)/spacing)),iz1=Math.min(nz-1,Math.floor((p.z+reach-z0)/spacing));
      for(let iy=Math.ceil((p.base-5-y0)/vertical);iy<ny&&y0+iy*vertical<p.y+3.5;iy++){
        const y=y0+iy*vertical,dy=y-p.y;
        // Keep a flyover's wash on its own deck; a downlight falls off above its housing.
        const fall=Math.max(0,Math.min(1,(y-p.base+4.5)/4.5,(3.5-dy)/4));
        const beam=p.flood?Math.max(0,Math.min(1,-dy/(p.y-p.base))):0;
        const group=iy>>2,baseSlot=Math.floor(group/cols)*blockRows*lookupWidth+group%cols*blockCols;
        for(let iz=iz0;iz<=iz1;iz++){
          const dz=z0+iz*spacing-p.z-(p.aimZ||0)*beam;
          const blockRow=baseSlot+Math.floor(iz/blockSize)*lookupWidth,v=iz%blockSize;
          for(let ix=ix0;ix<=ix1;ix++){
            const dx=x0+ix*spacing-p.x-(p.aimX||0)*beam,d2=dx*dx+dz*dz+dy*dy;
            if(d2>=reach*reach)continue;
            const edge=1-d2*d2/reach**4;
            const value=p.flood?1.05*fall*edge*edge/(1+d2/1050):125*fall*edge*edge/(d2+33);
            const delta=Math.round(255*value/scale);
            if(!delta)continue;
            const slot=blockRow+Math.floor(ix/blockSize),u=ix%blockSize;
            const k=(v*stride+u)*4+(iy&3);
            add(slot,k,delta);
            if(u===0&&ix>0)add(slot-1,k+blockSize*4,delta);
            if(v===0&&iz>0){
              const edge=k+blockSize*stride*4;
              add(slot-lookupWidth,edge,delta);
              if(u===0&&ix>0)add(slot-lookupWidth-1,edge+blockSize*4,delta);
            }
          }
        }
      }
    }
    const {texture,lookup}=packLightBlocks(blocks,ids,lookupWidth,lookupHeight);
    return {
      hkStreetField:{value:texture},hkLampAmount:{value:0},hkFieldOrigin:{value:new T.Vector3(x0,y0,z0)},
      hkFieldSize:{value:new T.Vector3(nx,ny,nz)},hkAtlasSize:{value:new T.Vector2(texture.image.width,texture.image.height)},hkAtlasCols:{value:cols},
      hkStreetLookup:{value:lookup},hkLookupSize:{value:new T.Vector2(lookupWidth,lookupHeight)},hkBlockCounts:{value:new T.Vector2(blockCols,blockRows)}
    };
  }
  function lightField(heads){
    if(!heads.length)return {bind(){},setAmount(){}};
    const uniforms=bakeField(heads);
    const materialSet=new WeakSet();
    function bind(root){
      root.traverse(o=>{
        if(!o.isMesh)return;
        for(const mat of [].concat(o.material)){
          if(materialSet.has(mat)||!(mat.isMeshLambertMaterial||mat.isMeshPhongMaterial||mat.isMeshStandardMaterial))continue;
          materialSet.add(mat);
          const previous=mat.onBeforeCompile,key=mat.customProgramCacheKey();
          mat.onBeforeCompile=function(shader,renderer){
            previous.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);
            shader.vertexShader='varying vec3 hkStreetPosition;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
              vec4 hkPos=vec4(transformed,1.0);
              #ifdef USE_BATCHING
                hkPos=batchingMatrix*hkPos;
              #endif
              #ifdef USE_INSTANCING
                hkPos=instanceMatrix*hkPos;
              #endif
              hkStreetPosition=(modelMatrix*hkPos).xyz;`);
            shader.fragmentShader=`varying vec3 hkStreetPosition;
              uniform sampler2D hkStreetField, hkStreetLookup;
              uniform float hkLampAmount, hkAtlasCols;
              uniform vec3 hkFieldOrigin, hkFieldSize;
              uniform vec2 hkAtlasSize, hkLookupSize, hkBlockCounts;
              float streetSlice(vec2 grid,float y){
                float group=floor(y*0.25);
                vec2 tile=vec2(mod(group,hkAtlasCols),floor(group/hkAtlasCols));
                vec2 block=floor(grid/${blockSize}.0);
                vec4 address=floor(texture2D(hkStreetLookup,(tile*hkBlockCounts+block+0.5)/hkLookupSize)*255.0+0.5);
                vec2 slot=address.rg+256.0*address.ba;
                vec4 values=texture2D(hkStreetField,(slot*${stride}.0+mod(grid,${blockSize}.0)+0.5)/hkAtlasSize);
                float channel=mod(y,4.0);
                if(channel<0.5)return values.r;
                if(channel<1.5)return values.g;
                return channel<2.5?values.b:values.a;
              }
              float streetWash(){
                vec3 p=(hkStreetPosition-hkFieldOrigin)/vec3(${spacing}.0,${vertical}.0,${spacing}.0);
                if(any(lessThan(p,vec3(0.0)))||any(greaterThanEqual(p,hkFieldSize-1.0)))return 0.0;
                float y=floor(p.y);
                return ${scale}*mix(streetSlice(p.xz,y),streetSlice(p.xz,y+1.0),fract(p.y));
              }\n`+shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
                if(hkLampAmount>0.0){
                  float facing=0.58+0.42*max(0.0,dot(normal,viewMatrix[1].xyz));
                  reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.0,0.79,0.53)*facing*hkLampAmount*streetWash();
                }`);
          };
          mat.customProgramCacheKey=()=>key+'|fixed-street-light';mat.needsUpdate=true;
        }
      });
    }
    return {bind,setAmount(value){uniforms.hkLampAmount.value=value;}};
  }
  return {build};
})();
