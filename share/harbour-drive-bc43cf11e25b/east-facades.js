// Fittings are emitted into the existing building shell. Dimensions are metres
// in a face-local frame: along the wall, absolute elevation, outward offset.
window.HKEastFacades=(()=>{
  function pane(m,f,u,y,w,h,d,c,uv){
    const a=u-w/2,b=u+w/2;
    m.quad(f.at(a,y,d),f.at(b,y,d),f.at(b,y+h,d),f.at(a,y+h,d),c,uv);
  }
  function fin(m,f,u,y,w,h,back,front,c,side='#657077'){
    pane(m,f,u,y,w,h,front,c);
    for(const x of [u-w/2,u+w/2])
      m.quad(f.at(x,y,back),f.at(x,y,front),f.at(x,y+h,front),f.at(x,y+h,back),side);
  }
  function lip(m,f,u,y,w,h,back,front,c,under='#70695c'){
    pane(m,f,u,y,w,h,front,c);
    for(const z of [y,y+h])m.quad(f.at(u-w/2,z,back),f.at(u+w/2,z,back),
      f.at(u+w/2,z,front),f.at(u-w/2,z,front),z===y?under:c);
  }
  // The texture already includes sills, blinds and condensers. Reserve
  // geometry for projecting balconies, cores and horizontal fire breaks.
  const balconies=new Set(['garden','grand','hiu','sceneway','waterfront']);
  const paired=new Set(['regent','telford','amoy','jade','laguna','ctr','chi','tak']);
  const banded=new Set(['south','tat','tai','yau','lower','choifook','ping','kwong']);
  function housing(m,f,k,id,base,top,wall,accent,far){
    const w=f.w,h=top-base,rows=Math.max(1,Math.round(h/2.94));
    const privateBay=balconies.has(k),twins=paired.has(k),bands=banded.has(k);
    const wide=w>5.3,span=w*(wide?(twins?.78:privateBay?.9:.8):.78);
    const cols=Math.max(1,Math.round(span/(privateBay?2.68:2.14)));
    const a=(id%13)/16,b=((id>>4)%13)/16;
    const sill=base+Math.min(.24*h,wide&&h>16?1.9:.45),cap=top-Math.min(.2*h,.85);
    if(far){
      pane(m,f,0,sill,span,cap-sill,.06,privateBay?'#66848d':'#859598');
      if(wide)pane(m,f,-w*.447,base,w*.09,h,.105,accent);
      if(wide&&twins)pane(m,f,w*.447,base,w*.09,h,.105,accent);
      return;
    }
    pane(m,f,0,sill,span,cap-sill,.06,wall,[a,b,a+cols/16,b+rows/16]);
    if(!wide){
      if(w>3.6)pane(m,f,0,cap,w,top-cap,.1,accent);
      return;
    }
    const pitch=(cap-sill)/rows;
    for(const side of [-1,1]){
      const col=side===-1||twins?accent:wall;
      fin(m,f,side*w*(privateBay?.468:.447),base,w*(privateBay?.055:.085),h,0,.215,col);
    }
    if(cols>=4)for(let i=2;i<cols;i+=3)
      pane(m,f,(i/cols-.5)*span,sill,.24,cap-sill,.15,twins?accent:wall);
    if(privateBay){
      for(let j=1;j<rows;j++){
        const y=sill+j*pitch;
        lip(m,f,0,y-.4,w*.906,.47,0,.36,wall,'#70685b');
        pane(m,f,0,y+.08,w*.907,.125,.38,accent);
      }
    }else{
      for(let j=bands?5:8;j<rows;j+=bands?6:9)
        pane(m,f,0,sill+j*pitch-.33,w*.99,.57,.25,accent);
    }
    if(h>14){
      pane(m,f,0,base,w*.99,sill-base,.11,privateBay?'#45575d':'#9a9285');
      pane(m,f,0,cap,w,top-cap,.27,accent);
      pane(m,f,0,cap-.22,w,.21,.24,'#5f6e71');
    }
  }

  // Recessed frame and canopy, with warm ceiling strips using the shared
  // emissive mask. Keep the sides within the existing entrance apron.
  const lamp=[.966,.034,.966,.034];
  function doors(m,f,y,w,h,accent,depth){
    const bay=w/7;
    pane(m,f,0,y,w,h,.19,'#1d3039');
    for(let i=-3;i<=3;i++){
      const x=i*bay;
      pane(m,f,x,y+.13,bay-.09,h-.24,.23,Math.abs(i)<2?'#233d47':'#496c75');
      pane(m,f,x,y+h*.72,bay-.08,h*.23,.255,i%2?'#82a8ae':'#628185');
      pane(m,f,x,y+h*.4,bay-.09,.08,.27,'#bdcebe');
      if(Math.abs(i)<2)pane(m,f,x+.08,y+.84,.045,.61,.29,'#eddfbc');
    }
    for(const s of [-1,1]){
      fin(m,f,s*(w/2-.23),y,.44,h,.14,.29,'#e4d9c3','#76634d');
      pane(m,f,s*(w/2-.23),y+.1,.16,h-.22,.315,accent);
    }
    lip(m,f,0,y+h-.16,w+.45,.23,.15,depth,accent,'#a99274');
    pane(m,f,0,y+h-.13,w+.23,.055,depth+.024,'#fff0c3',lamp);
  }

  // Segment a bowed glazed entrance, with real returns and a continuous brow.
  function bow(m,f,y,w,h,offset,depth,trim){
    const n=Math.max(8,Math.ceil(w/2.35));
    const at=(i,t,d)=>f.at((i/n-.5)*w,y+t,offset+depth*(1-(2*i/n-1)**2)+d);
    for(let i=0;i<n;i++){
      const strip=(t,b,d,col,uv)=>m.quad(at(i,t,d),at(i+1,t,d),at(i+1,b,d),at(i,b,d),col,uv);
      strip(0,h,0,i%4===1?'#438491':'#34707d',[i/16,0,(i+1)/16,Math.max(1,Math.round(h/4))/16]);
      for(let t=3.5;t<h-.6;t+=3.5)strip(t,t+.18,.065,'#a6c9c7');
      m.quad(at(i,0,.13),at(i+.067,0,.13),at(i+.067,h,.13),at(i,h,.13),'#c2dada');
      strip(h-.56,h,.24,trim);
      strip(h-.68,h-.59,.26,'#ffebbf',lamp);
      m.quad(at(i,h,.24),at(i+1,h,.24),f.at(((i+1)/n-.5)*w,y+h,0),f.at((i/n-.5)*w,y+h,0),trim);
      m.quad(at(i,0,0),at(i+1,0,0),f.at(((i+1)/n-.5)*w,y,0),f.at((i/n-.5)*w,y,0),'#686f69');
    }
    for(const i of [0,n])m.quad(at(i,0,0),at(i,h,0),at(i,h,-offset),at(i,0,-offset),trim);
  }
  // Roof gardens fit inside the inset surveyed roof, well back from its edge.
  function terrace(m,x,z,y,w,l){
    function block(u,v,b,a,h,d,col,side){
      const corners=[[u-a/2,v-d/2],[u+a/2,v-d/2],[u+a/2,v+d/2],[u-a/2,v+d/2]];
      const ring=corners.map(([dx,dz])=>[x+dx,y+b+h,z+dz]);
      m.quad(...ring,col);
      for(let i=0;i<4;i++){
        const p=ring[i],q=ring[(i+1)%4];
        m.quad(p,q,[q[0],y+b,q[2]],[p[0],y+b,p[2]],side);
      }
    }
    block(0,0,0,w,.14,l,'#cfb997','#9d9482');
    block(0,0,.14,w-8,.08,l-11,'#81a253','#5b713d');
    for(const s of [-1,1]){
      block(s*(w/2-1.3),0,.14,2.55,.44,l,'#62794a','#e5dbc6');
      for(let i=0;i<9;i++)block(s*(w/2-1.3),l*(i-4)/9,.58,2.38,.49+.44*Math.cos(i*3+s),l/9-.09,
        ['#688740','#86a85a','#527845'][(i+1+s)%3],'#455e33');
      for(const v of [-1,1])block(s*5,v*1.32-l*.5+2.6,.14,.16,2.67,.16,'#d3c0a0','#7f6454');
    }
    for(let j=0;j<12;j++)block(j-5.5,2.6-l/2,2.81,.6,.21,3.8,'#ece1b9','#ac8462');
  }
  return {pane,fin,lip,housing,doors,bow,lamp,terrace};
})();
