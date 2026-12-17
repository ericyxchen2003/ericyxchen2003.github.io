// Kai Tak. One pair of meshes per loaded cell, shared room mask and sign
// atlas. Survey IDs can have multiple solids (notably the drive-through pier).
window.HKKaiTakModels=(()=>{
  const {faces,badge}=HKCoastModels.geometry;
  const groups={
    stadium:[318813],
    arena:[318794],
    mall:[318787,318791,318812,318790],
    concourse:[275012],
    stand:[292392],
    dorsett:[318814,325339],
    clp:[318815,337507],
    terminal:[3262795],
    skylight:[3092603,3092606,3092607,3092608,3092609,3092661,3092662,3092663,3092664,3092665,3092666,3092720,3092724,3092725,3092726,3092779,3092786,3092787,3092788],
    air:[3335073,3335074,3335075],
    trade:[3341618],
    tax:[3312496],
    hall:[3341619],
    twins:[3297460,3297451],
    sky:[3296884],
    station:[3120184,3259764],
    health:[3289885,3289886,3289887,3289888],
    children:[3016246,3288216,3259823],
    animal:[3324628,3324630],
    school:[3298940],
    sunny:[3060112,3078996],
    cing:[3015771,3008211,3015772,3015823,3015830,3015831,3015892,3261323],
    tak:[3323344,3079764,3079765,3079816,3079817,3080667,3080668,3106137,3106196,3323345],
    light:[286865,286867,286870,286871,286872,286873,286874,286949,286950,286953,3286676,3286677],
    one:[3028858,3057082,3057445,3068634,3069234,3106649,3132360,3145283,3148602,3162919,3174863,3178079,3183781,3205128,3205610,3212490,3214475,3234428,3235605,3235606,3235607,3235609,3236003,3236004,3236005,3236006,3236009,3236011,3236635,3236636,3236637,3236639,3236641,3236642,3237484,3256958,3259375,3260074,3262438,3267775,3268364,3270022,3270461,3271097,3271631,3272529,3272656,3309373],
    henley:[290454,290455,290456,290519,299822,299823,299824,299825,299826,300105,300106,300107,300108,300142,300143,300172,318761,318762,318763,318764,318765,318766,330880,3290283,3290337,3290341,3330594,3330648,3330649,3330650,3330651,3330652,3330653,3330654,3330655,3330721,3330723,3330724,3330725,3330726,3330727,3330728,3330729,3330730,3330731,3330732,3330848,3335791],
    harbour:[3289738,3325190,3274778,3274780,3276764,3276765,3276809,3276810,3276811,3276812,3276855,3276909,3286016,3288749,3288914,3288915,3288916,3288917,3289221,3289222,3289223,3289256,3289257,3289258,3289259,3289337,3289729,3289731,3289734,3289736,3289737,3289739,3314328,3314329,3314415,3314417,3314418,3323165,3323168,3323169,3324150,3324307,3325192,3325193,3325194,3325195,3325196,3325197,3325473],
    cullinan:[3295422,3295423,3295424,3295425,3295426],
    perimeter:[3291941,3276337,3098253,3098254,3098476,3098477]
  };
  const types=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&b.p?.length>=3&&owns(b.id);
  // The street pavilions are A and B1. The retail connections stay indoors.
  const gates=[[3120184,3151.73,-3863.07,'A'],[3259764,3074.67,-3937.04,'B1']];
  const exit=(x,z,ref)=>gates.some(([,a,b,c])=>ref===c&&Math.hypot(x-a,z-b)<1);
  function clearTree(x,z){
    if(x<2370||x>4820||z< -4300||z> -800)return false;
    // The youth ground, glass doors and covered taxi road need open sightlines.
    return x>2492&&x<2616&&z> -3221&&z< -3045||
      x>4220&&Math.abs(z+1287-(x-4238)*.964+48)<51||
      x>3100&&x<3150&&z> -4084&&z< -4014||
      x>3110&&x<3198&&z> -4035&&z< -3983||
      x>3072&&x<3093&&z> -3957&&z< -3932||
      gates.some(([,a,b])=>Math.hypot(x-a,z-b)<12);
  }
  function cap(m,p,holes,y,col){
    const rings=[p,...holes].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),v=rings.flat();
    for(const t of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))m.tri(...t.map(i=>[v[i].x,y,v[i].y]),col);
  }
  function panel(m,f,u,y,w,h,d,col){m.quad(f.at(u-w/2,y-h/2,d),f.at(u+w/2,y-h/2,d),f.at(u+w/2,y+h/2,d),f.at(u-w/2,y+h/2,d),col);}
  const ivory='#f1eddf',ink='#193344',aqua='#337c78',copper='#c59568',warm='#ffe0aa',silver='#c6d4d2';
  const doors={
    3335073:['AIRSIDE','KAI TAK',2982,-3898],3297460:['SOGO','崇光啟德店',3158,-4110],
    3297451:['SNDO','三道 • THE TWINS',3335,-3935],3296884:['天璽・天','CULLINAN SKY',3040,-3909],
    3312496:['稅務中心','INLAND REVENUE CENTRE',2965,-4051],3341618:['工業貿易大樓','TRADE AND INDUSTRY TOWER',2906,-4035],
    3341619:['啟德社區會堂','KAI TAK COMMUNITY HALL',2841,-3986],318814:['啟德帝盛酒店','DORSETT KAI TAK',2634,-3026],
    318815:['中電總部','CLP',2575,-2954],318794:['啟德體藝館','KAI TAK ARENA',2690,-3270],
    318812:['啟德零售館 1','KAI TAK MALL',2675,-3382],318787:['啟德零售館 2','KAI TAK MALL',2694,-3304],
    318791:['啟德零售館 3','KAI TAK MALL',2523,-3266],318790:['運動健康中心','SPORTS HEALTH CENTRE',2606,-3174],
    3289887:['啟德醫院','SPECIALIST OUTPATIENT',3781,-2474],3289888:['啟德醫院','ONCOLOGY',3866,-2382],
    3259823:['香港兒童醫院 B座','CHILDREN’S HOSPITAL • B',4087,-2186],3016246:['香港兒童醫院 A座','CHILDREN’S HOSPITAL • A',3977,-2292],
    3324630:['動物管理及動物福利綜合大樓','ANIMAL WELFARE',3695,-2680],3298940:['浸信會孔憲紹天虹小學','BAPTIST RAINBOW PRIMARY SCHOOL',3410,-3610],
    3060112:['晴朗商場','CHING LONG',3394,-3906],3078996:['德朗邨','TAK LONG ESTATE',3578,-3690],
    3015823:['啟晴邨','KAI CHING ESTATE',3486,-4054],3236637:['啟德一號','ONE KAI TAK',3192,-3621],
    3270022:['嘉匯','K. CITY',3225,-3658],3212490:['OASIS','KAI TAK',3160,-3586],
    300172:['THE HENLEY','KAI TAK',2948,-3362],299825:['嘉峯匯','K.SUMMIT',2990,-3408],
    3290341:['尚・珒溋','UPPER RIVERBANK',3035,-3452],3289738:['啟德海灣','KT MARINA',3515,-2131],
    3325190:['MIAMI QUAY','KAI TAK',3922,-1735],3288914:['柏蔚森','PAVILIA FOREST',4090,-1624],
    3314418:['維港一號','ONE VICTORIA',3870,-1843],3274778:['維港・雙鑽','TWIN VICTORIA',3423,-2218]
  };
  function batch(group,s,height,far=false){
    const {shell}=HKCoastModels.geometry,{rect,roof,label,ledge}=HKTsimModels.geometry;
    const {glass,block,plane}=HKJordanModels.geometry;
    let m,l;
    const solid=()=>m??=shell('啟德 • 航空城',group,'rooms');
    const lamps=()=>l??=shell('啟德 • 夜景',group);
    const glow=(...a)=>{if(!far)rect(lamps(),...a);};
    function front(fs,x,z){
      let best,score=-Infinity;
      for(const f of fs){
        const [u,,v]=f.at(0,0,0),[a,,b]=f.at(0,0,1);
        const d=Math.hypot(u-x,v-z),facing=((x-u)*(a-u)+(z-v)*(b-v))/(d||1);
        const rank=28*facing+Math.min(22,f.w)-d-(f.w<6?36:0);
        if(rank>score){score=rank;best=f;}
      }
      return best;
    }
    function sill(b,f){
      if(b.base>1)return b.basePD;
      const [x,,z]=f.at(0,0,0);
      return Math.min(b.basePD,height(x,z))-.62;
    }
    function entrance(f,y,text,color=ink,span=16,d=.44){
      const w=Math.min(f.w*.87,span);
      if(w<3)return;
      rect(m,f,0,y-.65,w,5.6,d,color);
      if(far)return;
      const n=Math.max(2,Math.floor(w/1.65));
      for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*w;
        rect(m,f,u,y,w/n-.12,3.1,d+.05,i%3?'#385861':'#638187');
        rect(m,f,u,y+1,w/n-.16,.1,d+.09,silver);
        rect(m,f,u+.42,y+.76,.055,1.05,d+.1,ivory);
      }
      block(m,f,0,y+3.12,w+.3,.2,d,.89,silver,ink);
      glow(f,0,y+3.05,w,.095,d+.11,warm);
      label(s,f,0,y+4.14,d+.1,w*.9,1.58,text[0],text[1],color);
    }
    // The entrance forecourt belongs to the stadium tile. Its path follows
    // the same superellipse, just outside the glazed drum on the podium.
    function forecourt(at,n){
      const y=15.4;
      for(let i=0;i<n;i++){
        const paving=(lo,hi,c)=>m.quad(at(i,lo,y+.045),at(i+1,lo,y+.045),at(i+1,hi,y+.045),at(i,hi,y+.045),c);
        paving(.828,.913,i%2?'#bab6ad':'#b5afa3');
        paving(.913,.92,ivory);
        paving(.92,.985,i%4?'#938d80':'#af9d83');
        if(!far&&i%2===0)lamps().quad(at(i,.982,y+.065),at(i+.78,.982,y+.065),at(i+.78,.984,y+.065),at(i,.984,y+.065),'#ecc87c');
      }
      function gardenBed(x,z,w,d){
        const f=plane(x,z,0,1,w);
        block(m,f,0,y,w,.67,-d/2,d,'#897b69','#d8ccaf');
        rect(m,f,0,y,w,.67,-d/2,'#a39886');
        block(m,f,0,y+.62,w-.74,.42,-d/2+.38,d-.76,'#58744e','#789350');
        if(far)return;
        for(let u=-w/2+3;u<w/2;u+=7.4){
          block(m,f,u,y+.9,.31,2.84,-.14,.29,'#675c45');
          const pt=(i,h,r)=>f.at(u+r*Math.cos(i*Math.PI/3),y+h,r*Math.sin(i*Math.PI/3));
          for(let i=0;i<6;i++){
            m.quad(pt(i,3,1.44),pt(i+1,3,1.44),pt(i+1,4.29,2.48),pt(i,4.29,2.48),'#446740');
            m.tri(pt(i,4.29,2.48),pt(i+1,4.29,2.48),pt(0,6.03,0),i%2?'#739453':'#547e49');
          }
        }
        glow(f,0,y+.5,w-.2,.13,d/2+.02,warm);
      }
      for(const side of [-1,1]){
        const face=plane(2820,-2902+side*151,0,side,60);
        for(let i=-4;i<=4;i++){
          const u=i*6.2;
          ledge(m,face,u,y+.046,5.91,28,i%2?'#ac9e8b':'#d8ccba',-12);
          if(far)continue;
          for(let a=0;a<4;a++)ledge(m,face,u,y+.071,4.55,a*7+.46,ivory,a*7);
        }
        // Direction boards sit on the concourse, with illuminated lintels.
        for(const sign of [-1,1]){
          const u=sign*20;
          block(m,face,u,y,2.52,6.2,3,.68,ink);
          rect(m,face,u,y,2.52,6.2,3,ink);
          block(m,face,u,y+6.18,2.65,.3,2.9,.85,aqua);
          glow(face,u,y+5.69,2.54,.12,3.71,'#8af4ed');
          label(s,face,u,y+4.18,3.73,2.2,2.2,(side<0?['A','B']:['G','H'])[sign===1?1:0],'',ink);
          label(s,face,u,y+1.93,3.73,2.31,.71,'主場館','STADIUM',aqua);
        }
      }
      for(const a of [[2782,-3073,23,5],[2871,-3075,28,6],[2920,-3074,38,7],[2953,-3039,25,9],[2960,-3004,41,8],[2962,-2957,29,6],[2954,-2913,28,7],[2930,-2854,13,5],[2781,-2743,17,5],[2864,-2743,19,5],[2708,-2843,19,5],[2719,-3032,21,6]])gardenBed(...a);
      const f=plane(2964,-2981,1,0,155);
      for(let i=-4;i<=4;i++)ledge(m,f,0,y+.04,154,2.12*i+1,i%2?'#bdb4a5':'#d6ceb9',2.12*i-.91);
    }
    // The pearl uses staggered rings. A recessed seam and a second, tilted
    // triangle keep the facets readable without animated reflections.
    function stadium(b){
      const cx=2820.1,cz=-2902.15,n=far?40:104,step=2*Math.PI/n;
      function at(i,r,y){
        const a=i*step,warp=t=>Math.sign(t)*Math.pow(Math.abs(t),.86);
        const x=114.25*r*warp(Math.cos(a)),z=139.55*r*warp(Math.sin(a));
        return [cx+x-z*.017,y,cz+z+x*.017];
      }
      const rings=[[.827,b.basePD],[.827,21.6],[.884,24],[.941,28.6],[.977,33.3],[1,38.6],[1,43.9],[.986,48.5],[.945,53.5]];
      const pearl=['#454578','#66609d','#827bb3','#b299c2','#91a1bd','#7597b1','#579ca4','#797fa7'];
      for(let i=0;i<n;i++){
        for(let j=1;j<rings.length;j++){
          const [r,y]=rings[j-1],[v,t]=rings[j],off=j<3?0:j%2*.5,prev=j<4?0:(j-1)%2*.5;
          const a=at(i+prev,r,y),e=at(i+1+prev,r,y),c=at(i+1+off,v,t),d=at(i+off,v,t);
          if(j<=2){
            m.quad(a,e,c,d,j===1?ink:silver);
            if(j===1&&!far){
              m.quad(at(i+.05,r+.001,y+.18),at(i+.94,r+.001,y+.18),at(i+.94,r+.001,t-.36),at(i+.05,r+.001,t-.36),'#497083',glass(3,1,i));
              lamps().quad(at(i,r+.002,t-.3),at(i+1,r+.002,t-.3),at(i+1,r+.002,t-.09),at(i,r+.002,t-.09),warm);
            }
            continue;
          }
          const hue=(Math.floor(3+2.4*Math.sin(i*step*4+j*.37)+j*.47)+8)%8;
          const k=(i*23+j*7)%11;
          const [p,q,u,vv]=j%2?[a,e,d,c]:[e,c,a,d];
          m.tri(p,q,u,pearl[(hue+(k<3?1:0))%8]);m.tri(u,q,vv,pearl[(hue+7+(k%3))%8]);
          if(!far){
            const edge=(a,b)=>a.map((x,i)=>x*.971+b[i]*.029);
            m.quad(u,q,edge(q,p),edge(u,p),'#413c68');
            m.quad(a,e,edge(e,c),edge(a,d),'#5b5579');
            if(k===2||k===5)lamps().quad(...[u,q,edge(q,p),edge(u,p)].map(([x,h,z])=>[cx+(x-cx)*1.001,h,cz+(z-cz)*1.001]),i%3?'#9c9ced':'#6ce7ed');
          }
        }
        const span=(r,y,v,t,col)=>m.quad(at(i,r,y),at(i+1,r,y),at(i+1,v,t),at(i,v,t),col);
        span(.945,53.5,.93,54.6,ink);
        span(.93,54.6,.775,59.5,i%2?'#d4d8dc':'#e7e7e6');
        span(.775,59.5,.641,60,'#e9eaeb');
        span(.641,60,.587,59.3,'#bbc6d0');
        span(.587,59.3,.587,56.4,'#586976');
        lamps().quad(at(i,.944,53.8),at(i+1,.944,53.8),at(i+1,.939,54.22),at(i,.939,54.22),i%7?'#acbcff':'#84ede7');
        if(!far&&i%2===0)m.quad(at(i,.925,54.91),at(i+.061,.925,54.91),at(i+.061,.589,59.39),at(i,.589,59.39),'#8396a1');
        // Keep the bowl closed down to the playing surface.
        span(.586,56.4,.67,41,'#303a50');
        const rows=far?4:16;
        for(let j=0;j<rows;j++){
          const r=j/rows,v=(j+1)/rows;
          span(.67-.15*r,41-23*r,.67-.15*v,41-23*v,j%4===0?'#53677c':(i+j)%5?'#347a83':'#92b7b4');
        }
        span(.52,18,0,18,'#467653');
      }
      forecourt(at,n);
      const ground=(x,z,w,h,c,y=18.12)=>m.quad([cx+x-w/2,y,cz+z-h/2],[cx+x+w/2,y,cz+z-h/2],[cx+x+w/2,y,cz+z+h/2],[cx+x-w/2,y,cz+z+h/2],c);
      for(let i=0;i<12;i++)ground(0,(i-5.5)*9,71,9,i%2?'#529558':'#5a9e5d',18.06);
      for(const a of [-1,1]){
        ground(34*a,0,.27,105,ivory);ground(0,52.5*a,68,.27,ivory);
        ground(0,36*a,40,.24,ivory);
        for(const k of [-1,1])ground(k*20,44.25*a,.24,16.5,ivory);
        if(!far&&s){
          const f=plane(cx,cz+a*115.7,0,a,48);
          label(s,f,0,19.1,.2,28,3.85,'啟德主場館','KAI TAK STADIUM',ink);
        }
      }
      ground(0,0,68,.27,ivory);
      const circle=(i,r)=>[cx+r*Math.cos(i*Math.PI/16),18.15,cz+r*Math.sin(i*Math.PI/16)];
      for(let i=0;i<32;i++)m.quad(circle(i,9),circle(i+1,9),circle(i+1,9.26),circle(i,9.26),ivory);
    }
    function sports(b,fs,k,door){
      const open=k==='concourse',arena=k==='arena',stand=k==='stand',mall=k==='mall';
      const top=b.top;
      const name=doors[b.id],back=arena?'#163f3b':mall?'#514138':ink;
      for(const f of fs){
        const base=sill(b,f),w=f.w;
        const y=mall?Math.max(15.4,base):base,h=top-y;
        if(y>base)rect(m,f,0,base,w,y-base,0,'#525853',glass(Math.ceil(w/3),2,b.id));
        if(open){
          // The cut faces follow the deck perimeter, including its underpasses.
          rect(m,f,0,y,w,h,0,'#aaa89e');
          if(w<2)continue;
          rect(m,f,0,y+.4,w,h-2.2,.035,'#43575b');
          rect(m,f,0,top-1.3,w,1.25,.1,ivory);
          if(far)continue;
          for(let u=-w/2+.6;u<w/2;u+=6.5)rect(m,f,u,y,.63,h-.86,.1,'#bcbcb3');
          glow(f,0,top-1.5,w,.1,.14,warm);
          if(w>70)label(s,f,0,top-3.35,.15,19,2.86,'啟德體育園','KAI TAK SPORTS PARK',ink);
          continue;
        }
        if(stand){
          rect(m,f,0,y,w,h,0,'#415d64');
          const east=f.at(0,0,1)[0]>f.at(0,0,0)[0];
          rect(m,f,0,top-2.5,w,2.48,.21,ivory);
          if(east&&w>50){
            // Stepped bank under the cantilever, facing the mapped track.
            const rows=far?5:19;
            for(let j=0;j<rows;j++){
              const dy=17/rows,depth=10/rows;
              block(m,f,0,top-6-(j+1)*dy,w,dy,j*depth,depth,j%4?'#558c83':'#d0d9bf','#92b2a9');
            }
            ledge(m,f,0,top-.28,w,12,ivory);
            rect(m,f,0,top-1.24,w,.99,12,silver);
            for(let u=-w/2+3;u<w*.5;u+=7){
              m.tri(f.at(u,top-4,.1),f.at(u,top-.27,.1),f.at(u,top-.27,11.8),'#92a39d');
              glow(f,u,top-1.09,3,.23,12.03,warm);
            }
            label(s,f,0,top-3.4,.32,23,2.7,'啟德青年運動場','KAI TAK YOUTH SPORTS GROUND',aqua);
          }else if(w>1){
            const count=Math.ceil(w/4);
            for(let j=0;j<count;j++){
              const u=((j+.5)/count-.5)*w;
              rect(m,f,u,y+4,w/count*.85,h-7,.12,j%3===1?'#829d91':'#90bdb4');
            }
          }
          continue;
        }
        const band=Math.min(5.1,h*.46);
        rect(m,f,0,y,w,h,0,arena?'#22443f':'#493f3e');
        rect(m,f,0,y,w,band,.018,'#42636b',glass(Math.ceil(w/2.6),1,b.id));
        const count=Math.max(1,Math.ceil(w/(far?5.2:1.6))),a=w/count;
        for(let j=0;j<count;j++){
          const u=(j+.5-count/2)*a,shade=(j*13+Math.floor(j/4)*7)%9;
          const c=(arena?['#2e6358','#65a48c','#d8e8c3','#a7c4a2','#587a69','#e6e8c8','#1d5b52','#80ac81','#cedec3']:
            ['#b48262','#bd916b','#e9d5ac','#dfb684','#816648','#b8825e','#dcb47d','#94836c','#e9c997'])[shade];
          const y1=y+band+(shade%4)*.32;
          rect(m,f,u,y1,a*.89,top-y1-.34,.115,c);
          if(!far&&w>6){
            rect(m,f,u+a*.35,y1,.13,top-y1-.32,.14,ivory);
            if(j%3===1)glow(f,u,y1,.12,(top-y1)*.72,.19,arena?'#8cdab3':warm);
          }
        }
        rect(m,f,0,top-.34,w,.34,.15,ivory);
        if(mall&&h>14){
          for(let j=1;j<4;j++)rect(m,f,0,y+band+(h-band)*j/4,w,.37,.21,ink);
          if(w>9)rect(m,f,0,y+band+1,w*.84,2,.23,'#446166',glass(Math.ceil(w/2.4),1,b.id));
        }
        if(!far&&mall&&w>6){
          const panes=Math.ceil(w/2.4);
          for(let j=0;j<panes;j++)rect(m,f,(j+.5-panes/2)*w/panes,y,.18,band,.13,copper);
          rect(m,f,0,y+.61,w,.14,.18,silver);
        }
        if(w>8){
          ledge(m,f,0,y+band-.31,w,.89,ivory);
          glow(f,0,y+band-.37,w,.1,.82,warm);
        }
        if(f===door){
          entrance(f,y+.24,name,back,22);
          if(w>30)label(s,f,0,top-2.59,.37,Math.min(25,w*.7),3.4,name[0],name[1],back);
        }
      }
      roof(m,b,top,open?'#c4baaa':stand?ivory:'#bec8c2');
      if(arena){
        // Roof seams and recessed strips follow the taper, not an enclosing box.
        const f=plane(2704,-3260,-.999,-.04,135);
        for(let j=-7;j<=7;j++){
          const depth=74+2.35*(j+7);
          ledge(m,f,-j*9,top+.09,.57,-depth,ivory,-9);
          if(j%3===0)ledge(m,f,-j*9+2,top+.08,2.4,-depth+8,'#739098',-16);
        }
      }
    }
    // Terminal deck and street-level pieces are separate solids. Never fill
    // the vehicle slot between the latter, even in the distant version.
    function terminal(b,fs,light){
      const top=b.top,up=b.basePD>10;
      for(const f of fs){
        const y=sill(b,f),h=top-y,w=f.w;
        rect(m,f,0,y,w,h,0,up?'#407482':'#567375',glass(Math.ceil(w/3.5),Math.max(1,Math.round(h/4)),b.id));
        if(w<1)continue;
        rect(m,f,0,top-.57,w,.57,.12,ivory);
        if(light||!up||w<34){
          if(!far&&w>3)for(let a=-w/2+.9;a<w/2;a+=light?3:5)rect(m,f,a,y,.22,h,.13,silver);
          if(!far&&!up&&w>18){
            const n=Math.ceil(w/55);
            for(let j=0;j<n;j++){
              const u=((j+.5)/n-.5)*w;
              rect(m,f,u,y+.32,8.5,4,.17,ink);
              for(let i=-2;i<=2;i++)rect(m,f,u+i*1.46,y+.5,1.35,2.95,.21,'#678f96');
              glow(f,u,y+3.63,8,.17,.22,warm);
              if(j%2===0)label(s,f,u,y+5.12,.25,12.8,1.9,'啟德郵輪碼頭','KAI TAK CRUISE TERMINAL','#1b606e');
            }
          }
          continue;
        }
        const count=Math.max(1,Math.round(w/24)),step=w/count;
        for(let j=0;j<count;j++){
          const u=(j+.5-count/2)*step;
          for(const side of [-1,1]){
            const at=(q,r,d)=>f.at(u+q*side*step,y+r*h,d);
            m.quad(at(.029,0,.3),at(-.029,0,.3),at(.34,1,1.13),at(.405,1,1.13),ivory);
          }
          if(far)continue;
          for(let i=-3;i<=3;i++)rect(m,f,u+i*step/7,y,.155,h,.14,silver);
          for(let i=-4;i<4;i++){
            const a=i/8,c=(i+1)/8;
            const at=(v,d,t)=>f.at(u+step*v,top+.2-6*v*v+t,d);
            m.quad(at(a,0,0),at(c,0,0),at(c,1.9,0),at(a,1.9,0),ivory);
            m.quad(at(a,1.9,0),at(c,1.9,0),at(c,1.9,-.85),at(a,1.9,-.85),silver);
            lamps().quad(at(a,1.91,-.71),at(c,1.91,-.71),at(c,1.91,-.9),at(a,1.91,-.9),'#ccf0ec');
          }
          if(j%6===3)label(s,f,u,y+8,1.31,20,3.3,'啟德郵輪碼頭','KAI TAK CRUISE TERMINAL','#215b66');
        }
        rect(m,f,0,y,w,1.4,.4,ivory);
        rect(m,f,0,y+6,w,.58,.31,silver);
        if(w>500){
          // A continuous walk between planted terraces at the edge of the roof.
          ledge(m,f,0,top+.12,w-3,-6.7,'#deceb2',-2.6);
          for(let j=0;j<count;j++){
            const u=(j+.5-count/2)*step;
            block(m,f,u,top+.1,step-.9,1.04,-2.4,2.14,'#56784d','#87a45e');
            if(!far)block(m,f,u,top+.07,step-3,.48,-10,3.1,'#8eaa68','#aec078');
          }
        }
      }
      roof(m,b,top,light?'#c3d0ca':up?'#7d9d60':'#a8b7ad');
      if(up&&!light){
        roof(m,b,b.basePD,'#b9c7c6');
        if(far)return;
        const f=plane(4482,-1115,-.695,.719,74);
        for(const side of [-1,1]){
          const d=side*2.75;
          ledge(m,f,0,b.basePD-.06,76,d+.35,ink,d-.35);
          for(let i=-6;i<=6;i++){
            ledge(m,f,i*5.8,b.basePD-.09,4.25,d+.21,ivory,d-.21);
            ledge(lamps(),f,i*5.8,b.basePD-.10,4.2,d+.19,warm,d-.19);
          }
        }
      }
    }
    function commercial(b,fs,k,door){
      const t=b.top,name=doors[b.id],sogo=b.id===3297460;
      const fold=k==='air',twins=k==='twins',bronze=k==='trade',retail=k==='sky'||k==='sunny'||b.id===3335073;
      const edge=bronze?'#c2895f':k==='dorsett'||k==='sky'?'#d4b381':fold?'#c0dbd3':silver;
      const pane=fold?'#48808a':bronze?'#5e7575':twins?'#355971':k==='dorsett'?'#4d555b':'#527182';
      const low=twins?(sogo?'#972b3c':'#745838'):bronze?'#784332':fold?'#1d514c':ink;
      for(const f of fs){
        const y=sill(b,f),w=f.w,h=t-y;
        const base=b.base>1?y:Math.min(t-2.2,y+(twins?25:retail?8:5.6));
        rect(m,f,0,y,w,h,0,pane,glass(Math.ceil(w/2.4),Math.max(1,Math.round(h/4)),b.id));
        if(w<.6)continue;
        const cols=Math.max(1,Math.round(w/(fold?2.1:twins?3.5:bronze?2.7:4.6))),a=w/cols;
        const floor=Math.max(1,Math.round((t-base)/4.2));
        if(w>=2.5){
          for(let j=0;j<floor;j+=far?4:1){
            const y0=base+(t-base)*j/floor;
            rect(m,f,0,y0,w,retail?1.07:fold?.21:twins?.32:.69,.045,edge);
            if(!far&&bronze&&w>13){
              const sw=Math.min(12,w*.32),u=(.5-j/floor)*(w-sw)*.93;
              rect(m,f,u,y0,sw,3.66,.31,'#264941');
              block(m,f,u,y0,sw,.54,.32,.82,ivory);
              block(m,f,u,y0+.53,sw,.98,.34,.73,j%2?'#6f995e':'#577c48');
              glow(f,u,y0+3.09,sw,.1,.36,warm);
            }
          }
          for(let j=0;j<cols;j+=far?4:1){
            const u=(j+.5-cols/2)*a;
            if(fold&&!far){
              // Alternating light and dark flutes in front of the vision glass.
              m.quad(f.at(u-.49,base,.06),f.at(u,base,.32),f.at(u,t,.32),f.at(u-.49,t,.06),edge);
              m.quad(f.at(u,base,.32),f.at(u+.2,base,.06),f.at(u+.2,t,.06),f.at(u,t,.32),'#628a8e');
            }else{
              rect(m,f,u,base,bronze?.61:twins&&j%4===0?.64:.21,t-base,.14,edge);
              if(!far&&twins&&j%4===0)glow(f,u,base,.12,t-base,.16,'#accce7');
            }
          }
        }
        if(b.base<=1){
          const dy=base-y;
          rect(m,f,0,y,w,dy,.14,twins?'#c1b79c':'#31464c');
          if(twins&&w>6){
            const bars=Math.round(w/(far?4:1.6));
            for(let j=0;j<bars;j++)rect(m,f,((j+.5)/bars-.5)*w,y+5.3,w/bars*.56,dy-5.3,.18,j%4===1?ivory:'#a98865');
            if(w>21){
              const span=Math.min(w*.74,31);
              rect(m,f,0,y+8,span,14,.23,low);
              label(s,f,0,y+15,.29,span*.93,7.4,sogo?'SOGO':'SNDO','',low,ivory);
              glow(f,0,y+8.24,span,.24,.28,warm);
            }
          }
          const gh=Math.min(5.1,dy);
          if(!far&&w>2){
            for(let j=0;j<cols;j++)rect(m,f,(j+.5-cols/2)*a,y+.24,a-.16,gh-.5,.19,j%3?'#4a686c':'#6c8889');
            block(m,f,0,y+gh-.31,w,.34,.16,.71,edge);
            glow(f,0,y+gh-.4,w-.2,.08,.39,warm);
          }
          if(f===door)entrance(f,y+.48,name,low,18);
          if(b.id===3335073&&w>32)label(s,f,0,t-5,.45,22,4.1,'AIRSIDE','',low);
        }
        if(w>2){
          rect(m,f,0,t-.64,w,.64,.31,edge);
          if(twins&&w>30)for(let i=1;i<=3;i++)rect(m,f,0,t-i*4,w,.6,.29,silver);
          if(retail||bronze||b.id===3335075)block(m,f,0,t-.19,w,.87,.02,.41,'#608059','#839d72');
          if(w>10)glow(f,0,t-.81,w,.16,.19,fold?'#b5e4d4':warm);
        }
      }
      roof(m,b,t,retail||bronze||b.id===3335075?'#899e75':'#b4c2c2');
    }
    function community(b,fs,k,door){
      const t=b.top,child=k==='children',school=k==='school';
      const shades=child||school?['#ebba53','#499bba','#dd8857','#80b7a8','#a8c574']:['#6389a1','#738897','#94b8bc'];
      for(const f of fs){
        const w=f.w,y=sill(b,f),h=t-y;
        rect(m,f,0,y,w,h,0,'#e4e8e3');
        if(w<1.6)continue;
        const n=Math.max(1,Math.round(h/4.1)),dy=h/n;
        if(far)rect(m,f,0,y+.5,w*.96,h-1,.044,'#628393',glass(Math.ceil(w/2.5),n,b.id));
        for(let i=0;i<n;i+=far?3:1){
          if(!far)rect(m,f,0,y+(i+.16)*dy,w-.2,.64*dy,.038,'#54788a',glass(Math.ceil(w/2.4),1,b.id+i));
          rect(m,f,0,y+(i+.02)*dy,w,.43,.13,ivory);
          if(w>10&&!far)ledge(m,f,0,y+(i+.84)*dy,w,.33,silver);
        }
        const count=Math.ceil(w/6),a=w/count;
        for(let j=0;j<count;j++){
          const u=(j+.5-count/2)*a;
          rect(m,f,u,y,.32,h,.14,ivory);
          for(let i=0;i<n;i+=far?n:4){
            const idx=(j*7+Math.floor(i/4)+b.id)%shades.length;
            rect(m,f,u+a*.19,y+dy*i,(child||school?.23:.31)*a,Math.min(n-i,far?n:4)*dy,.19,shades[idx]);
          }
        }
        if(w>12){
          rect(m,f,0,t-1.5,w,1.5,.24,ivory);
          if(f===door){
            entrance(f,y+.45,doors[b.id],child?aqua:ink,19);
            label(s,f,0,t-4,.28,Math.min(w*.7,24),3.3,...doors[b.id].slice(0,2),child?aqua:'#285277');
          }
          glow(f,0,t-1.61,w,.1,.25,'#c6e1ee');
        }
      }
      roof(m,b,t,silver);
    }
    function station(b,fs){
      const [,x,z,ref]=gates.find(g=>g[0]===b.id),gate=front(fs,x,z);
      for(const f of fs){
        const y=sill(b,f),w=f.w,t=b.top;
        rect(m,f,0,y,w,t-y,0,'#435f6c',glass(Math.ceil(w/2),1,b.id));
        block(m,f,0,t-.72,w,.74,0,.31,silver);
        if(far)continue;
        for(let i=-w/2+.3;i<w/2;i+=1.66)rect(m,f,i,y,.12,t-y-.7,.1,ivory);
        if(f!==gate)continue;
        const span=Math.min(w-.49,8.6),a=t-4.97;
        rect(m,f,0,y,span,t-y-.83,.16,'#14262b');
        for(let i=0;i<5;i++)rect(m,f,0,a+.13*i,span-i*.28,.082,.19,silver);
        for(const side of [-1,0,1])block(m,f,side*span*.42,a,.125,1.53,.2,.43,silver);
        block(m,f,0,t-.85,w,.31,.27,1.06,'#a12939');
        glow(f,0,t-2.29,span,.16,.32,warm);
        if(s){
          const p=(u,v)=>f.at(u*span/2,t-1.56+v*.63,.38);
          s.quad(HKRailMarks.header('啟德','Kai Tak',ref,span,1.26),[p(-1,-1),p(1,-1),p(1,1),p(-1,1)]);
        }
      }
      roof(m,b,b.top,silver);
    }
    const colours={
      cing:['#ede7cd','#597078','#66aaa3'],tak:['#e6dfcd','#536a73','#bc885b'],
      light:['#deded5','#5c7378','#587e93'],one:['#ccc8b8','#415964','#a58162'],
      henley:['#e2dccc','#42586a','#ad966e'],harbour:['#d6e1df','#416574','#86acb1'],
      cullinan:['#ebe4d4','#355268','#ad8b5a'],perimeter:['#ddd6c5','#627880','#a97956']
    };
    function towers(b,fs,k,door){
      const [wall,pane,trim]=colours[k],t=b.top,estate=k==='cing'||k==='tak'||k==='light';
      for(const f of fs){
        const w=f.w,y=sill(b,f),h=t-y;
        rect(m,f,0,y,w,h,0,wall);
        if(w<1.21||h<1.8)continue;
        const rows=Math.max(1,Math.round(h/3.13)),n=Math.max(1,Math.round(w/(estate?3:4.2)));
        rect(m,f,0,y+.26,w*.91,h-.58,.03,pane,glass(n*2,rows,b.id));
        if(w>3){
          rect(m,f,-w*.4,y,w*(estate?.19:.065),h,.12,trim);
          rect(m,f,w*.43,y,.29,h,.12,wall);
        }
        if(w>5&&!far){
          for(let j=0;j<rows;j+=estate?3:1){
            const a=y+j*h/rows;
            rect(m,f,0,a,w,estate?.48:.23,.15,wall);
            if(!estate&&w>9)ledge(m,f,0,a+.18,w,.31,ivory);
          }
          for(let i=1;i<n;i++)rect(m,f,w*(i/n-.5),y,i%3?.18:.58,h,.16,i%3?wall:trim);
          if(!estate)rect(m,f,0,t-.79,w,.78,.26,trim);
        }
        if(f===door&&h>6)entrance(f,y+.48,doors[b.id],estate?aqua:ink,12);
      }
      roof(m,b,t,estate?'#bcb6a8':'#9baeb1');
    }
    // Extend the shoulders of the surveyed pedestrian spine. The centre
    // remains the original bridge, with its fitted landings and piers.
    function garden([i,n,x,z,y,dx,dz,len,junction]){
      const f=plane(x,z,-dz,dx,len),w=len+.02;
      const slab=(u,v,h,a,b,c)=>ledge(m,f,u,y+h,a,v+b/2,c,v-b/2);
      for(const side of [-1,1]){
        const outer=side*8.6;
        slab(0,side*5,0,w,7.2,'#d6c9af');
        slab(0,side*5,-.58,w,7.2,'#98aaa9');
        rect(m,f,0,y-.58,w,.6,outer,ivory);
        rect(m,f,0,y-.58,w,.6,side*1.46,'#9ba5a5');
        if(i===0||i===n-1){
          const u=(i===0?-1:1)*len/2;
          m.quad(f.at(u,y,outer),f.at(u,y,side*1.44),f.at(u,y-.58,side*1.44),f.at(u,y-.58,outer),silver);
        }
        if(junction)continue;
        rect(m,f,0,y,w,.91,outer,'#6d9898');
        rect(m,f,0,y+.91,w,.1,outer,ivory);
        glow(f,0,y-.33,w,.13,outer+side*.02,warm);
        const a=side*6.42;
        block(m,f,0,y,len-.43,.53,a-1.8,3.6,'#97a690','#83a66c');
        for(let j=0;j<3;j++){
          const u=len*(j-1)/3;
          block(m,f,u,y+.51,len*.32,.46+.16*((i+j)%3),a-1.5,3,j%2?'#668850':'#527647','#739856');
        }
        if(far)continue;
        if(i%4!==1){
          const u=side*len*.21,h=3.48+.19*(i%5);
          block(m,f,u,y+.63,.24,h-.63,a-.13,.26,'#695d4a');
          const leaf=(k,r,v)=>f.at(u+r*Math.cos(k*Math.PI/3),y+h+v,a+r*Math.sin(k*Math.PI/3));
          for(let k=0;k<6;k++){
            m.tri(leaf(k,1.82,.37),leaf(k+1,1.82,.37),leaf(0,0,2.09),k%2?'#739451':'#608344');
            m.tri(leaf(k+1,1.82,.37),leaf(k,1.82,.37),leaf(0,0,-1.2),'#396144');
          }
          continue;
        }
        for(const u of [-4,4])block(m,f,u,y+.5,.21,2.66,a,.23,silver);
        block(m,f,0,y+3.14,10,.23,a-2.2,4.4,ivory,'#739b96');
        for(let j=-3;j<=3;j++)rect(m,f,j*1.4,y+3.1,.14,.31,a+2.22,'#b7cfbd');
      }
      if((i===1||i===n-2)&&s){
        const u=i===1?-1:1;
        const marker=plane(x+u*dx*5,z+u*dz*5,u*dx,u*dz,12);
        for(const side of [-1,1]){
          block(m,marker,side*4.5,y,4.5,2.85,-.3,.3,ink);
          label(s,marker,side*4.5,y+1.44,.05,3.7,2.6,i===1?'13':'31','',ink,ivory);
        }
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      // Two cadastral records use the same geometry for this tower.
      if(b.id===330880)return true;
      solid();
      const k=types.get(b.id),fs=faces(b.p),title=doors[b.id];
      const door=title&&front(fs,title[2],title[3]);
      if(k==='stadium')stadium(b);
      else if(k==='station')station(b,fs);
      else if(k==='terminal'||k==='skylight')terminal(b,fs,k==='skylight');
      else if(colours[k])towers(b,fs,k,door);
      else if(k==='arena'||k==='mall'||k==='stand'||k==='concourse')sports(b,fs,k,door);
      else if(k==='health'||k==='children'||k==='animal'||k==='school')community(b,fs,k,door);
      else commercial(b,fs,k,door);
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,b.basePD,f.w,b.top-b.basePD,0,'#8d9d9c');
      return true;
    }
    return {draw,finish(pieces){
      if(pieces){solid();for(const piece of pieces)garden(piece);}
      m?.finish();l?.finish('night');
    }};
  }
  const sites=[[2002,-3227,'stone'],[4728,-1033,'plane']];
  function allot(stream){
    for(const [x,z,id] of sites){const c=stream.bucket(x,z);(c.kaiPark||=[]).push([x,z,id]);}
    const spine=HKKaiTakPlaces.bridges.find(b=>b.id==='779793256');
    if(!spine)return;
    const [x,z]=spine.p[0],[u,v]=spine.p.at(-1),length=Math.hypot(u-x,v-z);
    const n=Math.ceil(length/22),dx=(u-x)/length,dz=(v-z)/length;
    const joins=spine.p.slice(1,-1).map(([a,b])=>Math.hypot(a-x,b-z));
    for(let i=0;i<n;i++){
      const d=(i+.5)*length/n,a=x+d*dx,b=z+d*dz;
      const c=stream.bucket(a,b);
      (c.skyGarden||=[]).push([i,n,a,b,11.52,dx,dz,length/n,joins.some(j=>Math.abs(j-d)<13)]);
    }
  }
  function park(c,props,signs,height,group){
    for(const [x,z,id] of c.kaiPark||[]){
      const h=height(x,z),m=HKCoastModels.geometry.shell(id==='stone'?'宋王臺石刻':'啟德航空展區',group);
      if(id==='stone'){
        const outline=[[-2.3,-.75],[-1.6,-1.2],[1.6,-1.26],[2.32,-.65],[2.14,.69],[1.21,1.07],[-1.98,.86]];
        const p=outline.map(([u,v])=>[x+u,z+v]),crest=outline.map(([u,v],i)=>[x+u*.83,h+2.00+.36*Math.cos(i*1.6),z+v*.81]);
        for(let i=0;i<p.length;i++){const j=(i+1)%p.length;m.quad([p[i][0],h+.32,p[i][1]],[p[j][0],h+.32,p[j][1]],crest[j],crest[i],i%3===0?'#a08e79':'#b4a48c');m.tri(crest[i],crest[j],[x,h+2.43,z],'#b6a691');}
        props.add('box',x,h+.19,z,5.1,.38,2.8,'#968c79');
        const f=faces([[x-1.7,z+1.02],[x+1.7,z+1.02]])[0];if(signs)badge(f,signs,h+1.34,.11,2.25,.72,['宋 王 臺','','#9f8e78']);
      }else{
        const p=HKKaiTakParks.plane;cap(m,p,[],h+1.78,'#d8dcd7');
        for(const f of faces(p))panel(m,f,0,h+1.67,f.w,.22,0,'#adb6ae');
        // Fuselage lies along the long axis of the mapped aircraft silhouette.
        const at=(u,y,d)=>[x+.69*u-.724*d,h+y,z+.724*u+.69*d];
        // Static Jetstream 41 exhibit. Keep the surveyed wing plan and add the
        // tapered cabin, nacelles and parked propellers in the same park mesh.
        const paint='#f3f3e9',rescue='#e05031',tyre='#222e36',glass='#213c50';
        const circle=(i,n)=>i*2*Math.PI/n;
        for(let i=0;i<24;i++){
          const turf=k=>at(12.4*Math.cos(circle(k,24)),.07,11.5*Math.sin(circle(k,24)));
          m.tri(at(0,.07,0),turf(i),turf(i+1),'#789961');
        }
        function tube(rings,d,n,colour){
          const pt=([u,r,y],i)=>at(u,y+r*Math.sin(circle(i,n)),d+r*Math.cos(circle(i,n)));
          for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++)
            m.quad(pt(rings[j-1],i),pt(rings[j],i),pt(rings[j],i+1),pt(rings[j-1],i+1),colour(j,i));
        }
        tube([[-9.8,.04,2.39],[-7,.57,2.4],[-4,.99,2.23],[6.46,.99,2.23],[7.6,.92,2.2],[8.55,.73,2.04],[9.7,.42,1.99],[10.01,.01,1.95]],0,16,
          (j,i)=>j===7?tyre:j===5&&[0,1,6,7].includes(i)?glass:j===1||i===8||i===15?rescue:paint);
        for(const d of [-1,1]){
          for(let i=0;i<11;i++){
            const u=i*.87-3.3;
            const pt=(s,y)=>at(u+s,2.23+y,d*(1.005-.21*y));
            m.quad(pt(-.21,.09),pt(.21,.09),pt(.21,.48),pt(-.21,.48),glass);
          }
          const fin=(u,y)=>at(u,y,.09*d);
          m.quad(fin(-9.28,2.3),fin(-10.18,5.52),fin(-8.49,5.52),fin(-5,2.31),rescue);
          m.quad(at(-9.9,5.51,0),at(-8.4,5.51,0),at(-9.74,5.51,3.35*d),at(-10.5,5.51,3.35*d),paint);
          tube([[-1.6,.16,1.74],[-.32,.52,1.81],[2.47,.55,1.88],[2.68,.24,1.88],[3.08,.01,1.88]],3.22*d,10,j=>j<3?rescue:tyre);
          for(let j=0;j<5;j++){
            const blade=(r,t)=>{const a=circle(j,5)+.4;return at(2.73,1.88+r*Math.sin(a)-t*Math.cos(a),3.22*d+r*Math.cos(a)+t*Math.sin(a));};
            for(const [a,b,c] of [[.08,1.3,tyre],[1.3,1.4,ivory]])m.quad(blade(a,-.088),blade(b,-.063),blade(b,.08),blade(a,.1),c);
          }
        }
        for(const [u,d] of [[7.36,0],[.63,-3.22],[.63,3.22]]){
          props.add('box',...at(u,.96,d),.14,1.35,.15,'#737c82');
          const rim=(k,r,t)=>at(u+r*Math.cos(circle(k,10)),.41+r*Math.sin(circle(k,10)),d+t);
          for(let j=0;j<10;j++){
            m.quad(rim(j,.36,.14),rim(j,.36,-.14),rim(j+1,.36,-.14),rim(j+1,.36,.14),tyre);
            for(const side of [-.14,.14]){
              m.quad(rim(j,.36,side),rim(j,.18,side),rim(j+1,.18,side),rim(j+1,.36,side),tyre);
              m.tri(rim(j,.18,side),rim(j+1,.18,side),rim(0,0,side),silver);
            }
          }
        }
      }
      m.finish();
    }
  }
  return {replaces,owns,batch,exit,clearTree,allot,park};
})();
