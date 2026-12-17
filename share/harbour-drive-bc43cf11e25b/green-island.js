// Scenery across the Sulphur Channel. All positions use the game's metre grid.
window.HKGreenIsland=(()=>{
  function createIsland(data,key,name,en,alias){
    const {x:west,z:north,nx,nz,step}=data;
    const east=west+(nx-1)*step,south=north+(nz-1)*step;
    const bytes=atob(data.cm),levels=new Int16Array(nx*nz);
    for(let i=0;i<levels.length;i++)levels[i]=(bytes.charCodeAt(i*2)|bytes.charCodeAt(i*2+1)<<8);
    const sight={key,name,en,alias,x:(west+east)/2,z:(north+south)/2,kind:'island',
      priority:65,scenicOnly:true,notice:'可從堅尼地城西面海旁遠望。'};
    const radius=Math.hypot(east-west,south-north)/2;
    const midHeight=Math.max(...levels)*.005;

    function heightAt(x,z){
      if(x<west||x>=east||z<north||z>=south)return undefined;
      const u=(x-west)/step,v=(z-north)/step,i=Math.floor(u),j=Math.floor(v);
      const a=u-i,b=v-j,k=j*nx+i;
      if(a+b<=1)return (levels[k]*(1-a-b)+levels[k+1]*a+levels[k+nx]*b)*.01;
      return (levels[k+nx+1]*(a+b-1)+levels[k+1]*(1-b)+levels[k+nx]*(1-a))*.01;
    }
    function mesh(compact){
      const positions=[],indices=[],colours=[];
      const rock=new THREE.Color('#938d7b'),woods=new THREE.Color('#304f39');
      const bush=new THREE.Color('#748847'),tint=new THREE.Color();
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
        const k=j*nx+i,y=levels[k]*.01,x=i*step,z=j*step;
        positions.push(west+x,y,north+z);
        const slope=Math.hypot(levels[j*nx+Math.min(i+1,nx-1)]-levels[j*nx+Math.max(i-1,0)],
          levels[Math.min(j+1,nz-1)*nx+i]-levels[Math.max(j-1,0)*nx+i])/(200*step);
        const patches=.5+.19*Math.sin(x*.043+z*.037)+.16*Math.cos(z*.089-x*.031)+.13*Math.sin(x*.19+z*.14);
        const grass=THREE.MathUtils.smoothstep(y,1.5,13)*(1-THREE.MathUtils.smoothstep(slope,.65,1.45));
        tint.copy(woods).lerp(bush,patches).lerp(rock,1-grass);
        tint.multiplyScalar(.62+.38*THREE.MathUtils.smoothstep(y,0,5)+.09*Math.cos(x*.61+z*.14));
        colours.push(tint.r,tint.g,tint.b);
        if(i+1===nx||j+1===nz)continue;
        // Fully submerged cells have no visible surface.
        if(Math.max(levels[k],levels[k+1],levels[k+nx])>-65)indices.push(k,k+nx,k+1);
        if(Math.max(levels[k+1],levels[k+nx],levels[k+nx+1])>-65)indices.push(k+1,k+nx,k+nx+1);
      }
      // Crags share the terrain buffer. Sample the existing land mask so the
      // channel and waterline stay open at both resolutions.
      for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){
        const k=j*nx+i,y=levels[k]*.01;
        if(y<1.35||y>11||compact&&k%2)continue;
        const x=west+(i+.21*Math.sin(k*37))*step,z=north+(j+.22*Math.cos(k*29))*step;
        const h=.98+.89*Math.cos(k*41),a=positions.length/3;
        positions.push(x+.6,heightAt(x,z)+h,z-.3);
        tint.copy(rock).multiplyScalar(.95+.17*Math.sin(k*11));
        colours.push(tint.r,tint.g,tint.b);
        for(let l=0;l<6;l++){
          const theta=k+Math.PI*l/3;
          const u=x+Math.cos(theta)*step*.59,v=z+Math.sin(theta)*step*.37;
          positions.push(u,Math.min(y-.1,heightAt(u,v)-.25),v);
          colours.push(.108,.109,.091);
          indices.push(a,a+1+(l+1)%6,a+1+l);
        }
      }
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      g.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
      g.setIndex(indices);g.computeVertexNormals();
      const mat=new THREE.MeshLambertMaterial({vertexColors:true});
      // Across open water the wooded silhouette stays visible beyond street haze.
      mat.onBeforeCompile=shader=>{
        shader.vertexShader=shader.vertexShader.replace('#include <fog_vertex>',
          '#include <fog_vertex>\n#ifdef USE_FOG\n vFogDepth *= '+(compact?'0.42':'0.70')+';\n#endif');
      };
      const island=new THREE.Mesh(g,mat);island.name=sight.name;return island;
    }
    function mobileFar(camera){
      const dx=sight.x-camera.position.x,dz=sight.z-camera.position.z;
      if(dx*dx+dz*dz>2350*2350)return 900;
      // Only extend a coastal view when the island actually lies ahead. Include
      // the far shore, while keeping the normal fog and range for inland streets.
      const m=camera.matrixWorld.elements;
      const depth=-dx*m[8]-dz*m[10]-(midHeight-camera.position.y)*m[9];
      return Math.min(2400,Math.max(900,Math.ceil((depth+radius)/150)*150));
    }
    return {sight,coast:data.coast,heightAt,mesh,mobileFar,west,east,north,south};
  }
  const main=createIsland(HKGreenIslandData,'green-island','青洲','Green Island','青州 大青洲 Tsing Chau');
  const little=createIsland(HKLittleGreenIslandData,'little-green-island','小青洲','Little Green Island','小青州 Siu Tsing Chau');
  const islands=[main,little];
  const north=Math.min(main.north,little.north),south=Math.max(main.south,little.south);
  function heightAt(x,z){
    if(x<main.west||x>=little.east||z<north||z>=south)return undefined;
    return main.heightAt(x,z)??little.heightAt(x,z)??-.65;
  }
  function mobileFar(camera){
    return Math.max(main.mobileFar(camera),little.mobileFar(camera));
  }
  return {...main,islands,heightAt,mobileFar};
})();
