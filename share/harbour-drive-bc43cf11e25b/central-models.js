// Street-facing architecture on the Hong Kong Island survey grid.
window.HKCentralModels=(()=>{
  const {shell,faces,badge,cap}=HKCoastModels.geometry;
  const stone='#d5cbb9',silver='#b9c8c7',blue='#486e82',deep='#384d59';
  function frame(p){
    const f=faces(p).sort((a,b)=>b.w-a.w)[0],c=Math.cos(f.angle),s=-Math.sin(f.angle);
    const us=p.map(([x,z])=>x*c+z*s),vs=p.map(([x,z])=>-x*s+z*c);
    const lo=Math.min(...us),hi=Math.max(...us),near=Math.min(...vs),back=Math.max(...vs);
    return {w:hi-lo,d:back-near,at:(u,y,v)=>[c*((hi+lo)/2+u)-s*((near+back)/2+v),y,s*((hi+lo)/2+u)+c*((near+back)/2+v)]};
  }
  function box(mesh,at,x,y,z,w,h,d,col){
    const ring=v=>[at(x-w/2,v,z-d/2),at(x+w/2,v,z-d/2),at(x+w/2,v,z+d/2),at(x-w/2,v,z+d/2)];
    const a=ring(y),b=ring(y+h);
    for(let i=0;i<4;i++)mesh.quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],col);
    mesh.quad(...b,col);
  }
  function beam(mesh,a,b,r,col){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],h=Math.hypot(dx,dz),l=Math.hypot(h,dy);
    if(l<.001)return;
    const n=h>.001?[dz/h,0,-dx/h]:[1,0,0];
    const v=[(dy*n[2]-dz*n[1])/l,(dz*n[0]-dx*n[2])/l,(dx*n[1]-dy*n[0])/l];
    const edge=(p,i)=>p.map((x,k)=>x+r*(n[k]*Math.cos(i*Math.PI/2)+v[k]*Math.sin(i*Math.PI/2)));
    for(let i=0;i<4;i++)mesh.quad(edge(a,i),edge(a,i+1),edge(b,i+1),edge(b,i),col);
  }
  function envelope(mesh,p,y,h,c){
    for(const f of faces(p))mesh.quad(f.at(-f.w/2,y,0),f.at(f.w/2,y,0),f.at(f.w/2,h,0),f.at(-f.w/2,h,0),c);
    cap(mesh,p.map(([x,z])=>[x,h,z]),c);
  }
  function ifc(mesh,b,f){
    const base=b.basePD,h=b.top-base,center=f.at(0,0,0);
    const ring=(scale,y)=>b.p.map(([x,z])=>[center[0]+(x-center[0])*scale,y,center[2]+(z-center[2])*scale]);
    const levels=[[0,.99],[.57,.99],[.78,.94],[.90,.88],[.97,.79],[1,.66]];
    for(let i=1;i<levels.length;i++){
      const [l,s]=levels[i-1],[u,t]=levels[i],a=ring(s,base+h*l),c=ring(t,base+h*u);
      for(let j=0;j<a.length;j++){
        const k=(j+1)%a.length;mesh.quad(a[j],a[k],c[k],c[j],['#668b9b','#7595a2','#557989'][j%3]);
        if(Math.hypot(a[j][0]-a[k][0],a[j][2]-a[k][2])>2.8)beam(mesh,a[j],c[j],.23,silver);
      }
      if(i===levels.length-1)cap(mesh,c,silver);
    }
    for(const y of [.19,.38,.57,.76,.90,.97]){
      const i=levels.findIndex(v=>v[0]>=y),[lo,left]=levels[i-1],[hi,right]=levels[i];
      const s=left+(right-left)*(y-lo)/(hi-lo),a=ring(s+.003,base+h*y),c=ring(s+.003,base+h*y+.7);
      for(let j=0;j<a.length;j++){const k=(j+1)%a.length;mesh.quad(a[j],a[k],c[k],c[j],'#c1cdcc');}
    }
    for(const side of [-1,1])for(let j=-4;j<=4;j++){
      const x=j*f.w*.074;
      beam(mesh,f.at(x,base+h*.945,side*f.d*.34),f.at(x*.94,b.top+3.3-Math.abs(j)*.65,side*f.d*.29),.46,'#d9dede');
    }
  }
  function bankOfChina(mesh,b,f){
    // Four triangular shafts terminate at successively higher inclined crowns.
    const base=b.basePD,h=b.top-base;
    const corner=(i,y)=>f.at((i===0||i===3?-1:1)*f.w*.44,y,(i<2?-1:1)*f.d*.44);
    const tips=[.43,.64,.83,1],trim='#d8e1e0';
    for(let i=0;i<4;i++){
      const j=(i+1)%4,lo=base+h*tips[i],hi=base+h*tips[j],ridge=Math.max(lo,hi);
      const a=corner(i,base),c=corner(j,base),d=corner(j,hi),e=corner(i,lo),o=f.at(0,ridge,0);
      mesh.quad(a,c,d,e,['#42697c','#637f91','#426178','#7491a0'][i]);
      mesh.tri(e,d,o,'#93abb6');mesh.tri(e,o,f.at(0,lo,0),'#507384');
      beam(mesh,e,d,.58,trim);beam(mesh,e,o,.54,trim);beam(mesh,a,e,.6,trim);
      const n=Math.max(2,Math.round((Math.min(hi,lo)-base)/46));
      for(let k=0;k<n;k++){
        const y=base+(Math.min(hi,lo)-base)*k/n,up=base+(Math.min(hi,lo)-base)*(k+1)/n;
        beam(mesh,corner(k%2?j:i,y),corner(k%2?i:j,up),.69,trim);
      }
      beam(mesh,corner(lo>hi?j:i,Math.min(lo,hi)),corner(lo>hi?i:j,Math.max(lo,hi)),.65,trim);
    }
    for(const [u,l] of [[-.045,55],[.045,49]])beam(mesh,f.at(f.w*u,b.top-4,0),f.at(f.w*u,b.top+l,0),.48,silver);
  }
  function hsbc(mesh,b,f){
    const low=b.basePD,h=b.top-low;
    for(let j=-1;j<=1;j++){
      const top=b.top-(j+1)*h*.09;
      box(mesh,f.at,0,low+11,j*f.d*.29,f.w*.82,top-low-11,f.d*.29,'#728a91');
      for(let y=low+16;y<top-1;y+=4.1)
        for(const side of [-1,1])box(mesh,f.at,0,y,j*f.d*.29+side*f.d*.143,f.w*.83,.43,.25,'#bcc6c4');
    }
    for(const side of [-1,1])for(const u of [-.42,-.15,.15,.42]){
      for(const v of [-.012,.012])beam(mesh,f.at(f.w*(u+v),low,side*f.d*.446),f.at(f.w*(u+v),b.top-2,side*f.d*.446),.79,silver);
    }
    for(const side of [-1,1])for(const ratio of [.14,.36,.57,.79]){
      const y=low+h*ratio,v=side*f.d*.451;
      for(const u of [-.42,-.14,.14]){
        beam(mesh,f.at(u*f.w,y+5,v),f.at((u+.14)*f.w,y-5,v),.77,silver);
        beam(mesh,f.at((u+.14)*f.w,y-5,v),f.at((u+.28)*f.w,y+5,v),.77,silver);
        beam(mesh,f.at(u*f.w,y+5,v),f.at((u+.28)*f.w,y+5,v),.70,silver);
      }
    }
  }
  function dome(mesh,f,y,rx,ry,rz,col){
    const pt=(i,j)=>{const a=i*Math.PI/12,b=j*Math.PI/12;return f.at(rx*Math.cos(a)*Math.cos(b),y+ry*Math.sin(b),rz*Math.sin(a)*Math.cos(b));};
    for(let j=0;j<6;j++)for(let i=0;i<24;i++)mesh.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),col);
  }
  function court(mesh,b,f){
    const y=b.basePD;
    box(mesh,f.at,0,y,0,f.w*.96,1.2,f.d*.95,stone);
    box(mesh,f.at,0,y+1.2,0,f.w*.80,12.7,f.d*.76,'#b8ac97');
    for(const side of [-1,1]){
      for(let j=-5;j<=5;j++){
        const u=j*f.w*.086,v=side*f.d*.45;
        box(mesh,f.at,u,y+1.2,v,1.4,.62,1.4,stone);
        beam(mesh,f.at(u,y+1.8,v),f.at(u,y+8.7,v),.70,stone);
        box(mesh,f.at,u,y+8.5,v,1.4,.74,1.4,stone);
      }
      box(mesh,f.at,0,y+9.0,side*f.d*.45,f.w*.94,1.7,1.8,stone);
      mesh.tri(f.at(-f.w*.23,y+11,side*f.d*.456),f.at(f.w*.23,y+11,side*f.d*.456),f.at(0,y+15.5,side*f.d*.456),stone);
    }
    // Windows sit behind the freestanding portico. Carry the arcade round
    // the short sides so it also reads from Jackson Road and Statue Square.
    for(const side of [-1,1]){
      for(const short of [false,true]){
        const span=short?f.d*.72:f.w*.78,wall=side*(short?f.w*.401:f.d*.381);
        const at=(u,h,d)=>short?f.at(wall+side*d,h,u):f.at(u,h,wall+side*d);
        const count=short?5:9;
        for(let i=0;i<count;i++){
          const u=((i+.5)/count-.5)*span;
          for(const sill of [y+2.1,y+9.4]){
            const r=span/count*.29,top=sill+2.15;
            mesh.quad(at(u-r,sill,.03),at(u+r,sill,.03),at(u+r,top,.03),at(u-r,top,.03),'#536362');
            for(let j=0;j<8;j++){
              const edge=(k,d)=>at(u+(r+d)*Math.cos(k*Math.PI/8),top+(r+d)*Math.sin(k*Math.PI/8),.045);
              mesh.tri(at(u,top,.046),edge(j,0),edge(j+1,0),'#536362');
              mesh.quad(edge(j,0),edge(j,.24),edge(j+1,.24),edge(j+1,0),'#d4cbb9');
            }
            mesh.quad(at(u-.06,sill,.09),at(u+.06,sill,.09),at(u+.06,top+r,.09),at(u-.06,top+r,.09),stone);
          }
          if(short){
            const v=((i+.5)/count-.5)*f.d*.88;
            beam(mesh,f.at(side*f.w*.454,y+1.3,v),f.at(side*f.w*.454,y+8.9,v),.68,stone);
          }
        }
        if(short)box(mesh,f.at,side*f.w*.454,y+9,0,1.55,1.7,f.d*.91,stone);
      }
    }
    const facade=f.at(0,y,f.d*.456)[2]<f.at(0,y,-f.d*.456)[2]?1:-1;
    const sculpture=(u,up,v=0)=>f.at(u,y+15.5+up,facade*f.d*.456+v);
    mesh.tri(sculpture(-.6,0),sculpture(.6,0),sculpture(0,1.7),'#a99f89');
    beam(mesh,sculpture(0,.9),sculpture(0,2.3),.31,stone);
    beam(mesh,sculpture(-.1,1.6),sculpture(-.85,1.9),.12,stone);
    beam(mesh,sculpture(.1,1.6),sculpture(.73,1.25),.12,stone);
    beam(mesh,sculpture(-1.3,1.7),sculpture(-.48,1.7),.06,stone);
    dome(mesh,f,y+13.8,8.6,7.1,8.6,'#768784');
    box(mesh,f.at,0,y+20.4,0,2.4,2.1,2.4,stone);beam(mesh,f.at(0,y+22.5,0),f.at(0,y+24,0),.18,'#66675c');
  }
  function jardine(mesh,b,far){
    envelope(mesh,b.p,b.basePD,b.top,'#c2c3b7');
    for(const f of faces(b.p)){
      if(f.w<4)continue;
      const cols=Math.max(1,Math.round(f.w/2.85)),levels=49;
      for(let j=0;j<levels;j+=far?2:1){
        const y=b.basePD+8+(b.top-b.basePD-10)*(j+.5)/levels;
        for(let i=0;i<cols;i+=far?2:1){
          const u=f.w*((i+.5)/cols-.5),p=k=>f.at(u+.91*Math.cos(k*Math.PI/3),y+.91*Math.sin(k*Math.PI/3),.065);
          for(let k=1;k<5;k++)mesh.tri(p(0),p(k),p(k+1),'#415661');
        }
      }
    }
  }
  function pier(mesh,b,f){
    const base=b.basePD,h=b.top-base,star=b.id===14284821,offshore=b.id!==14122062;
    envelope(mesh,b.p,base,base+.8,'#899797');
    box(mesh,f.at,0,base+.8,0,f.w*.92,h*.69,f.d*.72,star?'#e3dfc9':'#b1c4c2');
    for(const s of [-1,1]){
      box(mesh,f.at,0,base+h*.31,s*f.d*.368,f.w*.92,h*.22,.3,star?'#39684f':'#5a777c');
      for(let j=-5;j<=5;j++){
        const u=j*f.w*.085;
        box(mesh,f.at,u,offshore?-.45:base,s*f.d*.42,.64,b.top-(offshore?-.45:base)-1.4,.64,'#a7aca1');
      }
    }
    for(const side of [-1,1]){
      const roof=(u,v)=>f.at(u,base+h*(1-.25*Math.abs(v)),v*f.d*.47);
      mesh.quad(roof(-f.w*.48,0),roof(f.w*.48,0),roof(f.w*.48,side),roof(-f.w*.48,side),star?'#537965':'#8e9d99');
    }
    if(star){
      const x=-914,z=1019,at=(u,y,v)=>[x+u,y,z+v];
      box(mesh,at,0,base+7,0,5.2,10.2,5.2,'#e6ddbf');
      for(const side of [-1,1]){
        const p=k=>at(1.63*Math.cos(k*Math.PI/12),base+14+1.63*Math.sin(k*Math.PI/12),side*2.62);
        for(let i=1;i<23;i++)mesh.tri(p(0),p(i),p(i+1),'#f3efda');
        beam(mesh,at(0,base+14,side*2.66),at(.7,base+14.9,side*2.66),.09,deep);
      }
      for(let i=0;i<4;i++){const p=j=>at((j===0||j===3?-1:1)*3,base+17.2,(j<2?-1:1)*3);mesh.tri(p(i),p((i+1)%4),at(0,base+21.4,0),'#527761');}
    }
  }
  function market(mesh,b){
    const y=b.basePD,h=b.top-y,outer=faces(b.p);
    envelope(mesh,b.p,y,b.top,'#e3dac3');
    for(const f of outer.filter(f=>f.w>3)){
      const bays=Math.max(1,Math.round(f.w/4.9));
      const at=f.at;
      for(let level=0;level<3;level++){
        const sill=y+level*h/3+(level?1.35:.22),head=y+(level+1)*h/3-.85;
        for(let i=0;i<bays;i++){
          const l=f.w*(i/bays-.5)+.30,r=f.w*((i+1)/bays-.5)-.30;
          mesh.quad(at(l,sill,.08),at(r,sill,.08),at(r,head,.08),at(l,head,.08),level?'#6c8984':'#465c59');
          const u=(l+r)/2;
          mesh.quad(at(u-.07,sill,.13),at(u+.07,sill,.13),at(u+.07,head,.13),at(u-.07,head,.13),'#c1c8b9');
        }
        if(level===0&&f.w>18){
          const w=Math.min(f.w*.39,15),lintel=y+h/3-.65;
          mesh.quad(at(-w/2,y+.08,.14),at(w/2,y+.08,.14),at(w/2,lintel,.14),at(-w/2,lintel,.14),'#425653');
          for(let j=0;j<4;j++){
            const u=(j-1.5)*w/4,hw=w*.108;
            const head=y+2.72;
            mesh.quad(at(u-hw,y+.16,.16),at(u+hw,y+.16,.16),at(u+hw,head,.16),at(u-hw,head,.16),'#708b88');
            mesh.quad(at(u-hw,head+.22,.16),at(u+hw,head+.22,.16),at(u+hw,lintel-.4,.16),at(u-hw,lintel-.4,.16),'#68807b');
            beam(mesh,at(u,y+.16,.20),at(u,head,.20),.056,'#c6c9bb');
            for(const offset of [-.17,.17])beam(mesh,at(u+offset,y+.99,.24),at(u+offset,y+1.63,.24),.045,'#e4d8be');
          }
          mesh.quad(at(-w*.55,lintel,.10),at(w*.55,lintel,.10),at(w*.55,lintel,1.25),at(-w*.55,lintel,1.25),'#d9d0bb');
        }
        for(const end of [-1,1])beam(mesh,at(end*f.w*.49,head+.25,.06),at(end*f.w*.49,head+.25,.67),.12,stone);
        mesh.quad(at(-f.w/2,head+.31,.03),at(f.w/2,head+.31,.03),at(f.w/2,head+.31,.72),at(-f.w/2,head+.31,.72),'#dbd1b5');
      }
    }
  }
  function exchange(mesh,b){
    envelope(mesh,b.p,b.basePD,b.top,'#71919b');
    for(const f of faces(b.p)){
      if(f.w<1.2)continue;
      for(let y=b.basePD+3.1;y<b.top-1;y+=3.65){
        mesh.quad(f.at(-f.w/2,y,.06),f.at(f.w/2,y,.06),f.at(f.w/2,y+.65,.06),f.at(-f.w/2,y+.65,.06),'#c1c9c3');
      }
    }
  }
  function stepped(mesh,b,f){
    const y=b.basePD,h=b.top-y;
    if(b.id===14067440){
      // The Center's square service core sits inside an eight-pointed curtain wall.
      const ring=(s,y)=>Array.from({length:16},(_,i)=>{
        const a=Math.PI*i/8,r=(i%2?.77:1)*s;
        return f.at(Math.cos(a)*f.w*.50*r,y,Math.sin(a)*f.d*.50*r);
      });
      const levels=[[.0,.68],[.12,.70],[.16,1],[.89,1],[.96,.76],[1,.36]];
      for(let k=1;k<levels.length;k++){
        const [a,s]=levels[k-1],[c,t]=levels[k],lo=ring(s,y+a*h),hi=ring(t,y+c*h);
        for(let i=0;i<16;i++){
          const j=(i+1)%16;mesh.quad(lo[i],lo[j],hi[j],hi[i],i%2?'#7796a5':'#557889');
          if(i%2===0)beam(mesh,lo[i],hi[i],.45,silver);
        }
        if(k===levels.length-1)cap(mesh,hi,silver);
      }
      beam(mesh,f.at(0,b.top-1,0),f.at(0,b.top+44,0),.52,silver);
    }else{
      // The setbacks of Standard Chartered Bank rise from the stone podium.
      for(const [start,end,w,v] of [[0,.53,.98,0],[.53,.74,.86,.05],[.74,.87,.72,.11],[.87,.96,.58,.17],[.96,1,.42,.24]]){
        box(mesh,f.at,0,y+h*start,v*f.d,f.w*w,h*(end-start),f.d*w,'#818383');
        for(let u=-.45;u<.47;u+=.12){
          for(const side of [-1,1])beam(mesh,f.at(u*w*f.w,y+h*start,(v+side*w*.5)*f.d),f.at(u*w*f.w,y+h*end,(v+side*w*.5)*f.d),.38,'#c8b9a5');
        }
      }
    }
  }
  function cathedral(mesh,b,f){
    const base=b.basePD,h=b.top-base,eave=base+h*.54;
    envelope(mesh,b.p,base,eave,'#deb96d');
    const west=f.at(-f.w*.4,0,0)[0]<f.at(f.w*.4,0,0)[0]?-1:1;
    for(const s of [-1,1]){
      mesh.quad(f.at(-f.w*.47,eave,s*f.d*.30),f.at(f.w*.47,eave,s*f.d*.30),f.at(f.w*.47,base+h*.88,0),f.at(-f.w*.47,base+h*.88,0),'#58665d');
      mesh.quad(f.at(-f.w*.14,eave,s*f.d*.45),f.at(f.w*.14,eave,s*f.d*.45),f.at(0,base+h*.80,s*f.d*.45),f.at(0,base+h*.80,0),'#647268');
    }
    const u=west*f.w*.37;
    box(mesh,f.at,u,base,0,8.3,h+4,8.4,'#dfba70');
    for(const side of [-1,1])for(const x of [-3.65,3.65])box(mesh,f.at,u+x,b.top+3.3,side*3.65,.85,2.1,.85,'#e4c789');
    for(const face of faces(b.p).filter(v=>v.w>3)){
      const bays=Math.max(1,Math.floor(face.w/3.8));
      for(let i=0;i<bays;i++){
        const u=face.w*((i+.5)/bays-.5),w=Math.min(.85,face.w/bays*.29),lo=base+1.7,top=eave-2;
        mesh.quad(face.at(u-w,lo,.07),face.at(u+w,lo,.07),face.at(u+w,top,.07),face.at(u-w,top,.07),'#4d6361');
        mesh.tri(face.at(u-w,top,.07),face.at(u+w,top,.07),face.at(u,top+1.4,.07),'#4d6361');
      }
    }
  }
  function square(cell,props,signs,height,group){
    for(const ring of cell.centralPools||[]){
      const mesh=shell('廣場水池',group),base=Math.min(...ring.map(p=>height(...p)))+.16;
      cap(mesh,ring.map(([x,z])=>[x,base,z]),'#629895');
      for(let j=0;j<ring.length;j++){
        const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length];
        beam(mesh,[x,base+.12,z],[u,base+.12,v],.20,'#d3c9ae');
      }
      mesh.finish();
    }
    if(cell.jacksonStatue){
      const x=-1065.8,z=1660.5,base=height(x,z),at=(u,y,v)=>[x+u,base+y,z+v];
      const mesh=shell('昃臣爵士銅像',group),bronze='#4d5450';
      for(const [y,w,h,d] of [[0,2.5,.24,2.3],[.24,2.17,.26,2.0],[.5,1.73,1.48,1.62],[1.98,1.92,.18,1.8]])
        box(mesh,at,0,y,0,w,h,d,'#baa991');
      for(const side of [-1,1]){
        beam(mesh,at(side*.20,2.15,side*.08),at(side*.12,3.14,0),.15,bronze);
        beam(mesh,at(side*.32,3.70,0),at(side*.38,3.17,.12),.12,bronze);
      }
      beam(mesh,at(0,2.95,0),at(0,3.73,0),.36,bronze);
      beam(mesh,at(0,3.71,0),at(0,4.02,0),.15,bronze);
      dome(mesh,{at},4.02,.18,.20,.19,bronze);
      mesh.finish();
    }
    if(!cell.cenotaph)return;
    const base=height(-971,1591),frame=(u,y,v)=>[-971+.963*u-.270*v,base+y,1591+.270*u+.963*v];
    const mesh=shell('和平紀念碑',group);
    for(const [y,w,h,d] of [[0,7.8,.27,5.5],[.27,7.1,.27,4.8],[.54,6.4,.28,4.1],[.82,5.7,.64,3.75],[1.46,5,6.63,3.05],[8.09,5.45,.52,3.4],[8.61,4.7,1.40,2.6],[10.01,4.05,.65,2.05]])box(mesh,frame,0,y,0,w,h,d,stone);
    const plaque={at:(u,y,d)=>frame(u,y-base,d)};
    badge(plaque,signs,base+5.45,1.54,3.5,.8,['英魂不朽','THE GLORIOUS DEAD','#978a75']);
    mesh.finish();
  }
  function harbourTower(mesh,b,f){
    const h=b.top-b.basePD,base=b.basePD;
    const levels=[[0,.50],[.17,.50],[.28,.97],[.95,.97],[1,.86]];
    const ring=([t,s])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>f.at(u*f.w*s/2,base+t*h,v*f.d*s/2));
    for(let i=1;i<levels.length;i++){
      const lo=ring(levels[i-1]),hi=ring(levels[i]);
      for(let j=0;j<4;j++)mesh.quad(lo[j],lo[(j+1)%4],hi[(j+1)%4],hi[j],i===3?'#818d88':'#a5a99c');
      if(i===levels.length-1)mesh.quad(...hi,'#9faaa4');
    }
    for(let i=0;i<18;i++)box(mesh,f.at,0,base+h*(.29+i*.037),0,f.w*.976,.62,f.d*.976,'#505c5a');
  }
  function lippo(mesh,b){
    const y=b.basePD,h=b.top-y;
    envelope(mesh,b.p,y,b.top,'#406780');
    faces(b.p).forEach((face,i)=>{
      const w=face.w;
      for(let row=1;row<39;row++){
        const sill=y+h*row/40;
        mesh.quad(face.at(-w/2,sill,.05),face.at(w/2,sill,.05),
          face.at(w/2,sill+.42,.05),face.at(-w/2,sill+.42,.05),'#8ca5ad');
      }
      // The blue projecting volumes alternate around the two octagonal towers.
      for(let tier=0;tier<4;tier++){
        if((i+tier+b.id)%3===0)continue;
        const lo=y+h*(.14+tier*.20),hi=lo+h*.13,hw=w*.43;
        const ring=(at,offset)=>[face.at(-hw,at,0),face.at(-hw*.73,at,offset),
          face.at(hw*.73,at,offset),face.at(hw,at,0)];
        const lower=ring(lo,.12),shoulder=ring(lo+2.4,1.85),upper=ring(hi,1.85);
        for(let k=0;k<3;k++){
          mesh.quad(lower[k],lower[k+1],shoulder[k+1],shoulder[k],'#849aa3');
          mesh.quad(shoulder[k],shoulder[k+1],upper[k+1],upper[k],k===1?'#365b78':'#567f94');
        }
        mesh.quad(...upper,'#afbdbe');
      }
    });
  }
  function glassBands(mesh,b,glass,trim,spacing){
    envelope(mesh,b.p,b.basePD,b.top,glass);
    for(const f of faces(b.p).filter(f=>f.w>1)){
      for(let y=b.basePD+spacing;y<b.top-.7;y+=spacing)
        mesh.quad(f.at(-f.w/2,y,.055),f.at(f.w/2,y,.055),f.at(f.w/2,y+.55,.055),f.at(-f.w/2,y+.55,.055),trim);
    }
  }
  function tamar(mesh,b,f){
    const y=b.basePD,h=b.top-y;
    for(const side of [-1,1]){
      const x=side*f.w*.335;
      box(mesh,f.at,x,y,0,f.w*.30,h,f.d*.65,'#7d9ba5');
      for(let level=1;level<26;level++){
        const v=y+h*level/26;
        box(mesh,f.at,x,v,0,f.w*.304,.52,f.d*.656,'#bac6c7');
      }
    }
    box(mesh,f.at,0,y+h*.76,0,f.w*.38,h*.24,f.d*.65,'#99adb0');
    for(let j=-4;j<=4;j++)for(const side of [-1,1])
      box(mesh,f.at,j*f.w*.042,y+h*.76,side*f.d*.328,.46,h*.24,.36,'#d0d7d3');
  }
  function council(mesh,b,f){
    const y=b.basePD,h=b.top-y;
    envelope(mesh,b.p,y,y+h*.35,'#abbcbc');
    // The low rounded chamber faces the harbour. The taller office wing stands inland.
    const side=f.at(f.w*.24,0,0)[2]>f.at(-f.w*.24,0,0)[2]?1:-1;
    box(mesh,f.at,side*f.w*.24,y+h*.35,0,f.w*.44,h*.65,f.d*.78,'#738d99');
    for(let j=1;j<14;j++)box(mesh,f.at,side*f.w*.24,y+h*(.35+j*.045),0,f.w*.444,.55,f.d*.786,'#bfccca');
    const chamber={at:(x,up,z)=>f.at(x-side*f.w*.25,up,z)};
    dome(mesh,chamber,y+h*.35,f.w*.19,5.4,f.d*.35,'#9da9a7');
  }
  function conservatory(mesh,b,f){
    const y=b.basePD,h=b.top-y,eave=y+h*.49;
    envelope(mesh,b.p,y,eave,'#95aca3');
    const p=(u,i)=>f.at(u,eave+h*.5*Math.sin(Math.PI*i/10),f.d*.46*Math.cos(Math.PI*i/10));
    for(let i=0;i<10;i++)mesh.quad(p(-f.w*.46,i),p(f.w*.46,i),p(f.w*.46,i+1),p(-f.w*.46,i+1),'#94b4b3');
    for(let k=-4;k<=4;k++)for(let i=0;i<10;i++)
      beam(mesh,p(f.w*k*.115,i),p(f.w*k*.115,i+1),.14,'#dae1d7');
  }
  const renderers={admLippo:lippo,admTamar:tamar,admCouncil:council,admGlasshouse:conservatory,
    admGold:(m,b)=>glassBands(m,b,'#ae8846','#d1b477',3.7),
    admCourt:(m,b)=>glassBands(m,b,'#d9d6c8','#738384',3.85),centralHarbourTower:harbourTower,centralMarket:market,centralExchange:exchange,centralStepped:stepped,centralIFC:ifc,centralHSBC:hsbc,centralBOC:bankOfChina,centralCourt:court,centralPier:pier};
  function draw(b,kind,group,signs,lights,height,far,frontIndex){
    const wall=faces(b.p),front=wall[frontIndex]||wall[0];if(!front)return;
    if(group){
      const mesh=shell(b.n||b.en,group);
      if(b.id===14003840)cathedral(mesh,b,frame(b.p));
      else if(kind==='centralJardine')jardine(mesh,b,far);
      else renderers[kind](mesh,b,frame(b.p));
      mesh.finish();
    }
    if(!far&&signs&&kind==='centralMarket'){
      // The street-end entrances are set into the two short elevations.
      for(const end of wall.filter(f=>f.w>25&&f.w<50))
        badge(end,signs,b.basePD+3.7,.28,8.2,1.1,['中環街市','CENTRAL MARKET','#38625d']);
    }else if(!far&&signs&&front.w>4)badge(front,signs,b.basePD+3.7,.2,Math.min(11,front.w*.8),.88,[b.n,b.en,'#394e53']);
    if(!lights||far)return;
    if(kind==='admTamar'){
      const f=frame(b.p),h=b.top-b.basePD;
      for(const side of [-1,1])for(const face of [-1,1])for(let row=2;row<24;row+=2)
        lights.litPanel(f.at,side*f.w*.335,b.basePD+h*row/26,face*f.d*.330,f.w*.21,.52,'#ddd1ac');
    }else if(['admGold','admLippo','admCourt'].includes(kind)){
      for(const face of wall.filter(f=>f.w>3))for(let row=2;row<19;row+=2){
        const y=b.basePD+(b.top-b.basePD)*row/20;
        lights.litPanel(face.at,0,y,.09,face.w*.63,.60,kind==='admGold'?'#f0cf91':'#d2ddcf');
      }
    }else if(kind==='centralHSBC'){
      const f=frame(b.p),h=b.top-b.basePD;
      for(const side of [-1,1])for(let row=1;row<31;row++){
        const y=b.basePD+12+row*h*.023;
        for(let j=-4;j<=4;j++)if((j+row*3)%4!==0)
          lights.litPanel(f.at,j*f.w*.082,y,side*(f.d*.435+.15),f.w*.061,.63,'#f3d9ab');
      }
    }else if(kind==='centralIFC'){
      const f=frame(b.p),centre=f.at(0,0,0);
      for(const wallFace of wall.filter(f=>f.w>3))for(let j=2;j<=33;j++){
        const t=j/35,y=b.basePD+(b.top-b.basePD)*t;
        const bands=[[0,.99],[.57,.99],[.78,.94],[.90,.88],[.97,.79],[1,.66]];
        const k=bands.findIndex(v=>v[0]>=t),[a,l]=bands[k-1],[c,r]=bands[k];
        const scale=l+(r-l)*(t-a)/(c-a);
        const at=(u,y,d)=>{const p=wallFace.at(u,y,d);return [centre[0]+(p[0]-centre[0])*scale,y,centre[2]+(p[2]-centre[2])*scale];};
        if(j%4!==0)lights.litPanel(at,0,y,.16,wallFace.w*.58,.63,'#e7d9ae');
      }
    }else if(kind==='centralBOC'){
      const f=frame(b.p),base=b.basePD,h=b.top-base,tips=[.43,.64,.83,1];
      const point=(i,y)=>f.at((i===0||i===3?-1:1)*(f.w*.44+.73),y,(i<2?-1:1)*(f.d*.44+.73));
      const strip=(i,j,y,up)=>lights.litQuad(point(i,y-.40),point(j,up-.40),point(j,up+.40),point(i,y+.40),'#d3e5ee');
      for(let i=0;i<4;i++){
        const j=(i+1)%4,top=h*Math.min(tips[i],tips[j]),n=Math.max(2,Math.round(top/46));
        for(let k=0;k<n;k++)strip(k%2?j:i,k%2?i:j,base+top*k/n,base+top*(k+1)/n);
        strip(i,j,base+h*tips[i],base+h*tips[j]);
      }
    }else if(kind==='centralJardine'){
      for(const f of wall.filter(v=>v.w>5)){
        const cols=Math.max(1,Math.round(f.w/2.85));
        for(let row=0;row<49;row+=3)for(let i=row%4;i<cols;i+=4){
          const u=f.w*((i+.5)/cols-.5),y=b.basePD+8+(b.top-b.basePD-10)*(row+.5)/49;
          lights.litPanel(f.at,u,y,.079,1.02,.62,'#d9cda2');
        }
      }
    }else if(kind==='centralCourt'){
      const f=frame(b.p);
      for(const side of [-1,1]){
        const face=side*(f.d*.45+.75),y=b.basePD;
        for(let j=-5;j<=5;j++){
          const u=j*f.w*.086;
          lights.wallWash(f.at(u-.54,y+1.8,face),f.at(u+.54,y+1.8,face),
            f.at(u+.54,y+8.7,face),f.at(u-.54,y+8.7,face),'#e9c99c');
        }
        lights.litPanel(f.at,0,y+9.15,side*(f.d*.45+.93),f.w*.91,.12,'#e6cb9a');
      }
    }else if(kind==='centralExchange'||kind==='centralMarket'){
      for(const f of wall.filter(v=>v.w>4)){
        if(kind==='centralMarket'&&f.w>18){
          const width=Math.min(f.w*.39,15),head=b.basePD+(b.top-b.basePD)/3-.65;
          lights.litPanel(f.at,0,head-.10,.26,width*.95,.16,'#ecd8b6');
          for(let j=0;j<4;j++)
            lights.litPanel(f.at,(j-1.5)*width/4,b.basePD+1.48,.174,width*.19,2.39,'#788a7e');
        }
        const bays=Math.max(1,Math.round(f.w/(kind==='centralMarket'?4.9:7)));
        for(let i=0;i<bays;i++)
          for(let row=0,y=b.basePD+3;y<b.top-2;row++,y+=kind==='centralMarket'?6.7:10.95){
            if((i+row*2)%4===1)continue;
            lights.litPanel(f.at,f.w*((i+.5)/bays-.5),y,.13,f.w/bays*.68,kind==='centralMarket'?1.05:.55,'#c7b88f');
          }
      }
    }

  }
  function wheel(props,group,height){
    const x=-854,z=1168,y=height(x,z),axis=.36,c=Math.cos(axis),s=Math.sin(axis);
    const at=(u,h,v)=>[x+u*c-v*s,y+h,z+u*s+v*c];
    const mesh=shell('香港摩天輪・輪圈及吊廂',group),cy=32,r=28;
    const rim=(i,v)=>at(r*Math.cos(i*Math.PI/24),cy+r*Math.sin(i*Math.PI/24),v);
    for(const v of [-1.6,1.6]){
      for(let i=0;i<48;i++){beam(mesh,rim(i,v),rim(i+1,v),.27,stone);if(i%2===0)beam(mesh,at(0,cy,v),rim(i,v),.09,silver);}
      for(const side of [-1,1])beam(mesh,at(side*10,.4,v*4),at(0,cy,v),.8,stone);
    }
    for(let i=0;i<42;i++){
      const a=2*Math.PI*i/42,u=r*Math.cos(a),h=cy+r*Math.sin(a)-1.2;
      box(mesh,at,u,h-1,0,1.95,1.85,2.25,'#a83e42');box(mesh,at,u,h-.55,0,2.01,.94,2.31,'#536e76');
      for(const side of [-1,1]){
        const edge=(v,dy,du)=>at(r*Math.cos(v)+du,cy+r*Math.sin(v)+dy,side*1.87);
        const next=a+Math.PI/21;
        props.litQuad(edge(a,-.13,0),edge(next,-.13,0),edge(next,.13,0),edge(a,.13,0),'#e88987');
      }
      if(i%2===0)props.litPanel(at,u,h-.06,1.19,1.45,.14,'#eadcc3');
    }
    mesh.finish();
  }
  return {draw,wheel,square,owns:kind=>kind==='centralJardine'||Object.hasOwn(renderers,kind)};
})();
