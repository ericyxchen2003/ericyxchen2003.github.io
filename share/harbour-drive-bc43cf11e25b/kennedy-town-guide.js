window.HKKennedyTownGuide=(()=>{
  // Drop-offs use public kerbs. The final approach to the temple on Ching Lin Terrace is on foot.
  const sites=[
    ['shed','西環泳棚（域多利道路口）','Sai Wan Swimming Shed · Victoria Road',-5350.4,1801.1,'Victoria Road','西环泳棚 西環鐘聲泳棚 钟声泳棚 泳棚入口'],
    ['arch','東華痘局拱門及奠基石（舊展示址）','Tung Wah Smallpox Hospital Arch and Foundation Stone',-4819.7,1534.6,'Sai Ning Street','东华痘局 拱门及基石 西寧街 西宁街 历史复原'],
    ['transfer','港島西廢物轉運站（西寧街）','Island West Transfer Station · Sai Ning Street',-5150.2,1618.0,'Sai Ning Street','港岛西废物转运站 西環轉運站'],
    ['temple','魯班先師廟','Lo Pan Temple',-3950,1405,"Sands Street",'魯班廟 鲁班先师庙 青蓮臺'],
    ['pool','堅尼地城游泳池','Kennedy Town Swimming Pool',-3990,1179,'Sai Cheung Street North','坚尼地城泳池 西祥街北'],
    ['play','堅尼地城臨時遊樂場','Kennedy Town Temporary Recreation Ground',-5084,1596,'Sai Ning Street','坚尼地城临时游乐场 西寧街'],
    ['market','士美非路市政大廈','Smithfield Municipal Services Building',-4280,1565,'Smithfield','士美非路市政大厦 街市 熟食中心'],
    ['community','堅尼地城社區綜合大樓','Kennedy Town Community Complex',-4212,1605,'Rock Hill Street','坚尼地城社区综合大楼 石山街'],
    ['station','堅尼地城站','Kennedy Town Station',-4273,1641,'Smithfield','港鐵 坚尼地城地铁站'],
    ['tram','堅尼地城電車總站','Kennedy Town Tram Terminus',-4513,1443,'Catchick Street','堅彌地城電車總站 叮叮']
  ];
  const east=[
    ['wharf','西區公眾貨物裝卸區（閘外）','Western District Public Cargo Working Area · gate',-3638.1,765.2,'','西環貨運碼頭 西环货运码头 西区公众货物装卸区 豐物道 Instagram Pier'],
    ['hku','香港大學站（屈地街）','HKU Station (Whitty Street)',-3416,1134,'Whitty Street','香港大学站 港大站 HKU Station B1'],
    ['market','石塘咀市政大廈','Shek Tong Tsui Municipal Services Building',-3520,1139,"Queen's Road West",'石塘嘴市政大厦 石塘咀街市 熟食中心'],
    ['terminus','石塘咀電車總站','Shek Tong Tsui Tram Terminus',-3608,988,'Des Voeux Road West','石塘嘴总站 屈地街總站 电车 叮叮 Whitty Street Terminus'],
    ['depot','屈地街電車廠','Whitty Street Tram Depot',-3450,910,'Connaught Road West','屈地街电车厂 香港電車 车厂 回廠'],
    ['water','德輔道西・水街','Des Voeux Road West at Water Street',-3222,949,'Des Voeux Road West','德辅道西 水街 石塘嘴']
  ];
  const sai=[
    ['complex','西營盤社區綜合大樓','Sai Ying Pun Community Complex',-2670,1215,'High Street','舊精神病院正立面 高街鬼屋 國家醫院外籍護士宿舍 旧精神病院'],
    ['old-hospital','舊贊育醫院（西區社區中心）','Old Tsan Yuk Hospital',-3014,1114,'Western Street','旧赞育医院 西区社区中心'],
    ['dispensary','西約華人公立醫局','Western Public Dispensary',-2976,1096,'Third Street','西约华人公立医局 舊贊育醫院附屬建築物'],
    ['chinese-block','舊華人精神病院主樓及職員宿舍','Old Lunatic Asylum Chinese Block',-2724,1226,'Eastern Street','域多利精神病院 東邊街45號'],
    ['kings','英皇書院','King’s College',-3050,1303,'Bonham Road','英皇书院 Kings College'],
    ['st-stephens','聖士提反女子中學','St Stephen’s Girls’ College',-2698,1364,'Lyttelton Road','圣士提反女子中学 列堤頓道'],
    ['bonham','般咸道官立小學','Bonham Road Government Primary School',-2685,1298,'Bonham Road','般咸道官立小学 拔萃男書室舊址'],
    ['rehab','戴麟趾康復中心南翼','David Trench Rehabilitation Centre South Wing',-2544,1190,'High Street','戴麟趾康复中心 前半山警署'],
    ['kau-yan','救恩堂','Kau Yan Church',-3004,1175,'High Street','基督教香港崇真會救恩堂'],
    ['caritas','明愛凌月仙幼稚園','Caritas Ling Yuet Sin Kindergarten',-3130,1210,'High Street','明爱凌月仙幼稚园'],
    ['rhenish','中華基督教禮賢會香港堂前座','Chinese Rhenish Church Hong Kong',-3024,1330,'Bonham Road','礼贤会香港堂前座 禮賢會'],
    ['st-pauls','聖保羅書院','St Paul’s College',-3222,1270,'Bonham Road','圣保罗书院'],
    ['park','香港佐治五世紀念公園','King George V Memorial Park, Hong Kong',-2652,1210,'High Street','佐治五世纪念公园 KGV'],
    ['centre-market','正街街市','Centre Street Market',-2878,1054,'First Street','正街熟食中心'],
    ['syp-market','西營盤街市','Sai Ying Pun Market',-2848,1104,'Second Street','西营盘街市'],
    ['escalator','正街自動扶梯連接系統','Centre Street Escalator Link',-2860,1182,'High Street','正街自动扶梯 行人扶手電梯'],
    ['steps','磅巷台階','Pound Lane Steps',-2310.5,1234.2,'Po Yee Street','磅巷石級 磅巷台阶'],
    ['herbs','高陞街藥材街','Ko Shing Street',-2470,964,'Ko Shing Street','高升街 高陞街 中藥材 中药材'],
    ['station','西營盤站','Sai Ying Pun Station',-2906,1059,'First Street','西营盘地铁站 港鐵 B1'],
    ['island-crest','縉城峰','Island Crest',-2795,1053,'First Street','缙城峰'],
    ['upton','維港峰','Upton',-3384,933,'Connaught Road West','维港峰 干諾道西180號'],
    ['westpoint','西港中心','Westpoint',-3114,877,'Connaught Road West','中聯辦 中联办 中央人民政府駐香港特別行政區聯絡辦公室']
  ];
  const sheung=[
    ['market','西港城','Western Market',-2047,973,'New Market Street','西港城 上環街市 愛德華紅磚'],
    ['shun-tak','信德中心','Shun Tak Centre',-1872,876,'Chung Kong Road','信德中心 招商局大廈 信德中心西座'],
    ['ferry','港澳碼頭','Hong Kong–Macau Ferry Terminal',-1895,868,'Chung Kong Road','港澳客輪碼頭 港澳码头 上環碼頭 港澳客运码头'],
    ['millennium','新紀元廣場','Grand Millennium Plaza',-1734.7,1125.15,'Wing Lok Street','新纪元广场 新紀元廣場低座'],
    ['cosco','中遠大廈','Cosco Tower',-1761,1124,'Wing Lok Street','中远大厦 新紀元廣場高座'],
    ['infinitus','無限極廣場','Infinitus Plaza',-1714,1054,'Rumsey Street','无限极广场 维德广场'],
    ['wing-on','永安中心','Wing On Centre',-1762,1063,'Des Voeux Road Central','永安百貨 永安百货'],
    ['civic','上環市政大廈','Sheung Wan Municipal Services Building',-2103,1119,"Queen's Road Central",'上环市政大厦 上環文娛中心 上环文娱中心 上環街市'],
    ['hollywood','荷李活商業中心','Hollywood Centre',-2252,1176,'Hollywood Road','荷李活商业中心 荷里活商业中心'],
    ['man-mo','文武廟','Man Mo Temple',-2030,1319,'Hollywood Road','文武庙 列聖宮 公所 荷李活道'],
    ['queens','帝后華庭','Queen’s Terrace',-2332,1005,'Queen Street','帝后华庭 皇后街'],
    ['hotel','荷李活道一尚酒店','Dash Living on Hollywood',-2280,1151,'Hollywood Road','中環麗柏酒店 中环丽柏酒店 Central Park Hotel 荷李活道263號'],
    ['tram','上環（西港城）電車總站','Western Market Tram Terminus',-1980,1013,'Des Voeux Road Central','上环电车总站 急庇利街 叮叮'],
    ['station','上環站','Sheung Wan Station',-1852,1069,'Hillier Street','上环站 上環港鐵站 地鐵'],
    ['antiques','摩羅上街・古玩市集','Upper Lascar Row',-2082,1204,'Lok Ku Road','摩罗街 摩囉上街 摩羅街 古董 古玩 Cat Street'],
    ['bonham','文咸東街・南北行','Bonham Strand',-2021,1090,'Bonham Strand','文咸东街 南北行 藥材 中藥'],
    ['seafood','永樂街・海味街','Wing Lok Street',-2120,990,'Wing Lok Street','永乐街 海味 乾海產 三角碼頭'],
    ['jervois','蘇杭街','Jervois Street',-1954,1182,'Jervois Street','苏杭街 金銀業貿易場'],
  ];
  const central=[
    ["cen-ifc2","國際金融中心二期","Two International Finance Centre",-1105.0,1185.0,"Finance Street","國金二期 IFC Two IFC 国际金融中心二期"],
    ["cen-ifc1","國際金融中心一期","One International Finance Centre",-1344.8,1205.4,"Harbour View Street","國金一期 One IFC"],
    ["cen-hsbc","滙豐總行大廈","HSBC Main Building",-1077.4,1739.1,"Queen's Road Central","匯豐總行 汇丰总行 HSBC"],
    ["cen-boc","中銀大廈","Bank of China Tower",-869.0,1853.3,"Queensway","中银大厦 Bank of China Tower"],
    ["cen-old-boc","中國銀行大廈","Bank of China Building",-1015.0,1750.2,"Bank Street","舊中銀 旧中国银行大厦"],
    ["cen-court","終審法院大樓","The Court of Final Appeal",-991.7,1663.7,"Jackson Road","旧立法会 终审法院"],
    ["cen-jardine","怡和大廈","Jardine House",-1117.6,1439.2,"Connaught Place","康樂大廈 怡和大厦"],
    ["cen-exchange","交易廣場","One Exchange Square",-1197.8,1390.9,"Connaught Road Central","港交所 香港交易所 交易广场"],
    ["cen-market","中環街市","Central Market",-1502.7,1326.0,"Jubilee Street","中环街市"],
    ["cen-post","郵政總局","General Post Office",-1076.8,1381.5,"Connaught Place","邮政总局"],
    ["cen-cityhall","香港大會堂","Hong Kong City Hall",-947.4,1531.2,"Edinburgh Place","香港大会堂"],
    ["cen-centre","中環中心","The Center",-1573.9,1260.9,"Queen's Road Central","中环中心"],
    ["cen-chartered","渣打銀行大廈","Standard Chartered Bank Building",-1131.8,1727.3,"Des Voeux Road Central","渣打银行"],
    ["cen-hangseng","恒生銀行總行大廈","Hang Seng Bank Headquarters",-1418.4,1261.0,"Des Voeux Road Central","恒生银行"],
    ["cen-garden-road","花園道三號","Champion Tower",-975.3,1944.7,"Garden Road","冠君大廈 Three Garden Road"],
    ["cen-aia","友邦金融中心","AIA Central",-841.9,1626.8,"Chater Road","AIA Central"],
    ["cen-fourseasons","香港四季酒店","Four Seasons Hotel",-1375.0,1037.4,"Finance Street","四季"],
    ["cen-pedder","畢打行","Pedder Building",-1341.8,1563.5,"Pedder Street","毕打行"],
    ["cen-cheung-kong","長江集團中心","Cheung Kong Center",-975.1,1822.5,"Queen's Road Central","长江集团中心"],
    ["cen-bank-america","美國銀行中心","Bank of America Tower",-727.4,1700.5,"Chater Road","美国银行中心"],
    ["cen-us-consulate","美國駐港總領事館（花園道）","Consulate General of the United States of America",-1173.4,1996.0,"Garden Road","美国领事馆"],
    ["cen-club","香港會所大廈","The Hong Kong Club Building",-921.4,1605.7,"Jackson Road","香港会所大厦"],
    ["cen-justice","律政中心（前中區政府合署）","Justice Place Main Wing",-1153.4,1885.7,"Lower Albert Road","律政中心"],
    ["cen-government-house","香港禮賓府（上亞厘畢道）","Government House",-1291.1,1925.3,"Upper Albert Road","礼宾府"],
    ["cen-princes","太子大廈","Prince's Building",-1116.8,1636.2,"Chater Road","太子大厦"],
    ["cen-york","約克大廈","York House",-1246.6,1709.4,"Ice House Street","约克大厦"],
    ["cen-chater","遮打大廈","Chater House",-1191.8,1524.4,"Chater Road","遮打大厦"],
    ["cen-alexandra","歷山大廈","Alexandra House",-1180.9,1605.8,"Chater Road","历山大厦"],
    ["cen-edinburgh","公爵大廈","Edinburgh Tower",-1269.3,1666.1,"Queen's Road Central","公爵大厦"],
    ["cen-gloucester","告羅士打大廈","Gloucester Tower",-1260.3,1604.9,"Pedder Street","告罗士打大厦"],
    ["cen-central-building","中建大廈","Central Building",-1309.2,1624.8,"Pedder Street","中建大厦"],
    ["cen-wheelock","會德豐大廈","Wheelock House",-1306.9,1549.6,"Pedder Street","会德丰大厦"],
    ["cen-man-yee","萬宜大廈","Man Yee Building",-1440.1,1375.3,"Des Voeux Road Central","万宜大厦"],
    ["cen-mandarin","香港文華東方酒店","Mandarin Oriental Hotel",-1093.3,1557.5,"Connaught Road Central","文华东方"],
    ["cen-murray","香港美利酒店","The Murray, Hong Kong, a Niccolo Hotel",-1020.0,1983.9,"Cotton Tree Drive","The Murray"],
    ["cen-st-joseph","聖若瑟書院","St. Joseph's College",-1158.7,2134.7,"Kennedy Road","圣若瑟书院"],
    ["cen-st-pauls","聖保羅男女中學","St. Paul's Co-educational College",-1243.7,2256.8,"Macdonnell Road","圣保罗男女中学"],
    ["cen-st-john","聖約翰座堂","St. John's Cathedral",-1065.2,1907.9,"Garden Road","圣约翰座堂"],
    ["cen-bishop","會督府","The Bishop's House",-1440.1,1765.5,"Lower Albert Road","会督府"],
    ["cen-st-paul-church","聖保羅堂","St. Paul's Church (Episcopal)",-1497.5,1800.6,"Glenealy","圣保罗堂"],
    ["cen-cathedral","聖母無原罪主教座堂","Cathedral of The Immaculate Conception Catholic Diocese of Hong Kong",-1662.0,1858.8,"Caine Road","圣母无原罪主教座堂"],
    ["cen-scientist","基督科學教會香港第一分會","First Church of Christ Scientist HongKong",-1270.8,2289.6,"Macdonnell Road","基督科学教会"],
    ["cen-dairy","舊牛奶公司倉庫・藝穗會","Fringe Club",-1469.9,1745.2,"Lower Albert Road","旧牛奶公司仓库"],
    ["cen-flagstaff","前駐港英軍總司令官邸・茶具文物館","Flagstaff House Museum of Tea Ware",-768.6,1958.5,"Cotton Tree Drive","前准将官邸 旗杆屋"],
    ["cen-arts","香港視覺藝術中心","Hong Kong Visual Arts Centre",-1095.5,2132.4,"Kennedy Road","香港视觉艺术中心"],
    ["cen-registry","紅棉路婚姻登記處","Cotton Tree Drive Marriage Registry",-935.5,2054.2,"Cotton Tree Drive","红棉路婚姻登记处"],
    ["cen-tai-kwun","大館・前中區警署","Police Headquarters Block",-1635.7,1573.3,"Hollywood Road","大馆 Tai Kwun"],
    ["cen-pier-2","中環二號碼頭","Central Pier No.2",-1380.2,843.6,"Man Kwong Street","中环码头"],
    ["cen-maritime","香港海事博物館・八號碼頭","Central Pier No.8",-815.0,1024.5,"Man Kwong Street","香港海事博物馆"],
    ["cen-star","中環天星碼頭・七號碼頭","Central Pier No.7",-904.8,985.0,"Man Kwong Street","天星小輪 中环天星码头"],
    ["cen-wheel","香港摩天輪","Hong Kong Observation Wheel",-852,1176,"Man Kwong Street","摩天轮"],
    ["cen-hk-station","香港站・國際金融中心商場","Hong Kong Station · IFC Mall",-1184,1288,"Harbour View Street","機場快綫 香港站"],
    ["cen-central-station","中環站・畢打街","Central Station · Pedder Street",-1293,1550,"Pedder Street","中环站"],
    ["cen-lkf","蘭桂坊・德己立街","Lan Kwai Fong · D’Aguilar Street",-1487,1674,"D'Aguilar Street","兰桂坊 酒吧街"],
    ["cen-pottinger","砵典乍街石板街","Pottinger Street Steps",-1535,1485,"Stanley Street","砵甸乍街 石板街"],
    ["cen-li-yuen","利源東街","Li Yuen Street East",-1400,1460,"Queen's Road Central","利源东街"],
    ["cen-statue","皇后像廣場","Statue Square",-1063,1632,"Chater Road","皇后像广场"],
    ["cen-cenotaph","和平紀念碑","The Cenotaph",-971,1591,"Jackson Road","和平纪念碑"],
    ["cen-chater-garden","遮打花園","Chater Garden",-892,1723,"Chater Road","遮打花园"],
    ["cen-botanic","香港動植物公園","Hong Kong Zoological and Botanical Gardens",-1460,2015,"Albany Road","香港动植物公园"],
    ["cen-hk-park","香港公園（紅棉路）","Hong Kong Park",-914,2026,"Cotton Tree Drive","香港公园"],
    ["cen-peak-tram","山頂纜車花園道總站","Peak Tram Lower Terminus",-1096,2021,"Tramway Lane","山顶缆车"],
    ["cen-landmark","置地廣場","The Landmark",-1243,1634,"Pedder Street","置地广场"],
    ["cen-landmark-mo","置地文華東方酒店","The Landmark Mandarin Oriental",-1250,1690,"Queen's Road Central","置地文华东方酒店"],
    ["cen-union","香港佑寧堂","Union Church",-1217,2203,"Kennedy Road","佑宁堂"],
    ["cen-chapel","嘉諾撒仁愛女修會教堂","Canossian Missions Chapel",-1762,1768,"Caine Road","圣心教堂"],
    ["cen-hollywood","荷李活道・大館","Hollywood Road",-1640,1567,"Hollywood Road","荷里活道"],
    ["cen-queens","皇后大道中・畢打街","Queen’s Road Central",-1297,1650,"Queen's Road Central","皇后大道中"]
  ];
  const admiralty=[
    ["adm-station", "金鐘站・德立街", "Admiralty Station", -546.9, 1884.2, "Drake Street", "金钟站 港铁 港鐵 德立街 海富中心"],
    ["adm-plaza", "金鐘廊", "Queensway Plaza", -561.4, 1890.2, "Drake Street", "金钟廊"],
    ["adm-pacific", "太古廣場一、二座・四樓平台", "Pacific Place · Level 4", -466.4, 2058.6, "Pacific Place Drive", "太古广场 柏暉徑 柏晖径 Pacific Place One Two 太古廣場二座"],
    ["adm-marriott", "香港JW萬豪酒店・太古廣場平台", "JW Marriott Hotel Hong Kong", -430.0, 2078.2, "Pacific Place Drive", "万豪酒店 萬豪"],
    ["adm-conrad", "香港港麗酒店", "Conrad Hong Kong", -503.2, 2159.7, "Supreme Court Road", "港丽酒店"],
    ["adm-island-shangri", "港島香格里拉大酒店", "Island Shangri-La", -598.4, 2126.0, "Supreme Court Road", "港岛香格里拉"],
    ["adm-upperhouse", "奕居", "The Upper House", -446.6, 2076.0, "Pacific Place Drive", "太古廣場酒店"],
    ["adm-lippo", "力寶中心", "Lippo Centre", -637, 1850, "Drake Street", "力宝中心 雙塔"],
    ["adm-admiralty-centre", "海富中心", "Admiralty Centre", -496.4, 1815.2, "Harcourt Road", "海富中心 海富中心一座 海富中心二座"],
    ["adm-united", "統一中心", "United Centre", -477.8, 1895.6, "Drake Street", "统一中心"],
    ["adm-gold", "遠東金融中心", "Far East Finance Centre", -596.0, 1748.5, "Harcourt Road", "远东金融中心 金色大厦"],
    ["adm-fairmont", "東昌大廈", "Fairmont House", -739.0, 1797.7, "Cotton Tree Drive", "东昌大厦"],
    ["adm-citic", "中信大廈", "CITIC Tower", -267.6, 1671.3, "Lung Wui Road", "中信大厦"],
    ["adm-court", "高等法院", "High Court", -682.3, 2017.8, "Supreme Court Road", "最高法院 香港高等法院 高院"],
    ["adm-offices", "金鐘道政府合署", "Queensway Government Offices", -650.5, 2044.2, "Supreme Court Road", "金钟道政府合署"],
    ["adm-tamar", "政府總部（添美道）", "Central Government Offices · Tim Mei Avenue", -350.0, 1703.5, "Tim Mei Avenue", "添马 政府总部 添馬艦"],
    ["adm-legco", "立法會綜合大樓（立法會道）", "Legislative Council Complex", -320.2, 1575.5, "Legislative Council Road", "立法会综合大楼"],
    ["adm-tamar-park", "添馬公園", "Tamar Park", -459.7, 1513.8, "Lung Wo Road", "添马公园 海滨"],
    ["adm-harcourt-garden", "夏慤花園", "Harcourt Garden", -424.4, 1917.2, "Rodney Street", "夏悫花园 夏愨花园 金鐘二橋"],
    ["adm-greenhouse", "霍士傑溫室・香港公園", "Forsgate Conservatory · Hong Kong Park", -914.6, 1974.4, "Cotton Tree Drive", "霍士杰温室 香港公园"],
    ["adm-asia-society", "亞洲協會香港中心", "Asia Society Hong Kong Center", -489.9, 2178.8, "Justice Drive", "亚洲协会香港中心 正义道"],
    ["adm-british-council", "英國文化協會", "British Council", -565.6, 2145.7, "Supreme Court Road", "英国文化协会"],
    ["adm-consulate", "英國駐香港總領事館（法院道）", "British Consulate-General · Supreme Court Road", -535.0, 2148.3, "Supreme Court Road", "英国驻香港总领事馆"],
    ["adm-fire", "中區消防局（紅棉路）", "Central Fire Station", -886.0, 1950.1, "Cotton Tree Drive", "中区消防局 红棉路"],
    ["adm-stjohn", "聖約翰大廈", "St. John’s Building", -1106.5, 2003.8, "Garden Road", "圣约翰大厦 山頂纜車"],
    ["adm-arsenal", "金鐘道・軍器廠街", "Queensway at Arsenal Street", -158.7, 2005.9, "Arsenal Street", "军器厂街 金钟道 莊士敦道"],
    ["adm-kennedy", "堅尼地道・香港公園", "Kennedy Road · Hong Kong Park", -676.7, 2229.2, "Kennedy Road", "坚尼地道 香港公园南面"],
    ["adm-rodney", "金鐘・樂禮街", "Rodney Street", -422.1, 1910.3, "Rodney Street", "乐礼街 金鐘站"],
    ["adm-tram", "金鐘站電車站", "Admiralty MTR Tram Stop", -547.1, 1949.5, "Queensway", "金钟站电车站 叮叮 35E 64W"]
  ];
  // Coordinates mark public road approaches to hillside buildings and foot-only links.
  const midLevels=[
    ['ml-university','香港大學本部大樓（般咸道）','HKU Main Building · Bonham Road',-3315.3,1246.2,'Bonham Road','香港大学 本部校园 港大 HKU Main Campus'],
    ['ml-museum','孫中山紀念館・甘棠第','Dr Sun Yat-sen Museum · Kom Tong Hall',-1970.8,1532.8,'Castle Road','孙中山纪念馆 卫城道 甘棠第'],
    ['ml-caritas','明愛大廈（徐誠斌學院堅道舊址）','Caritas House · former Francis Hsu College campus',-1616.6,1887.7,'Caine Road','明爱徐诚斌学院 明爱大厦 堅道11號'],
    ['ml-school','舊英童學校（堅尼地道）','Former British School · Kennedy Road',-1126.6,2183.6,'Kennedy Road','旧英童学校 前任行政長官辦公室'],
    ['ml-escalator','中環至半山自動扶梯（干德道入口）','Mid-Levels Escalator · Conduit Road',-1992.1,1885.8,'Conduit Road','些利街 中环至半山自动扶梯系统 中環至半山自動扶梯系統 扶手電梯'],
    ['ml-tram-kennedy','山頂纜車堅尼地道站','Peak Tram · Kennedy Road',-1240.0,2179.1,'Kennedy Road','山顶缆车 坚尼地道站'],
    ['ml-tram-macdonnell','山頂纜車麥當勞道站','Peak Tram · MacDonnell Road',-1290.8,2285.7,'Macdonnell Road','山顶缆车 麦当劳道站'],
    ['ml-tram-may','山頂纜車梅道站','Peak Tram · May Road',-1436.7,2473.2,'May Road','山顶缆车 梅道站'],
    ['ml-gap','馬己仙峽','Magazine Gap',-465.5,2959.4,'Magazine Gap Road','马己仙峡 山坳 馬己仙峽道'],
    ['ml-bowen','寶雲道・波老道','Bowen Road at Borrett Road',-765.2,2346.0,'Bowen Road','宝云道 波老道 步行徑入口'],
    ['ml-tregunter','地利根德閣','Tregunter Towers',-1859.0,2348.1,'Tregunter Path','地利根德阁 中半山'],
    ['ml-island-school','港島中學','Island School',-676.7,2420.4,'Borrett Road','港岛中学 波老道'],
    ['ml-mosque','摩羅廟交加街','Mosque Junction',-1882.2,1828.3,'Mosque Junction','摩罗庙交加街 摩罗庙街']
  ];
  const points=[...midLevels,...admiralty,...central,...sheung.map(s=>['sw-'+s[0],...s.slice(1)]),...sites.map(s=>['kdt-'+s[0],...s.slice(1)]),...east.map(s=>['stt-'+s[0],...s.slice(1)]),...sai.map(s=>['syp-'+s[0],...s.slice(1)])];
  return {places:points.map(([id,n,en,x,z,street])=>[id,n,en,114.17+x/103055,22.296-z/110741,street]),
    region:{key:'region:sai-wan',kind:'district',name:'西環',en:'Western District',alias:'西环 西區 西区 Sai Wan Navy Bay West Point Western',x:-3790,z:1300,extent:[-5460,530,-2220,2010]},
    aliases:Object.fromEntries(points.map(s=>[s[0],s[6]])),
    districts:[['西半山','Mid-Levels West',-2580,1580,'半山區 半山区 西半山 Mid Levels 港島 中西區'],['中半山','Mid-Levels Central',-1275,2385,'半山區 半山区 中半山 Mid Levels 港島 中西區'],['金鐘','Admiralty',-510,1900,'金钟 添馬 添马 Tamar 港島 中西區'],['中環','Central',-1210,1560,'中环 中區 Central District 港島 金融區'],['上環','Sheung Wan',-2025,1050,'上环 港島 香港島 中西區'],['堅尼地城','Kennedy Town',-4420,1540,'坚尼地城 堅彌地城 港島 香港島 中西區'],
      ['西營盤','Sai Ying Pun',-2855,1080,'西营盘 港島 香港島 中西區 半山 西營盤北'],
      ['石塘咀','Shek Tong Tsui',-3490,1040,'石塘嘴 Belcher Point 港島 香港島 中西區']],
    districtAt(x,z){
      if(!HKKennedyTown.onIsland(x,z))return null;
      if(HKSanPoKong.contains(HKKennedyTown.midLevels,x,z))
        return x < -1680 ? ['西半山','MID-LEVELS WEST'] : ['中半山','MID-LEVELS CENTRAL'];
      // The boundary turns southwest along Cotton Tree Drive and Hong Kong Park.
      const cottonTree=-645-Math.max(0,Math.min(530,z-1660))*.56;
      if(x>cottonTree && z>1260)return ['金鐘','ADMIRALTY'];
      const aberdeen=-1515-Math.max(0,Math.min(420,z-1195))*.86;
      if(x>aberdeen||x> -1945&&z>1745)return ['中環','CENTRAL'];
      const wilmer=z<820?-2325:-2594+Math.max(0,z-1030)*.60;
      if(x>wilmer)return ['上環','SHEUNG WAN'];
      const waterStreet=-3243+Math.max(-30,Math.min(95,(z-850)*.25));
      if(x>waterStreet)return ['西營盤','SAI YING PUN'];
      const seam=-3995+Math.max(-120,Math.min(140,(z-1170)*.75));
      return x>seam?['石塘咀','SHEK TONG TSUI']:['堅尼地城','KENNEDY TOWN'];
    }};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[15,"西營盤・第一街","第一街","First Street",-2837.6,1053.3,"kdt33871995",[3,58.25,1,2.97]],[10,"石塘咀・干諾道西188號","干諾道西188號","Connaught Road West",-3540,975,"kdt89915795",[1,26.3,1,2.97],'crossHarbour'],[6,"堅尼地城・加多近街","加多近街","Cadogan Street",-4517.5,1568.7,"kdt26723817",[5,62.3,1,6],'crossHarbour'],[11,"堅尼地城・爹核士街","爹核士街","Davis Street",-4477.4,1373.7,"kdt26723834",[2,57.5,1,2.97]],[21,"堅尼地城・北街","北街","North Street",-4209.5,1497.7,"kdt26723866",[2,21.5,1,2.97]]]);
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[18,"上環・港澳碼頭","港澳碼頭","Chung Kong Road",-1879.6,905.1,"kdt26305540",[3,82.3,1,2.97]],[22,"上環・皇后街","皇后街","Queen Street",-2331.6,1005.2,"kdt148228867",[3,54.3,1,4.5]],[24,"上環・林士街","林士街","Rumsey Street",-1709.6,1055.1,"kdt26304559",[1,20.7,1,4.5]]]);
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[4,"中環・六號碼頭","六號碼頭","Man Kwong Street",-994.6,1026,"kdt253372588",[1,26.3,1,4.5]],[5,"中環・天星碼頭","天星碼頭","Man Kwong Street",-867.6,1096.9,"kdt960155310",[1,24.7,1,4.5]],[7,"中環・二號碼頭","二號碼頭","Man Kwong Street",-1355.6,921,"kdt248056219",[2,77.5,1,4.5]],[9,"中環・遮打道","遮打道","Chater Road",-1163.5,1584,"kdt995099065",[1,5.5,1,4.5]],[12,"中環・畢打街","畢打街","Pedder Street",-1294.5,1583,"kdt148461516",[2,6.3,1,7.54]],[13,"中環・愛丁堡廣場","愛丁堡廣場","Edinburgh Place",-961.5,1412,"kdt1511996744",[1,31.9,1,2.97]],[16,"中環・港景街","港景街","Harbour View Street",-1194.6,1301,"kdt26305050",[3,17.5,1,2.97]],[19,"中環・山頂纜車站","山頂纜車站","Tramway Lane",-1092.6,2025.2,"kdt42255303",[8,7.1,-1,4.7]]]);
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[1,"金鐘・金鐘站一號","金鐘站一號","Admiralty Station Taxi Lane",-549.5,1865,"kdt47117722",[1,30.3,1,0]],[2,"金鐘・金鐘站二號","金鐘站二號","Admiralty Station Taxi Lane",-556.5,1869,"kdt88822733",[5,17.5,1,0]],[20,"金鐘・龍匯道","龍匯道","Lung Wui Road",-272.5,1674.9,"kdt837528372",[2,38.3,1,4.5]]]);
