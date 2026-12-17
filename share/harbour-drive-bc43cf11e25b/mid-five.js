// Survey footprint, street (Staunton, Elgin, Tai Ping Shan, Po Hing Fong), outward wall indices.
// Stored once so stream-in needs no nearest-street scan. Shop names are fictional.
window.HKMidFive=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry,{frame,hip,beam}=HKWestRidges;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const shops=new Map([
    [14066149,[2,0]],[14066150,[2,3]],[14068311,[2,4]],[14068313,[2,3]],[14076868,[0,3]],
    [14076873,[0,7]],[14076876,[0,2]],[14076939,[0,3]],[14077006,[0,1]],[14077730,[0,3]],
    [14080675,[0,0]],[14088406,[1,1]],[14088964,[1,0]],[14097077,[0,4]],[14097130,[1,8]],
    [14097390,[1,2]],[14097398,[1,2]],[14098006,[0,2]],[14098009,[0,5]],[14098019,[0,2]],
    [14098666,[0,0]],[14098669,[0,3]],[14099677,[2,2]],[14099749,[2,3]],[14099750,[2,0]],
    [14099751,[2,3]],[14099752,[2,4]],[14099753,[2,3]],[14105215,[3,1]],[14114727,[2,6]],
    [14121504,[2,2]],[14121629,[0,3]],[14123057,[1,3]],[14123058,[0,4]],[14123067,[1,1]],
    [14123069,[3,3]],[14123072,[3,1]],[14123113,[0,0]],[14123141,[0,5]],[14123144,[1,0]],
    [14123219,[0,5]],[14123222,[2,2]],[14123223,[2,2]],[14123229,[0,2]],[14123267,[1,0]],
    [14123278,[0,1]],[14123279,[1,4]],[14123283,[1,0]],[14123431,[0,1]],[14123438,[0,3]],
    [14123439,[0,12,14,15]],[14123495,[0,0]],[14123496,[1,5]],[14123521,[1,0]],[14123562,[1,7]],
    [14124458,[2,0]],[14124469,[2,2]],[14124474,[2,3]],[14124475,[3,1]],[14124499,[0,0]],
    [14124502,[0,1]],[14124511,[2,1]],[14124693,[1,0]],[14124695,[0,0]],[14124696,[1,4]],
    [14124697,[0,0]],[14124700,[0,4]],[14124701,[0,1]],[14124711,[0,0]],[14124761,[1,5]],
    [14124765,[0,6]],[14124768,[1,0]],[14124919,[0,0]],[14124920,[0,4]],[14124923,[0,0]],
    [14124925,[1,1]],[14124927,[1,4]],[14124930,[1,0]],[14124932,[1,4]],[14124958,[0,1]],
    [14124965,[1,3]],[14124971,[0,2,3]],[14124972,[1,1]],[14125092,[0,0]],[14125143,[0,1]],
    [14125184,[0,0]],[14125602,[3,2]],[14125604,[2,2]],[14125607,[2,1,4]],[14125820,[2,3]],
    [14126038,[0,4]],[14126258,[0,5]],[14126259,[0,0]],[14137682,[2,3]],[14212203,[0,5]],
    [14212205,[0,5]],[14212207,[0,1]],[14212656,[0,0]],[14232245,[0,2]],[14232320,[2,1]],
    [14233035,[1,1]],[14247067,[2,0,4]],[14249794,[1,2]],[14253755,[0,6]],[14256499,[2,13]],
    [14287615,[2,1]],[14287617,[2,1,5]],[14320593,[0,1]],[14332942,[2,7]],[14338159,[1,2]],
    [14016882,[0,1]]
  ]);
  const villas=new Set([14074876,14075045,14075046,14083168,14083169,14083170,14083171,14083748,14083749,14083750,14083751,14083752,14083753,14083754,14087427,14087428,14087429,14087497,14087498,14087499,14087500,14087501,14087502,14087503,14087549,14087553,14087554,14087558,14087559,14087560,14087561,14087627,14087628,14093033,14244702,14244703,14244705,
    14098899,14098900,14224765,14224783,14226111,14226110,14246637,14289807,14064063,14337233,14337348,14064119]);
  const terraces=new Map([[14264498,['歌賦山道一號','1 GOUGH HILL ROAD']],[14263756,['山頂道四十號','40 PEAK ROAD']],
    [14290393,['馬己仙峽','MAGAZINE GAP']],[14258411,['倚巒','SEVERN 8']]]);
  const towers=new Set([14093613,14093651,14093652,14093646,14093653,14093691,14016710]);
  const special=new Set([14332934,14282950,14125330]);
  const owns=id=>shops.has(id)||villas.has(id)||terraces.has(id)||towers.has(id)||special.has(id);
  const ivory='#f5e6c7',jade='#27635a',brass='#d79b4c',shadow='#263637',timber='#824d34';
  const grades=(f,height,u=0)=>{const [x,,z]=f.at(u,0,.25);return height(x,z);};
  const paint=['#d7b693','#e4d5b9','#b0c7b9','#bf8e70','#ead5b4','#92acb0','#d1bcab'];
  const menus=[
    [['山徑小館','RIDGE BISTRO','#21554d'],['夜航','NIGHT FERRY','#792c36'],['花園薄餅','FORNO','#ae4933'],
     ['半杯','HALF FULL','#253950'],['拾光咖啡','DAYBREAK','#915333'],['藤舍','VINE ROOM','#474c37'],['鹽與火','SALT & FIRE','#224650']],
    [['山城書室','HILLSIDE BOOKS','#385765'],['一墨','INK STUDIO','#483a32'],['小滿茶舍','SIU MOON','#385642'],
     ['普慶畫廊','POHO GALLERY','#81412e'],['老街餅家','OLD LANE BAKERY','#904332'],['木棉花房','KAPOK','#25574c'],['青瓷','CELADON','#48615d']]
  ];
  function windows(m,f,y,top,color,rise=3.15){
    const h=top-y,w=f.w;
    if(h<1.6||w<1.6)return;
    const n=Math.max(1,Math.round(h/rise)),cols=Math.max(1,Math.round(w/2.25));
    const step=(h-.15)/n;
    rect(m,f,0,y,w-.48,h-.19,.035,'#415963',[0,0,cols/16,n/16]);
    for(let a=0;a<n;a++){
      rect(m,f,0,y+step*a,w-.41,step*.32,.054,color);
      rect(m,f,0,y+step*(a+.32),w-.42,.083,.069,ivory);
      rect(m,f,0,y+step*(a+.8),w-.45,.056,.066,'#94a39b');
    }
    for(let a=1;a<cols;a++)rect(m,f,(a/cols-.5)*(w-.48),y,.12,h-.19,.068,color);
  }
  function storefront(m,f,i,y,w,u,old,s,l){
    const [cn,en,c]=menus[+old][i%7],d=.8+(i%3)*.09;
    l?.litPanel?.(f.at,u,y+2.39,d-.06,w-.48,.085,'#ffc36f');
    if(!m)return;
    rect(m,f,u,y-1.4,w,5.1,.07,c);
    const side=i%2?1:-1;
    rect(m,f,u,y+.49,w-.44,1.93,.093,'#253d40');
    rect(m,f,u,y+1.93,w-.44,.38,.106,'#ae7c4a');
    rect(m,f,u,y+.61,w-.42,.07,.116,brass);
    for(let j=0;j<=5;j++){
      const x=u+(j/5-.5)*(w-.41);
      rect(m,f,x,y+.12,.075,2.38,.127,c);
      if(j===5)break;
      const left=x+.016,right=x+(w-.41)/5-.018;
      m.quad(f.at(left,y+.75,.11),f.at(right,y+1.55,.11),f.at(right,y+1.93,.11),f.at(left,y+1.13,.11),'#395458');
    }
    const door=u-side*.4*(w-.41);
    rect(m,f,door,y+.08,(w-.41)*.19,1.84,.141,'#192728');
    rect(m,f,door+side*.25,y+.85,.046,.39,.158,brass);
    const x=u+side*(w*.5-.65);
    rect(m,f,x,y+.74,.62,.94,.146,timber);
    rect(m,f,x,y+.79,.54,.84,.16,i%2?ivory:shadow);
    for(let k=0;k<4;k++)rect(m,f,x,y+1.39-k*.14,k%2?.29:.39,.031,.175,i%2?timber:ivory);
    // Folded canvas, scallop band and the narrow transom below the sign.
    const n=i%3===0?1:11;
    for(let j=0;j<n;j++){
      const a=u+(j/n-.5)*w,b=a+w/n,col=j%2?ivory:c;
      m.quad(f.at(a,y+2.98,.08),f.at(b,y+2.98,.08),f.at(b,y+2.63,d),f.at(a,y+2.63,d),col);
      rect(m,f,(a+b)/2,y+2.47,b-a,.16,d,col);
    }
    rect(m,f,u,y+2.46,w,.04,d+.01,brass);
    rect(m,f,u,y+3.02,w-.07,.65,.115,old?ivory:c);
    label(s,f,u,y+3.34,.14,Math.min(3.55,w-.35),.59,cn,en,old?ivory:c,old?c:ivory);
    for(const a of [-1,1]){
      const q=u+a*(w/2-.19);
      rect(m,f,q,y+.05,.085,2.44,.14,timber);
      rect(m,f,q,y+1.56,.155,.37,.17,'#ffd695');
    }
  }
  function rowHouse(b,fs,m,s,l,height,far,bottom){
    const [k,...front]=shops.get(b.id),old=k>1,wall=paint[b.id%paint.length];
    fs.forEach((f,j)=>{
      const y=grades(f,height),w=f.w,show=front.includes(j);
      if(m){
        rect(m,f,0,bottom,w,b.top-bottom,0,wall);
        windows(m,f,show?y+3.86:Math.max(b.basePD,y)+.5,b.top-.25,wall);
        if(show&&!far){
          block(m,f,0,b.top-.26,w,.26,0,.18,ivory);
          if(b.top-y>7){
            block(m,f,0,y+3.74,w,.18,0,.32,ivory);
            for(let n=0;n<Math.min(3,Math.floor((b.top-y-4)/3.2));n++){
              const v=y+4.02+n*3.2;
              rect(m,f,0,v,w,.13,.12,ivory);
              if((n+b.id)%3===0)continue;
              for(const side of [-1,1])rect(m,f,side*(w*.5-.23),v+.1,.26,2.52,.09,old?jade:ivory);
              rect(m,f,0,v+.66,w,.076,.24,'#525957');
              for(let x=.22;x<w;x+=.62)rect(m,f,x-w*.5,v+.06,.04,.62,.24,'#525957');
            }
          }
        }
      }
      if(!show||far)return;
      const count=Math.max(1,Math.round(w/5.25)),bay=w/count;
      for(let n=0;n<count;n++){
        const u=bay*(n+.5)-w/2,t=grades(f,height,u);
        if(b.top-t>3.8)storefront(m,f,b.id*31+n*5+j,t,bay-.06,u,old,s,l);
      }
    });
  }
  function residence(b,fs,m,s,l,height,far,bottom){
    const base=terraces.get(b.id),tower=towers.has(b.id),top=b.top;
    const wall=base?'#a9957d':tower?'#ded7bf':b.id%2?'#f2edd9':'#e8ded1';
    const tint=tower?'#55777c':'#456268';
    const gate=({14264498:38,14263756:21,14290393:21,14258411:30})[b.id];
    fs.forEach((f,j)=>{
      const w=f.w,y=grades(f,height),h=top-y;
      if(base&&j===gate&&h>3)l?.litPanel?.(f.at,0,y+2.94,.41,3.7,.13,'#ffdc95');
      if(!m)return;
      rect(m,f,0,bottom,w,top-bottom,0,wall);
      if(base){
        if(h<.2)return;
        rect(m,f,0,top-.52,w,.48,.05,ivory);
        rect(m,f,0,top-.34,w,.32,.09,'#495e32');
        if(far)return;
        for(let v=top-1.1;v>y-2;v-=1.17)rect(m,f,0,v,w,.047,.03,'#807261');
        for(let u=1.7;u<w;u+=2.44)rect(m,f,u-w/2,bottom,.058,top-bottom-.54,.035,'#836f5f');
        // Recessed bands along the curved podium, with a continuous stone
        // base. Short survey facets must wrap the corner without breaks.
        for(let v=top-3.93;v>y+2.48;v-=3.52){
          rect(m,f,0,v,w,2.37,.067,'#425961',[0,0,Math.ceil(w/2.35)/16,.063]);
          rect(m,f,0,v+.16,w,.63,.105,'#728783');
          rect(m,f,0,v+.78,w,.092,.148,ivory);
          for(let a=.08;a<w;a+=2.09)rect(m,f,a-w/2,v,.086,2.44,.128,ivory);
          block(m,f,0,v-.16,w,.32,0,.26,ivory);
        }
        if(h>4.5){
          const low=Math.min(y,grades(f,height,-w/2),grades(f,height,w/2));
          for(let a=.33;a<w;a+=1.17){
            const u=a-w/2,k=1+Math.abs(Math.sin((u+j)*3.14))*1.23;
            rect(m,f,u,low-.36,.94,k,.105,'#516738');
            rect(m,f,u,low-.23,.68,k*.6,.119,'#78934d');
          }
          rect(m,f,0,low-.92,w,1.46,.14,'#726151');
          rect(m,f,0,low+.5,w,.15,.16,'#e5d9b8');
        }
        if(h>5&&w>2.7){
          block(m,f,0,top-2.66,w-.24,.44,0,.31,'#807460');
          rect(m,f,0,top-2.35,w-.39,.64,.28,'#47623a');
          rect(m,f,0,top-2.48,w*.76,.25,.34,'#648649');
        }
        if(j===gate&&h>3){
          const width=Math.min(w-.15,5);
          block(m,f,0,y-1.2,width,4.2,.07,.1,shadow);
          for(let a=-width/2+.13;a<width/2;a+=.22)rect(m,f,a,y-1.2,.14,3.26,.2,timber);
          block(m,f,0,y+3,width,.22,0,.55,ivory);
          label(s,f,0,y+2.53,.23,width-.42,.69,...base,'#393f39',ivory);
        }
        return;
      }
      const lo=tower?b.basePD:Math.max(b.basePD,top-16),rise=tower?3.14:3.62;
      const n=Math.max(1,Math.round((top-lo)/rise)),step=(top-lo)/n;
      if(w<1.25)return;
      if(far){windows(m,f,lo,top,tint,rise);return;}
      for(let k=0;k<n;k++){
        const v=lo+k*step;
        rect(m,f,0,v+.43,w-.32,step-.77,.035,tint,[0,k%16/16,Math.ceil(w/2.45)/16,(k%16+1)/16]);
        if(w<3.5)continue;
        rect(m,f,0,v+.34,w-.23,.18,.063,'#475155');
        if(tower){
          if(k%4===0)rect(m,f,0,v,w,.32,.074,'#af9070');
          continue;
        }
        for(let a=2.06;a<w-.3;a+=2.05)rect(m,f,a-w/2,v+.34,.095,step-.48,.11,ivory);
        block(m,f,0,v+.06,w,.28,0,.56,wall);
        rect(m,f,0,v+.34,w,.7,.49,'#6e9091');
        rect(m,f,0,v+1.02,w,.065,.51,'#cbcfbf');
        const end=(b.id%2?1:-1)*(w*.5-.68);
        for(let a=-.52;a<.53;a+=.21)rect(m,f,end+a,v+.36,.15,step-.44,.54,timber);
        if(k===n-1){
          block(m,f,0,top-.22,w,.22,0,.59,ivory);
          for(let a=-1;a<=1;a+=.5)block(m,f,end+a,top,.12,.12,-1.85,2.25,timber);
        }
      }
      if(tower&&w>3)for(const a of [-1,1])rect(m,f,a*(w/2-.19),lo,.26,top-lo,.12,ivory);
    });
  }
  function lantern(m,p,u,y,d,r){
    const ring=(i,v,h)=>p(u+r*v*Math.sin(i*Math.PI/4),y+h*r,d+r*v*Math.cos(i*Math.PI/4));
    for(let i=0;i<8;i++){
      for(const [a,b,h,k,c] of [[.53,1,-1,-.42,'#b4261e'],[1,1,-.42,.45,'#df3921'],[1,.53,.45,1,'#b4261e'],[.53,.53,1,1.26,brass]]){
        m.quad(ring(i,a,h),ring(i+1,a,h),ring(i+1,b,k),ring(i,b,k),c);
      }
    }
  }
  function temple(f,m,s,l,far){
    const y=21.41,p=f.at,red='#88291e';
    for(const a of [-1,1])l?.litPanel?.(p,a*1.84,y+2.7,.55,.29,.29,'#ff8545');
    if(!m)return;
    // Three successive ridges, with narrow light wells between halls.
    for(let j=0;j<3;j++){
      const t=y+4.68+j*.86,d=-2.15-j*5.46;
      const q={at:(u,v,w)=>p(u,v,d+w)};
      block(m,f,0,y-1.2,5.49,t-y+1.2,d-2,4,'#aaa294');
      hip(m,q,t,2.89,2.43,1.21,'#445858',.94);
      block(m,q,0,t+1.15,5.62,.27,-.14,.28,jade);
      for(const a of [-1,1])beam(m,q.at(a*2.42,t+1.19,0),q.at(a*2.93,t+1.7,0),.115,ivory);
    }
    if(far)return;
    for(let j=0;j<4;j++)block(m,f,0,y-.24-j*.15,3.52+j*.12,.16,0,.38+j*.29,'#988d80');
    rect(m,f,0,y-.12,2.95,3.35,.05,'#291e1c');
    for(const a of [-1,1]){
      block(m,f,a*1.63,y-.3,.31,4.52,0,.26,red);
      block(m,f,a*1.63,y-.3,.43,.64,0,.32,'#777468');
      rect(m,f,a*1.05,y,.76,2.88,.12,red);
      for(let j=0;j<5;j++)rect(m,f,a*(.76+j*.14),y+.3,.038,2.22,.14,brass);
      for(let j=0;j<6;j++)rect(m,f,a*1.63,y+.62+j*.39,.1,.19,.28,'#e6bd6b');
      block(m,f,a*1.84,y+2.95,.04,.89,.54,.04,'#443022');
      lantern(m,p,a*1.84,y+2.71,.56,.26);
      block(m,f,a*1.84,y+2.17,.065,.29,.53,.07,brass);
    }
    block(m,f,0,y+3.87,5.71,.28,0,.44,red);
    block(m,f,0,y+4.11,5.77,.14,0,.55,jade);
    for(let i=-10;i<=10;i++)rect(m,f,i*.264,y+3.97,.13,.065,.45,brass);
    block(m,f,0,y+3.08,2.92,.83,0,.32,brass);
    label(s,f,0,y+3.5,.34,2.82,.74,'廣 福 祠','KWONG FUK I TSZ','#392622','#ffda82');
  }
  function cupola(m,f,u,d,y,r,tower){
    const point=(i,h,w)=>f.at(u+r*w*Math.sin(i*Math.PI/4),y+h*r,d+r*w*Math.cos(i*Math.PI/4));
    const curve=[[tower?-6.5:-.17,.92,'#c0d9bc'],[0,.92,ivory],[.11,1.05,jade],[.2,.86,'#9abf9f'],
      [.82,.86,ivory],[.95,.96,'#548a77'],[1.38,.86,'#59987b'],[1.7,.54,jade],[1.95,.06,brass],[2.56,.01,brass]];
    for(let i=0;i<8;i++)for(let j=1;j<curve.length;j++){
      const [h,w,c]=curve[j-1],[v,a]=curve[j];
      m.quad(point(i,h,w),point(i+1,h,w),point(i+1,v,a),point(i,v,a),c);
    }
  }
  function jamia(m,f,far){
    const y=91.4,cream='#fff8dd';
    cupola(m,f,0,-6.5,97.4,2.6,false);
    cupola(m,f,8.75,-1.85,102.2,1.14,true);
    for(const y of [98.32,100.1,102.15])block(m,f,8.75,y,2.24,.19,-2.97,2.24,cream);
    for(const u of [8.34,9.16])rect(m,f,u,100.47,.33,1.36,-.78,jade);
    for(let j=0;j<3;j++){
      const end={at:(u,v,d)=>f.at(10.55+d,v,u-6.5)};
      const u=j*3.5-3.5;
      rect(m,end,u,y+.46,2.3,3.56,.03,jade);
      m.tri(end.at(u-1.15,y+4,.03),end.at(u+1.15,y+4,.03),end.at(u,y+5.32,.03),jade);
      for(let a=-2;a<3;a++)rect(m,end,u+a*.41,y+.51,.075,3.5,.066,cream);
    }
    for(const a of [-1,1]){
      const p=(u,v,d)=>f.at(a*u,v,-6.5+a*(6.5+d)),face={at:p};
      for(const u of [-10.38,10.38]){
        block(m,face,u,y,.45,6.93,0,.37,cream);
        block(m,face,u,y+6.55,.7,.44,-.13,.63,jade);
      }
      block(m,face,0,y+5.99,21,.32,0,.27,cream);
      for(let j=-3;j<=3;j++){
        const u=j*2.88;
        rect(m,face,u,y+.43,1.98,3.28,.13,jade);
        for(let k=0;k<12;k++){
          const q=(i,r)=>p(u+Math.cos(i*Math.PI/12)*r,y+3.69+Math.sin(i*Math.PI/12)*(r+.42)+(i===6?.24:0),.15);
          m.tri(q(k,1),q(k+1,1),p(u,y+3.67,.15),jade);
          m.quad(q(k,1),q(k+1,1),q(k+1,1.22),q(k,1.22),cream);
        }
        if(far)continue;
        for(const sign of [-1,1])block(m,face,u+sign*1.11,y+.11,.23,3.6,0,.24,cream);
        for(let i=-2;i<3;i++)rect(m,face,u+i*.32,y+.64,.105,2.83,.18,'#97c2a2');
        block(m,face,u,y+.25,2.52,.25,0,.3,cream);
      }
    }
  }
  // Both detail levels share one window material and one mesh per streamed cell.
  // Standalone draws remain available to the collision and model inspectors.
  function batch(g,s,l,height,far){
    let mesh;
    return {
      draw(b){
        if(b.foundation||!owns(b.id))return false;
        mesh??=shell('半山街廓',g,'rooms');
        draw(b,g,s,l,height,far,mesh);
        if(far)draw(b,null,null,l,height,false);
        return true;
      },
      finish(){mesh?.finish();}
    };
  }
  function draw(b,g,s,l,height,far,shared){
    if(!g&&!shops.has(b.id)&&!terraces.has(b.id)&&b.id!==14332934)return;
    const fs=faces(b.p),m=shared||(g&&shell(b.n||'港島半山',g,'rooms'));
    const bottom=g?Math.min(b.basePD,...b.p.map(([x,z])=>height(x,z)))-2:0;
    let top=b.top,roof='#948877';
    if(shops.has(b.id))rowHouse(b,fs,m,s,l,height,far,bottom);
    else if(!special.has(b.id))residence(b,fs,m,s,l,height,far,bottom);
    else{
      const shrine=b.id===14332934,hall=b.id===14282950;
      if(shrine)top=25.92;
      if(m)for(const f of fs)rect(m,f,0,bottom,f.w,top-bottom,0,shrine?'#b4ad9c':'#b5d6ba');
      if(shrine)temple(fs[5],m,s,l,far);
      else if(hall)jamia(m,fs[7],far);
      else{
        const f=fs[3],y=grades(f,height);
        block(m,f,0,top-.23,f.w,.25,0,.23,ivory);
        for(const side of [-1,1]){
          block(m,f,side*1.7,y-.96,.27,3.61,0,.17,ivory);
          for(let j=0;j<4;j++)rect(m,f,side*(2.13+.56*j),y+.76,.35,.81,.052,jade);
          rect(m,f,side*3,y+.62,2.4,.14,.11,ivory);
        }
        rect(m,f,0,y-.35,3.05,2.34,.055,jade);
        for(let i=-6;i<=6;i++)rect(m,f,i*.23,y,.059,1.97,.078,'#89b3a0');
        label(s,f,0,y+2.22,.12,3.18,.54,'些利街清真寺','JAMIA MOSQUE',jade);
      }
    }
    if(!m)return;
    cap(m,b.p.map(([x,z])=>[x,top,z]),roof);
    if(!shared)m.finish();
  }
  function allot(stream){
    for(const item of [['play',-1687,3338,Math.PI],['pass',-457,2965,.33]]){
      (stream.bucket(item[1],item[2]).midFive??=[]).push(item);
    }
  }
  function scenery(cell,signs,height,g){
    const m=shell('歌賦山里及馬己仙峽',g);
    for(const [type,x,z,a] of cell.midFive){
      const f=frame(x,z,a),p=f.at,y=height(x,z)+.12;
      if(type==='pass'){
        // Face the southbound approach from Magazine Gap Road.
        const front=frame(x,z,a+Math.PI);
        for(const u of [-1.1,1.1])block(m,front,u,y-.8,.11,3.86,0,.13,'#636e62');
        for(const [j,cn,en] of [[0,'山頂  →','THE PEAK'],[1,'←  甘道','COOMBE ROAD']]){
          block(m,front,0,y+1.69+j*.67,3.48,.65,.12,.09,ivory);
          label(signs,front,0,y+2.01+j*.67,.23,3.41,.59,cn,en,'#265b71');
        }
        continue;
      }
      block(m,f,0,y-2.7,19,2.85,-5.6,11.2,'#99856b','#bd7553');
      block(m,f,0,y+.15,17.4,.04,-4.6,9.2,'#457e78');
      for(const u of [-4,1]){
        for(const side of [-1,1])for(const d of [-1,1])block(m,f,u+side,y+.19,.13,3.21,d,.13,brass);
        block(m,f,u,y+1.41,2.22,.23,-1.2,2.4,'#bb5035');
        hip(m,{at:(v,h,d)=>p(u+v,h,d)},y+3.36,1.45,1.44,1.03,u<0?'#e8ab37':'#a0402c',.04);
      }
      block(m,f,-1.5,y+1.46,3,.16,-.62,1.24,timber);
      for(const d of [-.63,.63]){
        block(m,f,-1.5,y+2.48,3,.12,d,.09,brass);
        for(let u=-3;u<0;u+=.27)block(m,f,u,y+1.6,.06,.89,d,.06,jade);
      }
      m.quad(p(2,y+1.63,-.62),p(2,y+1.63,.62),p(5.67,y+.25,.62),p(5.67,y+.25,-.62),'#f6bc47');
      for(const d of [-.61,.61])beam(m,p(2,y+1.78,d),p(5.67,y+.42,d),.14,'#eb8239');
      for(const u of [-8,-4,0,4,8])block(m,f,u,y+.16,.1,1.12,5.1,.1,jade);
      for(const h of [.53,1.14])block(m,f,0,y+h,16,.08,5.1,.09,jade);
      block(m,f,4,y+.52,4.2,.92,5.19,.11,ivory);
      label(signs,f,4,y+.98,5.33,4.1,.85,'歌賦山里兒童遊樂場','GOUGH HILL PATH PLAYGROUND',jade);
    }
    m.finish();
  }
  // Keep canopies outside the play deck, including its north-facing nameplate.
  const clearTree=(x,z)=>x> -1698&&x< -1676&&z>3327&&z<3345;
  return {batch,allot,draw,owns,scenery,clearTree,windows,lantern};
})();
