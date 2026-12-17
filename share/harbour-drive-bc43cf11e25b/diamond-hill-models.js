// Survey footprints, including the separate wings and open transport deck of Plaza Hollywood.
// Near and distant tiles share the roof silhouettes, structural datums and sign positions.
window.HKDiamondHillModels=(()=>{
  const sites=HKDiamondHillSites;
  const groups={...sites.groups,
    fungMall:[9083507,11083507],lungMall:[11019025],centre:[11281444],church:[11248814],
    chuen:[9269642],lai:[11230490,11247222],galaxiaBase:[11228122,11224673],
    kaiMall:[9292331,11292331],kai:[9283104,11283104,11283108,11295179,11332858,11332859],
    cheung:[11334974,11334993],kaiBase:[11295180,11333168],
    pti:[10312599,11312599],
    station:[11111266,11272155,11290959,11292569],vent:[11076856,11196518,11112338,11112446,11111145,11111148,11111152],
    hangar:[9290909],stone:[9290908],parkHall:[9290957,9290958],
    pool:[11111480],gym:[11246139],memorial:[11045129],
    campus:[11112144,11249030,11043796,11232517,11231101,11230987,11231108,11231105,11231099,11244199,11243992,11075681,11234416,11295355],
    chi:[11076581,11076951,11248815],towers:[11077594,11077959],
    lodge:[11015415,11015416,11015417,11015419,11110014,11111090,11111544,11111600,11111902,11111559],
    cycling:[11030799,11078255,11106481,11232785,11257184,11136978,11208676,11243513,11244404]
  };
  const kinds=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(i=>[i,k])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const ivory='#f2e4cb',brass='#d9ac59',iron='#364750',pine='#276058',glaze='#45656a',warm='#ffe4a3';
  const residences={
    galaxia:['#d9dacb','#41888b'],kai:['#ebe1cc','#498283'],cheung:['#eae6dd','#4070a0'],
    chuen:['#e3d5c3','#b6756c'],lai:['#dfdace','#638c85'],
    'fung-tak':['#e8d9c8','#ae5d52'],'lung-poon':['#dad9cc','#5d9287']
  };
  const palette={
    fungMall:['#dfc6a3','#993f38'],lungMall:['#e3d7c4','#457669'],kaiMall:['#d4cabe','#326972'],
    centre:['#e8d8c3','#ad5343'],church:['#e8e1cf','#784a37'],pool:['#c5deda','#197486'],
    gym:['#e9dbcb','#3c7479'],campus:['#eadcc9','#a9644f'],chi:['#cdb690','#80523c'],
    memorial:['#b9b3a6','#615c55'],crematorium:['#d2d1c4','#646b64'],funeral:['#e2dbcb','#5a6865'],
    stone:['#d2c4ac','#496857'],cycling:['#b2c9b8','#416759'],parkHall:['#b6a996','#57695b']
  };
  const doors={
    9083507:[3044,-5220],11083507:[3115,-5200],11019025:[3207,-4995],11281444:[3245,-5165],
    11248814:[3387,-5017],9292331:[3016,-4789],11292331:[3126,-4877],11111480:[3721,-4578],
    11246139:[3294,-5498],11112144:[3979,-4708],11249030:[3692,-4870],11076951:[3673,-4928],
    11248815:[3677,-4940],11045129:[3781,-5445],11249938:[3747,-5480],11227097:[3825,-5396],
    11232517:[3340,-5457],11231099:[3701,-5526],11231101:[3405,-5404],11231108:[3538,-5314],
    11078255:[3402,-5474],9290908:[2972,-4798],11111266:[3185,-4981],11272155:[3125,-4880],
    11290959:[3315,-4793],11292569:[3257,-4775]
  };
  const exits={11111266:'A1',11272155:'A2',11290959:'B',11292569:'D'};
  const grounds=[[3596,-4897,'court'],[3533,-4786,'lake'],[3626,-4754,'tea'],[3790,-5291,'reservoir'],[2978,-4830,'water'],[3732,-4843,'hammer'],[2893,-5165,'grotto']];
  function allot(stream){
    for(const row of grounds)(stream.bucket(row[0],row[1]).dhSites??=[]).push(row);
  }
  function clearTree(x,z){
    if(x<2870||x>3840||z< -5365||z> -4700)return false;
    if(x>3743&&x<3839&&z> -5364&&z< -5222)return true;
    if(x>2952&&x<3006&&z> -4902&&z< -4810)return true;
    return (Math.abs(x-2978)<21&&Math.abs(z+4830)<9)||Math.hypot(x-3596,z+4897)<28||Math.hypot(x-3533,z+4786)<22||Math.hypot(x-3189,z+4978)<9||
      Math.hypot(x-3732,z+4843)<4||Math.hypot(x-2893,z+5165)<7;
  }
  function frontFace(fs,x,z){
    let best,score=-Infinity;
    for(const f of fs){
      const [a,,b]=f.at(0,0,0),[nx,,nz]=f.at(0,0,1),d=Math.hypot(x-a,z-b);
      const s=25*((nx-a)*(x-a)+(nz-b)*(z-b))/(d||1)+Math.min(22,f.w)-d-(f.w<4?30:0);
      if(s>score){score=s;best=f;}
    }
    return best;
  }
  function batch(group,signs,height,far=false){
    const {faces,shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,block:box,plane}=HKJordanModels.geometry;
    let m,l,homes;
    const init=()=>m??=shell('鑽石山 • 街廓與園林',group,'rooms');
    const lit=()=>l??=shell('鑽石山 • 檐下燈',group);
    function glow(f,u,y,w,h,d,c=warm){if(!far)rect(lit(),f,u,y,w,h,d,c);}
    function sign(f,u,y,d,w,h,cn,en='',bg=iron,fg=ivory){
      if(!far&&cn&&w>=1)label(signs,f,u,y,d,w,h,cn,en,bg,fg);
    }
    // Backed beams have all six faces when seen from either end of a courtyard.
    function timber(f,u,y,w,h,d,t,c){
      box(m,f,u,y,w,h,d,t,c);
      rect(m,f,u,y,w,h,d,c);
    }
    function ring(x,z,r,y,n=8,turn=Math.PI/24){
      return Array.from({length:n},(_,i)=>{const a=turn+i*2*Math.PI/n;return [x+r*Math.cos(a),y,z+r*Math.sin(a)];});
    }
    function skin(a,b,c,mesh=m){
      for(let i=0;i<a.length;i++){
        const j=(i+1)%a.length;
        mesh.quad(a[i],a[j],b[j],b[i],c);
      }
    }
    function disc(x,z,r,y,h,c,n=8){
      const a=ring(x,z,r,y,n),b=ring(x,z,r,y+h,n);
      skin(a,b,c);
      for(let i=1;i<n-1;i++)m.tri(b[0],b[i],b[i+1],c);
    }
    function jewel(x,z,r,y,h){
      let a=ring(x,z,r,y);
      for(const [q,t] of [[.76,.17],[.98,.26],[.45,.47],[.68,.56],[.26,.72],[.04,1]]){
        const b=ring(x,z,r*q,y+t*h);skin(a,b,'#e6b64c');a=b;
      }
    }
    // Radial roof pitches rise toward the crown. A lifted arris over each
    // corner, darker soffit and narrow fascia keep the two tiers distinct.
    function octRoof(x,z,r,y,h,gold){
      const tile=gold?'#edb73e':'#415459',edge=gold?'#ffdf77':'#83908b';
      const fold=(radius,base,lift)=>ring(x,z,radius,base,16).map(([u,v,w],i)=>[u,v+(i%2?0:lift),w]);
      const a=fold(r,y,r*.075),b=fold(r,y-.18,r*.075);
      skin(b,a,edge);skin(b,fold(.52*r,y+.02,0),gold?'#a5541b':'#673c25');
      if(!far)skin(fold(r+.02,y-.115,r*.075),fold(r+.02,y-.19,r*.075),gold?'#ffbf37':warm,lit());
      let outer=a;
      for(const [radius,rise,bend] of [[.69,.13,.038],[.34,.55,.012],[.08,1,0]]){
        const inner=fold(radius*r,y+h*rise,r*bend);skin(outer,inner,tile);
        if(!far)for(let i=0;i<16;i+=2){
          const raise=p=>[p[0],p[1]+.105,p[2]];
          m.quad(outer[i],inner[i],raise(inner[i]),raise(outer[i]),edge);
        }
        outer=inner;
      }
    }
    function pagoda(b,gold){
      const p=sites.roofs[b.id],x=(p[0][0]+p[2][0])/2,z=(p[0][1]+p[2][1])/2;
      const r=Math.min(Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1]))*.52;
      const y=gold?17.85:b.basePD+.54,H=b.top-y,tiers=gold?2:b.id===11248813?5:3;
      const base=Math.min(height(x,z)-.6,b.basePD);
      disc(x,z,r*1.16,base,y-base,gold?'#a68855':'#ada596');
      disc(x,z,r*1.18,y-.19,.19,gold?'#ebca7f':'#d3c3ac');
      for(let i=0;i<tiers;i++){
        const bottom=y+H*(gold?i*.46:.82*i/tiers),eave=bottom+H*(gold?(i?.217:.335):.82/tiers);
        const radius=r*(1-i*(gold?.26:.09)),wall=radius*.63;
        const fs=faces(ring(x,z,wall,0).map(([u,,v])=>[u,v]));
        for(const f of fs){
          const w=f.w,h=eave-bottom;
          rect(m,f,0,bottom,w,h,0,gold?'#a75a20':'#743c29');
          rect(m,f,0,bottom+.1*h,w*.8,h*.73,.035,gold?'#f6bd47':'#3c3531');
          if(!far){
            if(gold)glow(f,0,bottom+.11*h,w*.78,h*.71,.058,'#ea9824');
            for(let k=-2;k<=2;k++)rect(m,f,k*w*.144,bottom+h*.13,.067,h*.68,.08,gold?'#8e461a':'#c5824e');
            box(m,f,-w*.47,bottom,.15,h,.04,.14,gold?'#ffdb5c':'#a85732');
            box(m,f,0,eave-.26,w,.22,0,.31,gold?'#ffda63':'#bb7748');
            glow(f,0,eave-.4,w*.74,.092,.16);
          }
        }
        if(gold&&!i)for(const [u,v] of [[3524,-4770],[3549,-4809]]){
          const face=frontFace(fs,u,v);
          rect(m,face,0,bottom,.65*face.w,(eave-bottom)*.74,.16,'#62351e');
          sign(face,0,eave-.54,.34,1.62,.54,'圓滿閣','','#693b23','#ffe8a1');
        }
        octRoof(x,z,radius*1.1,eave,H*(gold?(i?.194:.13):.15),gold);
      }
      jewel(x,z,r*.11,y+H*(gold?.855:.956),H*(gold?.18:.093));
    }
    // The surveyed oriented rectangle fixes the ridge direction even on the
    // slanted halls. Each pitch fans from lifted eaves into a short hip.
    function hip(f,w,d,y,h,tile='#424e50',trim='#89908b'){
      const ridge=Math.max(.07,w-d*.82),n=far?4:10;
      const row=(t,lower=0)=>Array.from({length:n*4},(_,i)=>{
        const side=Math.floor(i/n),a=(i%n)/n*2-1;
        const [u,v]=[[a,-1],[1,a],[-a,1],[-1,-a]][side];
        const rise=Math.min(d*.14,h*.24)*Math.pow(Math.abs(a),4)*(1-t);
        return f.at(u*(w+(ridge-w)*t),y+h*(.23*t+.77*t*t)+rise-lower,v*d*(1-t));
      });
      const eave=row(0),lip=row(0,.19);
      skin(eave,lip,trim);skin(lip,row(.36,.36+h*.18),'#693c2b');
      let prev=eave;
      for(const t of far?[.52,1]:[.27,.53,.78,1]){
        const q=row(t);
        for(let i=0;i<q.length;i++){
          const j=(i+1)%q.length;
          if(t===1&&Math.floor(i/n)%2)m.tri(prev[i],prev[j],q[i],tile);
          else m.quad(prev[i],prev[j],q[j],q[i],tile);
          if(!far){
            const crest=a=>[a[0],a[1]+(i%n?.046:.22),a[2]];
            m.quad(prev[i],q[i],crest(q[i]),crest(prev[i]),i%n?'#616a68':trim);
          }
        }
        prev=q;
      }
      timber(f,0,y+h-.04,ridge*2+.25,.25,-.15,.3,trim);
      if(!far)for(const a of [-1,1]){
        timber(f,a*ridge,y+h+.1,.29,Math.min(.68,h*.24),-.19,.38,trim);
        glow(f,0,y-.19,w*1.46,.07,a*d);
      }
    }
    function hall(b,k,wing){
      // The inside elbow of the monks' quarters borders the Chi Lin Drive
      // turning loop. A single bounding rectangle would close off that road.
      if(!wing&&b.id===11230744){
        hall(b,k,[[3673.8,-4979.5],[3691,-4969.6],[3677.35,-4946.5],[3660.15,-4956.4]]);
        hall({...b,top:b.top-2.4},k,[[3659.8,-4958.6],[3667.5,-4954.2],[3658.6,-4939.6],[3650.9,-4944]]);
        return;
      }
      if(!wing&&b.id===11111901){
        hall(b,k,[[3693,-4757],[3710,-4752],[3690,-4726],[3678,-4735]]);
        hall({...b,n:'',top:b.top-2},k,[[3705.4,-4778.4],[3711.4,-4777.5],[3708,-4752],[3702,-4752.9]]);
        return;
      }
      const id=b.id,p=wing||sites.roofs[id]||b.p,x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length;
      const all=faces(p),outer=all.reduce((a,b)=>a.w>b.w?a:b);
      const a=outer.at(0,0,0),v=outer.at(0,0,1),nx=v[0]-a[0],nz=v[2]-a[2];
      const W=Math.max(...p.map(([u,v])=>Math.abs((u-x)*nz-(v-z)*nx))),D=Math.max(...p.map(([u,v])=>Math.abs((u-x)*nx+(v-z)*nz)));
      const axis=plane(x,z,nx,nz,W*2),main=id===11075851||id===11249029;
      const base=b.basePD,top=b.top,H=top-base,y=base+Math.min(H*.15,.88);
      const deep=Math.min(1.92,D*.32),lip=top-H*(main?.37:.35),heightWall=lip-y;
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{const [u,,v]=axis.at(i*(W-deep*.48),0,j*(D-deep*.56));return [u,v];});
      const fs=faces(corners),front=frontFace(fs,x-35,z+64);
      for(const f of fs){
        const w=f.w;
        const bottom=u=>{const p=f.at(u,base,0);p[1]=Math.min(base,height(p[0],p[2])-.4);return p;};
        m.quad(bottom(-w/2),bottom(w/2),f.at(w/2,y,0),f.at(-w/2,y,0),'#afa38d');
        box(m,f,0,y-.22,w+.25,.21,0,.46,'#dfd2b8');
        rect(m,f,0,y,w,heightWall,0,'#753e27');
        rect(m,f,0,y+.12,w*.96,heightWall*.84,.038,'#342e28');
        const bays=Math.max(1,Math.round(w/(main?3.36:3.05))),s=w/bays;
        for(let j=0;j<bays;j++){
          const u=-w/2+s*(j+.5);
          rect(m,f,u,y+.21*heightWall,s*.78,heightWall*.54,.08,'#ae7952');
          if(!far){
            for(let q=-2;q<=2;q++)rect(m,f,u+q*.14*s,y+.22*heightWall,.084,.52*heightWall,.107,'#57301e');
            box(m,f,u-s*.46,y,.25,heightWall,.09,.34,'#924d29','#613321');
            box(m,f,u-s*.46,lip-.7,.62,.32,.11,.62,'#b5793f');
            box(m,f,u-s*.46,lip-.4,.96,.29,.11,.79,'#82502d');
            glow(f,u,y+heightWall*.79,s*.65,.12,.11,'#ffba5a');
          }
        }
        box(m,f,0,lip-.22,w,.21,.05,.62,'#ab703b');
        if(f===front&&b.n&&k!=='lodge'){
          const cn=b.n.replace('志蓮淨苑','');
          sign(f,0,lip-.86,.87,Math.min(4,w*.6),Math.min(1.28,heightWall*.3),cn,'','#38251d','#ffdc83');
        }
      }
      roof(m,{p:corners},lip-.16,'#513528');
      hip(axis,W+deep,D+deep,lip,H*.35);
      if(main)hip(axis,W+deep+.44,D+deep+.44,y+heightWall*.57,Math.min(1.5,H*.13));
      if(id===11111559&&!far){
        // Mill wheel at the western edge of the building.
        const f=plane(3691,-4778,-1,.08,5),wheel=(a,r,d)=>f.at(Math.cos(a)*r,19.25+Math.sin(a)*r,d);
        for(let i=0;i<24;i++){
          const a=i*Math.PI/12,b=a+Math.PI/12;
          m.quad(wheel(a,2.55,.2),wheel(b,2.55,.2),wheel(b,2.55,1.2),wheel(a,2.55,1.2),'#71432d');
          m.quad(wheel(a,2.55,1.2),wheel(b,2.55,1.2),wheel(b,2.32,1.2),wheel(a,2.32,1.2),'#a66f4b');
          if(i%2===0)m.tri(wheel(0,0,1.2),wheel(a,2.35,1.2),wheel(a+.065,2.35,1.2),'#824c2b');
        }
      }
    }
    function pineTree(x,z,size){
      const y=height(x,z)-.14;
      const trunk=ring(x,z,size*.047,y,6),fork=ring(x+.22,z,size*.032,y+size*.68,6);
      skin(trunk,fork,'#634733');
      for(let j=0;j<3;j++){
        const u=x+(j===2?0:(j-.5)*.45)*size,v=z+(j===0?-.16:.14)*size;
        const h=y+size*(.57+j*.19),r=size*(.43-j*.055);
        const a=ring(u,v,r*.36,h-size*.13,7),b=ring(u,v,r,h,7);
        const c=ring(u,v,r*.64,h+size*.14,7),d=ring(u,v,r*.02,h+size*.2,7);
        skin(a,b,'#243e2b');skin(b,c,j===2?'#628244':'#405f37');skin(c,d,'#6d8a47');
        if(!far)skin(fork,ring(u,v,.075,h+.02,6),'#634733');
      }
    }
    function gardenLake(){
      const p=sites.ponds.at(-1);
      // Give the pond a continuous visible water surface and stone coping.
      // Blend back to the terrain on the bank, leaving the vermilion landings open.
      const water=17.57;
      roof(m,{p},water,'#458981');
      for(const f of faces(p)){
        const end=u=>{const a=f.at(u,0,.66);a[1]=height(a[0],a[2])-.12;return a;};
        const w=f.w*.5;
        m.quad(end(-w),end(w),f.at(w,water+.07,0),f.at(-w,water+.07,0),'#808573');
        box(m,f,0,water-.22,f.w,.36,-.08,.28,'#a9a28a');
      }
      for(const [x,z,h] of [[3511,-4788,5],[3515,-4795,4.5],[3517,-4804,4.9],[3529,-4813,4],
          [3537,-4809,5.8],[3544,-4806,5],[3552,-4798,6.2],[3559,-4785,4.8],[3556,-4774,4.6],
          [3540,-4765,4],[3536,-4764,5],[3518,-4776,4]])pineTree(x,z,h);
      if(far)return;
      for(let j=0;j<37;j++){
        const x=3534+15*Math.cos(j*2.42),z=-4787+13.6*Math.sin(j*2.42);
        if(!HKSanPoKong.contains(p,x,z)||Math.abs(x-3533+(z+4786)*.53)<2.1)continue;
        const f=plane(x,z,0,1,1);
        ledge(m,f,0,water+.034,.47+(j%4)*.31,.06,j%2?'#85b3a3':'#75b3b1');
      }
      // Narrow reflections follow the column colours without a second scene render.
      for(let j=0;j<18;j++){
        const f=plane(3533.4+Math.cos(j*1.7)*1.35,-4779.1+j*.39,0,1,1);
        ledge(m,f,0,water+.045,.65+(j%3)*.78,.12,'#9c9c64');
        ledge(lit(),f,0,water+.059,.52+(j%3)*.72,.09,'#bd8032');
      }
    }
    function forecourt(){
      const axis=plane(3596.5,-4896.6,-.5,.8660254,54);
      const at=(u,d,t)=>{
        const a=axis.at(u,0,d);a[1]=height(a[0],a[2])+t;return a;
      };
      for(let j=-6;j<6;j++)for(let i=-7;i<7;i++){
        const x=i*4,z=j*4;
        m.quad(at(x,z,.096),at(x+4,z,.096),at(x+4,z+4,.096),at(x,z+4,.096),
          i===-1||i===0||j===-1||j===0?'#d9c9ad':(i+j)%2?'#bbad96':'#beaf99');
      }
      for(const s of [-1,1]){
        for(let j=-3;j<=3;j++){
          const [x,,z]=axis.at(30*s,0,j*7);pineTree(x,z,4.2+(j+3)%3);
        }
        for(const u of [-22,22]){
          const y=at(u,s*21,0)[1];
          timber(axis,u,y-.3,.41,2.9,s*21,.43,'#665245');
          timber(axis,u,y+2,.93,.96,s*21-.24,.92,'#926039');
          glow(axis,u,y+2.12,.68,.73,s*21+.7);
          timber(axis,u,y+3,1.47,.24,s*21-.47,1.46,iron);
        }
      }
      const f=plane(3613.3,-4924.8,-.5,.8660254,15);
      for(let j=0;j<14;j++){
        const y=27.54-j*.255,d=3.76+j*.49;
        box(m,f,0,y-.32,9.6,.33,d,.53,'#d4c3a8','#b7ad96');
        for(const s of [-1,1])box(m,f,4.83*s,y-.35,.32,.77,d,.51,ivory);
      }
      if(far)return;
      for(const s of [-1,1])for(const u of [-14,14]){
        const d=s*22,y=at(u,d,.04)[1];
        timber(axis,u,y-.12,18,.49,d,.48,'#a29479');
        for(let j=-4;j<=4;j++)timber(axis,u+j*2,y,.22,1.35,d+.13,.22,'#d6c4a3');
        timber(axis,u,y+1.15,18,.16,d+.15,.18,'#854829');
      }
    }
    function courtyard(){
      forecourt();
      // Four lily basins are on the approach below the stone platform.
      for(const p of sites.ponds.slice(0,4)){
        const x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length;
        const y=Math.max(...p.map(([x,z])=>height(x,z)))+.19;
        roof(m,{p},y,'#487e74');
        for(const f of faces(p)){
          const a=f.at(0,0,0),base=Math.min(height(a[0],a[2])-.8,y-1);
          box(m,f,0,base,f.w+.16,y+.21-base,0,.21,'#bfb8a1');
          ledge(m,f,0,y+.23,f.w+.26,.33,ivory,-.12);
        }
        if(!far)for(let j=0;j<11;j++){
          const u=x+Math.cos(j*2.4)*(1+j%4*.62),v=z+Math.sin(j*2.4)*(1+j%3*.83);
          disc(u,v,.32,y+.015,.03,j%2?'#6a9958':'#789e65',6);
          if(j%3===0)disc(u,v,.12,y+.055,.14,'#f6c9bc',5);
        }
      }
      const f=plane(3624,-4945,-.5,.8660254,18);
      for(const s of [-1,1]){
        timber(f,s*6.5,27.51,7,.16,-2,7.5,'#b3ab9b');
        for(let i=0;i<3;i++)rect(m,f,s*6.5,27.54,5.6,.1,i*2,'#ebe2c9');
      }
    }
    function residence(b,fs,wall,accent){
      const y=b.basePD,top=b.top,kind=kinds.get(b.id),g=kind==='galaxia';
      const rows=Math.max(1,Math.round((top-y-3)/3)),lobby=y+(b.base?0:3.6);
      homes??=shell('鑽石山 • 住宅窗組',group,'rooms');
      for(const [i,f] of fs.entries()){
        const w=f.w;if(w<.68)continue;
        const cols=Math.max(1,Math.round(w/(g?2.34:2.66)));
        if(w>1.45)rect(homes,f,0,lobby,w,top-lobby-1.25,.035,wall,glass(cols,rows,i+b.id));
        if(w<1.86||w>5.8)rect(m,f,0,lobby,w<2?w:.64,top-lobby,.105,accent);
        if(w<3.7)continue;
        rect(m,f,0,top-1.65,w,.68,.09,accent);
        if(!far){
          if(!b.base)rect(m,f,0,y+.18,w*.76,3.12,.087,glaze,glass(cols,1,i));
          for(let j=0;j<rows;j+=g?5:8){
            const h=lobby+(top-lobby-1.25)*j/rows;
            rect(m,f,0,h,w,.35,.129,g?ivory:accent);
            if(g)ledge(m,f,0,h+.34,w,.36,ivory);
          }
          if(g&&w>5)for(const s of [-1,1])box(m,f,s*w*.42,lobby,.36,top-lobby,0,.34,ivory);
        }
      }
    }
    function canopy(f,u,y,w,d,c){
      box(m,f,u,y,w,.42,.04,d,c,iron);
      rect(m,f,u,y+.34,w,.08,d+.055,brass);
      glow(f,u,y+.03,w*.94,.08,d+.071);
    }
    function doorsAt(f,y,w,cn,en,accent,depth=.87){
      rect(m,f,0,y,w,3.14,.105,'#25383c',glass(Math.ceil(w/1.6),1,6));
      for(const i of [-1,0,1])rect(m,f,i*w*.467,y,.15,3.14,.154,ivory);
      canopy(f,0,y+3.15,w+.28,depth,accent);
      sign(f,0,y+4.38,.29,w,1.58,cn,en,accent);
    }
    function station(f,y,ref){
      const w=Math.min(f.w*.96,6.8);
      rect(m,f,0,y,w,2.77,.12,'#132730');
      for(const i of [-1,1])box(m,f,i*w*.47,y,.22,2.82,.13,.31,'#a7b6ad');
      for(let i=0;i<3;i++)rect(m,f,0,y+.1*i,w*.85,.04,.22,'#9b9e95');
      box(m,f,0,y+2.7,w,.97,.08,.4,'#24466b');
      sign(f,.38,y+3.18,.51,w-.96,.89,'鑽石山  '+ref,'Diamond Hill','#204267','#fff6e5');
      canopy(f,0,y+3.67,w+.2,.66,iron);
      // Small red roundel, rendered in the same mesh as the blue fascia.
      const u=.47-w/2,v=y+3.19;
      for(let i=0;i<16;i++){
        const pt=a=>f.at(u+.39*Math.cos(a*Math.PI/8),v+.39*Math.sin(a*Math.PI/8),.53);
        m.tri(f.at(u,v,.53),pt(i),pt(i+1),'#c71d35');
      }
      rect(m,f,u,v-.31,.065,.62,.54,ivory);
      for(const t of [-1,1])for(const s of [-1,1]){
        const p=a=>f.at(u+s*.225*a,v+t*(.035+.2*a*a),.545);
        for(let j=0;j<4;j++){
          const a=p(j/4),b=p((j+1)/4),shift=q=>[q[0],q[1]+.06*t,q[2]];
          m.quad(a,b,shift(b),shift(a),ivory);
        }
      }
    }
    function hollywood(b,f,i){
      const high=b.base>0,w=f.w,top=b.top;
      if(w<1)return;
      const a=f.at(0,0,0),y=high?b.basePD:Math.min(top-3.1,height(a[0],a[2])-.18);
      const span=top-y;
      if(!high){
        rect(m,f,0,y,w,span-.31,.035,'#46626b',glass(Math.max(1,Math.round(w/2)),2,3));
        rect(m,f,0,top-.64,w,.59,.093,'#8f4a44');
        if(far||w<3)return;
        const n=Math.ceil(w/5.3);
        for(let j=0;j<n;j++)box(m,f,w*((j+.5)/n-.5),y,.31,span,.07,.18,'#ebd5ac');
        if(b.p.length===88&&[38,49,51,69,72].includes(i))doorsAt(f,y,Math.min(w*.76,13),'荷里活廣場','PLAZA HOLLYWOOD','#804039');
        if(b.p.length===14&&i===10)station(f,y,'C1 · C2');
        if(b.p.length===31&&i===22)sign(f,0,top-2.1,.36,8,1.56,'的士站','TAXI STAND','#265350');
        glow(f,0,top-.81,w*.95,.11,.14);
        return;
      }
      const hero=[7,17,35,38].includes(i);
      rect(m,f,0,y+.39,w,2.66,.059,glaze,glass(Math.ceil(w/2.8),1,4));
      rect(m,f,0,y+3.33,w,span-4.88,.065,hero?'#954434':'#cea17c');
      rect(m,f,0,top-1.21,w,.64,.081,'#884032');
      if(far)return;
      for(const h of [y,y+3.05,top-.64])box(m,f,0,h,w,.24,.08,.29,ivory);
      const bays=Math.max(1,Math.round(w/4.8));
      for(let j=0;j<bays;j++){
        const u=w*((j+.5)/bays-.5);
        if(!hero){
          rect(m,f,u,y+4.21,w/bays*.78,span-6.43,.105,j%3?'#e3b88e':'#b97a5d');
          rect(m,f,u,top-4.18,w/bays*.66,1.09,.143,iron);
          for(let i=0;i<4;i++)rect(m,f,u,top-4.18+i*.27,w/bays*.67,.085,.165,'#91836c');
        }
        box(m,f,u-w/bays*.46,y+.1,.24,span-.67,.09,.17,ivory);
      }
      if(hero){
        const width=Math.min(18,w*.9),h=5;
        box(m,f,0,y+5.46,width,h,.18,.31,'#623137',brass);
        sign(f,0,y+8,.53,width-.31,h-.36,'荷里活廣場','PLAZA HOLLYWOOD','#6d2730','#ffe2a6');
        for(const s of [-1,1]){
          const v=y+8+s*2.84;
          rect(m,f,0,v,width,.55,.37,iron);
          for(let j=0;j<16;j++){
            const u=width*((j+.5)/16-.5);
            rect(m,f,u,v+.1,width/27,.32,.4,ivory);
            glow(f,u,v+.1,width/27,.32,.41);
          }
        }
      }
      glow(f,0,top-.71,w,.096,.39);
    }
    function grandstand(f,y,top){
      const w=f.w;
      rect(m,f,0,y,w,top-y,.035,'#405854');
      for(let i=0;i<10;i++){
        const d=(10-i)*.71,v=y+.76+i*.53;
        box(m,f,0,v-.55,w*.96,.55,.08,d,i%3?'#608888':'#ded7bf','#889f98');
        if(!far)for(let j=-4;j<=4;j++)rect(m,f,j*w*.103,v-.52,1.31,.51,d+.1,ivory);
      }
      const at=(u,d)=>f.at(u,top+d*.13,d);
      m.quad(at(-w/2,0),at(w/2,0),at(w/2,9),at(-w/2,9),'#c7d6cb');
      box(m,f,0,top+.91,w,.42,8.88,.24,pine);
      sign(f,0,top+.31,9.16,19,1.93,'斧山道運動場','HAMMER HILL ROAD SPORTS GROUND',pine);
      if(!far)for(let i=-5;i<=5;i++){
        const u=w*i/11;
        m.tri(f.at(u,top-1.67,.13),at(u,8.96),at(u,0),ivory);
        glow(f,u,top+.94,6,.09,9.14);
      }
    }
    function hangar(b,fs){
      const f=frontFace(fs,2982,-4835),w=f.w,y=b.basePD,top=b.top;
      const at=(u,d)=>f.at(u,top-2.13*Math.pow(u/(w*.5),2),d);
      for(let j=0;j<16;j++){
        const a=w*(j/16-.5),v=a+w/16;
        m.quad(at(a,0),at(a,-28.32),at(v,-28.32),at(v,0),j%4===0?'#99afa9':'#bdc6be');
        for(const d of [0,-28.32]){
          m.quad(f.at(a,y,d),f.at(v,y,d),at(v,d),at(a,d),'#425350');
          timber(f,a,y,.32,at(a,d)[1]-y,d-.16,.32,'#7d8c83');
          rect(m,f,(a+v)*.5,y+3.48,v-a-.3,2.55,d+(d?-.2:.2),'#85a4a4',glass(2,2,3));
        }
      }
      for(const u of [-w/2,w/2])m.quad(at(u,0),at(u,-28.32),f.at(u,y,-28.32),f.at(u,y,0),'#667d77');
      sign(f,0,y+6.84,.41,12,1.67,'前皇家空軍飛機庫','FORMER RAF HANGAR',pine);
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const id=b.id,k=kinds.get(id),top=b.top,y=b.basePD,H=top-y;
      if(k==='pagoda'||k==='pavilion'){pagoda(b,k==='pavilion');return true;}
      if(['nunnery','garden','towers','lodge'].includes(k)){hall(b,k);return true;}
      const fs=faces(b.p),home=residences[k],isMall=k.endsWith('Mall'),platform=k==='terrace';
      if(!fs.length)return true;
      if(k==='pti'){
        // Three clipped pieces of one shelter. Build once from the continuous
        // outer edge, with open sides and posts outside the turning lane.
        const f=fs.find(f=>f.w>85);
        if(!f)return true;
        timber(f,0,y,f.w,H,-10.45,10.45,'#b2beb8');
        for(const d of [-10,-.5]){
          for(let u=-35;u<=35;u+=14){
            const [x,,z]=f.at(u,0,d),anchor=height(x,z)-.4;
            timber(f,u,anchor,.52,y-anchor,d-.26,.52,'#bcb8a9');
            if(!far)timber(f,u,y-.31,1.25,.31,d-.42,.84,pine);
          }
          if(!far)for(const u of [-28,-14,0,14,28])
            ledge(lit(),f,u,y-.05,6,d+.2,warm,d-.2);
        }
        return true;
      }
      if(k==='hangar'){hangar(b,fs);return true;}
      const [wall,accent]=home||palette[k]||[platform?'#b1a58f':'#dbccb5',pine];
      const front=doors[id]?frontFace(fs,...doors[id]):fs[sites.fronts[id]]||fs.reduce((a,b)=>a.w>b.w?a:b);
      const cap=platform?'#d2c5ad':k==='plaza'?'#c0b6a2':k==='pool'?'#84b7be':k==='campus'?'#88a292':'#a6aba3';
      roof(m,b,top,cap);
      if(b.base>0)roof(m,b,y,'#aea897');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y,f.w,H,0,wall);
      for(const [i,f] of fs.entries()){
        const w=f.w,main=f===front;
        const foot=u=>{const p=f.at(u,y,0);if(!b.base)p[1]=Math.min(y,height(p[0],p[2])-.54);return p;};
        m.quad(foot(-w/2),foot(w/2),f.at(w/2,top,0),f.at(-w/2,top,0),wall);
        if(w<.55||home)continue;
        if(platform){
          box(m,f,0,top-.34,w,.34,0,.19,'#eedfc4');
          if(!far&&w>5)for(let j=0;j<Math.floor(w/3);j++)box(m,f,(j+.5)*w/Math.floor(w/3)-w/2,top-.97,.31,.95,.02,.24,'#d9c7aa');
          continue;
        }
        if(k==='plaza'){hollywood(b,f,i);continue;}
        if(id===11249529&&w>100){grandstand(f,y,top);continue;}
        const [x,,z]=f.at(0,0,0),floor=b.base?y:Math.min(top-2.9,height(x,z)-.05),h=top-floor;
        if(k==='station'||k==='vent'){
          rect(m,f,0,floor,w,h,.03,'#84979d');
          rect(m,f,0,top-.55,w,.52,.08,'#2d4f6e');
          if(k==='station'&&w>=4.2&&!far&&(main||w>10))station(f,floor,exits[id]);
          else if(w>1.4){
            rect(m,f,0,floor+.3,w*.86,h-.99,.072,'#3f5657');
            if(!far)for(let j=1;j<h-.65;j+=.5)rect(m,f,0,floor+j,w*.88,.1,.1,'#9cacb1');
          }
          continue;
        }
        const coloured=k==='pool'||k==='gym',quiet=k==='memorial'||k==='crematorium'||k==='funeral';
        const sill=Math.min(h*.52,4.5),bays=Math.max(1,Math.round(w/(coloured?5:3.6)));
        rect(m,f,0,top-.75,w,.58,.075,accent);
        if(w<1.34||h<2.5)continue;
        if(coloured||isMall){
          rect(m,f,0,floor+.23,w*.93,h-1.56,.055,coloured?'#478494':glaze,glass(bays*2,Math.ceil(h/4),i+id));
          if(!far){
            for(let j=0;j<bays;j++)box(m,f,w*((j+.5)/bays-.5),floor+.17,.28,h-.83,.06,.29,ivory);
            for(let j=0;j<3;j++)box(m,f,0,top-1.44-j*.55,w,.23,.1,.32,accent);
            box(m,f,0,floor+sill,w,.64,.13,.21,ivory);
          }
        }else{
          const rows=Math.max(1,Math.round((h-.85)/(quiet?5.6:3.9))),step=(h-.85)/rows;
          rect(m,f,0,floor+.25,w*.88,h-1.38,.049,quiet?'#525e57':glaze,glass(bays,rows,i+id));
          if(!far){
            for(let j=1;j<rows;j++){
              const yy=floor+step*j;
              rect(m,f,0,yy,w,step*.29,.096,wall);
              if(w>4.8)ledge(m,f,0,yy+.08,w,.29,accent);
            }
            if(w>4)for(let j=1;j<bays;j++)rect(m,f,w*(j/bays-.5),floor,quiet?.64:.22,h-.77,.128,quiet?ivory:wall);
            if(k==='campus'&&w>6)box(m,f,-w*.39,floor,.83,h,.14,.24,accent);
          }
        }
        if(k==='pool'&&w>30&&w<36&&!far){
          doorsAt(f,floor,13.8,'斧山道游泳池','HAMMER HILL ROAD SWIMMING POOL',accent);
        }
        if(far||!main||!doors[id]||w<3.2||h<3.1)continue;
        const name=id===11078255?'單車亭':id===11231099?'以勒音樂廳':b.n;
        const width=Math.min(w*.87,quiet?16:12.7);
        if(h>5.48)doorsAt(f,floor,width,name,b.en,accent);
        else sign(f,0,top-1.03,.45,width,1.28,name,'',accent);
        if(k==='church'){
          rect(m,f,0,top-6.8,.43,5.32,.38,ivory);
          rect(m,f,0,top-3.07,3.18,.43,.39,ivory);
        }
      }
      if(home)residence(b,fs,wall,accent);
      if(k==='plaza'&&b.base===3){
        const f=plane(3306,-4939,.983,-.184,10);
        for(const u of [-4,4]){
          ledge(m,f,u,y-.09,49,u+.16,ivory,u-.16);
          if(!far)ledge(lit(),f,u,y-.13,48,u+.115,warm,u-.115);
        }
      }
      if(k==='pool'){
        // Barrel skylights follow the long wing, within the surveyed roof.
        const f=plane(3751,-4672,-.945,.327,50);
        for(let i=0;i<8;i++){
          const pt=(j,u)=>f.at(u,top+.1+2.65*Math.sin(j*Math.PI/8),j*2-8);
          m.quad(pt(i,-22),pt(i,22),pt(i+1,22),pt(i+1,-22),i%2?'#afd4d2':'#6fa1ab');
          for(const u of [-22,22])m.tri(pt(i,u),pt(i+1,u),f.at(u,top,0),ivory);
        }
      }
      if(k==='stone')hip(plane(2961,-4848,.105,.9945,15),8.3,6.75,top-.25,1.65,'#735740','#b3967c');
      return true;
    }
    // Short ribbons drape onto the same five-metre grade used for planting.
    function path(points,width,c,lift=.16){
      for(let j=1;j<points.length;j++){
        const [x,z]=points[j-1],dx=points[j][0]-x,dz=points[j][1]-z,len=Math.hypot(dx,dz);
        const n=Math.ceil(len/3);
        function pt(i,s){
          const a=x+dx*i/n+s*dz*width*.5/len,b=z+dz*i/n-s*dx*width*.5/len;
          return [a,height(a,b)+lift,b];
        }
        for(let i=0;i<n;i++)m.quad(pt(i,-1),pt(i,1),pt(i+1,1),pt(i+1,-1),c);
      }
    }
    function waterPark(){
      const sand='#cebaa1',stone='#a59f8e';
      path([[2955,-4827],[2964,-4830],[2978,-4838],[2994,-4813],[2995,-4803]],3.7,sand,.29);
      path([[2978,-4838],[2968,-4855],[2995,-4863],[3037,-4862]],3.6,sand);
      path([[2957,-4828],[2959,-4821],[2967,-4815],[2975,-4815],[2987,-4824]],2.9,stone);
      path([[2952,-4856],[2960,-4867],[2957,-4897],[3008,-4903]],3.6,stone);
      path([[2950,-4855],[2938,-4856],[2927,-4851]],3.9,sand);
      for(const [x,z] of [[2949,-4841],[2954,-4817],[2963,-4811],[2984,-4814],[3004,-4827],
          [3008,-4844],[2991,-4854],[2958,-4860],[2949,-4870],[3007,-4886]])pineTree(x,z,4.7);
      if(far)return;
      for(const [x,z] of [[2966,-4819],[2976,-4819],[3002,-4844],[2954,-4839]]){
        const f=plane(x,z,0,1,3),y=height(x,z);
        timber(f,0,y+.31,3.33,.19,-.32,.64,'#9d6039');
        for(const a of [-1,1])timber(f,a*1.25,y-.36,.24,.72,-.22,.44,iron);
        timber(f,0,y+.5,3.33,.51,-.33,.09,'#87532f');
      }
    }
    function reservoir(){
      // OSM 444010119, covered and inaccessible from the public road network.
      const p=[[3755,-5347],[3745,-5328],[3761,-5235],[3778,-5223],[3817,-5232],
        [3837,-5249],[3820,-5345],[3800,-5357],[3791,-5355],[3790,-5362],[3769,-5358],[3771,-5351]];
      const y=87.7;
      roof(m,{p},y,'#779368');
      for(const f of faces(p)){
        const w=f.w;
        rect(m,f,0,73,w,y-73,0,'#a8aea3');
        box(m,f,0,y-.29,w,.49,0,.3,'#d6d4be');
        if(far)continue;
        rect(m,f,0,y+1.04,w,.086,0,iron);
        const n=Math.ceil(w/5);
        for(let i=0;i<n;i++)rect(m,f,w*(i/n-.5),y,.084,1.11,0,iron);
      }
      const axis=plane(3790,-5291,.18,.98367,46);
      for(const s of [-1,1]){
        ledge(m,axis,0,y+.028,46,s*45+1.1,'#b6b6a4',s*45-1.1);
        ledge(m,axis,22*s,y+.024,2,45,'#b6b6a4',-45);
        for(const j of [-1,0,1])timber(axis,s*12,y,1.24,.7,j*32,1.24,'#b9c0b9');
      }
    }
    function teaLake(){
      const p=sites.ponds[4],y=16.62;
      roof(m,{p},y,'#548581');
      for(const f of faces(p))box(m,f,0,15.27,f.w+.06,1.48,0,.25,'#938975');
      for(const [x,z] of [[3582,-4766],[3589,-4756],[3593,-4752],[3607,-4742],[3623,-4736],[3632,-4731],
          [3652,-4742],[3668,-4747],[3667,-4762],[3623,-4776],[3606,-4772]])pineTree(x,z,4.4);
      path([[3581,-4760],[3594,-4746],[3618,-4735],[3638,-4729],[3667,-4742]],2.7,'#b3ab94');
    }
    function groundsAt([x,z,k]){
      init();
      if(k==='court'){courtyard();return;}
      if(k==='lake'){gardenLake();return;}
      if(k==='reservoir'){reservoir();return;}
      if(k==='tea'){teaLake();return;}
      const y=height(x,z),f=plane(x,z,0,1,40);
      if(k==='water'){
        waterPark();
        // The watercourse fronts the relocated hangar, north of Choi Hung Road.
        for(let i=0;i<13;i++){
          const point=(u,d)=>{const a=x+u,b=z+Math.sin(u/6)*2+d;return [a,height(a,b)+.14,b];};
          const a=-19.5+i*3,b=a+3;
          for(const [lo,hi,c] of [[-4,-2.6,'#c5b594'],[-2.6,2.6,'#478d90'],[2.6,4,'#cebfa3']])
            m.quad(point(a,lo),point(b,lo),point(b,hi),point(a,hi),c);
          if(i%4===0)disc(x+a,z+Math.sin(a/6)*2,.65,point(a,0)[1],.17,'#b3c4b9');
        }
        const base=height(x,z+6);
        timber(f,0,base-.32,12,2.15,5.7,.55,'#8b8370');
        sign(f,0,base+.85,6.31,11.5,1.78,'鑽石山活水公園','DIAMOND HILL WATER FEATURE PARK',pine);
      }else if(k==='hammer'){
        hip(f,3.43,2.62,y+3,1.51);
        for(let i of [-1,1])for(let d of [-1.6,1.6])timber(f,i*2.1,y-1,.24,4,d,.24,'#82532e');
        sign(f,0,y+2.6,1.9,2.58,.62,'斧山公園','',pine);
      }else{
        // Water Curtain Cave and the pool in front of the rockwork.
        roof(m,{p:sites.ponds[6]},22.52,'#4e9893');
        for(const s of [-1,1])pineTree(x+s*7,z-1,5.5);
        for(let j=-3;j<=3;j++){
          const h=3.1-Math.abs(j)*.17;
          rect(m,f,j*.71,y,.68,h,3.94,j%2?'#749e9a':'#93b9b0');
          if(!far)rect(m,f,j*.71+.08,y,.074,h,3.98,'#d2e3d9');
        }
        timber(f,0,y+2.57,5.6,.9,3.57,.53,'#705d49');
        sign(f,0,y+3,4.16,3,.73,'水簾洞','','#6b5136','#fce7ad');
      }
    }
    function finish(rows){
      for(const row of rows||[])groundsAt(row);
      m?.finish();homes?.finish(false,group?apartmentFinish():null);l?.finish('night');
    }
    return {draw,finish};
  }
  return {owns,replaces,allot,clearTree,batch};
})();
