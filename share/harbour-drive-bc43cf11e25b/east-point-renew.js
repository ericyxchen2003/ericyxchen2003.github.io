// Survey building ID -> retail strip and indices of street-facing walls.
// Trim only these frontages. Rear courts and service lanes have plain walls.
window.HKEastPointRenew=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry,{frame,beam}=HKWestRidges;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const {windows,lantern}=HKMidFive;
  const rows=new Map([
    [14001015,[18,3]],[14001420,[4,1]],[14022074,[6,5]],[14022075,[6,6]],[14026299,[13,2]],
    [14045965,[6,1]],[14046196,[12,0]],[14046668,[4,1]],[14046795,[10,13]],[14047243,[12,0,1]],
    [14048098,[12,0,1]],[14049532,[10,3]],[14049592,[11,3]],[14049767,[4,1]],[14050453,[15,9]],
    [14050466,[17,5,6]],[14052907,[8,0]],[14053026,[8,1]],[14053072,[8,0]],[14053079,[8,0]],
    [14053080,[8,0]],[14053140,[8,0]],[14057668,[16,0,3]],[14058207,[1,2]],[14059268,[12,5]],
    [14059325,[12,4]],[14059328,[12,4]],[14059329,[12,4]],[14059330,[12,4]],[14059331,[12,4]],
    [14060843,[4,3]],[14060883,[14,2]],[14060884,[4,1]],[14060888,[4,1]],[14060892,[4,3]],
    [14066944,[3,14,15]],[14068924,[3,4]],[14068925,[3,14]],[14069325,[16,7]],[14069328,[15,0,5,6]],
    [14069329,[17,1,2]],[14069385,[17,0]],[14069386,[15,8]],[14073213,[16,1]],[14073214,[16,2]],
    [14080730,[6,0,1,2]],[14080731,[11,1]],[14080732,[6,0,1]],[14080795,[11,7]],[14080797,[11,7]],
    [14080798,[11,15]],[14080800,[13,0]],[14081833,[12,2]],[14081835,[13,8]],[14081837,[6,0]],
    [14084366,[4,0]],[14084370,[4,4]],[14084372,[4,4]],[14084373,[4,4]],[14084374,[4,4]],
    [14084375,[4,2]],[14084428,[14,2,3,4]],[14084429,[4,5]],[14084430,[4,2]],[14084582,[4,0]],
    [14090998,[11,5]],[14091001,[11,0]],[14091002,[11,0]],[14091003,[11,0]],[14091004,[11,0]],
    [14091005,[11,0]],[14091006,[11,0]],[14091007,[11,0]],[14092270,[11,1,2]],[14092271,[13,0]],
    [14092272,[13,0]],[14092320,[11,0]],[14093950,[12,1]],[14093951,[11,5]],[14095595,[13,6]],
    [14096497,[16,10]],[14099467,[10,0]],[14100599,[8,0]],[14100602,[16,2]],[14101071,[18,0]],
    [14101126,[6,0,2]],[14104621,[7,0]],[14104622,[7,0]],[14104623,[7,2]],[14104624,[6,4]],
    [14104625,[7,2]],[14104626,[6,7]],[14104627,[6,4]],[14104628,[6,5]],[14104746,[6,6]],
    [14104747,[6,6]],[14104748,[7,2]],[14104749,[7,1]],[14104752,[7,1]],[14104754,[6,1]],
    [14104755,[16,0]],[14104759,[6,1]],[14104815,[17,9]],[14104817,[17,3]],[14104821,[7,0]],
    [14108270,[11,7]],[14109969,[9,2]],[14115869,[3,3]],[14115874,[0,9]],[14115875,[3,19]],
    [14115939,[1,9,17,18]],[14115941,[0,0]],[14115942,[3,0]],[14116001,[1,0]],[14116002,[1,0]],
    [14116005,[13,0]],[14119358,[4,1]],[14136387,[4,0]],[14144768,[9,7]],[14144948,[9,3]],
    [14175314,[7,2,4]],[14175539,[13,1,2]],[14175737,[14,6]],[14176635,[10,0]],[14176672,[7,0,1]],
    [14176844,[15,1,2]],[14176846,[16,1]],[14176878,[13,0]],[14176879,[4,3,4,5]],[14176881,[4,1]],
    [14177073,[13,3]],[14177077,[5,3]],[14177083,[4,0,2]],[14177085,[13,0]],[14177253,[15,9]],
    [14177254,[6,1]],[14177285,[15,8]],[14177287,[13,3]],[14177290,[15,8]],[14177291,[15,9]],
    [14177292,[16,1]],[14177294,[4,1]],[14177517,[13,10]],[14177920,[11,0]],[14177921,[11,0]],
    [14177931,[11,5]],[14178366,[11,7]],[14178372,[13,0,1,9,10]],[14178374,[13,0]],[14178376,[13,1]],
    [14178575,[7,0]],[14178618,[7,9,10]],[14178620,[6,1,11]],[14179105,[6,0,2]],[14179666,[18,6,7]],
    [14179667,[8,0]],[14179673,[8,0]],[14179674,[18,0]],[14180524,[8,0]],[14180527,[18,5]],
    [14180529,[8,0]],[14186820,[13,1]],[14190146,[12,0]],[14190147,[12,2]],[14190148,[6,9,10]],
    [14190359,[4,6]],[14216181,[13,0]],[14231323,[4,1]],[14231598,[8,2,8]],[14231800,[17,1]],
    [14231818,[16,0]],[14231920,[11,1]],[14231924,[12,0]],[14231997,[17,1]],[14232000,[16,3]],
    [14232699,[11,8]],[14234495,[7,2,4]],[14234565,[16,1]],[14241800,[11,0]],[14241801,[11,0]],
    [14241802,[11,0]],[14241987,[11,0]],[14241988,[11,0]],[14241989,[10,6]],[14241990,[11,0]],
    [14241991,[10,9]],[14241992,[11,0]],[14245679,[9,7]],[14245876,[9,1]],[14247828,[0,0]],
    [14248222,[11,5]],[14248227,[11,1,3]],[14248419,[13,1]],[14248421,[13,3]],[14248429,[18,1]],
    [14256723,[9,9]],[14265036,[4,5]],[14267303,[9,0]],[14268889,[4,4]],[14275537,[17,1,2]],
    [14281981,[4,3]],[14281982,[4,2]],[14281983,[4,3]],[14288979,[13,2]],[14288980,[13,5]],
    [14319681,[16,3]],[14320663,[9,22,26,36,44,46]],[14337563,[1,1]],[14337564,[1,0,1]],[14341868,[16,6]]
  ]);
  const owns=id=>rows.has(id);
  function batch(g,s,l,height,far){
    let mesh;
    return {
      draw(b){
        if(b.foundation||!owns(b.id))return false;
        mesh??=shell('東角街廓',g,'rooms');
        draw(b,g,s,l,height,far,mesh);
        if(far)draw(b,null,null,l,height,false);
        return true;
      },
      finish(){mesh?.finish();}
    };
  }
  const food=[['雲吞麵','NOODLES'],['茶冰室','BING SUTT'],['魚蛋粉','FISH BALLS'],['燒味','ROASTS'],['甜品','DESSERT'],['小炒','KITCHEN']];
  const mode=[['時裝','ATELIER'],['腕錶','HOURS'],['香水','PARFUM'],['花藝','FLEUR'],['眼鏡','OPTICAL'],['皮具','LEATHER']];
  const night=[['唱片','VINYL'],['珈琲','COFFEE'],['居酒屋','SAKE'],['書店','BOOKS'],['照相','STUDIO'],['冰室','CAFE']];
  const bone='#eedfc9',gold='#d0a26b',ink='#192c34',light='#ffebba';
  // The local food streets share three illustrated counter tiles. Keep the
  // door framing from the retail kit, without its watches and apparel.
  function counter(s,f,u,y,w,i){
    const tile=HKCoastModels.geometry.artwork('ep-counter-'+i,(c,W,H)=>{
      c.save();c.scale(W/192,H/128);
      const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
      const oval=(color,x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill();};
      const trim=['#19554b','#8b3223','#65442a'][i];
      fill('#362d26',0,0,192,128);
      fill('#afa078',8,14,176,80);
      for(let x=8;x<184;x+=8)fill('#72624e',x,14,.6,78);
      for(let z=14;z<90;z+=8)fill('#72624e',8,z,176,.6);
      fill(trim,11,16,170,24);
      c.font='bold 10px sans-serif';c.textAlign='center';
      for(let a=0;a<5;a++){
        const x=29+a*33;
        fill('#f2d593',x-15,18,30,20);
        c.fillStyle='#723824';c.fillText(['粉麵','奶茶','多士','燒味','甜品'][(a+i)%5],x,31);
      }
      fill('#60472e',9,63,174,4);
      for(let j=0;j<7;j++){
        const x=19+j*12;
        fill(j%2?'#823f24':'#633621',x,51,8,12);
        fill('#eed69b',x,54,8,5);fill('#912e20',x+2,47,4,4);
      }
      fill('#2e312b',114,45,54,73);
      for(const x of [125,154]){
        fill(ink,x,0,1,52);oval('#aa3221',x,52,9,11);
        oval('#ffb353',x,54,6,8);fill(trim,x-4,62,8,3);
      }
      fill('#504636',0,81,112,42);fill('#e0cfac',0,81,112,5);
      fill(trim,5,89,100,26);
      for(let x=14;x<=94;x+=20){
        oval('#e9dcc2',x,77,9,5);oval(i===0?'#ac6625':'#933e29',x,75,8,3);
        oval('#799246',x-2,74,3,2);
      }
      for(const x of [123,146,170]){
        fill('#b9a588',x-6,99,2,20);fill('#b9a588',x+4,99,2,20);
        fill('#b03e29',x-8,95,16,6);
      }
      fill('#fff0ba',16,7,78,3);fill('#fff0ba',102,7,72,3);
      fill('#9ac8c326',0,0,192,128);c.restore();
    });
    const a=u-w/2+.09,b=u+w/2-.09;
    s.quad(tile,[f.at(a,y+.11,.13),f.at(b,y+.11,.13),f.at(b,y+3,.13),f.at(a,y+3,.13)]);
  }
  function draw(b,g,s,l,height,far,shared,row=rows.get(b.id),custom){
    const strip=row[0],top=b.top;
    const m=shared||(g&&shell('東角',g,'rooms'));
    const base=Math.min(b.basePD,...b.p.map(([x,z])=>height(x,z)))-1;
    const stone=['#bca99b','#b6b6a4','#ad9e91','#c1b7a2','#9eaeb0'][b.id%5];
    const local=[4,9,16].includes(strip),fine=[0,1,2,3,8,15,17].includes(strip);
    const trades=custom||(local?food:fine?mode:night);
    for(const [j,f] of faces(b.p).entries()){
      const front=row.includes(j,1),w=f.w;
      const [x,,z]=f.at(0,0,0),y=Math.min(top-4,height(x,z));
      const start=y+(front?3.96:1.1),seed=b.id+j;
      if(m){
        rect(m,f,0,base,w,top-base,0,stone);
        if(!far&&front)windows(m,f,start,top,stone,fine?3.52:3.1);
        else if(w>1.6&&top>start+.5)rect(m,f,0,start,w-.25,top-start,.03,'#4a616b',[0,0,Math.ceil(w/2.6)/16,Math.ceil((top-start)/3.4)/16]);
      }
      if(!front)continue;
      const color=(fine?[ink,'#704938','#454049']:local?['#a53127','#287062','#992e32']:['#345162','#7c3949','#23514b'])[seed%3];
      if(far){rect(m,f,0,y,w,3.9,.045,color);continue;}
      if(!g){l?.litPanel(f.at,0,y+3.54,.28,Math.min(8,w*.8),.25,light);continue;}
      const n=Math.max(1,Math.round(w/(fine?5.5:4.6))),step=w/n;
      rect(m,f,0,y,w,3.95,.06,ink);
      for(let i=0;i<n;i++){
        const u=(i+.5)*step-w/2,[cn,en]=trades[(seed+i)%6];
        if(local&&s)counter(s,f,u,y,step,(seed+i)%3);
        HKKennedyTownModels.shopWindow(m,f,local?null:s,null,y,u,step,i,fine?gold:bone,false,seed);
        rect(m,f,u,y+3.04,step-.08,.9,.22,color);
        label(s,f,u,y+3.49,.25,step-.19,.8,cn,en,color,light);
        if(local){
          for(let a=0;a<7;a++){
            const left=u-step*.5+a*step/7,right=left+step/7;
            m.quad(f.at(left,y+3,.21),f.at(right,y+3,.21),f.at(right,y+2.74,.87),f.at(left,y+2.74,.87),a%2?color:bone);
            rect(m,f,(left+right)/2,y+2.55,step/7,.19,.87,a%2?color:bone);
          }
        }else block(m,f,u,y+2.94,step-.04,.11,.21,.54,fine?gold:ink);
      }
      if(top-y>7&&w>4){
        const u=(seed%2?1:-1)*(w/2-.58);
        const [cn]=trades[seed%6];
        block(m,f,u,y+4.3,.14,2.48,.15,.97,color);
        for(const side of [-1,1]){
          const face={at:(a,h,d)=>f.at(u+side*d,h,.635-side*a)};
          for(let i=0;i<cn.length;i++)label(s,face,0,y+6.78-(i+.5)*2.48/cn.length,.085,1.01,2.48/cn.length,cn[i],'',color,light);
        }
      }
    }
    if(m)cap(m,b.p.map(([x,z])=>[x,top,z]),'#aaa89b');
    if(!shared)m?.finish();
  }
  // One atlas tile per campaign, shared by all the window frames.
  function poster(s,f,u,y,w,h,key){
    if(!s)return;
    const tile=HKCoastModels.geometry.artwork('east-atelier-'+key,(c,W,H)=>{
      c.save();c.scale(W/360,H/120);
      const [back,accent,paper]=[['#182e55','#327ac4','#ebf3fc'],['#4b1c39','#dc6668','#ffe1ad'],['#053f4b','#119895','#ebd887']][key];
      const g=c.createLinearGradient(0,0,334,101);
      g.addColorStop(0,back);g.addColorStop(.76,accent);g.addColorStop(1,back);
      c.fillStyle=g;c.fillRect(0,0,360,120);
      c.strokeStyle=paper;
      for(let i=0;i<16;i++){
        c.globalAlpha=.36+i*.035;c.lineWidth=.65;
        c.beginPath();c.moveTo(0,84+i*4);c.bezierCurveTo(180,142-i*4,217,75+i*6,360,6+i*5);c.stroke();
      }
      c.globalAlpha=1;c.translate(265,54);
      for(let i=0;i<12;i++){
        c.rotate(Math.PI/6);c.beginPath();c.ellipse(0,14,7,28,0,0,Math.PI*2);c.stroke();
      }
      c.fillStyle=paper;c.font='30px Georgia';c.fillText(['A Z U R','R O S É','J A D E'][key],-234,3);
      c.font='10px sans-serif';c.fillText('E A S T   P O I N T     /     H K',-231,23);c.restore();
    });
    const a=u-w/2,b=u+w/2;
    s.quad(tile,[f.at(a,y,.51),f.at(b,y,.51),f.at(b,y+h,.51),f.at(a,y+h,.51)]);
  }
  function upper(m,b,k,f,y,top,far){
    const h=top-y,w=f.w;
    if(w<14||h<12||far)return;
    if(k==='epHysan'){
      for(const level of [83,138]){
        if(level<y||level+6.5>top||w<=22)continue;
        block(m,f,0,level,w,.74,.2,1.05,bone);
        block(m,f,0,level+5.74,w,.53,.2,1.18,'#c1cecf');
        const n=Math.floor(w/3.1);
        for(let i=0;i<n;i++){
          const u=((i+.5)/n-.5)*w;
          block(m,f,u,level+.74,w/n,1.2+.51*Math.sin(i*2.1),.29,.73,i%2?'#3f7356':'#597842');
          rect(m,f,u,level+1.5,.18,4.24,.25,'#9aabac');
        }
      }
    }else if(k==='epWtc'||k==='epLee'||k==='ep535'){
      for(const side of [-1,1])block(m,f,side*(w/2-.55),y,1.06,h,.13,.31,k==='epLee'?gold:'#c5d2d0');
      for(let j=1;j<4;j++)rect(m,f,0,top-j*.92,w-1.5,.23,.19,bone);
    }else if(k==='epPark'||k==='epRegal'||k==='epLanson'){
      const n=Math.ceil(w/6);
      for(let j=0;j<=n;j++)block(m,f,(j/n-.5)*(w-.5),y,.41,h,.14,.29,bone);
    }
  }
  function detail(m,k,f,y,roof,s,l,far,name){
    const w=f.w,lo=y+5.55,h=roof-lo;
    if(!/^(ep|cbFashion|cbBeverley|cbHangLung)/.test(k)||h<1.9||w<9)return false;
    const sogo=k==='epSogo',hysan=k==='epHysan',wtc=k==='epWtc',lee=k==='epLee';
    const stage=k==='epTheatre'||k==='epWindsor',hotel=/^ep(Park|Lanson|Crowne|Regal|Express)$/.test(k);
    const stone=sogo?'#e6e4d9':hysan?'#b7cbcc':wtc?'#a1bec0':hotel||lee?'#e4ceb1':stage?'#c7977b':'#9baaad';
    const color=sogo?'#184386':name[2],warm=stage||lee||hotel;
    const entrance=Math.min(w*.82,hotel?14:stage?20:11);
    if(l&&!far){
      l.litPanel(f.at,0,y+3.59,1.64,entrance,.12,light);
      l.litPanel(f.at,0,roof-.37,.56,w*.93,.15,warm?light:'#b4eaff');
      if(sogo||stage||lee)l.litPanel(f.at,0,lo+.4,.57,w*.63,.13,light);
    }
    if(!m)return true;
    rect(m,f,0,lo,w,h,.09,sogo?stone:hotel?'#a48d73':wtc?'#327582':hysan?'#244857':color,[0,0,w/46,h/60]);
    rect(m,f,0,roof-.35,w,.35,.16,stone);
    if(far)return true;
    // Shadowed lintels and repeated illuminated shop entrances.
    const depth=hotel?2.15:1.53;
    block(m,f,0,y+3.23,entrance,.26,.27,depth,warm?gold:stone);
    for(const sign of [-1,1]){
      block(m,f,sign*(entrance/2-.22),y,.42,3.23,.22,.25,warm?gold:stone);
      rect(m,f,sign*(entrance/2-.22),y+.16,.09,2.93,.49,light);
    }
    rect(m,f,0,y+3.36,entrance,.066,depth+.28,light);
    if(hotel){
      for(let i=0;i<4;i++)rect(m,f,0,lo+.28*i,w,.06,.21,bone);
      for(let i=-4;i<=4;i++)block(m,f,entrance*i/9,y+3.5,.105,.12,.33,depth-.14,bone);
      return true;
    }
    if(sogo){
      const n=Math.ceil(w/4.8);
      for(let i=0;i<n;i++){
        const u=((i+.5)/n-.5)*w;
        rect(m,f,u,lo+.29,w/n-.13,h-.7,.18,i%2?'#f2f0e8':'#dfded7');
        rect(m,f,u,lo+.32,w/n-.32,.36,.23,color);
      }
      const span=Math.min(22,w*.78);
      block(m,f,0,lo+1,span,h-1.5,.23,.21,bone);
      label(s,f,0,lo+h*.52,.47,span-.3,h-1.66,'S O G O','','#f8f7f1','#174387');
      if(w>59)for(const side of [-1,1]){
        const u=side*w*.31;
        poster(s,f,u,lo+.96,w*.255,h-1.64,side<0?0:1);
        block(m,f,u,y+3.22,w*.25,.24,.3,1.04,color);
        for(const dir of [-1,1])block(m,f,u+dir*w*.118,y,.46,3.22,.2,.36,bone);
      }
    }else if(hysan&&w>45&&h>16){
      // The diagonal escalator banks sit behind the glass mullions.
      for(let i=0;i<3;i++){
        const a=i%2?-1:1,base=lo+h*(.03+i*.28),rise=h*.28;
        for(const [dy,size,c] of [[0,.28,ink],[.28,.75,'#d3cbb2'],[1.03,.81,'#64a7ae'],[1.84,.18,light]]){
          const A=f.at(-a*w*.405,base+dy,.21),B=f.at(a*w*.07,base+dy+rise,.21);
          m.quad(A,B,[B[0],B[1]+size,B[2]],[A[0],A[1]+size,A[2]],c);
        }
        rect(m,f,-.17*w,base-.13,w*.57,.16,.26,'#87b9c9');
      }
      for(let i=1;i<17;i++)rect(m,f,(i/17-.5)*w,lo,.13,h,.28,stone);
      block(m,f,.265*w,lo+.06,.42*w,h*.61,.29,.12,'#c6b394');
      for(let i=1;i<7;i++)rect(m,f,.265*w,lo+i*h*.087,w*.42,.07,.43,'#86705c');
      label(s,f,.265*w,lo+h*.29,.46,w*.36,5.7,name[0],name[1],'#b7a083','#fff9e5');
      poster(s,f,.265*w,lo+h*.65,w*.415,h*.307,2);
    }else{
      const n=Math.max(3,Math.ceil(w/(wtc?1.85:lee?4.5:3.6)));
      for(let j=0;j<n;j++){
        const u=((j+.5)/n-.5)*w;
        const rise=wtc?h*(.64+.32*Math.sin(j/n*6.28)):h-.32;
        if(lee||stage)rect(m,f,u,lo,w/n-.32,h-.41,.17,lee?'#4d4741':'#67373c');
        block(m,f,u,lo,wtc?.14:lee?.5:.26,rise,.18,.21,stone);
      }
      if(lee){
        // Deep bronze window reveals and champagne portals on Lan Fong Road.
        for(let i=0;i<Math.floor(w/11);i++){
          const u=(i-(Math.floor(w/11)-1)/2)*11;
          if(Math.abs(u)<12)continue;
          block(m,f,u,lo+.24,8,h-.67,.25,.27,'#a4845c');
          rect(m,f,u,lo+.4,7.65,h-1,.54,'#293a3d');
          for(const a of [-2,0,2])rect(m,f,u+a,lo+.4,.085,h-1,.56,bone);
          rect(m,f,u,lo+h*.63,7.6,.1,.57,bone);
          for(const a of [-1,1])block(m,f,u+a*3.84,y,.38,3.4,.21,.33,gold);
        }
      }
      if(k==='epWindsor'&&w>36){
        for(const side of [-1,1]){
          for(let i=0;i<5;i++){
            const u=side*(w*.21+i*w*.055);
            rect(m,f,u,lo+.22,w*.05,h-.56,.43,i%2?'#9f4554':'#cc6c5b');
            rect(m,f,u,lo+.5,w*.046,.11,.46,light);
          }
        }
      }
      if(stage){
        for(let i=0;i<3;i++)block(m,f,0,lo+i*.47,entrance+i*1.36,.27,.26,.83-i*.19,i===1?gold:bone);
        for(let i=-12;i<=12;i++)rect(m,f,i*entrance/26,lo+.04,.13,.15,1.11,light);
      }
      const width=Math.min(w*.68,wtc?20:16),hh=Math.min(h*.51,4.55);
      block(m,f,0,lo+(h-hh)/2,width,hh,.2,.24,warm?gold:stone);
      label(s,f,0,lo+h*.5,.46,width-.22,hh-.21,name[0],k==='ep535'?name[1]:'',color,light);
      if(w>48&&!lee&&k!=='epWindsor')for(const sign of [-1,1])poster(s,f,sign*w*.32,lo+h*.15,w*.24,Math.min(h*.67,w*.1),warm?1:wtc?2:0);
    }
    return true;
  }
  function street(s,height,g){
    if(!g)return;
    const m=shell('東角道行人街',g),axis=frame(1533.3,1743,-.349);
    function p(u,d,h){
      const a=axis.at(u,0,d);a[1]=height(a[0],a[2])+h;return a;
    }
    // Follow the sloping pedestrian way between Yee Wo and Great George.
    for(let i=0;i<25;i++){
      const d=-2*i;
      for(const [a,b,c] of [[-5,-3.7,ink],[-3.7,-3.5,bone],[-3.5,3.5,i%4?'#bbaba1':'#d6c4b1'],[3.5,3.7,bone],[3.7,5,ink]]){
        m.quad(p(a,d,.062),p(b,d,.062),p(b,d-2,.062),p(a,d-2,.062),c);
      }
    }
    for(const u of [-4.4,4.4])for(const d of [-9,-23,-38]){
      const [x,y,z]=p(u,d,.06),f=frame(x,z,1.222);
      block(m,f,0,y-.15,3.5,.57,-.45,.9,'#655f5c');
      block(m,f,0,y+.42,3.56,.09,-.48,.96,'#c99562');
      block(m,f,.76,y+.51,1.78,.42,-.34,.68,'#446445');
      if(d===-9){
        const front=frame(x,z,-.349);
        block(m,front,0,y+.51,1.15,3.1,-.13,.26,ink);
        for(let i=0;i<3;i++)label(s,front,0,y+3.04-i*.98,.155,1.06,.95,'東角道'[i],'',ink,light);
      }
    }
    m.finish();
  }
  return {batch,owns,draw,street,detail,upper,counter};
})();
