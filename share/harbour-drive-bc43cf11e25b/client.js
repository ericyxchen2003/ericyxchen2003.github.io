(() => {
  'use strict';
  const index=window.HDIndex, root='/Harbour/', saveKey='harbourdrive.unity.v1';
  const charts=new Set(index.charts), masks=new Set(index.paint), blocks=new Map();
  const jobs=new Map(), pending=[], ready=new Set(), decoder=new TextDecoder();
  const loader=document.querySelector('#loader'), canvas=document.querySelector('canvas');
  const mobile=/Android|iPhone|iPod|iPad/.test(navigator.userAgent)||
    (navigator.maxTouchPoints>0&&(matchMedia('(pointer:coarse)').matches||navigator.platform==='MacIntel'));
  if(mobile){
    document.documentElement.classList.add('handheld');
    // Keep gestures on the game surface even when browser chrome collapses.
    for(const type of ['touchstart','touchmove','touchend']){
      canvas.addEventListener(type,event=>{if(event.cancelable)event.preventDefault();},{passive:false});
    }
    canvas.addEventListener('contextmenu',event=>event.preventDefault());
    canvas.addEventListener('gesturestart',event=>event.preventDefault(),{passive:false});
  }
  let fs,active=0,failed=false;
  function status(msg,value) {
    if(failed)return;
    document.querySelector('#stage').textContent=msg;
    document.querySelector('progress').value=value;
    document.querySelector('#percent').textContent=Math.floor(100*value)+'%';
  }
  function fail(err) {
    console.error(err);
    if(failed)return;
    failed=true;
    loader.hidden=false;
    document.querySelector('#stage').textContent='載入失敗，請檢查網絡並使用支援 WebGL 2 的桌面瀏覽器。';
    document.querySelector('#retry').hidden=false;
    document.querySelector('#percent').hidden=true;
  }
  function poll(id,fn){
    if(failed)return -1;
    if(!jobs.has(id))jobs.set(id,fn().then(()=>jobs.delete(id)).catch(fail));
    return 0;
  }
  async function unpack(name) {
    if(active>=7)await new Promise(resolve=>pending.push(resolve));
    active++;
    try {
      for(let i=0;;i++){
        try {
          const version=name==='start0'||name==='start1'?'?v=ramp1':'';
          const r=await fetch('data/'+name+'.bin'+version,{cache:i?'reload':'default'});
          if(!r.ok)throw Error(name+' '+r.status);
          return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
        } catch(e) {
          if(i>=2)throw e;
          await new Promise(resolve=>setTimeout(resolve,500*(i+1)));
        }
      }
    } finally {active--;pending.shift()?.();}
  }
  function unpackFiles(bytes){
    const view=new DataView(bytes.buffer);
    let p=0;
    while(p<bytes.length){
      const n=view.getUint32(p,true),size=view.getUint32(p+4,true);p+=8;
      const name=decoder.decode(bytes.subarray(p,p+n));p+=n;
      if(name.includes('..')||name.startsWith('/')||p+size>bytes.length)throw Error('Invalid asset '+name);
      const path=root+name;
      fs.mkdirTree(path.substring(0,path.lastIndexOf('/')));
      fs.writeFile(path,bytes.subarray(p,p+size),{canOwn:true});p+=size;
    }
  }
  function group(n,FS) {
    if(!fs) {
      fs=FS;
      for(const dir of ['Charts','Districts','Art'])fs.mkdirTree(root+dir);
      fs.writeFile(root+'cells.bin',new Uint8Array(Int32Array.from(Object.keys(index.cells),Number).buffer));
    }
    if(n===3){
      // The decoded road graph now lives in C#. Free the large transport copy.
      if(fs.analyzePath(root+'network.bin').exists)fs.unlink(root+'network.bin');
      loader.hidden=true;canvas.focus();return 1;
    }
    const sea=n===1?cell(9999*65536+9999):1;
    if(ready.has(n))return sea;
    return poll('group'+n,async()=>{
      const names=index.groups[['start','world','inspect'][n]];
      let count=0;
      const progress=()=>{
        if(n===0)status('正在載入香港街道及車站',.53+.44*count/names.length);
        if(n===1)window.HD.worldProgress=count/(names.length+1);
      };
      progress();
      await Promise.all(names.map(async name=>{unpackFiles(await unpack(name));count++;progress();}));
      if(n===1){
        fs.writeFile(root+'carriages.bin',await unpack('carriages'));
        count++;progress();
      }
      ready.add(n);
      if(!n)status('正在準備車庫',.99);
    });
  }
  function mesh(src){
    const dst=new Uint8Array(src.length), words=new Uint32Array(dst.buffer), header=new DataView(src.buffer);
    let p=4;
    dst.set(src.subarray(0,4));
    function restore(n,stride){
      const start=p;
      if(p+n*stride>src.length)throw Error('Invalid mesh');
      for(let channel=0;channel<stride;channel++)
        for(let i=0;i<n;i++)dst[start+i*stride+channel]=src[p++];
    }
    for(let i=0;i<words[0];i++){
      const v=header.getUint32(p+4,true),t=header.getUint32(p+8,true);
      dst.set(src.subarray(p,p+12),p);p+=12;
      restore(v,24);
      const first=p/4;
      restore(t,4);
      for(let j=first+1;j<first+t;j++)words[j]+=words[j-1];
    }
    if(p!==src.length)throw Error('Invalid mesh length');
    return dst;
  }
  const textures=new Map();
  function texture(id){
    if(!textures.has(id))textures.set(id,unpack('d/'+id).then(bytes=>{
      fs.writeFile(root+'Districts/'+id+'.png',bytes);
    }));
    return textures.get(id);
  }
  function cell(k) {
    const path=root+k+'.mesh';
    if(fs.analyzePath(path).exists)return 1;
    return poll(path,async()=>{
      const [bytes]=await Promise.all([unpack('c/'+k),...index.cells[k].map(texture)]);
      fs.writeFile(path,mesh(bytes));
    });
  }
  function chart(k) {
    const stem=(k%16)+'-'+Math.floor(k/16), path=root+'Charts/'+stem+'.png';
    if(!charts.has(stem)||fs.analyzePath(path).exists)return 1;
    return poll(path,async()=>fs.writeFile(path,await unpack('t/'+stem)));
  }
  function paint(x,z,heap,ptr) {
    const group=Math.floor(x/4)*65536+Math.floor(z/4), size=278528;
    if(masks.has(group)&&!blocks.has(group))return poll('m/'+group,async()=>{
      const bytes=await unpack('m/'+group),view=new DataView(bytes.buffer),block=new Map();
      for(let p=0;p<bytes.length;p+=4+size)block.set(view.getInt32(p,true),bytes.subarray(p+4,p+4+size));
      blocks.set(group,block);
      if(blocks.size>(mobile?5:8))blocks.delete(blocks.keys().next().value);
    });
    const block=blocks.get(group),tile=block?.get(x*65536+z);
    if(block){blocks.delete(group);blocks.set(group,block);}
    if(tile)heap.set(tile,ptr);
    else {heap.fill(0,ptr,ptr+262144);heap.fill(255,ptr+262144,ptr+size);}
    return 1;
  }
  let audio,next=0,gain;
  function unlock(){
    if(!audio)audio=new AudioContext();
    if(audio.state==='suspended')audio.resume();
  }
  for(const event of ['keydown','pointerdown'])window.addEventListener(event,unlock,{passive:true});
  function queued(){return audio?.state==='running'?Math.max(0,(next-audio.currentTime)*48000):-1;}
  function motor(samples){
    if(!gain){gain=audio.createGain();gain.connect(audio.destination);}
    const buffer=audio.createBuffer(1,samples.length,48000);
    buffer.copyToChannel(samples,0);
    const source=audio.createBufferSource();
    source.buffer=buffer;source.connect(gain);next=Math.max(next,audio.currentTime);
    source.start(next);next+=buffer.duration;
  }
  function mute(){gain?.disconnect();gain=null;next=0;}
  async function download(){
    const url=URL.createObjectURL(new Blob([await unpack('map')],{type:'text/javascript'}));
    const link=document.createElement('a');link.href=url;link.download='map.js';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  window.HD={mobile,group,cell,chart,paint,motor,queued,mute,download,worldProgress:0,
    read(){try{return localStorage.getItem(saveKey);}catch(e){fail(e);return null;}},
    store(s){try{localStorage.setItem(saveKey,s);return 1;}catch(e){console.error(e);return 0;}}
  };
  document.querySelector('#retry').onclick=()=>location.reload();
  canvas.addEventListener('webglcontextlost',()=>fail(Error('WebGL context lost')));
  if(!index||!window.DecompressionStream||!window.createUnityInstance)return fail(Error('Browser or loader unavailable'));
  // Keep Retina text and geometry at display resolution on laptop screens.
  // Bound the extra backing store on large desktops, even in a small window.
  const ratio=window.devicePixelRatio||1;
  const desktopLimit=Math.sqrt(5800000/Math.max(1,screen.width*screen.height));
  const pixelRatio=mobile?Math.min(1.5,ratio,1440/Math.max(screen.width,screen.height))
                         :Math.min(ratio,2,Math.max(1,desktopLimit));
  createUnityInstance(canvas,{
    dataUrl:'Build/Web.data.unityweb?v=ramp1',frameworkUrl:'Build/Web.framework.js.unityweb?v=ramp1',codeUrl:'Build/Web.wasm.unityweb?v=ramp1',
    streamingAssetsUrl:'StreamingAssets',companyName:'Harbour Drive',productName:'Harbour Drive',
    productVersion:'1.0',devicePixelRatio:pixelRatio,autoSyncPersistentDataPath:true
  },p=>status('正在啟動 Unity',p*.52)).catch(fail);
})();
