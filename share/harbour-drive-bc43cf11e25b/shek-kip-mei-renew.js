// Shek Kip Mei. Building IDs and face numbers follow the merged survey, not
// the order of the streamed tiles. Heights are in metres above principal datum.
window.HKSKMModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {block,glass,shop,plane}=HKJordanModels.geometry;
  const white='#eee8d8',cream='#e6d9be',stone='#a49985',metal='#a9b9b6',pine='#246059',
    teal='#237274',navy='#21445e',red='#a43831',gold='#ecad4b',warm='#ffdc9f',iron='#354449';
  const exits={
    324063:['A',0],64546:['B1',3,true],47764:['B1',3],234576:['B2',2],173486:['C',1]
  };
  const mouths=[[-151.49,-3950.57,'A'],[-134.06,-3927.08,'B1'],[-85.14,-3928.55,'B1'],[-104.08,-3950.40,'B2'],[-122.13,-4069.5,'C']];
  const exit=(x,z,ref)=>mouths.some(([a,b,r])=>r===ref&&Math.abs(a-x)<.5&&Math.abs(b-z)<.5);
  const groups={
    // Each generation of housing gets its own bay spacing, colours and roof.
    nam:[2078017,2077757,2075493,2074767,2074762,2091801,2262715,262924],
    tung:[2260764,2141143,138003,234814,234816,234817,235019],
    tungTower:[53385,234818],sai:[139137,171900,112045,112047],
    mei:[4337859,2337977,336324,336329,336172,336326,2264059],
    green:[2039766,2039770,2083014,2040933,4259947],
    blue:[2172738,2135841,29282,29140,327810,327811],
    tin:[2077794,2076517,2078993,2249716,2075828,2076039,2245878],
    pak:[2287282,2287319,2286819,2286903,2286098,2287371,2286929],
    peach:[2077145,2074663,2074640,2076664,2076739],
    terrace:[2231590,2075383,2076049,2091849,2075194,2256649,2299065,2299066,263079,263080],
    campus:[2238977,2238978,2238980,2174081,2245686,2245687,2245688,2245689,2078799,2218924,
      45696,173483,173748,111784,102983,235212,103047,244290,176389,99192,108470,69910,2075578,2111096,2110181],
    hall:[2256838,264453,2272499,103100,2250075,2251826,2076086,2088287,2246089],
    malls:[2262728,301939,265379,2298048,2286097,2302403,2256836,2272287,2264666,297843,2060139,2233656,2299067,91880],
    depot:[2256658,47763,171907,173525],
    art:[2268752,2074743],fire:[2075862],stadium:[2076415,2076500,2075914,2078911,2271304,2187547],
    court:[245427],station:Object.keys(exits).map(Number)
  };
  const kinds=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(i=>[i,k])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id);
  const colours={
    // Main finish, ribbon, recess, balcony edge.
    nam:['#bbcf9b','#6ca583','#385e59','#d7dfae'],
    tung:['#d8c6aa','#b77457','#57676a','#efe2c5'],
    mei:['#e5d8be','#d19162','#536b6b','#fbebd0'],
    tin:['#e0d7c0','#86ac9b','#536e69','#f4eeda'],
    terrace:['#d6c7ac','#a88670','#52666c','#f2e0c0'],
    sai:['#c0bca8','#80917d','#4e5854','#dfddc9'],
    green:['#e4e4c9','#8fb591','#435e61','#4d8274'],
    pak:['#e9e2cf','#f0b571','#506a76','#b76141'],
    blue:['#d2dcd6','#6da9be','#445e70','#40788e'],
    peach:['#e7d8c6','#d5947b','#565c67','#ae6152'],
    tungTower:['#ead7bf','#cf9076','#5d6f6a','#af734d']
  };
  const numbers={336329:19,336324:20,4337859:23,2337977:24};
  function atGrade(f,height,u=0){
    const [x,,z]=f.at(u,0,.25);
    return height(x,z);
  }
  function stripes(m,f,u,y,w,h,d,c,n){
    for(let j=0;j<n;j++)rect(m,f,u,y+h*j/n,w,.046,d,c);
  }
  // A single 16 x 16 repeat shares UVs with the city night mask. All
  // untextured masonry uses (0,0), so leave the corners of this map white.
  let housing;
  function windowFinish(){
    if(housing)return housing;
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=512;
    const ctx=canvas.getContext('2d');
    const paint=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
    paint('#ffffff',0,0,512,512);
    for(let i=0;i<256;i++){
      const v=(Math.imul(i+41,192743)^Math.imul(i+23,33341))>>>4;
      ctx.save();ctx.translate((i%16)*32,(i>>4)*32);
      paint('#a6a7a4',0,0,32,3);
      paint('#6a787f',2,3,28,19);
      for(const a of [3,16]){
        const hue=['#495c64','#586a6f','#6c8084','#576267','#535b59'][(v+a)%5];
        paint(hue,a,4,12,16);
        if((v+a)%4===1)paint(v%3?'#a6a895':'#b2978d',a,5,7,15);
        paint('#405154',a,4,12,3);
        paint('#b6c2bf',a,8,12,1);
        paint('#a9afae',a+11,4,1,16);
      }
      paint('#777875',1,22,30,2);
      paint('#c6c8c6',1,24,30,2);
      if(v%4!==0){
        const a=v%2?18:4;
        paint('#85867f',a+1,18,10,9);
        paint('#e7e5d9',a,17,10,7);
        for(let j=0;j<4;j++)paint('#848b88',a+1+j*2,18,1,5);
      }
      ctx.restore();
    }
    for(const a of [0,510])for(const b of [0,510])paint('#fff',a,b,2,2);
    const texture=new THREE.CanvasTexture(canvas);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
    texture.anisotropy=4;
    const material=new THREE.MeshLambertMaterial({map:texture,vertexColors:true,side:THREE.DoubleSide});
    return housing=HKModels.dimmable(material,HKModels.roomMask(),.72);
  }
  function roofline(m,b,fs,t,strip,trim,far){
    // Keep service structures entirely inside the surveyed outline. Test
    // both the corners and centre on the irregular tower plan.
    const inside=(x,z)=>{let hit=false;
      for(let i=0,j=b.p.length-1;i<b.p.length;j=i++){
        const [a,c]=b.p[i],[d,e]=b.p[j];
        if((c>z)!==(e>z)&&x<(d-a)*(z-c)/(e-c)+a)hit=!hit;
      }
      return hit;
    };
    const f=fs.reduce((a,b)=>a.w>b.w?a:b),w=Math.min(7.8,f.w*.78);
    if(w<3)return;
    const valid=[-w/2,0,w/2].every(a=>[-2,-4,-6].every(z=>{
      const [x,,v]=f.at(a,0,z);return inside(x,v);
    }));
    if(!valid)return;
    const h=b.h>60?3.5:2.4;
    block(m,f,0,t,w,h,-6,4,strip,trim);
    rect(m,f,0,t,w,h,-6,trim);
    if(far)return;
    block(m,f,0,t+h,w+.32,.21,-6.14,4.28,trim,white);
    rect(m,f,0,t+h*.29,w*.68,.87,-1.96,iron);
    stripes(m,f,0,t+h*.29,w*.68,.84,-1.94,metal,6);
  }
  function flats(m,l,s,b,fs,k,y,t,far){
    const [wall,strip,pane,trim]=colours[k],id=b.id,h=t-y,high=h>55,wrap=k==='sai';
    const floors=Math.max(2,Math.round((h-1.05)/(high?3.01:2.91))),rise=(h-1.05)/floors;
    roofline(m,b,fs,t,strip,trim,far);
    const bright=k==='nam'||k==='mei'||k==='tin'||k==='tung',big=Math.max(...fs.map(f=>f.w));
    for(const [j,f] of fs.entries()){
      const w=f.w,seed=id+j,cols=Math.max(1,Math.round(w/(bright?3.22:2.85))),pitch=w/cols;
      const end=high&&w<1.8,span=w>7.4;
      rect(m,f,0,y-.22,w,h+.22,0,end?trim:wall);
      if(w<1.16)continue;
      if(high){
        // Short returns form the re-entrant bays in the survey. Retain
        // these silhouettes and use one repeated window layer per reveal.
        if(end||w<2.12&&j%3===0){rect(m,f,0,y+.3,w*.65,h-1.2,.025,strip);continue;}
        rect(m,f,0,y+.37,w-.32,h-1.45,.036,j%4===1?strip:wall,glass(cols,floors,seed));
        rect(m,f,0,t-1.16,w,.8,.048,strip);
        if(far)continue;
        for(let i=0;i<=cols;i++)rect(m,f,(i-cols*.5)*(w-.2)/cols,y,w>4?.26:.14,h-.36,.092,i%2?strip:wall);
        for(let i=0;i<floors;i+=8)rect(m,f,0,y+i*rise,w,.35,.099,trim);
        if(span)for(let i=1;i<6;i++)block(m,f,0,y+i*rise,w,.135,.04,.21,wall,trim);
        if(w===big&&b.n)label(s,f,0,t-4.2,.14,Math.min(w-.4,7.8),1.9,b.n,b.en,trim);
        continue;
      }
      if(!span){
        rect(m,f,0,y,w*.34,h,.035,strip);
        if(w>3.3)rect(m,f,0,y+.8,w*.21,h-2,.05,wall,glass(1,floors,seed));
        continue;
      }
      const stair=(k==='mei'||k==='tin')&&w>30;
      rect(m,f,0,y+.2,w-.28,h-1.2,.035,wall,glass(cols,floors,seed));
      for(let i=0;i<floors;i++){
        const v=y+i*rise;
        rect(m,f,0,v,w,rise*.39,.075,(i%4===0&&bright)||wrap?strip:wall);
        if(far)continue;
        const balcony=k==='nam'||k==='mei'||k==='tung';
        if(balcony){
          ledge(m,f,0,v+.09,w,.49,'#757e73');
          rect(m,f,0,v-.05,w,.18,.5,trim);
          rect(m,f,0,v+.15,w,.68,.48,k==='nam'?i%3===0?'#91b478':'#75aa80':strip);
          rect(m,f,0,v+1.01,w,.071,.48,trim);
        }else rect(m,f,0,v+rise*.37,w,.13,.132,trim);
        if(bright&&i<4)for(let c=0;c<cols;c++){
          if((i*11+c*7+seed)%13>2)continue;
          const a=(c+.5-cols/2)*pitch;
          rect(m,f,a-.21*pitch,v+1.4,.48,.92,.23,['#c0cdb6','#7b919d','#c28b7a'][i%3]);
        }
      }
      rect(m,f,0,t-1.06,w,.94,.05,strip);
      if(far)continue;
      for(let i=0;i<=cols;i++){
        const u=(i-cols/2)*(w-.24)/cols;
        rect(m,f,u,y,.21,h,.515,i%4===0?trim:wall);
        if(i<cols)rect(m,f,u+pitch*.48,y,.084,h-.8,.12,metal);
        if(i%4===0)block(m,f,u,y,.16,h-.72,.1,.47,trim,strip);
      }
      if(stair){
        const a=w*.21;
        block(m,f,a,y,3.5,h,.1,.54,trim,stone);
        for(let i=0;i<floors;i++)rect(m,f,a,y+i*rise+.54,2.42,1.63,.675,wall,glass(1,1,i+seed));
      }
      if(w===big||numbers[id]&&w>30){
        const u=stair?-w*.29:0;
        if(numbers[id])label(s,f,u,t-3.2,.61,6.6,1.8,'第 '+numbers[id]+' 座','BLOCK '+numbers[id],pine);
        else if(!wrap&&b.n)label(s,f,u,y+3.9,.61,6.4,1.54,b.n,b.en,k==='nam'?pine:iron);
      }
      // The four remaining surveyed wings at Tai Hang Sai are shown in
      // transition. The netting and hoardings are illustrative.
      if(wrap){
        block(m,f,0,y-.5,w,3.1,.51,.12,'#497778',iron);
        for(let i=0;i<cols;i++)rect(m,f,(i+.5-cols*.5)*pitch,y-.4,.08,3.08,.66,metal);
        if(w>25)label(s,f,0,y+1.26,.69,9,1.68,'大坑西邨重建工程','TAI HANG SAI ESTATE',pine);
        const n=Math.floor(w/4);
        for(let i=0;i<n;i++){
          const a=(i+.5-n/2)*3.98;
          if((id+j+i)%6<3)rect(m,f,a,y+2.59,3.97,h-2.21,.58,i%2?'#527d73':'#608578');
          rect(m,f,a-1.98,y+2.55,.07,h-2.16,.6,'#dac399');
        }
      }
    }
  }
  // Hexagonal rails share the building buffer. No per-rung Mesh allocations.
  function rail(m,a,b,r,c){
    const dir=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize();
    const v=new THREE.Vector3(0,Math.abs(dir.y)>.98?0:1,Math.abs(dir.y)>.98?1:0).cross(dir).normalize();
    const u=dir.clone().cross(v);
    const at=(p,i)=>p.map((q,j)=>q+r*(v.getComponent(j)*Math.cos(i*Math.PI/3)+u.getComponent(j)*Math.sin(i*Math.PI/3)));
    for(let i=0;i<6;i++)m.quad(at(a,i),at(b,i),at(b,i+1),at(a,i+1),c);
  }
  function playDeck(m,l,s,b,fs,far){
    const y=b.basePD,t=b.top;
    for(const f of fs){
      rect(m,f,0,y,f.w,t-y,0,'#c1c593');
      rect(m,f,0,t-.33,f.w,.39,.04,pine);
      if(f.w<6||far)continue;
      rect(m,f,0,y+.6,f.w-.25,t-y-1.15,.07,'#415954',glass(Math.round(f.w/2),1));
      const n=Math.round(f.w/2.1);
      for(let i=0;i<n;i++)rect(m,f,(i+.5-n/2)*f.w/n,y,.22,t-y,.13,white);
      rect(l,f,0,t-.58,f.w-.26,.065,.15,warm);
    }
    const f=fs[6],at=(a,h,z)=>f.at(a,t+h,z-11.8);
    for(let i=-9;i<9;i++)for(let j=-5;j<5;j++){
      const a=i*2,d=j*2;
      m.quad(at(a,.035,d),at(a,.035,d+2),at(a+2,.035,d+2),at(a+2,.035,d),
        ['#628b89','#879c80','#84aca1','#7393a2'][(i&1)+2*(j&1)]);
    }
    for(const k of [0,6,7,3]){
      const side=fs[k],w=side.w;
      rect(m,side,0,t,w,.38,.01,'#ded7be');
      for(const h of [.56,.78,1.02])rect(m,side,0,t+h,w,.045,.03,pine);
      if(!far)for(let i=0;i<w;i+=1.45)rect(m,side,i-w/2,t+.33,.05,.72,.045,pine);
    }
    if(far)return;
    // Frame the market roof between Nam Fung and Nam Lok houses.
    for(const [r,c,z] of [[2.46,'#227968',.83],[2.04,'#e69536',0],[1.62,'#f5edcf',-.83]]){
      const p=i=>at(Math.cos(i*Math.PI/24)*r,.06+Math.sin(i*Math.PI/24)*r,z);
      for(let i=0;i<24;i++)rail(m,p(i),p(i+1),.076,c);
      for(const a of [-1,1]){
        const q=at(r*a,.047,z);
        rail(m,q,at(r*a,.187,z),.17,iron);
      }
    }
    for(let i=2;i<=22;i+=2){
      const d=i*Math.PI/24;
      rail(m,at(2.46*Math.cos(d),.06+Math.sin(d)*2.46,.83),at(1.62*Math.cos(d),.06+Math.sin(d)*1.62,-.83),.045,'#e4dec5');
    }
    for(const a of [-13,13]){
      const [x,,z]=at(a,0,3),bench=plane(x,z,.43,-.903,3.4);
      block(m,bench,0,t+.39,3.4,.14,0,.54,'#ae7247',stone);
      for(const u of [-1,1])block(m,bench,u,t,.21,.41,.08,.4,iron);
    }
  }
  const stores=[
    ['南山茶餐廳','CHA CHAAN TENG',red],['街坊辦館','GROCER',pine],['中西藥房','DISPENSARY',navy],
    ['粥粉麵飯','NOODLE HOUSE','#ad5529'],['凍肉鮮果','FRESH FOOD','#587441'],['冰室','CAFE','#297772'],
    ['文具書局','STATIONERY','#476781'],['麵包西餅','BAKERY','#8f4832']
  ];
  const commercial={
    // Entry wall, secondary shop runs, Chinese and English signs, accent.
    2298048:[7,[12,15,2],'南山市場','NAM SHAN MARKET',pine],
    2286097:[94,[83,1,28,30,40,71,73,81],'白田商場','PAK TIN COMMERCIAL CENTRE','#a14a34'],
    2302403:[7,[5,9,17],'白田街市','PAK TIN MARKET','#ad5535'],
    2262728:[26,[18,22,24,33],'石硤尾商場','SHEK KIP MEI SHOPPING CENTRE','#397364'],
    301939:[17,[7,8,16,19,0],'石硤尾街市','SHEK KIP MEI MARKET','#aa4e32'],
    265379:[0,[2],'平台熟食檔','COOKED FOOD',red],
    2272287:[4,[],'石硤尾邨','SHEK KIP MEI ESTATE',teal],
    2264666:[1,[13,20,21],'石硤尾公共圖書館　7樓','PUBLIC LIBRARY   7/F',navy],
    297843:[7,[4,9,12],'美禧樓','MEI HEI HOUSE',teal],
    2256836:[1,[0,2,3],'名都廣場','MAINTOWN PLAZA','#825046'],
    91880:[2,[],'仁寶大廈','AMPLE BUILDING',pine]
  };
  function doorway(m,l,s,f,u,y,w,cn,en,col){
    const n=Math.max(4,Math.floor(w/1.26)),q=w/n;
    block(m,f,u,y-.37,w,4.12,.04,.21,iron,stone);
    for(let i=0;i<n;i++){
      const x=u+(i+.5-n/2)*q;
      const door=Math.abs(i+.5-n/2)<1.01;
      rect(m,f,x,y-.15,q-.081,2.75,.271,door?'#233738':'#477379');
      rect(m,f,x,y+1.84,q-.074,.5,.294,'#698886');
      rect(m,f,x,y+.32,q-.072,.076,.3,metal);
      if(door)rect(m,f,x+.27*q,y+.73,.054,.82,.32,white);
      rect(l,f,x,y+2.47,q-.1,.087,.32,'#fcdfa1');
    }
    for(const sign of [-1,1])block(m,f,u+sign*(w/2-.17),y-.69,.36,4.36,.18,.36,cream,stone);
    block(m,f,u,y+2.67,w+.35,.17,.13,.93,col,white);
    block(m,f,u,y+2.84,w,.98,.24,.23,col);
    label(s,f,u,y+3.34,.49,Math.min(w-.16,9.2),.97,cn,en,col);
    rect(l,f,u,y+2.67,w-.23,.066,1.07,warm);
  }
  // Woh Chai Street climbs almost to the bottom of the first residential
  // floor. Keep the fascia continuous but step the sills along the pavement.
  const stalls=[['鮮魚','FISH',teal],['蔬果','PRODUCE','#428153'],['燒味','ROAST',red],['雜貨','GROCER',navy]];
  function lowBay(m,l,s,f,u,z,t,w,i,entry){
    const [name,en,c]=entry||stalls[i%stalls.length],h=t-z;
    const band=Math.min(.92,Math.max(.55,h*.27)),head=t-band;
    rect(m,f,u,z-.53,w,h+.52,.16,'#263c3a');
    for(const a of [-1,1])block(m,f,u+a*(w-.28)*.5,z-.52,.25,h+.5,.18,.24,cream,stone);
    if(entry){
      for(const a of [-1,1]){
        rect(m,f,u+a*w*.343,z-.35,w*.218,h-band+.34,.21,'#43716b');
        rect(m,f,u+a*w*.343,z+.71,w*.218,.095,.22,metal);
      }
      rect(m,f,u,z,w*.44,h-band,.20,'#162d30');
      block(m,f,u,z-.26,w*.65,.28,.21,.35,stone,cream);
    }else{
      const aw=w-.71;
      block(m,f,u,z-.45,aw,1.06,.165,.22,'#b2afa2',white);
      for(let a=0;a<5;a++){
        const x=u+(a-2)*aw/5;
        block(m,f,x,z+.61,aw/5-.07,.18,.19,.24,i%3?'#618266':gold);
        if(h>1.65)rect(m,f,x,z+.79,aw/5-.19,.16,.37,['#95af5e',gold,'#d97246','#a6ca87'][(a+i)%4]);
      }
      rect(m,f,u,head-.23,aw,.12,.19,stone);
    }
    rect(l,f,u,head-.1,w-.45,.064,.37,warm);
    block(m,f,u,head,w,band,.17,.32,c);
    label(s,f,u,head+band*.5,.51,w-.32,band-.04,name,en,c);
    block(m,f,u,t-.095,w,.11,.21,.63,cream,white);
  }
  // Upper Pak Wan Street landing. The stair, paired escalators and lift
  // meet the podium instead of continuing through the road on the high side.
  function pakLanding(m,l,s,f,height,t,far){
    const y=atGrade(f,height,0,8)+.15,upper=t+.21,rise=upper-y,run=12;
    const clay='#a24f37',glassBlue='#407887';
    block(m,f,0,y-.47,27,upper-y+.42,0,.29,'#c58e61');
    block(m,f,-2,y,21,3.8,.3,.23,iron);
    for(let i=-4;i<=4;i++)rect(m,f,i*2.22-2,y+.09,2.11,2.63,.56,glassBlue,glass(2,1,i+6));
    block(m,f,0,y+3.23,26.96,.49,.31,1.15,clay,stone);
    block(m,f,9.65,y-1,5.4,rise+4.7,.3,7.41,glassBlue,navy);
    block(m,f,9.65,upper+3.58,6.12,.28,.24,7.99,white,stone);
    for(const u of [7.04,9.65,12.26])block(m,f,u,y-.51,.21,rise+4.11,7.69,.26,white);
    for(let j=0;j<=3;j++)block(m,f,9.65,y+2.82+j*rise/3,5.36,.19,7.74,.22,white);
    block(m,f,5,y-.37,3.62,rise+.4,.35,7.25,clay,cream);
    block(m,f,4.78,upper-.16,5.3,.25,0,8.24,stone,white);
    const point=(a,d,h)=>f.at(-9+run*a,y+rise*a+h,d);
    for(const d of [2.32,4.87,7.42]){
      m.quad(point(0,d,-.42),point(1,d,-.42),point(1,d,.72),point(0,d,.72),metal);
      m.quad(point(0,d,.72),point(1,d,.72),point(1,d,.89),point(0,d,.89),navy);
      m.quad(point(0,d,.89),point(1,d,.89),point(1,d+.2,.89),point(0,d+.2,.89),iron);
    }
    if(far)return;
    for(let i=0,n=36;i<n;i++){
      const a=i/n,b=(i+1)/n,h=rise/n;
      m.quad(point(a,2.33,0),point(a,7.4,0),point(b,7.4,-h),point(b,2.33,-h),stone);
      m.quad(point(b,2.33,-h),point(b,7.4,-h),point(b,7.4,0),point(b,2.33,0),iron);
    }
    for(const d of [2.32,4.87,7.42]){
      l.quad(point(0,d+.025,.64),point(1,d+.025,.64),point(1,d+.025,.71),point(0,d+.025,.71),warm);
    }
    for(const k of [-1,1]){
      rect(m,f,9.65+k*.58,y,1.12,2.44,7.98,metal);
      rect(m,f,9.65+k*.58,y+.9,.54,1.12,8,navy);
    }
    label(s,f,9.65,y+3.45,8,4.52,.96,'升降機','LIFT',teal);
    label(s,f,4.84,y+2.94,7.67,3.24,1.01,'白田邨','PAK TIN ESTATE',clay);
    label(s,f,-8.42,upper-1.52,.63,9.27,1.54,'白田商場','PAK TIN COMMERCIAL CENTRE',clay);
    for(let j=0;j<5;j++){
      const a=.09+j*.18;
      m.quad(point(a,7.46,.035),point(a+.12,7.46,.035),point(a+.12,7.46,.57),point(a,7.46,.57),j%2?teal:clay);
      for(let k=0;k<7;k++){
        const u=a+.012+k*.014,dy=.14+.27*Math.abs(Math.cos(k*5+j));
        m.quad(point(u,7.48,.09),point(u+.012,7.48,.09),point(u+.012,7.48,dy),point(u,7.48,dy),white);
      }
    }
    rect(l,f,9.65,upper+3.48,5.74,.081,8.04,warm);
  }
  function podium(m,l,s,b,fs,far,height){
    const id=b.id,y=b.basePD,t=b.top,entry=commercial[id];
    const pak=id===2286097||id===2302403,nam=id===2298048;
    const main=entry?.[0],colour=entry?.[4]||teal,base=nam?'#bfcfa2':pak?'#e0c2a3':'#d4c7ad';
    for(const [j,f] of fs.entries()){
      const w=f.w;
      rect(m,f,0,y-.33,w,t-y+.33,0,base);
      rect(m,f,0,t-.35,w,.32,.052,colour);
      if(w<3)continue;
      const ground=atGrade(f,height),v=Math.max(y,ground),h=t-v;
      for(let a=t-4.5;a>v+2.15;a-=3.75){
        rect(m,f,0,a,w-.26,1.73,.05,'#395158',glass(Math.ceil(w/2),1,j));
        rect(m,f,0,a-.2,w,.22,.105,white);
      }
      if(h>3.5)rect(m,f,0,v+.48,w-.3,2.12,.04,'#364e50',glass(Math.ceil(w/2.53),1,j));
      if(pak&&h>5.1){
        const n=Math.ceil(w/1.58);
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*w/n;
          const c=['#e7af57','#bc6645','#e4c09b','#99483b','#e8d7bc'][(i+j)%5];
          rect(m,f,u,v+3.61,w/n-.13,h-4.13,.12,c);
          if(!far)block(m,f,u-w/n*.4,v+3.61,.095,h-3.74,.1,.28,white,stone);
        }
      }
      if(id===2286097&&j===94){pakLanding(m,l,s,f,height,t,far);continue;}
      if(!entry||far||w<5||(!(entry[1].includes(j))&&main!==j))continue;
      const n=Math.max(1,Math.floor(w/7.2)),pitch=w/n;
      for(let i=0;i<n;i++){
        const u=(i+.5-n*.5)*pitch,grade=atGrade(f,height,u);
        const floor=id===265379?y:Math.max(y-.18,grade);
        if(t-floor<3.86){
          const door=i===Math.floor(n/2)&&main===j;
          if(t-floor>1.38)lowBay(m,l,s,f,u,floor,t,pitch-.04,i+j,door?[entry[2],entry[3],colour]:null);
          continue;
        }
        if(i===Math.floor(n/2)&&main===j){
          doorway(m,l,s,f,u,floor,pitch-.38,entry[2],entry[3],colour);
          continue;
        }
        const a=(id+j+i)%stores.length,[name,en,c]=stores[a];
        shop(m,l,s,f,u,floor,pitch-.2,!a&&!nam?'港式茶餐廳':name,en,c,white,a!==2&&a!==6);
        if((i+j)%3===0||id===265379){
          const n=12,z=floor+2.99;
          for(let k=0;k<n;k++){
            const x=u-pitch*.48+k*pitch*.96/n,r=x+pitch*.96/n;
            m.quad(f.at(x,z,.46),f.at(x,z-.48,1.32),f.at(r,z-.48,1.32),f.at(r,z,.46),k%2?cream:c);
          }
        }
      }
    }
  }
  // Number of the surveyed edge that faces the approach, then the sign.
  const halls={
    2256838:[5,'石硤尾邨服務設施大樓','ANCILLARY FACILITIES BLOCK',navy],
    264453:[21,'石硤尾社區會堂','SHEK KIP MEI COMMUNITY HALL',teal],
    2272499:[16,'白田社區綜合大樓','PAK TIN COMMUNITY COMPLEX',teal],
    103100:[9,'大坑東社區中心','TAI HANG TUNG COMMUNITY CENTRE',red],
    2250075:[27,'香港盲人輔導會','SOCIETY FOR THE BLIND',pine],
    2076086:[27,'公共衞生檢測中心','PUBLIC HEALTH LABORATORY CENTRE',navy],
    2238977:[15,'深信學校','FAITH LUTHERAN SCHOOL',red],
    2238978:[1,'嶺南大學香港同學會直資小學','LINGNAN ALUMNI PRIMARY SCHOOL',navy],
    2245686:[15,'張明添中學','CHANG MING THIEN COLLEGE',navy],
    2245687:[7,'廠商會中學','CMA SECONDARY SCHOOL',pine],
    2238980:[8,'惠僑英文中學','WAI KIU COLLEGE',pine],
    2218924:[26,'聖方濟愛德小學','ST. FRANCIS OF ASSISI',navy],
    45696:[1,'宏恩基督教學院','GRATIA CHRISTIAN COLLEGE',red],
    173748:[2,'上智英文書院','HOLY TRINITY COLLEGE',red],
    111784:[15,'銘賢書院','MING YIN COLLEGE',navy],
    103047:[7,'匯基書院','UNITED CHRISTIAN COLLEGE',navy],
    2076415:[8,'石硤尾公園體育館','SHEK KIP MEI PARK SPORTS CENTRE',teal],
    2271304:[0,'石硤尾公園','SHEK KIP MEI PARK',pine],
    2256658:[7,'南山邨停車場','NAM SHAN CAR PARK',pine],
    2268752:[1,'賽馬會創意藝術中心','JCCAC  ·  30 PAK TIN STREET',pine]
  };
  function studios(m,l,s,f,y,t,j){
    // Alternate flights, landings, a separate top rail and sloping stringers.
    const step=(t-y)/9,w=Math.min(f.w-.65,6.5);
    rect(m,f,0,y,w,t-y-.3,.43,'#394c43');
    for(let i=0;i<8;i++){
      const q=i%2?-1:1,a=q*(w/2-.68),v=y+.55+i*step;
      for(const [h,thick,c] of [[0,.58,'#6c997d'],[.53,.11,white],[1.38,.09,white]]){
        const point=(x,b)=>f.at(x,b,1.07);
        m.quad(point(-a,v+h),point(a,v+h+step),point(a,v+h+step+thick),point(-a,v+h+thick),c);
      }
      for(let k=0;k<=12;k++)rect(m,f,a*(k/6-1),v+.56+step*k/12,.048,.87,1.064,white);
      block(m,f,a+.29*q,v+step,1.28,.51,.49,.65,'#87ab91',white);
      rect(l,f,a,v+step-.11,1.1,.087,1.03,warm);
    }
    if(j===26)label(s,f,0,t-1.6,1.1,5.1,1.18,'賽馬會創意藝術中心','JCCAC',pine);
  }
  function fireStation(m,l,s,f,y,w){
    const q=(w-4.45)/4;
    for(let i=0;i<4;i++){
      const u=(i-1.5)*q-1.63;
      block(m,f,u,y-.32,q-.16,5.53,.12,.101,iron);
      rect(m,f,u,y,q-.6,4.73,.25,'#ae382c');
      stripes(m,f,u,y+.17,q-.64,4.48,.29,'#d25f46',23);
      for(let a=-2;a<=2;a++)rect(m,f,u+a*.91,y+1.88,.83,.62,.32,'#3a4b4f');
      block(m,f,u-q/2,y-.53,.4,6.8,.11,.42,white,stone);
      rect(l,f,u,y+4.95,q-.64,.12,.41,warm);
    }
    const u=w/2-1.82;
    rect(m,f,u,y,2.79,3.54,.24,'#384946');
    rect(m,f,u,y,.06,3.54,.27,white);
    block(m,f,0,y+5.4,w,.21,.08,.74,white,stone);
    label(s,f,0,y+6.29,.31,10.8,1.36,'石硤尾消防局','SHEK KIP MEI FIRE STATION',red);
  }
  function civic(m,l,s,b,fs,k,y,t,far,height){
    const id=b.id,info=halls[id],studio=k==='art',school=k==='campus',sports=k==='stadium',fire=k==='fire',depot=k==='depot';
    const accent=info?.[3]||(school?['#8e503e',pine,navy][id%3]:depot?'#647c79':'#568184');
    const base=studio?'#e4e0ce':school?['#e9d2b3','#e8dcc7','#cf9c81'][id%3]:sports?'#c3d1bf':fire?'#efe1cf':depot?'#b0ada0':'#dadad1';
    const levels=studio?9:sports?id===2076415?3:1:fire?2:Math.max(1,Math.round((t-y)/3.86));
    const rise=(t-y)/levels;
    for(const [j,f] of fs.entries()){
      const w=f.w,main=j===info?.[0]&&(id!==2256838||w>50),h=t-y;
      const floor=atGrade(f,height),ground=Math.max(y-.21,floor);
      rect(m,f,0,y-.19,w,h+.19,0,base);
      if(w<1.85)continue;
      const n=Math.max(1,Math.round(w/(studio?3.22:3.63))),pitch=w/n;
      const columns=sports||id===2076086;
      const pier=columns?.42:studio?.16:.23;
      if(sports||fire)rect(m,f,0,t-1.1,w,1.07,.094,accent);
      if(columns||far)rect(m,f,0,y+.6,w-.33,h-1.82,.03,columns?'#3b636d':'#586e69',glass(n,levels,id+j));
      if(far){
        if(studio)for(let i=0;i<9;i++)rect(m,f,0,y+i*rise,w,.92,.12,'#8eab8e');
        continue;
      }
      for(let i=0;i<levels;i++){
        const a=y+i*rise;
        if(!columns)rect(m,f,0,a+.91,w-.35,rise-1.29,.055,depot?iron:studio?'#59756f':'#526973',glass(n,1,id+j+i*3));
        if(depot)stripes(m,f,0,a+1,w-.25,rise-1.42,.102,'#84938f',5);
        rect(m,f,0,a+.14,w,.62,.087,studio?'#89ab90':fire?red:base);
        block(m,f,0,a+.72,w,.15,.065,studio?.33:.21,studio?white:base,stone);
        if(studio||school)rect(m,f,0,a+rise-.89,w,.07,.13,white);
      }
      for(let a=0;a<=n;a++){
        const u=(a/n-.5)*(w-pier);
        rect(m,f,u,y,pier,h,.17,base);
        if(columns||a%4===0)block(m,f,u,y,pier,h,.157,.24,base,columns?accent:stone);
        if(studio&&a<n)rect(m,f,u+pitch*.47,y,.057,h,.12,metal);
      }
      if(fire&&j===3){fireStation(m,l,s,f,ground,w);continue;}
      if(studio&&id===2268752&&(j===2||j===26))studios(m,l,s,f,y,t,j);
      if(studio&&id===2268752&&(j===14||j===24||j===9)){
        const hues=['#dfae43','#c34f39','#257873','#374d68'];
        for(let i=0;i<4;i++){
          const x=(i-1.5)*3.05;
          block(m,f,x,y+4.4,2.72,7.9,.52,.094,hues[i]);
          for(let k=0;k<5;k++)rect(m,f,x+(k%2?.35:-.35),y+4.94+k*1.22,1.73,.75,.63,hues[(i+k+1)%4]);
        }
        label(s,f,0,y+3.26,.655,9.2,1.75,'賽馬會創意藝術中心','JCCAC',pine);
      }
      if(id===2271304&&j===2){
        // Five stepped rows facing the pitch, with breaks for the aisles.
        block(m,f,0,t-.32,w-.3,.24,.16,4.5,pine,metal);
        for(let row=0;row<5;row++){
          const h=36.51+row*.36,d=4.38-row*.74;
          block(m,f,0,34,w-2,h-34,d-.74,.74,'#afada0',stone);
          for(let seat=-3;seat<=3;seat++)block(m,f,seat*13,h,11,.21,d-.59,.49,row%2?'#54786b':teal);
        }
      }
      if(!main||w<4.8)continue;
      if(sports&&id===2076415){
        // Recessed lower level and a short stepped approach to the sloping path.
        const entry=floor+.6;
        block(m,f,0,y-6,w-.25,6,.02,.15,stone);
        for(let i=0;i<7;i++)block(m,f,0,entry-3,10.4,3-i*.16,.28+i*.32,.32,'#b6b5a7',cream);
        doorway(m,l,s,f,0,entry,10,info[1],info[2],accent);
        label(s,f,0,entry+5.4,.62,8.2,1.42,info[1],'',base,accent);
        for(let i=-4;i<=4;i++)block(m,f,i*2.11,y+5,.73,11,.35,.46,i%2?'#608998':'#91bfb2',metal);
        continue;
      }
      if(id===2256838){
        label(s,f,0,t-3.39,.44,14,2.26,'石硤尾公共圖書館','SHEK KIP MEI PUBLIC LIBRARY   7/F',navy);
      }
      if(t-ground>=3.85){
        const width=Math.min(w-.6,studio?7.5:school?8.4:10);
        doorway(m,l,s,f,0,ground,width,info[1],info[2],accent);
        if(studio||school||sports||id===2256838){
          label(s,f,0,ground+5.4,.62,Math.min(width,8.2),1.42,studio?'J C C A C':info[1],'',base,accent);
          for(const a of [-1,1])block(m,f,a*(width/2-.08),ground, .29,5.94,.45,.20,accent);
        }
      }
    }
  }
  // Merge foundation reveals into the same batch as the facade. A tower on
  // a surveyed deck must keep its underside open for the podium underneath.
  function footings(m,b,fs,height,y,far){
    if(b.base>2)return;
    for(const f of fs){
      const n=Math.max(1,Math.ceil(f.w/4));
      let bottom=y;
      for(let i=0;i<=n;i++)bottom=Math.min(bottom,atGrade(f,height,(i/n-.5)*f.w)-.53);
      if(bottom>=y-.19)continue;
      rect(m,f,0,bottom,f.w,y-bottom-.15,.012,'#a39e8e');
      if(!far&&bottom<y-1.12&&f.w>3){
        rect(m,f,0,y-.45,f.w,.22,.056,'#727b75');
        for(let i=1;i<n;i++)rect(m,f,(i/n-.5)*f.w,bottom,.19,y-bottom-.23,.048,'#c2beac');
      }
    }
  }
  function batch(g,s,height,far=false){
    let other,houses,l;
    return {draw(b){
      if(!replaces(b))return false;
      const m=colours[kinds.get(b.id)]?(houses??=shell('石硤尾 · 屋邨',g,'rooms')):(other??=shell('石硤尾 · 建築',g,'rooms'));
      l??=shell('石硤尾 · 夜燈',g);
      const id=b.id,k=kinds.get(id),fs=faces(b.p),y=b.basePD,t=b.top;
      if(k==='station'){
        // The station sits on a steep rise. Use the pavement right at the
        // mouth for the stair threshold, not the hill behind the vent shaft.
        const spec=exits[id],h=atGrade(fs[spec[1]],height);
        HKSSPModels.station(m,l,s,{...b,top:Math.max(h+3.31,t)},fs,height,far,spec,'石硤尾','Shek Kip Mei');
        return true;
      }
      footings(m,b,fs,height,y,far);
      roof(m,b,t,k==='court'?'#758783':k==='malls'?'#b7aa92':'#afaea1');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y,f.w,t-y,0,stone);
      if(k==='court')playDeck(m,l,s,b,fs,far);
      else if(k==='malls')podium(m,l,s,b,fs,far,height);
      else if(colours[k])flats(m,l,s,b,fs,k,y,t,far);
      else civic(m,l,s,b,fs,k,y,t,far,height);
      return true;
    },finish(){
      houses?.finish(false,windowFinish());
      other?.finish();
      if(!far)l?.finish('night');
    }};
  }
  return {batch,owns,replaces,exit};
})();
