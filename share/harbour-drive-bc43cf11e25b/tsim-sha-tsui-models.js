// Facades follow the individual LandsD components. Storefronts sit on the
// exposed edge, behind an arcade or a shallow hotel canopy, never on a road.
window.HKTsimModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const styles={
    heritage:[73024,264324,211618,211840,209482],
    centre:[231115,242872,233933,267282],
    jade:[233453,240579,305954,305821,305746,335909,209142,305743],
    ivory:[77910,107199,233937,187164,237468,123819,237467,215591,238857,237632],
    gold:[285207,237827,237828,238445,252098,252099,238637,238640,305955,305989],
    harbour:[336573,336574,77652,214769,239069,239481,240094,239276,239080,238278,238651,239084,231275],
    star:[231114,33340,204793,233264,240311],
    silver:[236862,257253,294117,257213,305988,305953,163332,168247,24143,169505,266053,233938,261191,262313],
    marine:[305742,305913,231272,267449,87257,262452,62531,231479,233924,81066,305745,135196,201400,264326,240578],
    tower:[205168,289078,291380,315995],history:[4754],temple:[211045]
  };
  const types=new Map(Object.entries(styles).flatMap(([key,ids])=>ids.map(id=>[id,key])));
  // Open-sided shelters recorded separately from the two main structures.
  // Exclude the science museum podium parts already built by HKDetails.
  const arcades=new Set([4755,81505,82689,82703,83189,85327,78878,
    208153,209834,210281,211182,213971,214419,211619,83346,6184,80965,80967,81028,83308,83370,85584,85756]);
  const replaces=b=>!b.foundation&&b.h>1&&(types.has(b.id)||arcades.has(b.id))&&!HKModels.isReplacedBuilding(b);
  // Glazing, spandrel, pier, reveal and metal trim.
  const schemes={
    centre:['#254153','#3a586b','#bba88c','#193747','#d2b578'],
    jade:['#24535a','#376062','#c1b790','#233f43','#deb870'],
    ivory:['#405762','#d2c5ab','#f1e6d0','#635d51','#c3a36b'],
    gold:['#966638','#b48b50','#f2ce88','#58412e','#f5cd78'],
    harbour:['#304f62','#4d6876','#a6b7b4','#273f49','#c8bca2'],
    star:['#405760','#dad0b9','#f4e9cf','#38474a','#ba8948'],
    silver:['#456676','#779199','#c6cacc','#334955','#b5c7c3'],
    marine:['#435663','#c1b7a6','#e0d7c4','#434a50','#b78852'],
    tower:['#294856','#536d77','#b7c2bf','#263e47','#c3b695']
  };
  const entries={
    4754:[73,'香港歷史博物館','HONG KONG MUSEUM OF HISTORY'],
    236862:[28,'康宏廣場','CONCORDIA PLAZA'],
    231115:[1,'尖沙咀中心','TSIM SHA TSUI CENTRE'],
    233933:[1,'帝國中心','EMPIRE CENTRE'],
    233453:[8,'九龍香格里拉','KOWLOON SHANGRI-LA'],
    77910:[0,'帝苑酒店','THE ROYAL GARDEN'],
    233937:[2,'富豪九龍酒店','REGAL KOWLOON HOTEL'],
    305746:[0,'海景嘉福','INTERCONTINENTAL GRAND STANFORD'],
    305954:[0,'千禧新世界香港酒店','NEW WORLD MILLENNIUM'],
    187164:[0,'香港喜來登酒店','SHERATON HONG KONG'],
    285207:[0,'中港城','CHINA HONG KONG CITY'],
    215591:[9,'馬哥孛羅香港酒店','MARCO POLO HONGKONG'],
    231114:[-1,'星光行','STAR HOUSE'],
    305742:[2,'半島中心','PENINSULA CENTRE'],
    264326:[-1,'永安廣場','WING ON PLAZA'],
    305955:[-1,'華懋廣場','CHINACHEM GOLDEN PLAZA'],
    209142:[-1,'唯港薈','HOTEL ICON'],
    204793:[-1,'香港童軍中心','HONG KONG SCOUT CENTRE'],
    231275:[-1,'新太陽廣場','SUN PLAZA']
  };
  const capNames={
    240579:'Shangri-La',237468:'SHERATON',335909:'InterContinental',305821:'NEW WORLD MILLENNIUM',
    77910:'THE ROYAL GARDEN',107199:'REGAL',238640:'ROYAL PACIFIC',305743:'HOTEL ICON',
    289078:'Kimpton',291380:'THE MIRA',242872:'尖 沙 咀 中 心',267282:'帝 國 中 心'
  };
  const tau=Math.PI*2;
  const rect=(m,f,x,y,w,h,d,c,uv)=>{
    if(w<=0||h<=0)return;
    m.quad(f.at(x-w/2,y,d),f.at(x+w/2,y,d),f.at(x+w/2,y+h,d),f.at(x-w/2,y+h,d),c,uv);
  };
  function ledge(m,f,u,y,w,d,c,start=0){
    m.quad(f.at(u-w/2,y,start),f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y,start),c);
  }
  function roof(m,b,y,c){
    const rings=[b.p,...b.holes||[]].map(p=>p.map(([x,z])=>new THREE.Vector2(x,z)));
    const tris=THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),pts=rings.flat().map(p=>[p.x,y,p.y]);
    for(const [i,j,k] of tris)m.tri(pts[k],pts[j],pts[i],c);
  }
  let atlas;
  const labels=new Map();
  function label(s,f,x,y,d,w,h,cn,en='',back='#253b3f',ink='#f8eaca'){
    if(!s||w<1)return;
    const square=cn.length===1&&!en&&(w<1.2||Math.abs(w-h)<.15);
    const key=[cn,en,back,ink,square].join('|');
    if(!labels.has(key)){
      atlas??=HKDetails.atlas(.75);
      labels.set(key,atlas.add((c,W,H)=>{
        c.fillStyle=back;c.fillRect(0,0,W,H);
        if(en){
          c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(5,5,W-10,H-10);
          HKDetails.lettering(c,cn,W/2,44,'bold 48px',ink,461);
          HKDetails.lettering(c,en,W/2,95,'bold 25px',ink,471);
        }else if(square){
          // A square blade-sign tile occupies a landscape atlas cell.
          c.scale(4,1);HKDetails.lettering(c,cn,W/8,64,'bold 97px',ink,112);
        }else HKDetails.lettering(c,cn,W/2,63,'bold 74px',ink,485);
      }));
    }
    s.quad(labels.get(key),[f.at(x-w/2,y-h/2,d),f.at(x+w/2,y-h/2,d),f.at(x+w/2,y+h/2,d),f.at(x-w/2,y+h/2,d)]);
  }
  // One small, shared light map for both buildings. The night dimmer
  // illuminates a dotted harbour, junk sails and fireworks, no video loop.
  let display;
  function lanterns(f,g,y,h,width,offset){
    if(!display){
      const cv=document.createElement('canvas');cv.width=768;cv.height=192;
      const ctx=cv.getContext('2d');
      const grad=ctx.createLinearGradient(0,0,0,192);
      ['#071839','#382b62','#dc5862','#293661'].forEach((c,i)=>grad.addColorStop(i/3,c));
      ctx.fillStyle=grad;ctx.fillRect(0,0,768,192);
      function line(clr,w,...p){
        ctx.strokeStyle=clr;ctx.lineWidth=w;ctx.beginPath();
        for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);
        ctx.stroke();
      }
      for(let i=0;i<78;i++){
        const x=i*10,y=96+22*Math.cos(i*.74)+14*Math.sin(i*.32);
        ctx.fillStyle='#0c2846';ctx.fillRect(x,y,11,158-y);
        for(let j=0;j<(149-y)/9;j++){
          ctx.fillStyle=(i+j)%3?'#e49a5d':'#fff3bf';ctx.fillRect(x+1,y+3+9*j,4,3);
        }
      }
      for(let i=0;i<5;i++){
        ctx.beginPath();
        for(let x=0;x<=770;x+=2)ctx.lineTo(x,148+i*10+6*Math.sin(.043*x+i*.63));
        ctx.strokeStyle=i%2?'#2accdf':'#f6bc64';ctx.lineWidth=3;ctx.stroke();
      }
      for(const [x,y,r,col] of [[156,52,46,'#ffc76b'],[76,39,23,'#ff8d9a'],[434,58,40,'#81e3ff'],[602,44,37,'#fbd789'],[695,67,42,'#ff8888']]){
        for(let j=0;j<21;j++){
          const a=j*tau/21,k=r*(j%2?.66:1),c=k*Math.cos(a),s=k*Math.sin(a);
          line(col,3,x+c*.22,y+s*.22,x+c*.69,y+s*.69,x+c,y+s+5);
        }
      }
      for(const x of [316,543]){
        line('#ffe7b7',3,x,145,x,24);
        for(const side of [1,-1]){
          const top=side>0?48:24;
          for(let j=0;j<7;j++){
            const v=j/7,yy=top+v*(132-top),r=side*(20+22*Math.sin(v*2));
            ctx.fillStyle=j%2?'#ff554b':'#ff9847';ctx.fillRect(x+side*4,yy,r,(132-top)/7-2);
          }
        }
        line('#ffe7b7',6,x-55,131,x-41,143,x+37,143,x+57,131);
      }
      ctx.globalCompositeOperation='destination-in';
      ctx.beginPath();for(let i=2;i<768;i+=4)for(let j=2;j<192;j+=4)ctx.rect(i-1.58,j-1.58,3.16,3.16);
      ctx.fill();
      const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
      display=HKModels.dimmable(new THREE.MeshLambertMaterial({color:0x000000,map:tex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),tex,2.03);
      display.forceSinglePass=true;
    }
    const geo=new THREE.PlaneGeometry(width,h);
    const uv=geo.attributes.uv;
    for(let j=0;j<4;j++)uv.setX(j,offset+uv.getX(j)*width/114);
    const mesh=new THREE.Mesh(geo,display);
    mesh.position.set(...f.at(0,y+h/2,.54));mesh.rotation.y=f.angle;
    mesh.name='尖東 · 海港燈幕';g.add(mesh);
  }
  const shopSigns=[
    ['海旁冰室','HARBOUR CAFE','#2b574e'],['海景茶座','TERRACE TEA ROOM','#805443'],
    ['灣畔餐廳','BAYSIDE BISTRO','#19475a'],['花園餅店','GARDEN BAKERY','#904238'],
    ['名匠鐘錶','WATCHES','#242930'],['寶石廊','FINE JEWELLERY','#634334'],
    ['港灣藝廊','GALLERY','#395455'],['洋服訂造','TAILOR','#482a31']
  ];
  function street(m,glow,s,f,base,w,id,entry,kind,dining){
    const hotel=kind==='jade'||kind==='ivory',gold=kind==='gold';
    const mid=entry?Math.min(hotel?16:13,w*.85):0,side=(w-mid)/2;
    const stone=hotel?'#c5ac87':gold?'#c7a269':'#bdc1b8',trim=hotel?'#f4d396':'#e9dfc7';
    const awning=dining?'#2b6157':'#37434a';
    const pane=(u,pitch,j)=>{
      rect(m,f,u,base,pitch-.15,4.42,.11,'#1e3238');
      const name=shopSigns[(dining?0:4)+(id+j)%4];
      for(let i=-1;i<=1;i++){
        const x=u+i*pitch*.305,bay=pitch*.29;
        rect(m,f,x,base+.11,bay,3.29,.17,i===0?'#425f5f':'#304d56');
        rect(m,f,x,base+2.9,bay,.07,.22,trim);
        if(i===0){
          for(const sign of [-1,1])rect(m,f,x+sign*.13,base+1,.042,.54,.25,trim);
        }else{
          rect(m,f,x,base+.15,bay,.4,.21,'#7a664f');
          rect(m,f,x,base+.55,bay*.6,.43,.22,'#bca98c');
          rect(m,f,x,base+.96,bay*.4,1.1,.23,j%2?'#987356':'#7d9090');
          rect(glow,f,x,base+.5,bay,.08,.24,'#ebbf79');
        }
      }
      rect(m,f,u-pitch*.5+.1,base,.22,4.9,.31,stone);
      if(pitch>=4.35)label(s,f,u,base+3.98,.32,pitch*.87,.98,...name);
      if(dining){
        const a=pitch*.47;
        m.quad(f.at(u-a,base+3.49,.25),f.at(u-a,base+3,1.67),f.at(u+a,base+3,1.67),f.at(u+a,base+3.49,.25),j%2?awning:'#733631');
        rect(m,f,u,base+2.8,2*a,.21,1.67,j%2?awning:'#733631');
        rect(m,f,u,base+2.81,2*a,.035,1.7,trim);
      }
    };
    const n=Math.min(10,Math.floor(side/5.55));
    if(n>0)for(const dir of [-1,1])for(let i=0;i<n;i++)pane(dir*(mid/2+(i+.5)*side/n),side/n,i+(dir===1?n:0));
    if(!entry)return;
    rect(m,f,0,base,mid,5,.13,'#192e38');
    for(let i=-3;i<=3;i++){
      const x=i*mid/7;
      rect(m,f,x,base+.12,mid/7-.1,3.94,.25,i%2?'#4b696b':'#34525a');
      rect(m,f,x,base+3.38,mid/7,.07,.29,stone);
      if(Math.abs(i)<2)for(const dir of [-1,1])rect(m,f,x+.12*dir,base+1,.055,.82,.31,trim);
    }
    const reach=hotel||kind==='history'?2.55:1.42;
    if(hotel){
      // Folded side returns and a warm vestibule framing the passenger doors.
      for(const dir of [-1,1]){
        for(let k=0;k<6;k++){
          const u=dir*mid*(.22+.043*k);
          rect(m,f,u,base+.16,.115,3.9,.38,'#c6a469');
          if(k%2===0)rect(glow,f,u,base+.23,.045,3.7,.4,'#ffcb7a');
        }
        for(const off of [.12,.29,.46]){
          rect(m,f,dir*mid*off,base+.14,.045,3.65,.34,'#f6d2a3');
        }
      }
      ledge(m,f,0,base+.058,mid*.33,1.13,'#7f3030');
      rect(m,f,0,base+3.48,mid*.41,.45,.44,'#dcbc83');
      for(let k=-8;k<=8;k++)ledge(m,f,k*mid/18,base+4.08,.055,reach,'#ebd2a2');
    }
    for(const dir of [-1,1]){
      const u=(mid/2-.3)*dir;
      rect(m,f,u,base,.6,5.4,.45,stone);
      rect(m,f,u,base,.67,.5,.52,'#464a42');
      rect(glow,f,u,base+1.7,.18,1.02,.54,'#ffe7a3');
    }
    ledge(m,f,0,base+4.1,mid,reach,'#8a755d');
    ledge(m,f,0,base+5.42,mid,reach,stone);
    for(let j=-3;j<=3;j++)ledge(glow,f,j*mid/8,base+4.08,.29,reach-.35,'#ffe6bb',reach-.65);
    rect(m,f,0,base+4.1,mid,1.34,reach,'#2a3838');
    rect(glow,f,0,base+4.12,mid,.074,reach+.04,'#f3c487');
    label(s,f,0,base+4.83,reach+.06,mid*.77,1.19,entry[1],entry[2],hotel?'#312c26':'#253740',trim);
    for(const dir of [-1,1])m.quad(...[[4.1,.26],[4.1,reach],[5.42,reach],[5.42,.26]].map(([y,d])=>f.at(mid*.5*dir,y+base,d)),stone);
  }

  function history(m,l,s,f,j,y,top,far){
    const w=f.w,front=j===73||j===75;
    rect(m,f,0,y,w,top-y,0,'#c0aa8e');
    if(w<1)return;
    rect(m,f,0,top-3,w,2.35,.04,'#8e7761');
    if(far)return;
    for(let k=1;k<9;k++)rect(m,f,0,y+k*(top-y)/9,w,.055,.06,'#907e69');
    const n=Math.ceil(w/4);
    for(let i=1;i<n;i++)rect(m,f,(i/n-.5)*w,y,.055,top-y,.07,'#968370');
    rect(m,f,0,y,w,1,.08,'#887765');
    rect(m,f,0,top-.49,w,.46,.12,'#e8d7b6');
    if(front||j===68||j===74){
      const h=top-y-5.4;
      rect(m,f,0,y,w*.82,h,.13,'#253a3d');
      for(let k=0;k<4;k++){
        rect(m,f,0,y+k*h/4+.05,w*.81,h/4-.14,.18,k%2?'#456568':'#395657');
      }
      for(let k=-6;k<=6;k++)rect(m,f,k*w*.06,y,.145,h,.22,'#8f9b99');
      for(const dir of [-1,1]){
        const u=dir*w*.423;
        rect(m,f,u,y,w*.084,h+1,.27,'#e0c8aa');
        rect(m,f,u,y+1,w*.061,h-1,.35,dir>0?'#b0442c':'#805233');
        for(let k=0;k<3;k++)rect(m,f,u,y+4+k*.6,w*.046,.16,.36,'#ebc374');
        rect(l,f,u,y+.87,w*.069,.13,.39,'#ffc788');
      }
      rect(m,f,0,y+h,w*.94,1.2,.55,'#d9c4a5');
      ledge(m,f,0,y+h,w*.94,.55,'#7d6756');
      if(front)street(m,l,s,f,y,w*.63,4754,entries[4754],'history',false);
    }
  }
  function shrine(m,l,s,f,j,y,h){
    rect(m,f,0,y,f.w,h,0,'#a54532');
    for(const [v,c] of [[.68,'#334c44'],[.76,'#427366'],[.87,'#376256'],[.96,'#cd833a']]){
      const d=1-v;
      rect(m,f,0,y+h*v,f.w,h*.1,d+.17,c);
      ledge(m,f,0,y+h*v,f.w,d+.17,'#5a3c33');
    }
    if(j!==1)return;
    rect(m,f,0,y,4,3.6,.08,'#3c2522');
    for(const dir of [-1,1]){
      rect(m,f,dir*1.8,y,.55,4.3,.29,'#af2923');
      rect(m,f,dir*2.61,y+2.4,.65,.9,.27,'#d34127');
      rect(l,f,dir*2.61,y+2.37,.4,.06,.29,'#ffbe49');
    }
    label(s,f,0,y+3.85,.36,3.3,.85,'福德古廟','','#302928','#ffcf65');
  }
  function mira(m,l,s,b){
    const f=faces(b.p)[b.id===291382?1:3],w=f.w-.5,y=b.top-8.9;
    rect(m,f,0,y,w,8.9,.35,'#293c43');
    const n=Math.ceil(w/.93);
    for(let i=0;i<n;i++){
      const u=((i+.5)/n-.5)*w;
      const point=(j,dir)=>f.at(u+dir*w/n,y+8.9*j/4,.74+.28*Math.sin(u*.24+j*.79));
      for(let j=0;j<4;j++)m.quad(point(j,-.37),point(j,.37),point(j+1,.37),point(j+1,-.37),['#afb5b6','#e7dfd1','#c8c7bd','#bdc5c3'][j]);
    }
    rect(l,f,0,y,w,.085,1.04,'#ffecc9');
    label(s,f,0,y+4,1.12,12,2.05,'MIRA PLACE','','#312c30');
  }
  function cover(m,l,b,height,far){
    const sides=faces(b.p),v=b.p.map(([x,z])=>height(x,z)),y=Math.max(...v)+b.h;
    const pink=b.n==='香港文化中心',stone=pink?'#e1b7a3':'#cbbfaf';
    roof(m,b,y,pink?'#a88072':'#839190');
    roof(m,b,y-.32,'#b6ae9b');
    for(const f of sides){
      rect(m,f,0,y-.32,f.w,.32,0,stone);
      if(far)continue;
      rect(m,f,0,y-.25,f.w,.07,.012,'#6b6459');
      if(f.w<2)continue;
      const count=Math.ceil(f.w/6);
      for(let j=0;j<count;j++){
        const u=(j/count-.5)*(f.w-.22);
        const [x,,z]=f.at(u,0,-.2),base=height(x,z)-.17;
        const point=(a,v,up)=>f.at(u+a,up?y-.27:base,-.2+v);
        for(let k=0;k<4;k++){
          const p=(a,h)=>point(.156*Math.sin(a),.156*Math.cos(a),h);
          const a=k*Math.PI/2;
          m.quad(p(a,0),p(a+Math.PI/2,0),p(a+Math.PI/2,1),p(a,1),stone);
        }
        ledge(l,f,u+f.w/count/2,y-.34,.62,-.5,'#ffdf9d',-.66);
      }
    }
  }
  function hullett(m,l,s,b,height,far){
    const red=b.id===209482||b.id===211840,main=b.id===73024;
    const stone=red?'#a54d38':'#d0b99a',ivory='#f1e4ca',gold='#b7925a',green='#263e37';
    const top=b.top;
    roof(m,b,top,red?'#945d49':'#b5a58a');
    for(const [j,f] of faces(b.p).entries()){
      const [x,,z]=f.at(0,0,0),w=f.w,y=height(x,z)-.12,h=top-y;
      rect(m,f,0,Math.min(y,b.basePD),w,top-Math.min(y,b.basePD),0,stone);
      if(w<.4)continue;
      rect(m,f,0,top-.49,w,.49,.09,ivory);
      if(far||h<2.8)continue;
      ledge(m,f,0,top-.53,w,.28,'#988469');
      rect(m,f,0,top-.54,w,.16,.27,'#e4d6bd');
      rect(m,f,0,y,w,.46,.085,'#948573');
      if(b.id===264324&&j>=30&&j<44){
        for(let v=1;v<h;v+=1.18)rect(m,f,0,y+v,w,.065,.046,'#a28d70');
        rect(m,f,0,top-.6,w,.87,.26,j%2?'#647f45':'#506a39');
        const k=j%3;
        rect(m,f,0,top-1-k*.45,w*.88,1+k*.45,.32,k===1?'#6e894c':'#486936');
        if(j%2===0)rect(l,f,0,y+.5,w*.72,.084,.15,'#ffda88');
        continue;
      }
      if(w<2.8)continue;
      const n=Math.max(1,Math.round(w/(red?3.9:5.2))),pitch=w/n;
      const front=main&&j>=89,curve=b.id===264324&&j>29&&j<45;
      const levels=red?1:2;
      for(let r=0;r<levels;r++){
        const lo=y+.18+(h-.73)*r/levels,hi=y+.18+(h-.73)*(r+1)/levels;
        const bh=hi-lo;
        if(!red&&r===1){
          rect(m,f,0,lo,w,.29,.24,ivory);
          ledge(m,f,0,lo,w,.26,'#998367');
          rect(l,f,0,lo-.03,w,.057,.25,'#ffce82');
        }
        for(let k=0;k<n;k++){
          const u=pitch*(k+.5-n/2),a=pitch*(red?.35:.387);
          const sill=r===0?lo:lo+.63;
          const sy=hi-Math.min(a*.86,bh*.37)-.38;
          rect(m,f,u,sill,a*2,sy-sill,.12,r===0?'#363b34':'#40534d');
          for(let t=0;t<10;t++){
            const pt=(q,d,hollow)=>f.at(u+(a+hollow)*Math.cos(q*Math.PI/10),sy+(Math.min(a*.86,bh*.37)+hollow)*Math.sin(q*Math.PI/10),d);
            m.tri(f.at(u,sy,.124),pt(t,.124,0),pt(t+1,.124,0),green);
            m.quad(pt(t,.23,0),pt(t+1,.23,0),pt(t+1,.23,.2),pt(t,.23,.2),t%2?ivory:'#dfcfb1');
            if(t%2===0)m.tri(f.at(u,sy,.16),pt(t,.16,0),pt(t+.095,.16,0),gold);
          }
          rect(m,f,u,sy-.03,.27,.32,.25,ivory);
          for(const dir of [-1,1]){
            rect(m,f,u+dir*(a+.1),sill,.2,sy-sill,.22,ivory);
            rect(m,f,u+dir*(a+.1),sy-.18,.39,.16,.28,ivory);
            rect(m,f,u+dir*a*.43,sill,.065,sy-sill,.19,gold);
            if(!r){
              rect(m,f,u+dir*a*.7,sill+.04,a*.43,(sy-sill)*.82,.17,'#826c51');
              rect(m,f,u+dir*a*.7,sill+.12,a*.32,.37,.18,'#d5b074');
              rect(l,f,u+dir*a*.7,sill+.58,a*.32,.085,.19,'#f4cb83');
            }
          }
          if(r===1){
            rect(m,f,u,sill-.6,a*2,.18,.28,'#ad9373');
            rect(m,f,u,sill+.31,a*2,.09,.32,ivory);
            for(let k=-4;k<=4;k++)rect(m,f,u+k*a*.207,sill-.44,.084,.76,.31,ivory);
          }
          if(!r&&w>4&&!red&&!curve){
            rect(m,f,u,sy-.25,a*2,.54,.26,green);
            const text=['MAISON','HORLOGERIE','JOAILLERIE','ATELIER'][(j+k)%4];
            label(s,f,u,sy,.32,a*1.57,.44,text,'',green,'#f5db9f');
          }
          if(front&&r===1){
            rect(m,f,u,top-.28,pitch*.96,.54,.25,'#566738');
            rect(m,f,u,top-.08,pitch*.7,.49,.26,'#667e4a');
          }
        }
      }
      if(b.id===264324&&j===22)label(s,f,0,top-1.59,.42,10.65,1.44,'1881 HERITAGE','',green,'#ffdc96');
      if(b.id===211840&&j===0)label(s,f,0,top-.5,.36,8,.79,'1881 HERITAGE','','#e5d7bc','#694335');
    }
    if(!main||far)return;
    // Fountain on the Salisbury approach. Keep the time ball and main house
    // on their original terraces and the road outside the paved apron.
    const cx=15.7,cz=134.8,y=height(cx,cz);
    const p=(a,r,h)=>[cx+r*Math.cos(a),y+h,cz+r*Math.sin(a)];
    for(let k=0;k<36;k++){
      const a=k*tau/36,c=(k+1)*tau/36;
      const band=(r,h,R,H,col,batch=m)=>batch.quad(p(a,r,h),p(c,r,h),p(c,R,H),p(a,R,H),col);
      band(6,.06,5.47,.06,k%2?'#a78765':'#d6b98a');
      band(5.47,.06,3,.08,'#cdbda4');
      band(3,-.3,3,.6,'#ab9478');
      band(3,.6,2.58,.6,ivory);
      band(2.58,.6,2.58,.49,stone);
      band(2.58,.49,.28,.49,'#558e8e');
      band(.28,.49,.28,1.82,stone);
      band(.28,1.82,1.25,2.18,ivory);
      band(1.25,2.18,.13,2.21,'#9bc3b9');
      band(.13,2.21,.02,3.12,'#d1ebda');
      if(k%2===0){
        const point=(t,da)=>p(a+da,1.15+t*.92,2.22+.57*t-2.29*t*t);
        for(let j=0;j<6;j++){
          const pts=[point(j/6,0),point(j/6,.04),point((j+1)/6,.04),point((j+1)/6,0)];
          m.quad(...pts,'#c5e7df');l.quad(...pts,'#83b4b8');
        }
      }
    }
    for(let j=0;j<30;j++){
      const z=109.24-j*.36,y=3.55+j*.175;
      m.quad([.4,y,z],[8.7,y,z],[8.7,y,z-.37],[.4,y,z-.37],'#d8c5a3');
      m.quad([.4,y-.24,z],[8.7,y-.24,z],[8.7,y,z],[.4,y,z],'#ae926f');
      for(const x of [.4,8.7])m.quad([x,3.1,z],[x,3.1,z-.36],[x,y,z-.36],[x,y,z],'#b49c7c');
    }
    const foyer={at:(x,y,d)=>[4.55+x,y,99+d]};
    ledge(m,foyer,0,8.64,8.3,-2.3,ivory,.19);
    rect(m,foyer,0,8.6,8.39,5.72,.27,stone);
    rect(m,foyer,0,8.62,7.08,4.26,.33,green);
    for(let j=-2;j<=2;j++){
      rect(m,foyer,j*1.38,8.69,1.3,3.95,.36,j%2?'#4b6260':'#576964');
      rect(m,foyer,j*1.38,11.87,1.34,.082,.38,gold);
    }
    for(const dir of [-1,1]){
      rect(m,foyer,dir*.17,9.73,.071,.91,.45,gold);
      rect(m,foyer,dir*3.68,8.64,.36,5.62,.45,ivory);
      rect(l,foyer,dir*3.68,10.1,.13,1.38,.47,'#ffda89');
      const rail=(j,h)=>[4.55+dir*4.11,3.55+j*.175+h,109.24-j*.36];
      m.quad(rail(0,.82),rail(0,.93),rail(29,.93),rail(29,.82),green);
      for(let j=0;j<30;j+=3)m.quad(rail(j,0),rail(j+.26,0),rail(j+.26,.92),rail(j,.92),gold);
    }
    rect(l,foyer,0,12.97,7.1,.08,.57,'#ffd381');
    label(s,foyer,0,13.61,.56,8.03,1.16,'1881 HERITAGE','','#634f3d','#f7d69b');
  }
  function elevation(m,l,s,g,b,height,far){
    if(types.get(b.id)==='heritage'){hullett(m,l,s,b,height,far);return;}
    if(arcades.has(b.id)){cover(m,l,b,height,far);return;}
    const id=b.id,kind=types.get(id),ff=faces(b.p),top=b.top,low=b.basePD;
    const raised=b.base>2||id===315995;
    const [glass,wall,pier,seam,metal]=schemes[kind]||schemes.ivory;
    const wide=ff.reduce((a,f,i)=>f.w>ff[a].w?i:a,0);
    const entry=entries[id],primary=entry&&entry[0]>=0?entry[0]:wide;
    const punched=kind==='ivory'||kind==='star'||kind==='marine';
    const gold=kind==='gold',jade=kind==='jade',lobby=!!entry&&!raised;
    roof(m,b,top,kind==='temple'?'#405c51':'#938e82');
    if(raised&&b.slice)roof(m,b,low,'#938e82');
    for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,low,f.w,top-low,0,wall);
    for(const [j,f] of ff.entries()){
      const w=f.w,[x,,z]=f.at(0,0,0),ground=raised?low:height(x,z);
      const y=raised?low:Math.min(low,ground-.32),h=top-y;
      if(kind==='history'){history(m,l,s,f,j,y,top,far);continue;}
      if(kind==='temple'){shrine(m,l,s,f,j,y,h);continue;}
      if(w<1.1||h<4){rect(m,f,0,y,w,h,0,wall);continue;}
      const door=lobby&&j===primary&&w>6,header=capNames[id]&&(j===wide||w>=ff[wide].w*.84)&&w>14;
      const dining=id===231115&&j===5||id===233933&&j===3;
      const base=Math.min(top-5.6,Math.max(low,ground-.12));
      const amenity=!raised&&h>7.7;
      const band=amenity?base+(jade||id===77910?6.2:5.3):y;
      const crest=header?Math.min(h*.2,3.2):.85,span=top-crest-band;
      const floors=Math.max(1,Math.round(span/(amenity&&h<20?4.3:3.44)));
      const bays=Math.max(1,Math.round(w/(punched?3.56:2.46))),pitch=w/bays;
      if(amenity)rect(m,f,0,y,w,band-y,0,seam);
      const signFace=(id===242872||id===267282)&&j===2;
      const phase=((id+j)%13)/16;
      rect(m,f,0,band,w,span,0,glass,signFace?undefined:[phase,0,phase+bays/16,floors/16]);
      rect(m,f,0,top-crest,w,crest,0,header?(gold?'#64442b':seam):wall);
      if(signFace)lanterns(f,g,low+.6,top-low-4,w-.3,id===242872?0:.69);
      if(far){
        if(span>4&&w>5)for(let r=0;r<floors;r+=floors>18?3:1)rect(m,f,0,band+span*r/floors,w,punched?.94:.29,.05,wall);
        continue;
      }
      if(amenity){
        if(door||dining||w>14&&(j===wide||lobby&&w>ff[wide].w*.54||kind==='centre')){
          street(m,l,s,f,base,w-.3,id,door?entry:null,kind,dining);
          if(id===215591&&door&&w>48){
            const x=w*.281;
            rect(m,f,x,base+5.82,16.8,3.36,.52,'#34414b');
            ledge(m,f,x,base+9.18,16.8,.54,metal);
            label(s,f,x,base+7.52,.57,15.6,2.84,'海 港 城','H A R B O U R   C I T Y','#354653');
            rect(l,f,x,base+5.94,16.2,.081,.55,'#f7db97');
          }
        }else if(w>4){
          rect(m,f,0,base+.45,w-.4,3.4,.08,glass);
          for(let k=0;k<bays;k++)rect(m,f,(k+.5-bays/2)*pitch,base,.13,4.55,.14,pier);
        }
        rect(m,f,0,band-.64,w,.64,.21,wall);
        rect(m,f,0,band-.64,w,.105,.25,metal);
        ledge(m,f,0,band-.64,w,.21,seam);
        if(w>7)rect(l,f,0,band-.72,w-.5,.065,.23,'#f6c076');
      }
      rect(m,f,0,top-.26,w,.26,.2,pier);
      if(header){
        const name=capNames[id];
        label(s,f,0,top-crest*.54,.32,Math.min(w*.84,Math.max(8,name.length*1.56)),crest*.81,name,'',gold?'#64442b':seam,id===237468?'#ff7463':'#ffdf9b');
        rect(l,f,0,top-.28,w,.075,.24,'#f8c678');
      }
      if(id===77910&&w>20){
        // Royal Garden's double-height base and projecting window surrounds.
        const a=band+.93;
        rect(m,f,0,band,w,2.4,.25,'#34484c');
        for(let k=0;k<bays;k++){
          const u=(k+.5-bays/2)*pitch;
          rect(m,f,u,band,pitch-.29,2.23,.29,'#566466');
          rect(m,f,u-pitch*.44,band,.087,2.26,.36,metal);
          rect(l,f,u,a,pitch*.62,.073,.33,'#ffc675');
        }
        ledge(m,f,0,band+2.3,w,.49,'#6e5734');
        rect(m,f,0,band+2.3,w,.26,.52,pier);
      }
      if(span<.3)continue;
      for(let r=0;r<floors;r++){
        const v=band+span*r/floors,bh=Math.min(span/floors*.44,punched?1.17:jade?.73:gold?.26:.49);
        rect(m,f,0,v,w,bh,.06,wall);
        if(w>4){
          rect(m,f,0,v+bh*.85,w,.1,.13,punched?pier:metal);
          if(punched||jade)ledge(m,f,0,v+bh,w,.16,seam);
        }
        if(w>9&&r%6===0&&(gold||jade||kind==='tower'))rect(l,f,0,v,w,.085,.18,gold?'#faba61':'#d7e8ee');
      }
      for(let k=0;k<=bays;k++){
        const major=k===0||k===bays||k%4===0;
        const width=Math.min(pitch*.35,punched?(major?.76:.46):jade?(major?.56:.12):major?.24:.083);
        const u=(k-bays/2)*(w-width)/bays;
        rect(m,f,u,band,width,span,.16,punched||major?pier:seam);
        if(major&&w>3){
          const r=u+width*.5;
          m.quad(f.at(r,band,0),f.at(r,band,.16),f.at(r,band+span,.16),f.at(r,band+span,0),seam);
          if(gold||id===77910||kind==='tower')rect(l,f,u,band,.065,span,.19,gold?'#ffb458':'#ffdfae');
        }
      }
    }
  }


  function pools(m,l,height,east){
    const x=east?804.5:646,z=east?-422.2:-339.1;
    let y=height(x,z)+.26;
    const length=east?0:16.85,r=east?12.24:2.9;
    const at=(u,v,h)=>[x+u-.037*v,y+h,z+v+.037*u];
    const rim=(radius,h)=>Array.from({length:42},(_,i)=>{
      const a=(i+(i>20?-1:0))*Math.PI/20-Math.PI/2;
      return at((i<=20?length:-length)+radius*Math.cos(a),radius*Math.sin(a),h);
    });
    const deck=rim(r+.46,-1),ledge=rim(r+.46,.22),lip=rim(r,.22),wet=rim(r,.05),water=rim(r-.12,.05);
    for(let i=0;i<42;i++){
      const k=(i+1)%42;
      if(!length&&(i===20||i===41))continue;
      m.quad(deck[i],deck[k],ledge[k],ledge[i],'#836e57');
      m.quad(ledge[i],ledge[k],lip[k],lip[i],i%2?'#c6b697':'#dad1b5');
      m.quad(lip[i],lip[k],wet[k],wet[i],'#23504f');
      l.quad(wet[i],wet[k],water[k],water[i],'#67ded9');
      m.tri(at(0,0,.05),water[i],water[k],i%2?'#529997':'#4b9193');
    }
    // Granite apron follows local ground at the outside edge.
    const edgeR=east?19.8:7.25;
    const walk=rim(edgeR,0),inner=rim(edgeR-.48,0),pave=rim(r+.47,.03);
    for(const ring of [walk,inner,pave])for(const p of ring)p[1]=height(p[0],p[2])+.11;
    for(let i=0;i<42;i++){
      const k=(i+1)%42;
      if(!length&&(i===20||i===41))continue;
      m.quad(walk[i],walk[k],inner[k],inner[i],'#957969');
      m.quad(pave[i],pave[k],inner[k],inner[i],i%2?'#c1ae93':'#cbbc9e');
      m.quad(walk[i],walk[k],[walk[k][0],walk[k][1]-.57,walk[k][2]],[walk[i][0],walk[i][1]-.57,walk[i][2]],'#867867');
      if(i%2===1){
        const delta=.014,mid=(p,q)=>p.map((v,j)=>j===1?v+.016:v+(q[j]-v)*delta);
        m.quad(pave[i],mid(pave[i],pave[k]),mid(inner[i],inner[k]),inner[i],'#866e59');
      }
    }
    for(let j=0;j<8;j++){
      const a=(j+.5)*tau/8,cs=Math.cos(a),sn=Math.sin(a);
      const [x0,,z0]=east?at(cs*19,sn*19,0):at((j%4-1.5)*9.35,j<4?-6.16:6.16,0);
      const h0=height(x0,z0)+.09;
      const pt=(u,h,v)=>east?[x0-sn*u+cs*v,h0+h,z0+cs*u+sn*v]:[x0+u,h0+h,z0+v+.037*u];
      const box=(u,v,w,d,bot,top,col)=>{
        const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>pt(u+a*w/2,bot,v+b*d/2));
        const hi=pts.map(([x,,z])=>[x,h0+top,z]);
        m.quad(...hi,col);
        for(let k=0;k<4;k++)m.quad(pts[k],pts[(k+1)%4],hi[(k+1)%4],hi[k],col);
      };
      box(0,0,4.9,1.1,0,.58,'#997964');
      box(0,0,5.05,1.24,.57,.68,'#e1d1b2');
      for(let k=-2;k<=2;k++)box(k*.91,0,.96,.94,.66,k%2?1.11:1.19,k%2?'#486a3b':'#637945');
      if(east){
        box(3,0,.135,.135,-.1,3.65,'#385650');
        box(3,0,.46,.46,3.64,4.29,'#ffe6a3');
        box(3,0,.65,.65,4.26,4.37,'#476059');
        for(const d of [-.25,.25])l.quad(pt(2.77,3.68,d),pt(3.23,3.68,d),pt(3.23,4.24,d),pt(2.77,4.24,d),'#ffe4ac');
      }
    }
    const stream=(u,v,a,h,spread)=>{
      const p=(i,d)=>at(u+i*spread*Math.cos(a)-d*Math.sin(a),v+i*spread*Math.sin(a)+d*Math.cos(a),.07+4*h*i*(1-i));
      for(let i=0;i<6;i++){
        const pts=[p(i/6,-.055),p(i/6,.055),p((i+1)/6,.055),p((i+1)/6,-.055)];
        m.quad(...pts,'#c2e5e2');l.quad(...pts,'#5b899b');
      }
    };
    const jets=(u,v,h)=>{
      for(let j=0;j<8;j++){
        const a=j*tau/8;
        stream(u,v,a,h*(j%2?.7:1),j%2?1.84:.66);
        const p=(ang,d)=>at(u+Math.cos(ang)*d,v+Math.sin(ang)*d,.08);
        m.quad(p(a,.96),p(a,1.13),p(a+.75,1.13),p(a+.75,.96),'#aee1dd');
      }
    };
    if(east){
      jets(0,0,4.6);
      for(let i=0;i<24;i++){
        const a=i*tau/24;
        stream(10*Math.cos(a),10*Math.sin(a),a+Math.PI,1.73,4.4);
        if(i%3===0)jets(4*Math.cos(a),4*Math.sin(a),2);
      }
    }else for(let i=-3;i<=3;i++)jets(5.8*i,0,2.8-.43*Math.abs(i));
  }
  function inPool(x,z){
    if(x<20)return x> -49&&Math.abs(z-304-.868*x)<10;
    return (x-804.5)**2+(z+422.2)**2<20**2||Math.abs(x-646)<24&&Math.abs(z+339.1-.037*(x-646))<7.6;
  }
  // Keep each loaded cell to one opaque batch and one night batch.
  function batch(g,s,height,far=false){
    let m,l;
    function begin(){
      m??=shell('尖沙咀 · 建築',g,'rooms');
      l??=shell('尖沙咀 · 燈飾',g);
    }
    return {
      draw(b){
        if(!far&&!b.foundation&&(b.id===291382||b.id===233562)){
          begin();mira(m,l,s,b);
        }
        if(!replaces(b))return false;
        begin();
        elevation(m,l,s,g,b,height,far);
        return true;
      },
      finish(gardens){
        for(const east of gardens||[]){begin();pools(m,l,height,east);}
        m?.finish();
        if(!far)l?.finish('night');
      }
    };
  }
  return {batch,replaces,inPool,geometry:{rect,ledge,roof,label,street}};
})();
