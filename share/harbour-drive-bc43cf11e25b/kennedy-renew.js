// Kennedy Town. Coordinates follow the island survey in metres. All station
// approaches, terraces and railings are scenery, separate from taxi routing.
window.HKKennedyRenew=(()=>{
  const stock={
    pool:[14316362,14316363], shrine:[14330900], market:[14074929], civic:[14246421], podium:[14262474],
    fire:[14137809], hall:[14087972], clinic:[14105262], school:[14105253,14094752],
    station:[14240722,14240518,14132419], farm:[14274096], cargo:[14113841,14112263,14080782],
    west:[14108739,14109288,14109294,14337288,14337567,14337568,14337571,14337572],
    lung:[14337574,14337691,14337693,14337694,14337696,14110104],
    modern:[14100989,14100991,14108671,14108736,14254195,14137455,14220451,14220696],
    campus:[14097933,14097936,14097941,14097942],
    sea:[14136400,14136404,14108465,14136224,14321640,14196179,14305620,14095510,14320843,14232949,14131050],
    old:[14074161,14074162,14074163,14074164,14074926,14105320,14169332,14029979,14029980,14137693,14137811,14232134,14040867,14041181,14041182,14041461,14108630,14108631,14073164,14074928,14074931],
    shops:[14231758,14257663,14114239,14104507,14322146,14305592,14304623,14092318,14082107,14305591,14231562,14232454,14232455,14232664],
  };
  const ids=new Map(Object.entries(stock).flatMap(([k,list])=>list.map(id=>[id,k])));
  const owns=id=>ids.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const sites=[
    [-4398,1634,'wall'],[-4428,1661,'basket'],[-4364,1643,'football'],[-4379,1843,'upper'],
    [-4218,1180,'promenade'],[-4205,1222,'garden'],[-4098,1272,'park'],[-4061,1217,'pavilion'],
    [-4640,1402,'westwalk'],[-4774,1449,'westwalk'],[-4608,1485,'cadogan'],[-4497,1349,'seawall'],
    [-4395,1330,'seawall'],[-4858,1545,'terminus'],[-4512,1437.81,'tram'],[-4666,1619,'estate'],
    [-5017,1592,'ning']
  ];
  function allot(stream){for(const s of sites)(stream.bucket(s[0],s[1]).kennedySites??=[]).push(s);}
  function clearTree(x,z){
    if(x< -5120||x> -3850||z<960||z>1880)return false;
    if(x>=-4460&&x<=-4330&&z>=1621-.182*(x+4329)&&z<1677-.18*(x+4400))return true;
    if(x> -4414&&x< -4344&&z>1825&&z<1868)return true;
    if(Math.hypot(x+4061,z-1217)<10||Math.hypot(x+4100,z-1275)<8)return true;
    return x> -4265&&x< -4155&&z>1174&&z<1279&&Math.abs(z-1223+.94*(x+4205))<10;
  }
  const fronts={
    14137809:['堅尼地城消防局','KENNEDY TOWN FIRE STATION',-4323,1330],
    14087972:['西環街坊福利會','KAIFONG WELFARE ASSOCIATION',-4006,1322],
    14105262:['堅尼地城賽馬會診療所','JOCKEY CLUB CLINIC',-4744,1556],
    14105253:['聖公會呂明才紀念小學','LUI MING CHOI MEMORIAL PRIMARY SCHOOL',-4724,1594],
    14094752:['聖嘉祿學校','ST CHARLES SCHOOL',-4178,1712],
    14074929:['士美非路市政大廈','SMITHFIELD MUNICIPAL SERVICES BUILDING',-4295,1578],
    14246421:['堅尼地城社區綜合大樓','KENNEDY TOWN COMMUNITY COMPLEX',-4213,1535],
    14262474:['堅尼地城郵政局','KENNEDY TOWN POST OFFICE',-4226,1536],
    14240722:['堅尼地城站  A','KENNEDY TOWN',-4284,1646],
    14240518:['堅尼地城站  C','KENNEDY TOWN',-4324,1613],
    14132419:['堅尼地城站  B','KENNEDY TOWN',-4191,1530],
    14231758:['泓都','THE MERTON',-4513,1446],14257663:['泓都','THE MERTON',-4480,1442],
    14114239:['高逸華軒','MANHATTAN HEIGHTS',-4415,1344],14322146:['加多近山','CADOGAN',-4512,1558],
    14305592:['卑路乍街 38','KENNEDY 38',-4133,1430],14304623:['浚峯','THE HUDSON',-4410,1626],
    14092318:['IMPERIAL KENNEDY','',-4298,1503],14082107:['LEXINGTON HILL','',-4176,1447],
    14305591:['寶雅山',"BELCHER'S HILL",-4140,1522],14231562:['綠意居',"IVY ON BELCHER'S",-4083,1394],
    14232664:['百年大樓','CENTENARY MANSION',-4527,1557],
    14113841:['招商局第二貨倉','CHINA MERCHANTS',-4889,1536],
    14112263:['廣基工廠大廈','KWONG GA FACTORY BUILDING',-4954,1606],
    14080782:['耀基工廠大廈','YIU GA FACTORY BUILDING',-4930,1600],
    14274096:['堅農圃','K-FARM',-4178,1177],
    14041461:['堅城中心','KENNEDY TOWN CENTRE',-4085,1282]
  };
  const homes={
    west:['#ecd9b4','#ad694c','#759786'],lung:['#e4ead5','#308387','#c58a55'],modern:['#eddfca','#8a9292','#618591'],
    sea:['#b8d4d7','#336279','#f7f4e6'],campus:['#f4f0df','#a56448','#687b7e'],old:['#e3d6bd','#717f76','#c39362']
  };
  const bone='#f6ebd4',jade='#206865',ink='#25353b',blue='#315671',red='#973734',
    copper='#b77948',gold='#d7ad60',grey='#858883',tile='#425958',shadow='#172e32';
  // The footprint of a tower can extend through its podium in the export.
  // Start the windows at the surveyed podium roof. Retain the building ID.
  const plinth={
    14337574:22.8,14100989:44.5,14100991:44.5,14108671:40,14108736:40,14254195:20.9,14137455:43.3,
    14220451:62.2,14220696:62.2,14097933:75.1,14097936:75.1,14097941:75.1,14097942:75.1,
    14136400:24.9,14136404:24.9,14108465:21.7,14136224:18.6,14321640:23.6,14196179:11.8,
    14305620:21.7,14095510:20.4,14320843:20.2,14232949:38.4,14131050:15.2,14074161:14.3,
    14074162:13.5,14074163:13.5,14074926:13.6,14029979:10.1,14029980:10.1,14041181:12.8,
    14041182:12.8,14041461:18.8,14108630:19.7,14108631:19.7,14073164:11.8,14074928:9.9,14074931:12.1
  };
  // Both West Point districts batch opaque, apartment and night faces per cell.
  function streetKit(group,signs,height,far,district){
    const {faces,shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,ledge,roof,label}=HKTsimModels.geometry;
    const {plane,glass,block}=HKJordanModels.geometry;
    let m,l,rooms;
    const init=()=>m??=shell(district,group);
    function light(f,u,y,w,h,d,c='#ffd896'){
      if(!far)rect(l??=shell(district+' • 簷下燈',group),f,u,y,w,h,d,c);
    }
    function sign(f,u,y,d,w,h,cn,en='',bg=jade,fg=bone){
      if(!far&&signs)label(signs,f,u,y,d,w,h,cn,en,bg,fg);
    }
    function box(f,u,y,w,h,d,t,c,edge=c){
      block(m,f,u,y,w,h,d,t,c,edge);rect(m,f,u,y,w,h,d,c);
    }
    function ground(f,u,d){
      const [x,,z]=f.at(u,0,d);return height(x,z);
    }
    function post(f,u,y,d,w,c){
      const bottom=ground(f,u,d)-.4;
      box(f,u,bottom,w,y-bottom,d-w/2,w,c);
    }
    function entrance(f,y,u,w,cn,en,tint){
      const n=Math.max(2,Math.floor(w/1.9));
      rect(m,f,u,y-.3,w,3.8,.14,shadow);
      for(let j=0;j<n;j++){
        const a=u+(j+.5-n/2)*w/n;
        rect(m,f,a,y+.16,w/n-.1,2.51,.16,blue);
        rect(m,f,a,y+1.1,w/n-.1,.095,.18,'#c1c5b9');
        light(f,a,y+2.73,w/n-.09,.38,.19);
      }
      block(m,f,u,y+3.18,w+.42,.28,.11,1.16,tint);
      rect(m,f,u,y+3.16,w,.07,1.28,bone);
      sign(f,u,y+4.12,.24,w,1.24,cn,en,tint);
    }
    function closest(fs,x,z){
      const score=f=>{
        const [a,,b]=f.at(0,0,0),[u,,v]=f.at(0,0,1),dx=x-a,dz=z-b;
        return Math.hypot(dx,dz)+((u-a)*dx+(v-b)*dz<=0?140:0)+Math.max(0,7-f.w)*9;
      };
      return fs.reduce((a,b)=>score(a)<score(b)?a:b);
    }
    function windows(f,y,h,id,c,span=2.4){
      if(h<1||f.w<1.65)return;
      const uv=glass(Math.max(1,Math.round(f.w/span)),Math.max(1,Math.round(h/3.1)),id);
      rect(rooms??=shell('西環樓窗',group,'rooms'),f,0,y,f.w-.4,h,.052,c,uv);
    }
    function rail(f,u,y,d,w,h=1.04){
      box(f,u,y+h-.08,w,.08,d,.09,ink);
      if(far)return;
      const n=Math.ceil(w/3);
      for(let i=0;i<=n;i++)rect(m,f,u+w*(i/n-.5),y,.094,h,d+.04,tile);
      for(let i=1;i<=3;i++)rect(m,f,u,y+h*.22*i,w,.044,d+.06,tile);
    }
    function finishKit(){
      m?.finish();
      rooms?.finish(false,group?apartmentFinish():null);
      l?.finish('night');
    }
    return {init,finishKit,light,sign,box,ground,post,entrance,closest,windows,rail,faces,rect,ledge,roof,block,plane};
  }
  function batch(group,signs,height,far=false){
    const {init,finishKit,light,sign,box,ground,post,entrance,closest,windows,rail,faces,rect,ledge,roof,block,plane}
      =streetKit(group,signs,height,far,'堅尼地城');
    let m;
    function homeside(b,fs,k){
      const [cream,trim,bay]=homes[k],top=b.top,street=!plinth[b.id]&&!b.base;
      const y=plinth[b.id]??b.basePD,slab=k==='west'||k==='lung',sea=k==='sea';
      for(const f of fs){
        const w=f.w,base=street?Math.min(y,ground(f,0,0))-.6:y-.05;
        const start=street?y+4.7:y+.9;
        rect(m,f,0,base,w,top-base,0,w<1.65?trim:cream);
        windows(f,start,top-start-1,b.id,sea?'#a8ccd3':cream,slab?2:2.6);
        if(w<3.6)continue;
        rect(m,f,0,top-.95,w,.61,.09,trim);
        if(w>6){
          const n=Math.ceil(w/(sea?6:9));
          for(let j=0;j<=n;j++){
            const u=(j/n-.5)*(w-.68);
            if(!far&&w>9)block(m,f,u,start-.4,.54,top-start-.25,.06,.28,j===0?trim:cream,bay);
            else rect(m,f,u,start,.48,top-start-.76,.08,trim);
          }
          if(slab||k==='old'){
            const floors=Math.round((top-start)/3.1);
            for(let j=2;j<floors;j+=far?6:3){
              const a=start+j*(top-start-1)/floors;
              rect(m,f,0,a-.29,w,.45,.12,trim);
              if(!far)ledge(m,f,0,a+.16,w,.59,cream);
            }
          }
          if(street&&!far){
            rect(m,f,0,base,w-.7,start-base-.7,.09,shadow);
            for(let a=2;a<w;a+=4)rect(m,f,a-w/2,base,.4,start-base,.15,cream);
            rect(m,f,0,start-.78,w,.46,.19,bay);
          }
        }
      }
      roof(m,b,top,grey);
      const info=fronts[b.id];
      if(info){const f=closest(fs,info[2],info[3]);sign(f,0,y+3,.22,Math.min(13,f.w-.15),2,info[0],info[1]);}
    }
    function institution(b,fs,k){
      const id=b.id,info=fronts[id],top=b.top;
      const tint=({fire:red,civic:blue,school:'#a45038',cargo:'#985538',market:'#227476',
        podium:'#277154',hall:'#982f27',clinic:'#247b72',shops:'#51494a',station:'#147977'})[k]||jade;
      const baseColor=k==='market'?'#efceab':k==='fire'?'#ecefea':k==='cargo'?'#c7c5b5':k==='shops'?'#c5b095':bone;
      const index=({14137809:1,14087972:14,14074929:17,14246421:7,14262474:3,14240722:3,14240518:2,14132419:15})[id];
      const front=fs[index]||(info&&closest(fs,info[2],info[3]));
      for(const [i,f] of fs.entries()){
        const w=f.w,raised=k==='civic'&&(i===1||i===2||i===3);
        const base=raised?20.98:b.base?b.basePD:Math.min(b.basePD,ground(f,0,0))-.6;
        const start=Math.max(base+1,b.basePD+(k==='fire'?7:k==='market'?8:5.1));
        rect(m,f,0,base,w,top-base,0,baseColor);
        if(w<1.6)continue;
        if(k==='station'){
          rect(m,f,0,base,w,top-base-.67,.045,'#527880');
          rect(m,f,0,top-1.22,w,.58,.07,tint);
          if(!far)for(let a=1;a<w;a+=2)rect(m,f,a-w/2,base,.16,top-base,.11,bone);
          continue;
        }
        if(k==='farm'){
          rect(m,f,0,base,w,top-base-.6,.08,'#94c8c2');
          rect(m,f,w*.5-.15,base,.2,top-base,.09,bone);
          continue;
        }
        if(w<3)continue;
        windows(f,start,top-start-1.7,id,baseColor,k==='cargo'?3:2.35);
        rect(m,f,0,top-1.42,w,.86,.094,tint);
        if(!raised&&start<=top-.4){
          rect(m,f,0,start-.88,w,.54,.12,tint);
          if(k==='shops'||k==='market'||k==='podium'){
            rect(m,f,0,base,w-.12,start-base-1,.09,ink);
            if(!far){
              const n=Math.max(1,Math.floor(w/4.2));
              for(let j=0;j<n;j++){
                const u=(j+.5-n/2)*w/n;
                rect(m,f,u,base,w/n-.5,start-base-1.8,.106,blue);
                light(f,u,start-1.7,w/n-.49,.32,.12);
                rect(m,f,u-(w/n-.31)/2,base,.27,start-base-.9,.15,baseColor);
              }
            }
          }
        }
        if(w<6)continue;
        if(k==='market'||k==='fire'||k==='cargo'){
          const storeys=Math.max(1,Math.round((top-start-1.7)/(k==='market'?5.5:3.4)));
          for(let j=1;j<storeys;j+=far?2:1){
            const h=start+j*(top-start-1.7)/storeys;
            rect(m,f,0,h-.48,w,.91,.085,baseColor);
            if(!far)ledge(m,f,0,h+.43,w,.56,bone);
          }
        }
        if(!far&&w>7){
          const n=Math.ceil(w/(k==='market'?5.6:7.4));
          for(let j=0;j<=n;j++)block(m,f,(j/n-.5)*(w-.74),start-.4,.59,top-start-.28,.09,.23,baseColor,grey);
        }
      }
      roof(m,b,top,k==='station'?'#90aeaf':grey);
      if(far||!front)return;
      const f=front,u=k==='podium'?8:k==='hall'?-5.4:0;
      const g=ground(f,u,.28),w=Math.min(k==='market'?22:k==='hall'?8.84:13,f.w-1);
      if(k==='fire'){
        for(let j=-1;j<=1;j++){
          const a=j*4.94;
          rect(m,f,a,g-.22,4.71,5.28,.13,ink);
          for(let v=-1.5;v<=1.5;v++){
            rect(m,f,a+v*1.12,g,1.07,4.84,.16,'#be3e34');
            for(let h=2;h<4;h+=.82)rect(m,f,a+v*1.12,g+h,.89,.68,.19,'#344b50');
            rect(m,f,a+v*1.12,g+1.35,1.07,.18,.2,bone);
          }
          light(f,a,g+4.97,4.6,.095,.21);
        }
        block(m,f,0,g+5.1,15.9,.25,.12,.94,red);
        sign(f,0,g+6.2,.45,14.7,1.54,...info.slice(0,2),bone,red);
        for(const a of [-7.48,7.48])block(m,f,a,g+7.1,.73,top-g-7.1,.23,.26,red);
      }else if(k==='market'){
        entrance(f,g,0,w,info[0],info[1],tint);
        for(const side of [-1,1]){
          block(m,f,side*13.5,g-.8,1.1,top-g-.25,.17,.58,'#ecae88',bone);
          sign(f,side*15.67,g+5.1,.32,6,1.38,'士美非路街市','SMITHFIELD MARKET',red);
        }
        for(let a=-4;a<=4;a++)block(m,f,a*4.2,g+6.25,4.18,.48,.19,1.25,a%2?tint:bone);
        entrance(fs[0],ground(fs[0],0,0),0,16,'士美非路體育館 • 公共圖書館','SPORTS CENTRE  /  PUBLIC LIBRARY',blue);
      }else if(k==='station'){
        const a=Math.min(w,11);
        rect(m,f,0,g-.32,a,3.58,.19,shadow);
        for(let j=-1;j<=1;j++){
          const centre=j*a/3;
          rect(m,f,centre,g+.58,a*.28,2.11,.24,'#294952');
          for(let step=0;step<5;step++)rect(m,f,centre,g-.02+.11*step,a*.275,.07,.27,grey);
          light(f,centre,g+2.75,a*.28,.13,.26);
        }
        for(let j=0;j<=3;j++)block(m,f,(j/3-.5)*a,g-1.4,.21,4.49,.2,.25,bone);
        rect(m,f,0,g+2.88,a,.09,.31,bone);
        block(m,f,0,g+3.05,a+.46,.38,.16,.93,tint);
        sign(f,0,g+3.97,.26,a,1.04,info[0],info[1],red);
      }else if(w>2)entrance(f,g,u,k==='podium'?10:w,info[0],info[1],tint);
    }
    function pool(b,fs){
      // The recreation deck and zinc roof share the triangular lot. Loft from
      // the concave end screen to the narrow tip, with a curved daylight strip.
      const deck=b.id===14316362?10:10.78;
      roof(m,b,deck,'#ded5c0');
      for(const f of fs){
        const y=Math.min(b.basePD,ground(f,0,0))-.6,w=f.w;
        rect(m,f,0,y,w,deck-y,0,'#749499');
        rect(m,f,0,deck-.77,w,.67,.07,'#e3e8e3');
        if(w>3){
          rect(m,f,0,y+.94,w-.22,deck-y-2,.08,'#416773');
          if(!far){
            for(let u=1;u<w;u+=2.18)rect(m,f,u-w/2,y+.91,.14,deck-y-1.66,.15,'#abbfc2');
            light(f,0,deck-1.24,w-.37,.12,.17,'#d6f4ff');
          }
        }
      }
      if(b.id!==14316362)return;
      const f=plane(-4017.77,1112.21,.685,.728,120);
      function surface(s,t){
        const u=53+65*s-26*t*t*(1-s);
        const d=-1+3.2*s+t*(49-26*s+8*t*(1-s));
        const y=13.54+2.36*t+2.1*Math.sin(s*3.14)+3.82*Math.sin(3.14*t)*(1-.47*s)-2*s*s;
        return f.at(u,y,d);
      }
      function screen(a,b){
        const foot=p=>[p[0],deck-.08,p[2]],drop=p=>[p[0],p[1]-.58,p[2]];
        m.quad(foot(a),foot(b),drop(b),drop(a),'#407786');
        m.quad(drop(a),drop(b),b,a,'#dae2e4');
        if(!far){
          const x=a[0],z=a[2],q=plane(x,z,0,1,.14);
          box(q,0,deck,.19,a[1]-deck,-.11,.22,'#d4e3df');
        }
      }
      const long=far?8:24,n=far?10:20;
      for(let i=0;i<long;i++)for(let j=0;j<n;j++){
        const a=surface(i/long,j/n),b=surface((i+1)/long,j/n),
          c=surface((i+1)/long,(j+1)/n),d=surface(i/long,(j+1)/n);
        const sky=j>=.35*n&&j<.64*n;
        m.quad(a,b,c,d,sky?'#d6eaf0':j%2?'#a6b3bb':'#b1bdc2');
        if(!far){
          const lip=p=>[p[0],p[1]+.13,p[2]];
          m.quad(a,d,lip(d),lip(a),sky?'#889da2':'#747f84');
        }
        if(!i)screen(d,a);if(i===long-1)screen(b,c);
        if(!j)screen(a,b);if(j===n-1)screen(c,d);
      }
      ledge(m,f,25,10.04,50,25.42,'#2596ac',.42);
      ledge(m,f,13,10.05,21,50,'#56c8d1',31.4);
      if(!far){
        for(let j=0;j<10;j++){
          const d=.42+(j+.5)*2.5;
          for(const u of [-.64,50.64]){
            box(f,u,10,.31,.49,d-.14,.28,bone);
            box(f,u,10.49,.8,.14,d-.4,.8,blue);
          }
          ledge(m,f,25,10.07,48,d+.09,'#126479',d-.09);
          if(j>0)for(const [u,w,c] of [[2.5,5,red],[25,40,bone],[47.5,5,red]])
            box(f,u,10.06,w,.09,d-1.31,.12,c);
        }
        for(const u of [2,10,18,26,34,42]){
          box(f,u,10,.1,2.49,28.1,.1,tile);
          for(let j=0;j<8;j++){
            const edge=i=>f.at(u+1.78*Math.cos(i*Math.PI/4),12.25,28.15+1.78*Math.sin(i*Math.PI/4));
            m.tri(edge(j),edge(j+1),f.at(u,12.84,28.15),j%2?bone:jade);
          }
        }
        for(let i=0;i<9;i++){
          light(f,2.7+i*5.55,10.11,3.9,.09,-.97,'#91eaf5');
          light(f,2.7+i*5.55,10.11,3.9,.09,27.71,'#91eaf5');
        }
        for(const d of [-.94,27.6]){
          for(let j=0;j<=10;j++)box(f,j*5,10,.08,.94,d,.08,ink);
          box(f,25,10.91,50,.07,d,.09,bone);
        }
        entrance(fs[24],ground(fs[24],0,.3),0,17,'堅尼地城游泳池','KENNEDY TOWN SWIMMING POOL',blue);
      }
    }
    function temple(b,fs){
      const f=fs[8],base=b.basePD,eave=base+5.15;
      for(const wall of fs)rect(m,wall,0,base-.7,wall.w,5.92,0,'#c5b597');
      roof(m,b,eave,tile);
      for(const d of [-2.6,-11.3]){
        const at=(u,v)=>f.at(u,eave+2.36*(1-Math.abs(v)/3.3)**2+.62*(u/3.86)**4,d+v);
        const n=far?4:16;
        for(let j=0;j<n;j++){
          const a=(j/n-.5)*7.72,h=a+7.72/n;
          for(let v=-3;v<3;v++){
            m.quad(at(a,1.1*v),at(h,1.1*v),at(h,1.1*(v+1)),at(a,1.1*(v+1)),j%2?'#385f54':'#487364');
          }
          const lower=p=>[p[0],p[1]-.33,p[2]];
          for(const v of [-3.3,3.3]){
            const p=at(a,v),q=at(h,v);
            m.quad(p,q,lower(q),lower(p),red);
          }
        }
        for(const side of [-1,1]){
          const u=side*3.86;
          m.tri(at(u,-3.3),at(u,3.3),at(u,0),'#ac9c80');
          box(f,u*.9,eave+2.36,.32,1.12,d-.16,.32,red);
          box(f,u*.9,eave+3.46,.48,.19,d-.22,.44,gold);
        }
        box(f,0,eave+2.28,7.32,.54,d-.19,.38,'#9f4837');
        box(f,0,eave+2.82,7.43,.12,d-.22,.44,gold);
      }
      if(far)return;
      // Stone return wall and openwork screen beside the low front hall.
      for(const wall of [fs[4],fs[5],fs[6],fs[7],fs[9]]){
        rect(m,wall,0,base,wall.w,1.1,.05,grey);
        block(m,wall,0,eave-.37,wall.w+.02,.38,.05,.2,tile);
        rect(m,wall,0,eave-.73,wall.w,.32,.1,red);
        const n=Math.ceil(wall.w/2.7);
        for(let j=0;j<n;j++){
          const u=(j+.5-n/2)*wall.w/n,w=wall.w/n*.72;
          rect(m,wall,u,base+1.6,w,1.74,.09,red);
          rect(m,wall,u,base+1.76,w*.85,1.42,.11,shadow);
          for(let a=-1;a<=1;a++)rect(m,wall,u+w*.25*a,base+1.76,.046,1.42,.13,gold);
          for(let a=-1;a<=1;a++)rect(m,wall,u,base+2.47+.36*a,w*.85,.045,.14,gold);
        }
      }
      const wing=fs[3];
      block(m,wing,0,eave-.36,wing.w+.09,.38,.05,.21,tile);
      rect(m,wing,0,base,wing.w,1.1,.05,grey);
      for(const a of [-1.88,0,1.88]){
        rect(m,wing,a,base+1.5,1.46,1.96,.09,red);
        rect(m,wing,a,base+1.64,1.21,1.68,.1,ink);
        for(let j=-2;j<=2;j++)rect(m,wing,a+.23*j,base+1.64,.04,1.68,.12,gold);
        for(let j=0;j<4;j++)rect(m,wing,a,base+1.92+.37*j,1.21,.05,.13,gold);
      }
      block(m,f,0,base,3.44,3.33,.08,.22,ink);
      for(const side of [-1,1]){
        block(m,f,side*1.84,base,.37,4.9,.12,.49,red);
        rect(m,f,side*.82,base,1.58,3.18,.32,'#72312b');
        for(let j=0;j<4;j++)rect(m,f,side*(.26+.35*j),base+.43,.055,2.32,.35,gold);
        block(m,f,side*2.49,base+3.34,.58,.74,.18,.52,'#d64226');
        light(f,side*2.49,base+3.51,.34,.38,.72);
        block(m,f,side*2.49,base+3.07,.12,.29,.34,.17,gold);
      }
      sign(f,0,base+4,.52,3.14,.94,'魯班先師廟','',red,'#ffdd8e');
    }
    function draw(b){
      if(!replaces(b))return false;
      m=init();
      const k=ids.get(b.id),fs=faces(b.p);
      if(k==='pool')pool(b,fs);
      else if(k==='shrine')temple(b,fs);
      else if(homes[k])homeside(b,fs,k);
      else institution(b,fs,k);
      return true;
    }
    function walk(f,w,deck,depth,c){
      box(f,0,-.8,w,deck+.66,-depth*.5,depth,'#747c77',tile);
      box(f,0,deck-.14,w,.14,-depth*.5,depth,c);
      rail(f,0,deck,depth*.47,w);
      if(far)return;
      for(let u=-w*.5+.8;u<w*.5;u+=.94)ledge(m,f,u,deck+.012,.04,depth*.5,'#635744',-depth*.5);
      if(depth<3)return;
      for(let u=9-w*.5;u<w*.5-3;u+=16){
        // Low promenade lamps share the tiled night mesh.
        const edge=depth*.5-.43;
        box(f,u-2.1,deck,.21,1.16,edge-.24,.24,ink);
        for(const a of [edge-.26,edge+.02])light(f,u-2.1,deck+.83,.23,.23,a);
        for(const a of [-.12,.12]){
          const [x,,z]=f.at(u-2.1+a,deck,edge-.12),[v,,b]=f.at(u-1.1+a,deck,edge-.12);
          light(plane(x,z,v-x,b-z,.24),0,deck+.83,.24,.23,0);
        }
        for(const side of [-1,1])box(f,u+side,deck,.2,.44,.36,.49,ink);
        box(f,u,deck+.43,2.72,.12,.29,.62,copper);
        box(f,u,deck+.58,2.72,.46,.28,.12,copper);
      }
    }
    function shelter(f,y,w,name,en,tint){
      for(const u of [1-w/2,w/2-1,0])post(f,u,y+3.06,-.5,.16,tint);
      box(f,0,y+2.99,w,.22,-1.1,2.12,tint);
      box(f,0,y+3.21,w-.5,.16,-.84,1.59,bone);
      if(far)return;
      light(f,0,y+2.89,w-.61,.087,.81);
      box(f,0,y+2.64,w,.48,.94,.14,tint);
      sign(f,0,y+2.855,1.115,Math.min(7,w-.32),.73,name,en,tint);
      block(m,f,1.75-w*.5,y+.69,1.46,1.74,-.54,.17,ink);
      for(let j=0;j<2;j++){
        const a=1.42-w*.5+j*.66;
        rect(m,f,a,y+.78,.58,1.56,-.34,bone);
        for(let k=0;k<7;k++)rect(m,f,a,y+1+k*.16,.53,.05,-.326,k===6?red:tile);
      }
    }
    function limb(f,u,y,d,a,h,b,r,c){
      const p=f.at(u,y,d),q=f.at(a,h,b),n=5;
      const edge=(v,i,t)=>[v[0]+Math.sin(i*6.283/n)*t,v[1],v[2]+Math.cos(i*6.283/n)*t];
      for(let i=0;i<n;i++)m.quad(edge(p,i,r),edge(p,i+1,r),edge(q,i+1,r*.64),edge(q,i,r*.64),c);
    }
    function canopy(f,u,y,d,r,seed){
      const p=f.at(u,y,d),n=far?7:10;
      const v=(i,s,h)=>{
        const a=i*2*Math.PI/n+seed,radius=r*s*(.9+.1*Math.cos(3*a+seed));
        return [p[0]+Math.sin(a)*radius,y+r*h,p[2]+Math.cos(a)*radius];
      };
      for(let i=0;i<n;i++){
        const a=v(i,1,0),b=v(i+1,1,0),c=v(i,.64,.47),e=v(i+1,.64,.47);
        m.tri(v(0,0,-.48),a,b,'#214f3e');
        m.quad(a,b,e,c,i%2?'#3d7142':'#4d7c46');
        m.tri(c,e,v(0,0,.61),seed%2?'#648f44':'#568249');
      }
    }
    function tree(f,u,y,d,seed,wall=false){
      const bark='#6b5742',h=wall?5.3:3.6;
      limb(f,u,y-.38,d,u+.44,y+h,d,.58,bark);
      if(!far)for(const s of [-1,1]){
        limb(f,u,y+1,d,u+s*3.2,y+h+.4,d+s, .32,bark);
        canopy(f,u+s*3.2,y+h+.8,d+s,wall?4.63:2.9,seed+s+2);
      }
      canopy(f,u+.41,y+h+2,d,wall?6:3.8,seed);
    }
    function banyans(){
      const f=plane(-4398,1634,-.182,-.983,126);
      for(const [u,w,y] of [[36,54,19.1],[-27,72,24]]){
        box(f,u,7,w,y-7,-4,4,'#6a6b60');
        box(f,u,y-.3,w,.3,-4,4.14,'#aba898');
        if(far)continue;
        for(let j=0;j<16;j++)for(let a=0;a<w-1;a+=3.6){
          const x=u-w/2+a+1.76+(j%2?1.24:0),b=y-.98-j*.68;
          if(b+.63<=ground(f,x,0)||x+1.75>u+w*.5)continue;
          rect(m,f,x,b,3.52,.62,.045,['#86887d','#8d8e84','#767c73'][(j+Math.floor(a*2))%3]);
        }
      }
      for(let i=0;i<8;i++){
        const u=-55+i*15.7,y=u<9?24:19.1;
        tree(f,u,y,-1.31,i,true);
        if(far)continue;
        for(let j=-3;j<=3;j++){
          const skew=Math.sin(13*i+4*j),root=u+(j+.5*skew)*1.19;
          const b=ground(f,root,.54)-.24,mid=b+(y-b)*(.4+.16*skew);
          const elbow=root-.26*j+.38*skew,crotch=u+j*.39;
          const c=j%2?'#614937':'#755f46';
          limb(f,root,b,.37,elbow,mid,.25,.135,c);
          limb(f,elbow,mid,.25,crotch,y-.79,.36,.18,c);
          limb(f,crotch,y-.79,.36,u+.11*j,y+.47,-.99,.26,c);
          limb(f,root+.68*skew,b+.1,.23,elbow,mid,.25,.079,c);
        }
      }
      sign(f,17,16.25,.17,6.4,1.05,'科士街石牆樹','FORBES STREET',jade);
    }
    function pitch(f,y,w,h,basket){
      const d=h/2;
      box(f,0,y-9,w,8.9,-d,h,'#8b9084');
      box(f,0,y-.1,w,.1,-d,h,basket?'#639286':'#578863');
      rail(f,0,y,d-.1,w,3.8);rail(f,0,y,-d+.1,w,3.8);
      if(far)return;
      function lines(u,a,b){
        const flat=(x,z,l,r,c=bone)=>ledge(m,f,u+x,y+.028,l,z+r/2,c,z-r/2);
        for(const s of [-1,1]){
          flat(s*a,0,.11,b*2);flat(0,s*b,2*a,.11);
          if(basket){
            flat(0,s*(b-2.4),4.6,4.7,'#ae765e');
            box(f,u,y,.13,3.48,s*(b+.45),.16,bone);
            box(f,u,y+2.82,1.84,1.16,s*b,.1,bone);
            box(f,u,y+2.98,.64,.08,s*b-.27,.54,red);
          }else{
            for(const j of [-1,1])box(f,u+s*(a+.04),y,.15,2.35,j*3,.13,bone);
            box(f,u+s*(a+.04),y+2.31,.15,.15,-3,6.15,bone);
          }
        }
        if(basket)flat(0,0,a*2,.11);else flat(0,0,.11,b*2);
        const circle=(i,r)=>f.at(u+r*Math.cos(i*Math.PI/12),y+.03,r*Math.sin(i*Math.PI/12));
        const r=basket?1.95:4.4;
        for(let i=0;i<24;i++)m.quad(circle(i,r),circle(i+1,r),circle(i+1,r+.11),circle(i,r+.11),bone);
      }
      if(basket){lines(-w/4,6.8,12.8);lines(w/4,6.8,12.8);}
      else lines(0,w/2-2,h/2-1.4);
    }
    function detail([x,z,k]){
      const g=height(x,z),west=plane(x,z,-.18,-.984,80),water=plane(x,z,-.686,-.727,110);
      switch(k){
        case 'wall':return banyans();
        case 'basket':return pitch(west,19.1,38,29,true);
        case 'football':return pitch(west,24,56,28,false);
        case 'upper':return pitch(plane(x,z,-.3,.954,54),95,54,15,false);
        case 'seawall':
          // The reclaimed stretch lies outside part of the triangulated coastline.
          // Continue the pavement all the way to the kerb.
          box(west,0,-.72,102.12,4.63,-6.1,6.33,'#8b9794','#b6b6a8');
          rail(west,0,3.91,.13,102);
          return;
        case 'westwalk':return walk(plane(x,z,-.334,-.943,136),139,4.47,5.1,'#c4b399');
        case 'promenade':
          walk(water,172,5.76,8.36,'#bc8b65');
          for(const u of [-59,5,59]){
            for(const a of [-5,5])for(const d of [-3.6,-.2])post(water,u+a,8.65,d,.18,ink);
            box(water,u,8.6,11,.23,-3.95,4.08,copper);
            light(water,u,8.46,9.7,.14,.1);
            if(!far)for(let a=-5;a<=5;a+=.56)box(water,u+a,8.81,.23,.13,-4,4.4,bone);
          }
          sign(water,5,8.48,.23,9,1.02,'卑路乍灣海濱長廊','BELCHER BAY PROMENADE');
          return;
        case 'garden':
          for(let i=-4;i<=4;i++){
            const u=i*9,h=ground(water,u,0);
            for(const d of [-3,0,3]){
              box(water,u,h-.8,7,1.29,d-1,2,copper,bone);
              if(!far)for(let j=0;j<3;j++)box(water,u,h+.49,6.77,.31,d-.88+j*.58,.46,j%2?'#418457':'#73973e');
            }
            if(i%3===0){
              for(const a of [-3,3])for(const d of [-4,4])post(water,u+a,h+3,d,.14,tile);
              box(water,u,h+3,6.67,.2,-4.2,8.4,'#f1e5be');
            }
          }
          return;
        case 'tram':return shelter(plane(x,z,.17,.985,14),g,12.8,'堅尼地城總站','KENNEDY TOWN',jade);
        case 'terminus':return shelter(plane(x,z,-.34,-.94,19),g,19,'西環 • 西寧街','SAI NING STREET',blue);
        case 'estate':return shelter(plane(x,z,.16,.987,11),g,11,'加惠民道','KA WAI MAN ROAD',tile);
        case 'pavilion':{
          const point=(i,r,h)=>[x+r*Math.sin(i*Math.PI/4),g+h,z+r*Math.cos(i*Math.PI/4)];
          for(let i=0;i<8;i++){
            const [a,,b]=point(i,4,0);
            post(plane(a,b,0,1,1),0,g+3.28,0,.22,red);
            m.quad(point(i,6,2.97),point(i+1,6,2.97),point(i+1,2.7,4.37),point(i,2.7,4.37),jade);
            m.tri(point(i,2.7,4.37),point(i+1,2.7,4.37),point(0,0,5.26),tile);
            m.tri(point(i,5,.4),point(i+1,5,.4),point(0,0,.4),bone);
            m.quad(point(i,5,.4),point(i+1,5,.4),point(i+1,5,-1),point(i,5,-1),grey);
          }
          return;
        }
        case 'cadogan':case 'ning':case 'park':{
          const f=k==='park'?water:k==='cadogan'?plane(x,z,.334,.943,13):west;
          const name=k==='park'?['卑路乍灣公園','BELCHER BAY PARK']:k==='cadogan'?['加多近街臨時花園','CADOGAN STREET']:['西寧街','SAI NING STREET'];
          for(const s of [-1,1]){
            const a=s*(k==='ning'?4:6);
            tree(f,a,ground(f,a,0),0,s+2);
            post(f,s*2,g+1.86,0,.18,tile);
          }
          box(f,0,g+.61,4.87,1.28,-.17,.32,jade);
          sign(f,0,g+1.25,.18,4.71,1.18,...name);
          if(k!=='ning')for(const s of [-1,1])tree(f,s*4,ground(f,s*4,-8),-8,4+s);
          return;
        }
      }
    }
    function finish(rows){
      if(rows)for(const row of rows){m=init();detail(row);}
      finishKit();
    }
    return {draw,finish};
  }
  return {streetKit,batch,owns,replaces,allot,clearTree};
})();
