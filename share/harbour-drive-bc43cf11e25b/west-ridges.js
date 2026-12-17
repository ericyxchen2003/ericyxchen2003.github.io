// Western Island uplands. Local construction coordinates in metres. Trails are
// draped over the terrain per scenery cell, never added to the vehicle graph.
window.HKWestRidges=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const cream='#f1e3c6',pine='#23534c',stone='#998d78',timber='#825337',iron='#364643';
  const categories={
    hostel:[14081414,14081415,14081416,14081417,14081418,14081419],
    lodge:[14261700],lookout:[14045144],office:[14094262],lion:[14113377],
    garden:[14263400],onlee:[14058701,14058704],station:[14224809],matilda:[14255776,14281697]
  };
  const types=new Map(Object.entries(categories).flatMap(([t,list])=>list.map(id=>[id,t])));
  function frame(x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a);
    return {at:(u,y,d)=>[x+c*u-s*d,y,z+s*u+c*d]};
  }
  // Lipped roof with a raised ridge and folded eaves. The roof can face any edge.
  function hip(m,f,y,w,d,h,col,ridge=.55){
    const p=f.at;
    for(const side of [-1,1]){
      const point=(x,t,v)=>p(x*side,y+t,v*side);
      const a=point(-w,0,d),b=point(w,0,d),c=point(w*ridge,h,0),k=point(-w*ridge,h,0);
      m.quad(a,b,c,k,col);
      m.tri(b,c,point(w,0,-d),col);
      for(const [u,v] of [[a,b],[b,point(w,0,-d)]]){
        const lower=([x,t,z])=>[x,t-.21,z];
        m.quad(u,v,lower(v),lower(u),timber);
      }
    }
    block(m,f,0,y+h-.06,2*w*ridge+.17,.17,-.11,.22,col);
  }
  function beam(m,a,b,r,c){
    const [x,y,z]=a,[u,v,w]=b,dx=u-x,dz=w-z,k=r/(Math.hypot(dx,dz)||1);
    m.quad([x-dz*k,y,z+dx*k],[x+dz*k,y,z-dx*k],[u+dz*k,v,w-dx*k],[u-dz*k,v,w+dx*k],c);
    m.quad([x,y-r,z],[x,y+r,z],[u,v+r,w],[u,v-r,w],c);
  }
  function shelter(m,f,y,r,style){
    const chinese=style==='lion',garden=style==='gazebo',n=chinese||garden?8:4;
    const e=y+3.4,post=chinese?'#aa3c2c':garden?cream:timber;
    const ring=(i,t,d)=>f.at(Math.cos((2*i+1)*Math.PI/n)*d,t,Math.sin((2*i+1)*Math.PI/n)*d);
    const deck=[];
    for(let i=0;i<n;i++){
      const a=ring(i,y,r),b=ring(i+1,y,r);
      deck.push(a);
      m.quad(a,b,ring(i+1,y-3.6,r),ring(i,y-3.6,r),'#9f9684');
      const [x,,z]=ring(i,y,r*.83);
      block(m,frame(x,z),0,y,.25,3.5,-.125,.25,post);
      block(m,frame(x,z),0,y,.44,.39,-.22,.44,stone);
      beam(m,ring(i,e-.25,r*.83),ring(i+1,e-.25,r*.83),.16,post);
      if(i%2===0){
        for(const t of [.54,1.03])beam(m,ring(i,y+t,r*.83),ring(i+1,y+t,r*.83),t<1?.16:.06,post);
      }
      for(let j=0;j<(chinese?2:1);j++){
        const R=r*(j?.65:1.19),t=e+j*1.16;
        const a=ring(i,t,R),b=ring(i+1,t,R),c=ring(i+1,t+.23,R*.65),d=ring(i,t+.23,R*.65);
        const crown=f.at(0,t+(chinese?2.12:1.5),0);
        m.quad(a,b,c,d,chinese?'#b67b37':pine);
        m.tri(c,d,crown,chinese?'#925237':'#43665a');
        beam(m,a,b,.1,chinese?'#d29646':pine);
        beam(m,d,crown,.074,chinese?'#d2a454':'#719080');
      }
    }
    cap(m,deck,'#d2c3a8');
    block(m,f,0,e+(chinese?3:1.4),.26,.65,-.13,.26,'#bb9451');
  }
  function cottage(m,b,kind,height,far,signs){
    const walls=faces(b.p),lodge=kind==='lodge',camp=kind==='hostel',dining=kind==='lookout';
    const f=walls[lodge?1:dining?6:camp?0:4],p=f.at;
    const ground=Math.max(...b.p.map(([x,z])=>height(x,z)));
    const y=Math.max(b.basePD,ground-.28),e=y+(lodge?3.75:dining?4.3:3.6);
    const base=lodge?'#f2dfb7':camp?(b.id%2?'#dfbb8e':'#ecdfbd'):dining?'#998b77':'#dde2d9';
    const roof=lodge||camp?'#a55236':dining?'#733e32':'#4b625e';
    for(const face of walls){
      const w=face.w;
      rect(m,face,0,Math.min(b.basePD,y-5),w,e-Math.min(b.basePD,y-5),0,base);
      rect(m,face,0,y-.5,w,1.05,.033,stone);
      block(m,face,0,e-.28,w,.24,0,.19,cream);
      if(w<1.5||far)continue;
      const n=Math.max(1,Math.floor(w/2.25)),pitch=w/n;
      for(let j=0;j<n;j++){
        const u=(j-(n-1)/2)*pitch,door=face===f&&j===Math.floor(n/2);
        const sill=door?y:y+.9,W=Math.min(1.54,pitch*.63);
        rect(m,face,u,sill-.1,W+.21,y+2.97-sill,.06,cream);
        rect(m,face,u,sill,W,y+2.73-sill,.09,door?pine:'#304b4b',[0,0,1/16,1/16]);
        for(const v of [-1,1])rect(m,face,u+v*(W*.5+.13),sill,.19,y+2.78-sill,.12,pine);
        rect(m,face,u,sill,.065,y+2.75-sill,.14,cream);
        rect(m,face,u,y+2.21,W,.064,.15,cream);
        block(m,face,u,sill-.12,W+.31,.12,0,.28,cream);
      }
      if(lodge)for(let j=0;j<8;j++)for(const s of [-1,1])
        rect(m,face,s*(w/2-.22),y+.42*j,.42,.37,.08,'#c9b699');
      if(dining||camp){
        for(const side of [-1,1])for(let k=0;k<7;k++)rect(m,face,side*(w/2-.22),y+.51*k,.38,.46,.1,'#c6b297');
        block(m,face,0,y+.56,w,.12,0,.12,timber);
        if(dining)for(let k=0;k<4;k++)rect(m,face,0,y-.65-k*.44,w,.035,.06,'#726551');
      }
    }
    cap(m,b.p.map(([x,z])=>[x,e,z]),roof);
    if(dining){
      hip(m,frame(-2125,2764,-1.41),e,11,6.4,3.3,roof);
      hip(m,frame(-2125,2778,-1.41),e,7,4,2.3,roof);
    }else{
      const [x,,z]=p(0,0,0),[a,,c]=p(0,0,1);
      const depths=b.p.map(([u,v])=>(u-x)*(a-x)+(v-z)*(c-z));
      const half=-Math.min(...depths)/2;
      hip(m,{at:(u,t,d)=>p(u,t,d-half)},e,f.w*.5+.42,half+.46,lodge?2.4:1.65,roof);
      if(lodge){
        block(m,f,-2,e,.78,2.95,-3,.77,'#c3a383');
        block(m,f,-2,e+2.84,1,.23,-3.1,.97,cream);
      }
    }
    if(far)return;
    const width=Math.min(f.w-.4,dining?7:5.5);
    block(m,f,0,y+2.87,width,.13,.04,1.28,pine);
    const apron=lodge?.68:1.16;
    for(const s of [-1,1])block(m,f,s*(width/2-.19),y-2.2,.14,5.1,apron,.14,cream);
    // The restaurant threshold is uphill of the road. Carry the treads
    // down to the bank, including the exposed side cheek of each step.
    const count=dining?8:lodge?3:4;
    for(let i=0;i<count;i++)block(m,f,0,y-i*.17-2,width,2,i*.3,.31,i%2?'#a2937b':stone);
    if(camp&&b.id!==14081418)return;
    const names=lodge?['山頂別墅守衛室','GATE LODGE']:camp?['摩星嶺青年旅舍','YHA MOUNT DAVIS']:
      dining?['太平山餐廳','THE PEAK LOOKOUT']:['山頂纜車','THE PEAK TRAM'];
    label(signs,f,0,y+3.22,1.34,width,.76,...names,pine);
  }
  function flats(m,b,type,signs,height,far){
    const hospital=type==='matilda',green=type==='garden';
    const top=b.top,levels=green?14:hospital?3:4;
    const step=green?2.96:hospital?3.44:2.86,low=top-levels*step;
    const walls=faces(b.p);
    for(const f of walls){
      const [x,,z]=f.at(0,0,0);
      const start=Math.min(b.basePD,low,height(x,z)-4);
      rect(m,f,0,start,f.w,top-start,0,hospital?'#d8ac88':green?'#b9c9b8':'#decbb1');
      if(f.w<1.7)continue;
      if(!far&&low-start>1){
        for(let h=low-1;h>start;h-=1.24)rect(m,f,0,h,f.w,.09,.025,'#948b7c');
        for(let u=1;u<f.w;u+=3.6)block(m,f,u-f.w/2,start,.25,low-start,.01,.17,'#bcad95');
      }
      const n=Math.max(1,Math.round(f.w/2.6)),w=f.w-.62;
      if(far){
        rect(m,f,0,low+.55,w,top-low-1,.03,'#648287',[0,0,n/16,levels/16]);
        continue;
      }
      for(let i=0;i<levels;i++){
        const y=low+step*i;
        rect(m,f,0,y+.66,w,step-1,.06,hospital?'#485d5b':'#345360',[0,0,n/16,1/16]);
        block(m,f,0,y+.13,f.w,.23,0,hospital?.2:.46,cream);
        rect(m,f,0,y+.4,w,.53,.35,green?'#849f93':cream);
      }
      for(let i=0;i<=n;i++)rect(m,f,w*(i/n-.5),low,.15,top-low,.12,cream);
      if(hospital)rect(m,f,0,top-.52,f.w,.49,.17,'#a4573c');
    }
    cap(m,b.p.map(([x,z])=>[x,top,z]),hospital?'#995539':'#9d9e92');
    if(!far&&b.id===14255776){
      block(m,walls[0],0,430.1,10,.31,0,1.3,cream);
      label(signs,walls[0],0,430.66,1.34,9,1.13,'明德國際醫院','MATILDA INTERNATIONAL HOSPITAL',pine);
    }
  }
  function draw(b,group,signs,lights,height,far){
    const type=types.get(b.id);
    if(!group){
      if(type==='hostel'||type==='lodge'||type==='office'||type==='lookout'){
        const y=Math.max(b.basePD,Math.max(...b.p.map(([x,z])=>height(x,z)))-.28);
        for(const f of faces(b.p))if(f.w>3)lights?.litPanel(f.at,0,y+2.55,.18,f.w*.46,.18,'#ffde9c');
      }
      return;
    }
    const m=shell(b.n||'港島西山脊',group,'rooms');
    if(type==='lion'){
      const f=frame(-1982,2773);
      shelter(m,f,height(-1982,2773)+.4,5.5,'lion');
      if(!far)label(signs,f,0,height(-1982,2773)+3.35,4.74,2.8,.84,'獅子亭','','#9c3420');
    }else if(type==='station'){
      const y=height(-2523,2220)+4;
      for(const f of faces(b.p))rect(m,f,0,b.basePD-3,f.w,y-b.basePD+3,0,'#adb3a5');
      cap(m,b.p.map(([x,z])=>[x,y,z]),'#7d8581');
    }else if(['garden','matilda','onlee'].includes(type))flats(m,b,type,signs,height,far);
    else cottage(m,b,type,height,far,signs);
    m.finish();
  }
  // A folded glazed lantern over the plaza entrance. Share the mall shell
  // and its evening fixture batch. The taxi undercroft is on the other side.
  function gem(m,signs,lights,far){
    const f=frame(-2075,2801,Math.PI),p=f.at;
    if(!far)lights?.litPanel(p,0,402.65,5.24,15,.29,'#ffdd9d');
    if(!m)return;
    const rings=[[398,8,2.2],[403,9,5],[410,11,6.3],[417.8,10,2.1]];
    const glass=['#407085','#739ea6','#416274','#80adb5','#528193','#315467'];
    function point(i,j){
      const [y,w,d]=rings[j],u=i/6-1;
      return p(w*u,y,d-(d+2.5)*Math.pow(Math.abs(u),2.45));
    }
    for(let j=0;j<3;j++)for(let i=0;i<12;i++){
      const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
      const k=i*5+j;
      const [l,r,v,t]=k%2?[a,b,c,d]:[b,c,d,a];
      m.tri(l,r,v,glass[k%6]);m.tri(l,v,t,glass[(k+2)%6]);
      if(!far){
        beam(m,l,v,.054,'#d3e3e2');beam(m,a,d,.063,'#b2cccd');beam(m,c,d,.091,cream);
      }
      if(j===2)m.quad(c,d,p((i-6)*10/6,417.8,-4),p((i-5)*10/6,417.8,-4),'#b2c2ba');
    }
    block(m,f,0,402.25,16,.4,-1,6.2,'#b78c55');
    if(!far){
      for(const side of [-1,1]){
        for(let j=0;j<4;j++)block(m,f,side*(9.65+j*.44),398,.24,20,-3,1.66,'#cfa571');
        block(m,f,side*6,397,.36,5.28,3.82,.36,'#aa896b');
      }
      for(let i=-4;i<=4;i++)block(m,f,i*1.36,398,.08,4.25,3.9,.12,'#c1b5a1');
      rect(m,f,0,397,11,5.21,3.88,'#26424b');
      label(signs,f,0,403.37,5.28,11.2,1.54,'山 頂 廣 場','P E A K   G A L L E R I A','#745437');
    }
  }
  // Simplified OSM footpath alignments, ordered from Mount Davis to Mount Kellett.
  const trails=[
    [[-4688.3,2120.1],[-4667.5,2109.1],[-4652.4,2109.3]],
    [[-4609.1,2060.9],[-4618.4,2065.2],[-4630.9,2081.9],[-4649.0,2094.5],[-4652.4,2109.3]],
    [[-3533.6,2040.5],[-3528.1,2045.7],[-3522.5,2044.1],[-3504.7,2030.9],[-3511.7,2013.2]],
    [[-3511.7,2013.2],[-3483.1,1994.9],[-3479.1,1993.8],[-3475.6,1995.5],[-3471.8,2000.5],[-3471.1,2005.1],[-3472.2,2011.5]],
    [[-3537.9,1998.3],[-3537.6,2005.0],[-3517.2,2018.0]],
    [[-3594.1,1795.3],[-3584.5,1812.8],[-3582.6,1831.0],[-3580.3,1836.9]],
    [[-3565.0,1717.7],[-3563.8,1733.7],[-3567.1,1750.0],[-3571.4,1764.6],[-3580.8,1779.4]],
    [[-3580.8,1779.4],[-3589.1,1786.0],[-3594.1,1795.3]],
    [[-3464.0,2643.6],[-3442.7,2653.2],[-3435.2,2652.2],[-3414.2,2642.9],[-3408.8,2642.5],[-3402.4,2645.9],[-3382.8,2643.4],[-3366.0,2643.6],[-3356.8,2639.9],[-3346.0,2640.1],[-3341.1,2641.8],[-3333.4,2640.7],[-3310.3,2648.8],[-3309.1,2650.9],[-3302.8,2655.4],[-3295.4,2658.2],[-3291.2,2662.6],[-3285.6,2664.9],[-3285.2,2673.3],[-3281.8,2672.7],[-3280.3,2675.8],[-3275.7,2678.9],[-3274.3,2681.6],[-3275.8,2685.0],[-3274.8,2688.3],[-3272.6,2690.6],[-3266.4,2692.1],[-3262.2,2701.8],[-3256.6,2704.3],[-3254.5,2715.3],[-3242.6,2718.9],[-3245.2,2732.0],[-3244.5,2734.9],[-3239.6,2739.1],[-3241.1,2750.7],[-3240.3,2753.4],[-3236.1,2755.5],[-3234.4,2759.2],[-3227.1,2763.3],[-3224.3,2768.6],[-3218.9,2767.9]],
    [[-3472.9,2640.1],[-3483.7,2643.0],[-3498.7,2653.8],[-3501.0,2652.7],[-3514.4,2654.2],[-3523.8,2660.9],[-3531.5,2660.8],[-3539.6,2658.5],[-3545.3,2652.4],[-3554.6,2647.2],[-3560.8,2647.9],[-3569.2,2641.3],[-3573.4,2643.0],[-3574.7,2645.9],[-3579.2,2643.4],[-3580.9,2639.9],[-3589.0,2637.7],[-3593.6,2630.7],[-3592.9,2628.2],[-3597.8,2621.7],[-3604.0,2616.3],[-3612.7,2619.1],[-3616.5,2618.4],[-3617.4,2608.0],[-3622.2,2606.8],[-3625.6,2610.9],[-3631.7,2606.9],[-3633.6,2599.7],[-3641.3,2593.9],[-3645.0,2588.0],[-3650.5,2586.5],[-3651.6,2581.7],[-3650.7,2579.4],[-3655.9,2568.5],[-3657.7,2566.7],[-3661.8,2566.5],[-3665.8,2564.1],[-3667.5,2557.0],[-3672.6,2557.1],[-3672.4,2553.6],[-3678.0,2549.5],[-3683.0,2551.3],[-3684.7,2549.4],[-3697.2,2545.7],[-3703.9,2540.2],[-3718.7,2537.2],[-3727.6,2541.9],[-3730.8,2541.7],[-3734.0,2538.0],[-3736.1,2539.9],[-3735.7,2537.1],[-3741.5,2535.6],[-3744.1,2532.9],[-3752.7,2537.3],[-3752.8,2531.4],[-3762.8,2519.4],[-3766.9,2516.9],[-3774.6,2516.9],[-3779.9,2511.1],[-3785.0,2508.0],[-3787.2,2496.1],[-3796.7,2501.5],[-3808.9,2496.8]],
    [[-3464.0,2643.6],[-3471.4,2640.1]],
    [[-2688.2,2404.3],[-2657.6,2448.0],[-2652.5,2451.6],[-2619.6,2449.5],[-2577.6,2444.0],[-2558.6,2454.7],[-2516.5,2466.2],[-2495.9,2469.8],[-2487.9,2469.6],[-2483.5,2468.0],[-2480.1,2464.4],[-2479.9,2457.9]],
    [[-2814.3,2430.2],[-2775.6,2428.7],[-2758.9,2443.4],[-2750.9,2463.4],[-2736.5,2472.9],[-2702.8,2476.8],[-2686.9,2485.7],[-2676.9,2484.9],[-2670.8,2467.6],[-2657.6,2448.0]],
    [[-2672.1,2396.0],[-2673.2,2411.5],[-2663.9,2430.4],[-2655.9,2437.9],[-2649.4,2441.8],[-2619.6,2449.5]],
    [[-2300.8,3785.7],[-2297.3,3774.0],[-2276.7,3770.6],[-2263.2,3756.2],[-2246.5,3749.4],[-2227.4,3745.3],[-2211.5,3746.3],[-2201.9,3767.3],[-2200.1,3784.7]],
  ];
  const sites=[
    ['plaza',-2075,2786,17],['lion',-5122,2241,6],['pine',-3517,2010,12],
    ['hut',-3651,2012,5],['hut',-3534,1947,5],['summit',-3477,2640,9],
    ['hall',-2744,2435,17],['gazebo',-2686,2416,6],['gazebo',-2629,2428,6],
    ['play',-2315,2560,9],['trig',-3597,1791,2],['trig',-2205,3800,2],['trig',-4652,2109,2],
    ['mast',-2534,2210,46],['mast',-2488,2170,34],['mast',-2445,2199,38],
    ['mast',-2605,2169,25],['mast',-2556,2252,32],['mast',-2500,2216,28]
  ];
  function clearTree(x,z){
    if(x< -5200||x> -1940||z<1700||z>4100)return false;
    if(x>-2098&&x< -2055&&z>2760&&z<2804)return true;
    return sites.some(([t,a,b,r])=>t!=='mast'&&(a-x)**2+(b-z)**2<r*r);
  }
  function allot(stream){
    function add(item){
      const cell=stream.bucket(item[1],item[2]);
      (cell.ridgeSites||=[]).push(item);
    }
    for(const item of sites)add(item);
    for(const path of trails)for(let i=1;i<path.length;i++){
      const [a,b]=path[i-1],[c,d]=path[i];
      add(['trail',(a+c)/2,(b+d)/2,0,a,b,c,d]);
    }
  }
  function track(m,height,a,b,c,d){
    const len=Math.hypot(c-a,d-b),n=Math.ceil(len/2.1),w=a>-2900&&b<3000?1.16:.68;
    const at=(i,side)=>{
      const x=a+(c-a)*i/n+(b-d)*side*w/len,z=b+(d-b)*i/n+(c-a)*side*w/len;
      return [x,height(x,z)+.115,z];
    };
    for(let i=0;i<n;i++){
      const p=at(i,-1),q=at(i,1),u=at(i+1,1),v=at(i+1,-1);
      m.quad(p,q,u,v,i%2?'#ba9f77':'#b59b78');
      if(Math.abs(p[1]-v[1])>.43)beam(m,p,q,.076,'#825e43');
    }
  }
  function monument(m,x,z,y){
    const f=frame(x,z);
    block(m,f,0,y-.8,1.22,1,-.61,1.22,'#a6a79d');
    for(let i=0;i<12;i++){
      const pt=(j,h)=>f.at(.24*Math.cos(j*Math.PI/6),y+h,.24*Math.sin(j*Math.PI/6));
      for(const [a,b,col] of [[.2,1.23,'#eee9d6'],[1.23,1.6,'#282e2d']])
        m.quad(pt(i,a),pt(i+1,a),pt(i+1,b),pt(i,b),col);
      m.tri(pt(i,1.6),pt(i+1,1.6),[x,y+1.6,z],iron);
    }
  }
  function scenery(cell,props,signs,height,group){
    const m=shell('山徑與觀景亭',group);
    for(const [t,x,z,r,a,b,c,d] of cell.ridgeSites){
      if(t==='trail'){track(m,height,a,b,c,d);continue;}
      const y=height(x,z)+.26,f=frame(x,z,t==='lion'?-2.18:t==='pine'?.4:t==='hall'?Math.PI:0),p=f.at;
      const box=(u,h,w,k,v,l,col)=>block(m,f,u,y+h,w,k,v-l/2,l,col);
      if(t==='trig'){monument(m,x,z,y);continue;}
      if(t==='plaza'){
        const point=(x,z)=>[x,height(x,z)+.102,z];
        for(let i=-10;i<10;i++)for(let j=-9;j<8;j++){
          const a=x+2*i,b=z+2*j,s=Math.abs(i+.5),w=Math.abs(j+.5);
          const edge=s===8.5||w===7.5||(s===4.5&&w<=4.5)||(s<=4.5&&w===4.5);
          const color=edge?'#8d8176':(i+j)%2?'#c9bba6':'#c0b19e';
          m.quad(point(a,b),point(a+2,b),point(a+2,b+2),point(a,b+2),color);
        }
        for(const s of [-1,1])for(const dz of [-13,-2,8]){
          const X=x+s*14,Z=z+dz,F=frame(X,Z,Math.PI/2),Y=height(X,Z);
          block(m,F,0,Y-.4,6,1.08,-.98,1.96,'#806c59');
          block(m,F,0,Y+.68,6.2,.16,-1.08,2.16,cream);
          block(m,F,0,Y+.85,5.64,.49,-.8,1.6,'#4e7042');
          for(let k=0;k<7;k++)block(m,F,k*.78-2.34,Y+1.31,.55,.14,-.51,1,k%2?'#c87856':'#eabc7a');
          block(m,F,0,Y+.47,4.8,.18,1.01*s-.4,.8,timber);
        }
      }else if(t==='mast'){
        for(let j=0;j<4;j++){
          const foot=(i,k)=>p(Math.cos(i*Math.PI/2)*(1.82-1.48*k),y+k*r-1,Math.sin(i*Math.PI/2)*(1.82-1.48*k));
          beam(m,foot(j,0),foot(j,1),.135,'#818481');
          for(let k=0;k<8;k++)beam(m,foot(j,k/8),foot(j+1,(k+1)/8),.073,'#767e7b');
        }
        for(let j=0;j<3;j++)box(0,r*(.64+.12*j),2.9,.47,0,2.9,'#cccbc4');
        for(let j=0;j<5;j++)box(0,r-1+j*1.6,.37,1.6,0,.37,j%2?'#c5543a':cream);
      }else if(t==='summit'){
        box(0,-5,10,5,0,6,'#877465');
        for(let i=-12;i<=12;i++)box(.4*i,0,.39,.12,0,6,i%2?'#b78757':'#a5754c');
        for(const s of [-1,1]){
          for(let i=-3;i<=3;i++)box(i*1.6,.1,.14,1.1,s*2.91,.14,timber);
          for(const h of [.58,1.13])box(0,h,9.8,.12,s*2.91,.12,timber);
        }
        monument(m,x+2,z,y);
        for(const s of [-1,1])box(5.44,-.16,1,.25,s*.33,.66,timber);
        for(const u of [-1.6,-.2])box(u,.1,.14,1.55,0,.14,iron);
        for(const s of [-1,1]){
          const side=frame(x-.9,z,s>0?0:Math.PI);
          block(m,side,0,y+1.1,2.6,.92,0,.12,pine);
          label(signs,side,0,y+1.56,.14,2.49,.78,'西 高 山','HIGH WEST   ·   494 m',pine);
        }
      }else if(t==='pine'){
        // The historic masonry is open to the sky. Keep the broken ends
        // and the changes in grade on the uphill side of the trail.
        for(const side of [-1,1])for(let i=-4;i<=4;i++){
          const [u,,v]=p(6*side,0,i*1.45),h=height(u,v)-y;
          const rise=2.1+.48*Math.sin(i*2);
          box(6*side,h-2,.86,rise+2,i*1.45,1.46,'#797768');
          box(6*side,h+rise,.94,.2,i*1.45,1.46,'#646b46');
        }
        for(const s of [-1,1]){
          // Recessed stone courses and low returns along the ruin.
          for(let i=0;i<5;i++)box(6*s,.34*i,1.01,.055,0,11.8,'#635e50');
          box(s*4,.02,4.8,.58,6,.9,'#747561');
          box(s*3.8,-4,4.6,6.7,-6,.8,'#8a8270');
          box(s*1.5,-2,.16,3.86,3,.16,timber);
        }
        track(m,height,x-1,z+2,x-3,z+8);
        box(0,.75,3.4,1.32,3,.2,timber);
        label(signs,f,0,y+1.4,3.13,3.2,1.06,'松林廢堡歷史徑','PINEWOOD BATTERY TRAIL',pine);
      }else if(t==='hall'){
        box(0,-6,22,6,0,18,stone);
        box(0,0,22.4,.18,0,18.3,'#cfbfa3');
        for(const s of [-1,1]){
          for(let i=-2;i<=2;i++){
            box(i*4.6,0,.68,5.24,s*7.2,.68,cream);
            for(const h of [.2,4.64])box(i*4.6,h,1,.48,s*7.2,1,'#c2ae88');
          }
          box(0,5,21,.6,s*7.2,.86,cream);
          for(let i=0;i<5;i++)box(0,-i*.17,8,.19,s*(9.15+i*.4),.42,stone);
        }
        hip(m,f,y+5.65,11.4,9.2,4.3,'#45645a',.33);
        label(signs,f,0,y+5.28,7.68,5,.78,'山頂公園','VICTORIA PEAK GARDEN',pine);
      }else if(t==='play'){
        box(0,-3,13,3,0,8,'#bc886b');
        for(const i of [-1,1]){
          box(i*3,0,3,1.6,0,3,'#77918c');
          hip(m,frame(x+i*3,z),y+3.25,1.8,1.8,1.26,'#c26a41',.12);
          for(const u of [-1,1])for(const v of [-1,1])box(i*3+u*1.3,1,.14,2.3,v*1.3,.14,'#ecb855');
        }
        box(0,1.21,4,.24,0,1.5,timber);
        for(const s of [-1,1])beam(m,p(-3+s*.46,y+1.63,1),p(-3+s*.46,y+.12,3.8),.25,'#e2a741');
      }else{
        shelter(m,f,y,t==='lion'?4:3.55,t);
        if(t==='lion')label(signs,f,0,y+3.05,3.22,2.7,.59,'香港西區獅子亭','','#8c3626');
      }
    }
    m.finish();
  }
  return {frame,hip,beam,draw,gem,scenery,allot,clearTree,owns:id=>types.has(id)};
})();
