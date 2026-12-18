// Local shells use the same room mask and sign atlas as the neighbouring districts.
window.HKYauTongModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry,sites=HKYauTongSites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    yau:['#eee2ca','#ca7647'],lei:['#edece5','#488a94'],mei:['#eddfca','#ad605d'],
    ko:['#ece8ce','#748e60'],chun:['#ebe9e2','#6882a2'],lym:['#e1e5d7','#399a85'],
    ctr:['#e2d1bb','#955852'],waterfront:['#dfdfe1','#466783'],school:['#eadac0','#977354'],
    mill:['#c6bdae','#6a787c'],fire:['#dedcd2','#b43a32'],hall:['#e0e1cf','#387f91'],
    mall:['#eee5d2','#c95d3c'],rail:['#d3d6cf','#ad2834'],pier:['#e7e5dc','#348074']
  };
  const retail={
    21266537:['大本型','DOMAIN','#ce5636'],21261604:['鯉魚門廣場','LEI YUE MUN PLAZA','#347569'],
    21278819:['油麗商場','YAU LAI','#964f34'],21285332:['油麗商場','YAU LAI','#964f34']
  };
  // Court markings are batched into the roof, with no independent texture.
  function garden(m,top,far){
    const tile=(x,z,w,l,d,col)=>m.quad([x,top+d,z],[x,top+d,z+l],[x+w,top+d,z+l],[x+w,top+d,z],col);
    tile(7047,-36,20,34,.05,'#5b956e');
    tile(7048,-35,18,32,.09,'#5d99b6');
    if(far)return;
    HKEastFacades.terrace(m,7083,-15,top,26,46);
    // Shallow glazed lantern over the atrium.
    const pt=(i,j)=>[7058+i*2,top+.4+2.6*Math.sin(Math.PI*i/10),-69+j*21];
    for(let i=0;i<10;i++){
      m.quad(pt(i+.08,0),pt(i+1,0),pt(i+1,1),pt(i+.08,1),i%2?'#70a5b1':'#528697');
      m.quad(pt(i,0),pt(i+.08,0),pt(i+.08,1),pt(i,1),'#dee1d5');
      for(const j of [0,1])m.quad(pt(i,j),pt(i+1,j),[7060+i*2,top,-69+21*j],[7058+i*2,top,-69+21*j],'#3d646e');
    }
    const line='#f4efdc';
    for(const x of [7049.5,7064.5])tile(x,-33,.13,28,.18,line);
    for(const z of [-33,-19,-5])tile(7049.5,z,15,.13,.18,line);
    for(const z of [-33,-10.8])tile(7054.6,z,4.8,5.8,.12,'#b35a47');
    for(const z of [-27.2,-19,-10.8]){
      const pt=i=>[7057+1.8*Math.cos(i*Math.PI/8),top+.14,z+1.8*Math.sin(i*Math.PI/8)];
      for(let i=0;i<16;i++)m.tri([7057,top+.14,z],pt(i+1),pt(i),'#c66351');
    }
  }
  // A few static craft in the sheltered water, sharing the pier batch.
  function moorings(m,far){
    for(const [x,z,a,hue] of [[6896,564,.76,'#17696a'],[6910,578,.8,'#294e75'],
      [6940,561,.35,'#215956'],[6925,602,.69,'#9e5037'],[6900,545,1.1,'#267380']]){
      const c=Math.cos(a),s=Math.sin(a),at=(u,v,h)=>[x+u*c-v*s,h,z+u*s+v*c];
      const rim=[[-6,-1.7],[3,-1.7],[6,0],[3,1.7],[-6,1.7]];
      for(let i=0;i<rim.length;i++){
        const A=rim[i],B=rim[(i+1)%rim.length];
        m.quad(at(...A,-.85),at(...B,-.85),at(...B,.39),at(...A,.39),hue);
        m.tri(at(...A,.4),at(...B,.4),at(0,0,.4),'#c9ab81');
        if(!far)m.quad(at(...A,.39),at(...B,.39),at(...B,.55),at(...A,.55),'#f2e4be');
      }
      const box=(u,w,l,h,d,col)=>{
        const q=[[-w,-l],[w,-l],[w,l],[-w,l]].map(([i,j])=>at(u+i,j,h));
        m.quad(...q,col);
        for(let i=0;i<4;i++){
          const A=q[i],B=q[(i+1)%4];
          m.quad(A,B,[B[0],h-d,B[2]],[A[0],h-d,A[2]],col);
        }
      };
      box(-.8,2.7,1.35,1.27,.89,'#eee7cc');
      box(-.8,2.55,1.26,2,.73,'#29454c');
      box(-.8,2.95,1.48,2.14,.16,hue);
      if(!far){
        box(.27,.07,.07,4.1,2,'#e9dfca');
        box(.27,.67,.06,3.7,.1,'#e9dfca');
        for(const i of [-2.9,-1.4,.1,1.55])box(i,.057,1.3,2,.78,'#eee7cc');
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
  function entrance(m,f,y,h,k,accent,signs,text){
    const w=Math.min(f.w-.8,k==='mall'?16:12),glass=Math.min(3.35,h*.65);
    HKEastFacades.doors(m,f,y,w,glass,accent,k==='mall'||k==='station'?1.28:1.03);
    const bar=Math.min(1.75,h-glass-.1);
    panel(m,f,0,y+glass,w,bar,.32,accent);
    if(signs)badge(f,signs,y+glass+bar*.5,.36,Math.min(w-.42,bar*5.7),bar*.94,[...text,accent]);
  }

  function draw(b,g,signs,height,far){
    const k=kinds.get(b.id),shop=retail[b.id],wall=palette[k][0],accent=shop?.[2]||palette[k][1];
    const home=['yau','lei','mei','ko','chun','lym','ctr','waterfront'].includes(k),top=b.top;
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
      const civic=k==='hall',rail=k==='rail';
      const bays=Math.max(1,Math.round(w/(mall?4.7:3.5)));
      const [x,,z]=f.at(0,0,.55),y=Math.max(base,height(x,z)-.16);
      panel(m,f,0,base,w*.97,h-.6,.06,civic?'#558080':mall?'#3a5a62':'#5a7076',
        far?null:[phase,0,phase+bays/16,floors/16]);
      panel(m,f,0,top-.64,w,.62,.12,accent);
      if(far)continue;
      for(let i=1;i<floors;i++){
        const level=base+h*i/floors;
        panel(m,f,0,level-.63,w,1.26,.115,wall);
        panel(m,f,0,level-.6,w,.2,.14,civic&&i%4?'#bdcfcb':accent);
      }
      for(let i=1;i<bays;i++)panel(m,f,(i/bays-.5)*w,base,mall?.46:.28,h,.16,wall);
      if(rail&&w>7){
        for(let i=-3;i<=3;i++)panel(m,f,0,top-3+i*.28,w,.16,.23,'#b5c8c8');
        awning(m,f,top-.08,w,.85,accent);
      }
      if(civic&&w>12)for(let j=-2;j<=2;j++)panel(m,f,j*1.25,base,.56,h,.22,wall);
      if(mall&&w>8){
        const domain=b.id===21266537;
        awning(m,f,top-.76,w,.85,wall);
        if(h>8)panel(m,f,0,top-3.3,w,1.9,.21,domain?'#65a7ab':accent);
        if(domain&&w>15){
          if(signs&&w>23&&w<=29)badge(f,signs,top-6,.5,14,3.2,shop);
          panel(m,f,-w*.17,base+3,w*.53,h-6,.23,'#42848e',[0,0,bays/32,floors/16]);
          for(let i=0;i<=6;i++)panel(m,f,(-.435+i*.088)*w,base+3,.27,h-6,.28,'#b6d7d2');
          for(let i=0;i<4;i++)panel(m,f,w*.38,base+5+i*3.5,w*.19,2.5,.22,i%2?'#78b2b9':'#497581');
        }
      }
      if(b.id===21266537&&f===outer[46]&&top-y>10){
        const {lip,fin,lamp}=HKEastFacades;
        for(const side of [-1,1]){
          for(let j=0;j<9;j++){
            const u=side*(9.85+j*1.75);
            fin(m,f,u,y+4.8,.66,top-y-5.32,.24,.64+.2*Math.sin(j*.8),
              ['#dcd9bf','#73b1ac','#4f888f','#b1c9b0'][j%4],'#44666c');
          }
        }
        lip(m,f,0,y+4.45,w,.32,.15,1.66,'#ece5cd');
        panel(m,f,0,y+4.5,w,.12,1.69,'#ffeac5',lamp);
        for(let i=0;i<4;i++)panel(m,f,0,y+6+i*.45,17,.17,.34,'#cce4cc');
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
      if(k==='mill'&&w>11&&top-y>5){
        const n=Math.min(6,Math.floor(w/5));
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*4.9;
          panel(m,f,u,y,4.48,4.2,.19,'#425253');
          for(let j=0;j<7;j++)panel(m,f,u,y+.6*j,4.3,.51,.23,'#919795');
        }
        awning(m,f,y+4.35,w-.2,1.05,'#356266');
        if(b.id===21118316){
          const {fin,lip,pane,lamp}=HKEastFacades;
          // Fluted loading bays, insulated pipe risers and cold-store vents.
          for(let i=0;i<=n;i++){
            const u=(i-n/2)*4.9;
            fin(m,f,u,y,.26,4.3,.1,.52,'#d4cbba');
            for(let j=0;j<4;j++)pane(m,f,u,y+.36*j,.26,.18,.54,'#e4b943');
          }
          for(const side of [-1,1]){
            fin(m,f,side*w*.45,y,.32,top-y+.36,.13,.58,'#93b3b6');
            for(let yy=y+2;yy<top;yy+=3)fin(m,f,side*w*.45,yy,.48,.16,.39,.67,'#386267');
          }
          for(let j=0;j<5;j++)pane(m,f,0,top-3.7+j*.49,w*.79,.3,.36,'#a8b6b0');
          lip(m,f,0,top-.35,w,.42,.2,.57,'#356266');
          pane(m,f,0,y+4.29,w-.56,.055,1.08,'#ffedbf',lamp);
          if(signs&&top-y>10)badge(f,signs,y+7,.64,Math.min(w*.78,18),3.1,['油塘灣冰廠','YAU TONG BAY ICE WORKS','#176475']);
        }else if(f===front&&signs&&b.n&&top-y>9)badge(f,signs,y+6,.31,Math.min(w*.7,14),2.1,[b.n,b.en||'YAU TONG',accent]);
        continue;
      }
      if(k==='pier'&&w>6){
        awning(m,f,top-.56,w,.85,accent);
        for(let j=1;j<bays;j++)panel(m,f,w*(j/bays-.5),base,.45,h,.32,wall);
      }
      if((f===front||mall&&w>29||rail&&w>26||k==='pier'&&w>14)&&w>6&&top-y>3.75){
        const label=shop?shop.slice(0,2):rail?['油塘站','YAU TONG STATION']:
          k==='pier'?['三家村碼頭','SAM KA TSUEN PIER']:[b.n||'油塘',b.en||'YAU TONG'];
        entrance(m,f,y,top-y,k,accent,mall&&top-y>12?null:signs,label);
        if(mall&&top-y>12&&signs)badge(f,signs,top-5.5,.48,Math.min(w*.66,21),3.7,shop);
      }
    }
    if(b.id===21266537)garden(m,top,far);
    if(k==='pier')moorings(m,far);
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
