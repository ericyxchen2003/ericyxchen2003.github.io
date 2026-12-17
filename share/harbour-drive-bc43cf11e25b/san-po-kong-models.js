// San Po Kong spans three legacy survey sheets. Keep upper parts at the
// measured podium level and let each streaming cell own its meshes and signs.
window.HKSanPoKongModels=(()=>{
  const sites=HKSanPoKongSites;
  const groups={...sites.groups,
    plaza:[8227919,8243890],
    homes:[8007633,8007634,10228011,8227998,8227999,10250028,8077899],
    old:[3137376,3135208,3136530,3139782,3174298,8135873,8136313,8137569,8137571,8138383,
      8140001,8173883,8173898,8174571,8229189,10136532,10137362,10135877],
    mall:[10230200,8227708],
    offices:[10246262,10230392,10250026,10110741,10175452,10250251,10235549,10228125,10076583,10243888,
      10077418,10308324,10250692,10318743,10318744,10243700,10312590,10318803,10312493,10318742,
      3139777,3227745,3248412,10318209],
    sunny:[10312588,10312589],tung:[10318774,10318800,10318801],
    school:[10138844,10250917,8134497,8136525,8227569,3228020,3228017,10228010,3268632,3275140,3002108],
    east:[10138384],annex:[10312591,3139311,3067764],
    industrial:[...sites.groups.industrial,10227492,10250913,10318207,10318208,10090684,10099353,
      10263492,10263490,10318768,10318769]
  };
  const kinds=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const fronts={10250917:6,10138844:6,10246262:0,10230200:8,10228766:3,3310646:24,8227919:11,10318774:40,10318800:25,10312588:3,10138384:4,
    10230392:3,10110741:2,10301931:8,10250915:3,10249226:1};
  const ivory='#f2eee1',steel='#76888b',ink='#233c47',teal='#186970',red='#ab4438',amber='#f1b347',warm='#ffe1a3';
  const trade=[['#c0d3ce','#26727a'],['#d8c4a7','#a84d3f'],['#c9c4af','#4a656f'],['#b6c3c7','#295577'],['#dad5c8','#75765d']];
  const colors={mikiki:['#dddcd6','#af2e68'],latitude:['#d3e2df','#517886'],king:['#eee2c4','#ab7360'],
    rhythm:['#e2d9c8','#408384'],'rhythm-mall':['#ddd4bf','#408384'],yue:['#ddc8b1','#984445'],
    plaza:['#ddd1bc','#356d66'],aia:['#d1dce1','#b92047'],sunny:['#b8c1bd','#ef9932'],tung:[ivory,'#146ca2'],
    east:['#ebe3ce','#428188'],badminton:['#c2d6cd','#287e73'],market:['#ceb495','#a64931'],
    sports:['#e2d0ae','#9e4d35'],school:['#efe7d3','#307b80']};
  // Surveyed short axis, length and orientation, in the local map projection.
  // OSM ways 1451584731/33/34 supersede the former East Playground court.
  const hall=[[3147.39,-4459.15],[3137.44,-4471.75],[3131.71,-4478.23],[3126.85,-4480.36],
    [3121.6,-4481.03],[3111.11,-4479.44],[3089.16,-4470.28],[3089.58,-4463.19],[3083.14,-4460.56],[3092.61,-4436.84]];
  const grounds=[
    [2752,-4284,'garden',-.99,12,12,'康強街休憩公園'],
    [2717,-4380,'garden',.61,15,15,'崇齡街遊樂場'],
    [2600,-4280,'garden',.61,12,12,'仁愛街遊樂場'],
    [2616,-4382,'garden',.61,12,12,'衍慶街遊樂場'],
    [2699,-4184,'garden',-.97,12,12,'景福街休憩處'],
    [3114,-4463,'hall'],[3071.78,-4443.14,'basketball',-.37,14,24],[3106,-4405.37,'soccer',-.39,43,59],
    [3317,-4412.86,'basketball',2.11,14,26],[2764.79,-4346.9,'basketball',-.97,13,20],
    ...sites.courts.map(([type,ring])=>{
      const pairs=ring.map(([x,z],i)=>[x,z,...ring[(i+1)%ring.length]]);
      const edges=pairs.map(([x,z,u,v])=>[Math.hypot(x-u,z-v),Math.atan2(v-z,u-x)]).filter(a=>a[0]>2).sort((a,b)=>a[0]-b[0]);
      const mid=i=>(Math.min(...ring.map(p=>p[i]))+Math.max(...ring.map(p=>p[i])))/2;
      return [mid(0),mid(1),type,edges[0][1],edges[0][0],edges.at(-1)[0]];
    })
  ];
  function allot(stream){
    for(const row of grounds)(stream.bucket(row[0],row[1]).spkSites??=[]).push(row);
  }
  function clearTree(x,z){
    if(x<2580||x>3350||z< -4790||z> -4170)return false;
    for(const [cx,cz,type,a,w,l] of grounds){
      const u=x-cx,v=z-cz;
      if(Math.abs(u)>45||Math.abs(v)>45)continue;
      if(type==='hall'){if(HKSanPoKong.contains(hall,x,z))return true;continue;}
      const c=Math.cos(a),s=Math.sin(a);
      if(Math.abs(u*c+v*s)<w/2+1.5&&Math.abs(v*c-u*s)<l/2+1.5)return true;
    }
    return false;
  }
  function batch(group,signs,height,far=false){
    const {faces,shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,roof,label,ledge}=HKTsimModels.geometry;
    const {glass,block:box,plane,pitch}=HKJordanModels.geometry;
    let m,l,homes;
    const init=()=>m??=shell('新蒲崗 • 八街與爵祿街',group,'rooms');
    function glow(f,u,y,w,h,d,tone=warm){
      if(!far)rect(l??=shell('新蒲崗 • 簷燈',group),f,u,y,w,h,d,tone);
    }
    function nameplate(f,u,y,d,w,h,cn,en,bg,fg=ivory){
      if(far||!cn||w<1)return;
      label(signs,f,u,y,d,w,h,cn,en,bg,fg);
    }
    // At pavement level alternate recessed shop glass and tiled piers.
    function shop(f,u,y,w,tint,cn,en){
      if(w<2.2)return;
      rect(m,f,u,y-.24,w,4.46,.109,ink);
      const n=Math.max(2,Math.round(w/1.55)),span=w/n;
      for(let i=0;i<n;i++){
        const x=u+(i+.5-n/2)*span;
        rect(m,f,x,y+.06,span-.11,3.04,.152,i===n>>1?'#2a4046':'#557781');
        rect(m,f,x,y+2.36,span-.11,.54,.175,'#8eacae');
        rect(m,f,x,y+.12,span-.11,.16,.175,steel);
        if(Math.abs(i+.5-n/2)<1.1)rect(m,f,x,y+.82,.055,.71,.18,ivory);
      }
      box(m,f,u,y+3.02,w,.18,.13,.77,tint,steel);
      glow(f,u,y+2.98,w*.95,.06,.91);
      rect(m,f,u,y+3.22,w,1.03,.18,tint);
      nameplate(f,u,y+3.73,.202,Math.min(w,10),1.02,cn,en,tint);
    }
    function loading(f,y,w,accent,cn,en){
      const size=Math.min(w-.6,18),n=Math.max(1,Math.floor(size/5.6)),bay=size/n;
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*bay;
        rect(m,f,u,y-.22,bay-.22,4.04,.1,ink);
        rect(m,f,u,y+.02,bay-.73,3.45,.13,'#647779');
        for(let j=1;j<10;j++)rect(m,f,u,y+j*.34,bay-.75,.054,.16,'#a3afae');
        for(const x of [u-bay*.5+.28,u+bay*.5-.28]){
          box(m,f,x,y-.15,.29,1.54,.12,.14,'#323837');
          for(let j=0;j<3;j++)rect(m,f,x,y+.19+j*.42,.29,.19,.278,amber);
        }
      }
      box(m,f,0,y+3.64,size,.24,.11,.72,accent,steel);
      glow(f,0,y+3.61,size*.92,.085,.85);
      nameplate(f,0,y+4.73,.19,Math.min(12,size),1.55,cn,en,accent);
    }
    // Glazed shop floors below a ventilated parking deck. The band wraps
    // around each corner of the original Mikiki footprint.
    function arcade(f,i,y,h,wall,accent){
      const w=f.w,street=[24,26,27,40,46,57].includes(i);
      rect(m,f,0,y,w,h*.55,.028,'#527982',glass(Math.max(1,Math.round(w/2.4)),3,i));
      rect(m,f,0,y+h*.55,w,h*.4,.038,'#576368');
      for(let j=0;j<3;j++){
        rect(m,f,0,y+5.25*j+4.95,w,.33,.084,wall);
        rect(m,f,0,y+h*(.56+j*.13),w,1.25,.089,ivory);
      }
      rect(m,f,0,y+h-.91,w,.82,.105,'#568169');
      if(far||w<2)return;
      const n=Math.ceil(w/2.58);
      for(let j=0;j<n;j++){
        const u=(j+.5-n/2)*w/n;
        rect(m,f,u,y,w*.052/n,h*.55,.094,ivory);
        for(let a=0;a<3;a++)rect(m,f,u,y+h*(.56+a*.13)+1.48,.22,2.27,.092,steel);
      }
      if(!street)return;
      const tile=['#7c285e','#d83674','#ef7865','#e9ac47','#74adac'];
      for(let j=0;j<10;j++){
        const u=w*((j+.5)/10-.5),t=tile[(j+i)%5];
        box(m,f,u,y+10.6,w/10-.04,3.1+(j*7%4)*.7,.117,.23,t);
      }
      for(const sign of [-1,1])for(let j=0;j<3;j++){
        const u=sign*(w*.48-j*.52);
        box(m,f,u,y+.17,.34,9.97,.11,.32,j===1?accent:ivory);
      }
      const size=Math.min(15,w*.67);
      shop(f,0,y,size,ink,'Mikiki','譽・港灣');
      box(m,f,0,y+4.35,size+1,.41,.21,1.15,ivory,steel);
      glow(f,0,y+4.35,size,.1,1.39);
      if(i===24||i===46||i===27){
        const span=Math.min(2.5,w*.115);
        for(let j=0;j<6;j++)nameplate(f,(j-2.5)*span,y+7.73,.25,span-.055,span-.055,'Mikiki'[j],'',tile[[0,1,2,3,4,1][j]]);
      }
    }
    const localShops=[['茶餐廳','CAFE',teal],['餅家','BAKERY',red],['藥房','PHARMACY','#408256'],
      ['車仔麵','NOODLES','#ab632c'],['五金行','HARDWARE','#33587b'],['冰室','CAFE','#9b4566']];
    function draw(b){
      if(!replaces(b))return false;
      init();
      const id=b.id,k=kinds.get(id),y=b.basePD,top=b.top,h=top-y,fs=faces(b.p);
      const factory=k==='industrial'||k==='luk-hop'||k==='pat-tat',upper=b.base>0;
      const home=['rhythm','latitude','king','homes','old'].includes(k);
      const glassTower=['aia','offices','sunny'].includes(k);
      const recreation=['sports','badminton','east'].includes(k);
      const [wall,accent]=colors[k]||trade[id%trade.length];
      const front=fs[fronts[id]??sites.fronts[id]]||fs.reduce((a,b)=>a.w>b.w?a:b);
      const cn=b.n||b.en,en=b.n?b.en:'';
      roof(m,b,top,k==='tung'?'#608568':recreation?'#96b0ad':k==='mikiki'?'#789174':'#acaea7');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y,f.w,h,0,wall);
      for(let i=0;i<fs.length;i++){
        const f=fs[i],w=f.w,main=f===front;
        const base=u=>{
          const p=f.at(u,y,0);
          if(!upper)p[1]=Math.min(y,height(p[0],p[2])-.57);
          return p;
        };
        m.quad(base(-w/2),base(w/2),f.at(w/2,top,0),f.at(-w/2,top,0),wall);
        if(w<.69||h<2)continue;
        if(k==='annex'){
          rect(m,f,0,y,w,h,0.04,'#d1c8b3');
          rect(m,f,0,top-1.24,w,1.24,.08,teal);
          if(w>3.2){
            rect(m,f,0,y+.19,w*.78,h-1.7,.11,'#53696a');
            if(!far)for(let j=0;j<6;j++)rect(m,f,0,y+.36+j*(h-2)/6,w*.78,.12,.135,steel);
          }
          if(id===10312591&&i===4)nameplate(f,0,y+4.81,.19,11.2,1.84,'東啟德體育館','KAI TAK EAST SPORTS CENTRE',teal);
          continue;
        }
        if(k==='mikiki'){arcade(f,i,y,h,wall,accent);continue;}
        const lobby=upper||h<6?y:y+Math.min(h*.59,factory?5.8:4.36),span=top-lobby;
        const rows=Math.max(1,Math.round(span/(home?3.04:factory?4.14:3.75)));
        if(home){
          const cols=Math.max(1,Math.round(w/2.71));
          if(w>1.58){
            homes??=shell('新蒲崗 • 住宅',group,'rooms');
            rect(homes,f,0,lobby,w,span,.027,wall,glass(cols,rows,i+id));
          }
          if(w>3.5){
            rect(m,f,w*.45,lobby,Math.min(.75,w*.1),span,.06,accent);
            if(!far&&w>5.5){
              const bays=Math.ceil(w/7.5);
              for(let j=1;j<bays;j++)rect(m,f,w*(j/bays-.5),lobby,.34,span,.064,wall);
              for(let j=0;j<rows;j+=k==='latitude'?8:5){
                const yy=lobby+span*j/rows;
                rect(m,f,0,yy,w,.45,.078,k==='latitude'?ivory:accent);
                if(k==='latitude')ledge(m,f,0,yy+.42,w,.36,ivory);
              }
            }
          }
          if(k==='latitude'&&w>3){
            rect(m,f,0,top-4.25,w,3.65,.087,'#617d86');
            rect(m,f,0,top-.65,w,.65,.1,ivory);
          }
        }else if(k==='tung'){
          rect(m,f,0,lobby,w,span,.031,'#3a6782',glass(Math.ceil(w/1.9),2,id));
          if(w>3){
            const n=Math.ceil(w/4.7);
            for(let j=0;j<n;j++){
              const u=w*((j+.5)/n-.5);
              rect(m,f,u,lobby,w/n-.14,span*.21,.082,(i+j)%3?accent:ivory);
              if(!far){
                box(m,f,u-w*.43/n,lobby,.26,span,.067,.27,ivory);
                if((j+i)%3===0)rect(m,f,u,lobby+span*.32,w/n*.68,span*.51,.108,'#358bc1');
              }
            }
            rect(m,f,0,top-.56,w,.56,.115,ivory);
            if(!far)box(m,f,0,top-.97,w,.34,.135,.41,'#538057');
          }
        }else if(recreation){
          rect(m,f,0,top-h*.4,w,h*.31,.036,'#496570',glass(Math.ceil(w/1.63),2,i));
          rect(m,f,0,top-.65,w,.65,.06,accent);
          if(!far&&w>3){
            const n=Math.ceil(w/5.2);
            for(let j=0;j<n;j++)box(m,f,(j+.5-n/2)*w/n,y,.44,h,.067,.28,ivory);
            box(m,f,0,top-h*.42,w,.29,.09,.65,accent);
          }
        }else{
          const tint=glassTower?['#577787','#436a7c','#487780','#526777'][id%4]:factory?'#657d7d':'#52717d';
          const cols=Math.max(1,Math.round(w/(factory?1.56:2.02)));
          rect(m,f,0,lobby,w,span,.022,tint,glass(cols,rows,i+id));
          if(w>2.7){
            const width=Math.min(w*.16,glassTower?.38:.68);
            rect(m,f,w*.5-width*.5,lobby,width,span,.043,wall);
            rect(m,f,0,top-.48,w,.48,.055,accent);
            if(!far){
              const bays=Math.ceil(w/(glassTower?6.9:7.86));
              for(let j=1;j<bays;j++)rect(m,f,(j/bays-.5)*w,lobby,width*.75,span,.062,glassTower?ivory:wall);
              for(let j=0;j<rows;j+=glassTower&&upper?4:1){
                const yy=lobby+span*j/rows;
                rect(m,f,0,yy,w,(factory?.34:glassTower?.108:.23)*span/rows,.075,j%4===0&&!glassTower?accent:wall);
                if((factory||k==='school')&&w>6)ledge(m,f,0,yy+span/rows*.31,w,.26,wall);
              }
              if(factory&&w>10){
                const side=(id%2?1:-1)*(w/2-1.75);
                rect(m,f,side,lobby,3.16,span,.087,accent);
                for(let j=0;j<rows;j++)rect(m,f,side,lobby+span*(j+.29)/rows,1.94,span*.41/rows,.113,ink,glass(3,1,j));
              }
              if(k==='sunny'){
                for(let j=0;j<bays;j++)rect(m,f,w*((j+.5)/bays-.5),lobby,.28,span,.084,j%2?amber:ivory);
                rect(m,f,0,top-1.79,w,.37,.11,amber);
              }
            }
          }
        }
        if(far||w<3||h<4.4)continue;
        if(upper){
          if((main||k==='aia'&&w>20)&&cn&&(factory||glassTower||k==='sports'||k==='tung'))
            nameplate(f,0,top-Math.min(h*.5,3.4),.46,Math.min(15,w*.85),2.07,cn,en,k==='aia'?accent:ink);
          continue;
        }
        const [x,,z]=f.at(0,0,.32),baseY=Math.max(y-.45,height(x,z));
        if(baseY+4.26>top)continue;
        if(factory){
          if((main||w>=19)&&w>5.2&&h>5.5){
            loading(f,baseY,w,accent,main||w>24?cn:'',en);
            if(w>24){
              for(const side of [-1,1]){
                const size=Math.min(13,(w-19)*.5),u=side*(9.28+size*.5);
                rect(m,f,u,y+.55,size,2.78,.126,'#455c5a',glass(Math.ceil(size/1.36),1,id));
                for(let j=0;j<4;j++)rect(m,f,u,y+.67+j*.59,size,.094,.145,steel);
                rect(m,f,u,y+3.66,size,.19,.157,accent);
              }
            }
          }
          continue;
        }
        if(k==='market'||k==='old'||k==='plaza'||k==='mall'||k==='yue'||k==='rhythm-mall'){
          const n=Math.max(1,Math.round(w/5.86)),width=w/n;
          for(let j=0;j<n;j++){
            const [name,eng,tone]=localShops[(id+i+j)%localShops.length];
            shop(f,(j+.5-n/2)*width,baseY,width-.24,tone,name,eng);
          }
          // Low-rise arcades have small projecting signs visible along the pavement.
          if(k==='old'&&w>10&&h>9){
            const [name,,fg]=localShops[(id+i)%localShops.length];
            const u=-w*.35;
            box(m,f,u,y+4.3,.24,3.87,.15,1.21,fg);
            for(const side of [-1,1]){
              const blade={at:(a,b,d)=>f.at(u+side*(.13+d),b,.79-side*a)};
              for(let j=0;j<name.length;j++)nameplate(blade,0,y+7.49-1.18*j,.024,1.11,1.11,name[j],'',fg);
            }
          }
          if(main||id===8227919&&i===7){
            const width=Math.min(w*.92,17);
            box(m,f,0,y+4.48,width,1.87,.105,.32,accent);
            nameplate(f,0,y+5.4,.46,width-.13,1.74,cn,en,accent);
            glow(f,0,y+4.46,width,.1,.47);
            if(id===8227919){
              for(const sign of [-1,1])box(m,f,sign*(w/2-.57),y-.04,.57,11.86,.11,.39,'#c5ae8a');
              box(m,f,0,y+8.62,w-.26,.26,.17,.54,teal);
              glow(f,0,y+8.58,w-.4,.075,.72);
              nameplate(f,0,y+10,.19,width,2,'新蒲崗公共圖書館','3/F   SAN PO KONG PUBLIC LIBRARY',ink);
              nameplate(f,0,baseY+3.74,.24,Math.min(5,w*.7),1,'圖書館  3樓','',teal);
            }
          }
        }else if(main||w>24&&(glassTower||k==='tung')){
          const width=Math.min(w-.6,glassTower?14:11);
          const lobbySign=({sunny:'19  •  六合街',aia:'AIA',tung:'TUNG • PO',east:'30  •  六合街',
            offices:id===10110741?'03  •  大有街':id===10230392?'34  •  大有街':'大堂   LOBBY'})[k];
          shop(f,0,baseY,width,accent,lobbySign||cn,lobbySign?'':en);
          if(k==='sunny'||k==='tung'||k==='offices'||k==='aia'){
            // Extend the lobby glazing to the sides, preserving the pavement opening.
            const side=(w-width)/2;
            for(const s of [-1,1])if(side>1.1){
              const u=(w-side)*s/2;
              rect(m,f,u,y,side-.24,4.12,.128,ink,glass(Math.ceil(side/1.78),1,i));
              for(let j=1;j<side/2.82;j++)rect(m,f,s*(width/2+2.82*j),y,.14,4.13,.158,wall);
            }
            box(m,f,0,y+4.22,w,.23,.19,.69,k==='sunny'?amber:ivory);
            if(k==='tung'){
              for(let j=0;j<6;j++){
                const x=(j-2.5)*2;
                box(m,f,x,y+7.46,1.78,1.92,.076,.4,j%3===0?'#4ea3cb':ivory);
              }
            }
            if(id===10110741||id===10230392||k==='sunny'){
              const tone=id===10110741?'#c89750':k==='sunny'?amber:'#7db8b7';
              for(const s of [-1,1])for(let j=0;j<4;j++){
                const x=s*(width/2+.35+j*.52);
                if(Math.abs(x)<w/2-.19)box(m,f,x,y+.06,.29,h-.13,.153,.27,j%2?ink:tone);
              }
            }
          }
          if(k==='sunny'||k==='tung'||k==='aia'||k==='east'||k==='offices'){
            const tint=k==='sunny'?ink:accent;
            nameplate(f,0,baseY+6.02,.43,Math.min(w*.84,14),1.97,cn,en,tint,k==='sunny'?amber:ivory);
          }
        }
      }
      return true;
    }
    function hallModel(x,z){
      const top=height(x,z)+19.3;
      roof(m,{p:hall},top,'#b5c4bd');
      for(const f of faces(hall)){
        const w=f.w,y=top-21;
        rect(m,f,0,y,w,21,0,'#dedbcf');
        rect(m,f,0,y+1,w,5.3,.042,'#435f6b',glass(Math.ceil(w/1.9),1));
        rect(m,f,0,y+8,w,9.9,.059,'#567784',glass(Math.ceil(w/2),2));
        rect(m,f,0,y+17.84,w,1.6,.064,teal);
        if(far)continue;
        const n=Math.ceil(w/2);
        for(let j=0;j<n;j++)box(m,f,(j+.5-n/2)*w/n,y+7.25,.26,11,.07,.36,ivory);
        box(m,f,0,y+6.24,w,.45,.11,.64,teal);
        if(w>19)nameplate(f,0,y+7.53,.475,12,1.65,'四美街體育館','SZE MEI STREET SPORTS CENTRE',teal);
        for(let j=0;j<=n;j++)box(m,f,(j/n-.5)*w,top,.074,2.72,0,.074,steel);
        for(const a of [.87,2.64])rect(m,f,0,top+a,w,.069,.034,steel);
      }
      for(const u of [-10,9]){
        const a=-.39,v=1.5;
        pitch(m,()=>top,far,ivory,red,x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a),a,15,26,true);
      }
    }
    function garden(x,z,a,name){
      if(far)return;
      const f=plane(x,z,-Math.sin(a),Math.cos(a),12);
      const floor=(u,d)=>{const [x,,z]=f.at(u,0,d);return height(x,z);};
      for(const side of [-1,1]){
        const u=4.24*side;
        for(const v of [-3,0,3]){
          const h=floor(u,v);
          box(m,f,u,h-.41,1.08,1,v-1.46,2.92,'#967b69',ivory);
          box(m,f,u,h+.56,.88,.59,v-1.42,2.85,v?'#5b8252':'#477754');
        }
        const h=floor(u*.7,1.7);
        box(m,f,u*.7,h+.34,.54,.12,.47,2.5,'#986146');
        box(m,f,u*.77,h+.44,.11,.42,.47,2.5,'#a5794b');
        for(const v of [.74,2.48])box(m,f,u*.7,h-.1,.43,.47,v,.18,steel);
        for(const v of [-3.85,-1.12])box(m,f,side*2.59,floor(side*2.59,v)-.32,.2,3.25,v,.2,teal);
      }
      const h=floor(0,-2.4);
      box(m,f,0,h+2.78,6.34,.31,-4.45,4.03,teal);
      for(let j=-5;j<=5;j++)box(m,f,j*.56,h+3.07,.19,.14,-4.63,4.4,'#cca970');
      nameplate(f,0,h+2.66,-.39,4.91,.84,name,'',teal);
    }
    function court([x,z,type,a,w,len,name]){
      if(type==='garden'&&far)return;
      init();
      if(type==='garden'){garden(x,z,a,name);return;}
      if(type==='hall'){hallModel(x,z);return;}
      if(type==='soccer'||type==='basketball'){
        pitch(m,height,far,ivory,red,x,z,a,w,len,type==='basketball');return;
      }
      if(far)return;
      // Existing tennis and beach volleyball surfaces are on the terrain map.
      const f=plane(x,z,-Math.sin(a),Math.cos(a),w);
      const at=(u,v,h)=>{
        const [a,,b]=f.at(u,0,v);
        return [a,height(a,b)+h,b];
      };
      const high=type==='tennis'?1.06:2.35;
      for(const v of [-len/2,-len/4,len/4,len/2])
        m.quad(at(-w/2,v,.094),at(w/2,v,.094),at(w/2,v+.11,.094),at(-w/2,v+.11,.094),ivory);
      for(const s of [-1,1]){
        const u=s*w/2;
        box(m,f,u,at(u,0,0)[1],.082,high,0,.08,ink);
        for(let j=0;j<6;j++){
          const v=len*(j/6-.5),d=v+len/6;
          m.quad(at(u,v,.084),at(u+.11,v,.084),at(u+.11,d,.084),at(u,d,.084),ivory);
        }
      }
      for(const lift of [0,.26,.52,.78]){
        const h=high-lift;
        m.quad(at(-w/2,0,h),at(w/2,0,h),at(w/2,0,h-.054),at(-w/2,0,h-.054),lift?steel:ivory);
      }
    }
    function finish(rows){
      for(const row of rows||[])court(row);
      m?.finish();homes?.finish(false,group?apartmentFinish():null);l?.finish('night');
    }
    return {draw,finish};
  }
  return {owns,replaces,allot,clearTree,batch};
})();
