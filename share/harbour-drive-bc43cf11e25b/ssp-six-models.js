// Secondary neighbourhoods of Sham Shui Po. Geometry is created per scenery
// tile and shares the existing window shader, night batch and bilingual atlas.
window.HKSSPSixModels=(()=>{
  'use strict';
  const ids=new Set([5077694,226722,265380,7108704,6313141]);
  const owns=id=>ids.has(id),replaces=b=>!b.foundation&&owns(b.id);
  const bone='#f1e7cf',stone='#bcb7a4',ink='#243b46',jade='#22665e',brass='#c19550',light='#ffdda1',blue='#397c96';
  // Survey-grid centres and axes of the six outdoor pools. Use oriented
  // terraces instead of allowing the hill mesh to run through the water.
  const pools=[
    [-790,-4712.4,49.7,20.5,.775,.632,8],[-840.3,-4764.3,49.6,19.7,.641,-.768,8],
    [-847.4,-4793.4,16.2,13.1,.767,.642],[-859.3,-4779.6,16.2,13.1,.767,.642],
    [-869.9,-4766,16.2,13.1,.775,.632],[-777.9,-4735.2,10.1,10.3,.765,.644]
  ];
  const deck=13.65;
  const inPoolBox=(x,z)=>x> -894&&x< -749&&z> -4819&&z< -4674;
  function poolEdge(x,z){
    let edge=Infinity;
    for(const [a,b,w,h,c,s] of pools){
      const u=x-a,v=z-b;
      edge=Math.min(edge,Math.max(Math.abs(c*u+s*v)-w*.5,Math.abs(c*v-s*u)-h*.5));
    }
    return edge;
  }
  function terraces(ground){
    return (x,z)=>{
      const y=ground(x,z);
      if(!inPoolBox(x,z))return y;
      const weight=Math.max(0,Math.min(1,(12-poolEdge(x,z))/7));
      return y+(Math.min(y,deck-.34)-y)*weight;
    };
  }
  function clearTree(x,z){
    if(x> -740||x< -2800||z> -3100||z< -5050)return false;
    if(inPoolBox(x,z))return poolEdge(x,z)<2;
    if(Math.abs(x+1340)<85&&Math.abs(z+3188)<78){
      const u=(x+1342)*.78+(z+3213)*.626,v=-(x+1342)*.626+(z+3213)*.78;
      return v> -8&&v<76&&Math.abs(u)<13;
    }
    return (x+1031)**2+(z+4655)**2<12**2||Math.abs(x+1244)<8&&Math.abs(z+4998)<6;
  }
  // Split the watercourse at bends so its upper reaches stream independently.
  const creek=[[-2851,-5666],[-2834,-5641],[-2789,-5613],[-2785,-5606],[-2791,-5597],[-2783,-5573],[-2792,-5563],[-2777,-5526],[-2768,-5491],[-2748,-5469],[-2742,-5449],[-2702,-5415],[-2701,-5400],[-2711,-5374],[-2709,-5359],[-2693,-5356],[-2688,-5333],[-2694,-5315],[-2693,-5283],[-2680,-5240]];
  function allot(stream){
    for(const [x,z,site] of [[-2680,-4817,'pet'],[-2600,-4635,'kom'],[-1342,-3213,'park'],[-1260,-5002,'arch']])
      (stream.bucket(x,z).sixSites??=[]).push(site);
    for(let i=1;i<creek.length;i++)(stream.bucket(...creek[i]).sixSites??=[]).push(i);
  }
  function batch(group,signs,height,far=false){
    const {faces,shell}=HKCoastModels.geometry,{rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,block,plane}=HKJordanModels.geometry;
    let m,l;
    function init(){
      m??=shell('深水埗 · 山谷與邨里',group,'rooms');
      if(!far)l??=shell('深水埗 · 邨里燈光',group);
    }
    const offset=(f,u,d)=>{const [x,,z]=f.at(u,0,d);return height(x,z);};
    const panel=(...args)=>rect(m,...args),box=(...args)=>block(m,...args);
    const sign=(...args)=>{if(!far)label(signs,...args);};
    const glow=(...args)=>{if(!far)rect(l,...args);};
    function bench(f,u,y,d){
      box(f,u,y+.38,2.4,.12,d,.55,'#875139','#af7040');
      for(const k of [-1,1])box(f,u+k*.87,y-.18,.12,.57,d+.05,.44,ink);
      for(let i=0;i<3;i++)box(f,u,y+.58+i*.123,2.4,.092,d,.08,'#ad7649');
    }
    function basins(){
      for(const [i,[x,z,w,h,c,s,lanes]] of pools.entries()){
        const f=plane(x,z,-s,c,w),y=deck+i*.008;
        const v=h/2;
        box(f,0,9.1,w+1.42,y-9.1,-v-.74,h+1.48,'#a3a898','#e6d6b4');
        panel(f,0,9.1,w+1.42,y-9.1,-v-.74,'#b5b8af');
        ledge(m,f,0,y+.025,w,v,lanes?'#279ab1':'#64c4ca',-v);
        if(far)continue;
        // Tile border, safety rail and access ladder on the long basins.
        if(lanes){
          for(const side of [-1,1]){
            for(let j=0;j<17;j++)box(f,(j-8)*w/16,y,.073,1,side*(v+.56),.073,ink);
            for(const h of [.41,.91])box(f,0,y+h,w,.064,side*(v+.56),.072,bone);
          }
          for(const u of [-7,7])for(const k of [-1,1]){
            box(f,u+k*.41,y,.084,.62,v,.067,stone);
            box(f,u+k*.41,y+.6,.084,.065,v,.53,bone);
          }
        }
        for(const k of [-1,1]){
          ledge(m,f,0,y+.045,w+.12,k*v+.09,bone,k*v-.09);
          ledge(m,f,k*w/2,y+.046,.18,v,bone,-v);
        }
        if(lanes)for(let j=0;j<lanes;j++){
          const d=(j+.5)*h/lanes-v;
          ledge(m,f,0,y+.043,w-3,d+.12,'#165877',d-.12);
          if(j>0)for(const side of [-1,1]){
            const lane=d-.5*h/lanes;
            ledge(m,f,side*(w/4-2.5),y+.07,w*.5-5,lane+.076,j===4?bone:'#efc752',lane-.076);
            ledge(m,f,side*(w/2-2.5),y+.07,5,lane+.076,'#bf4034',lane-.076);
          }
          for(const k of [-1,1]){
            ledge(m,f,k*(w*.5-1.5),y+.047,.22,d+.54,'#165877',d-.54);
            box(f,k*(w*.5+.35),y,.44,.38,d-.21,.42,bone);
            box(f,k*(w*.5+.35),y+.38,.6,.09,d-.3,.6,blue);
          }
        }
        if(i===5)for(const k of [-1,1]){
          box(f,k*2,y,.7,2+k,-v-.56,.62,'#88999e');
          box(f,k*2,y+2+k,.72,.14,-v-.68,3.3,bone);
        }
      }
    }
    function poolHouse(f,j,y,t){
      const w=f.w;
      panel(f,0,y,w,t-y,0,'#dbd9c5');
      if(w<2)return;
      panel(f,0,t-6.1,w,4.7,.035,'#2f657a',glass(Math.ceil(w/2),2,j));
      box(f,0,t-1.4,w,.56,0,.36,blue,ink);
      if(far)return;
      for(let i=0,n=Math.ceil(w/2.1);i<n;i++){
        const u=((i+.5)/n-.5)*w;
        box(f,u,t-6.4,.24,5.8,.05,.38,bone);
        const h=.68+.44*Math.sin(i*.55);
        panel(f,u,t-2.25-h,w/n,h,.08,['#53b7bd','#72c1ca','#4390ac'][i%3]);
      }
      if(j!==8)return;
      box(f,0,y,18,3.5,0,.24,ink);
      for(let i=-5;i<=5;i++)panel(f,i*1.5,y+.06,1.38,2.72,.29,'#598792',glass(1,1,i+6));
      for(const a of [-8,-4,4,8])box(f,a,y-.6,.46,4.12,.25,1.8,bone);
      box(f,0,y+3.32,19,.49,.22,2.15,'#258798',ink);
      glow(f,0,y+3.37,18.8,.062,2.4,light);
      sign(f,0,y+4.65,1.01,15.3,1.7,'李鄭屋游泳池','LEI CHENG UK SWIMMING POOL','#196887');
      for(const k of [-1,1]){
        box(f,k*13.81,y+.1,8,1.12,.03,.25,'#2b7a8b');
        for(let i=0;i<11;i++)box(f,k*(9.9+i*.77),y+3.47+.48*Math.sin(i*.56),.78,.26,.03,.2,i<6?blue:'#52beba');
      }
      for(let j=0;j<5;j++)box(f,-13+j*.95,y+.35,.7,1.5+Math.cos(j*1.4),0,.14,j%2?blue:'#45aaba');
    }
    function civic(f,j,y,t,upper){
      const w=f.w,h=t-y,red='#9a4635';
      panel(f,0,y,w,h,0,upper?'#d6c8af':'#ad5c44');
      const floors=upper?7:3,step=h/floors;
      for(let i=0;i<floors;i++){
        const v=y+step*i;
        panel(f,0,v+.59,w-.64,step*.68,.052,ink,glass(Math.ceil(w/2),1,i+j));
        box(f,0,v+step-.5,w,.46,0,.24,bone,stone);
      }
      if(far)return;
      for(let i=0,n=Math.ceil(w/3);i<=n;i++)box(f,(i/n-.5)*(w-.36),y,.32,h,.05,.38,i%3?bone:red);
      if(upper){
        if(j===2)for(const k of [-1,1]){
          box(f,k*9,y,2.9,h,0,.67,red);
          for(let i=0;i<12;i++)panel(f,k*9,y+2+i*2.1,2.45,.14,.69,brass);
        }
        return;
      }
      if(j!==3)return;
      const grade=offset(f,0,.65);
      box(f,0,grade-.56,w-.6,4.48,0,.46,jade);
      for(let j=-4;j<=4;j++){
        const u=j*2.7;
        panel(f,u,grade,2.48,3.18,.52,ink,glass(2,1,j+6));
        panel(f,u,grade+2.35,2.48,.092,.55,brass);
        for(let k=0;k<3;k++)panel(f,u+.73*(k-1),grade+1.1,.34,.64,.56,k===1?'#df9b4a':'#cecfbb');
      }
      box(f,0,grade+3.49,w-.48,.51,0,1.61,'#d5a25e',ink);
      glow(f,0,grade+3.54,w-.84,.118,1.64,light);
      sign(f,0,grade+4.96,.6,15,1.71,'元州街市政大廈','UN CHAU STREET MUNICIPAL SERVICES BUILDING',red);
      sign(f,0,grade+8.13,.61,12,1.64,'元州街公共圖書館','UN CHAU STREET PUBLIC LIBRARY',jade);
      for(const k of [-1,1])for(let i=0;i<7;i++){
        const h=3+(i+1)%4*.57;
        box(f,k*(8.4+i*.66),grade+6,.55,h,.41,.35,[red,brass,jade,stone][i%4]);
      }
    }
    function utilities(f,j,y,t,power){
      const w=f.w,h=t-y;
      const tint=power?'#884b3a':'#547b79';
      panel(f,0,y,w,h,0,power?'#b37c60':'#d4d6bd');
      if(w<3)return;
      box(f,0,t-1,w,.86,0,.47,tint,stone);
      const n=Math.ceil(w/(power?8:5.3));
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*w/n;
        if(power){
          box(f,u,y+4,w/n-.7,h-7,0,.14,tint);
          panel(f,u,y+7,w/n-1.6,h-12,.18,ink);
          if(!far)for(let k=0;k<18;k++)panel(f,u,y+7+k*(h-12)/18,w/n-1.43,.37,.26,'#736b5e');
        }else{
          panel(f,u,y+5,w/n-.48,h-6.5,.09,'#416775',glass(3,8,i));
          if(!far)for(let k=0;k<8;k++)box(f,u,y+5+k*(h-6)/8,w/n,.47,.09,.22,k%3?bone:tint);
        }
        if(!far)box(f,u-w/(2*n),y,.41,h,0,.62,bone,stone);
      }
      if(far||j!==(power?2:0))return;
      const base=offset(f,0,.5);
      box(f,0,base-.6,14,4.63,0,.75,ink);
      for(let i=-2;i<=2;i++){
        panel(f,2.6*i,base,2.48,3.66,.8,power?'#646568':'#53838e');
        if(power)for(let k=0;k<10;k++)panel(f,2.6*i,base+k*.34,2.48,.06,.82,'#b9b5a8');
      }
      box(f,0,base+3.93,15.2,.49,0,1.72,tint);
      glow(f,0,base+4,14.9,.12,1.74,light);
      sign(f,0,base+5.15,.82,13.5,1.48,power?'荔枝角變電站':'海達邨服務設施大樓',power?'LAI CHI KOK SUBSTATION':'HOI TAT ESTATE SERVICES FACILITIES',tint);
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const id=b.id,t=b.top,y=b.basePD;
      roof(m,b,t,'#b4b3a6');
      for(const [j,f] of faces(b.p).entries()){
        if(!(b.base>2)){
          const low=Math.min(y,offset(f,-f.w*.5,0),offset(f,f.w*.5,0),offset(f,0,0))-1.3;
          panel(f,0,low,f.w,y-low,0,'#90867b');
        }
        if(id===5077694)poolHouse(f,j,y,t);
        else if(id===226722||id===265380)civic(f,j,y,t,id===265380);
        else utilities(f,j,y,t,id===7108704);
      }
      if(id===5077694)basins();
      return true;
    }
    // Terrain-following paths. All changes of level occur within the parks.
    function surface(f,u,d,h=.11){return f.at(u,offset(f,u,d)+h,d);}
    function strip(f,x1,x2,z1,z2,col,h=.11){
      const n=Math.ceil((z2-z1)/2);
      for(let i=0;i<n;i++){
        const a=z1+i*(z2-z1)/n,b=z1+(i+1)*(z2-z1)/n;
        m.quad(surface(f,x1,a,h),surface(f,x2,a,h),surface(f,x2,b,h),surface(f,x1,b,h),col);
      }
    }
    function flowers(f,u,d,k){
      const y=offset(f,u,d),top=y+4.3+.54*Math.sin(k);
      box(f,u,y-.34,.26,top-y+.34,d,.25,'#785c42');
      for(let i=0;i<5;i++){
        const a=i*2.39+k,v=top+(i===4?1.36:Math.cos(a)*.4),x=u+Math.sin(a)*1.38,z=d+Math.cos(a)*1.38;
        m.quad(f.at(u-.1,top-1.85,d),f.at(u+.1,top-1.85,d),f.at(x+.11,v,z),f.at(x-.11,v,z),'#715238');
        for(let j=0;j<6;j++){
          const p=(n,r,h)=>f.at(x+Math.cos(n*Math.PI/3)*r,v+h,z+Math.sin(n*Math.PI/3)*r);
          const col=['#edb533','#ffce48','#ffd965','#e6ab2d','#f8c445'][(j+k+i)%5];
          m.tri(p(j,1.62,0),p(j+1,1.62,0),p(0,0,-1.03),'#bc8d25');
          m.quad(p(j,1.62,0),p(j+1,1.62,0),p(j+1,1,.88),p(j,1,.88),col);
          m.tri(p(j,1,.88),p(j+1,1,.88),p(0,0,1.27),'#ffdf6b');
        }
      }
    }
    function namCheong(){
      const f=plane(-1342,-3213,.626,-.78),y=offset(f,0,0);
      strip(f,-2.7,2.7,-71,12,'#c8af90');
      for(const k of [-1,1]){
        strip(f,k*2.75-.1,k*2.75+.1,-71,12,bone,.15);
        for(let i=0;i<9;i++)flowers(f,k*(5.75+.82*Math.sin(i)),-i*7.6-6,10+i+k);
        for(const d of [-11,-34,-57])bench(f,k*3.97,offset(f,k*3.97,d),d);
        for(let i=0;i<12;i++){
          const d=-5.7*i-3;
          box(f,k*4.64,offset(f,k*4.64,d)-.57,2.36,.62,d,1.01,'#c7a584','#749655');
          for(let j=0;j<5;j++){
            const u=k*(.65+2*Math.abs(Math.sin(i+j*7)));
            box(f,u,offset(f,u,d)+.119,.11,.023,d+.43*j,.115,j%2?'#db932d':'#f3c751');
          }
        }
        for(const x of [3.6,8.6])box(f,k*x,y-.8,.45,3.51,-.32,.64,'#907357');
        box(f,k*6.1,y-.38,5.33,.81,-.42,1.04,stone);
        box(f,k*6.1,y+2.5,6.42,.29,-.89,1.89,jade);
        for(let i=0;i<9;i++)box(f,k*(3.46+i*.66),y+2.78,.17,.21,-1.2,2.57,'#aa7d55');
        if(k===1)sign(f,6.1,y+1.59,.48,4.74,1.36,'南昌公園','NAM CHEONG PARK',jade);
        else for(let i=0;i<9;i++)box(f,-3.98-i*.53,y+.46,.21,2,-.04,.21,'#936247');
      }
    }
    function petGarden(){
      const f=plane(-2693,-4801,-.866,.5),y=offset(f,0,0);
      strip(f,-1.25,1.25,-25,10,'#b99875');
      for(const k of [-1,1]){
        box(f,k*1.93,y-.8,.22,3.94,-.23,.33,jade);
        for(let i=0;i<8;i++){
          const u=k*(2+i*2.04);
          box(f,u,offset(f,u,0)-.27,.12,1.6,0,.13,jade);
          for(const h of [.17,.56,.94,1.27])
            m.quad(surface(f,u,0,h),surface(f,u+k*2.04,0,h),surface(f,u+k*2.04,0,h+.062),surface(f,u,0,h+.062),jade);
        }
      }
      sign(f,0,y+2.86,.17,4.47,.95,'蝴蝶谷道寵物公園','BUTTERFLY VALLEY ROAD PET GARDEN',jade);
      box(f,0,y+3.33,4.76,.16,-.55,1.02,brass);
      for(const u of [-6,7]){
        strip(f,u-3.28,u+3.28,-14,-6,'#6e9151',.13);
        for(let j=0;j<4;j++){
          const a=u-3.26+j*1.8;
          strip(f,a,a+.81,-6.5,-5.7,'#b5c69c',.18);
        }
        bench(f,u,offset(f,u,-3),-3);
        const g=offset(f,u,-10);
        for(let i=0;i<12;i++){
          const p=(j,d)=>f.at(u+1.19*Math.cos(j*Math.PI/12),g-.22+1.49*Math.sin(j*Math.PI/12),d);
          m.quad(p(i,-11),p(i+1,-11),p(i+1,-8),p(i,-8),i%3?'#e89a39':'#fed272');
          m.quad(p(i,-8.11),p(i+1,-8.11),p(i+1,-7.96),p(i,-7.96),jade);
        }
      }
      for(let i=0;i<9;i++){
        const u=-6+i*1.52;
        box(f,u,offset(f,u,-17)-.2,.19,1.34,-17,.2,i%2?bone:'#e68827');
      }
    }
    function busShelter(){
      const f=plane(-2599,-4634,.94,-.342),y=offset(f,0,0);
      box(f,0,y+3.1,18,.27,-1.27,2.8,'#b03932',stone);
      for(let i=-2;i<=2;i++){
        box(f,i*4.28,y-.8,.15,4,-.3,.22,ink);
        if(i!==2)bench(f,i*4.28+2.14,y,-.3);
        glow(f,i*4.28,y+3.08,1.5,.074,1.55,light);
      }
      sign(f,0,y+2.81,1.56,6.8,.92,'甘泉街巴士總站','KOM TSUN STREET BUS TERMINUS','#96372e');
    }
    function soUkArch(){
      const f=plane(-1260,-5002,-.48,.8773),y=offset(f,0,0);
      for(const k of [-1,1]){
        box(f,k*3.1,y-.49,.54,4.68,-.4,.78,bone,stone);
        box(f,k*3.1,y-.2,.81,.95,-.56,1.06,'#756553');
        box(f,k*3.1,y+.78,.16,2.69,.39,.11,brass);
      }
      box(f,0,y+3.34,7.85,1.13,-.41,.83,'#232424',stone);
      for(const k of [-1,1]){
        box(f,k*4.47,y-1,2.22,1.75,-1.66,2.12,stone,'#67905a');
        box(f,k*4.47,y+.75,2.13,.44,-1.56,1.94,'#43664c','#698e54');
      }
      // A split-level landing bridges the cross-slope between the two piers.
      for(let j=0;j<10;j++){
        const h=21.04-j*.155,d=-4.4+j*1.03;
        box(f,0,h-1.65,4.67,1.65,d,1.034,'#a28262',j%2?'#c4a883':'#c8ac86');
        for(const k of [-1,1])box(f,k*2.35,h-.82,.126,.93,d,1.034,stone,bone);
      }
      box(f,0,y+4.46,8.18,.11,-.52,1.1,brass);
      sign(f,0,y+3.9,.444,4.65,.98,'蘇  屋  邨','SO UK ESTATE','#232424','#e7b858');
    }
    function channel(i){
      const [x,z]=creek[i-1],[a,b]=creek[i],len=Math.hypot(a-x,b-z);
      const f=plane(x,z,(a-x)/len,(b-z)/len);
      const count=Math.ceil(len/1.6);
      const channelPoint=(k,q,h)=>{
        const d=q*len/count;
        const wiggle=Math.sin(Math.PI*q/count)*Math.cos(i+d*.4);
        return surface(f,k*(1+.1*wiggle)+wiggle*.38,d,h);
      };
      const widths=[-2.45,-1.39,-.81,.37,1.45,2.44];
      for(let j=0;j<count;j++)for(let k=0;k<5;k++){
        const u=widths[k],v=widths[k+1];
        const c=['#928675','#507e79',j%3?'#659592':'#72a39e','#567f77','#91836f'][k];
        m.quad(channelPoint(u,j,.19),channelPoint(v,j,.19),channelPoint(v,j+1,.19),channelPoint(u,j+1,.19),c);
      }
      // Irregular stone banks and clumps of sword ferns sit above the sampled slope.
      for(let j=0;j<len;j+=2.65)for(const k of [-1,1]){
        const u=k*(1.88+.56*Math.sin(j*3+i)),d=j+.86*Math.sin(i*j+k);
        const r=.39+.22*Math.sin(d+i+k),y=offset(f,u,d)+.18;
        const p=(a,h)=>f.at(u+Math.cos(a)*r*(1-h*.5),y+h*r,d+Math.sin(a)*r*1.26*(1-h*.5));
        for(let n=0;n<5;n++){
          const a=n*Math.PI*.4,b=a+Math.PI*.4;
          m.quad(p(a,-.8),p(b,-.8),p(b,1),p(a,1),n%2?'#6d7060':'#978573');
          m.tri(p(a,1),p(b,1),f.at(u,y+r*1.15,d),'#a2947c');
        }
        const x=k*(3.2+2.3*Math.cos(i+d)**2);
        for(let n=0;n<7;n++){
          const a=n*2.4,du=Math.sin(a),dv=Math.cos(a);
          m.tri(surface(f,x,d,-.05),surface(f,x+.32,d+.22,-.04),surface(f,x+du,d+dv,1.1+.57*du),n%2?'#668448':'#476847');
        }
      }
    }
    function finish(sites){
      if(!far&&sites)for(const site of sites){
        init();
        if(site==='park')namCheong();
        else if(site==='pet')petGarden();
        else if(site==='arch')soUkArch();
        else if(site==='kom')busShelter();
        else channel(site);
      }
      m?.finish();l?.finish('night');
    }
    return {draw,finish};
  }
  return {batch,owns,replaces,clearTree,terraces,allot};
})();
