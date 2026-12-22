// These details stay in the offline ground tiles, including at mobile detail levels.
const wanChaiTrack={x:817,z:1628,angle:Math.atan2(137,50),halfStraight:42,radius:46.3};
// Align markings with each surveyed court. The same rectangles reserve
// the playing surface and its run-off from procedural tree planting.
const bayFields=HKKennedyTownSites.bayCourts.map(({p,sport,id})=>{
  const [a,b,c]=p,dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),w=Math.hypot(c[0]-b[0],c[1]-b[1]);
  const t=Math.atan2(dz,dx)+(len<w?Math.PI/2:0);
  return {id,sport,x:(a[0]+c[0])/2,z:(a[1]+c[1])/2,t,cos:Math.cos(t),sin:Math.sin(t),u:Math.max(len,w)/2,v:Math.min(len,w)/2};
});
HKKennedyTownSites.bayFields=bayFields;
HKKennedyTownSites.onTrack=(x,z)=>{
  if(x>1000&&x<1540&&z>2280&&z<2900&&HKSanPoKong.contains(HKKennedyTownSites.race[0],x,z))return true;
  if(z>4010&&x>2290&&x<2740&&(HKSanPoKong.contains(HKKennedyTownSites.reservoir,x,z)||
      HKSanPoKong.contains(HKKennedyTownSites.cricket,x,z)))return true;
  if(x>1670&&x<2210&&(z>1260&&z<1840||z>2170&&z<2690)||
     x>2220&&x<2400&&z>3870&&z<4050)return bayFields.some(f=>{
    const u=x-f.x,v=z-f.z;
    return Math.abs(u*f.cos+v*f.sin)<f.u+2&&Math.abs(v*f.cos-u*f.sin)<f.v+2;
  });
  const t=wanChaiTrack,dx=x-t.x,dz=z-t.z;
  if(Math.abs(dx)>95||Math.abs(dz)>95)return false;
  const a=Math.cos(t.angle),b=Math.sin(t.angle);
  return Math.hypot(Math.max(0,Math.abs(dx*a+dz*b)-t.halfStraight),dz*a-dx*b)<t.radius+2;
};
HKKennedyTownSites.paint=ctx=>{
  ctx.save();
  function path(p){ctx.beginPath();for(const [i,v] of p.entries())i?ctx.lineTo(...v):ctx.moveTo(...v);}
  // The terminus encloses a paved sitting-out space. Keep the rail bed
  // and the boarding edge in the baked ground layer, below the steel rails.
  ctx.save();
  ctx.fillStyle='#afa593';ctx.beginPath();ctx.arc(6200,2017,11,0,Math.PI*2);ctx.fill();
  const loop=HKKennedyTownSites.tramRuns.find(r=>r.terminus==='KTT').p;
  path([...loop.slice(-17),...loop.slice(1,23)]);
  ctx.lineWidth=4.4;ctx.strokeStyle='#706f64';ctx.stroke();
  ctx.lineWidth=3.85;ctx.strokeStyle='#545753';ctx.stroke();
  ctx.fillStyle='#b8ad95';ctx.fillRect(6192,2001.7,15.8,2.55);
  ctx.restore();
  // The lake is inland at about 220 m. Harbour water is at sea level.
  const {reservoir,cricket}=HKKennedyTownSites;
  ctx.save();
  path(reservoir);ctx.closePath();
  ctx.fillStyle='#387d7a';ctx.fill();
  ctx.strokeStyle='#738675';ctx.lineWidth=2.8;ctx.stroke();ctx.clip();
  ctx.strokeStyle='#619992';ctx.lineWidth=5;ctx.stroke();
  ctx.restore();
  ctx.save();
  path(cricket);ctx.closePath();ctx.clip();
  ctx.fillStyle='#57875b';ctx.fill();
  ctx.translate(2379,4087);ctx.rotate(-.55);
  ctx.fillStyle='#63905c';
  for(let i=-8;i<8;i+=2)ctx.fillRect(i*9,-80,9,160);
  ctx.strokeStyle='#e6dfbe';ctx.lineWidth=.6;
  ctx.beginPath();ctx.ellipse(0,0,46,41,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#c8b67a';ctx.fillRect(-12,-3,24,6);
  ctx.strokeRect(-10,-2,20,4);ctx.restore();
  // Bake broad bands against the surveyed inside rail. Crop the outer
  // edge against the racing parcel to leave the public entrances clear.
  ctx.save();
  const [outer,inner]=HKKennedyTownSites.race;
  path(outer);ctx.closePath();ctx.clip();ctx.lineJoin='round';
  path(inner);ctx.closePath();ctx.fillStyle='#70955d';ctx.fill();
  for(const [w,col] of [[62,'#ae9167'],[55,'#446e3b'],[52,'#749641'],
                       [44,'#6b9144'],[35,'#729946'],[26,'#729541'],[16,'#689141'],[6,'#69873b']]){
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();
  }
  ctx.fillStyle='#86a069';ctx.fill();
  ctx.strokeStyle='#f4f2da';ctx.lineWidth=1.05;ctx.stroke();
  path(HKKennedyTownSites.trainingLoop);ctx.lineWidth=4;ctx.strokeStyle='#bd7954';ctx.stroke();
  ctx.restore();
  for(const {x,z,t,u,v,sport,id} of bayFields){
    ctx.save();ctx.translate(x,z);ctx.rotate(t);
    const tennis=sport==='tennis',soccer=sport==='soccer'||sport==='field_hockey'||sport==='multi'||sport==='rugby',basket=sport==='basketball';
    ctx.fillStyle=tennis?'#498476':soccer?'#598668':'#5b8984';
    ctx.fillRect(-u,-v,u*2,v*2);
    const a=u-.32,b=v-.32;
    ctx.fillStyle=tennis?'#3a7392':basket?'#bf7455':'#4e8463';
    ctx.fillRect(-a,-b,2*a,2*b);
    if(z>2200&&soccer){
      ctx.fillStyle=sport==='field_hockey'?'#408583':id===230843887?'#54874b':'#468461';
      for(let i=0;i<12;i+=2)ctx.fillRect(-a+i*a/6,-b,a/6,b*2);
    }
    ctx.strokeStyle='#f1ecce';ctx.lineWidth=z>2200?.52:.24;
    ctx.strokeRect(-a,-b,2*a,2*b);
    ctx.beginPath();ctx.moveTo(0,-b);ctx.lineTo(0,b);ctx.stroke();
    if(sport==='rugby'){
      for(const end of [-1,1]){
        ctx.beginPath();ctx.moveTo(end*(a-22),-b);ctx.lineTo(end*(a-22),b);ctx.stroke();
        ctx.setLineDash([3,3]);
        for(const at of [10,a-5]){
          ctx.beginPath();ctx.moveTo(end*at,-b);ctx.lineTo(end*at,b);ctx.stroke();
        }
        ctx.setLineDash([]);
      }
    }else if(tennis){
      ctx.strokeRect(-a,-b*.75,a*2,b*1.5);
      ctx.strokeRect(-a*.54,-b*.75,a*1.08,b*1.5);
      ctx.beginPath();ctx.moveTo(-a*.54,0);ctx.lineTo(a*.54,0);ctx.stroke();
    }else if(sport!=='bowls'){
      ctx.beginPath();ctx.arc(0,0,soccer?5:1.8,0,Math.PI*2);ctx.stroke();
      for(const s of [-1,1]){
        ctx.save();ctx.scale(s,1);ctx.strokeRect(-a,-b*.34,soccer?7:5,b*.68);
        if(soccer)ctx.strokeRect(-a,-b*.63,12,b*1.26);
        else {ctx.beginPath();ctx.arc(-a+1,0,b*.8,-Math.PI/2,Math.PI/2);ctx.stroke();}
        ctx.restore();
      }
    }
    ctx.restore();
  }
  for(const [kind,areas] of [['pool',HKKennedyTownSites.pools],['pitch',HKKennedyTownSites.pitches]]){
    for(const {p} of areas){
      // The small athletics throwing sectors are not separate ball courts.
      if(kind==='pitch'&&p[0][0]>700)continue;
      ctx.save();path(p);ctx.closePath();ctx.fillStyle=kind==='pool'?'#64b8c9':'#72a394';ctx.fill();
      ctx.clip();const a=p[0],b=p[1],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      ctx.translate(...a);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
      ctx.lineWidth=.22;ctx.strokeStyle=kind==='pool'?'#327d99':'#e9e8d5';
      if(kind==='pitch'&&a[0]>0){
        // Southorn's four basketball courts and the football pitch have
        // different orientations. Work in each surveyed rectangle.
        const vs=p.map(([x,z])=>((z-a[1])*(b[0]-a[0])-(x-a[0])*(b[1]-a[1]))/length);
        const low=Math.min(...vs),depth=Math.max(...vs)-low;
        ctx.translate(length/2,low+depth/2);
        if(depth>length)ctx.rotate(Math.PI/2);
        const x=Math.max(depth,length)/2-.75,y=Math.min(length,depth)/2-.75,ball=x<20;
        ctx.fillStyle=ball?'#699d9c':'#508468';
        ctx.fillRect(-x,-y,2*x,2*y);
        ctx.strokeRect(-x,-y,2*x,2*y);
        ctx.beginPath();ctx.moveTo(0,-y);ctx.lineTo(0,y);ctx.stroke();
        ctx.beginPath();ctx.arc(0,0,ball?1.8:6,0,2*Math.PI);ctx.stroke();
        for(const dir of [-1,1]){
          ctx.save();ctx.scale(dir,1);
          if(ball){
            ctx.fillStyle='#c47958';ctx.fillRect(-x,-2.45,5.8,4.9);
            ctx.strokeRect(-x,-2.45,5.8,4.9);
            ctx.beginPath();ctx.arc(-x+1.4,0,6.7,-Math.PI/2,Math.PI/2);ctx.stroke();
          }else{
            ctx.strokeRect(-x,-8,5.6,16);ctx.strokeRect(-x,-15,12.5,30);
          }
          ctx.restore();
        }
      }else if(kind==='pool'){for(let v=-65;v<=65;v+=2.5){ctx.beginPath();ctx.moveTo(-75,v);ctx.lineTo(75,v);ctx.stroke();}}
      else {ctx.strokeRect(.6,-60,length-1.2,120);ctx.beginPath();ctx.moveTo(length/2,-65);ctx.lineTo(length/2,65);ctx.stroke();}ctx.restore();
    }
  }
  // Wan Chai Sports Ground, parallel to the surveyed grandstand.
  // Bake the eight lanes once, along with the centre field and throwing sectors.
  const track=wanChaiTrack;
  ctx.save();ctx.translate(track.x,track.z);ctx.rotate(track.angle);
  const oval=r=>{
    ctx.beginPath();ctx.arc(track.halfStraight,0,r,-Math.PI/2,Math.PI/2);
    ctx.arc(-track.halfStraight,0,r,Math.PI/2,1.5*Math.PI);ctx.closePath();
  };
  oval(track.radius);ctx.fillStyle='#b76751';ctx.fill();
  oval(36.5);ctx.fillStyle='#658f62';ctx.fill();
  ctx.strokeStyle='#f3dfcb';ctx.lineWidth=.155;
  for(let i=0;i<=8;i++){oval(36.5+i*1.22);ctx.stroke();}
  for(const dir of [-1,1]){
    ctx.beginPath();ctx.moveTo(dir*42,36.5);ctx.lineTo(dir*42,46.3);ctx.stroke();
    ctx.beginPath();ctx.moveTo(dir*54,-12);ctx.lineTo(dir*32,-25);ctx.moveTo(dir*54,-12);ctx.lineTo(dir*27,-5);ctx.stroke();
  }
  ctx.restore();
  // Stone bands around the waterfront monument.
  ctx.save();ctx.translate(397,1291);
  for(const [r,col] of [[10,'#a59587'],[9.5,'#ccbfb0'],[6,'#aa9585'],[5.6,'#d5c3aa']]){
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();
  }
  ctx.restore();
  // Granite bands and paired warm inlays follow the pedestrian approaches.
  // End short of each traffic lane so they cannot hide stop lines or rails.
  for(const [x,z,u,v,width] of [
    [1498,1644,1537,1746,8],[1419,1699,1518,1700,7],[1534,1736,1606,1721,7],
    [1614,1723,1629,1771,7],[1352,1877,1390,1862,5]
  ]){
    const len=Math.hypot(u-x,v-z);
    ctx.save();ctx.translate(x,z);ctx.rotate(Math.atan2(v-z,u-x));
    ctx.fillStyle='#baafa0';ctx.fillRect(0,-width/2,len,width);
    ctx.fillStyle='#897f74';
    for(let i=0;i<len;i+=3.2)ctx.fillRect(i,-width/2,.23,width);
    for(const side of [-1,1]){
      ctx.fillRect(0,side*(width/2-.75),len,.26);
      ctx.fillStyle='#d6b887';ctx.fillRect(0,side*(width/2-1.18),len,.24);
      ctx.fillStyle='#897f74';
    }
    ctx.restore();
  }
  // The Peak Tram climbs on its own ballast and rails through the hillside.
  for(const line of HKKennedyTownSites.funicular||[]){
    path(line);ctx.strokeStyle='#8b8981';ctx.lineWidth=2.7;ctx.stroke();
    for(const offset of [-.76,.76]){
      const rail=line.map(([x,z],i)=>{
        const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)];
        const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1;
        return [x+offset*dz/len,z-offset*dx/len];
      });
      path(rail);ctx.strokeStyle='#c2c1b8';ctx.lineWidth=.17;ctx.stroke();
    }
  }
  ctx.strokeStyle='#a79e8a';ctx.lineWidth=.19;
  for(const line of HKKennedyTownSites.rails){
    for(const side of [-.53,.53]){const rail=line.map(([x,z],i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)||1;return [x+side*dz/n,z-side*dx/n];});path(rail);ctx.stroke();}
  }
  ctx.restore();
};
