// The slope crosses three survey sheets. Keep the estates, their podiums and
// the two levels of the shopping centre in the same streamed material batches.
window.HKTszWanShanModels=(()=>{
  const sites=HKTszWanShanSites;
  const groups={...sites.groups,
    oi:[...sites.groups.oi,12082269,12082271],base:[12223189,12220713,12226258,12091967,12227098],
    garage:[11032658,12045297,12045115,11045284,9045349],north:[12272471],
    shops:[11226017,12045237,11012111],services:[12082593,11171545,9258026,11258026],
    health:[9044761],hall:[11226018,9045072],station:[12231584],church:[11061224],
    schools:[12241340,12125502,12260862,12271317,9045067,9044954,9044569,12238133,
      11002745,11230873,11230869,11230865,11337249],
    retail:[11227296,11227294,11226263,11106714,11227293,11226016,11227290,11264101,
      11246871,11227295,11226019,11091867,11094114,11267065,11228510],
    private:[11269638,11246869,11307704,11044765,11230871],
    temples:[12044940,12045056,12044950,12266951,12148800],
    annex:[12044947,12104941,12239185,12239186,12239187,12271273],
    equipment:[12009768,12041704,12041948,12132306,12132307,12132308],
    terrace:[12080686]
  };
  const kinds=new Map(Object.entries(groups).flatMap(([k,ids])=>ids.map(id=>[id,k])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id)&&b.top>b.basePD;
  const homes={
    ching:['#e4d5bd','#aa6653'],oi:['#e7dfcf','#548f86'],lok:['#e3d4c1','#b38158'],
    man:['#e6d6cf','#ac5d54'],on:['#e0dfcf','#35847e'],hong:['#e0d9c4','#586f99'],
    'pass-estate':['#e9e5d7','#74a28a'],private:['#d6c6ae','#733e3d']
  };
  const signsAt={
    12082593:[3279,-6015,'慈正邨服務設施大樓','TSZ CHING ESTATE'],
    11226017:[3279,-5926,'慈正商場（二）','TSZ CHING SHOPPING CENTRE II'],
    12045237:[3316,-5968,'慈正商場','TSZ CHING'],
    9044761:[2858,-5635,'伍若瑜健康院','WU YORK YU HEALTH CENTRE'],
    9045072:[3024,-5584,'慈雲山（南區）社區中心','TSZ WAN SHAN SOUTH'],
    11226018:[3158,-5539,'慈雲山社區會堂','TSZ WAN SHAN COMMUNITY HALL'],
    12231584:[2727,-5963,'慈雲山警署','TSZ WAN SHAN POLICE STATION'],
    11061224:[3454,-5662,'聖公會慈光堂','KINDLY LIGHT CHURCH'],
    12241340:[2715,-5961,'中華基督教會基慈小學','KEI TSZ PRIMARY SCHOOL'],
    12271317:[2776,-5974,'伊斯蘭鮑伯濤紀念小學','ISLAMIC DHARWOOD PAU'],
    9044954:[2861,-5679,'可立小學','HO LAP PRIMARY SCHOOL'],
    12238133:[3428,-5922,'慈雲山聖文德天主教小學','ST BONAVENTURE'],
    11002745:[3525,-5702,'德愛中學','TAK OI SECONDARY SCHOOL'],
    11230865:[3582,-5660,'協和書院','HEEP WOH COLLEGE'],
    11227296:[3273,-5612,'慈祥大廈','CHE CHEUNG BUILDING'],
    11227294:[3310,-5618,'慈華大廈','CHE WAH BUILDING'],
    11226263:[3340,-5667,'萬年戲院大廈','MANNING THEATRE BUILDING'],
    11032658:[3197,-5677,'慈雲山街市','FRESHIN'],
    12045297:[3080,-5928,'慈愛苑停車場','TSZ OI COURT'],
    12272471:[2900,-6060,'慈雲山（北）','TSZ WAN SHAN NORTH']
  };
  const grounds=[[3157,-5931,'central'],[3555,-5817,'lokWah'],[3669,-5735,'reservoir']];
  function allot(stream){for(const row of grounds)(stream.bucket(row[0],row[1]).twsSites??=[]).push(row);}
  const cream='#efe1c8',jade='#1c6263',grey='#556366',ink='#253b41',pane='#466774',
    pink='#b53361',yellow='#ffda8d',red='#9b4438',mint='#81b8ae',orange='#d48435';
  function batch(group,signs,height,far=false){
    const {faces,shell,apartmentFinish}=HKCoastModels.geometry;
    const {rect,ledge,roof,label}=HKTsimModels.geometry;
    const {plane,glass,block}=HKJordanModels.geometry;
    let m,l,windows;
    const init=()=>m??=shell('慈雲山 • 街廓',group,'rooms');
    const lit=()=>l??=shell('慈雲山 • 廊燈',group);
    function glow(f,u,y,w,h,d,c=yellow){if(!far)rect(lit(),f,u,y,w,h,d,c);}
    function box(f,u,y,w,h,d,t,c,edge=c){
      if(h<=0||w<=0)return;
      block(m,f,u,y,w,h,d,t,c,edge);
      rect(m,f,u,y,w,h,d,c);
    }
    function sign(f,u,y,d,w,h,cn,en='',bg=jade,fg=cream){
      if(!far&&signs&&cn&&w>=1)label(signs,f,u,y,d,w,h,cn,en,bg,fg);
    }
    function entrance(f,u,y,w,cn,en,accent=jade){
      rect(m,f,u,y,w,3.65,.105,ink);
      for(let i=-2;i<=2;i++){
        rect(m,f,u+i*w/5,y+.18,w/5-.11,2.96,.145,pane);
        rect(m,f,u+i*w/5,y+1.15,w/5-.08,.065,.17,cream);
      }
      box(f,u,y+3.39,w+.38,.35,0,1.26,accent,cream);
      glow(f,u,y+3.42,w,.09,1.29);
      sign(f,u,y+4.57,.21,w,1.51,cn,en,accent);
    }
    function grade(f){const [x,,z]=f.at(0,0,.12);return height(x,z);}
    function frontage(fs,goal){
      let best,score=-Infinity;
      if(!goal)return null;
      for(const f of fs){
        const [x,,z]=f.at(0,0,0),[u,,v]=f.at(0,0,1),dx=goal[0]-x,dz=goal[1]-z,r=Math.hypot(dx,dz);
        const s=26*((u-x)*dx+(v-z)*dz)/(r||1)-r+Math.min(f.w,18)-(f.w<4?40:0);
        if(s>score){score=s;best=f;}
      }
      return best;
    }
    // Wai Wah Street is at the upper lobby, 23 metres above Yuk Wah Street.
    // Recess the terminus behind the survey line so columns never narrow the taxi bay.
    function hub(f,top,isNorth){
      const w=f.w,y=grade(f)-.24,h=isNorth?6.3:6.65,back=-8;
      rect(m,f,0,y-2,w,h+2,back,'#213237');
      ledge(m,f,0,y-.05,w,0,'#596467',back);
      ledge(m,f,0,y+h,w,.42,'#d0cbbb',back);
      rect(m,f,0,y+h,w,top-y-h,0,'#c1c9bf');
      const count=Math.max(2,Math.round(w/8)),step=w/count;
      for(let i=0;i<=count;i++){
        const u=i*step-w/2;
        box(f,u,y-2,.59,h+2,-.85,.86,'#c0c4b5');
        if(i===count)continue;
        if(!far){
          rect(m,f,u+step/2,y+.6,step-.6,3.23,back+.08,pane);
          ledge(lit(),f,u+step/2,y+h-.1,step*.7,-1.26,yellow,-1.6);
          rect(m,f,u+step/2,y+3.95,step*.84,.32,back+.11,jade);
        }
      }
      for(const u of [-w/2,w/2])m.quad(f.at(u,y-2,0),f.at(u,y-2,back),f.at(u,y+h,back),f.at(u,y+h,0),grey);
      box(f,0,y+h-.46,w,.64,0,.46,jade);
      glow(f,0,y+h-.42,w,.1,.49);
      if(isNorth){
        for(let level=y+h+1.26;level<top-2.1;level+=3.56){
          rect(m,f,0,level,w,1.92,.08,ink);
          for(let j=0;j<3;j++)rect(m,f,0,level+.45+j*.5,w,.15,.15,mint);
        }
        for(let i=0;i<count;i++)box(f,i*step-w/2+.25,y+h+.18,.55,top-y-h-.24,.22,.12,cream);
        sign(f,0,y+h+.46,.61,15,1.76,'慈雲山（北）','TSZ WAN SHAN NORTH');
      }else sign(f,0,y+h-1.06,.55,Math.min(12,w*.85),1.31,'慈雲山（中）巴士總站','TSZ WAN SHAN CENTRAL',jade);
    }
    function mall(f,i,top){
      const w=f.w;
      if(w<1)return;
      const street=grade(f),lo=street-.3,low=i>=51,main=i===52||i===18,high=i===17||i===22;
      const start=high?lo+6.7:lo;
      const rows=Math.max(1,Math.floor((top-start-2)/4.6));
      rect(m,f,0,start,w,top-start-.9,.044,main?'#497080':'#bdbaba');
      if(w<3)return;
      const step=(top-start-1)/rows;
      for(let j=0;j<rows;j++){
        const level=start+j*step;
        if(main){
          rect(m,f,0,level+.12,w,step-.25,.07,'#619099',glass(Math.max(2,Math.round(w/3.3)),1,j*7));
          rect(m,f,0,level,w,.13,.116,mint);
        }else{
          rect(m,f,0,level+.48,w,step*.66,.077,pane,glass(Math.max(1,Math.round(w/3)),1,j));
          if(!far)box(f,0,level,w,.32,.01,.42,cream,grey);
        }
      }
      if(!far)for(let j=1;j<w/3.3;j++){
        const u=-w/2+j*3.3;
        box(f,u,start,main?.22:.28,top-start,.08,main?.38:.18,main?jade:cream);
      }
      rect(m,f,0,top-.93,w,.83,.158,main?jade:cream);
      if(main){
        // A double-height glazed entrance, paired lift shafts and a swept ribbon.
        const h=low?14:11;
        for(const side of [-1,1]){
          const u=side*w*.392;
          box(f,u,lo,3.27,h+.5,.16,.63,ink);
          rect(m,f,u,lo+.25,2.91,h,.82,'#729da4',glass(2,4,4));
          for(const a of [-1,1])box(f,u+a*1.6,lo,.23,h+.55,.69,.32,mint);
          for(let j=1;j<=4;j++)rect(m,f,u,lo+j*h/4,3.28,.18,.9,jade);
        }
        const wid=Math.min(18,w*.68);
        rect(m,f,0,lo,w*.64,5.5,.58,ink);
        for(let j=-3;j<=3;j++)rect(m,f,j*wid/7,lo+.13,wid/7-.17,3.8,.62,pane);
        box(f,0,lo+4.05,w*.76,.6,.05,1.78,orange,cream);
        glow(f,0,lo+4.14,w*.73,.11,1.87);
        // Two sets of doors and the glazed transom sit behind the projecting canopy.
        for(let j=-3;j<=3;j++){
          const u=j*wid/7;
          for(const s of [-1,1])rect(m,f,u+s*wid/14,lo+.12,.095,3.84,.68,mint);
          rect(m,f,u,lo+1.12,wid/7,.095,.7,cream);
          if(j%2===0)rect(m,f,u,lo+1.16,.065,1.14,.71,cream);
        }
        for(const s of [-1,1])for(let j=0;j<3;j++){
          const u=s*(wid*.56+j*.64);
          box(f,u,lo+4.65,.29,h+1.1,.47,.85,j%2?jade:mint,jade);
        }
        const y=lo+(low?11.35:9.24);
        sign(f,0,y,.69,wid,3.05,'慈雲山中心','TSZ WAN SHAN SHOPPING CENTRE',jade,'#fff7dc');
        const sweep=t=>f.at(wid*(t-.5),y-2.84+1.02*Math.sin(t*3.2-.88),.87);
        for(let j=0;j<14;j++){
          const a=sweep(j/14),b=sweep((j+1)/14);
          m.quad(a,b,[b[0],b[1]-.47,b[2]],[a[0],a[1]-.47,a[2]],pink);
        }
        if(low)sign(f,0,lo+5.62,1.03,12.2,1.52,'慈雲山公共圖書館','7/F  PUBLIC LIBRARY',ink);
      }else if(w>19&&!high&&!far){
        box(f,0,lo+3.46,w,.48,0,.98,orange);
        glow(f,0,lo+3.54,w,.08,1.01);
      }
    }
    // Estate plans include short returns and light wells. Keep the true
    // outlines and use the shared room atlas instead of individual windows.
    function residence(b,fs,wall,accent){
      const h=b.top-b.basePD,base=b.basePD+(b.base?0:3.75);
      const rows=Math.max(1,Math.round((b.top-base-1)/2.94));
      windows??=shell('慈雲山 • 屋邨窗組',group,'rooms');
      for(const [i,f] of fs.entries()){
        const w=f.w;
        if(w<.8)continue;
        if(w<1.55){
          rect(m,f,0,base,w,b.top-base,.036,accent);
          continue;
        }
        const cols=Math.max(1,Math.round(w/2.42));
        rect(windows,f,0,base,w,b.top-base-1.2,.035,wall,glass(cols,rows,i+b.id));
        if(w>4.1)rect(m,f,0,b.top-1.37,w,.77,.07,accent);
        if(w>5.6){
          for(const a of [-1,1])rect(m,f,a*(w/2-.34),base,.62,b.top-base,.092,accent);
          if(!far&&h>9){
            for(let j=5;j<rows;j+=6){
              const y=base+(b.top-base-1.2)*j/rows;
              rect(m,f,0,y,w,.25,.12,cream);ledge(m,f,0,y+.25,w,.28,cream);
            }
            if(!b.base){
              rect(m,f,0,b.basePD,w-.52,3.43,.09,ink);
              for(let j=-1;j<=1;j++)box(f,j*w*.38,b.basePD-.2,.46,3.96,.09,.39,cream);
              glow(f,0,base-.59,w*.59,.1,.17);
            }
          }
        }
      }
    }
    const shopNames=['茶餐廳','文具','餅店','花店','鮮果','電器','藥房','百貨','冰室','眼鏡'];
    function street(f,b,y,top,k,accent,main){
      const w=f.w,cn=signsAt[b.id];
      if(w<1.05)return;
      const base=b.base?y:Math.min(top-2,grade(f)-.23),h=top-base;
      const retail=k==='retail'||k==='shops',school=k==='schools',parking=k==='garage'||k==='north';
      const low=main||retail?5.55:1,rows=Math.max(1,Math.floor((h-low)/3.3));
      if(h>low+1.6){
        const band=(h-low-.57)/rows;
        if(parking){
          for(let i=0;i<rows;i++){
            const a=base+low+i*band;
            rect(m,f,0,a+.24,w,band*.7,.052,ink);
            if(!far)for(let j=1;j<=3;j++)rect(m,f,0,a+.08+band*j*.18,w,.14,.089,mint);
          }
        }else{
          rect(m,f,0,base+low,w,h-low-.57,.045,school?'#b9d0ce':'#d8d3c3',glass(Math.max(1,Math.round(w/2.7)),rows,b.id));
          if(!far)for(let j=1;j<rows;j++){
            const a=base+low+j*band;
            rect(m,f,0,a-.25,w,.36,.128,cream);
            if(school)ledge(m,f,0,a,w,.45,cream);
          }
        }
        if(!far&&w>7)for(let j=1;j<w/5;j++)box(f,j*5-w/2,base+low,.27,h-low,.055,.21,accent);
      }
      rect(m,f,0,top-.62,w,.61,.18,accent);
      if(far||w<3.4||h<4)return;
      if(main&&cn){
        if(w>13){
          const n=Math.floor(w/5.6);
          for(let i=0;i<n;i++){
            const u=(i+.5)*w/n-w/2;
            if(Math.abs(u)<(cn[2].length>=7?6.6:4.9)+w/n/2)continue;
            rect(m,f,u,base+.93,w/n-.85,2.26,.08,pane,glass(2,1,i));
            rect(m,f,u,base+1.91,w/n-.75,.12,.15,cream);
            box(f,u,base+3.18,w/n-.59,.24,.14,.59,accent);
          }
        }
        entrance(f,0,base,Math.min(w-.54,cn[2].length>=7?13:9.4),cn[2],cn[3],accent);
        if(k==='health'||k==='church'){
          const mid=top-3;
          rect(m,f,0,mid-.37,2.3,.74,.31,accent);
          rect(m,f,0,mid-1.18,.74,2.36,.31,accent);
        }
      }else if(retail&&!b.base){
        const count=Math.max(1,Math.floor(w/5.4)),step=w/count;
        for(let j=0;j<count;j++){
          const u=step*(j+.5)-w*.5,seed=(b.id+j)%10;
          const color=[jade,red,'#825479','#714d37','#394d76'][seed%5];
          rect(m,f,u,base,step-.19,3.35,.084,ink);
          rect(m,f,u,base+.22,step-.49,2.76,.111,pane);
          box(f,u,base+2.94,step-.22,.24,.01,.79,color);
          sign(f,u,base+3.83,.18,step-.21,1.25,shopNames[seed],'',color);
          glow(f,u,base+2.88,step-.68,.07,.72);
        }
      }
    }
    // Local roof axes measured from the oriented rectangles of each complex.
    const temples={
      12044940:[2467.65,-5925.41,.914,-.402,42.9,27.3,'法藏寺'],
      12045056:[2454.45,-5955.12,.386,.922,27.6,15.7,''],
      12148800:[2795.58,-6063.65,-.848,.529,21.1,17.3,'慈雲閣'],
      12266951:[2767.68,-6032.96,-.019,.9998,17.4,15.9,''],
      12044950:[3074.1,-6375.86,-.118,.993,30.4,13.9,'觀音佛堂']
    };
    function sanctuary(b,y){
      const [x,z,nx,nz,w,d,title]=temples[b.id],f=plane(x,z,nx,nz,w);
      const lift=b.id===12044940?5.44:3.7;
      const tile=b.id===12044950?'#587766':'#395958';
      function crown(a,b,h,dy){
        const edge=(scale,rise,bend)=>[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]]
          .map(([u,v])=>f.at(u*(a-b+b*scale)*.5,h+rise+Math.abs(u*v)*bend,v*b*scale*.5));
        let prev=edge(1,0,.82);
        for(const [s,r,k,c] of [[1,.32,.82,cream],[.63,dy*.28,.32,tile],[.26,dy*.63,.08,tile],[.01,dy,0,tile]]){
          const next=edge(s,r,k);
          for(let i=0;i<8;i++){const j=(i+1)%8;m.quad(prev[i],prev[j],next[j],next[i],c);}
          prev=next;
        }
        box(f,0,h+dy-.18,a-b+1.73,.47,-.22,.44,orange);
        for(const side of [-1,1])box(f,side*((a-b)/2+.64),h+dy,.4,.82,-.19,.38,orange);
      }
      crown(w+2,d+2,y,lift);
      const depth=d/2;
      for(const side of [-1,1]){
        const a=side*depth;
        rect(m,f,0,y-5.25,w,5.25,a,red);
        const bays=Math.round(w/3.5);
        for(let i=0;i<bays;i++){
          const u=(i+.5)*w/bays-w/2;
          rect(m,f,u,y-4.98,w/bays-.38,4.12,a+side*.08,ink);
          if(!far)for(let j=-2;j<=2;j++)rect(m,f,u+j*.4,y-4.93,.08,4,a+side*.15,orange);
        }
        box(f,0,y-.48,w,.41,a-.28,.56,red);
        glow(f,0,y-.16,w-.53,.075,a+.35*side);
      }
      if(title)sign(f,0,y-1.28,depth+.36,5.8,1.53,title,'',ink,yellow);
    }
    function draw(b){
      if(!replaces(b))return false;
      init();
      const k=kinds.get(b.id),fs=faces(b.p),home=homes[k],temp=k==='temples';
      const annex=k==='annex',plant=k==='equipment'||k==='transmitter';
      let top=b.top-(temp?(b.id===12044940?5.44:3.7):0);
      const base=b.basePD;
      // The coarse hill mesh rises through the back of the hillside shrine.
      // Raise only the eaves on its non-drivable site, keeping the walls grounded.
      if(annex||b.id===12044950){
        for(const [x,z] of b.p)top=Math.max(top,height(x,z)+.52);
        if(!annex){
          const [x,z,nx,nz,w,d]=temples[b.id];
          const frame=plane(x,z,nx,nz,w);
          for(const u of [-1,1])for(const v of [-1,1]){
            const [px,,pz]=frame.at(u*(w/2+1),0,v*(d/2+1));
            top=Math.max(top,height(px,pz)+.52);
          }
        }
      }
      const face=frontage(fs,signsAt[b.id]),wall=home?.[0]??(temp?'#e6d9b7':k==='terrace'?'#aa9d87':'#d9d7c9');
      const accent=k==='health'?'#a2333f':k==='schools'?['#af684e',jade,'#4f6982'][b.id%3]:
        k==='shops'||k==='hall'?red:k==='station'?'#35557d':jade;
      roof(m,b,top,annex?'#3d6558':plant?'#879799':k==='terrace'?'#93a183':k==='mall'?'#c3c3b6':'#bec3bb');
      if(b.base)roof(m,b,base,'#a49f95');
      for(const hole of b.holes||[])for(const f of faces(hole))rect(m,f,0,base,f.w,top-base,0,wall);
      for(const [i,f] of fs.entries()){
        const w=f.w,terminal=k==='mall'&&(i===17||i===22)||k==='north'&&i===0;
        const lower=u=>{
          const p=f.at(u,base,0);
          if(!b.base)p[1]=Math.min(base,height(p[0],p[2])-.57);
          return p;
        };
        const shoulder=terminal?grade(f)-2.24:top;
        m.quad(lower(-w/2),lower(w/2),f.at(w/2,shoulder,0),f.at(-w/2,shoulder,0),wall);
        if(terminal)hub(f,top,k==='north');
        if(k==='mall')mall(f,i,top);
        else if(annex||plant){
          const short=top-base<4;
          const sill=top-(short?1.56:annex?3.33:2.71);
          rect(m,f,0,top-.43,w,.42,.07,annex?red:grey);
          if(w>2){
            const count=Math.max(1,Math.round(w/(annex?2.7:6.6))),pitch=w/count;
            for(let j=0;j<count;j++){
              const u=pitch*(j+.5)-w/2,bay=pitch*(annex?.87:.65);
              rect(m,f,u,sill,bay,top-sill-.69,.093,annex?'#58372f':ink);
              if(!far)for(let n=1;n<=4;n++){
                if(annex)rect(m,f,u+bay*(n/5-.5),sill,.12,top-sill-.61,.13,red);
                else rect(m,f,u,sill+(top-sill-.65)*n/5,bay,.08,.13,grey);
              }
            }
            if(!far)box(f,0,top-.36,w,.24,.12,annex?.42:.18,annex?jade:grey);
            if(plant&&top-base>6)rect(m,f,0,top-3.8,w,.42,.09,jade);
          }
        }else if(temp||k==='terrace'){
          // Stepped foundations beneath the ridge. Break the exposed downhill
          // face into granite courses, then open galleries below the eaves.
          const sill=temp?top-5.28:top;
          const bottom=Math.min(lower(-w/2)[1],lower(w/2)[1]);
          if(w>1&&sill>bottom+.6){
            const plinth=temp?Math.max(sill-12,Math.min(base,sill-3.9)):sill;
            const depth=Math.max(0,plinth-bottom);
            if(depth>.3){
              rect(m,f,0,bottom,w,depth,.024,'#929388');
              if(!far)for(let y=plinth-.92;y>bottom;y-=1.4)rect(m,f,0,y,w,.095,.058,'#626d64');
              if(w>3)for(let j=1;j<w/5;j++)box(f,j*5-w/2,bottom,.33,depth,.055,.17,'#7b8078');
            }
            if(temp){
              const levels=Math.max(1,Math.round((sill-plinth)/3.9)),step=(sill-plinth)/levels;
              const bays=Math.max(1,Math.round(w/3.52));
              for(let j=0;j<levels;j++){
                const y=plinth+j*step;
                rect(m,f,0,y+.71,w,step-.96,.046,'#513932',glass(bays,1,j));
                box(f,0,y,w,.4,.07,.5,cream,grey);
                rect(m,f,0,y+1.14,w,.11,.43,red);
                if(!far)for(let i=0;i<bays;i++)box(f,(i+.5)*w/bays-w/2,y+.39,.24,step-.39,.09,.26,red);
              }
              box(f,0,sill-.36,w,.4,.07,.65,red,cream);
            }
          }
        }else if(!home&&!terminal)street(f,b,base,top,k,accent,f===face);
      }
      if(home)residence(b,fs,...home);
      if(temp)sanctuary(b,top);
      if(k==='transmitter')mast(b,m);
      return true;
    }
    // Level sports terraces over the 5 m terrain grid. The two central
    // courts otherwise fall almost nine metres between their goal lines.
    function court(x,z,nx,nz,w,d,type,shade){
      const f=plane(x,z,nx,nz,w);
      let y=-Infinity,low=Infinity;
      for(let a=-4;a<=4;a++)for(let e=-3;e<=3;e++){
        const [u,,v]=f.at(a*w/8,0,e*d/6),h=height(u,v);
        y=Math.max(y,h);low=Math.min(low,h);
      }
      y+=.12;
      box(f,0,low-.85,w,y-low+.85,-d/2,d,'#88948b');
      ledge(m,f,0,y+.03,w,d/2,shade,-d/2);
      const L=w/2-1.1,D=d/2-1.1;
      function line(a,b,width=.14,color='#f6ebcc'){
        const dx=b[0]-a[0],dz=b[1]-a[1],t=width/(2*Math.hypot(dx,dz));
        const p=(v,s)=>f.at(v[0]-s*dz*t,y+.08,v[1]+s*dx*t);
        m.quad(p(a,1),p(b,1),p(b,-1),p(a,-1),color);
      }
      for(const s of [-1,1]){
        line([-L,s*D],[L,s*D]);line([s*L,-D],[s*L,D]);
        rect(m,f,0,y-.42,w,.4,s*(d/2+.03),jade);
        if(!far){
          for(let j=0;j<=12;j++)box(f,w*(j/12-.5),y,.09,1.13,s*(d/2-.12),.09,grey);
          box(f,0,y+1.1,w,.09,s*(d/2-.12),.1,cream);
        }
      }
      if(type==='rink')return;
      const net=type==='net';
      line([0,-D],[0,D]);
      const radius=net?1.8:Math.min(6,d*.144);
      const arc=a=>[radius*Math.cos(a),radius*Math.sin(a)];
      for(let i=0;i<24;i++)line(arc(i*Math.PI/12),arc((i+1)*Math.PI/12));
      for(const side of [-1,1]){
        const u=side*L,v=u-side*(net?4.15:w*.135),a=net?2:d*.24;
        line([v,-a],[v,a]);
        for(const s of [-1,1])line([u,s*a],[v,s*a]);
        if(!net){
          for(const s of [-1,1])box(f,u,y,.13,2.14,s*2.55,.13,cream);
          box(f,u,y+2.14,.13,.13,-2.55,5.23,cream);
        }else if(!far){
          box(f,u,y,.13,3.36,-.07,.14,grey);
          box(f,u-side*.42,y+2.82,.09,.97,-.83,1.66,cream);
          box(f,u-side*.73,y+3.03,.51,.09,-.25,.5,red);
        }
      }
    }
    function finish(rows){
      for(const [,,k] of rows||[]){
        init();
        if(k==='central'){
          for(const p of sites.fields.slice(2)){
            const [a,b,c]=p,w=Math.hypot(b[0]-a[0],b[1]-a[1]);
            court((a[0]+c[0])/2,(a[1]+c[1])/2,(a[1]-b[1])/w,(b[0]-a[0])/w,w-5,38,'pitch','#b86c54');
          }
          court(3228.1,-5927.9,.94,.34,25,13,'net','#518883');
          court(3217.9,-5897.6,.92,.39,27,14,'rink','#79a69b');
        }else if(k==='lokWah'){
          court(3538.4,-5819.5,.329,.944,23.9,14.7,'net','#487f82');
          court(3568.2,-5823.1,.326,.945,24,14.7,'net','#528587');
        }else{
          court(3653.2,-5749.2,0,1,61.8,38.2,'pitch','#6c9265');
          court(3653.1,-5706.6,0,1,61.8,37.9,'pitch','#698d63');
          court(3711.3,-5721.4,1,0,42.3,20.3,'pitch','#b57456');
        }
      }
      m?.finish();windows?.finish(false,group?apartmentFinish():null);l?.finish('night');
    }
    return {draw,finish};
  }
  function mast(b,mesh){
    const x=3768,z=-6652,y=b.top;
    const ring=(r,h)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*r,y+h,z+v*r]);
    const beam=(a,c,w)=>{
      const axis=new THREE.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]).normalize();
      const side=axis.clone().cross(Math.abs(axis.z)>.9?new THREE.Vector3(1,0,0):new THREE.Vector3(0,0,1)).normalize().multiplyScalar(w/2);
      const other=axis.clone().cross(side);
      const corners=p=>[side,other,side.clone().negate(),other.clone().negate()].map(v=>[p[0]+v.x,p[1]+v.y,p[2]+v.z]);
      const A=corners(a),B=corners(c);
      for(let j=0;j<4;j++)mesh.quad(A[j],A[(j+1)%4],B[(j+1)%4],B[j],'#999c98');
    };
    for(let k=0;k<5;k++){
      const a=ring(2.8-.46*k,k*5),c=ring(2.8-.46*(k+1),(k+1)*5);
      for(let j=0;j<4;j++){
        beam(a[j],c[j],.45);beam(a[j],c[(j+1)%4],.24);beam(c[j],c[(j+1)%4],.27);
      }
    }
    const base=ring(.49,25),top=ring(.32,34);
    for(let j=0;j<4;j++)mesh.quad(base[j],base[(j+1)%4],top[(j+1)%4],top[j],'#b76753');
    for(const h of [26,30]){
      const a=ring(.51,h),c=ring(.46,h+2);
      for(let j=0;j<4;j++)mesh.quad(a[j],a[(j+1)%4],c[(j+1)%4],c[j],'#fcf3da');
    }
  }
  return {owns,replaces,batch,allot};
})();
