// Public façades on Lands Department footprints. u is screen right, d is
// the offset towards the pavement. All elevations and rooflines use mPD.
window.HKMKModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {block,shop,bands,blade,glass,plane}=HKJordanModels.geometry;
  const cream='#f5e8c8',stone='#c4b097',brass='#dfa053',gold='#ffcd77',steel='#aabbbf',
    ink='#192f38',blue='#38596a',jade='#266453',red='#ad332c',silver='#e0e3df',sea='#57d0d2',rose='#da5166';
  const facing={261592:7,241664:3,210800:3,209994:1,210406:4,214766:4,210027:1,210596:3,79099:4,211069:3,226739:3,95632:5};
  const trades=[
    ['廚具行','KITCHENWARE',jade],['五金工具','HARDWARE',red],['瓷器行','TABLEWARE','#3a5176'],
    ['竹木蒸籠','BAMBOO',jade],['傳統餅家','BAKERY',red],['茶莊','TEA HOUSE','#5b3a2e']
  ];
  function shanghai(m,l,s,f,j,y,t,id,far){
    const w=f.w,hero=id===261592,h=t-y;
    if(!hero||facing[id]!==j){
      bands(m,f,y-.42,t,id,[id%2?stone:'#b5b7a5',blue,cream],j===facing[id],far);
      if(!far&&j===facing[id]){
        const n=Math.max(1,Math.round(w/5.9)),pitch=w/n;
        for(let i=0;i<n;i++)shop(m,l,s,f,(i+.5-n/2)*pitch,y,pitch,...trades[(i+id)%6],cream,true);
        if(h>10&&id%2===0)blade(m,l,s,f,-w*.31,y+4.9,trades[id%6][0],jade,gold);
      }
      return;
    }
    // Ten retained shophouse bays and contemporary infill at the arcade.
    const n=14,pitch=w/n,step=(h-4.25)/3;
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*pitch,modern=i===2||i===7||i===8||i===12;
      const paint=modern?'#656661':['#e3dac3','#c8c3ad','#d7c9b2'][i%3];
      rect(m,f,u,y-.7,pitch,h+.7,0,paint);
      if(far){
        rect(m,f,u,y+.25,pitch-.53,h-.71,.03,ink,glass(2,4,i));
        continue;
      }
      if(i===7||i===8){
        if(i===7)lobby(m,l,s,f,y,u+pitch/2,pitch*2,'618 上海街','618 SHANGHAI STREET',ink,cream);
      }else shop(m,l,s,f,u,y,pitch,...trades[(i+2)%6],cream,true);
      for(let k=0;k<3;k++){
        const v=y+4.25+k*step;
        if(modern){
          rect(m,f,u,v,pitch-.17,step-.12,.047,blue,glass(2,1,i+k));
          for(let a=-2;a<=2;a++)rect(m,f,u+a*pitch/5,v,.11,step,.086,steel);
        }else{
          rect(m,f,u,v+.72,pitch-.58,step-.93,.045,'#323f3f');
          for(let a=-1;a<=1;a++){
            rect(m,f,u+a*pitch*.245,v+.76,.87,step-1.16,.064,'#52655d');
            rect(m,f,u+a*pitch*.245,v+step-.87,.77,.075,.089,stone);
          }
          block(m,f,u,v-.1,pitch,.85,.12,.34,paint);
          block(m,f,u,v+.9,pitch,.091,.12,.35,cream);
          for(let a=-6;a<=6;a++)rect(m,f,u+a*.27,v+.68,.079,.28,.42,cream);
          block(m,f,u-pitch/2+.15,v,.38,step,0,.5,paint);
          if((i+k)%3===1)rect(l,f,u,v+step-.28,pitch*.54,.075,.097,gold);
        }
      }
      block(m,f,u,t-.3,pitch,modern?.38:.79,0,.52,paint);
      block(m,f,u-pitch/2+.15,y-.52,.23,4.89,.81,.32,paint);
    }
    if(!far){
      block(m,f,0,y+4.08,w,.25,0,1.29,stone);
      rect(l,f,0,y+4.09,w,.055,1.31,gold);
      label(s,f,pitch,y+9.15,.55,8.71,2.57,'618 上海街','SHANGHAI STREET','#31484a',cream);
    }
  }

  // Main public elevations and the corresponding tower portions.
  const retail={
    226377:[[3,2],'星際城市','SIM CITY','#295277',sea],
    226817:[[3,2],'W 廣場','W PLAZA','#752f51',cream],
    228687:[[1,3],'潮流特區','TRENDY ZONE','#714168',gold],
    265432:[[2,0],'創興廣場','CHONG HING SQUARE','#364848',gold],
    224962:[[4,2,1],'金雞廣場','GOLDEN ERA PLAZA','#6b4940',gold],
    225903:[[5,6,4],'旺角電腦中心','MONG KOK COMPUTER CENTRE','#17416c',sea],
    166495:[[3],'信和中心','SINO CENTRE','#682f2e',gold],
    289938:[[2,6,3],'旺角中心','ARGYLE CENTRE','#822a50',cream],
    107920:[[1,0],'先達廣場','SIN TAT PLAZA','#ad392f',cream],
    228071:[[0,3],'皆旺商場','RICHMOND SHOPPING ARCADE','#295270',gold],
    228528:[[2,1,0],'花園街市政大廈','FA YUEN STREET MUNICIPAL SERVICES BUILDING',jade,cream],
    287199:[[1,2],'雅蘭中心','GRAND PLAZA','#443a3c',gold],
    227188:[[0,1],'雅蘭中心二期','GRAND PLAZA II',ink,cream],
    226369:[[0,2],'瓊華中心','KING WAH CENTRE','#3b404c',rose],
    224278:[[3,6],'銀行中心廣場','BANK CENTRE MALL','#32554f',gold],
    226599:[[1,3],'荷李活商業中心','HOLLYWOOD PLAZA','#442f51',gold],
    293319:[[1,0],'好景商場','HO KING SHOPPING CENTRE',red,cream],
    229303:[[0,2],'兆萬中心','CTMA CENTRE','#66264e',gold],
    225007:[[3,0],'銀城廣場','GINZA PLAZA','#4d5664',cream],
    265640:[[11,10],'家樂坊','GALA PLACE','#264654',cream],
    71707:[[2,4],'T.O.P','THIS IS OUR PLACE',ink,cream],
    226810:[[2],'金都中心','GOLDEN PLAZA','#7b404e',gold],
    228870:[[2,1,3,4],'始創中心','PIONEER CENTRE','#842635',gold],
    174821:[[1,3],'聯合廣場','ALLIED PLAZA','#213f64',cream],
    247285:[[6,7],'旺角維景酒店','METROPARK HOTEL MONGKOK','#3d3133',gold],
    277166:[[1,3,5],'旺角街市','MONG KOK MARKET',jade,cream],
    177339:[[24,9,5],'海富商場','HOI FU SHOPPING CENTRE',jade,cream]
  };
  const towers=new Set([189919,269318,251105,251558,269987,82758,108283,251328,209565,243710,60838,83499,81229,85961,269313,250665,289229,
    280021,251111,259285,238663,208493,280023,20262,62095,263749,263750,263360,83539]);
  const mtr={148881:['B1',1],154667:['C1',1],159540:['B2',3],
    210025:['A2',1],209576:['A1',2],209974:['B1',1],287156:['B2',2],
    81773:['E1',3],82879:['E2',3],80915:['D1',2],81107:['C1',3],
    81064:['C2',2],81791:['C4',3],85894:['D2',3],82870:['D3',1]};
  const stands={239951:[0,4],239952:[3,7],239954:[0,10],240146:[21,25,29]};
  const owned=new Set([189922,189920,108285,257024,224041,79195,265426,266496,208122,159608,146265,159373,159834,
    ...Object.keys({...retail,...mtr,...stands,...facing}).map(Number)]);
  // Retain the surveyed retail units on these tong lau. Only replace the
  // upper floors, since the shop generator already knows their trade.
  const rows=new Set([
    121532,157531,158438,301588,105948,107295,114990,243038,250647,262672,301347,92133,108503,156241,157756,
    270922,1279,75063,227400,224785,227243,227836,62403,224959,83738,226741,234946,236450,
    226958,159565,225900,263751,263752,157769,159599,240147,267380,92019,159555,226333,156447,
    227837,227244,229300,29252,102413,227389,85752,224783,251534,251070,85742,227095,226309,252556,101923,
    81341,224788,227404,224996,258427,287197,312761,316798
  ]);
  const owns=id=>owned.has(id);
  const replaces=b=>(owns(b.id)||towers.has(b.id)||rows.has(b.id))&&!b.foundation&&b.h>1&&!HKModels.isReplacedBuilding(b);
  const exit=(x,z,ref)=>x>-212&&x<15&&(z< -3079&&z>-3125&&['C1','C2','B1','B2'].includes(ref)
    ||z< -2460&&z>-2705&&!['C3','B4'].includes(ref));

  // One small static atlas for the contents of hundreds of shop windows.
  let atlas;
  const pictures=new Map();
  function tile(ch,kind){
    if(!pictures.has(ch)){
      atlas??=HKDetails.atlas(.75);
      pictures.set(ch,atlas.add((c,W,H)=>{
        c.fillStyle={fish:'#0e6670',flower:'#902354',sport:'#a13625',electronics:'#114282',ladies:'#89485b'}[kind];
        c.fillRect(0,0,W,H);c.scale(W/H,1);
        c.lineWidth=2;c.strokeStyle=cream;c.strokeRect(5,5,H-10,H-10);
        HKDetails.lettering(c,ch,H/2,H/2,'bold 89px',cream,H-19);
      }));
    }
    return pictures.get(ch);
  }
  function display(kind,x,z,seed){
    if(x< -390||x>380||z< -3400||z> -2140||!['fish','sport','flower','electronics','ladies'].includes(kind))return;
    const k=seed%4,key=kind+k;
    if(pictures.has(key))return pictures.get(key);
    atlas??=HKDetails.atlas(.75);
    const art=atlas.add((c,W,H)=>{
      const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
      const oval=(x,y,w,h,color,angle=0)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,angle,0,7);c.fill();};
      const shape=(color,...p)=>{c.fillStyle=color;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill();};
      const colors=['#ff8750','#f0ba32','#4db6ad','#f8f6dc','#e95873','#a195da','#f78cb6'];
      const grad=c.createLinearGradient(0,0,0,H);
      grad.addColorStop(0,kind==='fish'?'#41d7e7':kind==='flower'?'#8aaba1':'#627477');grad.addColorStop(1,'#102331');
      box(0,0,W,H,grad);
      if(kind==='fish'){
        for(let j=0;j<2;j++)for(let i=0;i<6;i++){
          const x=84*i+42,y=62*j+31;
          box(x-42,y-31,4,62,ink);box(x-42,y-31,84,5,ink);box(x-38,y-26,78,3,'#d1ffff');
          if(!j){
            shape('#cfffff77',x-6,7,x+6,7,x+30,24,x+27,53,x-27,53,x-30,24);
            box(x-27,25,54,1,cream);box(x-22,27,3,19,'#ddffff99');box(x-7,9,14,2,red);
          }else for(let t=0;t<13;t++){
            const a=x-34+t*5.7;
            oval(a,117,4,5+(i*13+t*7)%15,t%2?'#5fa23f':'#5bce81',Math.sin(t)*.45);
            oval(a,119,5,2,stone);
          }
          for(let t=0;t<=j;t++){
            const a=x+(t?19:-7),b=y+(t?5:-3)+Math.sin(i+k)*6,col=['#ff6628','#ffc239','#ffecbd','#ff8b19'][(i+k+t)%4];
            shape(col,a-6,b,a-26,b-9,a-22,b+9);oval(a,b,14,7,col);oval(a+7,b-2,2,1.6,ink);
            oval(a-5,b,2.6,6,'#fff3d0b0',.33);oval(a+16,b-7,1.7,1.3,'#a8ffff');
          }
        }
      }else if(kind==='flower'){
        for(let j=0;j<3;j++)for(let i=0;i<13;i++){
          const a=40*i+11*Math.sin(i+j),b=38*j+26+Math.cos(i+k)*7;
          shape(j%2?'#cb9171':'#dbc7a8',a-17,b+6,a+17,b+6,a+11,b+32,a-11,b+32);
          for(let t=0;t<14;t++)oval(a+16*Math.sin(t*5),b+8*Math.cos(t*7),4,10,t%2?'#397145':'#71a54c',t);
          for(let t=0;t<10;t++){
            let x=a+14*Math.sin(t*5),y=b+9*Math.cos(t*7)-7;
            oval(x,y,6,5,colors[(i+2*j+k+t%2)%7]);oval(x,y,2,1.8,cream);
          }
        }
      }else if(kind==='sport'){
        for(let j=0;j<4;j++){
          box(0,j*31+26,W,3,silver);box(0,j*31+29,W,2,ink);
          for(let i=0;i<5;i++){
            const x=i*101+16,y=j*31+24,col=colors[(i+j+k)%7];
            shape(col,x,y,x+3,y-17,x+20,y-12,x+32,y-19,x+51,y-9,x+70,y-6,x+72,y,x+50,y+2);
            shape(cream,x,y-3,x+53,y-2,x+72,y-5,x+69,y+1,x,y+2);
            for(let l=0;l<3;l++)box(x+31+l*5,y-15+l*2,3,5,ink);
            oval(x+17,y-7,9,2,'#ffffff99',-.28);
          }
        }
      }else if(kind==='electronics'){
        for(let j=0;j<3;j++)for(let i=0;i<8;i++){
          const x=i*63+3,y=j*41+3;
          box(x,y,59,34,ink);box(x+4,y+3,51,26,'#294585');
          shape(colors[(i+j+k)%7],x+4,y+26,x+55,y+4,x+55,y+29,x+4,y+29);
          box(x+9,y+9,20,2,cream);box(x+24,y+31,12,2,steel);
          box(x+4,y+34,16,5,gold);
        }
      }else{
        for(let i=0;i<8;i++){
          const x=i*63+31;
          shape(colors[(i+k)%7],x-32,30,x-13,17,x,23,x+13,17,x+32,30,x+26,52,x+17,48,x+21,90,x-21,90,x-17,48,x-26,52);
          box(x-14,41,28,5,cream);box(x-14,49,18,2,ink);box(x-22,98,44,22,i%2?red:gold);
          oval(x,104,10,3,ink);
        }
        box(0,10,W,3,steel);
      }
      shape('#ffffff15',0,0,90,0,182,124,95,124);box(0,0,W,3,cream);
    });
    pictures.set(key,art);return art;
  }

  // Draw the illuminated campaigns once. Portrait signs use the long axis
  // of the atlas cell. No live canvases or per-frame texture uploads.
  function banner(s,f,u,y,w,h,d,k){
    const key='banner'+k;
    if(!pictures.has(key)){
      atlas??=HKDetails.atlas(.75);
      const a=atlas.add((c,W,H)=>{
        c.translate(W,0);c.rotate(Math.PI/2);c.scale(H/128,W/256);
        const gradient=c.createLinearGradient(0,0,112,240);
        gradient.addColorStop(0,['#e44b31','#0e476b','#511e5a','#17544e','#462547'][k]);
        gradient.addColorStop(1,['#e69947','#29a8b4','#f76682','#74b573','#9560d0'][k]);
        c.fillStyle=gradient;c.fillRect(0,0,128,256);
        for(let i=0;i<13;i++){
          c.strokeStyle=i%4?'#ffefd791':'#fffcdf';c.lineWidth=i%4?1.2:3;
          c.beginPath();c.ellipse(60+i*2,118,12+i*6,50+i*4,i*.14+1.1*k,0,7);c.stroke();
        }
        c.fillStyle='#ffffdd';c.beginPath();c.arc(48,93,17,0,7);c.fill();
        HKDetails.lettering(c,['LP','TECH','POP','MOKO','LIVE'][k],64,27,'bold 26px',cream,110);
        HKDetails.lettering(c,['朗 豪 坊','數 碼','新 潮 流','新 世 紀','音 樂'][k],64,212,'bold 16px',cream,111);
        HKDetails.lettering(c,['LANGHAM PLACE','COMPUTER','FASHION','MONG KOK EAST','MUSIC'][k],64,237,'bold 9px',cream,112);
      });
      pictures.set(key,{...a,portrait:true});
    }
    s.quad(pictures.get(key),[f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d),f.at(u-w/2,y+h,d)]);
  }
  function beam(m,f,u,v,x,y,d,w,col){
    const q=.5*w/Math.hypot(x-u,y-v),a=(v-y)*q,b=(x-u)*q;
    m.quad(f.at(u+a,v+b,d),f.at(x+a,y+b,d),f.at(x-a,y-b,d),f.at(u-a,v-b,d),col);
  }
  function lobby(m,l,s,f,y,u,w,cn,en,bg,c,depth=1.04){
    block(m,f,u,y-.32,w,6.19,0,.15,ink);
    const n=Math.max(4,Math.round(w/1.62)),a=w/n;
    for(let i=0;i<n;i++){
      const x=u+(i+.5-n/2)*a;
      rect(m,f,x,y+.05,a-.11,3.69,.19,i===0||i===n-1?'#435e63':'#233e49');
      rect(m,f,x,y+2.87,a-.12,.85,.21,'#667f82');
      rect(m,f,x,y,a-.1,.17,.22,steel);
      rect(l,f,x,y+3.26,a-.25,.12,.23,gold);
      rect(m,f,x+.24,y+.8,.055,1.1,.24,c);
      rect(m,f,x-a*.5,y,.074,3.78,.25,silver);
    }
    for(const a of [-1,1])block(m,f,u+a*(w/2-.2),y-.3,.4,6.46,0,.58,stone);
    block(m,f,u,y+3.79,w,.34,.14,depth,bg,steel);
    rect(l,f,u,y+3.85,w-.12,.08,depth+.16,c);
    block(m,f,u,y+4.15,w-.54,1.78,.14,.19,bg);
    label(s,f,u,y+5.03,.37,Math.min(w-.75,12),1.73,cn,en,bg,c);
    for(let i=-2;i<=2;i++)ledge(l,f,u+w*.17*i,y+3.77,.35,depth+.1,gold,depth-.2);
  }
  function curtain(m,f,y,h,id,color,far){
    const w=f.w;
    rect(m,f,0,y,w,h,0,color,glass(Math.max(1,Math.round(w/2)),Math.max(1,Math.round(h/3.95)),id));
    if(w<.51)return;
    const pitch=far?10:3.4;
    for(let u=-w/2;u<w/2-.21;u+=pitch)rect(m,f,u,y,far?.25:.16,h,.055,steel);
    if(w>4)for(let a=y+4;a<y+h;a+=far?16:4.1)rect(m,f,0,a,w,.15,.064,steel);
  }
  function tower(m,l,s,b,ff,y,far){
    const id=b.id,t=b.top,lp=id===83539,hotel=id===62095||id===263360;
    const colors=['#466674','#58736f','#5e686a','#3e5e74','#687881'];
    for(const [j,f] of ff.entries()){
      const w=f.w,h=t-y;
      if(lp||hotel||id===263749||id===263750||id===208493){
        curtain(m,f,y,h,id+j,lp?'#315565':hotel?'#566b72':id===208493?'#3e6978':'#406578',far);
        for(let a=t-1;a>y;a-=far?39:lp?24:13)rect(m,f,0,a,w,.58,.11,hotel?stone:steel);
        rect(m,f,0,t-3.2,w,3.25,.125,ink);
        if(!far)rect(l,f,0,t-1,w,.33,.15,lp?sea:gold);
        if(!far&&hotel&&w>24)label(s,f,0,t-1.9,.17,16,2.31,id===62095?'CORDIS':'ROYAL PLAZA HOTEL','',ink,gold);
      }else{
        bands(m,f,y,t,id+j,[id%2?'#b5a68f':'#b8bcb8',colors[id%5],steel],!far&&w>12&&w<46&&j%2===0,far);
        if(!far&&w>10)for(const dir of [-1,1])block(m,f,dir*(w/2-.48),y,.89,h,0,.23,id%2?stone:silver);
      }
    }
    if(!lp)return;
    // Flattened elliptical steel and glass crown with a double rim.
    const p=(a,v,r)=>[-155+Math.cos(a)*18.75*r,v,-2528+Math.sin(a)*17.8*r],N=far?16:32;
    for(let i=0;i<N;i++){
      const a=2*Math.PI*i/N,q=2*Math.PI*(i+1)/N;
      const cap=(target,v,r,h,R,c)=>target.quad(p(a,v,r),p(q,v,r),p(q,h,R),p(a,h,R),c);
      cap(m,t,1,t+3.1,.96,steel);
      if(!far)cap(l,t+1.25,1,t+1.95,1,sea);
      const rings=far?5:10;
      for(let j=0;j<rings;j++){
        const v=j*Math.PI/2/rings,h=(j+1)*Math.PI/2/rings,lo=t+3+18*Math.sin(v),hi=t+3+18*Math.sin(h),r=.96*Math.cos(v),R=.96*Math.cos(h);
        cap(m,lo,r,hi,R,i%2?'#4e818c':'#466b7d');
        if(!far){
          cap(m,lo,r+.004,lo+.14,r+.003,steel);
          l.quad(p(a,lo,r+.01),p(a+.018,lo,r+.01),p(a+.018,hi,R+.01),p(a,hi,R+.01),sea);
        }
      }
    }
  }
  function langham(m,l,s,b,ff,far,height){
    const atrium=b.id===79195,cordis=b.id===265426,t=b.top;
    for(const [j,f] of ff.entries()){
      const [x,,z]=f.at(0,0,0),w=f.w,y=atrium?20.9:height(x,z),h=t-y;
      const front=atrium?[2,5,7,9,11,22].includes(j):cordis?[13,21,23].includes(j):[4,6,7,8,9,10,11,12,13,14,15,16,18,30].includes(j);
      const cladding=cordis?'#74675c':'#605a54';
      // The atrium starts on the podium. Keep a single skin on both
      // Shanghai Street elevations, including the distant model.
      const base=atrium?y:y-.57;
      const a=cordis?y+9:y,bottom=cordis?t-4:t-11;
      if((cordis||atrium)&&w>3&&bottom>a){
        const sill=a+.1,head=bottom+.1;
        rect(m,f,0,base,w,sill-base,0,cladding);
        curtain(m,f,sill,head-sill,b.id+j,cordis?'#576b70':'#33566b',far);
        rect(m,f,0,head,w,t-head,0,cladding);
      }else rect(m,f,0,base,w,t-base,0,cladding);
      if(w<1.15)continue;
      if(cordis||atrium){
        rect(m,f,0,t-1.7,w,1.7,.11,steel);
        if(!far&&front&&atrium){
          const n=Math.max(1,Math.round(w/16)),dx=w/n;
          for(let i=0;i<n;i++){
            const u=i*dx-w/2;
            for(let k=0;k<3;k++){
              const v=a+k*(bottom-a)/3,top=v+(bottom-a)/3;
              beam(m,f,u,v,u+dx,top,.19,.46,steel);
              beam(m,f,u,top,u+dx,v,.2,.46,steel);
            }
          }
          for(let i=0;i<=n;i++)block(m,f,i*dx-w/2,y,.72,h,0,.61,silver);
          for(let a=t-9.8;a<t-1;a+=1.75)rect(m,f,0,a,w,.24,.12,stone);
          if(j===11||j===7)label(s,f,0,t-5.9,.78,24,5,'LANGHAM PLACE','',ink,gold);
        }
        if(atrium)continue;
      }
      // The Argyle Street corner has short facets. Wrap a continuous
      // arcade around the bend instead of dropping its small faces.
      if(!front||w<6){
        if(!atrium&&w>.3){
          rect(m,f,0,y-.2,w,6.16,.057,ink);
          rect(m,f,0,y+.38,w-.16,4.22,.081,blue,glass(Math.ceil(w/2),1,j));
          rect(m,f,0,y+6.25,w,Math.min(8,h-6.3),.088,'#474443');
          for(const a of [3.87,6.12,8.75,11.38,14.1])rect(m,f,0,y+a,w,.14,.16,stone);
          if(!far){
            block(m,f,0,y+4.62,w,.36,0,.57,steel);
            for(const a of [4.95,6.31,14.3])rect(l,f,0,y+a,w,.078,.19,gold);
            rect(m,f,0,y+.2,.087,4.42,.113,silver);
          }
        }
        continue;
      }
      const end=cordis?y+8.89:t;
      for(let a=y+4;a<end;a+=far?2.4:1.26)rect(m,f,0,a,w,.046,.075,'#302f2f');
      if(far)continue;
      const gate=cordis?j===21:[4,11,15,18,30].includes(j);
      const n=Math.max(1,Math.floor((w+1)/8)|1),pitch=w/n;
      for(let i=0;i<n;i++){
        const u=(i+.5-n*.5)*pitch;
        if(i===(n-1)/2&&gate){
          lobby(m,l,s,f,y,u,pitch-.12,cordis?'香港康得思酒店':'朗 豪 坊',cordis?'CORDIS • HONG KONG':'LANGHAM PLACE',ink,gold,1.39);
          continue;
        }
        block(m,f,u,y-.27,pitch-.12,6.62,0,.12,blue);
        for(let k=0;k<5;k++){
          const a=u+(k-2)*pitch/5;
          rect(m,f,a,y,pitch/5-.12,4.86,.14,ink);
          rect(m,f,a,y+.32,pitch/5-.22,3.02,.17,k%2?'#6c7772':'#385058');
          rect(l,f,a,y+3.55,pitch/5-.14,.12,.2,gold);
          rect(m,f,a,y+.2,pitch/5-.15,.51,.22,stone);
        }
        label(s,f,u,y+4.38,.26,pitch-.33,.96,['ATELIER','COFFEE','MODE','GALLERIA'][(i+j)%4],'',ink,cream);
        block(m,f,u,y+5.09,pitch,.24,.05,1.06,steel);
        rect(l,f,u,y+5.11,pitch-.06,.07,1.14,gold);
      }
      if(!cordis){
        const area=end-y-6.4;
        for(let d=-w/2+.35;d<w/2;d+=2.48)rect(m,f,d,y+6.4,.05,area,.09,ink);
        if(gate){
          const a=Math.min(w>18?w*.51:w*.53,17);
          block(m,f,0,y+6.23,a,area,0,.17,ink);
          label(s,f,0,y+6.42+area*.47,.21,a-.28,Math.min(3.89,area*.76),'朗 豪 坊','LANGHAM PLACE','#452f2d','#ffb867');
          for(const dir of [-1,1])rect(l,f,dir*(a/2-.09),y+6.4,.095,area,.23,gold);
        }
        if(w>16)for(const dir of [-1,1])banner(s,f,dir*(w/2-2.18),y+6.34,3.74,area-.17,.28,dir===1?0:2);
        else if(!gate)banner(s,f,0,y+6.34,Math.min(4.4,w-.2),area-.17,.28,0);
      }
    }
    if(!atrium)return;
    // Barrel skylight along the long axis of the podium.
    const f=plane(-139,-2443,.181,.983,26);
    const arch=(a,d)=>f.at(12*Math.sin(a),t+5.4*Math.cos(a),d);
    for(let i=0;i<14;i++){
      const a=(i-7)*Math.PI/14,q=(i-6)*Math.PI/14;
      m.quad(arch(a,-42),arch(q,-42),arch(q,42),arch(a,42),i%2?'#5f93a3':'#699baa');
      if(!far)for(let d=-42;d<42;d+=6)l.quad(arch(a,d),arch(q,d),arch(q,d+.26),arch(a,d+.26),gold);
    }
  }

  function moko(m,l,s,b,f,j,y,far){
    const w=f.w,h=b.top-y,t=b.top,station=b.id===208122;
    const annex=b.p.length<10;
    const front=station?j===17:annex?j===0:[25,51,54,63,64,66,67,68,71,72].includes(j);
    rect(m,f,0,y-.72,w,h+.72,0,station?'#9da7aa':'#80776d');
    if(w<1)return;
    if(station){
      bands(m,f,y,t,j,[silver,blue,steel],front,far);
      if(front&&!far)lobby(m,l,s,f,y,0,13,'旺角東站','MONG KOK EAST STATION',ink,cream);
      return;
    }
    const podium=y+Math.min(12,h*.36);
    rect(m,f,0,podium,w,t-podium-.95,.045,'#465c60',glass(Math.max(1,Math.round(w/3)),6,j));
    for(let a=podium;a<t-.4;a+=far?8:4){
      rect(m,f,0,a,w,.62,.14,steel);
      rect(m,f,0,a-.33,w,.25,.14,ink);
    }
    rect(m,f,0,t-1,w,1,.11,'#ceb692');
    if(!front||far){
      if(w>1.4)rect(m,f,0,y+.39,w-.19,podium-y-1,.085,blue,glass(Math.ceil(w/2.5),2,j));
      return;
    }
    // Undulating fins echo the retail entrance along Luen Wan Street.
    for(let x=-w/2+.4;x<w/2;x+=1.98){
      let off=.43+.25*Math.sin(x*.42);
      block(m,f,x,podium+.14,.21,t-podium-.25,.08,off,stone,silver);
      rect(l,f,x,podium+.19,.077,4.25+2.7*Math.cos(x*.41),.096+off,gold);
    }
    const hotel=j===25;
    const key=annex||[25,54,66,67,71].includes(j);
    if(key){
      const bw=Math.min(w-.82,23);
      block(m,f,0,y+6.14,bw,5.33,0,.51,'#332e32');
      label(s,f,0,y+8.82,.55,bw-.3,5.02,hotel?'帝 京 酒 店':'M O K O',hotel?'ROYAL PLAZA HOTEL':'新 世 紀 廣 場','#332e32',cream);
      for(const d of [-1,1])rect(l,f,0,y+8.77+2.6*d,bw,.079,.61,gold);
    }
    if(w>20){
      for(const dir of [-1,1]){
        const a=w*.25;
        lobby(m,l,s,f,y,dir*a,w*.47,dir<0?'旺角東站':'新世紀廣場',dir<0?'MONG KOK EAST STATION':'MOKO',dir<0?'#243b56':'#412f3c',cream);
        if(w>34)banner(s,f,dir*(w*.5-3.6),y+6,5.9,10.8,.89,dir===1?3:2);
      }
    }else lobby(m,l,s,f,y,0,w-.42,'新世紀廣場','MOKO',ink,gold);
  }
  const shopMix=[
    ['數碼影音','AUDIO • VIDEO','#17416c'],['鏡頭專門店','CAMERA',ink],
    ['潮流服飾','FASHION',red],['精品廊','ACCESSORIES','#763353'],
    ['運動專門店','SPORTS',ink],['唱片行','RECORDS','#763353'],
    ['咖啡工房','COFFEE','#513831'],['冰室','CAFE',jade],
    ['鐘錶珠寶','WATCHES','#442c32'],['眼鏡公司','OPTICAL','#193650']
  ];
  function commerce(m,l,s,id,f,j,y,t,far){
    const [panels,cn,en,bg,c]=retail[id],w=f.w,h=t-y,main=panels.includes(j);
    const hotel=id===247285,market=id===228528||id===277166,allied=id===174821,pioneer=id===228870;
    const pc=id===225903||id===107920||id===226377,record=id===166495,top=id===71707;
    const base=Math.min(y+(hotel?10:16),t);
    const wall=market?'#c78058':pioneer?'#c7aca3':record?'#b68069':allied?'#9db4bd':id%2?stone:steel;
    rect(m,f,0,y-.63,w,base-y+.63,0,wall);
    if(t>base)bands(m,f,base,t,id,[hotel?'#c2afa3':stone,hotel?'#384e5a':blue,silver],main,far,hotel?3.2:3.1);
    if(w<1.2)return;
    const bandsY=base-y-6;
    rect(m,f,0,y+5.99,w,bandsY,.055,market?'#765e50':pioneer?'#47555f':id%2?'#4a616a':'#385766',glass(Math.ceil(w/2.6),2,id));
    rect(m,f,0,base-.48,w,.5,.14,wall);
    if(!main||w<5||h<6.5||far){
      rect(m,f,0,y+.4,w-.24,Math.min(h-.5,4.7),.04,ink,glass(Math.ceil(w/2),1,id));
      if(main)rect(m,f,0,y+4.22,w,1.4,.16,bg);
      return;
    }
    if(market)for(let a=y+6.3;a<base-.33;a+=.69)rect(m,f,0,a,w,.26,.18,stone);
    if(pc||pioneer||top||allied)for(let a=-w/2;a<w/2;a+=2.04){
      block(m,f,a,y+6,.19,bandsY,.04,.21,silver);
      rect(l,f,a,y+6,.055,bandsY*.9,.27,pc?sea:gold);
    }
    const n=Math.max(1,Math.round(w/7.5)|1),pitch=w/n;
    for(let i=0;i<n;i++){
      const u=pitch*(i+.5-n*.5);
      if(i===(n-1)/2){
        lobby(m,l,s,f,y,u,pitch,cn,en,bg,c);
        continue;
      }
      const a=pc?(i<2?i:4):record?[5,0,3,1,8][i%5]:hotel?6+i%2:market?7:(i+id)%10;
      const unit=shopMix[a];
      shop(m,l,s,f,u,y,pitch,...unit,cream,a===6||a===7);
      if(a<2||a===4||a===2){
        const pic=display(a<2?'electronics':a===4?'sport':'ladies',0,-2500,i);
        for(const dir of [-1,1]){
          const p=u+dir*pitch*.319,hw=pitch*.157;
          s.quad(pic,[f.at(p-hw,y+.54,.255),f.at(p+hw,y+.54,.255),f.at(p+hw,y+2.46,.255),f.at(p-hw,y+2.46,.255)]);
        }
      }
      rect(m,f,u,y+4.1,pitch-.08,1.87,.15,ink);
      for(let k=0;k<4;k++)rect(m,f,u+(k-1.5)*pitch/4,y+4.26,pitch/4-.12,1.44,.2,blue);
    }
    const v=y+6.15,bw=Math.min(w-.45,market?14:hotel?19:15),bh=Math.min(bandsY-.48,3.6);
    const a=(bandsY-bh)*.46;
    block(m,f,0,v+a-.18,bw,bh+.29,.06,.31,bg,steel);
    label(s,f,0,v+a+bh/2,.405,bw-.26,bh,cn,en,bg,c);
    for(const dir of [-1,1]){
      if(w>21&&bandsY>=6.8)banner(s,f,dir*(w/2-2.25),v,3.8,bandsY-.48,.42,pc?1:record?4:2);
      rect(l,f,0,v+a+dir*(bh/2+.08)+bh/2,bw,.067,.43,c);
      if(pioneer||allied||record||hotel)
        block(m,f,dir*(bw/2+.24),y+6,.22,bandsY,.19,.31,hotel?brass:silver);
    }
    if(j===panels[0]&&w>10&&!market&&!hotel&&!top)blade(m,l,s,f,-w/2+.9,y+5.25,cn,bg,c);
  }
  // Through verandahs, roof ridge and cross gables at the former school.
  function tiled(m,f,y,w,len,rise,color){
    for(const a of [-1,1]){
      const d=a<0?0:-len;
      m.tri(f.at(-w/2,y,d),f.at(w/2,y,d),f.at(0,y+rise,d),cream);
      m.quad(f.at(a*(w/2+.21),y,0),f.at(a*(w/2+.21),y,-len),f.at(0,y+rise,-len),f.at(0,y+rise,0),color);
    }
    block(m,f,0,y+rise-.07,.25,.22,-len,len,color);
  }
  function heritage(m,l,s,b,ff,far,height){
    const lui=b.id===159834,t=b.top-(lui?0:2.74),slate='#9b4833';
    if(lui){
      // The survey polygon follows the recessed shop, while the upper
      // balconies round the junction above the pavement.
      const p=[[-513.9,-3192.64],[-513.35,-3189.4],[-512.86,-3187.1],[-512.18,-3185.28],[-511.49,-3184.22]];
      const base=height(-513,-3189),step=(t-base)/4;
      for(let i=1;i<p.length;i++){
        const [a,b]=p[i-1],[x,z]=p[i],w=Math.hypot(x-a,z-b);
        const f=plane((a+x)/2,(b+z)/2,(b-z)/w,(x-a)/w,w);
        for(let floor=1;floor<=4;floor++){
          const y=base+step*floor;
          ledge(m,f,0,y,w,.22,stone,-4.5);
          rect(m,f,0,y-.43,w,.62,.14,cream);
          rect(m,f,0,y+.92,w,.16,.12,cream);
          if(far)continue;
          if(floor<4)block(m,f,-w*.48,y,.17,step,0,.18,cream);
          for(let u=-w/2+.12;u<w/2;u+=.25)rect(m,f,u,y,.086,.94,.09,cream);
        }
      }
      const sign=plane(-513.35,-3188.8,-.967,.255,6.2);
      if(!far){
        block(m,sign,0,base+step-.89,6.2,1.04,-.15,.32,jade);
        label(s,sign,0,base+step-.36,.21,6,1,'雷 生 春 堂','LUI SENG CHUN',jade,cream);
        block(m,sign,0,t-.3,5.7,1.42,-.15,.32,cream);
        label(s,sign,0,t+.41,.21,5.35,1.31,'雷 生 春','',cream,red);
      }
    }else{
      tiled(m,ff[22],t,14.1,42,2.74,slate);
      for(const j of [3,11,19])tiled(m,ff[j],t,8.58,13.29,1.98,slate);
      for(let i=0;i<3;i++){
        const v=-6-i*14;
        block(m,ff[22],2.14,t+1,1.46,2.49,v,1.04,stone);
        block(m,ff[22],2.14,t+3.31,1.66,.22,v-.08,1.23,cream);
      }
    }
    for(const [j,f] of ff.entries()){
      const [x,,z]=f.at(0,0,0),y=height(x,z),w=f.w,h=t-y,n=lui?4:3;
      const balcony=lui?true:[7,15,20,21].includes(j);
      rect(m,f,0,y-.63,w,h+.63,0,lui?'#ecdbaf':'#dfc59c');
      rect(m,f,0,t-.29,w,.34,.15,lui?cream:slate);
      if(w<1.55)continue;
      const cols=Math.max(1,Math.round(w/(lui?3.53:2.86))),a=w/cols;
      for(let i=0;i<n;i++){
        const dy=h/n,v=y+i*dy;
        rect(m,f,0,v+.06,w,.22,.11,cream);
        for(let k=0;k<cols;k++){
          const u=(k+.5-cols/2)*a,bw=a*(balcony?.88:.53);
          rect(m,f,u,v+(balcony?.22:.72),bw,dy-(balcony?.53:1.29),.035,balcony?'#544b3d':jade);
          if(far)continue;
          rect(m,f,u,v+.72,bw*.72,dy-1.24,.054,'#223e41');
          for(let p=-1;p<=1;p++)rect(m,f,u+p*bw*.28,v+.74,.051,dy-1.3,.077,stone);
          rect(m,f,u,v+dy-1.1,bw*.85,.06,.08,cream);
          rect(l,f,u,v+dy-.83,bw*.58,.12,.088,gold);
          if(!balcony){
            block(m,f,u,v+.57,bw+.29,.15,0,.28,cream);
            for(const dir of [-1,1])block(m,f,u+dir*(bw/2+.06),v+.69,.15,dy-1.1,0,.16,cream);
          }
        }
        if(!far&&balcony){
          block(m,f,0,v-.12,w,.27,0,.45,cream);
          if(i>0){
            block(m,f,0,v+.81,w,.14,0,.39,cream);
            for(let u=-w/2+.2;u<w/2;u+=.39)rect(m,f,u,v+.1,.106,.76,.31,cream);
          }
          for(let k=0;k<=cols;k++)block(m,f,(k-cols/2)*a,v,.33,dy,0,.34,cream);
        }
      }
      if(far)continue;
      if(lui&&[0,1,3].includes(j)){
        block(m,f,0,t-.31,w,1.09,0,.19,cream);
        label(s,f,0,y+3.6,.58,w-.5,1.01,'香港浸會大學中醫藥學院','LUI SENG CHUN',jade,cream);
        label(s,f,0,t+.49,.29,4.8,1.28,'雷 生 春','',cream,red);
      }else if(!lui&&(j===3||j===11||j===22)){
        block(m,f,0,y+2.86,w,.14,0,.8,slate);
        label(s,f,0,y+3.58,.27,Math.min(w,7),1.09,'旺角警署','MONG KOK POLICE STATION','#213b59',cream);
      }
    }
  }

  // Bounds in the same rotated frame as each pitch. Include a narrow
  // run-off margin so canopies and shrub clumps stay off the touchlines.
  function onPitch(x,z){
    if(z< -3200){
      const u=x-300,v=z+3334;
      return Math.abs(.925*u-.38*v)<60&&Math.abs(.38*u+.925*v)<40;
    }
    const u=x-243,v=z+2483,a=x-296,b=z+2470;
    return Math.abs(.982*u-.188*v)<22.6&&Math.abs(.188*u+.982*v)<36.3||
      Math.abs(.982*a-.188*b)<16.5&&Math.abs(.188*a+.982*b)<9.5;
  }
  function macCourts(m,far){
    for(const football of [true,false]){
      const f=football?plane(243,-2483,.188,.982,40):plane(296,-2470,.188,.982,28);
      const t=football?6.27:6.44,a=football?18.6:13,b=football?32.5:6.9;
      const line=(x,z,w,d,c=cream,h=t+.03)=>ledge(m,f,x,h,w,z+d/2,c,z-d/2);
      line(0,0,a*2+1.6,b*2+1.6,football?'#51856e':'#397580',t);
      for(const dir of [-1,1]){
        line(0,b*dir,2*a,.13);line(a*dir,0,.13,2*b);
        if(football){
          line(0,(b-7)*dir,15,.134);
          for(const side of [-1,1]){
            line(side*7.5,(b-3.5)*dir,.129,7);
            block(m,f,side*2.55,t,.11,2.07,b*dir,.11,silver);
          }
          block(m,f,0,t+2,5.2,.11,b*dir,.11,silver);
        }else{
          line((a-2.4)*dir,0,4.8,4,'#bc6546');
          block(m,f,dir*(a+.38),t,.083,3.5,0,.09,steel);
          block(m,f,dir*a,t+2.85,.12,1,-.7,1.4,silver);
        }
      }
      line(0,0,football?2*a:.14,football?.14:2*b);
      if(far)continue;
      const radius=football?5.2:1.9;
      const p=(i,r)=>f.at(r*Math.cos(i*Math.PI/16),t+.048,r*Math.sin(i*Math.PI/16));
      for(let i=0;i<32;i++)m.quad(p(i,radius),p(i,radius+.15),p(i+1,radius+.15),p(i+1,radius),cream);
    }
  }
  function mac(m,l,s,id,f,j,y,t,far){
    const w=f.w,arena=id===108285;
    if(!arena){
      rect(m,f,0,y-.49,w,t-y+.49,0,steel);
      if(j===6){
        rect(m,f,0,y,w,t-y-1,.08,ink);
        for(let i=0;i<6;i++){
          const v=y+i*.55,d=2.5-i*.4;
          rect(m,f,0,v,w,.52,d,i%2?'#5c8386':'#79a7a4');
          ledge(m,f,0,v+.52,w,d,steel,d-.42);
        }
        ledge(m,f,0,t,w,2.7,silver);
        rect(m,f,0,t-.4,w,.42,2.7,jade);
      }
      if(j===2&&!far)label(s,f,0,y+4,.17,12,2.65,'麥花臣遊樂場','MACPHERSON PLAYGROUND',jade,cream);
      return;
    }
    rect(m,f,0,y-.54,w,t-y+.54,0,'#61594f');
    rect(m,f,0,y+.19,w,7.3,.047,blue,glass(Math.ceil(w/2),2,id));
    for(let k=0;k<4;k++)rect(m,f,0,t-2.1-k*3.9,w,.29,.15,steel);
    if(far||w<3)return;
    for(let a=-w/2+.7;a<w/2;a+=2.2){
      const base=9.4+1.84*Math.cos(a*.37);
      rect(m,f,a,y+base,.84,t-y-base,.18,Math.abs(a)%4>2?stone:brass);
      rect(l,f,a,y+base,.086,t-y-base,.22,gold);
    }
    if(j===5){
      lobby(m,l,s,f,y,0,14,'麥花臣場館','MACPHERSON STADIUM',ink,cream);
      block(m,f,0,y+9,23,4.86,.13,.33,ink);
      label(s,f,0,y+11.44,.49,22.6,4.68,'麥花臣場館','MACPHERSON STADIUM',ink,cream);
      for(const dir of [-1,1])banner(s,f,14.7*dir,y+1.24,4.95,12.62,.4,4);
    }
  }
  function forest(m,l,s,id,f,j,y,t,far){
    const w=f.w,h=t-y;
    rect(m,f,0,y-.64,w,h+.64,0,'#353e38');
    if(w<1.22)return;
    rect(m,f,0,y+.36,w,h-1.1,.036,blue,glass(Math.ceil(w/2.5),Math.ceil(h/4),id+j));
    for(const v of [5,10,15,20]){
      if(v+.7>h)continue;
      block(m,f,0,y+v,w,.67,.03,far?.1:.54,'#866044',stone);
      if(!far)rect(l,f,0,y+v,w,.093,.612,gold);
      for(let i=0;i<3;i++)rect(m,f,0,y+v+.21*i,w,.045,.61,'#4d3d29');
    }
    if(far)return;
    for(let u=-w*.5+.32;u<w*.5;u+=2.14){
      block(m,f,u,y,.14,h,0,.22,ink);
      const off=Math.cos(u*1.7);
      for(let v=10;v<h-1;v+=5){
        const light=Math.cos(v+u);
        block(m,f,u,y+v+.64,2.03,.51+.14*off,.22,.32,light>.2?'#4b6938':'#3b5134');
        if(light<.2)rect(m,f,u,y+v-.03,.55,.91,.62,'#4d6c40');
      }
    }
    if(w<4) return;
    for(let u=-w/2+1.65;u<w/2;u+=3.22){
      rect(m,f,u,y+.24,2.81,3.75,.25,ink);
      const a=display('sport',130,-2500,Math.abs(Math.round(u)));
      s.quad(a,[f.at(u-1.3,y+.66,.28),f.at(u+1.3,y+.66,.28),f.at(u+1.3,y+3.42,.28),f.at(u-1.3,y+3.42,.28)]);
    }
    if(id===189920&&j===3||id===189922&&[0,2,9,14].includes(j)){
      lobby(m,l,s,f,y,0,Math.min(10,w-.35),'THE FOREST','17 NELSON STREET',ink,cream);
      const bw=Math.min(w,16);
      block(m,f,0,y+6.42,bw,2.95,.36,.31,'#283931');
      label(s,f,0,y+7.92,.72,bw,2.74,'THE FOREST','','#283931',cream);
    }
  }

  function pitch(m,l,far){
    const f=plane(300,-3334,.38,.925,110);
    const marking=(x,z,w,d,c=cream,h=8.03)=>ledge(m,f,x,h,w,z+d/2,c,z-d/2);
    for(let i=0;i<12;i++)marking(-49.5+9*i,0,9,70,i%2?'#538553':'#4a804f',8);
    for(const dir of [-1,1]){
      marking(0,dir*32,104,.21);marking(dir*52,0,.21,64);
      for(const [a,b] of [[16.5,20],[5.5,9]]){
        marking(dir*(52-a),0,.21,b*2);
        for(const j of [-1,1])marking(dir*(52-a/2),j*b,a,.21);
      }
      block(m,f,dir*52,10.46,.15,.15,-3.66,7.32,silver);
      for(const j of [-1,1])block(m,f,dir*52,8,.15,2.5,j*3.66,.16,silver);
      if(!far)for(const side of [-1,1]){
        const x=dir*57,z=side*34;
        block(m,f,x,7,.5,22,z,.5,steel);
        block(m,f,x,28,6,2.15,z,.32,ink);
        for(let i=0;i<7;i++)for(let j=0;j<2;j++)
          rect(l,f,x+(i-3)*.82,28.14+j,.7,.77,z+(side===1?-.05:.36),cream);
      }
    }
    marking(0,0,.24,64);
    if(far)return;
    const ring=(i,r)=>f.at(r*Math.cos(i*Math.PI/16),8.05,r*Math.sin(i*Math.PI/16));
    for(let i=0;i<32;i++)m.quad(ring(i,9),ring(i,9.22),ring(i+1,9.22),ring(i+1,9),cream);
  }
  function stadium(m,l,s,id,f,j,y,t,far){
    const w=f.w,inner=stands[id].includes(j);
    if(inner){
      const a=t-3.03;
      rect(m,f,0,y-.58,w,t-y+.58,0,ink);
      for(let i=0;i<9;i++){
        const v=8.21+i*(a-8)/9,d=(9-i)*.67;
        rect(m,f,0,v-.86,w,.97,d,i%3===0?'#6595a6':'#487891');
        ledge(m,f,0,v,w,d,'#a4c7d2',d-.68);
        if(!far)for(let k=-w/2+2;k<w/2;k+=8)rect(m,f,k,v-.85,.8,.96,d+.02,stone);
      }
      m.quad(f.at(-w/2,t-.38,0),f.at(w/2,t-.38,0),f.at(w/2,t+.69,7),f.at(-w/2,t+.69,7),silver);
      rect(m,f,0,t+.34,w,.46,7,silver);
      if(!far)for(let u=-w/2;u<w/2;u+=4.35){
        const side={at:(x,v,d)=>f.at(u+d,v,x)};
        beam(m,side,0,t-1.5,7,t+.65,0,.22,steel);
        rect(l,f,u+1,t+.39,1.85,.14,7.04,cream);
      }
      return;
    }
    rect(m,f,0,y-.54,w,t-y+.54,0,'#8b9895');
    rect(m,f,0,t-.8,w,.82,.12,blue);
    if(far||w<1.32)return;
    for(let a=y+3.72;a<t-.91;a+=.47)rect(m,f,0,a,w,.19,.1,silver);
    if(id===240146&&j===0){
      for(let i=0;i<9;i++){
        const u=(i-4)*w/9;
        rect(m,f,u,y-.18,w/9-.21,3.95,.12,ink);
        for(let k=-7;k<=7;k++)rect(m,f,u+k*.32,y,.07,3.21,.19,steel);
        block(m,f,u-w/18,y-.4,.31,4.53,0,.34,silver);
        label(s,f,u,y+3.39,.28,3.4,.71,'入口  '+(i+1),'','#275075',cream);
      }
      block(m,f,0,y+3.86,w,.24,.09,1.29,blue);
      rect(l,f,0,y+3.9,w,.09,1.41,sea);
      block(m,f,0,y+4.23,23,3.59,.17,.23,blue);
      label(s,f,0,y+6,.45,21,3.45,'旺 角 大 球 場','MONG KOK STADIUM','#21445d',cream);
      for(const a of [-15,15])for(let k=0;k<5;k++)
        beam(m,f,a-2+k,y+4.2,a+k,y+7.83,.22,.48,k%2?blue:sea);
    }
  }
  function bird(m,l,s,f,j,y,t,far){
    const w=f.w;
    rect(m,f,0,y-.6,w,t-y+.6,0,'#dee0cb');
    rect(m,f,0,t-.72,w,.72,.15,jade);
    if(far||w<2)return;
    const n=Math.ceil(w/3.3),a=w/n;
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*a;
      rect(m,f,u,y+.3,a-.46,3.02,.045,'#344d44');
      block(m,f,u-a/2,y-.21,.22,3.98,0,.23,red);
      rect(l,f,u,y+3.15,a-.6,.09,.078,gold);
      for(let k=-1;k<=1;k++){
        const x=u+k*.66,v=y+1.33+Math.sin(i+k)*.32;
        for(let b=-2;b<=2;b++)rect(m,f,x+.093*b,v,.028,.73,.13,brass);
        for(const d of [0,.61])rect(m,f,x,v+d,.48,.082,.16,stone);
        rect(m,f,x,v+.73,.026,2.41-v+y,.13,brass);
      }
    }
    block(m,f,0,y+3.46,w,.28,0,.57,jade);
  }
  function gardenGate(m,l,s,height,far){
    const x=368.4,z=-3259.3,f=plane(x,z,-.91,-.415,8),y=height(x,z);
    // Open circular portal, piers, flared hip tiles and ridge caps.
    for(const dir of [-1,1]){
      block(m,f,dir*2.65,y-1,1.85,5.3,-.15,.41,cream);
      block(m,f,dir*1.97,y-.51,.27,4.9,0,.37,red);
      block(m,f,dir*2.68,y-.72,1.98,1.48,0,.49,stone);
      if(!far)for(let i=-3;i<=3;i++)rect(m,f,dir*2.8+i*.12,y+1.15,.05,2.11,.32,jade);
      for(let i=0;i<12;i++){
        const P=(k,r)=>f.at(dir*r*Math.sin(k*Math.PI/24),y+2.02+r*Math.cos(k*Math.PI/24),.42);
        m.quad(P(i,1.64),P(i,1.92),P(i+1,1.92),P(i+1,1.64),jade);
      }
    }
    block(m,f,0,y+3.9,7.36,.99,-.28,.73,cream);
    block(m,f,0,y+4.88,7.79,.29,-.75,1.79,jade);
    for(const dir of [-1,1])for(let i=-4;i<4;i++){
      const P=(k,r)=>f.at(k*(r?.83:1),y+(r?6.34:5)+Math.pow(k/4,4)*.69,dir*(r?.07:1.21));
      m.quad(P(i,0),P(i+1,0),P(i+1,1),P(i,1),i%2?'#396358':'#32574e');
    }
    if(!far)label(s,f,0,y+4.42,.51,5.13,.98,'園圃街雀鳥花園','YUEN PO STREET BIRD GARDEN',jade,gold);
  }
  function tenement(m,f,id,y,t,far){
    const w=f.w,h=t-y,paint=['#bdab92','#afaa96','#a0b4ac','#b6b6ac','#bb9786'][id%5];
    rect(m,f,0,y-.61,w,h+.61,0,paint);
    if(h<4.59||w<1)return;
    const n=Math.max(1,Math.round((h-4.1)/3.15)),pitch=(h-4.1)/n,cols=Math.ceil(w/2.74);
    rect(m,f,0,y+4.2,w*.96,h-4.44,.022,blue,glass(cols,n,id));
    if(far)return;
    for(let i=0;i<n;i++){
      const v=y+4.12+pitch*i;
      rect(m,f,0,v,w,.82,.055,paint);
      rect(m,f,0,v+.84,w,.097,.07,silver);
      if(w>4&&i%2===0){
        const u=((i+id)%cols+.5)*w/cols-w/2;
        rect(m,f,u,v+.13,.79,.58,.086,'#e3dacc');
        rect(m,f,u-.08,v+.21,.43,.39,.12,'#647179');
      }
    }
    for(let i=1;i<cols;i++)rect(m,f,i*w/cols-w/2,y+4,.22,h-4,.058,paint);
    rect(m,f,0,t-.41,w,.45,.09,cream);
  }

  function elevation(m,l,s,b,height,far){
    const id=b.id,ff=faces(b.p),t=b.top;
    const cap=id===159608?t-2.74:t;
    roof(m,b,cap,id===159608?'#8d4230':'#8e9190');
    for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,b.basePD-.56,f.w,cap-b.basePD+.56,0,stone);
    if(towers.has(id))return tower(m,l,s,b,ff,id===83539?20.9:id===238663?20.4:b.basePD,far);
    if(id===79195||id===224041||id===265426)return langham(m,l,s,b,ff,far,height);
    if(id===159608||id===159834)return heritage(m,l,s,b,ff,far,height);
    if(id===257024)macCourts(m,far);
    if(id===240146)pitch(m,l,far);
    if(id===159373)gardenGate(m,l,s,height,far);
    for(const [j,f] of ff.entries()){
      const [x,,z]=f.at(0,0,0),y=b.base>2||id===208122?b.basePD:height(x,z);
      if(t<=y)continue;
      if(y>b.basePD+.48)rect(m,f,0,b.basePD-.36,f.w,y-b.basePD,.001,stone);
      if(mtr[id]){
        const ref=id===154667&&j===3?['C2',3]:mtr[id],pe=id===154667||id===148881||id===159540;
        HKYauModels.subway(m,l,s,f,j,y,t-y,ref,far,pe?'太子':'旺角',pe?'Prince Edward':'Mong Kok');
      }else if(facing[id]!==undefined)shanghai(m,l,s,f,j,y,t,id,far);
      else if(stands[id])stadium(m,l,s,id,f,j,y,t,far);
      else if(id===257024||id===108285)mac(m,l,s,id,f,j,y,t,far);
      else if(id===189922||id===189920)forest(m,l,s,id,f,j,y,t,far);
      else if(id===159373)bird(m,l,s,f,j,y,t,far);
      else if(id===266496||id===208122)moko(m,l,s,b,f,j,y,far);
      else if(id===146265){
        bands(m,f,y-.45,t,id,[stone,blue,cream],j===10,far);
        if(j===10&&!far)lobby(m,l,s,f,y,0,12,'旺角警署','MONG KOK POLICE STATION','#183a56',cream);
      }else if(retail[id])commerce(m,l,s,id,f,j,y,t,far);
      else tenement(m,f,id,y,t,far);
    }
  }
  function batch(g,s,height,far=false){
    let m,l;
    return {draw(b){
      if(!replaces(b))return false;
      m??=shell('旺角 · 建築',g,'rooms');
      l??=shell('旺角 · 夜燈',g);
      elevation(m,l,s,b,height,far);
      return true;
    },finish(){m?.finish();if(!far)l?.finish('night');}};
  }
  return {batch,replaces,owns,exit,display,tile,onPitch};
})();
