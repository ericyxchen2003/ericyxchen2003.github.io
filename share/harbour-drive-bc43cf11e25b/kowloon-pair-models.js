// Kowloon City and Kowloon Tong. Keep the original surveyed footprints,
// stepped floor levels and ownership of the public roads and garden paths.
window.HKKowloonPair=(()=>{
  'use strict';
  const groups={
    plaza:[1030225],market:[285292,1244093,1079649],clinic:[176014],post:[247422],
    station:[271494,2135891,2139523,2136521,2007647,2075139,2075691,2076200,2077448,2111840,2135193],
    convent:[225854,273754,243966,272761],
    salle:[336563,336561,336560,336562,155694],
    campus:[2137138,2139084,2137565,2174539,2136136,2137093,2237551,50942,148183,201996,99024,137825,202000,180987],
    shaw:[2286683,2337481,2337613,2337611,2243498],
    oldSchool:[1112904,1133637,1311100,1311101,1250164,285237,239651],
    ridge:[2005908,2005909,2005967,2005969,2005970,2005971,2174059,2174273,263645,264025],
    beacon:[2075550,2099471,2122088,2124061,2171489,2174696,2232816,2259367,2262250,2268740],
    town:[8283,8284,285042,285659],estate:[1073492,1107044,1137940,1228009,1140918,1228013,1173606],
    food:[49949,50013,50015,50017,50153,50479,50522,50640,50641,50704,50813,50930,51013,51232,51237,51247,51510,51549,51564,51566,51685,51932,51943,51996,51999,52001,52120,52121,52186,52189,52380,52526,52528,52587,52588,52680,52783,52797,52809,52865,52951,52985,53012,53021,53048,53109,53124,53127,53189,53190,53293,53365,53371,61128,92056,92117,92264,92461,93882,93883,93884,93885,93915,93917,93922,93959,93961,93962,93968,93970,93971,101192,122085,141786,142181,142387,142416,142646,143976,144349,144400,144402,145449,145659,145664,145666,146147,146875,147436,147933,160833,163495,176007,176219,176460,177088,177094,177095,177296,177507,177519,177958,178210,178213,178404,178624,178627,178634,178636,178639,179116,179354,179540,179541,179586,179594,179975,180025,180189,180591,180600,181406,181434,181476,181625,181851,181852,181858,181859,182059,198326,226936,227169,229916,237243,237428,237615,239856,243963,243964,245829,247616,247617,247619,250144,250365,261143,263835,263837,269278,277392,282332,282335,282891,282942,282951,282999,283000,285516,285558,285559,285561,285562,285563,285564,285656],
    thai:[49540,49814,49950,50008,50212,50352,50521,51361,51475,51737,51816,52054,52710,52744,52792,52871,53017,53065,53192,53303,53446,142388,142607,144202,144387,175579,175783,176001,176220,176235,176683,176686,177982,178188,178193,178399,178405,178635,179113,179114,180186,180191,180398,180599,181628,182072,211847,211865,212217,212299,227145,239858,240274,247423,247805]
  };
  const types=new Map(Object.entries(groups).flatMap(([type,ids])=>ids.map(id=>[id,type])));
  const owns=id=>types.has(id),replaces=b=>!b.foundation&&b.p?.length>=3&&owns(b.id);
  const shops=new Map();
  for(const row of window.HKKowloonCityPlaces?.facades||[]){
    const id=row[5];
    if(!['food','thai'].includes(types.get(id)))continue;
    if(!shops.has(id))shops.set(id,[]);
    shops.get(id).push(row);
  }
  const exit=(x,z,ref)=>(ref==='B3'&&Math.hypot(x-2047.12,z+3609.96)<2)||(ref==='D'&&Math.hypot(x-672.3,z+4482.96)<2);
  const thai=[['泰國雜貨','ของชำไทย'],['泰式船麵','ก๋วยเตี๋ยวเรือ'],['南國果欄','ผลไม้สด'],['泰式甜品','ขนมไทย'],['金象泰菜','อาหารไทย']];
  const food=[['潮州打冷','CHIU CHOW KITCHEN'],['手打魚蛋','FISH BALL NOODLES'],['砂鍋粥','CLAYPOT CONGEE'],['南北茶莊','TEA MERCHANT'],['港式餅家','CAKE SHOP'],['清真咖喱','HALAL CURRY'],['糖水小館','SWEET SOUP']];
  const cream='#f3e4bc',ink='#233b40',warm='#ffdda2',stone='#e6d8bd',red='#964a39';
  const titles=new Map([
    [336563,['喇沙書院','LA SALLE COLLEGE',1260,-3653]],[155694,['喇沙小學','LA SALLE PRIMARY SCHOOL']],
    [2137138,['香港澳洲國際學校','AUSTRALIAN INTERNATIONAL SCHOOL']],[2139084,['耀中國際學校','YEW CHUNG INTERNATIONAL SCHOOL']],
    [2136136,['嘉諾撒聖家學校','HOLY FAMILY CANOSSIAN SCHOOL']],[2137093,['九龍真光中學','KOWLOON TRUE LIGHT MIDDLE SCHOOL']],
    [50942,['九龍塘學校','KOWLOON TONG SCHOOL']],[201996,['美國國際學校','AMERICAN INTERNATIONAL SCHOOL']],
    [180987,['九龍塘會','KOWLOON TONG CLUB']],[2286683,['傳理視藝樓','COMMUNICATION AND VISUAL ARTS']],
    [2337481,['浸會大學 · 逸夫行政樓','HKBU   /   SHAW TOWER']],[1112904,['民生書院','MUNSANG COLLEGE',1671,-3964]],
    [285237,['樂善堂小學','LOK SIN TONG PRIMARY SCHOOL',2108,-3800]],
    [176014,['李基紀念醫局','LEE KEE MEMORIAL CLINIC',1938,-3809]],[247422,['九龍城郵政局','KOWLOON CITY POST OFFICE',2105,-3714]]
  ]);
  function batch(group,s,height,far=false){
    const {faces,shell}=HKCoastModels.geometry,{rect,ledge,roof,label}=HKTsimModels.geometry;
    const {glass,bands,block,plane,shop,blade}=HKJordanModels.geometry;
    let m,l;
    function glow(...args){if(!far)rect(l,...args);}
    function front(fs,x,z){
      const cost=f=>{const [a,,b]=f.at(0,0,0);return x==null?-f.w:Math.hypot(x-a,z-b)-Math.min(28,f.w)*.24;};
      return fs.reduce((best,f)=>cost(f)<cost(best)?f:best);
    }
    function awning(f,u,y,w,d,col){
      const a=f.at(u-w/2,y,.17),b=f.at(u+w/2,y,.17),c=f.at(u+w/2,y-.42,d),e=f.at(u-w/2,y-.42,d);
      m.quad(a,b,c,e,col);
      rect(m,f,u,y-.63,w,.21,d,col);
      rect(m,f,u,y-.52,w,.045,d+.02,cream);
      glow(f,u,y-.61,w*.89,.054,d-.06,warm);
    }
    function street(b,fs,type){
      const y=b.basePD,id=b.id,rows=shops.get(id)||[];
      const wall=['#dfd5b9','#cbb99b','#d0ccc3','#b1c5bb','#d4ac99'][id%5];
      for(const f of fs){
        const [x,,z]=f.at(0,0,0),[a,,c]=f.at(0,0,1);
        const publicSide=rows.some(([u,v,r])=>(a-x)*-Math.sin(r)+(c-z)*Math.cos(r)>.94&&Math.hypot(u-x,v-z)<f.w*.51+1);
        rect(m,f,0,y-2,f.w,6.15,0,publicSide?ink:wall);
        bands(m,f,y+4.13,b.top,id,[wall,'#52676c','#ece4d0'],publicSide,far);
        if(!publicSide||far||f.w<3)continue;
        const end=(id%2?1:-1)*(f.w*.5-.54);
        for(let v=y+5;v<b.top-1.6;v+=3.35){
          block(m,f,end,v,.76,.46,.07,.34,'#a49e8f','#dacfb8');
          rect(m,f,end,v+.06,.62,.30,.43,'#696e68');
          if(id%3===1)block(m,f,0,v-.21,f.w*.77,.37,.07,.42,wall,stone);
        }
        rect(m,f,0,b.top-.58,f.w,.4,.11,wall);
      }
      roof(m,b,b.top,'#978f82');
      if(far)return;
      const menu=type==='thai'?thai:food;
      rows.forEach(([x,z,r,width],i)=>{
        const w=Math.min(10,width),f=plane(x,z,-Math.sin(r),Math.cos(r),w),j=(id+3*i)%menu.length;
        const [cn,en]=menu[j],bg=['#12736c','#ae342d','#28527b','#794046','#3e5d48','#bb6929','#89405b'][(id+i)%7];
        const h=height(x,z);
        shop(m,l,s,f,0,h,w,cn,en,bg,cream,true);
        awning(f,0,h+2.88,w-.15,1.47,bg);
        if(!i&&w>=3.6&&b.top-h>9&&id%3!==2)blade(m,l,s,f,w*.5-.45,h+4.42,cn,bg,cream);
        if(type==='thai'){
          // Bangkok-style striped valance and tiered fruit displays.
          for(let k=-3;k<=3;k++)rect(m,f,k*w*.13,h+2.26,w*.057,.19,1.49,cream);
          if(j===2||j===0)for(let k=0;k<3;k++){
            const u=-w*.5+.95;
            block(m,f,u,h+.32+k*.27,1.18,.23,.22,.84-k*.15,'#996644');
            for(let q=-2;q<=2;q++)rect(m,f,u+q*.215,h+.46+k*.27,.18,.15,1.08-k*.15,['#efa74b','#9fbd54','#c45c43'][k]);
          }
        }
      });
    }
    function grade(f,u=0,d=.49){
      const [x,,z]=f.at(u,0,d);
      return height(x,z);
    }
    function retail(b,fs,type){
      const t=b.top,mall=type==='plaza',city=b.id===285292;
      const main=mall?front(fs,1855,-3836):city?front(fs,1934,-3712):front(fs);
      const library=city&&front(fs,1991,-3741);
      const base=mall?'#e4e1d5':'#bc8061',accent=mall?'#227675':'#195f59';
      for(const f of fs){
        const w=f.w,n=Math.max(1,Math.round(w/(mall?4:3.6))),pitch=w/n;
        const y=b.basePD+(b.base>1?0:Math.max(-1,Math.min(1.4,grade(f)-b.basePD))),h=t-y;
        rect(m,f,0,y-2,w,h+2,0,base);
        if(w<1.5||h<4)continue;
        const entrance=f===main||f===library;
        rect(m,f,0,y-.27,w*.99,4.38,.03,ink);
        if(!far){
          for(let j=0;j<n;j++){
            const u=(j+.5-n/2)*pitch;
            rect(m,f,u,y,pitch-.23,3.81,.09,mall?'#44717b':'#384749');
            block(m,f,u-pitch*.46,y-.5,.29,4.75,.06,.45,stone);
            rect(m,f,u,y,pitch*.035,3.65,.14,stone);
            glow(f,u,y+3.05,pitch*.79,.54,.18,warm);
            if(mall||entrance&&Math.abs(u)<5){
              rect(m,f,u,y+1.17,pitch-.28,.085,.16,stone);
              for(const side of [-1,1])rect(m,f,u+side*.18,y+.77,.06,.75,.21,cream);
              continue;
            }
            awning(f,u,y+3.3,pitch-.27,1.58,j%2?'#bc5341':'#548264');
            block(m,f,u,y-.19,pitch*.82,1.06,.14,.66,'#715844',cream);
            rect(m,f,u,y+1.79,pitch*.83,.085,.15,stone);
            for(let k=0;k<5;k++){
              const a=u+(k-2)*pitch*.156;
              rect(m,f,a,y+1.29,pitch*.108,.47,.17,['#d5934e','#cf6240','#8b9e48'][(k+j)%3]);
            }
            for(let k=-2;k<=2;k++)rect(m,f,u+k*pitch*.15,y+.82,pitch*.136,.34,.82,['#a8bf5a','#b44031','#e1b444'][(j+k+3)%3]);
          }
        }
        if(h>6){
          const count=Math.max(1,Math.round((h-5)/4.1)),step=(h-5)/count;
          for(let k=0;k<count;k++){
            const v=y+5+step*k;
            rect(m,f,0,v,w-.17,step*.73,.07,mall?'#458485':'#536563',glass(n*2,1,k*3));
            block(m,f,0,v+step*.71,w,step*.26,.02,.32,base,'#e6d9be');
            if(!far&&!mall)for(let q=0;q<3;q++)rect(m,f,0,v+q*.26,w,.09,.18,stone);
          }
          if(!far)for(let j=1;j<n;j++)rect(m,f,(j-n*.5)*pitch,y+5,mall?.17:.47,h-5,.25,base);
        }
        block(m,f,0,y+4.03,w,.77,.05,1.03,accent,stone);
        glow(f,0,y+4.09,w-.18,.105,1.1,warm);
        if(entrance){
          const span=Math.min(w*.94,21);
          if(mall){
            // Faceted glazed oriel with a deeper central canopy and a bright upper crown.
            for(let j=-4;j<=4;j++){
              const u=j*span/9,d=1.66-.069*j*j;
              block(m,f,u,y+4.9,span/9-.04,h-5.5,.08,d,'#326866','#97c6b8');
              for(let k=1;k<=4;k++)rect(m,f,u,y+4.9+k*3.2,span/9-.03,.13,d+.11,stone);
              glow(f,u,y+5.3,.08,h-6,d+.12,'#97e4c5');
            }
            block(m,f,0,t-5.6,span*.57,4.4,1.74,.23,'#1c534d');
            label(s,f,0,t-3.35,2,span*.54,4.2,'K C P','','#1c534d',cream);
          }
          block(m,f,0,y+3.63,span,.28,.42,2,'#555c55',stone);
          block(m,f,0,y+3.91,span,1.97,.09,2.09,accent);
          label(s,f,0,y+4.91,2.21,Math.min(span-.22,13),1.84,
            mall?'九龍城廣場':f===library?'九龍城公共圖書館':city?'九龍城街市及熟食中心':'東頭街市',
            mall?'KOWLOON CITY PLAZA':f===library?'KOWLOON CITY PUBLIC LIBRARY':city?'KOWLOON CITY MARKET':'TUNG TAU MARKET',accent);
          glow(f,0,y+3.73,span,.105,2.45,warm);
        }else if(mall&&w>16){
          for(let j=-1;j<=1;j++){
            const u=j*w*.285,col=['#9a4741','#39625f','#435d78'][j+1];
            block(m,f,u,y+6.2,w*.24,h-8,.29,.28,col,stone);
            label(s,f,u,y+10,.59,Math.min(8,w*.22),2.3,['美食','生活','購物'][j+1],['DINING','LIFESTYLE','SHOPPING'][j+1],col);
            glow(f,u,t-2,w*.24,.13,.6,warm);
          }
        }
      }
      roof(m,b,t,'#b5b7ae');
      if(mall||city){
        // Set back the lift housings and service screens from all roof edges.
        const f=mall?plane(1874,-3876,0,1,90):plane(1960,-3715,1,0,96);
        for(const u of [-32,-24,-16,12,20,28]){
          block(m,f,u,t,6.6,1.47,-4,6,'#878f8c','#c0c7bf');
          if(!far)for(let k=0;k<5;k++)rect(m,f,u,t+.17+.24*k,5.71,.14,2.01,'#535d5e');
        }
        block(m,f,0,t,12,2.85,-6,10,'#9ca49d','#bec2b8');
      }
    }
    function rail(b,fs){
      const suw=b.id===271494,kot=b.id===2135891,y=b.basePD,t=b.top;
      const blue=suw?'#825231':'#235a84',trim='#ccd4ce';
      const gate=suw?front(fs,2047,-3611):kot?front(fs,671,-4486):null;
      for(const f of fs){
        const w=f.w,h=t-y;
        rect(m,f,0,y-1,w,h+1,0,trim);
        if(w<1.6)continue;
        rect(m,f,0,y+.34,w-.2,h-1.24,.04,'#3b525c',glass(Math.ceil(w/2.3),1,b.id));
        block(m,f,0,t-.78,w,.58,.04,.26,blue);
        if(far)continue;
        for(let i=-w/2+.32;i<w/2;i+=1.9)rect(m,f,i,y+.21,.105,h-.85,.09,trim);
        if(f===gate){
          rect(m,f,0,y-.83,w-.3,4.02,.11,'#18262d');
          rect(m,f,0,y+2.54,w-.4,.52,.14,'#809195');
          for(let k=0;k<5;k++)rect(m,f,0,y-.48+k*.16,w-.45-k*.09,.097,.17,'#667579');
          for(let j=-1;j<=1;j++){
            const u=j*(w-.56)*.4;
            rect(m,f,u,y+.08,.092,1.18,.23,trim);
            rect(m,f,u,y+1.23,.16,.13,.24,'#beab73');
            glow(f,u,y+2.81,w*.21,.11,.22,'#dce6d6');
          }
          for(const side of [-1,1])block(m,f,side*(w/2-.16),y-.55,.29,4.05,.06,.36,'#73888a');
          block(m,f,0,y+3.14,w+.3,.22,0,1.22,trim);
          glow(f,0,y+3.14,w,.09,1.24,'#daeef2');
        }
        if((suw||kot)&&(f===gate||w>7)){
          const span=Math.min(w,7),d=f===gate?.88:.36;
          block(m,f,0,y+3.35,span,1.11,.1,d-.12,ink);
          if(s){
            const h=Math.min(1.04,span*.215);
            const header=HKRailMarks.header(suw?'宋皇臺':'九龍塘',suw?'Sung Wong Toi':'Kowloon Tong',suw?'B3':'D',span,h);
            s.quad(header,[f.at(-span/2,y+3.91-h/2,d),f.at(span/2,y+3.91-h/2,d),f.at(span/2,y+3.91+h/2,d),f.at(-span/2,y+3.91+h/2,d)]);
          }
          glow(f,0,y+3.39,span,.043,d+.02,'#c4e8fa');
        }
      }
      roof(m,b,t,'#8f999d');
    }
    function lancet(f,u,y,w,h,d){
      // Narrow pointed window with a dressed stone surround and central mullion.
      const head=h-w*.31;
      for(const [inset,col] of [[0,stone],[.12,'#35454b']]){
        const v=d+inset*.25,a=w*.5-inset;
        rect(m,f,u,y+inset,a*2,head-inset,v,col);
        m.tri(f.at(u-a,y+head,v),f.at(u+a,y+head,v),f.at(u,y+h-inset,v),col);
      }
      if(!far&&Math.round(u*7+y)%4===0)glow(f,u,y+.25,w*.7,head-.51,d+.038,'#d0a575');
      rect(m,f,u,y,.084,head,d+.05,stone);
      rect(m,f,u,y+head*.76,w,.092,d+.05,stone);
      if(!far)ledge(m,f,u,y,w+.19,d+.23,stone);
    }
    // Short paved approach, clipped hedges and school gates kept inside
    // the setback. Drape paving in short panels over the sloping site.
    function approach(f,end,name,en){
      function at(u,d){
        return f.at(u,grade(f,u,d)+.105,d);
      }
      for(let d=1.5;d<end;d+=1.5){
        const next=Math.min(d+1.5,end);
        for(const [a,c,col] of [[-3.6,-3.25,'#a47461'],[-3.25,3.25,'#ccc2ac'],[3.25,3.6,'#a47461']])
          m.quad(at(a,d),at(c,d),at(c,next),at(a,next),col);
      }
      for(const side of [-1,1]){
        for(let i=0;i<5;i++){
          const u=side*(6+i*3.76),base=grade(f,u,end);
          block(m,f,u,base-.77,3.8,1.64,end-1,.49,red);
          block(m,f,u,base+.86,3.8,.14,end-1.1,.69,stone);
          block(m,f,u,base+.72,3.82,.76,end-2.08,1.02,'#3b6342','#547444');
          if(!far){
            for(let k=-3;k<4;k++)rect(m,f,u+k*.51,base+.99,.05,.91,end-.61,ink);
            rect(m,f,u,base+1.77,3.78,.085,end-.56,ink);
          }
          const x=u-side*1.88;
          block(m,f,x,base-.58,.54,2.7,end-1.13,.77,red);
          block(m,f,x,base+2.12,.69,.2,end-1.21,.93,stone);
          if(!i)glow(f,x,base+1.54,.29,.41,end-.34,warm);
        }
        for(let d=4;d<end-3;d+=2.7){
          const u=side*5.27,y=grade(f,u,d);
          block(m,f,u,y-.45,1.38,1.16,d-1.3,2.69,'#395d40','#557548');
        }
      }
      const y=grade(f,7.88,end);
      block(m,f,7.88,y+.16,6.82,1.52,end-.6,.38,red);
      label(s,f,7.88,y+.93,end-.19,6.53,1.24,name,en,'#753729',cream);
    }
    function convent(b,fs){
      const y=b.basePD,t=b.top,low=b.id===225854,main=b.id===273754;
      const gate=main&&front(fs,950,-3458),eave=t-(low?0:3.1),tile='#994735';
      for(const f of fs){
        const w=f.w,h=eave-y;
        // Only the west and central wings sit on the mapped lower block
        // (225854). The east range needs its own cloister down to grade.
        const east=main&&f.at(0,0,0)[0]>965.3;
        const plinth=east?Math.min(y,grade(f,-w/2),grade(f,w/2),grade(f))-1:main?y:y-2;
        rect(m,f,0,plinth,w,eave-plinth,0,red);
        if(east&&w>3){
          rect(m,f,0,y-.32,w,.29,.12,stone);
          const n=Math.max(1,Math.floor(w/2.75));
          for(let i=0;i<n;i++){
            const u=w*((i+.5)/n-.5);
            if(far)rect(m,f,u,y-4.4,w*.53/n,3.5,.09,ink);
            else lancet(f,u,y-4.4,w*.53/n,3.5,.09);
          }
        }
        if(w<1.5)continue;
        rect(m,f,0,eave-.32,w,.3,.12,stone);
        const count=Math.max(1,Math.round(h/4)),pitch=h/count,n=Math.max(1,Math.floor(w/2.84)),step=w/n;
        for(let k=0;k<count;k++){
          const v=y+k*pitch+.54;
          if(far)rect(m,f,0,v,w*.87,pitch*.57,.05,'#554744',glass(n,1,k+2));
          else for(let q=0;q<n;q++){
            const u=(q+.5-n/2)*step;
            if(low||k===count-1)lancet(f,u,v,step*.56,pitch*.71,.085);
            else{
              rect(m,f,u,v,step*.58,pitch*.58,.07,stone);
              rect(m,f,u,v+.12,step*.48,pitch*.48,.085,'#465255',glass(2,1,q+k));
            }
          }
          rect(m,f,0,v-.19,w,.13,.13,'#bc8663');
        }
        if(w>6&&!far)for(let q=0;q<=n;q+=2)block(m,f,(q-n*.5)*(w-.4)/n,y,.32,h-.19,.01,.26,'#843d2e');
        if(!low&&w>5){
          const a=w*.5,r=Math.min(4,a*.7),v=eave-.02;
          const p=f.at(-a,v,.36),q=f.at(a,v,.36),u=f.at(a-r,t,-3.9),j=f.at(-a+r,t,-3.9);
          m.quad(p,q,u,j,tile);
          m.tri(p,j,f.at(-a+r,v,-3.9),'#733a2d');
          m.tri(q,u,f.at(a-r,v,-3.9),'#733a2d');
          m.quad(j,u,f.at(a-r,v,-3.9),f.at(-a+r,v,-3.9),'#7a4233');
        }
      }
      roof(m,b,eave,low?'#a48161':'#884032');
      if(!main)return;
      const f=gate;
      approach(f,14.3,'瑪利諾修院學校','MARYKNOLL CONVENT SCHOOL');
      block(m,f,0,y-4.9,7.6,t-y+5.8,.1,1.45,'#83402f',red);
      for(const a of [-1,1])block(m,f,a*3.55,y-4.9,.52,t-y+6.5,1.51,.4,stone);
      for(let k=-1;k<=1;k++)lancet(f,k*1.91,y+3.28,1.56,8.1,1.59);
      lancet(f,0,y-4.8,3.46,5.51,1.6);
      block(m,f,0,y+1.14,9.5,1.57,1.56,.26,'#583b31');
      label(s,f,0,y+1.93,1.85,9.4,1.52,'瑪利諾修院學校','MARYKNOLL CONVENT SCHOOL','#583b31',cream);
      glow(f,0,y+1.1,8,.12,1.81,warm);
      // The small roof lantern is fully seated inside the central bay.
      const ring=(i,v,r)=>f.at(2.85+r*Math.sin(i*Math.PI/4),v,-1.55+r*Math.cos(i*Math.PI/4));
      for(let i=0;i<8;i++){
        const side=(a,c,r,col)=>m.quad(ring(i,a,r),ring(i+1,a,r),ring(i+1,c,r),ring(i,c,r),col);
        side(eave,t+4.5,2.64,red);
        side(t+1,t+3.65,2.68,'#493e38');
        for(const a of [t+.58,t+4.28])side(a,a+.27,2.83,stone);
        m.quad(ring(i,t,2.74),ring(i,t+4.4,2.74),ring(i+.15,t+4.4,2.74),ring(i+.15,t,2.74),stone);
        m.tri(ring(i,t+4.51,3.03),ring(i+1,t+4.51,3.03),ring(0,t+10.6,0),'#6b4136');
      }
    }
    function civic(b,fs,type){
      const t=b.top,title=titles.get(b.id),gate=title&&front(fs,title[2],title[3]);
      const old=type==='oldSchool',school=type==='salle',uni=type==='shaw';
      const accent=school?'#9e4137':uni?'#8d5343':old?'#755841':type==='post'?'#007566':type==='clinic'?'#267779':'#26516a';
      const wall=old?'#e5cfa6':uni?'#c69377':school?'#e9e5d7':'#d4d4c8';
      for(const f of fs){
        const y=f===gate&&b.base<1?Math.min(t-4.5,grade(f)):b.basePD,h=t-y;
        const w=f.w,entry=f===gate&&w>3&&h>3.4;
        if(y>b.basePD)rect(m,f,0,b.basePD-.1,w,y-b.basePD,.012,wall);
        rect(m,f,0,y-2,w,h+2,0,wall);
        if(w<1.1)continue;
        const start=y+(entry?3.43:0);
        bands(m,f,start,t,b.id,[wall,uni?'#41616d':'#455b60',old?'#aa6b51':'#faf2df'],w>7&&w<65,far,4);
        if(w>7){
          const n=Math.max(2,Math.round(w/(school?3.1:5.3)));
          for(let i=1;i<n;i++){
            const u=(i/n-.5)*w;
            if(!far)block(m,f,u,start,.29,t-start,.03,.39,wall,stone);
            if(old&&!far)for(let k=start+3.48;k<t-.7;k+=4)block(m,f,u,k,w/n,.19,.08,.79,stone);
          }
          block(m,f,0,t-.6,w,.51,.09,.46,accent,wall);
        }
        if(!entry)continue;
        if(b.id===336563)approach(f,20,'喇沙書院','LA SALLE COLLEGE');
        const span=Math.min(w-.2,school?16:11.6);
        rect(m,f,0,y-.19,span,3.6,.14,'#354c4e',glass(6,1,3));
        for(let j=-2;j<=2;j++)rect(m,f,j*span*.235,y,.14,3.5,.18,stone);
        if(h>11){
          const u=w*.31;
          block(m,f,u,y+3.48,Math.min(w*.16,6),h-3.48,.39,.54,accent);
          for(const j of [-1,0,1])rect(m,f,u+j*w*.033,y+5,.25,h-6,.95,cream);
        }
        block(m,f,0,y+2.82,span,.21,.17,1.61,wall,stone);
        block(m,f,0,y+3.04,span,1.39,.2,1.31,accent);
        label(s,f,0,y+3.73,1.53,Math.min(10,span-.15),1.35,title[0],title[1],accent);
        glow(f,0,y+2.88,span,.09,1.8,warm);
        for(let i of [-1,1])block(m,f,i*(span*.5-.26),y-.6,.4,3.44,1.06,.36,wall);
      }
      roof(m,b,t,'#acaca2');
    }
    const homes={
      ridge:['#ded5c6','#486570','#efe4cb'],beacon:['#c8b7a0','#415763','#f1e8d4'],
      town:['#79726a','#456877','#caad7e'],estate:['#e1e0ce','#667974','#f1edd8']
    };
    function residence(b,fs,type){
      const y=b.basePD,t=b.top,h=t-y,id=b.id,estate=type==='estate',palette=homes[type];
      const wide=front(fs);
      for(const f of fs){
        const w=f.w,balcony=w>5.5&&!estate;
        if(b.base<1)rect(m,f,0,y-2,w,2.02,0,palette[0]);
        bands(m,f,y,t,id,palette,w>6&&w<22&&!estate,far);
        if(w<=3)continue;
        if(estate){
          rect(m,f,w*.21,y,w*.19,h,.13,id%2?'#b68b71':'#7ba599');
          rect(m,f,w*.21,y+.36,w*.105,h-.9,.16,'#4e676a',glass(1,h/3.05,6));
        }else if(balcony){
          const a=Math.min(4.8,w*.41),u=-w*.22;
          if(!far){
            const n=Math.max(1,Math.round(h/3.27));
            for(let k=0;k<n;k++){
              const v=y+k*h/n;
              ledge(m,f,u,v+.19,a,.71,palette[2]);
              rect(m,f,u,v+.19,a,.8,.71,'#659399');
              rect(m,f,u,v+.97,a,.09,.72,palette[2]);
              rect(m,f,u,v,a,.2,.71,palette[2]);
            }
          }
          for(const side of [-1,1])block(m,f,u+side*a*.49,y,.19,h,0,.73,palette[2]);
        }
        if(w>5)rect(m,f,0,t-.7,w,.63,.17,palette[2]);
        if(!far&&f===wide&&b.base<1){
          block(m,f,0,y-.46,4.9,3.6,.13,.25,ink);
          rect(m,f,0,y,3.9,2.73,.41,'#506868',glass(3,1,id));
          block(m,f,0,y+2.97,5,.24,.21,1.17,palette[2]);
          glow(f,0,y+3,4.83,.074,1.4,warm);
        }
      }
      roof(m,b,t,'#a7a89e');
    }
    function draw(b){
      if(!replaces(b))return false;
      m??=shell('九龍城與九龍塘 · 街坊及校舍',group,'rooms');
      if(!far)l??=shell('九龍城與九龍塘 · 窗燈及簷燈',group);
      const fs=faces(b.p),type=types.get(b.id);
      if(type==='station')rail(b,fs);
      else if(type==='plaza'||type==='market')retail(b,fs,type);
      else if(type==='convent')convent(b,fs);
      else if(type==='food'||type==='thai')street(b,fs,type);
      else if(homes[type])residence(b,fs,type);
      else civic(b,fs,type);
      for(const ring of b.holes||[])for(const f of faces(ring))rect(m,f,0,b.basePD,f.w,b.top-b.basePD,0,'#aa9981');
      return true;
    }
    return {draw,finish(){m?.finish();l?.finish('night');}};
  }
  return {batch,replaces,owns,exit};
})();
