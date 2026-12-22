/* Shared atlas for HKeToll readers and all three harbour crossings. */
window.HKTollGantries={
  draw(scene,points,height,props,rate,roads=[]){
    if(!points.length)return;
    const canvas=document.createElement('canvas');
    canvas.width=768;canvas.height=640;
    const g=canvas.getContext('2d');
    g.fillStyle='#152021';g.fillRect(0,0,768,192);
    g.strokeStyle='#687471';g.lineWidth=6;g.strokeRect(3,3,762,186);
    g.textAlign='center';g.fillStyle='#f1f3e9';g.font='bold 58px sans-serif';
    g.fillText('易通行',164,89);
    g.font='bold 33px sans-serif';g.fillText('HKeToll',164,145);
    g.fillStyle='#c3c9bf';g.fillRect(314,27,3,138);
    g.fillStyle='#ffc556';g.font='bold 47px sans-serif';g.fillText('的士  TAXI',543,78);
    g.font='bold 76px sans-serif';g.fillText('HK$'+rate/100,543,158);
    const titles=[
      [-5,'海底隧道','CROSS-HARBOUR TUNNEL','#9f3229','#ede5cf'],
      [-7,'西區海底隧道','WESTERN HARBOUR CROSSING','#f3f2df','#16665d'],
      [-13,'東區海底隧道','EASTERN HARBOUR CROSSING','#a63226','#ede9db']
    ];
    for(const [i,[,cn,en,ink,back]] of titles.entries()){
      const y=192+i*112;
      g.fillStyle=back;g.fillRect(0,y,768,112);
      g.fillStyle=ink;g.font='bold 53px sans-serif';g.fillText([...cn].join('  '),384,y+58);
      g.font='bold 32px sans-serif';g.fillText(en,384,y+100,730);
    }
    g.fillStyle='#0b1517';g.fillRect(0,528,112,112);
    g.fillStyle='#51ff98';
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      if(j===2||i===4-Math.abs(j-2)){
        g.beginPath();g.arc(24+16*j,552+16*i,7,0,2*Math.PI);g.fill();
      }
    }
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const material=new THREE.MeshBasicMaterial({map:texture});
    function face(w,h,top,bottom,right=768){
      const plane=new THREE.PlaneGeometry(w,h),uv=plane.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*right/768,1-(uv.getY(i)?top:bottom)/canvas.height);
      return plane;
    }
    const panel=face(5.6,1.4,1,191),arrow=face(.69,.69,529,639,111);
    for(const r of roads){
      if(r.boreStation!==0)continue;
      const [nx,nz,half]=r.liningEnds[0];
      const [x,z,y]=r.profile[0],yaw=Math.atan2(-nz,nx);
      const i=titles.findIndex(([level])=>level===r.l);
      const box=(u,h,d,w,rise,depth,color)=>props.add('box',
        x+nx*u-nz*d,y+h,z+nz*u+nx*d,w,rise,depth,color,yaw);
      const sign=(plane,name,u,h,d)=>{
        const mesh=new THREE.Mesh(plane,material);
        mesh.name=name;mesh.position.set(x+nx*u-nz*d,y+h,z+nz*u+nx*d);
        mesh.rotation.y=yaw;scene.add(mesh);
      };
      const width=half*2+1,back=titles[i][4];
      // Concrete lintel, deep shadow reveal and individual lane signals.
      box(0,6.63,.29,width,2.12,.78,'#a5a399');
      box(0,7.73,.36,width+.23,.2,1.05,'#d8d5c8');
      box(0,6.02,.73,width,.88,.25,'#253234');
      box(0,6.52,.75,width,.10,.36,'#ede6d5');
      box(0,7.06,.72,width,1.02,.14,back);
      sign(face(Math.min(7.15,width-.46),.97,193+112*i,303+112*i),titles[i][1]+' · '+r.id,0,7.06,.82);
      for(let k=0;k<r.lanes;k++){
        const u=((k+.5)/r.lanes-.5)*r.w;
        box(u,6.02,.92,.86,.8,.16,'#101717');
        sign(arrow,'行車線指示燈',u,6.02,1.03);
      }
      for(const side of [-1,1]){
        const u=side*(half+.23);
        box(u,2.8,.34,.44,5.6,.8,'#cccabc');
        box(u,2.85,.77,.32,5.44,.09,'#686e69');
        for(let j=0;j<8;j++)box(u,.33+j*.26,.87,.36,.26,.08,j%2?'#252d31':'#ffcb52');
      }
    }
    for(const p of points){
      const floor=height.surface(p.x,p.z,p.road.l,p.road.id),edge=p.road.w/2+.65;
      const yaw=Math.atan2(-p.dx,-p.dz);
      function box(across,along,up,w,h,d,color){
        props.add('box',p.x-p.dz*across+p.dx*along,floor+up,p.z+p.dx*across+p.dz*along,
          w,h,d,color,yaw);
      }
      for(const side of [-edge,edge])box(side,0,3.05,.28,6.1,.36,'#87918e');
      box(0,0,6.17,2*edge+.32,.35,.46,'#9da9a6');
      box(0,-.12,6.62,5.75,1.54,.45,'#414a4a');
      for(let i=0;i<p.road.lanes;i++){
        const lane=((i+.5)/p.road.lanes-.5)*p.road.w;
        box(lane,.32,5.91,.33,.27,.5,'#657577');
        box(lane,.08,5.89,.17,.12,.04,'#202b30');
      }
      const sign=new THREE.Mesh(panel,material);
      sign.name='易通行 · '+p.road.id;
      sign.position.set(p.x-p.dx*.36,floor+6.62,p.z-p.dz*.36);
      sign.rotation.y=yaw;scene.add(sign);
    }
  }
};
