// Central — all coordinates on the original survey. Raised towers keep their
// podium height, even where there is a lower road in the same horizontal cell.
window.HKCentralRenew=(()=>{
  'use strict';
  const {faces,shell,cap}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const extras=new Set([14003021,14064717,14076686]);
  const old=new Set([14076686,14123632,14068862,14235341,14251155,14262373]);
  const owns=id=>extras.has(id);
  const handles=(kind,id)=>owns(id)||old.has(id)||kind==='centralOffice'||kind==='centralCivic'||kind==='centralSchool';
  const ivory='#e9deca',brass='#c3a072',slate='#253a40',sand='#b4a38a',brick='#9e4836',steel='#aabbbd';
  function grade(f,height,u=0){
    const [x,,z]=f.at(u,0,.38);
    return height(x,z);
  }
  function portal(m,f,y,s,l,w,name,en,tint,metal){
    if(m){
      block(m,f,0,y,w,4.5,.025,.14,tint,slate);
      const n=Math.max(2,Math.round(w/2.1));
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*w/n;
        rect(m,f,u,y+.08,w/n-.13,3.01,.19,i%2?'#426064':'#577677');
        rect(m,f,u,y+2.63,w/n-.12,.052,.21,metal);
        for(const a of [-.1,.1])rect(m,f,u+a,y+.87,.038,.78,.22,ivory);
      }
      for(const d of [-1,1])block(m,f,d*(w/2-.17),y,.34,4.68,.04,.32,metal,sand);
      block(m,f,0,y+3.13,w+.42,.21,.14,.64,metal,slate);
      block(m,f,0,y+4.52,w+.42,.14,.04,.4,metal);
    }
    label(s,f,0,y+3.93,.22,Math.min(9,w-.8),.98,name,en,tint,ivory);
    l?.litPanel(f.at,0,y+3.19,.79,w,.065,'#ffe6b1');
  }
  // Recessed fanlights, rendered within each existing masonry bay.
  function arch(m,f,u,y,w,h,d,color){
    const r=w/2,v=y+h-r;
    rect(m,f,u,y,w,h-r,d,color);
    const p=i=>f.at(u+r*Math.cos(i*Math.PI/8),v+r*Math.sin(i*Math.PI/8),d);
    for(let i=0;i<8;i++)m.tri(f.at(u,v,d),p(i),p(i+1),color);
  }
  function historic(m,b,f,y,l,far){
    const dairy=b.id===14123632||b.id===14076686,pedder=b.id===14068862;
    const n=Math.max(1,Math.round(f.w/(pedder?3.1:3.7))),pitch=f.w/n;
    const rows=pedder?9:dairy?3:4,h=(b.top-y-.65)/rows;
    if(h<2.1)return;
    if(m&&dairy&&!far)for(let v=y+.18;v<b.top-.6;v+=.66)rect(m,f,0,v,f.w,.17,.032,ivory);
    for(let j=0;j<rows;j++){
      const v=y+j*h;
      if(m)block(m,f,0,v+h-.22,f.w,.24,.015,far?.08:.28,ivory,sand);
      for(let i=0;i<n;i++){
        const u=(i+.5)*pitch-f.w/2,w=Math.min(pitch*.63,h*.59),a=v+(j?.75:.16),t=v+h-.48-a;
        if(m){
          if(far||pedder&&j>1&&j<8){
            rect(m,f,u,a,w+.24,t,.06,sand);
            rect(m,f,u,a+.1,w,t-.2,.08,slate);
          }else{
            arch(m,f,u,a,w+.36,t,.07,ivory);
            arch(m,f,u,a,w,t-.18,.09,'#213437');
            rect(m,f,u,a+.05,w-.22,t-.21-w/2,.11,'#455c5c');
            for(const k of [-1,1])rect(m,f,u+k*w*.18,a,.062,t-.2-w/2,.135,ivory);
            rect(m,f,u,a+t-w/2-.23,w,.09,.14,ivory);
            if(dairy)for(const k of [-1,1])rect(m,f,u+k*(w/2+.21),a,.28,t-.3-w/2,.12,'#295045');
            block(m,f,u,a-.08,w+.48,.14,.04,.2,ivory,sand);
          }
        }
        if(!far&&(j+i)%3===1)l?.litPanel(f.at,u,a+t*.38,.15,w*.26,t*.6,'#ffdc97');
      }
    }
    if(m)block(m,f,0,b.top-.56,f.w,.5,0,.36,ivory,sand);
  }
  const doors={
    14003083:['香港文華東方酒店','MANDARIN ORIENTAL'],14265185:['香港美利酒店','THE MURRAY'],
    14099930:['郵政總局','GENERAL POST OFFICE'],14003084:['大會堂公共圖書館','CITY HALL PUBLIC LIBRARY'],
    14186550:['香港大會堂','HONG KONG CITY HALL'],14064717:['國際金融中心商場','ifc mall'],
    14235341:['大館','TAI KWUN'],14262373:['營房大樓','BARRACK BLOCK'],14251155:['中央裁判司署','CENTRAL MAGISTRACY'],
    14123632:['藝穗會','FRINGE CLUB'],14076686:['香港外國記者會','FOREIGN CORRESPONDENTS’ CLUB'],
    14003021:['環球大廈','WORLD-WIDE HOUSE'],14004441:['太子大廈','PRINCE’S BUILDING'],
    14014111:['置地廣場','LANDMARK • GLOUCESTER TOWER'],14068862:['畢打行','PEDDER BUILDING']
  };
  const bronze=new Set([14004441,14002871,14061643,14014111,14068861,14254198,14254617]);
  function draw(b,kind,g,signs,lights,height,far){
    const fs=faces(b.p),id=b.id,top=b.top,base=b.basePD;
    const m=g&&shell(b.n||b.en,g),l=far?null:lights;
    const history=old.has(id),hotel=id===14003083,murray=id===14265185,post=id===14099930;
    const hall=id===14003084||id===14003020||id===14186550,bank=id===14098190;
    const civic=kind==='centralCivic'||kind==='centralSchool',lux=bronze.has(id);
    const mall=id===14064717,green=id===14099340||post;
    const skin=history?(id===14068862||id===14251155?ivory:brick):hotel?'#77604a':bank?'#bcb4a6':
      murray||civic?'#e2dfd3':lux?'#927d63':id===14003021?'#b1a591':'#547281';
    const trim=hotel||lux?brass:bank||murray||civic?ivory:steel;
    const ink=green?'#116451':history?'#81312a':lux||hotel?'#41362e':hall?'#325265':slate;
    const widths=fs.filter(f=>f.w>=6).sort((a,b)=>b.w-a.w);
    const preferred=fs[HKKennedyTownSites.fronts[id]];
    const front=({14235341:fs[5],14123632:fs[9],14068862:fs[0]})[id]||
      (preferred?.w>=6?preferred:widths[0]);
    if(m)cap(m,b.p.map(([x,z])=>[x,top,z]),skin);
    for(const f of fs){
      const w=f.w,a=w/2;
      if(m){
        const foot=u=>f.at(u,b.base?base:Math.min(base,grade(f,height,u)-.46),0);
        m.quad(foot(-a),foot(a),f.at(a,top,0),f.at(-a,top,0),skin);
      }
      if(w<1.65){
        if(m&&id===14123632&&!far)for(let v=base+.18;v<top-.6;v+=.66)rect(m,f,0,v,w,.17,.032,ivory);
        continue;
      }
      const y=b.base?base:Math.max(base-.6,grade(f,height));
      if(top-y<5)continue;
      const entry=!far&&!b.base&&(front===f||w>=24&&widths.indexOf(f)<3&&id!==14003021);
      if(history){
        historic(m,b,f,Math.min(y,base+.95),l,far);
        if(entry){
          const [cn,en]=doors[id];
          const size=Math.min(7,w*.8);
          if(m){
            block(m,f,0,y+.02,size*.56,2.92,.13,.14,slate,ivory);
            for(const side of [-1,1]){
              rect(m,f,side*size*.13,y+.14,size*.23,2.6,.29,'#516669');
              rect(m,f,side*.15,y+1,.065,.55,.31,brass);
            }
            block(m,f,0,y+2.92,size,.91,.15,.24,ink,sand);
          }
          label(signs,f,0,y+3.36,.41,size-.12,.82,cn,en,ink,ivory);
          l?.litPanel(f.at,0,y+2.94,.41,size,.055,'#ffd999');
        }
        continue;
      }
      const start=b.base?base:Math.max(base+5.4,y+4.9);
      const rows=Math.max(1,Math.round((top-start-1)/(mall?5.6:hall?4.8:3.88)));
      const h=(top-start-1)/rows;
      const n=Math.max(1,Math.round(w/(murray?3.22:bank?2.46:hotel?4.06:4.7))),pitch=w/n;
      const glass=hotel?'#383d3c':civic||bank?'#546967':lux?'#443f39':mall?'#466974':'#375664';
      if(m&&!b.base){
        rect(m,f,0,y-.35,w,4.92,.045,ink);
        rect(m,f,0,y,w-.2,3.33,.067,glass);
        if(!far){
          for(let j=0;j<n;j++){
            const u=(j+.5)*pitch-a;
            if(entry&&Math.abs(u)<5.2)continue;
            if(murray&&pitch>2)arch(m,f,u,y,pitch-.3,4.2,.08,glass);
            else{
              rect(m,f,u,y+.22,pitch*.81,2.73,.092,j%2?'#516464':'#526060');
              rect(m,f,u,y+.21,.082,2.75,.11,trim);
            }
            block(m,f,u-pitch*.44,y,pitch*.095,4.83,.03,.24,trim,sand);
          }
        }
        block(m,f,0,y+4.65,w,.33,.018,.36,trim,ink);
      }
      if(entry){
        const [cn,en]=doors[id]||[b.n||b.en,b.en||''];
        portal(m,f,y,signs,l,Math.min(w-.52,10.7),cn,en,ink,trim);
      }
      if(h<1)continue;
      if(m){
        rect(m,f,0,start,w,top-start-.55,.025,glass);
        if(!far||w>8){
          const solid=murray||civic||bank;
          for(let j=0;j<rows;j++){
            const v=start+j*h;
            if(far&&j%2)continue;
            rect(m,f,0,v,w,h*(solid?.39:hotel?.27:mall?.13:.18),.055,skin);
            if(hotel&&!far){
              block(m,f,0,v+.05,w,.25,.04,.52,'#b19774','#4a3931');
              rect(m,f,0,v+.38,w,.64,.49,'#605645');
              rect(m,f,0,v+1,w,.075,.52,brass);
            }else if(post||hall||mall||lux&&j<3){
              block(m,f,0,v,w,.27,.035,far?.13:.37,trim,sand);
              if(post)rect(m,f,0,v+.44,w,.16,.1,ink);
            }
          }
          for(let i=0;i<=n;i++){
            const u=(i-n/2)*pitch,bar=Math.min(pitch*(bank?.45:murray?.33:civic?.18:.08),1.25);
            const x=Math.sign(u)*Math.min(Math.abs(u),a-bar/2);
            if(!far&&(murray||hotel||bank||hall||lux&&i%2===0)){
              block(m,f,x,start,bar,top-start-.18,.03,murray?.56:.24,bank?skin:trim,sand);
              if(bank)rect(m,f,x,start,bar*.27,top-start-.22,.29,ivory);
            }else rect(m,f,x,start,bar,top-start-.23,.075,solid?skin:trim);
            if(i<n&&!far&&pitch>3.6)rect(m,f,u+pitch/2,start,.074,h*rows,.086,steel);
          }
          if(murray&&!far)for(let j=0;j<rows;j++){
            const v=start+j*h;
            block(m,f,0,v,w,h*.34,.032,.55,ivory,'#877e70');
            rect(m,f,0,v+h*.34,w,.18,.13,'#938c82');
          }
        }
        block(m,f,0,top-.74,w,.65,0,.22,trim,skin);
      }
      if(l&&w>3){
        for(let j=0;j<rows;j++){
          const i=(j*7+id)%n;
          if(j%3!==2||rows<=4)l.litPanel(f.at,(i+.5)*pitch-a,start+(j+.67)*h,.097,pitch*.58,h*.44,j%4?'#f5d4a2':'#c0d8db');
        }
      }
    }
    m?.finish();
  }
  // Four shared display windows. Lighting and closing times remain controlled
  // by the street renderer, including its mobile texture budget.
  const stores={
    nightlife:['酒吧','fish','#633349',['蘭桂吧','LAN KWAI BAR'],['雲咸夜曲','WYNDHAM CLUB']],
    food:['茶餐','sport','#28645a',['士丹利茶室','STANLEY CAFE'],['中記餅家','CENTRAL BAKERY']],
    ladies:['洋服','fish','#44384e',['畢打洋服','PEDDER TAILORS'],['皇后裁縫','QUEEN’S TAILOR']],
    local:['鐘錶','electronics','#223e4c',['德輔鐘錶','DES VOEUX WATCHES'],['中環時計','CENTRAL TIME']]
  };
  let atlas;
  const art=new Map();
  function paint(c,W,H,k){
    c.save();c.scale(W/300,H/200);
    const bar=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h);};
    const circle=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();};
    const grad=c.createLinearGradient(0,0,0,200);
    grad.addColorStop(0,'#191f25');grad.addColorStop(.6,k==='nightlife'?'#68334a':'#7b5540');grad.addColorStop(1,'#201f21');
    bar(0,0,300,200,grad);
    for(let j=0;j<3;j++){
      const x=53+j*97;
      bar(x-48,0,4,200,brass);bar(x-21,6,42,4,'#fff6bd');
      if(k==='local'){
        bar(x-36,131,72,40,'#28262a');bar(x-30,143,60,4,brass);
        bar(x-11,40,22,91,j===0?'#241f1c':sand);
        circle(x,85,27,brass);circle(x,85,24,j===1?ivory:slate);
        c.save();c.translate(x,85);
        for(let t=0;t<12;t++){bar(-1,-21,2,4,brass);c.rotate(Math.PI/6);}
        c.rotate(.94);bar(-1,-17,2,17,brass);c.rotate(-2);bar(-2,-12,4,13,brass);c.restore();
      }else if(k==='ladies'){
        bar(x-36,48,72,7,brass);bar(x-33,53,66,87,j===0?'#424951':j===1?'#644043':'#c3a583');
        bar(x-26,85,52,67,j===0?'#343a43':j===1?'#553337':'#b99a73');
        c.beginPath();c.moveTo(x-16,49);c.lineTo(x,105);c.lineTo(x+16,49);c.fillStyle=ivory;c.fill();
        bar(x-4,54,8,35,'#822332');circle(x,113,2,brass);circle(x,129,2,brass);
      }else for(let r=0;r<3;r++){
        const y=65+49*r;
        bar(x-46,y,92,4,brass);
        for(let i=0;i<5;i++){
          const u=x-35+i*17;
          if(k==='nightlife'){
            const tone=['#d2864c','#7fafa0','#d5bb83','#b64c46'][(r+i+j)%4];
            bar(u-2,y-39,4,13,tone);bar(u-6,y-28,12,27,tone);bar(u-6,y-20,12,12,ivory);bar(u-3,y-18,6,5,brick);
          }else for(let q=0;q<3;q++){
            circle(u,y-9-q*10,8,'#bb6332');circle(u,y-11-q*10,6,(q+r)%2?'#ebad51':'#f7d08c');
          }
        }
      }
    }
    bar(0,172,300,9,brass);bar(0,20,300,3,'#f9e8ab');
    c.restore();
  }
  function trade(k,x,z,seed){
    if(x< -1650||x> -805||z<1190||z>1810||!stores[k])return;
    if(k==='local'&&seed%4>0)return;
    if(!art.has(k)){
      atlas??=HKDetails.atlas(.75);
      art.set(k,atlas.add((c,w,h)=>paint(c,w,h,k)));
    }
    const [letters,style,tint,a,b]=stores[k];
    return {letters,style,tint,brand:seed%2?a:b,art:art.get(k)};
  }
  return {owns,handles,draw,trade};
})();
