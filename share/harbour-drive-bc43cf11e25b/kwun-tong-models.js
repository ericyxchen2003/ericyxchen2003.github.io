// Local shells use the same room mask and sign atlas as the neighbouring districts.
window.HKKwunTongModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry,sites=HKKwunTongSites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    tsui:['#e7dac7','#c56d50'],laguna:['#efe7ce','#478477'],grand:['#ddd2be','#926b49'],
    civic:['#e2d6bd','#994a3c'],pool:['#d3e4e3','#277686'],pier:['#ede9cf','#307592'],
    ym:['#dcc098','#a56436'],apm:['#cbd4d6','#c62767'],mill:['#bcd0d1','#43626d'],
    plaza:['#e8dcbc','#963e44'],station:['#dddcd1','#bb3730'],office:['#afc3c4','#476875'],
    factory:['#d6d0c2','#607975']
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

  function atrium(m,far){
    const pt=(i,h,r)=>[5745+r*Math.cos(i*Math.PI/12),h,-1801+r*Math.sin(i*Math.PI/12)];
    for(let i=0;i<24;i++){
      const band=(y,h,r,col)=>m.quad(pt(i,y,r),pt(i+1,y,r),pt(i+1,y+h,r),pt(i,y+h,r),col);
      band(12,57,12,i%3?'#407987':'#56929d');
      m.tri([5745,69,-1801],pt(i,69,12),pt(i+1,69,12),'#aecace');
      if(far)continue;
      for(let j=16;j<70;j+=4)band(j,.38,12.15,'#d7d9d2');
      band(67,2,12.18,'#e3e1dc');
      m.quad(pt(i,12,12.09),pt(i+.055,12,12.09),pt(i+.055,69,12.09),pt(i,69,12.09),'#afc7ce');
    }
  }
  // Open truss inspired by the former cargo handling basin.
  function tower(m,height,far){
    const y=height(4950,-1665);
    const pt=(u,h,v)=>[4950+.64*u-.77*v,y+h,-1665+.77*u+.64*v];
    const pave=(u,v)=>{
      const a=pt(u,0,v);
      a[1]=height(a[0],a[2])+.12;
      return a;
    };
    m.quad(pt(-2.75,18.31,-2.25),pt(2.75,18.31,-2.25),pt(2.75,18.31,2.25),pt(-2.75,18.31,2.25),'#b0b8af');
    if(!far){
      for(let i=-18;i<18;i++)for(let j=-2;j<3;j++){
        const a=i*1.5,b=j*2.15;
        m.quad(pave(a,b),pave(a+1.5,b),pave(a+1.5,b+2.15),pave(a,b+2.15),i%4?'#c29e81':'#8d7b69');
      }
      for(let i=-6;i<=6;i++){
        const u=i*4;
        m.quad(pt(u,-1,5.8),pt(u+.11,-1,5.8),pt(u+.11,1.1,5.8),pt(u,1.1,5.8),'#405861');
      }
      for(const h of [.58,1])m.quad(pt(-24,h,5.8),pt(24,h,5.8),pt(24,h+.1,5.8),pt(-24,h+.1,5.8),'#415666');
    }
    for(const s of [-1,1]){
      const f={at:(u,h,d)=>pt(u,h,s*(2+d))};
      for(const t of [-1,1]){
        panel(m,f,2*t,-1,.48,19,0,'#4c575b');
        if(!far)panel(m,f,2*t,0,.09,16,.07,'#f6ba5d');
        panel(m,f,2*t,16,.45,2.3,.15,'#c58c38');
        const p=(u,h)=>pt(t*2,h,u);
        m.quad(p(-2,-1),p(-1.55,-1),p(-1.55,18),p(-2,18),'#617276');
        for(let j=0;j<4;j++)m.quad(p(-2,j*4),p(-2,j*4+.33),p(2,j*4+4),p(2,j*4+3.67),'#91b5c1');
      }
      for(let j=0;j<4;j++){
        const a=j%2?2:-2;
        m.quad(f.at(a,j*4,0),f.at(-a,j*4+4,0),f.at(-a,j*4+4.34,0),f.at(a,j*4+.34,0),'#91b5c1');
        panel(m,f,0,j*4,4,.2,.05,'#637172');
      }
      const u=s*2.5;
      m.quad(pt(u,16,-2.1),pt(u,16,2.1),pt(u,18,2.1),pt(u,18,-2.1),'#5f94a8');
      panel(m,f,0,16,5,2,.1,'#53899c');
      panel(m,f,0,18,5.5,.3,.1,'#eeb452');
      panel(m,f,0,16.65,5,.24,.2,'#d4f6f3',[0,0,1,1]);
    }
  }
  function draw(b,g,signs,height,far){
    const k=kinds.get(b.id),[wall,accent]=palette[k];
    // HKMetro spans all the clipped concourse footprints with a through platform.
    const home=['tsui','laguna','grand'].includes(k),top=k==='station'?20.6:b.top;
    const mall=['apm','ym','mill','plaza','station'].includes(k);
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
      const phase=(b.id%11)/16;
      if(home){
        HKEastFacades.housing(m,f,k,b.id,base,top,wall,accent,far);
        continue;
      }
      const towerWall=k==='office'||(k==='mill'||k==='apm')&&base>50;
      const glass=towerWall?(k==='mill'?'#355764':'#316279'):k==='pier'?'#274559':mall?'#3d6069':'#57717a';
      const trim=k==='factory'&&b.id%2?'#9a5844':accent;
      const [x,,z]=f.at(0,0,.45),y=Math.max(base,height(x,z)-.18);
      const bays=Math.ceil(w/(mall?4.2:3.6));
      panel(m,f,0,base,w*.986,h-.45,.06,glass,far?null:[phase,0,phase+bays/16,floors/16]);
      panel(m,f,0,top-.65,w,.61,.1,trim);
      if(far)continue;
      const fascia=k==='pier'?1.5:towerWall?.24:mall?.82:1.48;
      for(let i=1;i<floors;i++){
        const level=base+h*i/floors;
        panel(m,f,0,level-fascia/2,w,fascia,.12,towerWall?'#7897a1':wall);
        if(!towerWall)panel(m,f,0,level-fascia/2,w,.22,.14,i%4?wall:trim);
      }
      for(let i=1;i<bays;i++)panel(m,f,(i/bays-.5)*w,base,towerWall?.16:mall?.49:.29,h,.18,k==='ym'?'#d4ad73':wall);
      if(k==='pier'){
        awning(m,f,top-.06,w,1.15,accent);
        if(w>15&&signs)badge(f,signs,top-1.63,.26,13,2.1,['觀塘渡輪碼頭','KWUN TONG FERRY PIER',accent]);
        continue;
      }
      if(towerWall)continue;
      const main=b.id===18230239&&(f===outer[4]||f===outer[5]||f===outer[7]);
      const bazaar=b.id===18312000&&(f===outer[75]||f===outer[105]);
      if(bazaar&&w>40){
        // Bronze vertical screen, staggered planting and a curved upper gallery.
        const {bow,fin,lip}=HKEastFacades;
        const sill=y+13.7,span=w*.87;
        if(top-sill>7){
          bow(m,f,sill,span,top-sill-.63,.39,1.95,'#cfa977');
          for(let j=0;j<3;j++){
            const u=(j-1)*w*.312;
            for(let i=0;i<10;i++){
              const x=u+(i-4.5)*1.25,d=.52+2.18*(1-(2*x/span)**2);
              const h=2.9+.84*Math.cos(i*.8+j*2);
              fin(m,f,x,sill,1.27,h,d,d+.44,['#638746','#436447','#86a752','#557947'][(i+j)%4],'#454d33');
              if(i%2)fin(m,f,x,sill+h,.28,top-sill-h-.6,d-.3,d+.17,'#cb995f');
            }
          }
          lip(m,f,0,sill-.2,span,.37,.19,3.32,'#c39765');
        }
        const paving=(u,d)=>{
          const v=f.at(u,0,d);
          v[1]=height(v[0],v[2])+.095;
          return v;
        };
        for(let u=-24;u<24;u+=2)for(let d=0;d<14;d+=2)
          m.quad(paving(u,d),paving(u+2,d),paving(u+2,d+2),paving(u,d+2),d===8||u%12===0?'#a58d7b':'#dccab1');
        for(let u=-20;u<=20;u+=5){
          panel(m,f,u,y-.45,.38,5.05,3.4,'#ae8a62');
          panel(m,f,u,y+3.8,.42,.43,3.45,'#fff3cc');
        }
        awning(m,f,y+4.53,41,3.66,'#5f483d');
      }
      if(main&&f===outer[4]){
        // Integrated static media wall. One atlas slot replaces the old pink tile.
        const {fin,lip,lamp}=HKEastFacades;
        panel(m,f,0,y+17,36,24,.43,'#252e40');
        for(const s of [-1,1]){
          fin(m,f,17.7*s,y+17,.62,24,.15,.71,'#c8d6da');
          for(let j=0;j<4;j++)fin(m,f,s*(19.7+j*1.67),y+16,.45,26,.18,.69,j%2?'#ced8d8':accent);
        }
        lip(m,f,0,y+16.6,37,.58,.2,1.1,'#b2c6cd');
        panel(m,f,0,y+17.2,34,.27,.51,'#ff70b9',lamp);
        if(signs){
          const art=HKCoastModels.geometry.artwork('kt-apm-ribbon',(c,W,H)=>{
            const fade=c.createLinearGradient(0,0,W,H);
            fade.addColorStop(0,'#17153f');fade.addColorStop(.63,'#7e185b');fade.addColorStop(1,'#f44379');
            c.fillStyle=fade;c.fillRect(0,0,W,H);
            for(let i=0;i<14;i++){
              c.strokeStyle=i%4?'#ed749a':'#ffd39a';c.lineWidth=i%4?.85:2.6;
              c.beginPath();c.moveTo(0,23+i*6);c.bezierCurveTo(118,180,144,14-i*5,273,127-i*3);c.stroke();
            }
            c.fillStyle='#fff7eb';c.font='bold 94px Arial';c.textAlign='right';c.fillText('apm',W-31,83);
          });
          signs.quad(art,[f.at(-17,y+27,.53),f.at(17,y+27,.53),f.at(17,y+39.5,.53),f.at(-17,y+39.5,.53)]);
          badge(f,signs,y+22.3,.54,32,6.8,['創紀之城五期','MILLENNIUM CITY 5','#263247']);
        }
      }
      if(main||bazaar||k==='mill'&&w>23){
        const d=Math.min(w*.66,main?22:18);
        for(let j=1;j<4;j++)awning(m,f,y+j*4.4,w,.65+j*.17,wall);
        if(signs&&(!main||f===outer[7]))badge(f,signs,y+10.9,1.37,d,d*.226,main?['apm','MILLENNIUM CITY 5',accent]:
          bazaar?['YM²  裕民坊','YUE MAN SQUARE','#855534']:['The Millennity','THE ANGLE',accent]);
      }
      if((main||bazaar||f===front)&&w>6&&top-y>3.7){
        const label=k==='station'?['觀塘站','KWUN TONG']: [b.n||b.en,b.en||'KWUN TONG'];
        entrance(m,f,y,top-y,k,accent,main||bazaar?null:signs,label);
      }
    }
    if(b.id===18230239)atrium(m,far);
    if(b.id===18065693)tower(m,height,far);
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
