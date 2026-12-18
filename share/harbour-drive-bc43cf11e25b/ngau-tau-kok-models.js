// Local shells use the same room mask and sign atlas as the neighbouring districts.
window.HKNgauTauKokModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry,sites=HKNgauTauKokSites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    upper:['#ede5cd','#e59a52'],lower:['#dce4dc','#429595'],lok:['#e8d8c7','#b36650'],
    garden:['#e9dbbd','#478678'],court:['#dfdfcf','#76979a'],jade:['#eedcc5','#588d7c'],
    school:['#e6dbc8','#b0684c'],civic:['#e6d9cc','#9a5143'],retail:['#e5dcc4','#31777b'],
    station:['#dedfd5','#ac2835'],office:['#b5c9c8','#557881'],garage:['#ded8c5','#679ca6']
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
    const w=Math.min(f.w-.8,k==='station'?19:12),glass=Math.min(3.35,h*.65);
    HKEastFacades.doors(m,f,y,w,glass,accent,k==='mall'||k==='station'?1.28:1.03);
    const bar=Math.min(1.75,h-glass-.1);
    panel(m,f,0,y+glass,w,bar,.32,accent);
    if(signs)badge(f,signs,y+glass+bar*.5,.36,Math.min(w-.42,bar*5.7),bar*.94,[...text,accent]);
  }
  // Lok Wah South car park. Mesh the holes so they remain open from both ends.
  function roof(m,top){
    const at=(x,y,z)=>[x,top+y,-2707+z];
    const slab=(x,y,z,w,h,d,c)=>{
      const a=at(x,y+h,z),b=at(x+w,y+h,z),e=at(x+w,y+h,z+d),f=at(x,y+h,z+d);
      m.quad(a,b,e,f,c);
      for(const [i,j] of [[a,b],[b,e],[e,f],[f,a]])m.quad(i,j,[j[0],top+y,j[2]],[i[0],top+y,i[2]],c);
    };
    slab(5204,0,-3,38,.05,6,'#bca89b');
    for(let i=0;i<7;i++){
      const x=5213+3.55*i;
      const pt=(j,d,outer)=>{
        const a=Math.PI*j/12,u=Math.cos(a),v=Math.sin(a);
        const r=outer?1.78/Math.max(Math.abs(u),Math.abs(v)):1.44;
        return at(x+d,1.83+r*v,r*u);
      };
      for(let j=0;j<24;j++){
        for(const d of [-.135,.135])m.quad(pt(j,d),pt(j+1,d),pt(j+1,d,true),pt(j,d,true),'#76bfdd');
        for(const side of [true,false])m.quad(pt(j,-.135,side),pt(j+1,-.135,side),pt(j+1,.135,side),pt(j,.135,side),side?'#96d7ea':'#438da9');
      }
    }
    for(const z of [-1.78,1.56])slab(5212.85,3.61,z,21.6,.18,.22,'#528daf');
    // Timber blades, inner steel beams and staggered strips of paving.
    for(let i=0;i<36;i++){
      const x=5212.9+i*.61;
      slab(x,3.79,-1.97,.22,.16,3.94,'#a25f40');
      if(i%2===0)slab(x,3.95,-1.97,.22,.04,3.94,'#c88355');
    }
    for(let i=0;i<19;i++){
      const x=5204+i*2;
      slab(x,.05,-3,1.98,.014,.72,'#b96854');
      slab(x,.05,2.28,1.98,.014,.72,'#b96854');
      for(const z of [-1.8,1.8])slab(x,.05,z-.07,1.98,.016,.14,'#e7cfad');
    }
  }
  function draw(b,g,signs,height,far){
    const k=kinds.get(b.id),[wall,accent]=palette[k];
    const home=['upper','lower','lok','garden','jade','court'].includes(k),top=b.top;
    const mall=k==='retail'||k==='civic'||k==='station';
    const m=shell(b.n,g,far?false:'rooms'),base=b.basePD,h=top-base;
    const rings=[b.p,...b.holes||[]].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),v=rings.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))
      m.tri(...tri.map(i=>[v[i].x,top,v[i].y]),k==='station'?'#9eadae':'#bab9aa');
    const outer=faces(b.p),front=outer[sites.fronts[b.id]];
    for(const f of [...outer,...(b.holes||[]).flatMap(faces)]){
      const w=f.w,a=f.at(-w/2,base,0),c=f.at(w/2,base,0);
      if(!b.base)for(const p of [a,c])p[1]=Math.min(base,height(p[0],p[2])-1.2);
      m.quad(a,c,f.at(w/2,top,0),f.at(-w/2,top,0),wall);
      if(w<1.65||h<1.8)continue;
      const floors=Math.max(1,Math.round(h/(home?2.9:3.65)));
      const cols=Math.max(1,Math.round(w/2.65)),phase=(b.id%11)/16;
      if(home){
        HKEastFacades.housing(m,f,k,b.id,base,top,wall,accent,far);
        continue;
      }
      if(k==='office'){
        const neo=b.id===17127140,trim=neo?'#bf9264':'#d0dbd3';
        panel(m,f,0,base,w,h,.065,neo?'#28516b':'#37686e',far?null:[phase,0,phase+cols/16,floors/16]);
        panel(m,f,0,top-1.45,w,1.22,.14,trim);
        if(far)continue;
        for(let j=1;j<cols;j++)panel(m,f,(j/cols-.5)*w,base,.22,h,.16,j%4?wall:trim);
        for(let j=1;j<floors;j++)panel(m,f,0,base+h*j/floors,w,.18,.12,'#809ca5');
        if(f===front&&w>7&&signs)badge(f,signs,top-5,.29,Math.min(w*.9,16),3,neo?['綠景','NEO','#273b51']:['宏利廣場','MANULIFE PLACE','#20765b']);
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
      if(k==='station'&&w>10){
        panel(m,f,0,top-1.22,w,.8,.24,'#196e63');
        panel(m,f,0,top-.45,w,.14,.25,'#f0d5b9');
      }
      const market=b.id===16232596&&f===outer[38];
      const arcade=b.id===15256778&&f===outer[7];
      if(market||arcade){
        const {fin,lip,lamp}=HKEastFacades;
        lip(m,f,0,y+4.49,w,.4,.1,1.55,accent);
        panel(m,f,0,y+4.54,w,.09,1.58,'#ffdf9d',lamp);
        for(const s of [-1,1]){
          fin(m,f,s*(w/2-.45),y,.52,4.56,0,1.42,wall);
          if(w>16){
            const span=w/2-6.7;
            for(let i=0;i<6;i++)panel(m,f,s*(6.12+span/2),y+.22+i*.62,span,.49,.36,
              ['#4c7967','#965b3c','#c69a55'][(i+(s===1?0:1))%3]);
          }
        }
        if(market){
          for(let j=0;j<6;j++)panel(m,f,0,y+8+j*.34,w-.74,.2,.24,j===5?accent:'#d2b994');
          panel(m,f,0,y+5,w*.9,2.82,.26,'#853f32');
        }
        if(signs)badge(f,signs,y+6.36,.34,Math.min(15,w-.8),2.45,market?
          ['牛頭角市政大廈','NGAU TAU KOK MUNICIPAL SERVICES BUILDING',accent]:
          ['牛頭角上邨商場','UPPER NGAU TAU KOK',accent]);
      }
      if((market||arcade||f===front||(b.id===17088583&&f===outer[16]))&&w>6&&top-y>3.15){
        const label=k==='station'?['牛頭角站','NGAU TAU KOK']: [b.n,b.en||'UPPER NGAU TAU KOK'];
        entrance(m,f,y,top-y,k,accent,arcade||market?null:signs,label);
      }
    }
    if(!far&&b.id===17088583){
      // The two open stairs flank the station forecourt. Leave the ramps clear.
      for(const [x,z] of [[5041.7,-2181.9],[5059.78,-2187.93]]){
        const at=(u,h,v)=>[x+.934*u+.357*v,6.54+h,z-.357*u+.934*v];
        m.quad(at(-3,3,-1.8),at(3,3,-1.8),at(3,3,1.8),at(-3,3,1.8),'#769d9d');
        for(const side of [-1,1]){
          const d=side*1.74;
          m.quad(at(-3,2.8,d),at(3,2.8,d),at(3,3,d),at(-3,3,d),'#25645c');
          for(const u of [-2.5,0,2.5])m.quad(at(u,-.1,d),at(u+.14,-.1,d),at(u+.14,3,d),at(u,3,d),'#72817e');
          m.quad(at(3*side,2.8,-1.8),at(3*side,2.8,1.8),at(3*side,3,1.8),at(3*side,3,-1.8),'#afc2b5');
        }
      }
    }
    if(!far&&k==='garage')roof(m,top);
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
