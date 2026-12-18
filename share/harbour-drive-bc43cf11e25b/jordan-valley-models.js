// Local shells use the same room mask and sign atlas as the neighbouring districts.
window.HKJordanValleyModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry,sites=HKJordanValleySites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    club:['#e8d9b9','#377562'],amoy:['#ded7c5','#b5896c'],choiha:['#ebdcc6','#be7861'],choifook:['#dbe1d4','#61a5a3'],
    plaza:['#e1d6c7','#9d3e42'],pool:['#e9e5d5','#167887'],park:['#e6e1c6','#426f58'],
    sport:['#dedfd3','#348298'],school:['#e1d7c2','#9d5744'],garage:['#d5cfb7','#59847d'],wai:['#dbc1ac','#98544e']
  };
  function panel(m,f,x,y,w,h,d,col,uv){
    m.quad(f.at(x-w/2,y,d),f.at(x+w/2,y,d),f.at(x+w/2,y+h,d),f.at(x-w/2,y+h,d),col,uv);
  }
  function awning(m,f,y,w,d,col){
    m.quad(f.at(-w/2,y,0),f.at(w/2,y,0),f.at(w/2,y,d),f.at(-w/2,y,d),col);
    panel(m,f,0,y-.22,w,.26,d,col);
    panel(m,f,0,y-.24,w,.07,d+.02,'#ffe7ab');
    for(const s of [-1,1])m.quad(f.at(s*w/2,y-.22,0),f.at(s*w/2,y,0),f.at(s*w/2,y,d),f.at(s*w/2,y-.22,d),col);
  }
  function entrance(m,f,y,h,k,accent,signs,text){
    const w=Math.min(f.w-.8,k==='plaza'?19:12),glass=Math.min(3.35,h*.65);
    HKEastFacades.doors(m,f,y,w,glass,accent,k==='mall'||k==='station'?1.28:1.03);
    const bar=Math.min(1.75,h-glass-.1);
    panel(m,f,0,y+glass,w,bar,.32,accent);
    if(signs)badge(f,signs,y+glass+bar*.5,.36,Math.min(w-.42,bar*5.7),bar*.94,[...text,accent]);
  }
  function draw(b,g,signs,height,far){
    const k=kinds.get(b.id),[wall,accent]=palette[k];
    const home=k==='amoy'||k==='choiha'||k==='choifook'||b.id===16269570;
    const park=k==='park',mall=k==='plaza',top=park?123.94:b.top;
    const m=shell(b.n,g,far?false:'rooms'),base=b.basePD,h=top-base;
    const rings=[b.p,...b.holes||[]].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),v=rings.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))
      m.tri(...tri.map(i=>[v[i].x,top,v[i].y]),park?'#6a7575':k==='pool'?'#8daeb1':'#bab9aa');
    const outer=faces(b.p),front=outer[sites.fronts[b.id]];
    for(const f of [...outer,...(b.holes||[]).flatMap(faces)]){
      const w=f.w,a=f.at(-w/2,base,0),c=f.at(w/2,base,0);
      if(!b.base)for(const p of [a,c])p[1]=Math.min(base,height(p[0],p[2])-1.2);
      m.quad(a,c,f.at(w/2,top,0),f.at(-w/2,top,0),wall);
      if(w<1.65||h<1)continue;
      const floors=Math.max(1,Math.round(h/(home?2.9:3.65)));
      const phase=(b.id%11)/16;
      if(home){
        HKEastFacades.housing(m,f,k,b.id,base,top,wall,accent,far);
        continue;
      }
      if(park){
        panel(m,f,0,top-.72,w,.72,.1,accent);
        continue;
      }
      const glass=mall?'#416168':k==='garage'?'#384846':'#52717a';
      panel(m,f,0,top-.57,w,.5,.09,accent);
      if(far){
        panel(m,f,0,base+h*.24,w*.94,h*.51,.065,glass);
        continue;
      }
      const bays=Math.ceil(w/(mall?4.2:3.6));
      for(let i=0;i<floors;i++){
        const y=base+h*(i+.2)/floors,band=h/floors*.56;
        panel(m,f,0,y,w*.97,band,.06,glass,k==='garage'?null:[phase,0,phase+bays/16,1/16]);
        panel(m,f,0,y-.21,w,.18,.115,accent);
        if(k==='garage')for(let j=1;j<4;j++)panel(m,f,0,y+band*j/4,w,.115,.14,wall);
      }
      for(let i=1;i<bays;i++)panel(m,f,(i/bays-.5)*w,base,mall?.42:.24,h,.16,wall);
      const [x,,z]=f.at(0,0,.45),y=Math.max(base,height(x,z)-.2);
      const plazaCorner=b.id===16226886&&f===outer[11];
      if(mall&&w>12&&top-y>7){
        awning(m,f,y+3.7,w,1.02,'#71665a');
        if(plazaCorner||f===front){
          const {lip,fin,lamp}=HKEastFacades;
          const span=Math.min(9,w*.21);
          for(const s of [-1,1]){
            const x=s*w*.367;
            panel(m,f,x,y+.1,span,top-y-.4,.27,'#51403d');
            for(let i=0;i<9;i++){
              const u=x+(i-4)*span/9;
              fin(m,f,u,y+4,span/11,top-y-4.28,.27,.53+.18*Math.cos(i*.68),
                ['#c8794d','#de9651','#b65135','#a84730'][(i+(s===1?2:0))%4],'#803727');
            }
            for(let i=0;i<4;i++)panel(m,f,x+(i-1.5)*span/4,y+.23,span/4-.17,3.1,.34,
              i%2?'#668086':'#425568',[i/16,0,(i+1)/16,1/16]);
          }
          lip(m,f,0,top-.82,w,.72,.16,.86,'#e7d7ba');
          lip(m,f,0,y+3.44,w,.35,.16,1.24,'#89383a');
          panel(m,f,0,y+3.53,w-.1,.1,1.27,'#ffe6b2',lamp);
          for(let j=0;j<3;j++)panel(m,f,0,y+6.1+j*.3,w*.49,.14,.24,'#dab482');
        }
      }
      if(k==='pool'&&f===front&&w>10){
        const {fin,lip}=HKEastFacades;
        for(let i=-6;i<=6;i++)fin(m,f,i*w/14,top-1.16,.4,1.28,.12,.55,
          ['#c0e6da','#3697a6','#14596d'][(i+6)%3]);
        lip(m,f,0,top-.05,w,.23,0,1.18,'#d6e3d6');
      }
      if((f===front||plazaCorner)&&w>6&&top-y>3.15){
        const label=k==='club'?['佐敦谷公園','JORDAN VALLEY PARK']:mall?['淘大商場','AMOY PLAZA']:b.id===16283447?['彩福商場','CHOI FOOK SHOPPING CENTRE']:[b.n,b.en];
        entrance(m,f,y,top-y,k,accent,signs,label);
      }
    }
    if(park){
      // The surveyed slab is the outdoor RC circuit. Keep its low profile at distance.
      const at=(x,z,y=0)=>[5320+.866*x+.5*z,top+y,-3735-.5*x+.866*z];
      const slab=(x,z,w,d,y,h,col)=>{
        const p=[at(x-w/2,z-d/2,y+h),at(x+w/2,z-d/2,y+h),at(x+w/2,z+d/2,y+h),at(x-w/2,z+d/2,y+h)];
        m.quad(...p,col);
        for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];m.quad(a,b,[b[0],b[1]-h,b[2]],[a[0],a[1]-h,a[2]],col);}
      };
      if(!far){
        for(const s of [-1,1]){
          slab(-2,30*s,26,.48,0,.33,'#f4ebda');
          slab(-2,26*s,16,2.2,.01,.04,'#78a158');
        }
        slab(-17,0,.48,60,0,.38,'#f4ebda');
        slab(13,0,.48,60,0,.38,'#f4ebda');
        // Alternate the hairpins. Put the start line on the long return straight.
        const turn=(x,z,sign)=>{
          const point=(i,r,y)=>at(x+sign*r*Math.sin(i*Math.PI/10),z+r*Math.cos(i*Math.PI/10),y);
          for(let i=0;i<10;i++){
            m.tri(at(x,z,.06),point(i,1.8,.06),point(i+1,1.8,.06),'#83aa60');
            m.quad(point(i,1.8,.06),point(i,2.35,.06),point(i+1,2.35,.06),point(i+1,1.8,.06),i%2?'#fff3cf':'#cd493b');
          }
        };
        for(let i=-2;i<=2;i++){
          const z=i*10,sign=i%2?-1:1;
          slab(-2,z,sign>0?17:15,3.6,.01,.045,'#83aa60');
          const half=sign>0?8.5:7.5;
          turn(-2-half,z,-1);turn(-2+half,z,1);
          for(const side of [-1,1])slab(-2,z+side*2.06,half*2,.51,.01,.045,'#e5e8cf');
          const outside=sign>0?-17:10,end=-2-sign*half;
          slab((outside+end)/2,z,Math.abs(outside-end),3.6,.06,.035,'#83aa60');
        }
        slab(10,0,.55,45,0,.18,'#e3d5bc');
        for(let i=0;i<8;i++)slab(10.6+i*.54,i%2*.54,.54,.54,0,.065,'#f4ede3');
      }
    }
    if(!far&&b.id===16156597){
      // Follow the slope from the pavement to the pool doors.
      const path=(i,j)=>{
        const x=4925.5+i*3,z=-3058.7-i*.06+j;
        return [x,height(x,z)+.14,z];
      };
      for(let i=0;i<10;i++)for(const [l,r,col] of [
        [-4,-3.6,'#e1d4b6'],[-3.6,3.6,i%2?'#c8ad8c':'#ba9f82'],[3.6,4,'#e1d4b6']])
        m.quad(path(i,l),path(i,r),path(i+1,r),path(i+1,l),col);
      for(const side of [-1,1]){
        for(let i=0;i<=9;i++){
          const x=4925.5+i*3,z=-3058.7-i*.06+side*4.25,y=height(x,z);
          m.quad([x-.07,y-.4,z],[x+.07,y-.4,z],[x+.07,y+1.02,z],[x-.07,y+1.02,z],'#426969');
          const a=path(i,side*4.25),b=path(i+1,side*4.25);
          m.quad([x,a[1]+.8,z],[x,a[1]+.9,z],[b[0],b[1]+.9,b[2]],[b[0],b[1]+.8,b[2]],'#557c7e');
        }
      }
      for(const [a,c,d] of sites.courts){
        const x=(a[0]+d[0])/2,z=(a[1]+d[1])/2;
        const axis=Math.atan2(c[1]-a[1],c[0]-a[0]);
        const at=(u,v,y)=>[x+u*Math.cos(axis)-v*Math.sin(axis),12.55+y,z+u*Math.sin(axis)+v*Math.cos(axis)];
        // White lines stay legible close up even on the low-resolution ground atlas.
        const line=(u,v,w,d)=>m.quad(at(u,v,.095),at(u+w,v,.095),at(u+w,v+d,.095),at(u,v+d,.095),'#faf5de');
        for(const v of [-5.5,-4.1,4.1,5.5])line(-12,v,24,.115);
        for(const u of [-12,12])line(u,-5.5,.115,11.1);
        for(const u of [-6.4,6.4])line(u,-4.1,.115,8.2);
        line(-6.4,0,12.8,.115);
        for(const v of [-6,6])m.quad(at(0,v-.06,-.2),at(0,v+.06,-.2),at(0,v+.06,1.15),at(0,v-.06,1.15),'#305045');
        for(let i=1;i<=6;i++)m.quad(at(0,-6,i*.16),at(0,6,i*.16),at(0,6,i*.16+.064),at(0,-6,i*.16+.064),i===6?'#f6eede':'#244442');
      }
    }
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
