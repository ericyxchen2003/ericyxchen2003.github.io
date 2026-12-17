// Port silhouettes and closer fittings share the same cell lifetime as the rest of the city.
window.HKStonecuttersModels=(()=>{
  const T=THREE,material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const shades=new Map(),containers=['#89493e','#436577','#615e4d','#a75b49','#647e73','#afa896','#3a6570','#80634e'];
  function tint(code){if(!shades.has(code))shades.set(code,new T.Color(code));return shades.get(code);}
  let yardMaterial;
  function containerMaterial(){
    if(yardMaterial)return yardMaterial;
    if(typeof document==='undefined')return material;
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d');
    for(let row=0;row<8;row++)for(let col=0;col<8;col++){
      const x=col*32,y=row*32,hash=((row*937+col*1217+83)*(col*11+row*17+41))>>>2;
      ctx.fillStyle=containers[hash%containers.length];ctx.fillRect(x,y,32,32);
      ctx.fillStyle='rgba(255,249,229,.12)';
      for(let i=3;i<31;i+=3)ctx.fillRect(x+i,y+2,1,28);
      ctx.fillStyle='rgba(26,31,29,.38)';ctx.fillRect(x,y,32,1);ctx.fillRect(x,y,1,32);
      ctx.fillStyle='rgba(248,230,201,.32)';ctx.fillRect(x+2,y+3,4,2);
    }
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
    tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
    yardMaterial=new T.MeshLambertMaterial({map:tex,vertexColors:true});
    return yardMaterial;
  }
  // Facings use the same district sign atlas as the shopfronts. One label
  // per site in nearby cells only, with no per-sign textures or frame work.
  const boards={
    terminal:['八號貨櫃碼頭','CONTAINER TERMINAL 8','#075662'],
    east:['八號東貨櫃碼頭','CONTAINER TERMINAL 8 EAST','#22567b'],
    west:['八號西貨櫃碼頭','CONTAINER TERMINAL 8 WEST','#075860'],
    dock:['政府船塢','GOVERNMENT DOCKYARD','#2b5371'],
    treatment:['昂船洲污水處理廠','STONECUTTERS ISLAND SEWAGE TREATMENT WORKS','#146354'],
    north:['西北九龍基本污水處理廠','NORTH WEST KOWLOON PRELIMINARY TREATMENT WORKS','#146354'],
    cargo:['昂船洲公眾貨物裝卸區','STONECUTTERS ISLAND PUBLIC CARGO WORKING AREA','#224d6a'],
    chi:['志昂路貨物裝卸區','CHI NGONG ROAD • CARGO HANDLING AREA','#20666c']
  };
  const floating=new Set(['carrier','lighter','workboat']);
  const fronts=HKPortScenery.filter(([kind])=>kind==='gate'||kind==='stop');
  function atEntrance(x,z){
    return fronts.some(([kind,px,pz,a])=>{
      const dx=x-px,dz=z-pz;
      if(Math.abs(dx)>15||Math.abs(dz)>15)return false;
      return Math.abs(dx*Math.cos(a)+dz*Math.sin(a))<(kind==='gate'?8.5:3.6)&&Math.abs(dz*Math.cos(a)-dx*Math.sin(a))<10;
    });
  }
  function register(stream){
    for(const feature of HKPortScenery){
      const [kind,x,z]=feature,cell=stream.bucket(x,z);
      (cell.port??=[]).push(feature);
      if(kind.endsWith('Tower'))cell.half=Math.max(cell.half,510);
      if(kind==='carrier')cell.half=Math.max(cell.half,135);
    }
  }
  function draw(cell,group,height,Batch,far,signs){
    if(!cell?.port?.length)return;
    const mesh=new Batch(),lit=new Batch(),yard=new Batch();
    let hasYard=false;
    for(const [kind,x,z,angle,seed=0,tips] of cell.port){
      const ca=Math.cos(angle),sa=Math.sin(angle),base=floating.has(kind)?-.62:height(x,z);
      const at=(u,y,v)=>[x+ca*u-sa*v,y+base,z+sa*u+ca*v];
      function sign(u,y,v,w,h,zh,en,bg,ink){
        if(!far&&signs)HKTsimModels.geometry.label(signs,{at},u,y,v,w,h,zh,en,bg,ink);
      }
      function face(a,b,c,d,shade,light=false){(light?lit:mesh).quad(at(...a),at(...b),at(...c),at(...d),tint(shade));}
      function box(u,y,v,w,h,l,shade,light=false){
        const a=u-w/2,b=u+w/2,c=v-l/2,d=v+l/2,t=y+h;
        face([a,y,c],[a,t,c],[b,t,c],[b,y,c],shade,light);face([a,y,d],[b,y,d],[b,t,d],[a,t,d],shade,light);
        face([a,y,c],[a,y,d],[a,t,d],[a,t,c],shade,light);face([b,y,c],[b,t,c],[b,t,d],[b,y,d],shade,light);
        face([a,t,c],[a,t,d],[b,t,d],[b,t,c],shade,light);
        if(y>0&&!light&&!far)face([a,y,c],[b,y,c],[b,y,d],[a,y,d],shade);
      }
      function ring(u,v,y0,y1,r0,r1,shade,light=false,n=far?10:20){
        for(let i=0;i<n;i++){
          const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
          face([u+r0*Math.cos(a),y0,v+r0*Math.sin(a)],[u+r1*Math.cos(a),y1,v+r1*Math.sin(a)],
               [u+r1*Math.cos(b),y1,v+r1*Math.sin(b)],[u+r0*Math.cos(b),y0,v+r0*Math.sin(b)],shade,light);
        }
      }
      // Square tube in local space. Keep one constant cross-section along a
      // stay, even when its sleeve is shorter than a metre.
      function beam(a,b,r,shade,light=false){
        const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],flat=Math.hypot(dx,dz),len=Math.hypot(flat,dy);
        if(len<.001)return;
        const s=flat?dx/flat:1,c=flat?dz/flat:0,f=r*dy/len,h=r*flat/len;
        const pt=(p,m,n)=>[p[0]+m*c*r-n*f*s,p[1]+n*h,p[2]-m*s*r-n*f*c];
        let l=pt(a,1,1),k=pt(b,1,1);
        for(const [m,n] of [[-1,1],[-1,-1],[1,-1],[1,1]]){
          const q=pt(a,m,n),v=pt(b,m,n);
          face(l,k,v,q,shade,light);l=q;k=v;
        }
      }
      function windows(u,y,v,w,h,count,side=1){
        const left=u-w/2,step=w/count;
        box(u,y,v,w,h,.14,'#335568');
        if(far){
          box(u,y+h*.2,v+side*.08,w*.72,h*.47,.035,'#876c43',true);return;
        }
        for(let i=0;i<count;i++){
          const edge=left+i*step;
          box(edge,y-.025,v+side*.09,.13,h+.05,.14,'#b5c2bd');
          const d=v+side*.079;
          face([edge+.08,y+h*.62,d],[edge+step-.05,y+h*.62,d],[edge+step-.05,y+h,d],[edge+.08,y+h,d],'#6b878e');
          if((i+Math.floor(y*2))%4!==1)box(edge+step/2,y+.12,d+side*.02,step-.22,h-.24,.02,i%3?'#cea76c':'#9cc1bf',true);
        }
        box(u,y-.13,v+.04*side,w+.25,.15,.43,'#c2c5b9');
      }
      function hall(u,v,w,l,h,wall,roof){
        box(u,-1.4,v,w,h+1.4,l,wall);
        for(const side of [-1,1]){
          const edge=v+side*l/2;
          face([u-w/2-.35,h,edge],[u+w/2+.35,h,edge],[u+w/2+.35,h+2.5,v],[u-w/2-.35,h+2.5,v],roof);
          const e=u+side*w/2;
          face([e,h,v-l/2],[e,h,v+l/2],[e,h+2.5,v],[e,h+2.5,v],wall);
          box(u,h-.42,edge,w+.5,.49,.85,roof);
          windows(u,h*.68,edge+side*.11,w*.86,h*.15,Math.ceil(w/3),side);
          if(far)continue;
          for(let i=-1;i<=1;i++){
            const a=u+i*w*.302;
            box(a,0,edge+side*.14,w*.239,h*.54,.32,'#354953');
            box(a,.1,edge+side*.32,w*.216,h*.49,.15,'#758688');
            for(let j=1;j<6;j++)box(a,j*.08*h,edge+side*.42,w*.216,.09,.09,'#536565');
            box(a,h*.55,edge+side*.72,w*.26,.24,1.58,roof);
            box(a,h*.533,edge+side*.95,1.8,.12,.48,'#ffd990',true);
            box(a,h+1.49,v+side*l*.23,w*.19,.12,.72,'#d9e5df');
          }
        }
      }
      // Set the apron just above the sampled ground, with room for drainage
      // strips. Low plinths hide the step down to the surrounding terrain.
      function forecourt(width,v,depth,bays){
        box(0,-1.24,v+depth/2,width,1.57,depth,'#9b9d96');
        if(far)return;
        for(const m of [-1,1]){
          box(m*(width/2-.42),.33,v+depth/2,.26,.035,depth,'#d4b36e');
          box(m*(width/2-.78),.33,v+depth/2,.18,.04,depth,'#6a706d');
        }
        for(let j=0;j<=bays;j++){
          const u=width*(j/bays-.5)*.91;
          box(u,.33,v+depth*.38,.105,.029,depth*.72,'#e9e2c8');
          if(!(j%2)){
            box(u,.34,v+1.09,.34,1.1,.34,'#d5ac41');
            box(u,1,v+1.09,.38,.2,.38,'#434444');
          }
        }
        box(0,.33,v+depth*.82,width*.9,.02,.19,'#e9e2c8');
      }
      if(kind.endsWith('Tower')){
        // All heights in mPD; the two tower foundations sit at different levels.
        const spire=(a,b,r,s,c,light=false)=>ring(0,0,a-base,b-base,r,s,c,light);
        spire(0,19,10,9.6,'#989689');spire(19,23,9.6,7.2,'#b0ada3');
        spire(23,84,7.2,5.28,'#b8b9b0');spire(84,175,5.28,5.62,'#c6c8c2');
        spire(175,285,5.62,4.3,'#c4d0d3');spire(285,297,4.3,4.1,'#6c8999');
        spire(297,298,4.16,3.9,'#d4dddf');spire(298,298.05,3.9,0,'#98a4a7');
        for(const [y,r] of [[23,7.25],[84,5.32],[175,5.7],[284.7,4.4],[296.5,4.21]]){
          spire(y,y+.59,r,r,'#78898d');
          spire(y+.6,y+1,r,r,'#ffd48d',true);
        }
        spire(285.5,296.4,4.35,4.18,'#d8e9ff',true);
        if(!far){
          for(let j=0;j<16;j++){
            const a=j*Math.PI/8,p=Math.cos(a),q=Math.sin(a);
            beam([4.39*p,285-base,4.39*q],[4.2*p,297-base,4.2*q],.088,'#4c6069');
          }
          for(let i=1;i<18;i++){
            const y=175+6*i,r=5.66-(y-175)*.012;
            spire(y,y+.17,r,r,'#84999f');
          }
        }
        box(0,298-base,0,.83,1.65,.83,'#ff5235',true);
        let tip=0;
        for(const side of [-1,1])for(const toward of [-1,1]){
          let rim;
          for(let i=1;i<=28;i++){
            const [u,y,v]=tips[tip++],level=y-base;
            const head=[toward*3,180-base+i*3.65,side*2.4],foot=[u,level,v];
            beam(head,foot,far?.235:.164,'#e7e8e2');
            const next=[u,level-2.34,v];
            if(rim){
              beam(rim,next,.49,'#768892');
              if(!far)beam([rim[0],rim[1]+.55,rim[2]],[u,level-1.79,v],.115,'#d1b280',true);
            }
            rim=next;
            if(far&&i%2)continue;
            beam([u,level-2.34,0],next,.59,'#839497');
            if(!far){
              const len=Math.hypot(u-head[0],level-head[1],v-head[2]);
              const point=m=>foot.map((n,j)=>n+(head[j]-n)*m/len);
              box(u,level-2.87,v,1.36,3.25,1.26,'#a3b2b3');
              beam(foot,point(5.3),.39,'#66777d');
              beam(point(4.75),point(5.45),.42,'#d0d7d3');
              beam(point(len-5),head,.345,'#657a83');
              box(u,level+.42,v,1.07,.18,1.1,'#ffce79',true);
            }
          }
        }

      }else if(kind==='crane'){
        // A pair of sea-side portal legs, backstays, luffing boom and trolley.
        // The orange spreader clears all rows of the ship underneath.
        const id=Math.round((x+4810)/115),paint=id<5?'#297579':'#327085',steel='#6a9d9c',warn='#dc853c';
        const raised=id===0||id===3||id===8,boom=raised?-33:-61,end=raised?88:46;
        for(const u of [-9.5,9.5]){
          for(const v of [-12,15]){
            box(u,0,v,3.5,2.5,8,'#424d51');box(u,2.4,v,3.35,1,8,warn);
            beam([u,3,v],[u,46,v>0?12:-9],1.18,paint);
            if(!far)for(const j of [-2.7,0,2.7])box(u,-.3,v+j,3.68,1.05,1.5,'#33393d');
          }
          beam([u,7,15],[u,34,-10],.52,steel);beam([u,7,-11],[u,34,13],.52,steel);
          beam([u,46,34],[u,46,-10],1.48,paint);beam([u,46,-10],[u,end,boom],1.45,paint);
          beam([u,47,-10],[u,74,1],1.12,steel);beam([u,74,1],[u,47,12],1.09,paint);
          for(const t of [.6,.97])beam([u,74,1],[u,47+t*(end-46),-10+(boom+10)*t],.28,'#466973');
          beam([u,74,1],[u,47,32],.36,steel);
          if(!far){
            for(let i=0;i<12;i++){
              const step=j=>[u,47.4+j*(end-46)/12+(j%2)*1.35,-10+j*(boom+10)/12];
              beam(step(i),step(i+1),.155,steel);
            }
            beam([u,48.75,-10],[u,end+2.75,boom],.16,steel);
            beam([u,48.2,-9],[u,48.2,34],.135,'#c1cfc9');
          }
          box(u,73.8,1,2.6,.88,2.6,warn);
          box(u,74.7,1,1.1,.65,1.1,'#ff6846',true);
          box(u,end-.7,boom,3.22,2.22,2.8,warn);
          box(u,end-.81,boom,2,.23,2,'#ffe4b1',true);
        }
        for(const [h,v] of [[46,-10],[46,12],[74,1],[end,boom],[31,13]])box(0,h-1,v,19,1.72,1.9,paint);
        box(0,47.45,22,21,6,14,'#e4e0cf');
        box(0,53.45,22,22,.44,15,paint);
        box(0,49,29.12,17,2.3,.32,paint);
        sign(0,50.2,29.33,14,2.24,'CT 8   •   '+String(id+1).padStart(2,'0'),'',paint);
        const v=raised?3:-42,hook=raised?32:26+(id%3)*3;
        box(0,42,v,21,2.6,4,'#416c72');box(7,38,v,3.1,4,3.8,'#f0bc6d');
        box(7,39,v,3.2,1.92,4,'#244952');
        for(const u of [-5,5])beam([u,42,v],[u,hook,v],.12,'#39484a');
        box(0,hook-1,v,13,1.2,3,'#d58d3b');box(0,44,25,7,.5,2,'#ffd8a3',true);
        if(!far){
          for(let n=0;n<6;n++)box(-8+n*3.1,48,14.91,2.3,2,.45,'#516c78');
          for(const z of [-11,14])for(const u of [-8,8])box(u,30,z,2.4,.55,1.75,'#ffe5b6',true);
        }
      }else if(kind==='gate'){
        const [cn,en,paint]=boards[seed];
        const top=['terminal','east','west','chi','cargo'].includes(seed)?5.95:4.95;
        const pad=.38;
        function grade(u,v){
          const [px,,pz]=at(u,0,v);
          return height(px,pz)-base;
        }
        // Short paved threshold and stepped palisades. Runs are pre-clipped
        // against the road, adjacent bus shelter and viaduct supports.
        const lip=pad+.124;
        for(let u=-7;u<7;u+=2){
          const end=a=>[a,grade(a,4.44)+.07,4.44];
          face([u,lip,1.78],[u+2,lip,1.78],end(u+2),end(u),'#aead9f');
          if(!far)beam([u,lip,1.78],end(u),.018,'#86877f');
        }
        for(const side of [-1,1]){
          const panels=tips[side<0?0:1];
          for(let j=0;j<panels;j++){
            const u=(7.2+j*3)*side,y=grade(u,0);
            box(u,y-.68,0,3.01,1.63,.45,'#a4a799');
            box(u,y+.95,0,3.06,.16,.57,'#c9c7ba');
            box(u+1.5*side,y-.44,0,.26,3.02,.35,paint);
            box(u,y+2.35,0,3,.11,.13,paint);
            if(!far)for(let k=-4;k<=4;k++)box(u+k*.33,y+1.1,0,.056,1.26,.076,'#446267');
          }
        }
        box(0,-2.8,-.52,15.85,2.8+pad,4.62,'#848881');
        box(0,pad,-.5,15.85,.12,4.6,'#999b93');
        for(const m of [-1,1]){
          box(m*6.8,pad,0,.76,top-1.59,1.17,'#dde0d8');
          box(m*6.8,pad,0,.84,1.29,1.26,paint);
          if(!far)for(let j=0;j<3;j++)box(m*6.8,pad+.2+j*.39,.64,.82,.15,.04,'#ffd055');
        }
        box(0,pad+top-1.64,-.54,15,.31,3.79,'#637277');
        box(0,pad+top-1.4,1.09,15,1.88,.62,paint);
        sign(0,pad+top-.46,1.418,cn.length>=9?12.7:9.3,1.78,cn,en,paint);
        box(0,pad+top+.48,-.58,15.35,.18,4.3,'#e8ece6');
        box(0,pad+top-1.78,.79,11.5,.16,.38,'#f9e2b0',true);
        if(far)continue;
        for(let i=-4;i<=4;i+=2)box(i,pad+.2,-1.85,.09,2.2,.1,'#68797a');
        for(let i=-24;i<=24;i++)box(i*.25,pad+.18,-1.86,.035,1.94,.044,'#798c91');
        for(const y of [.37,2.05])box(0,pad+y,-1.86,12.6,.1,.1,'#69797c');
        box(-4.41,pad,.15,3.17,3.09,2.74,'#d1d5cc');
        box(-4.41,pad+1.13,.15,3.24,1.19,2.8,'#285064');
        box(-4.41,pad+1.14,1.56,2.86,1.11,.035,'#b49d71',true);
        box(-4.41,pad+2.99,.22,3.63,.25,3.31,paint);
        for(const u of [-5.92,-4.39,-2.9])box(u,pad+1,1.61,.083,1.52,.09,'#e8e6d7');
        for(const u of [-2.27,2.06,6]){
          box(u,pad+.08,1.26,.28,.91,.28,'#edb439');
          for(const j of [.27,.61])box(u,pad+j,1.26,.295,.16,.295,'#2d383e');
        }
        for(const u of [-.48,3.46]){
          box(u,pad+.139,.04,.13,.016,3.4,'#fbe3a3');
          box(u+1.02,pad+.138,1.09,1.9,.016,.16,'#fbe3a3');
        }
        for(const u of [.1,4])box(u,pad+top-1.42,1.422,.26,.16,.04,'#e56e56',true);
      }else if(kind==='stop'){
        const paint='#146951';
        box(0,-.56,0,5.9,.74,1.84,'#acafa5');
        for(const u of [-2.54,2.54])box(u,.18,-.45,.12,2.68,.12,'#5d7771');
        box(0,2.8,0,5.88,.21,1.93,paint);
        box(0,2.77,.64,4.25,.1,.4,'#efe2bc',true);
        box(-1.04,.58,-.19,2.78,.12,.46,'#507b74');
        if(!far){
          for(const u of [-2.11,-.06])box(u,.17,-.19,.16,.44,.18,'#6c7375');
          box(1.73,.23,.14,.12,2.62,.12,'#728784');
          box(1.73,1.08,.19,1.04,1.44,.15,'#f8f3df');
          sign(1.73,2.15,.28,1.02,.56,seed,'',paint);
          sign(-.46,2.63,.99,3.99,.61,seed==='87A'?'昂運路  87A':'政府船塢  44M','',paint);
          for(let j=0;j<5;j++)box(1.73,1.23+j*.11,.28,.83,.038,.01,'#738a86');
        }

      }else if(kind==='yard'){
        hasYard=true;
        // The atlas gives each 40-foot box its own roof and end panels. Joined
        // boxes share a shell, so storage rows need only a few faces at distance.
        const white=tint('#ffffff'),cols=far?4:2;
        for(let col=0;col<4;col+=cols){
          const a=(col-2)*12.3+.12,b=a+cols*12.3-.24;
          const tier=1+((seed>>((col+2)%8))%4),y=tier*2.59+.12;
          const c=-3.8,d=3.8,u=(seed%8+col)/8,v=((seed>>4)%8)/8;
          const side=[u,v,u+cols/8,v+tier/8],end=[u,v,u+3/8,v+tier/8];
          yard.quad(at(b,.12,c),at(a,.12,c),at(a,y,c),at(b,y,c),white,side);
          yard.quad(at(a,.12,d),at(b,.12,d),at(b,y,d),at(a,y,d),white,side);
          yard.quad(at(a,.12,c),at(a,.12,d),at(a,y,d),at(a,y,c),white,end);
          yard.quad(at(b,.12,d),at(b,.12,c),at(b,y,c),at(b,y,d),white,end);
          yard.quad(at(a,y,d),at(b,y,d),at(b,y,c),at(a,y,c),white,[u,v,u+cols/8,v+3/8]);
        }
      }else if(kind==='cargo'){
        const rows=4;
        if(far){
          for(let j=0;j<rows;j++)box((j-(rows-1)/2)*12.6,.1,0,12.15,2.65*(1+(seed+j)%3),8.8,containers[(seed+3*j)%containers.length]);
          continue;
        }
        for(let j=0;j<rows;j++)for(let k=0;k<3;k++){
          const levels=1+(j*7+k*3+seed)%4;
          for(let n=0;n<levels;n++){
            const u=(j-(rows-1)/2)*12.6,v=(k-1)*3.15;
            box(u,.10+n*2.65,v,12.15,2.54,2.48,containers[(seed+3*j+5*k+n)%containers.length]);
            if(!far&&n===levels-1)box(u+5.5,n*2.65+.30,v+1.25,.13,2.1,.04,'#b2b0a7');
          }
        }
      }else if(kind==='mast'){
        box(0,0,0,1.9,.9,1.9,'#989990');
        beam([0,.9,0],[0,28,0],.21,'#929791');
        for(const u of [-1.15,1.15])for(const v of [-.75,.75]){
          box(u,27.7,v,1.5,.65,1.1,'#5f6b69');
          box(u,27.6,v,1.55,.18,1.16,'#ffe2ac',true);
        }
      }else if(kind==='berth'){
        // Coping stones, black fenders and mooring bollards at the waterline.
        const span=seed,posts=Math.round(span/12);
        box(0,-5.6,.27,span,5.86,1.58,'#727874');
        box(0,.26,.36,span,.28,1.96,'#c7bdab');
        for(let i=0;i<posts;i++){
          const u=span*((i+.5)/posts-.5);
          box(u,-3.39,-.81,1.46,3.38,.65,'#2d3839');
          box(u,.54,.36,1.22,.4,.83,'#ebae37');
          box(u,.94,.36,1.5,.22,.99,'#4b5050');
          if(far)continue;
          box(u,-3.02,-1.18,1.86,2.56,.26,'#394045');
          for(const s of [-1,1])box(u+2.3*s,.19,-.66,2.3,.38,.12,'#efc26b');
          if(i===0){
            box(u+1.9,.54,.55,.18,2.64,.18,'#51565b');
            box(u+1.9,3.18,.55,.55,.21,.46,'#ffe3ad',true);
          }
        }
      }else if(kind==='dock'){
        forecourt(70,22.9,12,9);
        // Three interconnected repair bays, rail crane and roof monitors.
        for(let i=-1;i<=1;i++){
          const u=i*23.4;
          hall(u,0,23,46,i?14:16,'#d7d6c7','#59858e');
          box(u,15.45+(i?0:2),0,21,1,4.9,'#80969b');
          box(u,16.45+(i?0:2),0,21.4,.25,5.48,'#b9c7bf');
          for(const v of [-18,-9,0,9,18]){
            if(!far)box(u+11.54,-.3,v,.38,14,.58,'#507783');
          }
        }
        sign(0,13.93,23.46,18.7,2.75,'海事處政府船塢','GOVERNMENT DOCKYARD','#1b506f');
        for(const u of [-32,32]){
          box(u,0,-26,1,20,1.55,'#e4a444');
          beam([u,14,-26],[u*.82,20,-26],.38,'#d89539');
        }
        box(0,19.9,-26,67,1.6,1.71,'#e4aa4f');
        box(-14,18.52,-26,5,1.5,2,'#3e595d');
        beam([-14,19,-26],[-14,12,-26],.1,'#414340');
        box(-14,11.8,-26,2,.47,1,'#ffaf39');
      }else if(kind==='quayOffice'||kind==='admin'||kind==='survey'){
        const port=kind==='quayOffice',chart=kind==='survey',w=chart?31:45,l=chart?14:19;
        forecourt(w,l/2-.1,7,8);
        const count=port?7:chart?3:4,paint=port?'#1a697c':chart?'#295775':'#478270',h=4*count+3.5;
        box(0,-1,0,w,h+1,l,'#dcdccc');
        for(const m of [-1,1]){
          box(m*(w/2-.71),0,0,3.1,h+.9,l+1,paint);
          for(let j=0;j<count;j++){
            const y=j*4+4.23;
            windows(0,y,m*(l/2+.12),w-4,2.3,Math.round(w/3),m);
            box(m*(w/2+.9),y,0,.2,2,l-2,'#526f7b');
          }
        }
        box(0,h,0,w+2,.4,l+1,paint);
        box(-w*.18,h+.4,0,w*.27,3.1,l*.54,'#98a9a5');
        box(0,0,l/2,9,3.35,.66,'#364a50');
        box(0,3.4,l/2+1,13,.38,3,paint);
        box(0,3.25,l/2+1,7,.16,.68,'#ffe0aa',true);
        box(0,h-3.24,l/2+.6,w*.79,3.58,.65,paint);
        const text=port?['中遠國際大樓','COSCO-HIT']:chart?['海測樓','HYDROGRAPHIC OFFICE']:['渠務署','DRAINAGE SERVICES DEPARTMENT'];
        sign(0,h-1.44,l/2+.95,w*.68,3.1,...text,paint);
      }else if(kind==='diving'){
        forecourt(33,14.45,11,3);
        box(0,-1,0,35,14,29,'#e4d7bd');box(6,13,-4,13,5,17,'#c8b9a4');
        box(0,13,0,36,.43,30,'#a8483f');
        for(const side of [-1,1]){
          for(const y of [4.6,8.7]){
            windows(0,y,side*14.6,32,2.05,11,side);
            box(side*17.58,y,0,.22,2.1,24,'#526c7e');
            box(side*17.72,y+.37,0,.12,.72,11,'#ffe1af',true);
            for(const v of [-8,-4,0,4,8])box(side*17.78,y,v,.14,2.15,.23,'#ddd4c5');
            box(side*17.75,y-.3,0,.71,.26,28,'#d2c8af');
          }
          for(let i=-1;i<=1;i++)box(i*9,0,side*14.61,7.8,3.89,.28,'#4a5959');
          box(side*15.64,0,14.8,.66,13,.66,'#b04436');
        }
        box(0,3.68,15.38,32,.38,2.73,'#b04436');box(0,-.64,17,32,.86,5,'#b9b6ac');
        box(0,10.95,14.85,32,1.95,.44,'#973b34');
        sign(0,11.94,15.09,17,1.93,'消防處潛水基地','FIRE SERVICES • DIVING BASE','#973b34');
        for(let i=0;i<9;i++)box(-12,13.5+i*.45,3,.91,.24,.95,i%2?'#cf4942':'#faf3df');
      }else if(kind==='plant'){
        // Covered banks step down to the flat reclaimed ground west of the hill.
        box(0,-2,0,110,3.2,78,'#adad9d');
        for(const v of [-26,0,26]){
          box(0,1.2,v,106,2.96,22.6,'#a4ac9b');
          for(let j=-3;j<=3;j++){
            const u=j*14.8;
            box(u,4.16,v,14.1,.75,21.8,'#4f867c');
            if(far)continue;
            for(const s of [-1,1]){
              face([u+s*6.95,4.91,v-10.85],[u+s*6.95,4.91,v+10.85],[u,6.3,v+10.85],[u,6.3,v-10.85],'#85aaa1');
              if(s===1)for(const m of [-10.85,10.85])face([u-7,4.91,v+m],[u+7,4.91,v+m],[u,6.3,v+m],[u,6.3,v+m],'#56897d');
            }
            box(u,6.26,v,.34,.24,21.9,'#d7dfd6');
          }
          for(const side of [-1,1]){
            box(0,4.2,v+side*11.12,106,.9,.42,'#c7cebb');
            if(!far)box(0,5.1,v+side*11.12,106,.19,.28,'#e6b340');
          }
        }
        for(const i of [-1,1]){
          box(i*48,5.5,0,3,2.3,75,'#e3e5d5');
          for(const v of [-24,0,24]){
            box(i*48,1,v,2,4.6,2,'#b0b5ad');
            box(i*48,7.9,v,2,.29,2,'#ffdeb1',true);
          }
        }
      }else if(kind==='pump'||kind==='secondary'){
        const pump=kind==='pump',r=pump?15:10;
        hall(0,11,pump?57:40,16,pump?18:12,'#cad0bb','#5c8b83');
        for(const u of [-r,r]){
          ring(u,-7,-1,9,r*.78,r*.78,'#9aa8a5');
          ring(u,-7,9,10,r*.81,r*.81,'#3f827c');
          ring(u,-7,10,12,r*.81,0,'#95bfb6');
          ring(u,-7,12,13,1.3,1.3,'#425d64');
          if(!far)for(let i=0;i<10;i++){
            const a=i*Math.PI/5;
            beam([u,12,-7],[u+r*.81*Math.sin(a),10,-7+r*.81*Math.cos(a)],.096,'#d4dbcf');
          }
        }
        sign(0,11,19.32,20,2.4,pump?'主抽水站':'西北九龍基本污水處理廠',pump?'MAIN PUMPING STATION':'NORTH WEST KOWLOON','#146354');
      }else if(kind==='warehouse'){
        forecourt(47,10.91,8,6);
        hall(0,0,47,22,11,'#b9c5c6','#56788e');
      }else if(kind==='control'){
        forecourt(22,6.4,6,5);
        box(0,-1,0,22,6,13,'#dedacd');box(0,5,0,10,9,8,'#d1cfc4');
        windows(0,2,6.59,18,1.57,8);
        box(0,4.76,0,22.6,.55,13.6,'#6e9597');
        box(0,13.12,0,17.8,.98,14.4,'#cccaba');
        box(0,14,0,16,4.1,12.4,'#2d596a');box(0,18.1,0,18.2,.85,15,'#e7e2d4');
        for(const side of [-1,1]){
          windows(0,14.2,side*6.29,15.95,3.5,7,side);
          for(let j=-3;j<=3;j++)box(side*8.12,14,2*j,.28,4.1,.15,'#d7daca');
          box(side*5.12,5.43,0,.39,7.7,2,'#748b91');
          if(!far)for(let i=0;i<3;i++)box(0,14.16+i*.43,side*7.08,17.8,.075,.09,'#b9c2be');
        }
        box(0,12.8,0,16,.16,13,'#ffdfaf',true);
        box(-3,18.9,0,.38,8,.38,'#636d69');
        box(-3,26.9,0,.47,.48,.47,'#ff5e42',true);
        for(const y of [21.5,24])box(-3,y,0,3.15,.15,.18,'#6b7375');
        ring(3,0,18.8,20.1,1.72,1.72,'#f4f2de');
        ring(3,0,20.1,21.1,1.72,.02,'#e9e4ca');
        sign(0,4.07,6.61,10.2,1.09,'葵涌海上交通控制站','KWAI CHUNG CONTROL STATION','#224865');
      }else if(kind==='south'){
        // Generic distant massing against the ridge, with no access roads.
        for(let i=-1;i<=1;i++){
          box(i*41,-1,5*i,32,.99,16,'#9c9b8c');
          hall(i*41,5*i,31,15,9+i*2,'#c0bfb1','#777f73');
        }
      }else if(floating.has(kind)){
        const big=kind==='carrier',barge=kind==='lighter',l=big?179:barge?42:21,w=big?30:barge?12:6.6;
        const deck=big?8.2:barge?3.1:2.22,paint=big?'#264c61':barge?'#475c5e':'#d0d7d3';
        // Tapered bow, transom and boot stripe; use the same lighting pass
        // as the gantries. The near and distant hulls share their waterline.
        const ribs=[[-.49,.41],[-.43,.5],[.35,.5],[.46,.46],[.538,.28],[.59,0]];
        const pt=(i,h,m)=>[l*(ribs[i][0]+(h/deck-1)*Math.max(0,ribs[i][0]-.35)*.3),h,w*ribs[i][1]*m];
        for(let i=1;i<ribs.length;i++){
          for(const m of [-1,1])for(const [a,b,c] of [[-1,deck*.24,'#a6402d'],[deck*.24,deck*.91,paint],[deck*.91,deck,'#d6cdb1']])
            face(pt(i-1,a,m),pt(i,a,m),pt(i,b,m),pt(i-1,b,m),c);
          face(pt(i-1,deck,1),pt(i,deck,1),pt(i,deck,-1),pt(i-1,deck,-1),'#687579');
        }
        face(pt(0,-1,-1),pt(0,-1,1),pt(0,deck,1),pt(0,deck,-1),paint);
        const cabin=big?-65:barge?-14:-3,h=big?15:barge?3:2;
        box(cabin,deck,0,big?14:6,h,w*.65,'#e2decc');
        box(cabin,deck+h,0,big?16:6.7,h*.27,w*.86,'#436577');
        box(cabin,deck+h*1.27,0,big?17:7,.55,w*.92,'#e7ebdd');
        for(const m of [-1,1]){
          box(cabin,deck+h*1.07,m*w*.435,big?14:5,h*.108,.13,'#ffd490',true);
          if(big)for(let j=0;j<7;j++)box(cabin-6+2*j,deck+h,m*w*.448,.15,h*.27,.2,'#e7e6de');
        }
        if(big){
          box(cabin-11,deck,0,6,15.4,7,'#b65339');box(cabin-11,deck+15,0,6.2,3.1,7.1,'#33404a');
          for(let i=0;i<10;i++){
            const u=-50+12.41*i,tiers=2+(i*13+Math.abs(x))%4;
            // Split the load into inboard and outboard stacks, with the same
            // corrugated atlas as the shore. No per-container draw calls.
            hasYard=true;
            const white=tint('#ffffff'),a=u-6.05,b=u+6.05;
            for(let k=0;k<2;k++){
              const c=-12.41+k*12.5,d=c+12.32,n=tiers+((i+k)%2);
              const top=deck+2.59*n,uv=[i/8,k/4,(i+5)/8,k/4+n/8];
              const side=[i/8,k/4,(i+1)/8,k/4+n/8];
              yard.quad(at(a,deck,d),at(b,deck,d),at(b,top,d),at(a,top,d),white,side);
              yard.quad(at(b,deck,c),at(a,deck,c),at(a,top,c),at(b,top,c),white,side);
              yard.quad(at(a,deck,c),at(a,deck,d),at(a,top,d),at(a,top,c),white,uv);
              yard.quad(at(b,deck,d),at(b,deck,c),at(b,top,c),at(b,top,d),white,uv);
              yard.quad(at(a,top,d),at(b,top,d),at(b,top,c),at(a,top,c),white,[i/8,k/4,(i+1)/8,k/4+5/8]);
            }
          }
          box(92,deck,0,.58,9,.59,'#cfd3c1');
          if(!far)for(const m of [-1,1]){
            for(const y of [.3,1])beam([-85,deck+y,m*14.7],[79,deck+y,m*14.7],.075,'#cecfbf');
            for(let j=-85;j<=79;j+=4)box(j,deck,m*14.7,.12,1.1,.12,'#cfccb7');
            for(let j=-70;j<=76;j+=16)box(j,deck+.1,m*14.5,.7,.28,.42,'#ffe49e',true);
          }
        }else if(barge){
          box(5,deck,0,16,.73,9.2,'#949185');
          beam([1,deck,0],[1,19,0],.48,'#cfa552');
          beam([1,17,0],[18,12,0],.34,'#e0b64d');
          beam([1,19,0],[18,12,0],.11,'#524f40');
          beam([18,12,0],[18,6,0],.064,'#524f40');
          box(18,6,0,1,.37,1,'#d69736');
        }else{
          box(4,deck+.06,0,6,1.23,4,'#bbc5c5');
          for(const m of [-1,1])for(let j=-3;j<=3;j++)box(2.4*j,deck*.57,m*w*.51,.62,.95,.22,'#252f32');
        }
        const top=deck+h*1.27;
        box(cabin,top,0,.29,big?9:4,.29,'#555f61');
        box(cabin,top+(big?9:4),0,.38,.35,.38,'#ffb178',true);
      }
    }
    mesh.mesh(material,group,false,true);lit.mesh(HKModels.nightMaterial,group,false,false);
    if(hasYard)yard.mesh(containerMaterial(),group,false,true);
  }
  return {register,draw,atEntrance};
})();
