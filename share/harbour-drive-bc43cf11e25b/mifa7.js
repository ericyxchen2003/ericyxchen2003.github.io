/* Hong Kong urban MIFA 7. Metres, nose along -Z. The same bonnet is used from the driver's seat. */
window.HKMifa7=(()=>{
  'use strict';
  const T=THREE, axles=[-1.485,1.490];
  const red='#be1b2b',sill='#961626',roof='#e5e5e1',black='#22272b',chrome='#b3babd';
  // The LED brow wraps back at both corners. The main projectors sit below it.
  function noseZ(x){
    const u=Math.abs(x);
    if(u<=.65)return -2.454;
    return u<=.805?-2.454+(u-.65)*.088/.155:-2.366+(u-.805)*.176/.086;
  }
  const rearEdge=[[0,2.453],[.65,2.453],[.835,2.385],[.9,2.266]];
  function headlamp(s,lit){
    const dz=lit?.003:0;
    return [[s*.65,.922,noseZ(.65)-.009-dz],[s*.805,.941,noseZ(.805)-.009-dz],[s*.805,.956,noseZ(.805)-.009-dz],[s*.65,.936,noseZ(.65)-.009-dz]];
  }
  // Use the same folds as the hatch. A single chord sinks through the
  // outer skin at x=.65, hiding the brake and running lights at night.
  function lampPanels(s,tail,lit){
    if(!tail)return [headlamp(s,lit)];
    const edge=[[.55,rearEdge[0][1]],...rearEdge.slice(1)];
    const pt=([x,z],hi)=>[s*x,1.013+.049*(x-.55)+(hi?.03:0),z+(lit?.011:.006)];
    return edge.slice(1).map((b,i)=>[pt(edge[i],false),pt(b,false),pt(b,true),pt(edge[i],true)]);
  }
  function createBonnet(){
    const geo=new T.BufferGeometry(),p=[],ix=[];
    const slices=[[-2.437,.76,.950],[-2.33,.831,1.000],[-2.08,.872,1.052],[-1.61,.895,1.086],[-1.35,.891,1.101],[-1.16,.84,1.072]];
    for(const [z,w,y] of slices)for(const u of [-1,-.90,-.77,0,.77,.90,1])
      p.push(w*u,y+.032*(1-u*u)+(Math.abs(u)===.77?.012:0),z+.094*u*u);
    for(let j=0;j<slices.length-1;j++)for(let i=0;i<6;i++){const a=j*7+i;ix.push(a,a+7,a+1,a+1,a+7,a+8);}
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();
    const paint=new T.MeshPhongMaterial({color:red,specular:0x4b3133,shininess:58,side:T.DoubleSide});
    window.HKCityFinish?.vehicle(paint,'paint');
    return new T.Mesh(geo,paint);
  }
  function create(Parts){
    const car=new T.Group();car.name='MAXUS MIFA 7 · 市區電動的士';
    const body=new Parts(),trim=new Parts(),glass=new Parts(),stops=new Parts(),marks=HKCrownComfort.markings(true,true);
    const oval=new T.SphereGeometry(1,18,12);
    const sections=[[-2.454,.654,.946],[-2.366,.808,.97],[-2.19,.892,1.018],[-1.64,.933,1.085],[-1.31,.940,1.103],
      [-.62,.9425,1.111],[.80,.9425,1.123],[1.17,.940,1.139],[1.95,.926,1.151],[2.27,.902,1.147],[2.39,.829,1.129],[2.453,.65,1.113]];
    function profile(z){
      let i=1;while(i<sections.length-1&&z>sections[i][0])i++;
      const a=sections[i-1],b=sections[i],t=(z-a[0])/(b[0]-a[0]);
      return [a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
    }
    function rail(batch,pts,r,tint){for(let i=1;i<pts.length;i++)batch.beam(pts[i-1],pts[i],r,tint);}
    const stations=new Set(sections.map(p=>p[0]));
    for(const axle of axles)for(let j=0;j<=24;j++)stations.add(axle+.378*Math.cos(j*Math.PI/24));
    const zs=[...stations].sort((a,b)=>a-b);
    for(const s of [-1,1]){
      function flank(z){
        const [w,y]=profile(z),d=Math.min(...axles.map(a=>Math.abs(z-a)));
        const low=d<=.378?.34+Math.sqrt(Math.max(0,.378**2-d*d)):.252;
        return [[s*(w-.052),low,z],[s*(w-.030),Math.max(low+.012,.329),z],[s*(w-.018),Math.max(low+.022,.423),z],
          [s*w,Math.max(low+.027,.786),z],[s*(w-.009),y-.041,z],[s*(w-.029),y,z]];
      }
      for(let j=1;j<zs.length;j++){
        const a=flank(zs[j-1]),b=flank(zs[j]);
        for(let k=0;k<5;k++)body.quad(a[k],b[k],b[k+1],a[k+1],k===0?black:k===1?sill:red);
        const inset=p=>[p[0]-s*.105,p[1],p[2]];trim.quad(a[0],b[0],inset(b[0]),inset(a[0]),black);
      }
      // Shoulder rail, front door and sliding door; the rear quarter light has a stepped sill.
      const side=(z,y,w)=>[s*w,y,z];
      const base=[side(-1.34,1.10,.90),side(-.659,1.627,.819),side(-.492,1.680,.813),side(1.75,1.676,.806),side(2.055,1.622,.804),
        side(2.29,1.235,.862),side(2.295,1.157,.885),side(1.23,1.144,.906),side(1.12,1.176,.910),side(-.93,1.146,.915)];
      // Fan triangles are restricted to each convex pane; pillars remain opaque on both sides.
      const pane=(points,batch,color)=>{for(let i=1;i<points.length-1;i++)batch.tri(points[0],points[i],points[i+1],color);};
      const at=(z,top)=>side(z,top?1.681:1.162,top?.812:.913);
      const waist=[base[0],base[9],at(-.04,false),at(1.095,false),base[8],base[7],base[6]];
      for(let i=1;i<waist.length;i++){
        const a=waist[i-1],b=waist[i],shoulder=p=>{const [w,h]=profile(p[2]);return [s*(w-.029),h-.003,p[2]]};
        body.quad(a,b,shoulder(b),shoulder(a),red);
      }
      const bTop=at(-.079,true),bLow=at(-.039,false),cTop=at(1.014,true),cLow=at(1.095,false);
      pane([base[0],base[1],base[2],bTop,bLow,base[9]],glass,'#7794a2');
      pane([bLow,bTop,cTop,cLow],glass,'#374951');
      pane([cLow,cTop,base[3],base[4],base[5],base[6],base[7],base[8]],glass,'#304048');
      rail(trim,[base[0],base[9],base[8],base[7],base[6]],.011,chrome);
      rail(trim,[bTop,bLow],.024,black);rail(trim,[cTop,cLow],.018,black);
      rail(trim,[base[5],base[6]],.018,black);
      for(const seam of [[[-.99,1.13],[-1.02,.85],[-.97,.40]],[[-.04,1.156],[-.02,.85],[-.005,.371]],[[1.09,1.147],[1.14,.83],[1.05,.69],[.99,.37]]]){
        rail(trim,seam.map(([z,y])=>side(z,y,y>.86?.932:.944)),.0036,'#862132');
      }
      for(const z of [-.21,.13])trim.box(s*.944,1.001,z,.008,.019,.122,'#922132');
      rail(trim,[side(.95,.977,.942),side(1.84,.99,.929)],.0048,'#842636');
      marks.place('doors',s*.945,.886,-.531,.226,.209,s*Math.PI/2);
      trim.beam(side(-.93,1.152,.91),side(-.91,1.18,1.027),.023,black);
      trim.mesh(oval,black,s*1.033,1.211,-.90,.105,.065,.096);
      trim.box(s*1.035,1.212,-.826,.151,.077,.012,'#a2b7bc');
      rail(body,[base[0],base[1],base[2],base[3],base[4]],.034,roof);
      rail(trim,[base[2],base[3],base[4]],.010,black);
    }
    // Deep wraparound windscreen, floating silver roof, transverse tailgate and spoiler.
    const roofRows=[[-.661,.773,1.654],[-.52,.804,1.699],[-.22,.827,1.732],[1.37,.826,1.737],[1.79,.818,1.724],[2.06,.799,1.69],[2.155,.764,1.655]];
    const dome=(row,u)=>[row[1]*u,row[2]+.019*(1-u*u),row[0]+(row[0]<0?.053:-.025)*u*u];
    for(let j=1;j<roofRows.length;j++)for(const [l,r] of [[-1,-.8],[-.8,0],[0,.8],[.8,1]])
      body.quad(dome(roofRows[j-1],l),dome(roofRows[j],l),dome(roofRows[j],r),dome(roofRows[j-1],r),roof);
    for(const s of [-1,1])for(let j=1;j<roofRows.length;j++){
      const a=dome(roofRows[j-1],s),b=dome(roofRows[j],s);
      body.quad(a,b,[b[0],b[1]-.036,b[2]],[a[0],a[1]-.036,a[2]],roof);
    }
    const wind=[[-.893,1.10,-1.33],[.893,1.10,-1.33],[.783,1.666,-.633],[-.783,1.666,-.633]];
    glass.quad(...wind,'#697f89');rail(trim,[...wind,wind[0]],.014,black);
    const back=[[-.865,1.16,2.355],[.865,1.16,2.355],[.783,1.644,2.085],[-.783,1.644,2.085]];
    body.quad([-.865,1.154,2.355],[.865,1.154,2.355],[.65,1.153,2.453],[-.65,1.153,2.453],red);
    glass.quad(...back,'#42555d');rail(trim,[...back,back[0]],.022,black);
    for(const s of [-1,1]){
      body.quad([s*.775,1.668,2.087],[s*.818,1.632,2.052],[s*.887,1.155,2.29],[s*.862,1.16,2.355],black);
      body.quad([s*.903,1.103,-1.33],[s*.784,1.667,-.637],[s*.819,1.657,-.606],[s*.918,1.123,-1.28],roof);
    }
    for(const x of [-.37,.34])rail(trim,[[x+.10,1.11,-1.333],[x-.16,1.12,-1.312],[x-.26,1.118,-1.322]],.006,black);
    rail(trim,[[.12,1.201,2.346],[-.35,1.217,2.343]],.009,black);
    // Faceted bumper ends follow the plan curvature of the bonnet and tailgate.
    for(const tail of [false,true]){
      const bumper=tail?rearEdge:[[0,-2.454],[.65,-2.454],[.805,-2.366],[.891,-2.19]];
      for(const s of [-1,1])for(let i=1;i<bumper.length;i++){
        const [a,za]=bumper[i-1],[b,zb]=bumper[i],top=tail?1.153:.958;
        const ap=(x,z,y,delta=0)=>[s*x,y,z+(tail?delta:-delta)];
        for(const [lo,hi,offset,col] of [[.245,.315,.004,black],[.315,.385,0,sill],[.385,top,0,red]]){
          body.quad(ap(a,za,lo,offset),ap(b,zb,lo,offset),ap(b,zb,hi,offset),ap(a,za,hi,offset),col);
        }
      }
    }
    for(const s of [-1,1]){
      const face=(x,y)=>[s*x,y,noseZ(x)-.013];
      trim.quad(face(.565,.505),face(.65,.464),face(.65,.940),face(.565,.928),black);
      trim.quad(face(.65,.464),face(.792,.408),face(.795,.950),face(.65,.940),black);
      for(const h of [.568,.79]){trim.quad(...[[.658,h],[.739,h+.006],[.739,h+.051],[.658,h+.045]].map(([x,y])=>[s*x,y,noseZ(x)-.018]),'#a3b2b3');}
      const pts=headlamp(s,false);
      trim.quad(...pts.map(([x,y,z],i)=>[x,y+(i<2?-.022:.016),z+.001]),black);
      trim.quad(...pts,'#e4f3f0');
      for(const panel of lampPanels(s,true,false)){
        trim.quad(...panel.map(([x,y,z],i)=>[x,y+(i<2?-.018:.01),z-.003]),'#4e1d28');
        trim.quad(...panel,'#cd303f');
      }
      for(const panel of lampPanels(s,true,true))stops.quad(...panel,'#ff433a');
      rail(trim,[[s*.628,1.143,2.457],[s*.609,.566,2.457],[s*.567,.517,2.457],[0,.517,2.457]],.004,'#76202b');
      trim.box(s*.552,.402,2.459,.173,.029,.012,'#8b1c2a');
      trim.quad([s*.883,1.043,2.26],[s*.923,1.062,2.01],[s*.926,1.092,2.01],[s*.883,1.085,2.26],'#ab1c2b');
    }
    trim.box(0,.933,-2.458,1.30,.048,.008,black);trim.box(0,.929,-2.465,1.30,.012,.006,'#e0eeeb');
    trim.quad([-.63,.287,-2.460],[.63,.287,-2.460],[.51,.456,-2.458],[-.51,.456,-2.458],black);
    for(let i=-9;i<=9;i++)trim.beam([i*.060,.302,-2.463],[i*.055,.443,-2.462],.006,'#4a4d4c');
    marks.place('frontPlate',0,.553,-2.461,.421,.099,Math.PI);
    trim.box(0,.682,2.455,.291,.177,.006,black);
    trim.box(0,.801,2.456,.327,.021,.017,chrome);
    trim.box(0,1.025,2.457,1.1,.018,.006,'#791827');
    for(let j=1;j<7;j++){
      const t=j/7,y=1.16+.484*t,z=2.359-.27*t,w=.80-.078*t;
      trim.quad([-w,y,z],[w,y,z],[w,y+.003,z],[-w,y+.003,z],'#866c5d');
    }
    marks.place('rearPlate',0,.682,2.460,.269,.155);
    marks.placeQuad('model',[[.25,1.009,-2.410],[-.25,1.009,-2.410],[-.25,1.038,-2.348],[.25,1.038,-2.348]]);
    marks.place('model',0,1.008,2.457,.476,.068);
    marks.place('seats',.46,1.179,-1.248,.12,.085,Math.PI);
    // Lighted taxi sign with a foot and bevelled ends.
    trim.box(0,1.763,-.14,.341,.018,.147,black);
    const sign=(x,w,y,z)=>[x*w,y,z];
    for(const s of [-1,1]){
      trim.quad(sign(-1,.193,1.767,s*.067-.14),sign(1,.193,1.767,s*.067-.14),sign(1,.168,1.863,s*.048-.14),sign(-1,.168,1.863,s*.048-.14),roof);
      marks.place('roof',0,1.812,-.14+s*.068,.306,.077,s<0?Math.PI:0);
      trim.quad([s*.193,1.767,-.207],[s*.193,1.767,-.073],[s*.168,1.863,-.092],[s*.168,1.863,-.188],roof);
    }
    trim.box(0,1.862,-.14,.335,.008,.096,roof);
    // Three rows behind lightly tinted glass.
    const cushion=oval.clone(),cushionPoints=cushion.attributes.position;
    for(let i=0;i<cushionPoints.count;i++){
      const curve=v=>Math.sign(v)*Math.pow(Math.abs(v),.46);
      cushionPoints.setXYZ(i,curve(cushionPoints.getX(i)),curve(cushionPoints.getY(i)),curve(cushionPoints.getZ(i)));
    }
    cushion.computeVertexNormals();
    for(const [z,x] of [[-.37,.42],[-.37,-.42],[.55,-.40],[.55,.40],[1.48,-.49],[1.48,0],[1.48,.49]]){
      trim.mesh(cushion,'#887562',x,.89,z,.206,.222,.079,-.12);
      trim.mesh(cushion,'#aa9783',x,1.187,z+.024,.106,.080,.060);
    }
    trim.box(0,1.024,-1.04,1.66,.15,.53,'#35393b');
    trim.box(0,.995,1.43,1.63,.11,1.13,'#403d39');trim.box(0,.315,0,1.60,.12,4.3,black);
    const shell=body.finish('紅色車身及銀頂');shell.material=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:62,specular:0x353035});
    const glazing=glass.finish('環繞車窗');glazing.material=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.80,depthWrite:false,shininess:72,specular:0x566a71});glazing.renderOrder=1;
    const brakes=stops.finish('煞車燈');brakes.material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});brakes.visible=false;
    window.HKCityFinish?.vehicle(shell.material,'paint');
    window.HKCityFinish?.vehicle(glazing.material,'glass');
    car.add(shell,glazing,trim.finish('燈組及細節'),createBonnet(),marks.finish(),brakes);
    return HKCrownComfort.fitRunningGear(Parts,car,brakes,axles,false,{halfTrack:.824,scale:1.105,aero:true});
  }
  return {create,createBonnet,lampPanels};
})();
