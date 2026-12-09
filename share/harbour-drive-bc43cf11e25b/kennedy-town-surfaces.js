// These details stay in the offline ground tiles, including at mobile detail levels.
HKKennedyTownSites.paint=ctx=>{
  ctx.save();
  function path(p){ctx.beginPath();for(const [i,v] of p.entries())i?ctx.lineTo(...v):ctx.moveTo(...v);}
  for(const [kind,areas] of [['pool',HKKennedyTownSites.pools],['pitch',HKKennedyTownSites.pitches]]){
    for(const {p} of areas){
      ctx.save();path(p);ctx.closePath();ctx.fillStyle=kind==='pool'?'#64b8c9':'#72a394';ctx.fill();
      ctx.clip();const a=p[0],b=p[1],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      ctx.translate(...a);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
      ctx.lineWidth=.22;ctx.strokeStyle=kind==='pool'?'#327d99':'#e9e8d5';
      if(kind==='pool'){for(let v=-65;v<=65;v+=2.5){ctx.beginPath();ctx.moveTo(-75,v);ctx.lineTo(75,v);ctx.stroke();}}
      else {ctx.strokeRect(.6,-60,length-1.2,120);ctx.beginPath();ctx.moveTo(length/2,-65);ctx.lineTo(length/2,65);ctx.stroke();}ctx.restore();
    }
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
