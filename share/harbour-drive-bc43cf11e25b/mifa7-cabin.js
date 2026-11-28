/* MIFA 7: Hong Kong right-hand-drive dashboard, driver cluster and centre display. */
window.HKMifa7Cabin=(()=>{
  function create({mesh,box,bar,finish,texturePanel,letter}){
    const T=THREE,root=new T.Group();root.name='MIFA 7 · 右軚純電駕駛艙';
    const charcoal=finish('#373a3c'),lower=finish('#26292b'),leather=finish('#ae8561'),
      dash=finish('#666765'),seam=finish('#806349'),alloy=finish('#a8a5a0',.38,.28),piano=finish('#171c1e',.36,.18);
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
    fascia([[.934,-1.31],[.947,-1.07],[.930,-.83],[.895,-.695],[.869,-.641]],dash);
    fascia([[.869,-.642],[.863,-.630],[.855,-.626]],alloy);
    fascia([[.855,-.628],[.838,-.613],[.765,-.598],[.748,-.613]],leather);
    fascia([[.748,-.617],[.730,-.615],[.716,-.608]],piano);
    fascia([[.717,-.607],[.710,-.608]],alloy);
    fascia([[.710,-.609],[.688,-.607],[.481,-.66],[.378,-.73]],lower);
    function strip(a,b,r,material){bar(a,b,r,material,root);}
    for(const x of [-.75,-.47,-.21,.19,.61,.75])strip([x,.722,-.600],[x,.738,-.602],.0028,charcoal);
    strip([-.69,.675,-.586],[-.27,.660,-.608],.0025,piano);
    // On each door the brushed speaker insert meets the saddle-coloured armrest.
    for(const s of [-1,1]){
      const sail=new T.BufferGeometry();
      sail.setAttribute('position',new T.Float32BufferAttribute([s*.797,.929,-1.062,s*.818,.927,-.807,s*.802,1.054,-.918],3));
      sail.computeVertexNormals();lower.side=T.DoubleSide;mesh(sail,lower,0,0,0,root);
      bar([s*.799,.972,-.920],[s*.893,1.011,-.926],.014,lower,root);
      bar([s*.893,1.011,-.926],[s*.999,1.061,-.926],.019,charcoal,root);
      const insert=box(s*.788,.816,-.08,.053,.106,1.02,leather,root);insert.rotation.x=-.045;
      const grip=box(s*.76,.765,-.17,.069,.026,.24,charcoal,root);grip.rotation.x=.095;
      const speaker=box(s*.758,.846,-.38,.009,.047,.164,alloy,root);speaker.rotation.x=-.038;
      for(let i=0;i<9;i++)box(s*.751,.846,-.452+i*.016,.003,.005,.008,lower,root);
    }
    // One black glass ribbon, split into independent centre and driver displays.
    const panelZ=-.594;
    box(.187,.910,panelZ-.013,.785,.150,.024,piano,root);
    panel(-.020,.910,panelZ+.002,.354,.135,(g,w,h)=>{
      const bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#233139');bg.addColorStop(1,'#111b21');g.fillStyle=bg;g.fillRect(0,0,w,h);
      letter(g,'MIFA  7',21,28,17,'#e9e9e2',true);letter(g,'純電動',w-82,28,15,'#bec7c3');
      for(const [i,[label,value]] of [['行車模式','NORMAL'],['動力系統','EV']].entries()){
        const x=19+i*219;g.fillStyle='#2d3c44';g.fillRect(x,48,201,89);letter(g,label,x+15,78,16,'#b6c4c8');letter(g,value,x+15,115,24,'#e1e6e4');
      }
      g.fillStyle='#52646a';g.fillRect(20,151,420,1);letter(g,'MAXUS',22,173,13,'#acb6b8');
    },460,186);
    const cluster=panel(.360,.910,panelZ+.003,.360,.136,()=>{},480,180);
    // Floating centre console with a metallic rim and recessed twin trays.
    const bridge=box(-.052,.585,-.247,.232,.094,.43,leather,root);bridge.rotation.x=-.15;
    const top=box(-.052,.638,-.251,.211,.012,.388,alloy,root);top.rotation.x=-.15;
    for(const z of [-.323,-.156]){
      const tray=box(-.052,.650+(z+.251)*.15,z,.181,.014,.145,piano,root);tray.rotation.x=-.15;
      for(let i=0;i<11;i++)box(-.128+i*.015,.660+(z+.251)*.15,z,.003,.004,.102,charcoal,root).rotation.x=-.15;
    }
    // The two wheel spokes clear the upper instrument readout at normal eye height.
    const axis=new T.Group();axis.position.set(.364,.794,-.346);axis.rotation.x=-.34;root.add(axis);
    const wheel=new T.Group();axis.add(wheel);
    const rim=mesh(new T.TorusGeometry(.175,.0145,12,72),charcoal,0,0,0,wheel);rim.scale.y=.968;
    for(const s of [-1,1]){
      bar([s*.052,-.026,.008],[s*.164,.019,.001],.016,piano,wheel);
      bar([s*.061,-.028,.025],[s*.151,-.006,.012],.004,alloy,wheel);
      for(let i=0;i<2;i++)box(s*(.096+i*.021),.001,.022,.012,.005,.004,alloy,wheel);
    }
    const pad=new T.Shape();pad.moveTo(-.088,.044);pad.quadraticCurveTo(0,.065,.088,.044);
    pad.quadraticCurveTo(.096,.035,.078,-.033);pad.quadraticCurveTo(.059,-.083,0,-.081);
    pad.quadraticCurveTo(-.059,-.083,-.078,-.033);pad.quadraticCurveTo(-.096,.035,-.088,.044);
    mesh(new T.ExtrudeGeometry(pad,{depth:.022,bevelEnabled:true,bevelThickness:.005,bevelSize:.005,bevelSegments:2}),charcoal,0,0,.004,wheel);
    const badge=panel(0,.009,.034,.097,.029,(g,w,h)=>{g.textAlign='center';letter(g,'M A X U S',w/2,h*.69,26,'#c8c6be',true);},192,51,wheel);
    badge.face.material.transparent=true;badge.face.material.depthWrite=false;
    bar([.41,.757,-.46],[.512,.780,-.432],.010,lower,root);
    box(.522,.783,-.434,.049,.024,.031,charcoal,root);
    let last='';
    function update(state){
      wheel.rotation.z=-state.steer*5.2;
      const speed=Math.round(Math.abs(state.speed)*3.6),odo=(state.odometer/1000).toFixed(1),gear=state.gear||'D';
      const demand=state.driveDemand??0,regen=state.speed>1&&demand<0;
      const reading=[speed,odo,gear,regen].join('|');if(last===reading)return;last=reading;
      const g=cluster.context;g.fillStyle='#152127';g.fillRect(0,0,480,180);
      g.textAlign='left';letter(g,'READY',16,28,17,'#82d5a7',true);
      letter(g,gear,438,32,28,'#d7e8e5',true);
      g.textAlign='center';letter(g,String(speed),237,95,69,'#f5f7f4',true);letter(g,'km/h',237,119,15,'#c1cecc');
      g.textAlign='left';letter(g,regen?'回收':'EV',21,148,18,regen?'#82d5a7':'#b1c6c4');g.textAlign='right';letter(g,odo+' km',457,148,18,'#d0d9d6');
      g.fillStyle=regen?'#71c5a0':'#508386';g.fillRect(21,159,437,3);cluster.tex.needsUpdate=true;
    }
    return {root,update};
  }
  return {create};
})();
