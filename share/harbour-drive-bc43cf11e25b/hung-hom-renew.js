// Hung Hom: keep all survey footprints, level changes and collision owners.
// Meridian is map east/south, units are metres above the city datum.
window.HKHungRenew=(()=>{
  'use strict';
  const groups={
    station:[305992],access:[3866,3867,207241,231223],park:[70342,82249],liner:[144725],dock:[225221],temple:[91461],hotel:[266051],
    market:[250206],church:[70514],cinema:[239176],mtr:[152628,152629],
    shops:[324648,70913,47335,227265],works:[268393,70862,159129,232342],
    baker:[316504,316311,297173,234041],sung:[229062,234066],
    haven:[30734,55573,195712],base:[261178],
    ka:[107380,107381,107538,107539,107600,107601,107668,107674,159143],
    tai:[69829,71026,235334,239418,240182],
    royal:[256651,338028,338029,338148,338150],
    verde:[70087,70561,70564,70565,71142,71342,89288,89402,89466,89864,90130,90189,90232,90311,157547,209721,211395,235989,235990,236202,236203,237197,297288,299026],
    gardens:[25960,27240,28626,30718,37206,38271,56945,142205,159511,261830,268976,269594,271385,273108],
    arcade:[70528,150831,237202,236234],pool:[93390,80623,82364,209459,210201]
  };
  const types=new Map(Object.entries(groups).flatMap(([type,ids])=>ids.map(id=>[id,type])));
  const owns=id=>types.has(id);
  const replaces=b=>!b.foundation&&!b.terminalSoffit&&b.p?.length>=3&&b.top>b.basePD&&
    (owns(b.id)||b.id===240460&&b.p.every(([x,z])=>x>1150&&x<1300&&z> -850&&z< -670)); // station substructure shares a survey ID with Metropolis
  const ivory='#f4efe2',silver='#a9bbb8',jade='#116965',navy='#18394d',red='#b4312a',gold='#d3a35a',light='#ffe1a5';
  const palettes={
    gardens:['#f1e6d4','#547788','#c18265'],ka:['#dfdec6','#557576','#39837a'],
    tai:['#e1e6dc','#4e717b','#b56853'],royal:['#dedbd1','#527588','#957b65'],
    verde:['#e3e2d8','#4f8787','#5f9a8a'],haven:['#bfd2d2','#376278','#8fa7b7']
  };
  const mix=(a,b,t)=>a.map((q,i)=>q+t*(b[i]-q));
  function batch(group,signs,height,far=false){
    const {faces,shell}=HKCoastModels.geometry,{rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,block,plane,shop,blade}=HKJordanModels.geometry;
    let m,l;
    function init(){
      m??=shell('紅磡 · 車站、船塢與街坊',group,'rooms');
      if(!far)l??=shell('紅磡 · 簷燈與街舖',group);
    }
    const glow=(...args)=>{if(!far)rect(l,...args);};
    function belt(a,b,c,target=m,windows=false){
      for(let j=0;j<a.length;j++){
        const k=(j+1)%a.length;
        target.quad(a[j],a[k],b[k],b[j],c,windows?glass(Math.hypot(a[j][0]-a[k][0],a[j][2]-a[k][2])/1.9,1,j):undefined);
      }
    }
    function disc(r,c){
      for(let i=2;i<r.length;i++)m.tri(r[0],r[i-1],r[i],c);
    }
    function tube(f,x,y,d,h,r,c,ratio=1,n=10){
      const loop=(a,k)=>Array.from({length:n},(_,i)=>f.at(x+k*Math.cos(i*2*Math.PI/n),a,d+k*Math.sin(i*2*Math.PI/n)));
      const cap=loop(y+h,r*ratio);
      belt(loop(y,r),cap,c);disc(cap,c);
    }
    function lamp(f,u,y,d,r){
      const loop=(v,k)=>Array.from({length:8},(_,i)=>f.at(u+r*k*Math.cos(i*Math.PI/4),y+r*v,d+r*k*Math.sin(i*Math.PI/4)));
      let a=loop(-1.2,.49);
      for(const [v,k,c] of [[-.91,.55,gold],[-.5,.94,red],[.52,.96,'#e24224'],[.95,.54,red],[1.1,.54,gold]]){
        const b=loop(v,k);belt(a,b,c);a=b;
      }
      tube(f,u,y-1.85*r,d,.68*r,r*.15,gold);
      if(!far)belt(loop(-.37,.99),loop(.37,.99),'#ff732c',l);
    }
    function liner(b){
      // Point the long bow south-west, into the pointed end of the dock.
      const y=b.basePD,F=plane(2054,-892,-.436,.9,26),at=F.at;
      const plan=[[0,51],[3.2,46],[6.7,39],[9.1,32],[11.8,20],[13,6],[12.6,-13],[10.9,-25],[8.5,-33],[5,-37],[0,-38]];
      const outline=plan.concat(plan.slice(1,-1).reverse().map(([x,z])=>[-x,z]));
      const hull=(h,k=1,d=0)=>outline.map(([x,z])=>at(x*k,y+h+Math.max(0,(z-20)/22),z*k+d));
      let a=hull(-.27,.88);
      for(const [h,k,c] of [[.83,.91,'#a52b22'],[1.2,.926,navy],[5.68,1,ivory],[5.94,1.003,'#326582'],[6.31,1.004,ivory]]){
        const b=hull(h,k);belt(a,b,c);a=b;
      }
      disc(a,'#bfaa89');
      if(!far){
        // Portholes sit on the actual sloping skin, with a recessed dark centre.
        const bottom=hull(1.2,.928),top=hull(5.68,1.002);
        for(let j=0;j<a.length;j++){
          const k=(j+1)%a.length,len=Math.hypot(a[j][0]-a[k][0],a[j][2]-a[k][2]);
          const count=Math.max(1,Math.floor(len/2.36));
          const point=(u,v)=>mix(mix(bottom[j],bottom[k],u),mix(top[j],top[k],u),v);
          for(let i=0;i<count;i++){
            const u=(i+.5)/count;
            if(j<2||j>=a.length-2)continue;
            const ring=Array.from({length:8},(_,i)=>point(u+.46*Math.cos(i*Math.PI/4)/len,.58+.105*Math.sin(i*Math.PI/4)));
            disc(ring,(i+2*j)%4?navy:'#366683');
            if((i+j)%3===1)l.quad(point(u-.27/len,.57),point(u+.27/len,.57),point(u+.27/len,.63),point(u-.27/len,.63),light);
          }
          for(let i=0;i<count;i++){
            const p=mix(a[j],a[k],i/count),q=mix(a[j],a[k],(i+.09)/count);
            m.quad(p,q,[q[0],q[1]+.97,q[2]],[p[0],p[1]+.97,p[2]],ivory);
          }
          if([1,18,4,15].includes(j)){
            const p=point(.5,.63),nx=(a[j][2]-a[k][2])/len,nz=(a[k][0]-a[j][0])/len;
            label(signs,plane(p[0],p[2],nx,nz,len),0,p[1],.18,len*.88,1.68,'黃 埔 號','WHAMPOA',ivory,navy);
          }
        }
        for(const t of [.46,.92])belt(hull(6.31+t),hull(6.39+t),ivory);
        belt(hull(5.62,1.005),hull(5.72,1.006),light,l);
      }
      // Wraparound saloon glass and the projecting wheelhouse wings.
      for(const [v,len,w,d,h] of [[6.27,60,20,-5,3.48],[9.75,46,17,-1,3.14],[12.89,23,14,7,2.95]]){
        const loop=(dy,p=0)=>{
          const u=w/2+p,t=len/2+p;
          return [[-u,t-3],[-u*.71,t], [u*.71,t],[u,t-3],[u,-t+2],[u*.7,-t],[-u*.7,-t],[-u,-t+2]].map(([x,z])=>at(x,y+v+dy,z+d));
        };
        belt(loop(0),loop(.85),ivory);
        const base=loop(.85),crown=loop(h-.57,.26);
        belt(base,crown,'#31576e',m,true);
        belt(crown,loop(h-.45,.7),navy);belt(loop(h-.45,.7),loop(h,.7),ivory);disc(loop(h,.7),silver);
        if(far)continue;
        belt(loop(h-.43,.71),loop(h-.32,.71),light,l);
        const A=loop(.84,.05),B=loop(h-.52,.31);
        for(let i=0;i<8;i++){
          const j=(i+1)%8,n=Math.ceil(Math.hypot(base[j][0]-base[i][0],base[j][2]-base[i][2])/2);
          for(let k=0;k<n;k++){
            const p=k/n,q=(k+.075)/n;
            m.quad(mix(A[i],A[j],p),mix(A[i],A[j],q),mix(B[i],B[j],q),mix(B[i],B[j],p),ivory);
          }
        }
      }
      // Skylights, standing seams, two small ventilation housings and a gangway.
      if(!far){
        for(let i=-3;i<=3;i++)rect(m,F,i*1.25,y+10.51,1.09,1.35,22.24,navy);
        for(const x of [-4.72,4.72]){
          block(m,F,x,y+15.86,2.18,.68,10,4.46,ivory,silver);
          for(let d=1;d<=8;d++)ledge(m,F,x,y+15.9,2.54,d+.12,ivory,d);
        }
        const f=plane(2041.9,-891.65,-.9,-.436,7);
        block(m,f,0,y+.23,5.8,3.55,-2.1,1.7,navy);
        block(m,f,0,y+3.73,6.5,.26,-2.25,7.3,ivory,silver);
        label(signs,f,0,y+3.26,-.34,5.28,.86,'黃 埔 天 地','THE WHAMPOA',navy);
        for(const u of [-2.74,2.74])tube(f,u,y-1.4,4.52,5.16,.14,silver);
        for(let i=0;i<12;i++)block(m,f,0,y-1.43,5.97,1.84-i*.144,1.18+.4*i,.4,'#b8b4a5',ivory);
        glow(f,0,y+3.72,5.88,.079,5.08,light);
      }
      for(const [a,h,c] of [[12.9,2,ivory],[14.9,3.4,'#d04a2d'],[18.3,.65,ivory],[18.95,1.25,navy]])
        tube(F,0,y+a,-10,h,2.65,c,1,16);
      tube(F,0,y+15.7,10,8.4,.23,ivory,.4);
      tube(F,0,y+6.3,37,6,.18,ivory,.46);
      for(const [v,w] of [[18.4,6],[20.8,4],[22.4,2]])block(m,F,0,y+v,w,.18,9.9,.24,ivory);
      for(const x of [-3.8,3.8])tube(F,x,y+15.8,7,1.4,.74,ivory,.8);
      if(!far){
        for(const [d,v] of [[10,23.5],[37,11.94]])for(const side of [-1,1])
          m.quad(at(0,y+v,d),at(.09,y+v,d),at(side*5+.09,y+v-5,d-6),at(side*5,y+v-5,d-6),silver);
        block(m,F,0,y+10.7,1.9,1.12,36.96,.14,red);
        rect(l,F,0,y+23.9,.21,.26,10.12,'#fa6244');
      }
    }
    function station(b){
      const y=b.basePD,t=b.top;
      roof(m,b,t,'#bfc9c7');
      for(const [j,f] of faces(b.p).entries()){
        const w=f.w;
        rect(m,f,0,y-.62,w,t-y+.62,0,'#3a5b67',glass(w/3,3,7));
        for(const v of [3.55,7.38,10.77,12.95])rect(m,f,0,y+v,w,.52,.08,silver);
        if(j!==0)continue;
        const wave=u=>y+7.32+.95*Math.cos(u*Math.PI/11);
        const point=(u,d,h)=>f.at(u,wave(u)+h+.14*Math.sin(d*.37),d);
        const n=far?42:126;
        for(let k=0;k<n;k++){
          const a=(k/n-.5)*w,c=((k+1)/n-.5)*w;
          const span=(v,h,V,H,tint,target=m)=>target.quad(point(a,v,h),point(c,v,h),point(c,V,H),point(a,V,H),tint);
          span(0,.3,10.6,.3,'#d2dcda');
          span(0,0,10.6,0,k%3?'#bcc7c5':'#a4b2b0');
          span(10.6,-.15,10.6,.35,ivory);
          if(!far){
            span(10.64,-.14,10.64,-.045,'#fff2bc',l);
            if(k%3===0){
              m.quad(point(a,0,-.12),point(a+.09,0,-.12),point(a+.09,10.61,-.12),point(a,10.61,-.12),navy);
              block(m,f,a,y,.12,12.95,.08,.16,ivory);
            }
          }
        }
        for(const u of [-57,-33,-9,15,39,63]){
          tube(f,u,y-.6,2.65,wave(u)-y+.72,.28,'#dce1dc',1.12);
          if(!far)for(const dir of [-1,1])m.quad(f.at(u-.12,y+3.2,2.69),f.at(u+.12,y+3.2,2.69),point(u+dir*3+.12,2.69,0),point(u+dir*3-.12,2.69,0),'#bbc5c0');
        }
        for(const u of [-45,3,51]){
          block(m,f,u,y,17,5.28,.26,.36,navy);
          for(let k=-3;k<=3;k++){
            const x=u+2.15*k;
            rect(m,f,x,y,2.04,3.41,.65,'#284453');
            rect(m,f,x,y+1.28,2.04,.16,.69,'#b8d6cf');
          }
          block(m,f,u,y+3.56,17.5,1.52,.62,.29,'#15416a');
          label(signs,f,u,y+4.32,.95,9.4,1.47,'紅 磡 站','HUNG HOM STATION','#15416a');
          label(signs,f,u-6.71,y+4.32,.95,2.9,1.47,'港鐵','MTR','#aa1737');
          glow(f,u,y+3.44,17.2,.1,.92,light);
        }
        label(signs,f,0,y+10,.19,22,2.91,'紅　磡　站','HUNG HOM STATION',navy);
      }
    }
    function shrine(b){
      const f=faces(b.p)[0],y=b.basePD;
      for(const side of faces(b.p)){
        rect(m,side,0,y-.71,side.w,4.28,0,'#b5b1a5');
        rect(m,side,0,y-.71,side.w,1.52,.04,'#8c8071');
      }
      for(const d of [-1,1]){
        for(let i=-7;i<7;i++){
          const p=(u,v)=>f.at(u,y+5.62-v*1.92+.91*(Math.abs(u)/7)**5,-4.06+5.14*v*d);
          m.quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),i%2?'#416658':'#547869');
          for(const [v,h,c] of [[0,.28,'#99563a'],[1,-.17,gold]]){
            const a=p(i,v),b=p(i+1,v);
            m.quad(a,b,[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]],c);
          }
          if(!far)for(let k=0;k<4;k++){
            const u=i+k/4;
            m.quad(p(u,0),p(u+.055,0),p(u+.055,1),p(u,1),'#76937b');
          }
        }
      }
      for(const s of [-1,1]){
        const x=s*3.75;
        block(m,f,x,y-.2,4.1,3.78,.04,.34,'#d9cdb2');
        for(const u of [1.72,5.56])tube(f,u*s,y,.62,3.52,.2,red);
        rect(m,f,x,y+1.13,2.38,1.34,.41,navy);
        for(let k=-3;k<=3;k++)rect(m,f,x+k*.3,y+1.13,.09,1.34,.44,'#a76943');
        if(!far)lamp(f,s*2.4,y+2.94,.98,.36);
      }
      rect(m,f,0,y,3.36,2.83,.09,'#462521');
      block(m,f,0,y+3.19,12.2,.34,.12,.75,red);
      label(signs,f,0,y+2.94,.92,3.3,.73,'北 帝 古 廟','',red,'#ffdb81');
      for(const u of [-1.3,1.3])glow(f,u,y+.36,.066,2.21,.13,gold);
    }
    function civic(b,type){
      const t=b.top,y=b.basePD;
      roof(m,b,t,'#b2ad9e');
      for(const [j,f] of faces(b.p).entries()){
        const w=f.w;
        if(type==='church'){
          rect(m,f,0,y-.4,w,t-y+.4,0,'#ebdec1');
          rect(m,f,0,t-1,w,.94,.05,'#9a543e');
          if(w<7)continue;
          for(let x=-w/2+1;x<w/2-.6;x+=1.64){
            rect(m,f,x,y+1.3,.82,7.2,.04,'#396375',glass(1,2,j));
            rect(m,f,x,y+4.8,.82,.22,.08,gold);
          }
          if(j===8){
            rect(m,f,0,y+2,5,12.8,.11,ivory);
            rect(m,f,0,t-12,.64,9,.15,red);rect(m,f,0,t-6,4,.57,.17,red);
            label(signs,f,0,y+2.23,.19,5.7,1.1,'聖 母 堂',"ST. MARY'S CHURCH",red);
          }
          continue;
        }
        if(type==='mtr'){
          rect(m,f,0,y-.5,w,t-y+.5,0,'#c6ccca');
          if(w<4)continue;
          const tall=t-y>7;
          if(tall)for(let k=0;k<15;k++)rect(m,f,0,y+5+k*.42,w-.43,.24,.07,'#627477');
          if(tall&&j!==5&&j!==4||!tall&&w>10)continue;
          const size=Math.min(w-.35,7.4);
          rect(m,f,0,y-.25,size,3.84,.09,navy);
          for(let k=0;k<4;k++)rect(m,f,0,y+k*.11,size-.3,.053,.12,silver);
          block(m,f,0,y+3.28,size+.34,.99,.11,.71,'#153d62');
          label(signs,f,.48,y+3.78,.86,size-1.21,.94,'黃埔站  '+(tall?'A':'B'),'WHAMPOA','#153d62');
          label(signs,f,-size/2+.46,y+3.78,.86,.94,.94,'港鐵','','#ad1f37');
          glow(f,0,y+3.23,size,.09,.8,ivory);
          continue;
        }
        const market=type==='market',factory=type==='works',cinema=type==='cinema',pool=type==='pool';
        const colour=market?'#b76d50':factory?'#c3beb0':cinema?'#e5c3a0':pool?'#85b8c5':'#d6caba';
        const accent=market?jade:factory?'#385469':cinema?red:pool?'#17678a':b.id===70913?'#3e706a':'#803d36';
        rect(m,f,0,y-.67,w,t-y+.67,0,colour);
        if(w<2)continue;
        const base=pool?y:y+Math.min(5.8,(t-y)*.58),floors=Math.max(1,Math.round((t-base)/3.68));
        rect(m,f,0,base,w-.43,t-base-.54,.03,market?'#406064':'#476575',glass(w/2.7,floors,b.id+j));
        for(let i=0;i<=floors;i+=far?3:1){
          const h=base+(t-base-.55)*i/floors;
          rect(m,f,0,h,w,i===floors?.55:market?1.53:1.04,.1,i%4===0?accent:colour);
          if(!far&&w>5)ledge(m,f,0,h,w,.38,ivory);
        }
        if(!far&&w>=9){
          const n=Math.ceil(w/(market?6:8));
          for(let k=0;k<=n;k++){
            const u=(k/n-.5)*(w-.54);
            block(m,f,u,base,.46,t-base,.09,.25,ivory,silver);
          }
        }
        if(w<6||factory&&y>12)continue;
        const sign=b.id===324648?['美 食 坊','WHAMPOA GOURMET PLACE']:b.id===70913?['海 逸 坊','THE LAGUNA MALL']:
          pool?['大環山游泳池','TAI WAN SHAN SWIMMING POOL']:market?['紅 磡 街 市','HUNG HOM MARKET']:
          cinema?['寶 石 戲 院','LUX THEATRE']:factory?['凱旋工商中心','KAISER ESTATE']:['紅 磡 廣 場','HUNG HOM SQUARE'];
        if(pool){
          if(b.id===82364&&w>10)label(signs,f,0,y+2.83,.22,Math.min(10.7,w-.33),1.29,...sign,accent);
          continue;
        }
        rect(m,f,0,y-.32,w-.42,4.42,.07,'#26424c');
        for(let x=-w/2+.9;x<w/2-.5;x+=far?7:3.5)rect(m,f,x,y-.39,.25,4.56,.15,silver);
        block(m,f,0,y+3.94,w,.22,.01,.82,ivory);
        const main=w>11&&(market?j===0||j===4||j===11:cinema?j===0:w>24);
        if(main){
          const len=Math.min(w-.74,market?16:18);
          block(m,f,0,y+4.14,len+.2,1.77,.07,.49,accent);
          label(signs,f,0,y+5,.6,len,1.69,...sign,accent);
          glow(f,0,y+3.91,len,.12,.86,light);
          if(!far&&market&&w>40){
            for(const side of [-1,1]){
              for(let i=0;i<3;i++){
                const x=side*(16.23+i*5.81);
                const [cn,en,bg]=[['鮮 果','FRUIT',jade],['蔬 菜','PRODUCE','#647537'],['魚 鮮','SEAFOOD','#265980']][i];
                shop(m,l,signs,f,x,y,5.64,cn,en,bg,ivory,true);
              }
              block(m,f,side*5.54,y-.52,.75,4.52,.2,.52,ivory);
              for(let i=0;i<6;i++)rect(m,f,side*(.6+.86*i),y+.08,.76,2.9,.29,'#16313c');
              rect(m,f,side*2.62,y+1.2,5.03,.1,.31,'#a2c2b4');
            }
          }
          if(market&&w>40){
            label(signs,f,0,t-4,.57,22,2.18,'紅 磡 市 政 大 廈','HUNG HOM MUNICIPAL SERVICES BUILDING','#8c4134');
            for(const side of [-1,1]){
              block(m,f,side*12,y+1,2.2,t-y-1,.36,.33,'#c5815b');
              if(!far)for(let v=y+6;v<t-1;v+=1.42)rect(m,f,side*12,v,1.63,.37,.74,'#f5ddbd');
            }
          }
          if(cinema&&!far)for(let k=-11;k<=11;k++)rect(l,f,k*.76,y+5.84,.18,.16,.64,light);
        }
      }
    }
    function homes(b,type){
      const [wall,pane,trim]=palettes[type],y=b.basePD,h=b.h;
      roof(m,b,b.top,silver);
      for(const [i,f] of faces(b.p).entries()){
        const w=f.w;
        const lift=type==='haven',large=w>5.5,n=Math.max(1,Math.round(h/(lift?3.55:3.11)));
        const plain=w<1.32||(!large&&i%4===0);
        rect(m,f,0,y-.07,w,h+.07,0,plain?(i%3===1?trim:wall):pane,plain?undefined:glass(Math.ceil(w/2.25),n,i+b.id));
        if(plain)continue;
        rect(m,f,0,b.top-1.14,w,1.14,.055,wall);
        rect(m,f,w*.5-.21,y,.41,h,.06,wall);
        if(!far&&large&&!lift){
          const cols=Math.ceil(w/3.1);
          for(let k=1;k<cols;k++)rect(m,f,(k/cols-.5)*w,y,.145,h,.074,wall);
        }
        if(lift||w>=7)rect(m,f,-.4*w,y,w*.1,h,.055,trim);
        if(far||!large)continue;
        const step=lift?3:1;
        for(let r=0;r<n;r+=step){
          const v=y+r*h/n;
          rect(m,f,0,v,w,lift?.33:1.05,.08,r%6===0?trim:wall);
          if(!lift&&w>9&&r%2===0)ledge(m,f,0,v+.96,w,.32,wall);
        }
        if(lift){
          block(m,f,0,b.top-.6,w*.7,2.6,.07,.23,silver);
          glow(f,0,b.top-.74,w,.18,.33,'#abd8ec');
        }
      }
    }
    const menu=[
      ['船塢茶餐廳','DOCKSIDE CAFE','#126755'],['永興燒味','ROAST MEATS',red],
      ['寶記麵家','NOODLE HOUSE','#88482f'],['紅磡餅家','HUNG HOM BAKERY','#ac4944'],
      ['海風冰室','ICE ROOM','#286279'],['家常小菜','HOME KITCHEN','#666335']
    ];
    function street(b,type){
      const y=b.basePD,t=b.top,sung=type==='sung',arcade=type==='arcade';
      roof(m,b,t,'#a8aca8');
      for(const [i,f] of faces(b.p).entries()){
        const w=f.w,h=t-y;
        const row=arcade?w>14:sung?w>15:w>8;
        const floor=Math.min(4.45,h);
        rect(m,f,0,y-.43,w,h+.43,0,arcade?'#c9c2b5':'#dfd3bc');
        if(h>5&&w>1){
          const n=Math.round((h-floor)/3.62);
          rect(m,f,0,y+floor,w-.3,h-floor-.32,.04,'#406171',glass(Math.ceil(w/2.7),n,i));
          if(!far)for(let k=1;k<n;k++){
            rect(m,f,0,y+floor+k*(h-floor)/n,w,.72,.07,'#ded2bd');
            if(k%2)ledge(m,f,0,y+floor+k*(h-floor)/n,w,.4,silver);
          }
        }
        if(w<1.5)continue;
        rect(m,f,0,y-.21,w-.19,floor-.25,.08,'#344f58');
        rect(m,f,0,y+floor-.52,w,.48,.13,sung?red:jade);
        if(!row||far)continue;
        const [x,,z]=f.at(0,0,0);
        // Only the two stilted podiums actually bordering Sung Kit Street carry food stalls.
        const facing=sung?Math.abs(x-1921)<7||z< -1781:
          arcade?Math.abs(.824*(x-2029)+.566*(z+905))<40||Math.abs(z+1053-.674*(x-1939))<28:
          Math.abs(z+1176-.675*(x-1508))<21;
        const n=Math.max(1,Math.floor(w/6.45));
        for(let k=0;k<n;k++){
          const u=(k+.5-n/2)*w/n;
          if(!facing||h<3.45||arcade&&k%3!==1){
            block(m,f,u,y-.31,.55,floor+.27,0,.31,ivory);
            glow(f,u,y+floor-.63,w/n-.66,.12,.24,light);continue;
          }
          const [cn,en,bg]=menu[(i+k+b.id+(x>1921?3:0))%menu.length];
          shop(m,l,signs,f,u,y,w/n-.17,cn,en,bg,ivory,true);
          if(!arcade&&k%3===0&&h>9)blade(m,l,signs,f,u-w/n*.38,y+4.31,cn,bg,light);
          if(!arcade)lamp(f,u+w/n*.3,y+2.47,1,.29);
        }
      }
    }
    function hotel(b){
      // The separate PTI soffit stays with its original ceiling and lane lights.
      const y=b.basePD,t=b.top;
      roof(m,b,t,'#afb6a5');
      for(const f of faces(b.p)){
        const w=f.w,[x,,z]=f.at(0,0,0),water=z> -610&&w>12;
        rect(m,f,0,y,w,t-y,0,'#466975',glass(w/2.6,5,3));
        if(w<2.4)continue;
        for(let i=1;i<=4;i++){
          const h=t-(4-i)*(t-y)/4,d=water?1.1+(4-i)*1.63:.19;
          block(m,f,0,h-.86,w,.86,0,d,ivory,'#adad9e');
          if(!water)continue;
          const n=Math.ceil(w/7.8);
          glow(f,0,h-.84,w,.12,d+.04,light);
          if(!far)for(let k=0;k<n;k++){
            const u=(k+.5-n*.5)*w/n;
            block(m,f,u,h,w/n-.28,.42,d-.64,.57,'#52664c');
            tube(f,u+.65,h+.32,d-.54,.75+(k+i)%3*.29,.82,k%2?'#527650':'#6c8855',.57,7);
            if(i<4)block(m,f,u,h-(t-y)/4,.33,(t-y)/4-.86,d-.36,.28,'#d2c9b4');
          }
        }
        if(w>34&&water)label(signs,f,0,t-3.72,1.06,16,1.94,'香港嘉里酒店','KERRY HOTEL','#475957');
      }
    }
    function dock(b){
      const y=b.top;
      roof(m,b,y,'#467880');
      for(const f of faces(b.p)){
        rect(m,f,0,b.basePD-.7,f.w,b.h+.7,0,'#aa9b81');
        block(m,f,0,y-.17,f.w,.28,0,.38,'#e6ddc6');
        if(!far)glow(f,0,y-.23,f.w,.074,.29,light);
      }
    }
    // Survey-aligned pool basins, on their own level decks above the rounded DEM.
    const pools=[[2355.4,-993.3,21.2,49.8,8],[2335.4,-1046.9,49.7,20.6,8],
      [2285.3,-978.2,13.55,19.36],[2302.3,-974.4,13.55,19.36],[2319.1,-970.5,13.55,19.36],
      [2372.2,-1042.9,11.65,11.65]];
    function basins(){
      for(const [x,z,w,d,lanes] of pools){
        const f=plane(x,z,-.222,.975,w);
        // The two competition pools and diving basin are above a surveyed
        // 9.20 m podium. The three teaching pools sit on the lower terrace.
        let y=lanes||x>2365?9.27:0;
        for(const i of [-.5,0,.5])for(const j of [-.5,0,.5]){
          const [a,,b]=f.at(w*i,0,d*j);
          y=Math.max(y,height(a,b)+.56);
        }
        const tile=(x,v,width,depth,c,h)=>ledge(m,f,x,y+h,width,v+depth/2,c,v-depth/2);
        tile(0,0,w+1.8,d+1.8,'#ded9bf',0);tile(0,0,w+.24,d+.24,ivory,.03);
        tile(0,0,w,d,lanes?'#219cbf':'#47bbcc',.07);
        const frame=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>f.at(a*(w/2+.9),y,b*(d/2+.9)));
        belt(frame.map(([x,y,z])=>[x,y-3,z]),frame,'#b2afa3');
        if(lanes&&!far){
          const wide=w>d;
          for(let i=0;i<lanes;i++){
            const u=(i+.5-lanes/2)*Math.min(w,d)/lanes;
            tile(wide?0:u,wide?u:0,wide?w-3:.19,wide?.19:d-3,'#086689',.09);
            for(const a of [-1,1])tile(wide?a*(w/2-1.5):u,wide?u:a*(d/2-1.5),wide?.26:1.2,wide?1.2:.26,ivory,.12);
          }
        }
      }
      if(!far)for(const [x,z,y] of [[2325,-995,9.33],[2308,-997,9.33],[2287,-1003,7.88]]){
        const f=plane(x,z,0,1,13);
        const ring=(h,r)=>Array.from({length:16},(_,i)=>f.at(Math.sin(i*Math.PI/8)*r,h,Math.cos(i*Math.PI/8)*r));
        belt(ring(y-2.2,6.29),ring(y,6.29),'#c3b89b');
        disc(ring(y,6.29),ivory);disc(ring(y+.04,5.65),'#55b2ba');
      }
    }
    // A moon gate and the stone bridge at the lower, east side of the garden.
    function park(b){
      if(b.id===70342){
        const f=plane(2197.8,-1287.7,.996,-.09,11),y=12.63;
        const loop=(a,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>f.at(u*w,y+a,v*d));
        belt(loop(-2.4,5.6,3.94),loop(.22,5.6,3.94),'#aeab94');disc(loop(.22,5.6,3.94),'#e4d6bd');
        for(const u of [-4.65,0,4.65])for(const v of [-3.05,3.05]){
          tube(f,u,y+.22,v,3.23,.21,'#943c2a');
          tube(f,u,y+.18,v,.52,.34,'#787b72');
          tube(f,u,y+3.12,v,.37,.36,gold,1.64);
        }
        for(const d of [-1,1]){
          const point=(u,v)=>f.at(u*(5.33+1.17*v),y+5.74-2.35*v+.81*(u**6)*v,4.97*v*d);
          for(let i=-10;i<10;i++){
            const a=i/10,c=(i+1)/10;
            m.quad(point(a,0),point(c,0),point(c,1),point(a,1),i%2?'#246257':'#397667');
            const p=point(a,1),q=point(c,1);
            m.quad(p,q,[q[0],q[1]-.16,q[2]],[p[0],p[1]-.16,p[2]],gold);
          }
          m.tri(point(d,1),point(d,0),f.at(d*6.5,y+4.2,-4.97*d),'#2e625c');
          block(m,f,0,y+3,9.8,.41,d*3.05-.13,.26,red);
          if(!far)for(const u of [-3.93,3.93])lamp(f,u,y+2.69,d*3.49,.35);
        }
        block(m,f,0,y+5.63,11.53,.31,-.2,.4,'#315743');
        const pool=plane(2208,-1286,0,1,14);
        const edge=(r,h)=>Array.from({length:32},(_,i)=>{
          const a=i*Math.PI/16;
          return pool.at((5.87+r)*Math.cos(a),h,(12.6+r)*Math.sin(a));
        });
        disc(edge(0,11.86),'#428d89');
        belt(edge(0,11.82),edge(.38,12.09),'#8c9179');
        belt(edge(.38,12.09),edge(1,12.06),'#c5c9b1');
        belt(edge(1,12.06),edge(1,9.6),'#999689');
        if(!far)for(let i=0;i<36;i++){
          const a=i*Math.PI/18,x=2208+7.53*Math.cos(a),z=-1286+13.99*Math.sin(a);
          if(Math.abs(z+1283)<2.6||x<2201)continue;
          const h=height(x,z);
          const r=1.34+.13*(i%3),top=Math.max(11.35,h+.62)+.16*(i%3);
          tube(pool,x-2208,h-.14,z+1286,top-h+.14,r,'#466745',.98,7);
          tube(pool,x-2208,top,z+1286,.54,r*.98,i%2?'#547b50':'#6a894d',.52,7);
        }
        const bridge=(u,d,h)=>pool.at(u,12.1+1.03*(1-(u/7)**2)+.75*(7-u)/14+h,d+2.5);
        for(let k=-7;k<7;k++){
          const a=k,b=k+1;
          m.quad(bridge(a,-1.32,0),bridge(b,-1.32,0),bridge(b,1.32,0),bridge(a,1.32,0),'#dcd4c6');
          for(const d of [-1.32,1.32]){
            for(const [v,h] of [[-.41,.43],[.67,.16]])m.quad(bridge(a,d,v),bridge(b,d,v),bridge(b,d,v+h),bridge(a,d,v+h),'#d9d9bf');
            tube(pool,a,bridge(a,d,0)[1],d+2.5,.97,.114,ivory,1,6);
          }
        }
      }else if(b.id===82249){
        // Land on the bridge parapet and step down to Tai Wan Road East.
        const f=plane(2216.45,-1283.5,1,0,9),y=12.1;
        block(m,f,0,9.23,9.3,y-9.23,-1.5,2.63,'#b5aa90');
        for(let k=0;k<13;k++){
          block(m,f,0,9.17,3.61,y-9.17-.19*k,1.1+k*.55,.56,'#aca699','#d0c8ad');
          for(const s of [-1,1])block(m,f,s*1.95,9.17,.34,y-8.75-.19*k,1.1+k*.55,.56,'#9fa497',ivory);
        }
        for(const side of [-1,1]){
          block(m,f,side*3.14,9.45,2.78,6.78,-.21,.42,ivory);
          block(m,f,side*3.14,y,2.78,.58,.21,.08,'#858a81');
          const p=(a,r,d=.23)=>f.at(side*1.77*r*Math.cos(a),y+1.73+1.74*r*Math.sin(a),d);
          for(let i=-12;i<12;i++){
            const a=i*Math.PI/24,c=(i+1)*Math.PI/24;
            const end=a=>f.at(side*1.78,p(a,1)[1],.23);
            m.quad(p(a,1),p(c,1),end(c),end(a),ivory);
            m.quad(p(a,1),p(c,1),p(c,.9),p(a,.9),jade);
            m.quad(p(a,.9),p(c,.9),p(c,.9,-.21),p(a,.9,-.21),'#4f7772');
          }
          for(let i=-2;i<=2;i++)rect(m,f,side*3.12+.27*i,y+1.38,.19,1.19,.28,jade);
          if(!far)lamp(f,side*2.23,y+3.24,.5,.34);
        }
        block(m,f,0,y+3.46,9,.79,-.21,.43,ivory);
        block(m,f,0,y+4.16,9.42,.23,-.68,1.36,jade);
        label(signs,f,0,y+3.84,.25,3.03,.65,'和 黃 公 園','',ivory,navy);
      }
    }
    function palms(){
      for(const [x,z] of [[2016,-872],[2031,-894],[2046,-915],[2015,-842],[2045,-837],[2052,-851]]){
        const f=plane(x,z,0,1,3),y=height(x,z);
        tube(f,0,y-.22,0,.65,1.14,'#9f8f7a',1.08);
        tube(f,0,y+.4,0,.41,.99,'#4c753c');
        tube(f,0,y+.4,0,4.7,.19,'#847053',.59);
        for(let k=0;k<9;k++){
          const a=k*Math.PI*2/9,c=Math.cos(a),s=Math.sin(a),r=1.77+k%3*.31;
          const p=(u,h,d)=>f.at(c*u-s*d,y+h,s*u+c*d);
          for(const d of [-.46,.46]){
            const tint=d>0?'#5e8b42':'#407039';
            m.tri(p(0,5,0),p(.93,5.53,d),p(1.14,5.76,0),tint);
            m.tri(p(.93,5.53,d),p(1.14,5.76,0),p(r,4.34+(k%4)*.3,0),tint);
          }
        }
      }
    }

    function access(b){
      const y=b.basePD,t=b.top;
      roof(m,b,t,'#a2aaa4');
      for(const f of faces(b.p)){
        rect(m,f,0,y-.26,f.w,t-y+.26,0,'#416471',glass(Math.max(1,Math.round(f.w/1.64)),1,b.id));
        for(const [v,h,c] of [[y,.67,silver],[t-1,.68,'#183d60'],[t-.32,.32,ivory]]){
          rect(m,f,0,v,f.w,h,.07,c);
        }
        for(let i=.15;i<f.w;i+=1.43)rect(m,f,i-f.w/2,y,.14,t-y,.085,silver);
        if(f.w>5&&f.w<11)label(signs,f,0,t-.69,.1,f.w*.8,.65,'紅磡站  Hung Hom','',navy);
        glow(f,0,t-1.06,f.w,.09,.11,ivory);
      }
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const type=types.get(b.id);
      if(type==='liner')liner(b);
      else if(type==='dock'){dock(b);if(!far)palms();}
      else if(type==='access')access(b);
      else if(type==='park')park(b);
      else if(type==='station')station(b);
      else if(type==='temple')shrine(b);
      else if(type==='hotel')hotel(b);
      else if(type==='baker'||type==='sung'||type==='arcade')street(b,type);
      else if(palettes[type])homes(b,type);
      else if(b.id===240460){
        for(const f of faces(b.p))rect(m,f,0,b.basePD-.32,f.w,13.69-b.basePD+.32,0,'#838b8d');
        roof(m,b,13.69,'#afa998');
      }else{
        civic(b,type);
        if(b.id===93390)basins();
      }
      return true;
    }
    return {draw,finish(){m?.finish();l?.finish('night');}};
  }
  // Water, bridge landing, moon gate and the stair down to Tai Wan Road East.
  function clearTree(x,z){
    return x>2191&&x<2227&&z> -1301&&z< -1271&&(
      ((x-2208)/7.6)**2+((z+1286)/14.2)**2<=1||
      (x>2212&&Math.abs(z+1283.5)<(x<2218?5.3:3.2))||
      (x<2204&&Math.abs(z+1287.7)<5.4));
  }
  return {batch,owns,replaces,clearTree};
})();
