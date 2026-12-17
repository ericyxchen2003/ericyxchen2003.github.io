// Complete previously clipped buildings at the Pak Tin and Kowloon Tong edges.
(()=>{
  const data=HKShekKipMei,map=HKMAP,north=HKNorth;
  const replaces=new Set(data.seamBuildingIds);
  const keep=b=>!replaces.has(b.id)||!b.p.some(([x,z])=>Math.abs(x+525)<.2||Math.abs(z+4520)<.2);
  map.buildings=map.buildings.filter(keep);
  north.buildings=north.buildings.filter(keep).concat(data.buildings);
  for(const key of ['roads','parks','paths','decks','piers','excavations','barriers','water','marks','diagonals'])north[key].push(...data[key]);
  for(const [key,rows] of Object.entries(data.nodes))north.nodes[key].push(...rows);
  north.land=data.land;map.terrain.shekKipMei=data.terrain;

  // The 5 m terrain predates Beacon Peak. Cut the private plots into the bank
  // at their surveyed foundations, blending back before the Yin Ping Road end.
  data.terrain.fitPlots=values=>{
    const {x,z,nx,step}=data.terrain;
    const original=new Map();
    for(const b of data.buildings){
      if(!b.en?.startsWith('Beacon Peak House')||b.foundation)continue;
      const xs=b.p.map(p=>p[0]),zs=b.p.map(p=>p[1]);
      const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs);
      for(let j=Math.floor((top-z-15)/step);j<=(bottom-z+15)/step;j++){
        for(let i=Math.floor((left-x-15)/step);i<=(right-x+15)/step;i++){
          const u=x+i*step,v=z+j*step;
          const gap=Math.max(0,left-u,u-right,top-v,v-bottom);
          if(gap>=15)continue;
          const index=j*nx+i;
          if(!original.has(index))original.set(index,values[index]);
          const base=b.basePD*100-12,a=Math.max(0,(gap-step)/(15-step));
          const grade=base+(original.get(index)-base)*a*a*(3-2*a);
          values[index]=Math.min(values[index],Math.round(grade));
        }
      }
    }
  };
  const previous=map.outsideExtension,edge=map.extensionEdge;
  function inside(x,z){
    let odd=false;
    for(let i=0,j=data.outline.length-1;i<data.outline.length;j=i++){
      const a=data.outline[i],b=data.outline[j];
      if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])odd=!odd;
    }
    return odd;
  }
  map.outsideExtension=(x,z)=>previous(x,z)&&!inside(x,z);
  map.extensionEdge=(a,b)=>edge(a,b)||data.outline.some((p,i)=>{
    const q=data.outline[(i+1)%data.outline.length],dx=q[0]-p[0],dz=q[1]-p[1];
    return [a,b].every(([x,z])=>x>=Math.min(p[0],q[0])-.2&&x<=Math.max(p[0],q[0])+.2&&z>=Math.min(p[1],q[1])-.2&&z<=Math.max(p[1],q[1])+.2&&Math.abs(dx*(z-p[1])-dz*(x-p[0]))<.2*Math.hypot(dx,dz));
  });
})();
