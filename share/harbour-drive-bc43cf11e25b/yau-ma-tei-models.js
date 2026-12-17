// Yau Ma Tei, public elevations. Dimensions in metres, vertical datum mPD.
// Same survey IDs for the near and distant shells; all dressing is tile-local.
window.HKYauModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {block,shop,bands,oldBlock,blade,glass,plane,lancet}=HKJordanModels.geometry;
  const cream='#f4e5c8',stone='#d4be99',green='#22594e',teal='#498479',wine='#912933',
    gold='#dfa34c',dark='#263638',warm='#ffd68c',tile='#4c635f',glassBlue='#476574';
  // bay index, name and paint for shop houses on both sides of Waterloo Road
  const waterfront=new Map([
    [196173,1],[196175,0],[195157,0],[196171,1],[70721,2],[195150,0],
    [238316,0],[256513,1],[195147,0],[196424,1],[195641,1],[238318,5],
    [196186,7],[196423,2],[238312,0],[196169,3],[238112,2],[238111,6],[238311,7]
  ]);
  const opposite={69521:0,69522:0,69456:0,70522:0,70575:1,70055:0,70527:0};
  const streetFaces={
    70613:[0,1],250191:[0],250197:[0],90961:[0,1],250196:[0,1],
    228891:[0,5],71713:[0,20,21],250425:[0,1],250426:[1],250427:[5],250432:[2],
    228286:[0,1],253197:[0,5],71013:[5],70671:[5],227677:[0,1,15,16],
    226948:[1],224489:[0],70791:[1,6],92464:[1],229928:[2,3],71401:[2],289239:[2,3],
    228488:[3],92300:[6],225373:[0,2],251995:[],238267:[],227164:[4],72224:[5]
  };
  // OSM subway_entrance nodes, including the independent boxes on Pitt Street.
  const mtr={249386:['A1',7],88660:['A2',1],289241:['B1',1],268776:['B2',0],90652:['C',3],69938:['D',1]};
  const campus={
    90776:[1,'九龍華仁書院','WAH YAN COLLEGE KOWLOON','#aa5f43'],
    70413:[0],157160:[2],70525:[2,'真光女書院',"TRUE LIGHT GIRLS’ COLLEGE",'#54859c'],
    71345:[11],244040:[0],90045:[3,'信義中學','ELCHK LUTHERAN SECONDARY SCHOOL','#527989'],
    241018:[0,'循道中學','METHODIST COLLEGE','#486086'],241019:[0],
    91108:[13,'油蔴地天主教小學','YAUMATI CATHOLIC PRIMARY SCHOOL','#217474'],91452:[0],
    239017:[8,'油蔴地天主教小學（海泓道）','YAUMATI CATHOLIC PRIMARY SCHOOL • HOI WANG ROAD','#346d91'],
    238827:[12,'保良局陳守仁小學','PLK CAMÕES TAN SIU LIN PRIMARY SCHOOL','#a26045'],252994:[0],
    91111:[8,'東莞同鄉會方樹泉學校','TUNG KOON DISTRICT SOCIETY FONG SHU CHUEN SCHOOL','#357666'],90165:[0],
    90011:[9,'灣仔堂基道小學','CCC WANCHAI CHURCH KEI TO PRIMARY SCHOOL','#476688'],
    70270:[4,'油蔴地街坊會學校','YAUMATI KAIFONG ASSOCIATION SCHOOL','#9c5e46'],
    69402:[0,'東華三院羅裕積小學','TWGHS LO YU CHIK PRIMARY SCHOOL','#854b43']
  };
  const publicFaces={
    305834:[13,'廣華醫院','KWONG WAH HOSPITAL','#187584'],213767:[2,'徐展堂門診大樓','TSUI TSIN TONG OUTPATIENT BUILDING','#3a7881'],
    71458:[3,'梁顯利油蔴地社區中心','HENRY G LEONG YAU MA TEI COMMUNITY CENTRE','#9c6247'],
    70856:[3],317695:[0,'油蔴地公共圖書館','YAU MA TEI PUBLIC LIBRARY','#345972'],
    306475:[23,'油麻地賽馬會分科診療所','YAU MA TEI JOCKEY CLUB POLYCLINIC','#367e74'],
    302268:[0,'青年會九龍會所','CHINESE YMCA OF HONG KONG','#34516c'],
    289240:[0,'城景國際','THE CITYVIEW','#816340'],115994:[6,'油麻地警署','YAU MA TEI POLICE STATION','#365471'],63573:[0],
    337539:[0,'楊震社會服務處','YANG MEMORIAL METHODIST SOCIAL SERVICE','#384d61']
  };
  const ids=new Set([244405,326721,268147,70394,16048,292339,69580,154212,337538,70956,
    69461,69460,70728,71590,70782,71659,70786,83783,238110,238313,227506,
    ...waterfront.keys(),...[opposite,streetFaces,mtr,campus,publicFaces].flatMap(group=>Object.keys(group).map(Number))]);
  const replaces=b=>ids.has(b.id)&&!b.foundation&&b.h>1&&!HKModels.isReplacedBuilding(b);
  function arch(m,f,u,y,r,h,d,c,rise=r){
    rect(m,f,u,y,r*2,h,d,c);
    const p=i=>f.at(u+r*Math.cos(i*Math.PI/12),y+h+rise*Math.sin(i*Math.PI/12),d);
    for(let i=0;i<12;i++)m.tri(f.at(u,y+h,d),p(i),p(i+1),c);
  }
  function gable(m,f,w,len,y,rise,c,slate){
    const a=w/2;
    for(const dir of [-1,1]){
      m.quad(f.at(dir*a,y,0),f.at(0,y+rise,0),f.at(0,y+rise,-len),f.at(dir*a,y,-len),slate);
      const z=dir<0?0:-len;
      m.tri(f.at(-a,y,z),f.at(a,y,z),f.at(0,y+rise,z),c);
    }
    block(m,f,0,y+rise-.06,.27,.19,-len,len,slate);
  }
  // Original graphics for the vertical programme boards. One shared atlas
  // holds the opera mask and film reels.
  const artCache=new Map();
  let artAtlas;
  function poster(s,f,u,y,d,w,h,k){
    if(!artCache.has(k)){
      artAtlas??=HKDetails.atlas(.75);
      artCache.set(k,artAtlas.add((c,W,H)=>{
        c.save();c.translate(0,H);c.rotate(-Math.PI/2);c.scale(H/128,W/512);
        c.fillStyle=[wine,'#214953','#bb582d','#29455d','#3d6259'][k];c.fillRect(0,0,128,512);
        c.fillStyle='#ffdf92';
        c.beginPath();c.arc(64,179,54,0,Math.PI*2);c.fill();
        if(k<2){
          c.fillStyle='#fbf0ce';c.beginPath();c.ellipse(64,188,41,62,0,0,Math.PI*2);c.fill();
          for(const dir of [-1,1]){
            c.fillStyle='#292332';c.beginPath();c.moveTo(64+dir*6,193);c.lineTo(64+dir*44,161);c.lineTo(64+dir*31,200);c.fill();
            c.fillStyle='#a93d35';c.beginPath();c.arc(64+dir*22,206,7,0,Math.PI*2);c.fill();
          }
          c.fillRect(51,224,26,6);
          for(let i=-3;i<=3;i++){
            c.beginPath();c.arc(64+i*16,105+Math.abs(i)*11,10,0,7);c.fillStyle=i%2?'#ffc966':'#d56e45';c.fill();
          }
        }else{
          for(let i=0;i<6;i++){
            c.beginPath();c.arc(64+Math.cos(i*1.047)*33,179+Math.sin(i*1.047)*33,12,0,7);c.fillStyle=dark;c.fill();
          }
        }
        c.strokeStyle='#f4cc83';c.lineWidth=3;c.strokeRect(7,7,114,498);
        c.textAlign='center';c.fillStyle='#fff0c6';c.font='bold 47px serif';
        [...['粵韻','梨園','光影','映畫','經典'][k]].forEach((ch,i)=>c.fillText(ch,64,328+56*i));
        c.fillRect(26,424,76,4);c.fillRect(37,435,54,3);c.restore();
      }));
    }
    s.quad(artCache.get(k),[f.at(u-w/2,y+h,d),f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d)]);
  }
  function theatre(m,l,s,b,ff,height,far){
    const f=ff[1],w=f.w,y=height(-87,-1838),e=y+7.43;
    gable(m,f,w,ff[0].w,e,b.top-e,cream,tile);
    for(const [i,p] of ff.entries()){
      rect(m,p,0,y-.53,p.w,7.97,0,cream);
      block(m,p,0,e-.33,p.w,.32,0,.3,stone);
      if(i!==1&&!far){
        const n=i===3?4:9;
        for(let a=0;a<n;a++){
          const x=p.w*((a+.5)/n-.5);
          block(m,p,x,y-.25,.38,7.56,0,.2,stone);
          rect(m,p,x+1,y+4.3,1.06,1.74,.04,dark);
          for(let k=0;k<5;k++)rect(m,p,x+1,y+4.33+k*.36,1,.08,.09,teal);
        }
      }
    }
    // Stepped wings, raised pediment and arched fanlight on Waterloo Road.
    for(const a of [-1,1]){
      block(m,f,a*5.83,e-.34,5.89,1.35,0,.33,cream);
      block(m,f,a*5.83,e+.85,6.13,.21,0,.49,stone);
      block(m,f,a*4.52,e+.93,3.06,1.05,0,.29,cream);
      block(m,f,a*4.52,e+1.94,3.28,.20,0,.42,stone);
    }
    arch(m,f,0,e-.6,3.76,2.1,.42,stone,2.65);
    arch(m,f,0,e-.6,3.60,2.04,.46,cream,2.51);
    arch(m,f,0,e+.22,2.03,1.03,.49,'#b69c77',1.82);
    arch(m,f,0,e+.29,1.86,.95,.51,'#31464a',1.66);
    if(far)return;
    for(let i=-3;i<=3;i++)rect(m,f,i*.46,e+.26,.081,.93+Math.sqrt(1-(i/4)**2)*1.67,.58,cream);
    for(const a of [e+.89,e+1.41])rect(m,f,0,a,3.79,.08,.59,cream);
    for(const a of [-1,1]){
      for(const u of [3.76,5.98,8.28]){
        const h=u<4?9.59:8.38;
        block(m,f,a*u,y-.43,.72,h,.09,.57,'#e5cfac',stone);
        block(m,f,a*u,y-.35,.97,1.19,.14,.65,'#a18263');
        for(let k=0;k<3;k++)block(m,f,a*u,y+h-.57-k*.16,1.12-k*.14,.129,.23,.62,cream,stone);
        rect(l,f,a*u,y+1,.10,h-2.4,.676,'#c28746');
        for(const t of [-.17,.17])rect(m,f,a*u+t,y+1,.057,h-2.58,.7,'#b49a76');
      }
      for(const u of [4.89,7.17]){
        block(m,f,a*u,y+.68,1.47,3.02,.11,.16,dark);
        poster(s,f,a*u,y+.78,.29,1.29,2.81,a>0?0:1);
        rect(l,f,a*u,y+3.56,1.39,.06,.31,warm);
        arch(m,f,a*u,y+5.89,.52,.84,.17,green,.5);
        for(let k=0;k<4;k++)rect(m,f,a*u,y+6+k*.19,1.01,.04,.21,stone);
      }
    }
    rect(m,f,0,y-.21,7.24,4.76,.16,'#261f1d');
    for(let k=-2;k<=2;k++){
      const u=k*1.31;
      rect(m,f,u,y+.03,1.27,3.58,.2,'#6b332a');
      rect(m,f,u,y+.42,1.09,2.61,.23,'#314042');
      rect(m,f,u,y+3.06,1.11,.4,.24,cream);
      rect(l,f,u,y+3.08,1.04,.37,.26,warm);
      rect(m,f,u-.42,y+1,.05,.81,.27,gold);
    }
    for(let i=0;i<3;i++)block(m,f,0,y-.29+i*.13,7.29,.13,0,.99-i*.28,stone);
    block(m,f,0,y+3.75,13,.55,.05,1.77,'#9c795a',cream);
    for(let k=-15;k<=15;k++)rect(l,f,.4*k,y+3.92,.105,.105,1.84,warm);
    for(const d of [4.41,7.07])block(m,f,0,y+d,16.3,.15,.55,.28,stone);
    block(m,f,0,y+4.56,15.59,2.46,.35,.48,'#e7cf9c');
    label(s,f,0,y+5.8,.86,15.23,2.33,'油 麻 地 戲 院','YAU MA TEI THEATRE','#f0dcb0','#71332b');
    rect(l,f,0,y+4.6,15.4,.062,.89,warm);
  }

  // A shallow shopfront, folding awning and stacked timber fruit trays.
  const firms=['桂 鴻 果 欄','王 將 果 欄','聯 盛 果 欄','明 豐 果 欄','鮮 果 批 發','南 北 鮮 果','環 球 生 果','時 令 水 果'];
  const dyes=[green,wine,'#215679','#aa5534'];
  function stall(m,l,s,f,u,w,y,i,deep){
    const dye=dyes[i%4],a=w/2-.08;
    rect(m,f,u,y-.26,2*a,3.56,.04,dark);
    for(const dir of [-1,1]){
      block(m,f,u+dir*(a-.12),y-.25,.24,3.83,.06,.14,'#988774');
      for(let j=0;j<3;j++){
        const v=u+dir*a*.61,t=y+.48+j*.48;
        rect(m,f,v,t,a*.6,.43,.1,j===1?stone:'#a07449');
        rect(m,f,v,t+.1,a*.32,.16,.11,cream);
        rect(m,f,v,t+.153,a*.21,.041,.12,dye);
      }
    }
    // Hanging scale, shop interior and stacks at the back of the passage.
    rect(m,f,u,y+.06,a*.54,2.07,.063,'#584940');
    rect(m,f,u,y+1.69,a*.54,.11,.075,stone);
    rect(m,f,u,y+1.81,a*.48,.22,.077,'#96866b');
    for(let k=0;k<3;k++)rect(m,f,u,y+.1+k*.42,a*.39,.39,.081,k%2?'#785a39':'#956e4e');
    block(m,f,u,y+2.83,w-.08,.97,.11,.19,dye,stone);
    label(s,f,u,y+3.33,.32,w-.22,.87,firms[i%firms.length],'',dye,cream);
    rect(l,f,u,y+2.62,1.39,.076,.21,warm);
    if(!deep)return;
    const n=2*Math.floor(w/.96)+1;
    for(let j=0;j<n;j++){
      const x=u-a+j*2*a/n,next=x+2*a/n,col=j%2?'#eadbb6':dye;
      m.quad(f.at(x,y+2.85,.22),f.at(next,y+2.85,.22),f.at(next,y+2.48,1.23),f.at(x,y+2.48,1.23),col);
      rect(m,f,(x+next)/2,y+2.32,2*a/n,.17,1.23,col);
    }
    const bins=Math.max(1,Math.min(4,Math.floor((w-1.25)/1.14))),span=Math.min(1.22,(w-.94)/bins);
    for(let k=0;k<bins;k++){
      const x=u+Math.sign(k+.51-bins/2)*(a-.19-(Math.min(k,bins-1-k)+.5)*span),t=y+.67+(k%2)*.23;
      block(m,f,x,y-.25,span-.024,t-y+.22,.18,.68,'#b78c5a','#825938');
      for(let j=0;j<3;j++)rect(m,f,x,y+.06+j*.21,span-.04,.037,.88,'#614935');
      rect(m,f,x,t-.25,.36,.15,.89,cream);
      for(let j=0;j<4;j++){
        const v=x+(j-1.5)*span*.224,c=['#f0a62c','#bb3931','#a6b452','#e9ce4e'][(i+k)%4];
        const pts=[[-.115,0],[-.129,.12],[0,.22],[.129,.12],[.115,0]].map(([a,b])=>f.at(v+a,t+b,.76));
        for(let r=0;r<4;r++)m.tri(pts[r],pts[r+1],f.at(v,t+.09,.905),c);
      }
    }
  }
  function fruit(m,l,s,f,y,h,i,far){
    const w=f.w,t=y+h,c=[stone,'#c6b086','#9c8071','#d7cab2'][i%4];
    rect(m,f,0,y-.64,w,h+.64,0,c);
    rect(m,f,0,y-.19,w-.13,3.43,.02,dark);
    const peak=Math.min(.99,w*.16);
    m.tri(f.at(-w*.5,t,0),f.at(w*.5,t,0),f.at(0,t+peak,0),c);
    for(const a of [-1,1]){
      const u=a*w/2;
      m.quad(f.at(u,t,.11),f.at(u,t+.19,.11),f.at(0,t+peak+.19,.11),f.at(0,t+peak,.11),tile);
    }
    if(far)return;
    stall(m,l,s,f,0,w,y,i,true);
    block(m,f,0,t-.88,w,.14,.02,.29,cream);
    if(w>3.3)label(s,f,0,t-.21,.13,Math.min(4.1,w*.75),.83,firms[i%8],'',c,'#533f30');
    const n=Math.max(1,Math.floor(w/2.27));
    for(let j=0;j<n;j++){
      const x=(j+.5-n/2)*w/n,shutter=i%3?'#43655d':'#7b5543',a=Math.min(1.68,.78*w/n);
      rect(m,f,x,y+4.07,a,h-5.18,.07,dark);
      for(let k=0;k<2;k++)rect(m,f,x+(k-.5)*a*.51,y+4.09,a*.46,h-5.24,.09,shutter);
      for(let k=1;k<7;k++)rect(m,f,x,y+4.08+(h-5.18)*k/7,a,.048,.12,'#243936');
      block(m,f,x,y+3.94,a+.21,.14,0,.31,stone);
    }
    for(const a of [-1,1])block(m,f,a*(w/2-.11),y+3.75,.18,h-3.52,0,.22,cream);
  }

  // Historic police station: the two arcades meet at a rounded corner bay.
  function station(m,l,s,f,j,y,h,far){
    const w=f.w,c='#f0ead8',bay=j===14;
    rect(m,f,0,y-.62,w,h+.62,0,c);
    rect(m,f,0,y-.36,w,1.26,.02,'#aca28a');
    if(w<1.6)return;
    const rows=3,step=h/rows,n=Math.max(1,Math.round(w/3.55)),span=w/n;
    for(let row=0;row<rows;row++){
      const t=y+row*step;
      if(!far)block(m,f,0,t+step-.21,w,.21,0,.29,'#dad1bb',cream);
      if(bay)continue;
      if(far){rect(m,f,0,t+.64,w*.94,2,.04,'#61736c',glass(n,1,row));continue;}
      for(let a=0;a<n;a++){
        const u=(a+.5-n*.5)*span;
        if(!row&&(j===1||j===12||j===7)){
          arch(m,f,u,y-.16,span*.445,2.27,.047,'#c2b697',1.39);
          arch(m,f,u,y-.14,span*.403,2.21,.06,'#626659',1.27);
          rect(m,f,u,y+.09,span*.46,2.2,.09,'#263c3b');
          for(const d of [-1,1])rect(m,f,u+d*span*.162,y+.93,.13,1.03,.13,teal);
          rect(l,f,u,y+2.71,.29,.14,.11,warm);
          continue;
        }
        const v=Math.min(1.54,span*.54);
        rect(m,f,u,t+.64,v,2.28,.073,'#2d4748',glass(1,1,a+row));
        for(const d of [-1,1])rect(m,f,u+d*v*.66,t+.63,v*.28,2.29,.09,green);
        rect(m,f,u,t+.66,.078,2.23,.106,c);
        rect(m,f,u,t+1.79,v,.081,.108,c);
        rect(m,f,u,t+.53,v+.28,.13,.17,stone);
      }
    }
    if(!bay)return;
    const rad=3.7;
    for(let i=0;i<10;i++){
      const p=(k,t,d)=>f.at((rad+d)*Math.sin((k-5)*.152),t,(rad+d)*Math.cos((k-5)*.152)-2.63);
      for(const [off,a,b,col] of [[0,y-.33,y+h,c],[.12,y+h,y+h+.33,stone],[.11,y+step-.1,y+step+.22,cream],[.12,y+2*step,y+2*step+.2,stone]]){
        m.quad(p(i,a,off),p(i+1,a,off),p(i+1,b,off),p(i,b,off),col);
        m.tri(p(i,b,off),p(i+1,b,off),f.at(0,b,-.44),col);
      }
    }
    if(far)return;
    for(let row=0;row<3;row++){
      const t=y+row*step;
      for(let k=-1;k<=1;k++){
        const a=k*.466;
        const sub={at:(x,t,d)=>f.at((rad+d)*Math.sin(a)+x*Math.cos(a),t,(rad+d)*Math.cos(a)-2.63-x*Math.sin(a))};
        arch(m,sub,0,t+(row?.56:-.28),.69,row?1.78:2.66,.07,dark);
        rect(m,sub,0,t+(row?.56:0),.066,2.29,.09,stone);
        if(row){
          rect(m,sub,0,t+1.74,1.35,.047,.1,cream);
          rect(m,sub,0,t+2.34,1.35,.062,.1,cream);
          block(m,sub,0,t+.41,1.53,.16,.05,.08,stone);
          rect(l,sub,0,t+2.41,.64,.062,.11,warm);
        }
      }
    }
    for(const a of [-1,1]){
      block(m,f,a*1.84,y-.11,.22,2.83,.48,.34,cream);
      block(m,f,a*1.84,y-.19,.43,.53,.43,.43,stone);
    }
    block(m,f,0,y+2.63,4.77,1.06,1.14,.44,'#f4edd5',stone);
    label(s,f,0,y+3.15,1.61,4.67,1.01,'油 蔴 地 警 署','YAU MA TEI POLICE STATION',cream,'#233e56');
    label(s,f,0,y+2.32,1.23,1.56,.51,'警 察','POLICE','#174484');
  }

  function mido(m,l,s,f,j,y,h,far){
    const w=f.w;
    rect(m,f,0,y-.65,w,h+.65,0,'#ecdcb2');
    if(j!==4&&j!==5||far){bands(m,f,y,y+h,22,[cream,glassBlue,green],false,far);return;}
    shop(m,l,s,f,0,y,w,'美 都 餐 室','MIDO CAFE','#f5e8b5','#b63429',true);
    for(const d of [3.94,7.23]){
      block(m,f,0,y+d,w,.38,0,.49,'#a7cbb1',green);
      rect(m,f,0,y+d+.11,w,.08,.5,green);
    }
    rect(m,f,0,y+4.54,w,2.48,.08,green);
    const n=Math.round(w/.71);
    for(let k=0;k<n;k++){
      const a=(k+.5-n/2)*w/n;
      rect(m,f,a,y+4.69,w/n-.058,1.7,.12,'#5a827b');
      rect(m,f,a,y+6.47,w/n-.058,.48,.13,'#f3cd87');
      rect(l,f,a,y+6.5,w/n-.07,.36,.16,warm);
      rect(m,f,a,y+5.07,w/n-.08,.04,.18,stone);
    }
    oldBlock(m,f,y+7.62,y+h,70394,['#d6c7aa','#506663','#8d9e8f'],far);
    if(j!==4)return;
    // Wrap the first-floor casements and both projecting cornices around
    // the survey corner. The sign sits on the 45-degree bisector.
    const face=plane(34.06,-1574.48,.819,.574,1.5);
    const point=(i,v,r)=>face.at(r*Math.sin(i*Math.PI/16),y+v,r*Math.cos(i*Math.PI/16));
    for(let k=-4;k<4;k++){
      for(const [a,b,r,c] of [[3.94,4.32,.49,'#a7cbb1'],[4.32,7.23,.24,green],
        [4.69,6.39,.26,'#5a827b'],[6.47,6.95,.26,'#f3cd87'],[7.23,7.61,.49,'#a7cbb1']]){
        m.quad(point(k,a,r),point(k+1,a,r),point(k+1,b,r),point(k,b,r),c);
      }
      for(const a of [3.94,4.32,7.23,7.61])m.tri(point(k,a,.49),point(k+1,a,.49),point(0,a,0),green);
    }
    for(const dir of [-1,1]){
      // Window ledges and a tiled dado meet at the glazed dining room.
      const g=dir<0?f:plane(33.62,-1576.855,.983,-.182,4.83);
      block(m,g,0,y+4.42,g.w,.17,.06,.29,'#b5cf9f',green);
      for(let k=0;k<3;k++)rect(m,g,0,y+4.02+k*.098,g.w,.037,.515,'#f2dfa1');
    }
    for(let i=0;i<2;i++)block(m,face,0,y+5.1+i*4.54,.12,.14,-.1,1.21,dark);
    block(m,face,0,y+4.64,1.48,5.63,.63,.37,green,'#0f463d');
    for(const dir of [-1,1])rect(l,face,dir*.691,y+4.72,.038,5.48,1.02,'#4effa8');
    [...'美都餐室'].forEach((ch,k)=>label(s,face,0,y+9.47-k*1.35,1.04,1.17,1.28,ch,'','#164538','#ff6044'));
    rect(l,face,0,y+4.73,1.35,.046,1.05,'#97ffbe');
  }
  function cinema(m,l,s,f,j,y,h,far){
    const w=f.w;
    bands(m,f,y-.3,y+h,69580,['#636666','#344951','#343942'],false,far);
    if(far||![2,3,4].includes(j))return;
    rect(m,f,0,y-.38,w,8.79,.11,'#252d33');
    const n=Math.round(w/2.25);
    for(let k=0;k<n;k++){
      const a=(k+.5-n/2)*w/n;
      rect(m,f,a,y+.02,w/n-.14,3.29,.16,'#496670');
      rect(l,f,a,y+2.89,w/n-.33,.21,.21,warm);
      if(j===3){
        rect(m,f,a,y+.69,w/n-.15,.049,.19,stone);
        rect(m,f,a,y+2.29,w/n-.15,.06,.19,stone);
        for(const dir of [-1,1])rect(m,f,a+dir*.14,y+.94,.043,.94,.22,gold);
      }
      if(j===4&&k%5>1)continue;
      block(m,f,a,y+5.02,1.67,3,.17,.12,dark);
      poster(s,f,a,y+5.13,.32,1.35,2.76,2+k%3);
    }
    block(m,f,0,y+3.26,w,1.36,0,1.02,'#9f2821',dark);
    rect(l,f,0,y+3.31,w,.048,1.05,'#ff9168');
    label(s,f,0,y+3.97,1.06,Math.min(11,w-.36),1.23,'百老匯電影中心','BROADWAY CINEMATHEQUE','#9f2821');
    if(j===3)label(s,f,0,y+11.72,.16,6.65,4.79,'b c','CINEMATHEQUE','#9f2821');
  }
  function jade(m,l,s,f,y,h,far){
    const w=f.w,n=Math.max(1,Math.floor(w/3.4)),span=w/n;
    rect(m,f,0,y-.55,w,h+.55,0,'#779c89');
    rect(m,f,0,y-.1,w-.35,3.21,.04,dark);
    block(m,f,0,y+h-.32,w,.34,0,.41,green);
    if(far)return;
    for(let k=0;k<n;k++){
      const x=(k+.5-n/2)*span;
      block(m,f,x-span*.5+.09,y-.32,.2,h+.19,0,.21,cream);
      for(let i=0;i<4;i++)rect(m,f,x,y+3.68+i*.23,span-.52,.13,.08,tile);
      rect(l,f,x,y+2.74,span-.69,.075,.11,warm);
      if(k===Math.floor(n/2))continue;
      block(m,f,x,y-.1,span-.53,1.07,.12,.47,'#8b3938',stone);
      rect(m,f,x,y+.98,span-.53,1.36,.09,'#9c7757');
      rect(m,f,x,y+1.08,span-.71,1.16,.11,'#743332');
      block(m,f,x,y+1.02,span-.57,.068,.16,.47,stone);
      for(let i=-1;i<=1;i++){
        const ring=(a,r)=>f.at(x+i*.69+r*Math.cos(a),y+1.76+r*Math.sin(a),.17);
        for(let k=0;k<3;k++){
          const u=x+i*.69+(k-1)*.205;
          rect(m,f,u,y+1.17,.139,.15,.19,k===1?'#92ccab':'#bed390');
          rect(m,f,u,y+1.33,.018,.15,.18,gold);
        }
        for(let a=0;a<10;a++){
          const p=a*Math.PI/5,q=(a+1)*Math.PI/5;
          m.quad(ring(p,.254),ring(q,.254),ring(q,.187),ring(p,.187),i?'#77d29c':'#c3eab7');
        }
      }
    }
    block(m,f,0,y+3.04,w,.26,0,.85,green);
    label(s,f,0,y+4.04,.37,7.95,1.32,'玉 器 市 場','JADE MARKET',green,'#f6df9a');
  }

  function subway(m,l,s,f,j,y,h,ref,far,cn='油麻地',en='Yau Ma Tei'){
    const w=f.w,t=y+h;
    rect(m,f,0,y-.52,w,h+.52,0,'#748282');
    if(far||w<.85)return;
    block(m,f,0,t-.18,w,.19,0,.19,'#babcad');
    if(j===ref[1]){
      rect(m,f,0,y-.07,w*.95,h-.12,.04,'#162429');
      // Receding stairwell and handrails stay within the entrance box.
      const a=w*.46;
      for(const dir of [-1,1]){
        const near=dir*a,inner=dir*a*.46;
        m.quad(f.at(near,y,.06),f.at(near,t-.64,.06),f.at(inner,t-.95,.06),f.at(inner,y+.51,.06),'#46585f');
        for(const v of [.22,.99])
          m.quad(f.at(near,y+v,.075),f.at(near,y+v+.055,.075),f.at(inner,y+.55+v*.45,.075),f.at(inner,y+.49+v*.45,.075),stone);
      }
      for(let i=0;i<5;i++)rect(m,f,0,y+i*.091,w*(.91-i*.074),.046,.088,'#959d9a');
      rect(l,f,0,t-1.03,a*.65,.048,.081,cream);
      rect(m,f,0,y+.06,.051,.79,.102,stone);
      rect(m,f,0,y+.83,.15,.071,.104,stone);
      for(const dir of [-1,1]){
        rect(m,f,dir*w*.46,y,.08,h,.09,'#abaea5');
        rect(l,f,dir*w*.41,y+.39,.045,h-.69,.09,warm);
      }
    }else{
      const n=Math.max(1,Math.round(w/1.4));
      for(let i=0;i<n;i++)rect(m,f,(i+.5-n/2)*w/n,y+.56,w/n-.09,h-1.19,.035,'#3a555c');
    }
    if(w<1.03||w<5&&j!==ref[1])return;
    const a=Math.min(4.62,w),b=Math.min(.71,a*.19);
    block(m,f,0,t-b-.13,a,b+.06,.03,.18,'#1b364e');
    const g=HKRailMarks.header(cn,en,ref[0],a,b);
    s.quad(g,[f.at(-a/2,t-b-.1,.23),f.at(a/2,t-b-.1,.23),f.at(a/2,t-.1,.23),f.at(-a/2,t-.1,.23)]);
  }

  function civic(m,l,s,f,j,y,h,id,far){
    const w=f.w,school=campus[id],fire=id===69461||id===69460,wet=id===292339;
    const [main,name,en,paint=teal]=school||publicFaces[id]||(wet?[5,'油 麻 地 街 市','YAU MA TEI MARKET',green]:
      id===69461?[7,'油麻地消防局','YAU MA TEI FIRE STATION',wine]:[7,'油麻地救護站','YAU MA TEI AMBULANCE DEPOT',wine]);
    const hospital=id===305834,front=j===main||hospital&&(j===11||j===12);
    const c=school?'#e1d3b4':wet?'#cbab91':'#e4e2d6',step=school?3.55:4;
    const t=y+h;
    bands(m,f,y-.53,t,id,[c,school?'#546768':glassBlue,paint],front||w>14&&!hospital,far,step);
    if(w<2||h<3.7||far)return;
    if(w>5){
      const n=Math.max(2,Math.ceil(w/(school?4.3:6.3)));
      for(let k=0;k<n;k++){
        const x=(k+.5-n/2)*w/n;
        if(hospital||front||school)block(m,f,x,y-.52,hospital?.82:.37,h+.64,.09,hospital?.52:.18,c,stone);
        if(hospital&&k%3===1){
          rect(m,f,x,y+.18,2.6,h-.26,.64,paint);
          for(const a of [-1,1])rect(m,f,x+a*.65,y+4,.86,h-4.5,.66,'#42626c',glass(1,Math.round(h/4),k));
        }
      }
      block(m,f,0,t-.33,w,.41,.08,.45,paint);
      if(school||wet){
        for(let y1=y+(wet?4.5:3.5);y1<t-.46;y1+=wet?.53:3.55)
          block(m,f,0,y1,w,wet?.22:.18,.05,.43,wet?'#a09179':paint);
      }
    }
    if(!front||!name)return;
    if(fire){
      rect(m,f,0,y-.21,w,6.41,.36,'#a23732');
      for(let k=-1;k<=1;k++){
        const x=k*w*.32,span=w*.29;
        rect(m,f,x,y-.09,span,4.64,.37,'#533e38');
        for(let a=0;a<15;a++)rect(m,f,x,y+.29*a,span-.19,.266,.41,a===7||a===8?glassBlue:'#b9bdb5');
        rect(l,f,x,y+4.48,2.8,.071,.42,warm);
      }
      label(s,f,0,y+5.34,.44,w*.85,1.43,name,en,wine);
      return;
    }
    const a=Math.min(w*.93,hospital?22:13.3),d=hospital?.76:.44;
    const sign=Math.min(1.79,h-2.71,a*.23);
    block(m,f,0,y-.29,a,3.21,.13,d,'#263e41',paint);
    for(let i=-1;i<=1;i++)rect(m,f,i*a*.227,y+.03,a*.21,2.77,d+.16,'#4b686e',glass(1,1,5+i));
    block(m,f,0,y+2.83,a+.18,.23,d,d+.19,c,paint);
    rect(l,f,0,y+2.85,a,.057,d*2+.21,warm);
    block(m,f,0,y+3.06,a,sign,.14,d,paint);
    label(s,f,0,y+3.06+sign/2,d+.16,a,sign,name,en,paint);
    if(school){
      // A pedestrian gate between the folding leaves.
      rect(m,f,0,y-.12,a-.4,2.93,d+.18,'#384643');
      const span=a*.412;
      for(const dir of [-1,1]){
        const u=dir*(a*.5-span*.5-.21);
        rect(m,f,u,y-.09,span,.84,d+.22,paint);
        for(let k=0;k<13;k++)rect(m,f,u+(k-6)*span/13,y+.71,.048,1.89,d+.21,'#a7b6a7');
        for(const dy of [.69,2.45])rect(m,f,u,y+dy,span,.091,d+.23,paint);
        block(m,f,dir*(a*.5-.15),y-.28,.33,3.11,d+.15,.26,c);
      }
    }else if(wet){
      for(let k=-2;k<=2;k++){
        const u=k*a*.186;
        block(m,f,u,y+2.15,a*.155,.51,d+.18,.065,k%2?green:'#913a30');
        rect(l,f,u,y+2.1,a*.13,.062,d+.22,warm);
        if(k){
          rect(m,f,u,y+.09,a*.15,.92,d+.18,stone);
          for(let i=-3;i<=3;i++)rect(m,f,u+i*.239,y+1.03,.21,.19+(i%2)*.058,d+.22,k%2?'#8dae50':gold);
        }
      }
    }else if(!hospital){
      for(const dir of [-1,1]){
        const x=dir*a*.246;
        rect(m,f,x,y+.46,a*.145,1.65,d+.18,c);
        for(let i=0;i<5;i++)rect(m,f,x,y+.65+i*.28,a*.117,.13,d+.2,i===4?paint:stone);
        rect(m,f,dir*.17,y+.94,.052,.86,d+.19,stone);
      }
    }
    if(hospital){
      block(m,f,0,y+5.11,7,6,.78,.34,c);
      for(const [w,h] of [[4.45,1.33],[1.33,4.45]])rect(m,f,0,y+8.11-h/2,w,h,1.14,wine);
      if(j===main)label(s,f,0,t-5.4,.78,25,5,name,en,paint);
    }
  }

  function hall(m,l,s,f,j,y,h,id,far){
    const w=f.w,temple=id===154212,front=temple?j===5||j===0:j===3||id===70956&&j===0;
    const c=temple?'#aaa28c':'#bd8264',e=y+h;
    rect(m,f,0,y-.58,w,h+.58,0,c);
    block(m,f,0,e-.43,w,.41,0,.56,temple?green:cream);
    if(w<2||far)return;
    if(temple){
      for(const t of [e-.79,e-.57,e-.35])block(m,f,0,t,w,.125,0,1+(e-t)*.32,tile);
      const n=Math.max(1,Math.round(w/3.15));
      for(let i=0;i<n;i++){
        const x=(i+.5-n/2)*w/n;
        block(m,f,x-w/n*.44,y-.34,.31,h-.04,0,.48,wine);
        rect(m,f,x,y+(front?0:1),w/n*.7,h-(front?1.14:2.16),.035,'#422e2c');
        for(let k=-2;k<=2;k++)rect(m,f,x+k*.27,y+1.4,.067,h-2.63,.079,wine);
      }
      if(front)label(s,f,0,e-1.5,.63,Math.min(w,6),1.04,'東華三院文物館','TUNG WAH MUSEUM','#312b22',gold);
    }else{
      const n=Math.max(1,Math.floor(w/3.37));
      for(let k=0;k<n;k++){
        const x=(k+.5-n/2)*w/n;
        const door=front&&Math.abs(x)<2.5;
        lancet(m,l,f,x,y+(door?0:1.24),.94,door?3.37:Math.min(7,h-3),.12,door);
        if(w>4)block(m,f,x-w/n*.46,y-.34,.3,h+.12,0,.43,'#e1ba92');
      }
      if(front&&h>9){
        rect(m,f,0,e-6.58,.49,5.74,.62,cream);
        rect(m,f,0,e-3.18,3.42,.47,.62,cream);
        if(id===337538)label(s,f,0,y+5.55,.56,6.61,1.13,'安 素 堂','WARD MEMORIAL CHURCH',wine);
      }
    }
  }
  const shops=[
    ['五金工具','HARDWARE','#2c596a'],['涼 茶 舖','HERBAL TEA',green],
    ['港式冰室','CHA CHAAN TENG',wine],['潮 州 粥 麵','CONGEE & NOODLES','#984527'],
    ['玉 器 行','JADE & JEWELLERY',green],['玩 具 屋','TOYS & MODELS','#38578b'],
    ['小 巴 牌','HAND PAINTED SIGNS',wine],['電 器 行','ELECTRICAL','#364c63']
  ];
  function row(m,l,s,b,f,j,y,h,far){
    const w=f.w,id=b.id,t=b.top,front=streetFaces[id]?.includes(j)||opposite[id]===j;
    const pal=[['#c8b493','#435758','#a39783'],['#b4c1ae','#425654','#a2ac9f'],['#dccbb6','#575c54','#aa7663']][id%3];
    if(!front||w<2.25||far||h<5.1){
      bands(m,f,y-.54,t,id,pal,false,far);return;
    }
    if(h>5.3&&h<34)oldBlock(m,f,y+4.05,t,id,pal,false);
    else bands(m,f,y+4.05,t,id,pal,true,false);
    const count=Math.max(1,Math.round(w/5.83)),a=w/count;
    for(let k=0;k<count;k++){
      const x=(k+.5-count*.5)*a;
      if(opposite[id]===j)stall(m,l,s,f,x,a,y,id+k,true);
      else if(id===228891){
        rect(m,f,x,y-.57,a,4.88,.1,'#686761');
        for(let i=0;i<19;i++)rect(m,f,x,y+i*.15,a-.21,.13,.12,'#939182');
      }else{
        const [cn,en,col]=shops[(id+j+k)%shops.length];
        shop(m,l,s,f,x,y,a-.05,cn,en,col,cream,k%2===0);
      }
    }
    if(id===228891){
      label(s,f,0,y+3.54,.28,Math.min(w,10),1.31,'得 如 樓','TAK YUE',cream,'#565239');
    }else if(w>7&&id%3===1&&id!==227164){
      const [cn,,col]=shops[(id+j)%shops.length];
      blade(m,l,s,f,-w*.31,y+4.44,cn.replaceAll(' ',''),col,'#ffe1a5');
    }
  }
  function elevation(m,l,s,b,height,far){
    const id=b.id,ff=faces(b.p),top=b.top;
    if(id===244405)return theatre(m,l,s,b,ff,height,far);
    const museum=id===154212;
    const cap=museum?top-3.17:top;
    roof(m,b,cap,museum?tile:'#888c83');
    if(museum)gable(m,ff[0],ff[0].w,ff[1].w,cap,3.17,stone,tile);
    for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,b.basePD-.6,f.w,cap-b.basePD+.6,0,stone);
    for(const [j,f] of ff.entries()){
      const w=f.w,[x,,z]=f.at(0,0,0),y=b.base>2?b.basePD:height(x,z),h=cap-y;
      if(h<=0)continue;
      if(b.basePD<y-.48)rect(m,f,0,b.basePD-.22,w,y-b.basePD,.001,'#9a9489');
      if(id===326721||id===268147)station(m,l,s,f,j,y,h,far);
      else if(id===70394)mido(m,l,s,f,j,y,h,far);
      else if(id===69580)cinema(m,l,s,f,j,y,h,far);
      else if(id===16048)jade(m,l,s,f,y,h,far);
      else if(mtr[id])subway(m,l,s,f,j,y,h,mtr[id],far);
      else if(campus[id]||publicFaces[id]||id===69460||id===69461||id===292339)civic(m,l,s,f,j,y,h,id,far);
      else if(id===337538||id===70956||museum)hall(m,l,s,f,j,y,h,id,far);
      else if(waterfront.get(id)===j)fruit(m,l,s,f,y,h,[...waterfront.keys()].indexOf(id),far);
      else if(streetFaces[id]||id in opposite)row(m,l,s,b,f,j,y,h,far);
      else{
        rect(m,f,0,y-.6,w,h+.6,0,'#b29d81');
        rect(m,f,0,y+h-.32,w,.32,.07,tile);
        if(far||w<4)continue;
        rect(m,f,0,y+.17,w-.31,h*.63,.04,'#4b544c');
        if(id===227506&&[11,13,15,18].includes(j)||id===70728&&j===1){
          const n=Math.max(1,Math.round(w/5.7));
          for(let i=0;i<n;i++)stall(m,l,s,f,(i+.5-n/2)*w/n,w/n,y,i+id,true);
        }else for(let i=1;i<w;i+=2.3)rect(m,f,i-w/2,y,.17,h-.18,.085,stone);
      }
    }
  }
  function batch(g,s,height,far=false){
    let m,l;
    return {draw(b){
      if(!replaces(b))return false;
      m??=shell('油麻地 · 建築',g,'rooms');
      l??=shell('油麻地 · 夜燈',g);
      elevation(m,l,s,b,height,far);
      return true;
    },finish(){m?.finish();if(!far)l?.finish('night');}};
  }
  return {batch,replaces,subway};
})();
