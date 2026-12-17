/* Local metres. Keep the human-scale details out of the traffic, navigation
   and physics loops. Tree prototypes live for the scene, instances for a tile. */
window.HKStreetLife=(()=>{
  'use strict';
  const T=THREE,TAU=Math.PI*2;
  // One seamless leaf stipple for every crown. Mipmaps dissolve the flecks
  // into the canopy gradient before they can shimmer at driving distance.
  function foliageMap(){
    const size=128,data=new Uint8Array(size*size*4);
    let seed=3546;
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    data.fill(255);
    for(let i=0;i<2800;i++){
      const x=random()*size,y=random()*size,r=i<360?5.2:1.9,v=125+random()*151;
      const a=random()*TAU,c=Math.cos(a),s=Math.sin(a);
      for(let u=-Math.ceil(r);u<=r;u++)for(let w=-Math.ceil(r);w<=r;w++){
        if((u*c+w*s)**2+3*(w*c-u*s)**2>r*r)continue;
        const k=((Math.floor(x+u)&127)+(Math.floor(y+w)&127)*size)*4;
        data[k]=data[k+1]=data[k+2]=Math.min(255,v);
      }
    }
    const tex=new T.DataTexture(data,size,size);
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;
    tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
    return tex;
  }
  function crown(compact){
    const positions=[],colors=[],indices=[];
    let seed=21846;
    const noise=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    function vertex(x,y,z,col,brightness=1){
      positions.push(x,y,z);
      colors.push(col.r*brightness,col.g*brightness,col.b*brightness);
      return positions.length/3-1;
    }
    function join(a,b,n){
      for(let i=0;i<n;i++){
        const j=(i+1)%n;
        indices.push(a+i,b+i,a+j,a+j,b+i,b+j);
      }
    }
    function branch(x,y,z,dx,dy,dz,r,n){
      const a=positions.length/3;
      for(let end=0;end<2;end++)for(let i=0;i<n;i++){
        const t=TAU*i/n,s=end?r*.54:r;
        vertex(x+Math.cos(t)*s+end*dx,y+end*dy,z+Math.sin(t)*s+end*dz,new T.Color(end?'#907455':'#67533f'),.74+noise()*.4);
      }
      join(a,a+n,n);
    }
    // Two staggered irregular rings per spray. Darken the interior and tint
    // the upper, outer leaves, keeping a continuous normal across each ring.
    function spray(x,y,z,r,h,angle,tone,n){
      const low=vertex(x,y-h,z,new T.Color('#294d3c'),tone);
      for(let k=0;k<2;k++)for(let i=0;i<n;i++){
        const a=angle+TAU*(i+k*.29)/n,d=(.78+noise()*.35)*r*(k?.82:1);
        const tint=new T.Color(k?'#78a550':'#427a4b');
        vertex(x+Math.cos(a)*d,y+h*((k?.43:-.35)+noise()*.38-.18),z+Math.sin(a)*d,tint,tone*(.8+noise()*.38));
      }
      const top=vertex(x+r*.14,y+h,z-r*.07,new T.Color('#b4c964'),tone);
      join(low+1,low+n+1,n);
      for(let i=0;i<n;i++){
        const u=low+1+i,v=low+1+(i+1)%n;
        indices.push(low,u,v,top,v+n,u+n);
      }
    }
    branch(0,-.045,0,.012,.61,-.011,.027,6);
    for(let i=0;i<3;i++){
      const a=.37+i*TAU/3,x=Math.cos(a),z=Math.sin(a);
      branch(.008,.31+i*.045,-.006,.185*x,.26,.185*z,.014,3);
      spray(.174*x,.637+i*.047,.174*z,.18+i*.012,.173+i*.022,a,.85+.16*i,compact?4:6);
    }
    spray(.03,.85,-.04,.247,.20,1.3,1.08,compact?5:7);
    if(!compact){
      spray(-.085,.747,.135,.152,.187,.62,.96,5);
      spray(.061,.595,-.192,.138,.129,1.23,.92,4);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    const uv=[];
    for(let i=0;i<positions.length;i+=3){
      const [x,y,z]=positions.slice(i,i+3);
      uv.push((x-z*.72)*2.61,(y+z*.65)*2.72);
    }
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);geo.computeVertexNormals();geo.userData.shared=true;
    return geo;
  }

  // Small cells for fixed obstacles, larger cells for finding the nearest people.
  // Nothing is registered by the render loop or when a scenery tile is reloaded.
  function grid(size){
    const cells=new Map(),key=(i,j)=>i*65536+j;
    function add(x,z,item){
      const id=key(Math.floor(x/size),Math.floor(z/size));
      // Most five-metre cells contain just one pole or tree.
      const rows=cells.get(id);
      if(!rows)cells.set(id,item);
      else if(Array.isArray(rows))rows.push(item);
      else cells.set(id,[rows,item]);
    }
    function any(x,z,r,test){
      const i1=Math.floor((x+r)/size),j1=Math.floor((z+r)/size);
      for(let i=Math.floor((x-r)/size);i<=i1;i++)for(let j=Math.floor((z-r)/size);j<=j1;j++){
        const rows=cells.get(key(i,j));
        if(!rows)continue;
        if(!Array.isArray(rows)){if(test(rows))return true;}
        else for(const row of rows)if(test(row))return true;
      }
      return false;
    }
    return {add,any};
  }
  function create(scene,stream,height,hasSpace,compact){
    const geo=crown(compact),leaves=new T.MeshLambertMaterial({vertexColors:true,map:compact?null:foliageMap()});
    const shades=['#f9efce','#e7fbff','#d4eada','#fffdab','#e1eacd','#d4fbf5'].map(c=>new T.Color(c));
    const matrix=new T.Matrix4(),obstacles=grid(5),people=grid(32),bins=grid(32);
    function reserve(x,z,radius,post){obstacles.add(x,z,post??{x,z,radius});}
    function clear(x,z,r){
      return !obstacles.any(x,z,r+.7,p=>(p.x-x)**2+(p.z-z)**2<(p.radius+r)**2);
    }
    // Flat per-cell records avoid retaining a separate array per tree.
    const treeStride=7;
    function tree(x,y,z,h,tint,a,width){
      (stream.bucket(x,z).trees??=[]).push(x,y,z,h,Math.floor(tint*shades.length),a,width);
    }
    function build(c,g){
      if(!c.trees?.length)return;
      const data=c.trees,m=new T.InstancedMesh(geo,leaves,data.length/treeStride);
      m.name='街樹與林冠';
      for(let j=0,i=0;j<data.length;j+=treeStride,i++){
        const h=data[j+3],k=h*data[j+6];
        matrix.makeRotationY(data[j+5]);
        const e=matrix.elements;
        e[0]*=k;e[2]*=k;e[5]=h;e[8]*=h;e[10]*=h;
        m.setMatrixAt(i,matrix.setPosition(data[j],data[j+1],data[j+2]));m.setColorAt(i,shades[data[j+4]]);
      }
      m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();g.add(m);
    }
    // Furniture is built from the same primitive batches as the existing signs.
    // Face openings toward the kerb, and leave an unobstructed path behind.
    function furniture(props,x,z,ux,uz,side,kind){
      if(kind===0&&bins.any(x,z,31,b=>(b.x-x)**2+(b.z-z)**2<31*31))return false;
      const a=-Math.atan2(uz,ux),y=height(x,z);
      if(!clear(x,z,.67)||!hasSpace(x,z,true)||!hasSpace(x-uz*side*.9,z+ux*side*.9,true))return false;
      for(const d of [-.38,.38]){
        if(!hasSpace(x+d*ux,z+d*uz,true)||Math.abs(height(x+d*ux,z+d*uz)-y)>.088)return false;
      }
      reserve(x,z,.43);
      const add=(type,u,h,f,w,H,D,col)=>props.add(type,x+ux*u+uz*side*f,y+h,z+uz*u-ux*side*f,w,H,D,col,a);
      if(kind===0){
        bins.add(x,z,{x,z});
        add('pole',0,.09,0,.256,.18,.256,'#3d4543');
        add('pole',0,.535,0,.277,.836,.277,'#f17a21');
        add('pole',0,.85,0,.28,.04,.28,'#fbe4b4');
        add('pole',0,.978,0,.276,.105,.276,'#f99831');
        for(const f of [-.218,.218])add('box',0,.717,f,.315,.162,.089,'#242d30');
        add('box',0,.43,.269,.15,.115,.017,'#f4ebd7');
      }else if(kind===1){
        add('pole',0,.091,0,.175,.182,.175,'#444842');
        add('pole',0,.427,0,.119,.653,.119,'#b8352c');
        add('pole',0,.774,0,.154,.106,.154,'#d74132');
        add('pole',0,.858,0,.069,.072,.069,'#d4b074');
        add('box',0,.526,0,.458,.149,.15,'#bb3931');
        for(const u of [-.229,.229])add('box',u,.526,0,.052,.174,.177,'#ead69a');
      }else{
        add('box',0,.115,0,.737,.235,.434,'#575d59');
        add('box',0,.706,0,.695,1.01,.394,'#54746a');
        add('box',0,1.23,0,.757,.061,.454,'#77938a');
        add('box',0,.734,.2,.01,.946,.012,'#334542');
        add('box',.156,.872,.202,.141,.093,.013,'#e9e3b7');
        for(let i=0;i<3;i++)add('box',-.16,.388+i*.048,.204,.19,.019,.013,'#283c39');
      }
      return true;
    }
    let serial=0;
    function pedestrian(x,z,ux,uz,side,h,coat,waiting,promenade=false){
      const id=++serial;
      people.add(x,z,{id,x,z,ux,uz,side,h,coat,waiting,promenade});
    }
    const crowd=standingCrowd(scene,people,height,hasSpace,clear,reserve,compact);
    return {tree,build,reserve,furniture,pedestrian,update:crowd.update,stats:crowd.stats};
  }

  function standingCrowd(scene,people,height,hasSpace,clear,reserve,compact){
    // Choose one pavement spot per person and keep it across tile reloads.
    const limit=compact?22:56,cache=new Map();
    const palette=['#213243','#52515c','#746051','#354953','#2b3a49'];
    function place(p){
      const {x,z,ux,uz,side,id}=p;
      const shifts=p.promenade?[0,.65,-.48]:p.waiting?[.08,.78,1.42]:[1.14,.76,1.62,.1];
      for(const offset of shifts){
        const sx=x-uz*side*offset,sz=z+ux*side*offset;
        if(!clear(sx,sz,.385)||!hasSpace(sx,sz,p.promenade?'promenade':true))continue;
        reserve(sx,sz,.34);
        const facing=p.promenade&&id%2?-1:1;
        const yaw=Math.atan2(uz*side*facing,-ux*side*facing)+(id%5-2)*.29;
        return {x:sx,y:height(sx,sz)+.035,z:sz,yaw};
      }
      return null;
    }

    const mat=new T.MeshLambertMaterial(),pools=[];
    function pool(geometry,perPerson,material=mat){
      const m=new T.InstancedMesh(geometry,material,limit*perPerson);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      m.name='街上行人';m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;
      m.count=0;scene.add(m);pools.push(m);return m;
    }
    const body=pool(new T.CylinderGeometry(.94,1,1,6),11);
    const round=pool(new T.SphereGeometry(1,compact?5:8,compact?4:5),5);
    const trim=pool(new T.BoxGeometry(1,1,1),7);
    const foot=pool(new T.CircleGeometry(1,10).rotateX(-Math.PI/2),1,new T.MeshBasicMaterial({
      transparent:true,opacity:.27,depthWrite:false,color:0x1a252a,polygonOffset:true,polygonOffsetFactor:-2}));
    const matrix=new T.Matrix4();
    let px,py,pz,c,s,h;
    function part(m,col,l,y,f,w,H,d,cos=1,sin=0){
      // The local Y axis follows a limb, tilted in the facing direction.
      const i=m.count++;
      matrix.set(
        c*w,s*sin*H,s*cos*d,px+h*(l*c+f*s),
        0,cos*H,-sin*d,py+h*y,
        -s*w,c*sin*H,c*cos*d,pz+h*(f*c-l*s),
        0,0,0,1);
      m.setMatrixAt(i,matrix);
      if(col){
        let tint=cache.get(col);if(!tint)cache.set(col,tint=new T.Color(col));
        m.setColorAt(i,tint);
      }
    }
    function limb(col,l,y0,f0,y1,f1,w,d){
      const dy=y1-y0,df=f1-f0,len=Math.hypot(dy,df);
      part(body,col,l,(y0+y1)*.5,(f0+f1)*.5,w,len+.035,d,dy/len,df/len);
    }
    function pose(p){
      const {id,coat,spot}=p;
      const sway=(id%5-2)*.013;
      c=Math.cos(spot.yaw);s=Math.sin(spot.yaw);h=p.h;
      px=spot.x;py=spot.y;pz=spot.z;
      const hip=.86,shoulder=hip+.485;
      const pants=palette[id%5],hair=id%3?'#28242a':'#54392c',skin=id%3?'#e3ad89':'#ba8266';
      part(foot,null,0,.009,0,.362,1,.266);
      for(let side=-1;side<=1;side+=2){
        const stance=side*(.025+.012*(id%4));
        const ankle=.096,knee=(hip+ankle)*.5+.026,bend=stance*.52+.034;
        const l=side*.093;
        limb(pants,l,ankle,stance,knee,bend,.066,.069);
        limb(pants,l,knee,bend,hip,0,.082,.09);
        part(trim,'#222933',l,ankle-.03,stance+.046,.138,.095,.242);
        part(trim,id%3?'#e2ded2':'#343339',l,ankle-.074,stance+.046,.143,.032,.246);
        const arm=side*.209+sway,elbow=shoulder-.26,ef=.025-stance*.37;
        const phone=id%3===0&&side===1;
        const hand=elbow+(phone?.184:-.226+Math.abs(stance)*.16),hf=phone?.284:.085-stance*.72;
        limb(coat,arm,elbow,ef,shoulder,0,.064,.076);
        if(phone)limb(skin,arm,elbow,ef,hand,hf,.048,.051);
        else limb(id%2?skin:coat,arm,hand,hf,elbow,ef,.051,.054);
        part(round,skin,arm,hand,hf,.053,.077,.061);
        if(phone)part(trim,'#253c46',arm,hand+.05,hf,.085,.155,.018,.96,-.28);
      }
      part(body,pants,0,hip-.059,0,.168,.128,.119);
      part(body,coat,sway*.38,hip+.214,.003,.205,.535,.155);
      part(body,skin,sway,shoulder+.061,.013,.071,.148,.075);
      if(id%3===1){
        part(trim,'#704937',sway,hip+.249,-.169,.294,.346,.134);
        part(trim,'#b07a51',sway,hip+.18,-.245,.238,.152,.044);
      }else if(id%3===2)part(trim,'#b08350',-.18+sway,hip+.01,-.069,.143,.266,.23);
      const look=spot.yaw+(id%7-3)*.08;
      c=Math.cos(look);s=Math.sin(look);
      part(round,skin,sway,shoulder+.21,.014,.12,.153,.122);
      part(round,hair,sway,shoulder+.286,-.015,.129,.101,.137);
      if(id%2)part(round,hair,sway,shoulder+.19,-.074,.122,.156,.082);
    }

    let lastX=Infinity,lastZ=Infinity,lastRadius,pending=[],index=0;
    function update(x,z){
      const smooth=compact&&HKScenery.smoothDriving,radius=smooth?56:compact?78:124;
      const cap=smooth?12:limit;
      const refresh=lastRadius!==radius||(x-lastX)**2+(z-lastZ)**2>100;
      if(refresh){
        lastRadius=radius;lastX=x;lastZ=z;pending=[];index=0;
        people.any(x,z,radius,p=>{
          const d=(p.x-x)**2+(p.z-z)**2;
          if(d<radius*radius&&p.spot!==null){p.d=d;pending.push(p);}
        });
        pending.sort((a,b)=>a.d-b.d||a.id-b.id);
        for(const m of pools)m.count=0;
      }
      // Append only new arrivals. A stationary camera needs no animation or uploads.
      const before=foot.count;
      let budget=compact?4:8;
      while(index<pending.length&&foot.count<cap){
        const p=pending[index];
        if(p.spot===undefined){
          if(budget<=0)break;
          budget--;
          p.spot=place(p);
        }
        if(p.spot)pose(p);
        index++;
      }
      if(!refresh&&before===foot.count)return;
      for(const m of pools){
        m.visible=m.count>0;
        if(m.visible){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
      }
    }
    function stats(){return {visible:foot.count,walking:0};}
    return {update,stats};
  }

  // A single low-detail background pass for the opposite shore. Sample the
  // existing terrain and tower footprints. No second camera or texture atlas.
  function horizon(scene,map,height,sky,compact,rooms){
    const pos=[],tints=[],idx=[];
    function point(x,y,z,r,g,b){
      pos.push(x,y,z);tints.push(r,g,b);return pos.length/3-1;
    }
    function hills(x0,z0,n,m,step){
      // At the shorter phone draw distance there is no terrain behind the
      // waterline. Taper the silhouette down to sea level around every edge.
      if(compact)n++;
      for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
        const x=x0+i*step,z=z0+j*step,y=height(x,z);
        const flank=(height(x-42,z)-height(x+42,z))/100;
        const rim=compact&&(!i||!j||i===n||j===m||y<=38);
        const k=point(x,rim?0:Math.max(0,y-10),z,0,Math.min(1,Math.max(0,.45+flank)),0);
        if(i&&j&&Math.max(compact?pos[k*3+1]:y,pos[(k-1)*3+1],pos[(k-n-1)*3+1],pos[(k-n-2)*3+1])>28){
          idx.push(k,k-1,k-n-1,k-n-1,k-1,k-n-2);
        }
      }
    }
    hills(-5050,840,54,30,90);
    hills(-3900,-6300,88,38,100);
    for(const b of map.buildings){
      if(b.foundation||b.slice||b.h<85||!b.p?.length)continue;
      let l=Infinity,r=-Infinity,n=Infinity,s=-Infinity;
      for(const [x,z] of b.p){l=Math.min(l,x);n=Math.min(n,z);r=Math.max(r,x);s=Math.max(s,z);}
      const x=(l+r)*.5,z=(n+s)*.5,top=b.top??height(x,z)+b.h;
      if((z< -1600&&top<180)||(z>1950&&top<165))continue;
      if(top<100||r-l<9||s-n<9||r-l>126||s-n>126)continue;
      const w=(r-l)*.405,d=(s-n)*.405,base=-1,tall=b.h>290;
      const count=tall?8:4,seed=(Math.abs(b.id||0)%71)/71;
      let start;
      const floors=tall?[[base,1],[top-38,.97],[top,.74]]:[[base,1],[top,1]];
      for(const [y,f] of floors){
        const k=pos.length/3;
        for(let j=0;j<count;j++){
          const angle=(j+.5)*TAU/count+.33,scale=f*(tall?1.15:1.36);
          point(x+Math.cos(angle)*w*scale,y,z+Math.sin(angle)*d*scale,1,seed,(y-base)/(top-base));
          if(start!==undefined){
            const h=(j+1)%count;
            idx.push(start+j,k+j,start+h,start+h,k+j,k+h);
          }
        }
        start=k;
      }
      for(let j=2;j<count;j++)idx.push(start,start+j-1,start+j);
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geometry.setAttribute('tint',new T.Float32BufferAttribute(tints,3));geometry.setIndex(idx);
    const range={value:0};
    const mat=new T.ShaderMaterial({side:T.DoubleSide,
      uniforms:{day:sky.day,twilight:sky.twilight,haze:{value:scene.fog.color},range,rooms:{value:rooms}},
      vertexShader:`
        uniform float range;
        attribute vec3 tint;
        varying vec3 kind,world;
        varying float distanceMetres;
        void main(){
          kind=tint;world=position;
          // The distant waterfront meets the visible edge of the sea even
          // on phones with a shorter far plane. Only extend the hidden skirt.
          vec3 p=position;
          if(p.y<=0.){
            float reach=projectionMatrix[3][2]/(projectionMatrix[2][2]+1.);
            float beyond=max(0.,length(cameraPosition.xz-p.xz)/max(reach,1.)-1.);
            p.y-=min(42.,max(0.,cameraPosition.y+1.))*beyond;
          }
          vec4 mv=modelViewMatrix*vec4(p,1.);
          distanceMetres=length(mv.xyz);
          vec4 clip=projectionMatrix*mv;
          if(distanceMetres<range-180.||distanceMetres>6400.){
            gl_Position=vec4(clip.xy,abs(clip.w)+1.,clip.w);return;
          }
          // Keep the skyline behind the streets. With logarithmic depth
          // we can separate tower faces without quantising the entire
          // harbour to a few dozen depth values.
          #ifdef USE_LOGDEPTHBUF
            clip.z=clip.w*(1.-.0014*range/max(distanceMetres,1.));
          #else
            clip.z=clip.w*(1.-.000011/(1.+distanceMetres*.00045));
          #endif
          gl_Position=clip;
        }`,
      fragmentShader:`
        uniform float day,twilight,range;
        uniform sampler2D rooms;
        uniform vec3 haze;
        varying vec3 kind,world;
        varying float distanceMetres;
        void main(){
          if(distanceMetres<range||distanceMetres>6100.)discard;
          float distanceFade=smoothstep(1350.,5950.,distanceMetres);
          vec3 col;
          if(kind.x<.5){
            vec3 hill=mix(vec3(.045,.113,.116),vec3(.22,.335,.367),kind.y);
            col=mix(haze,mix(vec3(.009,.018,.04),hill,day),.55-distanceFade*.27);
          }else{
            vec3 glass=mix(vec3(.086,.149,.208),vec3(.269,.369,.414),kind.y);
            glass*=.79+.35*kind.z;
            col=mix(haze,mix(vec3(.011,.023,.052),glass,day),.56-distanceFade*.43);
            if(day<.98){
              // Share the 16-storey mip chain of the nearer shells.
              // Continuous UVs let subpixel windows average as the eye moves.
              vec2 uv=vec2((world.x+world.z)*.22,world.y*.233)/16.+kind.yy;
              float lit=texture2D(rooms,uv).r;
              col+=vec3(.48,.344,.187)*lit*(1.-day)*(1.-distanceFade)*1.18;
            }
          }
          col=mix(col,haze,.36*(1.-smoothstep(4.,110.,world.y))+.21*twilight);
          gl_FragColor=vec4(col,1.);
          #include <colorspace_fragment>
        }`});
    const mesh=new T.Mesh(geometry,mat);
    mesh.name='維港遠岸與山脊';mesh.frustumCulled=false;mesh.renderOrder=998;
    scene.add(mesh);
    mesh.onBeforeRender=(r,s,camera)=>{
      range.value=camera.userData.driving||camera.far<=2100?
        (compact?(HKScenery.smoothDriving?505:820):1930):camera.far*.91;
    };
    return mesh;
  }
  return {create,horizon};
})();
