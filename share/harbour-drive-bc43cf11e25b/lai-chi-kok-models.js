// Keep each surveyed ward, podium or hillside lodge in its own streaming cell.
window.HKLaiChiKokModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry,{groups,garden}=HKLaiChiKokSites;
  // Explicit survey IDs keep the 99 residential blocks and split podiums
  // independent of chunk boundaries, translated building names and road edits.
  const mouths={7136318:['A',2],7046316:['B',0],7136678:['C1',0],7110827:['E',0]};
  const exits={A:[-3062.85,-4503.64],B:[-3111.69,-4617.87],C1:[-3268.32,-4694.21],E:[-3237.07,-4676.65]};
  function exit(x,z,ref){
    const p=exits[ref];
    return !!p&&Math.hypot(x-p[0],z-p[1])<.75;
  }
  const blocks={
    ...groups,
    meiFoo:[
      6091033,6120261,6183855,6260709,6261232,6261463,6268066,6272152,7021849,7022356,
      7022357,7032555,7050058,7063568,7074167,7074168,7074169,7074172,7074173,7076900,
      7082986,7085342,7103256,7107061,7108698,7111713,7111717,7111812,7112089,7112097,
      7112141,7112159,7135406,7135649,7136278,7136874,7136933,7137085,7137151,7137359,
      7137375,7137574,7139091,7140007,7140715,7141150,7172276,7172281,7174101,7174295,
      7174328,7174330,7175041,7186018,7192682,7194912,7196348,7196753,7198212,7199128,
      7199503,7199576,7205990,7207036,7207040,7211509,7217948,7233023,7237173,7237816,
      7239247,7249201,7251077,7253914,7256397,7258014,7258159,7259684,7260228,7260272,
      7260641,7261580,7262548,7266229,7266622,7266962,7267247,7267313,7267483,7267758,
      7269870,7271867,7271891,7271962,7272157,7272263,7273049,7273240,7273313
    ],
    mall:[7289249,7272336,7021622,7264469,7231589,7233537],
    station:Object.keys(mouths).map(Number),
    ching:[7248828,7249035,7249036,7249037,7249038,7249039,7249040],
    chingMall:[7235893,7235894,7192581],
    hill:[7193975,7217966,7249041],hillBase:[7258986,7236925],
    gardenHomes:[7075460,7075529,7075783,7093439],
    nob:[7231959,7231960,7205898],
    wah:[7196759,7198692],yan:[7193009,7205758,7206999],
    complex:[7230932],sports:[7231275],pool:[7235896,7231279,7319806,7319807,7008301,7008367,7231277],
    depot:[7207018],transfer:[7240021]
  };
  const kind=new Map(Object.entries(blocks).flatMap(([site,ids])=>ids.map(id=>[id,site])));
  const owns=id=>kind.has(id);
  const replaces=b=>!b.foundation&&owns(b.id);
  const names={
    complex:['美孚政府綜合大樓','MEI FOO GOVERNMENT COMPLEX','#426369'],
    sports:['荔枝角公園體育館','LAI CHI KOK PARK SPORTS CENTRE','#3b7274'],
    pool:['荔枝角公園游泳池','LAI CHI KOK PARK SWIMMING POOL','#307084'],
    depot:['九龍巴士 · 荔枝角車廠','KMB   LAI CHI KOK DEPOT','#ad3638'],
    transfer:['西九龍廢物轉運站','WEST KOWLOON TRANSFER STATION','#475b52'],
    chingMall:['清麗商場','CHING LAI SHOPPING CENTRE','#82634e'],
    pmh:['瑪嘉烈醫院','PRINCESS MARGARET HOSPITAL','#36666b'],kch:['葵涌醫院','KWAI CHUNG HOSPITAL','#677f54'],
    academy:['饒宗頤文化館','JAO TSUNG-I ACADEMY','#793c32'],centre:['荔枝角收押所','LAI CHI KOK RECEPTION CENTRE','#556053'],
    offices:['荔枝角政府合署','LAI CHI KOK GOVERNMENT OFFICES','#535d58'],
    terminus:['荔枝角（九華徑）巴士總站','LAI CHI KOK BUS TERMINUS','#354c53'],park:['荔枝角公園','LAI CHI KOK PARK','#526c4c']
  };
  const signed=new Set([7093437,7290621,6083034,6252655,7231278,7098640,7280826,7230932,7231275,7235896,7207018,7240021,7192581]);
  // The signs face the public approach. Tall hospital wings carry a second window rhythm.
  const approach={complex:[-2960,-4583],sports:[-3249,-4913],pool:[-3385,-4855],depot:[-2824,-3732],transfer:[-3000,-3560],chingMall:[-3521,-4824],pmh:[-3750,-4960],kch:[-3875,-5185],academy:[-2876,-4567],centre:[-2624,-4645],offices:[-3213,-4881],terminus:[-3408,-5028],park:[-3350,-4732]};
  function lid(mesh,rings,roof,shade){
    const v=rings.map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),pts=v.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(v[0],v.slice(1)))mesh.tri(...tri.map(i=>[pts[i].x,roof(pts[i].x,pts[i].y),pts[i].y]),shade);
  }
  function ridge(mesh,p,y,amount,shade){
    const f=faces(p).sort((a,b)=>b.w-a.w)[0],origin=f.at(0,0,0),end=f.at(1,0,0);
    const dx=end[0]-origin[0],dz=end[2]-origin[2];
    const side=p.map(([x,z])=>-dz*x+dx*z),mid=(Math.min(...side)+Math.max(...side))/2;
    const ridgePoint=([x,z])=>{const delta=mid-(-dz*x+dx*z);return [x-dz*delta,y+amount,z+dx*delta];};
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length];
      mesh.quad([a[0],y,a[1]],[b[0],y,b[1]],ridgePoint(b),ridgePoint(a),shade);
    }
  }
  function panel(mesh,f,u,h,w,v,depth,tone){
    if(mesh)mesh.quad(f.at(u-w/2,h-v/2,depth),f.at(u+w/2,h-v/2,depth),f.at(u+w/2,h+v/2,depth),f.at(u-w/2,h+v/2,depth),tone);
  }
  function gardenScene(mesh,height){
    for(const feature of garden){
      const p=feature.p,base=p.reduce((v,[x,z])=>v+height(x,z),0)/p.length;
      if(feature.kind==='pond'){
        if(mesh){
          lid(mesh,[p],(x,z)=>height(x,z)+.14,'#618e86');
          for(const f of faces(p)){
            const a=f.at(-f.w/2,0,0),b=f.at(f.w/2,0,0);
            const ya=height(a[0],a[2])+.19,yb=height(b[0],b[2])+.19;
            mesh.quad(f.at(-f.w/2,ya,.02),f.at(f.w/2,yb,.02),f.at(f.w/2,yb+.07,.33),f.at(-f.w/2,ya+.07,.33),'#b8b5a0');
          }
        }
        continue;
      }
      const x=p.reduce((s,a)=>s+a[0],0)/p.length,z=p.reduce((s,a)=>s+a[1],0)/p.length;
      const boat=feature.kind==='boat',eave=base+(boat?4.0:3.45),top=eave+1.65;
      const ring=p.map(([px,pz])=>[x+(px-x)*1.10,z+(pz-z)*1.10]);
      for(const f of faces(p)){
        if(boat)panel(mesh,f,0,base+.57,f.w,1.16,0,'#d9d4be');
        if(f.w<1.4)continue;
        for(const u of [-f.w*.45,f.w*.45])panel(mesh,f,u,(base+eave)/2,.29,eave-base,.015,'#9f5747');
        panel(mesh,f,0,eave-.12,f.w,.30,.08,'#b38c71');
      }
      if(mesh){
        // Faceted tile courses rise from the curved eaves to a pitched ridge.
        const axis=faces(p).sort((a,b)=>b.w-a.w)[0];
        const o=axis.at(0,0,0),v=axis.at(1,0,0),ux=v[0]-o[0],uz=v[2]-o[2];
        const span=Math.max(...p.map(([a,b])=>Math.abs((a-x)*ux+(b-z)*uz)));
        const crown=([a,b])=>{
          const u=Math.max(-span*.46,Math.min(span*.46,((a-x)*ux+(b-z)*uz)*.63));
          return [x+ux*u,top,z+uz*u];
        };
        for(let i=0;i<ring.length;i++){
          const a=ring[i],b=ring[(i+1)%ring.length],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
          for(const [u,v,lip,tip] of [[a,mid,.21,0],[mid,b,0,.21]]){
            const low=[u[0],eave+lip,u[1]],end=[v[0],eave+tip,v[1]],ra=crown(u),rb=crown(v);
            const fold=(pt,r)=>[pt[0]*.63+r[0]*.37,eave+.35,pt[2]*.63+r[2]*.37];
            const fa=fold(low,ra),fb=fold(end,rb);
            mesh.quad(low,end,fb,fa,'#687b75');mesh.quad(fa,fb,rb,ra,'#495e58');
            mesh.quad(low,end,[end[0],end[1]-.14,end[2]],[low[0],low[1]-.14,low[2]],'#c8bba1');
          }
        }
        if(boat){
          const q=(u,v,h)=>[x+ux*u-uz*v,base+h,z+uz*u+ux*v];
          const outline=[[-span-2.3,0],[-span,-2.7],[span,-2.7],[span+2.6,-1.4],[span+3.45,0],[span+2.6,1.4],[span,2.7],[-span,2.7]];
          for(let i=0;i<outline.length;i++){
            const [u,v]=outline[i],[a,b]=outline[(i+1)%outline.length],y=.91+.10*Math.max(0,Math.abs(u)-span),h=.91+.10*Math.max(0,Math.abs(a)-span);
            mesh.quad(q(u*.92,v*.72,.04),q(a*.92,b*.72,.04),q(a,b,h),q(u,v,y),'#b5b3a2');
            mesh.tri(q(0,0,.91),q(u,v,y),q(a,b,h),'#d4cdb5');
          }
        }
      }

    }
  }
  // Repeated windows use the city's shared night mask. Keep relief at street
  // level and on the broad faces, never draw one mesh per window or store.
  const ivory='#f2e6ce',metal='#c1cbc4',ink='#233c43',brass='#d9ac63',warm='#ffda9d';
  const estate=[
    ['#ead9b9','#a7876d','#94a8a5'],['#efe5cf','#7e9f96','#97acb3'],
    ['#e9d9c6','#b47e69','#92acb0'],['#e7ddc5','#aba584','#96a5aa']
  ];
  const homes={
    ching:['#e6ddbf','#829384','#92aaa8'],hill:['#d7d6c8','#769392','#96afbb'],
    gardenHomes:['#e0d5ba','#bc8b6d','#a2b0af'],nob:['#eed4c4','#b3776b','#70b4b2'],
    wah:['#e2e4de','#73a497','#a0b2be'],yan:['#ede0da','#d19279','#a9afc2']
  };
  const commercial={
    7289249:['萬事達廣場','MOUNT STERLING MALL','#285354'],
    7231589:['美孚廣場','MEI FOO PLAZA','#803935'],
    7272336:['美孚新邨','MEI FOO SUN CHUEN','#3b635e'],
    7021622:['美孚新邨','MEI FOO SUN CHUEN','#3b635e'],
    7264469:['百老匯街','BROADWAY','#315a58']
  };
  const shops=[
    ['餅家','BAKERY','#903632'],['西藥房','PHARMACY','#287062'],['茶餐廳','CAFE','#ad522e'],
    ['麵家','NOODLES','#743538'],['花舍','FLORIST','#485e48'],['眼鏡','OPTICAL','#284764'],
    ['書局','BOOKS','#4b444e'],['涼茶','HERBAL TEA','#827043']
  ];
  const civic={
    pmh:['#ecdcca','#b57b65'],kch:['#e5e6db','#7ca285'],offices:['#dcdad0','#6c8b8e'],
    complex:['#e4d8c3','#97665a'],centre:['#babdb4','#738479'],park:['#d0cab7','#588678'],
    pool:['#e1e9df','#4a92a8'],sports:['#d8ccc0','#668e86'],depot:['#dadcd7','#a83933'],
    transfer:['#c2c9b8','#6a9078'],chingMall:['#ded2bb','#926d57'],hillBase:['#d5cebd','#8e8171']
  };
  function batch(group,signs,height,far=false){
    const {rect,ledge,roof,label}=HKTsimModels.geometry,{glass,block,plane}=HKJordanModels.geometry;
    const compact=!!window.HKScenery?.compact;
    let m,l;
    const grade=(f,u=0,d=0)=>{const [x,,z]=f.at(u,0,d);return height(x,z);};
    const face=(f,...a)=>rect(m,f,...a);
    const box=(f,...a)=>block(m,f,...a);
    const lit=(f,...a)=>{if(!far)rect(l,f,...a);};
    const sign=(f,...a)=>{if(!far)label(signs,f,...a);};
    const panes=(f,u,y,w,h,d,c,cols,rows,seed=1)=>face(f,u,y,w,h,d,c,glass(Math.max(1,Math.round(cols)),Math.max(1,Math.round(rows)),seed));
    // Pavement follows the height field between successive paving joints.
    // Keep a clear central strip to the stairs and place furniture at the edges.
    function forecourt(f,ref){
      // Exit A opens directly onto the existing Lai Chi Kok Road pavement.
      if(ref==='A')return;
      const w=f.w+2.4,length=ref==='B'?6.9:ref==='C1'?6.4:3.25;
      const n=Math.ceil(length/.95),cols=Math.ceil(w/1.23);
      const point=(i,j)=>{
        const u=(i/cols-.5)*w,d=j*length/n;
        return f.at(u,grade(f,u,d)+.075,d);
      };
      for(let i=0;i<cols;i++)for(let j=0;j<n;j++){
        m.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),
          i===0||i===cols-1?'#957566':(i+j)%2?'#c1ae96':'#cfbfa9');
      }
      if(length<6)return;
      for(const side of [-1,1]){
        const u=side*(w*.5-.51),d=length*.62,h=grade(f,u,d);
        box(f,u,h-.24,.82,.86,d-.86,1.72,'#996052','#865242');
        box(f,u,h+.56,.94,.14,d-.98,1.96,ivory);
        box(f,u,h+.7,.76,.29,d-.81,1.62,'#567740','#365c33');
        for(let i=1;i<4;i++)box(f,u,h+.93,.65,.14+i*.024,d+i*.43-1.02,.41,'#728940','#4e7237');
        for(const v of [1.1,length-.57]){
          const y=grade(f,u,v);
          box(f,u,y,.103,.92,v,.1,metal);
          face(f,u,y+.71,.105,.096,v+.11,brass);
        }
      }
    }
    // Outdoor basins OSM 158853735 / 158853731 are recessed into the
    // surveyed platform. The neighbouring covered pool retains its roof.
    function pools(y){
      for(const [x,z,w,h,lanes] of [[-3403.55,-4905.4,50,24.85,8],[-3388.15,-4877.46,11.7,11.95,0]]){
        const f=plane(x,z,.564,.826,w);
        const strip=(u,d,a,b,v,c)=>ledge(m,f,u,y+v,a,d+b*.5,c,d-b*.5);
        strip(0,0,w+2.9,h+2.9,.047,'#dbceb8');
        strip(0,0,w+.74,h+.74,.058,'#f1ead7');
        strip(0,0,w,h,.079,'#3798ad');
        if(!lanes)continue;
        for(let i=0;i<lanes;i++){
          const v=((i+.5)/lanes-.5)*h;
          strip(0,v,w-3.4,.22,.093,'#24728c');
          for(const s of [-1,1]){
            strip(s*(w*.5-1.73),v,.18,1.24,.1,'#24728c');
            box(f,s*(w*.5+.46),y+.064,.64,.45,v-.3,.6,'#f0eadb');
            strip(s*(w*.5+.46),v,.68,.66,.52,'#3f8598');
          }
          if(i===0)continue;
          const d=v-h/(2*lanes);
          strip(0,d,w,.131,.11,i===1||i===lanes-1?'#df6a47':'#efdb7f');
          for(let j=-5;j<=5;j++)strip(j*4,d,1.83,.14,.13,'#faf6dd');
        }
        for(const s of [-1,1]){
          const d=s*(h*.5+1.33);
          for(let i=-2;i<=2;i++){
            const u=i*8.7;
            box(f,u,y+.06,.105,2.68,d,.13,ivory);
            lit(f,u,y+2.5,.23,.14,d+.17,warm);
          }
        }
      }
    }
    function display(f,u,y,w,seed){
      const side=seed%2?-1:1,a=w*.389,x=u+side*w*.182;
      const type=seed%4;
      face(f,x,y+.17,a,1.85,.138,'#33494b');
      face(f,x,y+.18,a,.37,.158,type===0?'#a86d49':'#bb9773');
      if(!compact){
        for(let i=-1;i<=1;i++){
          const v=x+i*a*.29,h=.44+.19*((i+seed+2)%4);
          face(f,v,y+.59,a*.235,h,.148,['#ddac67','#9aa988','#ba7654','#ddd1ae'][(seed+4+i)%4]);
          face(f,v,y+.58+h*.77,a*.18,.092,.15,ivory);
        }
        face(f,x,y+1.78,a*.89,.067,.156,'#bea887');
      }
      face(f,x,y+.542,a,.056,.161,brass);
      lit(f,x,y+1.969,a*.96,.052,.158,warm);
      face(f,u-side*w*.239,y+1.125,.06,.38,.165,ivory);
    }
    function marker(f,u,y,seed){
      // Projecting blades remain inside the depth of the shop canopy.
      const a=f.at(u,0,.52),b=f.at(u+1,0,.52);
      for(const side of [-1,1]){
        const s=plane(a[0],a[2],(b[0]-a[0])*side,(b[2]-a[2])*side,.66);
        const [zh,,c]=shops[seed%shops.length];
        box(s,0,y,.69,1.79,0,.061,c,metal);
        for(let i=0;i<2;i++)sign(s,0,y+1.28-.74*i,.075,.59,.68,zh[i],'',c);
        lit(s,0,y+.067,.62,.04,.075,warm);
      }
    }
    // Shops are illustrative. Fixed wayfinding bands identify real sites.
    function arcade(f,y,top,seed,board){
      const w=f.w,n=Math.max(1,Math.round(w/5.45)),a=w/n;
      if(w<2.55||top-y<3.3)return;
      face(f,0,y-.4,w,3.43,.024,ink);
      if(far){face(f,0,y+2.5,w,.87,.05,board?.[2]||'#845b40');return;}
      const mallDoor=board===commercial[7289249]&&w>70||board===commercial[7231589]&&w>60;
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*a,z=Math.min(Math.max(y-2.9,grade(f,u,.38)),top-3.32);
        if(mallDoor&&Math.abs(u)<a*1.1){
          face(f,u,z-.38,a,4.16,.154,ink);
          for(const s of [-1,1]){
            const v=u+s*a*.235;
            face(f,v,z+.066,a*.442,2.87,.198,'#37595d');
            face(f,v,z+1.18,a*.442,.066,.21,brass);
            face(f,u+s*.172,z+.86,.074,.91,.227,ivory);
            box(f,u+s*a*.48,z-.18,.152,3.59,.21,.24,'#c7bea6',metal);
          }
          box(f,u,z+3.12,a,.36,.11,1.8,board[2],brass);
          lit(f,u,z+3.036,a*.97,.092,1.85,warm);
          const p=(i,j)=>{
            const v=u+a*(i/4-.5),d=j*.92;
            return f.at(v,grade(f,v,d)+.09,d);
          };
          for(let i=0;i<4;i++)for(let j=0;j<6;j++){
            m.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),j===4?'#937969':(i+j)%2?'#d8cfbd':'#c8b8a4');
          }
          continue;
        }
        const style=(seed+i*3)%shops.length;
        const [zh,en,c]=shops[style],door=u+(style%2?1:-1)*a*.239;
        face(f,u,z-.34,a,3.62,.064,ink);
        panes(f,u,z+.15,a-.23,2.35,.108,'#99bbc0',a/1.6,1,seed+i);
        face(f,door,z-.03,a*.27,2.47,.121,ink);
        face(f,door,z+.16,a*.23,2.19,.133,'#486671');
        face(f,door,z+.92,a*.23,.064,.148,brass);
        if(a>3.2)display(f,u,z,a,style);
        face(f,u,z+2.4,a-.13,.85,.14,c);
        if(!compact&&n>4&&i%4===1&&Math.abs(u)>8.5&&top-z>5.56)marker(f,u-a*.47,z+3.57,style);
        if(!board||n>=4)sign(f,u,z+2.83,.193,Math.min(a*.89,4.08),.81,zh,en,c);
        box(f,u-a*.475,z-.28,.19,3.63,.09,.21,ivory,'#847e72');
        lit(f,u,z+2.345,a-.34,.065,.22,warm);
        if(!compact&&a>3.2){
          const awning=(i+seed)%3===1,depth=awning?.81:.46;
          m.quad(f.at(u-a*.485,z+2.47,.19),f.at(u+a*.485,z+2.47,.19),
            f.at(u+a*.485,z+2.32,depth),f.at(u-a*.485,z+2.32,depth),awning?c:ivory);
          face(f,u,z+2.21,a*.97,.12,depth,awning?c:metal);
        }
      }
      if(board&&w>6&&top-grade(f)>4.68){
        const a=Math.min(w*.91,15),yy=Math.min(top-.78,Math.max(y,grade(f))+4.37);
        box(f,0,yy-.74,a+.32,1.48,.48,.33,board[2],brass);
        sign(f,0,yy,.829,a,1.37,...board);
        lit(f,0,yy+.68,a,.048,.84,brass);
      }
    }
    function mall(b,f,j,main){
      const t=b.top,w=f.w,green=b.id===7289249;
      const y=Math.max(b.basePD,Math.min(grade(f),t-3.71)),h=t-y;
      if(w<1.6)return;
      const trim=green?'#447471':'#985b45';
      if(h>6){
        panes(f,0,y+4.18,w-.1,h-4.97,.04,'#91adaf',w/2.24,(h-4.8)/3.85,j);
        if(!far){
          for(let v=y+4;v<t-.7;v+=3.74){
            box(f,0,v-.26,w,.48,.067,.44,ivory,'#938679');
            face(f,0,v-.21,w,.12,.519,trim);
          }
          const n=Math.ceil(w/6.4);
          for(let i=0;i<n;i++)box(f,(i+.5-n/2)*w/n,y+3.68,.37,h-3.68,.04,.26,green?metal:ivory);
        }
      }
      face(f,0,t-.53,w,.46,.13,trim);
      arcade(f,y,t,b.id+j,main||w>43?commercial[b.id]:null);
    }
    function tower(b,f,j,palette,mei,k,main){
      const w=f.w,t=b.top,y=b.basePD,lo=(b.base||0)<2,[stone,accent,glazing]=palette;
      const base=lo?Math.max(y,Math.min(grade(f),t-6)):y;
      const z=lo?base+4.03:base+.36,h=t-z-.67;
      if(w<1.2||h<1)return;
      const floors=Math.max(1,Math.round(h/(mei?2.85:3.08))),pitch=h/floors;
      const wide=w>5.35,nob=k==='nob';
      if(w<2.27){
        face(f,0,z,w*.95,h,.023,accent);
        return;
      }
      const bay=wide&&(mei||nob),lift=bay?.285:.056;
      if(bay&&!far)box(f,0,z-.14,w*.89,h+.25,.015,lift-.025,accent,'#a79e88');
      panes(f,0,z,w*(wide?.86:.84),h,lift+.013,glazing,w/(mei?2.07:1.76),floors,j+b.id);
      if(wide){
        face(f,0,z,w*(nob?.14:mei?.112:.067),h,lift+.045,accent);
        face(f,0,t-.68,w,.36,.1,accent);
        if(!far){
          for(const s of [-1,1])face(f,s*w*.424,z-.09,.132,h+.21,lift+.048,stone);
          // Staggered shadow bands on the broader window bays. Use the
          // same texture coordinates and silhouette on mobile.
          const step=mei?1:compact?4:3;
          for(let i=0;i<floors;i+=step){
            const v=z+pitch*i;
            face(f,0,v,w*.912,mei?.86:.18,lift+.076,mei?stone:ivory);
            if(!compact&&i%2===0)ledge(m,f,0,v+(mei?.86:.18),w*.912,lift+.12,stone,lift-.02);
          }
          if(mei&&w>7&&!compact){
            for(let i=j%3;i<floors;i+=5){
              const u=(i%2?1:-1)*w*.325;
              face(f,u,z+pitch*(i+.14),.82,.52,.417,'#c8c4b4');
              face(f,u,z+pitch*(i+.16),.6,.31,.432,'#657574');
            }
          }
        }
      }
      if(lo&&w>=3){
        if(mei&&(main||w>9.5))arcade(f,base,t,b.id+j,null);
        else{
          panes(f,0,y+.19,w*.91,3.25,.08,'#6f8989',w/2,1,j);
          if(!far){
            box(f,0,y+3.51,w,.29,.08,.44,accent);
            lit(f,0,y+3.4,w*.8,.073,.24,warm);
          }
        }
      }
    }
    // The bus islands sit under the shopping centre. Keep the open level
    // between the roadway and the measured underside of the development.
    function terminal(f,y,t,j){
      const w=f.w;
      if(w<1.1)return;
      const h=t-y,n=Math.max(1,Math.round(w/7.5)),span=w/n;
      panes(f,0,y+2,w-.26,h-3,.08,'#7ea3ad',w/2.12,3,j);
      face(f,0,y,w,1.64,.15,'#734b4b');
      face(f,0,t-1,w,.94,.15,ivory);
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*span,low=Math.min(grade(f,u,-.52)-.46,y-1.1);
        if(w>=4)box(f,u,low,.76,y-low,-.94,.74,'#c5b7a6','#948673');
        if(far)continue;
        box(f,u,y+1.63,.46,h-2.39,.11,.44,'#e7ceb6','#ad8778');
        if(w>=4){
          face(f,u,low+1.18,.78,.23,-.18,'#e6aa46');
          lit(f,u,y-.18,span*.63,.1,-1.46,'#ffe4b1');
        }
      }
      if(far)return;
      for(const v of [y+1.43,y+6.27,y+10.98,t-.72]){
        box(f,0,v,w,.35,.05,.66,'#f0d6ba','#907563');
        face(f,0,v-.17,w,.18,.36,'#70403e');
      }
      if(j!==21&&j!==17&&j!==4)return;
      const a=Math.min(w*.79,19);
      sign(f,0,y+.69,.24,a,1.32,...names.terminus);
      sign(f,0,y+8.66,.63,Math.min(a,12),2.26,'盈暉薈','NOB HILL SQUARE','#803f40');
      lit(f,0,y+.046,a,.067,.28,warm);
      if(j===21)for(const offset of [-4,-10]){
        const len=Math.min(13,w*.7),cy=grade(f,0,offset)+.09;
        box(f,0,cy-.14,len,.14,offset-.68,1.36,'#979693','#b6b5ac');
        ledge(m,f,0,cy+.015,len,offset+.68,'#f6c65a',offset+.52);
        box(f,-len*.36,cy,.11,2.5,offset,.12,metal);
        face(f,-len*.36,cy+1.55,.56,.57,offset+.15,ivory);
        face(f,-len*.36,cy+2.12,.72,.46,offset+.16,'#be3833');
        for(const side of [-1,1])box(f,side*len*.18,cy,.085,.92,offset,.1,metal);
        box(f,0,cy+.88,len*.38,.08,offset,.09,metal);
      }
    }
    function lodge(f,b,j,front){
      const w=f.w,y=b.basePD,t=b.top,h=t-y;
      if(w<1.5)return;
      const floors=Math.max(1,Math.round(h/3.72)),pitch=h/floors;
      const n=Math.max(1,Math.round(w/3.35)),a=w/n;
      for(let k=0;k<floors;k++){
        const low=y+pitch*k,veranda=front&&w>10;
        face(f,0,low+.12,w,.22,.06,'#744535');
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*a,door=k===0&&i===Math.floor(n/2)&&front;
          const bot=low+(door?.07:.23)*pitch,v=low+.79*pitch-bot;
          face(f,u,bot-.1,a*.55,v+.22,.079,'#f5dfbe');
          panes(f,u,bot,a*.46,v,.1,'#79938a',2,1,j+i);
          if(far)continue;
          face(f,u,bot,a*.035,v,.122,ivory);
          face(f,u,bot+v*.68,a*.46,.064,.124,ivory);
          for(const s of [-1,1])face(f,u+s*a*.321,bot,a*.112,v,.13,'#3b5d54');
          box(f,u,bot+v+.11,a*.62,.142,.07,.18,'#e2cbaa');
          if(!door)box(f,u,bot-.14,a*.59,.13,.08,.23,ivory);
          if(veranda){
            box(f,u-a*.46,low,.27,pitch-.05,.64,.27,'#ebdfc6','#c3ab91');
            lit(f,u,low+pitch-.45,.31,.115,.77,warm);
            if(k>0)for(let r=0;r<6;r++)face(f,u+a*(r/6-.4),low,.053,.88,.826,'#45665d');
          }
        }
        if(veranda&&!far){
          box(f,0,low+pitch-.35,w,.31,0,1.05,ivory,'#c7aa8b');
          if(k>0)box(f,0,low+.84,w,.1,.72,.17,'#345d52');
        }
      }
      if(front&&signed.has(b.id))sign(f,0,y+pitch-.52,1.09,Math.min(w*.76,7),.94,...names.academy);
    }
    function publicBuilding(b,f,j,k,front){
      const w=f.w,y=b.basePD,t=b.top,h=t-y;
      if(w<1.2||h<1.5)return;
      const [stone,trim]=civic[k],ward=k==='pmh'||k==='kch',park=k==='park';
      const shed=k==='depot'||k==='transfer',sport=k==='sports'||k==='pool';
      const podium=shed?5.86:ward?3.8:3.46;
      const rows=Math.max(1,Math.round((h-podium)/(shed?5:3.7)));
      const bay=Math.max(1,Math.round(w/(shed?8:ward?5.25:6.35))),a=w/bay;
      if(h>podium+.88){
        if(park){
          face(f,0,t-3.85,w,2.85,.068,'#63837b');
          face(f,0,t-2.9,w,.21,.093,metal);
        }else{
          panes(f,0,y+podium,w*.98,h-podium-.77,.047,shed?'#707f82':sport?'#88afc0':'#94adb4',w/(ward?2.3:1.77),rows,j);
          if(!far)for(let i=1;i<rows;i++){
            const v=y+podium+(h-podium-.77)*i/rows;
            face(f,0,v-.15,w,.32,.09,stone);
            if(w>7&&i%3===0)box(f,0,v,w,.21,.04,.26,trim);
          }
        }
      }
      face(f,0,t-.62,w,.58,.13,trim);
      if(!far&&w>3){
        for(let i=0;i<bay;i++){
          const u=(i+.5-bay/2)*a;
          if(shed){
            const street=Math.min(t-6,Math.max(y,grade(f,u)));
            face(f,u,street+.12,a*.91,podium-.46,.35,ink);
            face(f,u,street+.15,a*.82,podium-.89,.37,'#536365');
            for(let n=0;n<5;n++)face(f,u,street+1+n*.83,a*.82,.089,.38,metal);
            if(k==='depot')face(f,u,street+podium-.37,a,.37,.41,trim);
          }else if(park){
            face(f,u,y+.36,a*.85,h*.61,.07,'#879883');
            for(let r=-1;r<2;r++)face(f,u+r*a*.23,y+.54,.145,h*.58,.09,stone);
          }else panes(f,u,y+.17,a*.9,Math.min(3,h-.46),.082,'#71919a',a/1.3,1,i);
          if(h>5)box(f,u-a*.47,y+.08,ward?.44:.27,h-.78,.05,.24,i%4===0?trim:stone);
        }
        if(h>5)box(f,0,y+podium-.34,w,.43,.09,.44,trim,stone);
        if((front||b.id===7207018&&j===29||b.id===7231275&&j===0)&&signed.has(b.id)&&h>3.75){
          const wide=Math.min(w*.88,ward?17:14),v=Math.max(y,Math.min(grade(f,0,.8),t-4.55));
          if(!shed){
            const d=Math.min(wide*.67,7.5);
            box(f,0,v-.21,d,3.38,.17,.42,ink);
            for(const s of [-1,1]){
              face(f,s*d*.2,v+.065,d*.37,2.79,.6,'#50747b');
              face(f,s*d*.2,v+1.25,d*.37,.09,.625,ivory);
              box(f,s*d*.466,v-.2,.25,3.28,.47,.39,stone);
              lit(f,s*d*.413,v+.13,.068,2.86,.66,warm);
            }
          }
          const head=Math.min(t-.87,v+(shed?6.5:3.91));
          box(f,0,head-.88,wide+.15,.21,.08,.98,trim,metal);
          box(f,0,head-.66,wide,1.32,.31,.51,trim);
          sign(f,0,head,.84,wide,1.3,...names[k]);
          lit(f,0,head-.89,wide*.91,.075,1.03,warm);
          if(ward&&w>11){
            box(f,-wide*.36,t-4.66,3.55,3.39,.38,.18,ivory);
            for(const r of [-1,1])face(f,-wide*.36,t-(r>0?3.34:4.16),r>0?2.45:.79,r>0?.79:2.45,.59,'#38888b');
          }
        }
      }
    }
    function gardenTrim(){
      for(const {kind:k,p} of garden){
        if(k==='pond')continue;
        const boat=k==='boat',y=p.reduce((sum,[x,z])=>sum+height(x,z),0)/p.length;
        const e=y+(boat?4:3.45),ff=faces(p);
        const long=ff.reduce((a,f)=>a.w>f.w?a:f),red='#873b2a',green='#205048';
        lid(m,[p],()=>boat?y+1.11:y+.28,'#c2b699');
        for(const f of ff){
          const w=f.w;
          if(w<1.15)continue;
          const n=Math.max(1,Math.round(w/3.18)),a=w/n;
          if(!boat)face(f,0,y-.45,w,.73,.02,'#aba591');
          box(f,0,e-.55,w,.235,.054,.26,green,brass);
          face(f,0,e-.44,w,.056,.33,brass);
          for(let i=0;i<n;i++){
            const u=(i+.5-n/2)*a,c=u-a*.439,low=y+(boat?1.13:.27);
            box(f,c,low,.215,e-low-.28,-.086,.235,red,'#6d3426');
            box(f,c,low-.01,.338,.27,-.146,.34,'#cfc6ac');
            box(f,c,e-.72,.39,.19,-.134,.32,'#c98544');
            const rail=boat||i!==Math.floor(n/2);
            if(rail){
              box(f,u,low+.68,a,.086,.045,.13,boat?ivory:red);
              for(let j=0;j<6;j++)face(f,u+(j-2.5)*a/6,low,.084,.72,.129,boat?ivory:red);
            }
            if(a<1.55)continue;
            if(boat){
              face(f,u,low+.84,a*.83,1.14,-.02,'#3b544f');
              for(let r=-2;r<=2;r++)face(f,u+a*r*.15,low+.84,.054,1.14,.019,red);
              for(let r=0;r<3;r++)face(f,u,low+.98+r*.397,a*.84,.043,.024,'#c9aa75');
              lit(f,u,low+1.94,a*.81,.066,.051,warm);
            }
            for(let j=0;j<5;j++)face(f,u+(j-2)*a/5,e-.511,a*.101,.09,.341,'#ecd082');
            if(!boat||i%2===0){
              const v=u-a*.273;
              box(f,v,e-1.18,.32,.415,.22,.23,'#c83f26',red);
              for(const h of [e-1.218,e-.791])face(f,v,h,.244,.064,.46,brass);
              face(f,v,e-1.42,.043,.22,.42,'#da8d49');
              lit(f,v,e-1.127,.225,.309,.467,'#ff9c50');
            }
          }
          if(!boat)lit(f,0,e-.35,w*.89,.045,.36,warm);
        }
        if(boat){
          const w=long.w;
          box(long,0,e+1.64,w*.52,.16,-long.w*.22,.22,green);
          sign(long,0,e-.49,.404,2.06,.46,'石 舫','','#325949');
        }
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      const k=kind.get(b.id),y=b.basePD,t=b.top;
      if(k==='garden'&&b.id!==7172508)return true;
      m??=shell('荔枝角 · 建築',group,'rooms');
      if(!far)l??=shell('荔枝角 · 夜燈',group);
      if(k==='garden'){
        gardenScene(m,height);
        if(!far)gardenTrim();
        return true;
      }
      const ff=faces(b.p);
      if(k==='station'){
        const spec=mouths[b.id],top=Math.max(t,grade(ff[spec[1]])+3.41);
        if(!far)forecourt(ff[spec[1]],spec[0]);
        HKSSPModels.station(m,l,signs,{...b,top},ff,height,far,spec,'美孚','Mei Foo');
        return true;
      }
      const target=approach[k],mei=k==='meiFoo',home=mei?estate[b.id%4]:homes[k],heritage=k==='academy';
      const wall=home?.[0]||civic[k]?.[0]||(heritage?'#b66246':k==='terminus'?'#c3a18c':'#e2d1b7');
      const score=f=>{
        if(!target)return f.w;
        const [x,,z]=f.at(0,0,0);
        return (f.w<5?-200:0)+Math.min(f.w,35)*.28-Math.hypot(x-target[0],z-target[1]);
      };
      const main=ff.reduce((a,f)=>score(a)>=score(f)?a:f);
      // Recessed roof equipment is inset from the longest wall. Only
      // large elevations get a stair core so the small split ends stay clear.
      if(mei&&main.w>8&&b.p.length>=12){
        const core=Math.min(main.w*.52,7.4);
        box(main,0,t,core,1.86,-3.24,2.73,'#c1b6a1','#928e84');
        box(main,0,t+1.86,core+.18,.19,-3.32,2.89,ivory,'#aaa89e');
        if(!far)for(let i=0;i<4;i++)face(main,0,t+.58+i*.2,core*.62,.11,-.48,'#6a7774');
      }
      roof(m,b,t,heritage?'#a95841':k==='park'?'#78845f':k==='pool'?'#94b3b4':'#bdbab0');
      if(b.id===7235896&&!far)pools(t);
      if(heritage)ridge(m,b.p,t,Math.min(2.25,(t-y)*.24),'#925142');
      if(k==='terminus')roof(m,b,y,'#a2998a');
      for(const [j,f] of ff.entries()){
        let low=y;
        if(!(b.base>2)){
          const n=Math.ceil(f.w/5);
          for(let i=0;i<=n;i++)low=Math.min(low,grade(f,(i/n-.5)*f.w)-.38);
        }
        face(f,0,low,f.w,t-low,0,wall);
        if(f.w<.55)continue;
        if(home)tower(b,f,j,home,mei,k,f===main);
        else if(k==='mall')mall(b,f,j,f===main);
        else if(heritage)lodge(f,b,j,f===main);
        else if(k==='terminus')terminal(f,y,t,j);
        else publicBuilding(b,f,j,k,f===main);
      }
      for(const hole of b.holes||[])for(const f of faces(hole))face(f,0,y,f.w,t-y,0,wall);
      return true;
    }
    return {draw,finish(){m?.finish();l?.finish('night');}};
  }
  return {batch,replaces,owns,exit};
})();
