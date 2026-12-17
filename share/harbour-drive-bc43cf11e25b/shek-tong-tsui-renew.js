// Shek Tong Tsui / West Point. The survey polygons remain the collision
// footprints. Only the public kerbs in kennedy-town-guide.js take passengers.
window.HKShekTongTsui=(()=>{
  const stock={
    market:[14073991,14126497,14308759], station:[14342036,14240620], cabin:[14214285],
    shed:[14094121,14099854], food:[14258594,14255371,14255376,14171998],
    school:[14218248,14218894,14222731,14082357,14098270],
    mall:[14237043,14231675,14233616,14227874,14012651,14230345,14261216,14230908,14068302,14227875,14188942],
    office:[14254207,14254423,14254204,14255583,14173150],
    dock:[14021951,14099102,14243303], works:[14231678,14254209],
    old:[14233615,14254414,14231271,14254202,14254203,14174780,14172030,14231884,14254415,14235455,
      14213352,14268707,14260684,14218243,14255586,14082411,14085492,14085440,14227879,14218031,
      14229330,14255578,14218249,14223849,14223859,14298232,14214503,14235847,14235653,14218062,
      14079714,14254205,14254208,14079715,14254210,14097583,14174775,14232047,14090364],
    towers:[14269171,14319534,14059982,14254397,14254399,14254625,14254417,14298230,14298231]
  };
  const ids=new Map(Object.entries(stock).flatMap(([k,list])=>list.map(id=>[id,k])));
  const owns=id=>ids.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const sites=[
    [-3575,1059,'hill'],[-3464,1197,'garden'],[-3265,828,'rest'],
    [-3454,874,'yard'],[-3519,901,'store'],[-3561,936,'tramgate'],
    [-3592,716,'pier1'],[-3506,693,'pier2'],[-3401,664,'pier3'],[-3261,625,'pier4'],
    [-3585,743,'quay'],[-3488,717,'quay'],[-3391,691,'quay'],[-3294,665,'quay'],
    [-3424,785,'loading']
  ];
  function allot(stream){for(const s of sites)(stream.bucket(s[0],s[1]).sttSites??=[]).push(s);}
  // The two station headers occupy these exits. Retain freestanding signs at the other HKU portals.
  const exit=(x,z,ref)=>ref==='B1'&&Math.hypot(x+3419.33,z-1145.14)<1||
    ref==='B2'&&Math.hypot(x+3591.33,z-1147.28)<1;
  function clearTree(x,z){
    if(x< -3650||x> -3230||z<590||z>1210)return false;
    if(x> -3489&&x< -3477&&Math.abs(z-1131-.225*(x+3484))<2)return true;
    if(x> -3633&&x< -3591&&z>963&&z<1001)return true;
    if(z<755&&z<760-.268*(x+3620))return true;
    if(x> -3566&&x< -3285&&z>816-.267*(x+3300)&&z<899-.2*(x+3428))return true;
    return Math.abs(x+3575+.235*(z-1059))<3&&Math.abs(z-1059)<24;
  }
  const cream='#efe6ce',jade='#17675b',dark='#193635',blue='#345672',red='#ab4035',saffron='#e6a642',
    tile='#c2c8b5',slate='#485756',ink='#172b33',silver='#aab7b5',sky='#6ea1aa',wood='#a46d49';
  // Frontage targets select an existing polygon face on the street side.
  const names={
    14237043:['香港商業中心','HONG KONG PLAZA',-3527,962],
    14231675:['香港商業中心','HONG KONG PLAZA',-3465,962],
    14233616:['名店廣場','TOP-HIT PLAZA',-3484,1022],
    14227874:['太平洋廣場','PACIFIC PLAZA',-3538,1024],
    14012651:['滙港中心','WESTERN HARBOUR CENTRE',-3426,938],
    14230345:['香港今旅','JEN  HONG KONG',-3614,1090],
    14261216:['翰林峰','NOVUM WEST',-3445,1132],
    14230908:['香港萬怡酒店','COURTYARD  HONG KONG',-3230,899],
    14068302:['創業商場','CHONG YIP SHOPPING CENTRE',-3446,1043],
    14227875:['華明中心','WAH MING CENTRE',-3380,1112],
    14188942:['華明中心商場','WAH MING CENTRE',-3397,1003],
    14218248:['聖類斯中學','ST. LOUIS SCHOOL',-3359,1099],
    14218894:['鮑思高慈幼會','SALESIANS OF DON BOSCO',-3395,1122],
    14082357:['聖安多尼學校',"ST. ANTHONY’S SCHOOL",-3375,1155],
    14231678:['香港工業大廈','HONG KONG INDUSTRIAL BUILDING',-3765,973],
    14233615:['均益大廈  一期','KWAN YICK BUILDING  I',-3670,990],
    14231271:['均益大廈  二期','KWAN YICK BUILDING  II',-3307,975],
    14268707:['屈地大廈','WHITTY STREET COURT',-3435,1076],
    14269171:['維壹','HARBOUR ONE',-3812,962],
    14021951:['西區公眾貨物裝卸區','ADMINISTRATION',-3631,784],
    14243303:['中西區海濱長廊','WESTERN PROMENADE',-3634,763]
  };
  function batch(group,signs,height,far=false){
    const {init,finishKit,light,sign,box,ground,post,entrance,closest,windows,rail,faces,rect,ledge,roof,block,plane}
      =HKKennedyRenew.streetKit(group,signs,height,far,'石塘咀');
    let m;
    function panel(f,u,y,d,w,h,cn,en,bg=jade,fg=cream){
      box(f,u,y-h/2,w,h,d,.085,bg);
      sign(f,u,y,d+.101,w-.05,h-.035,cn,en,bg,fg);
    }
    function stripe(f,y,c,w=f.w,h=.26,d=.17){
      if(far||d<=.31)rect(m,f,0,y,w,h,d,c);
      else block(m,f,0,y,w,h,.01,d,c);
    }
    function beam(f,u,y,d,v,h,e,r,c){
      const a=new THREE.Vector3(...f.at(u,y,d)),b=new THREE.Vector3(...f.at(v,h,e));
      const dir=b.clone().sub(a).normalize();
      const l=dir.clone().cross(Math.abs(dir.y)>.96?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0)).normalize();
      const n=dir.clone().cross(l);
      const pt=(p,i)=>p.clone().addScaledVector(l,i%3===0?r:-r).addScaledVector(n,i>=2?r:-r).toArray();
      for(let i=0;i<4;i++){const j=(i+1)%4;m.quad(pt(a,i),pt(a,j),pt(b,j),pt(b,i),c);}
    }
    // Produce stalls share the same low-cost, untextured crate geometry
    // at the municipal market and at the two wholesale loading yards.
    function crate(f,u,y,d,c,w=1.14){
      box(f,u,y,w,.46,d,.74,c,wood);
      rect(m,f,u,y+.31,w-.09,.06,d+.753,ink);
      for(let i=-1;i<=1;i++)rect(m,f,u+i*w*.26,y+.46,w*.21,.13,d+.48,i?c:saffron);
    }
    function municipal(b,fs){
      // A separate open-sided survey part is the canopy, not a third shopfront.
      if(b.id===14308759){
        roof(m,b,b.top,cream);
        roof(m,b,b.top-.29,tile);
        for(const f of fs)rect(m,f,0,b.top-.3,f.w,.3,0,red);
        return;
      }
      const main=b.id===14073991,top=b.top,front=closest(fs,-3491,1115);
      for(const f of fs){
        const w=f.w,y=b.basePD;
        rect(m,f,0,y-1,w,top-y+1,0,w<6?'#b76556':'#d4927c');
        if(!main||w<7)continue;
        for(const level of [14,19,24,30,36,42,53]){
          const h=level===42?7:2.8;
          rect(m,f,0,level,w-1.6,h,.04,level===42?slate:blue);
          stripe(f,level-.46,'#efc4a8',w-.8,.44,.33);
          if(far)continue;
          const n=Math.ceil(w/2.45);
          for(let j=1;j<n;j++)rect(m,f,(w-1.6)*(j/n-.5),level,.11,h,.08,silver);
          if(level<24||level===42){
            for(let j=1;j<5;j++)rect(m,f,0,level+h*j/5,w-1.4,.14,.12,tile);
          }else light(f,0,level+h-.4,w-2,.27,.09);
        }
        stripe(f,top-.86,cream,w,.48,.36);
        for(const s of [-1,1])block(m,f,s*(w/2-.46),y,.88,top-y,.05,.4,'#a95549');
        if(f!==front||far)continue;
        const base=ground(f,0,.3);
        rect(m,f,0,base-.55,w-1,5.8,.09,ink);
        for(let i=-4;i<=4;i++){
          const u=i*3.88;
          block(m,f,u-1.84,base-.6,.32,4.25,.18,.83,cream);
          light(f,u,base+3.27,3.15,.25,.31);
          if(Math.abs(i)<2){
            rect(m,f,u,base,3.3,3.19,.14,'#395452');
            for(const s of [-1,1]){
              rect(m,f,u+s*.77,base+1.2,1.44,.09,.27,cream);
              rect(m,f,u+s*.15,base+.93,.054,.57,.28,silver);
            }
            for(const s of [-1,1])rect(m,f,u+s*.81,base+.03,1.52,2.48,.17,'#5b7471');
            continue;
          }
          const c=i<0?jade:red;
          for(let j=-2;j<=2;j++)block(m,f,u+j*.704,base+2.86,.7,.21,.2,1.7,j%2?cream:c);
          box(f,u,base-.45,3.26,1.06,.21,.77,c);
          for(let j=-1;j<=1;j++){
            const a=u+j*.83;
            rect(m,f,a,base+2.48,.022,.37,.61,ink);
            box(f,a,base+2.23,.37,.28,.43,.37,red);
            light(f,a,base+2.19,.34,.07,.82);
          }
          rect(m,f,u,base+1.44,3.25,.1,.21,wood);
          for(let j=-3;j<=3;j++)rect(m,f,u+j*.405,base+1.54,.27,.33,.19,[wood,saffron,'#849852'][(j+3)%3]);
          for(let j=-1;j<=1;j++)crate(f,u+1.04*j,base+.61,.22,[jade,'#dc6b39','#7da843'][j+1],.96);
        }
        stripe(f,base+3.67,cream,w,1.72,1.08);
        panel(f,0,base+4.55,1.11,13.1,1.7,'石塘咀市政大廈','SHEK TONG TSUI MUNICIPAL SERVICES BUILDING',jade);
        panel(f,-11.83,base+4.53,1.11,9,1.45,'石塘咀街市','SHEK TONG TSUI MARKET',red);
        panel(f,11.83,base+4.53,1.11,9,1.45,'熟食中心','COOKED FOOD CENTRE',red);
        panel(f,0,27.96,.31,14.5,1.85,'石塘咀公共圖書館','SHEK TONG TSUI PUBLIC LIBRARY',blue);
        panel(f,0,50.83,.33,13,1.52,'石塘咀體育館','SHEK TONG TSUI SPORTS CENTRE',jade);
      }
      roof(m,b,top,'#988d7c');
      if(main){
        const f=plane(-3493,1155,0,1,30);
        box(f,0,top-.1,24,2.6,-8,16,'#d7a189',tile);
        for(let i=-1;i<=1;i++)box(f,i*5,top+2.5,3.4,1.25,-2,4,slate,silver);
      }
    }
    function station(b,fs,cabin){
      const hill=b.id===14240620;
      const f0=closest(fs,...(cabin?[-3615,998]:hill?[-3588,1137]:[-3418,1136]));
      const y=ground(f0,0,.3),top=y+(cabin?3.55:4.22),skin=cabin?jade:'#788a8b';
      for(const f of fs){
        const w=f.w,base=Math.min(y,ground(f,0,0))-.65;
        // Recess the opening into the shell so the descending railings read from a taxi.
        if(f===f0&&!cabin){
          const half=w*.5-.36;
          rect(m,f,0,y+2.76,w,top-y-2.76,0,skin);
          rect(m,f,0,y-1.8,w,4.66,-3.7,ink);
          for(const s of [-1,1]){
            const u=s*half;
            m.quad(f.at(u,y-1.84,0),f.at(u,y-1.84,-3.7),f.at(u,y+2.8,-3.7),f.at(u,y+2.8,0),'#668182');
            for(let i=0;i<3;i++)beam(f,u,y+.6+i*.3,0,u,y+.01+i*.3,-3.52,.04,silver);
          }
          ledge(m,f,0,y+2.73,w,.32,tile,-3.77);
          for(let i=0;i<7;i++)ledge(m,f,0,y+.21-i*.047,w-.52,.35-i*.413,i%2?'#6e817d':'#8f9c91',-.08-i*.413);
          for(const u of [-half+.26,0,half-.26]){
            box(f,u,y-.43,.12,1.57,.07,.12,silver);
            beam(f,u,y+1.1,.16,u,y+.51,-3.32,.066,cream);
          }
          for(const d of [-.15,-1.6,-3.2]){
            rect(m,f,0,y+2.51,w-.97,.14,d,cream);
            light(f,0,y+2.47,w-.97,.11,d+.028);
          }
        }else rect(m,f,0,base,w,top-base,0,skin);
        if(w<2)continue;
        if(f!==f0||cabin)rect(m,f,0,y+.9,w-.35,1.66,.024,cabin?'#73928d':'#364f56');
        if(f!==f0||cabin)for(let j=1;j<Math.ceil(w/1.55);j++)rect(m,f,j*w/Math.ceil(w/1.55)-w/2,y+.91,.095,1.68,.054,cream);
        stripe(f,top-.33,cabin?cream:silver,w+.12,.31,.28);
        if(f===f0){
          if(cabin)rect(m,f,0,y-.4,w-.68,3.2,.071,ink);
          for(const s of [-1,1]){
            block(m,f,s*(w/2-.21),y-.58,.46,3.33,-.23,.49,tile);
            light(f,s*w*.23,y+2.63,w*.41,.124,.12);
          }
          if(!cabin&&signs?.quad&&window.HKRailMarks){
            const span=w-.12;
            const tag=HKRailMarks.header('香港大學','HKU',hill?'B2':'B1',span,1.05);
            signs.quad(tag,[f.at(-span/2,y+2.73,.4),f.at(span/2,y+2.73,.4),f.at(span/2,y+3.78,.4),f.at(-span/2,y+3.78,.4)]);
          }
        }
        if(!far&&(cabin?(f===f0||w>4.1):f!==f0&&w>8)){

          panel(f,0,top-.96,.18,Math.min(w-.39,8),1.13,cabin?'石塘咀電車總站':'香港大學站   '+(hill?'B2':'B1'),cabin?'SHEK TONG TSUI':'HKU STATION  ·  '+(hill?'HILL ROAD':'WHITTY STREET'),cabin?jade:blue);
          if(!cabin)rect(m,f,0,top-1.58,Math.min(w-.39,8),.105,.24,red);
        }
      }
      roof(m,b,top,cream);
    }
    const shops=[
      ['涼茶舖','HERBAL TEA',jade],['粥麵','NOODLES',red],['海味','DRIED SEAFOOD','#896438'],
      ['藥房','PHARMACY','#406985'],['茶餐廳','CAFE','#804134'],['辦館','PROVISIONS','#416660'],
      ['印務','PRINTING',blue],['五金','HARDWARE','#6c5250']
    ];
    function row(f,y,id,trim,works){
      const n=Math.min(9,Math.max(1,Math.floor(f.w/5.35))),step=(f.w-.24)/n;
      rect(m,f,0,y-.58,f.w-.2,4.56,.086,ink);
      for(let i=0;i<n;i++){
        const u=(i-(n-1)/2)*step,w=step-.24;
        const [cn,en,tint]=shops[(i+id)%shops.length];
        const shut=works||(i+id)%6===0;
        rect(m,f,u-w/2,y-.75,.22,4.74,.22,cream);
        if(shut){
          rect(m,f,u,y-.2,w-.22,3.45,.13,slate);
          for(let j=1;j<=5;j++)rect(m,f,u,y+j*.53,w-.28,.055,.17,silver);
        }else{
          rect(m,f,u+w*.13,y+.43,w*.62,2.21,.12,'#52676a');
          rect(m,f,u-w*.324,y+.1,w*.22,2.6,.16,'#344a4c');
          for(let j=0;j<3;j++)rect(m,f,u+w*.13,y+.56+j*.61,w*.61,.09,.18,tile);
          light(f,u,y+2.75,w-.24,.17,.14);
          block(m,f,u,y+2.94,w,.16,.11,.86,tint);
          sign(f,u,y+3.58,.16,w-.08,.87,cn,en,tint);
        }
      }
      stripe(f,y+4.08,trim,f.w,.26,.46);
    }
    function street(b,fs,k){
      const id=b.id,info=names[id],front=info&&closest(fs,info[2],info[3]);
      const plaza=id===14254207||id===14237043||id===14231675;
      const factory=k==='works',campus=k==='school',hotel=id===14230345||id===14255583||id===14230908||id===14173150;
      const commercial=k==='mall'||k==='office',older=k==='old',dock=k==='dock';
      const raised=!!b.base||id===14298231,top=b.top;
      const trim=plaza?'#b48568':campus?'#955943':hotel?'#a27b4f':factory?'#4b7678':commercial?slate:
        ['#69918a','#aa715c','#648299','#977359'][id%4];
      const wall=plaza?'#d9c2ad':campus?'#e9d1ad':hotel?'#e3d4bb':factory?'#b6c6bd':older?['#e3d0b4','#cbc5ad','#ddd7c9'][id%3]:tile;
      const glass=plaza?'#83a6b6':hotel?'#9db5b9':commercial?'#809fa6':campus?'#bcc9bd':older?'#ded0bb':'#b7c9ce';
      for(const f of fs){
        const w=f.w,g=ground(f,0,.05),y=raised?(id===14298231?14.3:b.basePD):Math.max(g,b.basePD);
        const low=raised?y-.08:Math.min(ground(f,-w*.5,0),ground(f,w*.5,0),g,b.basePD)-.9;
        if(top<=low)continue;
        rect(m,f,0,low,w,top-low,0,w<1.5?trim:wall);
        if(w<1.7||top-y<.7)continue;
        const first=y+(raised?.48:campus?4.3:4.79);
        const h=top-first-(plaza?3.6:1.16);
        if(h>1.05){
          windows(f,first,h,id,glass,campus?1.76:factory?1.98:plaza?1.8:older?2.43:2.16);
          if(far){
            if(w>6)rect(m,f,0,top-(plaza?3.4:.7),w,plaza?2.8:.54,.084,trim);
            continue;
          }
          if(w<4.6)continue;
          const n=Math.ceil(w/(plaza?4.85:hotel?5.6:7.9));
          for(let i=0;i<=n;i++){
            const u=(i/n-.5)*(w-.44);
            if(plaza)block(m,f,u,first-.21,.61,h+.69,.065,.36,i>0&&i<n?trim:wall);
            else rect(m,f,u,first-.21,campus?.46:.34,h+.69,.091,i>0&&i<n?trim:wall);
          }
          if(w>5){
            const floors=Math.max(1,Math.round(h/3.1)),step=h/floors;
            for(let i=factory||campus?1:4;i<floors;i+=factory||campus?1:4){
              stripe(f,first+i*step,older||campus?wall:trim,w,.23,.28);
            }
            if(older&&!far&&h>19&&w>12){
              for(let i=1;i<n;i+=2){
                const u=(i/n-.5)*(w-.44);
                rect(m,f,u,first,1.25,h,.18,trim);
                for(let j=1;j<floors;j++)rect(m,f,u,first+step*j-1.2,1,.72,.35,slate);
              }
            }
            if(plaza&&raised){
              stripe(f,top-3.6,trim,w,2.86,.24);
              if(w>30)sign(f,0,top-2.2,.32,20,2.27,'香港商業中心','HONG KONG PLAZA',cream,red);
            }
          }
        }
        if(w>4)stripe(f,top-.56,trim,w,.42,.27);
        if(far||raised||w<3||top-y<4.33)continue;
        if(f===front){
          const width=Math.min(w-.52,plaza?16:hotel?10.5:11.4);
          entrance(f,y,0,width,plaza?'購物中心':info[0],plaza?'SHOPPING ARCADE':info[1],plaza?blue:campus?red:hotel?ink:jade);
          if(id===14218248){
            for(const s of [-1,1]){
              block(m,f,s*(width*.5+.56),y-.45,1.14,6.21,.44,.88,'#aa5f46',cream);
              block(m,f,s*(width*.5+.56),y+5.76,1.34,.24,.26,1.25,cream);
            }
            block(m,f,0,y+4.86,width+.2,.49,.15,1.22,cream);
          }
          if(w>width+4){
            const sw=(w-width)/2-.45;
            for(const s of [-1,1]){
              const u=s*(w+width)/4;
              rect(m,f,u,y-.47,sw,4.78,.12,ink);
              for(let t=0;t<Math.floor(sw/2.4);t++){
                const v=u-sw/2+1.34+t*2.4;
                rect(m,f,v,y+.3,2.15,2.89,.17,'#517078');
                light(f,v,y+3.12,2.15,.26,.21);
              }
              block(m,f,u,y+3.38,sw,.48,.13,.81,trim);
              if(sw>7&&!hotel&&!campus&&!dock){
                const count=Math.floor(sw/5.4),step=sw/count;
                for(let j=0;j<count;j++){
                  const a=u+(j+.5-count/2)*step,[title,en,color]=shops[(id+j+s+1)%shops.length];
                  panel(f,a,y+3.55,.96,step-.23,.96,title,en,color);
                  rect(m,f,a,y+1.06,step-.12,.14,.235,cream);
                  rect(m,f,a-step*.28,y+.26,step*.3,2.54,.24,dark);
                }
              }
            }
          }
          if(plaza&&top-y>9){
            block(m,f,0,y+5.26,Math.min(21,w-.11),2.81,.24,.48,cream);
            sign(f,0,y+6.71,.74,Math.min(w-.41,18),2.4,info[0],info[1],cream,red);
            for(const s of [-1,1])block(m,f,s*(width/2+.28),y-.76,.54,6,.19,.56,trim);
          }
          if(hotel&&top-y>10){
            for(const s of [-1,1])for(let i=0;i<3;i++)rect(m,f,s*(width/2+.27+i*.29),y,.16,top-y-.65,.35,'#ccad71');
            stripe(f,y+4.91,'#b99762',width+1,.14,.38);
          }
        }else if(!campus&&!dock&&w>5.2&&Math.abs(g-y)<1){
          row(f,y,id+Math.round(w),trim,factory);
        }
      }
      roof(m,b,top,commercial?slate:'#97998e');
      if(!far&&raised&&top>65){
        const f=fs.reduce((a,b)=>a.w>b.w?a:b);
        if(f.w>9){
          box(f,0,top-.17,f.w*.58,plaza?4.12:2.32,-6.5,5,trim,wall);
          if(!far)for(let j=-1;j<=1;j++)box(f,j*1.41,top+.18,1.15,1.02,-8,1.21,silver,slate);
        }
      }
    }
    function warehouse(b,fs,tram){
      const id=b.id,top=b.top,upper=b.base>0,small=id===14099854;
      const front=closest(fs,...(tram?[-3331,811]:id===14255371?[-3354,824]:id===14255376?[-3508,866]:[-3410,837]));
      const body=tram?'#d6d3b7':upper?'#c1d6cd':'#afafa0',trim=tram?jade:upper?'#448284':'#78634e';
      for(const f of fs){
        const w=f.w,base=b.basePD-.17;
        rect(m,f,0,base,w,top-base,0,body);
        if(w<3)continue;
        stripe(f,top-.7,trim,w,.52,.28);
        if(w<5)continue;
        const n=Math.max(1,Math.round(w/(tram?5.2:8.6))),p=w/n;
        const door=upper?base+1.4:Math.min(ground(f,0,.3),base+.65);
        const h=upper?3.6:Math.min(5.68,top-1.31-door);
        if(h<1)continue;
        rect(m,f,0,door,w-.28,h,.05,ink);
        if(top>door+h+2.85){
          rect(m,f,0,door+h+.95,w-.55,top-door-h-2.16,.05,'#446166');
          stripe(f,door+h+.42,trim,w,.29,.4);
        }
        if(far)continue;
        for(let i=0;i<n;i++){
          const u=(i+.5-n*.5)*p;
          rect(m,f,u-p/2+.22,base,.49,top-base-.7,.29,body);
          if(upper){
            for(let j=-1;j<=1;j++)rect(m,f,u+j*p*.23,door+.19,p*.214,h-.27,.095,'#658688');
            for(let j=0;j<3;j++)rect(m,f,u,door+j*.56,p-.57,.14,.16,silver);
          }else if((i+id)%3){
            rect(m,f,u,door,p-.84,h-.36,.092,tram?'#4f7165':'#778782');
            for(let j=1;j<6;j++)rect(m,f,u,door+j*h/6,p-.83,.08,.125,slate);
          }else{
            light(f,u,door+h-.39,p-.76,.19,.14);
            if(!tram&&w>28&&w<175&&i<10){
              for(let j=0;j<3;j++)crate(f,u-1.44+j*1.27,door+.96,.17,[jade,saffron,red][j]);
            }
          }
          if(!upper)rect(m,f,u-p/2+.22,door+.6,.52,1.07,.32,saffron);
        }
        if(f===front&&!small){
          const label=tram?['屈地街電車廠','WHITTY STREET TRAM DEPOT']:id===14255371?['水果批發市場','FRUIT WHOLESALE MARKET']:
            id===14255376?['蔬菜批發市場','VEGETABLE WHOLESALE MARKET']:id===14171998?['市場辦事處','MARKET OFFICE']:['西區副食品批發市場','WESTERN WHOLESALE FOOD MARKET'];
          panel(f,0,top-(upper?1.98:1.48),.46,Math.min(w-.3,tram?18:24),upper?2.55:1.98,...label,tram?jade:blue);
        }
      }
      roof(m,b,top,tram?'#abb7ac':'#97aaa2');
      if(id===14094121||id===14255371||id===14255376){
        const [x,z]=tram?[-3324,848]:id===14255371?[-3368,739]:[-3529,782];
        const f=plane(x,z,.259,.966,50),n=tram?3:6,r=tram?3:8;
        for(let i=0;i<n;i++){
          const d=(i-(n-1)/2)*r;
          box(f,0,top-.09,tram?41:60,.67,d-1.14,2.28,slate,silver);
          ledge(m,f,0,top+.6,tram?36:54,d+.86,cream,d-.86);
        }
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      m=init();
      const k=ids.get(b.id),fs=faces(b.p);
      if(k==='market')municipal(b,fs);
      else if(k==='station'||k==='cabin')station(b,fs,k==='cabin');
      else if(k==='shed'||k==='food')warehouse(b,fs,k==='shed');
      else street(b,fs,k);
      return true;
    }
    // Stored double-deck cars on sidings only. Keep both operational depot
    // tracks and the turnaround free for the moving trams in trams.js.
    function parked(x,z,c){
      const f=plane(x,z,.259,.966,9),y=height(x,z)+.05;
      if(!far)for(const i of [-1,1]){
        box(f,i*2.5,y-.13,1.41,.72,-.88,1.76,ink);
      }
      box(f,0,y+.43,8.68,3.73,-1.015,2.03,c,cream);
      if(far)return;
      box(f,0,y+4.16,8.89,.16,-1.09,2.18,cream,slate);
      for(const s of [-1,1]){
        const side=plane(x,z,s*.259,s*.966,9);
        const end=plane(x+4.34*s*.966,z-4.34*s*.259,s*.966,-s*.259,2);
        for(const level of [1.09,2.91]){
          rect(m,side,0,y+level,8.37,1.01,1.033,ink);
          rect(m,end,0,y+level,1.79,1.03,.018,ink);
          rect(m,end,0,y+level,.09,1.03,.04,cream);
          rect(m,side,0,y+level+.7,8.37,.048,1.045,silver);
          rect(m,end,0,y+level+.7,1.79,.05,.045,silver);
          if(level>2)light(side,0,y+level+.9,8.28,.06,1.05);
          for(let i=-4;i<=4;i++)rect(m,side,i*.919,y+level,.082,1.02,1.051,cream);
        }
        rect(m,side,0,y+2.44,8.66,.115,1.06,cream);
        rect(m,side,3.31,y+.5,1.32,1.82,1.064,ink);
        for(const i of [-1,1])rect(m,side,3.31+i*.32,y+.65,.54,1.55,1.078,'#405b60');
        for(const i of [-1,1])rect(m,end,i*.69,y+.61,.22,.17,.07,saffron);
        rect(m,end,0,y+.68,.34,.25,.042,cream);
        sign(end,0,y+2.55,.04,1.4,.44,'回廠','',ink);
      }
      beam(f,0,y+4.3,0,3.3,y+5.62,0,.044,ink);
    }
    function yard(){
      for(const [x,z,c] of [[-3472,874.3,jade],[-3450,868.35,blue],[-3425,861.5,jade],[-3405,856.1,'#b24432'],
          [-3461,875.05,saffron],[-3439,869.2,jade],[-3414,862.5,jade],[-3449,878.4,'#9b3c32'],[-3429,873.1,blue],[-3407,867.26,saffron]])parked(x,z,c);
      if(far)return;
      const f=plane(-3454,874,.259,.966,134);
      for(const d of [-4.58,-.81,5.72]){
        for(const n of [-1,1])for(let j=-3;j<3;j++){
          const a=j*20,b=a+20,v=d+n*.54;
          beam(f,a,ground(f,a,v)+.04,v,b,ground(f,b,v)+.04,v,.054,slate);
        }
        for(const j of [-1,0,1])beam(f,j*40-20,10.64,d,j*40+20,10.64,d,.033,ink);
      }
      for(const u of [-58,-18,22,58]){
        for(const d of [-8,8])post(f,u,11,d,.18,slate);
        box(f,u,10.69,.17,.16,-8.2,16.4,slate);
      }
    }
    function loading(x,z){
      const f=plane(x,z,.259,.966,32);
      for(const s of [-1,1]){
        const u=10*s;
        post(f,u,13.1,1.9,1,tile);
        for(let j=0;j<4;j++)rect(m,f,u,5.82+j*.42,1.04,.21,2.415,j%2?saffron:ink);
      }
      box(f,0,11.4,22.4,2.54,1,1.87,jade,cream);
      sign(f,0,12.65,2.91,19.5,2.4,'西區副食品批發市場','WESTERN WHOLESALE FOOD MARKET',jade);
      for(const u of [-7,0,7])light(f,u,11.31,2.9,.15,2.91);
    }
    function bench(f,u,y,d,w=3){
      for(const i of [-1,1])box(f,u+i*w*.38,y-.25,.16,.73,d,.61,slate);
      box(f,u,y+.42,w,.13,d,.71,wood);
      box(f,u,y+.61,w,.31,d,.09,wood);
    }
    function streetLamp(f,u,y,d){
      box(f,u,y-.5,.13,4.3,d,.13,slate);
      box(f,u,y+3.72,.86,.24,d-.28,.69,ink);
      light(f,u,y+3.68,.8,.18,d+.43);
    }
    function park(x,z,k){
      const hill=k==='hill',garden=k==='garden',n=hill?5:garden?3:2;
      const f=hill?plane(x,z,.973,.229,38):garden?plane(x,z,-.203,.979,20):plane(x,z,-.966,.259,12);
      const step=hill?7.23:5.85;
      for(let i=0;i<n;i++){
        const u=(i-(n-1)/2)*step,y=ground(f,u,0)+.17;
        box(f,u,y-1.29,step-.1,1.29,-1.42,2.38,i%2?'#b69874':'#bdb7a5');
        if(i!==1||hill)bench(f,u,y,-.67);
        if(i%2===0)streetLamp(f,u-2.18,y,-1);
        if(far)continue;
        for(const s of [-1,1]){
          box(f,u+1.78*s,y-.31,.82,.92,-.8,1.23,wood);
          box(f,u+1.78*s,y+.59,.91,.39,-.8,1.34,jade);
        }
      }
      if(garden){
        const y=ground(f,0,0)+.22;
        for(const u of [-1,1])post(f,u,y+2.21,-.65,.14,red);
        box(f,0,y+1.15,2.28,.19,-1.21,1.65,red);
        box(f,0,y+2.28,2.5,.19,-1.29,1.73,saffron);
        for(const d of [-.98,.25])beam(f,1,y+1.28,d,2.65,y+.2,d,.08,sky);
      }
      const u=hill?-14:garden?-5.9:-2.9,y=ground(f,u,0);
      for(const s of [-1,1])post(f,u+s*1.06,y+2.46,-1.1,.11,slate);
      panel(f,u,y+2.14,-1.05,3.4,.87,...(hill?['山道天橋底休憩處','HILL ROAD']:garden?['加倫臺兒童遊樂場','CLARENCE TERRACE']:['豐物道休憩處','FUNG MAT ROAD']));
    }
    // Four reused piers. Longitudinal axis d points inland, the shore path
    // remains open between the southern ends. The crane is fixed scenery.
    function waterfront(x,z,k){
      const f=plane(x,z,.259,.966,15),y=4.82;
      if(k==='quay'){
        if(far){
          box(f,0,y-1.1,99.61,1.1,-3.64,6.3,'#c5b699',slate);
          return;
        }
        for(let j=-3;j<=3;j++){
          const u=j*14.23;
          box(f,u,y-1.21,14.225,1.21,-3.64,6.3,'#c5b699',slate);
          if(j%2===0){bench(f,u,y,1.25);streetLamp(f,u+2.6,y,1.6);}
          if(Math.abs(x+u*.966+3590)>16&&Math.abs(x+u*.966+3503)>16&&Math.abs(x+u*.966+3397)>16&&Math.abs(x+u*.966+3260)>16)
            rail(f,u,y,-3.34,14.2);
        }
        return;
      }
      const number=Number(k.at(-1)),end=number===4?12:19;
      box(f,0,-.23,15.19,y+.23,-end,21+end,'#a4aaa0',slate);
      box(f,0,y,15.24,.13,-end,21+end,'#cdb996',cream);
      const deck=y+.13;
      if(!far)for(const s of [-1,1]){
        const side=plane(x+s*7.38*.966,z-s*7.38*.259,s*.966,-s*.259,40);
        rail(side,-s*(20-end)/2,deck,0,end+20,1.14);
        for(let i=-1;i<=1;i++){
          bench(f,s*5.58,deck,i*9);
          streetLamp(f,s*6.8,deck,i*10);
        }
        if(number===4)rail(f,5.12*s,deck,-end+.2,4.65);
      }
      if(far&&number!==3)return;
      if(number!==4)rail(f,0,deck,-end+.2,14.85);
      if(number===1){
        // Low barge-shaped play deck, mast, ladder and slide.
        box(f,0,deck,9,.12,-14,29,'#568992');
        box(f,0,deck+.11,6.74,.7,-5,11,red);
        box(f,0,deck+.79,6.78,.86,-5,11,blue,cream);
        for(const s of [-1,1]){
          box(f,s*2.4,deck+1.6,.22,3,-2,.22,saffron);
          beam(f,s*1.5,deck+1.7,6,s*1.5,deck+.21,10,.12,saffron);
        }
        box(f,0,deck+1.63,3.9,2.3,-4,3.6,jade,cream);
        box(f,0,deck+3.88,4.6,.23,-4.4,4.46,saffron);
        for(let i=-1;i<=1;i++)rect(m,f,i*1.14,deck+2.55,.87,.99,-.38,sky);
        m.quad(f.at(-1.5,deck+1.65,6),f.at(1.5,deck+1.65,6),f.at(1.5,deck+.13,10),f.at(-1.5,deck+.13,10),saffron);
      }else if(number===2){
        for(let i=-2;i<=2;i++){
          box(f,i*2.47,deck,2.25,.075,-16,28,'#ae916d');
          box(f,i*2.47,deck,.21,.84,-17.3,.21,slate);
        }
      }else if(number===3){
        box(f,0,deck,10.4,.13,-15,30,'#6e9243');
        box(f,0,deck+.11,2.64,.62,-7,3.4,slate);
        box(f,0,deck+.69,1.34,4.8,-6.4,1.7,'#d8a338');
        box(f,0,deck+4.84,3,1.22,-7,3,'#dd9635');
        for(const s of [-1,1]){
          const u=s*.61;
          beam(f,u,deck+5.44,-6,u,deck+10.85,-13.4,.17,saffron);
          beam(f,u,deck+6,-4.5,u,deck+10.85,-13.4,.1,wood);
          beam(f,u,deck+5.3,-5,u,deck+8,-5.4,.085,slate);
          beam(f,u,deck+8,-5.4,u,deck+10.86,-13.4,.05,ink);
        }
        box(f,0,deck+10.73,1.55,.36,-13.54,.41,slate);
        box(f,0,deck+7.04,.08,3.7,-13.44,.08,ink);
        box(f,0,deck+6.7,.44,.44,-13.62,.44,saffron);
      }else{
        for(let j=0;j<8;j++)box(f,1.3,deck-2.11,2.34,2.1-j*.24,-12.61-j*.59,.59,'#acac99');
        for(const u of [-2.76,-.28]){
          beam(f,u,deck,-12,u,deck-1.86,-16.82,.13,slate);
          beam(f,u,deck+1,-12,u,deck-.86,-16.82,.066,slate);
        }
        m.quad(f.at(-2.76,deck,-12),f.at(-.28,deck,-12),f.at(-.28,deck-1.86,-16.82),f.at(-2.76,deck-1.86,-16.82),silver);
      }
      box(f,-5.4,deck,.26,2.3,16,.26,slate);
      panel(f,-5.4,deck+2.11,16.28,2.56,.88,number+' 號碼頭','PIER '+number,blue);
    }
    function detail([x,z,k]){
      if(far&&k!=='yard'&&k!=='quay'&&!k.startsWith('pier'))return;
      if(k==='yard')yard();
      else if(k==='loading')loading(x,z);
      else if(k==='store'){
        const f=plane(x,z,.259,.966,22);
        for(let i=-1;i<=1;i++){
          const y=ground(f,i*7,0);
          box(f,i*7,y-.44,6.22,2.65,-1.4,2.71,[red,jade,blue][i+1],tile);
          if(!far)for(let j=-6;j<=6;j++)rect(m,f,i*7+j*.45,y+.1,.065,1.92,1.33,silver);
        }
      }else if(k==='tramgate'){
        const f=plane(x,z,-.79,.613,4),u=-6.6;
        for(const s of [-1,1])post(f,u+s*1.43,8.13,0,.16,slate);
        panel(f,u,7.6,.16,3.84,1.18,'香港電車','HONG KONG TRAMWAYS',jade);
      }else if(k==='hill'||k==='garden'||k==='rest')park(x,z,k);
      else waterfront(x,z,k);
    }
    function finish(rows){
      if(rows)for(const row of rows){m=init();detail(row);}
      finishKit();
    }
    return {draw,finish};
  }
  return {batch,owns,replaces,allot,clearTree,exit};
})();
