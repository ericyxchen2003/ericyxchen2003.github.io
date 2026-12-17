// Sheung Wan. Use the surveyed split levels for the harbour decks and towers,
// but measure door sills on the street side of the sloping lots.
window.HKSheungWan=(()=>{
  'use strict';
  const {shell,cap,faces}=HKCoastModels.geometry;
  const {label,rect}=HKTsimModels.geometry,{block,plane}=HKJordanModels.geometry;
  // The short arcs in the park are sheltered walks, not shop buildings.
  const garden=new Set([14093689,14095727,14098460,14218259,14231619,14231620,14234716,14237541]);
  const additions=new Set([...garden,14230349,14232120,14181560,14330896,14337654]);
  const owns=id=>additions.has(id);
  const kinds=new Set(['market1906','manMo','swOffice','swEstate','swCivic']);
  const handles=(kind,id)=>owns(id)||kinds.has(kind);
  const stone='#e5d3ae',brick='#9c4937',ink='#253f43',gold='#e2b869',jade='#326553',red='#9c3025';
  function grade(f,height,u=0){
    const [x,,z]=f.at(u,0,.5);
    return height(x,z);
  }
  function enclosure(m,b,fs,height,top,tint,roof){
    if(!m)return;
    for(const f of fs){
      const foot=u=>f.at(u,b.base?b.basePD:Math.min(b.basePD,grade(f,height,u)-.45),0);
      m.quad(foot(-f.w/2),foot(f.w/2),f.at(f.w/2,top,0),f.at(-f.w/2,top,0),tint);
    }
    cap(m,b.p.map(([x,z])=>[x,top,z]),roof);
  }
  function arch(m,f,u,y,w,h,trim,door=false){
    const r=w/2,b=y+h-r,steps=door?16:8;
    rect(m,f,u,y,w,h-r,.055,door?'#203133':'#3a5054');
    for(const side of [-1,1])rect(m,f,u+side*(r+trim*.5),y,trim,h-r,.09,stone);
    const p=(i,radius,d)=>f.at(u+Math.cos(i*Math.PI/steps)*radius,b+Math.sin(i*Math.PI/steps)*radius,d);
    for(let i=0;i<steps;i++){
      m.tri(f.at(u,b,.06),p(i,r,.06),p(i+1,r,.06),'#334449');
      m.quad(p(i,r,.09),p(i,r+trim,.09),p(i+1,r+trim,.09),p(i+1,r,.09),i%2?'#d5bf9b':stone);
      if(i%2)m.tri(f.at(u,b,.11),p(i-.08,r,.11),p(i+.08,r,.11),'#b18b67');
    }
    for(const a of [-.52,0,.52])rect(m,f,u+r*a,y,.065,b-y,.10,'#99765c');
    for(const a of [0,.68,1])rect(m,f,u,y+(b-y)*a,w,.085,.115,'#c4b797');
    if(door)block(m,f,u,b+r-.12,.47,trim+.34,.14,.18,stone);
  }
  function market(b,fs,m,s,l,height,far){
    const y=b.basePD,top=b.top-2.15;
    enclosure(m,b,fs,height,top,brick,'#65514a');
    for(const [i,f] of fs.entries()){
      if(!m||f.w<1)continue;
      for(const [h,t,c] of [[0,.86,'#877d70'],[5.2,.24,stone],[7.1,.52,stone],[12.1,.24,stone],[top-y-.65,.52,stone]])
        rect(m,f,0,y+h,f.w,t,.027,c);
      if(f.w<4)continue;
      const end=i===5||i===13,n=end?5:f.w>16?7:f.w>7?2:1;
      const pitch=(f.w-(end?4.14:.8))/n;
      for(let j=0;j<n;j++){
        const u=pitch*(j-(n-1)/2);
        for(let k=0;k<2;k++){
          const door=!k&&end&&j===2,wide=pitch*(door?.95:.68);
          const base=y+(k?8.2:door?.07:1.02),h=k?5.8:door?6:5;
          if(far)rect(m,f,u,base,wide,h,.062,ink);
          else arch(m,f,u,base,wide,h,door?.48:.166,door);
        }
        if(!far){
          rect(m,f,u,y+14.4,pitch*.78,.41,.06,'#723e33');
          for(let a=-1;a<=1;a++)rect(m,f,u+a*pitch*.24,y+14.38,.22,.48,.08,stone);
        }
      }
      if(!far)block(m,f,0,top-.32,f.w,.3,.05,.35,'#efe1bf','#b49a7c');
    }
    for(const i of [5,13,2,8]){
      const f=fs[i],end=i===5||i===13;
      if(m&&end){
        for(const side of [-1,1])for(let j=0;j<13;j++){
          const w=1.62-j*.045;
          rect(m,f,side*(f.w-w)/2,y+j*1.15,w,.4,.135,stone);
        }
        m.tri(f.at(-4.5,top,.06),f.at(4.5,top,.06),f.at(0,b.top,.06),brick);
        for(const side of [-1,1])m.quad(f.at(0,b.top,.15),f.at(side*4.7,top,.15),f.at(side*4.7,top+.28,.15),f.at(0,b.top+.28,.15),stone);
        if(!far)block(m,f,0,y+6.65,8.3,1.58,.19,.24,stone,'#94745c');
      }
      if(!far){
        label(s,f,0,y+7.45,.48,7.96,1.26,'西 港 城','WESTERN MARKET','#76372b',stone);
        l?.litPanel(f.at,0,y+6.52,.41,6,.12,'#ffd097');
        for(let j=-2;j<=2;j++)l?.litPanel(f.at,j*4.14,y+10.1,.078,2.22,3.55,'#ffce90');
      }
    }
    if(!m)return;
    for(const a of [-1,1])for(const c of [-1,1]){
      const u=a*(a<0&&c>0?10.04:11.35),v=c*22.55,x=-2022.6+.965*u-.262*v,z=962.45+.262*u+.965*v;
      const p=(i,h,r)=>[x+r*Math.cos(i*Math.PI/4+.26),h,z+r*Math.sin(i*Math.PI/4+.26)];
      for(let i=0;i<8;i++){
        const strip=(lo,hi,r,col)=>m.quad(p(i,lo,r),p(i+1,lo,r),p(i+1,hi,r),p(i,hi,r),col);
        strip(y-.32,top+1,1.69,brick);
        for(let j=0;j<(far?3:13);j++)strip(y+j*(far?5:1.15),y+j*(far?5:1.15)+.38,1.72,stone);
        strip(top-.37,top+.01,1.91,stone);
        strip(top+.12,top+.82,1.71,ink);
        strip(top+.87,top+1.22,1.96,stone);
        m.tri(p(i,top+1.22,2),p(i+1,top+1.22,2),p(i,top+3.8,0),i%2?'#586c65':'#49645c');
        strip(top+3.6,top+4.47,.085,gold);
      }
    }
  }
  // A concave tiled slope and a separate ridge. The eave corners turn up
  // independently of the slope so that the silhouette survives at street level.
  function tiled(m,f,y,w,depth,rise,far,offset=0){
    const n=far?6:Math.ceil(w/.31);
    for(const side of [-1,1]){
      const pt=(i,t,dy=0)=>f.at(w*(i/n-.5),y+rise*(.56*t+.44*t*t)+.55*Math.pow(2*i/n-1,6)+dy,offset-depth/2+side*(depth/2+.49)*(1-t));
      for(let i=0;i<n;i++){
        for(const [a,b] of [[0,.46],[.46,1]])m.quad(pt(i,a),pt(i+1,a),pt(i+1,b),pt(i,b),i%2?'#3c7568':'#295449');
        m.quad(pt(i,0),pt(i+1,0),pt(i+1,0,-.2),pt(i,0,-.2),'#254336');
        m.quad(pt(i,0,-.2),pt(i+1,0,-.2),pt(i+1,0,-.28),pt(i,0,-.28),gold);
        m.quad(pt(i,1),pt(i+1,1),pt(i+1,1,.34),pt(i,1,.34),'#a6a58a');
        if(!far&&i%2===0)m.tri(pt(i,1,.32),pt(i+1,1,.32),pt(i,1,.61),red);
      }
      for(const i of [0,n])m.tri(pt(i,.01,-.2),pt(i,1),pt(i,1,-rise-.2),'#b8aa90');
    }
  }
  function paving(m,f,height,width,depth,rows){
    const p=(u,k)=>{
      const [x,,z]=f.at(u,0,k*depth/rows);
      return [x,height(x,z)+.067,z];
    };
    for(let j=0;j<rows;j++)for(let i=0;i<6;i++){
      const a=width*(i/6-.5),b=a+width/6;
      m.quad(p(a,j),p(b,j),p(b,j+1),p(a,j+1),i===0||i===5?'#938873':(j+i)%2?'#c1b69d':'#baae99');
    }
  }
  function temple(b,fs,m,s,l,height,far){
    const main=b.id===14253963,office=b.id===14124518,f=fs[office?1:3],y=grade(f,height),h=main?4.95:3.68;
    const w=f.w,door=main?3.78:2.15;
    enclosure(m,b,fs,height,y+h-.22,'#c9bba0','#6d7969');
    if(m){
      tiled(m,f,y+h,w+.06,office?5.4:10,main?2.18:1.22,far);
      if(!office)tiled(m,f,y+h+.14,w,11,main?2.53:1.39,far,-12.2);
      rect(m,f,0,y-.38,w,1.13,.04,'#6e736a');
      rect(m,f,0,y+.21,door+.96,h-.49,.08,'#543327');
      for(const side of [-1,1]){
        rect(m,f,side*door/4,y+.32,door/2-.045,h-1.14,.1,red);
        if(!far){
          for(let j=0;j<4;j++)block(m,f,side*.24,y+1.1+j*.46,.09,.09,.1,.08,gold);
          block(m,f,side*(door/2+.31),y+.1,.42,h-.5,.06,.43,'#882820');
          rect(m,f,side*(door/2+.31),y+.78,.21,h-1.81,.51,'#362e23');
          for(let j=0;j<7;j++)rect(m,f,side*(door/2+.31),y+.88+j*(h-2.1)/7,.109,.135,.53,gold);
          if(main){
            const u=side*4.75;
            rect(m,f,u,y+1.05,2.55,2.26,.09,'#402f29');
            for(let k=-4;k<=4;k++)rect(m,f,u+k*.265,y+1.05,.07,2.26,.12,'#935543');
            for(let k=0;k<5;k++)rect(m,f,u,y+1.19+k*.49,2.55,.055,.14,'#af7050');
            block(m,f,u,y+.82,2.86,.21,.05,.26,'#8a8478');
            block(m,f,side*3,y,.72,.68,.11,.69,'#817f72');
            block(m,f,side*3,y+.68,.49,.44,.17,.52,'#aca899');
          }
        }
      }
      if(!far){
        paving(m,f,height,door+1.56,main?6:4,9);
        for(let k=0;k<3;k++)block(m,f,0,y-.24,door+.94,.36+.105*k,.02,.94-k*.22,k===0?'#8b8477':'#aaa396');
        block(m,f,0,y+h-.73,w,.33,.05,.43,jade);
        block(m,f,0,y+h-.41,w,.15,.05,.56,red);
        for(let i=0;i<w-.4;i+=.54)rect(m,f,i-w/2+.36,y+h-.66,.24,.15,.5,gold);
        tiled(m,f,y+h-.77,door+1.36,1.16,.49,false,1.03);
      }
    }
    if(far)return;
    label(s,f,0,y+h-1.21,.33,door*.88,.78,b.n,'','#232e28','#ffda84');
    for(const side of [-1,1]){
      const u=side*(door/2+.2),v=y+h-1.52;
      if(m){
        rect(m,f,u,v-.72,.046,1.53,1.09,gold);
        for(let i=0;i<8;i++){
          const p=(j,k)=>f.at(u+.36*Math.cos(j*Math.PI/4)*Math.sin(k*Math.PI/4),v+.44*Math.cos(k*Math.PI/4),1.09+.36*Math.sin(j*Math.PI/4)*Math.sin(k*Math.PI/4));
          for(let k=0;k<4;k++)m.quad(p(i,k),p(i+1,k),p(i+1,k+1),p(i,k+1),i%2?'#d23a20':'#b62916');
        }
      }
      l?.litPanel(f.at,u,v,1.46,.21,.4,'#ff8f31');
    }
  }
  function heritage(b,fs,m,s,l,height,far){
    const museum=b.id===14181560,f=fs[museum?1:8],y=grade(f,height),top=b.top-(museum?2.65:0);
    enclosure(m,b,fs,height,top,brick,'#775344');
    if(m){
      if(museum){
        for(const side of [-1,1]){
          const a=side*f.w/2;
          m.quad(f.at(a,top,0),f.at(a,top,-23),f.at(0,b.top,-18),f.at(0,b.top,-5),'#844636');
          const d=side<0?-23:0;
          m.tri(f.at(a,top,d),f.at(-a,top,d),f.at(0,b.top,d-side*5),'#985543');
        }
      }
      for(const wall of fs){
        if(wall.w<2)continue;
        const rows=museum?2:6,rise=(top-b.basePD)/rows,n=Math.max(1,Math.floor(wall.w/3.52)),span=wall.w/n;
        for(let j=0;j<rows;j++){
          const base=b.basePD+j*rise;
          rect(m,wall,0,base,wall.w,.29,.031,stone);
          if(far)rect(m,wall,0,base+1,wall.w*.84,rise-1.7,.04,ink);
          else for(let i=0;i<n;i++){
            const u=(i-(n-1)/2)*span;
            if(wall===f&&Math.abs(u)<3&&base<y+4)continue;
            if(museum||j===rows-1||j===2)arch(m,wall,u,base+.68,Math.min(2.39,span*.66),rise-1.24,.14);
            else{
              rect(m,wall,u,base+.78,1.8,rise-1.22,.06,ink);
              rect(m,wall,u,base+.78,.1,rise-1.22,.087,stone);
              rect(m,wall,u,base+.63,2.08,.15,.09,stone);
            }
          }
        }
        block(m,wall,0,top-.42,wall.w,.42,.02,.28,stone);
      }
      if(!far){
        rect(m,f,0,y-.53,6.18,5.7,.155,'#7d382b');
        const inset={at:(u,h,d)=>f.at(u,h,d+.18)};
        arch(m,inset,0,y,3.58,4.23,.34,true);
        for(const side of [-1,1])block(m,f,side*2.61,y-.26,.45,5.32,.15,.38,stone);
        block(m,f,0,y+5,6.4,.28,.15,.49,stone);
      }
    }
    if(far)return;
    label(s,f,0,y+4.7,.6,4.77,.78,museum?'香港醫學博物館':'必列者士街會所',museum?'MUSEUM OF MEDICAL SCIENCES':'CHINESE YMCA · BRIDGES STREET','#384440');
    l?.litPanel(f.at,0,y+3,.25,3.4,.16,'#ffe2b3');
  }
  // Front indices refer to the exposed survey edges, not a tower centroid.
  const fronts={
    14163559:[29,'上環文娛中心','SHEUNG WAN CIVIC CENTRE'],
    14173111:[28,'帝后華庭',"QUEEN’S TERRACE"],
    14187759:[3,'永安百貨','WING ON'],
    14091648:[4,'無限極廣場','INFINITUS PLAZA'],
    14230171:[7,'荷李活商業中心','HOLLYWOOD CENTRE'],
    14256770:[2,'荷李活道一尚酒店','DASH LIVING ON HOLLYWOOD'],
    14230349:[10,'中遠大廈','COSCO TOWER'],
    14232120:[6,'新紀元廣場','GRAND MILLENNIUM PLAZA'],
    14337654:[6,'東華醫院','TUNG WAH HOSPITAL']
  };
  function lobby(m,f,s,l,y,cn,en,trim,hue){
    const w=Math.min(f.w*.88,cn==='永安百貨'?34:15),n=Math.max(3,Math.round(w/1.86));
    if(m){
      rect(m,f,0,y-.42,w+.38,6.68,.28,trim);
      rect(m,f,0,y,w,4.05,.32,'#22393c');
      for(let j=0;j<n;j++){
        const u=(j-(n-1)/2)*w/n;
        rect(m,f,u,y+.19,w/n-.13,3.6,.354,j%2?'#435c60':'#375157');
        rect(m,f,u,y+2.52,w/n-.12,.1,.37,trim);
        rect(m,f,u,y+1.05,.061,.7,.39,stone);
      }
      for(const side of [-1,1])block(m,f,side*(w/2-.2),y-.4,.48,5.39,.3,.27,trim);
      block(m,f,0,y+4.11,w+.25,.34,.31,.72,hue);
      block(m,f,0,y+4.47,w,1.53,.31,.21,hue);
      rect(m,f,0,y+4.14,w,.057,1.05,gold);
    }
    label(s,f,0,y+5.23,.56,Math.min(w-.24,11.6),1.34,cn,en,hue);
    l?.litPanel(f.at,0,y+4.03,.76,w*.92,.1,'#fff1c3');
    l?.litPanel(f.at,0,y+3.16,.382,w*.84,.88,'#d8e4de');
  }
  function streetBlock(b,kind,fs,m,s,l,height,far){
    const id=b.id,y=b.basePD,top=b.top,h=top-y;
    const civic=kind==='swCivic',estate=kind==='swEstate',hospital=id===14337654,hotel=id===14256770;
    const wing=id===14187759,cosco=id===14160684||id===14230349,plaza=id===14160927||id===14232120;
    const tint=civic?'#bb7457':estate?'#dbcbb7':hospital?'#d5decd':cosco?'#8daaa1':plaza?'#aec2bf':hotel?'#756560':wing?'#d8d7c8':'#aaa99e';
    const glass=civic?'#38484a':estate?'#697b80':hospital?'#527877':cosco?'#336168':plaza?'#486e83':id===14091648?'#407776':hotel?'#384c55':'#405661';
    const accent=civic?'#763933':hospital?'#226858':wing?'#8e2c32':hotel?'#59473b':ink;
    enclosure(m,b,fs,height,top,tint,'#8c928d');
    for(const [i,f] of fs.entries()){
      if(f.w<1.05)continue;
      const lo=y+(b.base ? .45 : 1.1),n=Math.max(1,Math.round((h-1)/(civic?4.7:estate?3.15:3.86))),pitch=(top-lo-.5)/n;
      const inset=estate?.17:.08;
      if(m){
        if(far||f.w<1.85){
          rect(m,f,0,lo,f.w*(estate?.65:.91),h-1.92,.035,glass);
        }else{
          for(let j=0;j<n;j++){
            const base=lo+j*pitch;
            rect(m,f,0,base,f.w-2*inset,pitch*(civic?.54:estate?.61:wing?.72:.91),.047,glass);
            if(civic||hospital)rect(m,f,0,base-.18,f.w,.17,.065,hospital?'#30877c':'#f1b893');
            if(j%5===i%5&&f.w>4)l?.litPanel(f.at,0,base+pitch*.29,.065,f.w*.56,pitch*.39,'#ffe8bb');
          }
          const count=Math.max(1,Math.round(f.w/(estate?2.32:wing?1.7:3.35)));
          for(let j=1;j<count;j++)rect(m,f,(j/count-.5)*f.w,lo,estate?.39:wing?.25:.108,top-lo,.089,estate?'#bf9283':wing?'#ebe4d9':civic?'#dba57e':tint);
          if(estate||hotel)rect(m,f,f.w*.32,lo,f.w*.14,h-1.7,.11,hotel?'#b19071':'#e2c9a8');
          if(cosco||plaza)for(let j=7;j<n;j+=8)rect(m,f,0,lo+j*pitch,f.w,.85,.116,'#95b6b9');
        }
        if(f.w>2.4){
          rect(m,f,0,top-.95,f.w,.89,.136,estate?'#b27e71':civic?'#874934':tint);
          if(!far&&(f.w>9||estate))block(m,f,0,top-.26,f.w,.3,.02,.24,tint);
        }
      }else if(!far&&f.w>4){
        for(let j=i%5;j<n;j+=5)l?.litPanel(f.at,0,lo+(j+.29)*pitch,.065,f.w*.56,pitch*.39,'#ffe8bb');
      }
    }
    const data=fronts[id];
    if(far||!data||b.base)return;
    const f=fs[data[0]];
    lobby(m,f,s,l,grade(f,height),data[1],data[2],tint,accent);
    if(id===14163559){
      for(const [j,cn,en] of [[45,'上環街市','SHEUNG WAN MARKET'],[14,'上環熟食中心','COOKED FOOD CENTRE']])
        lobby(m,fs[j],s,l,grade(fs[j],height),cn,en,tint,'#285955');
      if(m)for(const j of [29,45,14]){
        const wall=fs[j];
        for(let k=-7;k<=7;k++)block(m,wall,k*1.36,top-3,.19,2.7,.1,.31,'#d19370');
      }
    }
  }
  function harbour(b,fs,m,s,l,far){
    const y=b.basePD,h=b.top-y;
    if(b.top>100){
      if(!m)return;
      for(const f of fs)if(f.w>3){
        for(const side of [-1,1])rect(m,f,side*(f.w/2-.52),y,.89,h,.17,'#b44b3b');
        rect(m,f,0,b.top-2.1,f.w,2,.19,'#a54238');
        if(!far)for(let u=-f.w/2+2;u<f.w/2-1;u+=2.23)rect(m,f,u,y,.108,h-.13,.122,'#233b46');
      }
    }else if(b.id===14263577&&b.base&&h>8){
      const f=fs[1];
      if(m){
        for(const v of [y+.24,b.top-1.4])rect(m,f,0,v,f.w,.72,.19,'#aa4b42');
        if(!far)for(let j=0;j<30;j++)rect(m,f,(j-14.5)*f.w/30,y+.98,.5,h-2.4,.14,'#d4c5b3');
      }
      if(!far){
        label(s,f,0,y+3.4,.24,19,2.23,'信 德 中 心','SHUN TAK CENTRE','#93382a');
        for(const side of [-1,1]){
          const u=side*f.w*.29;
          label(s,f,u,y+2.8,.24,15,1.76,'港澳碼頭','MACAU FERRY TERMINAL','#225065');
          l?.litPanel(f.at,u,y+1.66,.23,14,.17,'#efe1af');
        }
      }
    }else if(b.id===14232051){
      const f=fs[0];
      if(m){
        block(m,f,0,b.top-.61,f.w,.57,.04,1.03,'#dfddd1');
        for(let i=0;i<16;i++){
          const u=(i-7.5)*f.w/16;
          rect(m,f,u,y+.62,f.w/16-.36,h-1.57,.08,'#346374');
          if(!far)block(m,f,u+f.w/32,y,.45,h-.51,.09,.55,'#c4d4cd');
        }
      }
      if(!far)label(s,f,0,b.top-2.07,.77,24,2.11,'港 澳 碼 頭','HONG KONG • MACAU FERRY TERMINAL','#204d63');
    }
  }
  function draw(b,kind,g,s,l,height,far){
    const m=g&&shell(b.n||b.en||'新紀元廣場',g),fs=faces(b.p);
    if(garden.has(b.id))gardenWalk(b,fs,m,l,height,far);
    else if(kind==='market1906')market(b,fs,m,s,l,height,far);
    else if(kind==='manMo')temple(b,fs,m,s,l,height,far);
    else if(b.id===14181560||b.id===14330896)heritage(b,fs,m,s,l,height,far);
    else streetBlock(b,kind,fs,m,s,l,height,far);
    m?.finish();
  }
  function gardenWalk(b,fs,m,l,height,far){
    const y=b.basePD+3.25;
    if(m)cap(m,b.p.map(([x,z])=>[x,y,z]),jade);
    for(const f of fs){
      if(m){
        const n=Math.ceil(f.w/3.4);
        for(let i=0;i<n;i++){
          const u=f.w*(i/n-.5),h=grade(f,height,u)-.2;
          block(m,f,u,h,.21,y-h,-.1,.2,red);
          rect(m,f,u+f.w/(2*n),h+.52,f.w/n,.19,.01,'#89704f');
        }
        block(m,f,0,y-.38,f.w,.38,-.02,.15,jade);
        rect(m,f,0,y-.36,f.w,.052,.16,gold);
      }
      if(!far&&f.w>2)l?.litPanel(f.at,0,y-.42,.03,f.w*.72,.066,'#ffdda2');
    }
  }
  function park(g,s,height){
    const m=shell('荷李活道公園',g),f=plane(-2304,1118,-.6,.8,17),y=grade(f,height);
    for(const side of [-1,1]){
      block(m,f,side*6,y-2,5,4.2,-.32,.42,'#e8e3d3');
      block(m,f,side*6,y+2.14,5.2,.19,-.47,.79,'#445e54');
      for(let i=0;i<7;i++)rect(m,f,side*(4.3+i*.55),y+.84,.28,.86,.14,jade);
      for(const u of [2,3.47]){
        block(m,f,side*u,y-1,.33,u===2?5.94:4.85,-.43,.53,red);
        block(m,f,side*u,y-.86,.55,1.44,-.56,.79,'#908982');
      }
      const [x,,z]=f.at(side*2.8,y,0),wing=plane(x,z,-.6,.8,1.9);
      tiled(m,wing,y+3.28,2.37,.86,.55,false,.32);
    }
    block(m,f,0,y+3.09,4.44,1.39,-.67,.82,red);
    label(s,f,0,y+3.76,.2,3.65,.93,'荷李活道公園','HOLLYWOOD ROAD PARK',jade,stone);
    tiled(m,f,y+4.5,5.26,1.19,.86,false,.43);
    paving(m,f,height,3.98,5.1,10);
    // Follow the hillside from the paifang to the hexagonal pavilion.
    const path=(j,k)=>{
      const x=-2304+10*j/16+k*1.52,z=1118-20*j/16+k*.76;
      return [x,height(x,z)+.08,z];
    };
    for(let j=0;j<16;j++)m.quad(path(j,-1),path(j,1),path(j+1,1),path(j+1,-1),j%2?'#c4bca7':'#bcb5a2');
    const pond=plane(-2300,1091,0,1,12);
    for(let i=0;i<24;i++){
      const p=(j,r,dy=0)=>pond.at(6*r*Math.cos(j*Math.PI/12),14.76+dy,4*r*Math.sin(j*Math.PI/12));
      m.tri(p(0,0),p(i,1),p(i+1,1),'#528584');
      m.quad(p(i,1,.05),p(i+1,1,.05),p(i+1,1.09,.05),p(i,1.09,.05),'#b6b6a1');
      m.quad(p(i,1.09,.05),p(i+1,1.09,.05),p(i+1,1.09,-2),p(i,1.09,-2),'#817f73');
    }
    const pt=(i,r,h)=>[-2294+r*Math.cos(i*Math.PI/3),h,1098+r*Math.sin(i*Math.PI/3)];
    for(let i=0;i<6;i++){
      const [x,,z]=pt(i,3,0);
      block(m,plane(x,z,0,1,.3),0,height(x,z)-.42,.29,18.84-height(x,z),-.15,.3,red);
      m.tri(pt(i,3.5,15.16),pt(i+1,3.5,15.16),pt(i,0,15.16),stone);
      m.quad(pt(i,3.5,15.16),pt(i+1,3.5,15.16),pt(i+1,3.5,13.9),pt(i,3.5,13.9),'#aaa693');
      for(const [a,r,b,t] of [[i,4,i+.5,3.46],[i+.5,3.46,i+1,4]]){
        const h=r===4?18.83:18.2,h2=t===4?18.83:18.2;
        m.quad(pt(a,r,h),pt(b,t,h2),pt(b,t,h2-.18),pt(a,r,h-.18),gold);
      }
      m.quad(pt(i,4,18.83),pt(i+.5,3.46,18.2),pt(i+.5,1.28,19.1),pt(i,1.47,19.1),jade);
      m.quad(pt(i+.5,3.46,18.2),pt(i+1,4,18.83),pt(i+1,1.47,19.1),pt(i+.5,1.28,19.1),'#39735e');
      m.tri(pt(i,1.47,19.1),pt(i+1,1.47,19.1),pt(i,0,20.52),jade);
    }
    m.finish();
  }
  // Four reusable shop windows. Inventory is drawn once, never per item per tile.
  let atlas;
  const art=new Map();
  const stock={
    antiques:['古玩','fish','#31544c',['文華古玩','MAN WAH ANTIQUES'],['雅集瓷器','PORCELAIN GALLERY']],
    seafood:['海味','sport','#9a3c2c',['永樂海味','WING LOK SEAFOOD'],['合發乾貨','HOP FAT DRIED GOODS']],
    herbs:['參茸','sport','#75452c',['文咸參茸','BONHAM GINSENG'],['德和南北行','TAK WO TRADING']],
    exchange:['找換','electronics','#275475',['利安找換','MONEY EXCHANGE'],['環球匯兌','FOREX']]
  };
  function paint(c,W,H,k){
    c.save();c.scale(W/300,H/200);
    const bar=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h);};
    const oval=(x,y,r,a,t)=>{c.fillStyle=t;c.beginPath();c.ellipse(x,y,r,a,0,0,2*Math.PI);c.fill();};
    bar(0,0,300,200,k==='exchange'?'#163452':'#442a22');
    if(k==='exchange'){
      c.font='bold 16px monospace';
      ['HKD   BUY   SELL','USD  7.75   7.82','JPY  5.10   5.25','EUR  8.39   8.67','GBP  9.89  10.20','RMB  1.04   1.10'].forEach((r,i)=>{
        c.fillStyle=i?'#ffc750':'#ffffff';c.fillText(r,64,26+i*26);
      });
      bar(0,173,300,8,gold);
    }else for(let j=0;j<3;j++){
      const y=j*65+62;
      bar(0,y,300,4,'#be8e57');bar(0,y-57,300,2,'#ecce98');
      for(let i=0;i<6;i++){
        const x=25+i*50;
        if(k==='antiques'){
          const col=(i+j)%3?'#e9e3ca':'#8cc2ac';
          bar(x-7,y-45,14,21,col);bar(x-10,y-47,20,4,col);
          oval(x,y-18,14+j,18,col);bar(x-8,y-3,16,3,col);
          for(let a=-1;a<=1;a++)oval(x+a*8,y-16,3,5,'#345589');
          bar(x-12,y-29,24,2,'#416895');
        }else if(k==='herbs'){
          if(j===0)for(let a=-1;a<=1;a++)for(let b=0;b<3;b++){
            bar(x+a*16-7,y-54+b*18,14,16,'#885234');bar(x+a*16-3,y-49+b*18,6,3,gold);
          }else{
            bar(x-17,y-41,34,39,'#947756');bar(x-15,y-43,30,5,'#c13422');
            for(let b=0;b<32;b++)oval(x-13+(b*13)%27,y-6-(b*7)%27,2,3,(i+j)%2?'#e2b573':'#7b4931');
            bar(x-6,y-32,12,22,'#f1dfb4');bar(x-2,y-28,4,12,red);bar(x-15,y-37,2,31,'#e4d2af');
          }
        }else if(j===0){
          bar(x,y-64,1,15,stone);
          for(const a of [-1,1]){
            oval(x+a*8,y-27,7,21,'#d4b079');bar(x+a*8-2,y-47,4,42,'#f6d498');
          }
        }else{
          bar(x-22,y-22,44,22,'#bf8258');oval(x,y-22,22,6,'#ecd499');
          for(let b=0;b<44;b++)oval(x-17+(b*17)%36,y-20-(b*9)%18-Math.sin(b)*6,3,4,['#e6a454','#8b5034','#dab577'][(i+j)%3]);
          bar(x-8,y-17,16,12,stone);bar(x-5,y-13,10,3,red);
        }
      }
    }
    c.restore();
  }
  function trade(k,x,z,seed){
    if(x< -2360||x> -1610||z<880||z>1400||!stock[k])return;
    if(!art.has(k)){
      atlas??=HKDetails.atlas(.75);
      art.set(k,atlas.add((c,w,h)=>paint(c,w,h,k)));
    }
    const [letters,style,tint,a,b]=stock[k];
    return {letters,style,tint,brand:seed%3?a:b,art:art.get(k)};
  }
  return {owns,handles,draw,harbour,park,trade};
})();
