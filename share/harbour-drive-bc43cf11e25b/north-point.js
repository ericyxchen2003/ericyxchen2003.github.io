// North Point. Shared rooms atlas and two cell-local LODs, no per-building textures.
window.HKNorthPoint=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const {beam}=HKWestRidges;
  const stone='#d9cfb9',cream='#f2e7cc',jade='#26645a',glass='#354f5c',red='#98352b',gold='#d9ac5c';
  const lots=new Map();
  function group(type,ids){for(const id of ids)lots.set(id,type)}
  group('theatre',[14427345]);
  group('brick',[14257064,14257066,14257065]);
  group('gallery',[14286049,14286019]);
  group('pier',[14055456,14150078]);
  group('hall',[14232992,14254254]);
  group('college',[14063577,14063516,14055729,14167121,14167122,14252919,14234110,14007180,14041631,14083097,14005732,14236676,14247441]);
  group('office',[14077934,14165436,14235887,14085558,14234076,14087189,14254035,14236863]);
  group('mall',[14114174,14292459,14292460,14292461,14081983,14229357]);
  group('market',[14007294,14068946,14069008,14069069,14069003,14069071,14069005,14069007,14069009,14069070,14069002,14186211,14186419,14186421,14185988,14186418,14185997,14185998,14186219,14007182,14116591,14312532,14234044,14074886,14055984,14055982,14253513,14055983,14234719,14232995]);
  // Tsat Tsz Mui uses the same streamed shell as North Point. Individual
  // podiums and towers have different surveyed base elevations.
  group('wetHall',[14073206]);
  group('clinic',[14131360]);
  group('model',[14099019,14099054,14113258,14248171,14248365]);
  group('post',[14113126]);
  group('chapel',[14078230]);
  group('harbour',[14236860,14099480,14082116,14255868]);
  group('youth',[14248364]);
  group('mtr',[14149007]);
  group('methodist',[14061527,14234508,14263777,14113189]);
  group('fit',[14114173]);
  group('victoria',[14256496,14172878]);
  group('wealth',[14234500,14264164,14263782,14263779,14264159,14264155]);
  group('healthy',[14060080,14081939,14263771,14256055,14263591,14263770,14255874,14256047,14256050]);
  group('village',[14173106,14173110,14173104,14173105,14173107,14173109,14173108]);
  // Estates retain individual surveyed plans, setbacks and roof heights.
  for(const b of HKKennedyTown.buildings){
    if(b.p[0][0]<2250||b.p[0][1]>1610)continue;
    if(/^健威花園.*座$/.test(b.n))lots.set(b.id,'gardens');
    if(/^和富中心第.*座$/.test(b.n))lots.set(b.id,'wharf');
    if(/^城市花園第.*座$/.test(b.n))lots.set(b.id,'garden');
    if(/^(寶馬山花園|港運城|海璇).*座$/.test(b.n))lots.set(b.id,'hill');
  }
  // Quarry Bay. Keep separate survey volumes for the five connected blocks,
  // the retail decks and the residences that start above the decks.
  group('tenement',[14337335,14337340,14337336,14337438,14337338,14229155]);
  group('woodside',[14298763]);
  group('place',[14311894,14272006,14021621,14101353,14234956,14135581,14101291,14234957,14022100,14292609,14292205,14060145,14114233,14101354,14235128]);
  group('civic',[14086488,14232491,14255829]);
  group('campus',[14022127,14022128,14047302,14047816,14099304,14247830,14047184,14005570,14005571]);
  group('station',[14084097,14083865,14047120,14093430]);
  group('plaza',[14090935,14058060,14171217,14170744]);
  group('quarryMall',[14083035,14082878]);
  group('east',[14235134,14238019,14241363,14289218,14289219,14170962,14171218]);
  group('fireboat',[14057697]);
  group('kornhill',[14255649,14254014,14254016]);
  for(const b of HKKennedyTown.buildings){
    const [x,z]=b.p[0];
    if(x<4058||z>1940)continue;
    if(/^康怡花園.座$/.test(b.n))lots.set(b.id,'kornhill');
    if(/^康山花園第.+座$/.test(b.n))lots.set(b.id,'kornhillGardens');
    if(/^南豐新邨第.+座$/.test(b.n))lots.set(b.id,'nanFung');
    if(x>4510&&z<1350&&b.top>55&&/^..閣$/.test(b.n))
      lots.set(b.id,/^[山星天宮安]$/.test(b.n[1])?'taikoo':'seaview');
  }
  const owns=id=>lots.has(id);
  const names={
    14084097:['鰂魚涌站','QUARRY BAY'],14093430:['太古站','TAI KOO'],
    14337438:['益昌大廈','YICK CHEONG'],14337336:['福昌樓','FOOK CHEONG'],14337338:['益發大廈','YICK FAT'],
    14060145:['太古坊・糖廠街','TAIKOO PLACE'],14311894:['太古坊二座','TWO TAIKOO PLACE'],
    14272006:['太古坊一座','ONE TAIKOO PLACE'],14021621:['港島東中心','ONE ISLAND EAST'],
    14086488:['鰂魚涌市政大廈','QUARRY BAY MUNICIPAL SERVICES'],14232491:['鰂魚涌社區綜合大樓','QUARRY BAY COMMUNITY COMPLEX'],
    14022127:['佛教中華康山學校','BUDDHIST CHUNG WAH KORNHILL'],14247830:['滬江小學','SHANGHAI ALUMNI'],14047184:['太古小學','TAIKOO PRIMARY SCHOOL'],
    14083035:['康怡廣場・北','KORNHILL PLAZA NORTH'],14082878:['康怡廣場・南','KORNHILL PLAZA SOUTH'],
    14090935:['太古城中心','CITYPLAZA'],14058060:['太古城中心','CITYPLAZA'],14235134:['香港東隅','EAST HONG KONG'],
    14170962:['太古城中心一座','CITYPLAZA ONE'],14255649:['逸意居','THE FLORIDIAN'],
    14073206:['北角街市','NORTH POINT MARKET'],14131360:['柏立基夫人健康院','LADY ROBERT BLACK CLINIC'],
    14113126:['七姊妹郵政局','TSAT TSZ MUI POST OFFICE'],14099019:['模範邨','MODEL HOUSING ESTATE'],
    14078230:['香港殯儀館','HONG KONG FUNERAL HOME'],14236860:['北角海逸酒店','HARBOUR PLAZA NORTH POINT'],
    14248364:['香港青年協會大廈','THE HKFYG BUILDING'],14149007:['鰂魚涌站','QUARRY BAY STATION'],
    14061527:['丹拿山循道學校','TANNER HILL METHODIST SCHOOL'],14234508:['北角循道學校','NORTH POINT METHODIST SCHOOL'],
    14114173:['健威坊','FITFORT'],14256496:['慧雲峯','LA PLACE DE VICTORIA'],14234500:['富雅花園','FULL WEALTH GARDENS'],
    14081939:['健康村','HEALTHY VILLAGE'],14060080:['健康村','HEALTHY VILLAGE'],
    14427345:['皇都戲院','STATE THEATRE'],14257064:['油街實現','Oi!'],14286049:['油街玻璃屋','Oi! GLASSIE'],
    14055456:['北角碼頭','NORTH POINT FERRY PIER'],14150078:['北角東碼頭','NORTH POINT EAST PIER'],
    14232992:['渣華道街市','JAVA ROAD MARKET'],14254254:['渣華道市政大廈','JAVA ROAD MUNICIPAL SERVICES BUILDING'],
    14063577:['香港樹仁大學','HONG KONG SHUE YAN UNIVERSITY'],14063516:['宿舍文康大樓','RESIDENTIAL & AMENITIES COMPLEX'],
    14252919:['蘇浙公學','KIANGSU-CHEKIANG COLLEGE'],14055729:['漢基國際學校','CHINESE INTERNATIONAL SCHOOL'],
    14085558:['友邦廣場','AIA TOWER'],14165436:['海關總部大樓','CUSTOMS HEADQUARTERS'],14077934:['北角政府合署','NORTH POINT GOVERNMENT OFFICES'],
    14087189:['城市花園酒店','CITY GARDEN HOTEL'],14114174:['城市花園商場','CITY GARDEN'],14081983:['和富薈','WORFU'],
    14292459:['北角匯','HARBOUR NORTH'],14292460:['北角匯','HARBOUR NORTH'],14292461:['北角匯','HARBOUR NORTH'],14229357:['賽西湖商場','BRAEMAR HILL SHOPPING CENTRE']
  };
  const vendors=[['海味','SEAFOOD'],['鮮果','FRUIT'],['福建茶行','TEA'],['鮮魚','FISH'],['時菜','GREENS'],['糧油','GROCERY']];
  const fabric=[red,'#bd4933',jade,'#b24935','#167368','#a8422b'];
  function market(m,s,f,y,b){
    const n=Math.max(1,Math.round(f.w/4.7)),w=f.w/n;
    for(let i=0;i<n;i++){
      const k=(b.id+i)%6,u=(i+.5-n/2)*w,c=fabric[k],v=w-.16;
      rect(m,f,u,y+.08,v,3.52,.1,'#624130');
      rect(m,f,u,y+1.1,v-.27,.91,.14,'#c78652');
      for(let j=0;j<3;j++)rect(m,f,u+(j-1)*v*.26,y+1.21,v*.22,.66,.17,[jade,gold,red][(k+j)%3]);
      block(m,f,u,y+2.47,v*.72,.11,.84,.2,'#fff2cd');
      block(m,f,u,y+3.15,v,.95,.11,.19,c);
      label(s,f,u,y+3.62,.34,Math.min(v-.1,5),.86,...vendors[k],c,cream);
      const strips=window.HKScenery?.compact?3:7;
      for(let j=0;j<strips;j++){
        const a=u-v/2+v*j/strips,d=a+v/strips,shade=j%2?cream:c;
        m.quad(f.at(a,y+3.1,.17),f.at(d,y+3.1,.17),f.at(d,y+2.53,2.15),f.at(a,y+2.53,2.15),shade);
        rect(m,f,(a+d)/2,y+2.31,d-a,.22,2.15,shade);
      }
      for(const a of [-1,1])block(m,f,u+a*v*.47,y,.065,2.48,1.96,.08,'#6c7064');
      block(m,f,u,y+.12,v*.87,.72,.23,1.34,'#95693d');
      const bins=window.HKScenery?.compact?3:5;
      for(let j=0;j<bins;j++){
        const x=u+(j+.5-bins/2)*v*.84/bins;
        block(m,f,x,y+.84,v*.8/bins,.19,.53,.98,'#e7bc78');
        block(m,f,x,y+1.03,v*.7/bins,.12+(j%2)*.11,.61,.8,['#9cb74e','#d86e2b','#a7bfc4','#ce4531','#74954a'][(k+j)%5]);
      }
    }
  }
  // The historic facade has a recessed sculptural panel above the marquee.
  function relief(m,f,t){
    const w=f.w*.75,y=t-6.92;
    block(m,f,0,y,w,3.55,0,.14,'#87503c');
    rect(m,f,0,y+.14,w-.32,3.27,.16,'#bb8352');
    for(let i=-3;i<=3;i++){
      const u=i*w/8.2,h=y+1.17+.35*Math.cos(i*.95),d=.23+i*.006;
      const at=(x,r)=>f.at(u+x,h+r,d);
      const c=i%2?'#efc480':'#e3af6a';
      m.tri(at(-.57,-.8),at(.61,-.8),at(.14,.88),c);
      m.quad(at(-.18,.83),at(.16,.81),at(.18,1.2),at(-.19,1.14),c);
      for(const side of [-1,1])m.tri(at(0,.37),at(side*.78,.72+side*.4),at(0,.69),c);
    }
    for(const d of [0,3.43])block(m,f,0,y+d,w+.21,.14,0,.29,gold);
  }
  function arches(m,t,far){
    // Paired exposed ribs and vertical hangers across the auditorium.
    const p=(x,y,d)=>[2621+.959*x-.283*d,t+y,614-.283*x-.959*d];
    for(let i=-2;i<=2;i++){
      const x=i*5.8,n=far?8:16;
      for(let j=0;j<n;j++){
        const a=2*j/n-1,b=a+2/n,h=7.7*(1-a*a),k=7.7*(1-b*b);
        for(const side of [-1,1]){
          const u=x+side*.31;
          m.quad(p(u,h-.63,a*12),p(u,k-.63,b*12),p(u,k,b*12),p(u,h,a*12),stone);
        }
        m.quad(p(x-.31,h,a*12),p(x+.31,h,a*12),p(x+.31,k,b*12),p(x-.31,k,b*12),cream);
        if(!far&&j%2===0&&j>0)m.quad(p(x-.13,0,a*12),p(x+.13,0,a*12),p(x+.13,h,a*12),p(x-.13,h,a*12),'#b29b78');
      }
    }
  }
  function gable(m){
    const at=(u,y,d)=>[2375.6+.77*u+.638*d,y,794+.638*u-.77*d];
    for(const side of [-1,1]){
      m.quad(at(0,13,-16.8),at(0,13,16.8),at(side*8.2,10,16.8),at(side*8.2,10,-16.8),'#844535');
      m.tri(at(-8,10,side*16),at(8,10,side*16),at(0,13,side*16),'#ad573c');
    }
    beam(m,at(0,13,-17),at(0,13,17),.2,'#6f3326');
  }
  // Wall, accent and window colours. Keep distant blocks legible without
  // drawing the fine transoms, galleries and entrance canopies at both LODs.
  const palette={
    tenement:['#b3aa92','#8f3931','#546267'],woodside:['#9b4932','#224b3d','#294039'],
    place:['#8ba3a9','#254757','#376375'],east:['#ac9e89','#533c30','#405b65'],
    plaza:['#ded3c3','#992e39','#396376'],quarryMall:['#dbbdaa','#72434a','#475b65'],
    kornhill:['#d8b79d','#884f46','#486470'],kornhillGardens:['#e4d7bd','#b3754e','#556863'],
    taikoo:['#e3d9c5','#946445','#53636c'],seaview:['#ddd6bd','#447b75','#415d68'],
    nanFung:['#e4e3cc','#62885d','#4c6767'],campus:['#e2cead',jade,glass],
    civic:['#dcc8ac','#346569',glass],station:['#aaa8a1','#993544',glass],
    wetHall:['#d39a70','#196450','#32454b'],clinic:['#ede1c6','#258783','#638a93'],
    model:['#e5d5b2','#7c4736','#536b6d'],post:['#dfc6a2','#08765d','#475865'],
    chapel:['#e4ddcb','#332f2c','#383f41'],harbour:['#bea689','#513b34','#385865'],
    youth:['#8fadb7','#146788','#224865'],mtr:['#adada7','#993d48',glass],
    methodist:['#d9bd99','#94493b','#51656b'],fit:['#d0b593','#404657','#375260'],
    victoria:['#bac3c1','#504139','#31586c'],wealth:['#d2aa85','#7d443c','#4e6060'],
    healthy:['#d3d9ca','#377267','#567479'],village:['#e5d9b9','#7c6146','#506964'],
    gardens:['#dbba98','#86583e','#52636b']
  };
  // Choose the public street elevation even where the back wall is longer.
  function streetFace(id,f){
    const [x,,z]=f.at(0,0,0),[a]=f.at(0,0,1),nx=a-x;
    switch(id){
      case 14084097:case 14272006:case 14086488:case 14093430:return nx>.64;
      case 14232491:case 14021621:case 14247830:case 14255649:return nx<-.61;
      case 14311894:case 14083035:case 14090935:return f.nz>.8;
      case 14082878:return f.nz<-.9&&x<4790;
      case 14170962:return nx>.7;
      case 14337336:return f.nz<-.8&&z<1275;
      case 14113126:return nx>.65&&f.nz<-.45&&z<590;
      case 14078230:return nx<-.5&&f.nz>.45;
      case 14099019:case 14234508:return nx<-.7;
      case 14248364:return f.nz<-.65&&x>3914;
      case 14236860:case 14114173:case 14256496:return f.nz>.8;
      case 14061527:return f.nz<-.8&&x>3620;
      default:return f.nz<-.7;
    }
  }
  function frontage(m,s,f,y,type,id,accent){
    const w=f.w,post=type==='post',hall=type==='wetHall',funeral=type==='chapel';
    const span=Math.min(w-.48,post?12:funeral?8:16),canopy=funeral?1.75:hall?1.56:1.12;
    const metal=funeral||type==='harbour'||type==='victoria'?gold:cream;
    rect(m,f,0,y-.4,w-.14,4.69,.14,'#213a40');
    const bays=Math.max(2,Math.ceil(w/(hall?4:2.5))),step=(w-.18)/bays;
    for(let j=0;j<bays;j++){
      const u=(j+.5-bays/2)*step;
      rect(m,f,u,y+.12,step-.17,2.68,.18,j%2?'#395866':'#496674');
      rect(m,f,u,y+.12,step-.17,.42,.23,accent);
      rect(m,f,u,y+2.27,step-.17,.08,.23,metal);
      if(hall){
        rect(m,f,u,y+.17,step-.21,2.1,.26,'#263532');
        block(m,f,u,y+.16,step-.38,.65,.29,.48,'#94613e');
        for(let k=-1;k<=1;k++)block(m,f,u+k*step*.26,y+.81,step*.24,.23,.34,.39,[gold,'#77a456','#b74f36'][(j+k+1)%3]);
        for(let k=0;k<4;k++)rect(m,f,u,y+2.15+k*.13,step-.21,.09,.29,'#8b9283');
      }
    }
    block(m,f,0,y+2.78,w-.12,.24,.09,canopy,accent);
    rect(m,f,0,y+2.92,w-.22,.065,canopy+.12,metal);
    for(const side of [-1,1]){
      block(m,f,side*(span/2-.26),y-.32,.43,3.1,.26,.52,metal);
      block(m,f,side*.84,y,1.65,2.77,.33,.06,glass);
      rect(m,f,side*.84,y+.15,1.52,2.43,.43,'#20343a');
      rect(m,f,side*.19,y+1.02,.05,.61,.48,metal);
    }
    block(m,f,0,y+3.02,span,1.5,.08,.39,accent);
    label(s,f,0,y+3.77,.53,span-.14,1.38,...names[id],accent,metal);
    if(post){
      block(m,f,-3.56,y,.88,1.26,.57,.56,accent);
      block(m,f,-3.56,y+1.25,.97,.13,.53,.66,'#107054');
      rect(m,f,-3.56,y+.94,.68,.13,1.17,'#152e2a');
      rect(m,f,-3.56,y+.54,.51,.24,1.17,cream);
      rect(m,f,3.6,y+.72,1.44,1.24,.29,cream);
      for(let i=0;i<5;i++)rect(m,f,3.6,y+.91+i*.17,1.12,.045,.34,accent);
    }
  }
  // Preserve the street silhouettes at distance. Fine details use the
  // existing room atlas and are merged into the near cell only.
  function quarryDetail(m,f,b,type,y,t,base,h,accent){
    const w=f.w,compact=window.HKScenery?.compact;
    if(type==='tenement'&&w>5){
      const n=Math.floor(w/3.25),step=w/n;
      const colors=['#b57853','#9fae97','#cfb479','#9b5041','#829b98','#c6bfa9'];
      for(let j=0;j<n;j++){
        const u=(j+.5-n/2)*step,k=(b.id+j)%6;
        const depth=.4+.1*(k%3),v=step-.36;
        block(m,f,u,base,v,h,.16,depth,colors[k],stone);
        const rows=Math.max(1,Math.round(h/3.1)),dy=h/rows;
        rect(m,f,u,base+.14,v-.21,h-.25,.2+depth,'#4b5e60',[0,0,2/16,rows/16]);
        rect(m,f,u,base,.11,h,.24+depth,cream);
        for(let i=0;i<rows;i++){
          const a=base+i*dy;
          rect(m,f,u,a,v,dy*.31,.26+depth,colors[(i%5===0?k+2:k)%6]);
          if(i>(compact?3:7)||(i+j)%3===0)continue;
          block(m,f,u-.72,a+.24,.85,.54,.29+depth,.37,cream,stone);
          rect(m,f,u-.72,a+.32,.64,.35,.69+depth,'#66675e');
          if(!compact&&i%3===1)block(m,f,u+.59,a+dy-.26,1.46,.13,.31+depth,.54,colors[(k+i)%6]);
        }
      }
    }else if((type==='place'||type==='east')&&w>8){
      const cols=Math.ceil(w/4);
      for(let i=0;i<cols;i++)
        block(m,f,(i+.5-cols/2)*w/cols,base,.21,h,.18,.42,'#a6bfc0','#62797c');
      for(let v=t-5;v>base+6;v-=35){
        rect(m,f,0,v,w-.24,1.67,.32,'#294353');
        rect(m,f,0,v+.74,w-.2,.19,.37,stone);
      }
    }else if((type==='plaza'||type==='quarryMall')&&w>9){
      const mall=type==='plaza',step=w/Math.ceil(w/7);
      for(let i=0;i<Math.ceil(w/7);i++){
        const u=-w/2+(i+.5)*step;
        block(m,f,u,base,.54,h,.18,.47,mall?cream:stone);
        if(i%4===1&&h>6){
          const color=[accent,'#507878','#ad7646'][(i+b.id)%3];
          rect(m,f,u,base+.36,step-.32,Math.min(h-1,8),.77,color);
          for(let j=-1;j<=1;j++)rect(m,f,u+j*1.25,base+1.1,1,2+(j+1)*.72,.81,cream);
        }
      }
      for(let v=base+.18;v<t-.5;v+=4.8)
        block(m,f,0,v,w-.09,.33,.22,.55,mall?'#e3d7bf':'#bd8d7a',accent);
    }else if(['taikoo','seaview','kornhill','nanFung','kornhillGardens'].includes(type)&&w>6){
      const rail=type==='seaview'||type==='kornhill';
      for(const side of [-1,1]){
        const u=w*.29*side;
        block(m,f,u,base,.69,h,.23,rail?.74:.38,accent,stone);
        if(rail)rect(m,f,u,base+.4,.33,h-.65,1,'#354d56');
      }
      block(m,f,0,t-.55,w,.49,.12,.74,accent,stone);
    }
  }
  function redHouse(m,s,f,y,t,main,far){
    const w=f.w;
    if(w<2)return;
    const n=Math.max(1,Math.floor(w/3.2));
    for(const v of [t-6.55,t-3.32]){
      rect(m,f,0,v-.34,w,.26,.06,stone);
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*w/n;
        rect(m,f,u,v,1.58,2.42,.1,cream);
        rect(m,f,u,v+.12,1.29,2.14,.15,'#1e413a');
        if(far)continue;
        rect(m,f,u,v+.12,.09,2.14,.18,cream);
        rect(m,f,u,v+1.49,1.32,.1,.19,cream);
        block(m,f,u,v,1.81,.13,.16,.27,stone);
      }
    }
    if(main&&!far){
      block(m,f,0,t-3.85,w,.23,.11,1.54,cream);
      for(let i=0;i<=n;i++)block(m,f,(i/n-.5)*(w-.4),t-7.2,.22,6.82,1.35,.22,stone);
      label(s,f,0,t-3.61,1.7,5,.86,'林邊・紅屋','WOODSIDE',jade,cream);
    }
  }
  // The survey volume includes the dry-docked vessel. Replace its solid
  // footprint with a tapered hull, raised forecastle, bridge and monitors.
  function fireboat(m,s,far){
    // The landscaped bank climbs almost three metres from the seawall.
    const at=(u,y,d)=>[5071+.984*u-.179*d,y+3.75,746+.179*u+.984*d];
    block(m,{at},1,.45,39,4,-6.25,12.5,'#a4a191');
    block(m,{at},1,4.45,39.2,.17,-6.35,12.7,'#d4c8ac');
    for(let i=-15;i<=10;i+=5)block(m,{at},i,4.62,.85,.55,-3.5,7,'#504c48');
    const face={at},hull=[[-17,2.6],[-13,4.2],[10,4.2],[16,2.4],[20,.12]];
    for(let j=1;j<hull.length;j++){
      const [a,p]=hull[j-1],[b,q]=hull[j];
      m.quad(at(a,8,-p),at(a,8,p),at(b,8,q),at(b,8,-q),'#ac9671');
      for(const side of [-1,1]){
        const u=side*p,v=side*q;
        m.quad(at(a,5,u*.66),at(b,5,v*.66),at(b,6.5,v*.91),at(a,6.5,u*.91),red);
        m.quad(at(a,6.5,u*.91),at(b,6.5,v*.91),at(b,8,v),at(a,8,u),'#292f34');
        beam(m,at(a,8,u),at(b,8,v),.2,cream);
        if(!far)beam(m,at(a,8.84,u),at(b,8.84,v),.09,cream);
      }
    }
    m.quad(at(-17,5,-1.72),at(10,5,-2.78),at(10,5,2.78),at(-17,5,1.72),'#712f25');
    m.quad(at(-17,5,-1.72),at(-17,5,1.72),at(-17,8,2.6),at(-17,8,-2.6),'#292f34');
    block(m,face,-1,8,19,2.46,-2.85,5.7,cream);
    block(m,face,3,10.46,7,2.46,-2.55,5.1,cream);
    block(m,face,3,12.92,7.6,.21,-2.87,5.74,red);
    block(m,face,-4,10.46,2.5,3.9,-1.14,2.28,'#db993f');
    block(m,face,-4,14.36,2.58,.84,-1.2,2.4,'#263134');
    beam(m,at(-.93,11,0),at(-.93,19.3,0),.24,stone);
    beam(m,at(-.93,17,-2.1),at(-.93,17,2.1),.13,cream);
    for(const x of [-13,6,14]){
      const y=x===6?13.14:8;
      block(m,face,x,y,.52,1.3,-.26,.52,red);
      beam(m,at(x,y+1.3,0),at(x+Math.sign(x)*1.46,y+1.8,0),.29,red);
    }
    for(const side of [-1,1]){
      const f={at:(x,y,d)=>at(x*side,y,d*side)};
      for(let i=-2;i<=2;i++)rect(m,f,side*3+i*1.26,11.31,1.1,1,2.59,glass);
      if(far)continue;
      for(let i=-8;i<=8;i+=2)rect(m,f,i,9,.86,.78,2.91,glass);
      for(let i=-13;i<=10;i+=2.3)beam(m,at(i,8,side*4.2),at(i,8.86,side*4.2),.08,cream);
      label(s,f,0,7.48,4.29,8.8,.91,'葛量洪號','ALEXANDER GRANTHAM','#292f34',cream);
    }
  }
  function elevation(m,s,f,b,type,y,t,main,far){
    const w=f.w,[wall,accent,pane]=palette[type],lifted=b.base>2;
    if(type==='woodside')return redHouse(m,s,f,y,t,main,far);
    const entrance=main&&names[b.id]&&t-y>4.6&&w>5;
    const hall=type==='wetHall',clinic=type==='clinic',chapel=type==='chapel',model=type==='model';
    const curtain=type==='place'||type==='east'||type==='victoria'||type==='youth'||type==='harbour';
    const low=lifted?b.basePD:Math.min(y,b.basePD);
    const bottom=entrance?y+4.64:low+.42,h=t-bottom-.48;
    if(h>1.1){
      const floors=Math.max(1,Math.round(h/(curtain?3.65:hall?4:3.08)));
      const step=h/floors,cols=Math.max(1,Math.round(w/(curtain?1.75:2.22)));
      rect(m,f,0,bottom,w-.27,h,.044,pane,[0,0,cols/16,floors/16]);
      if(w>2.5){
        rect(m,f,0,t-.51,w,.44,.09,accent);
        if(!far){
          // Repeated bays in the upper floors use the shared room atlas.
          // Projected ledges are confined to street-level galleries.
          const gallery=hall||clinic||model||type==='methodist';
          const bands=gallery||w>8||type==='post'?floors:Math.min(floors,window.HKScenery?.compact?2:4);
          for(let j=0;j<bands;j++){
            const v=bottom+j*step;
            rect(m,f,0,v,w-.09,step*(curtain?.13:gallery?.37:.28),.087,wall);
            if(gallery&&w>5){
              block(m,f,0,v,w-.15,.18,.1,model?.55:.34,accent,stone);
              if(model){
                rect(m,f,0,v+.83,w-.21,.12,.64,cream);
                rect(m,f,0,v+.51,w-.21,.46,.59,'#a26a48');
              }
              if(hall)for(let i=0;i<4;i++)rect(m,f,0,v+1.1+i*.25,w-.17,.12,.21,jade);
            }
          }
          const n=Math.ceil(w/(curtain?3.1:gallery?4.5:5.8));
          for(let j=1;j<n;j++){
            const u=(j-n/2)*w/n;
            if((chapel||type==='youth'||model||hall)&&w>6)
              block(m,f,u,bottom,.36,h,.11,model?.58:.25,cream,wall);
            else rect(m,f,u,bottom,curtain?.14:.37,h,.17,cream);
          }
          if(!gallery&&w>5&&type!=='post'){
            const side=b.id%2?1:-1;
            rect(m,f,w*.37*side,bottom,Math.min(w*.12,1.15),h,.22,accent);
          }
        }
      }
    }
    if(far)return;
    if(h>3&&w>4)quarryDetail(m,f,b,type,y,t,bottom,h,accent);
    if(entrance)frontage(m,s,f,y,type,b.id,accent);
    if(entrance&&(type==='plaza'||type==='quarryMall')&&w>37){
      for(const side of [-1,1]){
        const u=side*w*.33;
        block(m,f,u,y+2.94,10.5,1.6,.27,.45,accent);
        label(s,f,u,y+3.74,.78,10.2,1.47,...names[b.id],accent,cream);
        for(let j=-2;j<=2;j++)block(m,f,u+j*2.4,y,.22,2.78,.25,.57,stone);
      }
    }
    if(type==='post'&&w>5){
      // Slab ends above the post office. Short bays follow the bend in King's Road.
      for(let j=0;j<Math.floor(h/3.18);j++){
        const v=bottom+j*h/Math.floor(h/3.18);
        rect(m,f,0,v+1.06,w-.14,.17,.26,'#b1846a');
        if(j<5&&!window.HKScenery?.compact){
          const u=(j%2?1:-1)*w*.26;
          block(m,f,u,v+.29,.89,.57,.11,.44,cream);
          rect(m,f,u,v+.38,.72,.34,.58,'#62645e');
        }
      }
    }
    if(type==='fit'&&w>60){
      for(let i=-4;i<=4;i++){
        const u=i*w/10;
        block(m,f,u,y-.32,.58,3.28,.31,.84,stone);
        if(i&&i%3===0)label(s,f,u,y+3.81,.39,10,1.44,'健威坊','FITFORT',accent,cream);
      }
      if(!main)block(m,f,0,y+2.96,w-.2,.31,.11,1.14,accent);
    }
    if(hall&&main){
      for(let i=0;i<3;i++)block(m,f,0,y-.22+i*.12,7.2,.13,.16,2.18-i*.42,stone);
      for(const side of [-1,1]){
        block(m,f,side*3.56,y,.08,.97,1.04,1.26,jade);
        block(m,f,side*3.56,y+.94,.12,.09,.45,1.94,cream);
      }
    }
    if(type==='wealth'&&b.id===14234500&&main&&!entrance){
      block(m,f,0,t-1.53,12,1.48,.2,.34,accent);
      label(s,f,0,t-.79,.59,11.88,1.36,...names[b.id],accent,cream);
    }
    if(chapel&&f.nz>.42&&w>5){
      block(m,f,0,t-15,w*.87,14.8,.39,.26,'#ede9d9');
      for(let i=-2;i<=2;i++)rect(m,f,i*w*.138,t-14.4,w*.082,13.5,.69,'#363832');
      if(main)label(s,f,0,t-3.11,.74,w*.84,2.25,'香港殯儀館','','#eae4d2','#231f19');
    }
    // The hillside meets the school at the top of its ground floor.
    // Tuck a shorter entrance under the church slab on Healthy Street East.
    if(b.id===14234508&&main&&!entrance){
      rect(m,f,0,t-4.92,9.6,3.54,.24,'#284143');
      for(let i=-4;i<=4;i++)rect(m,f,i*.98,t-4.88,.087,3.5,.3,cream);
      for(const side of [-1,1])block(m,f,side*4.65,t-5.1,.33,3.88,.31,.78,stone);
      block(m,f,0,t-1.44,11.9,.18,.13,1.19,cream);
      block(m,f,0,t-1.26,11.9,1.22,.14,.42,accent);
      label(s,f,0,t-.65,.61,11.74,1.15,...names[b.id],accent,cream);
    }
    if((b.id===14263777&&(f.nz<-.8||f.at(0,0,1)[0]<f.at(0,0,0)[0]-.8)||b.id===14061527&&main)&&w>6){
      block(m,f,0,t-8.7,4,8.65,.23,.29,accent);
      rect(m,f,0,t-7.63,.44,6.45,.58,cream);
      rect(m,f,0,t-3.8,3.1,.45,.58,cream);
    }
    if(clinic&&main)for(const side of [-1,1]){
      const u=side*w*.29;
      rect(m,f,u,y+.4,2.62,2.25,.26,cream);
      rect(m,f,u,y+.62,.42,1.72,.3,accent);
      rect(m,f,u,y+1.27,1.72,.42,.31,accent);
    }
    if(b.id===14255868&&w>24){
      block(m,f,0,t-3.1,w,3,.12,.29,accent);
      label(s,f,0,t-1.56,.47,20,2.5,'北角海逸酒店','HARBOUR PLAZA NORTH POINT',accent,gold);
    }
  }
  // Roof terrace, low fence and table tennis overlooking Tsat Tsz Mui Road.
  function rooftop(m,t,far){
    const f={at:(u,y,d)=>[3655+u,y,528+d]};
    block(m,f,0,t+.02,36,.13,-14,28,'#588277');
    for(const side of [-1,1]){
      block(m,f,0,t,36,.67,side*14,.16,stone);
      block(m,f,side*18,t,.17,.67,-14,28,stone);
      if(far)continue;
      for(let i=-18;i<=18;i+=3)block(m,f,i,t+.66,.098,1.48,side*14,.11,jade);
      for(const y of [1.26,2.06])block(m,f,0,t+y,36,.092,side*14,.09,jade);
      for(const u of [-9,0,9]){
        block(m,f,u,t+.16,1.09,.62,side*6-.32,.64,stone);
        block(m,f,u,t+.78,2.74,.085,side*6-.76,1.52,'#306080');
        block(m,f,u,t+.86,.045,.18,side*6-.83,1.66,cream);
      }
    }
    if(!far){
      for(const u of [-14,14])for(const z of [-9,9])block(m,f,u,t+.15,.22,2.65,z,.22,cream);
      for(const u of [-14,14])block(m,f,u,t+2.78,4.5,.25,-10,20,'#b47645');
    }
  }
  function draw(b,g,s,l,height,far,shared){
    const type=lots.get(b.id),walls=faces(b.p),t=b.top;
    const m=shared||(g&&shell('北角',g,'rooms'));
    if(type==='fireboat'){
      if(m){fireboat(m,s,far);if(!shared)m.finish()}
      return;
    }
    const pier=type==='pier',brick=type==='brick',theatre=type==='theatre',bazaar=type==='market',college=type==='college';
    const color=palette[type]?.[0]||({brick:'#a34e37',gallery:glass,theatre:'#d9bc91',pier:'#c0d8cf',hall:'#ca9673',college:'#dbb58a',office:'#93aeb5',mall:'#bcac95',garden:'#c19b82',hill:'#ded2bf',wharf:'#d0b69b'})[type]||['#b6ad97','#aeb7ad','#c8ae91'][b.id%3];
    const front=f=>{
      const [x,,z]=f.at(0,0,0),[a,,c]=f.at(0,0,1);
      if(palette[type])return !!names[b.id]&&streetFace(b.id,f);
      if(bazaar)return Math.abs(z-542.6+.211*(x-2760))<15&&(c-z)*(542.6-.211*(x-2760)-z)>.55;
      if(theatre||type==='hall'||type==='mall')return f.nz>.5;
      if(pier)return Math.abs(f.nz)>.8;
      if(b.id===14063577||brick)return a>x+.5;
      return true;
    };
    const candidates=walls.filter(f=>f.w>2.4&&front(f)).sort((a,b)=>b.w-a.w);
    const main=candidates[0];
    for(const f of walls){
      const w=f.w,[x,,z]=f.at(0,0,0),y=b.base>2?b.basePD:Math.min(t-1,height(x,z));
      const base=b.base>2?b.basePD:Math.min(y-.8,b.basePD-.25),shop=bazaar&&candidates.includes(f);
      const entry=f===main||shop||pier&&candidates.includes(f)&&w>9;
      if(entry&&t-y>3.4)l?.litPanel(f.at,0,y+2.34,shop?1.6:.47,Math.min(w*.82,14),.13,pier?'#a9eced':'#ffe2a3');
      if(!m)continue;
      rect(m,f,0,base,w,t-base,0,color);
      if(w<1.15)continue;
      if(palette[type]){
        elevation(m,s,f,b,type,y,t,entry,far);
        continue;
      }
      if(brick){
        if(!far){
          const n=Math.max(1,Math.floor(w/3.2));
          for(let j=0;j<n;j++){
            const u=(j+.5-n/2)*w/n,d=Math.min(1.4,w/n*.66);
            rect(m,f,u,t-3.84,d,2.68,.06,cream);
            rect(m,f,u,t-3.71,d*.86,2.39,.09,'#29443d');
            rect(m,f,u,t-3.71,.06,2.4,.12,stone);
            rect(m,f,u,t-2.14,d*.89,.09,.13,stone);
            block(m,f,u,t-3.97,d+.12,.14,0,.19,stone);
          }
          rect(m,f,0,t-.41,w,.15,.08,cream);
        }
      }else if(theatre){
        rect(m,f,0,t-1.16,w,1.05,.08,'#96553f');
        if(w>8){
          if(!far&&f!==main)relief(m,f,t);
          for(let i=0;i<3;i++)rect(m,f,0,t-2.3-i*.38,w,.16,.15,cream);
          if(!far){
            block(m,f,0,y+3.1,w,.41,0,1.67,'#c49c6e');
            rect(m,f,0,y,w-.45,3,.06,'#453330');
            for(let a=-w/2+.6;a<w/2;a+=1.36)rect(m,f,a,y,.11,3,.14,gold);
          }
        }
      }else if(pier){
        rect(m,f,0,t-1,w,.86,.12,jade);
        if(w>3){
          rect(m,f,0,t-4.46,w-.18,3.28,.05,'#284044');
          const n=Math.ceil(w/(far?10:3.6));
          for(let j=0;j<n;j++)rect(m,f,(j+.5-n/2)*w/n,t-4.6,.38,3.55,.09,cream);
          if(!far){
            block(m,f,0,t-1.43,w,.16,0,.7,cream);
            rect(m,f,0,t-3.21,w,.24,.14,'#80ad9c');
            for(let a=-w/2+1.5;a<w/2;a+=6)block(m,f,a,-1,.45,4.7,.1,.28,'#282f2e');
          }
        }
      }else{
        const door=entry&&t-y>5.6&&(names[b.id]||shop||type==='mall'||type==='hall');
        const v=door?y+4.34:Math.max(base+.3,Math.min(b.basePD,y)+.42),h=t-v-.37;
        if(h>1&&w>1.5){
          const n=Math.max(1,Math.round(h/(college?3.75:type==='office'?4:3.13)));
          rect(m,f,0,v,w-.34,h,.038,type==='office'?'#385e72':glass,[0,0,Math.ceil(w/2.1)/16,n/16]);
          if(!far&&w>3){
            for(let j=0;j<n;j++){
              const rise=v+j*h/n;
              rect(m,f,0,rise,w-.08,h/n*(type==='office'?.12:college?.35:.27),.078,color);
              if((shop||college)&&j<5)block(m,f,0,rise+.09,w-.14,.15,.09,.37,cream);
              if(shop&&j<(window.HKScenery?.compact?2:5)){
                const x=w*.28;
                block(m,f,x,rise+.29,.77,.54,.08,.4,stone);
                rect(m,f,x,rise+.43,.64,.22,.51,'#63605c');
                rect(m,f,0,rise+.94,w-.3,.08,.52,jade);
              }
            }
            const divs=Math.ceil(w/(type==='office'?4:6));
            for(let j=1;j<divs;j++)rect(m,f,(j-divs/2)*w/divs,v,type==='office'?.21:.44,h,.12,cream);
          }
        }
        if(door&&!far){
          if(shop)market(m,s,f,y,b);
          else{
            rect(m,f,0,y,w-.16,4.18,.1,'#234351');
            for(let u=-w/2+.5;u<w/2;u+=2.15)rect(m,f,u,y,.105,3.01,.16,stone);
            block(m,f,0,y+2.71,w,.24,.12,.85,cream);
          }
        }
      }
      if(!far&&entry&&college&&b.base<2&&t-y>9&&w>10){
        const span=Math.min(w-1,12);
        for(const side of [-1,1])block(m,f,side*(span/2-.25),y,.45,3.1,.1,1.4,cream);
        block(m,f,0,y+2.91,span,.22,.08,1.68,'#a47750');
        for(let i=0;i<3;i++)block(m,f,0,y-.17+i*.11,span-.92,.14,.06,1.86-i*.42,stone);
        for(let i=-2;i<=2;i++)rect(m,f,i*.87,y+.21,.072,2.4,.19,cream);
      }
      if(!far&&entry&&names[b.id]&&w>3&&t-y>3.7){
        const wide=Math.min(w*.92,theatre?14:brick?5:16),h=theatre?2.48:Math.min(1.64,wide*.19);
        const mid=theatre?t-5.35:pier?t-2.43:brick?t-.87:y+3.61;
        const d=pier?.76:.36,back=theatre?red:pier?jade:college?'#773932':'#24444d';
        block(m,f,0,mid-h/2,wide,h,.17,d-.17,back);
        label(s,f,0,mid,d+.045,wide-.06,h-.06,...names[b.id],back,cream);
      }
    }
    if(!m)return;
    cap(m,b.p.map(([x,z])=>[x,t,z]),pier?'#92b4ad':'#9a988c');
    if(pier){
      const [x,z]=b.id===14055456?[3063,174]:[3166,132];
      const at=(u,y,d)=>[x+u*.977+d*.214,y,z-u*.214+d*.977];
      for(const side of [-1,1]){
        m.quad(at(side*9,t+.1,2),at(0,t+1.4,2),at(0,t+1.4,59),at(side*9,t+.1,59),'#78958e');
        for(let i=2;i<59;i+=far?14:4)beam(m,at(side*9,t+.2,i),at(0,t+1.5,i),.11,cream);
      }
      for(const d of [2,59])m.tri(at(-9,t,d),at(9,t,d),at(0,t+1.4,d),jade);
    }
    if(type==='place'||type==='east'||type==='taikoo'||type==='seaview'||type==='kornhill'){
      // Lift overrun and screened plant are centred on a surveyed tower.
      const [x,z]=b.p.reduce(([x,z],[a,c])=>[x+a/b.p.length,z+c/b.p.length],[0,0]);
      if(t-b.basePD>48&&HKSanPoKong.contains(b.p,x,z)){
        const size=type==='place'?6:3;
        const roof={at:(u,h,d)=>[x+u,h,z+d]};
        block(m,roof,0,t,size*2,size*.67,-size,size*2,stone);
        if(!far){
          block(m,roof,0,t+size*.67,size*2.15,.19,-size*1.07,size*2.14,'#807e76');
          for(let j=1;j<=3;j++)rect(m,roof,0,t+j*size*.16,size*1.7,.16,size+.07,glass);
        }
      }
    }
    if(type==='woodside'){
      const at=(x,d,h)=>[4273+x,t+h,1636+d];
      for(const side of [-1,1]){
        m.quad(at(-14,side*14,0),at(14,side*14,0),at(8,0,3.8),at(-8,0,3.8),'#914c37');
        m.tri(at(side*14,-14,0),at(side*14,14,0),at(side*8,0,3.8),'#82402f');
      }
      beam(m,at(-8,0,3.8),at(8,0,3.8),.31,stone);
    }
    if(type==='wetHall')rooftop(m,t,far);
    if(theatre)arches(m,t,far);
    if(b.id===14257064)gable(m);
    if(!shared)m.finish();
  }
  function batch(g,s,l,height,far){
    let mesh;
    return {draw(b){
      if(b.foundation||!owns(b.id))return false;
      mesh??=shell('北角・春秧街與寶馬山',g,'rooms');
      draw(b,g,s,l,height,far,mesh);
      return true;
    },finish(){mesh?.finish()}};
  }
  // Each shore span belongs to its own scenery cell. Neither the boardwalk
  // nor the former tram shelter is a road or a taxi spawn point.
  const shore=[[[2310,518],[2316,513],[2323,511],[2387,455],[2390,453],[2393,453],[2419,456],[2427,455],[2434,453],[2476,418],[2515,391],[2518,384],[2532,377],[2547,369],[2563,360],[2589,354],[2620,349],[2632,347],[2648,343],[2656,341],[2677,338],[2685,337],[2703,332],[2711,329],[2718,327],[2728,322],[2733,320],[2737,318],[2763,310],[2766,309],[2768,307],[2769,305],[2779,281],[2781,278],[2784,275],[2788,273],[2811,264],[2824,260],[2838,257],[2851,254],[2861,253],[2872,253],[2881,254],[2889,257],[2898,260],[2905,263],[2914,268],[2928,280],[2930,282],[2937,293],[2939,296],[2948,319],[2950,330]],[[3318,252],[3319,249],[3325,230],[3330,215],[3378,202],[3420,201],[3432,200],[3443,200],[3454,198],[3476,168],[3510,174],[3530,184],[3546,192],[3601,203],[3621,207],[3639,211],[3652,213],[3665,216],[3691,209],[3749,220],[3769,257],[3785,263],[3832,284],[3860,298],[3888,311],[3904,316],[3931,325],[3996,346],[4011,350],[4103,410],[4119,421]]];
  // Level courts step up the hillside. Use the same local frame for the
  // tree exclusion and paint so that trees remain outside the fences.
  const courts=[[3671,590,18.3,0,true],[3708.5,584,16.94,-.26,false],[3704,602,18.55,-.26,false]];
  function clearTree(x,z){
    if(x>4698&&x<4770&&z>805&&z<887||x>5049&&x<5094&&z>736&&z<758)return true;
    return x>3648&&x<3733&&z>566&&z<618&&courts.some(([cx,cz,,a])=>{
      const c=Math.cos(a),s=Math.sin(a),u=x-cx,v=z-cz;
      return Math.abs(u*c-v*s)<17.5&&Math.abs(u*s+v*c)<10.7;
    });
  }
  function playground(props,signs,height){
    for(const [cx,cz,y,a,basket] of courts){
      const c=Math.cos(a),s=Math.sin(a),length=basket?28:25,w=basket?15:13;
      const box=(u,h,d,l,r,b,col,rot=0)=>props.add('box',cx+u*c+d*s,y+h,cz-u*s+d*c,l,r,b,col,a+rot);
      box(0,-1.87,0,length+2,3.68,w+2,'#a59a82');
      box(0,-.04,0,length+1.84,.08,w+1.84,basket?'#548985':'#658866');
      box(0,.028,0,.11,.045,w,cream);
      for(let j=0;j<16;j++){
        const angle=j*Math.PI/8;
        box(1.8*Math.cos(angle),.03,1.8*Math.sin(angle),.74,.04,.1,cream,Math.PI/2-angle);
      }
      // Steps to the side of each pitch bridge the retaining wall.
      const reach=w/2+1,run=basket?9:5,sideExit=cz>600;
      for(let j=0;j<run;j++){
        const offset=.18+j*.36;
        if(sideExit)box(-length/2-1-offset,-.15-j*.17,-4,.39,.32,2.74,stone);
        else box(6,-.15-j*.17,-reach-offset,2.74,.32,.39,stone);
      }
      for(const side of [-1,1]){
        const u=side*length/2;
        for(const z of [-reach,reach]){
          for(let j=-2;j<=2;j++)if(sideExit||z>0||j!==1)box(j*length/5,.49,z,.08,.98,.08,jade);
          if(sideExit||z>0)box(0,.98,z,length,.085,.085,jade);
          else{
            box(2.2-length/4,.98,z,length/2+4.4,.085,.085,jade);
            box(3.8+length/4,.98,z,length/2-7.6,.085,.085,jade);
          }
        }
        box(0,.028,side*w/2,length,.045,.11,cream);
        box(u,.028,0,.11,.045,w,cream);
        for(const v of [-1,1])box(u-side*2.4,.03,v*2.4,4.8,.045,.09,cream);
        box(u-side*4.8,.03,0,.09,.045,4.8,cream);
        for(let j=-2;j<=2;j++)box(u+side*.72,1.84,j*w/4,.095,3.7,.095,jade);
        for(const h of [.4,1.35,2.45,3.65])box(u+side*.72,h,0,.085,.09,w+.3,jade);
        if(basket){
          box(u+side*.45,1.78,0,.16,3.52,.17,jade);
          box(u-side*.42,3.47,0,1.85,.15,.16,jade);
          box(u-side*1.27,3.53,0,.11,1.08,1.83,cream);
          box(u-side*1.6,3.05,0,.55,.096,.57,'#be4c32');
        }else{
          for(const v of [-1,1])box(u,1,v*1.5,.11,2,.11,cream);
          box(u,2,0,.11,.11,3.12,cream);
        }
      }
    }
    for(const x of [3663,3672,3681]){
      const y=height(x,572);
      for(const side of [-1,1])props.add('box',x+side*1.04,y+.15,572,.19,.65,.52,jade,0);
      props.add('box',x,y+.51,572,2.78,.13,.56,'#b88656',0);
      props.add('box',x,y+.82,571.76,2.78,.4,.09,'#b88656',0);
    }
    const y=height(3667,565);
    for(const x of [3664,3670])props.add('box',x,y+1,565,.14,2.4,.14,jade,0);
    label(signs,{at:(u,v,d)=>[3667-u,v,565-d]},0,y+1.73,.13,6.42,1.08,'健康村遊樂場','HEALTHY VILLAGE PLAYGROUND',jade,cream);
  }
  // Two banks of four courts north of Taikoo Wan Road. A shared stepped
  // plinth keeps the lines and nets above the interpolated terrain.
  function quarryPark(props,signs){
    const box=(x,y,z,w,h,d,c)=>props.add('box',x,y,z,w,h,d,c,0);
    for(const [z,y] of [[825,7.64],[867,6.35]]){
      box(4734,y-1.38,z,67.5,2.68,36,stone);
      box(4734,y-.04,z,67.46,.08,35.94,'#548572');
      for(let i=0;i<4;i++){
        const x=4708.8+i*16.8;
        box(x,y+.023,z,11.3,.04,24.3,'#436e83');
        for(const a of [-1,1]){
          for(const u of [4.12,5.49])box(x+a*u,y+.068,z,.105,.045,23.86,cream);
          box(x,y+.068,z+a*11.88,11,.045,.105,cream);
          box(x,y+.068,z+a*6.4,8.24,.045,.105,cream);
          box(x+a*6.2,y+.54,z,.11,1.1,.11,stone);
        }
        box(x,y+.068,z,.1,.045,12.8,cream);
        box(x,y+.52,z,12.4,.83,.065,'#263f3c');
        box(x,y+.97,z,12.4,.07,.09,cream);
      }
      for(const a of [-1,1]){
        for(let j=-4;j<=4;j++)box(4734+j*8.35,y+1.7,z+a*17.7,.1,3.4,.1,jade);
        box(4734,y+3.37,z+a*17.7,67,.08,.09,jade);
        box(4734,y+.68,z+a*17.7,67,1.36,.09,'#426e58');
        for(const x of [4701,4734,4767]){
          props.add('pole',x,y+4,z+a*16,.15,8,.15,stone);
          box(x,y+8,z+a*16,1.18,.47,.35,cream);
        }
      }
    }
    label(signs,{at:(u,v,d)=>[4734+u,v,884.8+d]},0,8,.14,8,1.16,'鰂魚涌公園','QUARRY BAY PARK',jade,cream);
  }
  function allot(stream){
    stream.bucket(4734,846).quarryTennis=true;
    stream.bucket(3687,592).healthyPlayground=true;
    for(const path of shore)for(let j=1;j<path.length;j++){
      const [x,z]=path[j-1],[a,b]=path[j],len=Math.hypot(a-x,b-z);
      if(len<.5)continue;
      const cx=(x+a)/2,cz=(z+b)/2;
      (stream.bucket(cx,cz).boardwalk??=[]).push([cx,cz,len,Math.atan2(z-b,a-x)]);
    }
  }
  function boardwalk(rows,props){
    for(const [x,z,len,yaw] of rows){
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const box=(u,y,d,w,h,r,color)=>props.add('box',x+u*c+d*s,y,z-u*s+d*c,w,h,r,color,yaw);
      box(0,3.54,0,len+.32,.43,6.4,'#ae9271');
      box(0,3.77,-1.8,len,.052,2.36,'#768d89');
      for(const side of [-1,1]){
        box(0,4.72,side*3.07,len+.32,.09,.12,'#f6e8cd');
        box(0,4.15,side*3.07,len+.32,.08,.09,'#8d9e9b');
        for(let u=-len/2;u<len/2;u+=window.HKScenery?.compact?8:4)box(u,4.2,side*3.07,.09,1,.09,'#d6dcce');
      }
      for(let j=0;j<len/18;j++)box(-len/2+j*18,1.3,0,.9,4.3,3.7,'#888980');
    }
  }
  return {owns,batch,draw,allot,quarryPark,boardwalk,clearTree,playground};
})();
