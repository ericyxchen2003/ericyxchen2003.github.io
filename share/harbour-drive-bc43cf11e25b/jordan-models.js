// Jordan, from the Nathan Road junction to the old waterfront. Keep all
// solid surfaces and lit glazing in the same streamed batches as the district.
window.HKJordanModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label,street}=HKTsimModels.geometry;
  const kinds={
    row:[186577,186580,186379,90678,72183,148959,186579,225453,251361,72181],
    station:[259808,179481,325443,325444],four:[161669],
    emporium:[267224],office:[31151,9573,150853],lucky:[146204],foremost:[267468],
    mall:[186381,78943],hotel:[325446,325442],shops:[209231,225456,123637],
    dairy:[212317,209960,212322,210202,159285,159499,210670,159067,160971,211633],
    nave:[223339],hall:[223340,59375],campus:[256946,321089,321090,234575],
    primary:[162802],tak:[161903],club:[210875,161904],
    civic:[99540,250314,245966],circle:[10656,11040],eaton:[225182,236565,236339],nathan:[60006,60138,60067,60191],
    estate:[97719,97717,97718,97794,97689,97793,97686,97688,97687,97733,97738,97782,
      97781,97783,97690,97784,97785,97787,97786,97788,97789,97790,97791,97792]
  };
  const byId=new Map(Object.entries(kinds).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const replaces=b=>byId.has(b.id)&&!b.foundation&&b.h>1&&!HKModels.isReplacedBuilding(b);
  const cream='#eadfc9',brass='#dca457',red='#a0322f',iron='#364749',warm='#ffda94';
  const glass=(cols,rows,seed=0)=>[(seed%16)/16,0,(seed%16+cols)/16,rows/16];
  // Façade space: positive x is right when seen from outside, d towards viewer.
  function pitch(m,height,far,ivory,red,x,z,angle,w,len,ball=false){
    // Re-sample both paint and hard court on the sloped terrain.
    const f=plane(x,z,-Math.sin(angle),Math.cos(angle),w);
    function at(u,d,lift){
      const [a,,b]=f.at(u,0,d);
      return [a,height(a,b)+lift,b];
    }
    function stripe(u,d,du,dd,color='#f7edca',lift=.22){
      const n=Math.ceil(du/5),p=Math.ceil(dd/5);
      for(let i=0;i<n;i++)for(let j=0;j<p;j++){
        const a=u+du*i/n,b=d+dd*j/p,c=a+du/n,e=b+dd/p;
        m.quad(at(a,b,lift),at(c,b,lift),at(c,e,lift),at(a,e,lift),color);
      }
    }
    stripe(-w/2,-len/2,w,len,ball?'#ba795c':'#438076',.12);
    if(far)return;
    stripe(-w/2,0,w,.14);
    for(const sign of [-1,1]){
      const end=sign*(len/2-.42),pen=end-sign*len*.16;
      stripe(-w/2,end,w,.16);
      stripe(sign*(w/2-.42),-len/2,.16,len);
      stripe(-w*.26,pen,w*.52,.14);
      for(const a of [-1,1])stripe(a*w*.26,Math.min(end,pen),.14,len*.16);
      for(const side of [-1,1]){
        const u=side*(ball?0:2.35),[,floor]=at(u,end,.12);
        block(m,f,u,floor-.12,.11,ball?3.4:2.42,end,.12,ivory);
        if(ball)break;
      }
      const [,y]=at(0,end,.12);
      block(m,f,0,y+(ball?2.92:2.28),ball?1.82:4.81,ball?1.1:.11,end,.12,ivory);
      if(ball)rect(m,f,0,y+3.05,.86,.54,end+.14,red);
    }
    for(let j=0;j<20;j++){
      const q=(i,r)=>at(Math.cos(i*Math.PI/10)*r,Math.sin(i*Math.PI/10)*r,.23);
      m.quad(q(j,w*.13),q(j+1,w*.13),q(j+1,w*.13+.16),q(j,w*.13+.16),ivory);
    }
  }
  function plane(x,z,nx,nz,w){
    return {w,at:(u,y,d)=>[x+nz*u+nx*d,y,z-nx*u+nz*d]};
  }
  function block(m,f,u,y,w,h,d,t,c,edge=c){
    rect(m,f,u,y,w,h,d+t,c);
    ledge(m,f,u,y+h,w,d+t,edge,d);
    ledge(m,f,u,y,w,d+t,edge,d);
    for(const a of [u-w/2,u+w/2])
      m.quad(f.at(a,y,d),f.at(a,y,d+t),f.at(a,y+h,d+t),f.at(a,y+h,d),edge);
  }
  function tag(s,f,u,y,w,h,d,art){
    s.quad(art,[f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d),f.at(u-w/2,y+h,d)]);
  }
  function exit(m,l,s,f,u,y,ref,d=.26){
    const w=4.28;
    block(m,f,u,y-.32,w+.52,3.84,d-.08,.28,'#374448','#899591');
    rect(m,f,u,y,3.98,2.73,d+.22,'#13232b');
    for(let i=0;i<4;i++)rect(m,f,u,y+.08*i,3.9,.045,d+.24,'#8c9590');
    for(const a of [-1,1]){
      rect(m,f,u+a*1.91,y+.35,.065,2.18,d+.26,'#bcc0ae');
      rect(l,f,u+a*1.86,y+.36,.06,2.18,d+.27,warm);
    }
    block(m,f,u,y+2.63,w+.42,.13,d,.67,'#99a8aa');
    tag(s,f,u,y+2.79,w,.69,d+.23,HKRailMarks.header('佐敦','Jordan',ref,w,.69));
  }
  // The lit sign, ceiling and windows belong to one bay. Long shop fronts
  // get two doors with low display cases, narrow stalls only a single door.
  function shop(m,l,s,f,u,y,w,cn,en,bg,ink=cream,food=false){
    const n=Math.max(3,Math.round(w/1.4)),pitch=w/n;
    block(m,f,u,y-.45,w,4.55,.02,.14,'#303c3c',iron);
    for(let i=0;i<n;i++){
      const a=u+(i+.5-n/2)*pitch,door=Math.abs(i+.5-n*.5)<.94;
      rect(m,f,a,y+(door?0:.45),pitch-.09,door?2.86:2.41,.18,door?'#263d43':'#557375');
      rect(m,f,a,y+2.52,pitch-.1,.25,.19,food?'#e5c799':'#9ba6a0');
      rect(l,f,a,y+2.51,pitch-.15,.19,.21,warm);
      if(door){
        rect(m,f,a+.34,y+.76,.055,.78,.22,cream);
        continue;
      }
      rect(m,f,a,y-.1,pitch-.03,.77,.21,bg);
      for(let k=0;k<(food?2:1);k++){
        const v=y+.68+k*.64;
        for(let j=-1;j<=1;j++)rect(m,f,a+j*pitch*.27,v,pitch*.18,.23+.07*((i+j+2*k+1)%4),.22,[cream,'#c6a15e','#c37347'][(j+i+1)%3]);
        rect(m,f,a,v,pitch-.07,.065,.23,'#ded1ad');
      }
    }
    block(m,f,u,y+2.91,w,.14,.08,.85,'#535c55','#cfc6ae');
    block(m,f,u,y+3.05,w-.04,.99,.11,.29,bg);
    label(s,f,u,y+3.54,.425,Math.min(w-.19,8),.95,cn,en,bg,ink);
    for(const dir of [-1,1])block(m,f,u+dir*(w/2-.09),y-.45,.16,3.37,0,.36,'#a5a99f',iron);
    rect(l,f,u,y+2.91,w-.3,.07,.95,warm);
  }
  // Common substructure for the pre-war shop lots and post-war mansion blocks.
  // Strips span entire floors. Only the public sides carry fins and air conditioners.
  function bands(m,f,y,top,id,palette,detail,far,step=3.3){
    const [wall,pane,trim]=palette,w=f.w,h=top-y;
    const floors=Math.max(1,Math.round(h/step)),cols=Math.max(1,Math.round(w/2.4));
    rect(m,f,0,y,w,h,0,wall);
    if(h<1.7||w<.65)return;
    if(far||!detail){
      rect(m,f,0,y+.2,w*.96,h-.46,.04,pane,glass(cols,floors,id));
      if(w>4)for(let i=1;i<floors;i+=far?4:2)rect(m,f,0,y+i*h/floors-.13,w,far?.45:.69,.065,wall);
      return;
    }
    const a=h/floors;
    for(let i=0;i<floors;i++){
      const b=y+i*a;
      rect(m,f,0,b+.22*a,w-.14,.69*a,.018,pane,glass(cols,1,id+i*3));
      rect(m,f,0,b+.19*a,w,.11,.055,trim);
      if(w>3)ledge(m,f,0,b+.895*a,w,.21,trim);
    }
    for(let i=0;i<=cols;i++){
      const x=(i/cols-.5)*(w-.22);
      rect(m,f,x,y,i%3===0?.24:.095,h,.06,trim);
    }
  }
  function oldBlock(m,f,y,top,id,palette,far){
    bands(m,f,y,top,id,palette,true,far,3.02);
    if(far)return;
    const h=top-y,w=f.w,rows=Math.max(1,Math.round(h/3.02));
    for(let j=0;j<rows;j++){
      const a=y+j*h/rows;
      for(let i=0;i<Math.floor(w/4);i++){
        if((i*5+j+id)%4===1)continue;
        const x=(i+.25)*4-w/2;
        rect(m,f,x,a+.19,.87,.56,.095,'#434f4d');
        rect(m,f,x,a+.23,.78,.52,.12,'#c4c5b4');
        rect(m,f,x-.08,a+.33,.47,.32,.14,'#757f79');
      }
    }
  }
  const eats={
    212317:['粥麵專家','CONGEE HOUSE','#316156'],
    209960:['麥文記麵家','MAK MAN KEE','#a4372c'],
    212322:['鮮果冰室','FRESH JUICE','#277365'],
    159499:['茶餐廳','CHA CHAAN TENG','#9a4125'],
    210670:['海味雜貨','DRIED GOODS','#8f3430'],
    159067:['糖水舖','DESSERTS','#66373c'],
    160971:['手打魚蛋','FISH BALLS','#b35929'],
    211633:['餅家','BAKERY','#427679']
  };
  function parkes(m,l,s,b,f,y,far){
    const id=b.id,w=f.w;
    oldBlock(m,f,y+4.2,b.top,id,[id%2?'#bdac96':'#bcc6b8','#40535b','#e5e0ce'],far);
    if(far)return;
    for(let i=0;i<3;i++){
      const v=y+5.3+i*3.1;
      block(m,f,0,v,w-.1,.17,.08,.43,'#c5b99d');
      for(let j=0;j<2;j++)rect(m,f,0,v+.45+j*.22,w-.3,.047,.48,iron);
      for(const a of [-1,1])rect(m,f,a*w*.4,v,.06,.68,.47,iron);
      if((i+id)%3===1)for(let k=0;k<3;k++)rect(m,f,(k-1)*.7,v+.17,.61,.64+k*.06,.5,['#aca291','#587078','#eddbbd'][k]);
    }
    if(id===159285)return; // Second half of the same restaurant.
    if(id===210202){
      const ff=plane(56.6,-954,.998,-.064,9.3);
      shop(m,l,s,ff,0,y,9.27,'澳洲牛奶公司','AUSTRALIA DAIRY CO.    47–49 PARKES ST.','#fff7da','#212b2b',true);
      block(m,ff,0,y+4.08,9.3,.17,.03,.49,'#4a4c41');
      label(s,ff,-2.92,y+2.13,.28,2.56,.53,'馳名燉奶','','#faf4e4','#ac3425');
      // Frosted glass bricks, menu slips, striped kick tiles.
      for(let j=0;j<4;j++)for(let i=0;i<6;i++)rect(m,ff,2.05+i*.4,y+1.07+j*.34,.367,.308,.25,(i+j)%2?'#b3ccc7':'#8baaa8');
      for(let i=0;i<5;i++)rect(m,ff,-3.61+i*.37,y+1.02,.28,.61,.29,i%2?'#eddcb7':'#f9efdf');
      rect(m,ff,0,y+.12,9.18,.19,.27,'#282d29');
      for(let i=-4;i<=4;i++){
        rect(m,ff,i*1.01,y+.21,.028,2.59,.33,'#b7b9ad');
        rect(m,ff,i*1.01,y+2.78,.86,.082,.32,'#fff2d4');
      }
      for(const a of [-1,1]){
        block(m,ff,a*1.13,y,.13,2.94,.27,.13,cream);
        block(m,ff,a*.18,y+.91,.05,.72,.27,.14,brass);
      }
      rect(m,ff,0,y+2.49,2.08,.32,.4,iron);
      label(s,ff,0,y+2.64,.43,1.75,.27,'47 – 49','','#303d38','#fffced');
      for(let i=-3;i<=3;i++)ledge(l,ff,i*1.27,y+2.87,.81,.9,warm,.49);
    }else shop(m,l,s,f,0,y,w,...eats[id],cream,true);
  }
  function blade(m,l,s,f,u,y,text,bg,ink){
    const n=text.length;
    for(let k=0;k<2;k++)block(m,f,u,y+.27+k*(n*1.02-.38),.11,.11,0,.98,iron);
    block(m,f,u,y,.32,n*1.02,.48,1.06,bg,iron);
    rect(l,f,u,y,.09,n*1.02,1.57,ink);
    for(const dir of [-1,1]){
      const side={at:(x,v,d)=>f.at(u+d*dir,v,1.01-dir*x)};
      [...text].forEach((a,i)=>label(s,side,0,y+(n-i-.5)*1.02,.18,1,.97,a,'',bg,ink));
    }
  }
  function yue(m,l,s,f,j,y,top,far){
    const w=f.w;
    rect(m,f,0,y-.5,w,top-y+.5,.03,'#caaf8a');
    for(let i=0;i<3;i++){
      const v=y+5+i*(top-y-5)/3;
      rect(m,f,0,v,w,1.86,.1,'#4a4941',glass(Math.round(w/2),1,i+1));
      rect(m,f,0,v+1.96,w,.33,.13,'#e7c992');
    }
    if(far)return;
    for(let u=1.2;u<w;u+=2.38)rect(m,f,u-w/2,y+4.76,.14,top-y-4.78,.14,'#c2a272');
    const side=j===8;
    block(m,f,0,y+3.64,w,1.2,.06,.64,red,'#65322c');
    block(m,f,0,y+3.32,w,.32,.03,1.46,'#cd9e51','#ead6ad');
    rect(l,f,0,y+3.32,w,.092,1.52,'#ffbe69');
    const centre=side?w*.29:4;
    // A second sign band above the shop windows faces both carriageways.
    const x=side?w*.20:0;
    block(m,f,x,y+7.22,side?24:18.3,4.35,.14,.39,'#751e20','#906443');
    label(s,f,x,y+9.38,.55,side?23.6:18,4.08,'裕 華 國 貨','YUE HWA CHINESE PRODUCTS','#b31e23','#ffdf89');
    for(const a of [7.27,11.51])rect(l,f,x,y+a,side?24:18,.07,.57,warm);
    if(side){
      for(let j=0;j<4;j++){
        const x=-w*.5+3.8+j*7.6;
        // Span the canopy fascia, in front of the metal return.
        const bay={at:(u,v,d)=>f.at(u,v,d+.36)};
        shop(m,l,s,bay,x,y,7.58,...[['名錶','TIMEPIECES'],['金飾','JEWELLERY'],['中華茗茶','CHINESE TEA'],['參茸海味','DRIED SEAFOOD']][j],j%2?red:'#694636','#ffebac');
      }
      for(let i=0;i<4;i++)label(s,f,-w/2+3.8+i*7.6,y+4.21,.752,6.7,.87,['名錶','金飾','中華茗茶','參茸海味'][i],'','#9c2422','#ffe0a1');
    }else exit(m,l,s,f,-5,y,'A',.16);
    label(s,f,centre,y+4.2,.73,10.2,1.1,'裕 華 國 貨','','#a91e1e','#ffe0a1');
    block(m,f,centre,y-.35,11.3,3.66,.03,.12,'#3e3730');
    for(let i=-3;i<=3;i++){
      const u=centre+i*1.49;
      rect(m,f,u,y,1.4,3.15,.22,'#476365');
      rect(m,f,u,y+2.39,1.41,.6,.23,'#dcc7a0');
      rect(m,f,u,y+.87,1.42,.09,.27,brass);
      rect(m,f,u,y+.58,.055,.87,.28,'#fae1ab');
      rect(l,f,u,y+2.77,1.28,.15,.25,warm);
    }
    for(let i=0;i<5;i++)ledge(l,f,centre-4+i*2,y+3.28,.9,1.48,warm,1.12);
    for(const dir of [-1,1]){
      const u=centre+dir*5.07;
      block(m,f,u,y-.3,.95,3.6,.1,.42,'#91613d','#734526');
      // Paired carved stone guardians, on stepped plinths.
      for(const [a,width,h,d] of [[-.13,.84,.53,.84],[.4,.96,.13,.89],[.53,.68,.61,.66],[1.14,.78,.39,.72],[1.53,.57,.18,.54]])
        block(m,f,u,y+a,width,h,.53,d,'#c5bdab','#948974');
      for(const k of [-1,1])block(m,f,u+k*.21,y+.55,.17,.53,1.11,.25,'#d3c8ae');
    }
  }
  // A run of semicircular bays is already present in both surveyed outlines.
  function prudential(m,l,s,b,height,far){
    const podium=b.id===325446,top=b.top;
    const f=plane(190.06,-921.75,-.9975,.07,65);
    if(!podium){
      for(const a of [0,1,5,9])rect(m,f,0,top-1.46-a*3.06,64,.26,1.15,'#e2dbbb');
      if(!far)label(s,f,0,top-2.75,1.37,18,1.94,'恆 豐 酒 店','PRUDENTIAL HOTEL','#494339','#ffe0a0');
      return;
    }
    if(far)return;
    rect(m,f,0,height(190,-923)-.72,65,7.38,1.1,'#514437');
    for(let j=0;j<7;j++){
      const u=(j-3)*9;
      const [x,,z]=f.at(u,0,1.22),h=height(x,z);
      const face={at:(x,v,d)=>f.at(x+u,v,d+1.12)};
      if(j===3)exit(m,l,s,face,0,h,'E');
      else shop(m,l,s,face,0,h,8.95,...[['鐘錶','WATCHES'],['眼鏡','OPTICAL'],['金行','GOLD'],[],['名店','BOUTIQUE'],['咖啡','COFFEE'],['西餅','CAKES']][j],j%2?'#37565d':'#57463d','#f1dbc1');
    }
    const v=height(190,-923)+4.44;
    block(m,f,0,v-.24,65,.32,1,2.08,'#ae8e67','#c4b18d');
    block(m,f,0,v,16,1.98,1,1.18,'#715337');
    label(s,f,0,v+.99,2.23,15.36,1.78,'恆 豐 中 心','PRUDENTIAL CENTRE','#544337','#ffde93');
    rect(l,f,0,v-.17,64,.075,3.1,warm);
  }
  const brick='#994c3c',stone='#dac8a5',slate='#475955';
  function pointed(m,f,u,y,r,h,d,c){
    const pt=(x,v)=>f.at(u+x,y+v,d);
    rect(m,f,u,y,r*2,h,d,c);
    for(const side of [-1,1])for(let i=0;i<5;i++){
      const p=j=>pt(side*r*(1-(j/5)**1.8),r*j*.26+h);
      m.tri(pt(0,h),p(i),p(i+1),c);
    }
  }
  function lancet(m,l,f,x,y,r,h,d,door=false){
    pointed(m,f,x,y,r+.21,h,d,stone);
    pointed(m,f,x,y+.1,r,h-.05,d+.02,door?'#392f29':'#273a40');
    for(const a of [-1,1]){
      const u=x+a*r*.46;
      pointed(m,f,u,y+.23,r*.37,h-.22,d+.045,door?'#6b4131':'#547176');
      if(!door)pointed(l,f,u,y+.23,r*.34,h-.22,d+.058,'#b08b59');
    }
    if(!door)for(let i=1;i<=3;i++)rect(m,f,x,y+h*i*.26,2*r,.06,d+.08,iron);
    block(m,f,x,y-.12,2*r+.61,.16,d,.26,stone);
  }
  function church(m,l,s,height,far){
    // Narrow red-brick nave, Chinese tiled gable, semicircular apse
    // and a square castellated belfry on the Jordan Road elevation.
    const f=plane(272.9,-1059.4,-.58,-.81462,23);
    const y=height(271,-1069),e=15.93,ridge=20.55;
    const end=9.26,r=5.61;
    for(const side of [-1,1]){
      const p=(x,v,d)=>f.at(x,v,d*side);
      m.quad(p(-11.2,7,r),p(end,7,r),p(end,e,r),p(-11.2,e,r),brick);
      m.quad(p(-11.7,e,r+.52),p(end,e,r+.52),p(end,ridge,0),p(-11.7,ridge,0),slate);
      m.quad(p(-11.7,e,r+.52),p(end,e,r+.52),p(end,e-.29,r+.52),p(-11.7,e-.29,r+.52),stone);
    }
    const g={at:(x,h,d)=>f.at(x,h,d+r)};
    for(const x of [-10.5,-6.65,-2.8,1.05,4.9,8.75]){
      block(m,g,x,y-.8,.57,e-y+.86,0,.55,brick,'#803d32');
      block(m,g,x,e-.55,.7,.3,0,.68,stone);
      if(!far&&x<8)lancet(m,l,g,x+1.94,y+.97,.86,3.38,.1);
    }
    for(let i=0;i<10;i++){
      const p=(j,h,extra=0)=>f.at(end+(r+extra)*Math.sin(j*Math.PI/10),h,(r+extra)*Math.cos(j*Math.PI/10));
      m.quad(p(i,7),p(i+1,7),p(i+1,e),p(i,e),i%2?'#a4533c':brick);
      m.tri(p(i,e,.46),p(i+1,e,.46),f.at(end,ridge,0),slate);
      m.quad(p(i,e,.46),p(i+1,e,.46),p(i+1,e-.26,.46),p(i,e-.26,.46),stone);
    }
    const bottom=height(273,-1071),top=bottom+16.35;
    const corners=[[-9,2.8],[-2,2.8],[-2,9.8],[-9,9.8]].map(([x,z])=>{const [a,,b]=f.at(x,0,z);return [a,b];});
    roof(m,{p:corners},top,slate);
    for(const [i,t] of faces(corners).entries()){
      rect(m,t,0,bottom-.82,7,top-bottom+.82,0,brick);
      for(const v of [bottom+.4,bottom+6.35,top-6,top-.5])block(m,t,0,v,7.24,.27,0,.22,stone);
      for(let j=-2;j<=2;j++)block(m,t,j*1.49,top,.85,.79,-.29,.33,'#984430',stone);
      if(far)continue;
      for(const side of [-1,1]){
        const u=side*3.11;
        block(m,t,u,bottom-.5,.63,16.89,0,.29,'#ad5b43','#79372a');
        for(let k=0;k<11;k++)rect(m,t,u,bottom+.16+k*1.48,.63,.13,.32,stone);
        lancet(m,l,t,side*.91,top-5.46,.59,3.08,.05);
      }
      if(i===2){
        lancet(m,l,t,0,bottom,1.61,3.75,.07,true);
        label(s,t,0,bottom+7.62,.09,5.4,1.18,'九龍佑寧堂','KOWLOON UNION CHURCH','#703d32','#f9e4b4');
        block(m,t,0,bottom+8.54,.22,1.73,0,.28,stone);
        block(m,t,0,bottom+9.58,1.18,.19,0,.28,stone);
      }
    }
    if(far)return;
    for(let i=0;i<17;i++){
      const v=i/17;
      rect(m,f,-1.16,e+v*(ridge-e),20.8,.06,(r+.52)*(1-v)+.08,'#82918b');
    }
    for(let i=0;i<17;i++)rect(m,g,0,9+i*.39,18,.02,.028,'#bf7253');
    // Shallow stone treads lead up from the pavement into the arch.
    for(let i=0;i<3;i++)block(m,f,-5.5,bottom-.46+i*.14,4.18,.15,9.81,1.13-i*.28,stone,'#b5ac9e');
    for(const u of [-11,-.63,3,6.6,10.2]){
      const v=9.8,[x,,z]=f.at(u,0,v),a=height(x,z);
      block(m,f,u,a-.47,.43,1.88,v,.46,brick);
      block(m,f,u,a+1.41,.55,.16,v-.05,.6,stone);
      if(u<0||u>10)continue;
      for(let j=0;j<11;j++)rect(m,f,u-3.32+j*.29,a,.048,1.32,v+.2,iron);
      rect(m,f,u-1.78,a+1.15,3.45,.063,v+.2,iron);
    }
  }
  function park(m,l,s,height){
    // The two surveyed Jordan Road gates bracket a masonry sign wall.
    const f=plane(-205,-1055.7,.245,-.9695,33);
    const y=height(-205,-1055.7);
    for(const x of [-16,-8,-4,4,8,16]){
      block(m,f,x,y-.78,.94,3.72,-.5,1.08,'#a49e8c','#948a7a');
      for(let i=0;i<3;i++)block(m,f,x,y+2.9+i*.18,1.46-i*.24,.19,-.69+i*.12,1.46-i*.24,'#306758','#527c60');
      rect(m,f,x,y+.81,.48,1.82,.61,'#cec4aa');
      rect(l,f,x,y+2.64,.59,.17,.64,warm);
    }
    for(const x of [-12,0,12]){
      block(m,f,x,y-.7,7.9,2.91,-.3,.6,'#c7beaa');
      block(m,f,x,y+2.21,7.98,.28,-.48,.96,'#325e50');
      for(let j=0;j<31;j++)rect(m,f,x-3.78+.252*j,y+2.22,.07,.23,.5,'#649071');
      if(x)for(let j=-2;j<=2;j++){
        rect(m,f,x+j*1.26,y+.78,.68,.81,.33,'#526759');
        for(let i=-1;i<=1;i++)rect(m,f,x+j*1.26+i*.18,y+.78,.055,.81,.35,stone);
      }
    }
    label(s,f,0,y+1.44,.36,7,1.15,'九龍佐治五世紀念公園','KING GEORGE V MEMORIAL PARK','#c8bfa4','#293f35');
    // Public playing area beside Min Street. Markings stay on its surface.
    for(const x of [-155,-111]){
      const pitch=plane(x,-1003,.23,-.973,28);
      const at=(u,v,h)=>{const p=pitch.at(u,0,v);p[1]=height(p[0],p[2])+h;return p;};
      function stripe(a,b,c,d,h,col){
        m.quad(at(a,b,h),at(a,d,h),at(c,d,h),at(c,b,h),col);
      }
      for(let a=-14;a<14;a+=4)for(let b=-8;b<8;b+=4)stripe(a,b,a+4,b+4,.16,'#648b78');
      for(const u of [-13.5,0,13.5])for(let j=-7;j<7;j+=2)stripe(u,j,u+.13,j+2,.21,cream);
      for(const v of [-7,7])for(let i=-13.5;i<13.5;i+=3)stripe(i,v,i+3,v+.13,.21,cream);
    }
  }
  function academic(m,l,s,f,y,top,kind,gate,far,id,j){
    const primary=kind==='primary',tak=kind==='tak',w=f.w;
    const palette=primary?['#bddde6','#495b68','#7cabc0']:tak?['#dcc899','#445c56','#f0dfb7']:['#e8e3d9','#486670','#cbc4ae'];
    bands(m,f,y,top,id,palette,w>11,far,3.75);
    if(far||w<5)return;
    const span=kind==='campus'?.29:.43;
    if(primary||tak||gate){
      for(let i=0;i<Math.floor(w/4);i++){
        const u=2+i*4-w/2;
        block(m,f,u,y,.41,top-y,0,span,primary?['#706497','#698eb5','#52a185','#e5bf48','#e68044','#ba5050'][i%6]:palette[2]);
      }
      block(m,f,0,top-.38,w,.55,0,span+.18,cream);
    }
    if(!gate)return;
    const name=primary?['佐敦道官立小學','JORDAN ROAD GOVERNMENT PRIMARY SCHOOL']:tak?['德信學校','TAK SUN SCHOOL']:['拔萃女書院',"DIOCESAN GIRLS’ SCHOOL"];
    const x=id===256946&&j===16?-44:0;
    const width=Math.min(w-.2,16),color=primary?'#33668f':tak?'#61432b':'#234673';
    block(m,f,x,y-.24,width,6.81,.11,.27,color);
    for(let i=-2;i<=2;i++){
      rect(m,f,x+i*1.68,y,1.51,3.36,.41,'#223a46');
      rect(m,f,x+i*1.68,y+2.49,1.51,.13,.46,'#99ada6');
    }
    for(const u of [-1,1])block(m,f,x+u*4.54,y-.34,.41,4,.23,.32,cream);
    label(s,f,x,y+5.18,.44,width-.56,2.09,...name,color,cream);
    block(m,f,x,y+3.49,width,.25,.19,primary?1.29:.68,cream);
    rect(l,f,x,y+3.48,9.4,.073,.91,warm);
  }
  const entrances={
    99540:[15,'官涌市政大廈','KWUN CHUNG MUNICIPAL SERVICES BUILDING'],
    10656:[9,'中港薈','CORONATION CIRCLE'],
    210875:[6,'九龍木球會','KOWLOON CRICKET CLUB'],
    161904:[12,'九龍草地滾球會','KOWLOON BOWLING GREEN CLUB'],
    225182:[2,'香港逸東酒店','EATON HK'],
    60006:[6,'彌敦酒店','NATHAN HOTEL']
  };
  function canopy(m,l,f,y){
    const rad=2.48;
    for(let i=0;i<12;i++){
      const p=(a,d)=>f.at(Math.cos(a*Math.PI/12)*rad,y+3.6+Math.sin(a*Math.PI/12)*1.7,d);
      m.quad(p(i,.22),p(i,3.35),p(i+1,3.35),p(i+1,.22),i%2?'#41726d':'#4b7e79');
      m.quad(p(i,3.35),p(i,3.46),p(i+1,3.46),p(i+1,3.35),'#d3dbc1');
    }
    for(const a of [-1,1])block(m,f,a*rad,y-.29,.16,3.89,3.1,.16,iron);
    rect(l,f,0,y+3.37,4.5,.085,1.68,warm);
  }
  const finishes={
    civic:['#c3bdb0','#476566','#9f9f93'],circle:['#aa8662','#416575','#edce99'],
    club:['#e7dfbe','#3c594a','#729180'],eaton:['#8a5e4e','#324346','#b98e74'],
    nathan:['#af9a75','#364446','#d0bd9a'],hall:[brick,'#423f35',stone],
    emporium:['#dbc9a1','#4e5248','#aa967e'],office:['#ccb494','#344c50','#dfc8af'],
    lucky:['#8eb7a4','#43585a','#e2dec7'],foremost:['#b5a491','#40575a','#ddc9a2'],
    mall:['#41535b','#396377','#93a9a8'],hotel:['#98806a','#45525b','#c5b297'],
    shops:['#bfada1','#47585b','#d6c8ad'],estate:['#e3c9a7','#475864','#b88e70']
  };
  function clubhouse(m,l,s,f,y,top,bowls,far){
    const w=f.w,half=w/2+.7,finish=bowls?'#aaa692':'#e2d7bd';
    const eaves=bowls?top-1.32:top-.21;
    rect(m,f,0,y-1,w,top-y+1,.09,finish);
    if(bowls){
      const p=(x,a,d)=>f.at(x,eaves+a,d);
      for(const side of [1,-1]){
        const rim=side===1?1.4:-22.5;
        m.quad(p(-half,0,rim),p(half,0,rim),p(9,3.85,-10),p(-9,3.85,-10),slate);
        m.tri(p(half*side,0,1.4),p(half*side,0,-22.5),p(9*side,3.85,-10),'#3b4c49');
      }
      block(m,f,0,eaves-.29,2*half,.31,.08,1.41,'#523c31');
      if(!far)for(let k=0;k<14;k++){
        const a=k/14;
        rect(m,f,0,eaves+a*3.85,2*half-2*a*(half-9),.083,1.44-11.4*a,'#71857a');
      }
    }else{
      block(m,f,0,top-.32,w+.21,.58,.01,.42,cream);
      block(m,f,0,top+.16,w+.33,.12,.01,.54,stone);
    }
    if(far)return;
    for(const dir of [-1,1])for(let j=0;j<3;j++){
      const x=dir*(4.45+j*(bowls?3.52:2.63));
      block(m,f,x,y+.3,2.36,2.61,.1,.16,cream);
      rect(m,f,x,y+.57,2.07,2.26,.28,'#335156',glass(2,1,j+3));
      if(!bowls)for(let k=0;k<10;k++){
        const a=i=>Math.PI*i/10;
        const p=(i,r)=>f.at(x+r*Math.cos(a(i)),y+2.83+r*Math.sin(a(i)),.29);
        m.quad(p(k,1.19),p(k+1,1.19),p(k+1,1.04),p(k,1.04),cream);
        m.tri(p(k,1.04),p(k+1,1.04),p(k,0),'#335156');
      }
      for(const a of [-1,0,1])rect(m,f,x+a*.54,y+.55,.071,2.29,.32,cream);
      rect(m,f,x,y+2.25,2.17,.07,.33,cream);
      block(m,f,x,y+.36,2.39,.21,.09,.42,stone);
      block(m,f,x,y-.26,2.41,.55,.35,.58,'#836d54');
      for(let i=-1;i<=1;i++)block(m,f,x+i*.78,y+.29,.76,.43+.15*(i===0),.44,.42,i?'#496044':'#697447');
    }
    block(m,f,0,y-.29,6,3.51,.1,.11,'#374f49');
    for(let i=-2;i<=2;i++)rect(m,f,i*1.04,y+.15,.95,2.81,.26,'#243d3a',glass(1,1,i+4));
    for(const dir of [-1,1]){
      block(m,f,dir*3,y-.4,.43,4.13,.51,.38,cream);
      rect(l,f,dir*3,y+1.8,.21,.79,.91,warm);
    }
    block(m,f,0,y+3.06,7.55,.33,.06,1.09,bowls?iron:stone);
    label(s,f,0,y+4.1,1.1,7.09,1.27,bowls?'九龍草地滾球會':'九龍木球會',bowls?'KOWLOON BOWLING GREEN CLUB':'10   KOWLOON CRICKET CLUB',bowls?'#264939':'#eee6cf',bowls?cream:'#324434');
    block(m,f,0,y+3.39,7.45,1.44,.09,.98,bowls?'#254b37':cream);
    if(bowls)for(let i=-4;i<=4;i++)block(m,f,i*3,eaves-.91,.18,.68,.18,.9,'#69503e');
  }
  const mouths={259808:['B1',3,0],179481:['B2',2,3],325443:['C1',0,3],325444:['C2',0,1]};
  function station(m,l,s,b,ff,height,far){
    const [ref,wall,opening]=mouths[b.id],h=b.top;
    roof(m,b,h,iron);
    for(let i=0;i<ff.length;i++){
      const f=ff[i],w=f.w,[x,,z]=f.at(0,0,0),base=height(x,z);
      rect(m,f,0,Math.min(base,b.basePD)-.35,w,h-Math.min(base,b.basePD)+.35,0,'#748681');
      if(far)continue;
      rect(m,f,0,h-.36,w,.37,.045,'#284452');
      rect(m,f,0,h-.47,w,.09,.05,cream);
      if(i===wall){
        const p=w/7;
        for(let k=-3;k<=3;k++)rect(m,f,p*k,base+.68,p-.1,h-base-1.26,.06,'#37555b');
        block(m,f,0,h-1.44,w-.14,.93,0,.1,'#1e4052');
        tag(s,f,0,h-1.41,4.56,.85,.12,HKRailMarks.header('佐敦','Jordan',ref,4.56,.85));
      }else if(i===opening){
        rect(m,f,0,base-.12,w-.19,2.55,.04,'#14222c');
        for(let k=0;k<4;k++)rect(m,f,0,base+.08*k,w-.29,.05,.06,'#bbc2ba');
        tag(s,f,0,base+2.34,w,.6,.08,HKRailMarks.header('佐敦','Jordan',ref,w,.6));
        rect(l,f,0,base+2.28,w-.07,.072,.083,cream);
      }
    }
  }
  // Exposed elevations on Woosung, Parkes and Jordan roads. No shops
  // across the seam between the two survey sheets at z = -1000.
  const retail={
    186577:[0],186580:[1,3,4,5],186379:[0],90678:[5,7],72183:[1],148959:[2],
    186579:[0,1],225453:[0,1],251361:[1,2,7],72181:[2,3]
  };
  const vendors=[
    ['西餅麵包','BAKERY','#783f35'],['茶餐廳','CAFE','#226454'],['眼鏡','OPTICAL','#30536d'],
    ['上海理髮','BARBER SHOP','#793134'],['足浴','FOOT MASSAGE','#605437'],['海鮮小炒','SEAFOOD','#97382f'],
    ['鮮果冰室','FRESH JUICE','#277365'],['找換店','EXCHANGE','#bf7729'],['潮州粉麵','NOODLES','#8b3a27']
  ];
  function row(m,l,s,f,y,id,j){
    const n=Math.max(1,Math.round(f.w/5.5)),w=f.w/n;
    for(let i=0;i<n;i++){
      const k=(id+2*j+5*i)%vendors.length;
      shop(m,l,s,f,w*(i+.5-n/2),y,w-.055,...vendors[k],cream,k%3!==2);
    }
    if(f.w>13&&[186577,186580,90678,186579].includes(id)&&j!==5){
      const [name,,bg]=vendors[(id+2*j)%vendors.length];
      blade(m,l,s,f,-f.w*.28,y+4.3,name,bg,cream);
    }
  }
  // Three survey footprints per mansion, each with its own pair of light wells.
  // Pull the long street faces in at each of the upper five floors, keeping
  // the party walls lined up across the block.
  const trades=[
    ['文華冰室','MAN WAH CAFE','#226451'],['渡船角粉麵','NOODLES','#963e29'],
    ['老街茶莊','TEA HOUSE','#41564b'],['街坊辦館','GROCER','#2a5372'],
    ['文記燒味','ROAST MEAT','#a82725'],['街角花店','FLORIST','#775246'],
    ['合記五金','HARDWARE','#285366'],['粥麵專家','CONGEE','#b45f2f'],
    ['海味雜貨','DRIED SEAFOOD','#764434'],['文昌餅家','BAKERY','#ac5236']
  ];
  function mansion(m,l,s,b,ff,height,far){
    const group=kinds.estate.indexOf(b.id),tone=['#dcb99d','#dec9a7','#debeae','#cec7aa'][Math.floor(group/3)%4];
    const cx=b.p.reduce((v,p)=>v+p[0],0)/b.p.length;
    const z0=b.p.reduce((a,[x,z])=>a+z*.971-x*.239,0)/b.p.length;
    const inset=(p,d)=>p.map(([x,z])=>{
      const v=(z*.971-x*.239-z0)*d/11.45;
      return [x+.239*v,z-.971*v];
    });
    const y=b.basePD+4.42,step=(b.top-y)/17;
    const rings=[0,1,2,3,4,5].map(k=>inset(b.p,k*.94));
    const fronts=rings.map(faces);
    roof(m,{p:rings[5]},b.top,'#a8a08c');
    for(const [i,f] of ff.entries()){
      const w=f.w,[x,,z]=f.at(0,0,0),floor=height(x,z),end=w>18;
      const external=w>9&&(!end||(group%3===0&&x<cx)||(group%3===2&&x>cx));
      rect(m,f,0,floor-1,w,y-floor+1,0,'#9d8b74');
      if(external&&!far){
        const n=end?3:2;
        for(let k=0;k<n;k++){
          const u=(k+.5-n/2)*w/n,index=(group*7+i*3+k)%trades.length;
          if(!end&&k===0&&i%2===0){
            block(m,f,u,floor-.35,w/n,4.57,0,.24,'#60736e');
            rect(m,f,u,floor,2.5,2.94,.26,'#263638');
            for(let j=-3;j<=3;j++)rect(m,f,u+j*.33,floor,.045,2.89,.28,cream);
            label(s,f,u,floor+3.49,.31,w/n-.24,1.03,b.n,b.en.toUpperCase(),'#eee3ca','#613c2e');
            rect(l,f,u,floor+2.85,2.6,.12,.3,'#ffc986');
          }else shop(m,l,s,f,u,floor,w/n,...trades[index],cream,index%3!==2);
        }
        block(m,f,0,y-.35,w,.35,.04,1.27,'#ad9d83',cream);
        if(end||i===4)blade(m,l,s,f,w*.29,y+.46,trades[group%10][0],trades[group%10][2],cream);
      }
      for(let k=0;k<6;k++){
        const a=k?fronts[k][i]:f,base=y+(k?11+k:0)*step,h=k?step:12*step;
        rect(m,a,0,base,a.w,h,0,tone);
        if(k){
          const before=fronts[k-1][i];
          m.quad(before.at(-before.w/2,base,0),before.at(before.w/2,base,0),a.at(a.w/2,base,0),a.at(-a.w/2,base,0),'#c5bfab');
        }
        if(!external)continue;
        const n=Math.round(a.w/2.92),pitch=a.w/n;
        rect(m,a,0,base+.61,a.w-.34,h-.94,.028,'#506264',glass(n*2,k?1:12,group+i));
        for(let j=0;j<(k?1:12);j++){
          const q=base+j*step;
          rect(m,a,0,q,a.w,.78,.07,tone);
          if(far)continue;
          ledge(m,a,0,q+.76,a.w,.24,cream);
          rect(m,a,0,q+2.48,a.w,.075,.08,'#abaca1');
          if(j<7){
            const u=((i+j*3+group)%n+.5-n/2)*pitch;
            block(m,a,u,q+.22,.83,.62,.075,.44,'#dad3bc','#b6aa97');
            rect(m,a,u-.08,q+.3,.52,.45,.52,'#64716b');
            if(j%3===1)rect(m,a,-u,q+2.02,1.84,.64,.10,'#bac7bb');
          }
        }
        if(!far)for(let j=0;j<n;j++){
          const u=(j+.5-n/2)*pitch;
          rect(m,a,u,base,.085,h,.09,cream);
          rect(m,a,u-pitch*.46,base,.27,h,.1,tone);
          if(j===0)block(m,a,u-pitch*.31,base,.14,h,.07,.15,'#97897b');
        }
        if(k===5)block(m,a,0,b.top-.4,a.w,.64,-.1,.25,cream);
      }
    }
  }
  function elevation(m,l,s,b,height,far){
    const id=b.id,kind=byId.get(id),top=b.top,raised=b.base>2,ff=faces(b.p);
    if(kind==='estate')return mansion(m,l,s,b,ff,height,far);
    if(kind==='station'){station(m,l,s,b,ff,height,far);return;}
    if(kind==='nave'){church(m,l,s,height,far);return;}
    const entry=entrances[id],palette=finishes[kind]||finishes.shops;
    roof(m,b,top,kind==='club'?'#456252':kind==='hall'?slate:'#958e80');
    for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,b.basePD,f.w,top-b.basePD,0,palette[0]);
    for(const [j,f] of ff.entries()){
      const w=f.w,[x,,z]=f.at(0,0,0),y=raised?b.basePD:height(x,z);
      const base=raised?y:Math.min(b.basePD,y-.55);
      const main=entry&&j===entry[0]&&w>10;
      if(main&&kind==='club'){
        clubhouse(m,l,s,f,y,top,id===161904,far);continue;
      }
      if(kind==='campus'||kind==='primary'||kind==='tak'){
        const gate=id===256946&&(j===16||j===22)||id===162802&&j===10||id===161903&&j===8;
        rect(m,f,0,base,w,y-base,0,kind==='primary'?'#b1c5c6':cream);
        academic(m,l,s,f,y,top,kind,gate,far,id,j);
        continue;
      }
      if(kind==='hall'){
        rect(m,f,0,base,w,top-base,0,brick);
        block(m,f,0,top-.31,w,.33,0,.23,stone);
        rect(m,f,0,y+.31,w,.18,.03,stone);
        if(w>4&&!far){
          const n=Math.max(1,Math.floor(w/3.18));
          for(let i=0;i<n;i++)lancet(m,l,f,((i+.5)/n-.5)*w,y+1,.79,2.4,.16);
        }
        continue;
      }
      if(w<.62){rect(m,f,0,base,w,top-base,0,palette[0]);continue;}
      if(kind==='emporium'&&(j===7||j===8)){
        rect(m,f,0,base,w,y-base,0,palette[0]);yue(m,l,s,f,j,y,top,far);continue;
      }
      if(kind==='dairy'&&x>55&&w>3&&f.at(0,0,1)[0]>x+.98){
        rect(m,f,0,base,w,y+4.26-base,0,'#c6b8a2');parkes(m,l,s,b,f,y,far);continue;
      }
      if(kind==='hotel'&&w<4.5){
        rect(m,f,0,base,w,top-base,0,palette[1],glass(1,id===325442?12:4,j));
        if(!far)for(let k=0;k<(raised?12:4);k++)rect(m,f,0,base+k*(top-base)/(raised?12:4),w,.74,.04,palette[0]);
        continue;
      }
      const lucky=kind==='lucky'&&(j===1||j===4),fo=kind==='foremost'&&j===1;
      const jd=kind==='mall'&&(j===2||j===3||j===9)&&w>22;
      const commercial=id===209231&&(j===1||j===2)&&w>15&&z<-1000.1||id===225456&&j===3||id===123637&&j===14;
      const frontage=kind==='row'&&w>4&&retail[id].includes(j)&&Math.abs(z+1000)>.1;
      const four=id===161669&&j===3;
      const active=!raised&&(frontage||four||jd||commercial||lucky||fo||main);
      const v=active?y+4.35:base;
      if(active)rect(m,f,0,base,w,v-base,0,'#4e504b');
      if(lucky||fo||frontage)oldBlock(m,f,v,top,id,palette,far);
      else bands(m,f,v,top,id,palette,main||jd||commercial||kind==='office'&&w>19||kind==='hall'||kind==='civic'&&w>16,far,kind==='club'?3.6:3.45);
      if(far||w<3.5)continue;
      if(frontage)row(m,l,s,f,y,id,j);
      else if(four){
        shop(m,l,s,f,-4.11,y,6.64,'四海大廈','FOURSEAS BUILDING','#364a4d');
        exit(m,l,s,f,2,y,'D');
      }else if(lucky||fo){
        const text=fo?'福樂大廈':'華豐大廈',n=fo?3:5,p=w/n;
        const legends=[['中西藥房','DISPENSARY'],['找換店','EXCHANGE'],[text,fo?'FOREMOST BUILDING':'NEW LUCKY HOUSE'],['金飾','GOLD'],['賓館','GUEST HOUSE']];
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*p;
          shop(m,l,s,f,u,y,p-.05,...legends[i],['#992f25','#cd8832','#3d4c46','#944323','#2b555c'][i]);
        }
        if(lucky)for(let k=0;k<6;k++){
          const h=y+5+k*3.1;
          for(let i=0;i<7;i++){
            const u=(i-3)*4.56;
            m.tri(f.at(u-2,h+.58,.18),f.at(u,h-.23,.18),f.at(u+2,h+.58,.18),cream);
          }
        }
        blade(m,l,s,f,w*.27,y+4.5,text,fo?'#584635':'#284f47','#ffe393');
        block(m,f,0,y+4.12,w,.29,.14,1.04,'#dcc6a9');
      }else if(jd){
        for(let a=-w/2+1.46;a<w/2;a+=3.14)block(m,f,a,v,.19,top-v,0,.32,'#9ab4bf',iron);
        if(!raised){
          const face=j===2;
          street(m,l,s,f,y,w,id,[j,'佐敦薈','JD MALL'],'centre',true);
          const u=face?w*.21:-w*.21;
          block(m,f,u,y+5.04,10.1,12.3,.35,.44,'#325361');
          label(s,f,u,y+14.23,.82,9.86,4.56,'JD','MALL','#25554f','#fbd563');
          label(s,f,u,y+10.74,.82,9.86,2.39,'佐 敦 薈','','#eeb84d','#245346');
          for(let k=0;k<5;k++)rect(m,f,u,y+5.26+.83*k,9.86,.24,.84,['#c48235','#648d74'][k%2]);
          rect(l,f,u,y+9.33,9.89,.13,.86,warm);
        }
      }else if(commercial)street(m,l,s,f,y,w,id,null,'star',id===209231);
      else if(main){
        if(kind==='civic'){
          for(const dir of [-1,1]){
            for(let i=0;i<4;i++)rect(m,f,dir*(3.85+1.92*i),y,1.74,4.85,.15,'#4f6867',glass(1,2,i));
            rect(m,f,dir*1.16,y,2.18,3.49,.19,'#253e43');
            for(let i=0;i<9;i++)rect(m,f,dir*1.17,y+i*.17,2.14,.068,.21,'#adaaa0');
          }
          block(m,f,0,y+6.37,w,2.64,.11,.22,'#315453');
          label(s,f,0,y+7.68,.37,17,2.42,entry[1],entry[2],'#315453',cream);
          canopy(m,l,f,y);
        }else{
          street(m,l,s,f,y,w,id,entry,kind==='circle'?'gold':'ivory',false);
          if(kind==='eaton'){
            for(let i=0;i<14;i++)block(m,f,-12.5+1.92*i,y+5.58,.21,7.37,0,.42,'#b88169');
            label(s,f,0,y+9.2,.5,16,3.5,'E A T O N','','#a5442b','#fff0cf');
          }
        }
      }
    }
    if(kind==='hotel')prudential(m,l,s,b,height,far);
  }
  function batch(g,s,height,far=false){
    let m,l;
    function begin(){
      m??=shell('佐敦 · 建築',g,'rooms');
      l??=shell('佐敦 · 夜燈',g);
    }
    return {
      draw(b){
        if(!replaces(b))return false;
        begin();elevation(m,l,s,b,height,far);return true;
      },
      finish(gate){
        if(gate&&!far){begin();park(m,l,s,height);}
        m?.finish();
        if(!far)l?.finish('night');
      }
    };
  }
  return {batch,replaces,geometry:{pitch,block,shop,bands,oldBlock,blade,glass,plane,lancet}};
})();
