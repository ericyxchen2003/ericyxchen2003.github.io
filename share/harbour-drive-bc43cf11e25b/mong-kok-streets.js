/* Original street elevations, displays and bridge sections, in local survey metres. */
window.HKMongKokStreets=(()=>{
  const data=window.HKMongKokPlaces;
  {
    // The two walkways are the pavements of the reservoir road bridge.
    // Set both on the abutments. Do not grow synthetic stairs over the cutting.
    const fit=window.HKFootbridgeFit;
    // Tai Hang's regraded fork also raised the foot of its west stair.
    const west=fit?.access.find(a=>a.id==='779615184:access:0');
    if(west&&window.HKKennedyTown?.terrain.taiHangFork)
      west.levels[1]=HKKennedyTown.terrain.taiHangFork(...west.p[1],14.309)+.04;
    if(fit&&window.HKKennedyTown)for(const b of data.bridges){
      const side=b.id==='1008851819'?-1:b.id==='1008851820'?1:0;
      if(!side)continue;
      fit.access=fit.access.filter(a=>!a.id.startsWith(b.id+':'));
      b.w=1.84;
      b.p=b.p.map(([x])=>[x,4306.9+.0792*(x-2390.1)+side*4.94]);
      b.levels=b.p.map(([x,z])=>203.55+.00803*(x-2395.1)-.09968*(z-4307.3));
      fit.ways[b.id]={posts:[],levels:b.levels};
    }
  }
  const catalogs={
    sspPC:[['電腦硬件','PC HARDWARE'],['主機板・記憶體','COMPONENTS']],
    sspParts:[['音響維修','HI-FI REPAIR'],['電子零件','RADIO PARTS'],['二手唱片','RECORDS']],
    sspCafe:[['手沖咖啡','COFFEE ROASTERS'],['版畫小室','PRINT STUDIO'],['生活選物','DESIGN GOODS']],
    sspFood:[['豬潤麵','NOODLE SHOP'],['豆腐花','TOFU PUDDING'],['咖央多士','KAYA TOAST'],['蝦籽撈麵','SHRIMP ROE NOODLES']],
    fabric:[['成衣批發','GARMENT WHOLESALE'],['針織時裝','KNITWEAR'],['服裝陳列室','FASHION SHOWROOM'],['布辦行','FABRIC SAMPLES']],
    sspFabric:[['布辦・花邊','FABRIC & LACE'],['鈕扣行','BUTTONS'],['皮革材料','LEATHER GOODS']],
    thai:[['泰式船麵','ก๋วยเตี๋ยวเรือ'],['泰國雜貨','THAI GROCERIES'],['泰式甜品','THAI DESSERTS'],['泰式燒烤','THAI GRILL']],
    kcFood:[['潮州打冷','CHIU CHOW KITCHEN'],['越式河粉','PHỞ'],['清真咖喱','HALAL CURRY'],['糖水舖','DESSERTS'],['泰國菜館','THAI KITCHEN']],
    food:[['港式茶餐廳','CHA CHAAN TENG'],['韓式小館','KOREAN KITCHEN'],['台式小食','TAIWANESE SNACKS'],['日式食堂','JAPANESE KITCHEN'],['燒味飯店','ROAST MEATS'],['街坊漢堡','BURGER CAFE']],
    sport:[['跑步專門','RUNNING'],['街場波鞋','COURT SHOES'],['運動用品','SPORTS CLUB']],
    electronics:[['影音專門','HI-FI AUDIO'],['數碼相機','CAMERA SHOP'],['潮流服飾','STREET WEAR'],['街頭小食','SNACK BAR']],
    ladies:[['時裝小店','FASHION'],['手袋飾物','ACCESSORIES'],['布藝精品','MARKET GOODS']],
    fish:[['熱帶魚','TROPICAL FISH'],['水族世界','AQUARIUM'],['水草專門','AQUASCAPE']],
    flower:[['鮮花花藝','FLORIST'],['四季花舍','FLOWER SHOP'],['園藝盆栽','PLANT SHOP']],
    seafood:[['海味批發','DRIED SEAFOOD'],['鮑參魚肚','DRIED ABALONE'],['蝦米乾貨','DRIED SHRIMP']],
    antiques:[['瓷器古玩','PORCELAIN'],['古玩字畫','ANTIQUES & ART'],['舊物小舖','CURIOS']],
    exchange:[['外幣找換','MONEY EXCHANGE'],['外匯找換','EXCHANGE']],
    herbs:[['參茸藥材','GINSENG & HERBS'],['南北藥行','CHINESE HERBS'],['海味乾貨','DRIED SEAFOOD']],
    nightlife:[['酒廊','COCKTAIL BAR'],['音樂吧','LIVE MUSIC'],['小餐館','BISTRO']],
    tktFood:[['糖水','SWEET SOUP'],['粥粉麵飯','NOODLES'],['冰室','CAFE'],['海味辦館','DRIED SEAFOOD'],['蛋撻西餅','BAKERY']],
    tktTools:[['五金批發','HARDWARE'],['船舶電器','MARINE ELECTRIC'],['電工材料','ELECTRICAL'],['機械工具','TOOLS']],
    local:[['涼茶','HERBAL TEA'],['士多','PROVISIONS'],['麵包西餅','BAKERY']],
    nathan:[['金銀珠寶','JEWELLERY'],['鐘錶行','WATCHES'],['冰室','BING SUTT'],['書報雜誌','BOOKS']]
  };
  const palette=['#b84636','#19675d','#305778','#946039','#706188','#303b46','#a85161'];
  const axes=(x,z,a)=>(u,y,v)=>[x+Math.cos(a)*u-Math.sin(a)*v,y,z+Math.sin(a)*u+Math.cos(a)*v];
  let atlas,labels;
  function label(pair,bg){
    if(!atlas){atlas=HKDetails.atlas();labels=new Map();}
    const key=pair[0]+bg;
    if(!labels.has(key))labels.set(key,atlas.add((c,w,h)=>{
      c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#f4d699';c.fillRect(6,h-8,w-12,3);
      HKDetails.lettering(c,pair[0],w/2,51,'bold 50px','#fff4d9',w-22);
      HKDetails.lettering(c,pair[1],w/2,94,'bold 25px','#f2e7d7',w-23);
    }));
    return labels.get(key);
  }
  function face(signs,at,entry,y,w,h,v,u=0,hours){
    signs.quad(entry,[at(u-w/2,y-h/2,v),at(u+w/2,y-h/2,v),at(u+w/2,y+h/2,v),at(u-w/2,y+h/2,v)],hours);
  }
  const interiorKinds={
    sspPC:'tech',sspParts:['tech','tech','books'],sspCafe:['cafe','books','market'],sspFood:'cafe',
    fabric:'fashion',sspFabric:'tailor',thai:['cafe','market','bakery','cafe'],kcFood:'cafe',food:'cafe',
    sport:'shoes',electronics:['tech','tech','fashion','cafe'],ladies:'fashion',
    nightlife:'cafe',seafood:'seafood',antiques:'books',exchange:'exchange',herbs:'market',tktFood:['cafe','cafe','cafe','seafood','bakery'],tktTools:'tech',local:['cafe','market','bakery'],nathan:['jewels','watch','cafe','books']
  };
  function storefront(r,props,signs,height,interiors){
    const [x,z,a,width,original]=r;
    const kind=original==='local'&&x> -1080&&z< -2450&&window.HKTaiGuide?.contains(x,z)
      ?(x> -743&&z< -2840?'tktTools':'tktFood'):original;
    const at=axes(x,z,a),y=height(x,z),w=Math.min(width,10);
    const put=(u,h,v,ww,hh,d,col)=>props.add('box',...at(u,y+h,v),ww,hh,d,col,-a);
    if(['sypMtr','swMtr','hkMtr','cenMtr','admMtr','wcMtr','exMtr','epMtr','thMtr','fhMtr','npMtr'].includes(kind)){
      put(0,1.53,.08,w,3.06,.18,'#455451');
      put(0,1.45,.19,w-.60,2.72,.08,'#263536');
      for(const side of [-1,1])put(side*(w/2-.13),1.55,.26,.22,3.10,.28,'#c0c7c3');
      put(0,3.21,.37,w,.18,.83,'#b6bebb');
      put(0,2.95,.32,w,.45,.33,'#354746');
      if(kind==='swMtr'||kind==='cenMtr'||kind==='hkMtr'){
        for(let i=0;i<5;i++)put(0,.09+i*.12,.28-i*.012,(w-.7)*(1-i*.075),.052,.045,'#9ca198');
        for(const side of [-1,1])put(side*(w/2-.31),1.49,.30,.12,2.53,.12,'#8e322d');
      }
      const station={sypMtr:['西營盤','Sai Ying Pun'],swMtr:['上環','Sheung Wan'],hkMtr:['香港','Hong Kong'],cenMtr:['中環','Central'],admMtr:['金鐘','Admiralty'],npMtr:['北角','North Point'],fhMtr:['炮台山','Fortress Hill'],thMtr:['天后','Tin Hau'],epMtr:['銅鑼灣','Causeway Bay'],wcMtr:['灣仔','Wan Chai'],exMtr:['會展','Exhibition Centre']}[kind];
      const tag=HKRailMarks.header(...station,r[6],w-.25,.54);
      face(signs,at,tag,y+2.95,w-.25,.54,.50);
      for(const u of [-.24,.24])put(u*w,.68,.23,.075,1.29,.22,'#b9c5c2');
      props.litPanel(at,0,y+2.64,.38,w-.50,.065,'#d0e3de');
      return;
    }
    const seed=Math.abs(Math.round(x*17+z*31));
    const local=window.HKCentralRenew?.trade(kind,x,z,seed)||window.HKSheungWan?.trade(kind,x,z,seed)||(kind==='fabric'?window.HKCheungShaWanModels?.trade(x,z,seed):kind.startsWith('ssp')&&window.HKSSPModels?.trade(kind,x,z,a,seed));
    const brand=local?.brand||catalogs[kind][seed%catalogs[kind].length],tint=local?.tint||palette[seed%palette.length];
    put(0,1.56,.06,w,3.12,.14,'#263a3f');
    put(-w*.2,1.32,.15,w*.55,2.38,.12,kind==='fish'?'#428d89':'#526e70');
    const hours=HKShopLights.hours(x,z);
    const kinds=interiorKinds[kind],trade=Array.isArray(kinds)?kinds[seed%catalogs[kind].length]:kinds;
    const display=local?.art||window.HKMKModels?.display(kind,x,z,seed);
    if(display)face(signs,at,display,y+1.38,w*.53,2.16,.23,-w*.2,hours);
    else if(trade){
      const tag={mat:interiors.material,uv:interiors.uv[trade+(seed%2)]};
      face(signs,at,tag,y+1.38,w*.53,2.16,.216,-w*.2,hours);
    }else props.shopPanel(at,-w*.2,y+1.38,.218,w*.53,2.16,kind==='fish'?'#749fa4':'#cbb89a',hours);
    for(const side of [-1,1])put(side*(w*.5-.07),1.52,.16,.11,3.04,.22,'#b2aca2');
    put(w*.28,1.32,.17,w*.30,2.58,.12,'#273c40');
    put(w*.30,1.22,.25,.05,.45,.055,'#cbbda2');
    if(seed%4===0){
      put(0,2.87,.51,w,.16,.91,tint);
      for(let i=0;i<5;i++)put((i-2)*w/5,2.74,.91,w*.095,.18,.07,'#e5cdb0');
    }
    put(0,2.99,.27,w,.12,.57,'#c1b6a4');put(0,3.52,.13,w,1.03,.25,tint);
    face(signs,at,HKDetails.shopBoard(...brand,tint,'#fff4d9',w*.97,.95,trade),y+3.54,w*.97,.95,.29,0,hours);
    props.shopShutter(at,0,y+1.34,.48,w-.18,2.70,hours);
    if(local){
      put(-w*.2,.29,.26,w*.55,.1,.26,'#a59076');
      put(-w*.2,2.49,.26,w*.55,.08,.18,'#ebe6c8');
    }else if(kind==='food'||kind==='thai'||kind==='kcFood'||kind==='sspFood'||kind==='sspCafe'){
      put(-w*.20,1.02,.27,w*.52,.13,.4,'#c0b5a3');
      for(let i=0;i<3;i++)put(w*(-.37+i*.16),1.84,.25,w*.13,.44,.035,i%2?'#b99571':'#e2cf99');
      put(w*.34,1.61,.25,.31,.5,.04,'#e3c891');
    }else if(kind==='herbs'||kind==='seafood'){
      for(let row=0;row<2;row++)for(let i=0;i<4;i++) {
        const u=w*(-.39+i*.12),h=.83+row*.61;
        put(u,h,.30,w*.10,.40,.20,row?'#bda97b':'#805e42');
        put(u,h+.22,.30,w*.11,.06,.22,'#8f4838');
      }
    }else if(display){
      // The stock is baked into the window instead of being instanced per item.
      put(-w*.2,.25,.23,w*.55,.14,.35,'#393936');
      put(-w*.2,2.52,.23,w*.55,.06,.35,'#d4c596');
      if(kind==='flower'){
        for(let i=0;i<3;i++){
          const u=w*(-.41+i*.19);
          put(u,.3,.38,.34,.56,.46,'#92573d');
          props.add('leaf',...at(u,y+.7,.42),.31,.47,.31,'#488053');
          props.add('crown',...at(u+.03,y+.94,.43),.23,.24,.24,['#ecad55','#d75a72','#ce92cb'][i]);
        }
      }
    }else if(kind==='sport'){
      for(let row=0;row<3;row++){
        put(-w*.20,.68+row*.54,.24,w*.51,.055,.22,'#e0d7c1');
        for(let i=0;i<3;i++){
          const u=w*(-.37+i*.15),h=.79+row*.54;
          put(u,h,.28,.38,.13,.15,palette[(seed+i+row)%7]);put(u-.04,h-.07,.30,.49,.045,.17,'#eee6da');
        }
      }
    }else if(kind==='electronics'||kind==='sspPC'||kind==='sspParts'){
      for(let i=0;i<3;i++){put(w*(-.34+.15*i),1.38,.23,w*.13,.69,.09,'#172c35');put(w*(-.34+.15*i),1.4,.285,w*.115,.56,.025,i===1?'#6d9db3':'#86a6a1');}
    }else if(kind==='fish'){
      for(let row=0;row<2;row++)for(let i=0;i<3;i++){
        put(w*(-.36+i*.16),.9+row*.65,.27,w*.145,.53,.2,'#427e8b');
        put(w*(-.36+i*.16),.99+row*.65,.39,.11,.06,.04,'#f2ac55');
        put(w*(-.36+i*.16),1.17+row*.65,.31,w*.15,.035,.25,'#cbd4ca');
      }
    }else if(kind==='flower'){
      for(let i=0;i<4;i++){
        const u=w*(-.4+i*.15);put(u,.40,.27,.34,.47,.32,'#a16e4c');
        props.add('leaf',...at(u,y+.81,.30),.29,.44,.30,'#60865a');
        props.add('crown',...at(u+.04,y+1.04,.32),.19,.18,.19,['#e7c27c','#d98d92','#e1c5da'][i%3]);
      }
    }
    if(display&&w>3.5&&seed%4===1){
      // A projecting, double-sided shop sign is visible when driving along the row.
      const letters=local?.letters||{fish:'水族',flower:'花藝',sport:'波鞋',electronics:'影音',ladies:'手袋'}[kind];
      const u=w*.33;
      for(const h of [4.39,6.27])put(u,h,.66,.1,.1,1.26,'#475a57');
      put(u,5.33,1.04,.18,2.1,1.09,tint);
      for(const dir of [-1,1]){
        const side=(x,h,v)=>at(u+dir*v,h,1.04-dir*x);
        for(let i=0;i<2;i++)face(signs,side,HKMKModels.tile(letters[i],local?.style||kind),y+5.83-i,1.02,.98,.12,0,hours);
      }
    }else if(seed%9===1&&w>3.5){
      const bx=at(-w*.37,y+5.25,.56);
      put(-w*.37,5.94,.50,.09,.10,1,'#5b605c');
      props.add('box',...bx,.16,1.25,.92,tint,-a);
      const blade=axes(bx[0],bx[2],a+Math.PI/2);
      const tag=HKDetails.shopBoard(...brand,tint,'#fff4d9',.88,1.19,trade);
      face(signs,blade,tag,bx[1],.88,1.19,.09,0,hours);
      face(signs,(u,y,v)=>blade(-u,y,v),tag,bx[1],.88,1.19,-.09,0,hours);
    }
  }
  function stall(r,props,height,signs,hasSpace){
    const [x,z,a,i]=r,at=axes(x,z,a),y=height(x,z);
    const put=(u,h,v,w,hh,d,c)=>props.add('box',...at(u,y+h,v),w,hh,d,c,-a);
    if(i%4===1){
      const [px,,pz]=at(i%3*.23,0,-1.1);
      if(hasSpace(px,pz,true)){
        const base=height(px,pz),turn=-a+(i%3-1)*.23;
        for(const side of [-1,1])props.add('box',px+side*.095*Math.cos(turn),base+.42,pz-side*.095*Math.sin(turn),.145,.79,.19,'#44464b',turn);
        props.add('box',px,base+1.08,pz,.40,.64,.26,palette[i%7],turn);
        props.add('crown',px,base+1.58,pz,.15,.19,.15,i%3?'#c19473':'#ab7c60',turn);
        props.add('leaf',px,base+1.70,pz,.145,.095,.145,'#443a36',turn);
        props.add('box',px+.20*Math.cos(turn),base+.85,pz-.20*Math.sin(turn),.13,.31,.23,'#a78965',turn);
      }
    }
    const cloth=['#a84640','#447e79','#4c6d9a','#ae8057','#67806a'][i%5];
    for(const u of [-1.28,1.28])for(const v of [-.66,.66])put(u,1.11,v,.046,2.22,.046,'#a6a79a');
    put(0,2.24,0,2.85,.12,1.61,cloth);
    const hours=HKShopLights.hours(x,z);
    props.shopPanel(at,0,y+2.03,.56,.86,.085,'#ffe3ac',hours);
    if(i%3===0)for(let j=-2;j<=2;j++)put(j*.55,2.31,0,.17,.025,1.58,'#e5d6b9');
    if(i%4===0&&!(r[4]==='parts'&&window.HKSSPModels)){
      const sign=label(r[4]==='parts'?['二手影音','AUDIO & RADIO']:i%8===0?['手袋・皮具','HANDBAGS']:['時裝・精品','FASHION'],cloth);
      face(signs,at,sign,y+1.94,1.3,.40,.79,0,hours);
    }
    if(r[4]==='parts'&&window.HKSSPModels){
      const art=HKSSPModels.display(i%3?'radio':'pc',i);
      for(const dir of [-1,1])face(signs,(u,h,v)=>at(dir*u,h,v),art,y+1.51,2.49,1.07,-.41+dir*.014,0,hours);
      for(const u of [-1.26,1.26])put(u,1.53,-.41,.07,1.13,.09,'#abbbb6');
      face(signs,at,label([['零件・工具','PARTS'],['黑膠唱片','VINYL'],['二手音響','STEREO']][i%3],cloth),y+2.045,1.78,.3,.808,0,hours);
    }
    const market=window.HKMKModels?.display('ladies',x,z,i);
    if(market&&r[4]!=='parts'){
      face(signs,at,market,y+1.47,2.47,1.08,-.35,0,hours);
      for(const u of [-1.07,1.07])put(u,1.52,.13,.066,1.13,.95,'#b1a790');
      if(i%3!==0)face(signs,at,label(i%2?['女裝・童裝','LADIES’ MARKET']:['旅行用品','BAGS • CASES'],cloth),y+2.045,2,.29,.804,0,hours);
    }
    put(0,2.06,.76,2.82,.34,.055,cloth);
    put(0,.83,0,2.54,.11,1.18,'#b39b7b');put(0,.44,-.04,2.45,.66,1.01,'#655d52');
    for(let j=0;j<5;j++){
      const u=-1.02+j*.50,c=palette[(i+j)%7];
      if(r[4]==='parts'){put(u,1.08,.09,.39,.36,.28,'#434d4c');put(u,1.10,.24,.26,.14,.035,j%2?'#7a958b':'#aab1a4');put(u+.12,1.01,.25,.05,.05,.04,'#dbcda9');}
      else if(i%2){put(u,1.48,-.44,.35,.56,.10,c);put(u,1.65,-.44,.47,.14,.12,c);put(u,1.84,-.44,.15,.12,.07,'#ccb58c');}
      else {put(u,1.03,.17,.36,.27,.28,c);put(u,1.22,.17,.15,.09,.07,'#ab9878');}
    }
  }
  function bridges(scene,height,kit,props){
    const {Batch,flatBatch,color}=kit;
    const slab=color('#b8bab0'),soffit=color('#8e9690'),roof=color('#81a398'),rail=color('#8aaba9'),edge=color('#cdd6c9');
    const podium=window.HKWestKowloon?.elements;
    const integratedPaths=new Set(podium?.integratedPaths),deckBridges=new Set(podium?.deckBridges);
    const roadById=new Map(HKMAP.roads.map(r=>[r.id,r]));
    const fit=window.HKFootbridgeFit;
    const walks=data.bridges.filter(b=>!integratedPaths.has(String(b.id))).map(b=>({...b,...fit?.ways[b.id]}));
    const owners=new Set(walks.map(b=>String(b.id)));
    for(const access of fit?.access||[])if(owners.has(access.id.split(':')[0]))walks.push(access);
    // Join cross-sections in 3D. Stacked concourses can share plan coordinates.
    const joints=new Map();
    const direction=(a,b)=>{
      const x=b[0]-a[0],z=b[1]-a[1],len=Math.hypot(x,z)||1;
      return [x/len,z/len];
    };
    const jointKey=(p,y)=>p[0].toFixed(2)+','+p[1].toFixed(2)+','+Math.round(y*10);
    for(const b of walks){
      const deck=deckBridges.has(String(b.id))?HKMAP.elementsDeck.top:undefined;
      b.tops=b.levels||b.p.map((p,i)=>(deck??(height(...p)+b.h[i]))+.18);
      b.flush=new Set(b.flushSegments);
      b.keys=b.p.map((pt,i)=>jointKey(pt,b.tops[i]));
      for(let i=0;i<b.p.length;i++){
        const key=b.keys[i],links=joints.get(key)||[];
        if(i>0&&!b.flush.has(i))links.push({b,i,axis:direction(b.p[i],b.p[i-1])});
        if(i+1<b.p.length&&!b.flush.has(i+1))links.push({b,i,axis:direction(b.p[i],b.p[i+1])});
        joints.set(key,links);
      }
    }
    // A single shared normal on both sides of a bend closes the deck, fascia
    // and roof seams. Limit the miter at switchbacks to keep it on the landing.
    function crossSection(b,i,forward){
      const links=joints.get(b.keys[i]),sign=forward?1:-1;
      const a=b.p[i],axis=direction(a,b.p[i+sign]);
      let mate=null,dot=1;
      for(const link of links){
        const d=axis[0]*link.axis[0]+axis[1]*link.axis[1];
        if(d<dot){dot=d;mate=link;}
      }
      const n=[-axis[1]*sign,axis[0]*sign];
      if(!mate||dot>.72)return n;
      const mx=(mate.axis[1]-axis[1])*sign,mz=(axis[0]-mate.axis[0])*sign;
      const div=Math.max(Math.hypot(mx,mz)*.71,mx*n[0]+mz*n[1]);
      const taper=links.length===2?Math.min(b.w,mate.b.w)/b.w:1;
      return [mx/div*taper,mz/div*taper];
    }
    function drawWalk(b,q,props){
      const p=b.p,w=b.w,flush=b.flush;let run=0;
      const pierAt=new Map();
      for(const [x,z] of b.posts){
        let owner=-1,best=Infinity,along=0;
        for(let i=1;i<p.length;i++){
          if(flush.has(i))continue;
          const a=p[i-1],dx=p[i][0]-a[0],dz=p[i][1]-a[1],ll=dx*dx+dz*dz;
          if(ll<.0025)continue;
          const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/ll));
          const d=Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);
          if(d<best){owner=i;best=d;along=t;}
        }
        if(owner<0||best>w*.55)continue;
        if(!pierAt.has(owner))pierAt.set(owner,[]);
        pierAt.get(owner).push([x,z,along]);
      }
      for(let i=1;i<p.length;i++){
        const a=p[i-1],e=p[i],dx=e[0]-a[0],dz=e[1]-a[1],len=Math.hypot(dx,dz);if(len<.05)continue;
        if(flush.has(i)){
          const road=roadById.get(b.crossingPaint?.[i]?.[1]);
          if(road){
            const nx=-dz/len,nz=dx/len,half=Math.min(2,w*.42);
            const point=(d,u)=>{
              const x=a[0]+dx*d/len+nx*u,z=a[1]+dz*d/len+nz*u;
              let gap=Infinity,px=x,pz=z;
              for(let k=1;k<road.p.length;k++){
                const start=road.p[k-1],sx=road.p[k][0]-start[0],sz=road.p[k][1]-start[1];
                const t=Math.max(0,Math.min(1,((x-start[0])*sx+(z-start[1])*sz)/(sx*sx+sz*sz||1)));
                const cx=start[0]+t*sx,cz=start[1]+t*sz,dist=Math.hypot(x-cx,z-cz);
                if(dist<gap){gap=dist;px=cx;pz=cz;}
              }
              return gap<=road.w/2+.08?[x,height.surface(px,pz,road.l,road.id)+.05,z]:null;
            };
            for(let d=(1.12-run%1.12)%1.12;d+.42<=len;d+=1.12){
              const stripe=[point(d,-half),point(d,half),point(d+.42,half),point(d+.42,-half)];
              if(stripe.every(Boolean))q(...stripe,color('#dfa83b'));
            }
          }
          run+=len;continue;
        }
        const h0=b.tops[i-1],h1=b.tops[i],start=crossSection(b,i-1,true),finish=crossSection(b,i,false);
        const pt=(t,u,h)=>[a[0]+dx*t+(start[0]+(finish[0]-start[0])*t)*u,h0+(h1-h0)*t+h,a[1]+dz*t+(start[1]+(finish[1]-start[1])*t)*u];
        const bands=(l,r,y0,y1,c,low=0,high=1)=>q(pt(low,l,y0),pt(high,l,y0),pt(high,r,y1),pt(low,r,y1),c);
        if(b.steps&&Math.abs(h1-h0)>.035){
          const n=Math.max(1,Math.ceil(Math.abs(h1-h0)/.175)),rise=(h1-h0)/n;
          for(let j=0;j<n;j++){
            const t=j/n,v=(j+1)/n,lift=Math.max(0,rise);
            q(pt(t,-w/2,lift),pt(t,w/2,lift),pt(v,w/2,lift-rise),pt(v,-w/2,lift-rise),slab);
            const u=rise>0?t:v;
            q(pt(u,-w/2,0),pt(u,w/2,0),pt(u,w/2,Math.abs(rise)),pt(u,-w/2,Math.abs(rise)),soffit);
          }
        }else bands(-w/2,w/2,0,0,slab);
        bands(w/2,-w/2,-.41,-.41,soffit);
        const openStart=joints.get(b.keys[i-1]).length>2,openEnd=joints.get(b.keys[i]).length>2;
        const from=openStart?Math.min(1,w*.51/len):0,to=openEnd?Math.max(0,1-w*.51/len):1;
        for(const side of [-1,1]){
          const u=side*w/2;
          bands(u,u,-.41,.12,edge);
          if(from<to){
            bands(u,u,.17,.91,rail,from,to);bands(u,u,1,1.07,edge,from,to);
          }
          if(b.cover){bands(u,0,2.95,3.46,roof);bands(u,u,2.80,2.95,edge);}
        }
        const upright=t=>{
          for(const side of [-1,1]){
            const h=b.cover?2.88:1.07,v=pt(t,side*(w/2-.05),h/2);
            props.add('box',...v,.095,h,.095,'#a5ada6');
          }
        };
        for(let d=(3.2-run%3.2)%3.2;d<len-.02;d+=3.2)if(d/len>=from&&d/len<=to)upright(d/len);
        if(i===p.length-1&&to===1&&((run+len)%3.2)>.18)upright(1);
        for(const [idx,t] of [[i-1,0],[i,1]]){
          if(idx!==0&&idx!==p.length-1)continue;
          q(pt(t,-w/2,-.41),pt(t,w/2,-.41),pt(t,w/2,0),pt(t,-w/2,0),edge);
          if(b.endRails?.includes(idx)){
            q(pt(t,-w/2,.17),pt(t,w/2,.17),pt(t,w/2,.91),pt(t,-w/2,.91),rail);
            q(pt(t,-w/2,1),pt(t,w/2,1),pt(t,w/2,1.07),pt(t,-w/2,1.07),edge);
          }
          if(b.lifts?.includes(idx)){
            const [x,y,z]=pt(t,0,0),base=height(x,z)-.25,high=y+2.75-base,angle=-Math.atan2(dz,dx);
            props.add('box',x,base+high/2,z,2.2,high,2.5,'#899d9a',angle);
            props.add('box',x,y+2.82,z,2.45,.2,2.72,'#bdc7bd',angle);
            const offset=t===0?1.115:-1.115;
            for(const floor of [base+.25,y])props.add('box',x+dx/len*offset,floor+1.05,z+dz/len*offset,.04,2.1,1.35,'#556764',angle);
          }
        }
        for(const [x,z,t] of pierAt.get(i)||[]){
          // Bury the entire foot of the pier on sloping ground. The underside
          // of the deck is the bearing elevation, including at the last node.
          const base=Math.min(height(x-.61,z-.61),height(x-.61,z+.61),height(x+.61,z-.61),height(x+.61,z+.61))-.12;
          const h=h0+(h1-h0)*t-.39-base;
          if(h>.48){
            props.add('box',x,base+h/2,z,.84,h,.88,'#b6b9ac',-Math.atan2(dz,dx));
            props.add('box',x,base+h-.19,z,1.08,.40,Math.min(2.5,w*.74),'#a5aba0',-Math.atan2(dz,dx));
          }
        }
        run+=len;
      }
    }
    function drawSubway(tunnel,q){
      const p=tunnel.p,dist=[0];for(let i=1;i<p.length;i++)dist.push(dist[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
      const len=dist.at(-1),w=tunnel.w*.5;
      for(let i=1;i<p.length;i++){
        const a=p[i-1],e=p[i],dx=e[0]-a[0],dz=e[1]-a[1],l=dist[i]-dist[i-1];if(l<.04)continue;
        const point=(t,u,h)=>{
          const x=a[0]+dx*t-dz/l*u,z=a[1]+dz*t+dx/l*u,k=(dist[i-1]+l*t)/len;
          const y=tunnel.levels?tunnel.levels[i-1]*(1-t)+tunnel.levels[i]*t:height(x,z)+tunnel.ends[0]*(1-k)+tunnel.ends[1]*k;
          return [x,y+h,z];
        };
        q(point(0,-w,0),point(1,-w,0),point(1,w,0),point(0,w,0),slab);
        for(const side of [-1,1]){
          const u=side*w,high=tunnel.covered?2.7:1.06;
          q(point(0,u,0),point(1,u,0),point(1,u,high),point(0,u,high),soffit);
          if(!tunnel.covered){
            const A=point(0,u,0),B=point(1,u,0);
            q(A,B,[B[0],height(B[0],B[2])+.58,B[2]],[A[0],height(A[0],A[2])+.58,A[2]],edge);
          }
        }
        if(tunnel.covered)q(point(0,-w,2.7),point(0,w,2.7),point(1,w,2.7),point(1,-w,2.7),soffit);
        else {
          const n=Math.max(1,Math.ceil(l/.33));
          for(let j=0;j<n;j++){
            const a=point(j/n,-w,.035),b=point(j/n,w,.035),c=point((j+1)/n,w,.035),d=point((j+1)/n,-w,.035);
            c[1]=b[1];d[1]=a[1];q(a,b,c,d,slab);
          }
        }
      }
    }
    const material=flatBatch();
    function finish(buf,parent){
      const mesh=buf.mesh(material,parent,true);if(mesh)mesh.name='行人天橋及樓梯';
    }
    // Keep each complete walkway and its supports together when a tile is unloaded.
    const tiles=new Map(),groups=new Map();
    function register(way,draw){
      const p=way.p,cell=Math.floor(p[0][0]/180)+'/'+Math.floor(p[0][1]/180);
      if(!tiles.has(cell))tiles.set(cell,{bounds:[Infinity,Infinity,-Infinity,-Infinity],ways:[]});
      const tile=tiles.get(cell),b=tile.bounds;
      for(const [x,z] of p){b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],z);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],z);}
      tile.ways.push([way,draw]);
    }
    for(const way of walks)register(way,drawWalk);
    for(const way of data.subways)register(way,drawSubway);
    if(!kit.instances||!window.HKScenery){
      for(const tile of tiles.values()){
        const buf=new Batch(),q=buf.quad.bind(buf);
        for(const [way,draw] of tile.ways)draw(way,q,props);
        finish(buf,scene);
      }
      return;
    }
    return HKRoadTiles.stream([...tiles.values()],function* build(tile,index){
      const parent=new THREE.Group(),buf=new Batch(),q=buf.quad.bind(buf),supports=kit.instances(parent);
      for(const [way,draw] of tile.ways){draw(way,q,supports);yield;}
      finish(buf,parent);supports.flush();groups.set(index,parent);scene.add(parent);
    },{radius:()=>HKScenery.smoothDriving?390:HKScenery.compact?700:2100,firstRadius:HKScenery.compact?170:320,release(index){HKScenery.removeGroup(groups.get(index));groups.delete(index);}});
  }
  function entrance(signs,x,y,z,ref){
    const entry=label(['港鐵 '+ref,'MTR'],'#9f2637');
    for(const a of [0,Math.PI])face(signs,axes(x,z,a),entry,y,.93,.78,.12);
  }
  return {owners:new Set(data.facades.map(r=>r[5])),entrance,data,bridges,storefront,stall};
})();
