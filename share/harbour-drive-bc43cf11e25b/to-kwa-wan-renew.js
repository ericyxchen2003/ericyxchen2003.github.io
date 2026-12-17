// Survey IDs are shared across the Hung Hom / To Kwa Wan sheet boundary.
// Each part uses its own footprint and elevation, including towers split into slices.
window.HKTKWModels=(()=>{
  'use strict';
  const groups={
    station:[272923,156617,247172,267429],
    marketWing:[239181,110480],
    temple:[293341],
    pier:[285984],
    art:[238395,269392],
    sports:[157366,101852,150876,81370,201054,266707],
    garden:[317844,160083],
    school:[236147,236145,287098,209057,250859,245530,119460,245531,159279,269986,238761,317845,317846,236148,236149],
    church:[251775],
    gov:[159674],
    hotel:[245446,225933,324640],
    loft:[245443,245447,245645,248395,297320,297322,87983,157361,243605,243978,224475,159182,227178,266992,158300,157580,
      46925,162450,72965,158004,46655,158676,159399,159802,160248,227245,159400,225001,226820,163327,93372,158973,
      158834],
    waterfront:[281987],
    sky:[244296],
    bay:[28219,18290],
    local:[101125,293339,251970,101127,293340,160677,157254,157247,159045,34587,34802,72360,281702,243788,224343,160512,
      269890,225904],
    court:[14301,226135,224956],
    jubilant:[281988,281983,89687,157128,158877,158900,160577,164132,200781],
    onwo:[228753,229150,26210,58424,91669,93374,157112,157619,158208,160022,161791,163923,224345,227396,228536,228549,
      228559,228754,228953,265433],
    wyler:[157308,157515,157546,157834,158238,158467,158743,158748,158901,159119,159353,160069,160280,160531,160882,161075,
      161334,161795,162022,162643,162653,162872,163072,163325,163326,163331,163900,163902,164107,164127],
    lokman:[79710,79766,79770,79771,79772,337411,79709,79716,79717],
    tower:[157549,159337,160579,162644,163912,255519,255520,255522,255523,255524,255718],
    row:[87976,88645,88646,88648,88649,88703,88704,88713,88760,88762,88777,88823,88884,88887,100646,100953,
      100956,100958,100961,101882,101996,157135,157136,157139,157141,157143,157144,157146,157356,157597,157599,157600,
      157602,157603,157604,157605,157606,157608,157609,157610,157818,157819,157824,157825,157826,157828,157830,157831,
      157852,157854,157859,157861,157862,157863,157865,157866,157867,157868,157869,158082,158083,158085,158095,158098,
      158099,158100,158101,158102,158141,158142,158143,158144,158146,158147,158148,158315,158318,158319,158320,158321,
      158323,158324,158326,158327,158328,158360,158361,158363,158365,158588,158589,158590,158591,158592,158593,158598,
      158600,158605,158611,158613,158615,158617,158727,158823,158824,158825,158827,158829,158833,158835,158947,158952,
      159058,159061,159062,159063,159164,159165,159166,159171,159176,159179,159180,159387,159388,159390,159393,159396,
      159424,159426,159431,159436,159654,159655,159656,159657,159658,159659,159661,159662,159663,159664,159665,159668,
      159669,159887,159889,159890,159892,159895,159906,159907,159908,159909,159910,159958,159960,160141,160143,160144,
      160145,160146,160148,160149,160150,160151,160153,160154,160155,160157,160185,160186,160189,160192,160193,160194,
      160195,160196,160327,160330,160377,160387,160389,160390,160392,160393,160436,160440,160441,160442,160443,160551,
      160555,160556,160557,160558,160561,160622,160623,160624,160667,160668,160671,160672,160673],
  };
  const types=new Map(Object.entries(groups).flatMap(([type,ids])=>ids.map(id=>[id,type])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&b.p?.length>=3&&owns(b.id);
  const gates=[
    [272923,1847.68,-2414.09,'A'],[156617,1760.4,-2428.67,'B'],
    [247172,1763.93,-2245.96,'C'],[267429,1838.06,-2139.75,'D'],[267429,1854.33,-2139.73,'D']
  ];
  const exit=(x,z,ref)=>gates.some(([,a,b,c])=>ref===c&&Math.hypot(x-a,z-b)<2);
  const titles=new Map([
    [236147,['農圃道官立小學','FARM ROAD GOVERNMENT PRIMARY SCHOOL',1717,-2771]],
    [236145,['新亞中學','NEW ASIA MIDDLE SCHOOL',1655,-2771]],
    [287098,['協恩中學','HEEP YUNN SCHOOL',1620,-2771]],
    [250859,['協恩中學附屬小學','HEEP YUNN PRIMARY SCHOOL']],
    [245530,['保良局林文燦英文小學','PLK LAM MAN CHAN ENGLISH PRIMARY SCHOOL',1871,-2531]],
    [119460,['聖公會牧愛小學','SKH GOOD SHEPHERD PRIMARY SCHOOL',1818,-2452]],
    [245531,['紅磡信義學校','HUNG HOM LUTHERAN PRIMARY SCHOOL',1818,-2475]],
    [159279,['獻主會小學','OBLATE PRIMARY SCHOOL',2241,-2190]],
    [269986,['聖公會聖匠小學','SKH HOLY CARPENTER PRIMARY SCHOOL',2343,-2221]],
    [238761,['中華基督教會基道中學','CCC KEI TO SECONDARY SCHOOL',2060,-1966]],
    [317845,['保良局陳麗玲（百周年）學校','PLK CHAN LAI LING SCHOOL']],
    [317846,['慈恩學校','CHI YUN SCHOOL',2201,-1993]],
    [236148,['獻主會聖馬善樂小學','ST EUGENE DE MAZENOD OBLATE PRIMARY SCHOOL']],
    [236149,['保良局陳維周夫人紀念學校','PLK MADAM CHAN WAI CHOW MEMORIAL SCHOOL']],
    [159674,['馬頭角道政府合署','MA TAU KOK ROAD GOVERNMENT OFFICES',1790,-2987]],
    [225933,['8度海逸酒店','HARBOUR PLAZA 8 DEGREES',2118,-2955]],
    [324640,['富薈土瓜灣酒店','ICLUB TO KWA WAN HOTEL',1920,-2246]],
    [28219,['港圖灣','BAYVIEW',2212,-2194]],[281983,['欣榮商場','JUBILANT PLACE',2006,-2892]],
    [281988,['欣榮花園','JUBILANT PLACE',2037,-2790]],[244296,['傲雲峰','SKY TOWER',2117,-3078]],
    [281987,['翔龍灣廣場','GRAND WATERFRONT PLAZA',2384,-2550]],
    [79716,['樂民新村','LOK MAN SUN CHUEN',1691,-2415]],
    [14301,['偉恒昌新邨 · 昌景閣','WYLER GARDENS',2247,-2484]],
    [226135,['偉恒昌新邨 · 恒景閣','WYLER GARDENS',2278,-2368]],
    [224956,['偉恒昌新邨 · 偉景閣','WYLER GARDENS',2285,-2355]],
    [228754,['安和園','ON WO YUEN',2226,-2341]],
    [46925,['志昌工業大樓','GEE CHANG INDUSTRIAL BUILDING',2117,-2173]],
    [245443,['飛達工商業中心','FREDER CENTRE',2241,-2899]],
    [297320,['新寶工商中心','NEWPORT CENTRE',2489,-2660]],
    [72965,['瑞英工業大廈','SHUI YING INDUSTRIAL BUILDING']],
    [243605,['紅棉工業大廈','KAPOK INDUSTRIAL BUILDING']]
  ]);
  const ivory='#f1e6cc',warm='#ffd590',jade='#116051',navy='#244552',ink='#203338',red='#aa3429',gold='#e5b65e';
  const paints=['#ee9179','#d9c079','#88b8b4','#d49081','#9bb6c9','#bfcb9b','#d6a6a1','#d9ae74'];
  const workshops=[
    ['永達汽車','MOTOR WORKS',jade],['鴻記輪胎','TYRE SERVICE',red],['精工電器','AUTO ELECTRIC',navy],
    ['聯興五金','HARDWARE','#426d82'],['駿發車房','GARAGE','#804136'],['新星修車','MOTORS','#157274']
  ];
  const stores=[['街坊茶餐廳','CAFE',jade],['永興傢俬','FURNITURE','#8d4535'],['泰和藥房','PHARMACY','#346c82'],['街市鮮果','FRESH FRUIT',red]];
  // Sources share a single transform for pitch markings and vegetation exclusion.
  const pitches=[
    [2141.6,-2605.9,.444,38.9,66],[2181.4,-2587.6,.444,38.9,66],
    [2103.9,-2637.9,.432,13.33,26.3,true],[2091.1,-2612.5,.432,13.33,26.3,true],
    [2230.4,-2174.3,-.834,13.7,25.6,true],[2220.2,-2153,-.83,24.6,41],[2197.1,-2128,-.83,24.6,41]
  ];
  function clearTree(x,z){
    if(x<2060||x>2340||z< -2720||z> -2045)return false;
    if(Math.hypot(x-2319.56,z+2069.37)<6.2||Math.hypot(x-2278,z+2079)<7)return true;
    for(const [cx,cz,a,w,h] of pitches){
      const u=x-cx,v=z-cz,c=Math.cos(a),s=Math.sin(a);
      if(Math.abs(u*c+v*s)<w*.5+1.8&&Math.abs(v*c-u*s)<h*.5+1.8)return true;
    }
    return false;
  }
  function batch(group,s,height,far=false){
    const {faces,shell}=HKCoastModels.geometry,{rect,roof,label,ledge}=HKTsimModels.geometry;
    const {glass,bands,block,plane,shop}=HKJordanModels.geometry;
    let m,l;
    function lamps(){return l??=shell('土瓜灣 · 門燈及簷燈',group);}
    function glow(...args){if(!far)rect(lamps(),...args);}
    function front(fs,x,z){
      const cost=f=>{
        if(x==null)return -f.w;
        const [a,,b]=f.at(0,0,0),[u,,v]=f.at(0,0,1);
        return Math.hypot(x-a,z-b)-Math.min(22,f.w)*.36+(f.w<4?18:0)+((u-a)*(x-a)+(v-b)*(z-b)<0?40:0);
      };
      return fs.reduce((a,b)=>cost(a)<cost(b)?a:b);
    }
    function trim(f,u,y,w,h,d,t,c,edge=c){
      if(far)rect(m,f,u,y,w,h,d,c);
      else block(m,f,u,y,w,h,d,t,c,edge);
    }
    function circle(f,u,y,r,d,color,n=14){
      const p=i=>f.at(u+r*Math.cos(2*Math.PI*i/n),y+r*Math.sin(2*Math.PI*i/n),d);
      for(let i=0;i<n;i++)m.tri(f.at(u,y,d),p(i),p(i+1),color);
    }
    function gate(f,y,title,color=jade,limit=14){
      const w=Math.min(limit,f.w*.88);
      if(w<2.4)return;
      rect(m,f,0,y-.8,w,4.5,.18,ink);
      if(far)return;
      const n=Math.max(2,Math.floor(w/1.42));
      for(let i=0;i<n;i++)rect(m,f,(i+.5-n/2)*w/n,y+.09,w/n-.085,2.85,.22,'#476262');
      for(const a of [-1,1])block(m,f,a*w*.49,y-.94,.29,4.73,.22,.31,ivory);
      block(m,f,0,y+3.07,w+.22,.27,.22,.89,color,'#596463');
      glow(f,0,y+2.88,w-.25,.095,.26,warm);
      label(s,f,0,y+3.99,.28,w,1.32,title[0],title[1],color);
    }
    function station(b,fs){
      const y=b.basePD,t=b.top;
      const portals=new Map(gates.filter(([id])=>id===b.id).map(([,x,z,ref])=>[front(fs,x,z),ref]));
      for(const f of fs){
        const w=f.w,ref=portals.get(f);
        rect(m,f,0,y-1.8,w,t-y+1.8,0,'#bcb9ad');
        if(w<1)continue;
        rect(m,f,0,y+.45,w-.24,t-y-1.7,.045,'#547170',glass(Math.ceil(w/1.75),1,b.id));
        trim(f,0,t-1.25,w,1.1,.08,.13,'#a55946');
        if(far)continue;
        for(let u=-w/2+.29;u<w/2;u+=1.65)rect(m,f,u,y,.12,t-y-1.2,.12,'#d3dbd3');
        if(!ref)continue;
        rect(m,f,0,y-1.1,w-.35,4.99,.16,'#17272f');
        for(let i=0;i<6;i++)rect(m,f,0,y-.22+i*.155,w-.62-i*.21,.1,.21,'#848e8f');
        for(const k of [-1,0,1])rect(m,f,k*w*.37,y,.09,1.4,.23,ivory);
        block(m,f,0,y+4.48,w,.26,.18,.56,'#c0b9ad');
        glow(f,0,y+3.05,w-.78,.1,.22,warm);
        if(s){
          const span=w-.27,h=Math.min(1.36,span*.23),d=.28;
          s.quad(HKRailMarks.header('土瓜灣','To Kwa Wan',ref,span,h),[f.at(-span/2,y+3.85-h/2,d),f.at(span/2,y+3.85-h/2,d),f.at(span/2,y+3.85+h/2,d),f.at(-span/2,y+3.85+h/2,d)]);
        }
      }
      roof(m,b,t,'#929a96');
    }
    function terrace(b,fs){
      const y=b.basePD,t=b.top;
      const [x,z]=b.p[0],across=(x-2254)*.907+(z+2773)*.42;
      const color=paints[(Math.floor((across+12)/26.5)+8)%8],seed=b.id;
      const floors=Math.max(3,Math.round((t-y-4)/3.02));
      for(const f of fs){
        const w=f.w;
        rect(m,f,0,y-.96,w,t-y+.96,0,color);
        if(w<4.3)continue;
        // A pair of back-to-back flats shares a party wall. Only outward bays
        // carry workshops, sun hoods and window air conditioners.
        const [a,,c]=f.at(0,0,0),[u,,v]=f.at(0,0,1);
        const pos=(a-2254)*.907+(c+2773)*.42;
        const depth=(a-2254)*.42-(c+2773)*.907;
        const side=(u-a)*.907+(v-c)*.42;
        if(Math.abs(side)>.8?Math.abs(pos-26.5*Math.round(pos/26.5))>6.3:depth>10&&depth<95)continue;
        rect(m,f,0,y+4.48,w-.58,t-y-5.16,.045,'#465961',glass(3,floors,seed));
        const h=(t-y-4.36)/floors;
        for(let k=0;k<floors;k+=far?2:1){
          const level=y+4.29+k*h;
          rect(m,f,0,level,w,h*.3,.09,color);
          if(far)continue;
          rect(m,f,0,level+h*.3,w-.2,.085,.105,ivory);
          if((seed+k)%3){
            const off=((k+seed)%2?1:-1)*w*.26;
            block(m,f,off,level+.28,.78,.5,.12,.24,'#c7c1ac','#948e80');
            rect(m,f,off,level+.38,.57,.22,.38,'#756e63');
          }
        }
        rect(m,f,0,y-.8,w,4.98,.095,ink);
        if(far)continue;
        block(m,f,0,t-.4,w,.32,.1,.24,ivory);
        for(const sign of [-1,1])rect(m,f,sign*w*.452,y-.7,.22,t-y+.45,.16,ivory);
        rect(m,f,-w*.34,y+4.13,.11,t-y-4.29,.18,'#716c63');
        const [cn,en,bg]=workshops[seed%workshops.length];
        const base=y+((seed%4)?1.98:.04);
        rect(m,f,0,base,w-.68,y+3.2-base,.14,'#87918e');
        for(let k=base;k<y+3.17;k+=.26)rect(m,f,0,k,w-.68,.055,.16,'#566361');
        if(seed%4){
          rect(m,f,0,y+.05,w-.9,.66,.15,'#484844');
          // Side cabinets and a small backlit service bay under the half shutter.
          const side=seed%2?1:-1;
          rect(m,f,side*w*.31,y+.51,.78,.96,.155,'#8e4332');
          for(let k=0;k<3;k++)rect(m,f,side*w*.31,y+.73+k*.19,.56,.047,.17,'#ceaa80');
          rect(m,f,-side*w*.26,y+.82,1.17,.57,.16,'#496465');
          rect(m,f,-side*w*.26,y+1.43,1.21,.077,.17,ivory);
          glow(f,0,y+1.86,w*.69,.09,.18,warm);
          if(seed%3===1)for(let j=0;j<2;j++){
            circle(f,w*.26-j*.77,y+.41,.38,.19,'#202428',10);
            circle(f,w*.26-j*.77,y+.41,.17,.21,'#686d65',8);
          }
        }
        block(m,f,0,y+3.02,w-.16,.17,.17,.36,bg);
        label(s,f,0,y+3.7,.21,w-.3,1,cn,en,bg);
        glow(f,0,y+4.2,w-.5,.057,.23,warm);
      }
      roof(m,b,t,'#887e70');
    }
    // Lok Shan Road temple. Two pitched roofs flank the small open court.
    function shrine(b,fs){
      const f=fs[2],w=f.w,y=b.basePD,e=b.top-1.32;
      for(const side of fs){
        rect(m,side,0,y-1.6,side.w,e-y+1.6,0,'#b94c36');
        rect(m,side,0,y-.95,side.w,1.65,.046,'#786d61');
      }
      const pt=(x,d,h)=>f.at(x,h,-d);
      for(const start of [0,7]){
        const end=start+6.95,ridge=start+3.48;
        for(const dir of [-1,1]){
          const edge=dir<0?start-.47:end+.32;
          for(let k=-4;k<4;k++){
            const a=k*(w+.65)/8,c=(k+1)*(w+.65)/8;
            const lift=q=>Math.pow(Math.abs(q)*2/(w+.65),4)*.64;
            m.quad(pt(a,edge,e+lift(a)),pt(c,edge,e+lift(c)),pt(c,ridge,b.top+lift(c)*.62),pt(a,ridge,b.top+lift(a)*.62),k%2?'#396659':'#416c5f');
            if(!far)m.quad(pt(a,edge,e+lift(a)),pt(c,edge,e+lift(c)),pt(c,edge,e-.16+lift(c)),pt(a,edge,e-.16+lift(a)),gold);
          }
          for(const j of [-1,1])m.tri(pt(j*w/2,start,e-.05),pt(j*w/2,end,e-.05),pt(j*w/2,ridge,b.top+.32),'#c75b42');
        }
        trim(f,0,b.top-.03,w,.36,-ridge,.25,'#bc7439');
      }
      rect(m,f,0,y-.85,3.03,4.09,.06,'#2e211f');
      for(const a of [-1,1]){
        trim(f,a*1.72,y-.73,.41,4.26,.08,.17,'#ded1b6');
        trim(f,a*3.2,y+.7,1.82,1.88,.11,.14,'#783c30');
        if(!far){
          for(let k=-3;k<=3;k++)rect(m,f,a*3.2+k*.21,y+.78,.062,1.69,.29,gold);
          for(let k=0;k<6;k++)rect(m,f,a*2.17,y+.76+k*.32,.14,.17,.19,gold);
          block(m,f,a*1.19,y+2.62,.065,.7,.12,.36,ink);
          circle(f,a*1.19,y+2.38,.33,.52,'#ed4325');
          glow(f,a*1.19,y+2.37,.37,.44,.53,'#ff792e');
          rect(m,f,a*1.19,y+1.82,.05,.28,.54,gold);
        }
      }
      if(!far){
        block(m,f,0,e-.33,w-.32,.19,.08,.52,jade);
        label(s,f,0,y+3.11,.29,2.82,.81,'天后古廟','','#422b23',gold);
        for(let j=0;j<4;j++)block(m,f,0,y-.48+j*.14,4.5-j*.15,.13,.05,1.42-j*.31,'#b4ab9c','#958b7c');
      }
    }
    function ferry(b,fs){
      const y=b.basePD,t=b.top;
      for(const f of fs){
        const w=f.w;
        rect(m,f,0,y-1.8,w,t-y+1.8,0,'#dedbc5');
        rect(m,f,0,y-.96,w,1.59,.05,'#127c76');
        trim(f,0,t-.58,w,.4,.06,.34,jade);
        if(w<4.8)continue;
        const count=Math.ceil(w/3.08);
        for(let i=0;i<count;i++){
          const u=w*((i+.5)/count-.5);
          rect(m,f,u,y+.77,w/count-.28,t-y-1.66,.081,'#254449');
          if(!far){
            for(let k=-2;k<=2;k++)rect(m,f,u+k*w/count/5.6,y+.72,.072,t-y-1.51,.1,ivory);
            rect(m,f,u,y+2.23,w/count-.18,.11,.12,ivory);
            if(i%2)glow(f,u,t-1.22,w/count-.46,.14,.125,warm);
          }
        }
      }
      roof(m,b,t,'#b7b6a6');
      const f=fs[1];
      gate(f,y,['九龍城渡輪碼頭','KOWLOON CITY FERRY PIER'],jade,13);
      if(!far){
        // Cantilever canopy, queue rails and low glazed ticket windows.
        block(m,f,0,y+3.01,25.9,.22,1.1,2.27,'#3c7a6b','#adc5b7');
        for(const u of [-12.2,-6.16,6.16,12.2])block(m,f,u,y-.42,.24,3.46,2.84,.24,ivory);
        for(let i=-2;i<=2;i++){
          for(let k=0;k<=4;k++)block(m,f,i*2.43,y-.36,.083,1.35,1.22+k*1.69,.091,'#8d9f9d');
          for(const r of [.49,.94])block(m,f,i*2.43,y+r,.094,.078,1.21,6.85,'#c4cbbe');
        }
        block(m,f,0,t-.1,18.3,1.68,-.28,.42,ivory);
        label(s,f,0,t+.78,.16,17.9,1.58,'九龍城  ↔  北角','KOWLOON CITY    /    NORTH POINT',ivory,jade);
        for(let j=-1;j<=1;j+=2)label(s,f,j*9.23,y+2,.23,3.84,.92,j<0?'入口':'出口',j<0?'ENTRANCE':'EXIT',navy);
        for(const k of [3,18])label(s,fs[k],0,t-.15,.48,16,1.48,'九龍城','KOWLOON CITY',jade);
      }
    }
    function halls(b,fs,type){
      const art=type==='art',hall=b.id===157366,market=type==='marketWing',shed=b.id===101852;
      const y=b.basePD,t=b.top;
      const tone=art?'#9e4d34':shed?'#ecb843':market?'#338260':'#63a2ac';
      for(const f of fs){
        const w=f.w;
        rect(m,f,0,y-2,w,t-y+2,0,art?'#af634b':shed?'#f4ce56':ivory);
        if(w<2)continue;
        trim(f,0,t-(market?4:1),w,market?4:.82,.04,.16,tone);
        if(shed){
          rect(m,f,0,y+1.1,w,2.5,.11,'#539bbc');
          continue;
        }
        const n=Math.ceil(w/(hall?4:3));
        for(let j=0;j<n;j++){
          const u=w*((j+.5)/n-.5);
          if(hall){
            rect(m,f,u,y+5.3,w/n-.46,t-y-6.6,.068,navy,glass(2,2,j));
            trim(f,u,y-.81,.22,t-y+.8,.09,.22,'#dad5ba');
            if(!far)for(let k=0;k<4;k++)rect(m,f,u,y+5.74+k*.88,w/n,.12,.15,tone);
          }else if(art||market){
            rect(m,f,u,y+.08,w/n-.33,2.77,.1,'#34493f');
            trim(f,u,y+2.87,w/n-.18,.2,.15,.16,ivory);
          }
        }
        if(hall)rect(m,f,0,y-1.6,w,3.81,.075,'#387d83');
      }
      roof(m,b,t,art?'#638365':'#c7c0ac');
      if(b.id===150876)gate(front(fs,2052,-2530),y,['土瓜灣體育館','TO KWA WAN SPORTS CENTRE'],navy,16);
      if(b.id===201054||b.id===266707||b.id===81370||b.id===150876){
        for(const f of fs){
          trim(f,0,t-1.57,f.w,1.59,.081,.14,'#387d83');
          if(f.w>3.6&&b.id!==150876){
            rect(m,f,0,y+.57,f.w-.5,3.29,.081,navy,glass(Math.ceil(f.w/1.52),1,b.id));
            if(!far)for(let j=-f.w/2+.37;j<f.w/2;j+=1.46)rect(m,f,j,y+.45,.094,3.72,.12,ivory);
          }
        }
      }
      if(b.id===238395)gate(fs[4],y,['牛棚藝術公園','CATTLE DEPOT ART PARK'],'#722f26');
      if(b.id===239181&&!far){
        const f=fs[1];
        label(s,f,0,y+4.78,.24,10.4,1.3,'土瓜灣街市','TO KWA WAN MARKET',jade);
        for(let i=-1;i<=1;i++){
          circle(f,i*4.21,t-2.07,1.1,.23,'#204c46');
          for(const a of [-1,0,1])rect(m,f,i*4.21+.46*a,t-3.03,.08,1.95,.26,'#91ad9d');
          rect(m,f,i*4.21,t-2.13,2.07,.1,.28,'#91ad9d');
        }
        for(let i=-2;i<=2;i++)glow(f,i*2.94,y+2.06,2.38,.67,.128,warm);
      }
      if(b.id===238395){
        // Surviving brick columns on the lawn, following the axis of the sheds.
        const f=plane(2215,-2688,-.433,.901,34);
        for(let i=-3;i<=3;i++)for(let k=-1;k<=1;k++){
          const [x,,z]=f.at(i*4.3,0,k*4.9),base=height(x,z);
          const g=plane(x,z,-.433,.901,.67),h=2.62+((i+k+5)%3)*.16;
          block(m,g,0,base-.65,.66,h+.65,-.33,.66,'#a64f37','#813c2c');
          rect(m,g,0,base-.6,.66,h+.6,-.33,'#8c4735');
          if(!far)block(m,g,0,base+h-.2,.77,.21,-.38,.76,'#ce9973');
        }
      }
    }
    function garden(b,fs){
      const small=b.id===160083,y=b.basePD,t=b.top,gateFace=front(fs,2245,-2172);
      for(const f of fs){
        rect(m,f,0,y-2,f.w,t-y+2,0,'#d8c4a6');
        rect(m,f,0,y+2.9,f.w,1.05,.09,jade);
        trim(f,0,t-.65,f.w,.58,.12,.35,'#54706b');
        if(!far)for(let u=-f.w/2+.31;u<f.w/2;u+=.6)rect(m,f,u,y+2.78,.18,1.27,.12,ivory);
      }
      roof(m,b,t,'#56756a');
      if(small){
        gate(gateFace,y,['海心公園','HOI SHAM PARK']);
        for(let i=4;i<pitches.length;i++)HKJordanModels.geometry.pitch(m,height,far,ivory,red,...pitches[i]);
        return;
      }
      // A square pavilion at the tip of the promontory, open on all sides.
      const x=2319.56,z=-2069.37,g=plane(x,z,-.397,.918,4.8),h=height(x,z);
      const p=(i,r,y)=>g.at(Math.cos(Math.PI*(i+.5)/2)*r,h+y,Math.sin(Math.PI*(i+.5)/2)*r);
      for(let i=0;i<4;i++){
        const [a,,c]=p(i,2.95,0),col=plane(a,c,-.397,.918,.37);
        block(m,col,0,h-1.72,.37,5.53,-.19,.38,'#b24b37');
        rect(m,col,0,h-1.72,.37,5.53,-.19,'#9b432f');
        m.tri(p(i,4.42,3.94),p(i+1,4.42,3.94),p(0,0,5.47),'#32705e');
        m.quad(p(i,4.42,3.94),p(i+1,4.42,3.94),p(i+1,4.42,3.64),p(i,4.42,3.64),gold);
        m.tri(p(i,4.42,3.64),p(i+1,4.42,3.64),p(0,0,3.64),jade);
        m.tri(p(i,4.1,.22),p(i+1,4.1,.22),p(0,0,.22),'#b2a691');
        m.quad(p(i,4.1,.22),p(i+1,4.1,.22),p(i+1,4.1,-1.6),p(i,4.1,-1.6),'#8a8171');
      }
      if(!far)label(s,g,0,h+3.27,-2.17,2.05,.64,'海心亭','',jade,gold);
      function rock(x,z,r,h){
        const y=height(x,z),ring=(k,s,t)=>[x+Math.sin(k*.8976)*r*s+t*.17,y+t,z+Math.cos(k*.8976)*r*.72*s];
        for(let i=0;i<7;i++){
          const a=ring(i,1,-1.36),d=ring(i+1,1,-1.36),v=k=>ring(k,.72+.1*(k%2),h*(.52+.08*(k%3))),c=v(i),e=v((i+1)%7);
          m.quad(a,d,e,c,i%2?'#8f7761':'#a7876c');
          m.tri(c,e,ring(0,0,h),'#c3a489');
        }
      }
      if(!far){
        // Low stone seats along the edge of the lookout.
        for(const a of [0,1,2,3]){
          const side=plane(x,z,Math.sin(a*Math.PI/2-.408),Math.cos(a*Math.PI/2-.408),4.8);
          for(const j of [-1,1]){
            block(m,side,j*1.43,h+.23,1.24,.49,2.09,.34,'#b68461');
            block(m,side,j*1.43,h+.72,1.31,.12,1.98,.53,'#f0ddbd');
          }
        }
      }
      rock(2278,-2079,4.9,3.1);rock(2281,-2080,2.26,4.06);rock(2274,-2079,2.55,1.9);
    }
    function church(b,fs){
      const f=fs[6],y=b.basePD,t=b.top,w=f.w;
      for(const side of fs){
        rect(m,side,0,y-1.7,side.w,t-y+1.7,0,'#dfd2b5');
        if(side.w>4)for(let i=-side.w/2+1.05;i<side.w/2-.6;i+=1.85){
          rect(m,side,i,y+5,.88,t-y-6.2,.07,'#47747c');
          glow(side,i,y+5.12,.42,t-y-6.59,.085,'#ffbb65');
        }
      }
      roof(m,b,t,'#8a7662');
      gate(f,y,['聖公會牧愛堂','CHURCH OF THE GOOD SHEPHERD'],navy,10);
      trim(f,0,y+4.67,4.06,t-y-4.04,.1,.29,'#965647');
      rect(m,f,0,t-6,.39,5.16,.45,ivory);
      rect(m,f,0,t-2.87,2.68,.37,.46,ivory);
      trim(f,0,t-.42,w,.45,.12,.33,ivory);
    }
    function districtBlock(b,fs,type){
      const y=b.basePD,t=b.top,h=t-y,id=b.id;
      const title=titles.get(id),face=front(fs,title?.[2],title?.[3]);
      const school=type==='school',factory=type==='loft',hotel=type==='hotel',podium=['waterfront','sky','bay'].includes(type)&&h<39;
      const tower=type==='tower'||id===18290,grand=type==='waterfront';
      const podiumRoof=type==='jubilant'||type==='court';
      const palette=school?(id===287098||id===236145?['#aa5a41','#486068',ivory]:['#f2e7cb','#57747a','#247870']):
        factory?['#c5b7a0','#4d686c','#856c54']:
        podium?['#c5b795','#326274','#97734e']:
        tower?(t>165?['#c3d4c8','#456579','#589a9b']:['#e3d7c6','#516875','#8b7173']):
        hotel?['#d8d0bd','#4b626b',id===324640?'#8ba931':'#b56037']:
        type==='lokman'?['#e8d6ad','#667371','#cc754e']:
        type==='wyler'?['#e0dec2','#58747c','#6e997d']:
        type==='jubilant'?['#dbc9ac','#5b7471','#cc8664']:
        ['#d7cfb7','#59696b',paints[id%8]];
      const [wall,pane,trimCol]=palette;
      const lifted=b.base>1||!!b.slice,base=lifted?y:y-2.1;
      for(const f of fs){
        const w=f.w;
        if(w<1.72||h<2.8){
          rect(m,f,0,base,w,t-base,0,w<.75?trimCol:wall);
          continue;
        }
        const sill=lifted?y:Math.min(t,y+4.42);
        if(!lifted)rect(m,f,0,base,w,sill-base,0,podium?navy:wall);
        const detailed=!far&&w>5&&(school||f===face&&h<50||hotel&&h<72);
        if(t>sill)bands(m,f,sill,t,id,palette,detailed,far,podium?5.4:factory?4.1:school?3.78:3.12);
        if(tower){
          if(w>=2.5)rect(m,f,-w*.431,y,w*.12,h,.096,trimCol);
          if(w>2.15)for(let j=0;j<3;j++)rect(m,f,0,t-1.22-j*.79,w,.32,.104,ivory);
          continue;
        }
        if(w<4)continue;
        trim(f,0,t-.52,w,.52,.13,.18,trimCol);
        if(!far&&(school||hotel||podium||factory)&&w>6){
          for(let u=-w/2+.18;u<w/2;u+=school?4.4:podium?6:7.4)
            block(m,f,u,base,.27,t-base,.11,.14,school?ivory:trimCol);
          if(podium)for(let k=y+5;k<t-.8;k+=5.28)block(m,f,0,k,w,.45,.17,.34,ivory);
        }
        if(type==='wyler'||type==='lokman'||type==='onwo'||type==='jubilant')
          rect(m,f,-w*.32,sill,Math.min(w*.18,1.26),t-sill,.153,trimCol);
        if(lifted)continue;
        if(factory){
          const bays=Math.ceil(w/5.28),span=w/bays;
          for(let k=0;k<bays;k++){
            const u=(k+.5-bays/2)*span;
            rect(m,f,u,y-.75,span-.36,4.32,.09,'#586665');
            if(!far)for(let j=0;j<7;j++)rect(m,f,u,y+.39*j,span-.54,.06,.13,'#8d9991');
          }
          trim(f,0,y+3.61,w,.36,.15,.38,'#665d4a');
        }else if(w>5){
          rect(m,f,0,y-.52,w-.64,4.16,.065,pane,glass(Math.ceil(w/1.8),1,id));
          if(!far&&f===face&&!title&&type==='local'){
            const count=Math.min(5,Math.max(1,Math.round(w/6)));
            for(let k=0;k<count;k++)shop(m,lamps(),s,f,w*((k+.5)/count-.5),y,w/count-.21,...stores[(id+k)%stores.length]);
          }
        }
        if(f===face&&title)gate(f,y,title,school?jade:factory?'#6e3827':grand?'#583c2b':navy,grand?16:13.5);
      }
      if(!far&&id===245446){
        const side=front(fs,2176,-2953);
        if(side.w>3.7)label(s,side,0,t-4.85,.34,Math.min(side.w-.45,10.8),3.27,'8度海逸酒店','HARBOUR PLAZA 8 DEGREES','#864534');
      }
      if(grand&&!far)for(const f of fs){
        if(f.w<13||f.w>23)continue;
        block(m,f,0,y+5.59,f.w,.38,.37,.93,'#cba26a',navy);
        glow(f,0,y+5.48,f.w-.2,.107,.51,warm);
        if(f===fs[18]||f===fs[28])label(s,f,0,y+9,.42,f.w*.94,2.44,'翔龍灣廣場','GRAND WATERFRONT PLAZA','#453328','#ffdea0');
      }
      roof(m,b,t,podiumRoof?'#8a9983':'#aea998');
    }
    function draw(b){
      if(!replaces(b))return false;
      m??=shell('土瓜灣 · 海旁與舊街',group,'rooms');
      const fs=faces(b.p),type=types.get(b.id);
      if(type==='row')terrace(b,fs);
      else if(type==='temple')shrine(b,fs);
      else if(type==='station')station(b,fs);
      else if(type==='pier')ferry(b,fs);
      else if(type==='garden')garden(b,fs);
      else if(type==='church')church(b,fs);
      else if(['art','marketWing','sports'].includes(type)){
        halls(b,fs,type);
        if(b.id===101852){
          for(let i=0;i<4;i++)HKJordanModels.geometry.pitch(m,height,far,ivory,red,...pitches[i]);
        }
      }else districtBlock(b,fs,type);
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,b.basePD,f.w,b.top-b.basePD,0,'#ae9e88');
      return true;
    }
    return {draw,finish(){m?.finish();l?.finish('night');}};
  }
  return {batch,owns,replaces,exit,clearTree};
})();
