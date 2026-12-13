/* Navigation and collisions are resident. Visual assets follow the vehicle or inspector. */
window.HKScenery=(()=>{
  const SPAN=200, drivingRadius=410, key=(x,z)=>Math.floor(x/SPAN)+','+Math.floor(z/SPAN);
  // Phones share a much smaller graphics budget with the browser tab.
  const compact=window.matchMedia?.('(pointer: coarse)').matches && Math.min(innerWidth,innerHeight)<=820;
  const phoneProfiles={
    smooth:{scale:1,pixels:1000000},
    balanced:{scale:1.5,pixels:1100000},
    high:{scale:2,pixels:1650000}
  };
  const qualityKey='harbour-drive.phone-quality';
  let phoneQuality='balanced';
  if(compact){
    try{
      const saved=localStorage.getItem(qualityKey);
      if(Object.hasOwn(phoneProfiles,saved))phoneQuality=saved;
    }catch{/* Storage can be unavailable for local copies. */}
  }
  function setPhoneQuality(value){
    if(!compact||!Object.hasOwn(phoneProfiles,value))return;
    phoneQuality=value;
    try{localStorage.setItem(qualityKey,value);}catch{/* Use the selection for this session. */}
  }
  function renderRatio(width,height){
    const native=window.devicePixelRatio||1;
    if(!compact)return Math.min(native,1.55);
    const {scale,pixels}=phoneProfiles[phoneQuality];
    return Math.min(native,scale,Math.sqrt(pixels/(width*height)));
  }
  // Lower only the 3D backing buffer after sustained missed frames.
  // Ignore loading, background tabs and pauses. Recovery is deliberately
  // slower, with longer backoff if a higher scale proves unsustainable.
  function frameBudget(){
    let scale=1,elapsed=0,slow=0,frames=0,good=0,cooldown=0,recovery=9;
    function sample(dt,active){
      if(compact)return false;
      if(!active||dt<=0||dt>.15){
        elapsed=slow=frames=good=0;
        return false;
      }
      if(cooldown>0){cooldown-=dt;return false;}
      elapsed+=dt;frames++;
      if(dt>.021)slow++;
      if(elapsed<1.25)return false;
      const previous=scale;
      if(slow>frames*.24){
        scale=Math.max(.7,scale-.1);good=0;
      }else if(slow<frames*.035){
        good+=elapsed;
        if(good>=recovery&&scale<1){
          scale=Math.min(1,scale+.1);good=0;
          recovery=Math.min(60,recovery*2);
        }
      }else good=0;
      elapsed=slow=frames=0;
      if(Math.abs(scale-previous)<.01)return false;
      cooldown=1.25;
      return true;
    }
    return {sample,ratio:(w,h)=>renderRatio(w,h)*scale};
  }
  const smoothDriving=()=>compact&&phoneQuality==='smooth';
  const url=(file,mime='image/webp',fallback='scenery/'+file)=>{
    const node=document.getElementById('asset-'+file);
    return node?'data:'+mime+';base64,'+node.textContent:fallback;
  };
  async function loadOverviews(pages){
    const atlas=new Image();atlas.src=url('region-overviews.webp','image/webp','scenery/region-overviews.webp?v=970bfd433d0df6e8');
    try{await atlas.decode();}
    catch{
      // Older multi-file installs may still have only the individual sheets.
      return Promise.all(pages.map(async page=>{
        const image=new Image();image.src=url(page.base);await image.decode();return image;
      }));
    }
    const size=atlas.naturalWidth/4;
    return pages.map((_,i)=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
      canvas.getContext('2d').drawImage(atlas,(i%4)*size,Math.floor(i/4)*size,size,size,0,0,size,size);
      return canvas;
    });
  }
  const roofs=['ground','north','mong-kok','tai-kok-tsui','west-kowloon','hung-hom','to-kwa-wan',
    'kowloon-city','kowloon-tong','kai-tak','sham-shui-po','shek-kip-mei','cheung-sha-wan','lai-chi-kok','stonecutters','lok-fu','wong-tai-sin','diamond-hill','tsz-wan-shan','ngau-chi-wan','kennedy-town'];
  function distanceToCell(o,x,z){
    const dx=Math.max(0,Math.abs(x-o.x)-o.half),dz=Math.max(0,Math.abs(z-o.z)-o.half);
    return Math.sqrt(dx*dx+dz*dz);
  }
  function districtPhotos(overviews,prepareTexture){
    const sheets=overviews.map((preview,i)=>{
      const base=new THREE.Texture(preview);base.colorSpace=THREE.SRGBColorSpace;base.anisotropy=4;base.needsUpdate=true;
      return {preview,base,file:HK_GROUND_TILES[i].base,roofFile:roofs[i]+'.jpg',distance:Infinity,
        ground:{},roof:{},material:null};
    });
    let jobs=0,revision=0;
    function request(sheet,roof){
      const slot=roof?sheet.roof:sheet.ground;
      jobs++;slot.pending=true;const image=new Image();
      image.src=roof?url(sheet.roofFile,'image/jpeg',sheet.roofFile):url(sheet.file);
      image.decode().then(()=>{if(slot.wanted)slot.ready=image;},()=>{slot.retry=performance.now()+3000;})
        .finally(()=>{jobs--;slot.pending=false;});
    }
    function use(sheet,roof,image){
      revision++;
      if(roof){
        if(sheet.roof.texture)sheet.roof.texture.dispose();
        const texture=image?new THREE.Texture(image):sheet.base;
        if(image){texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;texture.needsUpdate=true;prepareTexture(texture);}
        sheet.roof.texture=image?texture:null;sheet.material.map=texture;
      }else{
        sheet.base.dispose();sheet.base.image=image||sheet.preview;sheet.base.needsUpdate=true;
        if(image)prepareTexture(sheet.base);
      }
    }
    function update(radius,smooth=false,inspecting=false){
      const candidates=[];
      // One district sheet keeps the road legible while its sharp tiles arrive.
      let nearest=null;
      if(smooth)for(const sheet of sheets){
        if(sheet.distance<900&&(!nearest||sheet.distance<nearest.distance||
          sheet.distance===nearest.distance&&sheet.ground.active))nearest=sheet;
      }
      for(const sheet of sheets){
        // Ground is visible beyond the detailed buildings. Keep a wider exit
        // band so an intersection on a sheet seam can be crossed repeatedly.
        for(const roof of [false,true]){
          if(roof&&(compact||!sheet.material))continue;
          const slot=roof?sheet.roof:sheet.ground;
          const range=roof?radius+180:Math.max(radius+320,compact?900:1500);
          // Driving already has the aligned district base under each roof.
          // Only the overhead inspector needs a second, full-resolution image.
          // Clear wanted on exit even while decode is still in flight.
          slot.wanted=(!roof||inspecting)&&(smooth?sheet===nearest:sheet.distance<range+(slot.active?300:0));
          if(!slot.wanted){
            slot.ready=null;
            if(slot.active){use(sheet,roof,null);slot.active=false;}
          }else if(!slot.active)candidates.push({sheet,slot,roof,rank:sheet.distance+(roof?280:0)});
        }
      }
      candidates.sort((a,b)=>a.rank-b.rank);
      let uploaded=false;
      for(const {sheet,slot,roof} of candidates){
        if(slot.ready){
          if(uploaded)continue;
          use(sheet,roof,slot.ready);slot.ready=null;slot.active=true;uploaded=true;
        }else if(!slot.pending&&jobs<(smooth?1:2)&&!(performance.now()<slot.retry))request(sheet,roof);
      }
      return uploaded;
    }
    return {sheets,update,get revision(){return revision;}};
  }
  // Preserve world coordinates and UVs. Only normalised attributes can be
  // packed: bright additive lights sometimes exceed 1 and must stay float.
  function packStatic(geometry){
    const {normal,color}=geometry.attributes;
    if(normal?.array instanceof Float32Array&&normal.itemSize===3&&normal.count>=128){
      const a=normal.array,packed=new Int16Array(a.length);
      for(let i=0;i<a.length;i++)packed[i]=Math.round(a[i]*32767);
      geometry.setAttribute('normal',new THREE.BufferAttribute(packed,3,true));
    }
    if(color?.array instanceof Float32Array&&color.itemSize===3&&color.count>=128){
      const a=color.array,packed=new Uint16Array(a.length);
      for(let i=0;i<a.length;i++){
        if(!(a[i]>=0&&a[i]<=1))return;
        packed[i]=Math.round(a[i]*65535);
      }
      geometry.setAttribute('color',new THREE.BufferAttribute(packed,3,true));
    }
  }
  // Many hand-built landmarks emit two triangles for each pane or panel.
  // Share identical corners inside each pair. Keep the original triangle
  // order so all existing level-of-detail draw ranges still work.
  function indexPanels(g){
    const {position,normal,color}=g.attributes;
    if(g.index||!position||position.count<1024||!normal||!color||
       Object.keys(g.attributes).length!==3||Object.keys(g.morphAttributes).length)return;
    const attrs=[position,normal,color],count=position.count;
    if(attrs.some(a=>a.itemSize!==3||a.count!==count||a.isInterleavedBufferAttribute))return;
    const p=position.array,n=normal.array,c=color.array;
    const same=(a,i,j)=>a[i]===a[j]&&a[i+1]===a[j+1]&&a[i+2]===a[j+2];
    const indices=count<65535?new Uint16Array(count):new Uint32Array(count);
    let used=0;
    for(let i=0;i<count;i++){
      let match=-1;
      // Compare only with the preceding triangle, including across strips.
      const end=i-i%3;
      for(let j=end-3;j>=0&&j<end;j++){
        if(same(p,i*3,j*3)&&same(n,i*3,j*3)&&same(c,i*3,j*3)){match=indices[j];break;}
      }
      indices[i]=match<0?used++:match;
    }
    if(used>count*.85)return;
    for(const name of ['position','normal','color']){
      const {array,normalized}=g.attributes[name],out=new array.constructor(used*3);
      let next=0;
      for(let i=0;i<count;i++){
        if(indices[i]!==next)continue;
        out[next*3]=array[i*3];out[next*3+1]=array[i*3+1];out[next*3+2]=array[i*3+2];next++;
      }
      g.setAttribute(name,new THREE.BufferAttribute(out,3,normalized));
    }
    g.setIndex(new THREE.BufferAttribute(indices,1));
  }
  function removeGroup(group){
    if(!group)return;
    group.removeFromParent();
    // A streamed block can also be cancelled before it joins the scene.
    group.userData?.releaseBoards?.();
    group.traverse(o=>{
      if(o.isInstancedMesh)o.dispose();
      if(o.isMesh&&!o.geometry.userData.shared)o.geometry.dispose();
    });
  }
  function create(scene,build,skyline,prepareTexture,photos){
    const cells=new Map(),tiles=[],groundMeshes=[],detailedGround=new Set(),gpu=new THREE.TextureLoader();
    const preparedBases=new WeakSet();
    let uploaded=false;
    let textureJobs=0,stamp=-1,revision=0,previousInspectionRadius,previousSmooth,skyWait=0;
    function bucket(x,z){
      const k=key(x,z);
      if(!cells.has(k)){
        const ix=Math.floor(x/SPAN),iz=Math.floor(z/SPAN);
        cells.set(k,{x:(ix+.5)*SPAN,z:(iz+.5)*SPAN,buildings:[],shops:[],facades:[],stalls:[],entrances:[],props:[],half:SPAN/2,group:null});
      }
      return cells.get(k);
    }
    function putTerrain(mat,texture,x,z,sheet){
      tiles.push({x,z,sheet,half:160,mat,base:mat.map,texture,ready:null,loaded:null,pending:false,retry:0,wanted:false});
    }
    function putGround(x,z,half,overview,build){
      groundMeshes.push({x,z,half,overview,build,detail:null});
    }
    // The mirror is 80 pixels tall. Use the existing edge-matched terrain
    // overview beyond the adjacent street, keeping portal cut-outs untouched.
    // Keep the detailed meshes warm, but send just one representation
    // to the GPU. A missing skyline must never hide a whole building.
    function setDetail(c, enabled){
      if(!c.group||!c.sky)return;
      c.group.visible=enabled;
      c.sky.visible=!enabled;
    }
    function mirrorTerrain(eye){
      for(const c of nearbyCells){
        if(c.group&&c.sky)setDetail(c,c.detailed&&(!eye||distanceToCell(c,eye.x,eye.z)<105));
      }
      for(const g of detailedGround){
        const overview=eye!==null&&distanceToCell(g,eye.x,eye.z)>90;
        g.overview.visible=overview;g.detail.visible=!overview;
      }
    }
    // Rebuild the neighbourhood after moving a block, rather than scanning the
    // whole map at every frame. Sweep the old neighbourhood once on departure.
    let nearbyCells=[],nearbyTerrain=[],nearbyGround=[],lastX=Infinity,lastZ=Infinity,lastReach=0;
    function loadTile(t){
      t.pending=true;textureJobs++;
      gpu.load(url(t.texture.file),async tex=>{
        // Decoding at first draw makes a turn towards several new tiles stall.
        // Some browsers can still draw an image for which decode() rejects.
        try{await tex.image.decode?.();}catch{}
        t.pending=false;
        if(!t.wanted){textureJobs--;tex.dispose();return;}
        const [u0,v0,u1,v1]=t.texture.uv;
        tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=compact?8:4;
        tex.repeat.set(1/(u1-u0),1/(v1-v0));tex.offset.set(-u0/(u1-u0),-v0/(v1-v0));
        t.ready=tex;
      },undefined,()=>{textureJobs--;t.pending=false;t.retry=performance.now()+3000;});
    }
    function addSky(c){
      c.sky=skyline(c.buildings,c);
      if(c.sky){addStaticBlock(c.sky);revision++;}
    }
    function addStaticBlock(group){
      scene.add(group);
      group.updateMatrixWorld(true);
      group.matrixWorldAutoUpdate=false;
    }
    function releaseTile(t){
      t.wanted=false;
      if(t.loaded){t.mat.map=t.base;t.loaded.dispose();t.loaded=null;revision++;}
      if(t.ready){t.ready.dispose();t.ready=null;textureJobs--;}
      // A pending decode owns its job until the load callback sees wanted=false.
    }
    function releaseGround(g){
      detailedGround.delete(g);scene.remove(g.detail);g.detail.geometry.dispose();
      g.detail=null;g.overview.visible=true;revision++;
    }
    async function prepareDeparture(x,z){
      const smooth=smoothDriving(),radius=smooth?140:compact?205:drivingRadius;
      // For a long rank transfer, retire the old neighbourhood before building
      // the next skyline. Keep the ordinary turn buffers for short transfers.
      if(compact&&Number.isFinite(lastX)&&Math.hypot(x-lastX,z-lastZ)>1000){
        const far=smooth?750:1100;
        for(const c of cells.values()){
          if(distanceToCell(c,x,z)<=far)continue;
          if(c.group||c.steps)release(c);
          if(c.sky!==undefined){removeGroup(c.sky);c.sky=undefined;}
        }
        for(const t of tiles)if(distanceToCell(t,x,z)>far)releaseTile(t);
        for(const g of detailedGround)if(distanceToCell(g,x,z)>far)releaseGround(g);
        lastX=Infinity; // also refresh on a cancelled transfer
      }
      if(photos){
        for(const s of photos.sheets)s.distance=Infinity;
        for(const t of tiles)t.sheet.distance=Math.min(t.sheet.distance,distanceToCell(t,x,z));
        photos.update(radius,smooth);
      }
      // Build the visible surroundings while the selected rank is still
      // covered. Yield between batches so the departure UI can paint.
      const visible=[...cells.values()].filter(c=>!c.group&&c.sky===undefined&&distanceToCell(c,x,z)<(smooth?500:compact?850:1800));
      visible.sort((a,b)=>distanceToCell(a,x,z)-distanceToCell(b,x,z));
      let end=performance.now()+6;
      for(const c of visible){
        addSky(c);
        if(performance.now()>=end){
          await new Promise(resolve=>setTimeout(resolve,0));
          end=performance.now()+6;
        }
      }
    }
    function release(c){
      c.steps?.return();c.steps=null;
      removeGroup(c.group);
      c.group=null;if(c.sky)c.sky.visible=true;revision++;
    }
    function update(x,z,dirX=0,dirZ=0,immediate=false,inspectionRadius,budget=Infinity){
      // Hysteresis keeps blocks at an intersection resident through U-turns.
      const smooth=smoothDriving()&&inspectionRadius===undefined;
      const radius=inspectionRadius??(smooth?140:compact?205:drivingRadius),extra=radius-drivingRadius;
      const trim=previousInspectionRadius!==undefined&&(inspectionRadius===undefined||radius<previousInspectionRadius);
      previousInspectionRadius=inspectionRadius;
      const aimX=x+dirX,aimZ=z+dirZ,near=distanceToCell;
      const queue=[],images=[],distant=[],ground=[];
      const skyRadius=Math.max(smooth?550:compact?900:2100,radius);
      const reach=Math.max(skyRadius+320,Math.min(radius,1500)+1000)+Math.hypot(dirX,dirZ);
      const refresh=smooth!==previousSmooth||reach>lastReach+100||reach<lastReach-100||Math.hypot(x-lastX,z-lastZ)>120||immediate;
      previousSmooth=smooth;
      if(refresh){
        lastX=x;lastZ=z;lastReach=reach;
        const close=o=>near(o,x,z)<=reach+240;
        nearbyCells=[...cells.values()].filter(close);
        nearbyGround=groundMeshes.filter(close);
        nearbyTerrain=tiles.filter(close);
      }
      for(const c of refresh?cells.values():nearbyCells){
        const d=near(c,x,z),rank=Math.min(d,near(c,aimX,aimZ)+60);
        const far=smooth?rank>radius+80:d>830+extra&&near(c,aimX,aimZ)>670+extra;
        if((c.group||c.steps)&&(trim&&rank>=radius||far))release(c);
        // Prefetch ahead, hold detail across a hysteresis band on turns.
        c.detailed=inspectionRadius!==undefined||d<(compact?radius:320)+(c.detailed?75:0);
        setDetail(c,c.detailed);
        if(!c.group&&rank<radius)queue.push([rank,c,d]);
        if(!c.group&&c.sky===undefined&&rank<skyRadius)distant.push([rank,c]);
        if(c.sky!==undefined&&d>skyRadius+200){
          removeGroup(c.sky);
          c.sky=undefined;
        }
      }
      const terrainRange=inspectionRadius??(smooth?150:compact?205:225);
      for(const g of refresh?groundMeshes:nearbyGround){
        const d=near(g,x,z);
        if(g.detail&&d>terrainRange+85)releaseGround(g);
        if(!g.detail&&d<terrainRange)ground.push([d,g]);
      }
      ground.sort((a,b)=>a[0]-b[0]);
      const groundStart=performance.now();
      // Always allow progress on the nearest block, even on a slow CPU.
      const deadline=Math.min(groundStart+3.5,Math.max(groundStart+.6,budget));
      for(const [d,g] of ground){
        if(performance.now()>=deadline && !(immediate&&d<100))break;
        g.detail=g.build();detailedGround.add(g);g.overview.visible=false;revision++;
      }
      queue.sort((a,b)=>a[0]-b[0]);
      for(const [,c,d] of queue){
        if(performance.now()>=deadline&&!(immediate&&d<130))break;
        c.steps??=build(c);
        let step;
        do{
          step=c.steps.next();
          if(step.done)break;
        }while(immediate&&d<130||performance.now()<deadline);
        if(!step.done)break;
        c.steps=null;
        const group=step.value;group.name='街景 '+key(c.x,c.z);addStaticBlock(group);c.group=group;
        setDetail(c,c.detailed);revision++;
      }
      distant.sort((a,b)=>a[0]-b[0]);
      const skyDeadline=Math.min(performance.now()+1.5,deadline+.5);
      // Give distant cells a bounded deferral if nearby detail used this
      // frame's budget. Never hold up an approaching or inspected block.
      for(const [rank,c] of distant){
        if(c.group)continue;
        if(!immediate&&inspectionRadius===undefined&&rank>radius+100&&performance.now()>=skyDeadline&&skyWait<2){
          skyWait++;break;
        }
        addSky(c);skyWait=0;
        if(performance.now()>=skyDeadline)break;
      }
      // Unlimited building detail does not need every high-resolution ground photo resident.
      const terrainExtra=Number.isFinite(radius)?extra:1500-drivingRadius;
      let nextBase=null,baseDistance=Infinity,nextTile=null,tileDistance=Infinity;
      if(photos)for(const sheet of photos.sheets)sheet.distance=Infinity;
      // Overlapping district sheets can put dozens of tiles inside one radius.
      // Keep the closest six, with a small margin for already decoded tiles at a seam.
      let closest;
      if(smooth){
        const candidates=[];
        for(const t of nearbyTerrain){
          const d=near(t,x,z),rank=Math.min(d,near(t,aimX,aimZ)+65);
          if(rank<240)candidates.push([rank-(t.loaded||t.ready||t.pending?18:0),d,t]);
        }
        candidates.sort((a,b)=>Number(b[1]===0)-Number(a[1]===0)||a[0]-b[0]||a[1]-b[1]);
        closest=new Set(candidates.slice(0,6).map(row=>row[2]));
      }
      for(const t of refresh?tiles:nearbyTerrain){
        const d=near(t,x,z),rank=Math.min(d,near(t,aimX,aimZ)+65);
        if(t.sheet)t.sheet.distance=Math.min(t.sheet.distance,rank);
        if(d<800&&d<baseDistance&&!preparedBases.has(t.base)){nextBase=t.base;baseDistance=d;}
        t.wanted=smooth?closest.has(t):rank<560+terrainExtra||(!trim&&t.loaded&&d<950+terrainExtra);
        if(!t.wanted){releaseTile(t);continue;}
        if(t.ready){
          if(rank<tileDistance){nextTile=t;tileDistance=rank;}
        }else if(!t.loaded&&!t.pending&&performance.now()>=t.retry)images.push([rank,t]);
      }
      // Warm the surroundings in every direction. Commit only one photo per
      // update, even if four decodes finish together while the player turns.
      const oldRevision=photos?.revision;
      const photoUploaded=photos?.update(radius,smooth,inspectionRadius!==undefined);
      if(photos?.revision!==oldRevision)revision++;
      uploaded=!!(photoUploaded||nextBase||nextTile);
      if(!photoUploaded&&nextBase){prepareTexture?.(nextBase);preparedBases.add(nextBase);}
      else if(!photoUploaded&&nextTile){
        prepareTexture?.(nextTile.ready);
        nextTile.mat.map=nextTile.loaded=nextTile.ready;nextTile.ready=null;textureJobs--;revision++;
      }
      images.sort((a,b)=>a[0]-b[0]);
      for(const [,t] of images){if(textureJobs>=(smooth?1:4))break;loadTile(t);}
      const changed=stamp!==revision;stamp=revision;
      return changed;
    }
    return {bucket,putTerrain,putGround,prepareDeparture,update,mirrorTerrain,get uploaded(){return uploaded;},get stats(){return {blocks:cells.size,active:[...cells.values()].filter(c=>c.group).length,terrain:tiles.filter(t=>t.loaded).length,terrainTotal:tiles.length,revision};}};
  }
  return {create,url,loadOverviews,districtPhotos,drivingRadius,compact,packStatic,indexPanels,removeGroup,renderRatio,frameBudget,setPhoneQuality,get smoothDriving(){return smoothDriving();},get phoneQuality(){return phoneQuality;}};
})();
