/* Navigation and collisions are resident. Visual assets follow the vehicle or inspector. */
window.HKScenery=(()=>{
  const SPAN=200, drivingRadius=410, key=(x,z)=>Math.floor(x/SPAN)+','+Math.floor(z/SPAN);
  // Phones share a much smaller graphics budget with the browser tab.
  const compact=window.matchMedia?.('(pointer: coarse)').matches && Math.min(innerWidth,innerHeight)<=820;
  // Per-device preferences. Keep the old mobile render limits and migrate
  // the original quick selector without affecting a desktop in the same origin.
  const graphicsKey='harbour-drive.graphics.v1.'+(compact?'mobile':'desktop');
  const legacyKey='harbour-drive.phone-quality';
  const presets={
    smooth:{resolution:compact?100:75,adaptive:compact?0:20,detail:'near',textures:'low',mirror:75,refresh:'slow',mirrors:'off',shadows:'off'},
    balanced:{resolution:compact?150:100,adaptive:compact?0:10,detail:'normal',textures:'normal',mirror:100,refresh:'normal',mirrors:'full',shadows:compact?'off':'on'},
    high:{resolution:compact?200:125,adaptive:0,detail:'far',textures:'high',mirror:125,refresh:'fast',mirrors:'full',shadows:compact?'off':'on'}
  };
  const maxResolution=compact?200:130;
  const choices={adaptive:[0,10,20],detail:['near','normal','far'],textures:['low','normal','high'],
    mirror:[50,75,100,125,150],refresh:['slow','normal','fast'],
    mirrors:['full','center','eco','off'],shadows:['on','off']};
  function validate(value){
    // Migrate the saved six-field smooth preset, without changing a custom profile.
    const oldSmooth=value&&typeof value==='object'&&!('mirrors' in value)&&!('shadows' in value)&&
      ['resolution','adaptive','detail','textures','mirror','refresh'].every(k=>value[k]===presets.smooth[k]);
    const result={...(oldSmooth?presets.smooth:presets.balanced)};
    const res=value?.resolution;
    if(Number.isInteger(res)&&res>=70&&res<=maxResolution&&res%5===0)result.resolution=res;
    for(const key in choices)if(choices[key].includes(value?.[key]))result[key]=value[key];
    return Object.freeze(result);
  }
  function presetName(value){
    return Object.keys(presets).find(name=>Object.keys(presets[name]).every(k=>presets[name][k]===value[k]))||'custom';
  }
  function readGraphics(){
    try{
      const saved=JSON.parse(localStorage.getItem(graphicsKey));
      if(saved&&typeof saved==='object'&&!Array.isArray(saved))return validate(saved);
    }catch{/* Missing or invalid preferences. */}
    if(compact)try{
      const legacy=localStorage.getItem(legacyKey);
      if(Object.hasOwn(presets,legacy))return validate(presets[legacy]);
    }catch{/* Storage can be unavailable for local copies. */}
    return validate();
  }
  let graphics=readGraphics(),graphicsRevision=0;
  function setGraphics(value){
    graphics=validate(value);graphicsRevision++;
    try{localStorage.setItem(graphicsKey,JSON.stringify(graphics));return true;}
    catch{return false;}
  }
  function setPhoneQuality(name){
    if(compact&&Object.hasOwn(presets,name))setGraphics(presets[name]);
  }
  // Geometry and imagery may be tuned independently. Limit the number of
  // resident full-resolution images, never the resolution of road labels.
  const budgets=compact?{
    low:{tiles:6,sheets:1},normal:{tiles:20,sheets:3},high:{tiles:24,sheets:4}
  }:{
    low:{tiles:14,sheets:2},normal:{tiles:28,sheets:5},high:{tiles:32,sheets:6}
  };
  const geometry=compact?{
    near:{radius:140,detailMiB:10},normal:{radius:205,detailMiB:16},far:{radius:245,detailMiB:22}
  }:{
    near:{radius:300,detailMiB:22},normal:{radius:drivingRadius,detailMiB:32},far:{radius:480,detailMiB:40}
  };
  const profile=()=>budgets[graphics.textures],detail=()=>geometry[graphics.detail];
  function renderRatio(width,height,settings=graphics){
    const native=window.devicePixelRatio||1;
    const scale=settings.resolution/100;
    if(!compact)return Math.min(2,Math.min(native,1.55)*scale);
    const pixels=scale<=1?1000000:scale<=1.5?1100000:1650000;
    return Math.min(native,scale,Math.sqrt(pixels/Math.max(1,width*height)));
  }
  // A late callback includes all work since the PREVIOUS frame. Give
  // secondary passes less time first. Only repeated misses without an
  // expensive CPU/streaming pass justify changing the main drawing buffer.
  function frameBudget(){
    let version=graphicsRevision,level=0,pressure=false,bad=0,good=0;
    let elapsed=0,late=0,unexplained=0,frames=0;
    function sample(dt,active,busy=false){
      if(version!==graphicsRevision){
        version=graphicsRevision;
        level=elapsed=late=unexplained=frames=bad=good=0;
        pressure=false;
      }
      if(!active||!(dt>0)||dt>.15){
        elapsed=late=unexplained=frames=bad=good=0;
        pressure=false;
        return false;
      }
      frames++;elapsed+=dt;
      if(dt>.021){late++;if(!busy)unexplained++;}
      if(elapsed<1-1e-6)return false;
      if(late>frames*.18)pressure=true;
      else if(late<frames*.09)pressure=false;
      bad=unexplained>frames*.24?bad+1:0;
      good=late<frames*.06?good+1:0;
      elapsed=late=unexplained=frames=0;
      if(!graphics.adaptive)return false;
      if(bad>=2&&level*5<graphics.adaptive)level++;
      else if(good>=3&&level>0)level--;
      else return false;
      bad=good=0;
      return true;
    }
    return {sample,get pressure(){return pressure;},get scale(){return version===graphicsRevision?1-level*.05:1;},
      ratio(w,h){return renderRatio(w,h)*this.scale;}};
  }
  const smoothDriving=()=>compact&&graphics.detail==='near';
  // In the offline build the packed file is the only source for a return
  // visit. Replace its base64 node on first use. Keep only the compressed
  // Blob (no decoded image) and one URL for the lifetime of this document.
  const files=new Map();
  function packed(file,type){
    if(files.has(file))return files.get(file);
    const node=document.getElementById('asset-'+file);
    if(!node||typeof window.URL?.createObjectURL!=='function'||typeof Blob==='undefined')return;
    const raw=node.textContent,parts=[];
    // Split on base64 quartet boundaries. Older browsers never need one
    // full binary string for the movie or for a large survey photo.
    for(let i=0;i<raw.length;i+=262144){
      const chunk=raw.slice(i,i+262144);
      if(Uint8Array.fromBase64)parts.push(Uint8Array.fromBase64(chunk));
      else{
        const bytes=atob(chunk),out=new Uint8Array(bytes.length);
        for(let j=0;j<bytes.length;j++)out[j]=bytes.charCodeAt(j);
        parts.push(out);
      }
    }
    const entry={blob:new Blob(parts,{type})};
    files.set(file,entry);
    node.remove();
    return entry;
  }
  const publishedImages={"garage-comfort.webp": "garage-comfort.webp?v=b1532a74fbf4868d", "garage-hybrid.webp": "garage-hybrid.webp?v=7f3de89bba92891e", "garage-mifa7.webp": "garage-mifa7.webp?v=44ba358eb3fd4c77", "garage-modely.webp": "garage-modely.webp?v=db7a7fc778d1415d", "menu-central-comfort.webp": "menu-central-comfort.webp?v=59396bebb02750fb", "menu-central-hybrid.webp": "menu-central-hybrid.webp?v=3527b3c1dd6541e9", "menu-central-mifa7.webp": "menu-central-mifa7.webp?v=3430315066f87cf8", "menu-central-modely.webp": "menu-central-modely.webp?v=744c308fe929b27a", "menu-clock-comfort.webp": "menu-clock-comfort.webp?v=623da78a6cc536b3", "menu-clock-hybrid.webp": "menu-clock-hybrid.webp?v=1cb5f6b375b14e42", "menu-clock-mifa7.webp": "menu-clock-mifa7.webp?v=d12a16ee4fc568a5", "menu-clock-modely.webp": "menu-clock-modely.webp?v=21a8b861e4504dab", "menu-kwuntong-comfort.webp": "menu-kwuntong-comfort.webp?v=d906ae9c37e08f33", "menu-kwuntong-hybrid.webp": "menu-kwuntong-hybrid.webp?v=4e6f59af1726a1d8", "menu-kwuntong-mifa7.webp": "menu-kwuntong-mifa7.webp?v=8b51c92f6d02297b", "menu-kwuntong-modely.webp": "menu-kwuntong-modely.webp?v=87eea8f20ff2e58c", "menu-mongkok-comfort.webp": "menu-mongkok-comfort.webp?v=87284c94f6d318ae", "menu-mongkok-hybrid.webp": "menu-mongkok-hybrid.webp?v=f2c0b80d3b5dd859", "menu-mongkok-mifa7.webp": "menu-mongkok-mifa7.webp?v=f7e58df4954525ed", "menu-mongkok-modely.webp": "menu-mongkok-modely.webp?v=c0416c55aedddf16", "menu-peninsula-comfort.webp": "menu-peninsula-comfort.webp?v=5e69696b7c3c1f48", "menu-peninsula-hybrid.webp": "menu-peninsula-hybrid.webp?v=f0a49e32cd6780b6", "menu-peninsula-mifa7.webp": "menu-peninsula-mifa7.webp?v=ef706c50d07744d3", "menu-peninsula-modely.webp": "menu-peninsula-modely.webp?v=4108b7581b01ccf1"};
  const url=(file,mime='image/webp',fallback='scenery/'+file)=>{
    fallback=publishedImages[fallback]||fallback;
    const asset=packed(file,mime);
    if(asset)return asset.url??=URL.createObjectURL(asset.blob);
    const node=document.getElementById('asset-'+file);
    return node?'data:'+mime+';base64,'+node.textContent:fallback;
  };
  const deckFile=file=>packed(file,'application/octet-stream')?.blob;
  // A bitmap ignores WebGL's UNPACK_FLIP_Y. Some browsers accept the
  // option but ignore it, so verify a two-row image before using this path.
  const bitmapOptions={imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'};
  let flippedBitmaps=false;
  async function checkOrientation(){
    if(typeof createImageBitmap!=='function')return;
    let test;
    try{
      const cv=document.createElement('canvas');cv.width=1;cv.height=2;
      const ctx=cv.getContext('2d');
      ctx.fillRect(0,0,1,1);
      const png=await new Promise(resolve=>cv.toBlob(resolve));
      test=await createImageBitmap(png,bitmapOptions);
      ctx.clearRect(0,0,1,2);ctx.drawImage(test,0,0);
      const pixels=ctx.getImageData(0,0,1,2).data;
      flippedBitmaps=pixels[3]===0&&pixels[7]===255;
    }catch{/* Keep the HTML image loader. */}
    finally{test?.close();}
  }
  function bitmap(file,mime='image/webp'){
    if(!flippedBitmaps)return;
    const source=packed(file,mime);
    if(source){
      try{return createImageBitmap(source.blob,bitmapOptions);}
      catch{/* Synchronous rejection of decoder options uses the legacy loader. */}
    }
  }
  // Only streamed images have a single owner. Never close the shared
  // overview or discard a live texture's source on its first upload.
  function releaseImage(image){
    if(image?.close)image.close();
    else image?.removeAttribute?.('src');
  }
  async function loadOverviews(pages){
    checkOrientation();
    const atlas=new Image();atlas.src=url('region-overviews.webp','image/webp','scenery/region-overviews.webp?v=ff81661572e6fb19');
    try{await atlas.decode();}
    catch{
      // Older multi-file installs may have only individual sheets. Avoid
      // decoding every full-size sheet at once on this fallback path.
      const images=[];
      for(const page of pages){
        const image=new Image();image.src=url(page.base);await image.decode();images.push(image);
      }
      return images;
    }
    const size=atlas.naturalWidth/4;
    try{
      return pages.map((_,i)=>{
        const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
        canvas.getContext('2d').drawImage(atlas,(i%4)*size,Math.floor(i/4)*size,size,size,0,0,size,size);
        return canvas;
      });
    }finally{releaseImage(atlas);}
  }
  const roofs=['ground','north','mong-kok','tai-kok-tsui','west-kowloon','hung-hom','to-kwa-wan',
    'kowloon-city','kowloon-tong','kai-tak','sham-shui-po','shek-kip-mei','cheung-sha-wan','lai-chi-kok','stonecutters','lok-fu','wong-tai-sin','diamond-hill','tsz-wan-shan','ngau-chi-wan','kennedy-town','jordan-valley','ngau-tau-kok','kwun-tong','sau-mau-ping','lam-tin','yau-tong','four-shun'];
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
    // Keep a decode slot until upload or eviction. Otherwise a slow
    // renderer can accumulate a full queue of decoded survey sheets.
    async function request(sheet,roof){
      const slot=roof?sheet.roof:sheet.ground;
      jobs++;slot.pending=true;
      let image;
      try{
        try{
          const pending=roof?bitmap(sheet.roofFile,'image/jpeg'):bitmap(sheet.file);
          if(pending)image=await pending;
        }
        catch{/* An unsupported file type can still use the image loader. */}
        if(!image&&slot.wanted){
          image=new Image();
          image.src=roof?url(sheet.roofFile,'image/jpeg',sheet.roofFile):url(sheet.file);
          await image.decode();
        }
        if(slot.wanted)slot.ready=image;
      }catch{slot.retry=performance.now()+3000;}
      finally{
        slot.pending=false;
        if(!slot.ready){jobs--;releaseImage(image);}
      }
    }
    function use(sheet,roof,image){
      revision++;
      if(roof){
        if(sheet.roof.texture){
          sheet.roof.texture.dispose();
          releaseImage(sheet.roof.texture.image);
        }
        const texture=image?new THREE.Texture(image):sheet.base;
        if(image){texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;texture.needsUpdate=true;prepareTexture(texture);}
        sheet.roof.texture=image?texture:null;sheet.material.map=texture;
      }else{
        sheet.base.dispose();
        if(sheet.base.image!==sheet.preview)releaseImage(sheet.base.image);
        sheet.base.image=image||sheet.preview;sheet.base.needsUpdate=true;
        if(image)prepareTexture(sheet.base);
      }
    }
    function update(radius,smooth=false,inspecting=false,allowUpload=true){
      const candidates=[];
      // Limit full-sized sheets at seams. Keep a small lead for a
      // resident page, without displacing the sheet under the car.
      const order=inspecting?null:sheets.filter(s=>s.distance<(smooth?900:compact?1200:1800));
      if(order){
        for(const s of order)s.priority=s.distance-(s.ground.active?40:0);
        order.sort((a,b)=>Number(b.distance===0)-Number(a.distance===0)||a.priority-b.priority);
        order.length=Math.min(order.length,profile().sheets);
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
          slot.wanted=(!roof||inspecting)&&(!order||order.includes(sheet))&&sheet.distance<range+(slot.active?300:0);
          if(!slot.wanted){
            if(slot.ready){releaseImage(slot.ready);slot.ready=null;jobs--;}
            if(slot.active){use(sheet,roof,null);slot.active=false;}
          }else if(!slot.active)candidates.push({sheet,slot,roof,rank:sheet.distance+(roof?280:0)});
        }
      }
      candidates.sort((a,b)=>a.rank-b.rank);
      let uploaded=false;
      for(const {sheet,slot,roof} of candidates){
        if(slot.ready){
          if(!allowUpload||uploaded)continue;
          use(sheet,roof,slot.ready);slot.ready=null;jobs--;slot.active=true;uploaded=true;
        }else if(!slot.pending&&jobs<(compact||smooth||inspecting||!allowUpload?1:2)&&!(performance.now()<slot.retry))request(sheet,roof);
      }
      return uploaded;
    }
    function pauseForMap(){
      for(const sheet of sheets){
        const slot=sheet.ground;
        slot.wanted=false;
        if(slot.ready){releaseImage(slot.ready);slot.ready=null;jobs--;}
        if(slot.active&&sheet.distance>500){use(sheet,false,null);slot.active=false;}
      }
    }
    return {sheets,update,pauseForMap,get jobs(){return jobs;},get revision(){return revision;}};
  }
  // Preserve world coordinates and UVs. Only normalised attributes can be
  // packed: bright additive lights sometimes exceed 1 and must stay float.
  // The renderer releases GPU objects at dispose(), but detached blocks
  // can otherwise leave several districts of vertex data waiting for GC.
  // Only opt in builders that allocate all attributes for a single mesh.
  // In particular, baked roads have views into a shared regional deck pack.
  const privateGeometry=new WeakSet();
  const transfer=ArrayBuffer.prototype.transfer;
  function ownGeometry(g){
    if(transfer)privateGeometry.add(g);
  }
  function retireArray(a){
    if(transfer&&a?.byteLength>=4096&&a.byteLength===a.buffer.byteLength)
      transfer.call(a.buffer,0);
  }
  function disposeGeometry(g){
    g.dispose();
    if(!privateGeometry.delete(g))return;
    retireArray(g.index?.array);
    for(const key in g.attributes)retireArray(g.attributes[key].array);
  }
  function packStatic(geometry){
    const {normal,color}=geometry.attributes;
    if(normal?.array instanceof Float32Array&&normal.itemSize===3&&normal.count>=128){
      const a=normal.array,packed=new Int16Array(a.length);
      for(let i=0;i<a.length;i++)packed[i]=Math.round(a[i]*32767);
      geometry.setAttribute('normal',new THREE.BufferAttribute(packed,3,true));
      if(privateGeometry.has(geometry))retireArray(a);
    }
    if(color?.array instanceof Float32Array&&color.itemSize===3&&color.count>=128){
      const a=color.array,packed=new Uint16Array(a.length);
      for(let i=0;i<a.length;i++){
        if(!(a[i]>=0&&a[i]<=1)){retireArray(packed);return;}
        packed[i]=Math.round(a[i]*65535);
      }
      geometry.setAttribute('color',new THREE.BufferAttribute(packed,3,true));
      if(privateGeometry.has(geometry))retireArray(a);
    }
  }
  // Many hand-built landmarks emit two triangles for each pane or panel.
  // Share identical corners inside each pair. Keep the original triangle
  // order so all existing level-of-detail draw ranges still work.
  function indexPanels(g){
    const {position,normal,color,uv}=g.attributes;
    if(g.index||!position||position.count<1024||!normal||!color||
       Object.keys(g.attributes).length!==(uv?4:3)||Object.keys(g.morphAttributes).length)return;
    const attrs=[position,normal,color],count=position.count;
    if(attrs.some(a=>a.itemSize!==3||a.count!==count||a.isInterleavedBufferAttribute))return;
    if(uv&&(uv.count!==count||uv.itemSize!==2||uv.isInterleavedBufferAttribute))return;
    const p=position.array,n=normal.array,c=color.array,t=uv?.array;
    const same=(a,i,j)=>a[i]===a[j]&&a[i+1]===a[j+1]&&a[i+2]===a[j+2];
    const indices=count<65535?new Uint16Array(count):new Uint32Array(count);
    let used=0;
    for(let i=0;i<count;i++){
      let match=-1;
      // Compare only with the preceding triangle, including across strips.
      const end=i-i%3;
      for(let j=end-3;j>=0&&j<end;j++){
        if(same(p,i*3,j*3)&&same(n,i*3,j*3)&&same(c,i*3,j*3)&&(!t||t[i*2]===t[j*2]&&t[i*2+1]===t[j*2+1])){match=indices[j];break;}
      }
      indices[i]=match<0?used++:match;
    }
    if(used>count*.85){retireArray(indices);return;}
    for(const name of Object.keys(g.attributes)){
      const {array,normalized,itemSize:k}=g.attributes[name],out=new array.constructor(used*k);
      let next=0;
      for(let i=0;i<count;i++){
        if(indices[i]!==next)continue;
        for(let j=0;j<k;j++)out[next*k+j]=array[i*k+j];
        next++;
      }
      g.setAttribute(name,new THREE.BufferAttribute(out,k,normalized));
      if(privateGeometry.has(g))retireArray(array);
    }
    g.setIndex(new THREE.BufferAttribute(indices,1));
  }
  // Each streamed block owns its non-shared geometry. Record once on
  // admission, never traverse the scene for per-frame budget accounting.
  function blockBytes(group){
    let bytes=0;
    group.traverse(o=>{
      const g=o.geometry;
      if(!g)return;
      bytes+=(o.instanceMatrix?.array.byteLength||0)+(o.instanceColor?.array.byteLength||0);
      if(g.userData.shared)return;
      if(!g.index&&g.attributes.normal&&g.attributes.color){
        packStatic(g);indexPanels(g);
      }
      bytes+=g.index?.array.byteLength||0;
      for(const key in g.attributes)bytes+=g.attributes[key].array?.byteLength||0;
    });
    return bytes;
  }
  function removeGroup(group){
    if(!group)return;
    group.removeFromParent();
    // A streamed block can also be cancelled before it joins the scene.
    group.userData?.releaseBoards?.();
    group.traverse(o=>{
      if(o.isInstancedMesh)o.dispose();
      if(o.isMesh&&!o.geometry.userData.shared)disposeGeometry(o.geometry);
    });
  }
  function create(scene,build,skyline,prepareTexture,photos){
    const cells=new Map(),tiles=[],groundMeshes=[],detailedGround=new Set(),gpu=new THREE.TextureLoader();
    const preparedBases=new WeakSet();
    let uploaded=false,uploadWait=0,detailBytes=0,skyBytes=0,photoBytes=0;
    const mib=1048576;
    const pixels=t=>(t?.image?.width||0)*(t?.image?.height||0)*4;
    const cache={get detail(){return detailBytes/mib;},get sky(){return skyBytes/mib;},
      get tiles(){return photoBytes/mib;},get limit(){return detail().detailMiB;}};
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
    function disposeTile(tex){
      tex.dispose();
      // The HTML loader may share a cached image between textures.
      if(tex.image?.close)tex.image.close();
    }
    function loadTile(t){
      t.pending=true;textureJobs++;
      function ready(tex){
        t.pending=false;
        if(!t.wanted){textureJobs--;disposeTile(tex);return;}
        const [u0,v0,u1,v1]=t.texture.uv;
        tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=compact?8:4;
        tex.repeat.set(1/(u1-u0),1/(v1-v0));tex.offset.set(-u0/(u1-u0),-v0/(v1-v0));
        t.ready=tex;
      }
      function legacy(){
        if(!t.wanted){textureJobs--;t.pending=false;return;}
        gpu.load(url(t.texture.file),async tex=>{
          try{await tex.image.decode?.();}catch{}
          ready(tex);
        },undefined,()=>{textureJobs--;t.pending=false;t.retry=performance.now()+3000;});
      }
      const pending=bitmap(t.texture.file);
      if(!pending){legacy();return;}
      pending.then(image=>{
        const tex=new THREE.Texture(image);tex.needsUpdate=true;
        ready(tex);
      },legacy);
    }
    // Measure from the nearest block edge. A gap between the thresholds
    // avoids rebuilding the same skyline on both sides of a bend.
    function outerRing(c,d,smooth){
      const boundary=smooth?440:compact?650:1250;
      return d>boundary+(c.sky===undefined?0:(c.outer?-1:1)*(compact?60:125));
    }
    function addSky(c,outer){
      const next=skyline(c.buildings,c,outer);
      if(c.sky!==undefined)releaseSky(c);
      c.outer=outer;c.prepared=false;c.sky=next;
      if(!next&&c.group)c.group.visible=true;
      if(c.sky){c.sky.userData.centerX=c.x;c.sky.userData.centerZ=c.z;skyBytes+=c.skyBytes=blockBytes(c.sky);addStaticBlock(c.sky);revision++;}
    }
    function releaseSky(c){
      skyBytes-=c.skyBytes||0;c.skyBytes=0;
      removeGroup(c.sky);c.sky=undefined;
    }
    function addStaticBlock(group){
      scene.add(group);
      group.updateMatrixWorld(true);
      group.matrixWorldAutoUpdate=false;
    }
    function releaseTile(t){
      t.wanted=false;
      if(t.loaded){photoBytes-=pixels(t.loaded);t.mat.map=t.base;disposeTile(t.loaded);t.loaded=null;revision++;}
      if(t.ready){disposeTile(t.ready);t.ready=null;textureJobs--;}
      // A pending decode owns its job until the load callback sees wanted=false.
    }
    function releaseGround(g){
      detailedGround.delete(g);scene.remove(g.detail);disposeGeometry(g.detail.geometry);
      g.detail=null;g.overview.visible=true;revision++;
    }
    // The opaque map covers the windscreen. Keep the current street warm
    // but retire the prefetch band and stop late decodes queuing uploads.
    function pauseForMap(x,z){
      if(!compact)return;
      photos?.pauseForMap();
      for(const t of tiles){
        if(!t.loaded||distanceToCell(t,x,z)>detail().radius)releaseTile(t);
      }
    }
    async function prepareDeparture(x,z){
      const smooth=smoothDriving(),radius=detail().radius;
      // For a long rank transfer, retire the old neighbourhood before building
      // the next skyline. Keep the ordinary turn buffers for short transfers.
      if(Number.isFinite(lastX)&&Math.hypot(x-lastX,z-lastZ)>1000){
        const far=smooth?750:compact?1100:1300;
        for(const c of cells.values()){
          if(distanceToCell(c,x,z)<=far)continue;
          if(c.group||c.steps)release(c);
          if(c.sky!==undefined&&distanceToCell(c,x,z)>(compact?far:2300))releaseSky(c);
        }
        for(const t of tiles)if(distanceToCell(t,x,z)>far)releaseTile(t);
        for(const g of detailedGround)if(distanceToCell(g,x,z)>far)releaseGround(g);
        lastX=Infinity; // also refresh on a cancelled transfer
      }
      if(photos){
        for(const s of photos.sheets)s.distance=Infinity;
        for(const t of tiles)t.sheet.distance=Math.min(t.sheet.distance,distanceToCell(t,x,z));
        // Retire the old district immediately, but overlap only one
        // new sheet with the skyline build. Keep the selected base sharp.
        photos.update(radius,smooth,false,false);
      }
      // Build the visible surroundings while the selected rank is still
      // covered. Yield between batches so the departure UI can paint.
      const visible=[...cells.values()].filter(c=>!c.group&&c.sky===undefined&&distanceToCell(c,x,z)<(smooth?500:compact?850:1800));
      visible.sort((a,b)=>distanceToCell(a,x,z)-distanceToCell(b,x,z));
      let end=performance.now()+6;
      for(const c of visible){
        addSky(c,outerRing(c,distanceToCell(c,x,z),smooth));
        if(performance.now()>=end){
          await new Promise(resolve=>setTimeout(resolve,0));
          end=performance.now()+6;
        }
      }
    }
    function release(c){
      c.steps?.return();c.steps=null;
      detailBytes-=c.bytes||0;c.bytes=0;
      removeGroup(c.group);
      c.group=null;if(c.sky)c.sky.visible=true;revision++;
    }
    const queue=[],images=[],distant=[],ground=[],candidates=[],evict=[];
    const byRank=(a,b)=>a.rank-b.rank;
    let warm=null;
    function nextSky(){
      if(!warm?.sky)return;
      warm.prepared=true;
      return warm.sky;
    }
    let lastRadius=0;
    function update(x,z,dirX=0,dirZ=0,immediate=false,inspectionRadius,budget=Infinity){
      // Hysteresis keeps blocks at an intersection resident through U-turns.
      const smooth=smoothDriving()&&inspectionRadius===undefined;
      const radius=inspectionRadius??detail().radius,extra=radius-drivingRadius;
      const trim=radius<lastRadius||(previousInspectionRadius!==undefined&&inspectionRadius===undefined);
      lastRadius=radius;
      previousInspectionRadius=inspectionRadius;
      const aimX=x+dirX,aimZ=z+dirZ,near=distanceToCell;
      queue.length=images.length=distant.length=ground.length=candidates.length=evict.length=0;
      warm=null;
      let best=Infinity;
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
      const limit=detail().detailMiB*mib;
      const trimming=inspectionRadius===undefined&&detailBytes>limit;
      for(const c of refresh?cells.values():nearbyCells){
        const d=near(c,x,z),rank=Math.min(d,near(c,aimX,aimZ)+60);
        const far=smooth?rank>radius+80:d>830+extra&&near(c,aimX,aimZ)>670+extra;
        if((c.group||c.steps)&&(trim&&rank>=radius||far))release(c);
        c.rank=rank;c.distance=d;
        if(trimming&&c.group&&rank>radius+40&&c.sky)evict.push(c);
        if(!compact&&c.sky&&!c.prepared&&d>450&&d<2050&&c.skyBytes<1048576){
          const priority=near(c,aimX,aimZ);
          if(priority<best){best=priority;warm=c;}
        }
        // Prefetch ahead, hold detail across a hysteresis band on turns.
        c.detailed=inspectionRadius!==undefined||d<(compact?radius:radius-90)+(c.detailed?75:0);
        setDetail(c,c.detailed);
        if(!c.group&&rank<radius)queue.push(c);
        if(rank<skyRadius&&(!c.group||!c.detailed)){
          c.wantOuter=inspectionRadius===undefined&&outerRing(c,rank,smooth);
          if(c.sky===undefined||c.outer!==c.wantOuter)distant.push(c);
        }
        if(c.sky!==undefined&&d>skyRadius+200){
          releaseSky(c);
        }
      }
      if(evict.length){
        evict.sort((a,b)=>b.rank-a.rank);
        for(const c of evict){
          if(detailBytes<=limit)break;
          // Only drop a detail block if its fallback is ready.
          release(c);
        }
      }
      const terrainRange=inspectionRadius??(smooth?150:compact?205:225);
      for(const g of refresh?groundMeshes:nearbyGround){
        const d=near(g,x,z);
        if(g.detail&&d>terrainRange+85)releaseGround(g);
        if(!g.detail&&d<terrainRange){g.rank=d;ground.push(g);}
      }
      ground.sort(byRank);
      const groundStart=performance.now();
      // Always allow progress on the nearest block, even on a slow CPU.
      const deadline=Math.min(groundStart+3.5,Math.max(groundStart+.6,budget));
      for(const g of ground){
        const d=g.rank;
        if(performance.now()>=deadline && !(immediate&&d<100))break;
        g.detail=g.build();detailedGround.add(g);g.overview.visible=false;revision++;
      }
      queue.sort(byRank);
      for(const c of queue){
        const d=c.distance;
        if(performance.now()>=deadline&&!(immediate&&d<130))break;
        c.steps??=build(c);
        let step;
        do{
          step=c.steps.next();
          if(step.done)break;
        }while(immediate&&d<130||performance.now()<deadline);
        if(!step.done)break;
        c.steps=null;
        const group=step.value;group.name='街景 '+key(c.x,c.z);detailBytes+=c.bytes=blockBytes(group);addStaticBlock(group);c.group=group;
        setDetail(c,c.detailed);revision++;
      }
      distant.sort(byRank);
      const skyDeadline=Math.min(performance.now()+1.5,deadline+.5);
      // Give distant cells a bounded deferral if nearby detail used this
      // frame's budget. Never hold up an approaching or inspected block.
      for(const c of distant){
        const rank=c.rank;
        if(c.group&&c.detailed)continue;
        if(!immediate&&inspectionRadius===undefined&&rank>radius+100&&performance.now()>=skyDeadline&&skyWait<2){
          skyWait++;break;
        }
        addSky(c,c.wantOuter);setDetail(c,c.detailed);skyWait=0;
        if(performance.now()>=skyDeadline)break;
      }
      // Unlimited building detail does not need every high-resolution ground photo resident.
      const terrainExtra=Number.isFinite(radius)?extra:1500-drivingRadius;
      let nextBase=null,baseDistance=Infinity,nextTile=null,tileDistance=Infinity;
      if(photos)for(const sheet of photos.sheets)sheet.distance=Infinity;
      // Reuse the tile records rather than allocate a row per candidate.
      const selected=inspectionRadius===undefined;
      if(selected){
        for(const t of refresh?tiles:nearbyTerrain){
          const d=near(t,x,z),rank=Math.min(d,near(t,aimX,aimZ)+65);
          t.selected=false;
          if(rank>=(smooth?240:(t.loaded&&!trim?950:560)+terrainExtra))continue;
          t.under=d===0;
          t.priority=rank-(t.loaded||t.ready||t.pending?18:0);
          candidates.push(t);
        }
        candidates.sort((a,b)=>Number(b.under)-Number(a.under)||a.priority-b.priority);
        const count=Math.min(candidates.length,profile().tiles);
        for(let i=0;i<count;i++)candidates[i].selected=true;
      }
      for(const t of refresh?tiles:nearbyTerrain){
        const d=near(t,x,z),rank=Math.min(d,near(t,aimX,aimZ)+65);
        if(t.sheet)t.sheet.distance=Math.min(t.sheet.distance,rank);
        if(d<800&&d<baseDistance&&!preparedBases.has(t.base)){nextBase=t.base;baseDistance=d;}
        t.wanted=selected?t.selected:rank<560+terrainExtra||(!trim&&t.loaded&&d<950+terrainExtra);
        if(!t.wanted){releaseTile(t);continue;}
        if(t.ready){
          if(rank<tileDistance){nextTile=t;tileDistance=rank;}
        }else if(!t.loaded&&!t.pending&&performance.now()>=t.retry){t.rank=rank;images.push(t);}
      }
      // Warm the surroundings in every direction. Commit only one photo per
      // update, even if four decodes finish together while the player turns.
      const oldRevision=photos?.revision;
      // Let a busy frame drain before uploading. The slot remains owned
      // by its tile and is still evicted immediately when it goes out of range.
      const allowUpload=immediate||inspectionRadius!==undefined||uploadWait>=2||performance.now()<budget;
      const photoUploaded=photos?.update(radius,smooth,inspectionRadius!==undefined,allowUpload);
      const waiting=nextBase||nextTile||photos?.sheets.some(s=>s.ground.ready||s.roof.ready);
      uploadWait=!allowUpload&&waiting?uploadWait+1:0;
      if(photos?.revision!==oldRevision)revision++;
      uploaded=allowUpload&&!!(photoUploaded||nextBase||nextTile);
      if(allowUpload&&!photoUploaded&&nextBase){prepareTexture?.(nextBase);preparedBases.add(nextBase);}
      else if(allowUpload&&!photoUploaded&&nextTile){
        prepareTexture?.(nextTile.ready);photoBytes+=pixels(nextTile.ready);
        nextTile.mat.map=nextTile.loaded=nextTile.ready;nextTile.ready=null;textureJobs--;revision++;
      }
      images.sort(byRank);
      // Share the decode window with district sheets. The nearest tile
      // retains a slot even if a large sheet is waiting for GPU time.
      const jobLimit=smooth?1:Math.max(1,(compact?2:4)-(photos?.jobs||0));
      const startLimit=immediate||inspectionRadius!==undefined?jobLimit:performance.now()>=budget?1:2;
      let started=0;
      for(const t of images){
        if(textureJobs>=jobLimit||started>=startLimit)break;
        loadTile(t);started++;
      }
      const changed=stamp!==revision;stamp=revision;
      return changed;
    }
    return {cache,nextSky,bucket,putTerrain,putGround,prepareDeparture,pauseForMap,update,mirrorTerrain,get uploaded(){return uploaded;},get stats(){return {blocks:cells.size,active:[...cells.values()].filter(c=>c.group).length,terrain:tiles.filter(t=>t.loaded).length,terrainTotal:tiles.length,revision};}};
  }
  return {create,url,deckFile,loadOverviews,districtPhotos,drivingRadius,compact,ownGeometry,packStatic,indexPanels,removeGroup,renderRatio,frameBudget,
    maxResolution,setGraphics,presetName,preset:name=>({...presets[name]}),get graphics(){return graphics;},
    setPhoneQuality,get smoothDriving(){return smoothDriving();},get phoneQuality(){return presetName(graphics);}};
})();
