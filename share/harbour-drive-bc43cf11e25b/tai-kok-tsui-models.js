// Public faces are indexed on the surveyed perimeter, in local metres.
// The waterfront and the old district share materials and streaming cells.
window.HKTaiModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {block,bands,glass,blade,plane}=HKJordanModels.geometry;
  const cream='#f5e7ca',brass='#db9e44',gold='#ffd27a',steel='#b0bcba',ink='#182e36',slate='#425356',
    red='#ac3027',wine='#842a38',jade='#116555',blue='#255177',tide='#187783',white='#edece3',stone='#c2bba6';
  const workshops={
    226805:[1,2],159186:[0,1],269005:[2,4],226158:[0],225028:[0,1,3],226402:[0,3],
    253155:[7],253158:[0,2],253160:[0,1,2],253163:[4,5],253326:[0,1,3],253333:[2],
    323405:[0,1,2],228275:[0,1],228480:[0],228662:[2],228663:[1,2],250382:[0,4,5],
    250599:[4],230185:[1,2],228055:[3],60767:[3,4],250160:[0],
    59828:[],20248:[],273802:[],59829:[],264256:[],323404:[],231444:[],231438:[],231646:[],231838:[],250602:[],232651:[]
  };
  const blocks={
    147028:[30,36],145201:[12,21,43],146800:[20,42],148095:[1,2],159957:[27,33],235213:[0,5,9],
    107276:[3,7,12],107394:[5,6,7],227641:[0,2,3],200701:[0,1,2],106244:[0],209411:[0,1],
    208649:[1,2],209070:[0,3],250155:[0,1,3],250152:[0,2,3,4],228669:[0,1,2],107343:[0,1],
    107366:[1,0],68060:[0,3],109695:[2],209036:[3,1,2],228056:[0,1,3],209105:[1,3],
    250601:[9,10,11],336980:[0,4,8],336979:[1,3],250154:[],13949:[],231839:[],231647:[],233398:[]
  };
  const centres={
    72241:[[39,23,27,35,43,44,95,109,117],'奧海城一期','OLYMPIAN CITY 1',tide],
    265430:[[85,75,79,91,96,104,106,16,14,10,6],'奧海城二期','OLYMPIAN CITY 2',wine],
    238970:[[12,14,15,17,25,37,43],'奧海城二期','OLYMPIAN CITY 2',wine],
    238969:[[30,31,32],'奧海城二期','OLYMPIAN CITY 2',wine],
    280752:[[7,16,17,35,42,14],'奧海城三期','OLYMPIAN CITY 3','#743c42'],
    224814:[[23,0,25,26,30,50],'港灣豪庭廣場','METRO HARBOUR PLAZA','#375577'],
    228524:[[1,5,12,13],'新九龍廣場','NEW KOWLOON PLAZA','#704b39'],
    226738:[[7,5,3],'西九匯','WEST 9 ZONE',jade],228944:[[2,15,17],'西九匯','WEST 9 ZONE',jade],
    265427:[[48,52,39,0],'滙豐中心','HSBC CENTRE',red],
    227858:[[1,3,0,2],'富多來商場','FU TOR LOY SHOPPING CENTRE','#3c6a4f'],
    226736:[[2,5,8],'富多來商場','FU TOR LOY SHOPPING CENTRE','#3c6a4f'],
    304066:[[0,3,6],'福群商場','FUK KWAN ARCADE',wine],
    271556:[[4,2,3],'麗華商場','LEVER BUILDING ARCADE',blue],
    323334:[[0,2,8],'麗華中心','MAYFAIR CENTRE','#744646'],
    230525:[[14,0,13],'奧柏．御峯','PARK SUMMIT','#534951'],
    263386:[[4,1],'奧朗．御峯','PARK IVY','#634e46'],
    83883:[[8,1,20],'利奧坊','SQUARE MILE','#3c5758'],
    233599:[[26,27],'利奧坊・曉岸','CETUS • SQUARE MILE','#374453'],
    324763:[[29,4,25],'利奧坊・壹隅','THE QUINN • SQUARE MILE',ink],
    327222:[[25,11,15],'利奧坊・曦岸','AQUILA • SQUARE MILE','#504741'],
    109053:[[3,0],'奧城．西岸','UPPER WEST',ink],
    227643:[[2,4],'旺角帝盛酒店','DORSETT MONGKOK','#433a31'],
    230131:[[1,2],'九龍珀麗酒店','ROSEDALE KOWLOON','#343137'],
    242848:[[1,0,3],'富薈旺角酒店','iclub MONG KOK HOTEL','#39435c'],
    227865:[[2,1],'西九龍絲麗酒店','SILKA WEST KOWLOON','#4b3e5a'],
    254063:[[16,38,26],'香港遨凱酒店','THE OLYMPIAN','#3a4143'],
    245400:[[37,35,38,4,8],'君匯港','HARBOUR GREEN','#435847'],
    284503:[[58,53,38],'凱帆薈','HAMPTON LOFT','#5c514e'],
    253486:[[27,16,3,42],'浪澄灣','THE LONG BEACH',blue],
    258057:[[0,24,25],'瓏璽','IMPERIAL CULLINAN','#464342'],
    253487:[[148,41],'維港灣','ISLAND HARBOURVIEW',jade],
    157805:[[13,15],'浪澄灣會所','THE LONG BEACH',tide]
  };
  const institutions={
    72243:[2,'大角咀郵政局','TAI KOK TSUI POST OFFICE',jade],
    153422:[9,'旺角消防局','MONG KOK FIRE STATION',red],
    243442:[4,'消防處大角咀辦公大樓','FIRE SERVICES OFFICES',red],
    252741:[9,'九龍殯儀館','KOWLOON FUNERAL PARLOUR',slate],
    263678:[2,'聖芳濟書院','ST FRANCIS XAVIER’S COLLEGE',wine],
    237231:[14,'基全小學','KEI TSUN PRIMARY SCHOOL',jade],
    237232:[6,'大角嘴天主教小學','TAI KOK TSUI CATHOLIC PRIMARY SCHOOL',blue],
    253332:[1,'大角嘴天主教小學（海帆道）','TAI KOK TSUI CATHOLIC PRIMARY SCHOOL',blue],
    146032:[2,'鮮魚行學校','FRESH FISH TRADERS’ SCHOOL',blue],
    157773:[10,'莊啓程預科書院','VICWOOD K.T. CHONG SIXTH FORM COLLEGE',wine],
    145651:[1,'劉皇發中學','LAU WONG FAT SECONDARY SCHOOL',jade],
    250156:[2,'旺角街坊會','MONG KOK KAIFONG ASSOCIATION',red],
    157910:[3,'塘尾道官立小學','TONG MEI ROAD GOVERNMENT PRIMARY SCHOOL',blue],
    238611:[13,'官立嘉道理爵士中學','SIR ELLIS KADOORIE SECONDARY SCHOOL',blue]
  };
  // Tower palettes are shared by the buildings of the same estate.
  const towers=new Map();
  function family(ids,trim,pane,rib){
    for(const id of ids)towers.set(id,[trim,pane,rib]);
  }
  family([107205,107214,107423,108715,108719,214621,214623,214625,214640,214656],'#cfb898','#536078','#89786d');
  family([255143,255335,255338,255146,255147,256517,256518,256519,256516],'#e0d6b8','#3b7076','#75a5a0');
  family([108704,147958,254102,169494,259598],'#bed0bb','#306863','#427865');
  family([254321,254322,254324,255141,255142,255144,255145,255148,255149,255336,255339],'#cbd2cd','#376475','#72909e');
  family([241338,241340,241536,241537,241538,256523,256520,253484,253483,253485,256524,256525],'#bfbbbb','#365361','#73635c');
  family([79504,79534,79997,83469,83706,269412,269414,269483,269892],'#e0cbb4','#47686e','#b78f77');
  family([59775,59776,59833,59835,59887,59889],'#bfae91','#394d60','#765042');
  family([81844,82767,83560,8088,8089,104494,108864,20200,273326,154811,269296,324764,324765,327220,327221,280816,297832],'#cbb79a','#485460','#725749');
  family([337101,337105,81215,256521,233586],'#86a0a1','#376374','#235069');
  family([105415,334513,117965,334511],'#a59787','#32485a','#846246');
  const hotels=new Set([227643,230131,242848,227865,254063]);
  const owns=id=>!!(workshops[id]||blocks[id]||centres[id]||institutions[id]||towers.has(id)||id===310609||id===253330||id===81117);
  const replaces=b=>!b.foundation&&b.h>1&&owns(b.id)&&!HKModels.isReplacedBuilding(b);


  // Curved pantile slopes. Each ridge is a folded strip with lifted ends.
  function eaves(m,f,y,w,depth,half,rise,far){
    for(const side of [-1,1]){
      const p=(u,t,v=0)=>f.at(u*w,y+rise*(1-t)**1.65+Math.pow(2*u,6)*(.18+t*.11)+v,depth+side*half*t);
      const n=far?4:12;
      for(let i=0;i<n;i++){
        const a=i/n-.5,b=(i+1)/n-.5;
        for(let j=0;j<4;j++){
          const q=j/4,r=q+.25;
          m.quad(p(a,q),p(a,r),p(b,r),p(b,q),j===3?jade:'#3e7764');
        }
        m.quad(p(a,1),p(a,1,-.16),p(b,1,-.16),p(b,1),brass);
        m.quad(p(a,0,.14),p(a,0),p(b,0),p(b,0,.14),cream);
      }
      if(far)continue;
      for(let i=1;i<Math.floor(w*5);i++){
        const a=i/Math.floor(w*5)-.5;
        for(let j=0;j<3;j++){
          const q=j/3,r=q+1/3;
          m.quad(p(a,q,.043),p(a,r,.043),p(a+.049/w,r,.043),p(a+.049/w,q,.043),'#74a185');
        }
      }
      for(let k=0;k<7;k++){
        const u=side*(w/2-.63+.12*k);
        block(m,f,u,y+rise+.06+k*k*.013,.16,.19,depth-.11,.22,k>4?gold:jade);
      }
    }
  }
  function lantern(m,l,f,u,y,d){
    const n=window.HKScenery?.smoothDriving?6:10;
    const p=(i,h,r)=>f.at(u+r*Math.sin(i*2*Math.PI/n),y+h,d+r*Math.cos(i*2*Math.PI/n));
    for(let i=0;i<n;i++)for(const side of [-1,1]){
      const c=i%2?red:'#e44323';
      m.quad(p(i,0,.28),p(i+1,0,.28),p(i+1,side*.27,.19),p(i,side*.27,.19),c);
      l.quad(p(i,0,.29),p(i+1,0,.29),p(i+1,side*.27,.2),p(i,side*.27,.2),'#ff6531');
    }
    block(m,f,u,y-.38,.27,.11,d-.12,.24,brass);
    rect(m,f,u,y-.61,.052,.3,d,gold);
    rect(m,f,u,y+.25,.035,.45,d,ink);
  }
  function temple(m,l,s,b,ff,far){
    const f=ff[1],y=b.basePD;
    for(const a of [ff[0],ff[6],ff[7]])rect(m,a,0,y-.6,a.w,4.25,0,cream);
    eaves(m,f,y+3.57,11.4,-4.4,4.92,1.58,far);
    block(m,f,0,y-.38,10.52,3.98,-1.6,.32,'#c39557');
    rect(m,f,0,y,7.5,3.3,-1.24,'#401b12');
    for(const a of [-1,1]){
      block(m,f,a*4.39,y-.43,1.7,4.12,-1.26,1.34,cream);
      block(m,f,a*1.97,y-.34,.35,3.97,-.35,.4,red);
      rect(m,f,a*2.8,y+.1,1.31,2.8,-.92,red);
      for(let i=0;i<5;i++)rect(m,f,a*(2.3+i*.23),y+.57,.04,2,-.89,brass);
      if(!far)lantern(m,l,f,a*1.43,y+2.59,.32);
    }
    for(let j=0;j<3;j++)block(m,f,0,y-.27+.135*j,6-j*.15,.14,-1.28,2.7-j*.36,stone);
    block(m,f,0,y+2.86,4.4,.83,-.36,.57,wine);
    label(s,f,0,y+3.27,.23,3,.78,'洪 聖 殿','',wine,gold);
    if(far)return;
    // Square forecourt and tiled street portal facing Fuk Tsun Street.
    for(const side of [-1,1]){
      block(m,f,side*4.93,y-.35,.35,2.52,0,10.9,'#dfaf55');
      block(m,f,side*4.93,y+2.1,.47,.21,0,10.9,jade);
      block(m,f,side*3.59,y-.48,2.91,2.99,10.64,.44,'#e5b85f');
      block(m,f,side*2.22,y-.4,.52,3.62,10.54,.63,cream);
      block(m,f,side*2.22,y-.3,.64,.81,10.48,.73,stone);
      rect(m,f,side*2.22,y+.7,.34,2.12,11.19,red);
      for(let k=0;k<7;k++){
        const v=y+.86+k*.255;
        rect(m,f,side*2.22,v,.13,.023,11.21,gold);
        rect(m,f,side*2.22,v-.057,.023,.14,11.21,gold);
        rect(m,f,side*2.2,v+.067,.15,.02,11.21,gold);
      }
      for(let i=0;i<11;i++)rect(m,f,side*(2.64+i*.19),y+.64,.08,1.28,11.12,'#8b482d');
      lantern(m,l,f,side*1.72,y+2.67,10.44);
      const wing={at:(u,v,d)=>f.at(u+side*3.8,v,d)};
      eaves(m,wing,y+2.45,2.8,10.88,.52,.34,false);
    }
    block(m,f,0,y+2.84,4.95,.85,10.47,.77,brass);
    for(const a of [-1,1]){
      block(m,f,a*1.96,y+2.91,.68,.67,11.19,.08,wine);
      for(let i=-1;i<=1;i++){
        const u=a*1.96+i*.18;
        rect(m,f,u,y+3.21,.11,.09,11.28,brass);
        rect(m,f,u,y+3.05,.034,.42,11.28,brass);
      }
    }
    label(s,f,0,y+3.27,11.26,3.1,.77,'洪 聖 殿','',red,gold);
    eaves(m,f,y+3.63,5.7,10.86,.98,.62,false);
    // Carved screens, stone steps and staggered paving inside the gate.
    for(let i=-7;i<=7;i++){
      const d=11.27,u=i*.294;
      rect(m,f,u,y+3.71,.11,.14,d,cream);
      rect(m,f,u,y+3.68,.2,.063,d+.01,red);
    }
    for(const a of [-1,1]){
      block(m,f,a*2.17,y+3.76,.33,.4,10.7,.34,brass);
      block(m,f,a*2.17,y+4.12,.52,.17,10.61,.51,jade);
      for(let i=0;i<4;i++){
        const d=2.53+i*1.94;
        block(m,f,a*4.65,y-.2,.31,2.56,d,.34,red);
        block(m,f,a*4.65,y+2.23,.45,.15,d-.06,.46,brass);
      }
    }
    ledge(m,f,0,y+.077,9.6,11.67,'#b3a68c',.23);
    for(let i=0;i<13;i++)ledge(m,f,0,y+.09,9.53,1.8+i*.8,stone,1.774+i*.8);
    for(let i=-3;i<4;i++)ledge(m,f,i*1.28,y+.092,.025,11.67,stone,1.3);
    for(let i=0;i<3;i++)block(m,f,0,y-.32+i*.11,4.21,.17,11.66,.91-i*.31,stone);

  }
  const eats=[
    ['茶餐廳','BING SUTT',jade],['海鮮小菜','SEAFOOD KITCHEN',wine],['手沖咖啡','COFFEE ROASTERS','#3b332c'],
    ['燒臘飯店','ROAST MEATS',red],['西餅麵包','BAKERY','#a26135','bakery'],['街坊辦館','GROCERIES',blue,'market'],
    ['粥麵專家','NOODLES',jade],['小酒館','BISTRO',ink],['冰室','CAFE','#496a60']
  ];
  const supply=[['船舶用品','MARINE SUPPLIES',blue],['汽車維修','MOTOR SERVICE',red],['五金工具','HARDWARE',jade],
    ['不銹鋼工程','STEEL WORKS',blue],['電器修理','REPAIRS',wine],['輪胎電池','TYRES',ink]];
  // Reuse the city's existing interior atlas behind individual display
  // windows. Only the doorway, frame and projecting canopy need geometry.
  function storefront(m,l,s,f,u,y,w,tenant,seed){
    const [cn,en,color,trade='cafe']=tenant;
    const interior=HKFrontages.interiorAtlas(),[x,,z]=f.at(u,0,0);
    const dir=seed%2?1:-1,doorW=Math.min(w*.33,2.3),span=w-doorW-.39;
    const mid=u+dir*(doorW/2-.03),gate=u-dir*(w-doorW-.24)/2;
    rect(m,f,u,y-.45,w,4.73,.105,slate);
    const p=(side,v)=>f.at(mid+side*span/2,y+v,.14);
    s.quad({mat:interior.material,uv:interior.uv[trade+((seed>>1)&1)]},
      [p(-1,.29),p(1,.29),p(1,2.88),p(-1,2.88)],HKShopLights.hours(x,z));
    rect(m,f,gate,y+.025,doorW-.07,2.86,.145,'#344c52');
    rect(m,f,gate,y+.05,.05,2.86,.18,steel);
    for(const side of [-1,1]){
      rect(m,f,gate+side*.13,y+.91,.048,.62,.19,white);
      rect(m,f,u+side*(w/2-.058),y-.4,.11,3.53,.2,stone);
    }
    if(span>3)rect(m,f,mid,y+.26,.076,2.65,.19,steel);
    rect(m,f,mid,y-.19,span,.49,.18,color);
    ledge(m,f,mid,y+.31,span,.39,stone,.13);
    rect(l,f,mid,y+2.78,span,.075,.177,cream);
    block(m,f,u,y+2.92,w-.045,.124,.09,.75,slate,steel);
    rect(l,f,u,y+2.93,w-.17,.047,.852,cream);
    block(m,f,u,y+3.05,w-.02,1.07,.12,.22,color);
    label(s,f,u,y+3.58,.363,Math.min(w-.18,7.7),1.03,cn,en,color,cream);
  }
  function door(m,l,f,x,y,w,d){
    rect(m,f,x,y-.3,w,3.65,d,ink);
    const n=Math.max(2,Math.round(w/1.5));
    for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5);
      rect(m,f,u,y+.08,w/n-.09,3.06,d+.03,j%3?'#385354':'#466368');
      rect(m,f,u+.1,y+.8,.049,.8,d+.08,white);
      rect(l,f,u,y+2.9,w/n-.14,.1,d+.06,gold);
    }
  }
  function workshop(m,l,s,f,u,y,w,i){
    const [cn,en,bg]=supply[i%supply.length];
    rect(m,f,u,y-.22,w,4.55,.12,slate);
    rect(m,f,u,y+.02,w-.42,3.28,.136,'#15272b');
    const h=i%3===0?1.87:.46;
    for(let k=0;k<h/.115;k++)rect(m,f,u,y+3.2-.115*k,w-.38,.096,.19,'#7b8c8a');
    if(i%3===1){
      for(let j=-1;j<=1;j++)for(let k=0;k<4;k++){
        rect(m,f,u+j*w*.22,y+.1+k*.48,w*.164,.42,.17,'#202224');
        rect(m,f,u+j*w*.22,y+.18+k*.48,w*.148,.035,.18,'#8c8880');
      }
    }else{
      const rows=i%3?3:2;
      for(let k=0;k<rows;k++){
        const h=y+k*.6;
        for(let j=-3;j<4;j++){
          const c=(i+k+j+8)%4;
          rect(m,f,u+j*w*.114,h+.1,w*.089,.25+.05*c,.18,[steel,brass,'#9b4233','#748faf'][c]);
        }
        rect(m,f,u,h+.04,w-.64,.065,.2,steel);
      }
    }
    for(const a of [-1,1])block(m,f,u+a*(w/2-.12),y-.55,.25,3.95,.05,.25,stone);
    rect(l,f,u,y+3.27,w-.4,.079,.25,cream);
    block(m,f,u,y+3.37,w-.03,.94,.09,.27,bg);
    label(s,f,u,y+3.84,.373,Math.min(6,w-.2),.91,cn,en,bg,cream);
  }
  function oldStreet(m,l,s,b,f,j,y,far){
    const {id,top:t}=b,w=f.w,industrial=!!workshops[id];
    const sides=workshops[id]||blocks[id],front=sides.includes(j)&&w>5;
    const wall=(industrial?['#b8b9aa','#9baba4','#c6b79d']:['#ebd5b7','#bdc9bd','#ddc5aa','#d4d0b9'])[id%(industrial?3:4)];
    const h=t-y,smooth=window.HKScenery?.smoothDriving;
    bands(m,f,y-.37,t,id,[wall,industrial?'#426063':'#3c5056',industrial?'#647872':cream],front&&!smooth,far||smooth,industrial?3.83:3.03);
    if(!front||far||h<5)return;
    const n=Math.max(1,Math.round(w/(industrial?6.8:5.9))),p=w/n;
    for(let k=0;k<n;k++){
      const u=p*(k+.5-n/2),i=k+id+j*2;
      if(k===Math.floor(n/2)&&w>11&&sides[0]===j&&b.n){
        block(m,f,u,y-.48,p,4.85,.07,.22,industrial?steel:stone);
        door(m,l,f,u,y,p-.68,.32);
        label(s,f,u,y+3.78,.36,p-.36,.96,b.n,'',industrial?ink:wine,cream);
      }else if(industrial)workshop(m,l,s,f,u,y,p,i);
      else{
        storefront(m,l,s,f,u,y,p,eats[i%eats.length],i);
        if(i%3===1){
          m.quad(f.at(u-p/2,y+3.04,.41),f.at(u+p/2,y+3.04,.41),f.at(u+p/2,y+2.64,1.19),f.at(u-p/2,y+2.64,1.19),jade);
          rect(m,f,u,y+2.46,p,.19,1.19,jade);
          for(const a of [-1,1])lantern(m,l,f,u+a*(p/2-.52),y+2.07,.99);
        }
      }
    }
    if(t-y>9&&w>11){
      blade(m,l,s,f,-w*.32,y+4.63,industrial?'五金':id===107343?'大成商場':'茶餐廳',industrial?blue:red,cream);
      if(industrial)for(let k=0;k<n;k++)block(m,f,p*(k+.5-n/2),y+4.56,.27,h-4.66,.08,.19,slate);
      else for(let i=0;i<Math.floor((h-6)/3.03);i++)for(let k=0;k<n;k++){
        if((k*3+i+id)%5<(smooth?4:2))continue;
        const a=p*(k+.78-n/2),v=y+5+i*3.03;
        rect(m,f,a,v,1,.57,.14,'#dddbcc');
        rect(m,f,a-.07,v+.09,.65,.38,.17,'#6c7675');
      }
    }
  }


  // Repeat windows in the existing night atlas. Keep projecting frames for
  // the wider facets only, as the folded estate towers have many short edges.
  function tower(m,f,id,y,t,far){
    const [wall,pane,rib]=towers.get(id),w=f.w,h=t-y,rows=Math.max(1,Math.round(h/3.04));
    rect(m,f,0,y,w,h,0,wall);
    if(w<.85||h<2)return;
    const cols=Math.ceil(w/2.22),wide=w>5;
    rect(m,f,0,y+.1,w-.24,h-.42,.024,pane,glass(cols,rows,id));
    if(!wide)return;
    rect(m,f,0,t-.94,w,.87,.07,rib);
    const bay=w>9?3:2;
    for(let i=1;i<bay;i++){
      const u=w*(i/bay-.5);
      if(far||w<9)rect(m,f,u,y,.42,h,.07,rib);
      else block(m,f,u,y,.36,h,.045,.27,rib,wall);
    }
    for(let i=1;i<rows;i+=far?12:w>9?3:5){
      rect(m,f,0,y+h*i/rows-.16,w,far?.49:.32,.065,wall);
      if(!far&&w>9&&i%6===1)ledge(m,f,0,y+h*i/rows,w,.48,wall);
    }
    if(!far&&w>9)for(const a of [-1,1])
      block(m,f,a*(w/2-.33),t-5,.43,5.57,.02,.3,wall,rib);
  }
  function entry(m,l,s,f,y,width,cn,en,color,trim,projection=1.42){
    const w=Math.min(width,f.w-.46);
    door(m,l,f,0,y,w,.32);
    for(const a of [-1,1]){
      block(m,f,a*(w/2-.18),y-.46,.39,4.83,.32,.4,trim);
      rect(l,f,a*(w/2-.18),y+.14,.07,2.85,.74,gold);
    }
    block(m,f,0,y+3.21,w+.33,.25,.11,projection,color,trim);
    rect(l,f,0,y+3.22,w,.061,projection+.13,cream);
    block(m,f,0,y+3.48,w,.99,.28,.25,color);
    label(s,f,0,y+3.98,.55,Math.min(7.1,w-.14),.96,cn,en,color,cream);
  }
  function municipal(m,l,s,f,j,y,t,far){
    const w=f.w,ochre='#d79946',buff='#f2cf85',side=j===1||j===3;
    rect(m,f,0,y-.58,w,t-y+.58,0,ochre);
    const n=Math.round(w/(side?6.1:7.6)),p=w/n;
    for(const [v,h,col] of [[.05,8.82,'#3a5557'],[10,7.8,'#406367'],[19.3,11.8,'#44798a'],[33,12.3,'#465965']]){
      rect(m,f,0,y+v,w-.46,h,.08,col,glass(n*3,Math.round(h/3.75),j+1));
      for(let i=0;i<=n;i++){
        const x=(i-n/2)*(w-.84)/n;
        if(far)rect(m,f,x,y+v,.83,h,.18,buff);
        else block(m,f,x,y+v-.1,v===19.3?.45:.82,h+.22,.12,.52,i%3?buff:white,ochre);
      }
      block(m,f,0,y+v+h,w,.76,.08,.68,buff,ochre);
      if(!far){
        for(let i=0;i<n;i++)for(let k=1;k<4;k++)
          rect(m,f,(i-n/2+k/4)*p,y+v,.093,h,.21,steel);
        for(let i=1;i<=3;i++)rect(m,f,0,y+v+h*i/4,w,.126,.23,steel);
      }
    }
    for(let i=0;i<6;i++)rect(m,f,0,y+19.5+i*.54,w,.27,.74,white);
    block(m,f,0,t-5.84,w,5.84,.02,.24,'#dfb477');
    rect(m,f,0,t-4.29,w*.83,2.3,.31,slate);
    for(let k=0;k<6;k++)rect(m,f,0,t-4.19+k*.38,w*.85,.13,.39,stone);
    if(j===0){
      block(m,f,0,t-1.2,14,2.6,-21,7,steel);
      block(m,f,0,t+1.4,14.6,.21,-21.3,7.6,white);
    }
    if(far||side)return;
    for(let i=0;i<n;i++){
      const x=p*(i+.5-n/2);
      door(m,l,f,x,y,p-.86,.33);
      if(!j&&Math.abs(x)>8)for(let k=0;k<7;k++)
        rect(m,f,x,y+2.91+k*.06,p-.7,.054,.51,red);
    }
    const name=j?'大角咀市政大廈':'大角咀街市';
    const en=j?'TAI KOK TSUI MUNICIPAL SERVICES BUILDING':'TAI KOK TSUI MARKET';
    block(m,f,0,y+3.72,w-.5,.32,.04,1.66,jade);
    for(let i=-5;i<=5;i++){
      block(m,f,i*2.08,y+3.55,.093,.18,.14,1.56,steel);
      rect(l,f,i*2.08,y+3.69,1.66,.084,1.7,cream);
    }
    block(m,f,0,y+4.08,18,2.8,.29,.48,jade);
    label(s,f,0,y+5.47,.8,15,2.65,name,en,jade,white);
    for(const a of [-1,1]){
      block(m,f,a*9.39,y-.31,.8,10.32,.5,.43,white);
      label(s,f,a*13.4,y+5.29,.78,6.12,1.45,a<0?'大角咀體育館':'大角咀游泳池',a<0?'SPORTS CENTRE':'SWIMMING POOL',blue,white);
    }
  }
  function rail(m,l,s,f,j,y,t,far){
    const w=f.w,h=t-y;
    rect(m,f,0,y-.2,w,h+.2,0,steel);
    rect(m,f,0,y+.37,w,h*.3,.04,slate);
    rect(m,f,0,y+h*.39,w,h*.47,.08,'#386579',glass(Math.ceil(w/2.8),3,j));
    rect(m,f,0,t-2.61,w,2.61,.12,white);
    rect(m,f,0,y+h*.32,w,h*.067,.14,tide);
    if(w<6)return;
    const n=Math.ceil(w/5.45);
    for(let i=0;i<n;i++){
      const u=w*((i+.5)/n-.5);
      rect(m,f,u,y,.55,h,.15,steel);
      if(far)continue;
      block(m,f,u,y,.26,h,.16,.32,white);
      for(let k=1;k<5;k++)rect(m,f,u+(k/5-.5)*w/n,y+h*.39,.072,h*.47,.14,steel);
    }
    if(j!==3&&j!==13)return;
    // Arched aluminium roof. Both sides meet at the track centre.
    const p=(x,r,delta=0)=>f.at(x,t-.08+2.5*Math.sin(r*Math.PI*.5)+delta,-r*12.93);
    for(let i=0;i<8;i++){
      const a=i/8,b=(i+1)/8;
      m.quad(p(-w/2,a),p(w/2,a),p(w/2,b),p(-w/2,b),i===4?tide:steel);
      for(const u of [-w/2,w/2])
        m.quad(p(u,a),p(u,b),f.at(u,t-.11,-b*12.93),f.at(u,t-.11,-a*12.93),white);
      if(!far)for(let k=0;k<n;k++){
        const u=w*((k+.5)/n-.5);
        m.quad(p(u,a,.14),p(u+.24,a,.14),p(u+.24,b,.14),p(u,b,.14),white);
      }
    }
    if(far)return;
    for(const u of [-24,24]){
      const v=t-6;
      block(m,f,u,v,13,2.51,.21,.46,ink);
      const a=HKRailMarks.header('奧運','Olympic','',12.8,2.4);
      s.quad(a,[f.at(u-6.4,v+.06,.69),f.at(u+6.4,v+.06,.69),f.at(u+6.4,v+2.46,.69),f.at(u-6.4,v+2.46,.69)]);
      rect(l,f,u,v-.085,12.85,.091,.69,cream);
    }
  }


  // A small collection of original backlit window graphics, reused across
  // the three phases. The curved motifs are drawn once on the shop atlas.
  const posters=[];
  let artAtlas;
  function poster(s,f,x,y,w,h,index){
    if(!s)return;
    if(!posters[index]){
      artAtlas??=HKDetails.atlas(.75);
      posters[index]=artAtlas.add((c,W,H)=>{
        const [bg,fg,accent,title]=[
          ['#113d55','#4ec5b6','#ffd99d','HARBOUR'],['#962941','#f47f6d','#ffe3b4','BLOOM'],
          ['#282338','#945cbc','#ffba86','NIGHT'],['#147d83','#f0bc78','#fff4ce','TASTE']
        ][index];
        c.scale(W/200,H/122);
        c.fillStyle=bg;c.fillRect(0,0,200,122);
        c.fillStyle=accent;c.beginPath();c.arc(141,45,31,0,Math.PI*2);c.fill();
        for(let i=0;i<6;i++){
          c.save();c.translate(131,83);c.rotate(-1.6+i*.65);
          c.fillStyle=i%2?bg:fg;c.beginPath();c.ellipse(0,32,19,54,0,0,Math.PI*2);c.fill();c.restore();
        }
        c.fillStyle='#fff5e3';c.font='bold 9px sans-serif';c.fillText('OLYMPIAN CITY',10,24);
        c.font='bold 25px serif';c.fillText(title,8,68,139);
        c.fillRect(10,79,47,2);
        c.font='bold 10px sans-serif';c.fillText('01    /    0'+(index+1),10,101);
      });
    }
    s.quad(posters[index],[f.at(x-w/2,y,.63),f.at(x+w/2,y,.63),f.at(x+w/2,y+h,.63),f.at(x-w/2,y+h,.63)]);
  }
  const olympian=new Set([72241,265430,238970,238969,280752]);
  const arcades=new Set([224814,228524,226738,228944,227858,226736,304066,271556,323334,83883,233599,324763,327222]);
  const shops=[['生活百貨','LIVING',tide,'market'],['茶居','TEA HOUSE',wine],['花藝','FLORIST',jade],
    ['書店','BOOKS',ink,'books'],['咖啡','CAFE','#645041'],['眼鏡','OPTICAL',blue,'optics'],['日式料理','JAPANESE DINING',red]];
  function podium(m,l,s,id,f,j,y,t,far){
    const [sides,cn,en,color]=centres[id],w=f.w,h=t-y,main=j===sides[0],publicFace=sides.includes(j)&&w>4;
    const hotel=hotels.has(id),oc=olympian.has(id),shopfront=oc||arcades.has(id);
    const trim=hotel?brass:id===280752?'#ba8372':oc?'#e1d4bb':steel;
    const pane=hotel?'#35464a':id===280752?'#365968':oc?'#397584':'#456370';
    rect(m,f,0,y-.59,w,h+.6,0,trim);
    if(h<2||w<1)return;
    rect(m,f,0,y+.22,w-.14,h-.69,.022,pane,glass(Math.ceil(w/2.3),Math.ceil(h/4.6),id));
    if(w<3)return;
    const floors=Math.max(1,Math.round(h/4.68)),n=Math.ceil(w/(oc?6:4.5));
    for(let k=1;k<floors;k++){
      const a=y+h*k/floors;
      rect(m,f,0,a-.24,w,.57,.061,trim);
      if(!far&&publicFace)ledge(m,f,0,a-.22,w,.5,trim);
    }
    rect(m,f,0,t-1,w,.97,.069,color);
    if(!far||publicFace)for(let i=0;i<=n;i++){
      const u=(w-.35)*(i/n-.5);
      if(far||!publicFace)rect(m,f,u,y,.26,h,.074,trim);
      else{
        block(m,f,u,y-.33,.34,h+.4,.09,.28,trim,stone);
        if(i<n)for(let k=1;k<4;k++)rect(m,f,u+k*(w-.35)/n/4,y,.061,h-.12,.082,steel);
      }
    }
    if(!publicFace||far||h<4.85)return;
    // The short glazed facets on the curved north approach share one
    // main entrance. Alternate display bays replace repeating fascias.
    if(id===265430&&[75,79,96].includes(j)){
      const width=Math.min(w-1,10);
      block(m,f,0,y+4.15,width,width*.66,.31,.28,ink,trim);
      poster(s,f,0,y+4.24,width-.17,width*.66-.18,j%4);
      return;
    }
    const gate=Math.min(w-.7,hotel?10.6:oc?12:9.3);
    const sidespace=(w-gate)/2-.35;
    if(shopfront&&sidespace>4){
      const n=Math.min(7,Math.max(1,Math.round(sidespace/7.52)));
      for(const a of [-1,1])for(let k=0;k<n;k++){
        const u=a*(gate/2+.31+(k+.5)*sidespace/n);
        const i=(k+id+j+(a+1)*2)%shops.length;
        storefront(m,l,s,f,u,y,sidespace/n,shops[i],k+j+id);
      }
    }
    const upper=oc||h>9.3&&(hotel||main||id===224814);
    const [zh,eng]=!upper?[cn,en]:hotel?['酒店大堂','HOTEL LOBBY']:
      oc&&id===265430&&j===91?['的士上落客處','TAXI PICK-UP']:
      shopfront?['商場入口','SHOPPING ARCADE']:id===265427?['辦公大堂','OFFICE LOBBY']:['住客大堂','RESIDENTS'];
    entry(m,l,s,f,y,gate,zh,eng,color,trim,hotel?2.15:1.57);
    if(id===265430&&j===91){
      label(s,f,0,y+7.2,.52,9,1.95,'港鐵奧運站','MTR OLYMPIC STATION',ink,cream);
      return;
    }
    if(oc){
      const fascia=Math.min(w-.42,18.6),a=y+Math.min(10,h*.55);
      block(m,f,0,a,fascia,2.88,.12,.57,color,trim);
      label(s,f,0,a+1.45,.73,Math.min(fascia-.24,13.9),2.67,cn,en,color,white);
      rect(l,f,0,a-.07,fascia,.11,.72,gold);
      if(w>28)for(const dir of [-1,1]){
        const d=Math.min(13,(w-fascia)*.45),u=dir*(fascia/2+d*.54);
        block(m,f,u,y+5.62,d,d*.64,.32,.28,ink,trim);
        poster(s,f,u,y+5.73,d-.26,d*.64-.21,(dir+id+j+1)%4);
      }
      if(id===265430||id===72241){
        for(let k=0;k<n;k++){
          const u=(k+.5-n/2)*w/n;
          m.quad(f.at(u-.09,t-.2,1),f.at(u+.09,t-.2,1),f.at(u+w/n*.45+.09,t-3.4,.33),f.at(u+w/n*.45-.09,t-3.4,.33),white);
          block(m,f,u,t-3.5,.15,3.61,.34,.53,white);
        }
        block(m,f,0,t-.32,w,.28,.22,1.32,white);
      }
    }else if(upper){
      const cw=Math.min(w-.55,hotel?10.8:13.6),v=y+Math.min(h-3.28,hotel?6.28:8.4);
      block(m,f,0,v,cw,2.51,.33,.26,color,trim);
      label(s,f,0,v+1.27,.61,cw-.17,2.38,cn,en,color,hotel?gold:white);
      if(hotel){
        for(const dir of [-1,1])for(let k=0;k<4;k++){
          const u=dir*(gate*.5+.2+.32*k);
          if(Math.abs(u)<w/2)block(m,f,u,y-.35,.124,h,.26,.26,brass);
        }
        for(let k=0;k<4;k++)block(m,f,0,y+4.59+k*.14,gate+.31,.073,.15,1.76-k*.45,brass);
      }
    }
  }
  function institution(m,l,s,id,f,j,y,t,far){
    const [front,cn,en,color]=institutions[id],w=f.w;
    const fire=id===153422,publicFace=j===front;
    bands(m,f,y-.56,t,id,[fire?'#b5b8b6':id===252741?stone:'#e6dbc5','#48626a',white],publicFace,far,3.65);
    if(far||!publicFace||w<4)return;
    if(fire){
      const n=7,p=w/n;
      for(let i=0;i<n;i++){
        const u=p*(i+.5-n/2);
        block(m,f,u,y-.58,p-.14,6.39,.08,.22,red);
        for(let k=0;k<12;k++)rect(m,f,u,y+.05+k*.39,p-.63,.38,.32,k===5||k===6?'#24383b':'#973125');
        for(let k=1;k<6;k++)rect(m,f,u+(k/6-.5)*(p-.67),y+1.95,.08,.82,.34,steel);
        block(m,f,u+p*.5-.15,y-.56,.33,6.25,.14,.53,white);
      }
      block(m,f,0,y+5.34,w,1.99,.37,.42,red);
      label(s,f,0,y+6.36,.82,10.22,1.91,cn,en,red,white);
    }else{
      const w0=Math.min(11,w-.4);
      const high=w>12&&t-y>9;
      if(high){
        const [zh,eng]=id===72243?['香港郵政','HONGKONG POST']:['正門','MAIN ENTRANCE'];
        entry(m,l,s,f,y,w0,zh,eng,color,white);
      }else entry(m,l,s,f,y,w0,cn,en,color,white);
      block(m,f,0,y+4.59,w,.46,.12,.68,color);
      for(const a of [-1,1]){
        block(m,f,a*w0*.48,y-.43,.48,5.57,.36,.51,stone);
        if(w>17)for(let k=0;k<6;k++)
          rect(m,f,a*(w0/2+.42+k*.23),y+.09,.073,4.52,.42,color);
      }
      if(high){
        block(m,f,0,t-3.85,w0,2.16,.1,.28,color);
        label(s,f,0,t-2.76,.41,w0-.12,2.02,cn,en,color,white);
      }
    }
  }


  // Pitch centres, outward normals, long and short dimensions, deck mPD.
  const courts=[
    [242848,-536.77,-2603.07,.0364,.9993,73.6,40.4,4.23],
    [242848,-517.66,-2640.29,.023,.9997,27.8,15.2,4.17],
    [263678,-707.03,-3170.74,-.648,.761,64.4,36.3,5.38],
    [263678,-666.76,-3132.62,-.979,.205,22,11.5,5.21]
  ];
  function clearTree(x,z){
    if(Math.abs(x+747)<4.7&&z> -2847&&z< -2810)return true;
    return courts.some(([,cx,cz,nx,nz,w,h])=>
      Math.abs((x-cx)*nz-(z-cz)*nx)<w*.5+1.8&&Math.abs((x-cx)*nx+(z-cz)*nz)<h*.5+1.8);
  }
  function pitch(m,[,x,z,nx,nz,w,h,t],far){
    const f=plane(x,z,nx,nz,w),a=w/2-1,b=h/2-.85,soccer=w>30;
    const line=(u,d,ww,dd,col=white,v=t+.028)=>ledge(m,f,u,v,ww,d+dd/2,col,d-dd/2);
    block(m,f,0,t-.69,w,.69,-h/2,h,soccer?'#45816c':'#428293','#8e9b90');
    line(0,0,.13,b*2);
    for(const s of [-1,1]){
      line(s*a,0,.14,b*2);line(0,s*b,a*2,.14);
      if(soccer){
        line(s*(a-7),0,.13,15);
        for(const k of [-1,1]){
          line(s*(a-3.5),k*7.5,7,.13);
          block(m,f,s*a,t,.1,2.3,k*2.55,.11,white);
        }
        block(m,f,s*a,t+2.29,.11,.12,-2.55,5.21,white);
      }else{
        line(s*(a-2.3),0,4.53,4,'#bd7957');
        block(m,f,s*(a+.37),t,.11,3.49,-.06,.12,slate);
        block(m,f,s*a,t+2.9,.115,1,-.86,1.72,white);
        block(m,f,s*(a-.32),t+3,.51,.074,-.23,.46,red);
      }
    }
    if(far)return;
    const r=soccer?5:1.72;
    const p=(k,r)=>f.at(r*Math.cos(k*Math.PI/16),t+.046,r*Math.sin(k*Math.PI/16));
    for(let i=0;i<32;i++)m.quad(p(i,r),p(i,r+.13),p(i+1,r+.13),p(i+1,r),white);
  }
  function elevation(m,l,s,b,height,far){
    const id=b.id,ff=faces(b.p),t=b.top;
    if(id===310609)return temple(m,l,s,b,ff,far);
    if(id===242848||id===263678)for(const c of courts)if(c[0]===id)pitch(m,c,far);
    roof(m,b,t,id===253330?stone:steel);
    for(const ring of b.holes||[])for(const f of faces(ring))
      rect(m,f,0,b.basePD-.5,f.w,t-b.basePD+.5,0,stone);
    // Some survey parts have base=0 despite starting at podium level.
    // The three northern Metro Harbour towers share the 19.6 m deck.
    if(towers.has(id)){
      const low=[214625,214640,214656].includes(id)?19.6:b.basePD;
      for(const f of ff)tower(m,f,id,low-(low>10?0:.72),t,far);
      return;
    }
    for(const [j,f] of ff.entries()){
      const [x,,z]=f.at(0,0,0),elevated=b.base>2,y=elevated?b.basePD:height(x,z);
      if(id===253330)municipal(m,l,s,f,j,y,t,far);
      else if(id===81117)rail(m,l,s,f,j,y,t,far);
      else if(centres[id])podium(m,l,s,id,f,j,y,t,far);
      else if(institutions[id])institution(m,l,s,id,f,j,y,t,far);
      else oldStreet(m,l,s,b,f,j,y,far);
    }
  }
  function batch(g,s,height,far=false){
    let m,l;
    return {draw(b){
      if(!replaces(b))return false;
      m??=shell('大角咀 · 建築',g,'rooms');
      l??=shell('大角咀 · 夜燈',g);
      elevation(m,l,s,b,height,far);
      return true;
    },finish(){m?.finish();if(!far)l?.finish('night');}};
  }
  return {batch,replaces,owns,clearTree};
})();
