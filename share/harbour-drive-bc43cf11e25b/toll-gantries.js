/* Shared display face for the two directional HKeToll readers. */
window.HKTollGantries={
  draw(scene,points,height,props,rate){
    if(!points.length)return;
    const canvas=document.createElement('canvas');
    canvas.width=768;canvas.height=192;
    const g=canvas.getContext('2d');
    g.fillStyle='#152021';g.fillRect(0,0,768,192);
    g.strokeStyle='#687471';g.lineWidth=6;g.strokeRect(3,3,762,186);
    g.textAlign='center';g.fillStyle='#f1f3e9';g.font='bold 58px sans-serif';
    g.fillText('易通行',164,89);
    g.font='bold 33px sans-serif';g.fillText('HKeToll',164,145);
    g.fillStyle='#c3c9bf';g.fillRect(314,27,3,138);
    g.fillStyle='#ffc556';g.font='bold 47px sans-serif';g.fillText('的士  TAXI',543,78);
    g.font='bold 76px sans-serif';g.fillText('HK$'+rate/100,543,158);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const material=new THREE.MeshBasicMaterial({map:texture});
    const panel=new THREE.PlaneGeometry(5.6,1.4);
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
