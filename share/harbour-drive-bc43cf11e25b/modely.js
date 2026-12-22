// Five-seat Juniper. The body origin is halfway between the bumpers, -Z forward.
window.HKModelY=(()=>{
  'use strict';
  const T=THREE,bodyColor='#202226',edge='#0c0e11',ink='#101216',rim='#485866',axes=[-1.506,1.384];
  const radius=.35605;
  // Half-breadth and belt height from nose to rear shoulder.
  const sections=[[-2.14,.862,.808],[-1.98,.909,.856],[-1.73,.947,.919],[-1.50,.954,.957],
    [-1.26,.939,.963],[-1.04,.928,.968],[-.78,.925,.973],[-.46,.929,.977],[0,.936,.984],
    [.40,.937,.993],[.82,.947,1.017],[1.10,.954,1.043],[1.39,.960,1.083],[1.70,.951,1.141],
    [1.94,.932,1.171],[2.09,.912,1.174],[2.22,.868,1.149]];
  function belt(z){
    let i=1;while(i<sections.length-1&&sections[i][0]<z)i++;
    const [a,w,h]=sections[i-1],[b,v,k]=sections[i],t=(z-a)/(b-a);
    return [w+(v-w)*t,h+(k-h)*t];
  }
  const arc=(u,tail)=>(tail?2.395:-2.395)+(tail?-.175:.255)*Math.abs(u)**3;
  const face=(s,tail,u,y,offset=0)=>[s*u*(tail?.868:.862),y,arc(u,tail)+(tail?offset:-offset)];
  const span=[0,.23,.46,.64,.73,.80,.87,.94,1];
  function ribbon(s,tail,us,base,high,offset){
    const point=(u,h)=>face(s,tail,u,base(u)+h,offset);
    return us.slice(1).map((u,i)=>[point(us[i],0),point(u,0),point(u,high),point(us[i],high)]);
  }
  const brow=u=>.757+.041*u**4, rear=u=>1.009+.032*u**3;
  function lampPanels(s,tail,lit){
    const panels=ribbon(s,tail,span,tail?rear:brow,tail?.023:.016,lit?.012:.008);
    if(!tail)panels.push(...ribbon(s,false,[.73,.80,.87,.94],u=>.548+.33*(u-.73),.039,lit?.014:.01));
    return panels;
  }
  function grid(rows){
    const geo=new T.BufferGeometry(),p=[],idx=[],n=rows[0].length;
    for(const row of rows)for(const v of row)p.push(...v);
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){
      const a=i*n+j;idx.push(a,a+n,a+1,a+1,a+n,a+n+1);
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();return geo;
  }
  function paint(vertexColors=false){
    const m=new T.MeshPhongMaterial({color:vertexColors?'#ffffff':bodyColor,vertexColors,side:T.DoubleSide,specular:0x77818b,shininess:66});
    window.HKCityFinish?.vehicle(m,'paint');return m;
  }
  const cross=[...span.slice(1).reverse().map(x=>-x),...span];
  function bonnet(z,u){
    const [w,y]=belt(z),t=(z+2.14)/.88;
    return [(w-.044*t)*u,y+(.023+.041*t)*(1-u*u)+.021*Math.sin(t*Math.PI)*Math.exp(-((Math.abs(u)-.8)**2)/.006),
      z-(1-t)*.255*(1-Math.abs(u)**3)-.09*t*(1-u*u)];
  }
  function createBonnet(driver=false){
    const rows=sections.slice(0,5).map(([z])=>cross.map(u=>bonnet(z,u)));
    if(driver)rows.push(cross.map(u=>[.852*u,.943,-1.16]));
    return new T.Mesh(grid(rows),paint());
  }
  // Lower glass is tucked inside the door shoulders. The roof and pillars
  // share their endpoints with the glazing, including at the rear quarter.
  const roof=[[-1.26,.895,.963],[-1.04,.846,1.092],[-.78,.795,1.244],[-.46,.743,1.41],[-.26,.72,1.484],
    [0,.712,1.536],[.22,.706,1.561],[.40,.706,1.567],[.65,.708,1.559],[.82,.711,1.536],
    [1.10,.72,1.478],[1.39,.735,1.391],[1.70,.759,1.29],[1.94,.788,1.201],[2.09,.811,1.174]];
  function canopy([z,w,y],u){
    const sweep=z<-.26?-.09:z>1.1?.085:0;
    if(z===roof[0][0])return bonnet(z,u);
    return [w*u,y+.057*(1-u*u),z+sweep*(1-u*u)];
  }
  function create(Parts){
    const car=new T.Group(),shell=new Parts(),glass=new Parts(),trim=new Parts(),stop=new Parts();
    car.name='Tesla Model Y · Solid Black';
    const rail=(points,r,c=ink)=>{for(let i=1;i<points.length;i++)trim.beam(points[i-1],points[i],r,c);};
    const oval=new T.SphereGeometry(1,16,10);
    const stations=new Set(sections.map(a=>a[0]));
    for(const axle of axes)for(let j=0;j<=24;j++)stations.add(axle+.406*Math.cos(j*Math.PI/24));
    const zs=[...stations].sort((a,b)=>a-b);
    for(const s of [-1,1]){
      const flank=zs.map(z=>{
        const [w,y]=belt(z),d=Math.min(...axes.map(a=>Math.abs(z-a)));
        const low=d<.406001?radius+Math.sqrt(Math.max(0,.406**2-d*d)):.195;
        const side=(h,inset)=>[s*(w-inset),h,z];
        return [side(low,.009),side(Math.max(low+.032,.291),.005),side(Math.max(low+.043,.39),.028),
          side(Math.max(low+.056,.625),.013),side(Math.max(low+.065,y-.09),0),side(y,.044)];
      });
      // Weld the end sections to the bumper profiles, including their undercuts.
      for(const tail of [false,true]){
        const row=flank.at(tail?-1:0),edge=(y,d=0)=>face(s,tail,1,y,d);
        row[0]=edge(.195,-.05);row[1]=edge(tail?.398:.30,-.012);
        row[2]=edge(.471);row[3]=edge(.625);row[4]=edge(row[4][1]);row[5]=edge(row[5][1]);
      }
      shell.mesh(grid(flank.map(row=>row.slice(1))),bodyColor,0,0,0);
      for(let i=1;i<zs.length;i++){
        const a=flank[i-1],b=flank[i],inset=p=>[p[0]-s*.21,p[1],p[2]];
        trim.quad(a[0],b[0],b[1],a[1],ink);trim.quad(a[0],b[0],inset(b[0]),inset(a[0]),ink);
        if(zs[i]<=-1.26){
          shell.quad(a[5],b[5],bonnet(zs[i],s),bonnet(zs[i-1],s),bodyColor);
        }
      }
      for(const axle of axes){
        const lip=[];
        for(let j=0;j<=28;j++){
          const a=j*Math.PI/28,z=axle+.406*Math.cos(a);
          lip.push([s*(belt(z)[0]-.004),radius+.012+.406*Math.sin(a),z]);
        }
        rail(lip,.016,ink);
        trim.mesh(oval,ink,s*.684,radius,axle,.045,.349,.405);
      }
      const waist=roof.map(([z])=>{const [w,y]=belt(z);return [s*(w-.044),y,z];});
      const arcLine=roof.map(r=>canopy(r,s));
      for(let i=1;i<roof.length;i++){
        const dark=i>=8;
        if(i===13)continue;
        const dst=i>12?shell:glass;
        dst.quad(waist[i-1],waist[i],arcLine[i],arcLine[i-1],i>12?bodyColor:dark?'#2b404d':'#577686');
      }
      rail(waist.slice(0,13),.014);rail(arcLine.slice(0,13),.024);
      const tip=[s*.825,1.186,1.89];
      shell.quad(waist[12],waist[13],tip,tip,bodyColor);
      shell.quad(arcLine[12],tip,waist[13],arcLine[13],bodyColor);
      glass.quad(waist[12],tip,tip,arcLine[12],'#2b404d');
      rail([waist[12],tip,arcLine[12]],.013);
      rail(arcLine.map(([x,y,z])=>[x,y+.023,z]),.023,bodyColor);
      for(const i of [7,10]){
        const [x,y,z]=arcLine[i],[a,b,c]=waist[i],r=i===7?.054:.025;
        trim.quad([x+s*.009,y,z-r],[x+s*.009,y,z+r],[a+s*.008,b,c+r+.055],[a+s*.008,b,c-r+.055],ink);
      }
      const at=(z,y)=>[s*(belt(z)[0]-(y>.47?.006:.019)),y,z];
      for(const seam of [[[-.88,.968],[-.918,.73],[-.919,.39],[-.86,.295]],[[.453,.99],[.438,.72],[.40,.30]],[[1.51,1.1],[1.36,.846],[1.06,.72],[.93,.56],[.88,.30]]])
        rail(seam.map(([z,y])=>at(z,y)),.004,edge);
      for(const z of [.262,1.23]){
        const [w,h]=belt(z);
        trim.mesh(oval,ink,s*w,h-.111,z,.006,.014,.086,-.07);
      }
      rail([at(-1.04,.31),at(.95,.31)],.009,rim);
      rail([at(-.88,.965),[s*.978,1.043,-.844]],.023);
      trim.mesh(oval,ink,s*.981,1.073,-.831,.084,.054,.077);
      shell.mesh(oval,bodyColor,s*.981,1.091,-.837,.085,.041,.074);
      trim.mesh(oval,'#a0b7c1',s*.982,1.07,-.77,.073,.04,.009);
      rail(sections.slice(0,5).map(([z])=>bonnet(z,.75*s)),.003,edge);
      for(const tail of [false,true]){
        const point=(u,y,d)=>face(s,tail,u,y,d);
        const top=u=>tail?1.149+.023*(1-u*u):bonnet(-2.14,u)[1];
        for(let i=1;i<span.length;i++){
          const a=span[i-1],b=span[i];
          const row=(u)=>[point(u,.195,-.05),point(u,tail?.398:.30,-.012),point(u,.471),point(u,top(u))];
          const l=row(a),r=row(b);
          for(let k=0;k<3;k++)shell.quad(l[k],r[k],r[k+1],l[k+1],k===0?ink:bodyColor);
        }
        const base=tail?rear:brow;
        for(const panel of ribbon(s,tail,span,u=>base(u)-(tail?.019:.014),tail?.115:.047,.004))trim.quad(...panel,ink);
        for(const panel of lampPanels(s,tail,false))trim.quad(...panel,tail?'#c52b3a':'#f1ffff');
        if(tail){
          for(const panel of ribbon(s,true,span,u=>rear(u)-.009,.031,.018))stop.quad(...panel,'#ff3328');
          trim.quad(point(.72,.425,.006),point(.97,.431,.006),point(.96,.458,.006),point(.72,.448,.006),'#9e2131');
          trim.quad(point(1,1.025,.004),[s*.916,1.056,2.096],[s*.934,1.113,1.943],point(1,1.147,.004),ink);
          rail([point(1,1.067,.009),[s*.916,1.077,2.09],[s*.935,1.11,1.965]],.011,'#ac1824');
          rail([point(.82,1.02,.005),point(.754,.74,.006),point(.668,.56,.005),point(0,.56,.006)],.004,edge);
        }else{
          for(const panel of ribbon(s,false,[.64,.73,.8,.87,.94,1],u=>.507+.30*(u-.73),.113,.006))trim.quad(...panel,ink);
          for(const panel of ribbon(s,false,[.73,.8,.87,.94],u=>.548+.33*(u-.73),.039,.011))trim.quad(...panel,'#d6e0e2');
          trim.quad(point(.85,.366,.012),point(.94,.356,.012),point(1,.698,.012),point(.928,.649,.012),ink);
          for(const panel of ribbon(s,false,[0,.23,.46,.64],u=>.249,.149,.006))trim.quad(...panel,ink);
          for(const y of [.276,.309,.342,.375])rail([0,.23,.46,.64].map(u=>point(u,y,.009)),.004,rim);
        }
      }
    }
    for(let i=1;i<roof.length;i++){
      const pane=i<=4?glass:trim;
      pane.mesh(grid([roof[i-1],roof[i]].map(r=>cross.map(u=>canopy(r,u)))),i<=4?'#66818e':i<10?'#1e303b':'#32434e',0,0,0);
    }
    for(const row of [roof[0],roof[4],roof[10],roof.at(-1)])rail(cross.map(u=>canopy(row,u)),.012);
    const hatch=[cross.map(u=>canopy(roof.at(-1),u)),cross.map(u=>[u*.88,1.182+.042*(1-u*u),2.236+.108*(1-u*u)]),
      cross.map(u=>[u*.868,1.149+.023*(1-u*u),arc(u,true)])];
    shell.mesh(grid(hatch),bodyColor,0,0,0);
    rail(hatch[1],.012,edge);
    for(const s of [-1,1]){
      shell.quad(canopy(roof.at(-1),s),[s*.868,1.174,2.09],[s*.868,1.149,2.22],[s*.88,1.182,2.236],bodyColor);
      trim.box(0,.515,s*2.392,.464,.127,.018,ink);
    }
    trim.box(0,.24,0,1.47,.09,4.28,ink);
    // Two rows, no taxi fittings. Lettering uses a single small transparent atlas.
    for(const [z,x] of [[.13,.38],[.13,-.38],[1.075,-.465],[1.075,0],[1.075,.465]]){
      trim.mesh(oval,'#c9cccb',x,.858,z,.224,.325,.11,-.16);
      trim.mesh(oval,'#dfe3e0',x,1.179,z+.048,.117,.117,.069,-.15);
    }
    trim.box(0,.88,-.82,1.65,.122,.47,ink);trim.box(0,.924,-.528,.359,.205,.032,ink);
    trim.box(0,.897,1.61,1.53,.10,.87,ink);
    const cv=document.createElement('canvas');cv.width=512;cv.height=128;
    const g=cv.getContext('2d');g.textAlign='center';g.font='bold 39px Arial';
    for(let i=0;i<2;i++){
      g.fillStyle=i?'#ffcc47':'#f5f6ed';g.fillRect(i*256,0,256,64);g.fillStyle='#16212a';g.fillText('MY  2025',128+256*i,47);
    }
    g.fillStyle='#dedfe0';g.font='bold 36px Arial';g.fillText('T       E       S       L       A',256,109);
    const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const letters=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.4});
    function label(y,z,w,h,uv){
      const geo=new T.PlaneGeometry(w,h);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      const part=new T.Mesh(geo,letters);part.position.set(0,y,z);if(z<0)part.rotation.y=Math.PI;car.add(part);
    }
    label(.515,-2.403,.437,.108,[0,1,.499,1,0,.51,.499,.51]);
    label(.515,2.403,.437,.108,[.501,1,1,1,.501,.51,1,.51]);
    label(1.076,2.407,.81,.079,[0,.49,1,.49,0,0,1,0]);
    const skin=shell.finish('亮黑車身');skin.material=paint(true);
    const windows=glass.finish('隔熱玻璃');
    windows.material=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.77,depthWrite:false,side:T.DoubleSide,shininess:65,specular:0x748391});
    window.HKCityFinish?.vehicle(windows.material,'glass');
    const brakes=stop.finish('回收及煞車燈');brakes.material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});brakes.visible=false;
    car.add(skin,windows,trim.finish('全景玻璃頂及外飾'),brakes,createBonnet());
    return HKCrownComfort.fitRunningGear(Parts,car,brakes,axes,false,{halfTrack:.818,scale:radius/.305,crossflow:true,regenLights:true});
  }
  return {create,createBonnet,lampPanels};
})();
