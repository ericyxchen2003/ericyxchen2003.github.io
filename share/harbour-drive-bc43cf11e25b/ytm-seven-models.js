// Survey contours stay authoritative for both near and distant silhouettes.
// One shared opaque mesh and one night stream per active neighbourhood tile.
window.HKYTMModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {plane,block,glass}=HKJordanModels.geometry;
  const ivory='#e5e2d4',metal='#a0aeac',dark='#243b40',gold='#c59a5e',light='#ffdea0';
  const styles={
    terminal:[240894,208155,211837],
    arch:[203837,203838,203839,203840,235737],
    shore:[203847,203848,203849],cullinan:[203418,203422],
    sorrento:[270182,80524,203419,203420,203421],
    waterfront:[203423,203424,203430,203431,203835,203836],
    villa:[237866,237867,237872,238074,238281,238283],
    parc:[237865,237868,237870,238284,238286,238288,238290,238475],
    horizon:[256652,256653,259163,31220],
    south:[117950,118106,147197,161509,163020,163233,80680],
    stars:[77770,77641,92583,76909],
    pier:[45664,162972],gate:[188414,280753,280754,280755],
    harbour:[118054,118294],art:[168340,310911,310916],
    campus:[302307,70518,90125],base:[232156,265642,232856,237026,269320,264323]
  };
  const type=new Map(Object.entries(styles).flatMap(([key,ids])=>ids.map(id=>[id,key])));
  const owns=id=>type.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.p?.length>=3&&(b.top>b.basePD||b.id===240894);
  const finish={
    arch:['#b4855b','#466876','#dfb880'],shore:['#a1b9b7','#427182','#dbe0d0'],
    cullinan:['#7496aa','#3b5e79','#aac3cc'],sorrento:['#a0b4a3','#46656c','#cbd6c8'],
    waterfront:['#ddcdb4','#5f7978','#b89c80'],villa:['#c1977e','#526c70','#e0c9ac'],
    parc:['#cebda7','#466871','#ebe0c8'],horizon:['#ddd0b7','#5d7f87','#b18e68'],
    stars:['#d6c7b6','#466578','#b19477'],south:['#d2bca1','#516b70','#e3dbc7']
  };
  // Short returns are mostly the reveal between two stacks of bay windows.
  function tower(m,l,f,y,t,k,id,far){
    const [wall,pane,trim]=finish[k],w=f.w,h=t-y;
    const crown=k==='arch'?7:k==='cullinan'?5:2.7;
    rect(m,f,0,y,w,h,0,wall);
    if(w<1.25)return;
    const a=h-crown,bays=Math.max(1,Math.round(w/3)),floors=Math.max(1,Math.round(a/3.19));
    const vertical=k==='arch'||k==='cullinan';
    rect(m,f,0,y+.12,w-.16,a-.12,.029,pane,glass(bays,floors,id));
    rect(m,f,0,t-crown+.25,w,crown*.51,.06,trim);
    if(w>4){
      for(let i=0;i<=bays;i++)rect(m,f,(i/bays-.5)*(w-.29),y,.15,a,.061,trim);
      for(let i=1;i<floors;i+=far?5:vertical?2:1)
        rect(m,f,0,y+i*a/floors-.13,w,far?.53:vertical?.22:.49,.075,wall);
      if(vertical||k==='villa'||k==='parc'){
        const span=Math.min(w*.22,1.41);
        for(const dir of [-1,1])block(m,f,dir*(w-span)*.49,y,span,h,0,far?.18:.39,wall,trim);
      }
    }
    if(far||w<5.5)return;
    if(vertical){
      for(let u=-w*.41;u<w*.44;u+=1.37)block(m,f,u,t-crown,.18,crown+.37,.02,.38,trim,wall);
      rect(l,f,0,t-.64,w,.19,.44,'#ffd796');
      for(let v=y+25;v<t-crown-1;v+=26)block(m,f,0,v,w,.68,.03,.42,trim,wall);
    }else{
      for(let i=1;i<floors;i++){
        const q=y+i*a/floors;
        ledge(m,f,0,q+.36,w,.36,ivory);
        if(w>7.3){
          const u=w*.24;
          rect(m,f,u,q+.38,w*.28,.75,.37,'#86a2a0');
          rect(m,f,u,q+1.13,w*.28,.08,.38,ivory);
        }
      }
    }
  }
  function lobby(m,l,s,f,y,cn,en,ink,d=.81){
    const w=Math.min(f.w-.3,19);
    block(m,f,0,y-.43,w,5.3,.08,.26,dark);
    for(let i=-3;i<=3;i++){
      const u=i*w/7;
      rect(m,f,u,y+.09,w/7-.12,3.24,.37,Math.abs(i)<2?'#31505a':'#629296',glass(1,1,6+i));
      rect(m,f,u,y+2.7,w/7-.1,.07,.41,metal);
      if(Math.abs(i)<2)rect(m,f,u,y+.76,.095,1.56,.44,ivory);
      rect(l,f,u,y+2.83,w/7-.19,.26,.42,light);
    }
    block(m,f,0,y+3.3,w,.24,.14,d,metal,ivory);
    label(s,f,0,y+4.25,.49,w*.89,1.36,cn,en,ink);
    rect(l,f,0,y+3.29,w-.16,.055,d+.17,light);
    for(const dir of [-1,1])block(m,f,dir*(w*.5-.19),y-.49,.38,5.6,0,.56,ivory,metal);
  }
  const entries={
    232156:[16,'帝 庭 園','KING’S PARK VILLA'],265642:[52,'君 頤 峰','PARC PALAIS'],
    232856:[152,'海 灣 軒','HARBOURFRONT HORIZON'],237026:[11,'海 韻 軒','HARBOURVIEW HORIZON'],
    269320:[2,'環 球 貿 易 廣 場','INTERNATIONAL COMMERCE CENTRE'],264323:[0,'海 運 大 廈','OCEAN TERMINAL'],
    302307:[0,'輸血服務中心','BLOOD TRANSFUSION SERVICE'],90125:[13,'京士柏運動場','KING’S PARK SPORTS GROUND'],
    188414:[3,'中國人壽中心','CHINA LIFE CENTER'],280753:[3,'都大中心','MU TOWER']
  };
  function podium(m,l,s,f,j,id,y,t,far){
    const w=f.w,h=t-y,campus=id===302307,point=id===264323,icc=id===269320;
    const tint=campus?'#e2d9c7':point?'#d6d2ca':icc?'#809eac':'#bea98b';
    rect(m,f,0,y-1,w,h+1,0,tint);
    if(w<2||h<1)return;
    const floors=Math.max(1,Math.round(h/(point?5.5:3.7))),step=h/floors;
    if(far){
      rect(m,f,0,y+.46,w*.95,h-.89,.05,'#526b72',glass(Math.ceil(w/3),floors,id));
      return;
    }
    for(let k=0;k<floors;k++){
      const q=y+k*step;
      rect(m,f,0,q+.45,w-.14,step*.69,.025,point?'#375364':'#587780',glass(Math.round(w/2.4),1,k));
      if(w>5)block(m,f,0,q+step-.39,w,.35,0,point?.61:.26,tint,ivory);
    }
    for(let a=1.6;a<w;a+=point?2.45:4.9)block(m,f,a-w/2,y,.19,h,0,.26,icc?metal:ivory);
    const e=entries[id];
    if(e&&e[0]===j&&w>8){
      lobby(m,l,s,f,y,e[1],e[2],campus?'#9c3a33':dark);
      if(point){
        for(const dir of [-1,1])block(m,f,dir*10,y,1.32,h,0,.75,'#eae3d4','#ac9c8b');
        // Radial sunburst across the mullions of the Canton Road entrance.
        for(let i=0;i<24;i++){
          const p=(v,r)=>f.at(Math.cos(v*Math.PI/24)*r,y+6.8+Math.sin(v*Math.PI/24)*r,.81);
          for(const r of [6.1,8.8])m.quad(p(i,r),p(i+1,r),p(i+1,r+.21),p(i,r+.21),ivory);
          m.quad(p(i,1.8),p(i,8.8),p(i+.12,8.8),p(i+.12,1.8),gold);
        }
        block(m,f,0,y+5,w*.77,.48,.12,1.31,'#ae966a');
        rect(l,f,0,y+5.12,w*.76,.13,1.46,light);
      }
    }
    if(campus&&w>16){
      const x=w*.21;
      block(m,f,x,t-6,12,4,.22,.32,ivory);
      rect(m,f,x-4.1,t-5.5,1,3,.57,'#b32425');rect(m,f,x-4.1,t-4.5,3,1,.58,'#b32425');
      label(s,f,x+1.62,t-4,.57,8,2.13,'香港紅十字會','HONG KONG RED CROSS',ivory,'#a73733');
    }
  }
  function art(m,l,s,f,j,id,y,t,far){
    const w=f.w,h=t-y,small=id===168340,base=id===310916;
    // The pavilion's upper gallery stands over a recessed, reflective lobby.
    const v=small?y+3.86:y;
    rect(m,f,0,y-.6,w,h+.6,0,base?'#495351':'#263539');
    if(w<2)return;
    if(small||base){
      const a=small?v:t;
      rect(m,f,0,y,w,a-y,.02,'#446868',glass(Math.ceil(w/2),1,j));
      for(let u=1;u<w;u+=2)rect(m,f,u-w/2,y,.09,a-y,.08,'#abbbae');
      if(!far&&((small&&j===5)||(base&&j===15)))lobby(m,l,s,f,y,small?'藝術展亭':'自由空間',small?'ART PAVILION':'FREESPACE',dark);
      if(base)return;
    }
    if(small){
      block(m,f,0,v,w,t-v,0,.56,'#a4b8af',ivory);
      if(f.nz>.3){
        rect(m,f,0,v+.42,w-.9,t-v-.88,.59,'#345866',glass(7,1,5));
        for(let i=-3;i<=3;i++)rect(m,f,i*w/8,v+.42,.07,t-v-.88,.62,metal);
      }else if(!far){
        for(let i=.25;i<w;i+=.34)rect(m,f,i-w/2,v,.09,t-v,.6,'#627773');
      }
      if(!far)rect(l,f,0,v,w,.055,.6,'#fff3da');
    }else{
      const n=Math.ceil(w/(far?3:.84)),pitch=w/n;
      for(let i=0;i<n;i++){
        const x=(i+.5)*pitch-w/2;
        const k=(i*7+j)%11;
        rect(m,f,x,v,pitch-.02,h,.05,k<4?'#364243':k<8?'#495150':'#555c59');
        if(!far)block(m,f,x,v,.12,h,.06,.11+k*.016,'#747b73','#293432');
      }
      if(j===6||j===5){
        rect(m,f,0,v+.3,w-.18,3.44,.4,'#1d3339',glass(15,1));
        if(!far){
          label(s,f,0,v+7.66,.42,Math.min(w*.76,21),3.5,'自 由 空 間','F R E E S P A C E','#202c30','#fcf8da');
          for(let u=-w/2+1;u<w/2;u+=2.6)rect(l,f,u,v+.55,1.56,2,.43,'#b88152');
        }
      }
    }
  }
  function quay(m,l,s,f,j,id,y,t,k,far){
    const w=f.w,h=t-y,pier=k==='pier',base=h<18;
    rect(m,f,0,y-1,w,h+1,0,pier?'#37645f':'#476572');
    if(w<1)return;
    if(pier){
      rect(m,f,0,y+.58,w,h-2,.06,dark);
      block(m,f,0,t-1.6,w,1.07,0,.48,ivory,metal);
      rect(m,f,0,t-.82,w,.25,.52,'#1c6863');
      if(!far){
        for(let x=.36;x<w;x+=3.84)block(m,f,x-w/2,y-.36,.42,h-.2,0,.29,ivory);
        for(let x=.58;x<w;x+=6.81)rect(l,f,x-w/2,t-1.8,1.04,.15,.32,light);
        if(w>18){
          block(m,f,0,y+.37,w,.35,0,.52,'#263939');
          for(let x=1;x<w;x+=5.7)block(m,f,x-w/2,y-3.9,.59,5.1,.17,.51,'#373f41');
          if(Math.abs(f.nz)>.66)label(s,f,0,t-1.93,.55,Math.min(16,w-.2),1.66,id===45664?'紅磡北碼頭':'紅 磡 碼 頭',id===45664?'HUNG HOM NORTH':'HUNG HOM FERRY PIER','#206158');
        }
      }
      return;
    }
    const col=k==='harbour'?'#617d8a':base?'#437477':'#366775';
    const n=Math.max(1,Math.round(w/1.84)),floors=Math.max(1,Math.round(h/4));
    rect(m,f,0,y,w,h,.04,col,glass(n,floors,id));
    for(let i=0;i<floors;i++){
      const q=y+h/floors*i;
      rect(m,f,0,q,w,base?1.29:.71,.09,base?'#d4c6a9':'#88a6a4');
      if(!far)ledge(m,f,0,q+.72,w,.54,metal);
    }
    if(far)return;
    for(let i=0;i<n;i++){
      const u=w*((i+.5)/n-.5);
      rect(m,f,u,y,.11,h,.14,metal);
      if(!base&&i%4===1)block(m,f,u,y,.27,h,.11,.57,ivory,metal);
    }
    if(w>6){
      block(m,f,0,t-1.27,w,1.2,0,.65,ivory,metal);
      rect(l,f,0,t-1.17,w,.11,.67,light);
      if(base)for(let i=0;i<n;i+=3)rect(m,f,w*((i+1)/n-.5),t-.53,Math.min(2,w/2),.94,.11,'#668854');
    }
    const e=entries[id];
    if(e&&j===e[0])lobby(m,l,s,f,y,e[1],e[2],dark);
    if(e&&j===9)label(s,f,0,t-4.4,.81,19,3.12,e[1],e[2],dark);
  }
  // Short side, long side and survey orientation of the three sports pitches
  // and the lower hockey ground. Keep the terrace edges inside their fences.
  const courts=[
    [760,-1432,.229,.973,65,88,35.1],
    [823,-1510,.521,.854,54,94,35.8],
    [863,-1405,.28,.96,62,100,35.1],
    [758.5,-1222.7,.238,.971,52,91,15.1]
  ];
  function clearTree(x,z){
    return courts.some(([cx,cz,nx,nz,w,h])=>Math.abs((x-cx)*nz-(z-cz)*nx)<w/2+1.3&&Math.abs((x-cx)*nx+(z-cz)*nz)<h/2+1.3);
  }
  function sports(m,l,floor,hockey,far){
    const [x,z,nx,nz,w,h,y]=floor,f=plane(x,z,nx,nz,w);
    const a=w/2-1.85,b=h/2-2.4,c=hockey?'#27829a':'#42805a';
    const line=(u,d,width,depth,tint=ivory,v=.046)=>ledge(m,f,u,y+v,width,d+depth/2,tint,d-depth/2);
    line(0,0,w,h,c,0);
    for(let j=0;j<10;j+=2)line(0,(j-4.5)*h/10,w-.09,h/10,hockey?'#3189a2':'#4c8960',.016);
    for(let i=0;i<4;i++){
      const u=i<2?-w/2:w/2,v=(i===0||i===3)?-h/2:h/2;
      const r=i%2?-u:u,t=i%2?v:-v;
      m.quad(f.at(u,y,v),f.at(r,y,t),f.at(r,y-16,t),f.at(u,y-16,v),'#948f7c');
      if(!far)for(let q=0;q<4;q++){
        const p=y-q*1.28;
        m.quad(f.at(u*1.001,p,v*1.001),f.at(r*1.001,p,t*1.001),f.at(r*1.001,p-.17,t*1.001),f.at(u*1.001,p-.17,v*1.001),'#717969');
      }
    }
    line(0,0,a*2,.17);
    for(const dir of [-1,1]){
      line(dir*a,0,.18,b*2);line(0,dir*b,a*2,.17);
      line(0,dir*(b-19),a*2,.15);
      for(const side of [-1,1]){
        const u=(hockey?1.83:2.82)*side;
        block(m,f,u,y,.16,hockey?2.17:8,dir*b,.17,ivory);
        if(!far){
          const q=side*(a+1.3);
          block(m,f,q,y,.25,14,dir*b,.25,metal);
          block(m,f,q,y+13.2,2.9,.84,dir*b,.4,dark);
          for(let i=-2;i<=2;i++)rect(l,f,q+i*.52,y+13.32,.4,.51,dir*b+.42,light);
        }
      }
      block(m,f,0,y+(hockey?2.05:3),hockey?3.82:5.8,.17,dir*b,.17,ivory);
      if(far)continue;
      if(hockey){
        const p=(j,r)=>f.at(Math.cos(j*Math.PI/32)*r,y+.055,dir*(b-r*Math.sin(j*Math.PI/32)));
        for(let j=0;j<32;j++)m.quad(p(j,14.6),p(j,14.78),p(j+1,14.78),p(j+1,14.6),ivory);
      }else for(let u=-a+1;u<a;u+=3)line(u,dir*10,1.6,.16);
      for(let i=0;i<=20;i++)block(m,f,dir*(a+1),y,.1,2.1,b*(i/10-1),.1,metal);
      block(m,f,dir*(a+1),y+2,.1,.12,-b,2*b,metal);
    }
  }
  // Star Ferry forecourt. Keep the covered walkway open all the way
  // through. The four parallel bays stop before the Salisbury Road kerb.
  function terminal(m,l,s,b,height,far){
    const green='#387265',tile='#83a99a',top=Math.max(...b.p.map(([x,z])=>height(x,z)))+Math.max(.26,b.h);
    roof(m,b,top,tile);
    roof(m,b,top-.21,ivory);
    for(const f of faces(b.p)){
      rect(m,f,0,top-.24,f.w,.24,0,ivory);
      rect(m,f,0,top-.08,f.w,.09,.014,green);
      if(f.w<6||far)continue;
      const n=Math.ceil(f.w/6);
      for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*f.w;
        block(m,f,u,top-b.h-.8,.22,b.h+.56,-.45,.22,green);
        rect(m,f,u,top-b.h-.8,.22,b.h+.56,-.45,green);
        ledge(l,f,u,top-.23,1.82,-.52,light,-.67);
      }
    }
    if(b.id!==240894)return;
    for(const [x,z] of [[-125,201],[-118,208],[-111,216],[-105,223]]){
      const f=plane(x+10.98,z-14.22,.79,.61,28),y=height(x,z)+.12;
      function solid(u,v,w,h,d,t,c){
        block(m,f,u,y+v,w,h,d-t/2,t,c);
        rect(m,f,u,y+v,w,h,d-t/2,c);
      }
      solid(0,-.5,28,.5,0,2.38,'#b4b3a3');
      solid(0,2.81,28,.16,0,2.95,ivory);
      for(const k of [-1,1]){
        const e=k*1.5;
        m.quad(f.at(-14,y+2.98,e),f.at(14,y+2.98,e),f.at(14,y+3.35,0),f.at(-14,y+3.35,0),green);
        rect(m,f,0,y+2.83,28,.16,e,green);
        if(far)continue;
        for(const u of [-14,14])m.tri(f.at(u,y+2.97,e),f.at(u,y+3.35,0),f.at(u,y+2.97,0),tile);
        for(let u=-13;u<=13;u+=4.33){
          solid(u,0,.17,2.81,k*.79,.17,green);
          solid(u,2.59,.36,.22,k*.79,.38,ivory);
          ledge(l,f,u,y+2.8,1.8,e*.71,light,e*.59);
        }
        for(const u of [-10,-3,4]){
          solid(u,.45,4,.12,k*.45,.43,'#aa815e');
          for(const a of [-1.55,1.55])solid(u+a,0,.14,.45,k*.45,.32,metal);
        }
      }
      if(far)continue;
      solid(12,0,.105,3.9,.24,.105,'#a04636');
      solid(12,3.36,1.1,.64,.24,.14,'#b64132');
      label(s,f,12,y+3.69,.318,1.06,.58,'巴士','BUS','#b64132');
      solid(0,2.18,6.4,.69,1.4,.1,green);
      label(s,f,0,y+2.53,1.46,6.3,.67,'尖沙咀碼頭','STAR FERRY',green);
    }
  }
  function elevation(m,l,s,b,height,far){
    const id=b.id,k=type.get(id),t=b.top,ff=faces(b.p);
    if(k==='terminal')return terminal(m,l,s,b,height,far);
    if(id===90125||id===70518)for(const [i,c] of courts.entries())if((i===3)===(id===70518))sports(m,l,c,i===3,far);
    roof(m,b,t,k==='pier'?'#589185':k==='art'?dark:'#a5a499');
    for(const r of b.holes||[])for(const f of faces(r))rect(m,f,0,b.basePD,f.w,t-b.basePD,0,metal);
    for(const [j,f] of ff.entries()){
      const [x,,z]=f.at(0,0,0);
      const raised=b.base>2||id===31220;
      const y=raised?b.basePD:Math.min(height(x,z),t-1);
      if(finish[k])tower(m,l,f,raised?y:Math.min(y-.65,b.basePD),t,k,id,far);
      else if(k==='art')art(m,l,s,f,j,id,y,t,far);
      else if(k==='pier'||k==='gate'||k==='harbour')quay(m,l,s,f,j,id,y,t,k,far);
      else podium(m,l,s,f,j,id,y,t,far);
    }
  }
  function batch(g,s,height,far=false){
    let m,l;
    return {draw(b){
      if(!replaces(b))return false;
      m??=shell('油尖旺 · 建築',g,'rooms');
      l??=shell('油尖旺 · 夜燈',g);
      if(b.id===203839)HKCoastModels.geometry.arch(g);
      elevation(m,l,s,b,height,far);
      return true;
    },finish(){m?.finish();if(!far)l?.finish('night');}};
  }
  return {owns,replaces,batch,clearTree};
})();
