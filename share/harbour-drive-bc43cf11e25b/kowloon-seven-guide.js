// Roadside arrivals on the existing map. District labels describe neighbourhoods,
// not administrative boundaries. Only the two hilltop views are on foot.
window.HKKowloonSevenGuide=(()=>{
  const stops=[
    ["kw-yw", "女青賽馬會社會服務大樓", "YWCA Jockey Club Social Service Building", 670.4, -2531.9, "Man Fuk Road", "窝打老道山 女青年会 文福道5号 YWCA", "building"],
    ["kw-yan", "仁華園", "Mandarin Garden", 795.4, -2623.6, "Man Fuk Road", "仁华园 窝山 文福道", "building"],
    ["kw-wan", "文運道・恒信園", "Man Wan Road · Ho Man Tin", 774.2, -2532.2, "Man Wan Road", "文运道 恒信园 窩山", "building"],
    ["kw-stamford", "史丹福美國學校・何文田", "Stamford American School Hong Kong", 880.1, -2555.0, "Man Fuk Road", "史丹福美国学校 文福道25號 新法書院", "building"],
    ["kw-scientia", "創知中學", "Scientia Secondary School", 850.6, -2586.0, "Man Fuk Road", "创知中学 旺角勞工子弟學校 文福道", "building"],
    ["kw-dbs", "拔萃男書院・太子道西校門", "Diocesan Boys’ School", 409.1, -3206.1, "Prince Edward Road West", "拔萃男书院 男拔萃 DBS", "building"],
    ["kw-kadooria", "KADOORIA", "Kadooria", 545.4, -3148.5, "Kadoorie Avenue", "嘉道理道 加多利山 花园大宅", "building"],
    ["kw-braga", "布力架街・加多利山", "Braga Circuit · Kadoorie Hill", 767.3, -2992.2, "Braga Circuit", "嘉道理山 太子山 大石鼓", "building"],
    ["kw-george", "St. George’s Mansions", "St. George’s Mansions", 666.2, -2819.6, "Kadoorie Avenue", "嘉道理道24A 加多利山 圣佐治豪宅", "building"],
    ["kw-stgeorge", "聖佐治大廈", "St. George Apartments", 844.9, -3055.9, "Waterloo Road", "圣佐治大厦", "building"],
    ["kw-bhs", "英基畢架山小學", "Beacon Hill School", 842.9, -5093.1, "Warwick Road", "笔架山小学 毕架山小学 和域道 ESF", "building"],
    ["kw-warwick", "和域臺", "Luso Apartments", 822.4, -5150.8, "Ede Road", "和域台 畢架山 義德道", "building"],
    ["kw-dragon", "龍景樓", "Beacon Hill Court", 610.8, -5272.7, "Beacon Hill Road", "龙景楼 畢架山 筆架山道", "building"],
    ["kw-eden", "義德道・EDEN GATE", "Eden Gate", 875.7, -5013.5, "Ede Road", "义德道 畢架山", "building"],
    ["kw-sports", "九龍仔運動場", "Kowloon Tsai Sports Ground", 1594.4, -3828.0, "Inverness Road", "九龙仔运动场 延文禮士道13號", "park"],
    ["kw-park", "九龍仔公園", "Kowloon Tsai Park", 1598.8, -3939.8, "Inverness Road", "九龙仔公园 足球場", "park"],
    ["kw-pool", "九龍仔游泳池", "Kowloon Tsai Swimming Pool", 1606.8, -4142.1, "Inverness Road", "九龙仔游泳池 九龍仔泳池", "park"],
    ["kw-look", "格仔山・富安街登山口", "Checkerboard Hill · Fu On Street", 1539.4, -4479.7, "Fu On Street", "格仔山入口 九龙仔山 樂富山 紅白格", "park"],
    ["kw-club", "九龍仔業主會", "Kowloon Tsai House Owners Association", 991.2, -4012.0, "Cambridge Road", "九龙仔业主会 劍橋道", "building"],
    ["kw-seminary", "伯特利神學院", "Bethel Bible Seminary", 1707.6, -3925.0, "Grampian Road", "伯特利神学院 嘉林邊道", "building"],
    ["kw-jockey", "賽馬會官立中學", "Jockey Club Government Secondary School", 1107.5, -3684.0, "Oxford Road", "赛马会官立中学 牛津道", "building"],
    ["kw-wfn", "東華三院黃笏南中學", "TWGHs Wong Fut Nam College", 1086.8, -3624.6, "Ho Tung Road", "东华三院黄笏南中学", "building"],
    ["kw-fire", "馬頭涌消防局", "Ma Tau Chung Fire Station", 1927.8, -3164.1, "Ma Tau Chung Road", "马头涌消防局 馬頭涌道109號", "building"],
    ["kw-holy", "聖公會聖三一座堂", "Holy Trinity Cathedral", 1975.7, -3273.3, "Ma Tau Chung Road", "圣公会圣三一座堂 聖三一堂", "sight"],
    ["kw-fly", "中國香港飛行總會", "Hong Kong Aviation Club", 2078.2, -3116.4, "Sung Wong Toi Road", "中国香港飞行总会 宋皇台道", "building"],
    ["kw-wood", "聯明興工廠大廈", "Luen Ming Hing Factory Building", 2084.6, -2973.2, "Mok Cheong Street", "木厂街 联明兴工厂大厦", "building"],
    ["kw-clinic", "靈光醫務所", "Emmanuel Medical Mission", 1840.7, -3118.6, "Shing Tak Street", "灵光诊所 靈光診所", "building"],
    ["kw-court", "九龍城裁判法院", "Kowloon City Magistrates’ Courts", 1605.9, -3244.0, "Lomond Road", "九龙城法院大楼 九龙城裁判法院 亞皆老街", "building"],
    ["kw-eye", "香港眼科醫院", "Hong Kong Eye Hospital", 1509.3, -3162.6, "Argyle Street", "香港眼科医院 眼科", "building"],
    ["kw-teresa", "聖德肋撒醫院", "St. Teresa’s Hospital", 1516.9, -3413.6, "Prince Edward Road West", "圣德肋撒医院 法國醫院 法国医院", "building"],
    ["kw-evang", "播道醫院", "Evangel Hospital", 1757.7, -3250.4, "Fu Ning Street", "播道医院 富寧街", "building"],
    ["kw-police", "九龍城警署", "Kowloon City Police Station", 1550.4, -3167.1, "Argyle Street", "九龙城警署", "building"],
    ["kw-estate", "馬頭圍邨", "Ma Tau Wai Estate", 1794.2, -3020.9, "Shing Tak Street", "马头围邨 马头围村 盛德街", "building"],
    ["kw-chun", "真善美村", "Chun Seen Mei Chuen", 1820.9, -3199.2, "Fu Ning Street", "真善美邨 富寧街", "building"],
    ["kw-gov", "馬頭涌官立小學", "Ma Tau Chung Government Primary School", 1709.5, -3186.8, "Fuk Cheung Street", "马头涌官立小学 福祥街", "building"],
    ["kw-gas", "馬頭角煤氣廠・新山道", "Ma Tau Kok Gas Works", 2247.0, -2615.9, "San Shan Road", "马头角煤气厂 煤氣鼓 煤气鼓", "building"],
    ["kw-kapok", "紅棉工業大廈", "Kapok Industrial Building", 2311.9, -2494.1, "San Ma Tau Street", "红棉工业大厦 新碼頭街", "building"],
    ["kw-merit", "美華工業中心", "Merit Industrial Centre", 2279.1, -2523.2, "San Ma Tau Street", "美华工业中心 工廈", "building"],
    ["kw-sun", "新寶工商中心", "Newport Centre", 2501.7, -2656.5, "Ma Tau Kok Road", "新宝工商中心 马头角道", "building"],
    ["kw-bus", "九龍城碼頭巴士總站", "Kowloon City Ferry Bus Terminus", 2427.7, -2458.9, "San Ma Tau Street", "九龙城码头巴士总站 马头角码头", "transit"]
  ];
  const areas=[
    ['窩打老道山','Waterloo Hill',794,-2551,'窝打老道山 窝山 Black Rock Hill'],
    ['加多利山','Kadoorie Hill',620,-3010,'嘉道理山 太子山 大石鼓'],
    ['筆架山','Beacon Hill',586,-5145,'笔架山 畢架山 毕架山 煙墩山'],
    ['九龍仔','Kowloon Tsai',1416,-3978,'九龙仔 Kowloon Chai'],
    ['馬頭涌','Ma Tau Chung',2028,-3068,'马头涌 馬頭湧'],
    ['馬頭圍','Ma Tau Wai',1712,-3040,'马头围'],
    ['馬頭角','Ma Tau Kok',2298,-2745,'马头角 十三街']
  ];
  const names=areas.map(([n,en])=>[n,en.toUpperCase()]);
  function districtAt(x,z){
    if(x<265||x>2640||z> -2340||z< -5600)return null;
    if(x>=308&&x<934&&z< -4900&&z< -4795-.14*x)return names[2];
    if(z< -3340){
      if(x>955&&x<1788&&z< -3192-.16*x&&z> -4270&&x<1730-(z+3750)*.17)return names[3];
      if(x>1250&&x<1565&&z>=-4495&&z<=-4270)return names[3];
    }
    if(x>318&&x<848&&z> -3260-(x-520)*.36&&z< -2574-.394*(x-290))return names[1];
    if(x>618&&x<946&&z> -2608-.42*(x-620)&&z< -2440-.15*(x-690))return names[0];
    const east=1908+.45*(z+3170);
    if(z>=-3430&&z< -2890&&x>1445&&x<east&&x<1940&&z< -3070+.41*(x-1420))return names[5];
    if(z> -3410&&z< -2690&&x>=east&&x<2133+.44*(z+3100)&&z< -3030-.39*(x-2020)+260)return names[4];
    if(x>2095+.33*(z+3030)&&x<2625&&z> -3030+.44*(x-2110)&&z< -2360)return names[6];
    return null;
  }
  return {
    districts:areas,districtAt,
    places:stops.map(([id,n,en,x,z,r])=>[id,n,en,114.17+x/103055,22.296-z/110741,r]),
    aliases:Object.fromEntries(stops.map(r=>[r[0],r[6]])),
    kinds:Object.fromEntries(stops.map(r=>[r[0],r[7]])),
    sights:[
      {key:'kw-peak',name:'筆架山山頂',en:'Beacon Hill Summit',alias:'笔架山山顶 麥理浩徑第五段',x:40,z:-5953},
      {key:'kw-checker',name:'格仔山・紅白格仔牆',en:'Checkerboard Hill',alias:'九龍仔山 棋盤山',x:1483,z:-4315}
    ].map(p=>({...p,scenicOnly:true,priority:54,kind:'park',notice:'山上步徑 · 車輛止步'})),
    arrivals:{'九龍城法院大樓':'kw-court','聖三一堂':'kw-holy',
      '旺角勞工子弟學校':'kw-scientia','九龍仔公園':'kw-park','九龍仔游泳池':'kw-pool',
      '芙蓉樓':'kw-estate','夜合樓':'kw-estate','玫瑰樓':'kw-estate','水仙樓':'kw-estate','洋葵樓':'kw-estate','至真樓':'kw-chun',
      '至善樓':'kw-chun','至美樓':'kw-chun','拔萃男書院':'kw-dbs','香港基督教女青年會賽馬會社會服務大樓':'kw-yw'}
  };
})();
