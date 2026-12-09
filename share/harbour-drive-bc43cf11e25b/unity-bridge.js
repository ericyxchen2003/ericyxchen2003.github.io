// Original gameplay owns the simulation clock. Unity owns the only 3D drawing context.
window.HKFull=(()=>{
    const T=THREE;
    const geometries=new Map(),textures=new Map(),geometryKeys=new WeakMap(),textureKeys=new WeakMap(),materialKeys=new WeakMap();
    const disposed=[],temp=new T.Matrix4(),worldMatrix=new T.Matrix4(),pos=new T.Vector3(),rot=new T.Quaternion(),scale=new T.Vector3(),tint=new T.Color();
    const state=new Float32Array(8),mirrors=[null,null,null];
    let boot,game,departing,departureHold,frameStamp=0,mirrorMask=0,mirrorBody=0,geometrySeq=0,textureSeq=0,materialSeq=0,payload;
    let flat=new Float32Array(29*512),used=0;
    window.harbourTime={state};
    function textureId(tex){
        if(!tex)return 0;
        if(tex.userData.unityMirror)return -tex.userData.unityMirror;
        const image=tex.image;
        if(!image||!(image.naturalWidth||image.width)||image.complete===false)return 0;
        if(!textureKeys.has(tex)){
            const id=++textureSeq;textureKeys.set(tex,id);textures.set(id,tex);
            tex.addEventListener('dispose',()=>{textures.delete(id);textureKeys.delete(tex);disposed.push(-id);});
        }
        return textureKeys.get(tex);
    }
    function geometryId(geo,group){
        let keys=geometryKeys.get(geo);
        if(!keys){
            keys=[];geometryKeys.set(geo,keys);
            geo.addEventListener('dispose',()=>{for(const id of keys)if(id){geometries.delete(id);disposed.push(id);}geometryKeys.delete(geo);});
        }
        if(!keys[group+1]){
            const id=++geometrySeq;keys[group+1]=id;geometries.set(id,{geo,group});
        }
        return keys[group+1];
    }
    const srgb=x=>x<=.0031308?x*12.92:1.055*Math.pow(Math.max(0,x),1/2.4)-.055;
    function packGeometry(id){
        const {geo,group}=geometries.get(id),p=geo.attributes.position,n=geo.attributes.normal,c=geo.attributes.color,uv=geo.attributes.uv;
        const g=group<0?geo.drawRange:geo.groups[group],idx=geo.index,first=g.start,nv=p.count,ni=Math.min(g.count,(idx?idx.count:nv)-first);
        const raw=new Uint8Array(8+28*nv+4*ni),view=new DataView(raw.buffer);
        view.setUint32(0,nv,true);view.setUint32(4,ni,true);
        for(let i=0,k=8;i<nv;i++,k+=28){
            view.setFloat32(k,p.getX(i),true);view.setFloat32(k+4,p.getY(i),true);view.setFloat32(k+8,-p.getZ(i),true);
            if(n){view.setInt8(k+12,Math.round(127*n.getX(i)));view.setInt8(k+13,Math.round(127*n.getY(i)));view.setInt8(k+14,Math.round(-127*n.getZ(i)));}else raw[k+13]=127;
            raw[k+16]=c?Math.round(255*Math.min(1,srgb(c.getX(i)))):255;
            raw[k+17]=c?Math.round(255*Math.min(1,srgb(c.getY(i)))):255;
            raw[k+18]=c?Math.round(255*Math.min(1,srgb(c.getZ(i)))):255;
            raw[k+19]=c?.itemSize===4?Math.round(255*c.getW(i)):255;
            if(uv){view.setFloat32(k+20,uv.getX(i),true);view.setFloat32(k+24,uv.getY(i),true);}
        }
        const indices=new Uint32Array(raw.buffer,8+28*nv);
        for(let i=0;i<ni;i+=3){
            indices[i]=idx?idx.getX(first+i):first+i;
            indices[i+1]=idx?idx.getX(first+i+2):first+i+2;
            indices[i+2]=idx?idx.getX(first+i+1):first+i+1;
        }
        return raw;
    }
    function packTexture(id){
        const tex=textures.get(id),im=tex.image,w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
        let pixels;
        if(im.data)pixels=im.data;
        else{
            const c=document.createElement('canvas');c.width=w;c.height=h;
            const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);pixels=ctx.getImageData(0,0,w,h).data;
        }
        const raw=new Uint8Array(8+4*w*h);new Uint32Array(raw.buffer,0,2).set([w,h]);
        for(let y=0;y<h;y++){const src=tex.flipY?h-y-1:y;raw.set(pixels.subarray(src*w*4,(src+1)*w*4),8+y*w*4);}
        return raw;
    }
    // Each 29-float row is one visible draw with a shared, independently versioned mesh and texture.
    const stride=29;
    function draw(o,group,m,matrix,layer,color){
        if(!m?.visible||m.opacity<=0)return;
        if(!materialKeys.has(m)){
            const id=++materialSeq;materialKeys.set(m,id);
            m.addEventListener('dispose',()=>{materialKeys.delete(m);disposed.push(0x10000000+id);});
        }
        const geo=o.geometry,tex=m.map,id=textureId(tex);
        matrix.decompose(pos,rot,scale);
        const materialColor=m.color||white;
        if(used+stride>flat.length){const larger=new Float32Array(flat.length*2);larger.set(flat);flat=larger;}
        const k=used;used+=stride;
        flat[k]=geometryId(geo,group);flat[k+1]=geo.attributes.position.version;flat[k+2]=materialKeys.get(m);
        flat[k+3]=id;flat[k+4]=tex?.version||0;
        flat[k+5]=pos.x;flat[k+6]=pos.y;flat[k+7]=-pos.z;
        flat[k+8]=-rot.x;flat[k+9]=-rot.y;flat[k+10]=rot.z;flat[k+11]=rot.w;
        flat[k+12]=scale.x;flat[k+13]=scale.y;flat[k+14]=scale.z;
        flat[k+15]=srgb(materialColor.r*color.r);flat[k+16]=srgb(materialColor.g*color.g);flat[k+17]=srgb(materialColor.b*color.b);flat[k+18]=m.opacity??1;
        flat[k+19]=tex?.repeat.x??1;flat[k+20]=tex?.repeat.y??1;flat[k+21]=tex?.offset.x??0;flat[k+22]=tex?.offset.y??0;
        flat[k+23]=layer;flat[k+24]=m.alphaTest||0;
        flat[k+25]=(m.transparent?1:0)|(m.isMeshBasicMaterial?2:0)|(m.side===T.DoubleSide?4:0)|(m.vertexColors?8:0)|(m.blending===T.AdditiveBlending?16:0)|(m.depthWrite===false?32:0);
        flat[k+26]=tex?.wrapS===T.RepeatWrapping?1:0;flat[k+27]=tex?.wrapT===T.RepeatWrapping?1:0;
    }
    const white={r:1,g:1,b:1};
    function collect(o,layer){
        if(!o.visible&&(o!==game.player||!mirrorBody))return;
        o.updateWorldMatrix(false,false);
        if(o===game.cabin)layer=8;else if(o===game.player)layer=9;
        if(o.isMesh && o.geometry?.attributes.position?.count>0){
            for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
                let matrix=o.matrixWorld,color=white;
                if(o.isInstancedMesh){o.getMatrixAt(i,temp);matrix=worldMatrix.multiplyMatrices(o.matrixWorld,temp);if(o.instanceColor){o.getColorAt(i,tint);color=tint;}}
                if(Array.isArray(o.material))o.geometry.groups.forEach((g,k)=>draw(o,k,o.material[g.materialIndex],matrix,layer,color));
                else draw(o,-1,o.material,matrix,layer,color);
            }
        }
        for(const child of o.children)collect(child,layer);
    }
    function pose(c,out,k){
        out[k]=c.position.x;out[k+1]=c.position.y;out[k+2]=-c.position.z;
        out[k+3]=-c.quaternion.x;out[k+4]=-c.quaternion.y;out[k+5]=c.quaternion.z;out[k+6]=c.quaternion.w;
        out[k+7]=c.fov;out[k+8]=c.aspect;out[k+9]=c.near;
    }
    function bind(scene,cam,canvas,sim,signals,height){
        let target=null;
        const sites=new Map(window.harbourSignalSites.map(([px,pz,x,z,y])=>[px+','+pz,{x,z,y}]));
        const grid=new Map(),key=(x,z)=>Math.floor(x/160)+','+Math.floor(z/160);
        for(const h of signals.heads){
            const s=sites.get(h.poleX+','+h.poleZ)||{x:h.poleX,z:h.poleZ,y:height(h.poleX,h.poleZ)};
            const k=key(s.x,s.z);if(!grid.has(k))grid.set(k,[]);grid.get(k).push({s,h});
        }
        let quarter=-1;
        game={scene,cam,sim,signals,height,grid,canvas,dirty:true,
            renderer:{shadowMap:{needsUpdate:false},info:{render:{}},getRenderTarget:()=>target,setRenderTarget:t=>{target=t;},
                render(_scene,c){if(target){const k=target.texture.userData.unityMirror-1;if(k>=0){mirrors[k]??=new Float32Array(10);pose(c,mirrors[k],0);mirrorMask|=1<<k;if(game.player.visible)mirrorBody|=1<<k;else mirrorBody&=~(1<<k);}}
                    else{game.dirty=true;frameStamp++;}}},
            time(minutes,lights){
                game.lights=lights;const q=Math.floor(minutes*4);
                if(q!==quarter){quarter=q;const s=HKDayCycle.lighting(minutes);state.set([minutes,s.day,s.twilight,s.lamps,s.east,s.up,s.south]);}
            },
            depart(x,z){return new Promise((resolve,reject)=>{if(departing)departing.reject(Error('Departure superseded'));
                departureHold=null;departing={x,z,resolve,reject,progress:performance.now(),uploads:-1};});}};
        return game;
    }
    let near=[],lastX=Infinity,lastZ=Infinity;
    return {bind,get game(){return game;},get frame(){return frameStamp;},get disposed(){return disposed;},
        start(canvas){if(!boot)boot=window.startUnityHarbour(canvas).catch(e=>{boot=null;throw e;});return boot;},
        begin(out,k){
            if(!game)return -1;
            const s=game.sim.state;
            if(departureHold&&Math.hypot(departureHold.x-s.x,departureHold.z-s.z)<24)departureHold=null;
            const target=departing||departureHold,x=target?.x??s.x,z=target?.z??s.z;
            out[k]=x;out[k+1]=game.height.surface(x,z,s.layer||0,s.roadId)+.04;out[k+2]=-z;out[k+3]=s.yaw*180/Math.PI;
            pose(game.cam,out,k+4);for(let i=0;i<3;i++)if(mirrors[i])out.set(mirrors[i],k+14+10*i);
            out[k+44]=mirrorMask;mirrorMask=0;out[k+45]=game.player?.visible?1:0;out[k+46]=mirrorBody;
            state[7]=game.lights?.on?1:0;
            if(!game.dirty)return -2;
            game.dirty=false;used=0;collect(game.scene,0);return used/stride;
        },
        copyRows(out,k){out.set(flat.subarray(0,used),k);},
        releaseDeparture(){departureHold=null;},
        ready(ready){
            if(!departing)return;
            const d=departing,status=window.districtScenery;
            if(ready&&status?.missing===0){departing=null;departureHold={x:d.x,z:d.z};d.resolve();return;}
            if(status&&d.uploads!==status.uploads){d.uploads=status.uploads;d.progress=performance.now();}
            else if(performance.now()-d.progress>120000){departing=null;d.reject(Error('Timed out loading the selected station'));}
        },
        signals(out,k){
            if(!game)return 0;
            const {x,z}=game.sim.state;
            if(Math.hypot(x-lastX,z-lastZ)>8){
                lastX=x;lastZ=z;near=[];
                for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
                    const key=Math.floor(x/160+dx)+','+Math.floor(z/160+dz);
                    for(const v of game.grid.get(key)||[]){const d=Math.hypot(v.s.x-x,v.s.z-z);if(d<160)near.push({v,d});}
                }
                near.sort((a,b)=>a.d-b.d);near.length=Math.min(32,near.length);
            }
            for(const {v:{s,h}} of near){const phase=game.signals.phaseFor(h);out[k++]=s.x;out[k++]=s.y;out[k++]=-s.z;out[k++]=h.yaw*180/Math.PI;out[k++]=phase==='green'?2:phase==='amber'?1:phase==='redAmber'?3:0;}
            return near.length;
        },
        size(type,id){payload=type===0?packGeometry(id):packTexture(id);return payload.length;},
        copy(out,k){out.set(payload,k);payload=null;}
    };
})();
