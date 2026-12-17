// Driving destinations use public ground-level approaches. Scenic pins have no pickup or drop-off action.
window.HKStonecuttersGuide=(()=>{
  const sites=[
    ['terminal','八號貨櫃碼頭','Container Terminal 8',-3650,-3080,'Container Port Road South',-4260,-3030,73,140,'八号货柜码头 CT8 昂船洲碼頭 昂船洲码头'],
    ['dock','昂船洲政府船塢','Government Dockyard',-3087,-2978,'Ngong Shung Road',-3000,-2950,26,52,'政府船坞 昂船路 44M Government fleet 海事處 海事处'],
    ['diving','消防處潛水基地','Fire Services Department Diving Base',-3107,-2985,'Ngong Shung Road',-2841,-3218,22,34,'消防处潜水基地 FSD'],
    ['treatment','昂船洲污水處理廠','Stonecutters Island Sewage Treatment Works',-3276,-3260,'Ngong Shung Road',-3540,-3093,24,74,'昂船洲污水处理厂 淨化海港'],
    ['cargo','昂船洲公眾貨物裝卸區','Stonecutters Island Public Cargo Working Area',-4324,-2574,'Ngong Wan Road',-4495,-2620,26,58,'公众货物装卸区 昂运路 昂運路16號'],
    ['control','葵涌海上交通控制站','Kwai Chung Marine Traffic Control Station',-4830,-2940,'Container Port Road South',-4872,-3021,22,28,'葵涌控制站 KCCS'],
    ['transfer','西九龍廢物轉運站・昂船路','West Kowloon Refuse Transfer Station · Ngong Shung Rd',-3125,-3439,'Ngong Shung Road',-3050,-3493,17,44,'西九龙废物转运站 昂船路'],
    ['east','八號東貨櫃碼頭・中遠國際大樓','Container Terminal 8 East · COSCO-HIT',-3455,-3315,'Container Port Road South',-3417,-3442,33,45,'八号东货柜码头 中远国际大楼 CT8E'],
    ['west','八號西貨櫃碼頭','Container Terminal 8 West',-4428,-2692,'Container Port Road South',-4480,-2860,72,100,'八号西货柜码头 CT8W'],
    ['chi','志昂路貨物裝卸區','Chi Ngong Road Cargo Handling Area',-4015,-2562,'Chi Ngong Road',-4063,-2511,14,34,'志昂路货物装卸区'],
    ['north','西北九龍基本污水處理廠','North West Kowloon Preliminary Treatment Works',-3178,-3076,'Ngong Shung Road',-3002,-3103,15,45,'西北九龙基本污水处理厂'],
    ['minibus','昂運路小巴站','Ngong Wan Road Minibus Stop',-4215,-2624,'Ngong Wan Road',-4210,-2616,3,8,'87A 昂运路小巴站 專線小巴 绿色小巴']
  ];
  const views=[
    ['bridge','昂船洲大橋','Stonecutters Bridge',-5302,-3295,296,520,'昂船洲大桥 青沙公路 八號幹線'],
    ['south','昂船洲海軍基地','Stonecutters Island Naval Base',-3585,-2535,20,140,'昂船洲海军基地 南岸遠景']
  ];
  return {
    places:sites.map(([key,n,en,x,z,road])=>['sci-'+key,key==='minibus'?n:n+'（外圍）',key==='minibus'?en:en+' · Public approach',114.17+x/103055,22.296-z/110741,road]),
    aliases:Object.fromEntries(sites.map(s=>['sci-'+s[0],s.at(-1)])),
    sights:views.map(([key,name,en,x,z,,,alias])=>({key:'sci-'+key,name,en,x,z,alias,kind:'sight',priority:62,scenicOnly:true,notice:key==='bridge'?'經青沙公路駛過大橋':'沿港區公路可遠望南岸'})),
    models:[...sites.map(s=>[s[1],s[2],...s.slice(6,10)]),...views.map(s=>s.slice(1,7))],
    districts:[['昂船洲','Stonecutters Island',-3920,-2860,'仰船洲 盎船洲 昂船洲 Ngong Shuen Chau']],
    districtAt(x,z){
      if(!HKStonecutters.contains(x,z))return null;
      return x< -5720?['青衣','TSING YI']:['昂船洲','STONECUTTERS ISLAND'];
    }
  };
})();
