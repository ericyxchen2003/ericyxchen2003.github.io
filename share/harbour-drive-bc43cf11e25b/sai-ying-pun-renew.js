// Sai Ying Pun. Keep the surveyed walls, podiums and traffic clearances.
// Everything below is static and shares the western district's material batches.
window.HKSaiYingPun=(()=>{
  const stock={
    westPoint:[14269707,14218286],
    arcade:[14097969],complex:[14037200,14171832],brick:[14303419,14097962,14100944,14122134,14123210,14087006],
    church:[14093969],market:[14106313,14102236],railway:[14338356,14007206,14008651,14168029,14008292],
    civic:[14124513,14106314,14111633,14124274,14043827,14247065,14217075,14073385,14123021,14124512,14108719,14112914,14087076],
    health:[14065917,14102235,14173331],sports:[14238817,14321156,14260368],
    herbs:[14283236,14172940],podium:[14012717,14226744,14084752,14274295,14076340,14113559,14136067,14114871,14236597,14230909,14310597,14236391],
    towers:[14338808,14122637,14054001,14054060,14274294,14257997,14162958,14309098,14241949,14321018,14172230,14172231,14172457,14173151,14172233,14261007,14284822]
  };
  // Street-side reference lines for the narrow shophouses, from north to south.
  const rows=[
    [[14100683,894.4],[14100686,894.5],[14100724,894.8],[14100638,886.5],[14100635,886.8],[14100636,887.7],[14242450,889.1],[14100575,889.6],[14100771,898.5],[14100772,898.7],[14258835,899.4],[14122857,892.2],[14122369,900.8],[14213803,901.1],[14106727,893.4],[14121954,903.8],[14121955,905.9],[14122063,906.6],[14252063,908.3]],
    [[14223633,1042.1],[14100897,1042.3],[14007295,1043.0],[14102234,1044.1],[14089900,1045.3],[14218029,1045.3],[14089844,1047.3],[14102231,1047.7],[14223866,1050.9],[14122064,1051.2],[14122069,1051.5],[14112050,1051.8],[14223862,1052.0],[14081874,1052.3],[14080908,1042.1]],
    [[14007298,1080.7],[14100943,1072.6],[14088767,1094.5],[14100882,1082.6],[14007346,1082.8],[14094023,1082.9],[14007292,1083.1],[14088766,1083.3],[14223858,1090.3],[14081875,1094.1]],
    [[14229129,1139.6],[14280832,1146.0],[14121405,1147.0],[14222501,1148.0],[14222498,1149.2],[14081921,1150.2],[14222264,1150.4]],
    [[14230166,1193.1],[14170889,1194.7],[14099155,1196.3],[14217776,1197.4],[14247061,1197.9],[14218505,1200.9],[14084821,1201.3],[14217526,1201.6],[14097901,1202.3],[14217300,1203.3],[14217519,1203.4],[14217312,1203.7],[14217299,1203.8],[14218510,1204.0]]
  ];
  const shops=new Map(rows.flatMap((row,k)=>row.map(([id,z])=>[id,[k,z]])));
  const ids=new Map(Object.entries(stock).flatMap(([k,list])=>list.map(id=>[id,k])));
  const owns=id=>ids.has(id)||shops.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const gates=[
    [14338356,-2936.44,929.5,'B3'],[14007206,-2906.28,1084.34,'B2'],[14007206,-2905.54,1059.08,'B1'],
    [14008651,-2746.07,1269.49,'C'],[14168029,-2656.52,912.68,'A2'],[14008292,-2631.04,986.5,'A1']
  ];
  const exit=(x,z,ref)=>gates.some(([,a,b,k])=>k===ref&&Math.hypot(a-x,b-z)<1);
  const sites=[
    [-3072,956,'quarters'],
    [-2860.4,1151.8,'cover',-2862,1194.9,2.6],[-2860.5,1209,'cover',-2861.4,1227.3,2.6],
    [-2863.15,1235.4,'cover',-2864.15,1261.3,4.9],[-2681,1107,'wall'],[-2652,1202,'park'],
    [-2788.7,950,'site'],[-3135,1160,'rose'],[-2850,610,'walk'],[-2930,598,'walk'],[-3050,606,'walk']
  ];
  function allot(stream){for(const s of sites)(stream.bucket(s[0],s[1]).sypSites??=[]).push(s);}
  function clearTree(x,z){
    return x>-2867&&x<-2857&&z>1150&&z<1263||gates.some(([,a,b])=>Math.hypot(x-a,z-b)<3.5);
  }
  const labels={
    14124513:[-2318,1361,'中西區聖安多尼學校','C&W District St. Anthony’s School'],
    14012717:[-3384,930,'維港峰','UPTON'],14226744:[-3022,1245,'明德山','KING’S HILL'],
    14037200:[-2670,1208,'西營盤社區綜合大樓','Community Complex'],
    14303419:[-2747,1205,'舊華人精神病院','Chinese Block'],14122134:[-2987,1142,'西約華人公立醫局','Western Public Dispensary'],
    14123210:[-3037,1315,'英皇書院',"King’s College"],14087006:[-3012,1326,'禮賢會香港堂','Rhenish Church'],
    14106314:[-2993,1086,'第二街公共浴室','Public Bathhouse'],14111633:[-3094,1110,'西營盤郵政局','Sai Ying Pun Post Office'],
    14124274:[-2687,1305,'般咸道官立小學','Bonham Road Government Primary School'],
    14043827:[-2545,1214,'戴麟趾康復中心南翼','David Trench Rehabilitation Centre'],
    14247065:[-3134,1194,'明愛凌月仙幼稚園','Caritas Kindergarten'],14217075:[-3102,1164,'李陞小學','Li Sing Primary School'],
    14073385:[-3248,1265,'聖保羅書院',"St Paul’s College"],14108719:[-2683,1413,'聖士提反女子中學',"St Stephen’s Girls’ College"],
    14112914:[-2511,1131,'樂善堂梁銶琚書院','LST Leung Kau Kui College'],14087076:[-3034,1376,'聖嘉勒小學',"St Clare’s Primary School"],
    14065917:[-2711,1072,'菲臘牙科醫院','Prince Philip Dental Hospital'],14102235:[-2622,1098,'贊育醫院','Tsan Yuk Hospital'],
    14173331:[-2540,1031,'西營盤賽馬會分科診療所','Sai Ying Pun Jockey Club Polyclinic'],
    14238817:[-2725,708,'中山紀念公園體育館','Sun Yat Sen Memorial Park Sports Centre'],
    14260368:[-2641,718,'中山紀念公園游泳池','Sun Yat Sen Memorial Park Swimming Pool'],
    14084752:[-2775,1050,'縉城峰','Island Crest'],14274295:[-2965,943,'藝里坊','ArtLane'],14076340:[-2965,941,'藝里坊','ArtLane'],
    14113559:[-2942,1143,'星鑽','The Nova'],14136067:[-3037,1195,'KENSINGTON HILL','高街'],
    14114871:[-2785,962,'薈臻','The Met. Sublime'],14236597:[-2596,964,'西浦','SOHO 189'],
    14230909:[-2920,814,'高樂花園','Connaught Garden'],14310597:[-3056,898,'均益大廈第三期','Kwan Yick Building III'],
    14236391:[-2731,1011,'華美達海景酒店','Ramada Harbour View'],14284822:[-2981,1142,'救恩學校','Kau Yan School']
  };
  const ivory='#f0e2c7',cream='#d7c5a6',slate='#505858',ink='#263a40',blue='#416475',jade='#17635e',
    brick='#9e5040',stone='#a39986',gold='#dfa952',rust='#943f32',tile='#cfdbd5';
  function batch(group,signs,height,far=false){
    const {init,finishKit,light,sign,box,ground,post,entrance,closest,windows,rail,faces,rect,ledge,roof,block,plane}=
      HKKennedyRenew.streetKit(group,signs,height,far,'西營盤');
    let m;
    function circle(f,u,y,d,r,c,n=14){
      const p=a=>f.at(u+r*Math.cos(a),y+r*Math.sin(a),d);
      for(let i=0;i<n;i++)m.tri(f.at(u,y,d),p(i*2*Math.PI/n),p((i+1)*2*Math.PI/n),c);
    }
    function beam(f,u,y,d,v,h,e,r,c){
      const a=new THREE.Vector3(...f.at(u,y,d)),b=new THREE.Vector3(...f.at(v,h,e));
      const dir=b.clone().sub(a).normalize();
      const l=dir.clone().cross(Math.abs(dir.y)>.96?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0)).normalize();
      const n=dir.clone().cross(l);
      const pt=(p,i)=>p.clone().addScaledVector(l,i%3===0?r:-r).addScaledVector(n,i>=2?r:-r).toArray();
      for(let i=0;i<4;i++){const j=(i+1)%4;m.quad(pt(a,i),pt(a,j),pt(b,j),pt(b,i),c);}
    }
    // Arches have a recessed window wall and individual voussoirs. The
    // horizontal string courses stay level across High Street's gradient.
    function arcade(f,top,base){
      const w=f.w;
      if(w<3.5||f.nz>0.3||w>50){rect(m,f,0,base,w,top-base,0,stone);return;}
      const bottom=top-11.48,n=Math.max(1,Math.round(w/4.7)),pitch=w/n,r=pitch*.408;
      rect(m,f,0,base,w,top-base,-.46,slate);
      block(m,f,0,base,w,bottom-base,-.48,.57,stone);
      for(let k=0;k<2;k++){
        const y=bottom+k*5.57,h=y+5.32,cy=h-r-.47;
        for(let i=0;i<n;i++){
          const u=(i+.5-n*.5)*pitch;
          if(!far){
            rect(m,f,u,y+.2,r*1.68,3.91,-.42,ink);
            for(let j=-1;j<=1;j++){
              rect(m,f,u+j*r*.5,y+.5,r*.42,2.85,-.39,blue);
              if((i+j+k+2)%3)light(f,u+j*r*.5,y+1.55,r*.38,1.65,-.37);
              rect(m,f,u+j*r*.5,y+2.63,r*.44,.08,-.36,ink);
            }
          }
          const pt=(a,R,d)=>f.at(u+Math.cos(a)*R,cy+Math.sin(a)*R,d);
          const count=far?4:11;
          for(let j=0;j<count;j++){
            const a=Math.PI*j/count,b=Math.PI*(j+1)/count;
            m.quad(pt(a,r,.13),pt(b,r,.13),f.at(u+r*Math.cos(b),h,.13),f.at(u+r*Math.cos(a),h,.13),stone);
            if(!far){
              m.quad(pt(a,r,.18),pt(b,r,.18),pt(b,r,-.47),pt(a,r,-.47),'#716c63');
              const R=r+(j===5?.45:.29);
              m.quad(pt(a+.007,r,.19),pt(b-.007,r,.19),pt(b-.007,R,.19),pt(a+.007,R,.19),j===5?ivory:j%2?'#cabcaa':'#b6aa97');
            }
          }
          if(!far){
            for(let j=-5;j<=5;j++)rect(m,f,u+j*r*.17,y+.1,.096,.8,.03,cream);
            block(m,f,u,y+.85,2*r,.16,-.11,.28,ivory);
          }
        }
        for(let i=0;i<=n;i++){
          const w0=(pitch-2*r)*(i===0||i===n?.5:1),u=(i-n*.5)*pitch+(i===0?w0/2:i===n?-w0/2:0);
          block(m,f,u,y,w0,h-y,-.48,.61,'#b5a791',stone);
          if(!far){
            for(let j=1;j<=5;j++)rect(m,f,u,y+(cy-y)*j/6,w0,.035,.145,slate);
            block(m,f,u,cy-.17,w0+.24,.23,.13,.19,cream);
          }
        }
        block(m,f,0,h,w,.31,-.48,.82,cream);
      }
      block(m,f,0,top-.64,w+.25,.45,-.45,1.04,'#99503b');
      if(!far){
        block(m,f,0,bottom-.2,w,.21,.1,.2,cream);
        for(let a=bottom-.74;a>base;a-=.6)rect(m,f,0,a,w,.043,.11,'#706e65');
        if(w>35)sign(f,12,bottom-.99,.19,5.9,.94,'舊精神病院正立面','Old Mental Hospital',slate);
      }
    }
    function gable(f,y,length,rise,c){
      const w=f.w/2+.32;
      for(const a of [-w,w]){
        m.quad(f.at(a,y,.39),f.at(0,y+rise,.39),f.at(0,y+rise,-length),f.at(a,y,-length),c);
        if(!far)for(let j=0;j<8;j++){
          const x=a*(1-j/8),Y=y+rise*j/8;
          beam(f,x,Y,.38,x,Y,-length,.044,'#783e34');
        }
      }
      for(const d of [.32,-length+.09])m.tri(f.at(-w,y,d),f.at(w,y,d),f.at(0,y+rise,d),brick);
      beam(f,0,y+rise,.44,0,y+rise,-length,.14,'#71382d');
    }
    function heritage(b,fs,front,top){
      const hospital=b.id===14100944,college=b.id===14123210;
      for(const f of fs){
        const w=f.w;
        if(w<2.3)continue;
        const bottom=ground(f,0,.12),pitch=hospital?4.7:4.05;
        block(m,f,0,top-.57,w,.44,0,.38,ivory,cream);
        // Only model stone surrounds on visible street elevations. Courtyards
        // and the inaccessible return walls use the same atlas as housing.
        const detail=hospital||f===front||college&&(f.nz>.7||f.at(0,0,1)[0]-f.at(0,0,0)[0]>.75);
        if(far||!detail||w<3.8){
          windows(f,bottom+1,top-bottom-2,b.id,'#b69888',3.2);
          if(!far)for(let Y=top-pitch;Y>bottom;Y-=pitch)rect(m,f,0,Y,w,.24,.09,cream);
          continue;
        }
        const n=Math.max(1,Math.round(w/3.2)),step=w/n;
        for(let y=top-pitch;y>bottom-2;y-=pitch){
          rect(m,f,0,y,w,.23,.04,cream);
          for(let i=0;i<n;i++){
            const u=(i+.5-n/2)*step,R=Math.min(1.75,step*.62);
            if(hospital&&f===front&&Math.abs(u)<3.5&&y<bottom+6)continue;
            rect(m,f,u,y+.75,R+.3,2.84,.06,cream);
            rect(m,f,u,y+.85,R,2.6,.08,ink);
            for(const v of [-.24,.24]){
              rect(m,f,u+v*R,y+.92,R*.405,2.4,.11,blue);
              if((i+b.id+Math.floor(y))%4===1)light(f,u+v*R,y+.94,R*.4,2.34,.12);
            }
            for(const h of [1.9,2.83])rect(m,f,u,y+h,R,.094,.14,ivory);
            rect(m,f,u,y+.65,R+.46,.17,.17,ivory);
            rect(m,f,u,y+3.46,R+.55,.24,.17,ivory);
          }
        }
        if(hospital||college&&w>=10){
          for(const a of [-1,1])for(let y=top-.99,i=0;y>bottom-1;y-=.63,i++){
            const width=i%2?.48:.31;
            rect(m,f,a*(w-width)/2,y,width,.57,.077,cream);
          }
        }
      }
      if(hospital){
        gable(fs[2],top,34.8,2.38,'#8d4334');
        if(far)return;
        const y=ground(front,0,1);
        block(m,front,0,y-1.3,8,6.87,.01,.24,'#b4a58d');
        block(m,front,0,y-.6,4.35,4.6,.26,.13,ink);
        for(const a of [-1,1]){
          block(m,front,a*.97,y,1.85,3.48,.41,.04,'#593b30');
          for(let j=0;j<3;j++)rect(m,front,a*.98,y+.23+j,1.46,.77,.48,'#714c3b');
          block(m,front,a*3.44,y-.67,.81,5.45,.26,.64,cream);
          for(const h of [.05,4.32])block(m,front,a*3.44,y+h,1.12,.39,.26,.81,ivory);
          if(!far)for(const [i,ch] of [...(a<0?'保赤以為懷':'好生之謂德')].entries())
            sign(front,a*2.58,y+3.66-i*.68,.37,1,.67,ch,'','#574135','#f2d388');
        }
        block(m,front,0,y+4.51,8.4,1.48,.24,.77,ivory);
        block(m,front,0,y+5.99,8.84,.26,.1,1.13,cream);
        sign(front,0,y+5.23,1.04,4.6,1.24,'贊 育 醫 院','TSAN YUK HOSPITAL','#634638','#f6db93');
        light(front,0,y+3.66,3.91,.26,.43);
        for(let i=0;i<4;i++)box(front,0,y-.16*(i+1),5.25,.17,.28+i*.28,.3,stone);
      }else if(college){
        // The portico follows the five surveyed chords round the corner.
        const base=height(-3037.6,1307.5),cap=base+6.46;
        for(const f of fs){
          const [x,,z]=f.at(0,0,0);
          if(x< -3044||x> -3034||z<1300||z>1311)continue;
          block(m,f,0,cap,f.w+.46,.51,-.07,1.49,ivory,cream);
          if(far)continue;
          const y=ground(f,0,.92)-.28;
          const ring=(j,Y,r)=>f.at(r*Math.cos(j*Math.PI/4),Y,.92+r*Math.sin(j*Math.PI/4));
          for(let j=0;j<8;j++)for(const [lo,hi,r] of [[y,y+.79,.35],[y+.79,cap-.57,.22],[cap-.57,cap,.35]])
            m.quad(ring(j,lo,r),ring(j+1,lo,r),ring(j+1,hi,r),ring(j,hi,r),ivory);
          block(m,f,0,y,f.w-.1,5.68,.07,.17,brick);
          if(f.w>2.5){
            const r=f.w*.36;
            circle(f,0,base+3.28,.26,r,ink,16);
            rect(m,f,0,y,r*2,base+3.29-y,.27,ink);
            for(let j=-4;j<=4;j++)rect(m,f,j*.211*r,y,.052,base+3.3-y,.31,slate);
            light(f,0,base+3,r*1.74,.09,.29);
          }
        }
        const f=plane(-3037.6,1306.8,.69,.724,9);
        box(f,0,cap-.62,8.26,1.42,.71,.87,cream);
        sign(f,0,cap+.08,1.61,7.88,1.29,'英 皇 書 院','KING’S COLLEGE',rust,ivory);
      }
    }
    function gothic(f,top){
      gable(f,top,28.4,4.95,'#595e57');
      const y=ground(f,0,.3);
      box(f,-3.81,y-1,4.07,65-y,-3.7,4.32,'#9b604c',brick);
      for(let i=0;i<4;i++){
        const w=4.36-.71*i;box(f,-3.81,63.8+i*.71,w,.75,-1.6-w/2,w,i%2?brick:cream);
      }
      for(const Y of [top-.5,top+4,63])block(m,f,-3.81,Y,4.3,.29,.62,.27,ivory);
      for(const x of [-4.66,-3.81,-2.96]){
        rect(m,f,x,58,.56,4,.64,ink);
        if(!far)for(let j=0;j<9;j++)rect(m,f,x,58+j*.44,.59,.082,.68,stone);
      }
      for(const [x,Y] of [[-3.81,66.74],[0,top+4.87]]){
        box(f,x,Y,.21,2.21,.02,.22,ivory);box(f,x,Y+1.22,1.58,.22,.02,.22,ivory);
      }
      for(const [r,d,c] of [[2.04,.34,cream],[1.77,.36,ink],[1.5,.38,blue],[.54,.42,gold]])circle(f,1.64,top-3.8,d,r,c,20);
      if(!far)for(let j=0;j<12;j++){
        const a=j*Math.PI/6;beam(f,1.64,top-3.8,.41,1.64+1.7*Math.cos(a),top-3.8+1.7*Math.sin(a),.41,.064,ivory);
      }
      // Bridge the stepped forecourt to the higher ground on the east.
      if(far)return;
      const landing=39.68;
      box(f,1.7,35.5,8.4,landing-35.5,.01,4.6,stone);
      entrance(f,landing,1.74,5.33,'救 恩 堂','KAU YAN CHURCH',rust);
      for(let i=0;i<13;i++)box(f,1.7,35.55,8.4,landing-35.55-.14*(i+1),4.61+i*.33,.33,i%2?cream:stone);
      for(const a of [-2.38,5.77]){
        beam(f,a,landing+1,.4,a,landing+1,4.58,.06,slate);
        beam(f,a,landing+1,4.58,a,landing-.8,8.73,.06,slate);
        for(let k=0;k<5;k++)post(f,a,landing+1-.45*Math.max(0,k-2)*2,k*2.09+.4,.081,slate);
      }
      for(const u of [-1.49,4.91]){
        block(m,f,u,landing,.39,11.4,.035,.45,cream);
        block(m,f,u,landing+10.74,.55,.43,.05,.58,ivory);
      }
      for(const u of [-4.52,-3.17]){
        rect(m,f,u,44,.9,6.39,.66,ink);
        rect(m,f,u,44.25,.61,5.97,.7,blue);
        light(f,u,45,.37,3.18,.74);
      }
    }
    function station(f,ref){
      const w=Math.min(9,f.w-.4),y=ground(f,0,.5);
      block(m,f,0,y-1,w,5.36,0,.18,'#287471');
      rect(m,f,0,y-.5,w-1,3.4,.2,ink);
      for(const a of [-1,1]){
        block(m,f,a*(w/2-.38),y-.63,.42,3.69,.2,.25,tile);
        rect(m,f,a*(w/2-1.2),y+.55,.67,1.38,.24,cream);
        rect(m,f,a*(w/2-1.2),y+.77,.56,1.04,.26,blue);
      }
      for(const d of [-.48,.48])block(m,f,d,y-.41,.084,1.4,.27,.42,stone);
      block(m,f,0,y+3.83,w+.35,.24,.15,.72,tile);
      light(f,0,y+2.67,w-.52,.105,.31);
      if(!far&&signs?.quad&&window.HKRailMarks){
        const tag=HKRailMarks.header('西營盤','Sai Ying Pun',ref,w,1.05);
        signs.quad(tag,[f.at(-w/2,y+2.73,.4),f.at(w/2,y+2.73,.4),f.at(w/2,y+3.78,.4),f.at(-w/2,y+3.78,.4)]);
      }
    }
    function market(f,top,open){
      const w=f.w,y=ground(f,0,.18),awning=open?'#ac4032':'#4b6960';
      if(w<6)return;
      block(m,f,0,top-.42,w,.41,.01,.38,cream);
      for(let Y=top-3.36;Y>y+4.88;Y-=3.26){
        rect(m,f,0,Y,w-.48,2.4,.08,ink);
        if(!far)for(let j=0;j<5;j++)rect(m,f,0,Y+.28+j*.44,w-.46,.15,.16,'#a8bcab');
      }
      if(w<12)return;
      if(Math.abs(f.nz)<.75){
        if(!far){
          const n=Math.max(2,Math.round(w/3.45)),span=w/n;
          for(let j=0;j<n;j++){
            const u=(j+.5-n/2)*span,Y=ground(f,u,.15);
            rect(m,f,u,Y-1,span-.18,4.52,.11,open?jade:'#728885');
            for(let k=0;k<6;k++)rect(m,f,u,Y+k*.51,span-.21,.132,.14,slate);
            block(m,f,u,Y+3.48,span,.19,.085,.28,cream);
          }
          sign(f,0,y+4.24,.24,Math.min(w-.5,8.7),1.17,open?'西營盤街市':'正街街市',open?'SAI YING PUN MARKET':'CENTRE STREET MARKET',awning);
        }
        return;
      }
      const span=Math.min(10,w-.8),n=Math.floor(w/3.22),p=(w-.42)/n;
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*p;
        rect(m,f,u,y-.9,p-.25,4.75,.11,open?ink:'#738684');
        if(far)continue;
        if(!open){
          for(let j=1;j<=11;j++)rect(m,f,u,y-.29+j*.32,p-.25,.038,.13,slate);
          continue;
        }
        for(const v of [-.66,.66]){
          rect(m,f,u+v,y+2.88,.044,.89,.33,slate);
          circle(f,u+v,y+2.68,.36,.298,'#eb4734',10);
          light(f,u+v,y+2.51,.37,.121,.38);
        }
        if(Math.abs(u)<1.8)continue;
        block(m,f,u,y-.31,p-.36,1.2,.12,.45,jade);
        for(let j=0;j<3;j++){
          const x=u+(j-1)*p*.26;
          block(m,f,x,y+.85,p*.25,.26,.16,.47,cream);
          for(let k=-1;k<=1;k++)circle(f,x+k*.213,y+1.16,.52,.171,['#739745','#d75433','#eca340'][(i+j)%3],6);
        }
      }
      block(m,f,0,y+3.58,w,.41,.12,.83,awning);
      block(m,f,0,y+4,w,1.63,.08,.36,open?'#327061':jade);
      sign(f,0,y+4.82,.49,span,1.43,open?'西 營 盤 街 市':'正 街 街 市',open?'SAI YING PUN MARKET':'CENTRE STREET MARKET',awning);
      if(open&&!far)for(const a of [-1,1])for(let i=0;i<Math.floor((w-span)*.4);i++){
        const u=a*(span/2+.55+1.15*i);
        circle(f,u,y+4.91,.56,.44,i%2?'#c2cd58':'#6dab76',7);
        circle(f,u-.25,y+4.54,.59,.21,i%2?gold:'#df6a4c',8);
      }
    }
    const trades=[
      ['海味乾貨','南北行','參茸海味','藥材行'],['茶餐廳','冰室','西餅店','五金'],
      ['鮮果','菜檔','凍肉','雜貨'],['印務','麵家','士多','糧油'],['咖啡','烘焙','花店','小廚']
    ];
    function shop(f,u,y,w,k,i){
      const c=[rust,jade,'#285471','#915339'][(i+k)%4];
      rect(m,f,u,y-.65,w-.17,4.26,.104,ink);
      for(let j=-1;j<=1;j++){
        rect(m,f,u+j*w*.286,y+.07,w*.27,2.38,.13,j===0?'#34474b':'#57706f');
        light(f,u+j*w*.286,y+2.18,w*.26,.24,.14);
      }
      block(m,f,u,y+3.4,w-.13,.92,.11,.21,c);
      sign(f,u,y+3.86,.346,w-.51,.83,trades[k][i%4],'',c);
      for(let j=0;j<7;j++){
        const a=u+(j/7-.5)*(w-.1),b=a+(w-.1)/7;
        m.quad(f.at(a,y+3.38,.18),f.at(b,y+3.38,.18),f.at(b,y+2.82,1.18),f.at(a,y+2.82,1.18),j%2?ivory:c);
      }
      if(k<3){
        box(f,u-w*.27,y-.42,w*.38,1.26,.18,.39,'#8a6644');
        for(let j=0;j<4;j++){
          const a=u-w*.27+w*(j-1.5)*.089;
          rect(m,f,a,y+.84,w*.078,.52,.48,k?['#dd9842','#9db45c'][j%2]:cream);
          rect(m,f,a,y+1.37,w*.08,.085,.5,rust);
        }
      }
    }
    function apothecary(f,id){
      const w=f.w-.4,n=Math.max(1,Math.round(w/5.5)),pitch=w/n;
      for(let j=0;j<n;j++){
        const u=(j+.5-n*.5)*pitch,y=ground(f,u,.42),c=j%2?rust:jade;
        rect(m,f,u,y-.6,pitch-.22,3.94,.13,'#492f25');
        block(m,f,u,y+2.93,pitch-.11,.2,.15,.77,c);
        sign(f,u,y+3.79,.21,pitch-.22,1.26,['南北藥行','參茸燕窩','中藥材','蔘茸海味'][(id+j)%4],'',c,'#ffe3a0');
        for(let i=-2;i<=2;i++){
          const a=u+i*pitch*.173;
          rect(m,f,a,y+.24,pitch*.161,2.51,.154,'#86553a');
          for(let r=0;r<3;r++){
            rect(m,f,a,y+.61+r*.67,pitch*.135,.34,.17,cream);
            rect(m,f,a,y+.56+r*.67,pitch*.135,.065,.18,gold);
          }
        }
        block(m,f,u,y-.31,pitch-.5,1.27,.22,.53,'#845435');
        light(f,u,y+2.8,pitch-.55,.096,.26);
      }
    }
    function mural(f,y,top){
      const w=f.w-.36,h=top-y;
      if(w<4||h<4)return;
      const x=w*.5;
      rect(m,f,0,y,w,h,.21,'#308e93');
      circle(f,x*.22,y+h*.67,.26,Math.min(x*.51,h*.24),'#ecb54c',20);
      for(let i=0;i<3;i++){
        const v=y+i*.16;
        m.quad(f.at(-x,v,.3+i*.02),f.at(x,v,.3+i*.02),f.at(x,y+h*(.25+i%2*.25),.3+i*.02),f.at(-x,y+h*(.66-i*.22),.3+i*.02),['#f1ce9f','#cd6756','#264d6d'][i]);
      }
      for(let j=0;j<8;j++){
        const a=j*.8;
        m.tri(f.at(-x*.41,y+h*.58,.42),f.at(x*(-.41+.42*Math.cos(a)),y+h*(.58+.28*Math.sin(a)),.42),f.at(x*(-.41+.31*Math.cos(a+.65)),y+h*(.58+.18*Math.sin(a+.65)),.42),j%2?'#6bb294':ivory);
      }
    }
    function hall(f,top,pool){
      const y=ground(f,0,.5),w=f.w;
      rect(m,f,0,y+1,w-.6,Math.max(1,top-y-2),.081,blue);
      const n=Math.ceil(w/4);
      for(let j=0;j<n;j++){
        const u=w*((j+.5)/n-.5);
        block(m,f,u,y+.5,.31,top-y-.5,.09,.53,tile);
        if(!far)for(let k=0;k<3;k++)
          rect(m,f,u,top-2.2-k*1.13+.42*Math.sin(j*.72),w/n-.33,.47,.134,[tile,'#85c1c1','#318191'][k]);
      }
      block(m,f,0,top-.49,w,.46,.1,.88,ivory);
      if(f.nz>.8)block(m,f,0,y+4.93,w,.38,.1,1.2,pool?'#388591':slate);
    }
    // Two civic buildings on opposite ends of Western Street. A common
    // datum keeps the sills level. Only the plinth and the stairs meet grade.
    function westernFacade(f,index,top,base,court){
      const w=f.w,entry=index===(court?0:1),limestone='#d6cfbb',granite='#88867f';
      const body=court?limestone:'#c1c7c3',reveal=court?'#797568':'#778785';
      const floor=top-(court?19.75:14.0);
      rect(m,f,0,base,w,top-base,0,body);
      rect(m,f,0,base,w,floor-base,.035,court?granite:'#95a3a4');
      if(court&&index===1&&!far){
        for(let j=-2;j<=2;j++)rect(m,f,j*.63,floor-.4,.18,top-floor,.13,'#988d7a');
        block(m,f,0,top-.59,w,.47,0,.34,body,reveal);
        block(m,f,0,floor-.55,w,.55,.04,.25,body,reveal);
        sign(f,0,ground(f,0,.16)+2.7,.15,w-.3,1.08,'薄扶林道 2A','POK FU LAM ROAD','#494943');
      }
      if(w<3.9)return;
      const n=Math.round((w-1)/(court?3.2:entry?4:3)),span=(w-1)/n;
      const levels=court?5:4,pitch=(top-floor-1.15)/levels;
      if(far){
        for(let i=0;i<levels;i++)rect(m,f,0,floor+.6+i*pitch,w-.88,pitch*.59,.07,blue);
        if(court)for(let i=0;i<=n;i++)rect(m,f,(i-n/2)*span,floor,.62,top-floor-.4,.16,limestone);
        return;
      }
      block(m,f,0,top-.59,w,.47,0,.34,body,reveal);
      block(m,f,0,floor-.28,w,.26,.04,.23,body,reveal);
      // Use the district window atlas on rear walls and the long wings.
      const detailed=entry||court&&index===4;
      if(!detailed)windows(f,floor+.23,top-floor-1.1,index,'#c2c4ba',span);
      for(let j=0;j<n;j++){
        const u=(j+.5-n/2)*span;
        if(court&&detailed){
          rect(m,f,u,floor,span-.5,top-floor-.62,.052,reveal);
          block(m,f,u,floor,span-.92,top-floor-.77,.06,.07,'#b6af9e');
        }
        if(detailed)for(let i=0;i<levels;i++){
          const narrow=entry&&!court&&i===0;
          const y=floor+pitch*i+(narrow?1:.48),h=narrow?1.13:pitch*.59;
          const a=narrow?1.17:span*(court?.53:.75);
          rect(m,f,u,y-.1,a+.16,h+.19,.16,ink);
          rect(m,f,u,y,a,h,.176,(i+j*5+index)%4?'#456171':'#70929b');
          if((i*5+j+index)%7===0)light(f,u,y,a,h,.19,'#ffe2ae');
          rect(m,f,u,y+h*.7,a,.075,.21,slate);
          for(const t of court?[-.26,0,.26]:[0])rect(m,f,u+a*t,y,.064,h,.22,court?ink:tile);
          rect(m,f,u,y-.22,a+.34,.13,.24,body);
        }
        if(!entry&&floor-ground(f,u,.18)>2.15){
          rect(m,f,u,floor-1.99,span*.72,1.26,.06,ink);
          for(let k=0;k<3;k++)rect(m,f,u,floor-1.84+.4*k,span*.71,.11,.1,reveal);
        }
      }
      if(court){
        for(let j=0;j<=n;j++){
          const u=(j-n/2)*span;
          block(m,f,u,floor-.11,.62,top-floor-.39,.04,.47,limestone,reveal);
          rect(m,f,u,floor+.16,.29,top-floor-.78,.523,ivory);
          rect(m,f,u,floor-.22,.8,.46,.55,cream);
        }
        for(let y=base+.56;y<floor-.32;y+=.68)rect(m,f,0,y,w,.034,.047,reveal);
      }else{
        for(let i=1;i<levels;i++)rect(m,f,0,floor+pitch*i-.18,w,.19,.085,'#f2f1dd');
      }
      if(!entry)return;
      const width=court?8.4:7.4,y=ground(f,0,.4)+(court?.23:.57),canopy=y+2.92;
      const signY=(canopy+floor-.1)/2;
      if(court)for(const side of [-1,1]){
        for(let j=0;j<3;j++){
          const u=side*(6.8+j*3.13);
          rect(m,f,u,floor-3.07,2.43,1.69,.063,ink);
          for(let k=0;k<5;k++)rect(m,f,u-.92+k*.46,floor-3.07,.061,1.69,.084,granite);
        }
        block(m,f,side*5.25,base,.42,floor-base,.05,.29,limestone);
      }
      block(m,f,0,y-.25,width+.94,canopy-y+.31,.05,.22,ink);
      for(let j=-2;j<=2;j++){
        const u=j*width/5;
        rect(m,f,u,y,width/5-.087,2.72,.3,j===0?blue:'#2d4652');
        rect(m,f,u,y+1.04,width/5-.087,.079,.33,tile);
        light(f,u,y+2.25,width/5-.085,.42,.34);
      }
      for(const a of [-1,1]){
        block(m,f,a*(width/2+.23),y-1,.48,canopy-y+1,.08,.64,body);
        rect(m,f,a*.2,y+.84,.058,.69,.36,ivory);
      }
      block(m,f,0,canopy,width+1.65,.24,.08,court?1.01:1.56,body,slate);
      light(f,0,canopy-.074,width+.6,.08,court?1.01:1.55);
      sign(f,0,signY,.18,width+.7,Math.max(.88,Math.min(1.42,floor-canopy-.62)),
        court?'西區裁判法院大樓':'西 區 警 署',court?'WESTERN MAGISTRACY BUILDING':'WESTERN POLICE STATION',
        court?'#544738':'#c8d1cf',court?'#fff0c5':'#152e48');
      const steps=court?2:4;
      for(let i=0;i<steps;i++)block(m,f,0,y-1.22,width,1.22-.15*i,.14,.52+.31*i,body,granite);
      for(const a of [-1,1]){
        const u=a*(width/2-.21),end=.5+.31*steps;
        for(const d of [.51,end])box(f,u,y-(d-.51)*.48,.07,.92,d,.07,slate);
        beam(f,u,y+.91,.51,u,y+.91-(end-.51)*.48,end,.049,'#b8c4c0');
      }
    }
    // Construction fencing follows the vacant plot, behind the tramway
    // and the bend to Queen's Road West. No new drivable entrance.
    function quarters(){
      const outline=[[-3105,933],[-3076,924],[-3079,943],[-3073,957],[-3047,972],[-3023,967],[-3039,982],[-3092,997],[-3105,933]];
      for(let j=1;j<outline.length;j++){
        const [x,z]=outline[j-1],[X,Z]=outline[j],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz);
        const f=plane((x+X)/2,(z+Z)/2,dz/L,-dx/L,L),n=Math.ceil(L/2.45),pitch=L/n;
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*pitch,y=ground(f,u,0);
          rect(m,f,u,y-.84,pitch+.01,3.56,0,i%3?'#466a76':'#567d87');
          rect(m,f,u,y+2.37,pitch,.2,.025,'#e4ce88');
          rect(m,f,u+pitch*.47,y-.34,.085,3.08,.028,tile);
        }
        if(j===1||j===7)sign(f,0,ground(f,0,0)+1.58,.11,7.9,1.25,'西區已婚警務人員宿舍重建工程','REDEVELOPMENT OF WESTERN POLICE MARRIED QUARTERS',ink);
      }
      const deck=plane(-3087,952,-.275,-.961,18);
      box(deck,0,4,15.82,8.94,-8.75,16.5,'#968f82');
      box(deck,0,8.74,17,.39,-10,20,stone);
      for(let j=-3;j<=3;j++){
        rect(m,deck,j*2.16,9.18,1.87,3.55,7.8,'#34484c');
        rect(m,deck,j*2.16,9.18,1.87,3.55,-8.8,'#34484c');
        box(deck,j*2.16,21,.09,2.72,-9,.09,'#8a5f41');
      }
      for(let i=0;i<4;i++){
        box(deck,0,13+i*3.1,17,.43,-10,20,stone);
        if(!i)for(let a=-2;a<=2;a++)for(const d of [-9,8])box(deck,a*3.86,5,.54,17.31,d,.61,'#a99f8c');
      }
      for(const a of [-1,1])box(deck,a*8.29,13,.47,8.25,-10,20,'#477c75');
      for(const d of [-10,9.4]){
        box(deck,0,13,17.1,8.25,d,.52,'#46867e');
        for(let i=-5;i<=5;i++)rect(m,deck,i*1.64,13,.095,9.5,d+(d>0?.57:-.05),'#8b8167');
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      m=init();
      const fs=faces(b.p),id=b.id,k=ids.get(id)||'shop',info=labels[id],row=shops.get(id);
      if(!fs.length)return false;
      const top=k==='church'?52:id===14008292?16:b.top;
      const front=k==='shop'?closest(fs,b.p.reduce((n,p)=>n+p[0],0)/b.p.length,row[1]):
        info?closest(fs,info[0],info[1]):id===14100944?closest(fs,-3018,1116):null;
      const tower=k==='towers'||k==='complex'&&b.base>0;
      const tint=k==='brick'||k==='church'?brick:k==='health'?'#d1c3b5':k==='sports'?'#7d989e':
        k==='shop'?[cream,'#afc2b4','#d3b49d','#bfbea8'][id%4]:k==='market'?cream:tower?'#a9b5b5':tile;
      const trim=k==='health'?'#286171':k==='civic'?'#813d35':id%2?'#586d77':'#85705e';
      roof(m,b,top,k==='arcade'?'#985240':slate);
      for(const [index,f] of fs.entries()){
        const w=f.w,y=ground(f,0,.1);
        const base=(b.base||(tower&&b.basePD>y+7))?b.basePD:Math.min(b.basePD,ground(f,-w/2,0),ground(f,w/2,0))-.68;
        if(k==='westPoint'){westernFacade(f,index,top,base,id===14218286);continue;}
        if(k==='arcade'){arcade(f,top,base);continue;}
        rect(m,f,0,base,w,top-base,0,tint);
        if(k==='brick'||w<1.8)continue;
        if(k==='market'){market(f,top,id===14106313);continue;}
        if(k==='church'){
          if(w>15)for(let i=-2;i<=2;i++){
            const u=i*w/5;
            rect(m,f,u,40,1.83,7,.09,ink);
            m.tri(f.at(u-.916,47,.09),f.at(u+.916,47,.09),f.at(u,48.9,.09),ink);
            block(m,f,u,40,.13,8.63,.1,.12,cream);
            post(f,u-w*.091,50,.22,.45,cream);
          }
          continue;
        }
        if(k==='sports'&&w>5&&!far){hall(f,top,id!==14238817);continue;}
        const start=tower?Math.max(base,y)+.48:Math.max(y,base)+4.78;
        windows(f,start,top-start-.96,id,k==='podium'||k==='complex'||k==='railway'?'#7d9fab':'#b7b9b1',tower?2.3:2.1);
        if(far||w<3||(w<5&&front!==f))continue;
        block(m,f,0,top-.51,w,.42,0,.29,trim);
        if(tower){
          for(let i=0,n=Math.ceil(w/6.8);i<n;i++){
            const u=w*((i+.5)/n-.5);
            block(m,f,u,start,.47,Math.max(0,top-start),.065,.26,i%2?trim:ivory);
          }
          for(let Y=start+13;Y<top-1;Y+=15.5)rect(m,f,0,Y,w,.35,.076,tile);
          continue;
        }
        if(k==='shop'){
          if(id===14280832&&w>13&&f.at(0,0,1)[0]<f.at(0,0,0)[0]){
            // The escalator runs beside the podium's uphill return wall.
            // Keep every trim flush with the wall to leave both landings clear.
            for(let i=-5;i<=5;i++){
              const u=i*1.29,Y=ground(f,u,.15);
              rect(m,f,u,Y-.5,1.22,4.5,.08,[jade,'#337878','#275065'][(i+6)%3]);
              for(let j=0;j<3;j++)circle(f,u,Y+1+j*.78,.12,.21,[cream,gold,tile][(i+j+6)%3],6);
            }
          }
          if(f!==front)continue;
          const n=Math.max(1,Math.round(w/5.9));
          for(let j=0;j<n;j++)shop(f,w*((j+.5)/n-.5),y,w/n,row[0],id+j);
          for(let Y=start+2.48;Y<top-1;Y+=3.2){
            rect(m,f,0,Y,w,.21,.085,tint);
            rect(m,f,w*.28,Y-.64,1,.59,.1,cream);
            rect(m,f,w*.28,Y-.51,.75,.31,.11,slate);
          }
          continue;
        }
        if(k==='herbs'){
          if(w>=10&&Math.abs(f.at(0,0,0)[2]-978)<10&&f.nz*(id===14283236?-1:1)>.53)apothecary(f,id);
          continue;
        }
        const span=k==='podium'?6:4.2;
        if(w>5)for(let j=0,n=Math.round(w/span);j<n;j++){
          const u=w*((j+.5)/n-.5);
          block(m,f,u,y-.64,.32,Math.max(1,top-y+.46),.07,.24,j%3?ivory:trim);
        }
        if(k==='health'||k==='civic'||k==='complex'){
          for(let Y=start;Y<top-1;Y+=3.34)rect(m,f,0,Y,w,.3,.092,ivory);
          block(m,f,0,y+3.2,w,.31,.12,.58,trim);
        }
        if(k==='railway'&&w>9){
          rect(m,f,0,y+.32,w-.25,2.29,.086,slate);
          for(let a=-w/2+1;a<w/2-.3;a+=1.45)rect(m,f,a,y+.34,1.29,2.21,.109,blue);
        }
        if(k==='podium'&&f!==front&&w>8){
          rect(m,f,0,y+.22,w-.3,2.52,.082,blue);
          for(let u=-w/2+.55;u<w/2;u+=2.24)rect(m,f,u,y+.22,.11,2.52,.1,tile);
        }
        if(k==='podium'&&f===front){
          if(id===14274295||id===14076340)mural(f,y+5,top-.76);
          if(w>19){
            const n=2*Math.floor(w/12)+1;
            for(let j=0;j<n;j++){
              const u=(j+.5-n/2)*w/n;
              if(Math.abs(u)>6)shop(f,u,ground(f,u,.4),w/n,id===14310597||id===14230909?0:id===14226744||id===14136067?4:1,id+j);
            }
          }
        }
      }
      if(k==='brick')heritage(b,fs,front,top);
      if(k==='church')gothic(closest(fs,-3003,1194),top);
      if(k==='railway')for(const [key,x,z,ref] of gates)if(id===key)station(closest(fs,x,z),ref);
      if(info&&!far&&id!==14123210&&front.w>=3){
        const w=Math.min(front.w-.5,k==='sports'?17:k==='health'?12:8);
        entrance(front,ground(front,0,.44),0,w,info[2],info[3],k==='sports'?jade:trim);
      }
      return true;
    }
    function canopy(x,z,X,Z,w){
      const length=Math.hypot(X-x,Z-z),count=Math.ceil(length/4.2);
      const f=plane(x,z,(X-x)/length,(Z-z)/length,w);
      const h=d=>ground(f,0,d)+3.5;
      for(let i=0;i<count;i++){
        const a=i*length/count,b=(i+1)*length/count,y=h(a),Y=h(b);
        for(const s of [-1,1]){
          const u=w*.5*s;
          m.quad(f.at(u,y,a),f.at(0,y+.3,a),f.at(0,Y+.3,b),f.at(u,Y,b),i%2?'#91beba':'#689b9e');
          if(far)continue;
          beam(f,u,y,a,u,Y,b,.105,jade);
          beam(f,u,y,a,0,y+.3,a,.067,slate);
          beam(f,u*.72,y+.03,a+.13,u*.72,Y+.03,b-.13,.052,ivory);
          if(i===0&&s===1){
            box(f,0,y-.22,w+.22,.44,-.12,.22,jade);
            sign(plane(x,z,-(X-x)/length,-(Z-z)/length,w),0,y-.013,.14,w,.42,'正街自動扶梯','CENTRE STREET',jade);
          }
          post(f,u,y,a,.115,jade);
          if(i===count-1)post(f,u,Y,b,.115,jade);
        }
      }
    }
    // A small, static crown on the retaining wall. Only the roadside roots
    // and the lower branches are visible at street level.
    function banyan(f,u,y){
      const wood='#695747';
      beam(f,u,y+3.41,-.58,u+.42,y+7,-.71,.34,wood);
      for(let k=-1;k<=1;k++){
        const x=u+2.24*k,Y=y+8.49-Math.abs(k)*.88,d=-1.35+k*.53;
        beam(f,u+.35,y+5.45,-.7,x,Y,d,.154,wood);
        const ring=i=>f.at(x+2.62*Math.cos(i*Math.PI/4),Y+Math.sin(i*2.8)*.74,d+2.5*Math.sin(i*Math.PI/4));
        for(let i=0;i<8;i++){
          m.tri(ring(i),ring(i+1),f.at(x+.51,Y+2.1,d),i%3?'#588042':'#678943');
          m.tri(ring(i+1),ring(i),f.at(x,Y-1.6,d),'#365d39');
        }
      }
      if(far)return;
      for(let j=-3;j<=3;j++){
        const a=u+j*.61+.29*Math.sin(j*3.5+u),b=u+j*.26+.37*Math.cos(j+u);
        const c=u+j*.13+.18*Math.sin(u+j),bend=y+2+.54*Math.sin(j);
        beam(f,a,y-.41,1.21,b,bend,1.26,.093,wood);
        beam(f,b,bend,1.26,c,y+3.98,1.25,.117,wood);
        beam(f,c,y+3.98,1.25,u,y+4.34,-.7,.142,wood);
        const s=j%2?1:-1;
        beam(f,b,bend,1.26,b+.59*s,bend-.57,1.32,.065,wood);
        beam(f,b+.59*s,bend-.57,1.32,a+.32*s,y+.17,1.29,.038,wood);
      }
    }
    function detail([x,z,type,...args]){
      if(type==='cover')return canopy(x,z,...args);
      if(far&&type!=='wall')return;
      const f=plane(x,z,0,type==='park'?1:-1,40);
      if(type==='quarters')return quarters();
      if(type==='site'){
        const panel=plane(x,z,1,.035,15);
        for(let j=-4;j<=4;j++){
          const u=j*1.67,y=ground(panel,u,0);
          box(panel,u,y-.7,1.67,3.41,-.11,.11,j%2?'#315d64':'#477a82');
          rect(m,panel,u,y+2.34,1.67,.13,.02,cream);
        }
        sign(panel,0,ground(panel,0,0)+1.49,.07,7.5,1.27,'崇慶里 ／ 桂香街','SUNG HING LANE • KWAI HEUNG STREET',ink);
      }else if(type==='wall'){
        for(let i=-4;i<=4;i++){
          const u=i*4.05,y=ground(f,u,1.2);
          box(f,u,y-1,4.06,4.6,-1.24,2.22,slate);
          box(f,u,y+3.6,4.1,.26,-1.3,2.48,stone);
          if(i%3===0)banyan(f,u,y);
          if(far)continue;
          for(let j=0;j<7;j++)for(let k=0;k<3;k++)
            rect(m,f,u+(k-1)*1.35,y-.63+j*.61,1.32,.57,1.01,[stone,'#938879','#a69e91'][(i*5+j+k+21)%3]);
        }
      }else if(type==='rose'){
        const y=ground(f,0,0);
        box(f,0,y-3,11,3.56,-3,6,'#56968b',stone);
        for(const u of [-5.3,5.3])for(const a of [-1,1])post(f,u,y+1.67,2.84*a,.12,jade);
        rail(f,0,y+.56,-2.85,10.6);
        rail(f,0,y+.56,2.85,10.6);
        for(let i=0;i<5;i++)box(f,5.73+i*.43,y-.88,.43,1.34-i*.19,-1.1,2.2,stone);

        box(f,0,y+.56,2,1.16,-1,2,gold);
        for(const a of [-1,1]){
          for(const b of [-1,1])box(f,a*.88,y+1.7,.13,1.92,b*.88,.12,blue);
          m.quad(f.at(0,y+4.4,-1.35),f.at(1.39*a,y+3.52,-1.35),f.at(1.39*a,y+3.52,1.35),f.at(0,y+4.4,1.35),rust);
          m.quad(f.at(a,y+1.72,-.57),f.at(a,y+1.72,.57),f.at(4.44*a,y+.59,.57),f.at(4.44*a,y+.59,-.57),a>0?rust:blue);
          for(const v of [-.62,.62])beam(f,a,y+1.85,v,4.44*a,y+.7,v,.104,gold);
        }
        sign(f,0,y+1,1.062,2,.8,'玫瑰里','ROSE LANE',jade);
      }else if(type==='park'){
        for(let i=0;i<41;i++){
          const d=-i*.57,Y=ground(f,0,d)+.15;
          box(f,0,Y-.74,4.78,.74,d-.57,.58,i%2?'#aaa69a':'#bcb7a9');
          if(i%4===0)for(const a of [-2.29,2.29]){
            post(f,a,Y+1,d,.099,jade);
            beam(f,a,Y+1,d,a,ground(f,0,d-2.28)+1.15,d-2.28,.055,jade);
          }
        }
        for(const s of [-1,1]){
          post(f,s*3.2,ground(f,s*3.2,0)+2.7,0,.83,stone);
          const y=ground(f,s*3.2,0);
          box(f,s*3.2,y+2.69,1.06,.29,-.51,1.05,cream);
          const cap=Math.max(y,ground(f,s*10,.5))+1.2;
          box(f,s*6.78,y-1.76,6.4,cap-y+1.76,-1,1,stone);
          rail(f,s*6.78,cap,-.42,6.4);
          if(s===1)sign(f,6.69,cap-.57,.12,6.19,.98,'佐治五世紀念公園','King George V Memorial Park',jade);
        }
      }else{
        for(let j=-2;j<=2;j++){
          const u=j*4,y=ground(f,u,0);
          box(f,u,y-.61,4.01,.69,-1.78,3.56,'#ada78f');
          for(const a of [-1,1])post(f,u+1.66*a,y+3.31,0,.18,slate);
          for(let i=0;i<5;i++)box(f,u,y+3.18,4.01,.17,i*.63-1.6,.43,i%2?cream:ivory);
          if(!far){
            box(f,u,y-.03,2,.49,.41,.46,stone);
            box(f,u,y+.46,2.22,.12,.32,.68,'#996342');
          }
        }
      }
    }
    function finish(rows){
      if(rows)for(const row of rows){m=init();detail(row);}
      finishKit();
    }
    return {draw,finish};
  }
  return {batch,owns,replaces,allot,clearTree,exit};
})();
