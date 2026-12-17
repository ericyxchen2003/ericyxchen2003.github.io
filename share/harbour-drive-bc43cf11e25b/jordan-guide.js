// Locations are public arrival kerbs. The map may centre a pin on its building.
window.HKJordanGuide=(()=>{
  'use strict';
  // The long school wall came within 2.6 m of the Chi Wo St centreline.
  // Leave room for the front corners of taxis turning out of Nanking and
  // Cheong Lok streets. Change the shared podium (drawing, map and collision).
  const school=window.HKMAP?.buildings.find(b=>b.id===256946&&!b.foundation);
  if(school?.p[16]?.[0]===260.77&&school.p[17][0]===273.27){
    for(let i=16;i<=22;i++)school.p[i][0]+=1.65;
  }
  const rows=[
    ['yue','裕華國貨','Yue Hwa Chinese Products',154,-1063,'Nathan Road','shop','裕华国货 裕華百貨 嘉賓商業大廈 Yue Hwa Emporium 佐敦站A'],
    ['wah','華豐大廈','New Lucky House',194,-1057,'Jordan Road','building','华丰大厦 佐敦站B1'],
    ['foo','福樂大廈','Foremost Building',114,-1035,'Jordan Road','building','福乐大厦'],
    ['jd','佐敦薈','JD Mall',158,-983,'Nathan Road','shop','佐敦荟 233 Nathan Road'],
    ['prudential','恆豐中心','Prudential Centre',185,-932,'Nathan Road','shop','恒丰中心 恒豐中心 恆豐酒店 恒丰酒店 Prudential Hotel 佐敦站E'],
    ['milk','澳洲牛奶公司','Australia Dairy Company',62,-954,'Parkes Street','shop','澳牛 白加士街47號 Australia Dairy Co'],
    ['noodles','麥文記麵家','Mak Man Kee Noodle Shop',61,-965,'Parkes Street','shop','麦文记面家 雲吞麵'],
    ['church','九龍佑寧堂','Kowloon Union Church',273,-1082,'Jordan Road','sight','九龙佑宁堂 九龍佑靈堂'],
    ['dgs','拔萃女書院',"Diocesan Girls' School",269,-1162,'Chi Wo Street','building','拔萃女书院 女拔 DGS 拔萃女小學'],
    ['tak','德信學校','Tak Sun School',244,-810,'Austin Road','building','德信学校'],
    ['gov','佐敦道官立小學','Jordan Road Government Primary School',-117,-1139,'Nanking Street','building','佐敦道官立小学 佐官'],
    ['cricket','九龍木球會','Kowloon Cricket Club',357,-974,"Cox's Road",'sight','九龙木球会 KCC'],
    ['bowls','九龍草地滾球會','Kowloon Bowling Green Club',418,-824,'Austin Road','sight','九龙草地滚球会 KBGC'],
    ['kgv','九龍佐治五世紀念公園','King George V Memorial Park, Kowloon',-221,-1070,'Jordan Road','park','九龙佐治五世纪念公园 官涌公園 KGV'],
    ['market','官涌市政大廈','Kwun Chung Municipal Services Building',-152,-909,'Bowring Street','building','官涌市政大厦 官涌街市 官涌體育館 官涌熟食中心 官涌巿政大廈'],
    ['man','文華新村','Man Wah Sun Chuen',-355,-1189,'Man Wui Street','building','文华新村 文華樓 八文樓 八文楼 Man Wah Estate'],
    ['china','中港薈','Coronation Circle',-422,-1444,'Yan Cheung Road','shop','中港荟'],
    ['scout','香港童軍中心','Hong Kong Scout Centre',-59,-782,'Austin Road','building','香港童军中心 龍堡國際 B P International'],
    ['xiqu','戲曲中心','Xiqu Centre',-214,-707,'Canton Road','sight','戏曲中心 西九文化區戲曲中心'],
    ['eaton','香港逸東酒店','Eaton HK',153,-1338,'Nathan Road','hotel','逸东酒店 逸東街 Eaton Hong Kong'],
    ['nathan','彌敦酒店','Nathan Hotel',150,-1287,'Nathan Road','hotel','弥敦酒店']
  ];
  return {
    places:rows.map(([key,n,en,x,z,road])=>['jor-'+key,n,en,114.17+x/103055,22.296-z/110741,road]),
    kinds:Object.fromEntries(rows.map(([key,,,,,,kind])=>['jor-'+key,kind])),
    aliases:Object.fromEntries(rows.map(([key,,,,,,,alias])=>['jor-'+key,alias])),
    // Austin Road bends north towards the cricket grounds. Follow the
    // roadway instead of switching neighbourhoods halfway up Parkes St.
    contains(x,z){
      return x>=-277&&x<465&&z<=-794-.06*x&&z>=Math.max(-1350,Math.min(-1240,-1259+.24*x));
    }
  };
})();
