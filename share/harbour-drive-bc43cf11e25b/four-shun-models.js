// All detail stays with its surveyed host and is freed with that scenery tile.
window.HKFourShunModels=(()=>{
  const {faces,shell,badge}=HKCoastModels.geometry;
  const {fin,lip,pane,lamp,housing,doors}=HKEastFacades;
  const sites=HKFourShunSites;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const palette={
    ping:['#ebe8d6','#3b908b','ping'],quarters:['#e6e4db','#5e82a0','jade'],
    lee:['#efdfcb','#bc7456','south'],chi:['#f4e4d6','#b46057','chi'],
    tin:['#eee0c3','#bd914e','tat'],on:['#dbe5d2','#569986','tai'],
    koko:['#d9d1bf','#625d59','waterfront'],school:['#f2dfc0','#ab573e'],
    hall:['#ebe3d7','#368790'],centre:['#dbdcca','#376f91'],mall:['#eadbc3','#a13f32'],
    sports:['#e7e3cc','#327e65'],park:['#c6bba4','#669269'],studio:['#ebd9bd','#84473b'],
    gate:['#ded2b6','#9c4437'],seafood:['#e7d6bf','#963828'],village:['#d0c6b6','#386b68']
  };
  const paint=['#40696b','#ab4840','#518598','#bc733e','#6e8176'];
  const labels={
    19203493:['順利邨體育館','SHUN LEE TSUEN SPORTS CENTRE'],
    19109556:['順利商場','SHUN LEE'],19231308:['順利商場二期','SHUN LEE II'],
    19279526:['順安商場','SHUN ON'],19279527:['順天商場','SHUN TIN'],
    15239231:['彩德商場','CHOI TAK'],22017999:['順利天主教中學','SHUN LEE CATHOLIC'],
    22231197:['觀塘官立中學','KWUN TONG GOVERNMENT'],13005369:['聖若瑟英文中學','ST. JOSEPH’S'],
    18111674:['茜草灣鄰里社區中心','SAI TSO WAN'],21118302:['鯉魚門創意館','LEI YUE MUN'],
    20080634:['晒草灣遊樂場','SAI TSO WAN'],21157553:['生猛海鮮','SEAFOOD'],21287826:['海鮮酒家','SEAFOOD']
  };
  // Local horizontal frame, with positive depth pointing towards the street.
  const frame=(x,z,angle)=>({at:(u,y,d)=>[x+u*Math.cos(angle)-d*Math.sin(angle),y,z+d*Math.cos(angle)+u*Math.sin(angle)]});
  function drum(m,x,z,y,r,R,h,c,n=10,uv){
    const point=(i,a,b)=>[x+a*Math.cos(i*2*Math.PI/n),b,z+a*Math.sin(i*2*Math.PI/n)];
    for(let i=0;i<n;i++){
      m.quad(point(i,r,y),point(i+1,r,y),point(i+1,R,y+h),point(i,R,y+h),c,uv);
      m.tri([x,y+h,z],point(i,R,y+h),point(i+1,R,y+h),c);
    }
  }
  function beacon(m,height,far){
    const x=6858,z=893,y=height(x,z);
    drum(m,x,z,y-2.5,4.3,2.3,2.72,'#756859',9);
    drum(m,x,z,y+.22,1.68,1.42,.84,'#d5d3bf');
    drum(m,x,z,y+1.06,1.31,.86,5.9,'#f9f5e7');
    drum(m,x,z,y+6.96,.94,1.31,.45,'#dfdbca');
    drum(m,x,z,y+7.41,.49,.49,.9,'#35494a');
    drum(m,x,z,y+8.31,.39,.32,.62,'#ffedbd',8,lamp);
    drum(m,x,z,y+8.93,.45,.14,.3,'#254344');
    if(far)return;
    for(let i=0;i<10;i++){
      const f=frame(x,z,i*Math.PI/5);
      fin(m,f,0,y+7.38,.055,1.02,1.14,1.2,'#384743');
      for(const h of [7.92,8.36])pane(m,f,0,y+h,.8,.055,1.18,'#35464a');
      if(i===1||i===6)fin(m,f,0,y+1,.73,1.85,1,1.33,'#245859');
      drum(m,x+3.5*Math.cos(i*2.5),z+3*Math.sin(i*2.5),y-2.4,1.8,1,1.2+(i%3)*.42,'#615948',5);
    }
  }
  function gateway(m,height,signs){
    const f=frame(7108.5,405,-2.91),y=height(7108.5,405);
    for(const u of [-3.05,3.05]){
      fin(m,f,u,y-1,.58,6.85,-.31,.31,'#ae2e25','#76291b');
      fin(m,f,u,y-.95,.88,1.8,-.43,.43,'#a69886');
      lip(m,f,u,y+5.35,1.58,.37,-.56,.56,'#dc9e39');
    }
    fin(m,f,0,y+4.25,7.7,1.26,-.27,.27,'#942728');
    lip(m,f,0,y+5.7,8.45,.4,-1,1,'#1f6190');
    for(const s of [-1,1])m.quad(f.at(s*3.2,y+6.1,-1),f.at(s*4.75,y+6.56,-1),f.at(s*4.75,y+6.56,1),f.at(s*3.2,y+6.1,1),'#1f6190');
    for(const side of [-1,1]){
      for(let i=0;i<4;i++)lip(m,f,side*3.05,y+5.08+i*.19,.88+.21*i,.14,-.5,.52,i%2?'#236b97':'#c99448');
      const [x,,z]=f.at(side*2.48,y,.63);
      drum(m,x,z,y+3.35,.29,.34,.79,'#e13a23',8);
      drum(m,x,z,y+3.18,.11,.11,.18,'#eba83e',6);
    }
    if(signs)badge(f,signs,y+4.91,.38,4.85,1.43,['鯉 魚 門','LEI YUE MUN','#8e2325']);
  }
  function shrine(m,b,height,far,signs){
    const east=b.id===21232891;
    const x=east?7196.65:6141.85,z=east?1080.55:-397.4;
    const f=frame(x,z,east?.425:.557),w=east?8.23:12.6,l=east?11.46:12.5;
    const y=Math.max(b.basePD,height(x,z)-.7),h=east?3.5:4.3;
    const box=(u,v,a,d,lo,hi,col,side)=>{fin(m,f,u,lo,a,hi-lo,v-d/2,v+d/2,col,side);
      pane(m,f,u,lo,a,hi-lo,v-d/2,col);};
    if(east){
      // The coarse shoreline clips the sea-facing edge of the temple.
      // A stone apron and a sloping rock revetment meet the mapped bank.
      const ring=(i,r,Y)=>f.at(Math.sin(i*Math.PI/10)*r,Y,Math.cos(i*Math.PI/10)*(r+2)-1.9);
      for(let i=0;i<20;i++){
        const a=ring(i,11,y-.57),b=ring(i+1,11,y-.57);
        m.tri(a,b,f.at(0,y-.57,0),'#b3a48a');
        const base=j=>ring(j,15+1.6*Math.sin(j*Math.PI*.7),-1.3);
        m.quad(a,b,base(i+1),base(i),['#75665a','#847464','#6d665e'][i%3]);
        if(!far){
          const [x,,z]=ring(i,13,y);
          drum(m,x,z,-.65,2.55,1.6,3.75+1.1*Math.sin(i*2),'#887763',5);
        }
      }
    }
    box(0,0,w,l,y-1.65,y+h,east?'#b0442f':'#afa797',east?'#a54c3b':'#918b80');
    // Two tiled slopes with a raised ceramic ridge, curled hips and gable ends.
    const roof=(s,t,i)=>f.at((w/2+.8)*i,y+h+.12+2.16*(1-t)**2+(east?.65:.13)*Math.abs(i)**7*(.7+t*.3),s*t*(l/2+.94));
    for(const s of [-1,1]){
      const n=far?6:24;
      for(let i=-n;i<n;i++){
        const a=i/n,c=(i+1)/n;
        for(let t=0;t<4;t++)m.quad(roof(s,t/4,a),roof(s,t/4,c),roof(s,(t+1)/4,c),roof(s,(t+1)/4,a),i%2?'#386557':'#477b69');
        const A=roof(s,1,a),B=roof(s,1,c);
        m.quad(A,B,[B[0],B[1]-.27,B[2]],[A[0],A[1]-.27,A[2]],'#aa3924');
      }
      m.tri(f.at(s*w/2,y+h-.1,-l/2),f.at(s*w/2,y+h-.1,l/2),f.at(s*w/2,y+h+2.34,0),'#b7af9c');
    }
    lip(m,f,0,y+h+2.24,w+1.9,.45,-.35,.35,'#cd7a30');
    const d=l/2;
    pane(m,f,0,y-.5,w,h+.5,d+.03,east?'#a13a27':'#aaa699');
    pane(m,f,0,y-.15,w*.38,h*.81,d+.1,'#2f2623');
    if(far)return;
    if(!east){
      // Rectangular local granite blocks and the inset central doorway.
      for(let row=0;row<9;row++)for(let i=0;i<10;i++){
        const u=(i-4.5)*w/10;
        pane(m,f,u,y-.48+row*.53,w/10-.037,.49,d+.065,['#d8cfc0','#ccc2b1','#c1bbaf'][(i+2*row)%3]);
      }
      for(const s of [-1,1]){
        fin(m,f,s*w*.365,y-.56,w*.25,h+.48,d,d+.56,'#c3baa9','#867567');
        for(let i=0;i<8;i++)pane(m,f,s*w*.365,y+i*.53,w*.25,.032,d+.57,'#908776');
      }
      const [a,,c]=f.at(0,0,0);
      drum(m,a,c,y+h+2.58,.45,.28,.78,'#d69131',8);
      for(const s of [-1,1]){
        const u=s*w*.45;
        m.tri(f.at(u,y+h+2.48,.2),f.at(u-s*.85,y+h+2.88,.2),f.at(u+s*.46,y+h+3.52,.2),'#dda947');
      }
    }
    for(let i=-2;i<=2;i++)lip(m,f,0,y-.06+(i-2)*.18,w*.55,.2,d,d+1.9-.24*i,'#bfb6a1');
    for(const s of [-1,1]){
      fin(m,f,s*w*.22,y-.3,.47,h+.3,d,d+.49,'#bd3021');
      pane(m,f,s*w*.22,y+.52,.09,h-.97,d+.51,'#edc069');
      pane(m,f,s*w*.37,y+.22,w*.19,h-.74,d+.61,'#e4ceab');
      for(let j=-2;j<=2;j++)pane(m,f,s*w*.37+j*.235,y+.99,.135,1.18,d+.66,'#654135');
      const [a,,c]=f.at(s*w*.265,y,d+.64);
      drum(m,a,c,y+h-1.36,.32,.33,.69,'#dd3922',8);
      drum(m,a,c,y+h-1.56,.12,.12,.22,'#f7b136',6);
    }
    if(signs)badge(f,signs,y+h-.66,d+.46,Math.min(w*.38,4.05),1.1,['天 后 宮','TIN HAU','#75301e']);
  }
  function recreation(m,height,far){
    // The playing surfaces sit on the crown of the restored landfill.
    const grass='#589054',white='#eeeada';
    const at=(x,z,h=0)=>[x,height(x,z)+.43+h,z];
    const rect=(x,z,w,l,c,h=0)=>{
      const n=Math.ceil(w/5),p=Math.ceil(l/5);
      for(let i=0;i<n;i++)for(let j=0;j<p;j++){
        const a=x+w*i/n,b=z+l*j/p;
        m.quad(at(a,b,h),at(a+w/n,b,h),at(a+w/n,b+l/p,h),at(a,b+l/p,h),c);
      }
    };
    const ring=(x,z,a,b,w,c,h,N)=>{
      const p=(i,t)=>at(x+(a-t)*Math.cos(2*Math.PI*i/N),z+(b-t)*Math.sin(2*Math.PI*i/N),h);
      for(let i=0;i<N;i++)m.quad(p(i,0),p(i+1,0),p(i+1,w),p(i,w),c);
    };
    ring(6441,-959,75,74,4.2,'#be7252',0,96);
    for(let i=0;i<10;i++)rect(6391+i*10,-959,10,63,i%2?grass:'#61985c');
    rect(6417,-1015,52,48,'#7fa059');
    const diamond=(x,z)=>at(6443+x-z,-990+x+z,.18);
    for(let i=-10;i<10;i+=2)for(let j=-10;j<10;j+=2)
      m.quad(diamond(i,j),diamond(i+2,j),diamond(i+2,j+2),diamond(i,j+2),'#cc9b63');
    for(const side of [-1,1])for(let i=-8;i<8;i+=2){
      const q=side*8;
      m.quad(diamond(i,q),diamond(i+2,q),diamond(i+2,q+.26),diamond(i,q+.26),'#fff7dc');
    }
    if(far)return;
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2;
      rect(6442.4+Math.cos(a)*16,-990.6+Math.sin(a)*16,1.2,1.2,white,.29);
    }
    for(const i of [0,1,2,3])ring(6441,-959,75-i*1.36,74-i*1.36,.12,white,.065,96);
    for(const x of [6392,6441,6490])rect(x,-958,.2,61,white,.1);
    for(const z of [-958,-897])rect(6392,z,98,.2,white,.1);
    ring(6441,-927.5,9,9,.26,white,.12,32);
    for(const s of [-1,1]){
      const x=6441+s*49,y=height(x,-927.5)+.29;
      for(const z of [-947,-908])rect(Math.min(x,x-16*s),z,16,.22,white,.1);
      rect(x-16*s,-947,.24,39,white,.1);
      const f=frame(x,-927.5,Math.PI/2);
      for(const v of [-3.65,3.65])fin(m,f,v,y-.25,.19,2.78,0,.2,white);
      lip(m,f,0,y+2.42,7.5,.17,0,.27,white);
      for(const z of [-967,-898]){
        const u=x+s*6,v=height(u,z);
        drum(m,u,z,v-.5,.24,.12,15.5,'#91918a',6);
        const g=frame(u,z,-s*Math.PI/2);
        fin(m,g,0,v+14.95,3.2,1.28,-.22,.22,'#4f5e60');
        for(let i=-2;i<=2;i++)pane(m,g,i*.61,v+15,.53,1.12,.26,white,lamp);
      }
    }
  }
  function gardens(m,top,far){
    const f=frame(5536,-1047,-.57),at=f.at;
    // Deck paths, shade sails and planters over the sewage pumping station.
    for(const u of [-29,-6,18,34]){
      m.quad(at(u-1,top+.09,-30),at(u+1,top+.09,-30),at(u+1,top+.09,30),at(u-1,top+.09,30),'#dac7a4');
    }
    for(let i=0;i<7;i++){
      const u=-37+12*i,d=i%2?11:-10,shade=['#df9340','#eee8cd','#4ba4ac'][i%3];
      const corners=[[-5,-5,3],[5,-5,5],[5,5,3],[-5,5,5]].map(([x,z,h])=>at(u+x,top+h,d+z));
      for(let j=0;j<4;j++){
        m.tri(corners[j],corners[(j+1)%4],at(u,top+3.7,d),shade);
        if(!far){const [x,y,z]=corners[j];drum(m,x,z,top,.12,.09,y-top,'#716659',5);}
      }
      if(!far)for(const s of [-1,1]){
        lip(m,f,u,top+.11,7,.38,d+s*6,d+s*6+1.4,'#956f53');
        lip(m,f,u,top+.49,6.8,.46,d+s*6+.08,d+s*6+1.32,'#486a3a');
      }
    }
  }
  function shopfront(m,f,y,h,w,accent,k,signs,label){
    const glass=Math.min(h*.62,3.4),span=Math.min(w-.8,17);
    doors(m,f,y,span,glass,accent,1.12);
    if(signs&&label)badge(f,signs,y+glass+(h>6?1.08:.56),.76,Math.min(16,span),Math.min(2.05,h-glass-.16),[...label,accent]);
    if(k==='hall'&&w>26){
      for(let i=-9;i<=9;i++){
        const u=i*1.9;
        fin(m,f,u,y+6,.31,h-6,.25,.75,'#f1eddb');
        pane(m,f,u,y+6,.13,h-7,.77,i%4?'#81b7b8':'#d6914a');
      }
      // Cantilevered sloping segments over the glazed lower hall.
      for(let i=-8;i<8;i++){
        const p=(j,d)=>f.at(j*1.66,y+5.6-j*j*.028+d*.09,d);
        m.quad(p(i,.3),p(i+1,.3),p(i+1,3.1),p(i,3.1),'#e7dabc');
        const a=p(i,3.1),b=p(i+1,3.1);
        m.quad(a,b,[b[0],b[1]-.23,b[2]],[a[0],a[1]-.23,a[2]],accent);
      }
    }
  }
  function draw(b,g,signs,height,far,batch){
    const k=kinds.get(b.id),m=batch||shell(b.n,g,far?false:'rooms');
    if(k==='temple'){shrine(m,b,height,far,signs);if(!batch)m.finish();return;}
    const [wall,accent,style]=palette[k],small=k==='village'||k==='seafood';
    const base=b.basePD,top=b.top,h=top-base;
    const roof=k==='park'?'#82a15d':small?paint[b.id%paint.length]:'#c5c1af';
    const rings=[b.p,...b.holes||[]].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),v=rings.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))
      m.tri(...tri.map(i=>[v[i].x,top,v[i].y]),roof);
    const outer=faces(b.p),front=outer[sites.fronts[b.id]]||outer.reduce((a,b)=>a.w>b.w?a:b);
    for(const f of [...outer,...(b.holes||[]).flatMap(faces)]){
      const w=f.w,a=f.at(-w/2,base,0),c=f.at(w/2,base,0);
      if(!b.base)for(const p of [a,c])p[1]=Math.min(base,height(p[0],p[2])-1.2);
      m.quad(a,c,f.at(w/2,top,0),f.at(-w/2,top,0),wall);
      if(w<1.7||h<1.7)continue;
      if(style){
        housing(m,f,style,b.id,base,top,wall,accent,far);
        if(!far&&f===front&&w>6&&b.n&&signs&&k!=='koko')
          badge(f,signs,top-3.7,.55,Math.min(w*.76,8),1.87,[b.n,b.en||'',accent]);
        continue;
      }
      if(small&&far)continue;
      const [x,,z]=f.at(0,0,.58),y=Math.max(base,height(x,z)-.14);
      const count=Math.max(1,Math.round(w/(small?2.7:4.1))),levels=Math.max(1,Math.round(h/3.8));
      const phase=(b.id%13)/16;
      if(small){
        if(w<2.2)continue;
        pane(m,f,0,base+.4,w*.85,h-.9,.048,'#698384',[phase,0,phase+count/16,levels/16]);
        if(f!==front&&w<7)continue;
        lip(m,f,0,top-.26,w,.21,0,.4,roof);
        if(top-y>3&&w>4){
          const c=paint[(b.id+3)%paint.length];
          pane(m,f,0,y,w*.89,2.31,.12,'#293f41');
          for(let i=1;i<count;i++)pane(m,f,(i/count-.5)*w,y,.15,2.31,.16,'#aaa48f');
          m.quad(f.at(-w*.49,y+2.76,.08),f.at(w*.49,y+2.76,.08),f.at(w*.49,y+2.32,.75),f.at(-w*.49,y+2.32,.75),c);
          pane(m,f,0,y+2.11,w*.98,.24,.76,c);
          if(labels[b.id]&&signs)badge(f,signs,y+3.45,.29,Math.min(w-.25,8),1.21,[...labels[b.id],c]);
        }
        continue;
      }
      pane(m,f,0,base+.32,w*.95,h-.86,.07,k==='park'?'#536c63':'#4d7078',far?null:[phase,0,phase+count/16,levels/16]);
      pane(m,f,0,top-.57,w,.54,.14,accent);
      if(far)continue;
      const bottom=Math.min(a[1],c[1]);
      if(base-bottom>3&&!b.base){
        pane(m,f,0,bottom,w*.96,base-bottom,.07,'#677574');
        for(let yy=base-.54;yy>bottom;yy-=2.65)pane(m,f,0,yy,w,.42,.14,'#c5b69c');
      }
      for(let i=1;i<levels;i++){
        const yy=base+h*i/levels;
        pane(m,f,0,yy-.46,w,.92,.105,wall);
        pane(m,f,0,yy-.47,w,.17,.17,accent);
      }
      for(let i=1;i<count;i++)fin(m,f,(i/count-.5)*w,base,.31,h-.34,0,.25,wall);
      if((f===front||w>27)&&w>5&&top-y>3.15&&k!=='park')
        shopfront(m,f,y,top-y,w,accent,k,signs,labels[b.id]);
    }
    if(b.id===13278526){
      const x=5031,z=-3848,y=height(x,z);
      drum(m,x,z,y-.75,2.6,1.45,1,'#aca699',8);
      drum(m,x,z,y+.25,.41,.34,.83,'#efeee6');
      drum(m,x,z,y+1.08,.34,.31,.49,'#272b27');
    }
    if(b.id===20080634)recreation(m,height,far);
    if(b.id===18337681)gardens(m,top,far);
    if(b.id===21118302)beacon(m,height,far);
    if(b.id===21157105)gateway(m,height,signs);
    if(!batch)m.finish(false,style&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  // Two material groups per cell, even in the tightly packed fishing village.
  // No retained cross-cell references or additional material on the far pass.
  function batch(g,signs,height,far=false){
    let plain,homes;
    return {
      draw(b){
        if(!replaces(b))return;
        const home=!far&&palette[kinds.get(b.id)]?.[2];
        const mesh=home?(homes??=shell('四順・住宅',g,'rooms')):(plain??=shell('四順・沿岸',g,far?false:'rooms'));
        draw(b,g,signs,height,far,mesh);
      },
      finish(){
        plain?.finish();
        homes?.finish(false,HKCoastModels.geometry.apartmentFinish());
      }
    };
  }
  return {replaces,batch,
    clearTree:(x,z)=>x>6364&&x<6520&&z>-1036&&z< -881&&((x-6441)/78)**2+((z+959)/78)**2<1,
    building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,height,true);return true;}};
})();
