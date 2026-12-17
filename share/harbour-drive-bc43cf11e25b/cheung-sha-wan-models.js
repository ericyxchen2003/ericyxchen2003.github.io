// Keep the survey outlines and collision solids. Near and skyline batches use
// the same roof lines. Rail exits and shop shutters have their own renderers.
window.HKCheungShaWanModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  // The small structures outside the factories are station stairs. Map
  // markers stay at the surveyed mouths, independently of the shop rows.
  const lck=['荔枝角','Lai Chi Kok'],csw=['長沙灣','Cheung Sha Wan'];
  const mouths={
    6273545:['C',2],6029053:['B1',3],6108170:['B2',2],6267087:['D4',3],
    6296251:['C1',3],6137137:['B',1],6137360:['B',1]
  };
  const exits={A:[-2176.23,-4577],B1:[-2153.8,-4628.13],B2:[-2231.7,-4601.92],
    C:[-2390.12,-4540],D4:[-2130.02,-4375.32],B:[-1507.34,-4400.13],C1:[-1390.39,-4387.02]};
  function exit(x,z,ref){
    const p=exits[ref];
    return !!p&&Math.hypot(x-p[0],z-p[1])<.75;
  }
  const groups={
    station:Object.keys(mouths).map(Number),
    plaza:[6243701,6075616,6078913],
    centre:[6076691,6232095,6231520,6076446,6077071],
    d2:[6243892,6121302,6005930,6130646],
    mill:[6005927,6005932,6076520,6077884,6092267,6231714,6231722,6233854,6252659,6252859,6252861,6307801,6135625,6231697,6180630,6231296,6251636,6251845,6252253,6231713,6232084,6251643,6231711,6252075,6233659,6228522,6075600,6251841,6227933],
    business:[6076202,6231518,6076197,6243504,6245795,6232081,6061245,6232083,6233558,6262279],
    stadium:[6290413],
    halls:[6111668,5164023,5258074,5201289,5259554,5330406,6073583,6073589,4187437,6005498,6324674,6140915,6282395,6282396,6282397,6192691,6101799],
    campus:[6075333,6245318,4238971,4239162,5233213,5252077,4290798,4239361,4239362],
    market:[6020015,6298887,6258306,6324751],
    garden:[5252259,5111802,5307797,5012794,5273525],
    so:[5117093,5164269,5164270,5164490,5164684,5175051,5184705,5223257,5258305,5260894,5266799,5266829,5267791,5268210,5268945],
    lei:[5074820,5202839,5238361,5238368,5258251,5337607,5337608,5237176,5240168,5258396],
    un:[6046311,6045506,6046318,6077273,6237182,6238963,6238964,6088419,4088897,6088418,6258255,4088893,6231522,6231724],
    fortune:[6337617,6337619,6138851,6139766,6005496,4005495],
    lai:[6211667,6246683,6267500,4273111,4261217,4237217],
    hoi:[6022364,6047664,6098984,6099082,6137754,6150338,6171812,6171818,6336170,6336171,6337975,6337980],
    coast:[6313049,6313051,6313133,6137697,6196871,6001685,6259353,6266928,6268908,6269834,6338485],
    aqua:[6175374,6215735,6218436,6257474,6272124],
    banyan:[6075883,6077130,6077853,6078662,6078749,6337733,6337737],
    liberte:[6076156,6077258,6077272,6078071,6079200,6079606,6079713],
    pacifica:[6075193,6075494,6077115,6077663,6078658,6079084],
    heya:[4077348,5040877,5077348,5308989,6059526,6059527,6063397,6063698,6183908,6183909,6183910,6184134,6184138,6241619]
  };
  const kinds=new Map(Object.entries(groups).flatMap(([kind,ids])=>ids.map(id=>[id,kind])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id);
  const cream='#eee5d2',stone='#d0c7b4',ink='#24373b',slate='#46585e',steel='#8b9e9f',warm='#ffdd97',ice='#badbd8';
  const blue='#135998',brick='#a84536',jade='#28665c',white='#edf0e7';
  // Read the shared geometry helpers only when creating a tile. The older
  // district modules are loaded before the Nathan Road kit.
  function canopy(mesh,height){
    const x=-1030.8,z=-4655.1,y=height(x,z),c=.77,s=.638;
    const at=(u,h,v)=>[x+u*c-v*s,y+h,z+u*s+v*c];
    // A gently domed earth covering under a four-point tensioned membrane.
    const point=(r,a)=>at(7.1*r*Math.cos(a),.12+2.1*(1-r*r),6.5*r*Math.sin(a));
    for(let j=0;j<20;j++)for(let i=0;i<3;i++){
      const a=j*Math.PI/10,b=(j+1)*Math.PI/10;
      mesh.quad(point(i/3,a),point((i+1)/3,a),point((i+1)/3,b),point(i/3,b),'#788854');
    }
    // The approach stops at the viewing glass set into the front of the mound.
    const frame='#aa705c',glass='#415754';
    mesh.quad(at(-1.65,.12,7.1),at(1.65,.12,7.1),at(1.65,2.45,7.1),at(-1.65,2.45,7.1),frame);
    mesh.quad(at(-1.29,.29,7.14),at(1.29,.29,7.14),at(1.29,2.13,7.14),at(-1.29,2.13,7.14),glass);
    mesh.quad(at(-1.85,2.43,6.1),at(1.85,2.43,6.1),at(1.85,2.54,8.1),at(-1.85,2.54,8.1),frame);
    const cloth=(u,v)=>at(u*(8.8+.7*v*v),5.4+1.5*u*v+.8*u*u+.6*v*v,v*(7.5+.6*u*u));
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const u=i/4-1,v=j/4-1;
      mesh.quad(cloth(u,v),cloth(u+.25,v),cloth(u+.25,v+.25),cloth(u,v+.25),'#edece0');
    }
    // Rolled edges and tension seams define the saddle even from Tonkin Street.
    for(const direction of [0,1])for(const k of [-1,1]){
      const edge=(a,dy)=>{const p=direction?cloth(k,a):cloth(a,k);p[1]+=dy;return p;};
      for(let j=0;j<8;j++){
        const a=j/4-1,b=a+.25;
        mesh.quad(edge(a,.04),edge(b,.04),edge(b,-.13),edge(a,-.13),'#a5b5b4');
      }
      if(direction)continue;
      for(let j=0;j<4;j++){
        const v=7.3+j*.91,u=k*1.55;
        mesh.quad(at(u,v*.012,v),at(u+.09,v*.012,v),at(u+.09,1.07,v),at(u,1.07,v),frame);
        if(j!==3)mesh.quad(at(u,1,v),at(u,1,v+.91),at(u,1.09,v+.91),at(u,1.09,v),frame);
      }
    }
    // Retaining fascia and descending end steps close the gap above the slope.
    for(const side of [-1,1])mesh.quad(at(side*1.65,.15,7.1),at(side*1.65,.15,10.17),at(side*1.65,-3.4,10.17),at(side*1.65,-3.4,7.1),'#985d4b');
    for(let i=0;i<18;i++){
      const h=.15-i*.18,d=10.17+i*.27;
      for(const k of [-1,1]){
        const x=k*1.65;
        mesh.quad(at(x,h,d),at(x,h,d+.27),at(x,-3.55,d+.27),at(x,-3.55,d),'#965d4c');
      }
      mesh.quad(at(-1.65,h,d),at(1.65,h,d),at(1.65,h,d+.27),at(-1.65,h,d+.27),'#c6a487');
      mesh.quad(at(-1.65,h,d+.27),at(1.65,h,d+.27),at(1.65,h-.18,d+.27),at(-1.65,h-.18,d+.27),'#985d4b');
    }
    mesh.quad(at(-1.65,.15,7.1),at(1.65,.15,7.1),at(1.65,.15,10.17),at(-1.65,.15,10.17),'#b9a18c');
    for(const u of [-1,1])for(const v of [-1,1]){
      const [px,top,pz]=cloth(u,v),base=height(px,pz);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,b=(j+1)*Math.PI/3,post=(angle,h)=>[px+.15*Math.cos(angle),h,pz+.15*Math.sin(angle)];
        mesh.quad(post(a,base),post(b,base),post(b,top+.2),post(a,top+.2),'#9daba4');
      }
    }
  }

  const halls={
    5164023:['保安道市政大廈','PO ON ROAD MUNICIPAL SERVICES BUILDING','#984837',1],
    6111668:['長沙灣體育館','CHEUNG SHA WAN SPORTS CENTRE','#306078'],
    5258074:['李鄭屋商場','LEI CHENG UK SHOPPING CENTRE',jade],
    5201289:['蘇屋邨','SO UK ESTATE',jade],5259554:['蘇屋商場','SO UK SHOPPING CENTRE',jade],
    5330406:['蘇屋商場','SO UK SHOPPING CENTRE',jade],
    6073583:['元州商場','UN CHAU SHOPPING CENTRE','#327283',16],
    6073589:['幸福商場','FORTUNE SHOPPING CENTRE','#955f36',2],
    4187437:['麗翠商場','LAI TSUI SHOPPING CENTRE',jade],
    6005498:['長沙灣邨','CHEUNG SHA WAN ESTATE','#306078'],
    6140915:['海麗商場','HOI LAI SHOPPING CENTRE','#248285'],
    6282395:['昇悅商場','LIBERTÉ PLACE','#68556d'],6282396:['泓景匯','BANYAN MALL',jade],
    6282397:['宇晴滙','THE PACIFICA MALL','#476597'],6192691:['碧海藍天','AQUAMARINE','#215e80'],
    6101799:['西九龍薈','WESTONE','#654c36'],
    6075333:['香港專業教育學院 黃克競','IVE • HAKING WONG','#235c91',10],
    6245318:['長沙灣天主教英文中學','CHEUNG SHA WAN CATHOLIC SECONDARY SCHOOL',brick,11],
    4238971:['九龍工業學校','KOWLOON TECHNICAL SCHOOL',jade],
    5252077:['李鄭屋官立小學','LI CHENG UK GOVERNMENT PRIMARY SCHOOL',brick],
    5233213:['佛教大雄中學','BUDDHIST TAI HUNG COLLEGE',jade],
    4290798:['長沙灣天主教小學','CHEUNG SHA WAN CATHOLIC PRIMARY SCHOOL',brick],
    4239361:['協和小學','HEEP WOH PRIMARY SCHOOL',jade],
    4239362:['聖多馬小學','ST. THOMAS PRIMARY SCHOOL','#32638c']
  };
  const shopNames=[
    ['針織專門店','KNIT STUDIO','#7f4037'],['布辦色卡','FABRIC LAB','#18565f'],
    ['時裝批發','FASHION HOUSE','#924665'],['拉鏈鈕扣','TRIMMINGS','#1d5985'],
    ['成衣出口','APPAREL','#803933'],['日用百貨','DAILY GOODS',jade],
    ['西餅麵包','BAKERY','#ab662d'],['涼茶舖','HERBAL TEA','#9b312b'],
    ['茶餐廳','CAFE','#387366'],['便利店','MINI MART','#235792']
  ];
  // Six shared textile windows for the older street blocks. The shop clock
  // and the shutters are still supplied by the common street renderer.
  const windows=[];
  let atlas;
  function trade(x,z,seed){
    if(!HKCheungShaWanGuide.districtAt(x,z))return;
    const index=seed%6,[name,en,tint]=shopNames[seed%5];
    atlas??=HKDetails.atlas(.375);
    const art=windows[index]??=atlas.add((c,W,H)=>{
      const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
      const colour=i=>['#dd9656','#528fa1','#d9cda3','#c55c57','#adb675','#c4a2ac','#608383','#9681a2'][(i+index)%8];
      rect(0,0,W,H,'#1e3337');rect(0,6,W,4,'#f0d7a1');
      if(index%2){
        for(let level=0;level<3;level++){
          const y=18+level*33;
          for(let j=0;j<18;j++){
            const x=8+j*27;rect(x,y,24,25,colour(j+3*level));
            rect(x+3,y,3,24,'#ffffff40');rect(x+18,y,6,25,'#241e2b60');
            rect(x+6,y+14,9,5,cream);
          }
          rect(0,y+26,W,3,'#b49f88');
        }
      }else{
        rect(0,23,W,2,steel);
        for(let i=0;i<8;i++){
          c.save();c.translate(33+i*63,23);
          rect(-1,0,2,12,cream);
          c.beginPath();c.moveTo(-23,20);c.lineTo(0,9);c.lineTo(23,20);c.strokeStyle=stone;c.lineWidth=2;c.stroke();
          const hem=(index+i)%3?64:88;
          c.beginPath();
          for(const [u,v] of [[-7,12],[-21,17],[-29,33],[-19,38],[-16,31],[-18,hem],[18,hem],[16,31],[19,38],[29,33],[21,17],[7,12],[0,20]])c.lineTo(u,v);
          c.fillStyle=colour(i);c.fill();
          if(i%2)for(let j=30;j<hem-3;j+=8)rect(-16,j,32,2,'#ffffff85');
          else rect(-1,21,2,hem-21,'#33293475');
          c.restore();
        }
      }
      rect(0,117,W,7,'#896a4f');
    });
    return {brand:[name,en],letters:name.slice(0,2),style:'ladies',tint,art};
  }
  const muted=['#a1b9b7','#cdc4a9','#989a91','#caa393','#b3bebc'];
  const paint={
    so:['#e4e0cf','#9db5a5','#518178'],lei:['#e3d8bf','#d7a793','#984f40'],
    un:['#e1e1cf','#9ec4be','#418b88'],fortune:['#e2dcca','#e6c689','#ac7246'],
    lai:['#e3e6df','#a7c3ba','#619d68'],hoi:['#e2e6df','#adcac7','#538994'],
    coast:['#eae2d5','#d9c3a2','#7c888b'],heya:['#d2c5aa','#775c4b','#554942'],
    aqua:['#dce3dd','#80b4bc','#237a90'],banyan:['#e5d6c0','#b09075','#815e4f'],
    liberte:['#dddbd6','#a79f96','#72687b'],pacifica:['#d2dfdd','#849ba8','#425e70']
  };
  // Track and tree exclusion share one local frame, including the curved ends.
  const track={x:-1837.35,z:-4546.03,c:Math.cos(.6935),s:Math.sin(.6935)};
  function onTrack(x,z){
    const dx=x-track.x,dz=z-track.z,u=dx*track.c+dz*track.s,v=dx*track.s-dz*track.c;
    return u*u+Math.max(0,Math.abs(v)-42.2)**2<49**2;
  }
  const trees=[[-1027,-4634],[-1030,-4637],[-1037,-4641],[-1042,-4645],
    [-1047,-4641],[-1052,-4645],[-1062,-4665],[-1068,-4653],[-1074,-4655],
    [-1048,-4664],[-1041,-4666],[-1025,-4661],[-1020,-4657],[-1016,-4653]];
  function batch(group,signs,height,far=false){
    const {rect,ledge,roof,label}=HKTsimModels.geometry,{glass,block,plane,blade}=HKJordanModels.geometry;
    const compact=!!window.HKScenery?.compact;
    let m,l;
    const atGrade=(f,u=0,d=0)=>{const [x,,z]=f.at(u,0,d);return height(x,z);};
    const panel=(f,...a)=>rect(m,f,...a);
    const box=(f,...a)=>block(m,f,...a);
    const lit=(f,...a)=>{if(!far)rect(l,f,...a);};
    const sign=(f,...a)=>{if(!far)label(signs,f,...a);};
    const panes=(f,u,y,w,h,d,c,cols,rows,seed=1)=>panel(f,u,y,w,h,d,c,glass(Math.max(1,Math.round(cols)),Math.max(1,Math.round(rows)),seed));
    function sill(f,u,y,w,d,c){
      box(f,u,y,w,.22,.04,d,c,slate);
      lit(f,u,y-.04,w*.92,.055,d+.06,warm);
    }
    function entrance(f,u,w,name,en,bg,y=atGrade(f,u)){
      box(f,u,y-.18,w,3.8,.03,.21,ink,slate);
      for(const side of [-1,1]){
        panel(f,u+side*w*.236,y+.07,w*.455,2.54,.27,'#415963');
        panel(f,u+side*w*.236,y+1.44,w*.455,.068,.31,ice);
        panel(f,u+side*w*.028,y+.83,.06,.72,.34,cream);
        box(f,u+side*w*.48,y-.12,.22,3.22,.11,.45,steel);
        lit(f,u+side*w*.451,y+.27,.065,2.34,.36,warm);
      }
      box(f,u,y+2.72,w+.12,1.14,.19,.32,bg);
      sign(f,u,y+3.29,.54,w-.15,1.09,name,en,bg);
      sill(f,u,y+2.58,w+.27,.8,steel);
    }
    // Alternate recessed shop bays and full-height stone piers. Clothes hang
    // from a single bar in the front window. No actors or per-frame updates.
    function displays(f,id,clothing,skip=0){
      const n=Math.max(1,Math.floor(f.w/5.6)),step=f.w/n;
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*step,w=step-.35;
        if(Math.abs(u)<skip+step*.47&&skip)continue;
        const y=atGrade(f,u),seed=id+i*3,[cn,en,tint]=shopNames[seed%5+(clothing?0:5)];
        panel(f,u,y-.16,w,3.49,.14,ink);
        panel(f,u,y+.2,w-.27,2.32,.18,seed%2?'#536969':'#465963');
        panel(f,u+w*.18,y+.03,.09,2.53,.21,steel);
        if(seed%7===1){
          panel(f,u,y,w-.12,2.62,.26,steel);
          for(let j=1;j<10;j+=compact?2:1)panel(f,u,y+j*.26,w-.13,.035,.29,slate);
        }else if(clothing){
          panel(f,u-w*.13,y+2.19,w*.57,.055,.24,stone);
          for(let j=-1;j<=1;j++){
            const a=u-w*.13+j*.83,c=[cream,'#cc7c60','#79a3b9','#ddb976','#a1aaa3'][(seed+j)%5];
            panel(f,a,y+2,.035,.18,.25,stone);
            panel(f,a,y+.82-(j===0?.25:0),.48,1.14+(j===0?.25:0),.26,c);
            m.quad(f.at(a-.4,y+1.61,.26),f.at(a+.4,y+1.61,.26),f.at(a+.26,y+1.99,.26),f.at(a-.26,y+1.99,.26),c);
          }
        }else panel(f,u,y+.78,w*.96,.13,.27,tint);
        panel(f,u,y+2.57,w,.87,.34,tint);
        sign(f,u,y+3,.37,w-.08,.8,cn,en,tint);
        lit(f,u,y+2.47,w-.32,.08,.36,warm);
      }
    }
    function plaza(b,f,j){
      const w=f.w,y=b.basePD,h=b.top-y;
      if(b.id!==6243701){
        if(w<1.1)return;
        panes(f,0,y+.32,w-.12,h-.94,.06,'#587583',w/2.2,7,j);
        for(let k=1;k<7;k++)panel(f,0,y+h*k/7-.12,w,.77,.14,'#adbdc2');
        for(const u of [-.47,0,.47])panel(f,w*u,y,.055*w,h,.18,white);
        if(!far)for(let i=1,n=Math.ceil(w/2.5);i<n;i++)panel(f,(i/n-.5)*w,y,.075,h,.12,steel);
        panel(f,0,b.top-.61,w,.29,.2,slate);
        return;
      }
      if(w<4)return;
      const main=j===0||j===6,span=Math.min(22,w*.5);
      panel(f,0,y+4.2,w,8.1,.06,'#506a72');
      for(let k=0;k<3;k++)panel(f,0,y+4.2+k*3.56,w,1.03,.12,white);
      for(let i=0,n=Math.ceil(w/7);i<n;i++)panel(f,(i+.5-n/2)*w/n,y,.54,h,.17,cream);
      panel(f,0,b.top-1.55,w,.28,.16,blue);
      if(far)return;
      const count=Math.floor(w/7.4);
      for(let i=0;i<count;i++){
        const a=(i+.5-count/2)*w/count;
        if(main&&Math.abs(a)<span*.55+2)continue;
        const [cn,en,col]=shopNames[5+(i+j)%5];
        box(f,a,y+8.95,w/count-.52,2.62,.15,.16,col);
        sign(f,a,y+10.27,.33,w/count-.69,2.3,cn,en,col);
      }
      displays(f,b.id,false,main?span/2:0);
      for(let i=1;i<w-1;i+=3.6){
        const u=i-w/2;
        ledge(m,f,u,y+3.93,3.43,1.46,'#7bafb8',.12);
        box(f,u-1.73,y+3.85,.11,.18,0,1.53,steel);
      }
      sill(f,0,y+4,w,1.55,white);
      if(!main)return;
      box(f,0,y,span,13,.2,.16,ink);
      for(const a of [-1,1]){
        box(f,a*(span/2-.56),y,1.12,13,.34,.54,white);
        lit(f,a*(span/2-1.19),y+.24,.11,12.43,.43,ice);
      }
      for(let k=-3;k<=3;k++)panel(f,k*2.65,y+.1,2.48,4.42,.39,'#41626c');
      if(j===0){
        // A is built into the plaza on Cheung Sha Wan Road.
        const u=-6.36,base=atGrade(f,u),w=4.94;
        panel(f,u,base,w,2.69,.44,ink);
        for(const side of [-1,1])box(f,u+side*2.46,base,.19,2.81,.44,.2,steel);
        const tag=HKRailMarks.header(...lck,'A',w,.66);
        signs.quad(tag,[[u-w/2,2.72],[u+w/2,2.72],[u+w/2,3.38],[u-w/2,3.38]].map(([a,h])=>f.at(a,base+h,.66)));
        lit(f,u,base+2.63,w,.07,.62,warm);
      }
      box(f,0,y+5.47,span-2.55,5.11,.4,.21,'#15436c');
      sign(f,0,y+8.03,.64,span-3.06,4.21,'長 沙 灣 廣 場','CHEUNG SHA WAN PLAZA','#15436c',white);
      sill(f,0,y+10.78,span,.91,white);
      for(let i=-4;i<=4;i++)lit(f,i*2.25,y+5.02,1.94,.1,.6,warm);
    }

    function industrial(b,f,j,kind,main){
      const w=f.w,y=b.basePD,h=b.top-y,id=b.id,ground=!(b.base>2);
      const centre=kind==='centre',d2=kind==='d2',office=kind==='business',one=[6121302,6243892].includes(id);
      const bottom=y+(ground?4:.35),span=b.top-bottom-.47;
      if(w<1||span<1)return;
      const floors=Math.max(1,Math.round(span/(d2?4:3.55))),pitch=span/floors,n=Math.max(1,Math.round(w/(office?3:4.4))),step=w/n;
      const tint=d2?'#272f34':office?'#527887':centre?'#c3c4b4':muted[id%5];
      panes(f,0,bottom,w*.98,span,.048,d2?'#46525a':office?'#56788a':'#576a69',w/1.79,floors,id);
      if(far){
        if(!office&&w>6)for(let k=0;k<floors;k+=compact?2:1)panel(f,0,bottom+k*pitch,w,.82,.10,tint);
        return;
      }
      for(let k=0;k<floors;k++){
        const v=bottom+k*pitch;
        panel(f,0,v,w,office?.39:d2?.59:.97,.12,tint);
        if(w>4&&!office)panel(f,0,v+.11,w,.09,.14,slate);
        if(office||d2||w<5)continue;
        for(let i=0;i<n;i++){
          const seed=(i*19+k*31+id+j)%17,u=step*(i+.5-n/2);
          if(seed>(compact?5:9))continue;
          if(seed<4)panel(f,u,v+1,step*.91,pitch-1.23,.078,seed%2?'#8b9285':'#455255');
          panel(f,u,v+.33,1.14,.56,.19,cream);
          panel(f,u-.12,v+.39,.71,.41,.21,'#77807b');
          if(!compact&&centre&&seed<7)for(let u0=-2;u0<=2;u0++)panel(f,u-.12+u0*.12,v+.39,.042,.41,.22,stone);
        }
      }
      if(w>=2)for(let i=0;i<=n;i++){
        const u=(i/n-.5)*(w-.23);
        panel(f,u,bottom,office?.11:d2?.26:.24,span,.16,office?steel:tint);
        if(!office&&i%4===1)panel(f,u+.25,bottom,.1,span,.18,slate);
      }
      if(!ground){
        if(d2&&(main||j===(one?19:9))&&w>24){
          const x=Math.min(w*.23,w/2-9);
          for(let i=0;i<5;i++){
            const a=x-6+i*2;
            m.quad(f.at(a,bottom,.24),f.at(a+1.92,bottom,.24),f.at(a+6, bottom+8,.24),f.at(a+4.08,bottom+8,.24),['#2d879c','#efb449','#e66c54','#b74053','#933d63'][i]);
          }
          sign(f,x,bottom+11.1,.3,12.4,4.2,'D2 PLACE',one?'O N E':'T W O',ink,white);
        }
        return;
      }
      if(w<6)return;
      const front=centre?id===6232095?j===0:id===6231520?j===0:j===1:d2?j===(one?0:1):id===6180630?j===2:main;
      if(front&&w>11){
        const span=Math.min(w*.72,d2?16:12);
        if(centre){
          displays(f,id,true,span/2);
          entrance(f,0,span,'香港工業中心','HONG KONG INDUSTRIAL CENTRE',blue);
          sign(f,0,y+5.68,.29,span,2.42,id===6076691?'Ａ 座':id===6232095?'Ｂ 座':'Ｃ 座','WHOLESALE   •   SHOWROOMS',blue);
          blade(m,l,signs,f,-w*.32,y+4.8,'香港工業中心',blue,white);
        }else if(d2){
          displays(f,id,false,span/2);
          box(f,0,y+.04,span+1.2,9.4,.15,.19,ink);
          entrance(f,0,span,'D2 PLACE',one?'O N E':'T W O',ink);
          sign(f,0,y+7,.4,span,3.85,one?'D2 ONE':'D2 TWO','POP-UP   •   MARKET',one?'#c24939':'#254956',white);
          for(let i=0;i<6;i++)panel(f,span/2+1+i*.46,y+4.22,.33,5.24,.34,['#a43257','#ee7353','#e0a142','#d6c356','#409a97','#5383a8'][i]);
          sill(f,0,y+4.1,span+1,1.06,steel);
        }else if(office){
          entrance(f,0,span,b.n||'商務中心',(b.en||'OFFICES').toUpperCase(),slate);
          for(const side of [-1,1])panel(f,(span+w)*side/4,y,(w-span)/2-.32,4,.08,'#415966');
        }else{
          const name=id===6231697?'製衣中心':id===6252253?'香港紗廠工業大廈':b.n||'工業大廈';
          displays(f,id,true,5);
          entrance(f,0,8.8,name,'GOODS  •  LIFTS',jade);
          if(w>24)blade(m,l,signs,f,w*.38,y+4.63,['成衣批發','布辦','針織','拉鏈行'][id%4],shopNames[id%5][2],cream);
        }
      }else if(w>9&&w<105)displays(f,id,!office&&!d2);
      sill(f,0,y+3.86,w,.72,office?steel:d2?ink:stone);
    }
    function housing(b,f,j,k){
      const [stone,mid,trim]=paint[k],w=f.w,y=b.basePD,h=b.top-y;
      const privateBlock=['aqua','banyan','liberte','pacifica','heya'].includes(k);
      const plinth=b.base>2?.45:3.18,span=h-plinth-1.34;
      if(span<1||w<1.26)return;
      const rows=span/3.01,band=Math.min(1.25,w*.16),corner=w<3.1;
      if(corner&&j%3===1){
        panel(f,0,y,w,h,.035,mid);return;
      }
      const bay=w-band,cols=Math.max(1,Math.round(bay/2.2));
      panes(f,-band*.34,y+plinth,bay,span,.033,privateBlock?'#527582':'#637a7d',cols,rows,j);
      panel(f,w/2-band*.44,y,band*.88,h,.057,j%4?mid:trim);
      if(w<3.3)return;
      if(far){
        if(w>5&&span>20)panel(f,0,b.top-3.8,w,.87,.09,trim);
        return;
      }
      // Pale apron and a deep reveal at each floor, grouped by estate colour.
      if(!compact&&w>5.6)for(let i=1;i<Math.round(rows);i++){
        panel(f,-band*.34,y+plinth+span*i/Math.round(rows),bay,privateBlock?.32:.61,.072,stone);
      }
      const group=k==='so'?6:k==='hoi'?8:k==='lei'?4:7;
      for(let i=0;i<rows-1;i+=group){
        const v=y+plinth+span*i/Math.round(rows);
        panel(f,0,v,w,privateBlock?.32:.68,.081,(i/group+j)%3?stone:mid);
      }
      if(privateBlock){
        if(w>=5.4){
          const n=Math.min(5,Math.floor(w/3.18));
          for(let i=0;i<n;i++)panel(f,(i/n-.5)*bay+.23,y+plinth,.19,span,.105,stone);
        }
        if(j%4===1&&h>35)box(f,0,b.top-.76,w,.96,0,.39,mid);
      }else if(w>6){
        panel(f,-w*.24,y+plinth,.38,span,.106,stone);
        if(w>10)panel(f,w*.21,y+plinth,.61,span,.10,mid);
        if(k==='so')panel(f,0,b.top-4.3,w,.95,.095,trim);
      }
      if(!(b.base>2)&&w>5){
        panel(f,0,y,w,2.81,.044,trim);
        for(const u of [-.31,0,.31])panel(f,w*u,y,w*.25,2.46,.08,ink);
        if(w>9)sill(f,0,y+2.76,w,.64,mid);
      }
    }
    function publicFront(b,f,j,k,main){
      const item=halls[b.id],w=f.w,y=b.basePD,h=b.top-y;
      const campus=k==='campus',civic=b.id===5164023,sports=b.id===6111668;
      if(w<1.1)return;
      const tone=item?.[2]||jade;
      const offset=b.base>2?.7:4,span=h-offset-1.08;
      if(span>1.25){
        const n=Math.max(1,Math.round(span/(campus?3.45:4.3))),pitch=span/n;
        for(let i=0;i<n;i++){
          const base=y+offset+pitch*i;
          panes(f,0,base,w*.964,pitch*.68,.06,sports?'#477285':'#536863',w/2.1,1,i);
          panel(f,0,base+pitch*.68,w,pitch*.19,.12,civic?brick:stone);
          if(!far&&w>4)ledge(m,f,0,base+pitch*.68,w,.45,cream);
        }
      }
      if(w>4){
        panel(f,0,b.top-.88,w,.47,.13,tone);
        if(!far)for(let t=-w/2+.42;t<w/2;t+=campus?4.2:5.86)
          panel(f,t,y+3,.37,h-3.25,.17,civic?'#bd7259':cream);
      }
      if(far||b.base>2||w<5)return;
      const front=item&&(item[3]!==undefined?item[3]===j:main);
      if(b.id===5258074&&j===17){
        const floor=atGrade(f);
        entrance(f,0,12.45,'李鄭屋郵政局','LEI CHENG UK POST OFFICE','#23634c',floor);
        box(f,-5.46,floor,1.03,1.5,.54,.51,jade);
        panel(f,-5.46,floor+1.14,.78,.12,1.08,ink);
        return;
      }
      if(k==='halls'&&!sports&&w>=9)displays(f,b.id,false,front?9:0);
      if(front){
        const span=Math.min(w*.88,17.12);
        entrance(f,0,span,...item.slice(0,3));
        if(civic)for(const side of [-1,1]){
          const u=side*14;
          box(f,u,y+3.95,8.7,7.4,.23,.29,brick);
          sign(f,u,y+7.7,.55,8.5,2.48,side>0?'公共圖書館':'保安道街市',side>0?'PUBLIC LIBRARY':'MARKET',brick);
        }
        sill(f,0,atGrade(f)+4.07,span+.5,.93,cream);
      }
    }
    function market(b,f,j){
      const w=f.w,y=b.basePD,h=b.top-y,veg=b.id===6020015;
      if(w<3)return;
      const n=Math.ceil(w/8.5),step=w/n;
      const eave=y+Math.min(h-.55,4.79);
      panel(f,0,eave,w,.46,.14,jade);
      if(far)return;
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*step;
        panel(f,u,y+.13,step-.44,eave-y-.3,.07,ink);
        const drop=i%4===0?eave-y-.16:.85;
        panel(f,u,eave-drop,step-.55,drop,.11,'#839591');
        for(let k=.13;k<drop;k+=.3)panel(f,u,eave-k,step-.55,.041,.15,slate);
        box(f,u-step*.46,y,.23,eave-y,0,.38,stone);
        lit(f,u,eave-.21,step*.71,.093,.47,warm);
        if(!veg||i%4===0)continue;
        for(let c=0;c<4;c++){
          const cx=u-step*.25+c*1.03;
          for(let row=0;row<1+((c+i)%3);row++){
            const cy=y+.32+row*.47;
            box(f,cx,cy,.95,.42,.11,.51,['#69844e','#c48443','#dbb065'][row]);
            panel(f,cx,cy+.23,.39,.085,.635,ink);
          }
        }
      }
      sill(f,0,eave-.04,w,.85,jade);
      if(w>56){
        const name=veg?'長沙灣蔬菜批發市場':b.id===6298887?'長沙灣魚類批發市場':'長沙灣副食品批發市場';
        sign(f,0,eave-.72,.39,17,1.76,name,veg?'VEGETABLE MARKETING ORGANIZATION':'CHEUNG SHA WAN  •  WHOLESALE',jade);
      }
    }

    // Rotate the oval with the surveyed pitch. Paint follows the local
    // terrain, including the change of datum at the south end of the stand.
    function sportsGround(b,fs){
      const f=fs[0],y=b.basePD;
      panel(f,0,y,f.w,b.h,.04,slate);
      for(let i=0;i<12;i++){
        const d=.25+(11-i)*.76,v=y+.69+i*.58,tint=['#419381','#e7c656','#da883e','#bd5343'][i>>2];
        box(f,0,v,92,.55,0,d,tint);
        if(!far)for(let j=-3;j<=3;j++)panel(f,j*13.2,v,1.45,.58,d+.025,stone);
      }
      box(f,0,b.top-.4,f.w,.49,0,11.4,white,steel);
      if(!far){
        for(let j=-4;j<=4;j++){
          box(f,11.3*j,y+.17,.3,b.h-.44,2,.35,white);
          box(f,11.3*j,b.top-.71,.35,.33,0,11.12,steel);
          lit(f,11.3*j,b.top-.37,8.9,.18,11.49,ice);
        }
        sign(f,0,b.top-1.84,2.5,25,2.22,'深 水 埗 運 動 場','SHAM SHUI PO SPORTS GROUND',jade);
      }
      const {x,z,c,s}=track;
      function at(u,v,h=.11){
        const px=x+c*u+s*v,pz=z+s*u-c*v;
        return [px,height(px,pz)+h,pz];
      }
      function strip(u,v,w,d,h,tone){
        const nx=Math.ceil(w/7),ny=Math.ceil(d/7);
        for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
          const a=u+(i/nx-.5)*w,q=v+(j/ny-.5)*d;
          m.quad(at(a,q,h),at(a+w/nx,q,h),at(a+w/nx,q+d/ny,h),at(a,q+d/ny,h),tone);
        }
      }
      function arc(u,v,r,d,start,end,h,color,n=34){
        const p=(a,t)=>at(u+Math.cos(a)*t,v+Math.sin(a)*t,h);
        for(let i=0;i<n;i++){
          const a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n;
          m.quad(p(a,r),p(b,r),p(b,r+d),p(a,r+d),color);
        }
      }
      const clay='#b96349',grass='#49865e';
      for(const side of [-1,1]){
        const a=side>0?0:Math.PI,v=side*42.2;
        arc(0,v,0,36.5,a,a+Math.PI,.092,grass);
        arc(0,v,36.47,9.84,a,a+Math.PI,.16,clay);
        strip(side*41.4,0,9.84,84.4,.16,clay);
        for(let j=0;j<=8;j+=far?4:1){
          const r=36.5+j*1.22;
          arc(0,v,r,.096,a,a+Math.PI,.212,cream);
          strip(side*(r+.048),0,.1,84.4,.212,cream);
        }
      }
      strip(0,0,73,84.4,.109,grass);
      for(let i=0;i<14;i++)strip(0,(i-6.5)*7.2,62,7.21,.172,i%2?'#528d5b':'#60975e');
      const line=(u,v,w,d)=>strip(u,v,w,d,.232,white);
      line(0,0,62,.18);
      arc(0,0,9,.19,0,2*Math.PI,.235,white);
      for(const a of [-1,1]){
        line(a*31,0,.18,100.8);line(0,50.4*a,62,.18);
        for(const [w,d] of [[40,16.4],[18.1,5.5]]){
          line(0,(50.4-d)*a,w,.18);
          for(const dir of [-1,1])line(dir*w/2,(50.4-d/2)*a,.18,d);
        }
        const goal=plane(x+s*50.4*a,z-c*50.4*a,-s*a,c*a,8),gy=at(0,50.4*a,.18)[1];
        for(const d of [-3.66,3.66])box(goal,d,gy,.14,2.44,0,.15,white);
        box(goal,0,gy+2.44,7.46,.15,0,.15,white);
        if(!far){
          for(const side of [-1,1]){
            const [px,base,pz]=at(47.4*side,59*a),post=plane(px,pz,-c*side,-s*side,6);
            box(post,0,base-.45,.38,24,0,.39,steel);
            box(post,0,base+22.7,4.2,1.87,0,.5,ink);
            for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
              panel(post,i*.78,base+22.88+j*.84,.64,.62,.52,stone);
              lit(post,i*.78,base+22.88+j*.84,.64,.62,.55,white);
            }
          }
        }
      }
    }
    // Two joined vaults and the painted blue soffit distinguish the former
    // estate pavilion from the traditional garden kiosks in Han Garden.
    function swallow(){
      const f=plane(-1243.95,-4998.16,.072,.9974,12.6),base=21.32;
      box(f,0,base-5.1,12.68,5.07,-4.85,9.7,'#978674','#d7c6a7');
      for(const k of [-1,1]){
        for(let i=0;i<3;i++){
          const d=4.85+i*1.12,h=base-.64-i*.89;
          box(f,k*4.46,h-3.22,3.91,3.22,d,1.14,'#b3a185',cream);
          box(f,k*4.46,h,3.67,.45,d+.11,.91,jade,'#78975d');
        }
      }
      panel(f,0,base-1,12.68,1,-4.85,stone);
      for(let j=0;j<23;j++){
        const d=4.85+j*.28,h=base-j*.191;
        box(f,0,h-4.3,4.96,4.3,d,.282,'#a99882',cream);
        if(far)continue;
        for(const k of [-1,1]){
          if(j%4===0)box(f,k*2.36,h,.05,.92,d,.05,steel);
          const rail=(a,y)=>f.at(k*2.36,h+.9+y-a*.191,d+a*.28);
          m.quad(rail(0,0),rail(1,0),rail(1,.08),rail(0,.08),steel);
        }
      }
      for(const x of [-6.02,0,6.02])for(const d of [-4.45,-.2,4.08]){
        box(f,x,base-.13,.32,3.18,d,.34,white,cream);
        box(f,x,base-.06,.47,.34,d-.06,.46,stone);
        box(f,x,base+2.72,.56,.3,d-.1,.54,white);
      }
      for(const k of [-1,1]){
        const cx=k*3.14;
        const curve=(t,d,dy=0)=>f.at(cx+3.14*t,base+2.95+1.21*(1-t*t)+dy,d);
        for(let j=0;j<14;j++){
          const a=j/7-1,b=(j+1)/7-1;
          m.quad(curve(a,-5,.21),curve(b,-5,.21),curve(b,5,.21),curve(a,5,.21),'#b3d0cb');
          m.quad(curve(a,5),curve(b,5),curve(b,-5),curve(a,-5),k===1?'#58a8d4':'#dfecdf');
          for(const v of [-5,5]){
            m.quad(curve(a,v,-.19),curve(b,v,-.19),curve(b,v,.21),curve(a,v,.21),white);
            if(!far)m.quad(curve(a,v*1.002,-.13),curve(b,v*1.002,-.13),curve(b,v*1.002,-.06),curve(a,v*1.002,-.06),jade);
          }
          if(!far)for(const v of [-3,0,3])m.quad(curve(a,v),curve(b,v),curve(b,v,-.14),curve(a,v,-.14),white);
        }
        box(f,cx,base,5.98,.44,-4.7,.58,'#dcc9a4',cream);
        box(f,cx,base+.44,5.98,.45,-4.76,.16,jade);
        if(far)continue;
        if(k===1)for(let i=0;i<19;i++){
          const t=(i%5-2)*.32,v=-4.2+Math.floor(i/5)*2.31+Math.sin(i)*.38;
          const wing=(x,d)=>curve(t+x,v+d,-.055);
          for(const dir of [-1,1])m.tri(wing(0,.24),wing(dir*.145,-.23),wing(0,-.03),white);
        }
        lit(f,cx,base+3.36,1.64,.095,3.55,warm);
      }
      box(f,0,base+2.29,2.98,.65,4.47,.21,jade);
      sign(f,0,base+2.6,4.71,2.88,.59,'燕 子 亭','',jade);
    }
    function kerosene(b,fs){
      const y=31.14,t=y+3.18;
      for(const [i,f] of fs.entries()){
        const w=f.w;
        panel(f,0,b.basePD-1,w,t-b.basePD+1,0,'#f2efe1');
        panel(f,0,y-.49,w,.71,.045,'#949987');
        box(f,0,t-.18,w,.26,0,.25,white,stone);
        box(f,0,t+.08,w,.08,0,.26,jade);
        if(far||w<3.5)continue;
        const front=i===8;
        for(const k of [-1,1]){
          const u=k*w*.307;
          box(f,u,y+.79,1.35,1.37,0,.12,white);
          panel(f,u,y+.89,1.19,1.18,.14,'#24484b');
          for(let j=0;j<8;j++)panel(f,u,y+.89+j*.148,1.19,.061,.15,'#658981');
          box(f,u,y+.73,1.53,.11,0,.24,stone);
        }
        if(front){
          box(f,0,y-.13,1.35,2.48,0,.18,jade);
          for(const k of [-1,1])panel(f,k*.31,y+.29,.54,1.83,.21,'#53837c');
          box(f,0,y+2.24,1.93,.12,0,.64,white);
          sign(f,0,y+2.63,.19,2.54,.59,'小 白 屋','LITTLE WHITE HOUSE',jade);
          for(let j=0;j<3;j++)box(f,0,y-.48+j*.15,1.83,.15,0,1.24-j*.3,stone,white);
        }
      }
      roof(m,b,t,white);
      for(const k of [-1,1]){
        const f=fs[k<0?8:0];
        box(f,0,t,1.52,.48,-2.15,.84,white);
        box(f,0,t+.46,1.68,.12,-2.23,1,stone);
      }
    }
    function heritage(b,fs){
      const y=b.basePD,top=b.top;
      if(b.id===5252259){
        canopy(m,height);
        // A low garden wall with an open gateway. The columns sit off
        // the carriageway and the small footpath follows the terrain.
        const gate=plane(-1032.6,-4631.1,.77,.638,13);
        const base=atGrade(gate);
        for(const side of [-1,1]){
          box(gate,side*4.28,base-.53,4.7,1.64,0,.36,cream);
          box(gate,side*4.28,base+1.11,4.86,.17,-.06,.47,slate);
          box(gate,side*1.83,base-.36,.39,3.29,0,.42,brick);
          box(gate,side*1.83,base-.31,.58,.78,-.07,.56,stone);
          for(let j=0;j<12;j++)panel(gate,side*(2.35+j*.355),base+.46,.18,.42,.39,brick);
        }
        box(gate,0,base+2.61,4.8,.42,-.2,.78,brick);
        for(let i=0;i<4;i++)box(gate,0,base+3+i*.14,5.37-i*.29,.16,-.8+i*.18,1.96-i*.36,'#405c52');
        sign(gate,0,base+2.85,.63,1.68,.56,'漢 花 園','',jade);
        for(let j=0;j<10;j++){
          const p=(u,d)=>gate.at(u,atGrade(gate,u,d)+.1,d);
          m.quad(p(-1.37,-j),p(1.37,-j),p(1.37,-j-1),p(-1.37,-j-1),j%2?stone:'#bcad9c');
        }
        for(const [i,f] of fs.entries()){
          const w=f.w;
          panel(f,0,y,w,.72,.08,brick);
          panel(f,0,top-.25,w,.26,.13,stone);
          if(i!==9){
            if(w>3)for(let k=0,n=Math.floor(w/2.8);k<n;k++)panel(f,((k+.5)/n-.5)*w,top-1.32,w/n*.74,.73,.076,slate);
            continue;
          }
          const front=atGrade(f);
          for(const dir of [-1,1]){
            box(f,dir*w*.353,y+.27,w*.29,2.02,0,.2,'#9c514b');
            for(let k=0;k<6;k++){
              const u=dir*w*.353+(k-2.5)*.45;
              panel(f,u,y+1.21,.407,.75,.227,'#94958a');
              m.tri(f.at(u-.15,y+1.4,.25),f.at(u+.16,y+1.82,.25),f.at(u+.16,y+1.4,.25),stone);
            }
          }
          panel(f,0,y+.03,4.47,2.38,.12,'#374e4b');
          for(const a of [-2,-1,0,1,2])panel(f,a*1.03,y,.083,2.38,.17,stone);
          box(f,0,y+2.33,5.45,.16,.01,.99,'#764538',stone);
          for(const side of [-1,1]){
            box(f,side*2.44,y-.27,.17,2.71,.18,.57,brick);
            for(let i=0;i<3;i++)box(f,side*(2.11+i*.22),y+2.21,.08,.16,.15,.66,brick);
          }
          lit(f,0,y+2.29,4.36,.055,.86,warm);
          sign(f,0,top-.68,.25,8.64,1.02,'李鄭屋漢墓博物館','LEI CHENG UK HAN TOMB MUSEUM','#835030');
          sill(f,0,y+2.34,5.35,.77,stone);
          for(let j=0;j<6;j++)for(let i=0;i<10;i++){
            const p=(a,t)=>f.at((a/10-.5)*5.72,Math.max(atGrade(f,(a/10-.5)*5.72,t*.61)+.06,front+.09-t*.05),t*.61);
            m.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),(i+j)%2?'#b8927e':'#d0ac90');
          }
        }
        return;
      }
      const post=brick;
      const peak=[b.p.reduce((a,p)=>a+p[0],0)/b.p.length,top+1.44,b.p.reduce((a,p)=>a+p[1],0)/b.p.length];
      for(const f of fs){
        const w=f.w;
        panel(f,0,y+.25,w,.18,.09,post);
        for(let j=0,n=Math.ceil(w/3);j<n;j++)box(f,w*(j/n-.49),y,.27,b.h-.19,0,.26,post);
        m.tri(f.at(-w*.5,top-.28,0),f.at(w*.5,top-.28,0),peak,'#435a50');
        box(f,0,top-.43,w,.18,0,.62,brick);
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      m??=shell('長沙灣 · 建築',group,'rooms');
      l??=shell('長沙灣 · 夜燈',group);
      const fs=faces(b.p),k=kinds.get(b.id),y=b.basePD,h=b.top-y;
      if(b.id===5273525){swallow();return true;}
      if(b.id===5012794){kerosene(b,fs);return true;}
      if(k==='station'){
        const spec=mouths[b.id],top=Math.max(b.top,atGrade(fs[spec[1]])+3.31);
        const names=spec[0]==='B'||spec[0]==='C1'?csw:lck;
        HKSSPModels.station(m,l,signs,{...b,top},fs,height,far,spec,...names);
        return true;
      }
      const main=fs.reduce((a,f)=>a.w>=f.w?a:f),home=paint[k],pavilion=b.id===5307797;
      const base=home?home[0]:k==='d2'?ink:k==='plaza'?white:k==='mill'?muted[b.id%5]:k==='market'?steel:cream;
      if(k!=='garden'||b.id===5252259)roof(m,b,b.top,k==='market'?'#98a7a1':k==='d2'?slate:'#b9b8ac');
      for(const [j,f] of fs.entries()){
        const w=f.w;
        if(!pavilion){
          let low=y;
          if(!(b.base>2)){
            const n=Math.ceil(w/5);
            for(let i=0;i<=n;i++)low=Math.min(low,atGrade(f,(i/n-.5)*w)-.44);
          }
          panel(f,0,low,w,b.top-low,0,base);
        }
        if(k==='garden'||w<.5)continue;
        if(home)housing(b,f,j,k);
        else if(k==='plaza')plaza(b,f,j);
        else if(k==='halls'||k==='campus')publicFront(b,f,j,k,f===main);
        else if(k==='market')market(b,f,j);
        else if(k==='stadium'){
          if(j!==0&&w>3)panes(f,0,y+2,w,h*.63,.08,slate,w/3,2,j);
        }else industrial(b,f,j,k,f===main);
      }
      for(const hole of b.holes||[])for(const f of faces(hole))panel(f,0,y,f.w,h,0,stone);
      if(k==='stadium')sportsGround(b,fs);
      if(k==='garden')heritage(b,fs);
      return true;
    }
    return {draw,finish(){m?.finish();if(!far)l?.finish('night');}};
  }
  return {batch,owns,replaces,onTrack,trees,trade,exit};
})();
