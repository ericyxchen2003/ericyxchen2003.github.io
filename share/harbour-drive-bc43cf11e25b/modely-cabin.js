/* Model Y · right-hand drive. The centre screen reuses the HUD map. */
window.HKModelYCabin=(()=>{
  function create({mesh,box,bar,finish,texturePanel,letter}){
    const T=THREE,root=new T.Group();root.name='Model Y · 右軚純電駕駛艙';
    const charcoal=finish('#323538'),lower=finish('#26292b'),fabric=finish('#c6c4b8'),
      dash=finish('#484c51'),alloy=finish('#adb2b6',.38,.35),piano=finish('#111519',.36,.18),
      ambient=new T.MeshBasicMaterial({color:0x66ccff,side:T.DoubleSide});
    function panel(x,y,z,w,h,painter,cw,ch,parent=root){
      const p=texturePanel(x,y,z,w,h,painter,cw,ch);parent.add(p.face);return p;
    }
    // Across the dashboard the mouldings turn toward each door. All four
    // strips use the same stations so that the gap and brightwork remain continuous.
    function fascia(rows,mat){
      const pts=[],indices=[],xs=[-.85,-.76,-.51,-.19,.20,.54,.76,.85];
      for(const [y,z] of rows)for(const x of xs){const edge=Math.pow(Math.abs(x)/.85,3);pts.push(x,y+.016*edge,z+.08*edge);}
      for(let j=1;j<rows.length;j++)for(let i=1;i<xs.length;i++){
        const a=(j-1)*xs.length+i-1;indices.push(a,a+1,a+xs.length,a+1,a+xs.length+1,a+xs.length);
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(indices);g.computeVertexNormals();
      mat.side=T.DoubleSide;mesh(g,mat,0,0,0,root);
    }
    fascia([[.94,-1.37],[.962,-1.04],[.947,-.82],[.922,-.712],[.912,-.678]],dash);
    fascia([[.912,-.678],[.908,-.674]],ambient);
    fascia([[.908,-.674],[.895,-.66],[.856,-.652]],fabric);
    fascia([[.856,-.652],[.850,-.647]],alloy);
    fascia([[.850,-.647],[.844,-.686],[.811,-.675],[.796,-.621]],piano);
    fascia([[.796,-.621],[.785,-.609],[.741,-.602],[.671,-.68],[.397,-.824]],lower);
    for(const s of [-1,1]){
      bar([s*.794,.927,-.821],[s*.949,1.037,-.85],.017,lower,root);
      box(s*.763,.793,-.039,.067,.258,1.105,lower,root);
      box(s*.741,.874,-.039,.037,.084,1.10,fabric,root);
      box(s*.721,.919,-.039,.006,.005,1.11,ambient,root);
      bar([s*.694,.717,-.307],[s*.691,.664,.07],.023,charcoal,root);
      box(s*.716,.847,-.314,.017,.018,.149,alloy,root);
    }
    box(0,.5,-.14,.281,.24,.79,lower,root);
    box(0,.631,-.131,.264,.012,.739,alloy,root);
    box(0,.64,-.135,.242,.009,.717,charcoal,root);
    box(0,.65,-.184,.152,.009,.012,alloy,root);
    for(const x of [-.057,.057])mesh(new T.CylinderGeometry(.045,.04,.006,24),piano,x,.648,.021,root);
    const display=new T.Group();display.position.set(0,.913,-.512);display.rotation.x=-.172;root.add(display);
    box(0,0,-.077,.061,.043,.15,lower,display);
    box(0,0,-.011,.363,.224,.02,piano,display);
    const lcd=panel(0,0,0,.348,.21,()=>{},600,360,display);
    lcd.tex.generateMipmaps=false;lcd.tex.minFilter=T.LinearFilter;
    const map=document.getElementById('mini');
    const axis=new T.Group();axis.position.set(.369,.794,-.324);axis.rotation.x=-.32;root.add(axis);
    const wheel=new T.Group();axis.add(wheel);
    bar([.369,.689,-.664],[.369,.794,-.34],.048,lower,root);
    bar([.232,.805,-.408],[.351,.794,-.425],.009,piano,root);
    box(.212,.805,-.408,.054,.023,.026,charcoal,root);
    const loop=[];
    for(let i=0;i<64;i++){
      const a=i*Math.PI/32;
      loop.push(new T.Vector3(.173*Math.cos(a),Math.max(-.151,.171*Math.sin(a)),0));
    }
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(loop,true),88,.0155,10,true),charcoal,0,0,0,wheel);
    for(const s of [-1,1]){
      box(s*.111,.003,.001,.111,.043,.032,lower,wheel).rotation.z=s*.09;
      bar([s*.078,-.019,.018],[s*.162,-.01,.014],.0026,alloy,wheel);
      bar([s*.054,-.04,0],[s*.021,-.15,0],.012,piano,wheel);
      bar([s*.064,-.04,.011],[s*.031,-.15,.01],.003,alloy,wheel);
      bar([s*.106,.004,.02],[s*.124,.004,.02],.008,alloy,wheel);
      for(const dx of [-.023,.023])box(s*(.115+dx),.004,.019,.006,.002,.002,alloy,wheel);
    }
    const pad=new T.Shape();pad.moveTo(-.085,.026);pad.quadraticCurveTo(-.085,.052,0,.052);
    pad.quadraticCurveTo(.085,.052,.085,.026);pad.lineTo(.08,-.029);
    pad.quadraticCurveTo(.074,-.064,0,-.064);pad.quadraticCurveTo(-.074,-.064,-.08,-.029);pad.closePath();
    mesh(new T.ExtrudeGeometry(pad,{depth:.029,bevelThickness:.006,bevelSize:.004,bevelSegments:3}),charcoal,0,0,.001,wheel);
    const badge=panel(0,.002,.037,.094,.022,(g,w,h)=>{
      g.textAlign='center';letter(g,'T E S L A',w/2,33,30,'#cdced0',true);
    },192,46,wheel);
    badge.face.material.transparent=true;badge.face.material.depthWrite=false;
    // Bake the lane graphic and the bottom dock once, including the small
    // rear view of this car. Only map, speed, drive state and road name change.
    const base=document.createElement('canvas');base.width=600;base.height=360;
    const ctx=base.getContext('2d');ctx.fillStyle='#e6e9ed';ctx.fillRect(0,0,600,360);
    const poly=(color,points)=>{
      ctx.fillStyle=color;ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);ctx.closePath();ctx.fill();
    };
    poly('#b8c0c9',[[412,318],[479,166],[515,166],[582,318]]);
    for(const x of [460,520]){
      ctx.fillStyle='#263239';ctx.fillRect(x,273,14,24);
    }
    poly('#21252b',[[456,285],[456,263],[468,225],[481,213],[513,213],[526,225],[538,263],[538,285]]);
    poly('#485664',[[466,250],[478,220],[516,220],[528,250]]);
    poly('#393f48',[[456,263],[466,250],[528,250],[538,263]]);
    ctx.fillStyle='#172c39';ctx.fillRect(456,263,82,7);ctx.fillRect(459,284,76,6);
    ctx.fillStyle='#ffe395';ctx.fillRect(488,274,18,6);
    ctx.fillStyle='#1e252c';ctx.fillRect(0,318,600,42);ctx.textAlign='center';
    for(const x of [47,553])letter(ctx,'21.0°',x,346,21,'white',true);
    for(const [i,c] of ['#76889c','#267cde','#249d7a','#be554a','#677586'].entries()){
      const x=188+50*i;
      ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,327,24,24,6);ctx.fill();
      letter(ctx,['▦','➤','♫','▷','⚙'][i],x+12,345,16,'white',true);
    }
    let last='',painted=0;
    function update(state){
      wheel.rotation.z=-state.steer*5.2;
      const now=performance.now();
      if(now-painted<125)return;
      const speed=Math.round(Math.abs(state.speed)*3.6),gear=state.gear||'D',regen=state.speed>1&&state.driveDemand<0;
      const reading=[speed,gear,regen,state.roadName,Math.round(state.x),Math.round(state.z),Math.round(state.yaw*100),state.taxi?.phase].join('|');
      if(last===reading&&now-painted<1500)return;
      last=reading;painted=now;
      const g=lcd.context;
      g.drawImage(base,0,0);
      if(map?.width&&map.height){
        const w=Math.min(map.width,map.height*1.24);
        g.drawImage(map,(map.width-w)/2,0,w,map.height,0,0,394,318);
      }
      g.fillStyle='#ffffff';g.fillRect(18,16,254,44);
      g.textAlign='left';letter(g,'➤',30,46,23,'#2083d6');letter(g,(state.roadName||'導航').slice(0,10),65,46,21,'#252d33',true);
      g.textAlign='center';
      letter(g,gear,568,39,29,'#14191d',true);
      letter(g,String(speed),497,95,83,'#15191c',true);letter(g,'km/h',497,123,17,'#515860');
      g.fillStyle=regen?'#17a874':'#a2a9ae';g.fillRect(420,140,154,4);
      g.fillStyle=regen?'#ff3638':'#a91f27';g.fillRect(457,266,80,3);
      lcd.tex.needsUpdate=true;
    }
    return {root,update};
  }
  return {create};
})();
