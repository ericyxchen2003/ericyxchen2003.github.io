// Surveyed halls and podiums supply the outlines, local floor levels and orientation.
window.HKWongTaiSinModels=(()=>{
  const {faces,badge}=HKCoastModels.geometry,sites=HKWongTaiSinSites;
  // Group by surveyed part, including footprints in the earlier Lok Fu sheet.
  const groups={...sites.groups,
    tinwang:[9173122,9174242,9230499],pang:[9043879,9044943],
    tsui:[9043620,9044821,9045130,9059751,9059761,9060638,9061223,9061228,9061346,9061485,9061486,9061491,9069396,9272784],
    garden:[8077144,8227148,8227154,8227155,8227156],
    private:[8232233,8337469,9232230,9232231,9232232,9270234,9270452,9183733,9269637,9260872,9174034,9288895,9281454,9269641,9154198,9119647],
    lion:[9247471,9247472,9247473,9247667,9247668,9247669,9247670,9309647],
    fung:[9174245,9174724,9224228,9224230,9224470,9224890,9288894,9264098,9174721,9174727,9174062,9180628],
    retail:[8243699,8146865,8044712,9044008,9091944,9172892,9337365,8303443,9224887,9310010,9276310,9227292,9266690],
    service:[8237547,9044440,9269253,10111097,9235036,9225572,8260169],
    education:[9045482,9172653,9172891,9337367,8226704,8227158,8227161,9230494,8238157,8111265,8227908,8237546],
    health:[9310607,9337361,9337362,9045414],
    sport:[9043822,9292407,9292413],
    arcade:[8253124,8136268,8334700,8171732,8333370],
    temple:[...sites.groups.temple,8334704],
    annex:[8229252,8229471,8229470,8307707,8171734],
    entrance:[8230130,8237362],shelter:[8229042,8229244,8229248,8077057,8077433,8229253],
    parking:[9045415,9225794]};
  const kinds=new Map(Object.entries(groups).flatMap(([kind,ids])=>ids.map(id=>[id,kind])));
  const main=8044714,owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const ice='#f0eee2',gold='#dfa445',red='#af3027',jade='#23665c',ink='#263c45',stone='#bbb3a2',warm='#ffdc8b';
  function panel(m,f,u,y,w,h,d,tint){
    m?.quad(f.at(u-w/2,y-h/2,d),f.at(u+w/2,y-h/2,d),f.at(u+w/2,y+h/2,d),f.at(u-w/2,y+h/2,d),tint);
  }
  function block(m,f,u,y,d,w,h,depth,color){
    if(!m)return;
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
    const row=z=>corners.map(([a,b])=>f.at(u+a*w/2,y+b*h/2,z));
    const front=row(d+depth/2),back=row(d-depth/2);
    m.quad(...front,color);
    for(let i=0;i<4;i++){const j=(i+1)%4;m.quad(front[i],back[i],back[j],front[j],color);}
    m.quad(...back.reverse(),color);
  }
  function planeForRoof(f,depth){return {at:(u,y,d)=>f.at(u,y,d-depth/2)};}
  function temple(b,m,lit,height,far,adorn){
    const hall=b.id===main,base=b.basePD,top=b.top,span=top-base,eave=top-span*(hall?.46:.32);
    const ring=sites.roofs[b.id]||b.p,side=faces(ring);
    const longest=side.reduce((a,f)=>a.w>f.w?a:f),width=longest.w,depth=Math.min(...side.map(f=>f.w));
    const point=(u,y,v)=>longest.at(u,y,v-depth/2);
    function roof(scale,y,rise){
      const hw=width*.5*scale,hd=depth*.5*scale;
      const ridge=Math.max(.3,hw-hd*.72),lift=Math.min(.95,rise*.27);
      // Each section sweeps from a slightly upswept eave through the concave tile
      // slope. The two hips meet the same ridge as the front and rear faces.
      const rings=[[hw,hd,y,lift],[hw*.91,hd*.80,y+.17*rise,lift*.72],
        [hw*.75+ridge*.25,hd*.45,y+.45*rise,lift*.35],[ridge,.055,y+rise,0]];
      const vertex=([u,v,h,c],i,t)=>{
        const a=[[-u,-v],[u,-v],[u,v],[-u,v]],p=a[i],q=a[(i+1)%4];
        return point(p[0]+t*(q[0]-p[0]),h+c*Math.pow(Math.abs(2*t-1),4),p[1]+t*(q[1]-p[1]));
      };
      if(!m)return;
      for(let i=0;i<4;i++){
        const steps=far?4:i%2===0?30:18;
        for(let j=0;j<steps;j++){
          const u=j/steps,v=(j+1)/steps;
          for(let k=1;k<rings.length;k++){
            const color=hall?(j%3===0?'#d99c35':'#e9b653'):(b.id===8268585?'#668d80':j%3===0?'#698b77':'#739485');
            m.quad(vertex(rings[k-1],i,u),vertex(rings[k-1],i,v),vertex(rings[k],i,v),vertex(rings[k],i,u),color);
          }
          const a=vertex(rings[0],i,u),c=vertex(rings[0],i,v);
          m.quad(a,c,[c[0],c[1]-.28,c[2]],[a[0],a[1]-.28,a[2]],'#655940');
        }
      }
      const line=y+rise;
      const axis=planeForRoof(longest,depth);
      block(m,axis,0,line+.08,0,2*ridge+.7,.42,.48,'#c8872c');
      // Raised ridge ends, finials and thin contrasting runs of glazed tile.
      if(!far){
        for(const k of [-1,1]){
          for(let i=0;i<5;i++)block(m,axis,k*(ridge-.9+i*.38),line+.3+i*i*.054,0,.45,.4,.42,i>2?gold:jade);
          for(let j=0;j<5;j++)block(m,axis,k*(hw-.46-j*.51),y+lift+.26+j*.055,k*(hd-.41-j*.36),.27,.59,.28,gold);
        }
        for(const z of [-1,1])for(let i=0;i<28;i++){
          const u=i/14-1,v=u+1/14;
          const p=t=>point(hw*t,y+lift*t**4,z*hd);
          const a=p(u),b=p(v);
          m.quad(a,b,[b[0],b[1]-.16,b[2]+z*.08],[a[0],a[1]-.16,a[2]+z*.08],gold);
        }
      }
    }
    for(const f of faces(b.p)){
      panel(m,f,0,(base+eave-1.4)/2,f.w,eave-base+1.4,0,'#9c4937');
      panel(m,f,0,eave-.5,f.w,.85,.1,'#46766a');
      if(f.w<2.8)continue;
      const count=Math.max(1,Math.floor(f.w/3.6)),bay=f.w/count;
      for(let i=0;i<count;i++){
        const u=(i+.5-count/2)*bay;
        panel(m,f,u,base+(eave-base)*.43,bay*.72,(eave-base)*.74,.055,'#663c30');
        panel(m,f,u-bay*.4,base+(eave-base)*.45,Math.min(.55,bay*.14),(eave-base)*.92,.14,'#b64c34');
        if(!far){panel(m,f,u,eave-1.6,bay*.67,.38,.13,'#ac9765');lit?.litPanel(f.at,u,eave-1.55,.16,bay*.52,.14,'#eec16c');}
      }
    }
    if(hall){
      roof(1.07,eave,span*.19);
      const hw=width*.385,hd=depth*.38,lo=eave+.20,hi=eave+span*.275;
      const upper=faces([[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([u,v])=>{
        const [x,,z]=point(u,0,v);return [x,z];
      }));
      for(const f of upper){
        panel(m,f,0,(lo+hi)/2,f.w,hi-lo,0,'#934a36');
        const n=Math.max(2,Math.round(f.w/3.1)),bay=f.w/n;
        for(let i=0;i<n;i++)panel(m,f,(i+.5)*bay-f.w/2,hi-.72,bay*.8,.83,.04,'#527b74');
        panel(m,f,0,hi-.18,f.w,.15,.07,'#d0a05b');
      }
      roof(.84,eave+span*.27,span*.19);
      const front=side.filter(f=>f.w>width*.93).sort((a,b)=>b.at(0,0,0)[2]-a.at(0,0,0)[2])[0];
      const landing=base+1.05,beam=eave-.85,porch=1.65;
      block(m,front,0,base-1.25,1.13,width*.97,4.6,2.35,'#b4a58a');
      for(let i=0;i<13;i++){
        const top=landing-.195*(i+1);
        block(m,front,0,top-.88,2.43+.33*i,width*.57,1.76,.34,'#bfb297');
      }
      block(m,front,0,beam,porch,width*1.02,.65,1.22,'#37776c');
      block(m,front,0,beam-.39,porch,width*1.015,.14,1.23,'#d4ab5c');
      for(let i=0;i<6;i++){
        const u=width*(i/5-.5)*.86,h=beam-landing-.27;
        block(m,front,u,landing+.21,porch,.76,.42,.76,'#b6a58c');
        block(m,front,u,landing+.42+h/2,porch,.50,h,.50,'#b53d30');
        block(m,front,u,beam-.45,porch,.98,.45,.81,'#567e72');
      }
      if(!far){
        for(let i=0;i<5;i++){
          const u=width*(i/5-.4)*.86;
          for(const off of [-.72,0,.72])panel(m,front,u+off,landing+2.5,.11,4.4,.09,'#9e764c');
          panel(m,front,u,landing+3.6,2.35,.12,.11,'#bc965b');
        }
        for(const u of [-width*.28,width*.28]){
          block(m,front,u,beam-1.35,porch,.70,.79,.70,'#c75337');
          lit?.litPanel(front.at,u,beam-1.34,porch+.36,.58,.23,'#ffc67e');
        }
      }
      adorn(front,beam,landing,porch,width);
      const wall=faces(sites.dragonWall.slice(0,-1)),wallHeight=height(2379,-5192);
      for(const f of wall){
        panel(m,f,0,wallHeight+1.5,f.w,3,0,'#7d9a93');
        panel(m,f,0,wallHeight+3.02,f.w+.25,.32,.05,'#d1a857');
        if(f.w>7&&!far)for(let i=-4;i<=4;i++)panel(m,f,i*f.w/10,wallHeight+1.65,.88,1.14,.07,i%2?'#b5ad75':'#809ba7');
      }
    }else roof(1.05,eave,top-eave);
  }
  function terminus(b,kind,m,signs,lit,height,far){
    if(kind==='chuk-bus'){
      for(const [x,z] of sites.platforms){
        const ground=height(x,z),axis=faces([[x-3.4,z+.2],[x+3.4,z-.2],[x+3.5,z+1.65],[x-3.3,z+2.05]])[0];
        block(m,axis,0,ground+.04,0,9.8,.22,1.75,'#c4bca5');
        m?.quad(axis.at(-3.6,ground+3.25,-.95),axis.at(3.6,ground+3.25,-.95),axis.at(3.6,ground+3.4,1),axis.at(-3.6,ground+3.4,1),'#abb8ae');
        for(const u of [-2.6,2.6])panel(m,axis,u,ground+1.6,.13,3.2,-.6,'#71827d');
        if(!far){
          block(m,axis,3.95,ground+1.37,-.18,.08,2.64,.08,'#596762');
          block(m,axis,3.95,ground+2.36,-.18,.38,.60,.12,'#b84c3b');
          block(m,axis,0,ground+.6,-.45,2.8,.15,.38,'#868c80');
        }
        if(!far)lit?.litPanel(axis.at,0,ground+3.15,.15,3.8,.12,'#e4dcb6');
      }
      const f=faces(b.p).sort((a,b)=>b.w-a.w)[0];
      if(signs)badge(f,signs,b.basePD+2.4,.2,Math.min(f.w,8),1.2,['竹園邨巴士總站','CHUK YUEN BUS TERMINUS','#446d62']);
      return;
    }
    // The bus hall occupies the street level below the multistorey car park.
    const floor=b.basePD,ceiling=floor+5.3,fs=faces(b.p),front=fs[sites.fronts[b.id]]||fs[0];
    for(const f of fs){
      panel(m,f,0,(ceiling+b.top)/2,f.w,b.top-ceiling,0,'#c9c1ae');
      for(let y=ceiling+1.7;y<b.top-1;y+=3.1)panel(m,f,0,y,f.w*.94,1.35,.04,'#677773');
      if(f.w<3)continue;
      const count=Math.max(1,Math.round(f.w/6.3));
      for(let i=0;i<count;i++)panel(m,f,(i+.5-count/2)*f.w/count,floor+2.65,.62,5.3,-.1,'#bcb6a7');
      if(!far)lit?.litPanel(f.at,0,ceiling-.18,-.5,f.w*.72,.13,'#e7dfbe');
    }
    if(m){
      const ring=b.p.map(([x,z])=>new THREE.Vector2(x,z));
      for(const tri of THREE.ShapeUtils.triangulateShape(ring,[]))for(const y of [ceiling,b.top])m.tri(...tri.map(i=>[ring[i].x,y,ring[i].y]),'#b3afa2');
    }
    if(signs)badge(front,signs,ceiling+.4,.18,Math.min(front.w*.85,16),1.4,['黃大仙巴士總站','WONG TAI SIN BUS TERMINUS','#45645a']);
  }
  const entrances={
    8134419:['B1',2355,-5072],8175000:['B2',2418,-5073],8237362:['B3',2399,-5098],
    8136416:['C1',2363,-5044],8135087:['C2',2389,-5022],8136235:['D1',2585,-5046],
    8134663:['A',2523,-5093],8136001:['E',2539,-5093]
  };
  const addresses={
    8237547:['黃大仙社區中心','WONG TAI SIN COMMUNITY CENTRE',2502,-5001],
    9044440:['竹園社區中心','CHUK YUEN COMMUNITY CENTRE',2472,-5350],
    9269253:['城寨社區會堂','KOWLOON WALLED CITY COMMUNITY HALL',2800,-4861],
    10111097:['黃大仙警署','WONG TAI SIN POLICE STATION',2674,-4780],
    8111265:['黃大仙天主教小學','WONG TAI SIN CATHOLIC PRIMARY SCHOOL',2462,-5001],
    8238157:['黃大仙官立小學','WONG TAI SIN GOVERNMENT PRIMARY SCHOOL',2417,-5000],
    9045482:['聖文德書院','ST. BONAVENTURE COLLEGE',2853,-5550],
    9172891:['聖母書院','OUR LADY’S COLLEGE',2700,-5451],
    9337367:['聖母小學','OUR LADY’S PRIMARY SCHOOL',2649,-5436],
    8226704:['基協中學','CCC KEI HEEP SECONDARY SCHOOL',2418,-4747],
    8227158:['孔教學院大成小學','TAI SHING PRIMARY SCHOOL',2464,-4604],
    8227161:['聖公會基德小學','S.K.H. KEI TAK PRIMARY SCHOOL',2524,-4562],
    9230494:['天主教博智小學','PRICE MEMORIAL CATHOLIC PRIMARY SCHOOL',1739,-5294],
    9310607:['聖母醫院','OUR LADY OF MARYKNOLL HOSPITAL',2675,-5453],
    9337361:['東華三院黃大仙醫院','TWGHS WONG TAI SIN HOSPITAL',2670,-5621],
    9337362:['老人日間醫院','GERIATRIC DAY HOSPITAL',2668,-5597],
    9045414:['王李名珍中醫藥臨床研究服務中心','CHINESE MEDICINE CLINICAL CENTRE',2670,-5665],
    9043822:['竹園體育館','CHUK YUEN SPORTS CENTRE',2422,-5454],
    9292413:['馬仔坑體育館','MA CHAI HANG SPORTS CENTRE',2012,-5358],
    8337477:['龍興公共圖書館','LUNG HING PUBLIC LIBRARY',2352,-4965],
    8243699:['大成街街市','TAI SHING STREET MARKET',2503,-4579],
    8146865:['啟德花園','KAI TAK GARDEN',2467,-4627],
    8044712:['天馬苑商場','TIN MA COURT',1759,-5233],
    9044008:['翠竹商場','TSUI CHUK GARDEN',1980,-5521],
    9091944:['竹園廣場','CHUK YUEN PLAZA',2375,-5445],
    9172892:['竹園街市','CHUK YUEN MARKET',2420,-5350],
    8303443:['新光中心','HSIN KUANG CENTRE',2711,-5133],
    9224887:['豪苑商場','TROPICANA GARDENS',2780,-5143],
    9310010:['現崇山商場','LIONS RISE MALL',2794,-4973],
    9276310:['雙鳳街街市','SHEUNG FUNG STREET MARKET',2813,-5282],
    9227292:['滙豪坊','THE FOREST HILLS',2970,-5490],
    9266690:['秀芳花園','SILVER GARDEN',2930,-5453],
    8253124:['東華三院黃大仙簽品哲理中心','FORTUNE-TELLING AND OBLATION ARCADE',2400,-5079],
    8136268:['黃大仙簽品哲理中心','FORTUNE-TELLING ARCADE',2429,-5092],
    8171732:['嗇色園醫藥局','SIK SIK YUEN CLINIC',2456,-5142],
    8333370:['可悅居','HO YUET HOME',2524,-5127],
    9235036:['黃大仙消防局','WONG TAI SIN FIRE STATION',2771,-5235]
  };
  const colors={
    upper:['#eedfc9','#ad6951'],lower:['#ebdfc9','#8d9978'],tinma:['#f1ded2','#bf7a6d'],
    north:['#eed7ca','#bb7363'],south:['#e4e4d8','#5f9087'],tsui:['#d9e4d4','#439083'],
    tinwang:['#dfded3','#8d969b'],pang:['#e2d8ce','#906955'],garden:['#efe1cc','#b58062'],
    private:['#e6d8cb','#927465'],lion:['#dfe0d8','#446077'],fung:['#e8d4b7','#a25543'],
    education:['#eedec4','#396771'],health:['#e3e7dd','#528684'],service:['#dedac4','#497380'],
    arcade:['#eee0c7','#a6482c'],retail:['#e9e0d0','#8d4030'],sport:['#e0e6e1','#438598'],parking:['#c8c4b5','#597077']
  };
  function frontFace(list,x,z){
    let result,score=-Infinity;
    for(const f of list){
      const [a,,b]=f.at(0,0,0),[nx,,nz]=f.at(0,0,1),d=Math.hypot(x-a,z-b);
      const s=27*((nx-a)*(x-a)+(nz-b)*(z-b))/(d||1)+Math.min(20,f.w)-d-(f.w<4?32:0);
      if(s>score){score=s;result=f;}
    }
    return result;
  }
  const grounds=[
    [2476,-5127,'gate'],[2409,-5162,'court'],[2446,-5162,'pool'],
    [2564,-5106,'square'],[2400,-4610,'park'],[2482,-4920,'garden'],[1930,-5340,'pitch']
  ];
  function allot(stream){
    for(const row of grounds)(stream.bucket(row[0],row[1]).wtsSites??=[]).push(row);
  }
  function clearTree(x,z){
    return x>1888&&x<1972&&z> -5398&&z< -5282||
      x>2357&&x<2494&&z> -5203&&z< -5117||x>2521&&x<2603&&z> -5132&&z< -5080||
      x>2389&&x<2411&&z> -4636&&z< -4598||x>2471&&x<2495&&z> -4931&&z< -4909;
  }
  function batch(group,signs,height,far=false){
    const {shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,block:box,plane,pitch}=HKJordanModels.geometry;
    let m,l,homes;
    const init=()=>m??=shell('黃大仙 • 竹園',group,'rooms');
    function glow(...args){if(!far)rect(l??=shell('黃大仙 • 夜燈',group),...args);}
    const lit={litPanel(at,u,y,d,w,h,c){glow({at},u,y-h/2,w,h,d,c);}};
    function lantern(f,u,y,d,r){
      if(far)return;
      block(m,f,u,y+r*1.6,d,.045,r*1.15,.045,ink);
      for(const k of [-1,1])block(m,f,u,y+k*r,d,1.18*r,.29*r,1.15*r,gold);
      block(m,f,u,y,d,1.92*r,1.83*r,1.6*r,'#cf3823');
      for(const k of [-1,0,1])glow(f,u+k*r*.55,y-r*.82,.08*r,r*1.63,d+.83*r,'#ffae54');
      block(m,f,u,y-r*1.47,d,r*.18,r*.83,r*.18,gold);
    }
    function adorn(f,beam,landing,d,w){
      // The projecting red columns have brackets at both sides of each bay.
      const y=beam+2.55;
      for(let i=0;i<6;i++){
        const u=w*(i/5-.5)*.86;
        block(m,f,u,beam+.18,d,1.65,.32,1.46,jade);
        if(far)continue;
        for(let k=0;k<3;k++)block(m,f,u,beam-.85+k*.25,d+.08,.82+k*.38,.112,1.19+k*.12,k===1?gold:'#214f58');
        block(m,f,u,landing+.72,d,.66,.14,.64,gold);
        block(m,f,u,landing+.36,d,.87,.63,.87,ice);
      }
      for(const k of [-1,1]){
        const u=k*w*.086;
        box(m,f,u,landing+.7,.53,beam-landing-1.41,d+.28,.11,'#532820');
        for(let j=0;j<6;j++)rect(m,f,u,landing+1+j*.55,.19,.14,d+.41,gold);
        lantern(f,k*w*.334,beam-1.56,d+.47,.49);
      }
      box(m,f,0,y-1,9.6,2.26,-.04,.39,gold);
      box(m,f,0,y-.89,9.38,2.04,.35,.05,'#6e1918');
      label(signs,f,0,y+.1,.425,8.8,1.84,'赤松黃仙祠','','#6e1918','#ffdc81');
      label(signs,f,0,beam-.11,d+.70,5,.98,'大　殿','','#264e4a','#ffd97c');
      for(let k=0;k<5&&!far;k++){
        const u=(k-2)*w*.172;
        for(let j=-4;j<=4;j++)rect(m,f,u+j*.33,landing+.32,.062,4.02,.26,'#ca793e');
        for(let j=0;j<5;j++)rect(m,f,u,landing+.55+j*.77,2.95,.049,.28,gold);
        glow(f,u,beam-.7,3.14,.1,.79,warm);
      }
    }
    // Swept tiled cap over each bay. Keep the opening under the lintels clear.
    function cap(f,u,y,w,d,depth,c){
      const at=(x,k,side)=>f.at(u+x*w*(.5-k*.105),y+.68*k*k+.52*Math.pow(Math.abs(x),4)*(1-k*.62),d+side*depth*(1-k));
      const n=far?6:20;
      for(const side of [-1,1])for(let i=0;i<n;i++){
        const a=2*i/n-1,b=a+2/n;
        for(const k of [0,.5])m.quad(at(a,k,side),at(b,k,side),at(b,k+.5,side),at(a,k+.5,side),i%3?c:'#bd812a');
        const p=at(a,0,side),q=at(b,0,side);
        m.quad(p,q,[q[0],q[1]-.21,q[2]],[p[0],p[1]-.21,p[2]],'#914025');
      }
      block(m,f,u,y+.78,d,w*.82,.19,.24,gold);
      for(const k of [-1,1])block(m,f,u+k*w*.4,y+1.02,d,.2,.55,.24,gold);
    }
    function gate(f,y){
      for(const k of [-8.4,-4,4,8.4]){
        const h=Math.abs(k)>5?5.1:7.65;
        block(m,f,k,y+.09,0,1.51,2.05,1.75,stone);
        block(m,f,k,y+h/2,0,.68,h,.72,red);
        for(const [a,w,c] of [[1,1.13,ice],[1.3,.83,gold],[h-.48,1.27,jade],[h-.23,1.86,gold]])
          block(m,f,k,y+a,0,w,.16,1,c);
      }
      for(const u of [-6.2,0,6.2]){
        const h=u?5.05:7.24,w=u?5.76:10.53;
        block(m,f,u,y+h-.66,0,w*.91,1.4,.61,jade);
        for(const a of [0,.3,1.3])block(m,f,u,y+h-a,0,w*.95,.105,.8,a===.3?gold:red);
        cap(f,u,y+h+.16,w,0,1.3,'#e5ae38');
        if(!u){
          block(m,f,0,y+h-.74,.41,6.8,1.75,.18,gold);
          label(signs,f,0,y+h-.74,.52,6.51,1.52,'嗇色園黃大仙祠','','#882723','#ffe091');
        }
        for(const k of [-1,1])lantern(f,u+k*(u?1.44:2.98),y+h-2.21,.3,.39);
      }
    }
    function windows(f,y,w,h,id,step=3.35){
      rect(m,f,0,y,w,h,.026,'#587482',glass(Math.max(1,Math.round(w/2.06)),Math.max(1,Math.round(h/step)),id));
    }
    function door(f,y,u,w,cn,en,accent){
      if(far||w<2.9)return;
      box(m,f,u,y-.36,w,4.55,.084,.13,ink);
      const n=Math.max(2,Math.round(w/1.65)),b=w/n;
      for(let i=0;i<n;i++){
        const x=u-w*.5+(i+.5)*b;
        rect(m,f,x,y+.03,b-.11,2.93,.245,i===n>>1?'#1f333b':'#44616b');
        rect(m,f,x,y+2.31,b-.11,.47,.26,'#647e80');
        rect(m,f,x,y+.11,b-.11,.13,.26,stone);
        if(Math.abs(i-n/2+.5)<1.1)rect(m,f,x,y+.88,.058,.63,.27,ice);
      }
      box(m,f,u,y+2.95,w+.3,.19,.17,1.16,accent,stone);
      glow(f,u,y+2.91,w*.94,.064,1.29,warm);
      box(m,f,u,y+3.15,w,1.26,.15,.23,accent);
      label(signs,f,u,y+3.78,.404,Math.min(w-.15,Math.max(6.7,cn.length*1.35)),1.22,cn,en,accent);
    }
    function mtr(f,y,w,ref,u=0){
      if(far)return;
      const span=Math.min(w,5.44);
      box(m,f,u,y-.21,span,3.2,.048,.18,ink);
      for(let i=0;i<5;i++)rect(m,f,u,y+i*.119,span*.9,.064,.245,'#89969b');
      for(const a of [-1,1])rect(m,f,u+a*span*.43,y,.09,2.72,.25,ice);
      box(m,f,u,y+2.66,span+.18,.14,.16,.67,stone);
      glow(f,u,y+2.61,span*.93,.055,.8,warm);
      const s=Math.max(1.04,span*.21);
      label(signs,f,u-s/2,y+3.18,.266,span-s,.82,'黃大仙站','Wong Tai Sin','#9c1b32');
      label(signs,f,u+(span-s)/2,y+3.18,.266,s,.82,ref,'','#1d354d');
    }
    // The red frame and returning key pattern wrap both sides of Lung Cheung Road.
    function fret(f,u,y,s){
      const t=s*.088,d=.246;
      const stroke=(x,z,w,h)=>rect(m,f,u+x*s,y+z*s,w*s,h*s,d,'#c63028');
      stroke(0,.89,1,.088);stroke(-.456,0,.088,.89);stroke(.456,.22,.088,.67);
      stroke(.09,.22,.81,.088);stroke(-.27,.22,.088,.47);
      stroke(0,.61,.5,.088);stroke(.196,.42,.088,.21);
      rect(m,f,u,y+.058*s,s,t*.55,.249,'#e27649');
    }
    function mall(b,f,i,base,y,north){
      const top=b.top,w=f.w,H=top-y;
      const main=north&&b.id===8138461||!north&&b.id===8264132;
      const highway=north?[27,33,35,37].includes(i):[0,29,31,33].includes(i);
      const entry=main&&(north?[35,37,4].includes(i):[8,16,20,25,0].includes(i));
      rect(m,f,0,base,w,top-base,0,'#dcd5c3');
      if(w<2||H<3)return;
      const doorY=Math.min(4.9,H*.59);
      windows(f,y,w-.17,doorY,i,5);
      if(!main||H<6)return;
      const band=top-Math.min(H*.43,6.4);
      rect(m,f,0,y+doorY,w,band-y-doorY,.048,'#b22e24');
      rect(m,f,0,band,w,top-band,.064,'#f1edde');
      rect(m,f,0,top-.33,w,.33,.13,'#7b2721');
      const middle=band-y-doorY;
      if(middle>1){
        const n=Math.max(1,Math.round(w/8.5));
        for(let j=0;j<n;j++){
          const u=(j+.5-n/2)*w/n;
          rect(m,f,u,y+doorY+.36,w/n-.45,middle-.72,.072,highway&&j%3===1?'#d0462e':'#922832');
          if(!far&&w/n>4){
            for(const k of [-1,0,1])rect(m,f,u+k*.26*w/n,y+doorY+.1,.14,middle-.2,.096,'#ee7551');
            glow(f,u,y+doorY+.06,w/n-.5,.095,.135,'#ff8956');
          }
        }
      }
      if(far||w<3)return;
      const n=Math.max(1,Math.ceil(w/5.6));
      for(let j=0;j<n;j++){
        const x=(j+.5-n/2)*w/n;
        rect(m,f,x-w/n*.48,y,.29,doorY,.092,ice);
        if(w>6)fret(f,x,band+.19,Math.min(w/n-.15,top-band-.55));
      }
      box(m,f,0,y+doorY-.12,w,.22,.135,.42,'#69312d');
      if(entry){
        const end=north?'北館':'南館',name=north?'NORTH':'SOUTH';
        const s=Math.min(w*.77,18),u=0;
        door(f,y,u,s,'黃大仙中心　'+end,'TEMPLE MALL   '+name,'#9b2526');
        if(middle>2.4){
          const h=Math.min(middle-.7,4.05),a=y+doorY+middle*.49;
          box(m,f,u,a-h*.55,s+.44,h*1.1,.22,.27,ice);
          label(signs,f,u-h*.5,a,.51,s-h,h,'黃大仙中心','TEMPLE MALL','#9e2021','#fff1cf');
          label(signs,f,u+(s-h)*.5,a,.51,h,h,end,name,'#791b1f');
          glow(f,u,a-h*.55,s,.07,.48,warm);
        }
        if(i===20){mtr(f,y,5.6,'D2',-14.0);mtr(f,y,5.6,'D3',15.8);}
      }
      if(highway&&w>44&&middle>3.2){
        for(const k of [-1,1]){
          const x=k*w*.34,h=Math.min(middle-.62,6.8);
          box(m,f,x,y+doorY+.26,9.6,h,.17,.19,ink);
          label(signs,f,x,y+doorY+.26+h/2,.38,9.26,h-.35,k<0?'茗　茶':'佳　餚',k<0?'T E A':'D I N E',k<0?jade:'#bc5a34');
        }
      }
    }
    function shelter(b){
      const [x,z]=b.p.reduce(([a,c],[v,w])=>[a+v/b.p.length,c+w/b.p.length],[0,0]);
      const pavilion=b.id===8229253,walk=b.id!==8077057&&b.id!==8077433&&!pavilion;
      const n=walk?4:8,r=pavilion?7.5:walk?5.1:b.id===8077057?4.4:6.5;
      const top=b.top,y=top-(walk?.54:pavilion?3:1.3),base=height(x,z);
      const p=(i,radius,h)=>[x+Math.cos((i+.5)*Math.PI*2/n)*radius,h,z+Math.sin((i+.5)*Math.PI*2/n)*radius*(walk?.59:1)];
      const f=plane(x,z,0,1,1);
      for(let i=0;i<n;i++){
        const a=p(i,r,y),b=p(i+1,r,y),c=p(i,r*.65,y+(top-y)*.25),e=p(i+1,r*.65,y+(top-y)*.25);
        m.quad(a,b,e,c,walk?'#899393':jade);
        m.tri(c,e,[x,top,z],i%2?'#547e72':'#39665c');
        m.quad(a,b,p(i+1,r,y-.24),p(i,r,y-.24),walk?stone:gold);
        const [u,,v]=p(i,r*.79,0);
        block(m,f,u-x,(base+y)/2-.52,v-z,.34,y-base+1.05,.34,walk?stone:red);
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const id=b.id,k=kinds.get(id),fs=faces(b.p),y=b.basePD,top=b.top,h=top-y;
      if(k==='temple'){temple(b,m,lit,height,far,adorn);return true;}
      if(k==='shelter'){shelter(b);return true;}
      if(k==='bus'||k==='chuk-bus'){
        terminus(b,k,m,null,lit,height,far);
        const f=frontFace(fs,k==='bus'?2576:2317,k==='bus'?-5001:-5450);
        if(!far)label(signs,f,0,y+(k==='bus'?5.94:2.47),.27,Math.min(13.8,f.w),1.3,k==='bus'?'黃大仙巴士總站':'竹園邨巴士總站','BUS TERMINUS',jade);
        if(k==='bus')return true;
      }
      // A glazed ventilation shaft is distinct from a passenger stair.
      const metro=k==='station'||id===8237362;
      const ref=entrances[id],address=addresses[id];
      const front=ref?frontFace(fs,ref[1],ref[2]):address?frontFace(fs,address[2],address[3]):fs.reduce((a,b)=>a.w>b.w?a:b);
      const home=['upper','lower','north','south','pang','tinma','tinwang','tsui','private','garden','lion','fung'].includes(k);
      const old=k==='fung'||k==='arcade',shop=k==='retail'||old,parking=k==='parking';
      const [wall,accent]=k==='lower'&&h>93?['#eaddcb','#628298']:colors[k]||['#d4d6cc','#51676b'];
      roof(m,b,top,k==='arcade'?'#638479':k==='sport'?'#91a8af':'#b5b5a9');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y-.4,f.w,h+.4,0,wall);
      if(id===8230130){
        const f=plane(2399,-5153,.31,.9507,6);
        block(m,f,0,y-1.85,0,5.2,4.04,13.3,stone);
        for(const side of [-2.18,2.18])for(const depth of [-5.88,-2,2,5.88])
          block(m,f,side,(top+y)/2,depth,.32,top-y,.32,red);
        cap(f,0,top,6,0,6.5,gold);return true;
      }
      for(const [i,f] of fs.entries()){
        const w=f.w,[x,,z]=f.at(0,0,.25),gy=b.base?y:height(x,z);
        const [ax,,az]=f.at(-w/2,0,0),[bx,,bz]=f.at(w/2,0,0);
        const base=b.base?y-.038:Math.min(y,gy,height(ax,az),height(bx,bz))-.61;
        if(k.startsWith('mall-')){mall(b,f,i,base,gy,k==='mall-north');continue;}
        if(k==='annex'){
          // Service kiosks on the east edge of the plaza and beside the paifang.
          const trim=id===8171734?red:jade;
          rect(m,f,0,base,w,top-base,0,stone);
          rect(m,f,0,top-.44,w,.44,.08,trim);
          if(w>1.6&&!far){
            rect(m,f,0,top-1.73,w*.83,1.05,.032,ink);
            for(let j=0;j<5;j++)rect(m,f,0,top-1.7+j*.205,w*.84,.08,.06,trim);
          }
          continue;
        }
        if(metro){
          rect(m,f,0,base,w,top-base,0,'#9caeaf');
          if(!ref||h>5){
            rect(m,f,0,top-h*.7,w*.91,h*.63,.036,ink);
            if(!far)for(let j=0;j<7;j++)rect(m,f,0,top-h*(.66-.08*j),w*.94,.18,.08,stone);
          }
          rect(m,f,0,top-.32,w,.32,.12,'#6b8288');
          if(ref&&f===front)mtr(f,Math.min(gy,top-3.1),w-.2,ref[0]);
          continue;
        }
        if(w<2.36||h<2.4){
          rect(m,f,0,base,w,top-base,0,(i%3||!home)?wall:accent);continue;
        }
        const lobby=Math.min(top,b.base?y:Math.max(y,gy)+Math.min(4.3,h*.43));
        const rows=Math.max(1,Math.round((top-lobby)/(home?2.9:3.52)));
        rect(m,f,0,base,w,lobby-base,0,shop||parking?ink:wall);
        if(parking){
          rect(m,f,0,lobby,w,top-lobby,0,'#485458');
          for(let j=0;j<rows;j++)rect(m,f,0,lobby+j*(top-lobby)/rows,w,1.1,.046,wall);
          continue;
        }
        if(home){
          const cols=Math.max(1,Math.round(w/2.72));
          homes??=shell('黃大仙 • 住宅窗格',group,'rooms');
          rect(homes,f,0,lobby,w,top-lobby,.026,wall,glass(cols,rows,id+i));
        }else windows(f,lobby,w,top-lobby,id+i);
        const pier=Math.min(w*.15,home&&w>6?.62:.39);
        rect(m,f,(w-pier)/2,lobby,pier,top-lobby,.065,accent);
        if(!far||w>6)rect(m,f,(pier-w)/2,lobby,pier,top-lobby,.067,wall);
        rect(m,f,0,top-.81,w,.81,.089,wall);
        if(w>6){
          const n=Math.ceil(w/(home?7.65:9.32));
          for(let j=1;j<n;j++)rect(m,f,(j/n-.5)*w,lobby,pier*.63,top-lobby,.069,j%2?wall:accent);
          if(!far){
            const stride=k==='lion'?6:home?5:1;
            for(let j=0;j<rows;j+=stride){
              const a=lobby+(top-lobby)*j/rows;
              rect(m,f,0,a,w,Math.min(top-a,home?.38:.81),.082,j%2?wall:accent);
            }
            if(k==='lion'||k==='health'||k==='education')
              for(let j=0;j<rows;j+=k==='lion'?4:1)ledge(m,f,0,lobby+(top-lobby)*j/rows,w,.4,ice);
          }
        }
        if(far)continue;
        if(k==='arcade'&&w>5){
          block(m,f,0,top-.38,.34,w,.43,1.12,jade);
          block(m,f,0,top-.61,.63,w,.13,.55,gold);
          for(let j=0,n=Math.floor(w/3);j<n;j++){
            const u=(j+.5-n/2)*w/n;
            box(m,f,u,gy-.25,.26,top-gy,.13,.19,red);
            lantern(f,u+.58,gy+2.41,.59,.29);
          }
        }
        if(shop&&!b.base&&w>4&&top>gy+3.1){
          const n=Math.max(1,Math.round(w/4.7)),a=w/n;
          for(let j=0;j<n;j++){
            const u=(j+.5-n/2)*a,c=[jade,'#9d352c','#405378','#ae6431'][(j+id)%4];
            rect(m,f,u,gy,a-.29,2.65,.086,j%2?'#35535a':'#516c6b');
            rect(m,f,u,gy+2.68,a-.12,.77,.1,c);
            for(const d of [-.32,0,.32])rect(m,f,u+a*d,gy,.063,2.62,.109,stone);
            if(old&&w>5&&f!==front&&f.w>5.4&&a>3.45){
              const title=(k==='arcade'?['香燭','簽品','香品']:['茶餐廳','藥房','冰室','餅家'])[(j+i+id)%(k==='arcade'?3:4)];
              label(signs,f,u,gy+3.065,.117,a-.4,.73,title,'',c);
            }
          }
        }
        if(f!==front||w<3||top-gy<3.2)continue;
        if(id===9235036){
          const count=Math.max(2,Math.floor(w/4.7));
          for(let j=0;j<count;j++){
            const u=(j+.5-count/2)*w/count;
            rect(m,f,u,gy-.05,w/count-.32,4.3,.11,'#aa352d');
            rect(m,f,u,gy+1.8,w/count-.61,.59,.14,ink);
          }
          label(signs,f,0,gy+5,.17,13.2,1.4,...address.slice(0,2),'#992726');
        }else if(address){
          const span=Math.min(w*.94,Math.max(11,address[0].length*1.59));
          const color=k==='health'?'#903a31':k==='education'?jade:accent;
          door(f,gy,0,span,...address.slice(0,2),color);
          if(k==='health'||k==='sport'){
            box(m,f,0,gy+4.5,span+.37,.42,.22,2.4,color,ice);
            for(const k of [-1,1])box(m,f,k*(span*.5-.29),gy-.5,.28,5.01,2.29,.28,ice);
            if(k==='health'){
              rect(m,f,0,gy+5.26,2.54,2.54,.18,ice);
              for(const axis of [0,1])rect(m,f,0,gy+6.53-(axis?.94:.26),axis?.52:1.88,axis?1.88:.52,.22,red);
            }
          }
        }else if(home&&b.n&&!b.base&&w>5){
          door(f,gy,0,Math.min(8,w*.86),b.n,b.en||'',accent);
        }
      }
      return true;
    }
    function ground([x,z,key]){
      init();
      const y=height(x,z),f=plane(x,z,0,1,1);
      function surface(u,v,w,h,c,lift=.16){
        const n=Math.ceil(w/3.2),k=Math.ceil(h/3.2);
        function p(i,j){
          const a=x+u+w*(i/n-.5),b=z+v+h*(j/k-.5);
          return [a,height(a,b)+lift,b];
        }
        for(let i=0;i<n;i++)for(let j=0;j<k;j++)m.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),c);
      }
      function ring(r,s,c,h=.21,n=40){
        function p(i,r){
          const a=x+r*Math.cos(i*2*Math.PI/n),b=z+r*Math.sin(i*2*Math.PI/n);
          return [a,height(a,b)+h,b];
        }
        for(let i=0;i<n;i++)m.quad(p(i,r),p(i+1,r),p(i+1,s),p(i,s),c);
      }
      function sign(u,v,cn,en,color=jade){
        if(far)return;
        const b=height(x+u,z+v);
        block(m,f,u,b+.55,v,7.3,1.85,.39,stone);
        label(signs,f,u,b+1.11,v+.214,7,1.16,cn,en,color);
      }
      if(key==='gate'){
        surface(-1,4,25,14,'#c9beac');
        gate(f,y);
        for(const k of [-1,1]){
          block(m,f,k*10,y+.33,0,3.2,2.3,1.09,'#a8392a');
          cap(f,k*10,y+1.52,3.66,0,1.13,jade);
        }
      }else if(key==='court'){
        surface(2,1,29,22,'#c0b6a6');
        surface(4,2,6,21,'#d5cbbb',.215);
        if(far)return;
        // Bronze incense burner and stone balustrade either side of the steps.
        const at=(j,r,h)=>f.at(5+Math.sin(j*Math.PI/6)*r,y+h,Math.cos(j*Math.PI/6)*r);
        for(let j=0;j<12;j++)for(const [a,b,c,d] of [[.9,.64,-.65,.42],[.64,1.22,.42,1.32],[1.22,1.28,1.32,1.46]]){
          m.quad(at(j,a,c),at(j+1,a,c),at(j+1,b,d),at(j,b,d),j%2?'#856a42':'#715b3f');
        }
        for(const side of [-1,1])for(let i=0;i<9;i++){
          const u=side*12+2,v=i*2.41-10,h=height(x+u,z+v);
          block(m,f,u,h+.26,v,.31,1.61,.31,ice);
          block(m,f,u,h+.98,v,.43,.17,.43,ice);
          if(i<8)block(m,f,u,h+.58,v+1.2,.22,.29,2.49,stone);
        }
      }else if(key==='pool'){
        ring(0,4.5,'#569b95',.28);ring(4.5,4.84,'#dfccaa',.34);
        block(m,f,0,y+.3,0,1.12,1.32,1.12,stone);
      }else if(key==='pitch'){
        pitch(m,height,far,ice,red,x,z,.005,74.9,108.4);
        sign(-30,56,'馬仔坑遊樂場','MA CHAI HANG RECREATION GROUND');
      }else if(key==='square'){
        surface(-2,0,77,41,'#ccbdab');
        surface(-1,18,69,9,'#ad8065',.205);
        ring(11.6,12.9,ice,.25);
        if(far)return;
        for(let i=-3;i<=3;i++)surface(i*10,0,.36,39,'#a6886d',.22);
        for(const v of [-16,-10,10,16])surface(-2,v,74,.32,'#ad8065',.235);
        // Planter benches along the western and northern margins.
        for(const [a,b] of [[-32,9],[-32,-6],[-23,-16],[-13,-16],[0,-16],[12,-16]]){
          const h=height(x+a,z+b);
          block(m,f,a,h+.38,b,6.9,.58,1.8,'#c8b49e');
          block(m,f,a,h+.68,b,6.4,.47,1.54,'#557744');
          block(m,f,a,h+.58,b+1.19,5.6,.16,.66,'#864f39');
          for(const k of [-1,1])block(m,f,a+k*2.32,h+.33,b+1.19,.17,.52,.42,ink);
        }
        // Stepped motif recalling the neighbourhood's brick arch installation.
        for(let i=0;i<22;i++){
          const a=i*Math.PI/21;
          block(m,f,20+3.4*Math.cos(a),y+.88+3.4*Math.sin(a),5,.72,.73,1.12,[red,gold,jade][Math.floor(i/4)%3]);
        }
        for(const side of [-1,1])block(m,f,20+side*3.4,y+.12,5,.83,1.36,1.15,jade);
        sign(20,6.5,'黃大仙廣場','WONG TAI SIN SQUARE','#a53125');
      }else{
        const park=key==='park';
        ring(0,11,'#c9b293',.16);
        ring(10,10.57,'#906552',.215);
        ring(5.9,6.4,ice,.215);
        if(park){
          surface(-1,-12,5,9,stone);
          sign(-5,-10,'黃大仙文化公園','WONG TAI SIN CULTURAL GARDEN');
        }else sign(-1,11,'龍趣園','LUNG TSUI YUEN');
        for(const u of [-1,1]){
          const a=height(x+u*8.7,z);
          block(m,f,u*8.7,a+.18,0,1.37,.83,7.2,stone);
          block(m,f,u*8.7,a+.82,0,1.33,.58,7.1,'#54804c');
        }
      }
    }
    return {draw,finish(rows){
      for(const row of rows||[])ground(row);
      m?.finish();homes?.finish(false,group?apartmentFinish():null);l?.finish('night');
    }};
  }
  return {owns,replaces,batch,allot,clearTree};
})();
