// Infill on the Kowloon City, Lok Fu, Wong Tai Sin and Diamond Hill sheets.
// Only previously generic shells are replaced. Other sites receive a separate
// ground detail pass, bucketed at the feature rather than at the taxi stop.
window.HKWTSEightModels=(()=>{
  const groups={
    plaza:[9004314],shrine:[8174797,8174805],union:[1249614],school:[1137950,1140244,8227993,9172648,11231488,11231475,11111964,11076300,11111965],
    garage:[1303004,8227602,11225109,11170298,11022297,11245945,11186037,11267421,11134911,13225343],
    east:[1175047,8227995,8227583,8227574,1228007,8227579,8227580,1228000,10136939,10228015,1138395],
    vents:[9341800,9292408],fu:[11231214,11231222,11231213,11271847],market:[11231211],
    grand:[11231350,11231348,11231340,11231224,11231230,11231337],mall:[11136267],
    chapel:[11109763],clinic:[11312489,11289851,11312486],temple:[11244268],
    king:[11099099,11253122,11249024,11249224,11249937,11083072,11249936],
    lai:[11239155,11239344],terrace:[11258487,11231477,11231478,11231481,11259708,11272912,11225433,11234397,11231476]
  };
  const types=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const address={
    1249614:['九龍墳場','KOWLOON CHRISTIAN CEMETERY',1796,-4216],
    1137950:['藝術與科技教育中心','ARTS AND TECHNOLOGY EDUCATION CENTRE',1784,-4262],
    1303004:['美東邨 • 美德樓','MEI TAK HOUSE',2137,-4208],
    8227602:['東頭邨停車場','TUNG TAU ESTATE CAR PARK',2376,-4346],
    8227993:['至德公立學校','CHI TAK PUBLIC SCHOOL',2348,-4265],
    11231211:['富山邨街市','FU SHAN ESTATE MARKET',3964,-5242],
    11109763:['恩潮浸信會','GRACE BAPTIST CHURCH',3912,-5160],
    11231475:['真鐸學校','CHUN TOK SCHOOL',3844,-4843],
    11111964:['培敦中學','POOI TUN SECONDARY SCHOOL',3914,-4868],
    11289851:['東九龍分科診所','EAST KOWLOON POLYCLINIC',3942,-4825],
    11244268:['賓霞洞','BUN HA TUNG',3970,-5050],
    11136267:['宏景花園商場','GRAND VIEW GARDEN',3946,-5066]
  };
  const palette={
    east:['#eee2ca','#629c94','#ce7456'], fu:['#ecdfbf','#b07956','#77a297'],
    grand:['#daddce','#438083','#c2a875'], king:['#dfddd3','#758eae','#ac6a56'],
    lai:['#eee1d6','#ac7371','#697d92'],terrace:['#dfdad0','#52717b','#947853']
  };
  const sites=[
    [2412,-4315,'village'],[1957,-4171,'ridge'],[4171,-4766,'summit'],
    [1970,-5368,'court'],[1843,-5342,'stand'],[2424,-5469,'sports'],
    [2422,-5360,'bazaar'],[2361,-4149,'stop'],
    [2957,-4843,'stone'],[2943,-4862,'film'],[3531,-4855,'gallery'],
    [3661,-4926,'cloister'],[3924,-5185,'library'],[4108,-4977,'estate']
  ];
  function allot(stream){for(const row of sites)(stream.bucket(...row.slice(0,2)).weSites??=[]).push(row);}
  function clearTree(x,z){
    return (x>2382&&x<2446&&z>-4329&&z< -4298)||
      (x>1834&&x<1851&&z>-5357&&z< -5328)||(x>2350&&x<2366&&z>-4170&&z< -4130)||
      (x>2937&&x<2949&&z>-4869&&z< -4855);
  }
  const bone='#f4e7cc',jade='#24625f',ink='#263c40',blue='#466575',red='#9f3e30',
    copper='#ba7851',gold='#ecc875',grey='#818b85',tile='#425958',shadow='#172e32';
  function batch(group,signs,height,far=false){
    const {faces,shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,ledge,roof,label}=HKTsimModels.geometry;
    const {plane,glass,block}=HKJordanModels.geometry;
    let m,l,rooms;
    const init=()=>m??=shell('黃大仙 • 八地',group);
    function light(f,u,y,w,h,d,c='#ffd896'){
      if(!far)rect(l??=shell('黃大仙 • 簷下燈',group),f,u,y,w,h,d,c);
    }
    function sign(f,u,y,d,w,h,cn,en='',bg=jade,fg=bone){
      if(!far&&signs)label(signs,f,u,y,d,w,h,cn,en,bg,fg);
    }
    function box(f,u,y,w,h,d,t,c,edge=c){
      block(m,f,u,y,w,h,d,t,c,edge);rect(m,f,u,y,w,h,d,c);
    }
    function ground(f,u,d){
      const [x,,z]=f.at(u,0,d);return height(x,z);
    }
    function post(f,u,y,d,w,c){
      const bottom=ground(f,u,d)-.4;
      box(f,u,bottom,w,y-bottom,d-w/2,w,c);
    }
    function entrance(f,y,u,w,cn,en,tint){
      const n=Math.max(2,Math.floor(w/1.9));
      rect(m,f,u,y-.3,w,3.8,.14,shadow);
      for(let j=0;j<n;j++){
        const a=u+(j+.5-n/2)*w/n;
        rect(m,f,a,y+.16,w/n-.1,2.51,.16,blue);
        rect(m,f,a,y+1.1,w/n-.1,.095,.18,'#c1c5b9');
        light(f,a,y+2.73,w/n-.09,.38,.19);
      }
      block(m,f,u,y+3.18,w+.42,.28,.11,1.16,tint);
      rect(m,f,u,y+3.16,w,.07,1.28,bone);
      sign(f,u,y+4.12,.24,w,1.24,cn,en,tint);
    }
    function closest(fs,x,z){
      const score=f=>{
        const [a,,b]=f.at(0,0,0),[u,,v]=f.at(0,0,1),dx=x-a,dz=z-b;
        return Math.hypot(dx,dz)+((u-a)*dx+(v-b)*dz<=0?140:0)+Math.max(0,7-f.w)*9;
      };
      return fs.reduce((a,b)=>score(a)<score(b)?a:b);
    }
    function draw(b){
      if(!replaces(b))return false;
      const k=types.get(b.id);
      // A single hipped roof covers both surveyed parts of the small temple.
      if(k==='shrine')return true;
      init();
      const a=address[b.id],fs=faces(b.p),front=a?closest(fs,a[2],a[3]):fs.reduce((a,b)=>a.w>b.w?a:b);
      const y=b.basePD,top=b.top,h=top-y,pal=palette[k],garage=k==='garage',vent=k==='vents';
      const wall=pal?.[0]||(garage?'#c1bfaf':vent?'#9cafa8':'#e2dac6');
      const trim=pal?.[1]||(k==='temple'?red:k==='clinic'?'#39788a':k==='market'?copper:jade);
      roof(m,b,top,garage?'#aab2a2':k==='temple'?tile:'#c2c0af');
      for(const ring of b.holes||[])for(const f of faces(ring))rect(m,f,0,y-.25,f.w,h+.25,0,wall);
      for(const f of fs){
        const w=f.w,g=b.base?y:ground(f,0,.18);
        const base=b.base?y-.04:Math.min(y,g,ground(f,-w/2,0),ground(f,w/2,0))-.58;
        rect(m,f,0,base,w,top-base,0,wall);
        if(w<1.65)continue;
        if(k==='plaza'){
          // The mall is cut into two wings and two narrow median strips.
          // Keep the surveyed slot open on both carriageways.
          const [x,,z]=f.at(0,0,0);
          if(b.p.length===4){
            rect(m,f,0,g,w,top-g,.022,'#9b9c91');
            rect(m,f,0,top-.72,w,.71,.044,jade);
            if(!far&&w>6)for(let i=-4;i<=4;i++){
              rect(m,f,i*w/10,g+.36,w*.081,top-g-1.69,.06,'#647f77');
              light(f,i*w/10,top-1.31,w*.062,.08,.09);
            }
            continue;
          }
          rect(m,f,0,top-.78,w,.78,.04,jade);
          if(w>4){
            rect(m,f,0,top-5.56,w-.45,3.71,.07,blue);
            if(!far){
              for(let u=-w/2+.18;u<w/2;u+=1.48)
                rect(m,f,u,top-5.91,.16,4.7,.13,bone);
              if(z< -5430&&z> -5460&&w>14){
                const north=z< -5447,ref=north&&x>2400?['竹園體育館','CHUK YUEN SPORTS CENTRE']:
                  north?['竹園北邨','CHUK YUEN NORTH']:['竹園廣場','CHUK YUEN PLAZA'];
                const c=north?'#216377':'#993e2a';
                const n=Math.max(1,Math.floor(w/7.3));
                for(let j=0;j<n;j++){
                  const u=(j+.5-n/2)*w/n,lo=ground(f,u,.22);
                  entrance(f,lo,u,w/n-.61,...(j===Math.floor(n/2)?ref:
                    north?['竹園','CHUK YUEN']:[['藥房','PHARMACY'],['茶餐廳','CAFE'],['鮮果','FRUIT'],['麵包','BAKERY']][j%4]),c);
                }
                box(f,0,top-2.99,13.2,1.93,.15,.14,c);
                sign(f,0,top-2,.31,12.9,1.79,...ref,c);
              }
            }
          }
          continue;
        }
        if(pal){
          // Long public estate galleries, shorter private bays and the ridge's
          // vertical cores use the same mipmapped apartment window atlas.
          const gallery=k==='east'||k==='fu',inset=gallery?.48:.34;
          const panes=Math.round((w-inset*2)/(gallery?2.5:2.15));
          const start=y+(b.base?1.1:4.15),span=top-start-1.3;
          if(w<3.35||span<4){
            rect(m,f,0,y,w,h,.02,trim);continue;
          }
          rect(rooms??=shell('東頭 • 斧山住宅',group,'rooms'),f,0,start,w-2*inset,span,.038,wall,
            glass(Math.max(1,panes),Math.max(1,Math.round(span/2.98)),b.id));
          rect(m,f,0,top-1.25,w,.92,.07,trim);
          if(w>7){
            const n=Math.max(1,Math.floor(w/(gallery?9:6.8)));
            for(let j=0;j<n;j++){
              const u=(j+.5-n/2)*w/n;
              rect(m,f,u,y,.65,h-.26,.095,j%2?pal[2]:trim);
              if(!far&&w>9)block(m,f,u,y+.15,.26,h-.42,.1,.18,bone);
            }
            if(!far&&gallery)for(let j=1;j<Math.floor(span/3);j+=4)
              rect(m,f,0,start+j*span/Math.round(span/2.98),w,.29,.085,trim);
          }
          if(!far&&!b.base&&g+3<top&&w>4.7){
            rect(m,f,0,g-.3,w-.55,3.35,.06,ink);
            for(let u=-w/2+.34;u<w/2;u+=3.65)block(m,f,u,g-.48,.42,3.89,.07,.22,wall);
            if(f===front&&b.n){
              const width=Math.min(8,w-.5);
              block(m,f,0,g+3.15,width,.25,.1,.83,trim);
              sign(f,0,g+3.96,.3,width,1,b.n,'',trim);
              light(f,0,g+2.72,width*.7,.21,.12);
            }
          }
          continue;
        }
        if(garage||vent){
          if(w>3){
            const rows=Math.max(1,Math.round(h/(vent?6:3.2)));
            for(let j=0;j<rows;j++){
              const lo=y+(j+.21)*h/rows;
              rect(m,f,0,lo,w-.52,.57*h/rows,.031,ink);
              if(!far&&vent)for(let s=1;s<8;s++)rect(m,f,0,lo+s*.07*h/rows,w-.44,.12,.08,grey);
            }
            if(!far)for(let u=-w/2+.18;u<w/2;u+=4.65)
              block(m,f,u,y-.12,.32,h+.12,.05,.15,wall);
          }
        }else{
          const rows=Math.max(1,Math.round((h-3.5)/3.76)),rise=(h-3.5)/rows;
          for(let j=0;j<rows;j++){
            const lo=y+3.5+j*rise;
            rect(m,f,0,lo+.22,w-.6,rise*.63,.035,k==='temple'?red:blue);
            if(!far&&w>4&&lo>=g+5.1)block(m,f,0,lo+.05,w,.17,.05,.29,j===0?trim:bone);
          }
          if(!far&&w>4)for(let u=-w/2+.35;u<w/2;u+=k==='mall'?3.4:2.45)
            rect(m,f,u,y+3.5,.16,h-3.5,.088,wall);
        }
        rect(m,f,0,top-.52,w,.46,.12,trim);
        if(far||!a||f!==front||w<3.5)continue;
        const door=Math.min(14,w-.65);
        if(g+4.8<top)entrance(f,g,0,door,a[0],a[1],trim);
        else sign(f,0,top-1.1,.36,door,1.36,a[0],a[1],trim);
        if(k==='union'||k==='chapel'){
          const u=-w*.29,cy=top-4.25;
          block(m,f,u,cy-2.65,3.84,6.82,.11,.26,trim);
          rect(m,f,u,cy-1.73,.34,4.94,.4,bone);rect(m,f,u,cy+1.52,2.29,.32,.41,bone);
        }
        if(k==='mall'){
          const n=Math.floor(w/6);
          for(let j=0;j<n;j++){
            const u=(j+.5-n/2)*w/n,gy=ground(f,u,.18);
            if(Math.abs(u)<door/2+3||gy+4>top)continue;
            entrance(f,gy,u,5.6,['涼茶','麵包','藥行','茶餐廳'][j%4],'',[jade,copper,red,blue][j%4]);
          }
        }
      }
      return true;
    }

    // The wall survives as low foundation traces. Lay out the arch, lanes
    // and Tin Hau shrine on the surveyed village axis, sloping up to the west.
    function village(){
      const f=plane(2439,-4311.4,.9893,.146,10);
      const stone='#ad9e86',brick='#78817c',base=7.22;
      function arch(f,y,w,deep,rise,gate){
        const half=w/2;
        for(const side of [-1,1]){
          const eave=(u,t)=>f.at(u,y+t*t*rise+.49*Math.pow(u/half,6),side*deep*(1-t));
          for(let j=-5;j<5;j++){
            const a=j*half/5,b=(j+1)*half/5;
            for(let i=0;i<3;i++)
              m.quad(eave(a,i/3),eave(b,i/3),eave(b,(i+1)/3),eave(a,(i+1)/3),i===0?'#3f6059':tile);
            const under=u=>{const p=eave(u,0);p[1]-=.21;return p;};
            m.quad(eave(a,0),eave(b,0),under(b),under(a),bone);
            if(!far){
              const rib=(u,t)=>{const p=eave(u,t);p[1]+=.055;return p;};
              for(let i=0;i<3;i++){
                const p=a+(b-a)*i/3;
                m.quad(rib(p,0),rib(p+.057,0),rib(p+.057,1),rib(p,1),'#698179');
              }
            }
          }
          const at=(d,h)=>f.at(side*(half-.66),y+h,d);
          m.tri(at(-deep,0),at(deep,0),at(0,rise),bone);
          box(f,side*(half-.6),y+rise,.31,.54,-.19,.38,red);
          box(f,side*(half-.6),y+rise+.53,.48,.18,-.23,.46,gold);
          if(!far)for(let i=0;i<6;i++)box(f,side*(half-.58),y+.04+i*rise/6,.26,.27,-deep+i*deep/6,deep/6,bone);
        }
        box(f,0,y+rise-.05,w-.72,.26,-.16,.32,red);
        box(f,0,y+rise+.2,w-.44,.11,-.2,.4,bone);
        for(const side of [-1,1]){
          const u=side*(gate?1.98:2.45);
          box(f,u,y-.83,.045,.94,deep-.62,.045,ink);
          box(f,u,y-1.59,.69,.95,deep-.98,.69,red);
          for(const off of [-1.66,-.67])box(f,u,y+off,.46,.11,deep-.87,.46,gold);
          light(f,u,y-1.54,.61,.81,deep-.28,'#ff8841');
        }
      }
      function trace(u,d,w,t,n){
        const step=w/n;
        for(let i=0;i<n;i++){
          const x=u-w/2+(i+.5)*step,lo=ground(f,x,d);
          box(f,x,lo-.54,step-.03,.93,d,t,i%2?stone:brick);
          box(f,x,lo+.39,step,.09,d-.05,t+.1,'#c5b9a3');
        }
      }
      for(const side of [-1,1]){
        box(f,side*2.5,base-.54,2.04,5.91,-2.25,4.32,brick);
        box(f,side*2.5,base-.45,2.17,1.27,-2.29,4.47,stone);
        box(f,side*1.48,base,.32,3.58,2,.27,bone);
        rect(m,f,side*1.87,base+.64,.32,2.36,2.18,red);
        for(let i=0;i<5;i++)rect(m,f,side*1.87,base+.82+i*.42,.136,.23,2.22,gold);
        for(let j=0;j<2;j++){
          const u=side*28,d=j?-50:-.7;
          trace(u,d,5,4.1,4);trace(u,d+4,5,.36,5);
        }
        trace(side*12,-.9,17,.81,15);
        if(far){trace(side*21.5,-48,1,24,1);trace(side*21.5,-19,1,16,1);}
        if(!far)for(let i=0;i<4;i++)for(let j=0;j<3;j++)trace(side*(6+j*4),-9-i*10,3,.67,3);
      }
      box(f,0,base+3.47,7,1.94,-2.25,4.36,brick);
      box(f,0,base+3.45,3.46,.32,2.1,.38,stone);
      box(f,0,base+3.86,3.81,1.13,2.07,.23,bone);
      sign(f,0,base+4.43,2.32,3.6,1.02,'慶有餘','','#dbd2ac','#403531');
      arch(f,base+5.36,8.74,2.96,1.41,true);
      const shrine=plane(2388.53,-4318.92,.9893,.146,11),sy=7.91;
      box(shrine,0,sy-1,10.46,1.11,-4.15,8.42,stone);
      box(shrine,0,sy,9.47,4.37,-3.76,7.59,'#c3b79e');
      for(let j=-2;j<=2;j++){
        const u=j*1.75;
        box(shrine,u,sy+.08,1.57,3.23,3.83,.09,j?red:shadow);
        if(j)for(let k=0;k<5;k++)rect(m,shrine,u+k*.26-.52,sy+1,.1,1.91,3.96,ink);
      }
      box(shrine,0,sy+3.14,9.7,.63,3.86,.26,red);
      sign(shrine,0,sy+3.72,4.17,3.08,.95,'天后廟','','#523029',gold);
      for(const u of [-4.5,-1.05,1.05,4.5])box(shrine,u,sy,.32,4.36,3.94,.36,red);
      arch(shrine,sy+4.33,11.28,5.06,1.31,false);
      for(let i=0;i<3;i++)box(shrine,0,sy-.13*(i+1),4.5+i*.36,.25,4.16+i*.35,.38,stone);
      // Staggered grey brick courses, stone thresholds and a tiled apron.
      if(!far){
        for(const side of [-1,1]){
          for(let i=0;i<21;i++){
            const lo=base+.85+i*.21;
            for(let j=0;j<3;j++){
              const u=side*(1.81+.57*j+.18*(i%2));
              if(i>12&&j===0)continue;
              rect(m,f,u,lo,.55,.193,2.091,['#858b83','#81847e','#8d8d83','#767e78'][(i*3+j*j)%4]);
            }
          }
          for(let j=0;j<6;j++)box(f,side*(1.65+j*.35),base+5.06,.2,.21,2.06,.55,'#62402e');
          for(let j=0;j<6;j++)rect(m,f,side*1.98,base+3.82+j*.13,.72,.026,2.71,'#532b25');
        }
        for(let i=0;i<6;i++)for(let j=-7;j<=7;j++)
          box(f,j*.74,base-.38-i*.026,.734,.34,2.25+i*.63,.623,(i+j)%2?'#a49377':'#c8b497');
        for(let j=0;j<3;j++)box(shrine,0,sy-.8,4.7+j*.21,.68-j*.15,5.25+j*.38,.38,stone);
      }
      for(let j=0;j<44;j++){
        const d=4-j*1.1;
        const p=(u,v)=>f.at(u,Math.max(7.12,ground(f,u,v))+.16,v);
        for(const [u,v,c] of [[-1.49,1.49,'#d2c5ac'],[-1.85,-1.49,grey],[1.49,1.85,grey]])
          m.quad(p(u,d),p(v,d),p(v,d-1.1),p(u,d-1.1),j%3?c:'#b7ae9b');
      }
      if(!far){
        // Individual stone courses rise with the site along both sides.
        for(const u of [-21.5,21.5]){
          for(let j=0;j<22;j++){
            const d=-48+j*2.03,lo=ground(f,u,d);
            if(j===12||j===13)continue;
            box(f,u,lo-.58,1.14,.96,d,2.01,j%2?stone:brick);
            box(f,u,lo+.38,1.21,.14,d-.015,2.03,'#c6bda9');
          }
        }
        for(let j=0;j<5;j++)for(const u of [-2.4,2.4]){
          const d=-4-j*8,y=ground(f,u,d);
          box(f,u,y-.16,.18,.9,d,.2,grey);light(f,u,y+.48,.15,.23,d+.21);
        }
        box(f,-6.3,6.55,4.25,2.44,1,.36,ink);
        sign(f,-6.3,8.31,1.4,3.97,1.14,'衙前圍村','NGA TSIN WAI',jade);
      }
    }
    function ridge(x,z,high){
      const f=plane(x,z,.12,.99277,1),y=height(x,z);
      // Follow the local contours rather than flattening either hill.
      for(let i=0;i<4;i++)box(f,0,y-.65+i*.19,3.5-i*.51,.81,-1.75+i*.255,3.5-i*.51,grey);
      box(f,0,y+.69,.68,1.19,-.34,.68,bone);
      box(f,0,y+1.84,.75,.26,-.375,.75,ink);
      if(far)return;
      if(high){
        for(let i=0;i<22;i++){
          const u=Math.cos(i*4)*(.84*i+5),d=Math.sin(i*4)*(.84*i+5);
          box(f,u,ground(f,u,d)-1.8,1.9+i%3,2.5,d,1.65,i%2?'#887d66':'#746f64');
        }
        return;
      }
      // Pale granite ledges below the summit follow the south-facing scarp.
      for(let j=0;j<22;j++){
        const u=-49+j*4.4,d=9+3.7*Math.sin(j*.66);
        const lo=ground(f,u,d);
        box(f,u,lo-3.1,4.41,4.16,d,1.56,j%3?'#998e78':'#a8a395');
        if(j%3===1)box(f,u,lo+.94,2.91,.83,d-.91,1.32,'#999889');
      }
      for(let row=0;row<9;row++){
        const axis=plane(1933+row*1.4,-4246+row*7,.22,.9755,104);
        for(let j=-10;j<=10;j++){
          const a=j*4.2,d=Math.sin(j*.23)*3.65;
          const h=ground(axis,a,d);
          box(axis,a,h-2.65,4.18,3.17,d,1.07,row%2?'#b3aea3':'#a4a196');
          box(axis,a,h+.52,4.21,.13,d-.08,1.22,'#d9d1c0');
          if(j%6===0)continue;
          box(axis,a,h+.62,.88,.95,d+.1,.31,'#767d79');
          box(axis,a,h+1.28,.53,.78,d+.21,.16,bone);
          rect(m,axis,a,h+1.64,.35,.075,d+.39,grey);
          rect(m,axis,a,h+1.45,.067,.38,d+.4,grey);
        }
      }
    }

    function screen(f,y,w,h,accent,cn,en,depth=.54){
      box(f,0,y,w,h,0,depth,blue,accent);
      for(const side of [-1,1]){
        const u=side*(w/2-.36);
        box(f,u,y-.16,.68,h+.49,depth,.27,accent);
        box(f,0,side===1?y+h-.42:y-.34,w,.57,depth,.29,bone);
      }
      if(far)return;
      for(let j=0;j<Math.floor(w/1.26);j++){
        const u=-w/2+1.02+j*1.26;
        box(f,u,y+.05,.14,h-.42,depth,.24,j%4?bone:accent);
      }
      for(let i=1;i<h/2.9;i++)rect(m,f,0,y+i*2.85,w,.14,depth+.08,grey);
      const width=Math.min(w*.76,13);
      box(f,0,y+.65,width+.36,2.35,depth+.22,.14,accent);
      sign(f,0,y+1.84,depth+.38,width,2.13,cn,en,accent);
      light(f,0,y+.07,w-.89,.12,depth+.26);
    }
    function cover(f,y,w,cn,en,c){
      for(const u of [-w*.43,w*.43])for(const d of [-1.18,.82])post(f,u,y+3.2,d,.26,c);
      box(f,0,y+3,w,.37,-1.55,2.83,c);
      box(f,0,y+3.37,w+.16,.13,-1.62,2.97,bone);
      if(far)return;
      for(let i=0;i<5;i++){
        const u=(i-2)*w/5;
        box(f,u,y+2.85,.115,.19,-1.58,2.88,bone);
        light(f,u,y+3.04,w/6,.09,1.29);
      }
      sign(f,0,y+2.82,1.38,Math.min(w*.72,9),1.04,cn,en,c);
    }
    function portal(f,y,w,cn,en){
      const wood='#774531';
      for(const u of [-.46,-.31,.31,.46])post(f,u*w,y+3.67,0,.3,wood);
      box(f,0,y+3.16,w,.41,-.45,.87,wood);
      for(let j=0;j<5;j++){
        const d=1.18-.225*j;
        box(f,0,y+3.55+.15*j,w+1.2-j*.22,.17,-d,d*2,tile);
      }
      for(const u of [-1,1]){
        box(f,u*(w*.5+.42),y+3.7,.38,.31,-1.13,2.26,tile);
        box(f,u*(w*.5+.35),y+3.99,.28,.24,-.62,1.24,tile);
      }
      // Pair of recessed timber leaves with a bronze centre fitting.
      box(f,0,y-.51,w*.62,3.79,-.27,.39,'#4b2e1e');
      for(const side of [-1,1]){
        const u=side*w*.15;
        box(f,u,y-.34,w*.29,3.35,.12,.076,wood);
        if(!far){
          for(let j=0;j<6;j++)rect(m,f,u+(j-2.5)*w*.044,y+.22,.058,2.5,.21,'#432720');
          for(let j=0;j<3;j++)rect(m,f,u,y+.29+j*1.09,w*.276,.099,.223,'#93512c');
          box(f,side*.27,y+1.26,.23,.26,.23,.089,gold);
        }
      }
      box(f,0,y+2.61,w*.6,1.1,.43,.21,wood);
      sign(f,0,y+3.16,.67,w*.57,1,cn,en,wood,gold);
      if(far)return;
      for(const dir of [-1,1])for(let j=0;j<6;j++){
        const u=dir*w*(.315+.028*j);
        box(f,u,y,.085,3.16,-.066,.13,wood);
        box(f,u,y+3.27,.12,.16,-.88,1.76,copper);
      }
      for(const u of [-w*.22,w*.22]){
        box(f,u,y+2.29,.39,.7,.01,.34,red);
        light(f,u,y+2.33,.33,.57,.37,'#ffba64');
      }
    }
    function detail([x,z,k]){
      init();
      if(k==='village')return village();
      if(k==='ridge'||k==='summit')return ridge(x,z,k==='summit');
      if(k==='court'){
        const f=plane(1969.18,-5356.8,-1,0,19);
        screen(f,55.1,20.1,13.7,'#1c686c','馬仔坑體育館','MA CHAI HANG SPORTS CENTRE',1.42);
        screen(plane(1983,-5350.02,0,1,19),55.1,19.5,13.7,'#1c686c','馬仔坑體育館','MA CHAI HANG SPORTS CENTRE',1.42);
        cover(plane(1983,-5348.06,0,1,14),45.85,14,'馬仔坑體育館','SPORTS CENTRE',jade);
      }else if(k==='stand'){
        const f=plane(x,z,-.997,.077,18),y=height(x,z);
        cover(f,y,16,'馬仔坑遊樂場','MA CHAI HANG RECREATION GROUND',jade);
        for(let j=0;j<3;j++)box(f,0,y-.56,14,.93+j*.33,-.3-j*.58,.58,j===2?jade:grey);
        if(!far)for(const u of [-9,9])for(let i=0;i<7;i++)box(f,u+i*.12,y-.95,.12,3.41,.08,.17,ink);
      }else if(k==='sports'){
        const f=plane(2423.6,-5470.28,.0274,.9996,38);
        screen(f,58.5,36.4,6.85,'#285373','竹園體育館','CHUK YUEN SPORTS CENTRE');

      }else if(k==='bazaar'){
        const f=plane(2417.4,-5360.11,.015,.9999,22);
        for(let i=-1;i<=1;i++){
          const y=ground(f,i*6,1);
          if(!far)entrance(f,y,i*6,5.84,['鮮果','竹園街市','鮮魚'][i+1],['FRUIT','CHUK YUEN MARKET','FISH'][i+1],[red,jade,blue][i+1]);
          box(f,i*6,y+2.64,5.92,.22,1.33,1.1,i===0?jade:red);
        }
      }else if(k==='stop'){
        const f=plane(x,z,.999,.032,18),y=height(x,z);
        cover(f,y,16,'東頭邨','TUNG TAU ESTATE',red);
        for(const u of [-5,0,5])box(f,u,y+.12,3.96,.43,-.89,.6,grey);
        if(!far)for(let j=-3;j<=3;j++){
          box(f,j*2.17,y-.4,.071,2.76,.61,.08,ink);
          box(f,j*2.17,y+.91,1.04,1.25,.64,.06,bone);
          rect(m,f,j*2.17,y+1.94,1,.18,.72,red);
          for(let i=0;i<6;i++)rect(m,f,j*2.17,y+1.04+i*.138,.83,.025,.73,blue);
        }
      }else if(k==='stone'){
        const f=plane(2964.51,-4843.24,.519,.8546,9.2);
        for(const u of [-3.15,3.15]){
          box(f,u,10.38,1.48,1.85,.12,.15,'#476054');
          for(let i=0;i<8;i++)rect(m,f,u,10.47+.21*i,1.36,.06,.29,'#89a488');
        }
        box(f,0,9.33,2.15,3.05,.11,.15,'#49352e');
        sign(f,0,12.86,.28,2.89,.81,'石寓','STONE HOUSE','#735539');
      }else if(k==='film'){
        // Perforated film strip recalls the former studios. An interpretive
        // detail on the park walk, not another building or a vehicle barrier.
        const f=plane(x,z,-.94,.34,12),y=height(x,z);
        for(let i=-2;i<=2;i++){
          const u=i*2.31;
          post(f,u,y+2.86,0,.16,grey);
          box(f,u,y+.64,2.3,2.34,-.22,.42,ink);
          if(far)continue;
          for(let j=0;j<7;j++)for(const v of [.72,2.72])rect(m,f,u+.31*(j-3),y+v,.19,.15,.22,bone);
          rect(m,f,u,y+.97,2.05,1.63,.24,i%2?copper:jade);
          if(i===0)sign(f,0,y+1.81,.26,2.02,1.53,'大磡村','TAI HOM',jade);
          else for(let j=-2;j<=2;j++)rect(m,f,u+j*.34,y+1,.33,.27+Math.abs(Math.sin(i+j))*.85,.27,'#5b473b');
        }
      }else if(k==='gallery'){
        portal(plane(3536.34,-4864.22,.5,-.866,11),18.79,10.7,'南蓮園池','NAN LIAN GARDEN');
      }else if(k==='cloister'){
        portal(plane(3653.44,-4920.98,.866,.5,12),22.71,11.7,'志蓮淨苑','CHI LIN NUNNERY');
      }else if(k==='library'){
        const f=plane(3923.7,-5185,-.9645,.264,14);
        const y=height(3923,-5185)-.15;
        cover(f,y,13.8,'富山公共圖書館','FU SHAN PUBLIC LIBRARY',jade);
        box(f,0,y-2.1,12.5,5.07,-1.27,.35,'#315760');
        for(const side of [-1,1]){
          const u=side*3.61;
          box(f,u,y-.4,4.32,3.32,-.94,.18,bone);
          if(!far)for(let i=0;i<13;i++){
            const h=.98+((i*11)%5)*.29;
            rect(m,f,u+(i-6)*.308,y+.36,.23,h,-.74,[red,jade,copper,blue][i%4]);
          }
          rect(m,f,side*.73,y-.43,1.36,3.17,-.89,blue);
          light(f,side*.73,y+2.34,1.32,.19,-.87);
        }
      }else if(k==='estate'){
        const f=plane(4104,-4970.76,.247,.969,14);
        const y=height(4104,-4969);
        cover(f,y,11.7,'瓊山苑','KING SHAN COURT',blue);
        box(f,0,y-1.5,10,4.4,-.39,.36,ink);
        for(let j=-2;j<=2;j++){
          rect(m,f,j*1.9,y-.38,1.82,2.92,.04,blue);
          light(f,j*1.9,y+2.11,1.72,.12,.06);
        }
      }
    }
    function finish(rows){
      if(rows)for(const row of rows)detail(row);
      m?.finish();rooms?.finish(false,group?apartmentFinish():null);l?.finish('night');
    }
    return {draw,finish};
  }
  return {batch,owns,replaces,allot,clearTree};
})();
