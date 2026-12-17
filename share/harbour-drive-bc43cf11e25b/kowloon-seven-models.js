// A single owner for each survey solid, including multi-part buildings.
// Field surfaces, the gas holder and hillside markings belong to stream cells.
window.HKKowloonSevenModels=(()=>{
  const {faces}=HKCoastModels.geometry;
  const groups={
    waterloo:[157590,61711,224039,224710,200658,228945,310888,335192,201553,200657,201140,224042,227149,102123,201554,201550,257437,201555,88092,201127,265243,226313],
    yw:[80917],
    stamford:[326505],
    school:[324038,324045,324039,51477,340388,1336293,256682,256684,251918,251715,287105],
    club:[137817],
    beacon:[2242787],
    mansion:[125655,123943,123312,123526,224812,324414,324410,324411,324412],
    dbs:[234519,234520,83321,158444,83322,234518,234935],
    ridge:[2174063,2076351,2077913,2244109,2244110,2227906,2171491,2174035,2085389,2174274,2242786,2174529,2242617,2089057],
    dome:[2044509],
    summit:[2043636,2044994],
    pool:[1290650,1290651],
    fire:[146042],
    ambulance:[145578],
    church:[115581],
    air:[292433],
    hospital:[115631,157750,148292,157298,336567,336569,155720],
    court:[225442,256629],
    police:[146858],
    estate:[156879,336686,336688,336690,336692],
    chun:[60645,146188,146356],
    factory:[101858,102380,102280,101000,100603,100601,102374,88108],
    gardens:[52927,175328,179337],
    villa:[13809,88710,100897,100903,100948,101300,101355,101359,101365,101366,101370,101420,101744,101874,101941,102232,102290,102359,140332,142441,142662,145600,145653,145894,145896,146139,146287,146297,146543,146799,147015,147278,147281,147283,147430,147511,147523,147768,147786,148127,154423,154665,154671,154931,154933,155457,155472,156455,156469,156681,156682,157140,157145,157598,157611,157686,157690,157900,157909,157977,157978,157979,158139,158160,158201,158374,158375,158382,158608,158609,158610,158664,158667,159384,159454,159483,159541,159547,159676,159679,159728,159794,159797,159948,159954,160025,240472,261778]
  };
  const types=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&b.p?.length>=3&&owns(b.id);
  const ivory='#f1eddf',ink='#193344',aqua='#337c78',copper='#c59568',warm='#ffe0aa',silver='#c6d4d2';
  // Frontage targets are on the street side, independent of the taxi stops.
  const doors={
    80917:['香港基督教女青年會','YWCA • WATERLOO HILL',670,-2532],
    102123:['仁華園','MANDARIN GARDEN',795,-2624],
    326505:['史丹福美國學校','STAMFORD AMERICAN SCHOOL',877,-2545],
    324038:['創知中學','SCIENTIA SECONDARY SCHOOL',855,-2600],
    234519:['拔萃男書院','DIOCESAN BOYS’ SCHOOL',429,-2930],
    123943:['KADOORIA','KADOORIE AVENUE',545,-3149],
    324414:['ST. GEORGE’S MANSIONS','KADOORIE HILL',666,-2820],
    224812:['聖佐治大廈','ST. GEORGE APARTMENTS',845,-3056],
    2242787:['畢架山小學','ESF BEACON HILL SCHOOL',843,-5093],
    2174063:['龍景樓','BEACON HILL COURT',611,-5273],
    137817:['九龍仔業主會','KOWLOON TSAI',991,-4012],
    51477:['賽馬會官立中學','JOCKEY CLUB GSS',1107,-3684],
    340388:['東華三院黃笏南中學','WONG FUT NAM COLLEGE',1087,-3625],
    1336293:['伯特利神學院','BETHEL BIBLE SEMINARY',1708,-3925],
    1290651:['九龍仔游泳池','KOWLOON TSAI SWIMMING POOL',1608,-4142],
    146042:['馬頭涌消防局','MA TAU CHUNG FIRE STATION',1928,-3164],
    145578:['馬頭涌救護站','MA TAU CHUNG AMBULANCE DEPOT',1860,-3188],
    115581:['聖三一座堂','HOLY TRINITY CATHEDRAL',1976,-3273],
    292433:['中國香港飛行總會','HONG KONG AVIATION CLUB',2078,-3116],
    115631:['靈光醫務所','EMMANUEL MEDICAL MISSION',1842,-3118],
    225442:['九龍城裁判法院','KOWLOON CITY MAGISTRATES’ COURTS',1606,-3244],
    146858:['九龍城警署','KOWLOON CITY POLICE STATION',1550,-3168],
    157750:['香港眼科醫院','HONG KONG EYE HOSPITAL',1510,-3161],
    336567:['聖德肋撒醫院','ST. TERESA’S HOSPITAL',1517,-3413],
    155720:['播道醫院','EVANGEL HOSPITAL',1757,-3250],
    287105:['馬頭涌官立小學','MA TAU CHUNG GOVERNMENT PRIMARY SCHOOL',1710,-3186],
    156879:['芙蓉樓','FU YUNG HOUSE',1660,-3040],336686:['夜合樓','MA TAU WAI ESTATE',1840,-3130],
    336688:['玫瑰樓','MA TAU WAI ESTATE',1800,-3020],336690:['水仙樓','MA TAU WAI ESTATE',1700,-2920],
    336692:['洋葵樓','MA TAU WAI ESTATE',1844,-2910],60645:['真善美村','CHUN SEEN MEI CHUEN',1821,-3198]
  };
  // Long and transverse axes of the park's surveyed pitches.
  const sites=[
    [1456.2,-3830.8,'track',.817,.576,102,60],
    [1388,-4024,'pitch',.286,-.958,98,52],
    [1453.4,-3988.5,'pitch',.222,-.975,99,64],
    [1331.5,-4050,'pitch',.293,-.956,92,54],
    [1485,-4315,'wall'],[2278,-2664,'gas']
  ];
  function allot(stream){
    for(const row of sites)(stream.bucket(row[0],row[1]).sevenSites??=[]).push(row);
  }
  function clearTree(x,z){
    if(x>2256&&x<2300&&Math.hypot(x-2278,z+2664)<21)return true;
    if(x<1250||x>1590||z< -4340||z> -3710)return false;
    if(z< -4290&&x>1445&&x<1526)return true;
    for(let i=0;i<4;i++){
      const [a,b,,c,s,w,d]=sites[i],u=Math.abs((x-a)*c+(z-b)*s),v=Math.abs((z-b)*c-(x-a)*s);
      if(i?u<w/2+2&&v<d/2+2:Math.hypot(Math.max(0,u-42),v)<45||u<40&&v<57)return true;
    }
    return false;
  }
  function batch(group,s,height,far=false){
    const {shell}=HKCoastModels.geometry,{rect,roof,label,ledge}=HKTsimModels.geometry;
    const {glass,block,plane}=HKJordanModels.geometry;
    let m,l;
    const solid=()=>m??=shell('九龍城 • 街區',group,'rooms');
    const lamps=()=>l??=shell('九龍城 • 夜景',group);
    const glow=(...a)=>{if(!far)rect(lamps(),...a);};
    function front(fs,x,z){
      let best,score=-Infinity;
      for(const f of fs){
        const [u,,v]=f.at(0,0,0),[a,,b]=f.at(0,0,1);
        const d=Math.hypot(u-x,v-z),facing=((x-u)*(a-u)+(z-v)*(b-v))/(d||1);
        const rank=28*facing+Math.min(22,f.w)-d-(f.w<6?36:0);
        if(rank>score){score=rank;best=f;}
      }
      return best;
    }
    function sill(b,f){
      if(b.base>1)return b.basePD;
      const [x,,z]=f.at(0,0,0);
      return Math.min(b.basePD,height(x,z))-.62;
    }
    function entrance(f,y,text,color=ink,span=16,d=.44){
      const w=Math.min(f.w*.87,span);
      if(w<3)return;
      rect(m,f,0,y-.65,w,5.6,d,color);
      if(far)return;
      const n=Math.max(2,Math.floor(w/1.65));
      for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*w;
        rect(m,f,u,y,w/n-.12,3.1,d+.05,i%3?'#385861':'#638187');
        rect(m,f,u,y+1,w/n-.16,.1,d+.09,silver);
        rect(m,f,u+.42,y+.76,.055,1.05,d+.1,ivory);
      }
      block(m,f,0,y+3.12,w+.3,.2,d,.89,silver,ink);
      glow(f,0,y+3.05,w,.095,d+.11,warm);
      label(s,f,0,y+4.14,d+.1,w*.9,1.58,text[0],text[1],color);
    }
    const tau=2*Math.PI,slate='#435a63',red='#ac3d32',green='#22645b';
    // Walls sink to the lower of the local slope and surveyed foundation.
    // Upper solids sit exactly on their podium, without an extra shop level.
    function wall(b,f,color){
      const y=sill(b,f);
      rect(m,f,0,y,f.w,b.top-y,0,color);
      if(!b.base){
        for(const side of [-1,1]){
          const [x,,z]=f.at(side*f.w/2,0,0),low=height(x,z)-.4;
          if(low<y)m.tri(f.at(-side*f.w/2,y,0),f.at(side*f.w/2,y,0),f.at(side*f.w/2,low,0),color);
        }
      }
    }
    function residence(b,k,fs,door){
      const villa=k==='villa',estate=k==='estate'||k==='chun',lux=k==='mansion',ridge=k==='ridge';
      const white=villa?['#f3e9ce','#e8e7df','#ede3d1'][b.id%3]:estate?'#ede1c8':lux?'#e7d4bb':ivory;
      const trim=estate?(k==='chun'?'#a0bcae':'#e0ae55'):lux?'#987155':ridge?'#627779':villa?'#577266':['#86a69d','#9e7567','#afb9be'][b.id%3];
      const top=b.top,y=b.basePD,h=top-y,open=b.base<1?(villa?0:3.25):.2;
      const rows=Math.max(1,Math.round((h-open)/(villa?3.75:lux?3.85:3.1))),dy=(h-open)/rows;
      roof(m,b,top,villa?['#ad614c','#7b7972','#a97863','#c8bca7'][b.id%4]:'#98978c');
      const gate=villa&&fs.reduce((a,f)=>f.w>a.w?f:a);
      for(const f of fs){
        wall(b,f,white);
        const w=f.w;
        if(w<1.3||dy<1)continue;
        const cols=Math.max(1,Math.round(w/(villa?3.1:estate?2.2:2.7)));
        rect(m,f,0,y+open+.26,w*(villa?.8:.92),h-open-.52,.04,villa?'#7d9293':lux?'#527682':estate?'#838887':'#658289',glass(cols,rows,b.id));
        rect(m,f,0,top-.4,w,.4,.1,trim);
        if(far)continue;
        if(villa){
          block(m,f,0,top-.14,w+.25,.26,.02,.38,white,'#a9a397');
          if(w<3.3)continue;
          for(let i=1;i<cols;i++)rect(m,f,w*.8*(i/cols-.5),y+.26,.42,h-.52,.08,white);
          for(let i=1;i<rows;i++)block(m,f,0,y+i*dy-.3,w,.38,.04,.21,white,trim);
          if(gate===f){
            const span=Math.min(w*.5,4.4);
            rect(m,f,0,y,span,2.75,.31,'#494b43');
            block(m,f,0,y+2.76,span+.5,.18,.13,.73,white,trim);
            for(const sign of [-1,1])block(m,f,sign*(span/2-.12),y-.25,.24,3,.3,.4,white);
            glow(f,0,y+2.58,span*.77,.1,.34,warm);
          }
          continue;
        }
        if(w>4.5){
          if(lux||ridge){
            const n=Math.ceil(w/4.6);
            for(let i=0;i<=n;i++)block(m,f,(i/n-.5)*(w-.42),y,.39,h+.36,.06,.29,white,trim);
          }
          if(k==='waterloo'){
            const bays=Math.ceil(w/4.8);
            for(let j=1;j<bays;j++)rect(m,f,(j/bays-.5)*w,y,.36,h,.17,white);
            for(let j=0;j<rows;j++){
              const level=y+open+j*dy;
              rect(m,f,0,level,w,.81,.18,white);
              if(w>6){
                const u=w*.224,bw=w*.39;
                block(m,f,u,level,bw,.63,.19,.48,white,trim);
                rect(m,f,u,level+.84,bw,.085,.65,trim);
                for(const a of [-1,0,1])rect(m,f,u+a*(bw/2-.05),level+.63,.07,.26,.65,trim);
                if(j%2===1)block(m,f,-w*.25,level+.25,.92,.51,.19,.25,'#c9c7b7',slate);
              }
            }
          }
          if(w>7&&k!=='waterloo')for(let j=1;j<rows;j++){
            const level=y+open+j*dy;
            if(estate){
              rect(m,f,0,level-.78,w,.79,.11,'#545a55');
              rect(m,f,0,level-.53,w,.46,.18,white);
              ledge(m,f,0,level,w,.31,trim);
            }else{
              rect(m,f,0,level-.24,w,.45,.15,white);
              if(!lux&&w>10&&j%2===1)block(m,f,w*.23,level-.15,w*.34,.45,.12,.29,trim,white);
            }
          }
          if(estate){
            for(let i=0,n=Math.ceil(w/13);i<n;i++)rect(m,f,((i+.5)/n-.5)*w,y,1.05,h,.23,trim);
            for(let i=0,n=Math.floor(w/4);i<n;i++)rect(m,f,((i+.5)/n-.5)*w,y,.31,3.37,.21,ivory);
          }
        }
        if(f===door&&b.base<=1)entrance(f,y,doors[b.id],lux?'#644b40':estate?green:slate,13);
      }
    }
    // Arcade openings are cut in silhouette against dark, recessed glazing.
    function arches(f,y,n,w,h,stone){
      const span=w/n,r=span*.39;
      for(let i=0;i<n;i++){
        const u=(i+.5)*span-w/2;
        rect(m,f,u,y,2*r,h-r,.18,'#294345');
        const p=(j,R)=>f.at(u+R*Math.cos(j*Math.PI/8),y+h-r+R*Math.sin(j*Math.PI/8),.2);
        for(let j=0;j<8;j++){
          m.tri(p(j,r),p(j+1,r),p(0,0),'#294345');
          m.quad(p(j,r),p(j+1,r),p(j+1,r+.19),p(j,r+.19),stone);
        }
        rect(m,f,u,y,.1,h,.23,stone);
        rect(m,f,u,y+h-r,2*r,.11,.23,stone);
      }
    }
    function heritage(b,k,fs,door){
      const holy=k==='church',y=b.basePD,top=b.top,h=top-y;
      const tile=holy?'#387465':'#96503d',stone=holy?'#d2c2a7':'#eed6ac';
      roof(m,b,top,tile);
      for(const f of fs){
        const w=f.w;
        wall(b,f,stone);
        if(w<1.2)continue;
        rect(m,f,0,y,w,1.05,.04,'#837c73');
        if(holy||b.id===234519){
          const r=Math.min(w/2,.96);
          // Tile apron, lifted corners and a separate shadow line.
          for(const side of [-1,1]){
            const p=(u,hi,lift)=>f.at(u*side,top+(hi?0:-1.35)+lift,hi?-.76:.65);
            m.quad(p(0,0,0),p(w/2-r,0,0),p(w/2-r,1,0),p(0,1,0),tile);
            m.quad(p(w/2-r,0,0),p(w/2,0,holy?.34:0),p(w/2,1,0),p(w/2-r,1,0),tile);
          }
          block(m,f,0,top-1.68,w,.25,0,.44,holy?red:ivory,slate);
        }
        if(!far&&w>4&&(holy||b.id===234519)){
          const bays=Math.ceil(w/(holy?4.6:3.8));
          arches(f,y+1.3,bays,w,Math.min(h-3.4,holy?6.8:3.65),ivory);
          if(!holy)rect(m,f,0,y+5.4,w*.9,h-7.35,.07,slate,glass(bays,1,b.id));
          if(holy){
            rect(m,f,0,top-3.1,w,.46,.12,red);
            if(f===door){
              block(m,f,0,top-3.2,1.95,4.8,.22,.58,stone);
              rect(m,f,0,top-2.6,.23,3.75,.87,red);
              rect(m,f,0,top-.25,1.6,.22,.87,red);
            }
          }
        }else rect(m,f,0,y+1.26,w*.85,h-3.45,.09,'#657c7a',glass(Math.ceil(w/3.3),Math.max(1,Math.round(h/4)),b.id));
        if(f===door)entrance(f,y,doors[b.id],holy?green:'#793c2c',holy?6:12);
      }
    }
    function fireBays(f,y,title){
      const n=Math.max(1,Math.floor(f.w/4.25)),w=f.w/n;
      for(let i=0;i<n;i++){
        const u=(i+.5)*w-f.w/2;
        block(m,f,u,y-.1,w-.34,4.5,.05,.23,'#9c3029','#662c22');
        if(!far){
          for(let j=1;j<5;j++)rect(m,f,u,y+j*.84,w-.4,.055,.3,'#db6550');
          for(const v of [-1,0,1])rect(m,f,u+v*w*.27,y+2.32,w*.232,.7,.32,'#3f5154');
          rect(m,f,u,y,.047,4.3,.33,'#763630');
          glow(f,u,y+4.4,w*.46,.13,.32,warm);
        }
      }
      block(m,f,0,y+4.48,f.w,.3,.1,.77,ivory,slate);
      label(s,f,0,y+5.67,.18,Math.min(f.w*.9,15),1.58,title[0],title[1],red);
    }
    const palette={
      school:['#ede5cf','#587c88','#27637b'],beacon:[ivory,'#6a91a4','#36558b'],
      yw:['#f6e4d5','#636f7a','#964a59'],stamford:[ivory,'#36617c','#244976'],
      club:[ivory,'#719189',green],air:['#f1e7cf','#536f7c','#1f4969'],
      court:['#c1b1a0','#435866','#907a66'],police:['#e6e2cf','#446476','#244566'],
      hospital:['#ece6db','#618490','#14756e'],fire:[ivory,'#6b828e',red],
      ambulance:[ivory,'#738585',red],pool:['#e9eee9','#427783','#20848a'],
      factory:['#adaba2','#5b7375','#86604f'],summit:[silver,slate,slate]
    };
    function publicBuilding(b,k,fs,door){
      const [stone,tint,trim]=palette[k],y=b.basePD,top=b.top,h=top-y;
      const pool=k==='pool',court=k==='court',works=k==='factory',engine=k==='fire'||k==='ambulance';
      const open=b.base>1?.25:engine?6.65:h>9?4.4:.82;
      roof(m,b,top,pool?b.id===1290651?'#d7c5a8':'#c5d8d9':k==='air'?red:'#acaeaa');
      for(const f of fs){
        wall(b,f,stone);
        const w=f.w,rows=Math.max(1,Math.round((h-open)/3.56));
        if(w<.82)continue;
        const floor=y+open,upper=h-open-.86;
        rect(m,f,0,floor,w*.93,upper,.055,tint,glass(Math.ceil(w/(pool?1.6:2.65)),rows,b.id));
        rect(m,f,0,top-.73,w,.68,.11,trim);
        if(b.id===1290651&&w>3){
          rect(m,f,0,top,w,1.14,.07,'#789999');
          rect(m,f,0,top+1.08,w,.10,.09,ivory);
          if(!far)for(let n=Math.ceil(w/3),i=0;i<n;i++)
            rect(m,f,(i/n-.5)*w,top,.13,1.18,.12,ivory);
        }
        if(pool||court||k==='stamford'){
          block(m,f,0,top-.32,w+.18,.47,.07,pool?.94:.46,stone,tint);
          if(!far&&w>2){
            const n=Math.ceil(w/(court?4.1:pool?2.2:3.5));
            for(let i=0;i<=n;i++){
              const u=(i/n-.5)*(w-.4);
              block(m,f,u,y,court?.72:.32,h-.3,.08,court?.53:.37,stone,trim);
              if(court&&i%3===0)glow(f,u,y,.075,h-.55,.62,'#e8ba80');
            }
          }
        }else if(!far&&w>4){
          const rhythm=k==='hospital'?1:works?3:2;
          for(let i=1;i<rows;i+=rhythm)rect(m,f,0,floor+upper*i/rows-.19,w,.39,.13,stone);
          if(w>12)block(m,f,-w*.33,floor,Math.min(2.5,w*.12),upper,.08,.15,trim,stone);
        }
        if(works&&w>8){
          rect(m,f,0,y+.06,w*.86,3.77,.1,slate);
          if(!far){
            for(let j=0;j<10;j++)rect(m,f,0,y+.36*j+.1,w*.85,.1,.16,'#819693');
            for(let j=0,n=Math.floor(w/6);j<n;j++)rect(m,f,(j/n-.5)*w*.86,y,.35,4,.22,stone);
            block(m,f,0,y+3.93,w,.26,.08,.74,trim);
          }
        }
        if(f===door){
          if(b.base>1)label(s,f,0,y+2.8,.72,Math.min(w*.9,16),1.65,doors[b.id][0],doors[b.id][1],trim);
          else if(engine)fireBays(f,y,doors[b.id]);
          else{
            entrance(f,y,doors[b.id],trim,19,.72);
            if(k==='hospital'&&h>=10&&w>=5){
              rect(m,f,0,y+5.7,3.6,3.6,.37,ivory);
              rect(m,f,0,y+6,.85,3,.4,red);
              rect(m,f,0,y+7.05,3,.85,.41,red);
            }
          }
        }
      }
      if(b.id===1290651)outdoorPool(top);
      if(b.id===1290650)poolCanopy(top);
    }
    function outdoorPool(top){
      const f=plane(1469,-4102,-.217,.976,25);
      function slab(u,v,w,h,y,color){
        const p=(i,j)=>f.at(u+i*w/2,top+y,v+j*h/2);
        m.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),color);
      }
      slab(0,0,26.6,33,.08,ivory);
      slab(0,0,25,31,.11,'#4dbbc4');
      for(let i=1;i<8;i++)slab(-12.5+25*i/8,0,.22,31,.14,i===4?'#ecd673':'#1f758d');
      // Asymmetric children's basin, simplified from OSM way 1430799889.
      const outline=[[1453.5,-4083.8],[1479.3,-4077.4],[1485.2,-4078.3],[1487.6,-4077.3],[1489.7,-4075],[1489.9,-4072.2],[1487.7,-4068.2],[1485.7,-4066.7],[1481.7,-4065.6],[1473.7,-4066.3],[1465,-4070.8],[1456.9,-4071.1],[1453.7,-4072.7],[1450.5,-4077.7],[1450.5,-4081.9],[1451.3,-4083.2]];
      roof(m,{p:outline},top+.13,ivory);
      roof(m,{p:outline.map(([x,z])=>[1470+(x-1470)*.94,-4074+(z+4074)*.88])},top+.15,'#57bcc7');
      slab(33,-1,28,26,.06,'#bb997a');
      if(far)return;
      for(let j=0;j<12;j++)slab(20.6+j*2.25,-1,.065,26,.09,'#977b60');
      for(let i=0;i<8;i++){
        const u=(i-3.5)*3.125;
        block(m,f,u,top,.86,.52,15.83,.82,ivory);
        ledge(m,f,u,top+.56,.86,16.62,aqua,15.84);
      }
      for(const u of [26,38])for(const v of [-8,5]){
        block(m,f,u,top,.135,3,v,.14,slate);
        for(let j=0;j<8;j++){
          const p=j=>f.at(u+2.95*Math.cos(j*tau/8),top+2.36,v+2.95*Math.sin(j*tau/8));
          m.tri(p(j),p(j+1),f.at(u,top+3.15,v),j%2?'#48a3ae':ivory);
        }
        for(const a of [-1,1]){
          block(m,f,u+2*a,top,.95,.38,v-1.5,3,ivory,'#a99584');
          block(m,f,u+2*a,top+.38,.95,.29,v-1.5,.74,aqua);
        }
      }
    }
    function poolCanopy(y){
      const f=plane(1497,-4148,-.217,.976,64);
      const p=(i,a,h)=>f.at(i*3.8,y+h+2.65*(1-i*i/64),a);
      for(let i=-8;i<8;i++){
        m.quad(p(i,-21,0),p(i,21,0),p(i+1,21,0),p(i+1,-21,0),i%4===1?'#6e9ca5':'#ecf1ed');
        for(const a of [-21,21])
          m.quad(p(i,a,0),p(i+1,a,0),f.at((i+1)*3.8,y,a),f.at(i*3.8,y,a),'#60929a');
      }
    }
    // Rotational silhouettes share the same horizontal bands at both LODs.
    function circular(x,z,base,kind){
      const gas=kind==='gas',n=far?20:40;
      const p=(j,r,h)=>[x+Math.sin(j*tau/n)*r,base+h,z+Math.cos(j*tau/n)*r];
      function band(lo,r1,hi,r2,c){
        for(let i=0;i<n;i++)m.quad(p(i,r1,lo),p(i+1,r1,lo),p(i+1,r2,hi),p(i,r2,hi),c);
      }
      if(!gas){
        band(-4,7.3,7.2,7.3,'#b1af9f');
        band(6.6,7.45,7.2,7.45,red);
        band(7.2,7.3,9,6.3,slate);
        for(let j=-3;j<6;j++){
          const a=j*tau/24,b=(j+1)*tau/24;
          band(16+10*Math.sin(a),10*Math.cos(a),16+10*Math.sin(b),10*Math.cos(b),j%2?'#f3f3ea':'#e2ebed');
        }
        return;
      }
      band(-1,18.6,2,18.6,'#84877f');
      band(2,18.5,34,18.5,'#d9d8ce');
      band(34,18.6,36,12,slate);
      band(36,12,37,0,'#718382');
      for(const h of [2,9,17,25,33.7])band(h,18.75,h+.38,18.75,slate);
      for(let j=0;j<n;j+=2){
        const a=j*tau/n,f=plane(x,z,Math.sin(a),Math.cos(a),1);
        block(m,f,0,base,far?.4:.29,35,18.32,.57,silver,slate);
        if(!far&&j%8===0)glow(f,0,base+34.9,.29,.25,18.95,'#ff7052');
      }
      if(far)return;
      for(let i=0;i<n;i++){
        const y=base+i*.8,a=(i+.5)*tau/n,f=plane(x,z,Math.sin(a),Math.cos(a),3.1);
        block(m,f,0,y+1.1,3.1,.21,18.56,1.03,slate);
        rect(m,f,0,y+1.98,3.12,.12,19.59,slate);
        rect(m,f,0,y+1.25,.11,.84,19.59,slate);
      }
      const f=plane(x,z,-.62,.7846,12);
      label(s,f,0,base+21,19,12,3.4,'馬頭角煤氣廠','MA TAU KOK',aqua);
    }
    function pitch(x,z,kind,c,sn,len,w){
      const track=kind==='track',a=len/2,b=w/2;
      const f=plane(x,z,-sn,c,len);
      function at(u,v,dy=0){
        const [px,,pz]=f.at(u,0,v);
        return [px,height(px,pz)+.29+dy,pz];
      }
      function quad(u,v,r,t,col,dy=0){
        m.quad(at(u,v,dy),at(r,v,dy),at(r,t,dy),at(u,t,dy),col);
      }
      function line(u,v,r,t){
        const n=Math.ceil(Math.max(r-u,t-v)/7);
        for(let j=0;j<n;j++){
          const du=(r-u)/n,dv=(t-v)/n;
          quad(u+j*du-.10,v+j*dv-.10,u+(j+1)*du+.10,v+(j+1)*dv+.10,ivory,.13);
        }
      }
      if(track){
        // Two tangents and two semicircles, separate lane paint from grass.
        const steps=far?12:28;
        function arc(i,r,dy,side){
          const theta=(i/steps-.5)*Math.PI;
          return at(side*(42+r*Math.cos(theta)),r*Math.sin(theta),dy);
        }
        function stripe(r,t,dy,color){
          for(const side of [-1,1]){
            for(let j=0;j<12;j++)quad(j*7-42,side*r,j*7-35,side*t,color,dy);
            for(let i=0;i<steps;i++)m.quad(arc(i,r,dy,side),arc(i+1,r,dy,side),arc(i+1,t,dy,side),arc(i,t,dy,side),color);
          }
        }
        // Grass continues past the goal lines up to the semicircular track.
        for(let j=0;j<12;j++)stripe(j*34/12,(j+1)*34/12,-.15,'#679062');
        stripe(34,43.6,0,'#b55b42');
        for(let j=0;j<=8;j+=far?4:1)stripe(34+1.2*j,34.14+1.2*j,.11,'#f1ded0');
        const y=height(x,z)+.35;
        const stand=plane(x+sn*51,z-c*51,-sn,c,68);
        for(let i=0;i<7;i++){
          block(m,stand,0,y+i*.58-.85,68,1.4,4.6-i*1.1,1.12,i%2?'#517b87':'#649dad',silver);
        }
        rect(m,stand,0,y-1,68,5.1,-2.05,slate);
        for(let j=-3;j<=3;j++)block(m,stand,j*10.8,y+2,.35,6.4,-1.7,.46,ivory);
        block(m,stand,0,y+8,70,.28,-3.3,9.5,'#438785',silver);
        label(s,stand,0,y+7.4,6.25,19,1.6,'九龍仔運動場','KOWLOON TSAI SPORTS GROUND',green);
        glow(stand,0,y+7.82,63,.14,5.8,warm);
        for(const u of [-59,59])for(const v of [-43,43]){
          const [a,h,b]=at(u,v),post=plane(a,b,v>0?sn:-sn,v>0?-c:c,5);
          block(m,post,0,h-.55,.32,19,0,.32,slate);
          block(m,post,0,h+18,4.9,1.9,0,.58,slate);
          for(let j=-2;j<=2;j++){
            rect(m,post,j*.9,h+18.2,.78,1.5,.6,ivory);
            glow(post,j*.9,h+18.2,.78,1.5,.62,'#fffada');
          }
        }
      }
      for(let i=0;i<14;i++)for(let j=0;j<8;j++)
        quad(i*len/14-a,j*w/8-b,(i+1)*len/14-a,(j+1)*w/8-b,i%2?'#518857':'#5d935f');
      for(const q of [-1,1]){
        line(-a,q*b,a,q*b);line(q*a,-b,q*a,b);
        line(q*(a-15),-17,q*(a-15),17);
        for(const v of [-17,17])line(q===1?a-15:-a,v,q===1?a:15-a,v);
        if(!far){
          for(const v of [-3.6,3.6])block(m,f,q*a,at(q*a,v)[1],.16,2.4,v,.17,ivory);
          m.quad(at(q*a,-3.6,2.25),at(q*a,3.6,2.25),at(q*a,3.6,2.44),at(q*a,-3.6,2.44),ivory);
        }
      }
      line(0,-b,0,b);
      const p=(i,r)=>at(r*Math.cos(i*tau/24),r*Math.sin(i*tau/24),.13);
      for(let i=0;i<24;i++)m.quad(p(i,8.9),p(i,9.15),p(i+1,9.15),p(i+1,8.9),ivory);
    }
    function checker(){
      // Offset two panels along the actual hillside. Sample the relief on
      // both edges, including the terrace between them.
      for(const [x,z,nx,nz] of [[1458,-4333,9,4],[1470,-4313,10,4]]){
        const p=(i,j)=>{
          const a=x+i*6,b=z+j*4.25;
          return [a,height(a,b)+.83,b];
        };
        for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)
          m.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),(i+j)%2?'#c34a38':'#f5f0e3');
      }
    }
    return {
      draw(b){
        if(!replaces(b))return false;
        solid();
        const k=types.get(b.id),fs=faces(b.p),title=doors[b.id],door=title&&front(fs,title[2],title[3]);
        if(k==='dome')circular(-99,-5939,b.basePD,k);
        else if(k==='dbs'||k==='church')heritage(b,k,fs,door);
        else if(palette[k])publicBuilding(b,k,fs,door);
        else residence(b,k,fs,door);
        return true;
      },
      finish(items){
        if(items)for(const item of items){
          solid();
          const [x,z,k]=item;
          if(k==='gas')circular(x,z,height(x,z),k);
          else if(k==='wall')checker();
          else pitch(...item);
        }
        m?.finish();l?.finish('night');
      }
    };
  }
  return {allot,clearTree,owns,replaces,batch};
})();
