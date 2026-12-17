// Street and building details share the stream tile's meshes. All shop art is
// drawn once, cached by trade, and passed through the existing shop-hours batch.
window.HKSSPModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {block,glass,blade}=HKJordanModels.geometry;
  const cream='#f1e2c4',metal='#b2c0bd',dark='#213338',gold='#ecb74d',warm='#ffdc95',red='#9c3028',pine='#285958';
  const catalog={
    pc:['電腦','electronics','#194e80',['電腦砌機','PC STUDIO'],['顯示卡・主機板','COMPUTER PARTS'],['數碼配件','DIGITAL HUB']],
    radio:['音響','electronics','#a33029',['音響維修','HI-FI REPAIR'],['電子零件','RADIO PARTS'],['二手唱片','RECORDS']],
    toys:['玩具','sport','#ca493c',['玩具批發','TOY WHOLESALE'],['模型天地','MODELS'],['節日飾品','PARTY STORE']],
    beads:['珠仔','flower','#87355b',['水晶・珠仔','CRYSTAL BEADS'],['彩珠串飾','BEAD SUPPLY']],
    buttons:['鈕扣','ladies','#386059',['鈕扣行','BUTTONS'],['拉鏈・布辦','ZIPS & FABRICS']],
    lace:['花邊','flower','#9d5e61',['絲帶批發','RIBBONS'],['花邊織帶','LACE & TRIMS']],
    leather:['皮革','ladies','#75422b',['皮革材料','LEATHER SUPPLY'],['皮具手作','LEATHER WORKS']],
    food:['麵家','sport','#963328',['蝦籽撈麵','SHRIMP ROE NOODLES'],['雲吞麵家','WONTON NOODLES'],['豆腐花','TOFU PUDDING'],['咖央多士','KAYA TOAST']]
  };
  function tradeKey(kind,x,z,a,seed){
    // Rotated grid of the old district. Cross streets use the other axis.
    const along=.77*x+.639*z,across=.77*z-.639*x,cross=Math.abs(Math.cos(a))<.70;
    return kind==='sspFood'?(!cross&&along> -3230&&along< -2740&&seed%4?'toys':'food'):
      kind==='sspFabric'?(cross?'lace':across< -2300?'beads':'buttons'):
      kind==='sspCafe'?(!cross&&along< -2770&&seed%4?'leather':null):
      kind==='sspParts'?'radio':kind==='sspPC'?'pc':null;
  }
  function trade(kind,x,z,a,seed){
    const k=tradeKey(kind,x,z,a,seed);
    if(!k)return;
    const [letters,style,c,...names]=catalog[k];
    return {letters,style,brand:names[seed%names.length],art:display(k,seed),tint:seed%3?c:seed%2?'#26545b':'#895125'};
  }
  let atlas;
  const images=new Map();
  function display(k,i){
    const v=i%3,key=k+v;
    if(images.has(key))return images.get(key);
    atlas??=HKDetails.atlas(.625);
    const image=atlas.add((c,W,H)=>{
      const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
      const circle=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
      const hue=j=>['#e1be43','#ce5648','#49aaa3','#e39366','#678dc8','#df8ba2','#ede6be','#a585c6'][(j+v*3)%8];
      const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#172930');bg.addColorStop(1,k==='leather'?'#98603f':'#6b6f66');
      box(0,0,W,H,bg);box(8,3,W-16,5,'#ffe9ab');
      if(k==='pc'||k==='radio'){
        for(let j=0;j<8;j++){
          const a=3+j*63;
          for(let n=0;n<4;n++){
            box(a+n*15,12,13,22,hue(j+n));box(a+n*15+1,15,11,14,dark);box(a+n*15+3,18,6,5,cream);
          }
          box(a,39,60,39,'#0c1d28');
          if(k==='pc'){
            box(a+4,42,51,28,hue(j));box(a+5,43,49,25,'#1a3448');
            for(let n=1;n<7;n++)box(a+6+n*5,67-n*3,12,n*3,hue(j+n));
            box(a+27,76,5,7,metal);
          }else for(let n=0;n<2;n++){
            const u=a+15+30*n;circle(u,62,13,'#53636a');circle(u,62,10,'#121b1f');circle(u,62,4,hue(j));circle(u,45,3,cream);
          }
          box(a,88,60,26,dark);for(let n=0;n<3;n++)circle(a+9+n*11,100,4,metal);
          box(a+40,94,15,8,hue(j));box(a+2,113,24,8,'#f0c653');
        }
        for(const y of [34,82])box(0,y,W,4,metal);
      }else if(k==='beads'||k==='buttons'||k==='lace'){
        for(let j=0;j<32;j++){
          const x=j*16+7;
          if(k==='beads'){
            box(x,15,1,97,cream);
            for(let n=0;n<11;n++){circle(x,20+n*9,4,hue(j));circle(x-1,19+n*9,1.3,cream);}
          }else if(k==='buttons'){
            for(let n=0;n<6;n++){box(x-6,12+n*18,13,16,cream);circle(x,20+n*18,5,hue(j+n));circle(x,20+n*18,2,dark);}
          }else{
            box(x-6,20,12,84,hue(j));for(let y=24;y<104;y+=8)circle(x+4,y,3,cream);
            for(let n=0;n<3;n++)box(x-6,14+n*36,13,7,'#f5dcb8');
          }
        }
      }else if(k==='leather'){
        for(let j=0;j<16;j++){
          const a=2+j*32;box(a,17,28,69,['#ab6338','#542f23','#da9455','#73382b'][(j+v)%4]);
          box(a+2,17,3,69,'#e4aa6f');circle(a+14,18,10,'#d4945c');circle(a+14,18,6,'#49251f');
          box(a,90,29,22,'#bf8950');box(a+8,99,15,8,cream);
        }
      }else if(k==='food'){
        for(let j=0;j<7;j++){
          const x=9+j*71;box(x,14,63,26,cream);
          HKDetails.lettering(c,['麵','飯','粥','茶','粉','湯','甜'][j],x+31,27,'bold 22px',red);
          box(x+28,43,2,35,metal);circle(x+29,68,15,j%2?'#a64926':'#cd802b');
          box(x,88,64,22,metal);box(x,88,64,4,cream);
        }
      }else{
        for(let n=0;n<3;n++)for(let j=0;j<11;j++){
          const x=3+j*46,y=13+n*37;box(x,y,43,31,hue(n+j));box(x+4,y+5,35,22,'#ecdeb1');
          circle(x+22,y+16,9,hue(n+j+2));circle(x+15,y+11,5,hue(n+j+2));circle(x+29,y+11,5,hue(n+j+2));
          for(const a of [20,25])circle(x+a,y+16,1.6,dark);
        }
      }
      for(let j=0;j<5;j++)box(100*j,0,3,124,'#232e30');
      box(0,119,W,5,'#896a4f');
    });
    images.set(key,image);return image;
  }
  function picture(s,f,u,y,w,h,d,art){
    if(s)s.quad(art,[f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d),f.at(u-w/2,y+h,d)]);
  }
  // Arcade portals have two levels. The stair flights are recessed optically
  // behind the jambs to keep the pavement and the taxi swept path clear.
  function computer(m,l,s,f,y,h,tc,en,ink,j,k='pc'){
    const w=f.w,span=Math.min(12,w*.63),d=.33;
    const count=Math.max(1,Math.floor((w-span)/10)),bay=(w-span)/(2*Math.max(1,count));
    rect(m,f,0,y-.3,w,h+.3,.18,'#b9ad96');
    for(let i=0;i<Math.floor((h-4)/2.9);i++){
      const v=y+4.8+i*2.9;
      rect(m,f,0,v,w,1.92,.2,'#354d57',glass(Math.round(w/2),1,j));
      rect(m,f,0,v-.18,w,.18,.26,'#ded8c9');
      for(let a=-w/2+.1;a<w/2;a+=2.65)rect(m,f,a,v,.095,1.92,.245,metal);
    }
    for(const side of [-1,1]){
      const a=side*(span*.24);
      rect(m,f,a,y,span*.48,3.5,d,'#121d24');
      const steps=side>0?9:6;
      for(let i=0;i<4;i++){
        const a0=2.51-i*.17;
        rect(m,f,a,y+a0,span*(.36-i*.052),.047,d+.017,'#e4cf99');
        rect(l,f,a,y+a0,span*(.34-i*.052),.039,d+.019,warm);
      }
      for(const r of [-1,1]){
        const at=(u,v)=>f.at(a+r*span*u,y+v,d+.022);
        m.quad(at(.225,0),at(.115,1.17),at(.115,1.94),at(.225,2.58),'#69757a');
        m.quad(at(.207,.11),at(.132,1.08),at(.132,1.63),at(.207,2.17),ink);
      }
      for(let i=0;i<steps;i++){
        const q=i/steps;
        rect(m,f,a,y+.05+(side>0?1.48:1.04)*q,span*(.417-q*.16),.07,d+.04,i%3===0?cream:'#839297');
      }
      for(const r of [-1,1]){
        const p=(v,e)=>f.at(a+r*span*v,y+e,d+.06);
        m.quad(p(.211,.47),p(.211,.57),p(.113,side>0?2.18:1.65),p(.113,side>0?2.08:1.55),metal);
        rect(m,f,a+r*span*.231,y,.2,3.6,d+.08,gold);
      }
      label(s,f,a,y+2.88,d+.08,span*.4,.68,side>0?'↑  一 樓':'↓  地 庫',side>0?'1 / F':'B / F',dark,cream);
      for(let i=0;i<count;i++){
        const u=side*(span/2+bay*(i+.5)),col=[pine,'#a43833','#215495','#8f6022'][(i+j+(side>0?1:0))%4];
        rect(m,f,u,y,bay-.08,3.86,.24,dark);
        picture(s,f,u-bay*.114,y+.41,bay*.68,2.19,.27,display(k,i+j));
        rect(m,f,u+bay*.344,y,bay*.18,2.68,.275,'#3f636b');
        rect(m,f,u+bay*.30,y+1,.045,.6,.31,metal);
        block(m,f,u,y+2.74,bay-.12,1,.19,.24,col);
        label(s,f,u,y+3.25,.45,bay-.23,.89,...catalog[k][3+(i+j)%3],col);
        rect(l,f,u,y+2.64,bay-.45,.073,.39,'#b3ebff');
      }
    }
    const signW=Math.min(w-.15,span+4);
    block(m,f,0,y+3.44,signW,2.3,.19,.54,ink,dark);
    label(s,f,0,y+4.56,.76,signW-.3,2,tc,en,ink,'#ffea9f');
    for(const v of [3.46,5.67])rect(l,f,0,y+v,signW,.075,.79,gold);
    for(let a=-w/2;a<w/2;a+=3)rect(m,f,a+1.2,y+4.08,2,.22,.22,cream);
    block(m,f,0,y+3.32,span+.6,.19,.25,.9,metal,dark);
    for(let i=-2;i<=2;i++)rect(l,f,i*span*.18,y+3.315,span*.12,.08,1.16,warm);
    if(h>9&&w>16){
      const width=Math.min(6.8,w*.29);
      for(const side of [-1,1]){
        const x=side*(w*.5-width*.57);
        block(m,f,x,y+4.92,width,3.61,.2,.18,side>0?pine:dark);
        label(s,f,x,y+7.2,.41,width-.16,1.48,side>0?'電腦維修':'硬件專門店',side>0?'REPAIRS':'PC HARDWARE',side>0?pine:dark);
        for(let v=0;v<3;v++)rect(m,f,x,y+5.13+.24*v,width-.61,.08,.42,gold);
      }
    }
    if(h>9&&w>25)blade(m,l,s,f,-signW*.51,y+4.31,tc.slice(0,2)+'電腦',ink,cream);
  }
  function market(m,l,s,f,y){
    const n=Math.round(f.w/5),pitch=f.w/n;
    for(let i=0;i<n;i++){
      const a=(i+.5-n/2)*pitch,entry=Math.abs(a)<pitch*.96,col=[pine,'#a53e32','#cd7e34'][i%3];
      rect(m,f,a,y-.25,pitch,4,.21,dark);
      block(m,f,a-pitch*.48,y,.24,4,.2,.23,'#d4c7b4');
      if(entry){
        for(let k=-1;k<=1;k++){
          const u=a+k*pitch*.274;
          rect(m,f,u,y+.16,pitch*.25,2.55,.23,'#405250');
          rect(m,f,u,y+2.15,pitch*.25,.38,.24,'#e4cea6');
          for(let r=0;r<3;r++)rect(m,f,u,y+.85+.36*r,pitch*.23,.07,.245,'#ae8363');
          rect(l,f,u,y+2.21,pitch*.2,.19,.25,warm);
        }
        block(m,f,a,y+2.71,pitch,.16,0,.69,pine);
        continue;
      }
      block(m,f,a,y,pitch*.9,.86,.21,.41,'#976548');
      for(let j=0;j<6;j++){
        const u=a+(j-2.5)*pitch*.142;
        rect(m,f,u,y+.9,pitch*.13,.23,.58,cream);
        for(let v=0;v<3;v++)rect(m,f,u+.15*(v-1),y+1.11,.14,.15+(j+v)%3*.07,.54,['#a3bb60','#e0a134','#be4934','#739a4a'][(i+j)%4]);
      }
      for(let j=0;j<10;j++){
        const p=(a0,t,d)=>f.at(a+pitch*((j+a0)/10-.5),y+t,d);
        m.quad(p(0,2.54,.98),p(1,2.54,.98),p(1,3.09,.25),p(0,3.09,.25),j%2?col:cream);
        m.quad(p(0,2.54,.98),p(1,2.54,.98),p(1,2.32,.98),p(0,2.32,.98),col);
      }
      rect(l,f,a,y+2.2,pitch*.64,.075,.28,warm);
    }
    block(m,f,0,y+3,f.w,.77,.25,.52,cream);
    label(s,f,0,y+3.29,.84,9.1,1.23,'北 河 街 街 市','PEI HO STREET MARKET',red);
  }
  function historic(m,l,s,f,kind,y,h,fs){
    const w=f.w;
    if(kind==='twins'||kind==='temple'){
      const n=kind==='twins'?2:1,b=w/n;
      for(let j=0;j<n;j++){
        const a=(j+.5-n/2)*b;
        block(m,f,a,y+.05,b*.52,.17,0,.52,'#a39a87');
        for(const r of [-1,1]){
          const u=a+r*b*.124,x=a+r*b*.31;
          block(m,f,x,y,.26,3.86,.22,.19,red,'#662921');
          for(const v of [.15,.52,3.56,3.78])block(m,f,x,y+v,.32,.12,.24,.22,v<1?'#877b6c':gold);
          for(let i=-2;i<=2;i++){
            rect(m,f,u+i*b*.035,y+1.54,.048,1.04,.177,gold);
            rect(m,f,u,y+2.06+i*.21,b*.19,.044,.18,'#c49158');
          }
          for(let i=0;i<4;i++)rect(m,f,u,y+.49+i*.24,b*.156,.043,.18,'#db9659');
          const lantern=(t,v,d)=>f.at(x+t,y+v,d);
          for(let i=0;i<12;i++){
            const point=(j,a)=>lantern(.3*Math.cos(j*Math.PI/6),3.03+.41*Math.sin(j*Math.PI/6),a);
            m.tri(lantern(0,3.03,.57),point(i,.52),point(i+1,.52),i%2?'#ce3822':'#e35f2a');
            l.tri(lantern(0,3.03,.58),point(i,.53),point(i+1,.53),'#fc682e');
          }
          rect(m,f,x,y+2.27,.05,.47,.54,gold);rect(m,f,x,y+3.4,.18,.46,.54,gold);
        }
        for(let i=0;i<3;i++)block(m,f,a,y+3.68+i*.17,b*(.91+i*.036),.16,.16,.32+i*.07,[red,gold,pine][i]);
        if(h>5.1)for(let i=-3;i<=3;i++){
          const u=a+i*b*.126;
          rect(m,f,u,y+4.27,b*.115,h-5.2,.12,i%2?'#356254':'#426c59');
          if(h>5.5)rect(m,f,u,y+4.47,b*.048,h-5.53,.15,'#c89f60');
        }
      }
    }else if(kind==='pawn'){
      for(const wall of [f,fs[4]]){
        const w=wall.w,rise=h/6;
        for(let i=1;i<6;i++){
          const v=y+rise*i;
          block(m,wall,0,v,w,.27,0,.36,cream,'#978267');
          rect(m,wall,0,v+.9,w,.08,.36,pine);
          for(let u=-w*.46;u<w*.5;u+=.44)rect(m,wall,u,v+.26,.051,.64,.36,pine);
        }
      }
      const flank=fs[4];
      for(let i=-3;i<=3;i++){
        const u=i*1.78;
        block(m,flank,u,y+.17,1.67,2.88,.15,.12,i===0?dark:'#573932','#91614b');
        for(let j=-2;j<=2;j++)rect(m,flank,u+j*.29,y+.38,.033,2.36,.3,'#b99763');
        rect(m,flank,u,y+1.85,1.63,.065,.31,gold);
      }
      block(m,flank,0,y+2.88,13.3,.21,.12,.56,pine);
      label(s,flank,0,y+3.73,.47,6,.99,'南 昌 押','NAM CHEONG PAWN SHOP','#663428','#ffde88');
      blade(m,l,s,f,w*.34,y+4.63,'南昌押',red,'#ffdc6a');
      for(let i=-4;i<=4;i++)rect(m,f,i*w*.077,y+.23,.06,2.67,.23,'#bbb299');
      block(m,f,0,y+2.88,w,.21,.18,.55,pine);
      rect(l,f,0,y+2.83,w*.75,.06,.71,warm);
    }else if(kind==='bakery'){
      for(const r of [-1,1])block(m,f,r*2.98,y+h*.36,.26,h*.64,.02,.36,cream,'#704734');
      label(s,f,0,y+h-9,.36,5.36,2.62,'嘉 頓','GARDEN',red);
      label(s,f,0,y+4.74,.42,10,1.24,'嘉 頓 中 心','GARDEN CENTRE',red);
    }
  }
  function porch(m,l,s,f,y,w,tc,en,c,d=.31){
    const n=Math.max(4,Math.round(w/1.6)),a=w/n;
    block(m,f,0,y-.45,w,4.72,d-.19,.2,dark);
    for(let i=0;i<n;i++){
      const u=(i+.5-n/2)*a;
      rect(m,f,u,y,a-.12,3.15,d+.05,Math.abs(u)<w*.26?'#31464b':'#62848a');
      rect(m,f,u,y+2.81,a-.11,.28,d+.07,'#c9c1a8');
      rect(l,f,u,y+2.83,a-.12,.17,d+.09,warm);
      rect(m,f,u+a*.46,y,.069,3.14,d+.1,metal);
      rect(m,f,u,y+1.15,a-.09,.082,d+.09,cream);
    }
    block(m,f,0,y+3.12,w+.37,.22,d,.95,c,metal);
    rect(l,f,0,y+3.17,w-.22,.05,d+.96,warm);
    block(m,f,0,y+3.35,w,1.5,d,.27,c);
    label(s,f,0,y+4.09,d+.29,w-.17,1.4,tc,en,c);
  }
  function details(m,l,s,b,far){
    if(far)return;
    const id=b.id,{kind,tc,en}=HKShamShuiPoModels.specs.get(id),fs=faces(b.p);
    const y=b.basePD,t=b.top,h=t-y;
    const main=HKShamShuiPoModels.mainFace(fs,id);
    if(kind==='computer'){
      computer(m,l,s,fs[3],y,h,tc,en,'#914320',1);
      computer(m,l,s,fs[2],y,h,'高登電腦中心','GOLDEN COMPUTER CENTRE','#b5332b',2);
    }else if(kind==='market'){
      for(const j of [5,6,7])market(m,l,s,fs[j],y);
      for(const f of faces(HKShamShuiPoParks.municipalUpper))if(f.w>10){
        const n=Math.round(f.w/4);
        for(let i=0;i<n;i++)block(m,f,(i+.5-n/2)*f.w/n,t,.28,24.1,0,.31,'#c78466','#976051');
        block(m,f,0,y+27.9,f.w,1.1,0,.41,'#e4c49c');
        if(f.w>50)label(s,f,0,y+23,.48,21,2.2,tc,'PEI HO STREET MUNICIPAL SERVICES BUILDING','#7e4437');
      }
    }else if(kind==='dragon'){
      if(id===4223894&&fs[13]?.w>48){
        const f=fs[13];
        for(let i=-5;i<=5;i++){
          const u=i*5.6;
          rect(m,f,u,y-.6,5.56,9,.23,'#44616b',glass(3,3,id+i));
          block(m,f,u-2.74,y,.32,12,.14,.18,metal);
          for(let j=0;j<2;j++)rect(m,f,u,y+2.97+j*3,5.54,.12,.32,cream);
          if(i%2===0)rect(l,f,u,y+6.1,4.3,.09,.36,warm);
        }
        porch(m,l,s,f,y,16,tc,en,'#215569',.38);
        for(let i=-1;i<=1;i+=2)for(let k=0;k<3;k++){
          const u=i*(10.6+6.4*k);
          block(m,f,u,y+6.7,5.89,7,.2,.27,[red,pine,'#b27638'][k]);
          label(s,f,u,y+11,.5,5.55,1.83,['溜冰場','美食廣場','潮流特區'][k],['ICE RINK','FOOD COURT','BOUTIQUES'][k],[red,pine,'#b27638'][k]);
          for(let a=0;a<3;a++)rect(m,f,u,y+7.41+a*.42,4.9-a*.84,.16,.5,cream);
        }
      }
      if(id===4223894&&fs[1]?.w>20&&fs[1].w<25){
        // Separate surveyed strip on the outer side of the taxi driveway.
        const f=fs[1];
        porch(m,l,s,f,y,14,tc,en,'#24596a');
        for(let i=0;i<6;i++)block(m,f,(i-2.5)*3.65,y+5,.23,10,.05,.29,cream);
        for(let i=0;i<3;i++){
          const u=(i-1)*7.1,c=[pine,red,'#9c6533'][i];
          rect(m,f,u,y+6,6.67,8.72,.4,c);
          label(s,f,u,y+11,.45,6.4,1.71,['溜冰場','美食廣場','潮流特區'][i],['ICE RINK','FOOD COURT','BOUTIQUES'][i],c);
          for(let a=0;a<3;a++)rect(m,f,u,y+7.41+a*.42,4.9-a*.84,.16,.5,cream);
        }
      }
      if(id===4264423&&fs.length>40)for(const f of fs){
        const [x,,z]=f.at(0,0,0);
        if(f.w>20){
          for(let j=0;j<5;j++)block(m,f,0,y+4.9*j,f.w,.53,0,.38,'#ecdbba','#9e8f79');
          for(let u=-f.w/2+.8;u<f.w/2;u+=2.2)rect(m,f,u,y,.078,h-.9,.21,'#bcc7bd');
          if(f.w>29)label(s,f,0,t-3,.41,19,2.86,'西 九 龍 中 心','DRAGON CENTRE','#176069');
        }else if(x>=-1042&&x<=-1025&&z>=-3886&&z<=-3866){
          for(let v=y+2;v<t-1;v+=5.24)rect(l,f,0,v,f.w,.067,.27,'#96e4ea');
          if(f.w>1.7)block(m,f,0,y,.13,h,.21,.16,metal,pine);
        }
      }
    }else if(kind==='jade'){
      for(const f of fs)if(f.w>10){
        const n=Math.floor(f.w/4.5);
        for(let i=0;i<n;i++){
          const u=f.w*((i+.5)/n-.5);
          rect(m,f,u,y+1.22,3.51,.48,-.68,pine);
          for(let j=0;j<8;j++)rect(m,f,u+(j-3.5)*.41,y+1.26,.19,.34,-.65,j%3?'#84bba2':'#e5debc');
          block(m,f,u,y+2.48,3.71,.28,-.32,.35,'#477260');
          rect(l,f,u,y+2.46,2.8,.063,.08,warm);
          if(i===1)label(s,f,u,y+2.79,.08,3.5,.73,'玉 器 ・ 翡 翠','JADE MARKET',pine);
        }
      }
    }else{
      historic(m,l,s,main,kind,y,h,fs);
      if(['temple','twins','pawn','bakery'].includes(kind))return;
      if(kind==='court'||kind==='clinic'||kind==='police'){
        if(kind==='court')for(const a of fs)if(a.w>12){
          block(m,a,0,t-.85,a.w,.74,.06,.55,cream,'#8b7c69');
          block(m,a,0,y+.1,a.w,1.38,0,.3,'#967e66');
          const n=Math.round(a.w/4.3);
          for(let i=0;i<=n;i++){
            const u=(i/n-.5)*(a.w-.3);
            block(m,a,u,y+1.45,.27,h-2.3,.02,.34,'#d9c6aa','#b9a28a');
          }
          for(let v=1;v<6;v++)rect(m,a,0,y+v*h/6,a.w,.19,.14,'#997c60');
        }
        const f=kind==='police'?fs[13]:main;
        const n=Math.max(1,Math.round(f.w/3.35));
        for(let j=0;j<=n;j++){
          const u=(j/n-.5)*(f.w-.3);
          block(m,f,u,y,.23,h-.55,0,.22,kind==='clinic'?'#bf7758':'#e3d9bb','#a9967e');
        }
        for(let v of [y+.21,y+h*.47,t-.51])block(m,f,0,v,f.w,.31,.04,.31,cream,'#92836d');
        const width=Math.min(f.w*.74,kind==='clinic'?5.2:9.7);
        porch(m,l,s,f,y,width,tc,en,kind==='clinic'?red:pine,.49);
        if(kind==='clinic'||kind==='police')for(let a=0;a<2;a++){
          const v=y+h*(.5*a+.11);
          rect(m,f,0,v,f.w,.095,.36,pine);
          for(let i=0;i<n;i++)for(let k=-1;k<=1;k++)
            rect(m,f,(i+.5-n*.5)*f.w/n+k*.46,v-.49,.066,.52,.35,pine);
        }
      }else if(kind==='hostel'||kind==='tenement'){
        for(const f of fs)if(f.w>=5){
          const n=Math.max(1,Math.round(h/(kind==='hostel'?2.9:3.55)));
          for(let j=1;j<n;j++){
            const v=y+j*h/n;
            block(m,f,0,v,f.w,.33,0,.35,cream,'#877c63');
            rect(m,f,0,v+.84,f.w,.074,.34,dark);
            for(let u=-f.w/2+.25;u<f.w/2;u+=1.07)rect(m,f,u,v+.33,.056,.51,.34,pine);
          }
          if(kind==='hostel'&&f.w>50){
            block(m,f,0,y,4.7,h,.18,.32,'#ae6740');
            for(let i=0;i<n;i++)rect(m,f,0,y+1+i*h/n,3,1,.52,dark);
            label(s,f,0,t-1.36,.59,4.61,1.69,'美荷樓','MEI HO HOUSE',red);
          }
        }
        if(kind==='tenement'&&main.w>3.6)porch(m,l,s,main,y,Math.min(main.w-.5,6.1),'街 坊 辦 館','PROVISIONS',pine);
      }
    }
  }
  // Survey IDs and street-facing edge numbers for the low-rise rows.
  // Keep the original shop bays and only rebuild the floors above them.
  const shopRows=new Map([
    [4052731,4],[4052867,3],[4069930,5],[4069985,0],[4099138,1],[4099193,3],[4099194,5],[4099196,1],[4099559,4],[4099560,0],
    [4112778,5],[4137757,0],[4140714,3],[4173660,0],[4175653,0],[4175654,0],[4175880,5],[10011,3],[46639,0],[47022,0],
    [47024,0],[47720,1],[47829,4,5],[48406,1],[48407,0],[48450,1],[48536,4],[48537,1],[48544,0],[48600,2],
    [49041,5],[49371,0],[49423,1],[49507,5],[50351,0],[50413,4],[50481,0,1],[50811,3],[50873,0],[51131,1],
    [51178,1,2],[51182,4],[51231,0],[51235,4],[51236,0],[51240,0],[51287,0],[51290,0],[51341,0],[51350,4],
    [51512,0],[51627,0,1],[51686,4],[51998,0],[52578,1],[52586,0],[52677,5],[52748,4],[52793,0],[52859,0],
    [52877,4],[52888,6],[52948,3],[52984,1],[53020,4],[53447,4],[69961,1],[70022,2],[70024,0],[70068,0],
    [83918,3],[98834,5],[98838,4],[99023,0],[99240,4],[99452,5],[99544,2],[99552,4],[99610,1],[99674,0],
    [137815,2],[142424,3],[144356,0],[144358,1],[145233,3],[145918,2],[146876,5],[147038,3,4],[147362,1],[147532,0],
    [147539,0,5],[147860,4],[147935,8],[148107,7],[148178,0],[150409,0],[153438,7],[153440,0],[153685,6],[154444,6],
    [154448,4],[155192,0],[155205,3],[156897,1],[156898,0],[156899,3],[156900,7],[156906,1],[157085,0],[158206,5],
    [158428,5],[158480,0,1],[158648,3],[158670,0],[160257,5],[160495,5],[160509,4],[160511,5],[160747,4],[171902,1],
    [173746,0],[175993,5],[176207,1,2],[176213,3],[176902,4],[177091,0],[177293,5],[177297,5],[177314,0],[177516,0],
    [177736,0],[177758,0],[179110,0],[179115,1],[179334,2],[179344,0],[179347,3],[179810,0],[179976,1],[179978,4],
    [180027,2],[180034,0],[180233,2],[180234,1],[180796,0],[180801,0],[181429,4],[181679,2],[182070,0],[182076,0,1],
    [240222,7],[240223,0],[259242,1,5],[311523,3],[49812,0],[50014,4,5],[50584,0],[50635,0],[50637,5],[50642,4],
    [50643,0],[50703,4],[50875,4,5],[50934,4],[51349,4],[51413,6],[51508,4,5],[51688,4],[52123,0],[52532,1],
    [52696,0],[52747,1],[52820,0],[52827,0,2,7],[52866,5],[52924,4],[52928,0],[52950,2,3],[53040,0],[141785,0],
    [142415,5],[142421,2,3],[142423,4],[142425,1],[143301,1],[145281,0],[147041,0],[147604,1],[148109,2],[153951,2],
    [154679,0],[154687,0],[154967,0],[155699,0],[156217,0],[158204,1],[158476,0],[158672,1],[160261,4],[160720,0],
    [160750,0],[177092,3],[177766,0,1],[179105,7],[180400,0],[50810,4],[52055,4],[53051,5],[175973,3]
  ].map(([id,...edges])=>[id,edges]));
  // OSM exit points sit on the short mouth of each surveyed subway
  // stair enclosure. B1 has a second, compact entrance structure.
  const exits={
    50700:['A1',2],178397:['A2',3],177960:['B1',3],243536:['B1',1],
    52893:['B2',0],4053354:['C1',0],4052725:['C2',0],48543:['D1',2],48329:['D2',3]
  };
  function exit(x,z,ref){
    const p=exitPoints[ref];
    return !!p&&p.some(([u,v])=>Math.hypot(x-u,z-v)<.75);
  }
  const exitPoints={A1:[[-757.24,-3797.28]],A2:[[-779.49,-3762.72]],B1:[[-733.35,-3818.35],[-740.18,-3825.16]],
    B2:[[-709.13,-3854.77]],C1:[[-848.18,-3871.36]],C2:[[-870.31,-3837.14]],D1:[[-821.78,-3892.79]],D2:[[-798.66,-3928.59]]};
  function station(m,l,s,b,fs,height,far,[ref,j,lift=b.id===243536]=exits[b.id],name='深水埗',en='Sham Shui Po'){
    const f=fs[j],w=f.w,t=b.top;
    const [x,,z]=f.at(0,0,.05),y=height(x,z),h=t-y;
    roof(m,b,t,'#8f9a99');
    for(const side of fs){
      const a=side.w,v=b.basePD-.72;
      if(side!==f||lift)rect(m,side,0,v,a,t-v,0,'#aab9b9');
      rect(m,side,0,t-.22,a,.24,.05,'#526565');
      if(side===f||far||a<2)continue;
      rect(m,side,0,v+.88,a-.16,t-v-1.38,.06,lift?'#476779':'#2c434b');
      if(!lift)rect(m,side,0,v+1.08,a-.24,.73,.082,'#789799');
      const n=Math.round(a/1.33);
      for(let k=0;k<=n;k++)rect(m,side,(k/n-.5)*(a-.16),v,.081,t-v,.1,metal);
      if(a>5){
        for(let r=0;r<3;r++)rect(m,side,0,t-1.34+r*.16,a-.18,.048,.11,metal);
        if(s)picture(s,side,0,t-1.08,3.54,.715,.15,HKRailMarks.header(name,en,ref,3.54,.715));
        rect(l,side,0,t-1.18,a-.3,.047,.12,'#c6e9e9');
      }
    }
    rect(m,f,0,y-.39,w,Math.max(3.2,h+.4),lift?.06:-1.67,'#15232b');
    if(far)return;
    const head=Math.min(t-.75,y+2.52);
    for(const r of [-1,1]){
      block(m,f,r*(w/2-.1),y-.37,.18,h+.37,-.48,.59,'#bbcac8','#627779');
      if(lift)rect(m,f,r*w*.175,y,w*.33,head-y,.096,'#718f9a');
      else{
        const u=r*(w*.5-.34);
        const a=(v,d)=>f.at(u,y+v,d);
        m.quad(a(.83,.07),a(.90,.07),a(.32,-1.47),a(.25,-1.47),metal);
        rect(m,f,u,y,.049,.85,.075,metal);
      }
    }
    if(!lift){
      // Recessed tile returns, stair landing, light strips and handrails.
      for(const r of [-1,1]){
        const at=(a,v,d)=>f.at(r*w*a,y+v,d);
        m.quad(at(.42,.01,-.08),at(.42,2.45,-.08),at(.268,1.76,-1.61),at(.268,.01,-1.61),'#668788');
        for(let i=0;i<3;i++){
          const v=1.24+i*.22;
          m.quad(at(.409,v,-.08),at(.409,v+.061,-.08),at(.25,v-.48,-1.61),at(.25,v-.54,-1.61),i===1?pine:metal);
        }
      }
      for(let i=0;i<4;i++){
        const v=y+1.92-i*.143;
        rect(m,f,0,v,w*(.71-i*.089),.069,-1.56,cream);
        rect(l,f,0,v,w*(.71-i*.089),.048,-1.54,'#c8ebed');
      }
      rect(m,f,0,y+.74,w*.43,.49,-1.57,pine);
      for(let i=0;i<4;i++)rect(m,f,0,y+.19+i*.144,w*.52,.044,-1.56,metal);
      ledge(m,f,0,y+.05,w-.29,.04,dark,-1.69);
      for(let k=0;k<6;k++)ledge(m,f,0,y+.068,w-.46,-k*.254,metal,-k*.254-.04);
      ledge(m,f,0,head,w,.06,'#93a09e',-1.7);
      for(let k=0;k<3;k++)ledge(l,f,0,head-.04,w*.73,-k*.64,warm,-k*.64-.096);
    }
    block(m,f,0,head,w+.08,.72,-.08,.31,dark);
    if(s)picture(s,f,0,head+.04,w,.63,.25,HKRailMarks.header(name,en,ref,w,.63));
    rect(l,f,0,head-.018,w,.055,.23,'#f8e8c8');
  }
  const groups={
    golden:[264998,4264969,265193,265376,265378,265003],apollo:[4234366],
    manor:[4258542,4307806,4258543,4258544,4258545,4258546,4258547],
    estate:[6318767],office:[4265163],law:[4163677,4163676],
    cullinan:[6095181,178550,268073,119977,161689,119322,221717,6260416,228206,268173,149471,203249,54027,267943],
    pool:[4264840]
  };
  // Entrance edge, bilingual cornice, masonry, reveals.
  const podium={
    98963:[0,'黃金電腦商場','GOLDEN COMPUTER ARCADE','#c8a67d','#894725'],
    4227958:[2,'福仁電腦商場','FUK YAN COMPUTER CENTRE','#c2c6bc','#374887'],
    4231126:[0,'宇宙商場','APOLLO SHOPPING CENTRE','#b8b49c','#394e6a'],
    4224116:[12,'長沙灣政府合署','CHEUNG SHA WAN GOVERNMENT OFFICES','#dcc3a5','#845344'],
    250124:[2,'深水埗政府合署','SHAM SHUI PO GOVERNMENT OFFICES','#c6c8b3','#355a59'],
    4258552:[1,'麗閣商場','LAI KOK SHOPPING CENTRE','#e2c69a','#a14434'],
    6296295:[22,'深水埗康樂文化大樓','LEISURE AND CULTURAL BUILDING','#d7d5c8','#a3402c'],
    6313050:[38,'海達街市','HOI TAT MARKET','#e4c79f','#296455'],
    6318796:[27,'海達邨','HOI TAT ESTATE','#d6d3bc','#3a6c7d'],
    232920:[1,'富昌邨','FU CHEONG ESTATE','#cea171','#764532'],
    268442:[6,'南昌薈','NAM CHEONG PLACE','#e3ccb2','#246063'],
    143537:[5,'南昌社區中心','NAM CHEONG COMMUNITY CENTRE','#d6bfaa','#a4523b'],
    143307:[-1,'','','#d6bfaa','#a4523b'],
    251903:[25,'通州街公園壁球中心','TUNG CHAU STREET PARK SQUASH CENTRE','#d6d3b5','#37766e'],
    180722:[4,'深水埔街坊會小學','KAIFONG SCHOOL','#e0c19b','#854433'],
    108392:[-1,'','','#dec8ae','#355b51'],108393:[-1,'','','#dec8ae','#355b51'],
    4263945:[8,'深水埗公園游泳池','SHAM SHUI PO PARK SWIMMING POOL','#f3e3cd','#27698b'],
    6262244:[35,'V WALK','NAM CHEONG','#d9d8d4','#28394a'],
    6160413:[4,'南昌站','NAM CHEONG STATION','#8da3a6','#164b5f'],
    160493:[-1,'','','#8da3a6','#164b5f']
  };
  const type=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const customBase=id=>!!exits[id]||type.has(id)||!!podium[id]||HKShamShuiPoModels.specs.has(id);
  const replaces=b=>!b.foundation&&(customBase(b.id)||shopRows.has(b.id));
  const finishes={
    golden:['#dfc6ac','#3e585e','#a96341'],apollo:['#ddcd9d','#486969','#83705e'],
    manor:['#c89c82','#47666b','#e5c8a6'],estate:['#e6dfcc','#58777e','#538a9b'],
    cullinan:['#9d9a8d','#284553','#bea982'],office:['#ceb395','#4a6b70','#8e584a'],
    law:['#d4d0c4','#335762','#a39f97']
  };
  function tower(m,l,s,f,y,t,k,id,far,j){
    const [stone,pane,trim]=finishes[k],w=f.w,h=t-y;
    rect(m,f,0,y,w,h,0,stone);
    if(w<1.3||h<2)return;
    const tall=k==='cullinan',civic=k==='law'||k==='office',bays=Math.max(1,Math.round(w/(civic?2.5:3.2)));
    const crown=tall?3.7:civic?2.6:1.2,floors=Math.max(1,Math.round((h-crown)/(civic?3.94:3.16))),rise=(h-crown)/floors;
    rect(m,f,0,y+.2,w-.21,h-crown,.03,pane,glass(bays,floors,id));
    if(w<3)return;
    for(let i=0;i<=bays;i++){
      const u=(i/bays-.5)*(w-.36),rib=i%3===0;
      rect(m,f,u,y,rib?.32:.14,h,.07,rib?trim:stone);
      if(!far&&rib&&w>7)block(m,f,u,y,.25,h,.07,.19,trim,stone);
    }
    for(let i=1;i<=floors;i+=far?4:1){
      rect(m,f,0,y+rise*i-.24,w,tall?.23:civic?.52:.71,.088,i%5===0?trim:stone);
      if(!far&&i%3===1&&w>5)rect(l,f,((i+id)%bays+.5-bays/2)*(w-.36)/bays,y+rise*i-1.87,w/bays*.51,.97,.097,warm);
    }
    if(far)return;
    block(m,f,0,t-crown,w,.42,0,.28,trim);
    if(tall&&w>7){
      for(let a=0;a<3;a++)rect(m,f,0,t-1.5+a*.42,w,.17,.08,dark);
      for(const side of [-1,1])block(m,f,side*w*.43,y,.64,h-.33,.08,.31,'#262f38',metal);
      rect(l,f,0,t-crown,w,.096,.3,warm);
    }else if(civic&&w>15){
      const n=Math.round(w/1.9);
      for(let i=0;i<n;i++)block(m,f,((i+.5)/n-.5)*w,y,.16,h-crown,.11,.31,stone,trim);
      if(k==='law'&&j===4&&id===4163676)porch(m,l,s,f,y,13,'西九龍法院大樓','WEST KOWLOON LAW COURTS',pine,.53);
      if(k==='office'&&j===4)label(s,f,0,t-1.1,.37,22,1.96,'長 沙 灣 政 府 合 署','CHEUNG SHA WAN GOVERNMENT OFFICES',trim);
    }else if(w>5){
      for(let i=0;i<floors;i++){
        const u=(i%2?-.24:.24)*w;
        block(m,f,u,y+rise*i+.54,w*.25,.61,.1,.23,cream,trim);
        rect(m,f,u,y+rise*i+1.26,w*.24,.086,.36,dark);
      }
    }
  }
  function row(m,l,b,fs,y,t,far){
    const id=b.id,wall=['#d7c8a5','#aac0ad','#d5b49f','#c7c5b6','#c3ccd0'][id%5];
    const edges=shopRows.get(id),n=Math.max(2,Math.round((t-y-4)/3)),rise=(t-y-4)/n;
    for(const [j,f] of fs.entries()){
      const w=f.w;
      rect(m,f,0,y,w,t-y,0,wall);
      if(w<2.6)continue;
      const bays=Math.max(2,Math.round(w/1.55)),pitch=(w-.46)/bays;
      rect(m,f,0,y+4.12,w-.46,t-y-4.65,.034,'#40585a',glass(bays,n,id));
      if(far||!edges.includes(j)){
        for(let i=1;i<n;i++)rect(m,f,0,y+4+i*rise-.23,w,.74,.042,wall);
        continue;
      }
      const trim=id%2?'#776d5c':'#587576';
      for(let i=0;i<=bays;i++)rect(m,f,(i-bays/2)*pitch,y+4,i%3===0?.16:.065,t-y-4,.072,i%3?cream:wall);
      for(let i=0;i<n;i++){
        const yy=y+4+rise*i;
        rect(m,f,0,yy,w,.87,.089,wall);
        rect(m,f,0,yy+rise*.68,w,.073,.085,metal);
        block(m,f,0,yy,w,.13,0,.34,cream,trim);
        const u=((i+id)%bays+.5-bays/2)*pitch;
        if(i%3===0)rect(l,f,u,yy+1,pitch*.76,rise*.51,.07,warm);
        if((i+id)%2===0){
          block(m,f,u,yy+.26,.86,.49,.11,.36,'#b7b4a8','#84847e');
          for(let a=0;a<3;a++)rect(m,f,u,yy+.36+a*.12,.63,.043,.49,'#525e61');
        }
        if((i+id)%4===0){
          const at=(u,v,d)=>f.at(u,yy+v,d);
          m.quad(at(-w*.46,rise-.11,.11),at(w*.46,rise-.11,.11),at(w*.46,rise-.48,.63),at(-w*.46,rise-.48,.63),id%2?pine:'#9e5940');
        }
      }
      block(m,f,0,t-.44,w,.43,0,.18,trim);
      rect(m,f,-w*.464,y+4,.084,t-y-4,.24,'#55666a');
    }
  }
  // Projecting covers wrap around the fenestration. Keep the entry below
  // the first volume clear for the covered walkway from Hoi Tat.
  function books(m,l,s,f,j,y,t,far){
    const w=f.w,base=y+7,step=(t-base)/4;
    rect(m,f,0,y,w,t-y,0,'#ae9d87');
    rect(m,f,0,y+.43,w,6.35,.05,'#405b64',glass(Math.ceil(w/3),2,j));
    for(let i=0;i<4;i++){
      const v=base+i*step,d=[.82,.43,.95,.54][i],shade=['#ae5437','#c68750','#a74c33','#bf7136'][i];
      block(m,f,0,v,w,.6,0,d,shade,cream);
      block(m,f,0,v+step-.36,w,.34,0,d,shade,cream);
      if(w<2)continue;
      rect(m,f,0,v+.64,w,step-1.1,.11,i%2?'#426371':'#315261',glass(Math.ceil(w/2),2,i+j));
      if(far)continue;
      for(let k=0;k<4;k++)block(m,f,0,v+.73+k*.34,w,.14,.14,d*.69,cream,metal);
      const n=Math.ceil(w/3);
      for(let k=0;k<n;k++)block(m,f,((k+.5)/n-.5)*w,v+1.87,.16,step-2.24,.12,.22,metal);
      const side=(i%2?1:-1)*(w/2-Math.min(1.7,w*.16));
      block(m,f,side,v+.44,Math.min(w*.32,3.4),step-.69,.14,d-.12,shade);
      rect(l,f,0,v+.51,w,.068,d+.01,warm);
    }
    if(far||w<5)return;
    if(j===22){
      // This face touches the roof of podium 6313048, above street level.
      const grade=11.4;
      porch(m,l,s,f,grade,16,'深水埗康樂文化大樓','LEISURE AND CULTURAL BUILDING',pine,.84);
      label(s,f,0,grade+8.1,1.13,16,2.09,'深水埗公共圖書館','SHAM SHUI PO PUBLIC LIBRARY',pine);
    }
    for(let u=-w/2+2;u<w/2;u+=4.6)if(j!==22||Math.abs(u)>9)
      block(m,f,u,y,.38,6.99,.12,.45,cream,metal);
    for(let i=0;i<3;i++)rect(m,f,0,t+.12+i*.33,w,.072,0,metal);
    for(let u=-w/2;u<w/2;u+=2.43)rect(m,f,u,t,.067,.94,0,metal);
  }
  function roofGarden(m,t){
    const centre=HKJordanModels.geometry.plane(-2160,-3811,.843,.538);
    ledge(m,centre,0,t+.04,25,17,'#af9b7d',-17);
    for(let i=0;i<6;i++){
      const u=i*3.1-7.75,v=Math.sin(i*1.26)*2;
      block(m,centre,u,t+.12,3.04,.52,v,1.47,'#9a5c3c','#d99758');
    }
    for(const [x,z,nx,nz,w] of [[-2150,-3834,.79,.613,29],[-2168,-3787,.91,.414,27]]){
      const f=HKJordanModels.geometry.plane(x,z,nx,nz,w);
      ledge(m,f,0,t+.043,w,13,'#b8aa8c',-13);
      ledge(m,f,0,t+.085,w-3,10,'#719557',-10);
      ledge(m,f,0,t+.116,2.8,13,cream,-13);
      for(const k of [-1,1])for(let j=-1;j<=1;j++){
        block(m,f,k*9,t+.1,6.4,.57,j*7-1.4,2.8,cream,'#45704d');
        block(m,f,k*9,t+.68,6.13,.44,j*7-1.22,2.51,'#557841','#78a757');
        block(m,f,k*4,t+.1,2.42,.39,j*7,.65,'#80462d','#be8553');
      }
    }
  }
  function hall(m,l,s,f,y,t,id,j,far,height){
    const [entry,tc,en,wall,trim]=podium[id],w=f.w,h=t-y;
    if(id===6296295)return books(m,l,s,f,j,y,t,far);
    const mall=id===6262244,office=id===4224116;
    rect(m,f,0,y,w,h,0,wall);
    if(w<1.6)return;
    const n=Math.max(1,Math.round(h/4)),rise=h/n;
    for(let i=0;i<n;i++){
      const v=y+rise*i;
      rect(m,f,0,v+.66,w-.26,rise*.7,.036,mall?'#304854':'#506966',glass(Math.round(w/2),1,i+id));
      rect(m,f,0,v+.15,w,.22,.068,trim);
    }
    if(far||w<4)return;
    // The podium base may sit below a sloped pavement (notably V Walk).
    // Match the threshold at the facade, without lifting the whole complex.
    const [x,,z]=f.at(0,0,.37);
    const ground=j===entry?Math.min(t-5.1,height(x,z)):y;
    if(j===entry&&[4231126,4227958,98963].includes(id)){
      computer(m,l,s,f,ground,t-ground,tc,en,trim,j);return;
    }
    if(w>7){
      const bays=Math.max(2,Math.round(w/(office?2.61:4.34)));
      for(let i=0;i<bays;i++){
        const u=((i+.5)/bays-.5)*w;
        block(m,f,u,y,.27,h,.06,.19,metal,trim);
        if(mall){
          for(let r=0;r<3;r++){
            const v=y+5+r*5.2+Math.sin((u+w*.5)*.12+r*.8)*1.31;
            rect(m,f,u,v,w/bays-.07,2.32,.27,r%2?metal:cream);
            rect(l,f,u,v,w/bays-.09,.096,.31,warm);
          }
        }
      }
      if(!mall&&w>12){
        for(let v=y+4;v<t-.4;v+=4.5)block(m,f,0,v,w,.32,0,.39,cream,trim);
      }
    }
    if(j===entry){
      porch(m,l,s,f,ground,Math.min(w-.8,mall?17:13),tc,en,trim,.55);
      if(mall)label(s,f,0,t-4,.58,16,3.9,'V  WALK','',dark);
    }
  }
  // Outdoor basins in the mapped pool enclosure, independent of the
  // elevation of the parapet in the building survey.
  const pools=[
    [[-1515.93,-3849.02],[-1507.62,-3842.29],[-1523.51,-3822.91],[-1531.83,-3829.65]],
    [[-1467.57,-3923.45],[-1451.4,-3910.21],[-1483.53,-3871.46],[-1499.7,-3884.71]],
    [[-1511.19,-3922.09],[-1491.48,-3905.91],[-1524.17,-3866.57],[-1543.88,-3882.75]],
    [[-1544.98,-3865.94],[-1535.75,-3858.46],[-1548.57,-3842.83],[-1557.79,-3850.31]],
    [[-1500.15,-3868.97],[-1492.16,-3862.09],[-1499.98,-3853.13],[-1507.96,-3860.02]],
    [[-1532.0,-3856.0],[-1522.77,-3848.53],[-1535.58,-3832.9],[-1544.82,-3840.39]],
    [[-1567.45,-3861.12],[-1565.5,-3860.54],[-1563.46,-3860.62],[-1561.55,-3861.34],[-1559.97,-3862.62],[-1558.89,-3864.34],[-1558.42,-3866.3],[-1558.6,-3868.33],[-1559.42,-3870.18],[-1560.79,-3871.67],[-1562.57,-3872.66],[-1564.58,-3873.03],[-1566.71,-3872.7],[-1568.61,-3871.68],[-1570.05,-3870.09],[-1570.87,-3868.11],[-1570.96,-3865.96],[-1570.32,-3863.91],[-1569.12,-3862.28]]
  ];
  function swim(m,l,b,y,far){
    // The DTM rises to 6.84 m PD through the basins. Carry a single level
    // deck on a retaining wall so water cannot intersect the terrain.
    const deck=6.98;
    roof(m,b,deck,'#d4c4a2');
    for(const f of faces(b.p)){
      rect(m,f,0,y-.68,f.w,deck-y+1,0,'#92a495');
      rect(m,f,0,deck+.14,f.w,.23,.035,cream);
      if(!far&&f.w>6){
        for(let v=0;v<3;v++)rect(m,f,0,deck+.32+v*.37,f.w,.092,.02,pine);
        for(let u=-f.w*.5;u<f.w*.5;u+=2.3)rect(m,f,u,deck+.31,.078,.81,.03,pine);
      }
    }
    for(const [i,p] of pools.entries()){
      roof(m,{p},deck+.032,i>2?'#55baca':'#299bb8');
      if(far)continue;
      for(const f of faces(p))ledge(m,f,0,deck+.05,f.w,.44,cream);
      if(p.length!==4)continue;
      const pt=(u,v,a=0)=>[p[0][0]+u*(p[1][0]-p[0][0])+v*(p[3][0]-p[0][0]),deck+.061+a,p[0][1]+u*(p[1][1]-p[0][1])+v*(p[3][1]-p[0][1])];
      const n=i===2?10:i===1?8:4;
      if(i===1||i===2){
        for(let j=0;j<2;j++){
          const u=j===0?-.048:1.048;
          const shade=(a,z)=>pt(u+a,.27+.46*j+z,2.72-Math.abs(a)*5);
          for(let v=0;v<6;v++){
            const d=(v-3)*.012;
            m.quad(shade(-.049,d),shade(.049,d),shade(.049,d+.012),shade(-.049,d+.012),v%2?'#307ba0':cream);
          }
          for(const a of [-.026,.026]){
            const x=u+a,z=.27+.46*j;
            m.quad(pt(x-.003,z),pt(x+.003,z),pt(x+.003,z,2.55),pt(x-.003,z,2.55),metal);
          }
        }
      }
      for(let j=0;j<n;j++){
        const u=(j+.5)/n;
        m.quad(pt(u-.005,.05),pt(u+.005,.05),pt(u+.005,.95),pt(u-.005,.95),'#125c7c');
        if(j)for(let k=0;k<5;k++){
          const a=j/n;
          m.quad(pt(a-.006,k/5),pt(a+.006,k/5),pt(a+.006,k/5+.2),pt(a-.006,k/5+.2),k===0||k===4?red:gold);
        }
        if(i===1||i===2)m.quad(pt(u-.012,-.016,.13),pt(u+.012,-.016,.13),pt(u+.012,.002,.13),pt(u-.012,.002,.13),cream);
      }
    }
  }
  function batch(g,s,height,far=false){
    let m,l;
    const lights={
      litPanel(at,u,y,d,w,h,c){rect(l,{at},u,y-h/2,w,h,d,c);},
      litQuad(...args){l.quad(...args);}
    };
    return {draw(b){
      if(!replaces(b))return false;
      m??=shell('深水埗 · 建築',g,'rooms');
      l??=shell('深水埗 · 夜燈',g);
      if(HKShamShuiPoModels.replaces(b)){
        HKShamShuiPoModels.render(b,m,far?null:lights,s,!far);
        details(m,l,s,b,far);
        return true;
      }
      const id=b.id,fs=faces(b.p),y=b.basePD,t=b.top,k=type.get(id);
      if(exits[id]){station(m,l,s,b,fs,height,far);return true;}
      if(k==='pool'){swim(m,l,b,y,far);return true;}
      roof(m,b,t,'#a39f95');
      if(!far&&id===6296295)roofGarden(m,t);
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,y,f.w,t-y,0,metal);
      if(shopRows.has(id))row(m,l,b,fs,y,t,far);
      else for(const [j,f] of fs.entries()){
        if(k)tower(m,l,s,f,y,t,k,id,far,j);
        else hall(m,l,s,f,y,t,id,j,far,height);
      }
      return true;
    },finish(){m?.finish();if(!far)l?.finish('night');}};
  }
  return {replaces,customBase,batch,display,trade,tradeKey,exit,station};
})();
