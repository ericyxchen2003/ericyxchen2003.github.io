// Tai Wo Ping. Survey IDs keep split blocks, staggered roofs and road-facing entrances tied to their original tiles.
window.HKTaiWoModels=(()=>{
  'use strict';
  const {faces,shell}=HKCoastModels.geometry;
  const {rect,ledge,roof,label}=HKTsimModels.geometry;
  const {block,glass,plane}=HKJordanModels.geometry;
  const groups={
    chak:[5072949,5076836,5076855,5079171],
    centre:[5005937,5074819,5251428],
    care:[2083644,2231899],
    garden:[2112016,2181274,2261845],
    utility:[2111268,2111953,2249521,2249524,2286356,2286357,5073153],
    park:[2136873],
    look:[2174704],
    dynasty:[5060642,5060896,5060897,5060898,5070568,5070569,5070968,5070969,5070970,5071053,5071054,5072017,5072018,5072019,5076306,5076308,5076410,5076411,5082395,5082727,5083106,5121445],
    terrace:[5228317,5233916,5233917,5233918,5236572,5236745,5236934,5236936],
    club:[5026150,5075099,5077707],
    lift:[5249322],
    deck:[2077090,2077102,2077475,2077833,2209849,2236576,5032473,5236744,5288986],
    heights:[2025849,2076307,2076917,2076918,2077459,2077461,2077582,2077781,2077782,2135995,2136000,2137735,2174947,2174958],
    peak:[5288969,5288981,5288982,5288983,5288984,5288985],
    villa:[5288896,5288897,5288936,5288937,5288938,5288939,5288940,5288944,5288945,5288946,5288947,5288948,5288949,5288950,5288951,5288952,5288959,5288960,5288961,5288962,5288963,5288964,5288965,5288966,5288967,5288968],
    verra:[2286431,2286433,2286434,2314367,2314368],
    mansion:[2286355,2286359,2286360],
    rouge:[2100766,2234699],
    row:[2002179,2016077,2072985,2103270,2118198,2137655,2196370,2205613,2214407,2249598,2258464,2262407,2266293,2266378,2266490,2266963,2267271,2267577,2273418]
  };
  const trees=[[-469.9,-5021.8],[-470.3,-5014.1],[-470.1,-5006.3],[-469.0,-4998.7],[-469.0,-4991.0],[-469.0,-4982.3],[-469.5,-4974.6],[-469.4,-4967.0],[-469.0,-4959.1],[-468.8,-4951.8],[-468.2,-4943.1],[-468.9,-4935.5],[-468.5,-4927.6],[-468.2,-4920.2],[-448.5,-4930.4],[-440.3,-4930.2],[-433.0,-4929.8],[-425.0,-4929.7],[-417.6,-4930.2],[-409.5,-4929.2],[-402.0,-4929.9],[-394.0,-4929.7],[-386.2,-4929.9],[-378.1,-4929.9],[-371.1,-4929.1],[-362.9,-4929.4],[-355.8,-4929.1],[-348.1,-4928.7],[-339.8,-4929.6],[-331.9,-4928.6],[-324.1,-4929.2],[-316.4,-4928.6],[-320.9,-4943.8],[-321.2,-4951.8],[-321.2,-4959.2],[-321.2,-4967.8],[-320.1,-4975.1],[-320.3,-4983.1],[-320.1,-4990.5],[-320.7,-4999.0],[-320.4,-5006.0],[-320.6,-5013.7],[-467.1,-5045.6],[-458.6,-5044.3],[-449.2,-5042.4],[-439.3,-5041.3],[-430.6,-5039.4],[-421.6,-5037.7],[-412.1,-5037.0],[-402.4,-5035.8],[-393.7,-5033.4],[-384.4,-5032.6],[-375.4,-5031.1],[-365.8,-5030.0],[-356.5,-5028.0],[-347.3,-5027.0],[-638.1,-4848.4],[-628.9,-4844.8],[-619.3,-4842.4],[-600.4,-4835.2],[-591.7,-4831.9],[-554.2,-4819.3],[-543.9,-4816.8],[-535.2,-4813.2],[-525.3,-4810.5],[-623.7,-4887.0],[-623.8,-4898.3],[-624.6,-4909.2],[-624.7,-4921.8],[-624.9,-4933.2],[-626.1,-4944.2],[-626.3,-4955.6],[-626.4,-4967.1],[-626.9,-4978.8],[-627.6,-4990.0],[-548.0,-4948.6],[-555.2,-4949.1],[-562.6,-4948.9],[-570.8,-4948.6],[-578.3,-4948.6],[-585.6,-4948.6],[-593.4,-4947.7],[-526.4,-4996.8],[-526.4,-4987.2],[-525.3,-4978.0],[-524.7,-4968.9],[-523.7,-4959.8],[-523.5,-4950.3],[-522.8,-4941.5],[-521.3,-4922.7],[-519.7,-4913.6],[-519.8,-4904.3],[-518.7,-4895.0],[-517.8,-4885.8],[-516.8,-4876.1],[-516.9,-4867.0],[-516.2,-4858.4],[-515.5,-4849.2],[-513.8,-4840.0],[-807.1,-5404.1],[-800.4,-5409.3],[-794.3,-5414.6],[-787.6,-5420.7],[-781.0,-5426.1],[-774.5,-5431.6],[-767.0,-5436.5],[-760.9,-5442.0],[-754.3,-5448.0],[-747.2,-5453.7],[-740.6,-5458.8],[-775.8,-5305.1],[-652.4,-5229.3],[-646.0,-5221.9],[-638.5,-5214.0],[-624.8,-5198.5],[-617.5,-5191.6],[-611.0,-5184.4],[-604.4,-5176.4],[-597.1,-5168.7],[-590.7,-5161.3],[-583.1,-5153.6],[-675.8,-5377.5],[-594.6,-5347.5],[-585.3,-5344.1],[-545.0,-5134.0],[-535.1,-5129.9],[-508.4,-5120.6],[-490.8,-5115.2],[-481.5,-5111.4],[-472.5,-5107.9],[-463.6,-5105.3],[-331.8,-5079.3],[-323.0,-5076.6],[-314.5,-5072.7],[-305.2,-5070.0],[-296.5,-5067.5],[-287.7,-5064.6],[-305.5,-5189.9],[-286.3,-5182.8],[-277.5,-5179.1],[-267.7,-5175.7],[-230.4,-5160.5],[-220.7,-5157.5],[-211.7,-5153.3],[-201.7,-5150.3],[-238.2,-5102.9],[-110.2,-5125.2],[-91.6,-5130.8],[-82.6,-5132.8],[-72.7,-5136.3],[-63.8,-5138.4],[-54.4,-5141.2],[-44.4,-5143.8],[-60.0,-5202.1],[-51.5,-5202.6],[-42.0,-5204.4],[-33.0,-5205.9],[-23.8,-5207.5],[78.5,-5291.2],[87.0,-5291.7],[159.0,-5297.2],[168.8,-5298.7],[177.6,-5298.7],[186.6,-5300.0],[86.5,-5175.0],[88.8,-5167.6],[90.3,-5161.3],[91.8,-5155.1],[93.0,-5147.6],[94.9,-5141.6],[174.9,-5183.6],[182.7,-5178.7],[188.8,-5172.4],[196.3,-5166.2],[203.0,-5160.4],[335.3,-4943.3],[-815.0,-4964.8],[-805.4,-4959.2],[-796.3,-4954.4],[-788.0,-4950.0],[-778.1,-4945.3],[-769.3,-4939.6],[-760.3,-4935.3]];
  const cores={
    5072949:[-544.8,-4964.9,5.0],
    5076836:[-580.6,-4904.0,5.5],
    5076855:[-638.9,-4900.3,5.2],
    5079171:[-560.1,-4832.3,5.1],
    5060642:[-741.2,-5303.5,4.1],
    5060896:[-654.7,-5380.8,4.0],
    5060897:[-696.9,-5375.8,4.1],
    5060898:[-628.8,-5368.3,4.0],
    5070568:[-658.3,-5293.7,3.6],
    5070569:[-644.6,-5273.8,3.4],
    5070968:[-718.5,-5356.3,4.1],
    5070969:[-733.7,-5331.7,4.1],
    5070970:[-740.1,-5274.6,4.0],
    5071053:[-578.6,-5376.2,4.0],
    5071054:[-607.2,-5348.8,4.1],
    5072017:[-733.9,-5247.3,4.1],
    5072018:[-631.3,-5241.3,3.4],
    5072019:[-727.6,-5229.1,4.1],
    5076306:[-568.8,-5181.7,3.7],
    5076308:[-709.9,-5195.7,4.2],
    5076410:[-577.7,-5204.0,3.6],
    5076411:[-627.0,-5217.6,3.6],
    5082395:[-648.0,-5415.7,4.0],
    5082727:[-601.3,-5390.1,4.0],
    5083106:[-673.3,-5424.9,3.9],
    5121445:[-624.3,-5403.9,4.0],
    2025849:[-406.9,-5198.4,5.0],
    2076307:[-361.6,-5182.0,4.3],
    2076917:[-301.5,-5093.0,3.7],
    2076918:[-326.4,-5103.1,4.6],
    2077459:[-334.2,-5169.1,5.0],
    2077461:[-379.0,-5188.9,4.2],
    2077582:[-430.3,-5139.1,2.8],
    2077781:[-494.9,-5139.7,2.9],
    2077782:[-462.4,-5148.9,2.9],
    2135995:[-262.9,-5070.9,4.4],
    2136000:[-285.1,-5085.0,3.7],
    2137735:[-235.0,-5124.8,3.0],
    2174947:[-288.4,-5151.2,3.0],
    2174958:[-251.4,-5156.1,2.8],
    2286431:[-133.1,-5115.0,6.0],
    2286433:[-146.2,-5152.3,6],
    2286434:[-57.0,-5239.3,6],
    2314367:[-133.6,-5196.4,6],
    2314368:[-97.4,-5222.8,6],
    2100766:[175.9,-5354.1,4.2],
    2234699:[149.4,-5345.8,4.1],
    5288969:[-755.8,-5472.0,5.6],
    5288981:[-766.0,-5489.2,5.0],
    5288982:[-773.8,-5515.1,4.1],
    5288983:[-802.6,-5530.1,5.7],
    5288984:[-769.4,-5567.2,4.8],
    5288985:[-774.8,-5547.3,5.4],
    2286355:[-83.0,-5158.8,4.5],
    2286359:[-26.7,-5186.6,4.6],
    2286360:[-63.6,-5173.5,3.6],
    2112016:[339.1,-4954.0,2.9],
    2083644:[-367.7,-4847.7,4.8],
    2231899:[-359.1,-4841.0,6],
    5026150:[-672.7,-5351.4,4.5],
  };
  function atGrade(f,height,u=0){
    const [x,,z]=f.at(u,0,.25);
    return height(x,z);
  }
  function footings(m,b,fs,height,y,far){
    if(b.base>2)return;
    for(const f of fs){
      const n=Math.max(1,Math.ceil(f.w/4));
      let bottom=y;
      for(let i=0;i<=n;i++)bottom=Math.min(bottom,atGrade(f,height,(i/n-.5)*f.w)-.53);
      if(bottom>=y-.19)continue;
      rect(m,f,0,bottom,f.w,y-bottom-.15,.012,'#a39e8e');
      if(!far&&bottom<y-1.12&&f.w>3){
        rect(m,f,0,y-.45,f.w,.22,.056,'#727b75');
        for(let i=1;i<n;i++)rect(m,f,(i/n-.5)*f.w,bottom,.19,y-bottom-.23,.048,'#c2beac');
      }
    }
  }
  const kinds=new Map(Object.entries(groups).flatMap(([k,list])=>list.map(id=>[id,k])));
  const owns=id=>kinds.has(id),replaces=b=>!b.foundation&&owns(b.id);
  const cream='#f6edd8',pearl='#eeeae1',slate='#35484c',warm='#ffdc91',bronze='#926c45',
    jade='#296553',sand='#cbbba0',hedge='#567044',dark='#27383a';
  // x, z, outward normal, width, signage. Positions stay behind the kerb.
  const gates={
    5288969:[-736,-5443,.89,.456,13.6,'BEACON PEAK','9   YIN PING ROAD',dark],
    5236745:[-760,-5275,-.984,.178,9.4,'帝 景 峰','DYNASTY HEIGHTS','#704738'],
    2135995:[-266,-5054,-.4,.916,11.2,'畢架山花園','BEACON HEIGHTS','#315c4a'],
    2286359:[-33,-5142,.759,.651,12,'緹 外','MONT VERRA','#716659'],
    2234699:[148,-5292,.277,.961,14,'緹 山','MONT ROUGE','#623d33'],
    2136873:[-415,-4878,-.03,1,10.5,'石硤尾配水庫遊樂場','SERVICE RESERVOIR PLAYGROUND',jade],
    5073153:[-681,-4956,.998,.06,7,'大窩坪海水配水庫','TAI WO PING',slate],
    2174704:[154,-5214,.235,-.972,8.4,'龍翔道觀景台','LUNG CHEUNG ROAD LOOKOUT',jade]
  };
  function clear(x,z){
    if(x> -561&&x< -544&&z> -4958&&z< -4941||x> -409&&x< -401&&z> -4919&&z< -4871)return true;
    if((x> -465&&x< -327&&z> -5043&&z< -4935)||(x> -456&&x< -414&&z> -4920&&z< -4893)||
       (x> -710&&x< -665&&z> -5310&&z< -5205)||(x>108&&x<161&&z> -5216&&z< -5167))return true;
    if(Math.abs(.92*(x+754)-.39*(z+4972))<43&&Math.abs(.39*(x+754)+.92*(z+4972))<19)return true;
    return Object.values(gates).some(([u,v,,,w])=>(x-u)**2+(z-v)**2<(w*.5+2)**2);
  }
  // A closed volume is needed for free-standing walls and rooftop structures.
  function box(m,f,u,y,w,h,d,t,c,edge=c){
    block(m,f,u,y,w,h,d,t,c,edge);
    rect(m,f,u,y,w,h,d,edge);
  }
  function gate(m,l,s,height,data,far){
    const [x,z,nx,nz,w,name,en,col]=data,f=plane(x,z,nx,nz,w);
    const y=atGrade(f,height),base=Math.min(y,atGrade(f,height,w/2),atGrade(f,height,-w/2))-.25;
    box(m,f,0,base,w,y-base+2.13,-.67,.64,col,sand);
    if(far)return;
    block(m,f,0,y+2.13,w+.24,.19,-.82,.94,cream);
    for(const side of [-1,1]){
      const u=side*(w*.5-.47);
      block(m,f,u,y-.22,.62,2.37,-.04,.28,sand);
      rect(l,f,u,y+.45,.065,1.48,.249,warm);
      box(m,f,u,y+2.33,.65,.48,-.58,.54,hedge);
    }
    label(s,f,0,y+1.17,.02,w*.68,1.36,name,en,col,cream);
    block(m,f,0,y-.24,w*.86,.68,-.05,.76,'#897d68',sand);
    block(m,f,0,y+.45,w*.85,.25,.06,.48,hedge);
    rect(l,f,0,y+2.04,w*.85,.04,.052,warm);
  }
  function door(m,l,s,f,u,y,w,h,cn,en,col){
    const top=y+h,bar=Math.min(1.08,h*.29);
    block(m,f,u,y-.52,w,h+.5,.045,.12,dark,slate);
    const n=Math.ceil(w/1.52);
    for(let i=0;i<n;i++){
      const x=u+w*((i+.5)/n-.5);
      rect(m,f,x,y+.12,w/n-.08,h-bar-.2,.19,i%2?'#50696b':'#587375',glass(1,1,i));
      rect(m,f,x,y+1.12,w/n-.09,.08,.215,cream);
    }
    for(const side of [-1,1]){
      block(m,f,u+side*(w*.5-.14),y-.54,.3,h+.6,.18,.32,sand,cream);
      rect(m,f,u+side*.11,y+.72,.042,.72,.22,sand);
    }
    block(m,f,u,top-bar,w,bar,.18,.4,col,cream);
    label(s,f,u,top-bar*.5,.599,w*.91,bar*.94,cn,en,col,cream);
    block(m,f,u,top,w+.35,.18,.03,1.08,cream,sand);
    rect(l,f,u,top-.03,w,.032,.606,warm);
    ledge(l,f,u,top-.02,w*.9,1.05,warm,.91);
  }
  const shops=[['澤安茶餐廳','CHA CHAN TENG','#9f432f'],['鮮果蔬菜','GREENGROCER',jade],
    ['華記辦館','PROVISIONS','#955527'],['街坊藥房','DISPENSARY','#216478']];
  // Public housing wings. The stair spine and gallery face have different window rhythms.
  function estate(m,l,s,height,b,f,j,far){
    const w=f.w,t=b.top,y=b.basePD,id=b.id;
    const sign=({5072949:27,5076855:11,5076836:12,5079171:1})[id]===j;
    const paint=({5072949:'#d98d68',5076855:'#7ca9a0',5076836:'#8da9bd',5079171:'#d9aa66'})[id];
    const gallery=w>28&&(sign||j%3===2),unit=w/Math.max(1,Math.round(w/3.25));
    const n=Math.round(w/unit),rows=Math.round((t-y-4)/2.86),dy=(t-y-4)/rows;
    rect(m,f,0,y-.19,w,b.h+.22,0,w<4?paint:'#e7dec7');
    if(w<2.5)return;
    const base=y+4;
    rect(m,f,0,base,w*.92,t-base-.4,.024,gallery?'#4e625f':'#42565b',glass(n,rows,id+j));
    rect(m,f,0,t-.54,w,.55,.05,paint);
    if(far){
      for(let i=1;i<rows;i+=2)rect(m,f,0,base+dy*i,w,.46,.06,sand);
      return;
    }
    for(let k=0;k<rows;k++){
      const v=base+dy*k;
      rect(m,f,0,v,w,gallery?1.12:.8,.062,k%3===0?paint:'#ded5bc');
      rect(m,f,0,v+dy-.38,w,.38,.064,cream);
      if(gallery)ledge(m,f,0,v+1.1,w,.28,pearl);
      for(let a=0;a<n;a++){
        if((a*3+j+k*7)%5>1||unit<2.7)continue;
        const cx=unit*(a+.77)-w/2;
        block(m,f,cx,v+.38,.74,.48,.09,.35,'#b5b8b0','#888e89');
        rect(m,f,cx,v+.48,.55,.24,.45,'#79817e');
      }
    }
    for(let a=0;a<=n;a++){
      const u=unit*(a-n*.5);
      rect(m,f,u,base,a===0||a===n?.1:.32,t-base,.092,cream);
      if(a<n)rect(m,f,u+unit*.51,base,.055,t-base-.45,.068,sand);
    }
    if(w>=12){
      const x=w*.27;
      block(m,f,x,y+3.8,1.38,t-y-3.25,.12,.42,paint,'#b7a78d');
      for(let k=1;k<rows;k++)rect(m,f,x,base+k*dy+.84,.85,1.02,.56,slate);
    }
    rect(m,f,0,y-.18,w,4.2,.1,'#918a78');
    if(!sign){
      const bays=Math.max(1,Math.round(w/4));
      for(let i=0;i<bays;i++){
        const u=w*((i+.5)/bays-.5),v=atGrade(f,height,u);
        const low=Math.min(y+.64,v+.4);
        rect(m,f,u,low,w/bays-.42,y+3.57-low,.15,'#40575a',glass(1,1,i+id));
        block(m,f,u,y+3.6,w/bays-.11,.21,.07,.63,cream,sand);
        rect(m,f,u,low,.084,y+3.58-low,.17,cream);
      }
      return;
    }
    const g=Math.max(y-.34,atGrade(f,height)+.12);
    const count=w>30?5:3;
    for(let i=0;i<count;i++){
      const u=(i-(count-1)*.5)*w/count,main=i===(count-1)*.5;
      const [cn,en,col]=main?[b.n,b.en,'#34536a']:shops[(i+j)%shops.length];
      door(m,l,s,f,u,Math.max(y-.36,atGrade(f,height,u)),w/count-.29,3.48,cn,en,col);
    }
    block(m,f,0,g+3.87,Math.min(w*.84,11),1.84,.35,.37,jade,cream);
    label(s,f,0,g+4.8,.747,Math.min(w*.81,10.7),1.7,'澤安邨 · '+b.n,'CHAK ON ESTATE   /   '+b.en,jade);
  }

  // [facing stone, bay trim, glazing, metal, floor height]
  const schemes={
    dynasty:['#e7cfad','#bf946b','#385d65','#6a5a4c',3.04],
    terrace:['#ddb78e','#b68162','#376369','#5d5349',3.05],
    heights:['#ede3cc','#bda486','#45666c','#815945',2.9],
    peak:['#d1bc9a','#655648','#315164','#aa875d',3.55],
    villa:['#dac9ae','#aa926d','#416474','#655846',3.65],
    verra:['#f5e9d4','#d3c0a1','#40545d','#977753',3.5],
    mansion:['#eee2ca','#c3a67e','#364d54','#88704d',4.7],
    rouge:['#d7b398','#906352','#354952','#8b543d',3.53],
    row:['#e1c5ac','#bc8770','#435964','#854c3a',4.1],
    garden:['#efe7d2','#90a98c','#345256','#417369',3.3]
  };
  function facade(m,l,s,height,b,f,j,k,far){
    const [clad,trim,pane,metal,pitch]=schemes[k],y=b.basePD,t=b.top,h=t-y,w=f.w;
    const broad=k==='verra'||k==='rouge'||k==='mansion',villa=k==='row'||k==='villa';
    const deep=broad||villa||k==='peak',old=k==='heights'||k==='garden',edge=w<2.25;
    const rooms=Math.max(1,Math.round(w/(deep?2.28:2.7))),floors=Math.max(1,Math.round(h/pitch));
    const dy=(h-.55)/floors,seed=b.id+j;
    rect(m,f,0,y-.18,w,h+.22,0,edge?trim:clad);
    if(edge)return;
    if(h<3.3){
      rect(m,f,0,t-.28,w,.26,.04,trim);
      if(!far)rect(m,f,0,y+.24,w-.57,h-.68,.065,slate);
      return;
    }
    const col=w>(deep?3.7:5.3),frame=Math.min(.42,w*.066);
    rect(m,f,0,y+.26,w-frame*2,h-.92,.035,pane,glass(rooms,floors,seed));
    if(far){
      rect(m,f,0,t-.86,w,.89,.042,trim);
      if(w>4.4)for(let i=1;i<floors;i+=deep?2:3)rect(m,f,0,y+dy*i-.15,w,deep?.4:.78,.055,clad);
      return;
    }
    const balcony=col&&(broad||villa||f.nz>.33||w>9.5);
    const bayWidth=w-2*frame;
    for(let i=0;i<floors;i++){
      const v=y+dy*i;
      rect(m,f,0,v-.06,w,deep?.34:.76,.067,i===0||!old&&i%3===0?trim:clad);
      rect(m,f,0,v+dy-(deep?.17:.41),w,deep?.17:.41,.064,clad);
      if(!col)continue;
      if(balcony){
        const out=deep?.98:.52;
        ledge(m,f,0,v+.25,bayWidth,out,clad);
        rect(m,f,0,v+.03,bayWidth,.23,out,clad);
        rect(m,f,0,v+.29,bayWidth,deep?.49:.36,out-.055,deep?'#608189':'#709193');
        rect(m,f,0,v+1.09,bayWidth,.066,out,metal);
        if(!old&&(seed+i)%9===1)block(m,f,bayWidth*.28,v+.77,bayWidth*.32,.36,out-.31,.34,hedge);
      }else{
        ledge(m,f,0,v+.73,bayWidth,.31,cream);
        if(old&&(i+j)%5===0)block(m,f,0,v+.21,.8,.48,.1,.35,'#aaa99d','#85857e');
      }
    }
    if(col){
      const end=balcony?(deep?1.03:.56):.32;
      for(let i=0;i<=rooms;i++){
        const u=bayWidth*(i/rooms-.5);
        if(i===0||i===rooms){
          block(m,f,u,y,frame*.93,h,.023,end-.024,clad,trim);
          if(deep)rect(m,f,u,y+.11,.087,h-.3,end+.021,metal);
        }else{
          rect(m,f,u,y,.093,h-.55,.085,metal);
          if(i%3===0&&rooms>3)block(m,f,u,y,.3,h-.39,.095,end-.09,trim,clad);
        }
      }
      if(deep||w>=7){
        block(m,f,0,t-.48,w+.14,.52,0,end+.24,clad,trim);
        if(deep)rect(l,f,0,t-.49,w*.93,.041,end+.26,warm);
      }
    }
    if(b.id===2112016&&j===7)door(m,l,s,f,0,atGrade(f,height),6.35,3.15,'豐 力 樓','GREEN GARDEN',jade);
    if(b.id===2135995&&j===9)door(m,l,s,f,0,atGrade(f,height),6.63,3.24,'第一座','BEACON HEIGHTS  1',slate);
  }

  const publicFaces={
    5251428:[4,'香港城市大學澤安中心','CITYU  CHAK ON CENTRE','#8e2850'],
    5026150:[3,'帝景峰會所','DYNASTY HEIGHTS CLUB','#755539']
  };
  function baseWall(m,l,s,height,b,f,j,k,far){
    const y=b.basePD,t=b.top,h=t-y,w=f.w,deck=k==='deck',plant=k==='utility'||k==='look'||k==='park';
    const c=k==='care'?'#dfccc2':k==='centre'?'#c8d4d0':deck?'#b2aa96':sand;
    rect(m,f,0,y-.17,w,h+.21,0,c);
    if(w<1.1)return;
    rect(m,f,0,t-.44,w,.43,.026,deck?hedge:cream);
    if(far||w<2.3)return;
    if(plant){
      for(let i=0;i<4;i++)rect(m,f,0,t-1.83+i*.2,w*.79,.117,.036,slate);
      ledge(m,f,0,t,w,.47,cream);
      return;
    }
    const rows=Math.max(1,Math.floor(h/3.22)),n=Math.ceil(w/2.85);
    for(let i=0;i<rows;i++){
      const a=y+i*(h-.4)/rows;
      rect(m,f,0,a+(deck?1.51:.91),w-.49,(h-.45)/rows-(deck?1.88:1.45),.04,deck?dark:'#385967',deck?null:glass(n,1,i+j));
      ledge(m,f,0,a+.76,w,.37,cream);
    }
    for(let i=1;i<n;i++)rect(m,f,w*(i/n-.5),y,deck?.38:.19,h,.081,cream);
    if(deck){
      block(m,f,0,t-.65,w,.19,0,.45,sand);
      if(w>=6)block(m,f,0,t-.44,w-.5,.46,0,.31,hedge);
    }
    // The thin front section of the home sits forward of its lower podium.
    if(b.id===2083644&&j===0&&w>25&&f.nz<-.95){
      const g=atGrade(f,height);
      for(let i=-2;i<=2;i++){
        const u=i*5.3;
        rect(m,f,u,g-.41,5.16,y-g+.41,.14,'#b5ad99');
        rect(m,f,u,g+4.34,4.95,2.41,.18,'#4e6d75',glass(3,1,i+2));
        block(m,f,u,g+4.12,5.25,.19,.2,.52,cream);
        if(Math.abs(i)===2){
          rect(m,f,u,g+.52,4.33,2.46,.19,slate,glass(3,1,3));
          block(m,f,u,g-.35,4.88,.84,.16,.77,sand);
          block(m,f,u,g+.5,4.76,.4,.18,.64,hedge);
        }
      }
      door(m,l,s,f,0,g,14.8,3.89,'區樹洪伉儷康復護養院','AU SHUE HUNG HOME','#336776');
    }
    const entry=publicFaces[b.id];
    if(entry&&entry[0]===j)
      door(m,l,s,f,0,atGrade(f,height),Math.min(w-.64,10.2),3.72,...entry.slice(1));
  }
  function building(m,l,s,height,b,fs,k,far){
    for(let j=0;j<fs.length;j++){
      const f=fs[j];
      if(!far&&(k==='row'||k==='verra'||k==='mansion'||k==='utility'||k==='villa'||k==='rouge'))hillside(m,l,height,b,f);
      if(k==='chak')estate(m,l,s,height,b,f,j,far);
      else if(schemes[k])facade(m,l,s,height,b,f,j,k,far);
      else baseWall(m,l,s,height,b,f,j,k,far);
    }
    roof(m,b,b.top,k==='deck'?'#798864':k==='peak'||k==='verra'?'#baafa1':'#b6ac98');
    const core=cores[b.id];
    if(core&&b.h>8&&b.id!==2083644){
      const [x,z,r]=core,f=plane(x,z,0,1,r*2),h=k==='peak'?4.6:k==='heights'?2.9:2.32;
      box(m,f,0,b.top,2*r,h,-r,2*r,k==='peak'?slate:sand);
      if(far)return;
      box(m,f,0,b.top+h,r*2+.38,.25,-r-.19,r*2+.38,cream);
      for(let i=0;i<4;i++)rect(m,f,0,b.top+.58+i*.21,1.6*r,.125,r+.04,dark);
      if(k==='peak')box(m,f,0,b.top+h+.26,r*1.56,1.16,-r*.78,r*1.56,bronze);
    }
  }

  function stripe(m,f,y,u,v,w,h,c=pearl){
    ledge(m,f,u,y,w,v+h/2,c,v-h/2);
  }
  function ring(m,f,y,u,v,r,thick,c){
    const p=(i,t)=>f.at(u+Math.cos(i*Math.PI/15)*t,y,v+Math.sin(i*Math.PI/15)*t);
    for(let i=0;i<30;i++)m.quad(p(i,r),p(i+1,r),p(i+1,r-thick),p(i,r-thick),c);
  }
  function court(m,l,height,x,z,w,d,angle,style,far){
    const f=plane(x,z,Math.sin(angle),Math.cos(angle),w);
    // Level surface above a sloping site. Retain all four edges down to local grade.
    let top=-Infinity,low=Infinity;
    for(let i=-w/2;i<=w/2+1;i+=2)for(let j=-d/2;j<=d/2+1;j+=2){
      const [a,,b]=f.at(i,0,j),g=height(a,b);
      top=Math.max(top,g);low=Math.min(low,g);
    }
    const y=top+.2,football=style==='soccer',pool=style==='pool',tennis=style==='tennis',basket=style==='basket';
    const slab=pool?'#91afa6':tennis?'#587d6b':basket?'#a57553':'#b86d51';
    box(m,f,0,low-.22,w,y-low+.22,-d*.5,d,'#978f7a');
    stripe(m,f,y+.01,0,0,w,d,slab);
    const a=w/2-(football?3.1:1.42),b=d/2-(football?3.9:1.38);
    stripe(m,f,y+.03,0,0,a*2+1,b*2+1,football?'#498876':pool?'#368e9e':'#4a747e');
    if(pool){
      if(!far)for(let v=-b+1;v<b;v+=1.7)stripe(m,f,y+.06,Math.sin(v)*2,v,a*1.36,.1,'#81c7bd');
      return;
    }
    const line=(u,v,du,dv,c=cream)=>stripe(m,f,y+.059,u,v,du,dv,c);
    line(0,0,a*2,.22);
    if(!tennis)ring(m,f,y+.08,0,0,football?a*.269:1.71,.21,cream);
    for(const side of [-1,1]){
      line(side*a,0,.16,2*b);line(0,side*b,a*2,.16);
      const sw=football?a*.48:2.53,sd=football?b*.32:4;
      line(0,side*(b-sd),2*sw,.17);
      for(const h of [-1,1])line(h*sw,side*(b-sd*.5),.17,sd);
      if(far)continue;
      const u=side*(a+.7);
      if(football){
        for(const h of [-1,1])box(m,f,h*2.68,y,.16,2.26,side*b,.16,cream);
        box(m,f,0,y+2.26,5.52,.15,side*b,.16,cream);
        for(let j=-2;j<=2;j+=.5)box(m,f,j,y,.032,2.03,side*(b+1.26),.03,'#bfcec6');
        // Track border, mesh fencing and four masts per pitch.
        line(side*(a+1.84),0,.12,d-2.44,'#f4c994');
        line(0,side*(b+2.68),w-2.51,.12,'#f4c994');
        for(let j=0;j<=10;j++){
          const v=(d-1)*(j/10-.5);
          box(m,f,side*(w/2-.34),y,.085,3.7,v,.085,slate);
          box(m,f,(w-1)*(j/10-.5),y,.085,4.3,side*(d/2-.38),.085,slate);
        }
        for(const h of [1,2.5,3.65]){
          rect(m,f,0,y+h,w-.6,.061,side*(d/2-.32),slate);
          const edge=side*(w*.5-.31);
          m.quad(f.at(edge,y+h,-d/2),f.at(edge,y+h,d/2),f.at(edge,y+h+.06,d/2),f.at(edge,y+h+.06,-d/2),slate);
        }
        for(const h of [-1,1]){
          const edge=side*(w/2-.76),v=h*b*.62;
          box(m,f,edge,y,.19,11,v,.19,slate);
          box(m,f,edge,y+11,2.6,.87,v,.43,dark);
          for(const a of [-.87,0,.87]){
            rect(l,f,edge+a,y+11.12,.78,.69,v+.465,'#eff6ed');
            rect(l,f,edge+a,y+11.12,.69,.6,v-.02,'#eff6ed');
          }
        }
      }else if(basket){
        ring(m,f,y+.064,0,side*(b-4),1.72,.11,cream);
        box(m,f,0,y,.14,3.57,side*b,.14,slate);
        box(m,f,0,y+2.9,1.82,.94,side*b,.08,cream);
        ring(m,f,y+3.1,0,side*(b-.36),.32,.06,'#ed7f38');
      }else if(tennis){
        line(u*.86,0,.11,b*2);
        box(m,f,u,y,.07,1.13,0,.076,cream);
      }
    }
    if(tennis&&!far)rect(m,f,0,y+.97,a*2+1.4,.09,0,cream);
  }
  function terminus(m,l,s,height){
    const f=plane(-562,-4930,.02,-1,18);
    const y=atGrade(f,height);
    for(let i=0;i<=4;i++){
      const u=(i-2)*4.1,bottom=atGrade(f,height,u)-.34;
      box(m,f,u,bottom,.16,y+3.3-bottom,-.84,.16,slate);
      box(m,f,u,y+3.06,.13,.15,-1.15,2.34,cream);
      if(i===4)continue;
      rect(m,f,u+2.05,y+.62,3.83,1.56,-.82,'#698386');
      rect(m,f,u+2.05,y+1.43,3.83,.095,-.76,cream);
      box(m,f,u+2.05,y+.42,2.85,.13,-.57,.57,'#947057',sand);
      for(const dx of [1.15,2.95])box(m,f,u+dx,bottom,.11,y+.43-bottom,-.46,.15,slate);
      ledge(l,f,u+2.05,y+3.18,2.89,.51,warm,.32);
    }
    box(m,f,0,y+3.22,16.9,.22,-1.38,2.64,'#955041','#d5cdb6');
    for(const u of [-4.15,4.15]){
      const route=u<0?'203S':'2D';
      block(m,f,u,y+2.33,7.97,.9,.86,.19,'#922537');
      label(s,f,u,y+2.78,1.08,6.35,.88,'澤安邨   '+route,'CHAK ON  BUS TERMINUS','#a22b36');
      rect(l,f,u,y+3.16,7.4,.029,1.09,cream);
    }
  }
  // Segment the uphill retaining walls, putting the entrance below the living floors.
  function hillside(m,l,height,b,f){
    const y=b.basePD,a=atGrade(f,height),w=f.w,gap=y-a;
    if(gap<3.9||w<3.1)return;
    const top=y-.25,n=Math.max(1,Math.floor(w/4.4));
    for(let i=0;i<n;i++){
      const u=w*((i+.5)/n-.5),v=atGrade(f,height,u)-.45;
      if(v>=top-.5)continue;
      rect(m,f,u,v,w/n-.09,top-v,.055,i%2?'#b9aa98':'#c7b398');
      block(m,f,u-w/(2*n)+.14,v,.19,top-v,.058,.27,sand,cream);
      for(let z=top-1.23;z>v;z-=1.29)rect(m,f,u,z,w/n-.12,.044,.075,'#988979');
      if(top-v>4.8){
        const h=top-2.45;
        block(m,f,u,h,w/n-.16,.38,.06,.64,'#857668',sand);
        rect(l,f,u,h-.04,w/n-.42,.049,.67,warm);
        block(m,f,u,h+.4,w/n-.21,.51+(i%3)*.22,.18,.48,hedge);
      }
    }
    block(m,f,0,top-.23,w,.45,0,.67,bronze,sand);
  }
  function approach(m,l,height){
    // Follow the local grade up from Cornwall Street with amber step lamps.
    const f=plane(-405,-4875,0,1,4.3);
    let prev=height(-405,-4875)-.22;
    for(let i=0;i<42;i++){
      const z=-4875-i*.94,v=height(-405,z)+.26;
      box(m,f,0,Math.min(v,prev)-1,4.3,Math.max(0,v-prev)+1,-i*.94-.48,.95,'#8f8570',i%6===0?sand:'#c1ae92');
      if(i%2===0)for(const side of [-1,1]){
        const u=side*2.25;
        box(m,f,u,v-1.43,.34,1.96,-i*.94-1.43,1.89,slate,sand);
        if(i%6===0)rect(l,f,u,v+.19,.21,.12,-i*.94+.47,warm);
      }
      prev=v;
    }
  }
  function belvedere(m,l,height,f){
    // Sloped walking access over the exposed north edge of the platform.
    for(let i=0;i<10;i++){
      const u=-21+i*4.2;
      const a=f.at(u,0,-19),b=f.at(u+4.2,0,-19);
      a[1]=height(a[0],a[2])+.08;b[1]=height(b[0],b[2])+.08;
      m.quad(a,b,f.at(u+4.2,124.11,-13.95),f.at(u,124.11,-13.95),'#89877c');
    }
    for(const u of [-18,18]){
      box(m,f,u,124.1,4.9,.68,4.2,1.53,sand);
      box(m,f,u,124.8,4.66,.44,4.3,1.3,hedge);
    }
    for(const u of [-3.2,3.2])for(const d of [7.5,11.6])box(m,f,u,124.1,.24,3.31,d,.22,slate);
    box(m,f,0,127.42,7.68,.19,6.83,5.72,'#6d6652',bronze);
    for(let i=-4;i<=4;i++)box(m,f,i*.86,127.61,.19,.16,6.63,6.12,sand);
    ledge(l,f,0,127.406,6.33,7.2,warm,7.05);
    for(let i=-2;i<=2;i++)box(m,f,i*1.08,124.1,.14,.74,5.03,.14,slate);
  }
  function grounds(m,l,s,height,id,far){
    if(id===5076836&&!far)terminus(m,l,s,height);
    if(id===2136873){
      court(m,l,height,-423,-4990,70,96,.013,'soccer',far);
      court(m,l,height,-356,-4976,48,68,-.009,'soccer',far);
      court(m,l,height,-435,-4906,16,30,1.543,'basket',far);
      if(!far){
        approach(m,l,height);
        const f=plane(-404,-4919,.015,1,1);
        for(let k=0;k<7;k++)box(m,f,0,89.7,20,3.4-k*.39,2+k*1.34,1.34,'#a79684','#cebda7');
        box(m,f,0,93.2,19,.64,.12,1.65,hedge);
      }
    }
    if(id===5026150){
      court(m,l,height,-683,-5229,14,31,.41,'tennis',far);
      court(m,l,height,-691,-5281,16,34,.23,'pool',far);
    }
    if(id===5073153){
      const f=plane(-754,-4972,.39,.921,74);
      box(m,f,0,64,74,18.8,-14,28,'#a49f8a');
      stripe(m,f,82.82,0,0,73.99,27.99,'#748c55');
      if(!far){
        for(const v of [-13,13]){
          for(let i=-35;i<=35;i+=5)box(m,f,i,82.83,.09,1.25,v,.08,slate);
          rect(m,f,0,83.95,70,.091,v,slate);
        }
        for(const u of [-27,-9,9,27])box(m,f,u,82.84,2.6,1.06,-5,2,cream,slate);
      }
    }
    if(id===2174704){
      const f=plane(134,-5189,-.18,.984,40);
      box(m,f,0,120.2,42,3.85,-14,28,'#9a947e');
      stripe(m,f,124.09,0,0,42,28,'#89877c');
      stripe(m,f,124.11,0,10,42,8,'#d4bd97');
      if(far)return;
      belvedere(m,l,height,f);
      for(let i=-20;i<21;i+=2)box(m,f,i,124.11,.1,1.33,13.51,.12,slate);
      for(const y of [124.42,124.89,125.35])rect(m,f,0,y,40,.092,13.59,slate);
      for(let i=-17;i<18;i+=2.6)stripe(m,f,124.135,i,-10,.093,5.2);
      for(const i of [-14,-6,6,14]){
        box(m,f,i,124.12,3,.44,8.2,.76,'#985f3f',bronze);
        box(m,f,i,124.56,3,.48,8.83,.09,'#ae744c',bronze);
        box(m,f,i+2.4,124.12,.11,3.76,9,.11,slate);
        box(m,f,i+2.4,127.87,.49,.34,8.86,.42,cream);
        rect(l,f,i+2.4,127.9,.52,.26,9.3,warm);
      }
    }
  }
  function batch(group,s,height,far=false){
    let walls,light;
    return {draw(b){
      if(!replaces(b))return false;
      const m=walls??=shell('大窩坪 · 樓宇',group,'rooms'),l=light??=shell('大窩坪 · 夜燈',group);
      const fs=faces(b.p),kind=kinds.get(b.id);
      footings(m,b,fs,height,b.basePD,far);
      building(m,l,s,height,b,fs,kind,far);
      if(gates[b.id])gate(m,l,s,height,gates[b.id],far);
      grounds(m,l,s,height,b.id,far);
      return true;
    },finish(){walls?.finish();if(!far)light?.finish('night');}};
  }
  return {batch,owns,replaces,trees,clear};
})();
