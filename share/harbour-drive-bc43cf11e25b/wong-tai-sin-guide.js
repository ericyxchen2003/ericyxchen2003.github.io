// Public road approaches serve the temple grounds, station concourse and bus-only platforms.
window.HKWongTaiSinGuide=(()=>{
  const sites=[
    ['temple','嗇色園黃大仙祠','Sik Sik Yuen Wong Tai Sin Temple',2384,-5265,'Wong Tai Sin Road','黄大仙祠 啬色园 赤松 大殿'],
    ['mall-north','黃大仙中心北館','Temple Mall North',2259,-5051,'Ching Tak Street','黄大仙中心北馆 龍翔中心 龙翔中心'],
    ['mall-south','黃大仙中心南館','Temple Mall South',2475,-5001,'Ching Tak Street','黄大仙中心南馆 黃大仙中心'],
    ['station','港鐵黃大仙站','Wong Tai Sin Station',2410,-5001,'Ching Tak Street','港铁黄大仙站 MTR'],
    ['bus','黃大仙巴士總站','Wong Tai Sin Bus Terminus',2577,-5001,'Ching Tak Street','黄大仙巴士总站 正德街'],
    ['chuk-bus','竹園邨巴士總站','Chuk Yuen Estate Bus Terminus',2303,-5453,'Chuk Yuen Road','竹园邨巴士总站 竹園巴士總站'],
    ['upper','黃大仙上邨','Upper Wong Tai Sin Estate',2200,-5238,'Wong Tai Sin Road','黄大仙上邨'],
    ['lower','黃大仙下邨','Lower Wong Tai Sin Estate',2466,-4816,'Tung Tau Tsuen Road','黄大仙下邨'],
    ['north','竹園北邨','Chuk Yuen North Estate',2412,-5648,'Wing Chuk Street','竹园北邨'],
    ['south','竹園南邨','Chuk Yuen South Estate',2412.2,-5346.1,'Nga Chuk Street','竹园南邨'],
    ['tinma','天馬苑','Tin Ma Court',1691,-5288,'Kam Chuk Lane','天马苑'],
    ['fung','鳳凰新村鳴鳳街','Ming Fung Street, Fung Wong Chuen',2740,-5341,'Ming Fung Street','凤凰新村 鳳凰邨'],
    ['square','黃大仙廣場','Wong Tai Sin Square',2612,-5111,'Shatin Pass Road','黄大仙广场 沙田坳道 牌坊'],
    ['arcade','東華三院黃大仙簽品哲理中心','TWGHs Wong Tai Sin Fortune-telling and Oblation Arcade',2448,-5001,'Ching Tak Street','黄大仙签品哲理中心 签档 正德街 步行往祠'],
    ['village','竹園聯合村舊址','Former Chuk Yuen United Village',2620,-5142,'Shatin Pass Road','竹园联合村 舊村 旧村'],
    ['lower1','黃大仙下（一）邨','Lower Wong Tai Sin (I) Estate',2663,-4838,'Shatin Pass Road','黄大仙下一邨 黄大仙下（一）邨 龍達樓 龙达楼'],
    ['lower2','黃大仙下（二）邨','Lower Wong Tai Sin (II) Estate',2267,-4887,'Ching Tak Street','黄大仙下二邨 黄大仙下（二）邨 龍盛樓 龙盛楼'],
    ['library','龍興公共圖書館','Lung Hing Public Library',2342,-4964,'Ching Tak Street','龙兴公共图书馆 龍興樓 龙兴楼'],
    ['centre','黃大仙社區中心','Wong Tai Sin Community Centre',2499,-5001,'Ching Tak Street','黄大仙社区中心'],
    ['lung','龍趣園','Lung Tsui Yuen',2498,-4861,'Tung Tau Tsuen Road','龙趣园 何鴻燊公園 何鸿燊公园 Stanley Ho Park'],
    ['garden','黃大仙文化公園','Wong Tai Sin Cultural Garden',2417,-4636,'Tai Shing Street','黄大仙文化公园 文化园'],
    ['market','大成街街市','Tai Shing Street Market',2499,-4581,'Tai Shing Street','大成街市场 大成街菜市'],
    ['kai','啟德花園','Kai Tak Garden',2544,-4551,'Tai Shing Street','启德花园 啓德花園 啟德花園購物商場'],
    ['hall','城寨社區會堂','Kowloon Walled City Community Hall',2799,-4861,'Chun Yan Street','城寨社区会堂 九龍城寨街坊福利事業延續促進會'],
    ['police','黃大仙警署','Wong Tai Sin Police Station',2675,-4784,'Shatin Pass Road','黄大仙警署 黄大仙警察局'],
    ['fire','黃大仙消防局','Wong Tai Sin Fire Station',2770,-5233,'Fung Tak Road','黄大仙消防局 黃大仙消防總局'],
    ['lion','現崇山','Lions Rise',2793,-4975,'Muk Lun Street','现崇山 现崇山商场 Lions Rise Mall'],
    ['twgh','東華三院黃大仙醫院','TWGHs Wong Tai Sin Hospital',2668,-5622,'Shatin Pass Road','黄大仙医院 东华三院黄大仙医院 董之英紀念大樓'],
    ['mary','聖母醫院','Our Lady of Maryknoll Hospital',2668,-5489,'Shatin Pass Road','圣母医院 聖母醫院門診大樓'],
    ['college','聖母書院','Our Lady’s College',2689,-5451,'Lung Fung Street','圣母书院 龍鳳街'],
    ['bonaventure','聖文德書院','St. Bonaventure College and High School',2852,-5556,'Sheung Fung Street','圣文德书院'],
    ['kei','中華基督教會基協中學','CCC Kei Heep Secondary School',2418,-4747,'Tung Tau Tsuen Road','中华基督教会基协中学'],
    ['gov','黃大仙官立小學','Wong Tai Sin Government Primary School',2417,-5001,'Ching Tak Street','黄大仙官立小学'],
    ['catholic','黃大仙天主教小學','Wong Tai Sin Catholic Primary School',2461,-5001,'Ching Tak Street','黄大仙天主教小学'],
    ['tsz','竹園社區中心','Chuk Yuen Community Centre',2472,-5350,'Nga Chuk Street','竹园社区中心'],
    ['sport','竹園體育館','Chuk Yuen Sports Centre',2420,-5453,'Chuk Yuen Road','竹园体育馆'],
    ['bazaar','竹園街市','Chuk Yuen Market',2425,-5349,'Nga Chuk Street','竹园街市'],
    ['plaza','竹園廣場','Chuk Yuen Plaza',2375,-5444,'Chuk Yuen Road','竹园广场 竹園商場'],
    ['ying','盈福苑','Ying Fuk Court',2615,-5571,'Wing Chuk Street','盈福苑停车场'],
    ['pang','鵬程苑','Pang Ching Court',2102,-5558,'Chui Chuk Street','鹏程苑'],
    ['tsui','翠竹花園','Tsui Chuk Garden',1803,-5591,'Chui Chuk Street','翠竹花园 翠竹商場'],
    ['wang','天宏苑','Tin Wang Court',1715,-5284,'Kam Chuk Lane','天宏苑 宏美阁'],
    ['ma','馬仔坑遊樂場','Ma Chai Hang Recreation Ground',1866,-5264,'Ma Chai Hang Road','马仔坑游乐场 足球场'],
    ['mac','馬仔坑體育館','Ma Chai Hang Sports Centre',1996,-5248,'Ma Chai Hang Road','马仔坑体育馆'],
    ['gold','新光中心','Hsin Kuang Centre',2713,-5133,'Ying Fung Lane','新光购物中心 新光購物中心'],
    ['gardenia','豪苑','Tropicana Gardens',2781,-5143,'Ying Fung Lane','豪苑商场 豪苑商場'],
    ['twin','雙鳳街街市','Sheung Fung Street Market',2808,-5283,'Fei Fung Street','双凤街街市 雙鳳街聯用大廈'],
    ['belle','秀芳花園','Silver Garden',2928,-5457,'Wan Fung Street','秀芳花园'],
    ['forest','滙豪山','The Forest Hills',2969,-5495,'Po Kong Lane','汇豪山 匯豪山 滙豪坊'],
    ['villa','怡庭居','The Vista',2915,-5533,'Wan Fung Street','怡庭居一座 怡庭居二座']
  ];
  const districts=[['黃大仙','Wong Tai Sin',2460,-5110,'黄大仙'],['竹園','Chuk Yuen',2310,-5485,'竹园'],['鳳凰新村','Fung Wong Chuen',2810,-5300,'凤凰新村']];
  const kinds={};
  for(const [type,list] of Object.entries({
    shop:'mall-north mall-south market bazaar plaza twin gold',park:'ma mac garden square lung sport',
    health:'twgh mary',sight:'temple arcade village',transit:'bus chuk-bus station'
  }))for(const key of list.split(' '))kinds['wts-'+key]=type;
  for(const [key] of sites)kinds['wts-'+key]??='building';
  return {kinds,gates:{'黃大仙':'wts-station','竹園':'wts-plaza','鳳凰新村':'wts-fung'},
    arrivals:{'龍翔廣場':'wts-mall-north','黃大仙祠赤松黃仙祠':'wts-temple','黃大仙簽品哲理中心':'wts-arcade',
      '黃大仙中心多層停車場':'wts-bus','新光購物中心':'wts-gold','豪苑商場':'wts-gardenia','現崇山商場':'wts-lion',
      '啟德花園購物商場':'wts-kai','聖母醫院門診大樓':'wts-mary','民政事務總署黃大仙社區中心':'wts-centre',
      '民政事務總署竹園社區中心':'wts-tsz','黃大仙消防總局':'wts-fire','雙鳳街聯用大廈':'wts-twin'},
    places:sites.map(([k,n,en,x,z,road])=>['wts-'+k,n,en,114.17+x/103055,22.296-z/110741,road]),
    aliases:Object.fromEntries(sites.map(([k,,,,,,alias])=>['wts-'+k,alias])),districts,
    models:[['竹園邨巴士總站','Chuk Yuen Estate Bus Terminus',2318,-5475,54,56]],
    districtAt(x,z){
      if(x<1455||x>3070||z< -5760||z> -4520)return null;
      if(x>=2440&&z< -5480&&window.HKTszWanShanGuide?.districtAt(x,z))return null;
      if(z< -5250&&x>2675&&z> -5545)return ['鳳凰新村','FUNG WONG CHUEN'];
      if(z< -5360&&x>1650&&x<2650)return ['竹園','CHUK YUEN'];
      if(x<2070&&z> -5165||x<2250&&z> -4985||x<2340&&z> -4720)return null;
      if(z> -4630&&!(x>=2350&&x<2620&&z<= -4520))return null;
      return ['黃大仙','WONG TAI SIN'];
    }};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[171,"黃大仙・正德街","正德街","Ching Tak Street",2359,-4965,"lf86041176",[1,16.7,1,4.5]],[172,"竹園・竹園道","竹園道","Chuk Yuen Road",2302,-5454,"wts418306280",[1,31.9,1,4.5]],[181,"鳳凰新村・鳴鳳街","鳴鳳街","Ming Fung Street",2739,-5341,"wts992911437",[1,33.5,1,4.5]],[185,"鳳凰新村・環鳳街","環鳳街","Wan Fung Street",2877,-5299,"wts86041449",[3,16.7,1,2.97]],[187,"鳳凰新村・盈鳳里","盈鳳里","Ying Fung Lane",2711,-5135,"lf86041239",[14,0.7,1,2.97]],[188,"黃大仙・黃大仙道","黃大仙道","Wong Tai Sin Road",2277,-5267,"lf158466582",[7,10.3,1,4.82]]]);

// Local names span several earlier map sheets. Keep the original rank and
// attraction IDs. A hill, temple or former village routes to a public street.
window.HKWTSEightGuide=(()=>{
  const rows=[
    ['hill','白鶴山山麓','Pak Hok Shan Foothill',1993,-4041,'Tung Tau Tsuen Road','白鹤山山麓 东头村道','park'],
    ['union','香港華人基督教聯會九龍墳場','Kowloon Christian Cemetery',1796,-4216,'Junction Road','香港华人基督教联会九龙坟场 聯合道'],
    ['mei','美東邨美德樓','Mei Tak House, Mei Tung Estate',2113,-4176,'Pui Man Street','美东邨美德楼'],
    ['tsui','翠竹商場','Tsui Chuk Shopping Centre',1988,-5446,'Chuk Yuen Road','翠竹商场 翠竹花園商場','shop'],
    ['ma','馬仔坑遊樂場西側','Ma Chai Hang Recreation Ground West',1827,-5349,'Ma Chai Hang Road','马仔坑游乐场西侧 馬仔坑道 足球場','park'],
    ['wing','竹園南邨榮園樓','Wing Yuen House, Chuk Yuen South Estate',2184,-5378,'Choi Chuk Street','竹园南邨荣园楼'],
    ['gate','衙前圍村門樓','Nga Tsin Wai Village Gate',2453,-4310,'Tung Kwong Road','衙前围村门楼 慶有餘 庆有余 東光道 城門 圍村','sight'],
    ['tin','衙前圍村天后廟','Nga Tsin Wai Tin Hau Temple',2402,-4358,'Tung Kwong Road','衙前围村天后庙 慶有餘村','sight'],
    ['school','至德公立學校','Chi Tak Public School',2348,-4267,'Tung Lung Road','至德公立学校'],
    ['tung','東頭邨巴士總站','Tung Tau Estate Bus Terminus',2370,-4169,'Tung Lung Road','东头邨巴士总站 東頭二邨 东头二邨 東頭（二）邨','transit'],
    ['wingt','東頭邨榮東樓','Wing Tung House, Tung Tau Estate',2201,-4360,'Tung Tau Tsuen Road','东头邨荣东楼'],
    ['pak','東頭邨柏東樓','Pak Tung House, Tung Tau Estate',2220,-4272,'Tung Lung Road','东头邨柏东楼'],
    ['hong','東頭邨康東樓','Hong Tung House, Tung Tau Estate',2432,-4043,'Lok Sin Road','东头邨康东楼'],
    ['stone','大磡村石寓','Tai Hom Village Stone House',2893,-4853,'Po Kong Village Road','大磡村旧址 大磡村舊址 石寓 活水公園','sight'],
    ['kai','啟鑽街市','Kai Chuen Market',3088,-4758,'Choi Hung Road','启钻街市','shop'],
    ['museum','中國木結構建築藝術館','Chinese Timber Architecture Gallery',3541,-4873,'Fung Tak Road','中国木结构建筑艺术馆 下元岭','sight'],
    ['fu','富山邨','Fu Shan Estate',3921,-5136,'Po Kong Village Road','富山村 富禮樓 富仁樓 富信樓 富暉樓'],
    ['market','富山邨街市','Fu Shan Estate Market',3963,-5242,'Fung Shing Street','富山街市 富山邨街市 富山郵政局 富山邮政局','shop'],
    ['library','富山公共圖書館','Fu Shan Public Library',3909,-5186,'Po Kong Village Road','富山公共图书馆'],
    ['view','宏景花園商場','Grand View Garden Shopping Centre',3946,-5066,'Po Kong Village Road','宏景花园商场 Grandview Garden','shop'],
    ['king','瓊山苑','King Shan Court',4084,-4962,'King Tung Street','琼山苑 瓊東街'],
    ['lai','瓊麗苑','King Lai Court',4250,-5101,'Fung Shing Street','琼丽苑 丰盛街'],
    ['hin','瓊軒苑','King Hin Court',4007,-4997,'King Tung Street','琼轩苑 賓霞洞 宾霞洞'],
    ['terrace','嘉峰臺','Kingsford Terrace',4129,-4954,'King Tung Street','嘉峰台'],
    ['clinic','東九龍分科診所','East Kowloon Polyclinic',3942,-4825,'Ping Ting Road','东九龙分科诊所 坪頂道'],
    ['pui','香港神託會培敦中學','Stewards Pooi Tun Secondary School',3915,-4868,'Ping Ting Road','香港神托会培敦中学']
  ];
  const districts=[
    ['白鶴山','Pak Hok Shan',1957,-4171,'白鹤山'],
    ['馬仔坑','Ma Chai Hang',1871,-5355,'马仔坑'],
    ['衙前圍','Nga Tsin Wai',2414,-4310,'衙前围 衙前围村 慶有餘村'],
    ['東頭','Tung Tau',2298,-4205,'东头 东头邨'],
    ['大磡','Tai Hom',3100,-4832,'大磡村 Tai Hom Village'],
    ['元嶺','Yuen Leng',3585,-4802,'元岭 圓嶺 上元嶺 下元嶺 上元岭 下元岭'],
    ['斧山','Hammer Hill',4171,-4766,'坪頂 坪顶 富山']
  ];
  const gates={'白鶴山':'we-hill','馬仔坑':'wts-ma','衙前圍':'we-gate','東頭':'we-tung','大磡':'dh-water','元嶺':'dh-garden','斧山':'we-fu'};
  // Clip to the neighbourhood side of major roads. Leave the older station,
  // interchange, temple and shopping centre labels to their parent sheets.
  function districtAt(x,z){
    if(x<1540||x>4420||z< -5800||z> -3985)return null;
    let i;
    if(x>=1788&&x<2158&&z>=-4300&&z< -4030-Math.max(0,x-2010)*.35)i=0;
    else if(x<2002&&z>=-5730&&z< -5190)i=1;
    else if(x>=2375&&x<=2461&&z>=-4368&&z<=-4251)i=2;
    else if(x>=2158&&x<=Math.min(2495,2420+(z+4400)*.31)&&z>=-4445&&z<=-4000)i=3;
    else if(x>=2860&&x<3370&&z>=-5005+(x-2920)*.41&&z<=-4803+(x-2920)*.42)i=4;
    else if(x>=3450&&x<3770&&z>=-5080&&z<=-4690&&x<3650+Math.max(0,-z-4730)*.49)i=5;
    else if(x>=3860&&x<=4390&&z>=-5260-Math.min(0,x-3900)*.6&&z< -4850+Math.max(0,x-3980)*.95)i=6;
    if(i==null)return null;
    return [districts[i][0],districts[i][1].toUpperCase()];
  }
  return {districts,gates,districtAt,
    places:rows.map(([k,n,en,x,z,s])=>['we-'+k,n,en,114.17+x/103055,22.296-z/110741,s]),
    aliases:Object.fromEntries(rows.map(r=>['we-'+r[0],r[6]])),kinds:Object.fromEntries(rows.map(r=>['we-'+r[0],r[7]||'building']))};
})();
