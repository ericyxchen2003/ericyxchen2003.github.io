/* Local road finish. One world-locked mask for the whole junction, including
   adjoining terrain sheets. Paint and navigation remain separate geometry. */
window.HKStreetSurfaces = (() => {
  'use strict';
  const T=THREE, span=80, step=16;

  // R: stone aggregate, G: staggered paving blocks, B: coarse wear.
  // One repeat every 8 metres. Mipmaps filter out the grain at grazing angles.
  function materials(){
    const size=256, data=new Uint8Array(size*size*4);
    let seed=4711;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const stones=Uint8Array.from({length:512},()=>182+random()*47);
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const i=(y*size+x)*4, row=y>>3, offset=(x+8*(row&1))%size;
      const u=offset%16,v=y%8, block=stones[row*16+(offset>>4)];
      data[i]=122+75*(random()+random()-1)+(random()<.045?50:0);
      data[i+1]=block-(u===0||v===0?72:u===1||v===1?-17:0);
      data[i+2]=Math.floor(255*random());
      data[i+3]=255;
    }
    const tex=new T.DataTexture(data,size,size);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;
    tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;
    tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true;
    return tex;
  }

  // Find the kerb returns on each side of a street mouth. Only collect arms
  // that meet at grade. A flyover sharing X/Z with a street creates no corner.
  function junctions(roads,degree){
    const nodes=new Map(),cuts=new Map(),features=new Map();
    function add(x,z,item){
      const k=Math.floor(x/32)+','+Math.floor(z/32);
      if(!features.has(k))features.set(k,[]);
      features.get(k).push(item);
    }
    function trim(arm,reach){
      const {road:r,index,dir}=arm;
      let row=cuts.get(r);
      if(!row)cuts.set(r,row=[]);
      for(let i=index;reach>0&&r.p[i+dir];i+=dir){
        const a=r.p[i],b=r.p[i+dir],j=Math.max(i,i+dir);
        const limits=row[j]??=[0,0],side=dir===1?0:1;
        limits[side]=Math.max(limits[side],reach);
        reach-=Math.hypot(b[0]-a[0],b[1]-a[1]);
      }
    }
    for(const road of roads){
      if(road.l!==0||road.portal||road.covered||road.rankQueue||road.taxiLane)continue;
      for(let i=0;i<road.p.length;i++){
        const [x,z]=road.p[i],key=x+','+z;
        if(!(degree.get(key)>=3))continue;
        if(!nodes.has(key))nodes.set(key,[]);
        for(const dir of [-1,1]){
          const next=road.p[i+dir];if(!next)continue;
          const dx=next[0]-x,dz=next[1]-z,len=Math.hypot(dx,dz);
          if(len<.05)continue;
          nodes.get(key).push({road,index:i,dir,x,z,dx:dx/len,dz:dz/len,w:road.w*.5,angle:Math.atan2(dz,dx)});
        }
      }
    }
    for(const arms of nodes.values()){
      if(arms.length<3)continue;
      arms.sort((a,b)=>a.angle-b.angle);
      for(let i=0;i<arms.length;i++){
        const a=arms[i],b=arms[(i+1)%arms.length];
        const sin=a.dx*b.dz-a.dz*b.dx,cos=a.dx*b.dx+a.dz*b.dz;
        if(sin<.44||cos>.74)continue;
        const sa=(b.w+a.w*cos)/sin,sb=(a.w+b.w*cos)/sin;
        if(Math.min(sa,sb)<.4||Math.max(sa,sb)>16)continue;
        const run=Math.min(2.45,Math.min(a.w,b.w)*.64)*(1+cos*.43);
        trim(a,sa+run);trim(b,sb+run);
        add(a.x,a.z,{a,b,sa,sb,run,slope:(1+cos)/sin});
      }
    }
    // A short, curved connector through a narrow median can leave an
    // isolated sliver of pavement between the two kerb returns. Join the
    // mouths only when matching carriageways flank both ends of the link.
    for(const link of cuts.keys()){
      const [x,z]=link.p[0],[u,v]=link.p.at(-1),dx=u-x,dz=v-z,len=Math.hypot(dx,dz);
      if(len<3||len>15)continue;
      const left=nodes.get(x+','+z),right=nodes.get(u+','+v);
      if(!(left?.length>=3&&right?.length>=3))continue;
      for(const a of left){
        if(a.road===link||Math.abs(dx*a.dx+dz*a.dz)>.49*len)continue;
        const b=right.find(t=>t.road!==link&&a.dx*t.dx+a.dz*t.dz>.96);
        if(!b)continue;
        const gap=Math.abs(dx*a.dz-dz*a.dx)-a.w-b.w;
        if(gap<0||gap>1.85)continue;
        // Staggered crossroads need the deeper of the two returns across
        // the entire median, otherwise the near kerb peeks through.
        const skew=dx*a.dx+dz*a.dz,reach=link.w*.5+Math.min(.85,gap*.65);
        add(x,z,{a,b,join:reach,skew,reverse:dx*a.dz-dz*a.dx<0});
      }
    }
    function visit(x,z,callback){
      for(let i=Math.floor((x-20)/32);i<=Math.floor((x+span+20)/32);i++)
        for(let j=Math.floor((z-20)/32);j<=Math.floor((z+span+20)/32);j++)
          for(const item of features.get(i+','+j)||[])callback(item);
    }
    return {cuts,add,visit};
  }

  function returnPath(c,corner,margin){
    const {a,b,sa,run,slope}=corner;
    if(corner.join){
      const [p,q]=corner.reverse?[b,a]:[a,b],d=corner.join+margin;
      const offset=corner.reverse?-corner.skew:corner.skew;
      const dp=d+Math.max(0,offset),dq=d+Math.max(0,-offset);
      c.moveTo(p.x,p.z);c.lineTo(q.x,q.z);
      c.lineTo(q.x+dq*q.dx,q.z+dq*q.dz);c.lineTo(p.x+dp*p.dx,p.z+dp*p.dz);
      c.closePath();return;
    }
    const x=a.x+a.dx*(sa+margin*slope)-a.dz*(a.w+margin);
    const z=a.z+a.dz*(sa+margin*slope)+a.dx*(a.w+margin);
    const d=Math.max(.1,run-margin*slope);
    c.moveTo(a.x,a.z);c.lineTo(x+d*a.dx,z+d*a.dz);
    c.quadraticCurveTo(x,z,x+d*b.dx,z+d*b.dz);c.closePath();
  }

  function tactile(c,{x,z,dx,dz,half,skew}){
    // Use the surveyed ends of the zebra stripes. Asphalt wins on overlaps.
    for(const side of [-1,1]){
      const v=side*half,u=v*skew;
      c.save();c.translate(x+u*dx-v*dz,z+u*dz+v*dx);
      c.rotate(Math.atan2(dz,dx));
      c.fillRect(-1.36,side>0?.22:-.91,2.72,.69);
      c.restore();
    }
  }


  function create(pavement){
    let layout;
    function prepare(map,degree,crosswalks){
      layout=junctions(map.roads,degree);
      for(const site of crosswalks.sites){
        if(site.kind==='yellow'||site.kind==='zebra')layout.add(site.x,site.z,site);
      }
      return layout.cuts;
    }
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=512;
    const ctx=canvas.getContext('2d'), scale=canvas.width/span;
    const mask=new T.CanvasTexture(canvas);
    mask.flipY=false;mask.anisotropy=4;
    // One low-resolution distance falloff at the real building footprints.
    // Reuse the static street grid and the same origin as the asphalt.
    const shade=document.createElement('canvas');shade.width=shade.height=128;
    const ao=shade.getContext('2d'),contact=new T.CanvasTexture(shade);
    contact.flipY=false;contact.generateMipmaps=false;contact.minFilter=T.LinearFilter;
    function footprints(x,z){
      ao.setTransform(128/span,0,0,128/span,-x*128/span,-z*128/span);
      ao.fillStyle='#fff';ao.fillRect(x,z,span,span);ao.lineJoin='round';
      ao.beginPath();
      for(const {b} of pavement.outlines(x-4,z-4,x+span+4,z+span+4)){
        if(b.foundation||b.base>2||b.stationDeck||!b.p.length)continue;
        ao.moveTo(...b.p[0]);
        for(let i=1;i<b.p.length;i++)ao.lineTo(...b.p[i]);
        ao.closePath();
      }
      for(const [w,color] of [[6,'#ededed'],[3.4,'#d2d2d2'],[1.6,'#acacac'],[.76,'#797979']]){
        ao.lineWidth=w;ao.strokeStyle=color;ao.stroke();
      }
      contact.needsUpdate=true;
    }
    const origin=new T.Vector2(Infinity,Infinity);
    const uniforms={roadOrigin:{value:origin},roadMask:{value:mask},roadContact:{value:contact},roadGrain:{value:materials()}};
    function update(x,z){
      const left=Math.round(x/step)*step-span/2,top=Math.round(z/step)*step-span/2;
      if(origin.x===left&&origin.y===top)return;
      origin.set(left,top);
      footprints(left,top);
      const rows=pavement.roadSegments(left,top,left+span,top+span);
      const corners=[],pads=[];
      layout?.visit(left,top,item=>(item.a?corners:pads).push(item));
      ctx.setTransform(scale,0,0,scale,-scale*left,-scale*top);
      ctx.clearRect(left,top,span,span);
      // Union every segment in each pass so kerbs never cross an intersection.
      function fill(style,margin){
        ctx.fillStyle=style;ctx.beginPath();
        for(const r of rows){
          const {ax,az,dx,dz,lengthSq,aw,bw,walkWidth}=r;
          if(!lengthSq)continue;
          const bx=ax+dx,bz=az+dz,inv=1/Math.sqrt(lengthSq),nx=-dz*inv,nz=dx*inv;
          const a=aw+(margin??walkWidth),b=bw+(margin??walkWidth);
          ctx.moveTo(ax+nx*a,az+nz*a);ctx.lineTo(ax-nx*a,az-nz*a);
          ctx.lineTo(bx-nx*b,bz-nz*b);ctx.lineTo(bx+nx*b,bz+nz*b);ctx.closePath();
          ctx.moveTo(ax+a,az);ctx.arc(ax,az,a,0,2*Math.PI);ctx.closePath();
          ctx.moveTo(bx+b,bz);ctx.arc(bx,bz,b,0,2*Math.PI);ctx.closePath();
        }
        if(margin!==undefined)for(const corner of corners)returnPath(ctx,corner,margin);
        ctx.fill();
      }
      // Wider arcades extend to the shop thresholds on Nathan Road.
      ctx.fillStyle='#f00';
      for(const {n,rows} of window.HK_NATHAN?.promenades||[]){
        if(!rows.some(p=>Math.abs(p[0]-left-40)<60&&Math.abs(p[1]-top-40)<60))continue;
        const at=(r,d)=>ctx.lineTo(r[0]+n[0]*d,r[1]+n[1]*d);
        ctx.beginPath();at(rows[0],-1.8);at(rows.at(-1),-1.8);
        for(let i=rows.length-1;i>=0;i--)at(rows[i],rows[i][2]+1);
        ctx.closePath();ctx.fill();
      }
      fill('#f00');
      ctx.fillStyle='#f0f';for(const pad of pads)tactile(ctx,pad);
      fill('#0f0',.33);fill('#00f',.044);fill('#000',-.23);
      mask.needsUpdate=true;
    }
    function bind(mat){
      mat.customProgramCacheKey=()=> 'street-finish-v1';
      mat.onBeforeCompile=shader=>{
        Object.assign(shader.uniforms,uniforms);
        shader.vertexShader='varying vec2 streetXZ;\n'+shader.vertexShader.replace(
          '#include <begin_vertex>','#include <begin_vertex>\nstreetXZ=position.xz;');
        shader.fragmentShader=`varying vec2 streetXZ;
          uniform sampler2D roadMask,roadGrain,roadContact;
          uniform vec2 roadOrigin;
          `+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
          vec2 roadUV=(streetXZ-roadOrigin)/${span}.0;
          float coverage=1.0-smoothstep(20.0,31.0,distance(streetXZ,cameraPosition.xz));
          if(coverage>0.0){
            vec4 m=texture2D(roadMask,roadUV);
            vec3 grain=texture2D(roadGrain,streetXZ/8.0).rgb;
            float wear=texture2D(roadGrain,streetXZ/96.0).b;
            float contact=texture2D(roadContact,roadUV).r;
            vec3 asphalt=vec3(.068,.079,.087)*(.55+.61*grain.r+.26*wear);
            vec3 slab=vec3(.435,.375,.322)*grain.g*(.92+.16*grain.r);
            vec3 finish=mix(asphalt,slab,m.r);
            vec2 slit=abs(fract(streetXZ/1.2)-.5);
            float joint=1.-smoothstep(.007,.026,min(slit.x,slit.y));
            float bevel=smoothstep(.08,.92,m.g);
            finish=mix(finish,vec3(.49,.47,.422)*(.72+.42*grain.r-.25*joint),bevel);
            finish=mix(finish,asphalt*.38,smoothstep(.17,.90,m.b));
            if(m.r*m.b>.02){
              float stud=1.-smoothstep(.14,.31,length(fract(streetXZ*10.)-.5));
              finish=mix(finish,vec3(.78,.447,.068)*(.86+.31*stud),m.r*m.b);
            }
            diffuseColor.rgb=mix(diffuseColor.rgb,finish,m.a*coverage);
            diffuseColor.rgb*=mix(1.,contact,coverage);
          }`);
      };
    }
    return {bind,update,prepare};
  }
  return {create,junctions};
})();
