// Local shells use the same room mask and sign atlas as the neighbouring districts.
window.HKLamTinModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry,sites=HKLamTinSites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    sceneway:['#efdacc','#ac7867'],kai:['#f3e3c9','#c1784c'],lam:['#ece4dd','#738998'],
    tak:['#e7e7db','#657fa3'],ping:['#e8e2d6','#8b6381'],kwong:['#ffe9ca','#b8714f'],
    hing:['#eae6cc','#548879'],court:['#e5ded2','#8d9880'],school:['#eadac0','#977354'],
    clinic:['#e2e9de','#327e7b'],fire:['#dedcd2','#b43a32'],gym:['#dfe5d4','#368392'],
    mall:['#ede0c6','#963c37'],civic:['#e3e6e0','#367997']
  };
  const kaiTin=['啟田商場','KAI TIN','#b65937'];
  const retail={
    20242873:['滙景廣場','SCENEWAY PLAZA','#265375'],20069959:['德田廣場','TAK TIN PLAZA','#475985'],
    20073518:['平田商場','PING TIN','#954666'],20078138:['興田商場','HING TIN','#498167'],
    20212502:['廣田商場','KWONG TIN','#a05734'],20225281:kaiTin,20261612:kaiTin,20143481:kaiTin
  };
  // The station forecourt is cut out of the survey solid for traffic.
  // Bridge the opening above the taxi lane, keeping the road itself clear.
  function interchange(m,signs){
    const slab=(x1,x2,z1,z2,y,col)=>m.quad([x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2],col);
    slab(6501,6533,-1268,-1220,48.6,'#8e918a');
    slab(6501,6533,-1220,-1268,49.33,'#aea899');
    for(const [x,z,d] of [[6517,-1268,-1],[6517,-1220,1]]){
      const face={at:(u,y,v)=>[x+d*u,y,z+d*v]};
      panel(m,face,0,47.1,32,2.23,0,'#204563');
      panel(m,face,0,47.2,32,.14,.04,'#e2b057');
      if(signs)badge(face,signs,48.33,.07,10,1.8,['藍田站  ·  的士','LAM TIN STATION   /   TAXI','#204563']);
    }
    for(const x of [6501,6533])m.quad([x,48.6,-1268],[x,49.33,-1268],[x,49.33,-1220],[x,48.6,-1220],'#a39e90');
    for(let z=-1266;z<-1221;z+=6){
      const f={at:(u,y,d)=>[6517+u,y,z+d]};
      HKEastFacades.lip(m,f,0,48.17,32,.4,0,.42,'#626e70');
      panel(m,f,0,48.17,32,.4,0,'#626e70');
      for(const x of [6506,6515,6525,6530]){
        m.quad([x-.16,48.5,z+.65],[x+.16,48.5,z+.65],[x+.16,48.5,z+5.4],[x-.16,48.5,z+5.4],
          '#fff2cc',HKEastFacades.lamp);
      }
    }
  }
  function panel(m,f,x,y,w,h,d,col,uv){
    m.quad(f.at(x-w/2,y,d),f.at(x+w/2,y,d),f.at(x+w/2,y+h,d),f.at(x-w/2,y+h,d),col,uv);
  }
  function awning(m,f,y,w,d,col){
    m.quad(f.at(-w/2,y,0),f.at(w/2,y,0),f.at(w/2,y,d),f.at(-w/2,y,d),col);
    panel(m,f,0,y-.22,w,.26,d,col);
    panel(m,f,0,y-.24,w,.07,d+.02,'#ffe7ab');
    for(const s of [-1,1])m.quad(f.at(s*w/2,y-.22,0),f.at(s*w/2,y,0),f.at(s*w/2,y,d),f.at(s*w/2,y-.22,d),col);
  }
  function entrance(m,f,y,h,k,accent,signs,text,compact){
    const w=Math.min(f.w-.8,k==='mall'?16:12),glass=Math.min(3.35,h*.65);
    // Low bays face the sloping taxi access road. Keep the hood flush.
    HKEastFacades.doors(m,f,y,w,glass,accent,compact ? .39 : (k==='mall'||k==='station' ? 1.28 : 1.03));
    const bar=Math.min(1.75,h-glass-.1);
    panel(m,f,0,y+glass,w,bar,.32,accent);
    if(signs)badge(f,signs,y+glass+bar*.5,.36,Math.min(w-.42,bar*5.7),bar*.94,[...text,accent]);
  }

  function draw(b,g,signs,height,far){
    const k=kinds.get(b.id),shop=retail[b.id],wall=palette[k][0],accent=shop?.[2]||palette[k][1];
    const home=['sceneway','kai','lam','tak','ping','kwong','hing','court'].includes(k),top=b.top;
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
      const clinic=k==='clinic',gym=k==='gym';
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
      if(clinic&&w>16&&h>16&&f===front){
        panel(m,f,-w*.32,base,5.6,h,.19,wall);
        panel(m,f,-w*.32,top-6.5,1.32,4.1,.23,'#b93932');
        panel(m,f,-w*.32,top-5.11,4.1,1.32,.23,'#b93932');
      }
      if(mall&&w>8){
        const second=b.id===20242873?'#83babb':shop===kaiTin?'#f4b254':'#d3c18b';
        awning(m,f,top-.76,w,.85,accent);
        if(h>8)panel(m,f,0,top-3.3,w,1.9,.21,second);
        if(w>16)for(const side of [-1,1])for(let i=0;i<3;i++)
          panel(m,f,side*(w/2-.45-i*.56),base,.4,h-.8,.31,i===1?second:accent);
      }
      if(k==='fire'&&w>12&&top-y>5&&f===front){
        const count=Math.min(6,Math.floor(w/4.5));
        for(let j=0;j<count;j++){
          const u=(j+.5-count/2)*4.5;
          panel(m,f,u,y,4.4,4.85,.28,accent);
          panel(m,f,u,y,3.97,4.52,.32,'#a1aaa9');
          panel(m,f,u,y+2.84,3.94,.56,.36,'#394952');
        }
        continue;
      }
      if((b.id===20001609||b.id===20268233)&&w>9){
        const library=b.id===20001609;
        awning(m,f,top-.35,w,1.15,'#d2d7d3');
        for(let i=0;i<5;i++)panel(m,f,0,top-2.8+i*.38,w,.21,.29,library?'#5199a8':'#aaced2');
        for(let i=0;i<5;i++)panel(m,f,w*.38-i*.65,base,.46,h-.5,.42,i%2?'#96d7de':accent);
        if(signs&&library&&f===front)badge(f,signs,top-4.8,.5,13,2.5,['藍田公共圖書館','LAM TIN PUBLIC LIBRARY',accent]);
        if(!library&&(f===outer[0]||f===outer[1])){
          const {fin,lip}=HKEastFacades;
          const bottom=Math.min(a[1],c[1]),sill=Math.min(base,height(x,z));
          panel(m,f,0,bottom,w,base-bottom,.26,'#b7c7c6');
          for(let i=0;i<7;i++)panel(m,f,0,sill+1.7+i*.51,w,.26,.32,i%2?'#407c89':'#6a999a');
          lip(m,f,0,base-.36,w,.39,.18,.77,'#e6e2cc');
          fin(m,f,0,sill,4.48,top-sill,.28,.85,'#294957');
          if(signs){
            const art=HKCoastModels.geometry.artwork('lam-complex-vertical',(ctx,W,H)=>{
              ctx.fillStyle='#294957';ctx.fillRect(0,0,W,H);
              ctx.fillStyle='#f6f3db';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 76px sans-serif';
              Array.from('藍田綜合大樓').forEach((c,i)=>{
                ctx.save();ctx.translate((i+.5)*W/6,H/2);ctx.rotate(-Math.PI/2);ctx.fillText(c,0,0);ctx.restore();
              });
            });
            signs.quad(art,[f.at(1.69,top-1,.89),f.at(1.69,top-15,.89),f.at(-1.69,top-15,.89),f.at(-1.69,top-1,.89)]);
          }
        }
      }
      if((f===front||mall&&w>23)&&(b.id!==20242873||w>30)&&w>6&&top-y>3.75){
        const label=shop?shop.slice(0,2):[b.n||b.en||'藍田',b.en||'LAM TIN'];
        entrance(m,f,y,top-y,k,accent,mall&&top-y>12?null:signs,label,b.id===20242873);
        if(mall&&b.id!==20143481&&top-y>12&&signs)badge(f,signs,top-4.5,.42,Math.min(w*.66,20),3.4,shop);
      }
    }
    if(b.id===20001609&&!far)HKEastFacades.terrace(m,6943,-1564,top,34,26);
    if(b.id===20242873&&b.p[0][0]===6539.35)interchange(m,signs);
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
