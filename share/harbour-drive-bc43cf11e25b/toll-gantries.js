/* Shared atlas for HKeToll readers and Eastern Harbour Crossing portals. */
window.HKTollGantries={
  draw(scene,points,height,props,rate,roads=[]){
    if(!points.length)return;
    const canvas=document.createElement('canvas');
    canvas.width=768;canvas.height=304;
    const g=canvas.getContext('2d');
    g.fillStyle='#152021';g.fillRect(0,0,768,192);
    g.strokeStyle='#687471';g.lineWidth=6;g.strokeRect(3,3,762,186);
    g.textAlign='center';g.fillStyle='#f1f3e9';g.font='bold 58px sans-serif';
    g.fillText('易通行',164,89);
    g.font='bold 33px sans-serif';g.fillText('HKeToll',164,145);
    g.fillStyle='#c3c9bf';g.fillRect(314,27,3,138);
    g.fillStyle='#ffc556';g.font='bold 47px sans-serif';g.fillText('的士  TAXI',543,78);
    g.font='bold 76px sans-serif';g.fillText('HK$'+rate/100,543,158);
    // The lower strip sits above the concrete lintel, clear of the 5.55 m opening.
    g.fillStyle='#10272c';g.fillRect(0,192,768,112);
    g.fillStyle='#f2efe3';g.font='bold 49px sans-serif';g.fillText('東 區 海 底 隧 道',384,249);
    g.font='600 27px sans-serif';g.fillText('EASTERN HARBOUR CROSSING',384,287);
    g.strokeStyle='#63ed9c';g.lineWidth=9;
    for(const x of [100,668]){
      g.beginPath();g.moveTo(x,220);g.lineTo(x,273);
      g.moveTo(x-22,252);g.lineTo(x,274);g.lineTo(x+22,252);g.stroke();
    }
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const material=new THREE.MeshBasicMaterial({map:texture});
    function face(w,h,top,bottom){
      const plane=new THREE.PlaneGeometry(w,h),uv=plane.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setY(i,1-(uv.getY(i)?top:bottom)/canvas.height);
      return plane;
    }
    const panel=face(5.6,1.4,1,191),portal=face(6.25,.90,193,303);
    for(const r of roads){
      if(r.l!==-13||!r.covered||!r.liningEnds?.[0])continue;
      const [nx,nz,,peer]=r.liningEnds[0];
      if(!roads.some(q=>q.id===peer&&!q.covered))continue;
      const [x,z,y]=r.profile[0],sign=new THREE.Mesh(portal,material);
      sign.name='東區海底隧道 · '+r.id;
      sign.position.set(x-nz*.17,y+6.29,z+nx*.17);
      sign.rotation.y=Math.atan2(-nz,nx);
      scene.add(sign);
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
