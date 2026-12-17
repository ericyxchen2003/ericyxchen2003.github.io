// Happy Valley shop houses and Jardine's Lookout garden houses.
// Surveyed building id -> [street index, ...street-facing wall indices].
// -1 denotes a hillside house. Retain the roof datum on sloping lots.
window.HKValleyRenew=(()=>{
  'use strict';
  const {shell,faces,cap,artwork}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const lots=new Map([
    ...(window.HKWanNine?.lots||[]),
    [14014017,[3, 4]],
    [14073283,[18, 18, 19, 20]],
    [14073284,[0, 1]],
    [14073285,[18, 0, 3]],
    [14073286,[0, 0]],
    [14073287,[3, 1]],
    [14073288,[6, 0, 3]],
    [14073573,[1, 8, 10]],
    [14073635,[11, 0, 1]],
    [14080909,[12, 2]],
    [14080910,[12, 0, 2]],
    [14080916,[12, 6]],
    [14080957,[12, 7]],
    [14080958,[18, 2, 4, 6, 8]],
    [14080959,[12, 0]],
    [14080960,[12, 7]],
    [14080961,[12, 5]],
    [14080962,[12, 6]],
    [14080963,[0, 6, 7]],
    [14081007,[13, 1]],
    [14084417,[4, 3]],
    [14087767,[7, 2, 6]],
    [14092338,[0, 5]],
    [14092396,[0, 6]],
    [14092398,[4, 0]],
    [14092400,[4, 3]],
    [14092402,[3, 0]],
    [14092457,[4, 4]],
    [14092458,[4, 0]],
    [14092459,[4, 0, 1]],
    [14092460,[3, 0]],
    [14092538,[13, 1]],
    [14092593,[13, 3]],
    [14092596,[13, 4]],
    [14092631,[12, 3]],
    [14093103,[5, 12]],
    [14093154,[13, 3]],
    [14093642,[1, 3, 7, 8]],
    [14095645,[8, 1, 2, 3, 4, 6]],
    [14099477,[1, 0, 9]],
    [14099543,[8, 5]],
    [14099544,[5, 1]],
    [14099699,[3, 0]],
    [14119181,[17, 0]],
    [14119862,[0, 3]],
    [14119985,[14, 7]],
    [14119992,[14, 0]],
    [14120328,[18, 2, 3]],
    [14120329,[18, 4]],
    [14120442,[14, 0]],
    [14120444,[14, 0, 5]],
    [14120497,[14, 2, 4]],
    [14120500,[16, 0, 1, 9]],
    [14120703,[3, 3]],
    [14121115,[0, 1, 2]],
    [14139839,[5, 3]],
    [14161069,[9, 0, 1]],
    [14161070,[8, 2]],
    [14161282,[8, 6, 7, 8]],
    [14164088,[1, 0, 6, 7, 8]],
    [14165438,[7, 0]],
    [14212822,[3, 0]],
    [14212823,[4, 4]],
    [14212824,[4, 2]],
    [14212826,[0, 4]],
    [14212827,[0, 5]],
    [14212831,[4, 0, 4]],
    [14212833,[4, 0]],
    [14212834,[4, 0]],
    [14212835,[4, 9]],
    [14212836,[6, 6, 7]],
    [14212837,[4, 6]],
    [14213054,[18, 8]],
    [14213055,[4, 10]],
    [14213056,[3, 0]],
    [14213057,[3, 0]],
    [14213058,[4, 3]],
    [14213059,[3, 13]],
    [14213060,[4, 3]],
    [14213061,[4, 2]],
    [14213062,[3, 0]],
    [14213063,[3, 0]],
    [14213065,[18, 1, 5]],
    [14213066,[3, 2]],
    [14213983,[11, 3]],
    [14213986,[11, 2]],
    [14213997,[11, 1]],
    [14213998,[11, 2]],
    [14214219,[11, 2]],
    [14214439,[4, 4]],
    [14214671,[0, 0]],
    [14226224,[7, 3]],
    [14229556,[4, 3]],
    [14229557,[4, 4]],
    [14231066,[0, 3]],
    [14234735,[0, 1]],
    [14234924,[18, 1, 2]],
    [14234926,[18, 2]],
    [14235301,[8, 2]],
    [14235302,[7, 6]],
    [14235304,[8, 5]],
    [14235909,[5, 1]],
    [14236081,[6, 1]],
    [14236149,[8, 3]],
    [14236151,[8, 3, 7]],
    [14236152,[5, 2]],
    [14236361,[8, 5]],
    [14236562,[8, 1, 3]],
    [14253480,[7, 3, 7]],
    [14253490,[0, 5, 7, 9, 10]],
    [14253702,[7, 3]],
    [14253703,[0, 4, 7]],
    [14253708,[8, 19]],
    [14254364,[0, 9, 15]],
    [14254561,[14, 5, 9]],
    [14254573,[8, 23]],
    [14255338,[14, 2, 4, 5]],
    [14255340,[3, 6]],
    [14255544,[3, 5]],
    [14255548,[5, 4]],
    [14255549,[1, 16]],
    [14255550,[12, 0, 1]],
    [14255553,[3, 0, 2, 4]],
    [14256369,[4, 1]],
    [14258584,[1, 4]],
    [14258588,[1, 4]],
    [14258590,[5, 0, 7]],
    [14263922,[0, 0]],
    [14264306,[7, 0]],
    [14297348,[0, 2]],
    [14318776,[5, 4]],
    [14021892,[-1, 0, 11, 13]],
    [14028695,[-1, 5, 7]],
    [14064568,[-1, 3]],
    [14064570,[-1, 2]],
    [14067289,[-1, 0, 10]],
    [14067332,[-1, 0, 1]],
    [14075016,[-1, 2, 11]],
    [14075017,[-1, 2, 8, 16]],
    [14075019,[-1, 1, 7, 17]],
    [14075834,[-1, 1, 5, 9, 11]],
    [14075844,[-1, 8]],
    [14075845,[-1, 2, 8, 12, 13]],
    [14092585,[-1, 2]],
    [14092594,[-1, 15, 20, 24]],
    [14092630,[-1, 6]],
    [14093156,[-1, 0, 8]],
    [14093211,[-1, 3]],
    [14093414,[-1, 0]],
    [14093415,[-1, 3]],
    [14093416,[-1, 2]],
    [14093426,[-1, 3]],
    [14093467,[-1, 3]],
    [14093468,[-1, 3]],
    [14093617,[-1, 1, 3]],
    [14093730,[-1, 4]],
    [14093731,[-1, 1]],
    [14093734,[-1, 2, 4, 6]],
    [14093779,[-1, 0]],
    [14093812,[-1, 0, 2, 4]],
    [14093885,[-1, 0, 4, 5]],
    [14093890,[-1, 0]],
    [14093962,[-1, 0, 1, 5, 9]],
    [14094002,[-1, 0, 2, 4]],
    [14094003,[-1, 1]],
    [14094127,[-1, 1, 3, 7, 12, 17, 19, 26, 27]],
    [14094134,[-1, 6, 8, 10]],
    [14100583,[-1, 3, 7]],
    [14100584,[-1, 2, 6]],
    [14100586,[-1, 2]],
    [14100587,[-1, 4]],
    [14100588,[-1, 5]],
    [14100589,[-1, 3, 11]],
    [14100590,[-1, 5]],
    [14100648,[-1, 1, 3, 4, 5, 6, 8, 17]],
    [14100649,[-1, 3, 9]],
    [14100695,[-1, 1, 9]],
    [14101411,[-1, 2]],
    [14101412,[-1, 16]],
    [14101414,[-1, 3, 5, 8, 11, 13, 14]],
    [14101416,[-1, 4, 6, 8, 9, 11, 13]],
    [14101417,[-1, 3]],
    [14101418,[-1, 0, 4, 7, 8, 9, 10]],
    [14101419,[-1, 3, 11]],
    [14107566,[-1, 4]],
    [14113296,[-1, 7]],
    [14113835,[-1, 0, 1, 6]],
    [14119089,[-1, 9]],
    [14119131,[-1, 10, 17]],
    [14120702,[-1, 11]],
    [14121114,[-1, 6, 8, 9]],
    [14121173,[-1, 1, 3]],
    [14126600,[-1, 2, 4, 10, 14]],
    [14126601,[-1, 11]],
    [14126602,[-1, 2, 4, 6]],
    [14126603,[-1, 5, 9, 13, 17]],
    [14126604,[-1, 3, 5]],
    [14126605,[-1, 2, 4, 6, 8]],
    [14126606,[-1, 11]],
    [14129047,[-1, 5, 9]],
    [14129262,[-1, 16]],
    [14129263,[-1, 1, 3, 9]],
    [14129266,[-1, 11, 13]],
    [14129269,[-1, 13, 15]],
    [14129517,[-1, 0, 8]],
    [14130200,[-1, 1, 9, 15, 17]],
    [14130201,[-1, 4, 7, 9]],
    [14130204,[-1, 1, 3, 5, 7, 8, 9]],
    [14130205,[-1, 11, 17]],
    [14130206,[-1, 13]],
    [14130207,[-1, 0, 1, 2, 6]],
    [14137078,[-1, 0, 2, 4, 6, 8]],
    [14137519,[-1, 15, 17]],
    [14138039,[-1, 9]],
    [14140555,[-1, 1, 3, 5]],
    [14140556,[-1, 1, 4, 5]],
    [14140780,[-1, 2, 4]],
    [14140782,[-1, 2, 4]],
    [14140783,[-1, 0, 2]],
    [14140784,[-1, 0, 2, 4]],
    [14141828,[-1, 7]],
    [14186870,[-1, 0, 2]],
    [14187104,[-1, 1, 4, 9, 11, 13]],
    [14187354,[-1, 12, 25]],
    [14187587,[-1, 1, 2, 4]],
    [14187592,[-1, 0]],
    [14187593,[-1, 4]],
    [14187594,[-1, 9]],
    [14187597,[-1, 1, 4, 5]],
    [14187598,[-1, 1, 2, 4]],
    [14187599,[-1, 4]],
    [14187805,[-1, 2, 6]],
    [14187807,[-1, 3, 11]],
    [14187808,[-1, 6, 8, 10, 14]],
    [14187809,[-1, 4, 5]],
    [14223863,[-1, 0, 1, 2, 3, 4]],
    [14224609,[-1, 6]],
    [14224986,[-1, 3]],
    [14227893,[-1, 2, 3]],
    [14233880,[-1, 0, 2, 14, 16, 17]],
    [14234098,[-1, 0]],
    [14236352,[-1, 7]],
    [14238441,[-1, 11]],
    [14238654,[-1, 2]],
    [14238657,[-1, 1]],
    [14238662,[-1, 2]],
    [14238664,[-1, 1]],
    [14238665,[-1, 4]],
    [14241037,[-1, 3]],
    [14241042,[-1, 0]],
    [14241252,[-1, 0]],
    [14241253,[-1, 5]],
    [14246841,[-1, 10]],
    [14253224,[-1, 2]],
    [14253225,[-1, 2]],
    [14253227,[-1, 2]],
    [14253230,[-1, 6, 10]],
    [14253231,[-1, 2]],
    [14253232,[-1, 2]],
    [14253233,[-1, 2]],
    [14253235,[-1, 2]],
    [14253236,[-1, 2]],
    [14253432,[-1, 2]],
    [14253433,[-1, 2]],
    [14253434,[-1, 0]],
    [14253439,[-1, 2]],
    [14253441,[-1, 6]],
    [14253642,[-1, 8, 12]],
    [14253646,[-1, 12, 16]],
    [14253647,[-1, 2, 6, 16]],
    [14253649,[-1, 19, 23]],
    [14253650,[-1, 2, 3, 5, 9, 12, 13]],
    [14253652,[-1, 1]],
    [14253851,[-1, 11, 18]],
    [14253855,[-1, 3, 4]],
    [14257791,[-1, 5, 6, 7]],
    [14261721,[-1, 0, 2, 4, 6]],
    [14268375,[-1, 0]],
    [14270398,[-1, 0]],
    [14270481,[-1, 0, 1, 9, 11, 14, 15]],
    [14292724,[-1, 1, 3, 5]],
    [14292725,[-1, 2]],
    [14297313,[-1, 4]],
    [14298911,[-1, 1]],
    [14298916,[-1, 2, 3]],
    [14304968,[-1, 9, 11, 13]],
    [14317156,[-1, 10, 11]],
    [14318965,[-1, 4, 6, 10]],
    [14321168,[-1, 2, 4, 6]],
    [14322862,[-1, 5]],
    [14322972,[-1, 0, 2, 6, 7, 9, 16]],
  ]);
  const owns=id=>lots.has(id);
  const bone='#ede4cf',steel='#35494a',gold='#d8ac61',red='#8b3932',blue='#234564',green='#2b5a4b';
  const shops=[
    ['麵包西餅','BAKERY',red],['花藝','FLORIST',green],['西餐廳','BISTRO','#353d44'],
    ['粥麵','NOODLES','#753630'],['冰室','BING SUTT',green],['果欄','FRESH FRUIT','#885122'],
    ['洋服','TAILOR',blue],['茶居','TEA HOUSE','#663e31'],['咖啡室','COFFEE','#795039'],
    ['洗衣','LAUNDRY','#326076'],['書房','BOOKS','#603831'],['藥房','PHARMACY','#34635e']
  ];
  // Painted cases share a small set of atlas slots, including the fresh
  // produce shelves used at the Perkins Road entrance.
  function display(s,f,u,y,w,h,d,k){
    if(!s)return;
    const art=artwork('hv-display-'+k,(c,W,H)=>{
      c.save();c.scale(W/320,H/120);
      const r=(x,z,a,b,col)=>{c.fillStyle=col;c.fillRect(x,z,a,b)};
      r(0,0,320,120,'#243131');r(12,5,296,90,k===1?'#314637':'#6e5041');
      for(let i=0;i<4;i++){
        const x=40+80*i;
        r(x-1,0,2,19,steel);
        c.fillStyle='#f9db94';c.beginPath();c.arc(x,21,10,Math.PI,Math.PI*2);c.fill();
        r(x-7,21,14,2,'#fff2bd');
      }
      if(k===3){
        for(let i=0;i<4;i++){
          const u=39+80*i;
          r(u-23,33,46,27,'#d8b379');r(u-20,36,40,21,'#704639');
          r(u-37,64,74,35,red);r(u-32,64,2,31,'#bf7e60');
          r(u-25,78,50,6,bone);r(u-2,84,4,32,steel);
          r(u-4,70,8,8,'#e9c896');r(u-1,64,2,6,green);
          r(u-17,74,6,4,bone);r(u+11,74,6,4,bone);
        }
      }else if(k===4){
        for(let i=0;i<9;i++){
          const x=i*34+23;
          for(let j=0;j<12;j++){
            const a=x+13*Math.sin(3.42*j),b=63+16*Math.cos(i+j);
            r(a,b,3,33,'#3a633a');
            c.fillStyle=[gold,'#e59b91',bone,'#8ba150'][j%4];
            c.beginPath();c.arc(a,b,6,0,Math.PI*2);c.fill();
          }
          r(x-12,79,24,21,'#af8768');
        }
      }else for(let j=0;j<3;j++){
        const z=46+21*j;
        for(let i=0;i<20;i++){
          const x=19+i*14.6,col=[gold,'#c96039','#95a754',bone,'#cc8a51'][(i+j*3)%5];
          if(k===0){
            r(x,z-8,12,7,'#b5793a');r(x+1,z-10,10,6,'#ebbf75');r(x+5,z-10,2,3,bone);
          }else if(k===1){
            c.fillStyle=['#98ae49','#df993d','#d65636'][Math.floor(i/5+j)%3];
            c.beginPath();c.arc(x+4,z-6,6,0,Math.PI*2);c.fill();
            r(x+5,z-13,5,3,'#8cb056');
          }else{
            r(x,z-10-i%4,9,11+i%4,col);r(x,z-7,9,4,bone);
          }
        }
        r(12,z,296,4,'#c1a178');
      }
      r(0,94,320,26,'#654537');r(0,93,320,4,bone);
      for(let i=0;i<320;i+=9)r(i,97,2,23,'#8f654c');
      c.restore();
    });
    s.quad(art,[f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d),f.at(u-w/2,y+h,d)]);
  }
  function shop(m,s,l,b,f,j,k,height){
    const n=Math.max(1,Math.round(f.w/6.8)),w=f.w/n;
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*w,[x,,z]=f.at(u,0,.25),y=height(x,z);
      if(b.top-y<3.86)continue;
      const seed=(b.id*37+j*13+k+i*5)%997;
      const cafe=b.id===14214439&&j===4;
      const [cn,en,tint]=cafe?['祥興咖啡室','CHEUNG HING',green]:shops[seed%shops.length];
      l?.litPanel(f.at,u,y+2.73,.26,w-.45,.105,'#ffe1ad');
      if(!m)continue;
      const a=w*.285;
      rect(m,f,u,y-.54,w,4.26,.09,steel);
      rect(m,f,u+a,y+.04,w*.32,2.63,.16,'#456164');
      rect(m,f,u+a,y+.84,w*.32,.075,.18,bone);
      display(s,f,u-w*.18,y+.31,w*.56,2.28,.145,cafe?3:[0,4,3,3,3,1,2,3,3,2,2,2][seed%12]);
      for(const p of [-.47,.11,.46])rect(m,f,u+w*p,y-.38,.09,3.18,.2,bone);
      block(m,f,u,y+2.82,w-.11,.9,.1,.16,tint);
      label(s,f,u,y+3.28,.285,w-.28,.81,cn,en,tint,bone);
      if(seed%4!==0){
        const n=window.HKScenery?.compact?1:9;
        for(let z=0;z<n;z++){
          const a=u-w*.48+w*.96*z/n,b=a+w*.96/n,color=z%2?bone:tint;
          m.quad(f.at(a,y+2.81,.12),f.at(b,y+2.81,.12),f.at(b,y+2.51,.89),f.at(a,y+2.51,.89),color);
          rect(m,f,(a+b)/2,y+2.36,b-a,.15,.89,color);
        }
      }
      if(seed%5===0&&b.top-y>6.8){
        const pos=u-w*.39;
        block(m,f,pos,y+3.86,.13,2.79,.12,.93,tint);
        for(const side of [-1,1]){
          const panel={at:(x,v,d)=>f.at(pos+side*d,v,.61-side*x)};
          for(let r=0;r<cn.length;r++)label(s,panel,0,y+6.63-(r+.5)*2.72/cn.length,.085,.94,2.7/cn.length,cn[r],'',tint,bone);
        }
      }
    }
  }
  function street(m,s,l,b,f,j,k,front,height,far){
    const [x,,z]=f.at(0,0,0),y=height(x,z),v=y+(front?3.72:.5),t=b.top,w=f.w;
    if(front&&!far)shop(m,s,l,b,f,j,k,height);
    if(!m||t<v+1||w<1.5)return;
    const h=t-v-.38,n=Math.max(1,Math.round(h/3.12)),step=h/n;
    const high=n>12,cols=Math.max(1,Math.round(w/2.72));
    rect(m,f,0,v,w-.27,h,.04,high?'#455b63':'#485858',[0,0,cols/16,n/16]);
    if(far||!front)return;
    for(let i=0;i<n;i++)rect(m,f,0,v+i*step,w,step*(high?.194:.32),.085,b.soft);
    const compact=window.HKScenery?.compact;
    for(let i=1;i<cols;i++)rect(m,f,w*(i/cols-.5),v,high?.14:.26,h,.107,b.soft);
    if(!high&&!compact)for(let i=0;i<n;i++){
      const u=(i%2?.34:-.34)*w;
      if(w>4)block(m,f,u,v+i*step+.27,.86,.53,.13,.33,'#c1bfb3');
      if(i%2===0)block(m,f,0,v+i*step,w,.12,.12,.38,bone);
    }
    block(m,f,0,t-.32,w,.32,.07,.24,bone);
  }
  function villa(m,l,b,f,j,front,height,far){
    const [x,,z]=f.at(0,0,0),w=f.w,t=b.top,ground=height(x,z);
    const y=Math.min(t-1,Math.max(b.basePD,ground+.12)),h=t-y-.44;
    if(w<2.1||h<1.4)return;
    const n=Math.max(1,Math.round(h/3.45)),step=h/n,style=b.id%4;
    const trim=[steel,'#7b4e35','#776858','#425552'][style];
    if(!far&&front)l?.litPanel(f.at,0,t-.6-step*.47,.112,w*.51,.64,'#ffe1ac');
    if(!m)return;
    rect(m,f,0,y,w*.83,h,.06,'#425b63',[0,0,Math.ceil(w/2.22)/16,n/16]);
    rect(m,f,0,t-.46,w,.46,.115,trim);
    if(far)return;
    const compact=window.HKScenery?.compact;
    for(let i=0;i<n;i++){
      const a=y+step*i;
      rect(m,f,0,a,w,step*.27,.129,b.soft);
      if(!front||!i||w<4)continue;
      block(m,f,0,a,w*.91,.23,.11,.65,bone);
      rect(m,f,0,a+.28,w*.88,.69,.74,'#607979');
      rect(m,f,0,a+.96,w*.91,.082,.77,trim);
      if(!compact)for(let u=-w*.43;u<=w*.43;u+=2.1)rect(m,f,u,a+.19,.061,.79,.76,bone);
    }
    if(!front)return;
    block(m,f,0,t-.32,w,.32,.09,.82,bone);
    if(style%2===0&&w>5&&!compact){
      for(let i=-2;i<=2;i++)block(m,f,w*.14*i,t-1.17,.062,1.06,.2,.64,trim);
    }
    if(style===1&&w>7&&n>1){
      const v=y+step+.18;
      block(m,f,0,v,w*.68,.43,.69,.19,trim);
      for(let i=-2;i<=2;i++)block(m,f,i*w*.133,v+.43,w*.135,.43+.11*(i%2),.62,.26,i%2?'#446547':'#557747');
    }
    for(let u=-w*.3;u<w*.4;u+=w*.2)rect(m,f,u,y,.092,h,.15,trim);
    // Only fit garage doors to walls with enough headroom. The jambs
    // follow the driveway grade while the upper slab stays level.
    if(w>5.6&&t-ground>4.6){
      const gw=Math.min(4.6,w*.54),u=-.13*w;
      rect(m,f,u,ground-.47,gw,3.07,.2,trim);
      for(let a=.25;a<2.45;a+=compact?.55:.235)rect(m,f,u,ground+a,gw,.038,.226,'#ad9d87');
      block(m,f,u,ground+2.61,gw+.4,.22,.17,.62,trim);
      for(const side of [-1,1])block(m,f,u+side*(gw/2+.1),ground-.45,.21,3.06,.14,.31,bone);
      block(m,f,w*.32,ground-.49,w*.23,1.22,.14,.43,'#545347');
      block(m,f,w*.32,ground+.73,w*.22,.56,.16,.39,'#466543');
    }
  }
  function draw(b,g,s,l,height,far,shared){
    const [k,...out]=lots.get(b.id),hill=k<0,m=shared||(g&&shell('灣仔區街屋及山居',g,'rooms'));
    const base=Math.min(b.basePD,...b.p.map(p=>height(...p)))-.95;
    const soft=(hill?['#e1d5be','#d8d8cc','#ccb49b','#bfbeb1']:['#bdb8a6','#d6bb99','#b0bdb4','#b4aba0'])[b.id%4];
    const wall={id:b.id,top:b.top,basePD:b.basePD,soft};
    for(const [j,f] of faces(b.p).entries()){
      const front=out.includes(j);
      if(m)rect(m,f,0,base,f.w,b.top-base,0,soft);
      if(hill)villa(m,l,wall,f,j,front,height,far);
      else street(m,s,l,wall,f,j,k,front,height,far);
    }
    if(m)cap(m,b.p.map(([x,z])=>[x,b.top,z]),hill?'#a9aaa0':'#908d84');
    if(!shared)m?.finish();
  }
  function batch(g,s,l,height,far){
    let m;
    return {draw(b){
      if(b.foundation||!owns(b.id))return false;
      m??=shell('灣仔區街屋及山居',g,'rooms');
      draw(b,g,s,l,height,far,m);
      if(far)draw(b,null,null,l,height,false);
      return true;
    },finish(){m?.finish()}};
  }
  // The infield display is static. Paint the race colours and running order
  // once into the existing lettering atlas, with no video or per-frame uploads.
  function screen(m,s,l,f,y,far){
    if(!m)return;
    for(let u=-27;u<28;u+=9)block(m,f,u,y-.25,1.2,3.5,-2.1,1.1,steel);
    block(m,f,0,y+2,61,9.6,-2.45,2.1,'#203033');
    const back={at:(u,v,d)=>f.at(-u,v,-2.45-d)};
    rect(m,back,0,y+2,61,9.6,.04,blue);
    if(far)return;
    for(const side of [-1,1]){
      for(let i=0;i<4;i++){
        const x=side*(13.8+i*4.45);
        block(m,back,x,y+2,.21,9.6,.12,.35,'#738287');
      }
      rect(m,back,0,y+6.8+side*3.98,60,.18,.52,gold);
    }
    label(s,back,0,y+6.8,.1,24,5.8,'跑馬地馬場','HAPPY VALLEY RACECOURSE',blue,bone);
    const tile=s&&artwork('hv-course-board',(c,w,h)=>{
      c.save();c.scale(w/400,h/100);
      c.fillStyle='#152f43';c.fillRect(0,0,400,100);
      c.fillStyle='#e2b652';c.fillRect(0,0,400,5);
      c.fillStyle=bone;c.font='bold 18px sans-serif';c.fillText('跑馬地   HAPPY VALLEY',10,29);
      c.fillStyle=gold;c.fillText('1200 M',313,29);
      for(let i=0;i<10;i++){
        const x=10+38*i;
        c.fillStyle=['#b24d36','#328370','#3178a4','#a47540'][i%4];c.fillRect(x,38,34,33);
        c.fillStyle=bone;c.font='bold 21px sans-serif';c.fillText(i+1,x+10,62);
        c.fillStyle=gold;c.fillRect(x+3,79,6+((i*19+21)%23),5);
      }
      c.restore();
    });
    if(s)s.quad(tile,[f.at(-29.7,y+2.5,-.26),f.at(29.7,y+2.5,-.26),f.at(29.7,y+11.2,-.26),f.at(-29.7,y+11.2,-.26)]);
    l?.litPanel(f.at,0,y+11.3,-.24,60,.18,'#ffd774');
  }
  function stand(m,s,l,f,index,roof,far){
    if(!m||far)return;
    // Aisle breaks and coloured fascia pulled around the curved grandstand.
    for(let level=0;level<4;level++){
      const v=roof-8-level*7.1,d=3.3+level*2.55;
      const n=Math.max(2,Math.round(f.w/11));
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*f.w/n;
        rect(m,f,u,v-1.79,f.w/n-.18,.55,d+.09,(level+i)%4?blue:gold);
        for(let j=0;j<5;j++){
          const a=j*d/5,h=v-j*1.4/5+.04;
          m.quad(f.at(u-.54,h,a),f.at(u+.54,h,a),f.at(u+.54,h,a+d/5),f.at(u-.54,h,a+d/5),'#ded7bd');
        }
      }
    }
    block(m,f,0,roof+.4,f.w-.1,1.55,11.92,.29,blue);
    label(s,f,0,roof+1.14,12.26,Math.min(24,f.w*.72),1.45,index===0?'跑馬地馬場':'HAPPY VALLEY','',blue,bone);
    for(let u=4-f.w/2;u<f.w/2;u+=9){
      block(m,f,u,roof+1.99,.072,2.84,11.95,.08,steel);
      m.quad(f.at(u,roof+4.8,12),f.at(u+1.96,roof+4.54,12),f.at(u+1.96,roof+3.44,12),f.at(u,roof+3.72,12),u>0?gold:blue);
    }
  }
  function gate(m,s,l,f,y,index){
    if(!m||f.w<8)return;
    const w=Math.min(19,f.w-.44);
    block(m,f,0,y+4.97,w,.41,.33,1.06,blue);
    block(m,f,0,y+5.37,w,.12,.31,1.09,gold);
    for(const side of [-1,1]){
      const u=side*(w/2-.7);
      block(m,f,u,y-.52,1.34,5.51,.27,.89,blue);
      rect(m,f,u,y+.26,.16,4.44,1.19,gold);
      for(let j=0;j<3;j++)rect(m,f,u,y+1.23+j*.76,.94,.14,1.21,gold);
    }
    for(let u=1.95-w/2;u<w/2-1.7;u+=1.85){
      rect(m,f,u,y-.3,1.7,3.36,.33,'#172d35');
      block(m,f,u,y+.12,.34,.94,.33,.37,'#829598');
      rect(m,f,u,y+.94,.23,.09,.72,'#79d5b3');
    }
    for(let i=-2;i<=2;i++)rect(m,f,i*1.05,y+5.69,.67,.23,.32,gold);
    l?.litPanel(f.at,0,y+4.91,1.41,w,.08,'#fff1c5');
  }
  function shrine(m,f,y,eave,l){
    if(!m)return;
    for(const side of [-1,1]){
      for(let i=0;i<3;i++)rect(m,f,side*4.12,y+.78+i*.54,2.07,.073,.24,gold);
      block(m,f,side*1.75,y+.23,.36,3,.16,.19,red);
      rect(m,f,side*1.75,y+.42,.073,2.61,.37,gold);
      for(const k of [-1,1])block(m,f,side*3.28,eave-1.1+k*.45,.28,.13,.2,.55,gold);
      HKMidFive.lantern(m,f.at,side*3.28,eave-1.1,.53,.4);
      l?.litPanel(f.at,side*3.28,eave-1.1,.93,.28,.44,'#ff8947');
    }
    block(m,f,0,eave-.12,f.w,.18,.06,.55,green);
  }
  function publicFace(m,s,l,f,k,y,t,height){
    if(!m||f.w<4)return;
    const market=k==='hvMarket',grocer=k==='jlSuper',club=k==='jlClub',hospital=k==='hvHospital';
    const tint=market?red:grocer||club?green:hospital?'#246487':blue;
    const n=Math.max(2,Math.round(f.w/4)),w=f.w/n;
    const capY=y+4.1;
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*w,[x,,z]=f.at(u,0,.36),v=Math.min(y,height(x,z)+.02);
      const door=Math.abs(u)<w*.86;
      if(market||grocer||club){
        rect(m,f,u,v-1.86,w-.13,y+4.61-v,.29,door?'#203a39':'#354c48');
        if(y-v>.68){
          rect(m,f,u,v+2.35,w-.22,y-v+.22,.35,'#517176');
          for(let a=v+2.32;a<y+2.7;a+=1.39)rect(m,f,u,a,w-.19,.1,.38,bone);
        }
        if(!door&&!club)display(s,f,u,v+.37,w-.35,Math.min(2.17,y+2.6-v),.32,grocer?1:i%3);
        else for(let j=-1;j<2;j++)rect(m,f,u+j*w*.375,v,.077,y+2.7-v,.34,bone);
        if(!door&&club){
          for(let a=0;a<8;a++)rect(m,f,u-w*.4+a*w*.11,v+.65,.125,Math.min(2,y+2-v),.38,'#b38b5e');
        }
        block(m,f,u-w/2+.14,v-1.93,.28,capY-v+1.9,.18,.51,club?'#a97754':bone);
      }
      if(grocer&&!door){
        for(let j=0;j<5;j++){
          const a=u-w*.46+j*w*.184,b=a+w*.184;
          m.quad(f.at(a,y+2.79,.2),f.at(b,y+2.79,.2),f.at(b,y+2.4,1.06),f.at(a,y+2.4,1.06),j%2?bone:green);
        }
      }
      if(market||hospital||k==='jlSchool'){
        const a=u-w*.48;
        block(m,f,a,capY,.25,t-capY-.25,.22,.22,market?'#dbc2a1':bone);
        if(k==='jlSchool')rect(m,f,u+.49,capY,.66,t-capY-.29,.25,[blue,'#b4483a',gold][i%3]);
      }
    }
    block(m,f,0,capY-.14,f.w,.28,.19,.97,tint);
    l?.litPanel(f.at,0,capY-.17,1.17,f.w*.93,.072,'#fff1bd');
    if(grocer||club){
      block(m,f,0,t-.43,f.w,.41,.21,.71,club?'#89563e':bone);
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*w;
        block(m,f,u,capY+.18,w-.13,.63,.28,.53,club?bone:green);
        if(club)block(m,f,u,capY+.8,w-.36,.42,.29,.43,'#49673b');
        if(grocer)rect(m,f,u,capY+.4,w-.34,.12,.82,gold);
      }
    }
    if(market){
      block(m,f,0,y+5.3,12.5,3.3,.23,.43,red);
      label(s,f,0,y+6.94,.71,12,2.88,'黃泥涌街市','WONG NAI CHUNG MARKET',red,bone);
      for(let i=0;i<4;i++)block(m,f,0,y+9.04+i*.52,f.w-.82,.19,.25,.47,bone);
    }
    if(hospital){
      const u=-f.w*.31;
      rect(m,f,u,y+6.4,2.83,2.83,.52,bone);
      rect(m,f,u,y+6.7,.64,2.25,.55,tint);
      rect(m,f,u,y+7.5,2.25,.64,.56,tint);
    }
  }
  function towers(m,f,k,y,t,far){
    if(!m||f.w<5||t-y<13)return;
    const warm=['jlCourt','hvLeighton','jlMansion','hvBeverly'].includes(k);
    const accent=warm?(k==='hvLeighton'?'#926549':'#a18671'):k==='jlDukes'?'#98785a':'#435b67';
    for(const side of [-1,1]){
      const u=side*f.w*.4;
      rect(m,f,u,y,.51,t-y,.29,accent);
      if(!far)block(m,f,u,t-1.33,.68,2.14,.2,.27,accent);
    }
    rect(m,f,0,t-1.22,f.w,.71,.316,warm?bone:accent);
    if(!far&&warm&&f.w>7&&!window.HKScenery?.compact){
      const pitch=(t-y)/Math.round((t-y)/3.22);
      for(let v=y+pitch;v<t-1;v+=pitch){
        rect(m,f,0,v,f.w*.65,.44,.33,bone);
        rect(m,f,0,v+.46,f.w*.65,.22,.34,accent);
      }
    }
  }
  return {owns,draw,batch,display,screen,stand,gate,shrine,publicFace,towers};
})();
