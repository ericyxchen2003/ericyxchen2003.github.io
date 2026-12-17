// Surveyed street-facing walls only. Shared room atlas and one batch per tile.
window.HKCausewayRenew=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry,{frame,beam,hip}=HKWestRidges;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const {lantern}=HKMidFive;
  const rows=new Map([
    [14069384, [17, 2]],
    [14231813, [17, 0, 1]],
    [14297488, [14, 1, 2]],
    [14005733, [10, 0, 1]],
    [14005734, [10, 7]],
    [14005737, [0, 5]],
    [14005738, [0, 0]],
    [14044839, [10, 5]],
    [14044905, [15, 1]],
    [14044907, [3, 3]],
    [14044956, [15, 0, 1, 5, 6]],
    [14046149, [16, 0, 1, 2, 3]],
    [14047177, [3, 0]],
    [14047185, [4, 1]],
    [14047474, [3, 3]],
    [14047475, [0, 0]],
    [14047476, [0, 0]],
    [14047477, [3, 6]],
    [14047478, [3, 5]],
    [14047544, [0, 7]],
    [14059806, [6, 13, 14, 15, 16, 17, 18]],
    [14059809, [9, 4, 8]],
    [14059883, [8, 0]],
    [14059884, [8, 3]],
    [14059929, [11, 12, 13, 14]],
    [14059930, [8, 1, 8]],
    [14059932, [0, 2]],
    [14059995, [2, 1]],
    [14060606, [2, 0, 1]],
    [14060607, [2, 16]],
    [14060661, [0, 0]],
    [14068838, [4, 2, 5]],
    [14078935, [0, 0, 2]],
    [14078936, [0, 0]],
    [14078937, [10, 4]],
    [14079037, [0, 0]],
    [14079196, [10, 12]],
    [14079197, [6, 0, 5]],
    [14079459, [2, 9]],
    [14079566, [2, 2]],
    [14079568, [2, 1]],
    [14080848, [1, 2]],
    [14080850, [1, 2]],
    [14080852, [1, 2]],
    [14080853, [1, 1]],
    [14082070, [4, 0, 9]],
    [14082071, [11, 6]],
    [14082072, [11, 11]],
    [14082100, [2, 0, 2]],
    [14082101, [2, 0]],
    [14082102, [2, 0]],
    [14082356, [0, 3]],
    [14082879, [0, 1]],
    [14083181, [0, 5]],
    [14097162, [0, 3]],
    [14097673, [0, 2]],
    [14100795, [6, 3]],
    [14102626, [5, 0]],
    [14102627, [5, 9, 10]],
    [14102628, [5, 4, 8]],
    [14102629, [5, 15]],
    [14102635, [5, 13]],
    [14106667, [2, 3]],
    [14106668, [2, 3, 4]],
    [14110871, [0, 3, 4]],
    [14113578, [4, 0, 1, 2]],
    [14113579, [0, 1]],
    [14117141, [6, 2, 4]],
    [14123347, [6, 1]],
    [14156105, [2, 3]],
    [14167123, [2, 3]],
    [14177284, [17, 2]],
    [14177882, [15, 1, 2]],
    [14186115, [0, 13, 17]],
    [14186304, [14, 0]],
    [14188249, [6, 3, 15]],
    [14188251, [6, 3, 15]],
    [14214041, [2, 1]],
    [14220533, [0, 6]],
    [14220538, [1, 0, 5]],
    [14220543, [0, 1]],
    [14220544, [0, 5]],
    [14223223, [0, 1]],
    [14223231, [0, 14]],
    [14223234, [8, 22]],
    [14223235, [11, 0, 1, 19]],
    [14223236, [2, 1, 2, 4]],
    [14223237, [0, 4]],
    [14223238, [0, 5]],
    [14228628, [0, 1]],
    [14229146, [1, 0, 1]],
    [14229147, [0, 2, 3]],
    [14229360, [4, 1]],
    [14229569, [1, 0, 1, 2]],
    [14231189, [5, 2]],
    [14232282, [0, 3, 4, 5, 6, 7, 9, 10]],
    [14232486, [3, 1]],
    [14232493, [3, 8]],
    [14232863, [10, 0, 1, 2, 3, 5]],
    [14233065, [15, 3, 4, 5, 11]],
    [14234781, [10, 1]],
    [14235131, [6, 2]],
    [14235135, [5, 3]],
    [14235138, [11, 1, 3]],
    [14235140, [5, 1]],
    [14235141, [10, 1, 3]],
    [14235537, [10, 2, 5]],
    [14235748, [6, 5]],
    [14246864, [11, 0]],
    [14246882, [8, 2]],
    [14247439, [0, 11]],
    [14248829, [5, 3]],
    [14249711, [6, 0]],
    [14252871, [5, 3]],
    [14256889, [5, 1]],
    [14259647, [0, 1]],
    [14262292, [16, 4]],
    [14284286, [3, 0]],
    [14284287, [4, 3]],
    [14308758, [8, 5]],
    [14320115, [11, 2]],
    [14322149, [10, 8]],
    [14334662, [3, 0]],
    [14091705, [15, 2, 3]],
    [14099816, [10, 3]],
    [14188243, [10, 4]],
    [14188250, [10, 11]],
    [14232494, [15, 3]]
  ]);
  const special=new Set([14094841,14049079,14322819,14100742,14110226,14337439,14232490,14313069]);
  const owns=id=>rows.has(id)||special.has(id);
  function batch(g,s,l,height,far){
    let mesh;
    return {
      draw(b){
        if(b.foundation||!owns(b.id))return false;
        mesh??=shell('天后街廓',g,'rooms');
        draw(b,g,s,l,height,far,mesh);
        if(far)draw(b,null,null,l,height,false);
        return true;
      },
      finish(){mesh?.finish();}
    };
  }
  const food=[['潮州粉麵','CHIU CHOW'],['糖水舖','DESSERTS'],['茶餐廳','CAFE'],['小籠包','DUMPLINGS'],['車仔麵','CART NOODLES'],['海鮮小菜','SEAFOOD']];
  const shops=[['花舍','FLORIST'],['洗衣','LAUNDRY'],['辦館','GROCER'],['藥房','PHARMACY'],['文具','STATIONERY'],['餅家','BAKERY']];
  const cream='#efe1c8',jade='#327d77',ink='#203c44',gold='#dfab52',red='#a3392b';
  function draw(b,g,s,l,height,far,shared){
    const row=rows.get(b.id),m=shared||(g&&shell('天后',g,'rooms'));
    if(b.id===14044956){
      // The short return faces the temple forecourt. Keep it quiet.
      if(!m)return;
      for(const f of faces(b.p)){
        rect(m,f,0,b.basePD-1,f.w,b.top-b.basePD+1,0,'#a5a193');
        if(f.w<2)continue;
        HKMidFive.windows(m,f,b.basePD+1,b.top,'#aca393');
      }
      cap(m,b.p.map(([x,z])=>[x,b.top,z]),'#918e81');
    }else if(row){
      const dining=[0,1,2,3,4,5,6,9].includes(row[0]);
      HKEastPointRenew.draw(b,g,s,l,height,far,m,[dining?4:10,...row.slice(1)],dining?food:shops);
      if(m&&!far)for(const [j,f] of faces(b.p).entries()){
        if(!row.includes(j,1)||f.w<5)continue;
        const [x,,z]=f.at(0,0,0),y=height(x,z),w=f.w;
        const n=Math.min(5,Math.floor(w/4));
        for(let k=0;k<n;k++){
          const u=((k+.5)/n-.5)*w;
          for(let h=y+4.35+(k%2)*3.1;h<b.top-.9&&h<y+19;h+=6.2){
            block(m,f,u,h,.98,.57,.07,.36,'#c1bcb0');
            rect(m,f,u,h+.09,.73,.38,.445,'#687170');
          }
          if(!dining||y+5>b.top)continue;
          const st=w/n/7;
          for(let i=-3;i<=3;i++){
            const a=u+(i-.5)*st,c=a+st;
            m.quad(f.at(a,y+3.99,.08),f.at(c,y+3.99,.08),f.at(c,y+3.78,.92),f.at(a,y+3.78,.92),i%2?cream:((k+b.id)%2?jade:red));
          }
        }
      }
    }else if(b.id===14094841||b.id===14100742){
      if(m)pavilion(m,b.id===14094841,height);
    }else if(b.id!==14049079&&b.id!==14322819){
      const school=b.id===14110226,hotel=b.id===14337439,temple=b.id===14313069;
      const y=hotel?34.4:b.basePD,t=b.top,base=hotel?y:Math.min(y,...b.p.map(p=>height(...p)))-1;
      for(const [i,f] of faces(b.p).entries()){
        const w=f.w,front=school?[3,5,7].includes(i):temple?i===0:i===0||i===4;
        if(!m){
          if(front&&!hotel)l?.litPanel(f.at,0,y+3.2,.58,Math.min(w*.78,13),.35,'#ffdea1');
          continue;
        }
        rect(m,f,0,base,w,(temple?t-2:t)-base,0,temple?red:school?cream:'#859699');
        if(temple){
          if(front){
            rect(m,f,0,y,2.2,3,.08,'#321d18');
            label(s,f,0,y+3.4,.2,3.7,.78,'天后平安堂','',red,cream);
            if(!far)for(const side of [-1,1])lantern(m,f.at,side*1.54,y+2.54,.3,.22);
          }
        }else if(w>1.5){
          const start=hotel?y:y+4.6;
          rect(m,f,0,start,w-.26,t-start-.72,.05,school?'#47756d':'#344d5a',[0,0,Math.ceil(w/2.7)/16,Math.round((t-start)/3.4)/16]);
          if(far)continue;
          if(school){
            for(let v=start;v<t-1;v+=3.72){
              block(m,f,0,v,w-.2,.74,.06,.5,cream);
              rect(m,f,0,v+.76,w-.2,.14,.56,jade);
            }
          }else{
            for(let u=-w/2+.5;u<w/2;u+=2.96)rect(m,f,u,start,.22,t-start,.13,'#beae90');
            for(let v=start;v<t-.57;v+=3.34)rect(m,f,0,v,w-.16,.54,.1,'#8aa6ab');
          }
          if(school&&i===5){
            rect(m,f,0,y+9.87,20,2.27,.62,jade);
            label(s,f,0,y+11,.67,18.8,2.21,'庇理羅士女子中學','BELILIOS PUBLIC SCHOOL',jade);
          }
          if(!hotel){
            rect(m,f,0,y,w-.16,4.6,.09,ink);
            if(front&&w>8){
              block(m,f,0,y+3.85,w-.2,.48,.1,.83,school?jade:'#785d49');
              label(s,f,0,y+3.21,.23,Math.min(w*.9,13),1.18,...(school?['庇理羅士女子中學','BELILIOS PUBLIC SCHOOL',jade]:['銅鑼灣如心酒店','NINA HOTEL CAUSEWAY BAY','#785d49']));
              for(let u=1.5-w/2;u<w/2;u+=3.8)block(m,f,u,y,.45,2.57,.1,.52,cream);
            }
          }
        }
      }
      if(m){
        if(temple)hip(m,frame(2061,1189.7,.06),t-2,5.24,4.15,2,'#44625d');
        else cap(m,b.p.map(([x,z])=>[x,t,z]),school?'#c8bfab':'#788486');
      }
    }
    if(!shared)m?.finish();
  }

  function publicFace(m,f,kind,b,name,s,l,far,front){
    const w=f.w,y=b.basePD,t=b.top,station=kind==='cbStation';
    const school=kind==='cbPauls'||kind==='cbQueens',market=kind==='cbMarket',fire=kind==='cbFire';
    if(!station&&!market&&!school&&!fire&&kind!=='cbHall')return false;
    if(station&&y>30){
      if(m){
        rect(m,f,0,y,w-.08,t-y-.8,.05,'#526873',[0,0,Math.ceil(w/2.2)/16,Math.round((t-y)/3.1)/16]);
        if(!far){
          for(let i=1-w/2;i<w/2;i+=3.45)block(m,f,i,y,.49,t-y,.055,.38,cream);
          for(let v=y;v<t-.9;v+=3.12)rect(m,f,0,v,w-.11,.84,.1,'#c7bfb0');
          rect(m,f,0,t-2,w,1.9,.48,'#dad5c7');
        }
      }
      return true;
    }
    if(!front&&w<12)return false;
    const color=station?'#984441':school?'#477374':name[2],h=station?6.6:fire?5.65:4.36;
    if(!m){
      l?.litPanel(f.at,0,y+h-1.3,.62,Math.min(w*.85,15),.26,'#ffdc96');
      return true;
    }
    const n=Math.max(1,Math.round(w/(fire?5.4:station?7.8:4.5))),step=w/n;
    rect(m,f,0,y,w,h,.05,ink);
    rect(m,f,0,y+h-1.22,w,1.22,.1,color);
    const levels=Math.max(1,Math.round((t-y-h)/3.65)),rise=(t-y-h)/levels;
    for(let i=0;i<levels;i++){
      const v=y+h+i*rise;
      rect(m,f,0,v+.18,w-.32,rise*.62,.06,station?'#405360':'#526967',[0,0,Math.ceil(w/2.4)/16,1/16]);
      if(!far){
        if(station)for(let j=0;j<4;j++)rect(m,f,0,v+.3+j*.54,w-.2,.115,.105,'#93a19c');
        block(m,f,0,v+rise*.7,w-.06,rise*.18,.08,.22,school?cream:'#c1bbb1');
      }
    }
    if(far)return true;
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*step;
      rect(m,f,u,y,step-.2,h-1.28,.125,fire?red:station?'#16262a':'#587c7c');
      if(fire){
        for(let k=1;k<=10;k++)rect(m,f,u,y+.38*k,step-.24,.06,.15,'#743b32');
        rect(m,f,u,y+2.2,step-.4,.83,.19,ink);
        label(s,f,u,y+.91,.21,1.1,.95,String(i+1),'',red,cream);
      }else if(market){
        const aw=i%2?jade:'#a8432d';
        m.quad(f.at(u-step*.49,y+3,.18),f.at(u+step*.49,y+3,.18),f.at(u+step*.49,y+2.55,1.08),f.at(u-step*.49,y+2.55,1.08),aw);
        block(m,f,u,y,step*.84,.94,.14,.48,'#a58858');
        for(let j=-2;j<=2;j++)block(m,f,u+j*step*.15,y+.94,step*.14,.32,.18,.41,[gold,'#65904a',red][(j+2)%3]);
      }else if(station){
        rect(m,f,u,y+4,step-.5,.13,.175,'#ecdcb5');
        for(let j=-2;j<3;j++)rect(m,f,u+j*step*.172,y+.45,step*.156,2.98,.16,'#324751');
      }
      block(m,f,u-step/2+.22,y,.44,h-1.2,.16,.4,cream);
    }
    block(m,f,0,y+h-1.21,w,1.2,.15,.5,color);
    if(front)label(s,f,0,y+h-.6,.68,Math.min(15,w*.89),1.16,...name);
    return true;
  }
  function library(m,f,base,l){
    if(!m){
      l?.litPanel(f.at,0,base+3.56,.43,22,.24,'#ffdba5');
      return;
    }
    const pt=(i,r)=>f.at(Math.cos(i*Math.PI/32)*r,42+Math.sin(i*Math.PI/32)*r,.36);
    for(let i=0;i<32;i++){
      m.quad(pt(i,14.93),pt(i+.937,14.93),pt(i+.937,16.26),pt(i,16.26),i%2?'#e2cdb1':'#cbb699');
    }
    m.quad(pt(15.32,14.38),pt(16.68,14.38),pt(16.92,17.12),pt(15.08,17.12),gold);
    for(let i=-7;i<=7;i++){
      for(let j=0;j<10;j++){
        const u=1.94*(i+.5),v=42-j*2.85;
        if(Math.abs(u)<14)rect(m,f,u,v-2.56,1.72,2.27,.15,(i+j)%4?'#456374':'#587b87',[0,0,1/16,1/16]);
      }
    }
    block(m,f,0,base+3.16,29,.25,.24,.71,'#c0a379');
  }

  function shrine(m,f,y,e,t,tin,l){
    const h=t-e;
    if(!m){
      for(const u of [-1,1])l?.litPanel(f.at,u*(tin?2:.92),e-.72,.62,.27,.33,'#ff8e47');
      return;
    }
    for(const side of [-1,1]){
      const u=side*(tin?2.06:1.03);
      lantern(m,f.at,u,e-.67,.51,tin?.31:.16);
      block(m,f,u,e-.43,.05,.4,.47,.055,gold);
      if(!tin)continue;
      const jamb=side*1.69;
      block(m,f,jamb,y+.13,.35,3.32,.14,.09,'#691c19');
      for(let j=0;j<7;j++){
        const a=y+.45+j*.42;
        rect(m,f,jamb,a,.13,.15,.24,gold);
        rect(m,f,jamb,a-.07,.21,.046,.24,gold);
      }
      for(let j=0;j<10;j++){
        const a=side*(j+.5)*.85;
        block(m,f,a,e-.28,.24,.19,.23,.25,'#34605b');
        rect(m,f,a,e-.21,.17,.043,.49,gold);
      }
      for(let j=0;j<16;j++){
        const a=side*(j+.5)*.55,h0=e+h*.21*(a/(f.w/2+.475))**6;
        beam(m,f.at(a,h0+.04,.51),f.at(a,h0+h*.78,-4.04),.044,'#728979');
      }
      const x=side*3.01;
      block(m,f,x,y,.68,.55,.67,.65,'#958c7d');
      block(m,f,x,y+.55,.47,.47,.74,.43,'#a59e8e');
      block(m,f,x,y+1,.55,.4,.81,.51,'#bcb3a0');
      block(m,f,x,y+1,.38,.18,1.3,.15,'#938977');
      // Mirrored coils along the first ridge, small ceramic figures on the rear one.
      const p=(i,o)=>f.at(side*(.69+i*.43),e+h*(.87+.058*Math.cos(i*1.15)+o),-4.05);
      for(let i=0;i<15;i++){
        beam(m,p(i,0),p(i+1,0),.139,jade);
        beam(m,p(i,.043),p(i+1,.043),.047,gold);
      }
      block(m,f,.91*side,e+h*.862,.59,h*.114,-4.25,.46,red);
      for(let i=1;i<=8;i++){
        block(m,f,i*.74*side,e+h*.782,.39,h*(i%2?.14:.09),-12.35,.42,i%2?red:jade);
        block(m,f,i*.74*side,e+h*(i%2?.922:.872),.25,.155,-12.3,.3,gold);
      }
    }
    if(tin){
      const p=(i,r)=>f.at(Math.cos(i*Math.PI/6)*r,e+h*.893+Math.sin(i*Math.PI/6)*r,-3.88);
      for(let i=0;i<12;i++)m.tri(p(i,.265),p(i+1,.265),p(0,0),'#eeae38');
    }
  }

  // Circular, open sided pavilions replace the overlapping cadastral solids.
  function pavilion(m,large,height){
    const [x,z,r]=large?[1816,1477,11]:[1768,1395,6.6],y=height(x,z)+.27,n=12;
    const f=frame(x,z),p=(i,h,a)=>f.at(r*a*Math.cos(i*Math.PI/6),y+h,r*a*Math.sin(i*Math.PI/6));
    for(let i=0;i<n;i++){
      m.quad(p(i,-2,.94),p(i+1,-2,.94),p(i+1,0,.94),p(i,0,.94),'#aba18e');
      m.tri(p(i,0,.94),p(i+1,0,.94),[x,y,z],'#d8c3a4');
      if(i%2===0){
        const [a,,b]=p(i,0,.73);
        block(m,frame(a,b),0,y,.37,3.91,-.18,.36,jade);
      }
      for(const [h,k,a,b,c] of [[3.66,3.91,1,1,cream],[3.91,4.94,1,.38,'#437975'],[4.94,5.31,.31,.31,cream],[5.31,5.95,.42,0,'#46746c']]){
        if(!b)m.tri(p(i,h,a),p(i+1,h,a),[x,y+k,z],c);
        else m.quad(p(i,h,a),p(i+1,h,a),p(i+1,k,b),p(i,k,b),c);
      }
      beam(m,p(i,3.96,1),p(i,4.99,.38),.073,'#82a296');
    }
  }
  function boat(m,pt,seed,tint){
    const p=(u,v,h)=>{const [x,z]=pt(u,v);return [x,h,z]};
    const sail=seed%3===1,h=sail?11.6+seed%5:4.42,d=sail?.83:-2.35;
    const canvas=['#bc5234','#226681','#337a68','#d59d4e'][seed%4];
    for(const sign of [-1,1]){
      const a=sign*1.53;
      const post=(v,y)=>p(d+v,sign*v,y);
      m.quad(post(-.059,2.52),post(.059,2.52),post(.048,h),post(-.048,h),cream);
      beam(m,p(d,0,h),p(sign*5,0,1.32),.031,'#859694');
      if(!sail){
        m.quad(p(-5.83,0,2.84),p(-.34,0,2.84),p(-.34,a,2.49),p(-5.83,a,2.49),canvas);
        m.quad(p(-5.86,a,1.2),p(-5.72,a,1.2),p(-5.72,a,2.5),p(-5.86,a,2.5),cream);
      }
      for(let j=0;j<4;j++){
        const u=j*1.37-3.57;
        m.quad(p(u,sign*1.54,1.56),p(u+1,sign*1.54,1.56),p(u+1,sign*1.39,2.21),p(u,sign*1.39,2.21),'#638588');
      }
    }
    beam(m,p(d,-1.1,h-.57),p(d,1.1,h-.57),.051,cream);
    m.tri(p(d,0,h),p(d,0,h-.5),p(d-1.23,.41,h-.25),sail?red:tint);
  }
  const scenes=[[1779,1664,'pool'],[1861,1560,'lawn'],[1997,1649.5,'monument']];
  function allot(stream){
    for(const item of scenes)(stream.bucket(item[0],item[1]).parkScenes??=[]).push(item);
  }
  function clearTree(x,z){
    if(x<1675||x>2360||z<1372||z>1700)return false;
    const a=x-1861,b=z-1560;
    return ((.802*a-.598*b)/84)**2+((.598*a+.802*b)/41)**2<1||
      (x-1779)**2+(z-1664)**2<145||(x-1816)**2+(z-1477)**2<164||
      (x-1768)**2+(z-1395)**2<60||(x-1997)**2+(z-1649.5)**2<34||
      x>2331&&x<2356&&z>1507&&z<1541;
  }
  function scenery(cell,group,signs,height){
    const m=shell('維多利亞公園',group);
    for(const [x,z,k] of cell.parkScenes){
      const f=frame(x,z,-.641),y=height(x,z);
      if(k==='lawn'){
        const p=(i,r)=>{
          const [a,,b]=f.at(Math.cos(i*Math.PI/30)*(80+r),0,Math.sin(i*Math.PI/30)*(38+r));
          return [a,height(a,b)+.14,b];
        };
        for(let i=0;i<60;i++){
          for(const [a,b,c] of [[0,3.13,'#b47c61'],[3.13,3.43,cream],[3.43,4.84,'#c6b596']])
            m.quad(p(i,a),p(i+1,a),p(i+1,b),p(i,b),c);
          if(i%5===0){
            const [u,v,w]=p(i,6);
            const seat=frame(u,w,i*Math.PI/30+.93);
            block(m,seat,0,v-.55,1.82,.74,-.25,.52,'#827364');
            block(m,seat,0,v+.19,1.94,.13,-.33,.66,'#b98b5a');
          }
        }
      }else if(k==='pool'){
        const p=(i,r,h)=>f.at(r*Math.cos(i*Math.PI/16),y+h,r*Math.sin(i*Math.PI/16));
        for(let i=0;i<32;i++){
          m.tri(p(i,9,.47),p(i+1,9,.47),[x,y+.47,z],'#4fa2a4');
          for(const [r,a,b] of [[9.43,-1,.64],[9,.47,.64]])m.quad(p(i,r,a),p(i+1,r,a),p(i+1,r,b),p(i,r,b),'#af9f8f');
          m.quad(p(i,9,.64),p(i+1,9,.64),p(i+1,9.43,.64),p(i,9.43,.64),cream);
          if(i%2===0){
            const jet=j=>p(i,6.4-j*.9,.47+j*(6-j)*.36);
            for(let j=0;j<6;j++)beam(m,jet(j),jet(j+1),.055,'#bde5de');
          }
        }
      }else{
        for(const [w,a,h,c] of [[4,-.8,1.2,'#978373'],[3,.4,.24,cream],[2.5,.64,2.04,'#ad957e'],[2.78,2.68,.27,cream],[1.67,2.95,.84,'#355d52'],[1.22,3.79,1.06,'#42665d'],[.46,4.85,.55,'#3b6057']])
          block(m,f,0,y+a,w,h,-w/2,w,c);
        label(signs,f,0,y+1.71,1.27,1.51,.77,'維多利亞','VICTORIA',ink,gold);
      }
    }
    m.finish();
  }
  return {batch,owns,draw,publicFace,library,shrine,boat,allot,scenery,clearTree};
})();
