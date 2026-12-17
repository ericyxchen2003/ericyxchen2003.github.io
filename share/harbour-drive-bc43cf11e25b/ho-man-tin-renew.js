// Ho Man Tin. Replace individual survey solids, retaining the terraces and
// light wells. The HKMU / Tung Wah campus solids stay with ho-man-tin-models.
window.HKHMTModels=(()=>{
  'use strict';
  const gates=[[142985,1247.69,-1591.92,'A3'],[142985,1259.7,-1593.51,'A3'],
    [143219,1394.56,-1696.55,'A2'],[277555,1387.01,-1580.2,'A1'],[142786,1266.38,-1436.91,'B2']];
  const groups={
    library:[160095],pui:[245858,201557,201558,224276,121054,213427,157470,121051],
    school:[258962,265429,258960,195023,201139,336824,336826,336829,159437,200647,301585,270276,177326,180992,176251,210837,81083,238642,102328,337106,337112,239062,75970,75972,252408,70393,71395,69455],
    office:[337410,61788,252993,245663,253192,75971,101060,252191,171332,257627,257802],
    hospital:[266742,159545,189248,204976,205482,205483,240638,243416,243417,238454],
    plaza:[72283,73361,62140,88958,89118],
    oi:[11794,11798,72860,73080,73081,75580,230044,230045,230069,237862,237863,238073],
    estate:[11793,202176,202189,15866,15796,15798,15807,202188,209567,15994,62363,229880,154471,260345,268978,95039],
    chun:[75296,75297,75298,75575,75576,75579,75973,75974,75975,76007,76160,76163,76012,76159,83993,84005],
    one:[339105,339107,339344,339345,339346,339347,265742],
    mantin:[237685,237687,237898,238923,238948,239339,309247,308413,308414,308415,234444,238925],
    ultima:[115680,116509,116572,116637,116638,116640,309205],
    towers:[277472,277473,277474,277475,277476,277811,278035,314821,314823],
    villa:[87457,87458,87460,87461,87528,87530,87532,87589,87595,87659],
    shaft:[144090,144093,144092,142787,143217,314822],
    base:[277470,277553,258731,231739,265641],
    hill:[61834,62084,62085,257622,91667,75582,228063,83938,85733,76157,159443,75981,227093,229087,258928,224344,50929,227443],
    shop:[83419,107583,158818,160605,161572,198711,224061,224062,224063,224958,225177,225908,226137,227398,230119,251305,251531,251540,251762,257614,257617,257618,257619,257620,260468,260726],
    station:gates.map(g=>g[0]),sports:[84345,230758,337535,288874]
  };
  const types=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&b.p?.length>=3&&owns(b.id);
  const exit=(x,z,ref)=>gates.some(([,a,b,c])=>ref===c&&Math.hypot(x-a,z-b)<2);
  // The park, the two service reservoirs and the King's Park plateau.
  const pitches=[
    [1104,-1782,0.018,43,65],
    [1060,-1763,0,17,29,true],
    [1060,-1797,0,17,29,true],
    [1108,-1909,-0.67,62,52],
    [1071,-1963,-0.67,54,55],
    [1331,-1867,-0.758,55,92],
    [1436,-1910,0.52,57,96],
    [1143,-1578,1.571,31,50],
    [1189,-1578,0,12,22,true]
  ];
  function clearTree(x,z){
    if(x<740||x>1500||z< -2420||z> -1540)return false;
    if(Math.hypot(x-770,z+2400)<10)return true;
    if(z< -2020||x<1040)return false;
    for(const [a,b,r,w,h] of pitches){
      const u=x-a,v=z-b,c=Math.cos(r),s=Math.sin(r);
      if(Math.abs(u*c+v*s)<w/2+1.8&&Math.abs(v*c-u*s)<h/2+1.8)return true;
    }
    return false;
  }
  const white='#efe8d7',warm='#ffd6a1',navy='#234556',jade='#136864',red='#9c3832',gold='#dabe83',ink='#253c41';
  const stores=[['何文田書局','BOOKS',navy],['粥麵小廚','NOODLES',red],['文具印刷','PRINT',jade],['勝利冰室','CAFE','#8f552e']];
  const palettes={
    one:['#ded1b4','#425969','#ae8c62'],mantin:['#cab599','#44636b','#80634c'],
    ultima:['#cfbfa5','#344a59','#967445'],towers:['#dbccae','#435962','#827965'],
    hill:['#d8c7aa','#4d6363','#809285'],estate:['#d4dcc9','#49636d','#6b9b99'],
    oi:['#e3d8b5','#526b6b','#95a778'],chun:['#decbb2','#536765','#b27b63']
  };
  const forecourts={
    230119:[504,-2495],224061:[510,-2477],224062:[411,-2447],224063:[490,-2402],225177:[472,-2376],
    225908:[419,-2425],226137:[414,-2493],227398:[549,-2401],260726:[516,-2441],224958:[425,-2410],
    107583:[490,-2346],251531:[512,-2410],260468:[497,-2325],198711:[430,-2396],251762:[493,-2337],
    160605:[507,-2427],158818:[491,-2380],
    245858:[770,-2400],201557:[657,-2440],336824:[1064,-2808],200647:[975,-2762],270276:[1145,-2849],
    258962:[867,-2515],195023:[1116,-2525],177326:[1294,-2600],180992:[1338,-2573],75970:[1055,-2120],
    252408:[1003,-1658],70393:[1027,-1579],266742:[1121,-2976],171332:[1485,-1580],
    337410:[1180,-2129],252993:[1065,-2087],253192:[813,-2059],75971:[789,-2105],337535:[1181,-2092],
    84345:[1159,-1696],72283:[1189,-2267],73361:[864,-1758],62140:[805,-1927]
  };
  function batch(group,s,height,far=false){
    const {faces,shell}=HKCoastModels.geometry,{rect,roof,label,ledge}=HKTsimModels.geometry;
    const {glass,bands,block,plane,shop,oldBlock,pitch}=HKJordanModels.geometry;
    let m,l;
    const lamps=()=>l??=shell('何文田 · 簷燈',group);
    const glow=(...a)=>{if(!far)rect(lamps(),...a);};
    function front(fs,x,z){
      function score(f){
        if(x==null)return -f.w;
        const [a,,b]=f.at(0,0,0),[c,,d]=f.at(0,0,1);
        return Math.hypot(a-x,b-z)-Math.min(25,f.w)*.44+(f.w<5?25:0)+((a-x)*(c-a)+(b-z)*(d-b)>0?36:0);
      }
      return fs.reduce((a,b)=>score(a)<score(b)?a:b);
    }
    function floor(f,u=0){
      const [x,,z]=f.at(u,0,.24);
      return height(x,z);
    }
    function sill(b,f){
      if(b.base>1)return b.basePD;
      return Math.min(b.basePD,floor(f),floor(f,-f.w*.5),floor(f,f.w*.5))-.9;
    }
    function entry(f,y,title,c,w=13,depth=.63){
      w=Math.min(f.w*.88,w);
      if(w<3.2)return;
      rect(m,f,0,y-.55,w,4.72,depth,ink);
      if(far)return;
      const n=Math.ceil(w/1.45);
      for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*w;
        rect(m,f,u,y+.08,w/n-.09,2.72,depth+.034,'#57777a');
        rect(m,f,u,y+1.03,w/n-.09,.075,depth+.048,gold);
      }
      for(const side of [-1,1])block(m,f,side*(w/2-.18),y-.75,.34,4.96,depth+.05,.23,white);
      block(m,f,0,y+3,w,.23,depth,.63,c,ink);
      glow(f,0,y+2.87,w-.2,.1,depth+.06,warm);
      if(title)label(s,f,0,y+3.92,depth+.094,w-.3,1.49,title[0],title[1]||'',c);
      else for(let j=-3;j<=3;j++)rect(m,f,j*w/7,y+3.32,w/7-.09,.78,depth+.055,'#56747b');
    }
    function library(b,fs){
      const t=b.top,y=b.basePD+6,teal='#167674',pale='#d0dcd1';
      for(const f of fs){
        const w=f.w,low=sill(b,f);
        rect(m,f,0,low,w,t-low,0,pale);
        if(w<1.1)continue;
        const step=(t-y-2.1)/12;
        for(let i=0;i<12;i++){
          const a=y+step*i;
          rect(m,f,0,a+.44,w-.14,step*.6,.04,'#375661',glass(Math.ceil(w/1.9),1,160095+i));
          rect(m,f,0,a+.12,w,.34,.06,teal);
          if(!far)ledge(m,f,0,a+.46,w,.29,white);
        }
        const count=Math.ceil(w/3.66);
        for(let j=0;j<=count;j++){
          const u=(j/count-.5)*(w-.37);
          if(far)rect(m,f,u,y-.4,.37,t-y,.09,white);
          else block(m,f,u,y-.47,.37,t-y-.04,.072,.31,white,'#9dbcb2');
        }
        rect(m,f,0,t-2.04,w,1.42,.15,teal);
        rect(m,f,0,low,w,y-low,.08,'#466569',glass(count*2,1,b.id));
        if(f===fs[7]||f===fs[8]){
          const u=f===fs[7]?w*.29:-w*.34,h=t-y-3;
          block(m,f,u,y-.2,3.52,h,.16,.45,teal,'#447c76');
          if(far)continue;
          for(const [i,a] of [...'九龍公共圖書館'].entries())label(s,f,u,t-6-i*3.55,.64,3.06,3.18,a,'',teal,'#ffffff');
          for(const side of [-1,1]){
            const q=(a,h)=>f.at(u+side*a,y+h,.66);
            m.quad(q(.09,4),q(1.36,4.63),q(1.36,6.07),q(.09,5.44),white);
          }
        }
      }
      const main=fs[7],level=floor(main);
      entry(main,level,['九龍公共圖書館','KOWLOON PUBLIC LIBRARY'],teal,11.1,.7);
      if(!far){
        for(let i=0;i<3;i++)block(m,main,0,level-.26+i*.085,10.8-i*.17,.09,.19,1.49-i*.28,'#b1a999',white);
        for(const side of [-1,1]){
          block(m,main,side*5.63,level-.8,.54,5.59,.61,.58,teal);
          glow(main,side*5.63,level+.63,.085,3.55,1.21,warm);
        }
      }
    }
    function puiGate(){
      const f=plane(770,-2400,.39,-.921,19),y=floor(f);
      for(const side of [-1,1]){
        for(const x of [4.24,9.17]){
          block(m,f,side*x,y-1,1.03,5.64,-.56,1.12,'#ded1b7','#ac9b83');
          block(m,f,side*x,y+4.57,1.35,.27,-.64,1.32,white);
          block(m,f,side*x,y+4.83,.89,.27,-.42,.92,white);
        }
        block(m,f,side*6.71,y-.96,4.08,2,-.25,.52,red);
        if(!far)for(let j=0;j<13;j++)block(m,f,side*(4.93+.298*j),y+1,.073,1.82+.35*Math.cos((j-6)*.5),-.05,.1,ink);
        block(m,f,side*6.7,y+2.42,4.12,.11,-.05,.1,ink);
      }
      block(m,f,0,y+3.33,7.64,1.08,-.26,.65,'#d8c3a0');
      if(!far)label(s,f,0,y+3.89,.41,7.36,1.02,'香 港 培 正 中 學','','#e8dcc1','#73232b');
      block(m,f,0,y+4.38,7.7,.19,-.39,.9,navy);
    }
    function civic(b,fs,k){
      const id=b.id,t=b.top,y=b.basePD,pc=k==='pui',school=k==='school'||pc,health=k==='hospital',hq=id===337410;
      const wall=pc?'#e9d6be':school?'#e0d8be':health?'#e1e0cd':'#cbd3d0',pane=school?'#405c61':'#416375';
      const trim=pc?red:school?['#9c5e49','#426a79','#517861'][id%3]:health?'#48867a':hq?'#236e79':navy;
      const face=front(fs,...(forecourts[id]||[]));
      for(const f of fs){
        const w=f.w,base=sill(b,f),high=Math.min(t-.5,y+(school?3.55:4.28));
        rect(m,f,0,base,w,high-base,0,wall);
        bands(m,f,high,t,id,[wall,pane,white],w>8,far,school?3.74:4.04);
        if(w<2)continue;
        rect(m,f,0,t-.73,w,.72,.12,trim);
        if(w>=6){
          rect(m,f,0,base,w-.75,high-base-.33,.07,pane,glass(Math.ceil(w/1.78),1,id));
          const n=Math.ceil(w/(hq?8.4:school?13:10));
          for(let i=0;i<=n;i++){
            const u=(i/n-.5)*(w-.5);
            if(far||w<8)rect(m,f,u,y,.43,t-y,.14,trim);
            else block(m,f,u,base,hq?.54:.41,t-base,.125,hq?.47:.25,school?white:trim,wall);
          }
          if(!far&&w>9){
            block(m,f,0,high-.39,w,.38,.13,.43,trim,'#816f58');
            if(hq)for(const a of [.27,.64])rect(m,f,0,y+a*(t-y),w,1.09,.155,'#9ebcc0');
            if(f===face&&t-high>9&&(school||health)){
              const u=w*.32;
              block(m,f,u,high,3.1,t-high,.16,.42,wall);
              if(health){
                rect(m,f,u,t-3.68,2.42,.73,.61,trim);
                rect(m,f,u,t-4.48,.73,2.42,.62,trim);
              }else{
                rect(m,f,u,t-4,2.22,2.33,.6,trim);
                for(const v of [-1,1])rect(m,f,u+v*.46,t-3.64,.6,1.6,.63,pc?navy:white);
              }
            }
          }
        }
      }
      if(forecourts[id]&&b.n&&b.base<2){
        const name=id===245858?['香港培正中學','PUI CHING MIDDLE SCHOOL']:id===201557?['香港培正小學','PUI CHING PRIMARY SCHOOL']:
          hq?['房屋委員會總部','HOUSING AUTHORITY HEADQUARTERS']:[b.n.trim(),b.en];
        entry(face,Math.min(t-4.8,floor(face)),name,trim,hq?22:15);
        if(hq&&!far)label(s,face,0,t-5,.67,24,3.98,...name,trim);
      }
      if(id===245858)puiGate();
    }
    function shopping(b,fs){
      const modern=b.id===72283,oi=b.id===73361,c=modern?'#176775':oi?'#ab4b33':'#196954';
      const t=b.top,face=modern?fs[2]:oi?fs[0]:front(fs,805,-1927);
      for(const f of fs){
        const w=f.w,base=sill(b,f),h=t-base;
        rect(m,f,0,base,w,h,0,modern?'#adc4bf':'#ddcca9');
        if(w<1.8)continue;
        const y=Math.min(t-3.6,Math.max(base+.12,floor(f))),low=y+3.22;
        const n=Math.ceil(w/(modern?4:5.5));
        if(modern){
          rect(m,f,0,base,w-.11,h-.5,.052,'#396578',glass(n*3,4,b.id));
          for(const a of [.28,.55,.82])rect(m,f,0,base+h*a,w,.33,.09,'#a8c2c2');
          for(let i=0;i<=n;i++){
            const u=(i/n-.5)*(w-.32);
            if(!far)block(m,f,u,base,.28,h-.45,.11,.32,'#c9d9cf','#667e81');
            else rect(m,f,u,base,.24,h,.13,white);
          }
        }else{
          rect(m,f,0,base,w-.23,low-base,.052,'#334746',glass(n*3,1,b.id));
          if(oi)for(let a=low+1.32;a<t-1.8;a+=3.27){
            rect(m,f,0,a,w,1.49,.05,'#526664',glass(n*2,1,b.id));
            if(!far)block(m,f,0,a-.22,w,.32,.12,.36,white,'#ae8057');
          }
        }
        rect(m,f,0,t-.55,w,.55,.16,modern?gold:c);
        if(far||w<4)continue;
        block(m,f,0,low-.15,w,.27,.18,.51,c,ink);
        glow(f,0,low-.23,w-.25,.074,.36,warm);
        const main=f===face||(oi&&f===fs[1])||(modern&&f===fs[7]);
        if(main){
          const title=modern?['何文田廣場','HOMANTIN PLAZA']:oi?['愛民廣場','OI MAN PLAZA']:b.id===62140?['愛民街市','OI MAN MARKET']:['愛民熟食亭','COOKED FOOD'];
          const width=Math.min(w*.83,modern?21:oi?16:10);
          if(oi||modern)entry(f,y,null,c,width*.73);
          if(modern||oi){
            const centre=Math.min(t-2,y+7.65);
            block(m,f,0,centre-1.65,width+.56,3.36,.2,.53,c,white);
            label(s,f,0,centre,.76,width,3.08,...title,c);
            glow(f,0,centre-1.65,width,.09,.75,gold);
          }else{
            rect(m,f,0,t-1.24,w,1.19,.74,'#c95c6e');
            label(s,f,0,t-.73,.78,width,1.27,...title,c);
          }
        }
        if(oi||(!modern&&f.w>10)){
          for(let i=0;i<n;i++){
            const u=((i+.5)/n-.5)*w;
            if(main&&Math.abs(u)<(oi?9:4))continue;
            const a=oi?stores[(b.id+i)%4]:[['鮮果','FRUIT',red],['菜檔','GREENS',jade],['鮮魚','FISH',navy]][i%3];
            shop(m,lamps(),s,f,u,y,w/n-.25,...a);
          }
        }
      }
    }
    function station(b,fs){
      const t=b.top;
      const entries=new Map(gates.filter(g=>g[0]===b.id).map(([,x,z,ref])=>[front(fs,x,z),ref]));
      for(const f of fs){
        const base=sill(b,f),w=f.w,ref=entries.get(f);
        rect(m,f,0,base,w,t-base,0,'#b9c6c2');
        if(w<1)continue;
        rect(m,f,0,base,w-.3,t-base-.88,.041,'#496877',glass(Math.ceil(w/1.5),Math.ceil((t-base)/3.6),b.id));
        rect(m,f,0,t-1,w,.68,.1,red);
        if(far)continue;
        for(let u=-w/2+.36;u<w/2;u+=1.5)block(m,f,u,base,.11,t-base,.06,.16,white);
        for(let y=base+4;y<t-.88;y+=4)rect(m,f,0,y,w,.22,.11,'#a9b8b5');
        if(!ref)continue;
        // A1 shares its western jamb with the station ventilation shaft.
        const offset=ref==='A1'?2.98:0;
        const y=Math.min(t-4.72,floor(f,offset)),span=Math.min(w-.34-offset*2,10.8),h=Math.min(1.49,span*.22);
        rect(m,f,offset,y-.65,span,4.98,.25,'#172d34');
        for(let i=0;i<5;i++)rect(m,f,offset,y+i*.15,span*.92-i*.17,.09,.28,'#a9a793');
        for(const side of [-1,0,1])rect(m,f,offset+side*span*.38,y,.112,1.5,.31,white);
        block(m,f,offset,y+4.44,span+.26,.26,.25,.56,red);
        glow(f,offset,y+2.88,span-.15,.11,.29,warm);
        if(s){
          const p=(a,v)=>f.at(offset+a*span/2,y+3.68+v*h/2,.35);
          s.quad(HKRailMarks.header('何文田','Ho Man Tin',ref,span,h),[p(-1,-1),p(1,-1),p(1,1),p(-1,1)]);
        }
      }
    }
    function residential(b,fs,k){
      const id=b.id,t=b.top,old=k==='shop',oi=k==='oi',publicBlock=oi||k==='estate'||k==='chun';
      const [wall,pane,edge]=palettes[k]||[['#d8bc98','#556564','#f0d5b6'],['#a5bbb4','#445964','#e9e2c8'],['#c4ad9d','#445463','#dfcba4']][id%3];
      const face=front(fs,...(forecourts[id]||[])),nameFace=fs.find(f=>f.w>4&&f.w<8)||face;
      // Onmantin and In One sit on distinct podium solids.
      const podiumTop=k==='towers'?(id<=277476?42:38):null;
      const y=Math.min(t-1,b.basePD+(old?4.25:publicBlock?3.66:2.4));
      for(const f of fs){
        const w=f.w,base=podiumTop??sill(b,f),h=t-y;
        // Narrow returns and distant faces keep the measured contour. Let
        // the room mask carry the floor rhythm instead of baking every sill.
        if(far||w<3.3){
          const count=Math.max(1,Math.round(h/(publicBlock?2.87:3.37)));
          rect(m,f,0,base,w,t-base,0,wall);
          if(w>1.18&&h>1.1){
            rect(m,f,0,y,w*.87,h-.52,.044,pane,glass(Math.max(1,Math.round(w/2.6)),count,id));
            if(w>6){
              rect(m,f,0,t-.64,w,.62,.08,edge);
              const spacing=Math.max(2,Math.ceil(count/6));
              for(let i=1;i<count;i+=spacing)rect(m,f,0,y+h*i/count,w,.67,.06,wall);
            }
          }
          continue;
        }
        rect(m,f,0,base,w,y-base,0,ink);
        if(old&&w>4){
          if(b.base<2&&w>=8)oldBlock(m,f,y,t,id,[wall,pane,edge],false);
          else bands(m,f,y,t,id,[wall,pane,edge],w>12,false,3.13);
          if(b.base<2&&(f===face||(id===224061&&[8,10].includes(fs.indexOf(f))))){
            const n=Math.min(5,Math.ceil(w/6.8));
            for(let i=0;i<n;i++)shop(m,lamps(),s,f,((i+.5)/n-.5)*w,Math.min(y-3.69,floor(f)),w/n-.24,...stores[(id+i)%4]);
          }else rect(m,f,0,base,w-.27,y-base,.05,pane,glass(Math.ceil(w/2.25),1,id));
          continue;
        }
        rect(m,f,0,y,w,h,0,wall);
        if(w<1.06||h<1.2)continue;
        const end=publicBlock&&w<5.1;
        if(end){
          rect(m,f,0,y,w*.63,h,.025,edge);
          if(!far&&w>2)rect(m,f,0,y+.2,w*.29,h-.55,.05,pane,glass(1,Math.ceil(h/3),id));
        }else{
          const cols=Math.max(1,Math.round(w/(publicBlock?2.75:2.42))),rows=Math.max(1,Math.round(h/(publicBlock?2.87:3.37)));
          rect(m,f,0,y,w-.34,h-.35,.043,pane,glass(cols,rows,id));
          const stride=w>7?1:w>5?2:4;
          for(let i=0;i<rows;i+=stride){
            const a=y+i*h/rows;
            rect(m,f,0,a,w,oi?.94:publicBlock?.78:.46,.061,publicBlock&&i%6===0?edge:wall);
            if(w>9&&(i<6||i%3===0)){
              const v=publicBlock?.83:.34;
              ledge(m,f,0,a+v,w,.23,white);
              if(oi||!publicBlock)rect(m,f,0,a+v,w,.099,.225,edge);
            }
          }
          const n=cols;
          for(let i=0;i<=n;i++){
            const u=(i/n-.5)*(w-.38),major=i===0||i===n||i%(publicBlock?3:4)===0;
            if(major&&w>8)block(m,f,u,y,.36,h,.07,.21,publicBlock?wall:edge,wall);
            else rect(m,f,u,y,major?.33:.13,h,.09,major?edge:wall);
          }
          if(oi&&w>12)for(let i=0;i<3;i++){
            const u=(i-1)*w*.3;
            rect(m,f,u,y,w*.088,h,.092,edge);
            rect(m,f,u,y+.34,w*.05,h-.68,.104,'#3d5653',glass(1,rows,id));
          }
        }
        rect(m,f,0,t-.59,w,.59,.145,edge);
        if(w>4){
          const n=Math.ceil(w/4.1);
          for(let i=0;i<n;i++)rect(m,f,((i+.5)/n-.5)*w,base,.41,y-base,.045,wall);
          if(publicBlock&&b.n&&f===nameFace)label(s,f,0,t-5,.32,Math.min(w-.28,7.2),1.65,b.n,'',k==='chun'?'#865a45':jade);
        }
      }
    }
    function service(b,fs,villa){
      const t=b.top;
      for(const f of fs){
        const w=f.w,y=villa?Math.min(b.basePD-1,sill(b,f),floor(f)-.95):sill(b,f);
        rect(m,f,0,y,w,t-y,0,villa?'#c3b39c':'#899897');
        if(w<1.38)continue;
        if(villa){
          for(let a=t-3.1;a>Math.max(y,62);a-=3.15){
            rect(m,f,0,a,w-.5,2.28,.05,'#3a5762',glass(Math.ceil(w/1.66),1,b.id));
            if(!far)ledge(m,f,0,a,w,.32,white);
          }
          rect(m,f,0,t-.46,w,.44,.08,'#7f6750');
        }else{
          rect(m,f,0,y+.4,w-.53,t-y-.93,.04,'#34444b');
          if(!far)for(let a=t-.73;a>y+.5;a-=.38)rect(m,f,0,a,w-.41,.16,.077,'#97a3a0');
          rect(m,f,0,t-.46,w,.45,.07,'#b8c8c7');
        }
      }
    }
    function podium(b,fs){
      const old=b.id===231739||b.id===265641,t=b.top;
      for(const f of fs){
        const w=f.w,y=sill(b,f);
        rect(m,f,0,y,w,t-y,0,old?'#c7b798':'#b8ada0');
        if(w<1.8)continue;
        for(let a=t-3.6;a>y-1;a-=far?7.3:3.65){
          rect(m,f,0,a,w-.36,2.38,.055,old?'#495956':'#53646a');
          if(!far&&w>4)for(let j=1;j<5;j+=2)rect(m,f,0,a+j*.44,w,.086,.084,'#9aa598');
        }
        if(!far&&w>6)for(let i=0;i<Math.ceil(w/5);i++)rect(m,f,i*5-w*.5+.32,y,.53,t-y,.11,white);
        rect(m,f,0,t-.85,w,.84,.13,old?'#729478':'#786553');
      }
    }
    // Curved leisure pool and children's pool on the northern terrace.
    function basin(x,z,w,h,y){
      const n=32;
      function pt(i,size){
        const a=i*2*Math.PI/n,r=size*(1+.13*Math.sin(3*a));
        return [x+Math.cos(a)*w*r,y,z+Math.sin(a)*h*r];
      }
      for(let i=0;i<n;i++){
        m.tri([x,y,z],pt(i,1),pt(i+1,1),'#38b7bf');
        m.quad(pt(i,1),pt(i+1,1),pt(i+1,1.11),pt(i,1.11),white);
        if(!far)m.quad(pt(i,.82),pt(i+1,.82),pt(i+1,.84),pt(i,.84),'#9adedb');
      }
    }
    function sports(b,fs){
      const id=b.id,t=b.top,vent=id===288874,pool=id===230758;
      for(const f of fs){
        const w=f.w,base=id===84345?Math.min(60.4,b.basePD):sill(b,f);
        rect(m,f,0,base,w,t-base,0,'#dedecb');
        if(w<2.2)continue;
        // Fat Kwong Street has a much taller hall over a tiled street level.
        if(id===337535&&t-base>15){
          for(let a=base+8;a<t-10;a+=5.35){
            rect(m,f,0,a,w-.21,2.25,.06,'#476e7c',glass(Math.ceil(w/2),1,id));
            rect(m,f,0,a+2.27,w,.34,.09,'#83a6a2');
            if(!far)ledge(m,f,0,a+2.61,w,.36,white);
          }
          if(!far)for(let i=0;i<Math.ceil(w/5);i++)block(m,f,(i+.5)*w/Math.ceil(w/5)-w/2,base,.33,t-base-8,.09,.29,white);
        }
        const y=Math.max(base,t-8);
        rect(m,f,0,y,w-.45,t-y-.6,.045,vent?'#5a6664':'#347786',vent?undefined:glass(Math.ceil(w/2),2,b.id));
        if(!far){
          for(let u=-w/2+.55;u<w/2;u+=vent?.73:2.85)block(m,f,u,y,.21,t-y,.05,.29,vent?'#9ca696':white);
          if(!vent)block(m,f,0,t-.81,w,.48,.07,.55,'#278385',ink);
        }
      }
      if(!vent&&!pool){
        const f=id===84345?fs[23]:front(fs,...forecourts[id]);
        if(id===337535&&!far){
          const y=floor(f);
          for(const sign of [-1,1]){
            // Fluted entrance columns, recessed steps and an inset tile band.
            const p=(i,h)=>f.at(sign*8.52+.45*Math.cos(i*Math.PI/6),y+h,.76+.45*Math.sin(i*Math.PI/6));
            for(let i=0;i<12;i++)m.quad(p(i,-1),p(i+1,-1),p(i+1,6.4),p(i,6.4),white);
          }
          block(m,f,0,y+5.32,18.7,.38,.22,1.07,'#a3bab1',white);
          glow(f,0,y+5.15,16.9,.12,.77,warm);
          for(let i=0;i<4;i++)block(m,f,0,y-.42+i*.104,16-i*.28,.12,.49,1.05-i*.094,'#887f72',white);
        }
        entry(f,floor(f),id===84345?['何文田體育館及游泳池','HO MAN TIN SPORTS CENTRE & POOL']:['佛光街體育館','FAT KWONG STREET SPORTS CENTRE'],jade,16);
      }
      if(pool){
        const y=Math.max(t, ...[1144,1160,1178].flatMap(x=>[-1816,-1804,-1792].map(z=>height(x,z))))+.1;
        const f=plane(1161,-1791,0,1,35);
        block(m,f,0,t-.32,35,y-t+.32,-25,25,'#d3be97','#c9bda7');
        basin(1153,-1805,7.36,8.8,y+.051);basin(1169,-1802,5.9,6.9,y+.051);
        if(!far){
          for(const sign of [-1,1]){
            const side=plane(1161+sign*17.37,-1803.5,sign,0,25);
            block(m,side,0,y,25,1.1,0,.13,'#719b9d');
            block(m,side,0,y+1.1,25,.12,0,.19,white);
            for(let i=-11;i<=11;i+=2)rect(m,side,i,y,.095,1.17,.15,white);
          }
          for(let i=0;i<3;i++){
            const u=3.5+i*4;
            block(m,f,u,y,2.7,.32,-23,1.03,white);
            block(m,f,u,y+.3,.12,2.24,-22.5,.12,white);
            block(m,f,u,y+2.53,3.32,.2,-23.61,2.58,i===1?'#e59550':'#3d97a3');
          }
        }
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      m??=shell('何文田 · 山崗校園及屋邨',group,'rooms');
      const fs=faces(b.p),k=types.get(b.id);
      if(k==='library')library(b,fs);
      else if(k==='station')station(b,fs);
      else if(k==='sports')sports(b,fs);
      else if(k==='plaza')shopping(b,fs);
      else if(k==='base')podium(b,fs);
      else if(k==='villa'||k==='shaft')service(b,fs,k==='villa');
      else if(['office','pui','school','hospital'].includes(k))civic(b,fs,k);
      else residential(b,fs,k);
      for(const hole of b.holes||[])for(const f of faces(hole))
        bands(m,f,b.basePD,b.top,b.id,['#d9c9ae','#566766','#e1d8bf'],false,far);
      roof(m,b,b.top,k==='base'?'#809783':'#adae9e');
      const courts=b.id===84345?[0,1,2]:b.id===288874?[3,4]:b.id===15994?[5,6]:b.id===142985?[7,8]:null;
      if(courts)for(const i of courts)pitch(m,height,far,white,red,...pitches[i]);
      return true;
    }
    return {draw,finish(){m?.finish();l?.finish('night');}};
  }
  return {batch,owns,replaces,exit,clearTree};
})();
