// Local shells use the same room mask and sign atlas as the neighbouring districts.
window.HKSauMauPingModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry,sites=HKSauMauPingSites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    sau:['#eadbc4','#b7604e'],south:['#f1e4d8','#95a563'],hiu:['#e6cfc2','#b46761'],
    yan:['#e8e2bf','#5e977e'],po:['#eedfd2','#b36b52'],tat:['#e7ebdf','#67998c'],tai:['#f7e9cd','#d69b3e'],
    police:['#d2d6cd','#365676'],hospital:['#e2e9de','#327e7b'],school:['#eadac0','#977354'],
    gym:['#dfe5d4','#368392'],mall:['#ede0c6','#963c37'],podium:['#dcd7bd','#688847'],hall:['#e8dacc','#966033']
  };
  const retail={
    19101388:['秀茂坪商場','SAU MAU PING','#b54432'],
    19102464:['安達商場南翼','ON TAT SOUTH','#518b69'],19269621:['安達商場北翼','ON TAT NORTH','#b67835'],
    19234557:['安泰商場','ON TAI','#668631'],19326489:['寶達商場','PO TAT','#914763'],
    19051888:['曉麗商場','HIU LAI','#337980']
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
    const w=Math.min(f.w-.8,k==='mall'?16:12),glass=Math.min(3.35,h*.65);
    HKEastFacades.doors(m,f,y,w,glass,accent,k==='mall'||k==='station'?1.28:1.03);
    const bar=Math.min(1.75,h-glass-.1);
    panel(m,f,0,y+glass,w,bar,.32,accent);
    if(signs)badge(f,signs,y+glass+bar*.5,.36,Math.min(w-.42,bar*5.7),bar*.94,[...text,accent]);
  }

  function draw(b,g,signs,height,far){
    const k=kinds.get(b.id),shop=retail[b.id],wall=palette[k][0],accent=shop?.[2]||palette[k][1];
    const home=['sau','south','hiu','yan','po','tat','tai'].includes(k),top=b.top;
    const mall=!!shop;
    const m=shell(b.n,g,far?false:'rooms'),base=b.basePD,h=top-base;
    const rings=[b.p,...b.holes||[]].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),v=rings.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))
      m.tri(...tri.map(i=>[v[i].x,top,v[i].y]),'#bab9aa');
    const outer=faces(b.p),front=outer[sites.fronts[b.id]];
    for(const f of [...outer,...(b.holes||[]).flatMap(faces)]){
      const w=f.w,a=f.at(-w/2,base,0),c=f.at(w/2,base,0);
      if(!b.base)for(const p of [a,c])p[1]=Math.min(base,height(p[0],p[2])-1.2);
      m.quad(a,c,f.at(w/2,top,0),f.at(-w/2,top,0),wall);
      // The podium spans different street levels. Continue its ventilation
      // grilles down the exposed retaining wall, clipping to the hillside.
      if(!far&&mall&&w>2&&!b.base){
        const bottom=Math.min(a[1],c[1]);
        if(base-bottom>2.5){
          panel(m,f,0,bottom,w*.98,base-bottom,.04,'#bcb4a1');
          for(let y=base-2.9;y>bottom;y-=3.6){
            panel(m,f,0,y,w*.91,1.68,.07,'#56696a');
            for(let t=1;t<4;t++)panel(m,f,0,y+t*.4,w*.93,.14,.105,'#b8b6a5');
          }
          const count=Math.ceil(w/5.2);
          for(let i=0;i<count;i++)panel(m,f,(i+.5-count/2)*w/count,bottom,.45,base-bottom,.14,wall);
          panel(m,f,0,base-.45,w,.46,.18,accent);
        }
      }
      if(w<1.65||h<1.8)continue;
      const floors=Math.max(1,Math.round(h/(home?2.9:3.65)));
      const phase=(b.id%11)/16;
      if(home){
        HKEastFacades.housing(m,f,k,b.id,base,top,wall,accent,far);
        continue;
      }
      const clinic=k==='hospital',gym=k==='gym';
      const bays=Math.max(1,Math.round(w/(mall?4.7:3.5)));
      const [x,,z]=f.at(0,0,.55),y=Math.max(base,height(x,z)-.16);
      panel(m,f,0,base,w*.97,h-.6,.06,clinic?'#558080':mall?'#3a5a62':'#5a7076',
        far?null:[phase,0,phase+bays/16,floors/16]);
      panel(m,f,0,top-.64,w,.62,.12,accent);
      if(far)continue;
      for(let i=1;i<floors;i++){
        const level=base+h*i/floors;
        panel(m,f,0,level-.63,w,1.26,.115,wall);
        panel(m,f,0,level-.6,w,.2,.14,clinic&&i%4?'#bdcfcb':accent);
      }
      for(let i=1;i<bays;i++)panel(m,f,(i/bays-.5)*w,base,mall?.46:.28,h,.16,wall);
      if(gym&&w>7){
        for(let i=-3;i<=3;i++)panel(m,f,0,top-3+i*.28,w,.16,.23,'#b5c8c8');
        awning(m,f,top-.08,w,.85,accent);
      }
      if(clinic&&w>16&&h>16&&(f===front||b.id===19119657&&f===outer[2])){
        panel(m,f,-w*.32,base,5.6,h,.19,wall);
        panel(m,f,-w*.32,top-6.5,1.32,4.1,.23,'#b93932');
        panel(m,f,-w*.32,top-5.11,4.1,1.32,.23,'#b93932');
      }
      if(mall&&w>8){
        const second=b.id===19234557?'#edc540':b.id===19101388?'#f49b42':'#d3c18b';
        awning(m,f,top-.76,w,.85,accent);
        if(h>8)panel(m,f,0,top-3.3,w,1.9,.21,second);
        if(w>16)for(const side of [-1,1])for(let i=0;i<3;i++)
          panel(m,f,side*(w/2-.45-i*.56),base,.4,h-.8,.31,i===1?second:accent);
      }
      if(b.id===19101388&&f===outer[14]&&top-y>8){
        // Horizontal brow follows the blue-green curved gallery on the upper road.
        const {bow,fin,lip}=HKEastFacades;
        const span=w*.73;
        bow(m,f,y+4.02,span,top-y-4.39,.32,1.52,'#eee4cc');
        for(const side of [-1,1]){
          for(let i=0;i<7;i++)fin(m,f,side*(span*.5+.76+i*.95),y+.16,.51,top-y-.73,
            .16,.44+.13*Math.sin(i*.81),i%3?'#da9057':'#804c42');
        }
        lip(m,f,0,y+3.54,span,.44,.16,1.98,'#ffe2bc');
        if(signs)badge(f,signs,top-3,2.06,18,3.1,shop);
      }
      // Anderson Road podiums rise several storeys above the lower road.
      // Carry the ribbed fins down to the visible retaining wall and mark the
      // two street levels separately from the upper shopping entrances.
      if((b.id===19102464||b.id===19269621||b.id===19234557)&&w>8){
        const {fin,lip,pane,lamp}=HKEastFacades;
        const foot=Math.min(base,Math.max(a[1],c[1])+.66);
        const n=Math.ceil(w/3.7);
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*w/n;
          fin(m,f,u,foot,.37,top-foot,.23,.57,i%3?'#e7dfc3':accent,'#6a735b');
          pane(m,f,u-.04,foot+.1,.08,top-foot-.14,.58,'#c4b293');
        }
        lip(m,f,0,top-.86,w,.43,.18,.66,accent);
        if(base-foot>6){
          lip(m,f,0,foot+3.78,w,.33,.16,.84,accent);
          pane(m,f,0,foot+3.75,w*.93,.062,.86,'#ffe4a9',lamp);
          if(w>16&&signs&&base-foot>9)badge(f,signs,foot+5.73,.65,Math.min(16,w*.8),2.41,shop);
        }
      }
      const lowerEntry=b.id===19101388&&(f===outer[48]||f===outer[0]);
      if(lowerEntry){
        const sill=height(x,z)-.25;
        // Stepped paving follows the lower forecourt, clear of Sau Ming Road.
        const tile=(u,d)=>{
          const q=f.at(u,0,d);
          q[1]=height(q[0],q[2])+.085;
          return q;
        };
        for(let i=-6;i<6;i++)for(let j=0;j<5;j++)
          m.quad(tile(i,j),tile(i+1,j),tile(i+1,j+1),tile(i,j+1),
            Math.abs(i+.5)>5||j===4?'#9c7660':(i+j)%2?'#dac5a9':'#cbb49a');
        entrance(m,f,sill,top-sill,k,accent,top-sill>13?null:signs,shop.slice(0,2));
        if(signs&&top-sill>13)badge(f,signs,top-4.5,.42,Math.min(w*.95,20),3.4,shop);
      }else if((f===front||mall&&w>23)&&w>6&&top-y>3.75){
        const label=shop?shop.slice(0,2):[b.n||b.en||'秀茂坪',b.en||'SAU MAU PING'];
        entrance(m,f,y,top-y,k,accent,mall&&top-y>12?null:signs,label);
        if(mall&&top-y>12&&signs&&!(b.id===19101388&&f===outer[14]))badge(f,signs,top-4.5,.42,Math.min(w*.66,20),3.4,shop);
      }
    }
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
