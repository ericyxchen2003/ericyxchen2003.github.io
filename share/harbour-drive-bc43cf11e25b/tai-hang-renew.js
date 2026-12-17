// Measured street frontages in the old village. Each row contains the
// footprint, street index and outward wall indices. Leave service courts plain.
window.HKTaiHangRenew=(()=>{
  'use strict';
  const {shell,faces,cap,artwork}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const {beam}=HKWestRidges,{lantern}=HKMidFive;
  const rows=new Map([
    [14045738, [23, 0]],
    [14049530, [13, 2]],
    [14049766, [1, 2, 3, 4]],
    [14049768, [1, 2, 4]],
    [14052846, [4, 4]],
    [14052906, [1, 0]],
    [14052908, [4, 2]],
    [14052909, [1, 0, 2]],
    [14052976, [4, 0, 1]],
    [14053024, [2, 1, 2]],
    [14053027, [3, 0]],
    [14053028, [3, 0]],
    [14053030, [3, 0]],
    [14053141, [1, 0]],
    [14053143, [4, 0, 1]],
    [14053145, [4, 5]],
    [14081214, [11, 2]],
    [14081275, [1, 4]],
    [14081338, [1, 0, 1]],
    [14081339, [5, 5]],
    [14081340, [5, 2]],
    [14081341, [5, 0, 1]],
    [14081342, [5, 5]],
    [14081460, [1, 2]],
    [14100600, [2, 0, 3]],
    [14101124, [13, 0, 1, 2]],
    [14101125, [4, 0]],
    [14113547, [6, 0, 1, 2]],
    [14116268, [1, 3, 4]],
    [14133681, [8, 2, 3]],
    [14142094, [5, 0]],
    [14142099, [5, 0]],
    [14142889, [23, 0, 5]],
    [14143136, [5, 3]],
    [14143830, [5, 4]],
    [14144057, [0, 1, 2]],
    [14144060, [5, 3, 4]],
    [14144275, [5, 4]],
    [14158523, [12, 0, 1, 3, 5]],
    [14175315, [0, 6]],
    [14175317, [13, 0, 1]],
    [14175321, [1, 0, 3]],
    [14175533, [23, 0, 1]],
    [14175541, [0, 0]],
    [14178157, [0, 0]],
    [14178160, [0, 0]],
    [14178362, [1, 0, 1, 2]],
    [14178568, [1, 0]],
    [14178573, [13, 0, 2]],
    [14178619, [3, 3]],
    [14178623, [4, 0, 1]],
    [14178625, [3, 5]],
    [14178837, [4, 0, 1]],
    [14178838, [23, 4, 5]],
    [14178839, [23, 2, 3]],
    [14178840, [4, 0, 1]],
    [14178903, [5, 5]],
    [14179106, [3, 0, 1]],
    [14179110, [1, 0, 1]],
    [14179111, [5, 0, 1]],
    [14179115, [5, 4]],
    [14179122, [0, 1, 2]],
    [14179123, [2, 0]],
    [14179124, [5, 4]],
    [14179126, [5, 2]],
    [14179127, [2, 4]],
    [14179322, [0, 1, 2]],
    [14179331, [5, 3]],
    [14179446, [4, 4]],
    [14179447, [1, 0, 2]],
    [14179669, [23, 1, 2]],
    [14179671, [1, 0, 1, 2]],
    [14179672, [23, 5, 6]],
    [14179885, [13, 0, 1, 2]],
    [14179889, [4, 4, 5]],
    [14179890, [4, 7]],
    [14179932, [3, 1, 2]],
    [14179933, [9, 1, 2]],
    [14179936, [1, 2]],
    [14179937, [1, 4]],
    [14179938, [2, 1, 2]],
    [14180523, [1, 0, 2]],
    [14180530, [6, 2, 3]],
    [14180569, [5, 4]],
    [14180579, [2, 3, 4, 5]],
    [14180580, [2, 2, 3]],
    [14180732, [4, 6]],
    [14180765, [5, 0]],
    [14180769, [23, 2, 3]],
    [14180773, [23, 5, 6]],
    [14180959, [3, 0]],
    [14180960, [7, 1]],
    [14180967, [5, 0, 1]],
    [14180970, [0, 4, 5]],
    [14180971, [5, 10]],
    [14207304, [10, 1, 3]],
    [14226936, [11, 1, 3, 5, 7]],
    [14226937, [8, 9, 17]],
    [14227360, [8, 3, 7]],
    [14233551, [12, 1]],
    [14234308, [5, 2, 3]],
    [14238795, [23, 2, 3]],
    [14238796, [5, 7]],
    [14254322, [3, 5, 6]],
    [14254327, [1, 1, 11, 13]],
    [14254531, [9, 2, 3]],
    [14262376, [11, 7, 9]],
    [14308928, [5, 4]],
    [14012270, [0, 3]]
  ]);
  const residences=new Map();
  [
    [14059460, 14085648, 14319852, 14322564, 14102862, 14223810, 14121361, 14122317, 14122318],
    [14232600, 14253264, 14012205, 14232944, 14253259, 14253261, 14253268, 14253270, 14253458, 14256097, 14256291, 14256294, 14256299, 14316324],
    [14247229, 14247230, 14247232, 14247238, 14247239, 14247240, 14255313, 14314825],
    [14254098, 14254324, 14254926, 14255116, 14258119, 14233878, 14255719]
  ].forEach((group,k)=>group.forEach(id=>residences.set(id,k)));
  const owns=id=>rows.has(id)||residences.has(id);
  function batch(g,s,l,height,far){
    let mesh;
    return {
      draw(b){
        if(b.foundation||!owns(b.id))return false;
        mesh??=shell('大坑村與半山',g,'rooms');
        draw(b,g,s,l,height,far,mesh);
        if(far)draw(b,null,null,l,height,false);
        return true;
      },
      finish(){mesh?.finish();}
    };
  }
  const ivory='#ede2c9',brass='#d6a559',red='#9d3324',jade='#2d635c',dark='#213b3f';
  const trades=[
    ['豬扒麵','PORK CHOP NOODLES'],['茶檔','TEA STALL'],['粥品','CONGEE'],['小廚','KITCHEN'],['咖啡','COFFEE'],['豆品','TOFU'],
    ['單車','BICYCLES'],['修車','MOTOR WORKS'],['辦館','GROCERY'],['花店','FLOWERS'],['冰室','BING SUTT'],['餅店','BAKERY']
  ];
  // Two shared shop-window illustrations, recessed behind the door frames.
  function display(s,f,u,y,w,garage){
    if(!s)return;
    const tile=artwork(garage?'th-workshop':'th-cha-dong',(c,W,H)=>{
      c.save();c.scale(W/400,H/240);
      const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
      box(0,0,400,240,garage?'#243538':'#3e3a2c');
      box(22,10,356,150,garage?'#59615a':'#927952');
      for(let i=0;i<3;i++){
        for(let j=0;j<15;j++){
          const x=29+j*23,h=14+(i*3+j*11)%14,y=62+i*37;
          box(x,y-h,14,h,[ivory,'#953c29','#c1ab76','#3c6152'][j%4]);
          box(x-1,y-h-2,16,4,dark);
        }
        box(18,62+i*37,364,7,'#483828');
      }
      box(0,5,400,18,dark);
      box(53,9,294,7,'#fff3bc');
      box(0,158,400,82,garage?'#514d43':'#45756d');
      if(garage){
        box(200,120,158,110,'#88342d');
        for(let i=0;i<6;i++)box(205,133+i*17,148,4,'#bdac91');
        for(const x of [68,132]){
          c.beginPath();c.arc(x,188,42,0,Math.PI*2);c.fillStyle='#141b1d';c.fill();
          c.beginPath();c.arc(x,188,22,0,Math.PI*2);c.fillStyle='#8f948b';c.fill();
        }
      }else{
        for(let j=0;j<15;j++)box(j*27,165,2,75,'#72928a');
        for(let j=0;j<3;j++)box(0,165+j*24,400,2,'#72928a');
        box(0,149,400,12,ivory);
        for(let j=0;j<4;j++){
          box(40+j*58,114,47,34,'#c0b699');
          box(38+j*58,112,51,5,'#efe3c1');
          box(55+j*58,106,13,6,'#241d19');
        }
        box(283,36,77,104,'#e0ce9f');
        for(let j=0;j<5;j++)box(294,46+j*18,55,7,red);
      }
      c.restore();
    });
    const a=u-w*.48,b=u+w*.48;
    s.quad(tile,[f.at(a,y+.05,.132),f.at(b,y+.05,.132),f.at(b,y+2.84,.132),f.at(a,y+2.84,.132)]);
  }
  function coffee(m,f,u,y,w){
    const wood='#935d3e';
    rect(m,f,u,y+.08,w-.23,2.79,.132,'#314041');
    for(let i=0;i<3;i++){
      const x=u+w*(i-1)*.27;
      rect(m,f,x,y+1.44,.035,1.44,.16,dark);
      rect(m,f,x,y+1.58,.39,.23,.18,'#e1a95d');
      rect(m,f,x,y+1.55,.25,.063,.184,'#ffdd8b');
    }
    rect(m,f,u,y+.1,w-.22,.85,.154,wood);
    for(let x=u-w*.45;x<u+w*.45;x+=.23)rect(m,f,x,y+.12,.034,.78,.18,'#714433');
    block(m,f,u,y+.95,w-.22,.106,.15,.19,'#ddc58d');
    for(let i=0;i<3;i++)block(m,f,u-w*.35+i*.19,y+1.06,.128,.18,.16,.12,ivory);
  }
  function shop(m,s,f,b,j,y,strip){
    const tea=b.id===14178839&&j===3;
    const eating=strip<=5||strip===8||tea,w=f.w,n=Math.max(1,Math.round(w/4.85)),unit=w/n;
    for(let i=0;i<n;i++){
      // Neighbouring IDs are consecutive on some blocks. Vary signs and
      // shutters independently of the shop's position within the building.
      const seed=(Math.imul((b.id^j*7937)+i*199,0x9e3779b1)>>>9),u=unit*(i+.5-n*.5);
      const index=tea?1:(eating?0:6)+seed%6,garage=index===7;
      const hot=index===0||index===3||index===5;
      const cafe=index===4||index===10||index===11;
      const [cn,en]=tea?['炳記茶檔','BING KEE CHA DONG']:trades[index];
      const col=tea?'#396654':[red,jade,'#354659','#854633','#56604b','#7b3827'][(seed>>5)%6];
      rect(m,f,u,y-.24,unit,4.04,.094,dark);
      if(s&&hot)HKEastPointRenew.counter(s,f,u,y,unit,(seed>>4)%3);
      else if(cafe)coffee(m,f,u,y,unit);
      else if(eating||garage)display(s,f,u,y,unit,garage);
      HKKennedyTownModels.shopWindow(m,f,eating||garage||cafe?null:s,null,y,u,unit,i,ivory,false,seed);
      block(m,f,u,y+2.95,unit-.06,.89,.12,.19,col);
      label(s,f,u,y+3.4,.334,unit-.22,.79,cn,en,col,ivory);
      if((eating&&(seed>>2)%3!==1)||tea){
        const reach=tea?1.24:.78;
        for(let k=0;k<9;k++){
          const a=u-unit/2+unit*k/9,d=a+unit/9,c=k%2?ivory:col;
          m.quad(f.at(a,y+2.94,.21),f.at(d,y+2.94,.21),f.at(d,y+2.56,reach),f.at(a,y+2.56,reach),c);
          rect(m,f,(a+d)/2,y+2.42,unit/9,.14,reach,c);
        }
      }else{
        block(m,f,u,y+2.8,unit,.12,.17,.41,col);
        if(garage)for(let k=0;k<6;k++)rect(m,f,u,y+2.1+k*.117,unit-.24,.103,.22,'#87908a');
      }
      if(tea||eating&&!hot&&!cafe&&seed%4===0){
        block(m,f,u,y+.07,unit*.6,.82,.16,.46,jade);
        block(m,f,u,y+.89,unit*.65,.096,.15,.54,ivory);
        for(const side of [-1,1]){
          const a=u+side*unit*.29;
          block(m,f,a,y+.96,.049,1.2,.51,.05,ivory);
          lantern(m,f.at,a,y+2.18,.52,.18);
        }
      }
      if(seed%3===2&&b.top-y>6.7){
        const a=u-unit*.42;
        block(m,f,a,y+4,.14,2.46,.13,.95,col);
        for(const side of [1,-1]){
          const panel={at:(x,h,d)=>f.at(a+side*d,h,.61-side*x)};
          for(let k=0;k<cn.length;k++)label(s,panel,0,y+6.45-(k+.5)*2.4/cn.length,.094,1,2.37/cn.length,cn[k],'',col,ivory);
        }
      }
    }
  }
  function village(m,s,l,b,f,j,height,far,row){
    const [x,,z]=f.at(0,0,0),t=b.top,w=f.w,y=Math.min(t-4,height(x,z));
    const front=row.includes(j,1),v=front?y+3.93:y+.7;
    const stone=['#b5aea0','#c7ad91','#b0b9aa','#aaada6','#cebfa7'][b.id%5];
    if(!m){
      if(front)l?.litPanel(f.at,0,y+2.78,.45,w*.77,.11,'#ffda92');
      return;
    }
    const base=Math.min(b.basePD,y)-1;
    rect(m,f,0,base,w,t-base,0,stone);
    if(front&&!far)shop(m,s,f,b,j,y,row[0]);
    if(front&&far)rect(m,f,0,y,w,3.8,.04,b.id%2?jade:red);
    if(w<1.4||t-v<1.6)return;
    const floors=Math.max(1,Math.round((t-v)/3.09)),rise=(t-v-.13)/floors;
    rect(m,f,0,v,w-.32,t-v-.16,.04,'#405658',[0,0,Math.ceil(w/1.97)/16,floors/16]);
    if(!front||far)return;
    const n=Math.max(1,Math.round(w/2.88)),cell=w/n;
    for(let k=0;k<floors;k++){
      const h=v+k*rise;
      rect(m,f,0,h,w-.12,rise*.3,.09,stone);
      rect(m,f,0,h+rise*.29,w-.04,.095,.11,ivory);
      if(k>=(window.HKScenery?.compact?3:6))continue;
      if((b.id+j)%3===0){
        block(m,f,0,h,w-.28,.18,.12,.46,ivory);
        for(const d of [.48,.94])rect(m,f,0,h+d,w-.25,.068,.56,jade);
        for(let i=-w/2+.24;i<w/2;i+=.54)rect(m,f,i,h+.16,.043,.82,.57,jade);
      }else{
        for(let i=0;i<n;i++){
          const a=(i+.5-n/2)*cell;
          rect(m,f,a,h+rise*.33,.071,rise*.66,.095,'#b0b1a3');
          if((i+k+b.id)%3===1){
            block(m,f,a,h+.17,.87,.56,.12,.31,ivory);
            rect(m,f,a,h+.24,.64,.4,.45,'#6d7371');
          }
        }
      }
    }
    block(m,f,0,t-.27,w,.27,.05,.29,ivory);
  }
  function residence(m,s,l,b,f,j,base,far,k,main){
    const w=f.w,t=b.top,y=b.basePD,slab=k===1||k===2;
    const stone=['#9eaaa9','#e1cdb1','#cec2aa','#d3c6bd'][k],trim=['#39566a','#875144','#637774','#695359'][k];
    if(!m){
      if(main)l?.litPanel(f.at,0,y+3.35,.35,w*.78,.25,'#ffda9f');
      return;
    }
    rect(m,f,0,base,w,t-base,0,stone);
    if(w<1.4||t-y<2.3)return;
    const v=y+(main&&t-y>8?4.35:.4);
    const floors=Math.max(1,Math.round((t-v)/3.3)),h=(t-v-.46)/floors;
    rect(m,f,0,v,w-.29,t-v-.48,.039,slab?'#455c60':'#375263',[0,0,Math.ceil(w/2.47)/16,floors/16]);
    if(far)return;
    if(main&&v>y+4){
      rect(m,f,0,y,w,4.3,.061,dark);
      block(m,f,0,y+3.81,w,.38,.11,.71,trim);
      label(s,f,0,y+3.15,.26,Math.min(11,w*.93),1.1,b.n,b.en||'',trim,ivory);
      for(let a=1.15-w/2;a<w/2;a+=3.6)block(m,f,a,y,.38,2.52,.07,.32,stone);
    }
    if(w<3.2)return;
    const compact=window.HKScenery?.compact;
    const step=(slab?1:2)*(compact?2:1);
    for(let i=0;i<floors;i+=step){
      const z=v+i*h;
      rect(m,f,0,z,w-.11,h*(slab?.29:.135),.081,stone);
      if(!compact&&i%4===0&&w>6)block(m,f,0,z,w-.11,.17,.09,.26,ivory);
    }
    if(!slab)for(let a=.6-w/2;a<w/2;a+=3.77){
      if(compact)rect(m,f,a,v,.19,t-v,.12,trim);
      else block(m,f,a,v,.19,t-v,.075,.24,trim);
    }
    block(m,f,0,t-.56,w,.54,.044,.19,trim);
  }
  function draw(b,g,s,l,height,far,shared){
    const m=shared||(g&&shell('大坑',g,'rooms')),row=rows.get(b.id),walls=faces(b.p);
    const base=b.base>2?b.basePD:Math.min(b.basePD,...b.p.map(p=>height(...p)))-.75;
    const longest=!row&&walls.reduce((a,f)=>f.w>a.w?f:a);
    for(const [j,f] of walls.entries()){
      if(row)village(m,s,l,b,f,j,height,far,row);
      else residence(m,s,l,b,f,j,base,far,residences.get(b.id),f===longest);
    }
    if(m)cap(m,b.p.map(([x,z])=>[x,b.top,z]),'#a49d8b');
    if(!shared)m?.finish();
  }
  // Preserve the 1949 parapet and the wave on the spandrel. Add the head,
  // incense tips and shopfront display without a per-frame light or animation.
  function dragon(m,f,y,top,s,l,j){
    if(j===8&&s){
      const tile=artwork('th-incense-dragon',(c,W,H)=>{
        c.save();c.scale(W/320,H/256);
        const dot=(x,y,r,c1)=>{c.fillStyle=c1;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
        const line=(x,y,u,v,r,color)=>{c.strokeStyle=color;c.lineWidth=r;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
        c.fillStyle='#35221f';c.fillRect(0,0,320,256);
        for(let i=0;i<110;i++){
          const x=18+i*2.58,v=142+44*Math.sin(i*.102);
          const a=18*Math.cos(i*.102),b=-31-i%7*3;
          line(x,v,x+a,v+b,1.73,'#db9549');
          dot(x+a,v+b,2.2,'#ffd77d');dot(x,v,11,red);
          if(i%4===0)dot(x,v-6,4,'#ffb540');
        }
        dot(66,140,35,'#bf4b21');dot(56,129,14,ivory);dot(55,129,8,dark);
        dot(27,156,18,brass);line(39,164,77,168,7,dark);
        for(let i=0;i<6;i++)line(50+i*5,165,34+i*7,193+12*Math.sin(i),2.6,brass);
        for(let i=0;i<3;i++)line(67,110,84+18*i,62+i*9,5,brass);
        dot(232,66,17,'#ffd583');
        c.restore();
      });
      for(const side of [-1,1]){
        const x=side*f.w*.3,a=x-.83,b=x+.83;
        s.quad(tile,[f.at(a,y+.46,.18),f.at(b,y+.46,.18),f.at(b,y+2.59,.18),f.at(a,y+2.59,.18)]);
      }
    }
    if(!m)return;
    for(const side of [-1,1]){
      const x=side*(f.w*.5-.42);
      block(m,f,x,y+.1,.24,3.13,.12,.18,'#774134');
      lantern(m,f.at,x,y+2.81,.53,.237);
    }
    if(j!==8)return;
    // A small sculpted head on the left end of the existing ridge.
    const a=.57-f.w/2,h=y+7.51;
    block(m,f,a,h-.26,.67,.58,.235,.12,red);
    block(m,f,a-.26,h-.18,.39,.19,.36,.12,brass);
    rect(m,f,a-.095,h+.046,.128,.128,.37,ivory);
    for(let i=0;i<4;i++)beam(m,f.at(a,h+.18,.31),f.at(a+.23+i*.13,h+.55-i*.08,.31),.034,brass);
    for(let i=3;i<52;i+=2){
      const u=(i/53-.5)*(f.w-.52),v=y+7.49+.29*Math.sin(i*.27);
      beam(m,f.at(u,v,.25),f.at(u+.09,v+.23+i%3*.046,.265),.022,'#a65329');
      rect(m,f,u+.09,v+.21+i%3*.046,.065,.067,.28,'#ffbc58');
    }
  }
  function gate(m,f,y){
    if(f.w<1.45)return;
    for(const side of [-1,1]){
      const a=side*f.w*.17;
      rect(m,f,a,y+.1,f.w*.32,3.1,.159,'#773322');
      rect(m,f,a,y+.31,f.w*.26,1.12,.177,'#5c281e');
      rect(m,f,a,y+1.78,f.w*.26,1.21,.177,dark);
      for(let i=-2;i<=2;i++)rect(m,f,a+f.w*.045*i,y+1.78,.04,1.24,.194,brass);
      for(let j=0;j<3;j++)rect(m,f,a,y+1.93+j*.425,f.w*.27,.045,.2,brass);
      block(m,f,side*.11,y+1.31,.076,.34,.18,.075,brass);
    }
    block(m,f,0,y+3.17,f.w,.08,.18,.14,brass);
  }
  function lotus(m,walls,y,eave,l){
    for(let j=6;j<=13;j++){
      const f=walls[j],a=f.w/2;
      l?.litPanel(f.at,0,eave-.38,.37,f.w*.72,.054,'#ffb351');
      if(!m)continue;
      block(m,f,0,eave-.44,f.w,.12,.1,.28,'#215449');
      const n=Math.max(1,Math.floor(f.w/.48));
      for(let i=0;i<n;i++){
        const x=((i+.5)/n-.5)*f.w;
        block(m,f,x,eave-.58,.12,.29,.12,.19,red);
        rect(m,f,x,eave-.56,.18,.065,.34,brass);
      }
      if(j===6||j===13){
        for(const side of [-1,1]){
          const x=(a-.22)*side;
          block(m,f,x,y,.43,.65,.16,.29,'#a59a8a');
          block(m,f,x,y+.65,.26,eave-y-1.28,.16,.27,'#972b1e');
          for(let k=0;k<7;k++)rect(m,f,x,y+.89+.32*k,.1,.11,.45,brass);
        }
      }else{
        for(let i=0;i<4;i++){
          const u=(i-1.5)*f.w/4;
          const p=(a,h)=>f.at(u+a,y+.82+h,.29);
          const r=Math.min(.18,f.w/10);
          m.quad(p(-r,0),p(0,.21),p(r,0),p(0,-.21),i%2?brass:'#efd389');
        }
      }
    }
  }
  function arcade(m,f,u,v,w,a,c,r,k,haw){
    if(r<.57)return;
    const d=.202;
    for(const side of [-1,1]){
      rect(m,f,u+side*.48*r,a,.062,c-a,d,haw?'#d6b981':ivory);
      rect(m,f,u+side*(w*.5-.16),c-.15,.45,.23,.295,ivory);
    }
    for(let j=1;j<6;j++){
      const t=j*Math.PI/6;
      beam(m,f.at(u,c,d),f.at(u+r*.97*Math.cos(t),c+r*.97*Math.sin(t),d),.031,haw?brass:ivory);
    }
    if(k===0)return;
    if(haw){
      for(let j=-3;j<=3;j++)rect(m,f,u+j*w*.112,v+.35,w*.058,.38,.255,'#934d36');
      block(m,f,u,v+.94,w-.14,.11,.18,.19,ivory);
    }else{
      rect(m,f,u,v+.2,w-.42,.59,.245,'#a54930');
      for(let j=-2;j<=2;j++)rect(m,f,u+j*w*.157,v+.24,.088,.52,.27,brass);
    }
  }
  function estate(m,f,j,base,top,kit,compact){
    // Repeat the entrance bays around a polygonal approximation of each drum.
    if(j%4===0){
      for(const side of [-1,1])rect(m,f,side*.45,base+.15,.085,top-base-.44,.51,ivory);
    }
    rect(m,f,0,base,f.w,2.63,.58,j%8===0?dark:'#ae8a76');
    if(j%8===0){
      block(m,f,0,base+2.6,f.w,.21,.05,.77,ivory);
      rect(m,f,0,base+.12,.089,2.41,.61,ivory);
    }
    if(!compact&&j%4===1)for(let k=1;k<24;k+=3){
      const y=base+k*(top-base)/25+.24;
      block(m,f,.35,y,.73,.56,.33,.31,'#beb7a9');
      rect(m,f,.35,y+.073,.52,.39,.65,'#5e6661');
    }
  }
  function campus(m,f,kind,y,t,front,l){
    if(f.w<5||t-y<5)return;
    const school=['hangLight','hangLee','hangCollege'].includes(kind);
    const tint=school?jade:kind==='hangWing'?'#985444':'#436574';
    if(!m){
      if(front)l?.litPanel(f.at,0,y+3.56,.55,f.w*.76,.12,'#ffde99');
      return;
    }
    const n=Math.ceil(f.w/5),u=f.w/n;
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*u;
      rect(m,f,x,y+.35,.19,t-y-.5,.205,ivory);
      if(school&&i%2===1)rect(m,f,x+.32,y+.35,.35,t-y-.5,.21,tint);
    }
    block(m,f,0,t-.65,f.w,.61,.08,.37,tint);
    if(front)block(m,f,0,y+4.1,f.w,.21,.09,.67,ivory);
    if(school)for(let v=y+1;v<t-.9;v+=3.1)block(m,f,0,v,f.w,.24,.104,.27,ivory);
  }
  return {batch,owns,draw,dragon,gate,lotus,arcade,estate,campus};
})();
