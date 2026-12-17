// Admiralty and Tamar. One streamed shell per surveyed component, including
// its architectural details. UVs address the common dimmable room atlas.
window.HKAdmiralty=(()=>{
  'use strict';
  const {faces,cap,shell}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const ids=new Set([14026144,14320001,14304970,14234270,14231535,14178624,14248634,14011929]);
  const owns=id=>ids.has(id);
  const handles=(kind,id)=>owns(id)||['admLippo','admTamar','admCouncil','admCourt','admCommercial','admPodium','admGold','admGlasshouse'].includes(kind);
  const white='#e7e6da',stone='#c9c7bb',steel='#a9bbc0',dark='#283f49',brass='#c9a574';
  const frame=(x,z,a=0)=>(u,y,d)=>[x+u*Math.cos(a)-d*Math.sin(a),y,z+u*Math.sin(a)+d*Math.cos(a)];
  function volume(m,at,x,y,z,w,h,d,c){
    const ring=up=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>at(x+i*w/2,up,z+j*d/2));
    const a=ring(y),b=ring(y+h);
    for(let i=0;i<4;i++)m.quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],c);
    m.quad(...b,c);m.quad(...a.slice().reverse(),c);
  }
  function wall(m,f,y,h,glass,trim,step,spacing,far,depth=.04){
    const w=f.w,n=Math.max(1,Math.round(w/spacing)),levels=Math.max(1,Math.round(h/step));
    rect(m,f,0,y,w,h,depth,glass,[0,0,n/16,levels/16]);
    if(w<2)return;
    for(let i=0;i<levels;i+=far?3:1)
      rect(m,f,0,y+h*i/levels,w,Math.min(.34,step*.085),depth+.055,trim);
    for(let i=0;i<=n;i+=far?4:1)
      rect(m,f,(w-.17)*(i/n-.5),y,.14,h,depth+.105,trim);
  }
  function entrance(m,f,y,w,cn,en,s,l,tint=dark,rise=4.6,u=0){
    if(m){
      const n=Math.ceil(w/2.25),bay=w/n;
      block(m,f,u,y,w,rise,.18,.18,tint);
      for(let j=0;j<n;j++){
        const x=u-w/2+(j+.5)*bay;
        rect(m,f,x,y+.08,bay-.14,rise-1.62,.39,j%2?'#486870':'#345160',[.95,.95,.97,.97]);
        rect(m,f,x,y+2.26,bay-.12,.08,.43,steel);
        rect(m,f,x+bay*.36,y+.76,.055,.86,.44,brass);
      }
      block(m,f,u,y+rise,w+1.2,.28,.19,1.34,stone,dark);
      for(const side of [-1,1])block(m,f,u+side*w*.5,y,.4,rise,.15,.54,stone);
    }
    label(s,f,u,y+rise-.79,.46,w-.48,1.33,cn,en,tint,white);
    l?.litPanel(f.at,u,y+rise-.07,1.45,w,.10,'#ffdfac');
  }

  // The two wings straddle the sloping public garden. Keep the void open
  // from the harbour all the way through to the Harcourt Road frontage.
  function gate(m,b,far,s,l){
    const at=frame(-478,1698,.273),top=b.top,soffit=top-23;
    for(const sign of [-1,1]){
      const x=sign*38.5,d=sign>0?52:58,w=sign>0?27:30;
      if(m){
        volume(m,at,x,5,0,w,top-5,d,'#597581');
        for(const end of [-1,1]){
          const f={at:(u,y,v)=>at(x+end*u,y,end*(d/2+v)),w};
          wall(m,f,8,top-9,'#42626f','#a2b4b6',4.1,2.4,far);
          for(const side of [-1,1])block(m,f,side*(w/2-.64),6,1.23,top-6,.12,.67,steel);
          const g={at:(u,y,v)=>at(x+end*(w/2+v),y,-end*u),w:d};
          wall(m,g,8,top-9,'#405f70','#90a9b0',4.1,2.8,far);
          if(!far)for(let i=-4;i<=4;i++)block(m,g,i*5.5,9,.34,top-10,.19,.51,'#d0d7d3');
        }
        volume(m,at,x,top-1,0,w+1,1.6,d+1,steel);
      }
      const face={at:(u,y,z)=>at(x+sign*(w/2+z),y,-sign*u)};
      if(!far)entrance(m,face,5.6,14.6,sign>0?'政府總部東翼':'政府總部西翼',sign>0?'EAST WING':'WEST WING',s,l,dark,5.65);
    }
    if(m){
      volume(m,at,0,soffit,0,52,23,40,'#627e8b');
      for(let j=-9;j<=9;j++)volume(m,at,0,soffit-.17,j*2,51,.18,.56,'#a9b6b6');
    }
    for(const side of [-1,1]){
      const f={at:(u,y,z)=>at(u*side,y,side*(20+z)),w:52};
      if(m){
        wall(m,f,soffit,23,'#91adb7','#dbe0db',4.6,2.6,far);
        for(let i=-6;i<=6;i++)block(m,f,i*4,soffit,.57,23,.2,.48,'#c8d6d6');
        block(m,f,0,top-.75,52,.86,.12,.81,white);
        block(m,f,0,soffit,52,.58,.12,.81,white);
      }
      l?.litPanel(f.at,0,soffit+.3,.97,49,.22,'#effff9');
      for(const k of [-1,1])l?.litPanel(f.at,k*24.1,soffit+11,.85,.37,21,'#eaffff');
    }
  }

  function legco(m,b,far,s,l){
    const at=frame(-392,1656,.47);
    const ring=(x,z,y,rx,rz)=>Array.from({length:32},(_,i)=>at(x+rx*Math.cos(i*Math.PI/16),y,z+rz*Math.sin(i*Math.PI/16)));
    if(m){
      // Harbour chamber with a recessed daylight funnel, behind an
      // elliptical perimeter of silver blades and a glazed concourse.
      const rows=[[5,27,30],[13,27,30],[15,29,33],[38,29,33],[40,27,31],[40,12,14],[33,7,8]];
      let prev;
      for(const [i,[y,rx,rz]] of rows.entries()){
        const pts=ring(-9,-39,y,rx,rz);
        if(prev)for(let j=0;j<32;j++){
          const k=(j+1)%32;
          m.quad(prev[j],prev[k],pts[k],pts[j],[null,dark,white,'#648895',steel,'#cbd2cf','#60808e'][i],i===3?[0,0,.16,.32]:undefined);
        }
        prev=pts;
      }
      cap(m,prev,'#304d5b');
      for(let j=0;j<64;j+=far?2:1){
        const a=j*Math.PI/32;
        const east=(u,y,d)=>at(-9+Math.cos(a)*(29+d)-Math.sin(a)*u,y,-39+Math.sin(a)*(33+d)+Math.cos(a)*u);
        if(j%2===0)volume(m,east,0,14,.15,.68,25,.8,'#dce0d9');
        else volume(m,east,0,14,.18,.33,25,.48,steel);
      }
      volume(m,at,0,5,9,65,20,35,'#bac7c5');
      volume(m,at,0,25,9,59,b.top-25,25,dark);
      for(const k of [-1,1]){
        const f={at:(u,y,z)=>at(k*u,y,9+k*(12.5+z)),w:59};
        wall(m,f,25,b.top-25,'#607e87','#c8d5d5',4,2.6,far);
        for(let j=0;j<5;j++)block(m,f,0,25+j*12,59,.74,.18,.75,white);
        wall(m,{at:(u,y,z)=>at(k*(29.5+z),y,9-k*u),w:25},25,b.top-25,'#587484',steel,4,2.8,far);
        wall(m,{at:(u,y,z)=>at(k*(32.5+z),y,9-k*u),w:35},6,18,'#577583',white,6,3,far);
      }
      volume(m,at,0,b.top-.4,9,61,.7,27,white);
    }
    if(!far)entrance(m,{at:(u,y,d)=>at(32.5+d,y,9-u)},5.5,15,'立法會綜合大樓','LEGISLATIVE COUNCIL COMPLEX',s,l,'#454d50',6.1);
  }

  function planting(m,x,y,z,h){
    const at=frame(x,z);
    volume(m,at,0,y,0,.3,h*.72,.3,'#76604a');
    const ring=(up,r)=>Array.from({length:7},(_,i)=>at(h*r*Math.cos(i*.898),y+h*up,h*r*Math.sin(i*.898)));
    let prev=ring(.4,.11);
    for(const [up,r,c] of [[.64,.39,'#355a35'],[.89,.31,'#52763e'],[1.04,.11,'#799749']]){
      const next=ring(up,r);
      for(let i=0;i<7;i++)m.quad(prev[i],prev[(i+1)%7],next[(i+1)%7],next[i],c);
      prev=next;
    }
    cap(m,prev,'#91a95a');
  }
  function roofGarden(m,b,far,l){
    const tamar=b.id===14026144,y=b.top+.04;
    const local=frame(tamar?-419:-358,tamar?1534:1888,tamar?.278:.32);
    // The east edge turns west over Lung Wo Road. Follow that bend
    // with the whole promenade, including the trees and light panels.
    const at=tamar?(u,h,v)=>local(u-Math.min(9,Math.max(0,(v-20)*.19),Math.max(0,(184-v)*.28)),h,v):local;
    if(m){
      cap(m,b.p.map(([x,z])=>[x,y,z]),tamar?'#80a856':'#6f994f');
      if(tamar){
        for(const v of [3,188])volume(m,at,0,y,v,27,.067,3,'#e2d8bc');
        // Grade the lawn gently between the paths, clear of the amphitheatre.
        for(let i=0;i<12;i++)for(let j=0;j<6;j++){
          const turf=(x,z)=>at((x-3)*3.5,y+.022+1.1*Math.sin(x*Math.PI/6)*Math.sin(z*Math.PI/12),81+z*8);
          m.quad(turf(j,i),turf(j+1,i),turf(j+1,i+1),turf(j,i+1),i%2?'#88ae5e':'#85ac5c');
        }
        for(const sign of [-1,1]){
          let last;
          for(let i=0;i<=32;i++){
            const v=i*6,u=sign*(13+Math.sin(i*.41)*2);
            const row=[at(u-2,y+.055,v),at(u+2,y+.055,v)];
            if(last)m.quad(...last,row[1],row[0],'#e2d8bc');
            last=row;
            if(i%3===0&&!far){
              volume(m,at,u+sign*2.3,y,v,.24,1.22,.24,dark);
              volume(m,at,u+sign*2.3,y+1,v,.31,.24,.31,'#ffdc9b');
            }
          }
        }
        // A shallow reflecting pool beside the green, followed by curved
        // tiers facing a small open-air stage.
        volume(m,at,-1,y,31,14,.12,23,stone);
        volume(m,at,-1,y+.12,31,12.9,.04,22,'#5b9ca4');
        const point=(i,r,up)=>at(Math.cos(i*Math.PI/16)*r,y+up,65+Math.sin(i*Math.PI/16)*r);
        for(let j=0;j<6;j++)for(let i=0;i<16;i++){
          const p=(k,n,t)=>point(i+k,5+j+n,.38*(j+t)+.06);
          m.quad(p(0,0,0),p(1,0,0),p(1,0,1),p(0,0,1),'#9b8160');
          m.quad(p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1),'#dfd0b7');
        }
        volume(m,at,0,y,62,10,.24,6,'#c3a784');
        for(const side of [-1,1])for(const v of [12,24,37,52,64,78,93,107,118]){
          const [x,,z]=at(side*17.8,0,v);
          planting(m,x,y,z,4.2+v%3);
        }
      }else{
        for(const side of [-1,1]){
          volume(m,at,side*13,y,0,2.8,.092,28,stone);
          volume(m,at,0,y,side*13,26,.094,2.8,stone);
          for(let j=-2;j<=2;j++){
            const [x,,z]=at(side*17,0,j*5.2);
            planting(m,x,y,z,4+(j+2)%3);
            if(j%2===0)volume(m,at,side*10.8,y,j*4,1,.52,3.2,'#b39373');
          }
        }
      }
    }
    if(tamar)for(const side of [-1,1])for(let i=0;i<=30;i+=3)
      l?.litPanel(at,side*(15.3+Math.sin(i*.41)*2),y+1.1,i*6,.34,.24,'#ffdfa3');
  }

  // Lippo's projecting clusters fold around the octagons. Window courses
  // turn the corners of each projecting bay rather than stopping at its edge.
  function lippo(m,b,far){
    if(!m)return;
    cap(m,b.p.map(([x,z])=>[x,b.top,z]),steel);
    const h=b.top-b.basePD;
    for(const [i,f] of faces(b.p).entries()){
      wall(m,f,b.basePD,h,'#34566e','#89a5b3',4.05,2.2,far,0);
      if(f.w<7)continue;
      for(let j=0;j<4;j++){
        if((i+j+b.id)%3===0)continue;
        const y=b.basePD+h*(.105+j*.218),high=y+h*.152,w=f.w*.455;
        const ring=(v,r)=>[f.at(-w,v,.19),f.at(-w*.67,v,r),f.at(w*.67,v,r),f.at(w,v,.19)];
        const a=ring(y,.22),edge=ring(y+2.6,2.59),c=ring(high,2.59);
        for(let k=0;k<3;k++){
          m.quad(a[k],a[k+1],edge[k+1],edge[k],'#91b1be');
          m.quad(edge[k],edge[k+1],c[k+1],c[k],k===1?'#254a65':'#507d90',[0,0,k===1?.32:.12,.34]);
        }
        m.quad(...c,steel);
        if(!far){
          for(let row=0;row<6;row++){
            const u=ring(y+2.62+(high-y-2.62)*row/6,2.65),v=u.map(([x,y,z])=>[x,y+.24,z]);
            for(let k=0;k<3;k++)m.quad(u[k],u[k+1],v[k+1],v[k],'#7d9ba9');
          }
          for(let n=-2;n<=2;n++)rect(m,f,n*w*.30,y+2.68,.1,high-y-2.68,2.68,'#617f92');
        }
      }
      block(m,f,0,b.top-1.5,f.w,1.45,.14,.22,steel);
    }
  }

  function greenhouse(m,b,far){
    if(!m)return;
    const at=frame(-808,2084,-.52),y=b.basePD+7;
    for(const f of faces(b.p))rect(m,f,0,b.basePD-1,f.w,8,0,'#95aba1');
    cap(m,b.p.map(([x,z])=>[x,y,z]),'#7eada5');
    for(const side of [-1,1]){
      const p=(u,i)=>at(u,y+12*Math.sin(i*Math.PI/12),side*8.1+8.1*Math.cos(i*Math.PI/12));
      for(let i=0;i<12;i++){
        m.quad(p(-26,i),p(26,i),p(26,i+1),p(-26,i+1),i%2?'#81b4b4':'#96c5c4',[0,0,.85,.03]);
        for(const k of [-26,26])m.tri(p(k,i),p(k,i+1),at(k,y,side*8.1),'#628f90');
        if(!far)for(let u=-26;u<=26;u+=4){
          const r=p(u,i),s=p(u,i+1);r[1]+=.08;s[1]+=.08;
          m.quad(r,s,s.map((x,j)=>x+(j?0:.25)),r.map((x,j)=>x+(j?0:.25)),white);
        }
      }
    }
  }
  function flagstaff(m,b,far,s,l){
    const low=b.basePD,top=b.top-2.5,h=(top-low)/2;
    if(m){
      for(const f of faces(b.p)){
        rect(m,f,0,low-1.2,f.w,top-low+1.2,0,white);
        if(f.w<3)continue;
        const n=Math.round(f.w/3.8),step=f.w/n;
        for(let k=0;k<2;k++){
          const y=low+k*h;
          for(let j=0;j<n;j++){
            const x=(j+.5)*step-f.w/2;
            rect(m,f,x,y+.35,step*.78,h*.72,.09,'#66746b',[0,0,.065,.063]);
            rect(m,f,x,y+.3,.11,h*.74,.14,white);
            if(!far){
              block(m,f,x-step*.45,y,.28,h,.08,1.23,white,stone);
              for(let a=-2;a<=2;a++)rect(m,f,x+a*step*.15,y,.085,1,1.25,white);
            }
          }
          block(m,f,0,y+h-.34,f.w+.22,.38,.1,1.37,white,stone);
          if(!far)rect(m,f,0,y+.98,f.w,.10,1.27,white);
        }
      }
      cap(m,b.p.map(([x,z])=>[x,top,z]),'#77716a');
      const at=frame(-775,1938,.18);
      for(const sign of [-1,1]){
        m.quad(at(-15,top,sign*10),at(15,top,sign*10),at(8,top+2.5,0),at(-8,top+2.5,0),'#625c58');
        m.tri(at(sign*15,top,10),at(sign*15,top,-10),at(sign*8,top+2.5,0),'#78706a');
      }
    }
    if(!far)entrance(m,faces(b.p)[15],low,6,'茶具文物館','FLAGSTAFF HOUSE',s,l,'#3b5b4b',4);
  }

  // Face indices are from the original footprint. The same id may have
  // several split parts under an elevated podium, so check its base too.
  const names={
    14231535:[5,'海富中心','ADMIRALTY CENTRE'],
    14234270:[14,'力寶中心','LIPPO CENTRE'],
    14232069:[9,'中信大廈','CITIC TOWER'],
    14184273:[16,'遠東金融中心','FAR EAST FINANCE CENTRE'],
    14176381:[10,'香港 JW 萬豪酒店','JW MARRIOTT'],
    14180767:[20,'金鐘道政府合署','QUEENSWAY GOVERNMENT OFFICES'],
    14263016:[20,'高等法院','HIGH COURT'],
    14320001:[2,'行政長官辦公室','CHIEF EXECUTIVE’S OFFICE'],
    14144282:[5,'英國文化協會','BRITISH COUNCIL'],
    14058633:[1,'英國總領事館','BRITISH CONSULATE-GENERAL'],
    14236255:[3,'中區消防局','CENTRAL FIRE STATION'],
    14248634:[14,'羅桂祥茶藝館','K.S. LO GALLERY']
  };
  function arcade(m,f,y,s,l){
    // Queensway's long frontage: twin-height vitrines, stone reveals
    // and a bronze canopy over the doors.
    const n=13,w=f.w/n;
    if(m)for(let j=0;j<n;j++){
      const u=(j-6)*w;
      block(m,f,u,y,w-.66,10.8,.15,.19,'#354f56');
      for(let k=-1;k<=1;k++){
        const x=u+k*w*.28;
        rect(m,f,x,y+.44,w*.27,9.9,.39,j%3?'#59717b':'#465966',[.95,.95,.973,.973]);
        rect(m,f,x,y+5.04,w*.28,.19,.42,brass);
      }
      block(m,f,u-w/2+.24,y,.54,13.66,.1,.84,'#e3d5bd',stone);
      block(m,f,u,y+10.7,w,.48,.09,.74,brass);
      if(j%3===0)block(m,f,u,y+11.3,w*.82,2.23,.1,.39,'#aa8d66');
    }
    for(const u of [-w*4,w*3]){
      entrance(m,f,y,12.2,'太古廣場','PACIFIC PLACE',s,l,'#483d35',5.7,u);
      label(s,f,u,y+8.8,.58,18,2.6,'PACIFIC PLACE','','#54473b','#fff0cf');
    }
  }
  function street(m,b,kind,s,l,height,far){
    const id=b.id,base=b.basePD,top=b.top,h=top-base,fs=faces(b.p);
    const park=id===14026144||id===14304970,plaza=id===14267422,united=id===14297375;
    const gold=kind==='admGold',court=kind==='admCourt',hotel=[14264916,14254437,14176163].includes(id);
    const publicOffice=id===14180767||id===14320001,civic=court||publicOffice||id===14144282||id===14058633;
    const shopping=id===14235278,office=kind==='admCommercial'||gold;
    const glass=gold?'#bc8d40':civic?'#5c747b':hotel?'#627784':id===14277674?'#36768b':id===14262826?'#687779':'#476375';
    const trim=gold?'#f3d18a':hotel||shopping?'#c9b696':civic?white:steel;
    const body=park?'#c2c4af':shopping?'#d6c4a6':civic?'#dad9cb':hotel?'#b8a894':plaza?'#635b4f':'#acb3af';
    if(m){
      // Preserve the open light well through Queensway Plaza.
      const loops=[b.p,...(b.holes||[])].map(p=>p.map(([x,z])=>new THREE.Vector2(x,z)));
      const triangles=THREE.ShapeUtils.triangulateShape(loops[0],loops.slice(1)),flat=loops.flat();
      for(const tri of triangles){
        const points=tri.map(i=>[flat[i].x,top,flat[i].y]);
        m.tri(points[2],points[1],points[0],body);
        if(b.base)m.tri(...points.map(([x,,z])=>[x,base,z]),'#898e85');
      }
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,base,f.w,h,0,stone);
      for(const f of fs){
        const w=f.w;
        const foot=u=>{const p=f.at(u,base,0);if(!b.base&&base<8)p[1]=Math.min(base,height(p[0],p[2])-.14);return p;};
        m.quad(foot(-w/2),foot(w/2),f.at(w/2,top,0),f.at(-w/2,top,0),body);
        if(w<2.8||park&&w<8)continue;
        if(park){
          rect(m,f,0,base+1,w,h-2,.06,'#567274');
          if(!far)for(let u=-w/2+1.4;u<w/2;u+=3.2)block(m,f,u,base,.32,h,.08,.32,stone);
          continue;
        }
        if(plaza||united||shopping||id===14231535||id===14234270||id===14232069||id===14184273){
          wall(m,f,base+.4,h-1.2,shopping?'#867965':glass,trim,4,2.6,far);
          if(!far){
            block(m,f,0,top-.89,w,.72,.12,.5,plaza?'#645640':trim);
            if(h>8)block(m,f,0,base+4.5,w,.64,.17,.6,dark);
          }
        }else if(office||court||civic){
          const y=base+(court?11:publicOffice?6:1),span=top-y;
          wall(m,f,y,span,glass,trim,gold?3.7:hotel?3.25:4,civic?3:2.55,far);
          if(civic||hotel){
            const floors=Math.max(1,Math.round(span/(hotel?3.25:4)));
            for(let j=0;j<floors;j+=far?3:1)
              rect(m,f,0,y+j*span/floors,w,court?2.44:hotel?1.08:1.36,.18,trim);
          }
          if(!far&&w>8){
            if(civic||id===14262826||id===14277674)for(let u=-w/2+.64;u<w/2;u+=civic?6:9)
              block(m,f,u,y,court?1.17:.54,span,.19,.58,trim,stone);
            block(m,f,0,top-.8,w,.84,.13,.36,trim);
            if(court){
              rect(m,f,0,base,w,10.2,.06,dark);
              for(let u=-w/2+.8;u<w/2;u+=5.9)block(m,f,u,base,1.42,10.8,.08,1.1,stone,white);
            }
          }
        }else{
          for(let y=base+1;y<top-1;y+=4.55)
            rect(m,f,0,y,w,Math.min(2.45,top-y),.08,glass,[0,0,w/44,.06]);
        }
      }
    }
    if(park)roofGarden(m,b,far,l);
    if(far)return;
    const door=names[id];
    if(door){
      const [i,cn,en]=door,f=fs[i];
      if(f&&f.w>6){
        const [x,,z]=f.at(0,0,.45);
        const y=court?base:Math.max(base,height(x,z));
        entrance(m,f,y,Math.min(f.w*.73,14),cn,en,s,l,gold||id===14184273?'#694d2b':dark);
        if(court)entrance(m,fs[0],24,13,cn,en,s,l,'#3d494a');
      }
    }
    if(shopping)arcade(m,fs[43],6.26,s,l);
    if(plaza&&base>=11){
      for(const i of [6,7,13]){
        const f=fs[i];
        if(f)label(s,f,0,base+2.9,.29,Math.min(13,f.w*.85),2.06,'金鐘廊','QUEENSWAY PLAZA','#554438','#f9dc98');
      }
    }
    if(united&&base>=11)label(s,fs[6],0,base+3,.29,14,2.45,'統一中心','UNITED CENTRE',dark,white);
    if(id===14234270)label(s,fs[12],0,base+6,.28,13,2.4,'力寶中心','LIPPO CENTRE',dark,white);
    if(id===14231535)label(s,fs[13],0,base+6.4,.31,12,1.9,'海富中心','ADMIRALTY CENTRE',dark,white);
    if(id===14026144)label(s,fs[10],0,12.1,.66,12,2.1,'添馬公園','TAMAR PARK','#386151',white);
    if(id===14304970)label(s,fs[1],0,10.1,.64,9,1.6,'夏慤花園','HARCOURT GARDEN','#386151',white);
  }
  function draw(b,kind,group,signs,lights,height,far){
    const m=group&&shell(b.n||'金鐘・添馬',group,'rooms'),l=far?null:lights;
    if(kind==='admTamar')gate(m,b,far,signs,l);
    else if(kind==='admCouncil')legco(m,b,far,signs,l);
    else if(kind==='admGlasshouse')greenhouse(m,b,far);
    else if(kind==='admLippo')lippo(m,b,far);
    else if(b.id===14178624)flagstaff(m,b,far,signs,l);
    else street(m,b,kind,signs,l,height,far);
    m?.finish();
  }
  return {owns,handles,draw};
})();
