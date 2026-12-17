// Lok Fu and Wang Tau Hom. Work on the surveyed parts, keeping the podium,
// housing and station heights independent on the two sides of East Road.
window.HKLokFuRenew=(()=>{
  'use strict';
  const groups={...HKLokFuSites.groups,
    estate:[...HKLokFuSites.groups.estate,8266561],
    mall:[...HKLokFuSites.groups.mall,8227496,8266482],
    terminal:[8228329],housing:[8091861],clinic:[2231026,2100825,2077695],food:[8134387,8135086],
    school:[2230640,2230767,2012115,8230636,8100765,8269257,8172050,8172045,8174074],
    hall:[8138603],ground:[8045514],walkup:[8249417,8174108,8141152],
    parking:[2012169,2224227,8137149],stands:[8312195,8312318,8312319,8312321]};
  const types=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>types.has(id),replaces=b=>owns(b.id)&&!b.foundation&&b.top>b.basePD&&b.p?.length>=3;
  // Local long axis and playing rectangle from OSM. The small court at
  // Junction Road sits on the car park, never on the terrain below it.
  const pitches=[
    [1918.28,-4518.61,'grass',-0.40704,70.1,111.0],
    [1798.39,-5073.16,'basketball',0.0,15.2,28.4],
    [1760.57,-4324.29,'roof',0.03858,37.5,55.0],
    [2030.2,-4779.88,'soccer',-0.00143,48.0,64.1],
    [2016.6,-4854.91,'basketball',0.02924,14.7,30.8],
    [2096.22,-5034.45,'swimming',-1.36572,21.1,48.1],
    [2174.51,-4712.28,'grass',0.61892,45.0,90.3],
    [2217.81,-4681.7,'grass',0.62196,46.0,92.3],
    [2259.99,-4651.48,'grass',0.61842,45.5,91.3],
    [2121.74,-4647.66,'soccer',0.62337,33.8,60.2],
    [2158.45,-4621.34,'soccer',0.61961,36.6,59.9],
    [2209.96,-4600.67,'soccer',-0.95755,36.6,60.1],
    [2050.09,-4414.58,'tennis',0.53103,11.0,22.7],
    [2063.64,-4406.56,'tennis',0.53119,11.0,22.7],
    [2080.14,-4396.86,'tennis',0.53081,11.0,22.7],
    [2093.27,-4389.13,'tennis',0.53081,11.0,22.7],
    [2109.85,-4380.18,'tennis',0.53081,11.0,22.7],
    [2122.39,-4372.47,'tennis',0.53103,11.0,22.7],
    [2094.21,-4714.06,'soccer',-0.97029,26.8,41.6]
  ];
  function allot(stream){
    for(const row of pitches)(stream.bucket(row[0],row[1]).lokSites??=[]).push(row);
  }
  function clearTree(x,z){
    if(x<1710||x>2320||z< -5110||z> -4280)return false;
    for(const [cx,cz,,r,w,l] of pitches){
      const dx=x-cx,dz=z-cz;
      if(Math.abs(dx)>72||Math.abs(dz)>72)continue;
      const c=Math.cos(r),s=Math.sin(r);
      if(Math.abs(dx*c+dz*s)<w/2+3.2&&Math.abs(dz*c-dx*s)<l/2+3.2)return true;
    }
    return false;
  }
  const cream='#f6ebd4',ivory='#e5e5d9',jade='#17645c',ink='#233e49',clay='#bc4935',
    brass='#d89946',warm='#ffe1a0',cool='#b9e5e3',metal='#84989a';
  // Face index, Chinese and English fascia, sign colour. Use the street
  // datum on each frontage, including the split-level library and market.
  const shopfronts={
    8313741:{31:['樂富廣場','LOK FU PLACE   A',clay],41:['生活創庫','UNY', '#aa303c']},
    8313742:{12:['樂富廣場','LOK FU PLACE   A',jade],19:['樂富站','Lok Fu Station',ink]},
    8030375:{3:['樂富公共圖書館','LOK FU PUBLIC LIBRARY','#2d646d']},
    8324653:{0:['樂富街市','LOK FU MARKET',jade],24:['樂富郵政局','LOK FU POST OFFICE','#1d7563'],40:['樂富市集','LOK FU BAZAAR','#a64a32']},
    8227496:{3:['樂富廣場','LOK FU PLACE   B','#a94327'],9:['樂富廣場','LOK FU PLACE   B',jade]},
    8211409:{5:['樂富廣場','LOK FU PLACE   B',clay],11:['樂富廣場','LOK FU PLACE   B',clay]},
    8228329:{10:['樂富巴士總站','LOK FU BUS TERMINUS','#315378'],5:['巴士總站','BUS TERMINUS','#315378']},
    8091861:{34:['香港房屋委員會客務中心','HOUSING AUTHORITY CUSTOMER SERVICE CENTRE',jade]},
    8227581:{14:['香港佛教醫院','HONG KONG BUDDHIST HOSPITAL','#823e32']},
    8112154:{1:['樂富站','Lok Fu Station',ink]},8111842:{0:['樂富站','Lok Fu Station',ink]}
  };
  // One address panel on each public building, facing its public approach.
  const approaches={
    2100825:[1584,-4811],2230640:[1614,-5040],2012115:[1570,-4949],8230636:[1886,-5086],
    8100765:[2003,-5074],8269257:[2004,-4712],8172050:[1799,-4302],8174074:[2046,-4256],
    8135086:[1781,-4944],8134387:[1911,-4659],8138603:[1994,-4463],8045514:[1910,-4615],
    8087849:[2012,-4689],8280919:[2014,-5055],8249417:[1877,-4387],8174108:[1800,-4337],
    8111095:[1992,-4783],8230913:[1937,-4937],8012172:[1688,-4836],8012170:[1810,-4833],
    8025850:[2030,-4651],8136420:[1740,-4945],8134741:[1778,-4519],8135184:[1729,-4584]
  };
  function door(fs,[x,z]){
    let best=-Infinity,result;
    for(const f of fs){
      const [a,,b]=f.at(0,0,0),[u,,v]=f.at(0,0,1);
      const d=Math.hypot(a-x,b-z),score=30*((x-a)*(u-a)+(z-b)*(v-b))/(d||1)-d+Math.min(f.w,17)-(f.w<5?36:0);
      if(score>best){best=score;result=f;}
    }
    return result;
  }
  const palettes={
    wang:['#e5d8c4','#b16e61'],estate:['#e9e3cc','#478d7a'],ka:['#e2e1d8','#589799'],
    fu:['#e8d9be','#c28761'],tak:['#f1e3cb','#c07569'],hong:['#eeeece','#3e8782'],
    walkup:['#d5cbb5','#7e9082'],hospital:['#efe3ce','#a2604a'],clinic:['#ece0d0','#52948f'],
    school:['#f6ead5','#ae623e'],housing:['#dbe2cf','#487b74'],hall:['#f0decb','#9f7254'],
    sports:['#eedac7','#9d6249'],pool:['#e2e9dd','#358d99'],stands:['#f2ebd5','#447688'],
    ground:['#efdfbe','#487f63'],parking:['#dedacc','#70878b'],food:['#e9dbbb','#ba6441']
  };
  function batch(group,signs,height,far=false){
    const {faces,shell}=HKCoastModels.geometry,{rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,block,plane}=HKJordanModels.geometry;
    let m,lights;
    const init=()=>m??=shell('樂富 • 橫頭磡',group,'rooms');
    const glow=(...args)=>{if(!far)rect(lights??=shell('樂富 • 檐燈',group),...args);};
    function entrance(f,y,h,[cn,en,back],kind,id){
      if(far||f.w<3||h<2.35)return;
      const station=kind==='station',medical=kind==='hospital'||kind==='clinic',bus=kind==='terminal';
      const w=Math.min(f.w*.92,bus?25:station?8.8:kind==='mall'?18:medical?19:14.5);
      const v=Math.min(h-.14,station?3.85:4.65),head=Math.min(1.39,v*.31),lintel=y+v-head;
      const t=Math.min(1.25,w*.12);
      block(m,f,0,y-.19,w,v+.19,.02,.24,ink,metal);
      const count=Math.max(2,Math.round(w/1.85));
      for(let j=0;j<count;j++){
        const x=(j+.5-count/2)*w/count;
        rect(m,f,x,y,w/count-.14,lintel-y,.29,bus||station?'#172931':j%2?'#4c6868':'#3d565f',bus||station?null:glass(1,1,id+j));
        if(!bus&&!station)rect(m,f,x,y+.87,w/count-.14,.09,.32,'#b7d0c4');
      }
      if(!bus&&!station){
        // Glazed double doors, transom, pulls and a recessed threshold.
        const width=Math.min(4,w*.57);
        rect(m,f,0,y-.2,width,lintel-y+.2,.35,ink);
        for(const a of [-1,1]){
          rect(m,f,a*.25*width,y+.065,width*.5-.11,lintel-y-.34,.388,'#466267');
          rect(m,f,a*.15,y+.7,.055,.68,.421,cream);
        }
        rect(m,f,0,lintel-.3,width,.057,.41,metal);
      }
      for(const a of [-1,1])block(m,f,a*(w/2-.15),y-.2,.31,v,.22,.36,ivory,metal);
      block(m,f,0,lintel-.13,w+.17,.16,.19,t,cream,metal);
      glow(f,0,lintel-.1,w*.91,.072,t+.21,warm);
      block(m,f,0,lintel,w,head,.2,.24,back);
      if(id===8227581)return; // The hospital name goes on the outer canopy.
      const tile=Math.max(1.04,head),left=station?tile*2+.3:medical?head:0;
      label(signs,f,left/2,lintel+head/2,.47,Math.min(w-left-.1,cn.length*1.38+2),head-.05,cn,en||'',back,cream);
      if(station){
        const u=-w/2+.19+tile*.5;
        rect(m,f,u,lintel,tile,head,.61,'#ab123b');
        // White rail symbol on a red tile. Use the same atlas for both exit letters.
        const bar=(x1,y1,x2,y2)=>{
          const p=(x,y)=>f.at(u+x*tile,lintel+y*head,.625);
          m.quad(p(x1-.035,y1),p(x1+.035,y1),p(x2+.035,y2),p(x2-.035,y2),cream);
        };
        for(const side of [-1,1]){
          bar(0,.57,side*.24,.76);bar(side*.24,.76,side*.24,.87);
          bar(0,.43,side*.24,.24);bar(side*.24,.24,side*.24,.13);
        }
        bar(0,.1,0,.90);
        rect(m,f,u,lintel+head*.46,tile*.66,head*.08,.63,cream);
        label(signs,f,u+tile+.04,lintel+head/2,.62,tile,head,id===8111842?'B':'A','','#275d92');
        for(let j=0;j<4;j++)rect(m,f,0,y+.055*j,w*.84,.038,.4,metal);
        for(let j=-1;j<=1;j++)rect(m,f,j*w*.29,y,.075,.96,.44,ivory);
      }else if(medical){
        const u=(head-w)/2;
        rect(m,f,u,lintel+head*.39,head*.72,head*.22,.51,cream);
        rect(m,f,u,lintel+head*.15,head*.22,head*.7,.52,cream);
      }
    }
    function retail(b,f,i,base,floor){
      const id=b.id,w=f.w,top=b.top,h=top-base,terminal=id===8228329,upper=!!b.base;
      const bWing=id===8211409||id===8227496;
      const trim=bWing?'#aa5b42':'#986444',stone=bWing?'#e7d9c0':'#e9dec9';
      const front=shopfronts[id]?.[i];
      rect(m,f,0,base,w,h,0,stone);
      if(w<2.2)return;
      const shop=upper?base:Math.min(floor,top-2.4),cap=Math.min(top-.4,shop+(terminal?4.5:4.05));
      const bays=Math.max(1,Math.round(w/(terminal?6.5:4.6))),step=w/bays;
      rect(m,f,0,shop,w,cap-shop,.044,terminal?'#1b2d33':'#3b5862',terminal?null:glass(bays*2,1,id+i));
      const levels=Math.max(0,Math.floor((top-cap)/3.8));
      for(let j=0;j<levels;j++){
        const dy=(top-cap)/levels,y=cap+j*dy;
        const parking=id===8030375||terminal||i===11&&bWing;
        rect(m,f,0,y+.57,w-.64,dy*(parking?.53:.66),.055,parking?'#354a4e':'#466273',parking?null:glass(bays*2,1,i+j));
        rect(m,f,0,y,w,.42,.084,j===0?trim:ivory);
        if(!far&&parking)for(let k=1;k<=3;k++)rect(m,f,0,y+.57+dy*k*.125,w-.55,.155,.14,metal);
      }
      rect(m,f,0,top-.51,w,.51,.094,trim);
      if(far)return;
      for(let j=0;j<bays;j++){
        const u=(j+.5-bays/2)*step;
        rect(m,f,u-step*.44,shop,step*.105,top-shop,.15,stone);
        if(!terminal){
          rect(m,f,u+.1,shop,step*.043,cap-shop,.135,metal);
          rect(m,f,u+.1,shop+.85,step*.84,.1,.145,ivory);
        }
        if(!upper&&(!front||Math.abs(u)>10)&&step>3.3){
          const c=terminal?'#345679':[jade,clay,'#b5793c','#5a7587'][(id+j)%4];
          block(m,f,u,cap-.85,step*.9,.76,.15,.28,c);
          glow(f,u,cap-.89,step*.84,.062,.46,warm);
          if(w>6)label(signs,f,u,cap-.47,.49,step*.84,.69,terminal?'巴士站':['茶餐廳','麵包坊','鮮果','家品'][(j+id)%4],'',c);
        }
      }
      if(levels&&w>8){
        // Projecting ceramic fins turn the corner above the shops.
        const count=Math.min(16,Math.ceil(w*.34)),span=Math.min(12,w*.5);
        for(let j=0;j<count;j++){
          const u=-w/2+.29+span*j/count;
          block(m,f,u,cap+.1,.22,top-cap-.18,.17,.2,j%3?trim:brass);
        }
      }
      if(front)entrance(f,shop,top-shop,front,id===8313742&&i===19?'station':types.get(id),id);
      if((id===8211409&&[2,5,11].includes(i))||(id===8313741&&[31,41].includes(i))){
        const size=Math.min(19,w*.78),v=top-6.6;
        block(m,f,0,v,size,4.5,.24,.45,ivory,trim);
        label(signs,f,0,v+2.33,.73,size-.5,3.92,'樂富廣場',bWing?'LOK FU PLACE     B':'LOK FU PLACE     A',ivory,clay);
        for(let j=-1;j<=1;j++)rect(m,f,j*size/3,v-.1,size/3,.33,.74,[jade,brass,clay][j+1]);
        glow(f,0,v-.17,size,.07,.72,warm);
      }
      if(terminal&&i===10)for(const j of [-2,-1,1,2]){
        const u=j*12;
        block(m,f,u,shop-.4,.64,cap-shop+.49,.22,.78,cream,metal);
        rect(m,f,u,shop+.1,.69,.52,1.02,brass);
      }
    }
    function forecourt(f,length,width){
      const steps=Math.ceil(length/2);
      function p(u,d){
        const [x,,z]=f.at(u,0,d);
        return [x,height(x,z)+.125,z];
      }
      for(let j=0;j<steps;j++)for(const s of [-1,1]){
        const a=length*j/steps,b=length*(j+1)/steps,v=s*width/2;
        m.quad(p(0,a),p(v,a),p(v,b),p(0,b),j%2?'#c9b7a0':'#c3b099');
        m.quad(p(v,a),p(v+s*.25,a),p(v+s*.25,b),p(v,b),'#976e53');
      }
    }
    function hospitalDrive(f){
      forecourt(f,15,10);
      const [x,,z]=f.at(0,0,0),y=height(x,z)+3.3;
      for(const u of [-6,6]){
        const [x,,v]=f.at(u,0,4.5),h=height(x,v);
        block(m,f,u,h-.22,.51,y-h+.25,4.22,.56,ivory);
        block(m,f,u,h-.22,.75,1.32,4.1,.8,'#9b5948');
        for(const d of [8.4,12]){
          const [a,,b]=f.at(u,0,d),g=height(a,b);
          block(m,f,u,g-.44,1,.96,d-1.75,3.5,'#9e6b4e');
          block(m,f,u,g+.52,1.04,.42,d-1.73,3.46,'#577446');
        }
      }
      block(m,f,0,y,13.65,.28,.15,5.4,cream);
      block(m,f,0,y+.12,13.65,1.47,5.18,.43,'#813c32',cream);
      label(signs,f,.63,y+.86,5.65,11.6,1.38,'香港佛教醫院','HONG KONG BUDDHIST HOSPITAL','#813c32',cream);
      rect(m,f,-5.99,y+.72,1.04,.29,5.65,cream);
      rect(m,f,-5.99,y+.34,.29,1.04,5.66,cream);
      glow(f,0,y,13,.061,5.58,warm);
    }
    function atrium(y){
      // A shallow, faceted top light inside the outline of Zone B.
      const f=plane(1790,-4588,.378,.926,34);
      for(let j=0;j<8;j++){
        const a=(j-4)*2,b=a+2;
        const point=(u,v,h=0)=>f.at(u,y+.28+3.2*(1-v*v/64)+h,v);
        m.quad(point(-16,a),point(16,a),point(16,b),point(-16,b),j<4?'#62929d':'#8eb4b9');
        m.quad(point(-16,a,.05),point(16,a,.05),point(16,a+.12,.05),point(-16,a+.12,.05),ivory);
        for(let i=-16;i<=16;i+=4){
          m.quad(point(i,a,.06),point(i+.17,a,.06),point(i+.17,b,.06),point(i,b,.06),ivory);
          if(Math.abs(i)===16)m.quad(f.at(i,y,a),point(i,a),point(i,b),f.at(i,y,b),metal);
        }
      }
      for(const d of [-8,8])rect(m,f,0,y,32,.35,d,metal);
    }
    function terrace(y){
      const f=plane(1853,-4629,0,1,24);
      ledge(m,f,0,y+.06,24,6,'#bc9371',-6);
      ledge(m,f,0,y+.09,16,4,'#7e9c56',-4);
      for(const a of [-1,1]){
        for(let i=-1;i<=1;i++){
          const u=i*8;
          block(m,f,u,y+.09,6,.55,a*5-.57,1.14,ivory);
          block(m,f,u,y+.64,5.9,.48,a*5-.51,1.02,'#4e7949');
          block(m,f,u,y+.09,3,.39,a*3.96-.25,.5,'#855942',brass);
        }
        for(const d of [-4,4])block(m,f,a*10.4,y,.2,3,d,.2,jade);
        for(let i=0;i<7;i++)block(m,f,a*10.4,y+3,3.1,.18,i*1.4-4.3,.43,cream);
      }
    }
    // One small service core inset from the longest wall, with a parapet.
    // Check the footprint before placing it on a narrow wing or beside a void.
    function serviceCore(b,fs,wall){
      const f=fs.reduce((a,b)=>a.w>b.w?a:b);
      const w=Math.min(f.w*.48,10),d=Math.min(5,w*.74),y=b.top;
      if(w<3)return;
      function inside([x,,z],ring){
        let on=false,a=ring.at(-1);
        for(const p of ring){
          if((a[1]>z)!==(p[1]>z)&&x<(p[0]-a[0])*(z-a[1])/(p[1]-a[1])+a[0])on=!on;
          a=p;
        }
        return on;
      }
      for(const u of [-w/2,0,w/2])for(const v of [-.8,-d-1]){
        const p=f.at(u,0,v);
        if(!inside(p,b.p)||b.holes?.some(ring=>inside(p,ring)))return;
      }
      block(m,f,0,y,w,2.31,-d-1,d,wall,'#abae9e');
      rect(m,f,0,y,w,2.31,-d-1,wall);
      rect(m,f,0,y+.55,w*.63,1.22,-.955,metal);
      block(m,f,0,y+2.31,w+.26,.24,-d-1.13,d+.26,ivory);
      rect(m,f,0,y+2.31,w+.26,.24,-d-1.13,ivory);
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const id=b.id,kind=types.get(id),fs=faces(b.p),y=b.basePD,top=b.top,h=top-y;
      const home=['wang','estate','ka','fu','tak','hong','walkup'].includes(kind);
      const slab=kind==='wang'&&h<68,hos=['ka','fu','tak','hong'].includes(kind);
      const mall=kind==='mall'||kind==='terminal',parking=kind==='parking';
      const [wall,accent]=palettes[kind]||[ivory,clay];
      const frame=kind==='wang'&&!slab?'#589793':kind==='school'?[jade,'#375d8b',clay][id%3]:accent;
      const front=approaches[id]?door(fs,approaches[id]):null;
      roof(m,b,top,home?'#b8b5a5':kind==='pool'||kind==='stands'?'#84a6ab':'#b0b4ad');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y-.3,f.w,h+.3,0,wall);
      if(!far&&h>16&&(home||kind==='hospital'||kind==='school'))serviceCore(b,fs,wall);
      if(!far&&id===8211409)atrium(top);
      if(!far&&id===8227496)terrace(top);
      for(const [i,f] of fs.entries()){
        const w=f.w,[x,,z]=f.at(0,0,.42);
        const floor=b.base?y:height(x,z);
        const base=b.base?y-.055:Math.min(y,floor,...[-.5,.5].map(side=>{
          const [a,,c]=f.at(side*w,0,0);return height(a,c);
        }))-.64;
        if(mall){retail(b,f,i,base,floor);continue;}
        if(kind==='station'){
          rect(m,f,0,base,w,top-base,0,'#9eafae');
          if(h>5){
            rect(m,f,0,top-5,w,4.5,.08,ink);
            if(!far)for(let k=0;k<10;k++)rect(m,f,0,top-5+k*.45,w,.19,.14,metal);
          }
          rect(m,f,0,top-.43,w,.43,.11,jade);
        }else if(w<1.75||home&&w<2.45&&i%3){
          rect(m,f,0,base,w,top-base,0,i%3?wall:frame);
        }else{
          const lobby=Math.min(top,b.base?y:y+Math.min(4.05,h*.35));
          const rows=Math.max(1,Math.round((top-lobby)/(home?2.92:3.52)));
          const step=(top-lobby)/rows,bays=Math.max(1,Math.round(w/(home?2.18:1.91)));
          rect(m,f,0,base,w,lobby-base,0,parking?metal:wall);
          rect(m,f,0,lobby,w,top-lobby,0,parking?'#445457':home?'#657c80':'#496574',parking?null:glass(bays,rows,id+i));
          const pier=Math.min(w*.14,slab?.65:.51);
          rect(m,f,(pier-w)/2,lobby,pier,top-lobby,.051,wall);
          rect(m,f,(w-pier)/2,lobby,pier,top-lobby,.055,home?frame:wall);
          rect(m,f,0,top-.76,w,.76,.079,wall);
          if(w>=7){
            const n=Math.min(12,Math.max(1,Math.round(w/(slab?6.8:9.8))));
            for(let k=1;k<n;k++){
              const u=w*(k/n-.5);
              rect(m,f,u,lobby,slab?1.07:.71,top-lobby,.098,slab&&k%3===1?frame:wall);
              if(!far&&(slab||hos))rect(m,f,u+.21,lobby,.13,top-lobby,.137,cream);
            }
            rect(m,f,0,lobby-.53,w,.54,.081,frame);
          }
          if(far)continue;
          if(w>3.75){
            // Corridor parapets on long New Slabs, stacked recessed bays on the courts.
            const corridor=slab&&w>18;
            for(let j=0;j<rows;j++){
              const v=lobby+step*j;
              rect(m,f,0,v,w,corridor?1.08:home?.81:1.02,.068,wall);
              if(corridor||parking||kind==='school'){
                rect(m,f,0,v+.81,w,.16,.088,j%4?metal:frame);
                if(w>11)ledge(m,f,0,v+.99,w,.36,cream,.03);
              }else if(home&&j%5===0)rect(m,f,0,v,w,.26,.08,frame);
            }
          }
          if(home&&w>14){
            // Outboard balcony rails and a staggered row of air-conditioning units.
            const n=Math.min(4,Math.floor(w/7.5));
            for(let k=0;k<n;k++){
              const u=w*((k+.38)/n-.5);
              for(let j=1+(id+k)%3;j<rows;j+=4){
                const v=lobby+step*j+.15;
                rect(m,f,u,v,.95,.54,.15,'#c0bfb3');
                ledge(m,f,u,v+.54,.95,.33,'#a5afa7',.12);
                rect(m,f,u-.12,v+.08,.54,.38,.17,'#788584');
              }
            }
          }
          if(kind==='hall'&&w>9){
            rect(m,f,0,lobby,w*.42,top-lobby,.16,frame);
            rect(m,f,0,top-18,1,14,.205,cream);
            rect(m,f,0,top-9,6.8,1,.215,cream);
            glow(f,0,top-18,.6,14,.23,warm);glow(f,0,top-9,6.8,.6,.24,warm);
          }
          if(slab&&w>16&&b.n){
            rect(m,f,0,top-5,7,2.3,.19,frame);
            label(signs,f,0,top-3.85,.23,6.7,2.08,b.n,'',frame);
          }
          if(!b.base&&w>=7&&floor+.7<lobby){
            const n=Math.max(1,Math.round(w/4.5));
            for(let j=0;j<n;j++)rect(m,f,w*((j+.5)/n-.5),floor-.2,w/n-.62,lobby-floor-.45,.07,home?'#697369':ink);
          }
        }
        // At the higher pavement on Fu Mei Street East the food market's
        // parapet needs its own fascia, above the low surveyed eaves.
        if(!far&&id===8134387&&f===front){
          const span=Math.min(w,12);
          block(m,f,0,top-.3,span,1.68,-.68,.98,'#af5531',cream);
          rect(m,f,0,top-.3,span,1.68,-.68,ivory);
          entrance(f,floor,top-floor+1.5,['滙富坊','FOOD+','#ad4931'],kind,id);
          continue;
        }
        const fascia=shopfronts[id]?.[i]||(front===f&&b.n?[b.n,b.en,home?jade:frame]:null);
        if(fascia){
          entrance(f,floor,top-floor,fascia,kind,id);
          if(!far&&id===8227581)hospitalDrive(f);
          if(!far&&kind==='station')forecourt(f,id===8111842?5:3.95,Math.min(6.5,w*.9));
          if(!far&&id===2100825)forecourt(f,5,3.71);
        }
      }
      return true;
    }
    function pitch([x,z,k,r,w,l]){
      init();
      const f=plane(x,z,-Math.sin(r),Math.cos(r),w),tennis=k==='tennis',pool=k==='swimming',
        basket=k==='basketball',grass=k==='grass',roofCourt=k==='roof';
      // A level bed for the markings and goal frames. Close the edges all
      // the way down the terrain rather than leaving the downhill end afloat.
      let high=-Infinity,low=Infinity;
      if(roofCourt)high=low=39.6;
      else for(let u=0;u<=8;u++)for(let v=0;v<=12;v++){
        const [a,,b]=f.at((u/8-.5)*w,0,(v/12-.5)*l),h=height(a,b);
        high=Math.max(high,h);low=Math.min(low,h);
      }
      const y=high+.19,bottom=low-(roofCourt?.05:.81);
      const paint=(u,v,width,len,color=cream,h=.058)=>ledge(m,f,u,y+h,width,v+len/2,color,v-len/2);
      const c=tennis?'#447598':pool?'#47b4cc':basket?'#b37158':grass?'#579250':'#428777';
      block(m,f,0,bottom,w,y-bottom,-l/2,l,'#968f7d','#a7a08c');
      rect(m,f,0,bottom,w,y-bottom,-l/2,'#968f7d');
      paint(0,0,w,l,c,.015);
      const a=w/2-.35,b=l/2-.38;
      if(far)return;
      const pole=(u,v,h,size,color)=>block(m,f,u,y,size,h,v-size*.5,size,color);
      if(pool){
        for(let i=0;i<8;i++){
          const lane=2*a/8,u=lane*(i-3.5);
          paint(u,0,.16,l-3,'#216587');
          if(i)paint(u-lane/2,0,.1,l-.87,i===4?warm:ivory);
          for(const d of [-1,1]){
            paint(u,d*(b-1.2),1,.14,'#216587');
            block(m,f,u,y,.74,.51,d*b-.33,.66,ivory);
          }
        }
        return;
      }
      if(grass)for(let i=0;i<10;i+=2)paint(0,(i-4.5)*l/10,w,l/10,'#609b56',.028);
      if(!tennis)paint(0,0,a*2,.14);
      for(const s of [-1,1]){
        paint(s*a,0,.13,2*b);
        paint(0,s*b,2*a,.13);
        if(tennis){
          paint(s*a*.76,0,.1,2*b);paint(0,s*b*.56,1.52*a,.1);
          pole(s*a,0,1.14,.09,ink);
        }else{
          const depth=b*(basket?.37:.32),width=basket?4.8:a*1.02;
          if(basket)paint(0,s*(b-depth/2),width,depth,'#548b83',.03);
          paint(0,s*(b-depth),width,.14);
          for(const side of [-1,1])paint(side*width/2,s*(b-depth/2),.13,depth);
          if(basket){
            pole(0,s*b,3.18,.15,jade);
            rect(m,f,0,y+2.83,1.66,1.05,s*b,ivory);
            rect(m,f,0,y+3,.82,.62,s*(b-.03),clay);
            block(m,f,0,y+3.03,.51,.09,s*b-.26,.52,brass);
          }else{
            const span=grass?7.32:4.8,h=grass?2.44:2;
            for(const d of [-1,1])pole(d*span/2,s*b,h,.14,cream);
            block(m,f,0,y+h-.13,span,.14,s*b-.06,.13,cream);
          }
        }
        if(l>100||basket&&x<1800){
          for(const side of [-1,1]){
            const u=side*(a+.12),d=s*(b-.4),h=basket?5.8:13.5;
            pole(u,d,h,.19,metal);
            block(m,f,u,y+h-1,2.32,.94,d-.16,.32,metal);
            for(const sign of [-1,1]){
              rect(m,f,u,y+h-.88,2.1,.69,d+sign*.18,ivory);
              glow(f,u,y+h-.88,2.1,.69,d+sign*.2,warm);
            }
          }
        }
        if(roofCourt||l>100){
          for(let i=-4;i<=4;i++)pole(i*a/4,s*(b+.26),4,.079,jade);
          for(const h of [1.05,3.96])rect(m,f,0,y+h,w,.065,s*(b+.26),jade);
        }
      }
      if(tennis){
        paint(0,0,.1,b*1.12);
        rect(m,f,0,y+.1,2*a,.82,0,'#29464b');rect(m,f,0,y+.92,2*a,.08,0,cream);
      }else{
        const radius=basket?1.81:Math.min(9.15,w*.13);
        const point=(i,d)=>f.at(Math.cos(i*Math.PI/14)*d,y+.062,Math.sin(i*Math.PI/14)*d);
        for(let i=0;i<28;i++)m.quad(point(i,radius),point(i+1,radius),point(i+1,radius+.15),point(i,radius+.15),cream);
      }
    }
    return {draw,finish(rows){
      for(const row of rows||[])pitch(row);
      m?.finish();lights?.finish('night');
    }};
  }
  return {owns,replaces,batch,allot,clearTree};
})();
