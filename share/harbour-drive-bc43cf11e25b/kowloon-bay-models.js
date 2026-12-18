// All dimensions follow LandsD podium and tower parts. A shared room mask
// keeps lit windows independent of the number of storeys on these estates.
window.HKKowloonBayModels=(()=>{
  const sites=HKKowloonBaySites,{faces,shell,badge,artwork}=HKCoastModels.geometry;
  const kinds=new Map(Object.entries(sites.groups).flatMap(([k,ids])=>ids.map(i=>[i,k])));
  const replaces=b=>!b.foundation&&kinds.has(b.id);
  const homes={regent:['#eee3cd','#bc8472'],kai:['#e2d6c2','#c58d6c'],chi:['#e7e5d5','#649f97'],
    tai:['#eee1ce','#81a2a1'],telford:['#e8dcc7','#987466']};
  const offices=[['#386376','#bfcdcf'],['#618087','#dddacb'],['#365668','#849ba0'],['#528188','#d4d6ce']];
  function rect(m,f,u,y,w,h,d,col,uv){
    m.quad(f.at(u-w/2,y,d),f.at(u+w/2,y,d),f.at(u+w/2,y+h,d),f.at(u-w/2,y+h,d),col,uv);
  }
  function lid(m,b,y,col,slope=()=>0){
    const rings=[b.p,...b.holes||[]].map(r=>r.map(([x,z])=>new THREE.Vector2(x,z))),v=rings.flat();
    for(const tri of THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))
      m.tri(...tri.map(i=>[v[i].x,y+slope(v[i].x,v[i].y),v[i].y]),col);
  }
  function doorway(m,f,y,w,far){
    rect(m,f,0,y,w,4.25,.21,'#294750');
    if(far)return;
    for(let j=-3;j<=3;j++)rect(m,f,j*w/7,y+.22,w/7-.18,3.58,.24,j%2?'#688888':'#41636c');
    for(const x of [-1,1])rect(m,f,x*.87,y,.09,3.96,.27,'#d9d6c8');
    m.quad(f.at(-w*.57,y+4.25,.1),f.at(w*.57,y+4.25,.1),f.at(w*.57,y+4.33,1.3),f.at(-w*.57,y+4.33,1.3),'#637578');
    rect(m,f,0,y+4.31,w*1.14,.22,1.3,'#e3cfac');
  }
  function block(b,k,g,signs,height,far){
    const id=b.id%1000000,home=homes[k],base=b.basePD,top=b.top,h=top-base;
    const [wall,edge]=home||(k==='towers'?['#426978','#b5c5c9']:id===161743?['#576370','#e2c68e']:offices[id%4]);
    const m=shell(b.n,g,far?false:'rooms'),outer=faces(b.p),front=outer[sites.fronts[b.id]]||outer.reduce((a,f)=>a.w>f.w?a:f);
    lid(m,b,top,home?'#c5c1ae':'#809296');
    for(const f of [...outer,...(b.holes||[]).flatMap(faces)]){
      const w=f.w,l=f.at(-w/2,base,0),r=f.at(w/2,base,0);
      if(!b.base){for(const p of [l,r])p[1]=Math.min(p[1],height(p[0],p[2])-.5);}
      m.quad(l,r,f.at(w/2,top,0),f.at(-w/2,top,0),wall);
      if(w<1.9||h<3)continue;
      const floors=Math.max(1,Math.round(h/(home?3:4))),bays=Math.max(1,Math.round(w/(home?2.55:2.1)));
      const phase=(id%11)/16,uv=[phase,0,phase+bays/16,floors/16];
      if(home){
        HKEastFacades.housing(m,f,k,b.id,base,top,wall,edge,far);
      }else{
        rect(m,f,0,base,w,h,.05,wall,uv);
        rect(m,f,0,top-1.45,w,1.45,.14,edge);
        if(!far){
          for(let i=1;i<bays;i++)rect(m,f,(i/bays-.5)*w,base,i%5===0?.26:.09,h,.11,i%5===0?edge:'#77959d');
          for(let j=1;j<floors;j++)rect(m,f,0,base+h*j/floors,w,j%7===0?.7:.18,.12,j%7===0?edge:'#84999d');
          if(id===161743&&w>15)for(let j=0;j<4;j++)rect(m,f,(j/4-.375)*w,base,w*.034,h,.19,'#c2ac85');
        }
      }
      if(!far&&front===f&&w>7&&h>8&&base<9){
        doorway(m,f,base,Math.min(13,w*.79),false);
        if(signs&&b.n)badge(f,signs,base+5.7,.33,Math.min(13,w*.87),1.86,
          id===187746?['周大福保險中心','CTF LIFE TOWER','#1d5461']:[b.n,b.en,'#314953']);
      }
    }
    m.finish(false,home&&!far?HKCoastModels.geometry.apartmentFinish():null);
  }
  function logo(f,signs,y,d,w){
    if(!signs)return;
    const tex=artwork('kb-megabox',(c,w,h)=>{
      c.fillStyle='#fffefa';c.textBaseline='middle';c.textAlign='center';
      c.font='900 116px Arial';c.fillText('mega',155,52,296);
      c.font='900 102px Arial';c.fillText('BOX',403,59,196);
    });
    signs.quad(tex,[f.at(-w/2,y-w/8,d),f.at(w/2,y-w/8,d),f.at(w/2,y+w/8,d),f.at(-w/2,y+w/8,d)]);
  }
  function mega(b,g,signs,height,far){
    const id=b.id%1000000,m=shell('MegaBox',g),base=b.basePD,h=b.top-base;
    const red='#d72632',trim='#ae1c2b';
    lid(m,b,b.top,'#928986');
    for(const f of faces(b.p)){
      const w=f.w;
      rect(m,f,0,base,w,h,0,id===107874?'#70787b':red);
      if(id===107874||w<4)continue;
      if(!far)for(let i=1;i<w/3;i++)rect(m,f,-w/2+3*i,base,.06,h,.045,trim);
      if(id===105236){
        const p=f.at(0,0,0),y=Math.min(height(p[0],p[2])-.3,base);
        rect(m,f,0,y,w,14-y,.08,'#3a5863');
        for(const level of [9,13.5,16,53,57])rect(m,f,0,level,w,.52,.14,'#a61f2a');
        if(!far)for(let u=2;u<w;u+=3.25)rect(m,f,u-w/2,y,.22,14-y,.18,'#aea69a');
        if(w>23){
          doorway(m,f,Math.max(base,y),Math.min(20,w*.58),far);
          logo(f,signs,11.45,.27,Math.min(13,w*.62));
        }
      }else if(id===105303&&w>60)logo(f,signs,b.top-10,.32,36);
    }
    if(id===91684){
      // The projecting convex screen spans both storeys of the measured box.
      const f={at:(u,y,d)=>[3962.7-u*.9954-d*.0955,y,-2670.42+u*.0955-d*.9954]};
      const depth=u=>13.2-6*(u/49.8)**2;
      const at=(u,y,offset=0)=>f.at(u,y,depth(u)+offset);
      const n=far?14:36;
      for(let i=0;i<n;i++){
        const u=99.6*(i/n-.5),v=99.6*((i+1)/n-.5);
        m.quad(at(u,34),at(v,34),at(v,106.1),at(u,106.1),i%3===0?'#ce202d':red);
        m.quad(at(u,106.1),at(v,106.1),f.at(v,106.1,0),f.at(u,106.1,0),'#a62b34');
        if(!far)for(let j=36;j<106;j+=3)m.quad(at(u,j,.04),at(v,j,.04),at(v,j+.085,.04),at(u,j+.085,.04),trim);
      }
      // Deep circular reveal, curtain glass, stainless perimeter and transoms.
      const cy=65.8,r=19.8,N=far?32:64;
      const arc=(i,r,d)=>f.at(Math.cos(i*2*Math.PI/N)*r,cy+Math.sin(i*2*Math.PI/N)*r,d);
      for(let i=0;i<N;i++){
        m.tri(f.at(0,cy,13.5),arc(i,r,13.5),arc(i+1,r,13.5),i<N/2?'#5a8191':'#335666');
        m.quad(arc(i,r,13.5),arc(i+1,r,13.5),arc(i+1,r+.27,14.8),arc(i,r+.27,14.8),'#20373c');
        m.quad(arc(i,r+.27,14.8),arc(i+1,r+.27,14.8),arc(i+1,r+1.07,14.8),arc(i,r+1.07,14.8),'#e3dace');
      }
      for(let i=-6;i<=6;i++){
        const u=i*3,len=2*Math.sqrt(r*r-u*u);
        rect(m,f,u,cy-len/2,.26,len,14.3,'#c1c8bf');
        rect(m,f,0,cy+u-.15,len,.3,14.33,'#cbc9bc');
      }
      // Alternate escalators behind the blue glazing. Keep the circular
      // silhouette clear even from street level at the foot of the podium.
      for(let j=0;j<4;j++){
        const a=j%2?-11:11,y=cy-12+j*6;
        m.quad(f.at(a,y,13.8),f.at(-a,y+5.5,13.8),f.at(-a,y+6.4,13.8),f.at(a,y+.9,13.8),'#a6b3ae');
        rect(m,f,0,y-.65,27,.5,13.8,'#dae2d3');
      }
      if(!far){
        for(const side of [-1,1]){
          const x=side*34;
          rect(m,f,x,53,16,26,14.5,'#91323a');
          rect(m,f,x,54,15,24,14.64,side===1?'#234983':'#e5d8c6');
          for(let j=0;j<9;j++){
            const u=x-6+j*1.45;
            rect(m,f,u,55,1.05,5+Math.sin(j*.7)*4,14.74,side===1?'#6486b1':'#aa7560');
          }
          if(signs){
            const word=side===1?'IKEA':'GigaSports';
            const ad=artwork('kb-'+word,(c,w,h)=>{
              c.fillStyle=side===1?'#ffcf36':'#20495b';c.fillRect(0,0,w,h);
              HKDetails.lettering(c,word,w/2,62,'900 104px',side===1?'#204282':'#ffffff');
            });
            signs.quad(ad,[f.at(x-7,66,14.85),f.at(x+7,66,14.85),f.at(x+7,69.6,14.85),f.at(x-7,69.6,14.85)]);
          }
        }
        const shop={at:(x,y,d)=>f.at(x,y,11.65+d)};
        // Deep red portal and a segmented glass brow below the drum.
        const {lip,fin,doors}=HKEastFacades;
        doors(m,shop,4.5,18,4.25,red,1.28);
        for(const x of [-9.9,9.9]){
          fin(m,shop,x,4.38,1.8,9.82,.1,.83,red,'#782632');
          for(const p of [-.42,0,.42])rect(m,shop,x+p,4.56,.13,9.19,.89,'#f57756');
        }
        rect(m,shop,0,9,18.1,5,.3,red);
        logo(shop,signs,11.5,.4,15);
        for(let j=-6;j<6;j++){
          const a=j*1.8,b=a+1.8;
          m.quad(shop.at(a,8.88,.36),shop.at(b,8.88,.36),shop.at(b,9.28,2.7),shop.at(a,9.28,2.7),j%2?'#526f78':'#60818a');
          m.quad(shop.at(a,8.92,.38),shop.at(a+.11,8.92,.38),shop.at(a+.11,9.32,2.7),shop.at(a,9.32,2.7),'#bbc8bf');
          if(j%2===0)m.quad(shop.at(a,10.08,.45),shop.at(a+.09,10.08,.45),shop.at(a+.09,9.3,2.69),shop.at(a,9.3,2.69),'#b5c6ca');
        }
        lip(m,shop,0,9.04,21.6,.25,2.54,2.75,'#c8c7b9');
        for(let i=0;i<32;i++){
          m.quad(arc(2*i,r+1.15,14.86),arc(2*i+.11,r+1.15,14.86),
            arc(2*i+.11,r+1.91,14.86),arc(2*i,r+1.91,14.86),'#d3c2ae');
        }
        const lights=shell('MegaBox · 燈帶',g);
        rect(lights,shop,0,9.07,21.5,.125,2.79,'#ffe7c0');
        for(let j=0;j<N;j++)lights.quad(arc(j,r+.37,14.87),arc(j+1,r+.37,14.87),arc(j+1,r+.69,14.87),arc(j,r+.69,14.87),'#ffddae');
        for(let j=-2;j<3;j++)rect(lights,f,0,cy+j*6-.5,27,.18,14.04,'#ffc794');
        rect(lights,shop,0,8.77,20.5,.12,1.35,'#fce3bb');
        lights.finish('night');
      }
      logo(f,signs,97.25,13.5,43);
    }
    m.finish();
  }
  function carbon(b,g,signs,height,far){
    const m=shell('零碳天地',g),high=b.id%1000000===229184;
    const roof=(x,z)=>high?Math.min(0,(-z-2815)*.187):0;
    lid(m,b,b.top,'#274551',roof);
    for(const f of faces(b.p)){
      const p=(u,d=0)=>{const [x,,z]=f.at(u,0,d);return [x,b.top+roof(x,z),z];};
      const w=f.w/2,a=p(-w),c=p(w);
      m.quad(f.at(-w,b.basePD,0),f.at(w,b.basePD,0),c,a,high?'#467072':'#9aafa0');
      if(!high)continue;
      m.quad(a,c,p(w,.88),p(-w,.88),'#e6e4ce');
      if(!far)for(let u=-w;u<w-.22;u+=1.9)
        m.quad(f.at(u,b.basePD,.2),f.at(u+.22,b.basePD,.2),p(u+.22,.2),p(u,.2),'#c99e6c');
    }
    if(high){
      // Clip narrow PV strips to the irregular roof and leave the atrium open.
      for(let z=-2817;z<-2758;z+=far?4:1.8){
        const xs=[];
        b.p.forEach(([x,a],i)=>{const [u,d]=b.p[(i+1)%b.p.length];if((a>z)!==(d>z))xs.push(x+(u-x)*(z-a)/(d-a));});
        xs.sort((a,c)=>a-c);
        const p=(x,z)=>[x,b.top+roof(x,z)+.07,z];
        for(let i=1;i<xs.length;i+=2){
          const a=xs[i-1],c=xs[i];
          m.quad(p(a,z),p(c,z),p(c,z+.12),p(a,z+.12),'#7891a3');
        }
      }
      const f=faces(b.p).sort((a,c)=>c.w-a.w)[0];
      if(signs)badge(f,signs,8,.46,12,2,['零碳天地','CIC ZERO CARBON PARK','#408448']);
    }
    m.finish();
  }
  function draw(b,g,signs,light,height,far){
    const k=kinds.get(b.id);
    if(homes[k]||k==='offices'||k==='towers'){if(g)block(b,k,g,signs,height,far);return;}
    if(k==='mega'){if(g)mega(b,g,signs,height,far);return;}
    if(k==='carbon'){if(g)carbon(b,g,signs,height,far);return;}
    const type=k==='mall'?'mall':k==='station'?'station':k==='school'?'hospital':'sports';
    const palette=k==='mall'?['#e6ddd0','#826446']:k==='school'?['#e2d6c5','#9e6e56']:undefined;
    HKLokFuModels.drawBlock(b,g,signs,light,height,far,type,sites.fronts[b.id],palette);
    if(!g||k!=='mall')return;
    // Model the soffit of the shopping block above the taxi lane.
    const m=shell('德福廣場 · 平台',g);
    if(b.slice){
      lid(m,b,b.basePD,'#d7d6c8');
      if(!far&&b.id%1000000===262950&&b.p.some(([x])=>x<4440)){
        const glow=shell('德福廣場 · 候車處照明',g);
        for(let i=0;i<12;i++){
          const z=-2846+i*5.6,x=4437.4+i*.46;
          for(const offset of [0,8]){
            const a=x+offset;
            m.quad([a-1.82,21.84,z],[a+1.82,21.84,z],[a+1.82,21.84,z+.62],[a-1.82,21.84,z+.62],'#818b87');
            glow.quad([a-1.7,21.82,z+.08],[a+1.7,21.82,z+.08],[a+1.7,21.82,z+.54],[a-1.7,21.82,z+.54],'#fff2d3');
          }
        }
        glow.finish(true);
        const board={at:(u,y,d)=>[4440+u,y,-2834+d]};
        for(const u of [-2.8,2.8])rect(m,board,u,21,.06,.92,.1,'#536064');
        rect(m,board,0,19.98,7,1.32,.1,'#485457');
        if(signs)badge(board,signs,20.64,.14,6.8,1.16,['德福廣場　的士站','TELFORD PLAZA  ·  TAXI','#326463']);
      }
    }
    for(const f of faces(b.p))if(f.w>7&&b.basePD<15&&b.top>19){
      rect(m,f,0,16.12,f.w,3.2,.26,'#36545a');
      rect(m,f,0,19.34,f.w,.48,.32,'#d7b471');
      if(!far)for(let u=1;u<f.w;u+=3.2)rect(m,f,u-f.w/2,16.1,.19,3.27,.30,'#d6d3c1');
      if(signs&&f.w>28)badge(f,signs,18.8,.37,10,1.44,['德福廣場','TELFORD PLAZA','#826446']);
    }
    m.finish();
  }
  return {replaces,building(b,props,signs,height,g){if(replaces(b))draw(b,g,signs,props,height,false);},
    lights(b,p,height){if(replaces(b))draw(b,null,null,p,height,false);},
    distant(b,batch,g,height){if(!replaces(b))return false;draw(b,g,null,null,height,true);return true;}};
})();
