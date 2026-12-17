// Fixed survey walls facing Johnston, Tai Yuen, Stone Nullah, Lockhart,
// Jaffe, Heard, Swatow, Mallory, Spring Garden and Amoy respectively.
window.HKWanChaiRenew=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry,{frame,beam}=HKWestRidges;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const {windows,lantern}=HKMidFive;
  const rows=new Map([
    [14044837,[3,2]],[14065681,[4,1]],[14073006,[0,4]],[14081518,[0,2]],[14143135,[3,0]],
    [14180924,[0,27]],[14231603,[4,5]],[14232013,[4,1]],[14235904,[0,3]],[14001745,[0,4]],
    [14001746,[0,0]],[14001747,[0,0]],[14007310,[3,7]],[14045551,[3,0]],[14045737,[3,1]],
    [14045798,[6,4,6]],[14058702,[2,0]],[14062412,[0,0]],[14063945,[3,2]],[14064060,[0,1]],
    [14064178,[0,4]],[14065611,[3,4]],[14065671,[3,1]],[14065743,[3,1]],[14067011,[5,0,5]],
    [14067140,[5,3]],[14068287,[6,5]],[14068346,[6,3]],[14069158,[9,2]],[14069163,[6,6]],
    [14069164,[9,0]],[14069229,[6,0]],[14069230,[6,4]],[14069231,[6,3]],[14069232,[6,4]],
    [14072995,[3,3]],[14073054,[0,5]],[14073063,[0,0]],[14073064,[0,0]],[14073065,[0,0]],
    [14079428,[4,6]],[14079431,[6,0]],[14079432,[6,4]],[14079475,[9,4]],[14079479,[9,2]],
    [14079480,[9,1,3,7]],[14079481,[6,4]],[14079483,[9,4]],[14080783,[7,5,6]],[14080801,[8,1,3]],
    [14083099,[3,2]],[14085144,[8,3]],[14085146,[9,3]],[14085147,[9,5]],[14085812,[3,3,4]],
    [14090993,[3,3]],[14091901,[4,0]],[14093989,[0,0]],[14093990,[0,0]],[14097532,[2,3]],
    [14097533,[2,4]],[14099821,[8,1]],[14105570,[0,1]],[14106889,[8,3]],[14108086,[7,5]],
    [14141880,[3,7]],[14141942,[2,1]],[14141943,[8,4]],[14142000,[2,3]],[14142098,[3,6]],
    [14142158,[8,4]],[14142165,[2,7]],[14142522,[2,0]],[14143614,[8,1]],[14143681,[2,1]],
    [14143831,[3,5]],[14143904,[8,4]],[14144766,[5,6]],[14144994,[6,3]],[14158216,[2,3]],
    [14158217,[6,2]],[14178800,[8,2]],[14178801,[6,0]],[14178836,[4,1]],[14178845,[0,0]],
    [14179333,[8,0,5]],[14179335,[0,0]],[14179542,[0,4]],[14179547,[0,1]],[14179700,[9,1]],
    [14179757,[0,0]],[14179764,[8,0,3,4]],[14180218,[2,1]],[14180528,[4,0]],[14180980,[0,15]],
    [14180982,[0,11]],[14181145,[0,4]],[14181181,[0,4]],[14181194,[0,9]],[14181403,[0,0]],
    [14228485,[4,0]],[14229752,[9,1]],[14230183,[8,5]],[14231801,[4,3]],[14232191,[4,1,2]],
    [14232193,[4,0,4]],[14232795,[3,2]],[14232976,[3,1]],[14233185,[3,1]],[14233187,[4,1]],
    [14233377,[4,0]],[14233386,[3,3,4]],[14233391,[3,0]],[14233438,[9,1]],[14233545,[4,0]],
    [14233549,[4,2]],[14233553,[4,0]],[14233567,[4,3]],[14233644,[8,3]],[14234490,[4,0]],
    [14234492,[4,5]],[14234577,[6,0]],[14234729,[0,2]],[14234732,[0,3]],[14235279,[3,0]],
    [14235507,[0,0]],[14235528,[0,6]],[14235530,[7,0]],[14235711,[2,2,3]],[14235714,[6,0,4,5,6,7]],
    [14235899,[0,4]],[14235901,[0,3]],[14235906,[5,6]],[14236899,[2,1]],[14239857,[0,2]],
    [14247386,[8,5]],[14254675,[2,1,5]],[14254683,[6,6]],[14254863,[2,5]],[14256229,[1,3,4]],
    [14257805,[0,5,6]],[14260106,[0,5]],[14262657,[4,0]],[14263390,[6,9]],[14279350,[0,3]],
    [14279352,[0,1]],[14284439,[8,4]],[14305448,[1,3]],[14307392,[3,13]],[14307393,[3,2]],
    [14307394,[3,3]]
  ]);
  // Both detail levels share one window material and one mesh per streamed cell.
  // Standalone draws remain available to the collision and model inspectors.
  function batch(g,s,l,height,far){
    let mesh;
    return {
      draw(b){
        if(b.foundation||!owns(b.id))return false;
        mesh??=shell('灣仔街廓',g,'rooms');
        draw(b,g,s,l,height,far,mesh);
        if(far)draw(b,null,null,l,height,false);
        return true;
      },
      finish(){mesh?.finish();}
    };
  }
  const houses=new Map([
    [14144933,['blue',3,4]],[14144712,['blue',0]],[14180386,['blue',0]],[14180391,['blue',1]],
    [14069098,['pawn',4]],[14069155,['pawn',4]],[14069156,['pawn',4]],[14069157,['pawn',3]],
    [14086107,['green',6,4,5]]
  ]);
  const publicSites=new Map([
    [14122782,['香港藝術中心','HONG KONG ARTS CENTRE','#914735',2,3,8]],
    [14180174,['胡忠大廈','WU CHUNG HOUSE','#335068',0,7]],
    [14010104,['修頓場館','SOUTHORN STADIUM','#185965',8,9]],
    [14100434,['鄧肇堅醫院','TANG SHIU KIN HOSPITAL','#276354',11,34,35]],
    [14265217,['灣仔街市','WAN CHAI MARKET','#1b665a',7,10,14]],
    [14289769,['舊灣仔警署','OLD WAN CHAI POLICE STATION','#304656',0,12,13]]
  ]);
  const owns=id=>rows.has(id)||houses.has(id)||publicSites.has(id)||id===14109875||id===14248977||id===14069040;
  const cream='#f4e7c7',iron='#223838',jade='#2a564a',gold='#e4b05b',red='#ac3626';
  const palette=['#bf4632','#117970','#e19c31','#344869','#a54b62','#558245'];
  // Small shop fascias share a single sign atlas. These are neighbourhood motifs.
  const names=[
    ['茶餐廳','冰室','餅家','鐘錶行','中西藥房','涼茶舖','金行','眼鏡'],
    ['玩具屋','模型專門店','積木世界','玩具天地'],
    ['士多','跌打醫館','社區小店','糖水舖'],
    ['HARBOUR','JAZZ CLUB','TAP ROOM','THE ANCHOR','MIDNIGHT','BAR 72'],
    ['BISTRO','COFFEE','LOUNGE','NEON','VINYL BAR','NOCTURNE'],
    ['小食店','麵家','糖水舖','魚蛋粉'],
    ['咖啡','小館','麵包店','西餐廳','花店'],
    ['畫室','書房','文具店','書店'],
    ['生果店','糧油雜貨','鮮花','海味行','蔬果店'],
    ['印務','茶居','布行','小廚','餐室']
  ];
  function storefront(m,f,s,l,y,k,id){
    const bar=k===3||k===4,n=Math.ceil(f.w/8.5),w=f.w/n;
    for(let i=0;i<n;i++){
      const u=w*(i+.5-n/2),a=id+i*13,kiosk=k===1||k===8;
      const c=palette[a%6],back=bar?['#24213a','#271a24','#141f2a'][a%3]:c;
      const ink=bar?['#fea68e','#6bf4db','#ffdd83','#efa3df'][a%4]:cream;
      const title=names[k][a%names[k].length];
      l?.litPanel(f.at,u,y+1.68,.156,.72*w,1.52,bar?ink:'#ffdb9c');
      if(!m)continue;
      rect(m,f,u,y-.45,w-.18,3.83,.06,bar?'#3f2921':iron);
      for(let j=-1;j<=1;j++){
        rect(m,f,u+j*w*.3,y+.29,w*.27,2.16,.084,j===-1?'#233338':bar?'#543332':'#456065',[0,0,.063,.063]);
        rect(m,f,u+j*w*.3,y+2.2,w*.27,.08,.138,bar?gold:cream);
      }
      block(m,f,u,y+2.72,w-.16,.94,.07,.17,back,iron);
      label(s,f,u,y+3.19,.263,Math.min(w-.23,title.length*(bar?.42:1.14)),.91,title,'',back,ink);
      if(bar){
        for(const h of [.3,2.6,3.66])rect(m,f,u,y+h,w-.19,.064,.252,ink);
        for(let j=0;j<8;j++)rect(m,f,u+w*(j/16-.08),y+.95,w*.024,.21+.12*(j%3),.179,palette[(j+a)%6]);
        rect(m,f,u+.132*w,y+.87,.58*w,.1,.19,gold);
      }else{
        const steps=kiosk?10:1;
        for(let j=0;j<steps;j++){
          const x=u+(w-.18)*(j/steps-.5),r=x+(w-.18)/steps,p=f.at;
          m.quad(p(x,y+2.75,.1),p(r,y+2.75,.1),p(r,y+2.44,.71),p(x,y+2.44,.71),j%2?cream:c);
          rect(m,f,(x+r)/2,y+2.31,r-x,.13,.71,j%2?cream:c);
        }
        if(kiosk)rack(m,f,u+w*.17,y,w*.47,a);
      }
      if(w>3.4&&a%3===1){
        const x=u-w*.4;
        for(const h of [3.95,5.24])block(m,f,x,y+h,.09,.07,0,1.18,iron);
        for(const side of [-1,1]){
          const blade={at:(v,h,d)=>f.at(x+side*d,h,.8-side*v)};
          block(m,blade,0,y+3.76,1.04,1.65,0,.068,back,iron);
          label(s,blade,0,y+4.59,.081,1.02,1.61,bar?'BAR':title.slice(0,2),'',back,ink);
        }
      }
    }
  }
  function rack(m,f,u,y,w,a){
    block(m,f,u,y-.22,w,.97,.12,.51,jade);
    for(let j=0;j<3;j++){
      const h=y+.74+j*.36;
      block(m,f,u,h,w,.055,.11,.51,cream);
      for(let i=0;i<5;i++)rect(m,f,u+(i-2)*w*.19,h+.056,w*.174,.27,.61,palette[(a+i+j*2)%6]);
    }
  }
  function arch(m,f,u,y,w,h,d,c){
    const point=(t,r)=>f.at(u+w*r*Math.cos(t),y+h*r*Math.sin(t),d);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/12,b=(i+1)*Math.PI/12;
      m.quad(point(a,.89),point(b,.89),point(b,1),point(a,1),c);
    }
  }
  function verandah(m,f,s,b,j,y,top){
    const kind=houses.get(b.id)[0],blue=kind==='blue',pawn=kind==='pawn',w=f.w,p=f.at;
    const unit=w/Math.max(1,Math.round(w/(pawn?5:4.55))),step=(top-y)/4;
    const col=blue?'#298aca':pawn?'#ead1a8':'#76a38b',trim=pawn?'#fff0d2':cream;
    const reach=pawn?1.55:blue?1.12:1.36;
    for(let u=(unit-w)/2;u<w*.5;u+=unit){
      for(let i=0;i<4;i++){
        const h=y+i*step;
        for(const sign of [-1,1]){
          const x=u+unit*.21*sign,span=unit*.28;
          rect(m,f,x,h+.26,span+.2,step*.71,.045,trim);
          rect(m,f,x,h+.34,span,step*.71-.2,.075,iron);
          for(const side of [-1,1]){
            const a=x+side*span*.247;
            rect(m,f,a,h+.47,span*.44,step*.62,.09,side<0?jade:'#396071',[0,0,1/16,1/16]);
            for(let k=0;k<6;k++)rect(m,f,a,h+.56+k*.165,span*.42,.046,.12,'#799888');
          }
          if(pawn&&i)arch(m,f,x,h+step*.73,span*.61,.36,.14,cream);
        }
        if(!i)continue;
        block(m,f,u,h-.21,unit,.22,.01,reach,trim,col);
        for(const v of [-1,1]){
          const x=u+v*(unit/2-.12);
          if(!blue){
            block(m,f,x,h,pawn?.25:.12,step,reach-.2,.2,pawn?trim:jade);
            if(pawn)block(m,f,x,h+step-.84,.39,.22,reach-.27,.31,trim);
          }
          if(!pawn)beam(m,p(x,h-1.06,.06),p(x,h-.16,reach),.064,iron);
        }
        if(pawn)arch(m,f,u,h+step-.8,unit/2-.08,.66,reach+.023,trim);
        for(let k=0;k<unit/.21;k++)rect(m,f,u-unit/2+k*.21,h,.042,1.02,reach+.025,iron);
        for(const t of [.15,.82,1.02])rect(m,f,u,h+t,unit,.068,reach+.04,iron);
        if(blue||!pawn&&i===1){
          block(m,f,u-.6,h+.07,.91,.29,.55,.42,'#ab623f');
          for(let a=0;a<4;a++)rect(m,f,u-.93+a*.21,h+.36,.2,.18+(.14*(a%3)),.91,a%2?'#639453':'#345936');
          block(m,f,u+unit*.36,h+step-.92,.71,.43,.16,.32,'#c9c7b4');
          for(let a=0;a<4;a++)rect(m,f,u+unit*.36,h+step-.85+a*.078,.52,.038,.5,iron);
        }
      }
      if(pawn){
        if(b.id!==14069155){
          const textile=b.id===14069157?jade:'#805042';
          m.quad(p(u-unit*.43,y+2.84,.13),p(u+unit*.43,y+2.84,.13),p(u+unit*.43,y+2.57,1.36),p(u-unit*.43,y+2.57,1.36),textile);
          rect(m,f,u,y+2.4,unit*.86,.17,1.36,textile);
        }
        for(const side of [-1,1])block(m,f,u+side*(unit/2-.15),y-.45,.29,step+.45,reach-.28,.27,col);
        arch(m,f,u,y+step-1.09,unit/2-.1,.86,reach+.02,cream);
        block(m,f,u,top-.21,unit,.32,.02,reach,trim);
        block(m,f,u,top,unit*.65,.6,reach-.32,.26,col);
        block(m,f,u,top+.6,unit*.72,.14,reach-.42,.41,trim);
      }
    }
    const title=pawn?['和昌大押','THE PAWN','#592f2b']:blue?(b.id===14144712?['香港故事館','HOUSE OF STORIES','#195276']:['藍屋','BLUE HOUSE','#204b6e']):['茂蘿街 7 號','7 MALLORY STREET',jade];
    if(pawn?b.id===14069155:blue?j===3||b.id===14144712:j!==5){
      block(m,f,0,y+2.46,Math.min(6,w*.86),.98,.14,.09,title[2]);
      label(s,f,0,y+2.95,.24,Math.min(6,w*.86),.95,...title);
    }
    if(b.id===14069155){
      // The suspended coin projects perpendicular to the Johnston Road arcade.
      block(m,f,0,y+10.2,.13,.12,.05,2.58,iron);
      block(m,f,0,y+8.92,.12,1.32,2.17,.1,iron);
      for(const side of [-1,1]){
        const blade={at:(v,h,d)=>p(d*side,h,2.21-v*side)};
        const point=(a,r)=>blade.at(r*Math.sin(a),y+8.51+r*Math.cos(a),.096);
        for(let i=0;i<24;i++){
          const a=i*Math.PI/12,t=(i+1)*Math.PI/12;
          m.tri(point(a,0),point(a,.93),point(t,.93),red);
          m.quad(point(a,.91),point(a,1),point(t,1),point(t,.91),gold);
        }
        label(s,blade,0,y+8.51,.114,1.24,1.24,'押','',red,cream);
      }
    }
  }
  function postOffice(m,fs,y,s,far){
    for(const [j,d] of [[7,2.53],[2,1.72]]){
      const f=fs[j],p=(u,h,t)=>f.at(u,y+h,t-d),w=f.w/2+.32;
      const end=j===7?w:w+5.26,other=j===7?w:w+.22;
      for(const side of [-1,1]){
        const edge=(u,r)=>p(u,6.62-1.95*r,side*r*(d+.46));
        m.quad(edge(-end,0),edge(other,0),edge(other,1),edge(-end,1),'#61443e');
        const u=side<0?-end:other;
        m.tri(p(u,4.67,-d),p(u,4.67,d),p(u,6.62,0),'#f6e6c8');
        for(const a of [-1,1])beam(m,p(u,6.64,0),p(u,4.68,a*(d+.45)),.094,'#893f2d');
        if(!far)for(let a=-end;a<other;a+=.23)beam(m,edge(a,0),edge(a,1),.026,'#946454');
      }
      beam(m,p(-end,6.66,0),p(other,6.66,0),.11,'#8a4a38');
    }
    if(far)return;
    for(const j of [0,2,4,5,6,7]){
      const f=fs[j],w=f.w,n=Math.max(2,Math.round(w/2.48));
      for(const h of [1.29,3.83,4.22])rect(m,f,0,y+h,w,.09,.04,'#b96950');
      rect(m,f,0,y-.52,w,1.72,.035,'#97503b');
      for(let i=0;i<n;i++){
        const u=w*((i+.5)/n-.5),door=j===0&&i===1||j===7&&(i===2||i===4);
        const h=y+(door?-.04:1.39);
        block(m,f,u,h-.1,1.52,y+3.32-h,.06,.12,cream);
        rect(m,f,u,h,1.34,y+3.12-h,.2,jade);
        rect(m,f,u,y+2.88,1.19,.19,.218,iron);
        for(let a=-1;a<=1;a++)rect(m,f,u+a*.53,h,.046,y+2.86-h,.222,'#547365');
        for(let t=h+.11;t<y+2.77;t+=.135)rect(m,f,u,t,1.08,.046,.216,'#427464');
        arch(m,f,u,y+3.23,.92,.49,.173,'#994e3a');
        block(m,f,u,y+3.58,.26,.23,.16,.09,cream);
      }
    }
    label(s,fs[7],0,y+3.97,.24,5.1,.75,'舊灣仔郵政局','OLD WAN CHAI POST OFFICE',jade);
    label(s,fs[0],0,y+4.03,.24,3.9,.67,'灣仔郵政局','WAN CHAI POST OFFICE',jade);
    block(m,fs[7],-2.46,y+.49,.72,.92,.2,.35,red);
    rect(m,fs[7],-2.46,y+1.18,.47,.073,.57,iron);
  }
  function shrine(m,f,y,s,l,pak,far){
    const n=pak?3:1,w=f.w/n;
    for(let i=0;i<n;i++){
      const u=(i-(n-1)/2)*w,p=(a,v,d)=>f.at(a+u,y+v,d);
      const edge=(a,r)=>p(w*a*.525,4.16+1.82*r+.5*r*r+.71*a**6,.83-r*5.25);
      for(let a=0;a<20;a++)for(let k=0;k<4;k++){
        const pt=(da,dk)=>edge((a+da)/10-1,(k+dk)/4);
        m.quad(pt(0,0),pt(1,0),pt(1,1),pt(0,1),a%2?'#426357':'#557369');
        if(!k)beam(m,pt(0,0),pt(1,0),.125,gold);
        if(k===3)beam(m,pt(0,1),pt(1,1),.22,'#ba5337');
        if(!far)beam(m,pt(0,0),pt(0,1),.055,'#749285');
      }
      for(const side of [-1,1])for(let j=0;j<5;j++){
        const tip=k=>p(side*w*(.39+k*.038),6.88+k*k*.044,-4.42);
        beam(m,tip(j),tip(j+1),.109,gold);
      }
      if(far)continue;
      rect(m,f,u,y-.35,w*.53,4.28,.11,'#381d19');
      for(let j=-3;j<=3;j++){
        rect(m,f,u+j*.52,y+.12,.44,2.8,.15,'#932720');
        for(const h of [.49,2.42])rect(m,f,u+.52*j,y+h,.43,.1,.168,gold);
      }
      for(const side of [-1,1]){
        const x=u+side*w*.282;
        block(m,f,x,y-.23,.5,4.36,.1,.54,red);
        for(const h of [.4,3.52,3.78])block(m,f,x,y+h,.57,.13,.1,.57,gold);
        lantern(m,f.at,x+.87*side,y+3.16,.73,.39);
        block(m,f,x+side*.87,y+3.6,.045,.56,.71,.045,iron);
        l?.litPanel(f.at,x+.87*side,y+3.16,1.15,.4,.4,'#ff6a45');
      }
      block(m,f,u,y+3,3.64,.96,.17,.27,gold);
      label(s,f,u,y+3.48,.46,3.52,.86,pak?['福德祠','玉虛宮','龍母殿'][i]:'洪聖古廟','',iron,'#ffd673');
    }
  }
  function civic(m,f,y,top,id,s,front,far){
    const [cn,en,c]=publicSites.get(id),w=f.w,police=id===14289769,market=id===14265217;
    if(w<1.6)return;
    const art=id===14122782,arena=id===14010104;
    if(art||arena){
      const n=Math.ceil(w/3.64);
      for(let i=0;i<n;i++){
        const u=w*((i+.5)/n-.5);
        rect(m,f,u,y+4.3,w/n*.71,top-y-5,.064,art?'#834536':'#abc2b9');
        if(!far)block(m,f,u,y+4.3,w/n*.49,top-y-5,.09,.31,art?'#b26b4c':'#335e69');
      }
      for(let h=y+5.72;h<top;h+=art?7.35:3.8)rect(m,f,0,h,w,.98,.43,'#344955');
    }else if(market||police){
      for(let h=y+4.92;h<top-2;h+=police?3.64:3.92){
        rect(m,f,0,h,w-.4,1.83,.06,police?'#213b38':'#416467');
        if(!far)for(let u=1-w/2;u<w/2;u+=police?2.64:1.37)rect(m,f,u,h,police?.74:.09,1.83,.087,cream);
        block(m,f,0,h+1.81,w,.26,.01,.37,cream);
        rect(m,f,0,h-.21,w,.15,.11,police?'#b5815c':jade);
      }
    }else windows(m,f,y+4.29,top,id===14180174?'#798895':'#d9c4a4',3.8);
    if(far||!front||w<3)return;
    const width=Math.min(w-.32,15);
    rect(m,f,0,y-.23,w-.48,4.5,.11,iron);
    for(let x=1.35-w/2;x<w/2-.8;x+=1.75)rect(m,f,x,y,1.58,3.21,.16,'#537074',[0,0,1/16,1/16]);
    block(m,f,0,y+3.24,width,.31,.12,.84,c);
    block(m,f,0,y+3.56,width,1.36,.06,.45,cream);
    label(s,f,0,y+4.24,.53,Math.min(width-.05,9.56),1.28,cn,en,cream,c);
    if(art||arena){
      for(const side of [-1,1]){
        const u=w*.246*side;
        block(m,f,u,y+5.24,w*.32,6.2,.44,.16,side===1?'#ad4737':'#176979');
        for(let i=0;i<5;i++)rect(m,f,u,y+5.65+i*.55,w*(.27-i*.045),.25,.62,gold);
        label(s,f,u,y+9.9,.625,w*.301,1.8,art?(side<0?'劇場':'展覽'):(side<0?'籃球':'體育'),'',iron);
      }
    }
  }
  function draw(b,g,s,l,height,far,shared){
    if(!g&&!l)return;
    const id=b.id,house=houses.get(id),site=publicSites.get(id),row=rows.get(id);
    const post=id===14109875,pak=id===14069040,temple=pak||id===14248977;
    const m=shared||(g&&shell(b.n||'灣仔',g,'rooms')),fs=faces(b.p);
    const top=post?b.basePD+4.66:temple?b.basePD+4.08:b.top;
    const bottom=m?Math.min(b.basePD,...b.p.map(([x,z])=>height(x,z)))-2:0;
    const c=house?({pawn:'#ebd1a8',blue:'#298aca',green:'#78ac8d'})[house[0]]:
      post||site?cream:temple?'#b88568':['#b6ab96','#ccbda6','#b9c1b8','#b79e91','#9ca9a7'][id%5];
    for(let j=0;j<fs.length;j++){
      const f=fs[j],w=f.w,[x,,z]=f.at(0,0,0);
      const y=house||post||temple?b.basePD:Math.max(b.basePD,Math.min(top-4.2,height(x,z)));
      const front=house?house.includes(j,1):site?site.includes(j,3):row?row.includes(j,1):temple?j===2:j===7;
      if(front&&!row&&!far)l?.litPanel(f.at,0,y+1.71,.232,Math.min(w*.62,9),1.32,'#ffda97');
      if(row&&front&&!far)storefront(m,f,s,l,y,row[0],id+j);
      if(!m)continue;
      rect(m,f,0,bottom,w,top-bottom,0,c);
      if(temple||post)continue;
      if(site)civic(m,f,y,top,id,s,front,far);
      else if(house&&front&&!far)verandah(m,f,s,b,j,y,top);
      else if(!far&&w>2.2)windows(m,f,Math.min(top,y+(front?3.72:1.16)),top,c);
      else if(w>2&&top-y>4.2)rect(m,f,0,y+3.7,w-.4,top-y-3.88,.035,'#536b72',[0,0,Math.ceil(w/2.4)/16,Math.ceil((top-y)/3.4)/16]);
    }
    if(!m)return;
    cap(m,b.p.map(([x,z])=>[x,top,z]),post?'#895644':'#999486');
    if(post)postOffice(m,fs,b.basePD,s,far);
    if(temple)shrine(m,fs[2],b.basePD,s,l,pak,far);
    if(!shared)m.finish();
  }
  function market(signs,height,group){
    // Stall backs face the buildings, leaving the centre of the walking lane free.
    const m=shell('太原街排檔',group);
    for(const side of [-1,1])for(let i=0;i<9;i++){
      const z=2305-4.37*i,x=343+(z-2314)*.095+side*3.07,y=height(x,z);
      const f=frame(x,z,side*Math.PI/2-.095),p=f.at,c=palette[(i+3+side)%6];
      block(m,f,0,y-.27,3.74,2.48,-.75,.33,iron);
      rack(m,f,0,y,3.45,i);
      for(const u of [-1.83,1.83])block(m,f,u,y-.13,.07,2.49,.61,.08,iron);
      for(let k=0;k<10;k++){
        const a=(k-5)*.41,b=a+.41,col=k%2?cream:c;
        m.quad(p(a,y+2.81,-.85),p(b,y+2.81,-.85),p(b,y+2.35,1.11),p(a,y+2.35,1.11),col);
        rect(m,f,(a+b)/2,y+2.16,.41,.19,1.11,col);
      }
      label(signs,f,0,y+1.97,.26,2.7,.58,names[1][(i+side+1)%4],'',c);
    }
    m.finish();
  }
  function square(signs,height,group,props){
    const x=397,z=1291,y=height(x,z)+.18,m=shell('金紫荊廣場',group);
    const tau=2*Math.PI,rad=(t,r,h)=>[x+r*Math.cos(t),y+h,z+r*Math.sin(t)];
    for(let i=0;i<48;i++){
      const a=tau*i/48,b=tau*(i+1)/48;
      for(const [r,h,R,H,c] of [
        [9.1,-.68,9.1,0,'#837467'],[9.1,0,8.7,0,'#71685f'],[8.7,0,6.8,0,i%2?'#cfb697':'#dcc4a7'],
        [6.8,0,6.57,0,'#8d6656'],[6.57,0,3.2,0,i%2?'#d7c5ac':'#dcceb8'],[3.2,0,3.2,.15,'#77665b'],
        [3.2,.15,2.8,.15,'#bba390'],[2.8,.15,2.8,.32,'#6d4c43'],[2.8,.32,2.53,.32,'#b97658'],
        [2.53,.32,2.46,.49,'#864e3d'],[2.46,.49,2.05,1.68,i%3?'#a95543':'#a35140'],
        [2.05,1.68,2.11,1.85,'#7a382f'],[2.11,1.85,1.98,1.96,'#c47854'],[1.98,1.96,1.27,1.96,'#934d37'],
        [1.27,1.96,1.24,2.19,'#f9bd44'],[1.24,2.19,.51,2.29,'#ffdc63'],[.51,2.29,.39,3.1,'#d88812']
      ])m.quad(rad(a,r,h),rad(b,r,h),rad(b,R,H),rad(a,R,H),c);
    }
    for(const angle of [-.74,2.4]){
      const f={at:(u,h,d)=>[x+d*Math.cos(angle)-u*Math.sin(angle),h,z+d*Math.sin(angle)+u*Math.cos(angle)]};
      block(m,f,0,y+.74,2.12,.68,2.09,.33,'#532b26');
      label(signs,f,0,y+1.08,2.436,2.04,.61,'永遠盛開的紫荊花','FOREVER BLOOMING BAUHINIA','#532b26','#ffdf8a');
    }
    for(let i=0;i<5;i++){
      const a=i*tau/5+.22;
      const p=(r,h,u)=>[x+r*Math.cos(a)-u*Math.sin(a),y+h,z+r*Math.sin(a)+u*Math.cos(a)];
      // Cupped petals, separated lobes and a rolled upper rim.
      const petal=(j,k)=>{
        const t=j/9,u=(k-5)/5,v=u*u,flare=Math.sin(Math.PI*t*.76);
        const r=.26+2.04*t-.63*v*t+.21*Math.sin(Math.PI*t);
        const h=2.92+2.6*t-.59*Math.sin(Math.PI*t)+.52*v*flare+
          t**4*(.39*Math.sin(Math.PI*Math.abs(u))-.66*v+.13*Math.sin(a));
        return p(r,h,u*(.13+flare*1.15));
      };
      for(let j=0;j<9;j++)for(let k=0;k<10;k++){
        const c=['#d9890e','#f0a717','#ffcf39','#ffdf62','#ffc432','#e9950f','#edab12','#ffcb33','#ffdd60','#ffc025'][k];
        m.quad(petal(j,k),petal(j,k+1),petal(j+1,k+1),petal(j+1,k),j<2?'#cc780e':c);
        if(j===8)beam(m,petal(9,k),petal(9,k+1),.041,'#ffe991');
      }
      const stalk=t=>p(.12+.88*t*t,3+3.4*t-.62*t*t+.18*Math.cos(a)*t,.07);
      for(let j=0;j<8;j++)beam(m,stalk(j/8),stalk((j+1)/8),.055,gold);
      beam(m,stalk(.96),stalk(1.05),.119,'#ffdc52');
    }
    for(let k=0;k<2;k++){
      const u=x+7.25+k*2.5,v=z+3+k*2.6;
      props?.add('pole',u,y+8,v,.145,16,.145,'#d2d7d6');
      const flag=(a,h,d=0)=>[u-3.22*a,y+15.87-h*2.12-.24*a*a,v+.3*Math.sin(8*a)+d];
      for(let i=0;i<24;i++)m.quad(flag(i/24,0),flag((i+1)/24,0),flag((i+1)/24,1),flag(i/24,1),'#cb2726');
      for(const d of [-.023,.023])for(let i=0;i<5;i++){
        const a=i*tau/5;
        if(k){
          const q=(r,t)=>flag(.5+.66*r*Math.cos(a+t),.5+r*Math.sin(a+t),d);
          for(let j=0;j<7;j++)m.tri(q(0,0),q(.26*Math.sin(j*Math.PI/7),j*.168),q(.26*Math.sin((j+1)*Math.PI/7),(j+1)*.168),'#fff8e6');
        }else{
          const cx=[.17,.33,.41,.41,.33][i],cy=[.25,.1,.2,.33,.43][i];
          const star=j=>{const r=(j%2?.41:1)*(i?.049:.144);return flag(cx+r*.66*Math.sin(j*tau/10),cy-r*Math.cos(j*tau/10),d);};
          for(let j=0;j<10;j++)m.tri(flag(cx,cy,d),star(j),star(j+1),'#ffdd3c');
        }
      }
    }
    m.finish();
  }
  const clearTree=(x,z)=>x>329&&x<344&&z>2390&&z<2413||(x-397)**2+(z-1291)**2<100;
  return {owns,batch,draw,square,market,clearTree};
})();
