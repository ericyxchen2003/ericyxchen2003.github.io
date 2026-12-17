// Retain the survey volumes and holes. Geometry, window atlas and lamps are
// batched by stream cell so hillside views need no per-flat objects or lights.
window.HKNgauChiWanModels=(()=>{
  const sites=HKNgauChiWanSites;
  const groups={...sites.groups,
    station:[...sites.groups.station,13174828,13259577,13275065],
    fire:[13137152],sports:[13233525],hall:[13137140,13258667],
    schools:[13179380,13140924,13138379,13135893,13272073,13172741,13241423,
      13135647,13228776,13337740,13337741,13005369,13005358,13232172,13241024,13079011],
    art:[13211165,13211213],shops:[3135648,13235388,13256599,13095496,13067133,13166458,13273648],
    garage:[13139779],infinity:[13228968],eight:[13269338],
    base:[13227711,13266153,13024133,13241854,13230951,13264467,13272458,13228327,13264466],
    private:[11246662,11265981,11268057,11249413,13006421,13249725,13246789,13091973,13234185,13240819],
    fai:[13228870,13229274],aria:[13027156,13231289,13231298,13231299,13231300],
    quarters:[13002106,13003583,13272714],dawn:[13028079,13056560,13128075,13259286],
    village:[13137572,13136932,13137141,13278646,13139305,13174076,13174080,13141148,13174568,
      13174291,13135874,13174082,13139763,13136929,13174331,13138842,13136931,13139758,13136718,13139318]
  };
  const kinds=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const homes={hung:['#eadcbd','#d3bc94'],wan:['#e1decf','#588b85'],shek:['#e4deca','#7896a2'],
    private:['#d8ccbc','#816958'],eight:['#a5c2c1','#256b76'],fai:['#e5ddca','#b97851'],
    aria:['#b0c6cb','#4c6575'],quarters:['#e4e1d6','#6b8989'],dawn:['#d2d9cf','#678c89']};
  const stone={黃:'#d5ba65',金:'#bd9a63',紅:'#af7266',翠:'#83a68a',藍:'#7699b3',玉:'#9eb5a5'};
  const rainbow=['#c09db4','#99b6d0','#8fbebb','#acc696','#e4d287','#ebaf7b','#d68b80'];
  const fronts={13137140:'office',13227711:'garden',13024133:'garden2',13179380:'school',
    13140924:'primary',3135648:'market2',13172741:'ping-school',13211165:'art',13241423:'wan-primary',
    13258667:'community',13240819:'peak',13235388:'wan-mall',13273648:'wan-market',13166458:'third',
    13264467:'fai',13135647:'caritas',13228776:'good',13005369:'joseph',13232172:'sing',
    13272458:'aria',13228327:'quarters',13264466:'dawn',13241024:'red-cross',13228968:'mall'};
  const signsAt={};
  for(const [id,key] of Object.entries(fronts)){
    const [,cn,en,x,z]=HKNgauChiWanGuide.places.find(p=>p[0]==='ncw-'+key);
    signsAt[id]=[(x-114.17)*103055,(22.296-z)*110741,cn,en];
  }
  // Independent park terraces, in metres, oriented to the mapped playing lines.
  const grounds=[
    [3914,-4355,'gate'],[4583,-4482,'park'],[4469,-3995,'play'],
    [4671.19,-4404.97,'lawn',-.528,-.849,96,47,'#749451'],
    [4661.63,-4454.11,'net',.204,.979,28,15,'#588b88'],
    [4446.46,-4434.34,'net',-.391,-.92,25.8,11.5,'#61958d'],
    [4292.08,-4069.08,'pitch',.809,.588,61.7,38.4,'#b57357'],
    [4272.88,-4112.87,'net',.806,.591,26,14,'#488389'],
    ...[[4395.07,-3974.27],[4385.5,-3961.84],[4406.41,-3990.8],[4414.57,-4002.01]].map(([x,z])=>[x,z,'tennis',-.58,.814,24,11,'#417880'])
  ];
  function clearTree(x,z){
    if(x<4230||x>4740||z< -4495||z> -3920)return false;
    for(const [cx,cz,,nx,nz,w,d] of grounds){
      if(!w)continue;
      const dx=x-cx,dz=z-cz;
      if(Math.abs(dx*nz-dz*nx)<w/2+2.2&&Math.abs(dx*nx+dz*nz)<d/2+2.2)return true;
    }
    return false;
  }
  function allot(stream){for(const row of grounds)(stream.bucket(row[0],row[1]).ncwSites??=[]).push(row);}
  const cream='#efe1c8',jade='#1c6263',grey='#556366',ink='#253b41',pane='#466774',
    yellow='#ffda8d',red='#9b4438',mint='#81b8ae';
  function roofCourts(mesh,y,far){
    for(const [a,b,,d] of sites.courts){
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),w=Math.hypot(d[0]-a[0],d[1]-a[1]);
      const at=(x,z,h=0)=>[a[0]+(b[0]-a[0])*x/len+(d[0]-a[0])*z/w,y+h,a[1]+(b[1]-a[1])*x/len+(d[1]-a[1])*z/w];
      const rect=(x,z,l,v,h,c)=>mesh.quad(at(x,z,h),at(x+l,z,h),at(x+l,z+v,h),at(x,z+v,h),c);
      rect(0,0,len,w,.05,'#63a9a2');
      for(const x of [0,len-4.3])rect(x,(w-4.8)/2,4.3,4.8,.07,'#edb47d');
      const line='#f5edda';
      for(const x of [.18,len/2,len-.29])rect(x,.18,.11,w-.36,.09,line);
      for(const z of [.18,w-.29])rect(.18,z,len-.36,.11,.09,line);
      if(far)continue;
      for(let n=0;n<24;n++){
        const t=n*Math.PI/12,s=(n+1)*Math.PI/12;
        const arc=(angle,r)=>at(len/2+Math.cos(angle)*r,w/2+Math.sin(angle)*r,.10);
        mesh.quad(arc(t,1.63),arc(s,1.63),arc(s,1.73),arc(t,1.73),line);
      }
      for(const x of [1,len-1]){
        const dir=x===1?1:-1;
        const board=(z,h,offset=0)=>at(x+dir*offset,z+w/2,h);
        // Free-throw line, restricted area and the three-point arc.
        const arc=(t,r,o=1.15)=>at(x+dir*(o+Math.cos(t)*r),w/2+Math.sin(t)*r,.112);
        for(let i=-12;i<12;i++){
          const a=i*Math.PI/24,b=(i+1)*Math.PI/24;
          mesh.quad(arc(a,6.16),arc(b,6.16),arc(b,6.26),arc(a,6.26),line);
          mesh.quad(arc(a,1.67,3.3),arc(b,1.67,3.3),arc(b,1.77,3.3),arc(a,1.77,3.3),line);
        }
        for(const side of [-1,1]){
          rect(x===1?.18:len-4.3,w/2+side*2.4,4.12,.1,.11,line);
          rect(x===1?.18:len-2.2,w/2+side*6.2,2.02,.1,.11,line);
        }
        rect(x+dir*3.3,w/2-2.4,.105,4.8,.11,line);
        mesh.quad(board(-.075,0),board(.075,0),board(.075,3.4),board(-.075,3.4),'#677d7c');
        mesh.quad(board(-.87,2.95),board(.87,2.95),board(.87,4),board(-.87,4),'#f1ede1');
        for(const [a,b,col] of [[.43,.35,'#a34935'],[.36,.28,'#f6eddb']])
          mesh.quad(board(-a,3.09,(.43-a)*.16+.018),board(a,3.09,(.43-a)*.16+.018),board(a,3.09+b*1.6,(.43-a)*.16+.018),board(-a,3.09+b*1.6,(.43-a)*.16+.018),col);
        for(let i=0;i<12;i++){
          const rim=(j,r)=>at(x+dir*.38+r*Math.cos(j*Math.PI/6),w/2+r*Math.sin(j*Math.PI/6),3.05);
          mesh.quad(rim(i,.20),rim(i+1,.20),rim(i+1,.26),rim(i,.26),'#bf6547');
        }
      }
    }
  }

  function batch(group,signs,height,far=false){
    const {faces,shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,ledge,roof,label}=HKTsimModels.geometry;
    const {plane,glass,block}=HKJordanModels.geometry;
    let m,l,windows;
    const init=()=>m??=shell('牛池灣 • 街廓',group,'rooms');
    const lit=()=>l??=shell('牛池灣 • 廊燈',group);
    function glow(f,u,y,w,h,d,c=yellow){if(!far)rect(lit(),f,u,y,w,h,d,c);}
    function box(f,u,y,w,h,d,t,c,edge=c){
      if(h<=0||w<=0)return;
      block(m,f,u,y,w,h,d,t,c,edge);
      rect(m,f,u,y,w,h,d,c);
    }
    function sign(f,u,y,d,w,h,cn,en='',bg=jade,fg=cream){
      if(!far&&signs&&cn&&w>=1)label(signs,f,u,y,d,w,h,cn,en,bg,fg);
    }
    function entrance(f,u,y,w,cn,en,accent=jade){
      rect(m,f,u,y,w,3.65,.105,ink);
      for(let i=-2;i<=2;i++){
        rect(m,f,u+i*w/5,y+.18,w/5-.11,2.96,.145,pane);
        rect(m,f,u+i*w/5,y+1.15,w/5-.08,.065,.17,cream);
      }
      box(f,u,y+3.39,w+.38,.35,0,1.26,accent,cream);
      glow(f,u,y+3.42,w,.09,1.29);
      sign(f,u,y+4.57,.21,w,1.51,cn,en,accent);
    }
    function grade(f){const [x,,z]=f.at(0,0,.12);return height(x,z);}
    function frontage(fs,goal){
      let best,score=-Infinity;
      if(!goal)return null;
      for(const f of fs){
        const [x,,z]=f.at(0,0,0),[u,,v]=f.at(0,0,1),dx=goal[0]-x,dz=goal[1]-z,r=Math.hypot(dx,dz);
        const s=26*((u-x)*dx+(v-z)*dz)/(r||1)-r+Math.min(f.w,18)-(f.w<4?40:0);
        if(s>score){score=s;best=f;}
      }
      return best;
    }
    // Estate plans include short returns and light wells. Keep the true
    // outlines and use the shared room atlas instead of individual windows.
    function residence(b,fs,wall,accent){
      const h=b.top-b.basePD,base=b.basePD+(b.base?0:3.75);
      const rows=Math.max(1,Math.round((b.top-base-1)/2.94));
      windows??=shell('牛池灣 • 屋邨窗組',group,'rooms');
      for(const [i,f] of fs.entries()){
        const w=f.w;
        if(w<.8)continue;
        if(w<1.55){
          rect(m,f,0,base,w,b.top-base,.036,accent);
          continue;
        }
        const cols=Math.max(1,Math.round(w/2.42));
        rect(windows,f,0,base,w,b.top-base-1.2,.035,wall,glass(cols,rows,i+b.id));
        if(w>4.1)rect(m,f,0,b.top-1.37,w,.77,.07,accent);
        if(w>5.6){
          for(const a of [-1,1])rect(m,f,a*(w/2-.34),base,.62,b.top-base,.092,accent);
          if(!far&&h>9){
            for(let j=5;j<rows;j+=6){
              const y=base+(b.top-base-1.2)*j/rows;
              rect(m,f,0,y,w,.25,.12,cream);ledge(m,f,0,y+.25,w,.28,cream);
            }
            if(!b.base){
              rect(m,f,0,b.basePD,w-.52,3.43,.09,ink);
              for(let j=-1;j<=1;j++)box(f,j*w*.38,b.basePD-.2,.46,3.96,.09,.39,cream);
              glow(f,0,base-.59,w*.59,.1,.17);
            }
          }
        }
      }
    }
    const shopNames=['茶餐廳','文具','餅店','花店','鮮果','電器','藥房','百貨','冰室','眼鏡'];
    function street(f,b,y,top,k,accent,main){
      const w=f.w,cn=signsAt[b.id];
      if(w<1.05)return;
      const base=b.base?y:Math.min(top-2,grade(f)-.23),h=top-base;
      const retail=k==='shops',school=k==='schools',parking=k==='garage';
      const low=main||retail?5.55:1,rows=Math.max(1,Math.floor((h-low)/3.3));
      if(h>low+1.6){
        const band=(h-low-.57)/rows;
        if(parking){
          for(let i=0;i<rows;i++){
            const a=base+low+i*band;
            rect(m,f,0,a+.24,w,band*.7,.052,ink);
            if(!far)for(let j=1;j<=3;j++)rect(m,f,0,a+.08+band*j*.18,w,.14,.089,mint);
          }
        }else{
          const cols=Math.max(1,Math.round(w/(retail?2.26:2.75)));
          for(let j=0;j<rows;j++){
            const sill=base+low+j*band+.34,rise=band*.62;
            rect(m,f,0,sill,w,rise,.058,school?'#455f65':'#39535e',glass(cols,1,j+b.id));
            if(!far&&w>2){
              for(let c=0;c<cols;c++){
                const a=((c+.5)/cols-.5)*w;
                rect(m,f,a,sill+.12,w/cols-.17,rise*.66,.076,retail?'#74949e':'#708787');
                rect(m,f,a,sill,w/cols-.12,.09,.098,cream);
              }
              if(retail)glow(f,0,sill-.19,w,.068,.185);
            }
          }
          if(!far)for(let j=1;j<rows;j++){
            const a=base+low+j*band;
            rect(m,f,0,a-.25,w,.36,.128,cream);
            if(school||retail)ledge(m,f,0,a,w,.45,cream);
          }
        }
        if(!far&&w>7)for(let j=1;j<w/5;j++)box(f,j*5-w/2,base+low,.27,h-low,.055,.21,accent);
      }
      rect(m,f,0,top-.62,w,.61,.18,accent);
      if(far||w<3.4||h<4)return;
      if(main&&cn){
        if(w>13){
          const n=Math.floor(w/5.6);
          for(let i=0;i<n;i++){
            const u=(i+.5)*w/n-w/2;
            if(Math.abs(u)<(cn[2].length>=7?6.6:4.9)+w/n/2)continue;
            rect(m,f,u,base+.93,w/n-.85,2.26,.08,pane,glass(2,1,i));
            rect(m,f,u,base+1.91,w/n-.75,.12,.15,cream);
            box(f,u,base+3.18,w/n-.59,.24,.14,.59,accent);
          }
        }
        entrance(f,0,base,Math.min(w-.54,cn[2].length>=7?13:9.4),cn[2],cn[3],accent);
      }else if(retail&&!b.base){
        const count=Math.max(1,Math.floor(w/5.4)),step=w/count;
        for(let j=0;j<count;j++){
          const u=step*(j+.5)-w*.5,seed=(b.id+j)%10;
          const color=[jade,red,'#825479','#714d37','#394d76'][seed%5];
          rect(m,f,u,base,step-.19,3.35,.084,ink);
          rect(m,f,u,base+.22,step-.49,2.76,.111,pane);
          box(f,u,base+2.94,step-.22,.24,.01,.79,color);
          sign(f,u,base+3.83,.18,step-.21,1.25,shopNames[seed],'',color);
          glow(f,u,base+2.88,step-.68,.07,.72);
        }
      }
    }
    function municipal(f,i,b,k){
      const w=f.w,upper=k==='civic',top=b.top,y=upper?b.basePD:Math.min(grade(f)-.18,top-6);
      const h=top-y,brick=upper?'#b67459':'#c68e75';
      rect(m,f,0,y,w,h,.02,brick);
      if(w<1)return;
      const n=upper?2:3,step=(h-(upper?2:6))/n;
      for(let j=0;j<n;j++){
        const level=y+(upper?1:5.4)+j*step;
        rect(m,f,0,level+.47,w,step*.54,.071,ink);
        if(!far){
          const count=Math.max(1,Math.round(w/1.65));
          for(let t=0;t<count;t++)rect(m,f,((t+.5)/count-.5)*w,level+.54,w/count-.12,step*.48,.095,pane);
          box(f,0,level+.08,w,.37,.05,.51,cream,'#d0a283');
          if(j===0)glow(f,0,level+.43,w,.08,.52);
        }
      }
      box(f,0,top-.83,w,.8,.05,.4,upper?'#975942':cream);
      if(!far&&w>=5){
        for(const side of [-1,1])box(f,side*(w/2-.46),y,.79,h,.04,.5,brick);
        if(upper&&i===10){
          box(f,0,y+4.37,23,2.97,.18,.52,'#813e35');
          sign(f,0,y+5.85,.74,22.4,2.66,'牛池灣文娛中心','NGAU CHI WAN CIVIC CENTRE',red);
        }
        if(!upper){
          const entry={5:['牛池灣街市','NGAU CHI WAN MARKET'],9:['牛池灣公共圖書館','NGAU CHI WAN PUBLIC LIBRARY'],
            11:['牛池灣市政大廈','MUNICIPAL SERVICES BUILDING'],12:['牛池灣體育館','NGAU CHI WAN SPORTS CENTRE']};
          rect(m,f,0,y,w-.87,3.67,.11,ink);
          for(let u=2;u<w-1;u+=3.05)rect(m,f,u-w/2,y+.1,2.78,3.3,.14,pane);
          if(entry[i]){
            box(f,0,y+3.52,w-.65,.3,0,1.6,cream,brick);
            glow(f,0,y+3.45,w-.7,.09,1.48);
            sign(f,0,y+4.57,.19,Math.min(15,w-1.7),1.45,...entry[i],i===11?red:jade);
          }
        }
      }
    }
    function engineHouse(f,i,b){
      const w=f.w,y=grade(f)-.23,top=b.top;
      rect(m,f,0,y,w,top-y,.03,'#ebe4d0');
      for(let j=0;j<6;j++){
        const a=y+7.1+3.81*j;
        if(a+2>top)break;
        rect(m,f,0,a,w,2.14,.09,pane,glass(Math.max(1,Math.round(w/2.35)),1,j));
        if(!far)box(f,0,a-.3,w,.32,.03,.36,cream);
      }
      for(const s of [-1,1])rect(m,f,s*(w/2-.39),y+.1,.77,top-y-.1,.16,'#af4436');
      rect(m,f,0,top-1.09,w,1.08,.19,red);
      if(i!==1)return;
      const bay=(w-1.3)/3;
      for(const pos of [-1,0,1]){
        const u=pos*bay;
        rect(m,f,u,y,bay-.26,4.82,.18,ink);
        rect(m,f,u,y+.12,bay-.53,4.53,.21,'#c63529');
        if(far)continue;
        for(let j=0;j<8;j++)rect(m,f,u,y+.48+j*.51,bay-.56,.05,.23,'#8b241e');
        for(const s of [-1,0,1])rect(m,f,u+s*1.14,y+2.14,1,.63,.25,ink);
        glow(f,u,y+4.64,bay-.45,.1,.36);
      }
      box(f,0,y+4.94,w,.35,.04,.89,cream,red);
      sign(f,0,y+6.11,.26,w-.92,1.54,'牛池灣消防局','NGAU CHI WAN FIRE STATION','#a62422');
    }
    function veranda(f,b){
      const w=f.w,y=b.basePD,top=b.top;
      if(w<2.4)return;
      const bays=Math.max(1,Math.round(w/3.85)),pitch=w/bays,r=pitch*.39;
      for(const level of [y+.08,y+5.21]){
        const a=level+2.45;
        for(let j=0;j<bays;j++){
          const u=(j+.5-bays/2)*pitch;
          rect(m,f,u,level,2*r,2.46,.07,'#374c48');
          const arc=(t,s)=>f.at(u+s*Math.cos(t*Math.PI/8),a+s*Math.sin(t*Math.PI/8),.094);
          for(let n=0;n<8;n++){
            m.tri(f.at(u,a,.094),arc(n,r),arc(n+1,r),'#374c48');
            if(!far)m.quad(arc(n,r),arc(n+1,r),arc(n+1,r+.19),arc(n,r+.19),'#f9edda');
          }
          if(far)continue;
          rect(m,f,u,level+.28,pitch*.45,2.05,.108,pane);
          for(const s of [-1,1])box(f,u+s*(r+.11),level,.21,2.53,.11,.14,'#fff2d9');
          glow(f,u,level+2.54,1.03,.13,.14);
          if(level>y+1){
            for(let a=-4;a<=4;a++)rect(m,f,u+.23*r*a,level,.088,.85,.27,cream);
            box(f,u,level+.83,pitch,.15,.18,.19,cream);
          }
        }
        box(f,0,level-.08,w,.27,0,.44,cream);
      }
      m.quad(f.at(-w/2,top-1,.58),f.at(w/2,top-1,.58),f.at(w/2,top+.58,-1.7),f.at(-w/2,top+.58,-1.7),'#a75539');
      rect(m,f,0,top-1.24,w,.25,.58,'#874532');
    }
    function portal(f,b){
      const w=f.w,top=b.top,y=Math.min(top-3.1,grade(f)-.23);
      rect(m,f,0,y,w,top-y,.06,ink);
      for(let j=1;j<w/1.6;j++)rect(m,f,j*1.6-w/2,y,.11,top-y,.13,mint);
      box(f,0,top-.94,w,.98,.03,.24,'#427677');
      if(w<3.6||far)return;
      sign(f,0,top-.47,.32,Math.min(w-.41,5.8),.88,'彩虹站','CHOI HUNG STATION','#235454');
      glow(f,0,top-1.06,w-.35,.11,.23);
      for(const side of [-1,1])box(f,side*(w/2-.18),y,.35,top-y,0,.27,grey);
      if(w>7){
        const p=(u,v)=>f.at(-w/2+1.27+u,top-.12+v,.38);
        for(let i=0;i<20;i++)m.tri(p(0,0),p(.78*Math.cos(i*.31416),.78*Math.sin(i*.31416)),p(.78*Math.cos((i+1)*.31416),.78*Math.sin((i+1)*.31416)),'#ba2431');
        rect(m,f,-w/2+1.27,top-.69,.12,1.13,.41,cream);
        for(const v of [-.34,.48])rect(m,f,-w/2+1.27,top+v,.79,.12,.41,cream);
      }
    }
    function estateBands(b,fs,k,accent){
      const bottom=b.basePD+(b.base?0:3.75),h=b.top-bottom-1.2;
      const n=Math.max(1,Math.round(h/2.94)),pitch=h/n;
      if(h<=1)return;
      for(const f of fs){
        if(f.w<3)continue;
        if(k==='hung'){
          const count=Math.max(1,Math.round(f.w/2.42));
          for(let j=0;j<n;j++){
            const color=rainbow[Math.min(6,Math.floor(j*7/n))],y=bottom+j*pitch;
            rect(m,f,0,y,f.w,pitch*.41,.154,color);
            if(!far&&f.w>8){
              rect(m,f,0,y+pitch*.41,f.w,.1,.167,cream);
              if(f.w>20)for(let c=1;c<count;c+=4){
                const u=f.w*(c/count-.5);
                rect(m,f,u,y+pitch*.14,.83,.51,.193,'#dedbd1');
                rect(m,f,u,y+pitch*.16,.5,.38,.208,'#939189');
              }
            }
          }
          if(!far)for(let j=1;j<count;j+=3)rect(m,f,(j/count-.5)*f.w,bottom,.21,h,.18,'#e5dcca');
        }else if(f.w>6){
          const glassTower=k==='eight'||k==='aria';
          for(const s of [-1,1]){
            const u=s*f.w*(glassTower?.31:.39);
            rect(m,f,u,bottom,glassTower?.49:1.05,h,.15,accent);
            if(!far)ledge(m,f,u,b.top-.6,1.8,.41,cream);
          }
          if(glassTower)for(let j=0;j<n;j+=far?4:1)
            rect(m,f,0,bottom+j*pitch,f.w,pitch*.24,.17,'#6e99a2');
        }
      }
    }
    function stall(f,b,y){
      const w=f.w,color=[red,jade,'#9c693b','#315878'][b.id%4];
      if(w<3||far)return;
      rect(m,f,0,y+.1,w-.32,2.5,.18,ink);
      const n=Math.ceil(w/.71);
      for(let j=0;j<n;j++){
        const a=w*(j/n-.5),u=a+w/n,c=j%2?color:cream;
        m.quad(f.at(a,y+3.25,.19),f.at(u,y+3.25,.19),f.at(u,y+2.66,1.21),f.at(a,y+2.66,1.21),c);
        rect(m,f,(a+u)/2,y+2.44,w/n,.22,1.21,c);
      }
      box(f,0,y+.06,w-.65,.78,.17,.61,'#97714e');
      for(let j=0;j<6;j++)box(f,w*((j+.5)/7-.43),y+.84,w/8,.17,.27,.46,['#92af55','#eca73d','#b75039'][j%3]);
      glow(f,0,y+2.48,w-.48,.09,.74);
      sign(f,0,y+3.87,.24,Math.min(w-.61,5.4),1.06,shopNames[b.id%10],'',color);
    }
    // Two smaller marked surfaces north of the basketball courts share
    // the parking roof. Their axes differ slightly from the main slab.
    function terrace(top){
      for(const [x,z] of [[3824.58,-4280.87],[3838.66,-4289.87]]){
        const f=plane(x,z,.562,.827,14.44),y=top+.057;
        ledge(m,f,0,y,14.44,3.33,'#779c87',-3.33);
        for(const s of [-1,1]){
          ledge(m,f,0,y+.022,14.31,s*3.14,cream,s*3.04);
          for(const v of [7,6.18,2.1])ledge(m,f,s*v,y+.024,.092,3.1,cream,-3.1);
        }
        ledge(m,f,0,y+.03,.11,3.1,cream,-3.1);
      }
      const f=plane(3838.05,-4274.27,-.833,.553,85);
      for(const s of [-1,1]){
        for(const u of [-34,-8,18,35]){
          box(f,u,top,.13,5.9,s*21,.15,grey);
          box(f,u,top+5.86,1.18,.4,s*21-.22,.48,grey);
          glow(f,u,top+5.9,1.06,.31,s*21-s*.245);
        }
        if(!far)for(const u of [-32,-19,0,21,32]){
          box(f,u,top,3.35,.34,s*19.6,.58,'#b6a88a');
          box(f,u,top+.34,3.47,.13,s*19.56,.67,'#764836');
        }
      }
      // Shelter and access core at the north end of the roof.
      box(f,-36,top,6.5,2.98,-6,12,'#e4d7b4');
      box(f,-36,top+2.98,7.34,.28,-6.37,12.74,'#729490');
      for(const v of [-4,-2,0,2,4])box(f,-32.73,top+.74,.12,1.56,v-.73,1.46,ink);
      for(const v of [-15,-10,10,15]){
        box(f,-26,top,.16,2.82,v-.08,.16,grey);
        box(f,-31,top,.16,2.82,v-.08,.16,grey);
        box(f,-28.5,top+2.82,6.42,.18,v-2.61,5.22,'#86a89a');
      }
    }
    function courtGarden(){
      // A small paved village square between the rows of low-rise shops.
      const f=plane(3937.4,-4378,.77,.638,24),y=10.58;
      box(f,0,y-1.86,23,1.86,-6,12,'#ac9d83');
      ledge(m,f,0,y+.02,20.5,5.1,'#cbb699',-5.1);
      for(const s of [-1,1]){
        for(let a=0;a<4;a++)box(f,0,y-.16*(a+1),18,.16,s*(6+.38*a)-.19,.38,'#b9ae99');
        for(const u of [-10,10]){
          box(f,u,y,.105,3.13,s*5,.105,grey);
          box(f,u,y+3.1,.47,.42,s*5-.18,.46,cream);
          glow(f,u,y+3.14,.39,.34,s*5+.31);
        }
      }
      for(let j=-5;j<=5;j++)ledge(m,f,j*1.81,y+.047,.11,5.12,'#97705a',-5.12);
      for(const u of [-7,-3,1,5,9]){
        box(f,u,y,2.42,.34,-5.56,.57,grey);
        box(f,u,y+.34,2.55,.14,-5.6,.63,'#864433');
      }
      // Approximate shrine precinct. Keep it inside the pedestrian block.
      const g=plane(3943.21,-4385.2,-.636,.772,6.8);
      box(g,0,y,6.73,3.32,-1.9,3.8,'#d9c8a6');
      for(const s of [-1,1]){
        box(g,2.84*s,y,.53,.43,1.75,.81,grey);
        box(g,2.84*s,y+.43,.34,2.96,2.06,.36,'#aa3930');
        box(g,2.84*s,y+3.1,.73,.21,1.92,.66,'#c28e45');
        box(g,2.5*s,y,.31,3.43,1.95,.39,red);
        box(g,1.79*s,y+.93,.77,1.24,1.94,.12,'#755448');
        for(let j=-8;j<8;j++){
          const at=(i,a)=>g.at(i*.49,y+3.25+.96*a+.31*Math.pow(i/8,4),s*2.73*(1-a));
          m.quad(at(j,0),at(j+1,0),at(j+1,1),at(j,1),j%2?'#485c58':'#647671');
        }
        box(g,1.12*s,y+2,.39,.62,2.19,.38,'#d13929');
        glow(g,1.12*s,y+2.26,.4,.11,2.59);
      }
      box(g,0,y+4.18,7.74,.24,-.145,.29,'#678a79');
      box(g,0,y+3.28,7.85,.17,2.5,.25,'#4e755d');
      box(g,0,y,1.69,2.5,1.92,.21,'#612d28');
      for(const s of [-1,1]){
        rect(m,g,s*.44,y+.07,.75,2.34,2.14,'#933e32');
        for(let j=0;j<4;j++)rect(m,g,s*(.22+j*.14),y+1.23,.069,.88,2.17,'#542e28');
        for(let j=0;j<3;j++)rect(m,g,s*.44,y+.18+j*.51,.72,.045,2.19,'#deaf6c');
      }
      sign(g,0,y+2.92,2.22,2.41,.63,'大王宮','','#8d3325','#ffdc8a');
      box(g,0,y+.03,1.64,.81,2.5,.63,'#785342');
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const k=kinds.get(b.id),fs=faces(b.p),home=homes[k],top=b.top,base=b.basePD;
      const main=frontage(fs,signsAt[b.id]);
      const wall=home?.[0]??(k==='village'?['#cec4a7','#b1c1b0','#d6b298'][b.id%3]:k==='home'?'#f0daba':'#dbd7c9');
      const accent=k==='shek'?stone[b.n[0]]||home[1]:home?.[1]??(k==='schools'?[red,jade,'#4f6982'][b.id%3]:k==='shops'||k==='hall'?red:jade);
      roof(m,b,top,k==='court'?'#c98765':k==='home'?'#b86343':k==='base'?'#94a88e':'#bec3bb');
      if(b.base)roof(m,b,base,'#a49f95');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,base,f.w,top-base,0,wall);
      for(const [i,f] of fs.entries()){
        const w=f.w;
        const lower=u=>{
          const p=f.at(u,base,0);
          if(!b.base)p[1]=Math.min(base,height(p[0],p[2])-.57);
          return p;
        };
        m.quad(lower(-w/2),lower(w/2),f.at(w/2,top,0),f.at(-w/2,top,0),wall);
        if(home)continue;
        if(k==='civic'||k==='market')municipal(f,i,b,k);
        else if(k==='sports')continue; // surveyed interior of the municipal hall
        else if(k==='home')veranda(f,b);
        else if(k==='station')portal(f,b);
        else if(k==='fire')engineHouse(f,i,b);
        else if(k==='infinity'){
          // Taxi access cuts the podium into separate volumes at both levels.
          // Keep openings clear, with the cladding above the upper bus deck.
          const y=Math.max(base,21);
          if(w>1){
            rect(m,f,0,base,w,y-base,.06,ink);
            for(let j=0;j<2;j++){
              const sill=base+1.1+j*5.61;
              rect(m,f,0,sill,w,4.62,.092,pane,glass(Math.max(1,Math.round(w/2)),1,j));
              rect(m,f,0,sill+4.61,w,.62,.116,cream);
              if(!far)glow(f,0,sill+4.56,w,.065,.15);
            }
            if(!far){
              const n=Math.ceil(w/3);
              for(let a=0;a<n;a++)rect(m,f,(a/n-.5)*w,base,.17,y-base,.16,grey);
              if(w>7.8)sign(f,0,base+5.41,.2,7.4,1.61,'匯八坊','INFINITY 8','#734958');
            }
          }
          if(top>y&&w>1){
            rect(m,f,0,y,w,top-y,.07,'#587985',glass(Math.max(1,Math.round(w/3)),9,b.id));
            for(let j=0;j<9;j++){
              rect(m,f,0,y+j*4.7,w,.56,.13,j%3===0?cream:mint);
              if(!far&&j<2)glow(f,0,y+j*4.7,w,.12,.16);
            }
            if(w>11)sign(f,0,y+3.1,.22,10,2.4,'匯八坊','INFINITY 8','#754a56');
          }
        }else{
          street(f,b,base,top,k==='court'?'garage':k,accent,f===main);
          if(k==='shops'&&w>13&&top-grade(f)>8){
            const name=b.id===13166458?'彩雲商場三期':b.id===13067133?'彩雲商場二期':b.n;
            sign(f,0,top-2,.47,Math.min(11,w-.92),1.93,name,b.en||'',jade);
          }
          if(k==='village'&&top-base>5.4)stall(f,b,grade(f));
          if(k==='court'){
            if(i===3)sign(f,0,top-1.55,.28,13.8,1.44,'彩虹邨停車場','CHOI HUNG ESTATE',jade);
            box(f,0,top,w,.51,0,.19,cream);
            if(!far){
              for(let j=0;j<w;j+=3)box(f,j-w/2,top+.5,.09,1.43,.02,.09,jade);
              box(f,0,top+1.86,w,.09,.01,.12,jade);
            }
          }
        }
      }
      if(home){
        residence(b,fs,wall,accent);
        estateBands(b,fs,k,accent);
        const f=main||fs.reduce((a,v)=>a.w>v.w?a:v);
        if(!far&&f.w>4.8&&b.n&&top-base>12){
          const y=b.base?base+3.1:Math.min(top-2,grade(f)+3.1);
          sign(f,0,y,.54,Math.min(8,f.w-.57),1.17,b.n,b.en||'',accent,ink);
        }
      }
      if(k==='court'){roofCourts(m,top,far);terrace(top);}
      return true;
    }
    function villageGate(x,z){
      const f=plane(x,z,-Math.sin(.19),Math.cos(.19),5),y=height(x,z);
      for(const side of [-1,1]){
        const u=2.14*side;
        box(f,u,y-.28,.82,1.08,-.41,.82,'#978f7c');
        box(f,u,y+.79,.49,3.43,-.25,.5,'#e9e4d6');
        box(f,u,y+3.23,.72,.28,-.38,.76,cream);
        for(const d of [-.51,.51]){
          box(f,side*1.56,y+2.89,.41,.59,d-.19,.38,'#d14226');
          glow(f,side*1.56,y+3.16,.39,.095,d+.21);
          box(f,side*1.56,y+2.75,.08,.14,d,.08,'#da9c3b');
        }
      }
      box(f,0,y+3.56,5.09,1,-.33,.66,'#dfd2aa');
      box(f,0,y+4.96,5.51,.19,-.08,.16,'#508269');
      for(const s of [1,-1]){
        const side=plane(x,z,-s*Math.sin(.19),s*Math.cos(.19),5);
        for(let j=-8;j<8;j++){
          const tile=(j,r)=>side.at(j*.37,y+4.54+.46*r+.39*Math.pow(j/8,4),.94*(1-r));
          m.quad(tile(j,0),tile(j+1,0),tile(j+1,1),tile(j,1),j%2?'#38685a':'#295647');
          m.quad(tile(j,0),tile(j+1,0),side.at((j+1)*.37,y+4.4,.94),side.at(j*.37,y+4.4,.94),'#295647');
        }
        for(const pos of [-1,1]){
          rect(m,side,pos*2.14,y+.91,.25,2.15,.26,'#d1c5a8');
          rect(m,side,pos*2.14,y+1.02,.09,1.93,.28,'#8a6647');
        }
        sign(side,0,y+4.04,.38,3.66,.91,'牛池灣鄉','NGAU CHI WAN','#672b26','#ffe2a1');
        glow(side,0,y+3.59,3.18,.072,.37);
      }
    }
    function parkSign(x,z,k){
      const park=k==='park',f=park?plane(x+7,z+1.8,-.967,-.254,6):plane(x+1.4,z-5.7,-.235,.972,6);
      const [a,,b]=f.at(0,0,0),y=height(a,b);
      box(f,0,y-.82,6.38,2.82,-.36,.72,'#a69475');
      box(f,0,y+1.92,6.71,.19,-.44,.88,cream);
      sign(f,0,y+1.17,.42,6,1.29,park?'牛池灣公園':'坪石遊樂場',park?'NGAU CHI WAN PARK':'PING SHEK PLAYGROUND',jade);
      glow(f,0,y+1.88,5.76,.06,.41);
    }
    function court(x,z,nx,nz,w,d,type,shade){
      const f=plane(x,z,nx,nz,w);
      let y=-Infinity,low=Infinity;
      for(let a=-4;a<=4;a++)for(let e=-3;e<=3;e++){
        const [u,,v]=f.at(a*w/8,0,e*d/6),h=height(u,v);
        y=Math.max(y,h);low=Math.min(low,h);
      }
      y+=.12;
      box(f,0,low-.85,w,y-low+.85,-d/2,d,'#88948b');
      ledge(m,f,0,y+.03,w,d/2,shade,-d/2);
      const L=w/2-1.1,D=d/2-1.1;
      function line(a,b,width=.14,color='#f6ebcc'){
        const dx=b[0]-a[0],dz=b[1]-a[1],t=width/(2*Math.hypot(dx,dz));
        const p=(v,s)=>f.at(v[0]-s*dz*t,y+.08,v[1]+s*dx*t);
        m.quad(p(a,1),p(b,1),p(b,-1),p(a,-1),color);
      }
      for(const s of [-1,1]){
        line([-L,s*D],[L,s*D]);line([s*L,-D],[s*L,D]);
        rect(m,f,0,y-.42,w,.4,s*(d/2+.03),jade);
        if(!far){
          for(let j=0;j<=12;j++)box(f,w*(j/12-.5),y,.09,1.13,s*(d/2-.12),.09,grey);
          box(f,0,y+1.1,w,.09,s*(d/2-.12),.1,cream);
        }
      }
      if(type==='lawn'){
        for(let j=-3;j<=3;j++)ledge(m,f,j*w/8,y+.05,w/16,d/2-.2,'#7f9f59',.2-d/2);
        return;
      }
      if(type==='tennis'){
        for(const s of [-1,1]){
          line([s*L*.59,-D],[s*L*.59,D]);line([-L,.81*s*D],[L,.81*s*D]);
        }
        line([-L*.59,0],[L*.59,0]);
        box(f,0,y,.08,.85,-D,D*2,grey);box(f,0,y+.85,.1,.08,-D,D*2,cream);
        return;
      }
      const net=type==='net';
      line([0,-D],[0,D]);
      const radius=net?1.8:Math.min(6,d*.144);
      const arc=a=>[radius*Math.cos(a),radius*Math.sin(a)];
      for(let i=0;i<24;i++)line(arc(i*Math.PI/12),arc((i+1)*Math.PI/12));
      for(const side of [-1,1]){
        const u=side*L,v=u-side*(net?4.15:w*.135),a=net?2:d*.24;
        line([v,-a],[v,a]);
        for(const s of [-1,1])line([u,s*a],[v,s*a]);
        if(!net){
          for(const s of [-1,1])box(f,u,y,.13,2.14,s*2.55,.13,cream);
          box(f,u,y+2.14,.13,.13,-2.55,5.23,cream);
        }else if(!far){
          box(f,u,y,.13,3.36,-.07,.14,grey);
          box(f,u-side*.42,y+2.82,.09,.97,-.83,1.66,cream);
          box(f,u-side*.73,y+3.03,.51,.09,-.25,.5,red);
        }
      }
    }
    function finish(rows){
      for(const [x,z,k,nx,nz,w,d,shade] of rows||[]){
        init();
        if(k==='gate'){villageGate(x,z);courtGarden();}
        else if(k==='play'||k==='park')parkSign(x,z,k);
        else court(x,z,nx,nz,w,d,k,shade);
      }
      m?.finish();windows?.finish(false,group?apartmentFinish():null);l?.finish('night');
    }
    return {draw,finish};
  }
  return {owns,replaces,batch,allot,clearTree};
})();
