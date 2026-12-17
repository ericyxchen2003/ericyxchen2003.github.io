// From Farm Road to the harbour. Each survey solid has one renderer.
// Ground details and the rock use the same near/far cells as the streets.
window.HKKowloonElevenModels=(()=>{
  'use strict';
  const {faces}=HKCoastModels.geometry;
  const groups={
    campus:[107652,157776,176250,244873,250867,276800,337416,70224,91450,235419,69889,62245,253205,82436,82944,118176],
    opera:[230135,116507],theatre:[268625],
    works:[309892,160883,163329,261630,168684,262802,157516,226951,162247,271311,266014,160483,158267,247899],
    offices:[230541,158941,224724,158695,82161,82162,73070,206557],
    valley:[232161,232754,232160,89855,92456,232760,91516,69997,120204],
    mall:[232762,269696],hotel:[151073,145527],
    utilities:[81110,156671],farm:[263160,107520],
    yuet:[292662,292841,289365,292842],ying:[292394,292396,292409,292406],
    yan:[331027,323798,331028,331029],
    podium:[105213,224540,226434,232772,270626],
    // Other Whampoa blocks, the ship and the old dock are already in HKHungRenew.
    whampoa:[58066,79706,89081,89492,117998,118049,121357,151919,160023,160061,161051,161773,163507,169495,169615,177228,187759,188944,201923,204336,223102,239879,240858,241706,242725,244620,247143,256656,256861,256863,256865,256867,257034,257490,257860,259111,259533,260028,260570,260612,261552,261567,262324,266087,266167,266644,266914,266966,268065,268865,269186,269187,269259,269631,269702,271242,272103,272269,272398,272662,273407]
  };
  const types=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&b.top>b.basePD&&b.p?.length>=3&&owns(b.id);
  // Aim at the public frontage, not the centroid of each block.
  const doors={
    107652:['鄧鏡波學校','TANG KING PO SCHOOL',1600,-2680],
    157776:['鄧鏡波學校','TANG KING PO SCHOOL',1571,-2744],
    263160:['農圃道 18 號','18 FARM ROAD',1766,-2773],
    337416:['基道小學','KEI TO PRIMARY SCHOOL',1690,-2170],
    230135:['高山劇場新翼','KO SHAN THEATRE • NEW WING',1660,-2007],
    268625:['高山劇場','KO SHAN THEATRE',1674,-1920],
    70224:['聖提摩太小學',"ST. TIMOTHY’S PRIMARY SCHOOL",1731,-1620],
    235419:['天神嘉諾撒學校','HOLY ANGELS CANOSSIAN SCHOOL',1681,-1637],
    309892:['恒豐工業大廈','HANG FUNG INDUSTRIAL BUILDING',1941,-1619],
    261630:['富恒工業大廈','FU HANG INDUSTRIAL BUILDING',2055,-1615],
    262802:['衛安中心','GUARDFORCE CENTRE',2140,-1613],
    226951:['恒藝珠寶大廈','HENG NGAI JEWELRY CENTRE',2154,-1619],
    271311:['富高工業中心','FOCAL INDUSTRIAL CENTRE',1990,-1570],
    158267:['建業中心','APB CENTRE',2100,-1730],
    230541:['半島廣場','PENINSULA SQUARE',1998,-1711],
    224724:['維港中心','HARBOUR CENTRE',2185,-1517],
    82162:['九龍城政府合署','KOWLOON CITY GOVERNMENT OFFICES',2015,-1810],
    232161:['蔚景樓','WEI KING BUILDING',1421,-1512],
    92456:['長樂大廈','CHEONG LOK MANSION',1381,-1306],
    73070:['華懋紅磡商業中心','CHINACHEM HUNG HOM PLAZA',1392,-1411],
    69889:['聖公會聖匠中學','HOLY CARPENTER SECONDARY SCHOOL',1857,-1313],
    62245:['明愛社區教育中心','CARITAS • HUNG HOM',1897,-1311],
    253205:['聖匠堂長者地區中心','HOLY CARPENTER CHURCH',1820,-1232],
    232762:['黃埔 108 商場','WHAMPOA 108',1850,-1170],
    269696:['大福商場','TAI FOOK SHOPPING CENTRE',1815,-1555],
    270626:['黃埔花園・紫荊苑','BAUHINIA MANSIONS',2096,-1126],
    226434:['黃埔花園・百合苑','LILY MANSIONS',2061,-807],
    105213:['黃埔花園・銀竹苑','BAMBOO MANSIONS',2128,-1161],
    232772:['黃埔花園・棕櫚苑','PALM MANSIONS',1903,-910],
    82436:['葛量洪校友會黃埔學校','WHAMPOA PRIMARY SCHOOL',2226,-859],
    82944:['黃埔宣道小學','ALLIANCE PRIMARY SCHOOL',2156,-751],
    151073:['九龍海逸君綽酒店','HARBOUR GRAND KOWLOON',2245,-789],
    118176:['馬頭涌官立小學（紅磡灣）','MA TAU CHUNG GPS • HUNG HOM BAY',1812,-736],
    81110:['九龍城二號污水泵房','KOWLOON CITY NO. 2',2145,-3421],
    156671:['靠背石變電站','KAU PUI SHEK',2100,-3475],
    292662:['啟悅苑','KAI YUET COURT',2269,-3324],
    292394:['啟盈苑','KAI YING COURT',2315,-3371],
    331027:['啟欣苑','KAI YAN COURT',2482,-3598]
  };
  const cream='#f2e9d6',pearl='#e1e6de',slate='#385568',jade='#236363',wine='#8e392e',
    brass='#d9b67b',ice='#b6d5dd',warm='#ffe4b2',tile='#b85e48',ink='#1f3541';
  const colours={
    campus:[cream,'#528087',jade],opera:['#ede9dc','#43646b','#a76740'],theatre:['#c79481','#476367',wine],
    works:['#cfc9b8','#43666d','#32657c'],offices:['#d2d5d0','#3d6275','#285169'],
    valley:['#d7d3bf','#55736f','#657c76'],mall:[cream,'#365567','#a33832'],hotel:['#e4cfb1','#487589','#87634e'],
    utilities:['#c4c1b1',slate,'#447661'],farm:['#c6d4cd','#377585','#67594a'],
    yuet:[pearl,'#527984','#db9563'],ying:['#f4ebdd','#547181','#73ab94'],yan:[pearl,slate,'#5e92b6'],
    podium:[cream,slate,'#ad614a'],whampoa:['#f1e6d4','#547788','#c18265']
  };
  const courts=[
    // x,z,kind,angle,width,length. The two southern plateaux already have
    // pitches in HKHMTModels. Only add their perimeter and rest facilities.
    [1459.7,-2230.8,'football',.242,45,71],
    [1468.6,-2469.6,'green',.428,34,30],
    [1590.6,-2087.5,'football',.273,35,57],
    [1686.7,-517,'basketball',-.204,17,30]
  ];
  const sites=[...courts,
    [2975,-2264,'rock'],[1140,-1646,'garden'],[1198,-1577,'rest'],[1442,-1786,'terrace'],
    [1439,-2270,'shelter'],[1649,-512,'shelter'],[1581,-2384,'shelter'],
    [1670,-1937,'gate'],[2195,-1201,'garden']
  ];
  function allot(stream){
    for(const row of sites)(stream.bucket(row[0],row[1]).elevenSites??=[]).push(row);
  }
  function clearTree(x,z){
    if(x<1120||x>2210||z< -2498||z> -490)return false;
    if(x>=1588&&x<=1648&&z>=-2002&&z<=-1977)return true;
    for(const [a,b,kind,r,w,len] of sites){
      const dx=x-a,dz=z-b;
      if(Math.abs(dx)>47||Math.abs(dz)>47)continue;
      if(w){
        const c=Math.cos(r),s=Math.sin(r);
        if(Math.abs(dx*c+dz*s)<w/2+2&&Math.abs(dz*c-dx*s)<len/2+2)return true;
      }else if(Math.abs(dx)<(kind==='terrace'?14:6)&&Math.abs(dz)<(kind==='rest'?13:6))return true;
    }
    return false;
  }
  function batch(group,signs,height,far=false){
    const {shell}=HKCoastModels.geometry,{rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,block,plane}=HKJordanModels.geometry;
    let m,night;
    const init=()=>m??=shell('紅磡與九龍城 • 山城海岸',group,'rooms');
    const glow=(...a)=>{if(!far)rect(night??=shell('紅磡 • 門廊燈',group),...a);};
    function streetFace(fs,[,,x,z]){
      let best,score=-Infinity;
      for(const f of fs){
        const [u,,v]=f.at(0,0,0),[a,,b]=f.at(0,0,1);
        const d=Math.hypot(u-x,v-z),toward=((x-u)*(a-u)+(z-v)*(b-v))/(d||1);
        const rank=30*toward-d+Math.min(f.w,19)-(f.w<5?38:0);
        if(rank>score){best=f;score=rank;}
      }
      return best;
    }
    function lobby(f,y,h,title,accent,kind){
      const w=Math.min(f.w*.91,kind==='hotel'?23:16),t=Math.min(h-.12,5.2);
      if(w<3||t<2.7)return;
      rect(m,f,0,y-.35,w,t+.35,.37,accent);
      if(far)return;
      const n=Math.max(2,Math.round(w/1.65)),v=t*.65;
      for(let j=0;j<n;j++){
        const u=w*((j+.5)/n-.5);
        rect(m,f,u,y,w/n-.14,v,.402,j%3?'#32515c':'#65848a');
        rect(m,f,u,y+v*.39,w/n-.14,.066,.425,ice);
        if(Math.abs(u)<2)rect(m,f,u+.36,y+.73,.075,1.02,.45,cream);
      }
      block(m,f,0,y+v,w+.28,.22,.18,kind==='opera'?2.2:.88,accent,brass);
      glow(f,0,y+v-.1,w,.09,.49,warm);
      label(signs,f,0,y+v+.59*(t-v),.48,w*.94,(t-v)*.76,...title.slice(0,2),accent);
    }
    function bays(f,y,w,accent,offset=0){
      const n=Math.max(1,Math.floor(w/6.2)),step=w/n;
      for(let j=0;j<n;j++){
        const u=offset+step*(j+.5)-w/2;
        rect(m,f,u,y-.1,step-.48,4.13,.12,ink);
        rect(m,f,u,y,step-.86,j%3?3.84:1.68,.14,'#78868a');
        for(let k=1;k<(j%3?8:4);k++)rect(m,f,u,y+k*.45,step-.86,.065,.17,'#52656b');
        rect(m,f,u,y+4,step-.23,.53,.18,accent);
        for(const side of [-1,1]){
          const a=u+side*(step/2-.29);
          rect(m,f,a,y,.23,1.3,.21,'#e5b34b');
          for(let k=0;k<3;k++)rect(m,f,a,y+.26+.36*k,.23,.17,.23,ink);
        }
      }
      ledge(m,f,offset,y+4.45,w,.94,'#abafa1');
      glow(f,offset,y+3.8,w-.67,.08,.2,warm);
    }
    function auditorium(b,k,fs,door){
      const [stone,pane,wood]=colours[k],y=b.basePD,t=b.top,h=t-y;
      const main=k==='theatre',wing=b.id===116507;
      roof(m,b,t,main?'#918981':wing?'#b1b7ac':'#66865a');
      for(const f of fs){
        const w=f.w;
        rect(m,f,0,y-(wing?.04:3),w,h+(wing?.04:3),0,stone);
        if(w<.28)continue;
        if(!wing){
          rect(m,f,0,y,w,h*.64,.055,pane,glass(w/2.35,2,b.id));
          rect(m,f,0,y+h*.62,w,h*.13,.095,wood);
          ledge(m,f,0,y+h*.625,w,.72,stone);
        }
        rect(m,f,0,t-.73,w,.72,.105,cream);
        if(far)continue;
        if(wing){
          for(let j=1;j<5;j++)rect(m,f,0,y+h*j/5,w,.17,.097,'#b8b6ad');
        }else{
          const step=w/Math.ceil(w/(main?4.2:1.5));
          for(let i=step/2;i<w;i+=step)block(m,f,i-w/2,y+.16,.2,h*.69,.1,.28,main?cream:wood);
          glow(f,0,y+h*.616,w,.13,.126,warm);
          if(main&&w>6)for(let j=-1;j<=1;j++)rect(m,f,j*w*.23,y+h*.77,w*.16,1.67,.1,wine);
        }
        if(door===f&&main)lobby(f,y,h,doors[b.id],wine,k);
      }
    }
    // Span the curved new wing's short survey faces with a courtyard entrance.
    function forecourt(){
      const f=plane(1613,-2001,.092,.996,16),y=21.2;
      block(m,f,0,y-2.7,16.4,8.7,-2,3.12,slate);
      block(m,f,0,y+5.18,18,.38,-1.8,6.95,cream,'#92654a');
      if(far)return;
      for(let i=-2;i<=2;i++){
        block(m,f,i*4.04,y-.4,.29,5.59,4.55,.28,'#92654a');
        if(i<2)glow(f,(i+.5)*4.04,y+5.01,3.78,.12,4.75,warm);
      }
      for(let i=-4;i<=4;i++){
        rect(m,f,i*1.76,y,1.65,3.63,1.18,i%2?'#46757c':'#699296');
        rect(m,f,i*1.76,y+1.56,1.65,.08,1.24,cream);
      }
      rect(m,f,0,y+3.68,16.3,1.44,1.26,wine);
      label(signs,f,0,y+4.4,1.31,9.9,1.32,'高山劇場新翼','KO SHAN THEATRE • NEW WING',wine);
      for(let i=0;i<=8;i++)
        block(m,f,0,y-3,16,3.02-i*.143,i===0?1.13:4.9+(i-1)*.54,i===0?3.77:.55,i%2?'#cfbca3':'#ddc9af');
      paving(1589,-1982,1644,-1982,9);
      paving(1614,-1993,1614,-1985,15);
      paving(1642,-1984,1645,-1956,6);
      paving(1645,-1956,1668,-1939,6);
      for(const u of [-11,11]){
        const [x,,z]=f.at(u,0,11),h=height(x,z);
        block(m,f,u,h-.42,4,1.05,9.6,2.5,'#a58168',cream);
        block(m,f,u,h+.63,3.53,.56,9.87,2,'#527d49');
        for(const j of [-1.64,1.64]){
          post(f,u+j,12.5,.16,3.18,slate);
          glow(f,u+j,h+2.66,.42,.57,12.65,warm);
        }
      }
    }
    function paving(x,z,x2,z2,w){
      const dx=x2-x,dz=z2-z,len=Math.hypot(dx,dz);
      const f=plane(x,z,dx/len,dz/len,w),n=Math.ceil(len/2.2);
      function corner(i,u){
        const [a,,b]=f.at(u,0,len*i/n);
        return [a,height(a,b)+.108,b];
      }
      for(let i=0;i<n;i++)for(const [a,b,c] of [[-.5,-.43,'#a67863'],[-.43,.43,i%4?'#d8c2a5':'#c0a993'],[.43,.5,'#a67863']])
        m.quad(corner(i,a*w),corner(i+1,a*w),corner(i+1,b*w),corner(i,b*w),c);
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const k=types.get(b.id),fs=faces(b.p),title=doors[b.id],door=title&&streetFace(fs,title);
      if(k==='opera'||k==='theatre'){
        auditorium(b,k,fs,door);
        if(b.id===230135)forecourt();
        return true;
      }
      const [wall,pane,trim]=colours[k],t=b.top,y=b.basePD,h=t-y,street=!b.base;
      const works=k==='works',school=k==='campus',utility=k==='utilities',mall=k==='mall'||k==='podium',
        hotel=k==='hotel',whampoa=k==='whampoa',estate=k==='yuet'||k==='ying'||k==='yan',
        tower=whampoa||estate||k==='farm',old=k==='valley';
      const frame=whampoa?(/百合/.test(b.n)?'#599193':/紫荊/.test(b.n)?'#a77174':trim):
        works?[trim,'#87715e','#458277'][b.id%3]:school?[trim,'#985448','#305483'][b.id%3]:trim;
      const rise=street&&!whampoa?Math.min(h,works?4.78:4.32):0;
      const n=Math.max(1,Math.round((h-rise)/(tower||old?3.04:works?3.87:3.65)));
      roof(m,b,t,hotel&&!street?'#689ea0':estate?'#aab5ac':'#aaa99d');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y-.35,f.w,h+.35,0,wall);
      for(const [i,f] of fs.entries()){
        const w=f.w,[x,,z]=f.at(0,0,0),floor=street?Math.min(height(x,z),y):y;
        const base=street?Math.min(floor,...[-1,1].map(j=>{
          const [u,,v]=f.at(j*w/2,0,0);return height(u,v);
        }))-.57:y-.07;
        const deep=w>5.6,plain=w<1.25||tower&&w<2.32&&i%3!==2;
        // One panel per small window bay, with the same tiled glazing lit
        // at night. Avoid putting a second full glass wall behind the trims.
        if(plain){
          rect(m,f,0,base,w,t-base,0,i%3===1?frame:wall);
          continue;
        }
        const bottom=y+rise;
        if(bottom>base)rect(m,f,0,base,w,bottom-base,0,utility?wall:mall?pane:wall);
        if(t>bottom)rect(m,f,0,bottom,w,t-bottom,0,utility?wall:pane,utility?undefined:glass(Math.max(1,Math.round(w/(school?1.8:2.36))),n,b.id+i));
        rect(m,f,0,t-.81,w,.81,.065,wall);
        if(deep||tower){
          const edge=Math.min(w*.17,tower?.4:.56);
          rect(m,f,-(w-edge)/2,y,edge,h,.082,(i%3||tower)?wall:frame);
          if(estate||whampoa||works||school)rect(m,f,(w-edge)/2,y,edge,h,.084,frame);
        }
        if(far)continue;
        if(utility){
          if(deep){
            rect(m,f,0,y+1.3,w-.87,h*.46,.08,slate);
            for(let j=1;j<h*.46/.42;j++)rect(m,f,0,y+1.3+j*.42,w-.87,.16,.11,'#9ca69c');
            for(let a=3;a<w;a+=3)rect(m,f,a-w/2,y+.8,.22,h-.8,.16,wall);
          }
        }else if(w>3&&h>rise+.9){
          const step=tower&&!deep?3:1,dy=(h-rise)/n;
          for(let j=0;j<n;j+=step){
            const v=bottom+j*dy;
            rect(m,f,0,v,w,Math.min(dy*.42,hotel?.51:works?.77:1.08),.119,
              j%6===0&&(tower||works||old)?frame:wall);
            if(w>9&&school)ledge(m,f,0,v+.92,w,.48,cream);
            if(w>10&&hotel)ledge(m,f,0,v+.45,w,.69,wall);
          }
          if(deep){
            const cols=Math.ceil(w/(school?4.9:works?5.6:hotel?3.6:3.17));
            for(let j=1;j<cols;j++){
              const u=(j/cols-.5)*w;
              if(works||hotel||school)block(m,f,u,bottom,.21,t-bottom,.14,.16,school?wall:frame);
              else rect(m,f,u,bottom,tower?.21:.145,t-bottom,.17,wall);
            }
            if(estate||whampoa)rect(m,f,0,t-2.52,w,.67,.18,frame);
          }
        }
        if(!street||!rise||w<3)continue;
        if(works&&w>8){
          if(door!==f)bays(f,floor,w,frame);
          else if(w>30){
            const span=(w-18)/2;
            for(const s of [-1,1])bays(f,floor,span,frame,s*(9+span/2));
          }
        }
        // On Valley Road and Man Tai Street one frontage spans several
        // metres of rise. Step the shutters, shop signs and canopy together.
        function kerb(u){
          const [a,,b]=f.at(u,0,.45);
          return height(a,b);
        }
        if((mall||old||hotel||school||k==='offices')&&w>5){
          const count=Math.ceil(w/3.8),q=w/count;
          for(let j=0;j<count;j++){
            const u=(j+.5-count/2)*q,ground=kerb(u);
            const h=Math.min(3.79,t-ground-.22);
            if(h<2.42)continue;
            const shop=mall||old,glassH=shop?h-.75:h-.18;
            rect(m,f,u,ground-.36,q-.28,glassH+.36,.188,j%4===0&&old?'#7b847b':pane);
            rect(m,f,u,ground-.36,.105,glassH+.36,.204,ice);
            if(shop){
              const awning=[jade,wine,slate,'#9b5b31'][(j+i)%4];
              rect(m,f,u,ground+glassH,q-.09,.75,.21,awning);
              if(q>3.1&&j%2===0&&(door!==f||Math.abs(u)>10))
                label(signs,f,u,ground+glassH+.37,.24,q-.23,.63,['冰室','花舍','眼鏡','茶莊'][(j/2+i)%4],'',awning);
            }
            ledge(m,f,u,ground+h,q,.63,frame);
            glow(f,u,ground+glassH-.08,q-.28,.07,.26,warm);
          }
        }
        if(f===door){
          const y0=kerb(0);
          lobby(f,y0,t-y0,title,frame,k);
        }
      }
      return true;
    }
    // A section through the islet, from the wet band below sea level to
    // exposed slabs. Wrap the existing land cap without changing land masks.
    function rock(x,z){
      const shore=HKMAP.land.find(a=>a.p?.length&&Math.hypot(a.p[0][0]-x,a.p[0][1]-z)<10);
      if(!shore)return;
      const p=shore.p,n=p.length;
      const ring=(scale,y,rough)=>p.map(([a,b],i)=>{
        const d=scale+rough*.04*Math.cos(i*13.5);
        return [x+(a-x)*d,y+rough*(.29*Math.sin(i*2.9)+.14*Math.cos(i*1.27)),z+(b-z)*d];
      });
      const layers=[ring(1.24,-1,1),ring(1.15,-.24,.6),ring(1.035,2.27,.58),ring(.66,2.77,1),ring(.28,3.11,.67)];
      for(let j=1;j<layers.length;j++)for(let i=0;i<n;i++){
        const a=layers[j-1],b=layers[j],k=(i+1)%n;
        const stone=['#ab9981','#8f877b','#a2998c','#b3a594','#78766d'];
        m.tri(a[i],a[k],b[k],j===1?'#4a5049':stone[(i+j)%5]);
        m.tri(a[i],b[k],b[i],j===1?'#475349':stone[(i*j+1)%5]);
        if(j===4)m.tri(b[i],b[k],[x,3.25,z],'#a8977d');
      }
      const black='#202732';
      function band(lo,r,hi,s,c){
        const q=(i,h,d)=>[2973.14+d*Math.cos(i*Math.PI/6),h,-2260.97+d*Math.sin(i*Math.PI/6)];
        for(let i=0;i<12;i++){
          m.quad(q(i,lo,r),q(i+1,lo,r),q(i+1,hi,s),q(i,hi,s),c);
          if(s>0)m.tri(q(i,hi,s),q(i+1,hi,s),q(0,hi,0),c);
        }
      }
      band(-.8,1.15,2.93,.94,'#918878');
      band(2.93,.58,4.05,.52,black);band(4.05,.52,5.2,.46,'#da3928');
      band(5.2,.46,6.33,.38,black);band(6.33,.079,7.98,.079,black);
      for(const y of [6.96,7.98])for(let i=-3;i<3;i++){
        const a=i*Math.PI/6,b=(i+1)*Math.PI/6;
        band(y+.41*Math.sin(a),.41*Math.cos(a),y+.41*Math.sin(b),.41*Math.cos(b),black);
      }
    }
    function post(f,u,d,w,h,c){
      const [x,,z]=f.at(u,0,d),base=height(x,z);
      block(m,f,u,base-.49,w,h+.49,d-w/2,w,c);
      rect(m,f,u,base-.49,w,h+.49,d-w/2,c);
      return base;
    }
    function shelter(x,z,a=0){
      const f=plane(x,z,-Math.sin(a),Math.cos(a),7);
      const y=height(x,z),h=y+3.36;
      block(m,f,0,y-1.1,6.04,1.19,-1.99,3.98,'#9d8c7c',cream);
      rect(m,f,0,y-1.1,6.04,1.19,-1.99,'#9d8c7c');
      for(const side of [-1,1]){
        for(const d of [-1.44,1.44]){
          const [u,,v]=f.at(side*2.55,0,d);
          post(f,side*2.55,d,.21,h+.22-height(u,v),jade);
        }
        block(m,f,side*2.36,y+.27,.52,.22,-1.38,2.76,'#957258');
      }
      for(const d of [-1,1]){
        const q=(j,v,dy)=>f.at(j*(v?3.37:1.73),h+(v?0:1.27)+dy,d*v*2.35);
        m.quad(q(-1,1,0),q(1,1,0),q(1,0,0),q(-1,0,0),jade);
        m.quad(q(-1,1,0),q(1,1,0),q(1,1,-.19),q(-1,1,-.19),cream);
        m.tri(f.at(3.37*d,h,2.35),f.at(3.37*d,h,-2.35),q(d,0,0),'#33756d');
      }
      block(m,f,0,h+1.22,3.9,.18,-.12,.24,slate);
      glow(f,0,h-.23,4.7,.09,1.56,warm);
    }
    function court(x,z,k,a,w,len){
      // Build flat decks with retaining faces. A terrain-following texture
      // here would bend the penalty area down the reservoir embankment.
      const f=plane(x,z,-Math.sin(a),Math.cos(a),w),ball=k==='basketball',grass=k==='green';
      let y=height(x,z);
      for(let i=-4;i<=4;i++)for(let j=-6;j<=6;j++){
        const [u,,v]=f.at(w*i/8,0,len*j/12);
        y=Math.max(y,height(u,v));
      }
      y+=.16;
      function patch(u,v,r,d,c,lift=0){ledge(m,f,u,y+lift,r,v+d/2,c,v-d/2);}
      const pitch=ball?'#477f8b':grass?'#799560':'#43816b';
      patch(0,0,w+1.4,len+1.4,'#d3c4a8');
      patch(0,0,w,len,pitch,.024);
      const rim=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];
      for(let j=1;j<rim.length;j++){
        const q=(i,h)=>f.at(rim[i][0]*(w/2+.7),h,rim[i][1]*(len/2+.7));
        m.quad(q(j-1,y-11),q(j,y-11),q(j,y),q(j-1,y),'#928e7d');
      }
      if(far)return;
      for(const side of [-1,1]){
        const v=side*(len/2+.37);
        for(let j=-4;j<=4;j++)block(m,f,j*w/8,y,.103,3.5,v,.11,jade);
        for(const dy of [.28,1.72,3.39])rect(m,f,0,y+dy,w,.085,v,jade);
      }
      if(grass)return;
      const colour='#f9f1d7',line=(u,v,r,d)=>patch(u,v,r,d,colour,.09);
      line(0,0,w-1.9,.15);
      for(const side of [-1,1]){
        const end=side*(len/2-1),d=ball?4.8:9.5,p=ball?4.8:19;
        if(ball)patch(0,end-side*d/2,p,d,tile,.04);
        line(0,end,w-1.88,.14);line(side*(w/2-1),0,.14,len-2);
        line(0,end-side*d,p,.13);
        for(const s of [-1,1])line(s*p/2,end-side*d/2,.13,d);
        if(ball){
          block(m,f,0,y,.14,3.71,end,.15,ink);
          block(m,f,0,y+3.1,1.91,1.21,end-.06,.16,cream);
          for(const j of [-1,1])rect(m,f,0,y+3.23,.84,.54,end+.02+j*.095,wine);
        }else{
          for(const j of [-1,1])block(m,f,j*2.64,y,.12,2.43,end,.13,cream);
          block(m,f,0,y+2.4,5.4,.12,end,.13,cream);
        }
      }
      const arc=(i,r)=>f.at(r*Math.sin(i*Math.PI/14),y+.105,r*Math.cos(i*Math.PI/14));
      const r=ball?1.84:5.1;
      for(let i=0;i<28;i++)m.quad(arc(i,r),arc(i+1,r),arc(i+1,r+.14),arc(i,r+.14),colour);
    }
    function garden(x,z){
      function tileAt(i,r){
        const a=i*Math.PI/20,u=x+r*Math.cos(a),v=z+r*Math.sin(a);
        return [u,height(u,v)+.18,v];
      }
      for(let i=0;i<40;i++){
        m.quad(tileAt(i,7),tileAt(i+1,7),tileAt(i+1,9.2),tileAt(i,9.2),i%2?'#c89977':'#c6a581');
        if(!far&&i%5===0){
          const [a,b,c]=tileAt(i,6.4);
          const s=plane(a,c,Math.cos(i*Math.PI/20),Math.sin(i*Math.PI/20),2);
          for(const u of [-.72,.72])post(s,u,0,.14,.55,slate);
          block(m,s,0,b+.28,2.07,.15,-.25,.5,'#ac8056');
          block(m,s,0,b+.55,2.07,.35,-.21,.11,'#8f6548');
        }
      }
      for(const sign of [-1,1])paving(x+sign*2.8,z,x+sign*7,z,1.72);
      shelter(x,z);
    }
    return {draw,finish(items){
      for(const row of items||[]){
        init();
        const [x,z,k]=row;
        if(k==='rock')rock(x,z);
        else if(k==='garden')garden(x,z);
        else if(k==='gate'){
          const f=plane(x,z,.84,.543,13),y=height(x,z)+3.87;
          for(const side of [-1,1])post(f,side*5,0,.62,4.56,slate);
          block(m,f,0,y,11,1.65,-.23,.52,wine);
          block(m,f,0,y+1.64,12.3,.31,-.82,1.64,jade);
          label(signs,f,0,y+.84,.36,8.72,1.43,'高山劇場','KO SHAN THEATRE',wine);
          glow(f,0,y-.065,8.8,.08,.14,warm);
        }else if(k==='terrace'){
          const f=plane(x,z,-.995,-.1,40);
          for(const i of [-1,0,1]){
            const [u,,v]=f.at(i*15,0,0);
            shelter(u,v,.5*Math.PI+.1);
            if(!far)for(let j=0;j<3;j++){
              const [a,,b]=f.at(i*15,0,4-j*.79),y=height(a,b);
              block(m,f,i*15,y-1.51,9,1.98+j*.29,4-j*.79,.78,'#988c7f',j%2?'#ae7259':'#d2b89a');
            }
          }
        }else if(k==='rest'){
          for(const d of [-8,0,8])shelter(x,z+d,Math.PI/2);
        }else if(k==='shelter')shelter(x,z);
        else court(...row);
      }
      m?.finish();night?.finish('night');
    }};
  }
  return {owns,replaces,batch,allot,clearTree};
})();
