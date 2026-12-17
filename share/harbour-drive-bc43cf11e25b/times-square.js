// Causeway Bay, Times Square. Positive x runs to the viewer's right across
// the main portal. z points out towards Russell Street. y is absolute mPD.
window.HKTimesSquare=(()=>{
  'use strict';
  const {faces,shell,cap,artwork}=HKCoastModels.geometry;
  const angle=Math.atan2(12.06,28.70),c=Math.cos(angle),s=Math.sin(angle),pi=Math.PI;
  const P=(x,y,z)=>[1270.09-c*x-s*z,y,1937.81+s*x-c*z];
  const floor=6.32;
  const terrace={p:[[-37.9,-1],[16,-1],[18.8,15.7],[-37.9,15.7]].map(([u,v])=>{
    const [x,,z]=P(u,0,v);return [x,z];
  }),basePD:4.1,top:floor+.16};
  const frame=(at,l,r,lo,hi,d)=>[at(l,lo,d),at(r,lo,d),at(r,hi,d),at(l,hi,d)];
  const panel=(m,at,l,r,lo,hi,d,tint,uv)=>m.quad(...frame(at,l,r,lo,hi,d),tint,uv);
  function slab(m,l,r,lo,hi,back,front,stone,edge,underside=stone){
    const plane=y=>[P(l,y,back),P(l,y,front),P(r,y,front),P(r,y,back)];
    const a=plane(lo),b=plane(hi);
    m.quad(...b,stone);m.quad(...a,underside);
    for(let i=0;i<4;i++){const j=(i+1)%4;m.quad(a[i],a[j],b[j],b[i],edge);}
  }
  function column(m,x,z,lo,hi,r,color,n=16){
    const pt=(i,y)=>P(x+r*Math.sin(i*2*pi/n),y,z+r*Math.cos(i*2*pi/n));
    for(let i=0;i<n;i++)m.quad(pt(i,lo),pt(i+1,lo),pt(i+1,hi),pt(i,hi),color);
  }
  function arc(m,at,x,y,z,r,t,col,full=false){
    const count=full?40:26,step=(full?2:1)*pi/count;
    const pt=(i,k)=>at(x+k*Math.cos(i*step),y+k*Math.sin(i*step),z);
    for(let i=0;i<count;i++)m.quad(pt(i,r),pt(i+1,r),pt(i+1,r+t),pt(i,r+t),col);
  }
  // All illuminated faces use the city's shared atlas. No video, DOM timers
  // or per-frame uploads are needed, even for the clock and curved returns.
  function sign(signs,name,points,paint,portrait=false){
    if(!signs)return;
    const tile=artwork('ts-'+name,(g,w,h)=>{
      if(portrait){g.translate(w,0);g.rotate(pi/2);paint(g,h,w);}
      else paint(g,w,h);
    });
    signs.quad(portrait?{...tile,portrait:true}:tile,points);
  }
  function word(g,label,x,y,font,color,span){
    g.font=font;g.textBaseline='middle';g.textAlign='center';g.fillStyle=color;g.fillText(label,x,y,span);
  }
  function clock(g,w,h){
    g.scale(w/200,h/200);
    const bg=g.createLinearGradient(0,0,150,200);
    bg.addColorStop(0,'#037cd7');bg.addColorStop(.37,'#05dadf');bg.addColorStop(1,'#018bbe');
    g.fillStyle=bg;g.fillRect(0,0,200,200);
    for(let i=0;i<41;i++){
      g.fillStyle=i%3?'#e4ffff49':'#dfffff91';g.beginPath();g.arc(i*41%199,99+i*29%113,(i%4)*2+1,0,2*pi);g.fill();
    }
    g.translate(100,69);
    g.fillStyle='#b0fffb55';g.beginPath();g.arc(0,0,49,0,2*pi);g.fill();
    for(let i=0;i<60;i++){
      g.rotate(pi/30);g.fillStyle=i%5?'#e1ffff':'#ffffff';
      if(i%5)g.fillRect(-.7,-48,1.4,3);
      else g.fillRect(-2.15,-49,4.3,10);
    }
    g.shadowColor='#00669b';g.shadowBlur=3;
    g.fillStyle='#fff';g.beginPath();g.arc(0,0,4.8,0,2*pi);g.fill();
    word(g,'時 代 廣 場',0,81,'bold 15px "PingFang HK", sans-serif','#fff',120);
    word(g,'TIMES SQUARE',0,97,'bold 11px Georgia,serif','#fff',116);
    g.shadowBlur=0;g.fillStyle='#0a62ae25';for(let i=-69;i<131;i+=3)g.fillRect(-100,i,200,.6);
  }
  function lanterns(g,w,h){
    g.fillStyle='#143485';g.fillRect(0,0,w,h);
    for(let i=0;i<12;i++){
      const x=(i*71)%w,y=(i+.4)*h/12;
      g.fillStyle=['#f03c4f','#8032b0','#ff8328','#068bd8'][i%4];
      g.beginPath();g.ellipse(x,y,54,43,-.35,0,2*pi);g.fill();
      g.strokeStyle='#ffdfa8';g.lineWidth=2;
      for(let j=0;j<3;j++){g.beginPath();g.ellipse(x,y,11+j*19,41,-.35,0,2*pi);g.stroke();}
    }
  }
  function campaign(g,w,h){
    g.scale(w/360,h/220);
    const tint=g.createLinearGradient(0,0,360,150);
    tint.addColorStop(0,'#fcf8e8');tint.addColorStop(.55,'#edd8c6');tint.addColorStop(1,'#8a6453');
    g.fillStyle=tint;g.fillRect(0,0,360,220);
    for(let k=0;k<3;k++){
      g.save();g.translate(245+14*k,94+12*k);g.rotate(-.69);g.lineWidth=6;
      g.strokeStyle=['#653c2b','#dbab60','#fff6cb'][k];g.beginPath();g.ellipse(0,0,54,102,0,0,2*pi);g.stroke();
      for(let j=0;j<32;j++){
        const a=j*pi/16;g.fillStyle=j%3?'#fffaef':'#bd984e';
        g.beginPath();g.arc(54*Math.cos(a),102*Math.sin(a),j%5?2:5,0,2*pi);g.fill();
      }g.restore();
    }
    word(g,'ÉCLAT',90,99,'42px Georgia,serif','#291d20',142);
    word(g,'H O N G   K O N G',90,130,'12px Arial','#594535',134);
  }
  function emblem(g,w,h){
    g.scale(w/160,h/160);g.translate(80,80);
    for(const [r,col] of [[80,'#725540'],[76,'#edcf95'],[72,'#886843'],[69,'#38494b'],[59,'#967049']]){
      g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,2*pi);g.fill();
    }
    for(let i=0;i<48;i++){g.rotate(pi/24);g.fillStyle=i%2?'#fcdfa2':'#deac73';g.fillRect(-1.6,-67,3.2,i%3?14:24);}
    g.fillStyle='#f3d893';g.fillRect(-37,-37,74,74);g.fillStyle='#24505a';g.fillRect(-34,-34,68,68);
    word(g,'TS',0,3,'bold 46px Georgia,serif','#f7d895',58);
  }
  let pavement;
  function mosaic(){
    if(pavement)return pavement;
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
    const g=canvas.getContext('2d');
    g.fillStyle='#845f51';g.fillRect(0,0,256,256);
    for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
      g.fillStyle=['#bb826d','#c68e77','#c18770','#cd937b','#b57b66'][((i+4)*23+j*17+i*j)%5];
      g.fillRect(i*32+(j%2)*16,j*16,31.35,15.35);
    }
    g.translate(128,128);
    for(const [r1,r2,n,stone] of [[88,92,60,'#79594d'],[77,87,48,'#e2c7a5'],[69,76,40,'#f2ddbe'],[65,68,36,'#84594f'],[46,52,32,'#e9ccb0'],[0,10,1,'#e4c7a4']]){
      for(let i=0;i<n;i++){
        const a=i*2*pi/n,b=(i+1)*2*pi/n-.011;
        g.beginPath();g.arc(0,0,r2,a,b);g.arc(0,0,r1,b,a,true);g.closePath();
        g.fillStyle=stone;g.fill();if(i%4===1){g.fillStyle='#7e452c2b';g.fill();}
      }
    }
    const texture=new THREE.CanvasTexture(canvas);
    texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
    pavement=new THREE.MeshLambertMaterial({map:texture});
    return pavement;
  }
  function flowerBed(m,x,z,w){
    slab(m,x-w/2,x+w/2,floor,floor+.57,z-.73,z+.73,'#79604b','#b88974');
    slab(m,x-w/2-.08,x+w/2+.08,floor+.57,floor+.68,z-.8,z+.8,'#ceb59c','#e2c8b0');
    slab(m,x-w/2+.11,x+w/2-.11,floor+.68,floor+.97,z-.61,z+.61,'#54703b','#425831');
    const n=Math.ceil(w*4);
    for(let i=1;i<n;i++){
      const px=x-w/2+i*w/n,y=floor+.96+.12*Math.sin(i*45),pz=z+.35*Math.cos(i*75);
      const top=P(px,y+.15,pz),left=P(px-.21,y,pz),right=P(px+.21,y,pz);
      const tint=['#ee877a','#ae444d','#eb645a','#fbe0ab'][i%4];
      m.tri(left,P(px,y-.03,pz+.33),top,tint);
      m.tri(right,P(px,y-.03,pz+.33),top,tint);
    }
  }
  function plaza(m,g,height){
    slab(m,-37.9,18.8,4.12,floor,-7.3,15.7,'#b5816b','#ae8d7d');
    if(typeof document!=='undefined'){
      const geo=new THREE.PlaneGeometry(56.3,22.6);
      const uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*17,uv.getY(i)*6.85);
      const paving=new THREE.Mesh(geo,mosaic());
      paving.name='羅素街 · 圓紋花崗石';paving.rotateY(angle);paving.rotateX(-pi/2);
      paving.position.set(...P(-9.55,floor+.009,4.15));paving.receiveShadow=true;g.add(paving);
    }
    for(let i=0;i<6;i++){
      const y=floor-i*.15,z=15.56+i*.405;
      slab(m,-37.97-i*.12,18.87+i*.14,4.18,y,z,z+.41,'#d1bba8','#8d7462');
      slab(m,-37.97-i*.12,18.87+i*.14,y-.046,y+.005,z+.33,z+.43,'#f0dfc6','#e6d9c2');
    }
    // Finish the edges down to the sloping kerb without stepping out into
    // either rank. A narrow stone band traces the edge of the public space.
    const curb=(x,z)=>{const p=P(x,0,z);p[1]=height(p[0],p[2])+.055;return p;};
    for(let x=-39;x<20;x++){
      for(const [l,r,col] of [[17.25,18.9,'#bbada2'],[18.9,19.05,'#806e62'],[19.05,20,'#cbbaa5']])
        m.quad(curb(x,l),curb(x,r),curb(x+1,r),curb(x+1,l),col);
    }
    for(let x=-37;x<=19;x+=2.6){
      if(Math.abs(x)<4||Math.abs(x+31)<3)continue;
      const y=curb(x,18.84)[1];
      column(m,x,18.84,y-.09,y+.77,.082,'#88959a',7);
      column(m,x,18.84,y+.63,y+.72,.087,'#ffe6ad',7);
    }
    flowerBed(m,15.6,13.32,5.5);flowerBed(m,-22.7,13.32,6.1);flowerBed(m,-5,3.5,4.6);
    // The eastern pavement wraps around the freestanding clock and meets
    // the existing Russell Street crossing at the Matheson Street end.
    for(let x=-58;x<-38;x+=2)for(let z=-2;z<18;z+=2){
      const point=(i,j)=>{const p=curb(i,j);p[1]+=.015;return p;};
      m.quad(point(x,z),point(x,z+2),point(x+2,z+2),point(x+2,z),((x+z)%4)?'#b4a295':'#bcab9b');
    }
    for(let i=1;i<=4;i++){
      const x=-37.9-i*.42,y=floor-.135*i;
      slab(m,x,x+.425,4.48,y,-.85,15.7,'#d8bfa9','#998273');
    }
    slab(m,-45.2,-40.2,5.44,6.35,10.75,13.1,'#b6aa94','#a78069');
    slab(m,-45,-40.4,6.35,6.62,10.95,12.9,'#647349','#455338');
    // Thin polished rails along the lower edge of the approach.
    for(let x=-55;x<-42;x+=1.8){
      const y=curb(x,17.4)[1];
      column(m,x,17.4,y-.06,y+.95,.048,'#a5a39b',6);
      for(const k of [.42,.91])panel(m,P,x,x+1.8,y+k,y+k+.056,17.4,'#a2a8a9');
    }
  }
  function plant(life){
    for(const [x,y,z,h,a] of [[-23.4,floor+.9,13.35,5.6,.4],[16.2,floor+.9,13.35,6.15,2.3],[-42.6,6.4,11.9,7.2,3.2]]){
      life.tree(...P(x,y,z),h,.32,a,.95);
    }
  }
  // The blue video clock faces the junction, diagonally across the steps.
  const led=(x,y,z)=>P(-32+.8*x-.6*z,y,10+.6*x+.8*z);
  let minute=0,handMaterial;
  function dial(group){
    // Two hands per side in one small mesh, updated only when visible and
    // the in-game minute advances. The sign atlas stays read-only.
    const geo=new THREE.BufferGeometry(),positions=new THREE.BufferAttribute(new Float32Array(4*6*3),3);
    geo.setAttribute('position',positions);
    handMaterial??=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide});
    const mesh=new THREE.Mesh(geo,handMaterial);
    mesh.name='時代廣場 · 報時';
    let last=-1;
    function adjust(){
      if(last===minute)return;
      last=minute;let i=0;
      for(const side of [-1,1])for(const [angle,len,w] of [[minute*pi/360,.77,.073],[minute*pi/30,1.12,.052]]){
        const a=Math.cos(angle),b=Math.sin(angle);
        for(const [x,y] of [[-w,0],[w,0],[w,len],[-w,0],[w,len],[-w,len]])
          positions.setXYZ(i++,...led(side*(x*a+y*b),10.975+y*a-x*b,side*2.03));
      }
      positions.needsUpdate=true;
    }
    adjust();geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(...led(0,10.975,0)),2.6);
    mesh.onBeforeRender=adjust;group.add(mesh);
  }
  function clockTower(m,signs,fx){
    const sections=[[-3.4,1.3],[-2.88,1.98],[2.88,1.98],[3.4,1.3],[3.4,-1.3],[2.88,-1.98],[-2.88,-1.98],[-3.4,-1.3]];
    for(const [lo,hi,k,col] of [[floor,6.65,1.07,'#4b3b33'],[6.65,6.84,1.08,'#ac9276'],[6.84,13.2,1,'#0e2b40'],[13.2,13.37,1.03,'#394653']]){
      const poly=y=>sections.map(([u,v])=>led(u*k,y,v*k)),a=poly(lo),b=poly(hi);
      for(let i=0;i<8;i++){
        const j=(i+1)%8;
        m.quad(a[i],a[j],b[j],b[i],col);
        if(hi!==13.2)continue;
        const q=(i,y)=>led(sections[i][0]*1.009,y,sections[i][1]*1.009);
        const face=[q(i,6.96),q(j,6.96),q(j,13.09),q(i,13.09)];
        if(i===1||i===5)sign(signs,'clock',face,clock);
        else sign(signs,'clock-side',face,(g,w,h)=>{
          const fade=g.createLinearGradient(0,0,0,h);
          fade.addColorStop(0,'#0788d6');fade.addColorStop(.45,'#05e1ed');fade.addColorStop(1,'#0496b9');
          g.fillStyle=fade;g.fillRect(0,0,w,h);
        });
      }
      if(hi===13.37)cap(m,b,col);
    }
    column(m,-32,10,13.37,14.31,.113,'#273751',8);
    for(let j=0;j<4;j++){
      const point=(i,r)=>{
        const a=i*pi/20,b=.18+j*.69,u=Math.cos(a)*r,v=Math.sin(a)*r;
        return led(u*Math.cos(b)-v*Math.sin(b)*.56,14.86+u*Math.sin(b)+v*Math.cos(b)*.56,v*.72);
      };
      for(let i=0;i<40;i++){
        const q=[point(i,1.34),point(i+1,1.34),point(i+1,1.49),point(i,1.49)];
        m.quad(...q,j%2?'#145581':'#24a6ce');
        fx?.litQuad(...q.map(([x,y,z])=>[x+.02,y,z-.023]),j%2?'#16518b':'#16afda');
      }
    }
  }
  function arcade(m,signs,at,l,r,y,z,count){
    const pitch=(r-l)/count;
    const shops=signs&&HKFrontages.interiorAtlas();
    panel(m,at,l,r,y,y+5.88,z,'#322923');
    for(let i=0;i<count;i++){
      const a=l+pitch*i,b=a+pitch;
      if(shops){
        const trade=['jewels','fashion','watch','lobby','beauty','shoes'][i%6]+(i%2);
        signs.quad({mat:shops.material,uv:shops.uv[trade]},frame(at,a+.15,b-.15,y+.13,y+4.28,z+.04));
      }
      for(const u of [a+.1,b-.1])panel(m,at,u-.098,u+.098,y,y+5.85,z+.12,'#bd9965');
      panel(m,at,a+.18,b-.18,y+.04,y+.17,z+.11,'#c6b391');
      panel(m,at,a+.18,b-.18,y+4.28,y+4.38,z+.11,'#fff3c1');
      if(i%3===0)panel(m,at,(a+b)*.5-.05,(a+b)*.5+.05,y,y+4.28,z+.12,'#dcc19d');
    }
  }
  function portico(m,signs){
    // Open two storeys under the arch. The back wall and balcony are set
    // behind the columns so that the stairs have real parallax from a taxi.
    panel(m,P,-37.85,15.6,4,20,-7.35,'#624c39');
    for(const x of [-37.83,15.56])m.quad(P(x,4,-7.35),P(x,4,.01),P(x,19.55,.01),P(x,19.55,-7.35),'#b7917b');
    arcade(m,signs,P,-37.7,15.55,floor,-7.25,11);
    arcade(m,signs,P,-37.7,15.55,12.37,-7.25,11);
    slab(m,-37.75,15.6,11.68,12.42,-7.32,-3.2,'#c3ac88','#98765c');
    panel(m,P,-37.75,15.6,12.4,13.34,-3.15,'#445a5c');
    for(const y of [12.42,13.38])panel(m,P,-37.75,15.6,y,y+.084,-3.01,'#ffd593');
    for(let i=-37;i<=15;i+=1.7)panel(m,P,i,i+.06,12.43,13.38,-3.04,'#ccad7f');
    slab(m,-37.85,15.6,17.92,19.62,-7.35,2.35,'#c6a890','#d0ad99','#e4c89e');
    slab(m,-37.82,-15.56,16.92,18.15,2.32,8.75,'#b5927c','#cf9e83','#f3d9af');
    for(const [x,z,r,h] of [[-36.45,6.35,1.02,16.94],[-26.9,6.35,1,16.94],[-16.7,6.35,.98,16.94],[-8.15,1.27,1.04,17.94],[8.15,1.27,1.04,17.94],[14.3,.4,.88,17.94]]){
      column(m,x,z,floor,h,r,'#d9ae99');
      for(const [y,thick,k,tint] of [[floor,.45,1.12,'#806251'],[floor+.45,.14,1.09,'#dab683'],[h-.82,.52,1.08,'#c29780'],[h-.3,.29,1.15,'#6e5344']])column(m,x,z,y,y+thick,r*k,tint);
      for(let y=floor+1.7;y<h-.9;y+=1.55)column(m,x,z,y,y+.035,r+.012,'#916d5b',16);
    }
    // Set the central lobby in front of the two shop rows. Slender bronze
    // doors and a shallow fan-shaped grille distinguish it from the windows.
    for(const y of [floor,12.45]){
      panel(m,P,-8.14,8.14,y,y+5.3,-6.86,'#253436');
      for(let i=-5;i<5;i++){
        const x=i*1.53;
        panel(m,P,x+.08,x+1.45,y+.14,y+3.88,-6.8,i%2?'#3d5356':'#4c6361',[0,.06,.08,.13]);
        panel(m,P,x-.04,x+.06,y+.03,y+4,-6.74,'#d2b27a');
        const handle=x+(i%2?.21:1.32);
        panel(m,P,handle,handle+.06,y+1,y+2.2,-6.69,'#efda9e');
        panel(m,P,x+.07,x+1.48,y+3.4,y+3.46,-6.72,'#cdad74');
      }
      for(const k of [.11,3.92,5.2])panel(m,P,-7.9,7.9,y+k,y+k+.102,-6.7,'#e8c895');
      for(let i=-18;i<=18;i++){
        const x=i*.41;
        m.quad(P(x,y+3.99,-6.75),P(x+.085,y+3.99,-6.75),P(x*1.034+.085,y+5.2,-6.75),P(x*1.034,y+5.2,-6.75),'#e6c082');
      }
    }
    // Pair of escalators. Treads and balustrades run across, not along, the street.
    const ramp=(t,h,d)=>P(-1.95+10.6*t,floor+6.1*t+h,1.7-5.45*t+d);
    for(let i=0;i<36;i++){
      const a=i/36,b=(i+1)/36;
      m.quad(ramp(a,0,0),ramp(a,0,-3.55),ramp(b,-6.1/36,-3.55),ramp(b,-6.1/36,0),'#776d5b');
      m.quad(ramp(b,0,0),ramp(b,0,-3.55),ramp(b,-6.1/36,-3.55),ramp(b,-6.1/36,0),'#21292b');
    }
    for(const d of [-3.55,-1.77,0])for(const [y,h,col] of [[-.55,.51,'#afa08b'],[-.04,.21,'#56595a'],[.17,.72,'#799298'],[.89,.095,'#f7cf8d'],[.985,.14,'#2c2d2d']])
      m.quad(ramp(0,y,d),ramp(1,y,d),ramp(1,y+h,d),ramp(0,y+h,d),col);
    sign(signs,'canopy',frame(P,-35,-18,16.99,18.11,8.8),(g,w,h)=>word(g,'TIMES  SQUARE',w/2,h*.54,'bold 88px Georgia,serif','#fff6dd',450));
    for(const x of [-15.24,-11.7,-7.8,-3.9,0,3.9,7.8,11.7,15.24]){
      panel(m,P,x-.13,x+.13,15.96,16.18,2.49,'#f2d3a5');
    }
    sign(signs,'entry',frame(P,-6.93,6.93,16.23,17.79,2.47),(g,w,h)=>word(g,'T I M E S    S Q U A R E',w/2,h*.53,'bold 81px Georgia,serif','#fff4d7',476));
    panel(m,P,-7.18,7.18,16.18,17.91,2.42,'#674933');
    for(const y of [16.13,17.8,18.39,19.34])panel(m,P,-15.6,15.6,y,y+.125,2.4,'#e4c397');
  }
  function arch(m,signs,far){
    const r=10.95,spring=37.8;
    // The fanlight is assembled from panes, including the spandrel and
    // concentric reveals, so it remains round in silhouette from either side.
    panel(m,P,-r,r,19.5,spring,.14,'#315163',[0,.04,.68,.52]);
    for(let i=0;i<12;i++){
      const x=-r+i*r/6;
      panel(m,P,x,x+r/6,19.6,spring,.16,['#486474','#3e5866','#2f4858','#527184','#547687'][i%5],[0,.04,.058,.47]);
      panel(m,P,x-.083,x+.083,19.5,spring,.25,'#a6a59a');
    }
    for(let y=20;y<spring;y+=2.24)panel(m,P,-r,r,y,y+.077,.27,'#9baba8');
    const point=(i,r,d)=>P(r*Math.cos(i*pi/26),spring+r*Math.sin(i*pi/26),d);
    for(let i=0;i<26;i++){
      m.tri(P(0,spring,.18),point(i,r,.18),point(i+1,r,.18),i%4===0?'#597786':'#3c5968');
      if(i%2===1)m.quad(point(i-.054,2,.23),point(i+.054,2,.23),point(i+.045,r,.23),point(i-.045,r,.23),'#b8b6a9');
    }
    for(const k of [2,4.65,7.9,10.46])arc(m,P,0,spring,.28,k,.102,'#b4b9ae');
    panel(m,P,-r,r,spring-.16,spring+.15,.31,'#b2b1a6');
    for(const [radius,t,d,col] of [[10.8,.44,.33,'#867061'],[11.22,.49,.47,'#efceb5'],[11.65,1.28,.4,'#c59881'],[12.89,.21,.63,'#f0d3bc'],[13.1,.29,.32,'#a57965']]){
      arc(m,P,0,spring,d,radius,t,col);
      for(const x of [-radius-t,radius])panel(m,P,x,x+t,19.57,spring,d,col);
    }
    if(far)return;
    for(let i=0;i<26;i++)m.quad(point(i,11.7,.45),point(i+.027,11.7,.45),point(i+.027,12.89,.45),point(i,12.89,.45),'#a07f70');
    for(let i=0;i<40;i++){
      const p=(j,v)=>P(3.42*Math.cos(j*pi/20),20.55+3.42*Math.sin(j*pi/20),v);
      m.quad(p(i,.23),p(i+1,.23),p(i+1,2.87),p(i,2.87),'#b9957a');
      m.tri(P(0,20.55,2.87),p(i,2.87),p(i+1,2.87),'#ceaf8d');
    }
    arc(m,P,0,20.55,2.9,3.22,.24,'#ecceac',true);
    sign(signs,'emblem',frame(P,-3.14,3.14,17.41,23.69,2.95),emblem);
  }
  function curtain(m,f,lo,hi,grid,far){
    const w=f.w/2,cols=Math.max(1,Math.round(f.w/1.65)),rows=Math.max(1,Math.round((hi-lo)/(grid?2.2:3.98)));
    panel(m,f.at,-w,w,lo,hi,0,grid?'#355c70':'#426878',[0,0,cols/16,rows/16]);
    if(!far||w>6){
      for(let i=1;i<rows;i+=far?2:1){
        const y=lo+i*(hi-lo)/rows;
        panel(m,f.at,-w,w,y-.09,y+(grid?.07:1.09),.066,grid?'#a2b3b3':'#c29f88');
        if(!grid&&!far)panel(m,f.at,-w,w,y+1.09,y+1.21,.081,'#e3c2a8');
      }
      if(!far)for(let i=1;i<cols;i+=grid?1:5){
        const x=-w+i*f.w/cols;
        panel(m,f.at,x-.056,x+.056,lo,hi,.104,grid?'#b1bfba':'#9e9890');
      }
    }
  }
  function granite(m,f,lo,hi,far){
    const w=f.w/2;
    panel(m,f.at,-w,w,lo,hi,0,'#cb9f8c');
    if(far)return;
    for(let y=Math.ceil(lo/1.36)*1.36;y<hi-.08;y+=1.36){
      panel(m,f.at,-w,w,y,y+.063,.019,'#ad8877');
      if(Math.round(y/1.36)%5===0)panel(m,f.at,-w,w,y+.07,Math.min(y+.29,hi),.023,'#ddba9f');
    }
    for(let x=-w+2.8;x<w-.03;x+=2.8)panel(m,f.at,x,x+.028,lo,hi,.026,'#b98f80');
  }
  function blade(m,f,signs){
    const at=f.at;
    panel(m,at,-6.25,6.4,10.8,15.3,.065,'#415466',[0,0,.43,.09]);
    for(let i=-6;i<7;i++)panel(m,at,i,i+.08,10.8,15.32,.11,'#b9a69a');
    sign(signs,'name',frame(at,-2.64,3.12,24,47,.12),(g,w,h)=>{
      for(const [i,label] of [...'時代廣場'].entries()){
        const y=h*(i+.5)/4;
        for(const [dy,ink] of [[5,'#382b2b'],[0,'#fff']]){
          g.lineWidth=6;g.strokeStyle='#43392f';g.textAlign='center';g.textBaseline='middle';
          g.font='bold 98px "Songti TC","PingFang HK",serif';
          g.strokeText(label,w/2,y+dy);g.fillStyle=ink;g.fillText(label,w/2,y+dy);
        }
      }
    },true);
    sign(signs,'english',frame(at,-7.8,7.8,19.2,22.7,.15),(g,w,h)=>{
      g.shadowColor='#271f1d';g.shadowOffsetY=4;g.shadowBlur=3;
      word(g,'TIMES SQUARE',w/2,h*.51,'bold 64px Georgia,serif','#fff8ea',492);
    });
    // Tall LED advertising strip at the far edge of the stone blade.
    panel(m,at,-9.45,-6.43,15.9,49.88,.17,'#221e2d');
    sign(signs,'banner',frame(at,-9.39,-6.52,16.02,49.77,.21),lanterns,true);
  }
  function illuminate(fx,fs){
    for(const x of [-36.45,-26.9,-16.7,-8.15,8.15,14.3]){
      const z=x< -15?6.35:x>14?.4:1.27;
      for(let j=0;j<6;j++){
        const corner=(i,y)=>P(x+1.055*Math.cos(i*pi/6),y,z+1.055*Math.sin(i*pi/6));
        fx.wallWash(corner(j,6.85),corner(j+1,6.85),corner(j+1,16.75),corner(j,16.75),'#b38257');
      }
    }
    for(const x of [-35,-31,-27,-23,-19,-14,-10,-6,-2,2,6,10,14]){
      const z=x< -15?7.7:1.7,y=x< -15?16.89:17.88;
      fx.litQuad(P(x-.37,y,z-.32),P(x-.37,y,z+.32),P(x+.37,y,z+.32),P(x+.37,y,z-.32),'#ffedbf');
      fx.litPanel(P,x,10.65,-7.04,3.68,.14,'#ffe2a4');
      fx.litPanel(P,x,16.74,-7.04,3.68,.16,'#fff4c9');
      fx.wallWash(...frame(P,x-2,x+2,6.36,11.6,-6.96),'#99653a');
    }
    for(const y of [17.93,19.4])fx.litPanel(P,0,y,2.49,30.9,.12,'#ffe6ac');
    fx.litPanel(P,-26.7,16.96,8.87,21.8,.12,'#ffe3ae');
    for(const x of [-6,-3,0,3,6]){
      fx.litPanel(P,x,10.24,-6.61,2.85,.074,'#ffdb94');
      fx.litPanel(P,x,16.45,-6.61,2.85,.074,'#ffe4aa');
    }
    for(const d of [-3.55,-1.77,0]){
      const pt=(t,h)=>P(-1.95+10.6*t,floor+6.1*t+h,1.73-5.45*t+d);
      fx.litQuad(pt(0,.88),pt(1,.88),pt(1,.96),pt(0,.96),'#ffd28b');
    }
    fx.wallWash(...frame(fs[0].at,-9.23,9.23,14.4,55,.064),'#a96451');
    fx.wallWash(...frame(P,-15.5,15.5,19.8,53,.09),'#946048');
    fx.litPanel(P,0,12.45,-2.98,31,.088,'#ffd58b');
    for(const x of [-31,-25,-19,-12,-6,0,6,12])fx.wallWash(P(x-4,floor+.035,-4),P(x+4,floor+.035,-4),P(x+4,floor+.035,12),P(x-4,floor+.035,12),'#b27e4f');
    for(let i=5;i<16;i++){
      const f=fs[i];
      fx.wallWash(...frame(f.at,-f.w/2,f.w/2,15.5,50,.09),'#997061');
    }
    for(const x of [-13.5,13.5])fx.wallWash(...frame(P,x-1.95,x+1.95,19.8,48,.71),'#95654b');
    fx.wallWash(P(-36,6.35,10.4),P(-28,6.35,13.4),P(-29,6.35,15.5),P(-37,6.35,15.5),'#28cddb');
  }
  function draw(b,group,signs,fixtures,height,far){
    const podium=b.id===14233388;
    if(!group)return;
    const fs=faces(b.p),m=shell('時代廣場 · '+(podium?'羅素街':b.id===14254219?'一座':'二座'),group,'rooms');
    cap(m,b.p.map(([x,z])=>[x,b.top,z]),'#afaaa1');
    if(!podium){
      for(const [i,f] of fs.entries()){
        if(b.id===14254219&&i<2)granite(m,f,b.basePD,b.top,far);
        else curtain(m,f,b.basePD,b.top,b.id===14254219&&i===2,far);
        panel(m,f.at,-f.w/2,f.w/2,b.top-1.22,b.top,.12,'#e2c3ab');
      }
      m.finish();return;
    }
    for(const [i,f] of fs.entries()){
      const low=!far&&i>=2&&i<=4?19.55:b.basePD,w=f.w/2;
      if(i===2)curtain(m,f,low,b.top,true,far);
      else if(i<=16||i>=28)granite(m,f,low,b.top,far);
      else{
        granite(m,f,low,15,far);
        curtain(m,f,15,b.top,false,far);
      }
      if(i>=6&&i<=13){
        curtain(m,{w:f.w,at:(x,y,d)=>f.at(x,y,.18+d)},34,57,false,far);
        for(const y of [33.4,57])panel(m,f.at,-w,w,y,y+.56,.31,'#dfc5ad');
      }
      if(!far&&i>=5&&i<14){
        arcade(m,signs,f.at,-w,w,6.22,.13,Math.ceil(f.w/4.9));
        panel(m,f.at,-w,w,12.08,12.42,.23,'#b89970');
        panel(m,f.at,-w,w,12.42,15.96,.18,'#4a5e66',[0,0,.12,.08]);
        for(const y of [16,16.41,19.52,30.5])panel(m,f.at,-w,w,y,y+.18,.22,'#ebcaaa');
        fixtures?.litPanel(f.at,0,12.2,.26,f.w,.08,'#ffe3a8');
        if(i===10||i===13){
          panel(m,f.at,-w,w,18,33,.23,'#4d372b');
          sign(signs,'silk',frame(f.at,-w+.14,w-.14,18.17,32.83,.28),lanterns,true);
        }
      }
      if(!far&&[0,14,16,17,19,25,28].includes(i)&&f.w>4.5)
        arcade(m,signs,f.at,-w,w,5.25,.1,Math.max(1,Math.round(f.w/5.55)));
    }
    arch(m,signs,far);
    if(!far){
      if(fixtures)illuminate(fixtures,fs);
      blade(m,fs[0],signs);plaza(m,group,height);portico(m,signs);
      panel(m,P,-35.22,-17.44,19.52,30.86,2.59,'#54433b');
      sign(signs,'ad',frame(P,-34.93,-17.73,19.83,30.55,2.68),campaign);
      clockTower(m,signs,fixtures);dial(group);
    }
    m.finish();
  }
  return {draw,terrace,plant,setTime(minutes){minute=Math.floor(minutes)%720;}};
})();
