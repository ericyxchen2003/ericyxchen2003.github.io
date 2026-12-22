// North Point. Shared rooms atlas and two cell-local LODs, no per-building textures.
window.HKNorthPoint=(()=>{
  'use strict';
  const {shell,faces,cap}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const {beam}=HKWestRidges;
  const stone='#d9cfb9',cream='#f2e7cc',jade='#26645a',glass='#354f5c',red='#98352b',gold='#d9ac5c';
  const lots=new Map();
  function group(type,ids){for(const id of ids)lots.set(id,type)}
  group('theatre',[14427345]);
  group('brick',[14257064,14257066,14257065]);
  group('gallery',[14286049,14286019]);
  group('pier',[14055456,14150078]);
  group('hall',[14232992,14254254]);
  group('college',[14063577,14063516,14055729,14167121,14167122,14252919,14234110,14007180,14041631,14083097,14005732,14236676,14247441]);
  group('office',[14077934,14165436,14235887,14085558,14234076,14087189,14254035,14236863]);
  group('mall',[14114174,14292459,14292460,14292461,14081983,14229357]);
  group('market',[14007294,14068946,14069008,14069069,14069003,14069071,14069005,14069007,14069009,14069070,14069002,14186211,14186419,14186421,14185988,14186418,14185997,14185998,14186219,14007182,14116591,14312532,14234044,14074886,14055984,14055982,14253513,14055983,14234719,14232995]);
  // Tsat Tsz Mui uses the same streamed shell as North Point. Individual
  // podiums and towers have different surveyed base elevations.
  group('wetHall',[14073206]);
  group('clinic',[14131360]);
  group('model',[14099019,14099054,14113258,14248171,14248365]);
  group('post',[14113126]);
  group('chapel',[14078230]);
  group('harbour',[14236860,14099480,14082116,14255868]);
  group('youth',[14248364]);
  group('mtr',[14149007]);
  group('methodist',[14061527,14234508,14263777,14113189]);
  group('fit',[14114173]);
  group('victoria',[14256496,14172878]);
  group('wealth',[14234500,14264164,14263782,14263779,14264159,14264155]);
  group('healthy',[14060080,14081939,14263771,14256055,14263591,14263770,14255874,14256047,14256050]);
  group('village',[14173106,14173110,14173104,14173105,14173107,14173109,14173108]);
  // Estates retain individual surveyed plans, setbacks and roof heights.
  for(const b of HKKennedyTown.buildings){
    if(b.p[0][0]<2250||b.p[0][1]>1610)continue;
    if(/^健威花園.*座$/.test(b.n))lots.set(b.id,'gardens');
    if(/^和富中心第.*座$/.test(b.n))lots.set(b.id,'wharf');
    if(/^城市花園第.*座$/.test(b.n))lots.set(b.id,'garden');
    if(/^(寶馬山花園|港運城|海璇).*座$/.test(b.n))lots.set(b.id,'hill');
  }
  // Quarry Bay. Keep separate survey volumes for the five connected blocks,
  // the retail decks and the residences that start above the decks.
  group('tenement',[14337335,14337340,14337336,14337438,14337338,14229155]);
  group('woodside',[14298763]);
  group('place',[14311894,14272006,14021621,14101353,14234956,14135581,14101291,14234957,14022100,14292609,14292205,14060145,14114233,14101354,14235128]);
  group('civic',[14086488,14232491,14255829]);
  group('campus',[14022127,14022128,14047302,14047816,14099304,14247830,14047184,14005570,14005571]);
  group('station',[14084097,14083865,14047120,14093430]);
  group('plaza',[14090935,14058060,14171217,14170744]);
  group('quarryMall',[14083035,14082878]);
  group('east',[14235134,14238019,14241363,14289218,14289219,14170962,14171218]);
  group('fireboat',[14057697]);
  group('kornhill',[14255649,14254014,14254016]);
  for(const b of HKKennedyTown.buildings){
    const [x,z]=b.p[0];
    if(x<4058||z>1940)continue;
    if(/^康怡花園.座$/.test(b.n))lots.set(b.id,'kornhill');
    if(/^康山花園第.+座$/.test(b.n))lots.set(b.id,'kornhillGardens');
    if(/^南豐新邨第.+座$/.test(b.n))lots.set(b.id,'nanFung');
    if(x>4510&&x<5350&&z<1350&&b.top>55&&/^..閣$/.test(b.n))
      lots.set(b.id,/^[山星天宮安]$/.test(b.n[1])?'taikoo':'seaview');
  }
  // Sai Wan Ho. Retain the survey's split podia, internal courts and PTI aisle.
  group('taiOn',[14254227]);
  group('arcade',[14264657]);
  group('archive',[14083873]);
  group('civic',[14094113]);
  group('promenade',[14096587,14095891,14093577,14095739,14014686]);
  group('terminal',[14229154]);
  group('seasons',[14255828,14254021,14256011,14254013]);
  group('seasonsBase',[14229355]);
  group('waterfront',[14256707,14234972,14235940,14229361]);
  group('ferry',[14211152]);
  group('courts',[14229362,14255647]);
  group('marine',[14083819,14083825]);
  group('district',[14292418,14247069,14263426,14083818,14234726]);
  group('fire',[14065859,14065865]);
  group('estateMall',[14255851,14289395]);
  group('hillEstate',[14065553,14304228,14065609,14065480,14065545,14049819,14180135,14064463,
    14141881,14052904,14064400,14073010,14073073,14073075,14179445,14179750,14093952,
    14093942,14093986,14045571]);
  group('leiKing',[14263785,14265282,14265285,14265484,14263223,14263221,14263419,
    14263423,14255638,14263615,14263614,14263427,14256688,14255827,14258980,14255831,14256012]);
  // Shau Kei Wan and the Island side of Lei Yue Mun.
  group('aldrich',[14047882, 14048487, 14099461, 14177717, 14178369, 14254266, 14255465, 14255848, 14256036, 14256238]);
  group('barracks',[14049820, 14057659, 14057662, 14066283, 14066288, 14092907, 14094048, 14094049, 14109147, 14109250, 14109313, 14141663, 14178900, 14179745, 14179911, 14179941, 14180534, 14180539]);
  group('bayCivic',[14047246, 14091051, 14247643, 14249571, 14259672, 14305214]);
  group('coastal',[14045024, 14046794, 14047241, 14048498, 14254233]);
  group('eastStreet',[14046146, 14047949, 14082936, 14082938, 14089897, 14092912, 14092962, 14092966, 14092967, 14094041, 14094044, 14094075, 14095841, 14141667, 14163798, 14170187, 14175313, 14175743, 14175745, 14176841, 14176882, 14178159, 14178363, 14178367, 14178572, 14178794, 14178835, 14179107, 14179935, 14180136, 14180138, 14230424, 14232311, 14233062, 14234079, 14234564, 14234782, 14238277, 14255072, 14255663, 14255669, 14256068, 14256221, 14265034, 14268202, 14308570, 14316732, 14321008]);
  group('fishHall',[14047604, 14098675, 14155515]);
  group('health',[14317487, 14323546, 14323554, 14323718, 14326198]);
  group('mingWah',[14069327, 14175318, 14253444, 14275831, 14275878, 14281827, 14326196]);
  group('oiTung',[14049139, 14090862, 14255675, 14256032, 14256219, 14256222]);
  group('print',[14045552, 14231780, 14232488, 14232864, 14254019, 14256024, 14258136, 14281590, 14281591, 14281695, 14326561]);
  group('schoolBay',[14045632, 14049135, 14099466, 14287819, 14320194]);
  group('shrine',[14049140, 14142095, 14173173]);
  // Chai Wan basin and the residential decks above the Island Line depot.
  group('hengTower',[14175540, 14049770, 14073610, 14073670, 14073671, 14073672, 14073706, 14073707, 14073711, 14073716, 14073717, 14073770, 14073771, 14073772, 14073773, 14073774, 14073828, 14073829, 14073839, 14073841, 14089318, 14089319, 14089320, 14089367, 14089375, 14089376, 14177255, 14177283, 14234022, 14254320, 14254530, 14254533, 14254542, 14254723, 14254724, 14254727, 14254921, 14254922, 14255117, 14255122, 14255126, 14255524, 14255528, 14255530, 14255722, 14255723, 14255724, 14255725, 14255918]);
  group('jadeTower',[14118993, 14119175, 14120381, 14329691, 14093998, 14119986, 14179660, 14179661, 14179663, 14254295, 14254297, 14254497, 14254500, 14254502, 14254505, 14254889, 14254891, 14254897, 14255105, 14255106, 14255107, 14255109, 14255112, 14337457, 14337460, 14337593]);
  group('cwWorks',[14007025, 14254074, 14063246, 14232601, 14172869, 14007745, 14063247, 14063248, 14063249, 14107461, 14119793, 14230582, 14230930, 14233647, 14233845, 14235917, 14236139, 14236148, 14236349, 14254071, 14254073, 14254075, 14254290, 14254293, 14323703, 14337230, 14337231, 14230934, 14242334, 14306113]);
  group('cwBus',[14258275, 14297065, 14297066]);
  group('cwClinic',[14253849, 14304966, 14094845, 14254064, 14238889]);
  group('cwCivic',[14094846, 14236492, 14255303, 14112432, 14227656, 14244377, 14234738, 14258993, 14296423, 14231306]);
  group('cwRail',[14044536, 14093471, 14264664, 14265035, 14092999, 14093153]);
  group('cwArcade',[14233353, 14297797, 14120514, 14233830]);
  group('paradise',[14073609, 14142300]);
  group('lawUk',[14120042]);
  group('ySquare',[14173160]);
  group('wahHa',[14306611]);
  group('resortTower',[14055851, 14055853, 14101134, 14101690, 14101697, 14106779, 14225404, 14225426]);
  group('resortBase',[14233648]);
  group('siuMall',[14006095, 14106930, 14226360, 14247196]);
  group('siuCollege',[14006099, 14006100, 14225138, 14225491, 14225870, 14269698, 14337354, 14337356, 14337358, 14337359, 14337459, 14337464, 14337468]);
  group('estateTower',[14006101, 14006151, 14006157, 14092516, 14092517, 14092522, 14092530, 14093043, 14093374, 14093377, 14120516, 14135572]);
  group('fullTower',[14006148, 14006156, 14006207, 14006208, 14006209, 14092518, 14092989, 14092990, 14093045, 14093376, 14120569]);
  group('cheerTower',[14006152, 14006153, 14006158, 14092511, 14092995, 14253372, 14253373, 14253374]);
  group('siuCivic',[14006393]);
  group('harmonyTower',[14055775, 14055850, 14055852, 14055854, 14055981, 14078485, 14078620, 14234103]);
  group('cwWorks',[14078692, 14247011]);
  group('cwClinic',[14296304]);
  const eastFront={"14046146": 1, "14047949": 1, "14082936": 1, "14082938": 1, "14089897": 1, "14092912": 1, "14092962": -1, "14092966": -1, "14092967": -1, "14094041": 1, "14094044": 1, "14094075": 1, "14095841": -1, "14141667": -1, "14163798": -1, "14170187": 1, "14175313": -1, "14175743": -1, "14175745": -1, "14176841": 1, "14176882": -1, "14178159": -1, "14178363": -1, "14178367": -1, "14178572": -1, "14178794": -1, "14178835": -1, "14179107": 1, "14179935": 1, "14180136": -1, "14180138": 1, "14230424": -1, "14232311": 1, "14233062": 1, "14234079": 1, "14234564": -1, "14234782": -1, "14238277": 1, "14255072": -1, "14255663": 1, "14255669": 1, "14256068": -1, "14256221": -1, "14265034": -1, "14268202": 1, "14308570": 1, "14316732": -1, "14321008": 1};
  const owns=id=>lots.has(id);
  const chaiFront={
    14006393:[8159, 3613],
    14106930:[8169, 3646],
    14296304:[8124, 3558],
    14247196:[8366, 3689],
    14337354:[8227, 3409],
    14337356:[8354, 3496],
    14006099:[8185, 3452],
    14006100:[8287, 3566],
    14337468:[8399, 3648],
    14269698:[8449, 3559],

    14120042:[6754,3544],
    14173160:[6874,3600],
    14306611:[6810,3450],
    14093471:[6850,3499],
    14044536:[7235,2101],
    14233353:[6825,3547],
    14073609:[7294,2171],
    14142300:[7166,2024],
    14253849:[6800,3050],
    14094846:[6750,3026],
    14297797:[7065,3625],
    14120514:[6758,3640],
    14233830:[6699,3310],
    14236492:[7200,3410],
    14112432:[7213,3660],
    14255303:[7213,3670],
    14227656:[7270,3460],
    14244377:[7298,2694],
    14258275:[7280,2799],
    14297065:[7540,2543],
    14007025:[7540,3075],
    14254074:[7540,3122],
    14296423:[7530,2695],
    14231306:[7850,3350],
  };
  const names={
    14006393:['小西灣綜合大樓', 'SIU SAI WAN COMPLEX'],
    14106930:['小西灣廣場', 'SIU SAI WAN PLAZA'],
    14296304:['小西灣康健綜合大樓', 'SIU SAI WAN HEALTH COMPLEX'],
    14247196:['富景商場', 'FULLVIEW SHOPPING CENTRE'],
    14337354:['漢華中學', 'HON WAH COLLEGE'],
    14337356:['福建中學', 'FUKIEN SECONDARY SCHOOL'],
    14006099:['中華基金中學', 'CHINESE FOUNDATION SECONDARY SCHOOL'],
    14006100:['培僑小學', 'PUI KIU PRIMARY SCHOOL'],
    14337468:['嶺南衡怡紀念中學', 'LINGNAN HANG YEE'],
    14269698:['衛理中學', 'THE METHODIST CHURCH HK WESLEY COLLEGE'],

    14120042:['羅屋民俗館','LAW UK FOLK MUSEUM'],
    14173160:['青年廣場','YOUTH SQUARE'],
    14306611:['華廈邨・華欣樓','WAH HA ESTATE'],
    14093471:['柴灣站','CHAI WAN STATION'],
    14044536:['杏花邨站','HENG FA CHUEN STATION'],
    14233353:['新翠商場','NEW JADE SHOPPING ARCADE'],
    14073609:['杏花新城・東翼','PARADISE MALL EAST'],
    14142300:['杏花新城・西翼','PARADISE MALL WEST'],
    14253849:['東區尤德夫人那打素醫院','PAMELA YOUDE NETHERSOLE EASTERN HOSPITAL'],
    14094846:['柴灣警署','CHAI WAN POLICE STATION'],
    14297797:['環翠商場','WAN TSUI SHOPPING CENTRE'],
    14120514:['興華廣場','HING WAH PLAZA'],
    14233830:['康翠臺商場','GREENWOOD TERRACE'],
    14236492:['柴灣體育館','CHAI WAN SPORTS CENTRE'],
    14112432:['柴灣街市','CHAI WAN MARKET'],
    14255303:['柴灣市政大廈','MUNICIPAL SERVICES BUILDING'],
    14227656:['漁灣街市','YUE WAN MARKET'],
    14244377:['香港專業教育學院・柴灣','IVE CHAI WAN'],
    14258275:['城巴柴灣車廠','CITYBUS CHAI WAN DEPOT'],
    14297065:['城巴創富道車廠','CITYBUS CHONG FU ROAD DEPOT'],
    14007025:['柴灣工業城・第二期','CHAI WAN INDUSTRIAL CITY II'],
    14254074:['柴灣工業城・第一期','CHAI WAN INDUSTRIAL CITY I'],
    14296423:['柴灣政府綜合大樓','CHAI WAN GOVERNMENT COMPLEX'],
    14231306:['柴灣游泳池','CHAI WAN SWIMMING POOL'],
    14173173:['天后古廟','TIN HAU TEMPLE'],14049140:['譚公廟','TAM KUNG TEMPLE'],14142095:['城隍廟','SHING WONG TEMPLE'],
    14155515:['筲箕灣魚類批發市場','SHAU KEI WAN WHOLESALE FISH MARKET'],
    14254233:['香港抗戰及海防博物館','MUSEUM OF COASTAL DEFENCE'],14047241:['鯉魚門渡口砲台','LYEMUN PASS BATTERY'],
    14091051:['愛秩序灣綜合服務大樓','ALDRICH BAY INTEGRATED SERVICES BUILDING'],
    14047246:['愛東商場','OI TUNG SHOPPING CENTRE'],14247643:['愛秩序灣社區會堂','ALDRICH BAY COMMUNITY HALL'],
    14305214:['筲箕灣街市','SHAU KEI WAN MARKET'],14259672:['筲箕灣中心','SHAU KEI WAN CENTRE'],
    14249571:['筲箕灣消防局','SHAU KEI WAN FIRE STATION'],14045632:['筲箕灣官立小學','SHAU KEI WAN GOVERNMENT PRIMARY SCHOOL'],
    14099466:['筲箕灣崇真學校','SHAU KEI WAN TSUNG TSIN SCHOOL'],14049135:['愛秩序灣官立小學','ALDRICH BAY GOVERNMENT PRIMARY SCHOOL'],
    14320194:['慈幼英文學校','SALESIAN ENGLISH SCHOOL'],14287819:['筲箕灣東官立中學','SHAU KEI WAN EAST GOVERNMENT SECONDARY SCHOOL'],
    14281590:['聯昇工貿中心','LUEN SHING CENTRE'],14281695:['新高聲工業大廈','SUN KONG INDUSTRIAL BUILDING'],
    14323718:['養和東區醫療中心','HKSH EASTERN MEDICAL CENTRE'],14323554:['養和東區大樓','HKSH EASTERN BUILDING'],
    14045552:['合隆工廠大廈','HOP LUNG FACTORY BUILDING'],14069327:['明華大廈','MING WAH DAI HA'],
    14264657:['太安樓','TAI ON BUILDING'],14083873:['香港電影資料館','HONG KONG FILM ARCHIVE'],
    14094113:['西灣河文娛中心','SAI WAN HO CIVIC CENTRE'],14211152:['西灣河碼頭','SAI WAN HO FERRY PIER'],
    14229154:['嘉亨灣','GRAND PROMENADE'],14229355:['逸濤灣','LES SAISONS'],
    14229362:['東區法院大樓','EASTERN LAW COURTS BUILDING'],14083825:['水警總區總部','MARINE REGIONAL HQ'],
    14292418:['西灣河綜合大樓','SAI WAN HO COMPLEX'],14247069:['西灣河健康中心','SAI WAN HO HEALTH CENTRE'],
    14263426:['韓國國際學校','KOREAN INTERNATIONAL SCHOOL'],14234726:['明愛樂義學校','CARITAS LOK YI SCHOOL'],
    14065859:['西灣河消防局','SAI WAN HO FIRE STATION'],14065865:['西灣河救護站','AMBULANCE DEPOT'],
    14255851:['興東商場','HING TUNG'],14289395:['耀東商場','YIU TUNG'],
    14084097:['鰂魚涌站','QUARRY BAY'],14093430:['太古站','TAI KOO'],
    14337438:['益昌大廈','YICK CHEONG'],14337336:['福昌樓','FOOK CHEONG'],14337338:['益發大廈','YICK FAT'],
    14060145:['太古坊・糖廠街','TAIKOO PLACE'],14311894:['太古坊二座','TWO TAIKOO PLACE'],
    14272006:['太古坊一座','ONE TAIKOO PLACE'],14021621:['港島東中心','ONE ISLAND EAST'],
    14086488:['鰂魚涌市政大廈','QUARRY BAY MUNICIPAL SERVICES'],14232491:['鰂魚涌社區綜合大樓','QUARRY BAY COMMUNITY COMPLEX'],
    14022127:['佛教中華康山學校','BUDDHIST CHUNG WAH KORNHILL'],14247830:['滬江小學','SHANGHAI ALUMNI'],14047184:['太古小學','TAIKOO PRIMARY SCHOOL'],
    14083035:['康怡廣場・北','KORNHILL PLAZA NORTH'],14082878:['康怡廣場・南','KORNHILL PLAZA SOUTH'],
    14090935:['太古城中心','CITYPLAZA'],14058060:['太古城中心','CITYPLAZA'],14235134:['香港東隅','EAST HONG KONG'],
    14170962:['太古城中心一座','CITYPLAZA ONE'],14255649:['逸意居','THE FLORIDIAN'],
    14073206:['北角街市','NORTH POINT MARKET'],14131360:['柏立基夫人健康院','LADY ROBERT BLACK CLINIC'],
    14113126:['七姊妹郵政局','TSAT TSZ MUI POST OFFICE'],14099019:['模範邨','MODEL HOUSING ESTATE'],
    14078230:['香港殯儀館','HONG KONG FUNERAL HOME'],14236860:['北角海逸酒店','HARBOUR PLAZA NORTH POINT'],
    14248364:['香港青年協會大廈','THE HKFYG BUILDING'],14149007:['鰂魚涌站','QUARRY BAY STATION'],
    14061527:['丹拿山循道學校','TANNER HILL METHODIST SCHOOL'],14234508:['北角循道學校','NORTH POINT METHODIST SCHOOL'],
    14114173:['健威坊','FITFORT'],14256496:['慧雲峯','LA PLACE DE VICTORIA'],14234500:['富雅花園','FULL WEALTH GARDENS'],
    14081939:['健康村','HEALTHY VILLAGE'],14060080:['健康村','HEALTHY VILLAGE'],
    14427345:['皇都戲院','STATE THEATRE'],14257064:['油街實現','Oi!'],14286049:['油街玻璃屋','Oi! GLASSIE'],
    14055456:['北角碼頭','NORTH POINT FERRY PIER'],14150078:['北角東碼頭','NORTH POINT EAST PIER'],
    14232992:['渣華道街市','JAVA ROAD MARKET'],14254254:['渣華道市政大廈','JAVA ROAD MUNICIPAL SERVICES BUILDING'],
    14063577:['香港樹仁大學','HONG KONG SHUE YAN UNIVERSITY'],14063516:['宿舍文康大樓','RESIDENTIAL & AMENITIES COMPLEX'],
    14252919:['蘇浙公學','KIANGSU-CHEKIANG COLLEGE'],14055729:['漢基國際學校','CHINESE INTERNATIONAL SCHOOL'],
    14085558:['友邦廣場','AIA TOWER'],14165436:['海關總部大樓','CUSTOMS HEADQUARTERS'],14077934:['北角政府合署','NORTH POINT GOVERNMENT OFFICES'],
    14087189:['城市花園酒店','CITY GARDEN HOTEL'],14114174:['城市花園商場','CITY GARDEN'],14081983:['和富薈','WORFU'],
    14292459:['北角匯','HARBOUR NORTH'],14292460:['北角匯','HARBOUR NORTH'],14292461:['北角匯','HARBOUR NORTH'],14229357:['賽西湖商場','BRAEMAR HILL SHOPPING CENTRE']
  };
  const vendors=[['海味','SEAFOOD'],['鮮果','FRUIT'],['福建茶行','TEA'],['鮮魚','FISH'],['時菜','GREENS'],['糧油','GROCERY']];
  const fabric=[red,'#bd4933',jade,'#b24935','#167368','#a8422b'];
  function market(m,s,f,y,b){
    const n=Math.max(1,Math.round(f.w/4.7)),w=f.w/n;
    for(let i=0;i<n;i++){
      const k=(b.id+i)%6,u=(i+.5-n/2)*w,c=fabric[k],v=w-.16;
      rect(m,f,u,y+.08,v,3.52,.1,'#624130');
      rect(m,f,u,y+1.1,v-.27,.91,.14,'#c78652');
      for(let j=0;j<3;j++)rect(m,f,u+(j-1)*v*.26,y+1.21,v*.22,.66,.17,[jade,gold,red][(k+j)%3]);
      block(m,f,u,y+2.47,v*.72,.11,.84,.2,'#fff2cd');
      block(m,f,u,y+3.15,v,.95,.11,.19,c);
      label(s,f,u,y+3.62,.34,Math.min(v-.1,5),.86,...vendors[k],c,cream);
      const strips=window.HKScenery?.compact?3:7;
      for(let j=0;j<strips;j++){
        const a=u-v/2+v*j/strips,d=a+v/strips,shade=j%2?cream:c;
        m.quad(f.at(a,y+3.1,.17),f.at(d,y+3.1,.17),f.at(d,y+2.53,2.15),f.at(a,y+2.53,2.15),shade);
        rect(m,f,(a+d)/2,y+2.31,d-a,.22,2.15,shade);
      }
      for(const a of [-1,1])block(m,f,u+a*v*.47,y,.065,2.48,1.96,.08,'#6c7064');
      block(m,f,u,y+.12,v*.87,.72,.23,1.34,'#95693d');
      const bins=window.HKScenery?.compact?3:5;
      for(let j=0;j<bins;j++){
        const x=u+(j+.5-bins/2)*v*.84/bins;
        block(m,f,x,y+.84,v*.8/bins,.19,.53,.98,'#e7bc78');
        block(m,f,x,y+1.03,v*.7/bins,.12+(j%2)*.11,.61,.8,['#9cb74e','#d86e2b','#a7bfc4','#ce4531','#74954a'][(k+j)%5]);
      }
    }
  }
  // The historic facade has a recessed sculptural panel above the marquee.
  function relief(m,f,t){
    const w=f.w*.75,y=t-6.92;
    block(m,f,0,y,w,3.55,0,.14,'#87503c');
    rect(m,f,0,y+.14,w-.32,3.27,.16,'#bb8352');
    for(let i=-3;i<=3;i++){
      const u=i*w/8.2,h=y+1.17+.35*Math.cos(i*.95),d=.23+i*.006;
      const at=(x,r)=>f.at(u+x,h+r,d);
      const c=i%2?'#efc480':'#e3af6a';
      m.tri(at(-.57,-.8),at(.61,-.8),at(.14,.88),c);
      m.quad(at(-.18,.83),at(.16,.81),at(.18,1.2),at(-.19,1.14),c);
      for(const side of [-1,1])m.tri(at(0,.37),at(side*.78,.72+side*.4),at(0,.69),c);
    }
    for(const d of [0,3.43])block(m,f,0,y+d,w+.21,.14,0,.29,gold);
  }
  function arches(m,t,far){
    // Paired exposed ribs and vertical hangers across the auditorium.
    const p=(x,y,d)=>[2621+.959*x-.283*d,t+y,614-.283*x-.959*d];
    for(let i=-2;i<=2;i++){
      const x=i*5.8,n=far?8:16;
      for(let j=0;j<n;j++){
        const a=2*j/n-1,b=a+2/n,h=7.7*(1-a*a),k=7.7*(1-b*b);
        for(const side of [-1,1]){
          const u=x+side*.31;
          m.quad(p(u,h-.63,a*12),p(u,k-.63,b*12),p(u,k,b*12),p(u,h,a*12),stone);
        }
        m.quad(p(x-.31,h,a*12),p(x+.31,h,a*12),p(x+.31,k,b*12),p(x-.31,k,b*12),cream);
        if(!far&&j%2===0&&j>0)m.quad(p(x-.13,0,a*12),p(x+.13,0,a*12),p(x+.13,h,a*12),p(x-.13,h,a*12),'#b29b78');
      }
    }
  }
  function gable(m){
    const at=(u,y,d)=>[2375.6+.77*u+.638*d,y,794+.638*u-.77*d];
    for(const side of [-1,1]){
      m.quad(at(0,13,-16.8),at(0,13,16.8),at(side*8.2,10,16.8),at(side*8.2,10,-16.8),'#844535');
      m.tri(at(-8,10,side*16),at(8,10,side*16),at(0,13,side*16),'#ad573c');
    }
    beam(m,at(0,13,-17),at(0,13,17),.2,'#6f3326');
  }
  // Wall, accent and window colours. Keep distant blocks legible without
  // drawing the fine transoms, galleries and entrance canopies at both LODs.
  const saiWanHo={
    taiOn:['#dec9b0','#965a44','#596569'],arcade:['#dfcfb4','#ae3328','#35474b'],
    archive:['#b3bdc2','#345165','#36586c'],civic:['#ce987f','#794138','#435a61'],
    promenade:['#d8dddc','#367183','#406576'],terminal:['#bba990','#55443c','#465457'],
    seasons:['#edd9c1','#608580','#41626c'],seasonsBase:['#d7b696','#366a69','#475d64'],
    waterfront:['#d0b9a0','#286456','#365c61'],leiKing:['#e5d4bd','#a96557','#4e6468'],
    ferry:['#e6e1d1','#237979','#324c52'],courts:['#dcc8ae','#846852','#465962'],
    marine:['#e4dbca','#334d6b','#475960'],district:['#dfc5ad','#487376','#475c61'],
    fire:['#edddc9','#a73327','#495661'],estateMall:['#d4bea1','#36706e','#536767'],
    hillEstate:['#dbdbcf','#537d80','#5d6765'],
  };
  const shauKeiWan={
    shrine:['#b94a37','#317260','#43241c'],fishHall:['#b7cbca','#22757b','#345165'],
    coastal:['#b9aa91','#775945','#354952'],bayCivic:['#dacbb9','#296966','#456068'],
    schoolBay:['#ede1c6','#a14b3d','#445a65'],print:['#b8b9ac','#527b76','#405156'],
    health:['#c7d1d1','#397892','#426374'],barracks:['#edd6a9','#8b4835','#384f45'],
    aldrich:['#ead6c7','#bd7569','#546570'],oiTung:['#d9e4d9','#58988b','#50686a'],
    mingWah:['#e6d6b6','#a65443','#5a615a'],eastStreet:['#c3b69c','#955744','#4c5754'],
  };
  const palette={
    ...shauKeiWan,
    ...saiWanHo,
    tenement:['#b3aa92','#8f3931','#546267'],woodside:['#9b4932','#224b3d','#294039'],
    place:['#8ba3a9','#254757','#376375'],east:['#ac9e89','#533c30','#405b65'],
    plaza:['#ded3c3','#992e39','#396376'],quarryMall:['#dbbdaa','#72434a','#475b65'],
    kornhill:['#d8b79d','#884f46','#486470'],kornhillGardens:['#e4d7bd','#b3754e','#556863'],
    taikoo:['#e3d9c5','#946445','#53636c'],seaview:['#ddd6bd','#447b75','#415d68'],
    nanFung:['#e4e3cc','#62885d','#4c6767'],campus:['#e2cead',jade,glass],
    civic:['#dcc8ac','#346569',glass],station:['#aaa8a1','#993544',glass],
    wetHall:['#d39a70','#196450','#32454b'],clinic:['#ede1c6','#258783','#638a93'],
    model:['#e5d5b2','#7c4736','#536b6d'],post:['#dfc6a2','#08765d','#475865'],
    chapel:['#e4ddcb','#332f2c','#383f41'],harbour:['#bea689','#513b34','#385865'],
    youth:['#8fadb7','#146788','#224865'],mtr:['#adada7','#993d48',glass],
    methodist:['#d9bd99','#94493b','#51656b'],fit:['#d0b593','#404657','#375260'],
    victoria:['#bac3c1','#504139','#31586c'],wealth:['#d2aa85','#7d443c','#4e6060'],
    healthy:['#d3d9ca','#377267','#567479'],village:['#e5d9b9','#7c6146','#506964'],
    gardens:['#dbba98','#86583e','#52636b']
  };
  // Choose the public street elevation even where the back wall is longer.
  function streetFace(id,f){
    const [x,,z]=f.at(0,0,0),[a]=f.at(0,0,1),nx=a-x;
    switch(id){
      case 14264657:case 14094113:case 14211152:case 14292418:return nx<-.53&&f.nz>.45;
      case 14083873:return nx>.55&&f.nz<-.4;
      case 14229362:case 14289395:return nx>.55&&f.nz>.4;
      case 14229154:return nx<-.52&&f.nz<-.5;
      case 14229355:case 14083825:case 14263426:return nx<-.5;
      case 14234726:return nx<-.85;
      case 14065859:case 14065865:return nx>.62;
      case 14247069:case 14255851:return f.nz>.48;
      case 14084097:case 14272006:case 14086488:case 14093430:return nx>.64;
      case 14232491:case 14021621:case 14247830:case 14255649:return nx<-.61;
      case 14311894:case 14083035:case 14090935:return f.nz>.8;
      case 14082878:return f.nz<-.9&&x<4790;
      case 14170962:return nx>.7;
      case 14337336:return f.nz<-.8&&z<1275;
      case 14113126:return nx>.65&&f.nz<-.45&&z<590;
      case 14078230:return nx<-.5&&f.nz>.45;
      case 14099019:case 14234508:return nx<-.7;
      case 14248364:return f.nz<-.65&&x>3914;
      case 14236860:case 14114173:case 14256496:return f.nz>.8;
      case 14061527:return f.nz<-.8&&x>3620;
      default:return f.nz<-.7;
    }
  }
  function frontage(m,s,f,y,type,id,accent){
    const w=f.w,post=type==='post',hall=type==='wetHall',funeral=type==='chapel';
    const span=Math.min(w-.48,post?12:funeral?8:16),canopy=funeral?1.75:hall?1.56:1.12;
    const metal=funeral||type==='harbour'||type==='victoria'?gold:cream;
    rect(m,f,0,y-.4,w-.14,4.69,.14,'#213a40');
    const bays=Math.max(2,Math.ceil(w/(hall?4:2.5))),step=(w-.18)/bays;
    for(let j=0;j<bays;j++){
      const u=(j+.5-bays/2)*step;
      rect(m,f,u,y+.12,step-.17,2.68,.18,j%2?'#395866':'#496674');
      rect(m,f,u,y+.12,step-.17,.42,.23,accent);
      rect(m,f,u,y+2.27,step-.17,.08,.23,metal);
      if(hall){
        rect(m,f,u,y+.17,step-.21,2.1,.26,'#263532');
        block(m,f,u,y+.16,step-.38,.65,.29,.48,'#94613e');
        for(let k=-1;k<=1;k++)block(m,f,u+k*step*.26,y+.81,step*.24,.23,.34,.39,[gold,'#77a456','#b74f36'][(j+k+1)%3]);
        for(let k=0;k<4;k++)rect(m,f,u,y+2.15+k*.13,step-.21,.09,.29,'#8b9283');
      }
    }
    block(m,f,0,y+2.78,w-.12,.24,.09,canopy,accent);
    rect(m,f,0,y+2.92,w-.22,.065,canopy+.12,metal);
    for(const side of [-1,1]){
      block(m,f,side*(span/2-.26),y-.32,.43,3.1,.26,.52,metal);
      block(m,f,side*.84,y,1.65,2.77,.33,.06,glass);
      rect(m,f,side*.84,y+.15,1.52,2.43,.43,'#20343a');
      rect(m,f,side*.19,y+1.02,.05,.61,.48,metal);
    }
    block(m,f,0,y+3.02,span,1.5,.08,.39,accent);
    label(s,f,0,y+3.77,.53,span-.14,1.38,...names[id],accent,metal);
    if(post){
      block(m,f,-3.56,y,.88,1.26,.57,.56,accent);
      block(m,f,-3.56,y+1.25,.97,.13,.53,.66,'#107054');
      rect(m,f,-3.56,y+.94,.68,.13,1.17,'#152e2a');
      rect(m,f,-3.56,y+.54,.51,.24,1.17,cream);
      rect(m,f,3.6,y+.72,1.44,1.24,.29,cream);
      for(let i=0;i<5;i++)rect(m,f,3.6,y+.91+i*.17,1.12,.045,.34,accent);
    }
  }
  // Preserve the street silhouettes at distance. Fine details use the
  // existing room atlas and are merged into the near cell only.
  function quarryDetail(m,f,b,type,y,t,base,h,accent){
    const w=f.w,compact=window.HKScenery?.compact;
    if(type==='tenement'&&w>5){
      const n=Math.floor(w/3.25),step=w/n;
      const colors=['#b57853','#9fae97','#cfb479','#9b5041','#829b98','#c6bfa9'];
      for(let j=0;j<n;j++){
        const u=(j+.5-n/2)*step,k=(b.id+j)%6;
        const depth=.4+.1*(k%3),v=step-.36;
        block(m,f,u,base,v,h,.16,depth,colors[k],stone);
        const rows=Math.max(1,Math.round(h/3.1)),dy=h/rows;
        rect(m,f,u,base+.14,v-.21,h-.25,.2+depth,'#4b5e60',[0,0,2/16,rows/16]);
        rect(m,f,u,base,.11,h,.24+depth,cream);
        for(let i=0;i<rows;i++){
          const a=base+i*dy;
          rect(m,f,u,a,v,dy*.31,.26+depth,colors[(i%5===0?k+2:k)%6]);
          if(i>(compact?3:7)||(i+j)%3===0)continue;
          block(m,f,u-.72,a+.24,.85,.54,.29+depth,.37,cream,stone);
          rect(m,f,u-.72,a+.32,.64,.35,.69+depth,'#66675e');
          if(!compact&&i%3===1)block(m,f,u+.59,a+dy-.26,1.46,.13,.31+depth,.54,colors[(k+i)%6]);
        }
      }
    }else if((type==='place'||type==='east')&&w>8){
      const cols=Math.ceil(w/4);
      for(let i=0;i<cols;i++)
        block(m,f,(i+.5-cols/2)*w/cols,base,.21,h,.18,.42,'#a6bfc0','#62797c');
      for(let v=t-5;v>base+6;v-=35){
        rect(m,f,0,v,w-.24,1.67,.32,'#294353');
        rect(m,f,0,v+.74,w-.2,.19,.37,stone);
      }
    }else if((type==='plaza'||type==='quarryMall')&&w>9){
      const mall=type==='plaza',step=w/Math.ceil(w/7);
      for(let i=0;i<Math.ceil(w/7);i++){
        const u=-w/2+(i+.5)*step;
        block(m,f,u,base,.54,h,.18,.47,mall?cream:stone);
        if(i%4===1&&h>6){
          const color=[accent,'#507878','#ad7646'][(i+b.id)%3];
          rect(m,f,u,base+.36,step-.32,Math.min(h-1,8),.77,color);
          for(let j=-1;j<=1;j++)rect(m,f,u+j*1.25,base+1.1,1,2+(j+1)*.72,.81,cream);
        }
      }
      for(let v=base+.18;v<t-.5;v+=4.8)
        block(m,f,0,v,w-.09,.33,.22,.55,mall?'#e3d7bf':'#bd8d7a',accent);
    }else if(['taikoo','seaview','kornhill','nanFung','kornhillGardens'].includes(type)&&w>6){
      const rail=type==='seaview'||type==='kornhill';
      for(const side of [-1,1]){
        const u=w*.29*side;
        block(m,f,u,base,.69,h,.23,rail?.74:.38,accent,stone);
        if(rail)rect(m,f,u,base+.4,.33,h-.65,1,'#354d56');
      }
      block(m,f,0,t-.55,w,.49,.12,.74,accent,stone);
    }
  }
  function redHouse(m,s,f,y,t,main,far){
    const w=f.w;
    if(w<2)return;
    const n=Math.max(1,Math.floor(w/3.2));
    for(const v of [t-6.55,t-3.32]){
      rect(m,f,0,v-.34,w,.26,.06,stone);
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*w/n;
        rect(m,f,u,v,1.58,2.42,.1,cream);
        rect(m,f,u,v+.12,1.29,2.14,.15,'#1e413a');
        if(far)continue;
        rect(m,f,u,v+.12,.09,2.14,.18,cream);
        rect(m,f,u,v+1.49,1.32,.1,.19,cream);
        block(m,f,u,v,1.81,.13,.16,.27,stone);
      }
    }
    if(main&&!far){
      block(m,f,0,t-3.85,w,.23,.11,1.54,cream);
      for(let i=0;i<=n;i++)block(m,f,(i/n-.5)*(w-.4),t-7.2,.22,6.82,1.35,.22,stone);
      label(s,f,0,t-3.61,1.7,5,.86,'林邊・紅屋','WOODSIDE',jade,cream);
    }
  }
  // The survey volume includes the dry-docked vessel. Replace its solid
  // footprint with a tapered hull, raised forecastle, bridge and monitors.
  function fireboat(m,s,far){
    // The landscaped bank climbs almost three metres from the seawall.
    const at=(u,y,d)=>[5071+.984*u-.179*d,y+3.75,746+.179*u+.984*d];
    block(m,{at},1,.45,39,4,-6.25,12.5,'#a4a191');
    block(m,{at},1,4.45,39.2,.17,-6.35,12.7,'#d4c8ac');
    for(let i=-15;i<=10;i+=5)block(m,{at},i,4.62,.85,.55,-3.5,7,'#504c48');
    const face={at},hull=[[-17,2.6],[-13,4.2],[10,4.2],[16,2.4],[20,.12]];
    for(let j=1;j<hull.length;j++){
      const [a,p]=hull[j-1],[b,q]=hull[j];
      m.quad(at(a,8,-p),at(a,8,p),at(b,8,q),at(b,8,-q),'#ac9671');
      for(const side of [-1,1]){
        const u=side*p,v=side*q;
        m.quad(at(a,5,u*.66),at(b,5,v*.66),at(b,6.5,v*.91),at(a,6.5,u*.91),red);
        m.quad(at(a,6.5,u*.91),at(b,6.5,v*.91),at(b,8,v),at(a,8,u),'#292f34');
        beam(m,at(a,8,u),at(b,8,v),.2,cream);
        if(!far)beam(m,at(a,8.84,u),at(b,8.84,v),.09,cream);
      }
    }
    m.quad(at(-17,5,-1.72),at(10,5,-2.78),at(10,5,2.78),at(-17,5,1.72),'#712f25');
    m.quad(at(-17,5,-1.72),at(-17,5,1.72),at(-17,8,2.6),at(-17,8,-2.6),'#292f34');
    block(m,face,-1,8,19,2.46,-2.85,5.7,cream);
    block(m,face,3,10.46,7,2.46,-2.55,5.1,cream);
    block(m,face,3,12.92,7.6,.21,-2.87,5.74,red);
    block(m,face,-4,10.46,2.5,3.9,-1.14,2.28,'#db993f');
    block(m,face,-4,14.36,2.58,.84,-1.2,2.4,'#263134');
    beam(m,at(-.93,11,0),at(-.93,19.3,0),.24,stone);
    beam(m,at(-.93,17,-2.1),at(-.93,17,2.1),.13,cream);
    for(const x of [-13,6,14]){
      const y=x===6?13.14:8;
      block(m,face,x,y,.52,1.3,-.26,.52,red);
      beam(m,at(x,y+1.3,0),at(x+Math.sign(x)*1.46,y+1.8,0),.29,red);
    }
    for(const side of [-1,1]){
      const f={at:(x,y,d)=>at(x*side,y,d*side)};
      for(let i=-2;i<=2;i++)rect(m,f,side*3+i*1.26,11.31,1.1,1,2.59,glass);
      if(far)continue;
      for(let i=-8;i<=8;i+=2)rect(m,f,i,9,.86,.78,2.91,glass);
      for(let i=-13;i<=10;i+=2.3)beam(m,at(i,8,side*4.2),at(i,8.86,side*4.2),.08,cream);
      label(s,f,0,7.48,4.29,8.8,.91,'葛量洪號','ALEXANDER GRANTHAM','#292f34',cream);
    }
  }
  // Three kinds of streetscape face the driver: the stepped market arcade,
  // the restaurant terraces along Tai Hong Street and the public entrances.
  const food=[['魚蛋粉','NOODLES'],['雞蛋仔','EGG PUFFS'],['涼茶','HERBAL TEA'],['餅家','BAKERY'],['糖水','DESSERTS'],['粥品','CONGEE']];
  const pierDining=[['海岸','BISTRO'],['咖啡','COFFEE'],['西餐廳','BRASSERIE'],['茶座','TEA ROOM']];
  function shops(m,s,f,y,b,dining){
    const w=f.w,n=Math.max(1,Math.round(w/(dining?8:5.7))),span=(w-.2)/n;
    const menu=dining?pierDining:food;
    for(let j=0;j<n;j++){
      const u=span*(j+.5-n/2),index=(j+b.id)%menu.length;
      const color=(dining?[jade,'#343d50','#854338','#32636a']:[red,jade,'#995332','#8f3b46','#345670','#ad5226'])[index];
      const entry=!dining&&names[b.id]&&j===Math.floor(n/2);
      rect(m,f,u,y-.34,span-.12,3.94,.14,entry?'#17272b':'#29434b');
      for(const side of [-1,1]){
        rect(m,f,u+side*span*.25,y+.2,span*.46,2.38,.19,entry?'#17252b':dining?'#48646c':'#9b7754');
        block(m,f,u+side*(span/2-.13),y-.32,.19,3.23,.21,.23,stone);
      }
      if(!entry&&!dining){
        block(m,f,u,y+.14,span-.56,.83,.24,.26,color);
        if(!window.HKScenery?.compact)for(let k=-1;k<=1;k++)
          rect(m,f,u+k*span*.247,y+1.13,span*.21,.44,.27,k===0?gold:cream);
      }
      const awning=dining?1.28:.73;
      m.quad(f.at(u-span*.49,y+3,.22),f.at(u+span*.49,y+3,.22),
             f.at(u+span*.49,y+2.66,awning),f.at(u-span*.49,y+2.66,awning),color);
      rect(m,f,u,y+2.48,span*.98,.19,awning,color);
      label(s,f,u,y+3.38,.31,span-.24,.82,...(entry?names[b.id]:menu[index]),entry?'#7c201b':color,cream);
    }
  }
  function saiWanHoFace(m,s,f,b,type,y,t,main,far){
    const w=f.w,base=b.base>2?b.basePD:Math.min(y,b.basePD),h=t-base;
    const [wall,accent,pane]=palette[type];
    if(type==='arcade'||type==='waterfront'){
      if(w>5){
        rect(m,f,0,base+.15,w-.12,Math.min(h-.34,3.72),.08,pane);
        if(!far&&t-y>2.85){
          const sill=Math.min(t-3.9,y);
          shops(m,s,f,sill,b,type==='waterfront');
          if(type==='arcade'&&main&&w>32){
            for(const side of [-1,1]){
              const u=side*w*.27;
              block(m,f,u,t-.42,1.52,5.16,.57,.38,'#732723');
              for(const [i,ch] of [...'太安樓'].entries())
                label(s,f,u,t+3.83-i*1.62,1.03,1.42,1.42,ch,'','#972e24',cream);
            }
          }
        }
        if(h>4.2)rect(m,f,0,t-.49,w,.4,.15,accent);
      }
      return;
    }
    if(type==='ferry'){
      if(w>3){
        rect(m,f,0,base+.31,w-.34,h-.84,.1,pane);
        block(m,f,0,t-.41,w+.14,.42,.04,.85,accent);
        if(!far){
          for(let j=1;j<w/3;j++)block(m,f,j*3-w/2,base,.16,h-.38,.13,.22,cream);
          if(main&&w>15){
            // Projecting boarding canopy, paired gates and ribbed parapet.
            block(m,f,0,t-.58,w-.1,.28,.31,1.68,cream,accent);
            block(m,f,0,t-.37,10.6,1.46,.54,.52,accent);
            label(s,f,0,t+.36,1.12,10.3,1.25,...names[b.id],accent,cream);
            for(const side of [-1,1]){
              const u=side*4.56;
              rect(m,f,u,base+.1,3.4,h-.72,.39,'#192f32');
              for(const offset of [-1.84,1.84])
                block(m,f,u+offset,base,.23,h-.53,1.47,.25,cream);
              block(m,f,u,base+.5,.13,1.62,.46,1.18,stone);
              label(s,f,u,t-1,.57,3.72,.64,...(side>0?['觀塘','KWUN TONG']:['三家村','SAM KA TSUEN']),accent,cream);
              for(let j=0;j<5;j++)block(m,f,side*(7.6+j*1.2),base+.4,.26,h-1,.3,.37,accent);
            }
          }
        }
      }
      return;
    }
    const grand=type==='promenade'||type==='seasons';
    const tower=grand||type==='taiOn'||type==='leiKing'||type==='hillEstate';
    const archive=type==='archive',civic=type==='civic',court=type==='courts',terminal=type==='terminal';
    const publicFace=archive||civic||court||terminal||type==='fire';
    const bottom=tower||b.base>2?base+.3:Math.max(base,y)+4.55;
    const rise=t-bottom-.6;
    if(rise>1){
      const floors=Math.max(1,Math.round(rise/(grand?3.25:tower?3.05:4.25)));
      const step=rise/floors;
      rect(m,f,0,bottom,w-.18,rise,.055,pane,[0,0,Math.max(1,Math.round(w/2.3))/16,floors/16]);
      rect(m,f,0,t-.58,w,.52,.14,accent);
      if(w>3.4){
        const bays=Math.ceil(w/(grand?4.5:tower?6.2:7.4));
        for(let i=0;i<=bays;i++){
          const u=(i/bays-.5)*(w-.8);
          if(!far&&(grand||court||civic))block(m,f,u,bottom,.51,rise,.12,.33,i===0?accent:wall);
          else rect(m,f,u,bottom,.59,rise,.16,i===0?accent:wall);
        }
        if(!far){
          // Use the shared room UV grid for the high floors. Physical
          // projecting bands stop at the lower storeys on compact devices.
          const end=window.HKScenery?.compact?Math.min(5,floors):floors;
          for(let k=0;k<end;k++){
            const v=bottom+k*step;
            rect(m,f,0,v,w-.19,step*(grand?.15:publicFace?.53:.32),.1,k%5===0&&tower?accent:wall);
            if(k<4&&type==='taiOn'&&w>8){
              block(m,f,0,v+.11,w-.35,.23,.18,.36,stone);
              for(let j=1;j<=bays;j++)rect(m,f,((j-.5)/bays-.5)*w,v+.47,.95,.53,.25,'#9a9286');
            }
          }
        }
      }
    }
    if(w<5||tower)return;
    if(archive&&w>14){
      // A screened archive block with a vertical glass stair and filmstrip.
      const signW=w*.52;
      block(m,f,-w*.12,bottom+.32,signW,rise-.7,.52,.39,'#bac2c4');
      block(m,f,w*.29,bottom,w*.18,rise,.46,.4,'#294858');
      if(!far){
        for(let i=0;i<15;i++)for(const side of [-1,1])
          rect(m,f,w*(.29+side*.067),bottom+.39+i*rise/15,.48,.71,.96,cream);
        for(let i=0;i<4;i++){
          const v=bottom+2.1+i*5.7;
          m.tri(f.at(-signW*.55,v,.97),f.at(signW*.14,v,.97),f.at(-signW*.55,v+5,.97),i%2?'#536f7b':'#738c97');
        }
      }
    }
    if(far||b.base>2||t-y<4.7)return;
    if(main){
      frontage(m,s,f,y,type,b.id,accent);
      if(civic||court||archive){
        const span=Math.min(22,w*.84);
        block(m,f,0,y+4.6,span,.54,.25,1.46,accent,wall);
        for(const side of [-1,1])block(m,f,side*(span/2-.47),y-.24,.48,4.89,1,.44,wall);
        if(civic){
          for(const side of [-1,1]){
            const u=side*Math.min(w*.32,15);
            block(m,f,u,y+5.4,4.5,7.6,.58,.22,'#613940');
            label(s,f,u,y+9.15,.88,4.23,4.1,side>0?'劇場':'音樂',side>0?'THEATRE':'MUSIC','#73333a',cream);
          }
        }
      }
    }else if(terminal||civic||court||archive){
      rect(m,f,0,y-.24,w-.26,4.48,.11,terminal?'#374144':pane);
      for(let i=1;i<w/5;i++)block(m,f,i*5-w/2,y-.24,.43,4.57,.17,.25,wall);
    }
  }
  function saiWanHoRoof(m,s,b,type,far,l){
    const t=b.top;
    if(type==='promenade'||type==='seasons'){
      const [x,z]=b.p.reduce(([x,z],[a,c])=>[x+a/b.p.length,z+c/b.p.length],[0,0]);
      if(!HKSanPoKong.contains(b.p,x,z))return;
      const roof={at:(u,y,d)=>[x+.71*(u-d),y,z+.71*(d+u)]};
      block(m,roof,0,t,12,4,-4,8,stone);
      block(m,roof,0,t+4,12.8,.56,-4.4,8.8,cream);
      for(const side of [-1,1]){
        block(m,roof,side*4.5,t+4.56,1.22,3.7,-3.8,7.6,'#e0e1d2');
        if(!far)rect(m,roof,0,t+side*.49+2,10,.43,4.08,glass);
      }
    }
    if(type==='terminal'&&b.p[0][0]>5650){
      // The survey base is split at the taxi lane. Bridge the gap above
      // the lane only once, leaving the road, both exits and mirrors clear.
      const aisle={at:(u,y,d)=>[5580+.707*(d+u),y,1192+.707*(d-u)]};
      block(m,aisle,0,11,14,t-11,1,98,'#b2a68d','#92897a');
      if(!far){
        for(let i=0;i<9;i++){
          const d=4+10*i;
          block(m,aisle,0,10.8,5,.15,d,.55,cream);
          l?.litQuad?.(aisle.at(-2.4,10.76,d),aisle.at(2.4,10.76,d),
            aisle.at(2.4,10.76,d+.55),aisle.at(-2.4,10.76,d+.55),'#fff3cd');
        }
        // The boarding point is halfway down the covered aisle.
        const facing={at:(u,y,d)=>aisle.at(-u,y,44-d)};
        block(m,facing,0,8.98,5.9,1.15,0,.23,jade);
        label(s,facing,0,9.55,.28,5.8,1.07,'的士上落客','TAXI  •  PICK UP',jade,cream);
        for(const side of [-1,1])block(m,facing,side*2.42,10.13,.09,.87,0,.09,stone);
        label(s,{at:(u,y,d)=>aisle.at(-u,y,-d)},0,12.9,-.92,11,1.7,'嘉亨灣的士站','GRAND PROMENADE TAXI','#255b54',cream);
      }
    }
  }
  function elevation(m,s,f,b,type,y,t,main,far){
    const w=f.w,[wall,accent,pane]=palette[type],lifted=b.base>2;
    if(type==='woodside')return redHouse(m,s,f,y,t,main,far);
    const entrance=main&&names[b.id]&&t-y>4.6&&w>5;
    const hall=type==='wetHall',clinic=type==='clinic',chapel=type==='chapel',model=type==='model';
    const curtain=type==='place'||type==='east'||type==='victoria'||type==='youth'||type==='harbour';
    const low=lifted?b.basePD:Math.min(y,b.basePD);
    const bottom=entrance?y+4.64:low+.42,h=t-bottom-.48;
    if(h>1.1){
      const floors=Math.max(1,Math.round(h/(curtain?3.65:hall?4:3.08)));
      const step=h/floors,cols=Math.max(1,Math.round(w/(curtain?1.75:2.22)));
      rect(m,f,0,bottom,w-.27,h,.044,pane,[0,0,cols/16,floors/16]);
      if(w>2.5){
        rect(m,f,0,t-.51,w,.44,.09,accent);
        if(!far){
          // Repeated bays in the upper floors use the shared room atlas.
          // Projected ledges are confined to street-level galleries.
          const gallery=hall||clinic||model||type==='methodist';
          const bands=gallery||w>8||type==='post'?floors:Math.min(floors,window.HKScenery?.compact?2:4);
          for(let j=0;j<bands;j++){
            const v=bottom+j*step;
            rect(m,f,0,v,w-.09,step*(curtain?.13:gallery?.37:.28),.087,wall);
            if(gallery&&w>5){
              block(m,f,0,v,w-.15,.18,.1,model?.55:.34,accent,stone);
              if(model){
                rect(m,f,0,v+.83,w-.21,.12,.64,cream);
                rect(m,f,0,v+.51,w-.21,.46,.59,'#a26a48');
              }
              if(hall)for(let i=0;i<4;i++)rect(m,f,0,v+1.1+i*.25,w-.17,.12,.21,jade);
            }
          }
          const n=Math.ceil(w/(curtain?3.1:gallery?4.5:5.8));
          for(let j=1;j<n;j++){
            const u=(j-n/2)*w/n;
            if((chapel||type==='youth'||model||hall)&&w>6)
              block(m,f,u,bottom,.36,h,.11,model?.58:.25,cream,wall);
            else rect(m,f,u,bottom,curtain?.14:.37,h,.17,cream);
          }
          if(!gallery&&w>5&&type!=='post'){
            const side=b.id%2?1:-1;
            rect(m,f,w*.37*side,bottom,Math.min(w*.12,1.15),h,.22,accent);
          }
        }
      }
    }
    if(far)return;
    if(h>3&&w>4)quarryDetail(m,f,b,type,y,t,bottom,h,accent);
    if(entrance)frontage(m,s,f,y,type,b.id,accent);
    if(entrance&&(type==='plaza'||type==='quarryMall')&&w>37){
      for(const side of [-1,1]){
        const u=side*w*.33;
        block(m,f,u,y+2.94,10.5,1.6,.27,.45,accent);
        label(s,f,u,y+3.74,.78,10.2,1.47,...names[b.id],accent,cream);
        for(let j=-2;j<=2;j++)block(m,f,u+j*2.4,y,.22,2.78,.25,.57,stone);
      }
    }
    if(type==='post'&&w>5){
      // Slab ends above the post office. Short bays follow the bend in King's Road.
      for(let j=0;j<Math.floor(h/3.18);j++){
        const v=bottom+j*h/Math.floor(h/3.18);
        rect(m,f,0,v+1.06,w-.14,.17,.26,'#b1846a');
        if(j<5&&!window.HKScenery?.compact){
          const u=(j%2?1:-1)*w*.26;
          block(m,f,u,v+.29,.89,.57,.11,.44,cream);
          rect(m,f,u,v+.38,.72,.34,.58,'#62645e');
        }
      }
    }
    if(type==='fit'&&w>60){
      for(let i=-4;i<=4;i++){
        const u=i*w/10;
        block(m,f,u,y-.32,.58,3.28,.31,.84,stone);
        if(i&&i%3===0)label(s,f,u,y+3.81,.39,10,1.44,'健威坊','FITFORT',accent,cream);
      }
      if(!main)block(m,f,0,y+2.96,w-.2,.31,.11,1.14,accent);
    }
    if(hall&&main){
      for(let i=0;i<3;i++)block(m,f,0,y-.22+i*.12,7.2,.13,.16,2.18-i*.42,stone);
      for(const side of [-1,1]){
        block(m,f,side*3.56,y,.08,.97,1.04,1.26,jade);
        block(m,f,side*3.56,y+.94,.12,.09,.45,1.94,cream);
      }
    }
    if(type==='wealth'&&b.id===14234500&&main&&!entrance){
      block(m,f,0,t-1.53,12,1.48,.2,.34,accent);
      label(s,f,0,t-.79,.59,11.88,1.36,...names[b.id],accent,cream);
    }
    if(chapel&&f.nz>.42&&w>5){
      block(m,f,0,t-15,w*.87,14.8,.39,.26,'#ede9d9');
      for(let i=-2;i<=2;i++)rect(m,f,i*w*.138,t-14.4,w*.082,13.5,.69,'#363832');
      if(main)label(s,f,0,t-3.11,.74,w*.84,2.25,'香港殯儀館','','#eae4d2','#231f19');
    }
    // The hillside meets the school at the top of its ground floor.
    // Tuck a shorter entrance under the church slab on Healthy Street East.
    if(b.id===14234508&&main&&!entrance){
      rect(m,f,0,t-4.92,9.6,3.54,.24,'#284143');
      for(let i=-4;i<=4;i++)rect(m,f,i*.98,t-4.88,.087,3.5,.3,cream);
      for(const side of [-1,1])block(m,f,side*4.65,t-5.1,.33,3.88,.31,.78,stone);
      block(m,f,0,t-1.44,11.9,.18,.13,1.19,cream);
      block(m,f,0,t-1.26,11.9,1.22,.14,.42,accent);
      label(s,f,0,t-.65,.61,11.74,1.15,...names[b.id],accent,cream);
    }
    if((b.id===14263777&&(f.nz<-.8||f.at(0,0,1)[0]<f.at(0,0,0)[0]-.8)||b.id===14061527&&main)&&w>6){
      block(m,f,0,t-8.7,4,8.65,.23,.29,accent);
      rect(m,f,0,t-7.63,.44,6.45,.58,cream);
      rect(m,f,0,t-3.8,3.1,.45,.58,cream);
    }
    if(clinic&&main)for(const side of [-1,1]){
      const u=side*w*.29;
      rect(m,f,u,y+.4,2.62,2.25,.26,cream);
      rect(m,f,u,y+.62,.42,1.72,.3,accent);
      rect(m,f,u,y+1.27,1.72,.42,.31,accent);
    }
    if(b.id===14255868&&w>24){
      block(m,f,0,t-3.1,w,3,.12,.29,accent);
      label(s,f,0,t-1.56,.47,20,2.5,'北角海逸酒店','HARBOUR PLAZA NORTH POINT',accent,gold);
    }
  }
  // Roof terrace, low fence and table tennis overlooking Tsat Tsz Mui Road.
  function rooftop(m,t,far){
    const f={at:(u,y,d)=>[3655+u,y,528+d]};
    block(m,f,0,t+.02,36,.13,-14,28,'#588277');
    for(const side of [-1,1]){
      block(m,f,0,t,36,.67,side*14,.16,stone);
      block(m,f,side*18,t,.17,.67,-14,28,stone);
      if(far)continue;
      for(let i=-18;i<=18;i+=3)block(m,f,i,t+.66,.098,1.48,side*14,.11,jade);
      for(const y of [1.26,2.06])block(m,f,0,t+y,36,.092,side*14,.09,jade);
      for(const u of [-9,0,9]){
        block(m,f,u,t+.16,1.09,.62,side*6-.32,.64,stone);
        block(m,f,u,t+.78,2.74,.085,side*6-.76,1.52,'#306080');
        block(m,f,u,t+.86,.045,.18,side*6-.83,1.66,cream);
      }
    }
    if(!far){
      for(const u of [-14,14])for(const z of [-9,9])block(m,f,u,t+.15,.22,2.65,z,.22,cream);
      for(const u of [-14,14])block(m,f,u,t+2.78,4.5,.25,-10,20,'#b47645');
    }
  }
  const streetPaint=[
    shauKeiWan.eastStreet,['#d4ccc0','#3a7174','#567180'],
    ['#e3ceac','#647870','#496071'],['#dab79a','#864636','#4a575b']
  ];
  // The three shrines have separate elevations and ridges. Orient the portico
  // to the approach, including the diagonal waterfront face at Tam Kung.
  function bayFace(m,s,f,b,type,y,t,entry,far){
    const [wall,accent,pane]=type==='eastStreet'?streetPaint[b.id%streetPaint.length]:shauKeiWan[type];
    const w=f.w,base=b.base>2?b.basePD:Math.min(y,b.basePD),h=t-base;
    if(h<1)return;
    if(type==='shrine'){
      rect(m,f,0,base,w,Math.min(1.05,h),.04,'#6f5046');
      block(m,f,0,t-.29,w+.12,.3,0,.49,jade);
      if(far||w<3||!entry)return;
      const span=Math.min(w*.77,8.3),door=Math.min(t-y-.66,3.32);
      if(door<1.6)return;
      for(const side of [-1,1]){
        const outer=side*(w*.5-.33);
        block(m,f,outer,y-.27,.49,door+.79,.05,.36,'#e6d1aa');
        block(m,f,outer,y-.34,.61,.84,.05,.46,'#847366');
        if(w>7){
          const u=side*(w*.5+span*.34)*.5;
          rect(m,f,u,y+.98,.91,1.17,.092,'#3a443e');
          for(let k=-1;k<=1;k++)rect(m,f,u+k*.27,y+.94,.074,1.24,.124,gold);
          for(let k=0;k<2;k++)rect(m,f,u,y+1.32+.44*k,.92,.069,.145,stone);
        }
      }
      rect(m,f,0,y-.18,span*.61,door,.085,'#342621');
      for(const k of [-1,1]){
        block(m,f,k*span*.34,y-.2,.32,door+.43,.18,.49,'#cc4525');
        block(m,f,k*span*.34,y-.16,.48,.53,.12,.61,stone);
        rect(m,f,k*span*.225,y+.3,.13,door-.74,.16,gold);
        block(m,f,k*span*.46,y+door-.8,.49,.62,.24,.46,'#da4226');
        block(m,f,k*span*.46,y+door-.87,.26,.09,.33,.32,gold);
      }
      block(m,f,0,y+door,span+.48,.22,.08,1.05,jade);
      label(s,f,0,y+door+.02,1.16,Math.min(3.52,w*.66),.89,names[b.id][0],'','#672322','#ffe399');
      return;
    }
    const tower=['oiTung','aldrich','mingWah'].includes(type);
    const historic=type==='barracks',shopsBelow=type==='eastStreet';
    const raised=b.base>2,low=raised||tower?base+.2:Math.max(base,y)+Math.min(h*.6,4.4);
    const rise=t-low-.55;
    if(rise>1){
      const floors=Math.max(1,Math.round(rise/(tower?3.02:historic?3.9:3.55)));
      rect(m,f,0,low,w-.16,rise,.052,pane,[0,0,Math.max(1,Math.round(w/2.55))/16,floors/16]);
      if(w>3.3){
        const bays=Math.ceil(w/(historic?3.8:tower?5.4:7.2));
        for(let j=0;j<=bays;j++){
          const u=(j/bays-.5)*(w-.56);
          rect(m,f,u,low,.31,rise,.17,j===0||j===bays?accent:wall);
          if(!far&&j<bays&&type==='aldrich')rect(m,f,u+.54,low,.28,rise,.14,cream);
        }
        if(!far)for(let j=0;j<floors;j++){
          const step=rise/floors,v=low+j*step;
          rect(m,f,0,v,w-.17,step*(type==='health'?.17:historic?.48:.35),.101,tower&&j%6===0?accent:wall);
          if(j<4&&w>6&&(type==='schoolBay'||historic||type==='print'||type==='mingWah'))
            block(m,f,0,v+.03,w-.1,.17,.15,.41,historic?cream:accent);
        }
      }
    }
    rect(m,f,0,t-.47,w,.46,.18,accent);
    if(far||w<3.3||raised||t-y<3.45)return;
    if(shopsBelow&&entry){
      shops(m,s,f,y,b,false);
      if(w>5&&t-y>6.5){
        const u=w*.32;
        block(m,f,u,y+4.14,.16,3.22,.18,1.24,'#514036');
        for(const side of [-1,1]){
          const sign={at:(a,v,d)=>f.at(u+side*d,v,.84-side*a)};
          const text=['茶餐廳','魚蛋粉','糖水舖','粥麵家'][b.id%4];
          for(let j=0;j<3;j++)label(s,sign,0,y+6.79-1.03*j,.112,1.02,1.02,text[j],'',b.id%2?red:jade,cream);
        }
      }
      return;
    }
    if(!tower&&w>5){
      const n=Math.ceil(w/(historic?3.5:5.5)),size=(w-.44)/n;
      for(let j=0;j<n;j++){
        const u=(j+.5-n*.5)*size,loading=type==='fishHall'||type==='print'||b.id===14249571;
        rect(m,f,u,y-.26,size-.32,Math.min(3.52,t-y-.25),.13,loading?'#29393e':pane);
        if(loading){
          for(let i=0;i<5;i++)rect(m,f,u,y+2.83-i*.18,size-.37,.15,.18,b.id===14249571?red:'#81918c');
          for(const k of [-1,1])block(m,f,u+k*(size*.5-.24),y,.14,.84,.17,.2,gold);
        }else if(historic||type==='schoolBay'){
          block(m,f,u-size*.46,y-.22,.3,3.59,.01,.59,cream);
          rect(m,f,u,y+.94,size-.32,.13,.21,cream);
        }else rect(m,f,u,y,.11,3.19,.19,stone);
      }
      block(m,f,0,y+3.13,w,.21,.1,entry?1.05:.44,accent);
    }
    if(entry&&names[b.id]){
      const span=Math.min(15,w*.94),v=Math.min(y+3.95,t-.52);
      const back=b.id===14249571?red:accent;
      block(m,f,0,v-.66,span,1.31,.23,.43,back);
      label(s,f,0,v,.69,span-.1,1.22,...names[b.id],back,cream);
    }
  }
  function bayRoof(m,b,type,far){
    const t=b.top;
    if(type==='shrine'||type==='fishHall'||type==='barracks'){
      const f=faces(b.p).sort((a,b)=>b.w-a.w)[0];
      const [x,,z]=f.at(0,0,0),dx=Math.cos(f.angle),dz=-Math.sin(f.angle);
      const points=b.p.map(([a,c])=>[(a-x)*dx+(c-z)*dz,(c-z)*dx-(a-x)*dz]);
      const us=points.map(q=>q[0]),ds=points.map(q=>q[1]);
      const u=(Math.min(...us)+Math.max(...us))/2,d=(Math.min(...ds)+Math.max(...ds))/2;
      const temple=type==='shrine',fish=type==='fishHall',n=fish?3:1;
      const w=(Math.max(...us)-Math.min(...us))*.49+(temple?.51:0),r=(Math.max(...ds)-Math.min(...ds))*.49/n;
      const rise=Math.min(temple?2.9:2.2,r*.46);
      for(let i=0;i<n;i++){
        const pt=(a,h,c)=>f.at(u+a,t+h+.08,d+(2*i+1-n)*r+c);
        for(const side of [-1,1]){
          const c=temple?(side>0?'#376453':'#427664'):fish?'#699296':'#934336';
          m.quad(pt(-w,0,r*side),pt(w,0,r*side),pt(w,rise,0),pt(-w,rise,0),c);
          m.tri(pt(w*side,0,-r),pt(w*side,0,r),pt(w*side,rise,0),temple?cream:stone);
          if(!far&&temple){
            for(let j=-w+.25;j<w;j+=.63)beam(m,pt(j,.045,r*side),pt(j,rise+.046,0),.085,'#87a28b');
            beam(m,pt(side*(w-.8),rise+.15,0),pt(side*(w+.44),rise+.98,0),.26,jade);
            beam(m,pt(side*(w+.4),rise+.98,0),pt(side*(w+.69),rise+1.05,0),.14,gold);
          }
        }
        beam(m,pt(-w,rise+.09,0),pt(w,rise+.09,0),temple?.32:.18,temple?'#dda954':cream);
      }
    }
    if(b.id===14254233){
      // Reception lift and enclosed uphill walkway, distinct from the fort.
      const f={at:(u,h,d)=>[6658+u*.8-d*.6,h,1473+u*.6+d*.8]};
      block(m,f,0,t-1,7,23,-3.5,7,'#b7ac9c');
      block(m,f,0,t,4.1,21,-3.62,.16,glass);
      block(m,f,0,t+21.6,8,.64,-4,8,cream);
      block(m,f,30,t+18,55,2.84,-1.8,3.6,glass);
      block(m,f,30,t+20.84,55,.4,-2,4,stone);
      for(const u of [16,35,53])block(m,f,u,11,1.23,t+7,-1.25,2.5,'#958f80');
      if(!far)for(let j=4;j<58;j+=3)block(m,f,j,t+18,.22,2.9,-1.91,3.82,cream);
    }
  }
  const chaiPaint={
    resortTower:['#e4e2cf','#396f7a','#8cbcc3'],resortBase:['#b4b8a7','#256e77','#334f57'],
    harmonyTower:['#e3d5bc','#bd8057','#98a9a2'],cheerTower:['#d4d2c9','#85849d','#94a8ae'],
    estateTower:['#e1daca','#799f90','#94a09c'],fullTower:['#e3d6c7','#ba7c72','#9eaca8'],
    siuCollege:['#e3cfaa','#904637','#829c9b'],siuMall:['#eddba6','#9b483e','#4d6868'],
    siuCivic:['#d9ddcf','#317067','#446c75'],
    hengTower:['#e2d7c9','#c48874','#819fa5'],jadeTower:['#d5d1b9','#547b70','#9aada5'],
    cwRail:['#cfcec0','#305e78','#577179'],cwBus:['#cbc6ac','#255599','#455760'],
    cwWorks:['#b0aaa0','#865244','#7f9293'],cwClinic:['#e6e0cb','#ac4a3c','#89a5ae'],
    cwCivic:['#e4cdb2','#427f88','#73989d'],paradise:['#efd9b1','#834135','#46585c'],
    cwArcade:['#d2c0a3','#266c60','#587780'],wahHa:['#eadbbc','#cd814e','#517071'],
    lawUk:['#d3cabc','#693c29','#42372d'],ySquare:['#c3c7bb','#90b533','#354650']
  };
  function lawRoof(m,b,far){
    const t=b.top,[a,d,e,c]=b.p;
    const ridge=(p,q)=>[(p[0]+q[0])/2,t+2.06,(p[1]+q[1])/2];
    const left=ridge(a,c),right=ridge(d,e),edge=([x,z])=>[x,t,z];
    for(const [p,q,r] of [[a,c,left],[d,e,right]])m.tri(edge(p),edge(q),r,'#eee3cb');
    for(const [p,q] of [[a,d],[c,e]]){
      const eave=([x,z],r)=>[x+(x-r[0])*.13,t-.27,z+(z-r[2])*.13];
      const l=eave(p,left),r=eave(q,right);
      m.quad(l,r,right,left,'#4c4942');
      beam(m,l,r,.21,'#523628');
      if(!far){
        const mix=(v,w,u)=>v.map((x,i)=>x+(w[i]-x)*u);
        for(let j=0;j<=23;j++)beam(m,mix(l,r,j/23),mix(left,right,j/23),.074,'#7e776b');
      }
    }
    beam(m,left,right,.31,'#735044');
  }
  function chaiFace(m,s,f,b,type,y,t,entry,far){
    const [wall,trim,pane]=chaiPaint[type],w=f.w,h=t-y;
    if(h<1)return;
    if(type==='resortBase'){
      rect(m,f,0,y,w,5.44,.05,'#8e9b94');
      rect(m,f,0,y+.89,w,3.17,.09,pane);
      if(!far&&w>7)for(let u=3;u<w;u+=5)rect(m,f,u-w/2,y,.47,5.44,.14,cream);
      return;
    }
    if(type==='lawUk'){
      rect(m,f,0,y-.3,w,.86,.045,'#796e60');
      if(!entry||far)return;
      // Granite threshold and a paved forecourt inside the museum grounds.
      block(m,f,0,y-.24,w-.1,.34,0,5.65,'#afa28c');
      for(let j=1;j<8;j++)block(m,f,0,y+.1,w-.12,.025,j*.69,.042,'#806e55');
      for(const side of [-1,1]){
        block(m,f,side*(w*.5-.2),y+.08,.32,.45,.1,5.55,'#887a65');
        block(m,f,side*(w*.5-.2),y+.53,.36,.08,.1,5.55,stone);
      }
      block(m,f,0,y,2.28,2.7,.05,.2,trim);
      for(const side of [-1,1]){
        rect(m,f,side*.48,y,.89,2.48,.27,pane);
        const u=side*w*.32;
        rect(m,f,u,y+1.3,1.04,1.15,.09,trim);
        for(let j=-2;j<=2;j++)rect(m,f,u+j*.18,y+1.37,.12,1,.12,pane);
      }
      block(m,f,0,y+2.71,3.55,.17,.05,.73,trim);
      label(s,f,0,y+3.36,.23,3.55,.83,...names[b.id],trim,cream);
      return;
    }
    const tower=type.endsWith('Tower'),bus=type==='cwBus',works=bus||type==='cwWorks';
    const rail=type==='cwRail',arcade=type==='paradise',youth=type==='ySquare';
    const foot=b.base>2?y:y+Math.min(h*.55,works?5.6:4.54),rise=t-foot-.56;
    if(rise>.8){
      const floors=Math.max(1,Math.round(rise/(tower?3.04:works?4.2:3.6)));
      rect(m,f,0,foot,w-.16,rise,.055,pane,[0,0,Math.max(1,Math.round(w/(works?3.55:2.5)))/16,floors/16]);
      if(w>=3.3){
        rect(m,f,0,t-.55,w,.45,.09,trim);
        if(tower){
          rect(m,f,-w*.41,foot,.42,rise,.1,trim);
          if(!far)for(let j=1;j<floors;j+=4)rect(m,f,0,foot+j*rise/floors,w,.29,.12,wall);
        }else{
          const n=Math.ceil(w/(works?9:6.5));
          for(let j=1;j<n;j++)rect(m,f,(j/n-.5)*w,foot,rail?.75:.46,rise,.11,wall);
          for(let j=0;j<floors;j+=type==='wahHa'||bus?1:3)
            rect(m,f,0,foot+j*rise/floors,w,rail?.84:.42,.15,j===0&&bus?'#f8c234':trim);
        }
      }
    }
    if(type==='resortTower'&&w>4){
      for(const side of [-1,1])rect(m,f,side*w*.42,foot,.48,rise,.22,cream);
      if(!far&&w>6)for(let j=0;j<5;j++)rect(m,f,0,t-3-j*1.4,w,.64,.24,trim);
    }
    if(type==='siuCivic'&&w>7&&rise>8){
      for(let j=0;j<3;j++){
        const v=foot+rise*(j+.2)/3;
        block(m,f,0,v,w-.1,.46,.22,.65,cream);
        if(!far)for(let k=0;k<5;k++)rect(m,f,0,v+.56+k*.37,w,.18,.32,trim);
      }
    }
    if(type==='siuMall'&&w>6)for(let j=0;j<3;j++)
      rect(m,f,0,foot+2+j*.54,w,.31,.21,j===1?'#e6ab4c':cream);
    if(youth&&w>8&&rise>20){
      const cols=Math.ceil(w/6),step=w/cols;
      for(let j=0;j<cols;j++){
        const u=(j+.5)*step-w/2;
        for(let k=0;k<3;k++){
          const v=foot+2+k*7.4+(j%2)*1.2;
          block(m,f,u,v,step-.15,7.2,.17,.56,trim,'#557421');
          rect(m,f,u,v+.74,step-.97,5.67,.76,pane);
          if(!far)rect(m,f,u,v+.74,.13,5.67,.8,trim);
        }
      }
    }
    if(w<3||far||h<3.45)return;
    if(b.base<=2){
      const n=Math.max(1,Math.floor(w/(works?6.4:tower?6:4.3))),step=w/n;
      rect(m,f,0,y,w,foot-y,.07,tower?trim:pane);
      for(let j=0;j<n;j++){
        const u=(j+.5)*step-w/2;
        rect(m,f,u-step*.45,y,.32,foot-y,.14,wall);
        if(works){
          rect(m,f,u,y,step*.8,foot-y-.55,.16,j%3?'#647178':'#303738');
          if(j%3)for(let i=1;i<6;i++)rect(m,f,u,y+i*.73,step*.8,.055,.19,'#a6b1af');
        }else if(arcade){
          for(let k=0;k<8;k++){
            const at=(i,r)=>f.at(u+r*Math.cos(i*Math.PI/8),y+2.42+r*Math.sin(i*Math.PI/8),.22);
            m.quad(at(k,1.58),at(k,1.86),at(k+1,1.86),at(k+1,1.58),cream);
          }
        }
      }
    }
    if(!entry)return;
    const signW=Math.min(w*.89,type==='cwClinic'?22:15.5),signH=Math.min(2.35,signW*.21,h*.34);
    const v=y+Math.min(h*.71,works?6.9:5.15);
    if(b.base<=2){
      block(m,f,0,v-signH*.5-.32,signW,.28,.16,.86,rail?trim:stone);
      if(!works)for(const side of [-1,1])rect(m,f,side*signW*.127,y,signW*.24,Math.min(3.5,h*.45),.25,'#293f43');
    }
    if(type==='cwClinic'){
      rect(m,f,0,t-9,8,8,.18,cream);
      rect(m,f,0,t-8,2,6,.21,trim);
      rect(m,f,0,t-6,6,2,.23,trim);
    }
    label(s,f,0,v,.87,signW,signH,...names[b.id],youth?pane:rail?'#ae2931':trim,youth?'#d2f074':cream);
  }
  function draw(b,g,s,l,height,far,shared){
    const type=lots.get(b.id),walls=faces(b.p),t=type==='resortBase'?10.9:b.top;
    const m=shared||(g&&shell('北角',g,'rooms'));
    if(type==='restBase'){
      // The survey includes the pavilion roof. Only the terrace is solid.
      if(m){
        for(const f of walls)rect(m,f,0,b.basePD-6,f.w,6.1,0,'#8e8370');
        cap(m,b.p.map(([x,z])=>[x,b.basePD+.1,z]),stone);
        if(!shared)m.finish();
      }
      return;
    }
    if(type==='beacon'||type==='radio'||type==='fort'||type==='memorial'){
      if(m){ridgeBuilding(m,s,b,type,walls,height,far);if(!shared)m.finish()}
      return;
    }
    if(type==='fireboat'){
      if(m){fireboat(m,s,far);if(!shared)m.finish()}
      return;
    }
    const pier=type==='pier',brick=type==='brick',theatre=type==='theatre',bazaar=type==='market',college=type==='college';
    const color=palette[type]?.[0]||({brick:'#a34e37',gallery:glass,theatre:'#d9bc91',pier:'#c0d8cf',hall:'#ca9673',college:'#dbb58a',office:'#93aeb5',mall:'#bcac95',garden:'#c19b82',hill:'#ded2bf',wharf:'#d0b69b'})[type]||['#b6ad97','#aeb7ad','#c8ae91'][b.id%3];
    const front=f=>{
      const [x,,z]=f.at(0,0,0),[a,,c]=f.at(0,0,1);
      if(chaiPaint[type]){
        if(b.id===14297065)return x>7522&&z<2568&&c<z;
        if(b.id===14233353)return x<6850&&z<3565&&c<z;
        const target=chaiFront[b.id];
        return target&&(target[0]-x)*(a-x)+(target[1]-z)*(c-z)>0;
      }
      if(shauKeiWan[type]){
        if(type==='eastStreet')return eastFront[b.id]*(a-x)>.48;
        if(!names[b.id])return false;
        if([14049140,14173173,14142095,14305214,14045632,14069327,14254233].includes(b.id))return a<x-.5;
        if([14047246,14249571].includes(b.id))return a>x+.55;
        return [14155515,14091051,14259672,14247643].includes(b.id)?f.nz>.48:f.nz<-.48;
      }
      if(palette[type])return !!names[b.id]&&streetFace(b.id,f);
      if(bazaar)return Math.abs(z-542.6+.211*(x-2760))<15&&(c-z)*(542.6-.211*(x-2760)-z)>.55;
      if(theatre||type==='hall'||type==='mall')return f.nz>.5;
      if(pier)return Math.abs(f.nz)>.8;
      if(b.id===14063577||brick)return a>x+.5;
      return true;
    };
    const candidates=walls.filter(f=>f.w>2.4&&front(f)).sort((a,b)=>b.w-a.w);
    const main=candidates[0];
    for(const f of walls){
      const w=f.w,[x,,z]=f.at(0,0,0),y=b.base>2?b.basePD:Math.min(t-1,height(x,z));
      const base=b.base>2?b.basePD:Math.min(y-.8,b.basePD-.25),shop=bazaar&&candidates.includes(f);
      const entry=f===main||shop||pier&&candidates.includes(f)&&w>9;
      if(entry&&t-y>3.4)l?.litPanel(f.at,0,y+2.34,shop?1.6:.47,Math.min(w*.82,14),.13,pier?'#a9eced':'#ffe2a3');
      if(!m)continue;
      rect(m,f,0,base,w,t-base,0,chaiPaint[type]?.[0]||color);
      if(w<1.15)continue;
      if(chaiPaint[type]){
        chaiFace(m,s,f,b,type,y,t,entry,far);
        continue;
      }
      if(shauKeiWan[type]){
        bayFace(m,s,f,b,type,y,t,entry,far);
        continue;
      }
      if(saiWanHo[type]){
        saiWanHoFace(m,s,f,b,type,y,t,entry,far);
        continue;
      }
      if(palette[type]){
        elevation(m,s,f,b,type,y,t,entry,far);
        continue;
      }
      if(brick){
        if(!far){
          const n=Math.max(1,Math.floor(w/3.2));
          for(let j=0;j<n;j++){
            const u=(j+.5-n/2)*w/n,d=Math.min(1.4,w/n*.66);
            rect(m,f,u,t-3.84,d,2.68,.06,cream);
            rect(m,f,u,t-3.71,d*.86,2.39,.09,'#29443d');
            rect(m,f,u,t-3.71,.06,2.4,.12,stone);
            rect(m,f,u,t-2.14,d*.89,.09,.13,stone);
            block(m,f,u,t-3.97,d+.12,.14,0,.19,stone);
          }
          rect(m,f,0,t-.41,w,.15,.08,cream);
        }
      }else if(theatre){
        rect(m,f,0,t-1.16,w,1.05,.08,'#96553f');
        if(w>8){
          if(!far&&f!==main)relief(m,f,t);
          for(let i=0;i<3;i++)rect(m,f,0,t-2.3-i*.38,w,.16,.15,cream);
          if(!far){
            block(m,f,0,y+3.1,w,.41,0,1.67,'#c49c6e');
            rect(m,f,0,y,w-.45,3,.06,'#453330');
            for(let a=-w/2+.6;a<w/2;a+=1.36)rect(m,f,a,y,.11,3,.14,gold);
          }
        }
      }else if(pier){
        rect(m,f,0,t-1,w,.86,.12,jade);
        if(w>3){
          rect(m,f,0,t-4.46,w-.18,3.28,.05,'#284044');
          const n=Math.ceil(w/(far?10:3.6));
          for(let j=0;j<n;j++)rect(m,f,(j+.5-n/2)*w/n,t-4.6,.38,3.55,.09,cream);
          if(!far){
            block(m,f,0,t-1.43,w,.16,0,.7,cream);
            rect(m,f,0,t-3.21,w,.24,.14,'#80ad9c');
            for(let a=-w/2+1.5;a<w/2;a+=6)block(m,f,a,-1,.45,4.7,.1,.28,'#282f2e');
          }
        }
      }else{
        const door=entry&&t-y>5.6&&(names[b.id]||shop||type==='mall'||type==='hall');
        const v=door?y+4.34:Math.max(base+.3,Math.min(b.basePD,y)+.42),h=t-v-.37;
        if(h>1&&w>1.5){
          const n=Math.max(1,Math.round(h/(college?3.75:type==='office'?4:3.13)));
          rect(m,f,0,v,w-.34,h,.038,type==='office'?'#385e72':glass,[0,0,Math.ceil(w/2.1)/16,n/16]);
          if(!far&&w>3){
            for(let j=0;j<n;j++){
              const rise=v+j*h/n;
              rect(m,f,0,rise,w-.08,h/n*(type==='office'?.12:college?.35:.27),.078,color);
              if((shop||college)&&j<5)block(m,f,0,rise+.09,w-.14,.15,.09,.37,cream);
              if(shop&&j<(window.HKScenery?.compact?2:5)){
                const x=w*.28;
                block(m,f,x,rise+.29,.77,.54,.08,.4,stone);
                rect(m,f,x,rise+.43,.64,.22,.51,'#63605c');
                rect(m,f,0,rise+.94,w-.3,.08,.52,jade);
              }
            }
            const divs=Math.ceil(w/(type==='office'?4:6));
            for(let j=1;j<divs;j++)rect(m,f,(j-divs/2)*w/divs,v,type==='office'?.21:.44,h,.12,cream);
          }
        }
        if(door&&!far){
          if(shop)market(m,s,f,y,b);
          else{
            rect(m,f,0,y,w-.16,4.18,.1,'#234351');
            for(let u=-w/2+.5;u<w/2;u+=2.15)rect(m,f,u,y,.105,3.01,.16,stone);
            block(m,f,0,y+2.71,w,.24,.12,.85,cream);
          }
        }
      }
      if(!far&&entry&&college&&b.base<2&&t-y>9&&w>10){
        const span=Math.min(w-1,12);
        for(const side of [-1,1])block(m,f,side*(span/2-.25),y,.45,3.1,.1,1.4,cream);
        block(m,f,0,y+2.91,span,.22,.08,1.68,'#a47750');
        for(let i=0;i<3;i++)block(m,f,0,y-.17+i*.11,span-.92,.14,.06,1.86-i*.42,stone);
        for(let i=-2;i<=2;i++)rect(m,f,i*.87,y+.21,.072,2.4,.19,cream);
      }
      if(!far&&entry&&names[b.id]&&w>3&&t-y>3.7){
        const wide=Math.min(w*.92,theatre?14:brick?5:16),h=theatre?2.48:Math.min(1.64,wide*.19);
        const mid=theatre?t-5.35:pier?t-2.43:brick?t-.87:y+3.61;
        const d=pier?.76:.36,back=theatre?red:pier?jade:college?'#773932':'#24444d';
        block(m,f,0,mid-h/2,wide,h,.17,d-.17,back);
        label(s,f,0,mid,d+.045,wide-.06,h-.06,...names[b.id],back,cream);
      }
    }
    if(!m)return;
    if(type==='resortBase'){
      if(b.p.some(([x])=>x<8220))resortDeck(m,s,l,far,b.top);
      return;
    }
    cap(m,b.p.map(([x,z])=>[x,t,z]),pier?'#92b4ad':'#9a988c');
    if(pier){
      const [x,z]=b.id===14055456?[3063,174]:[3166,132];
      const at=(u,y,d)=>[x+u*.977+d*.214,y,z-u*.214+d*.977];
      for(const side of [-1,1]){
        m.quad(at(side*9,t+.1,2),at(0,t+1.4,2),at(0,t+1.4,59),at(side*9,t+.1,59),'#78958e');
        for(let i=2;i<59;i+=far?14:4)beam(m,at(side*9,t+.2,i),at(0,t+1.5,i),.11,cream);
      }
      for(const d of [2,59])m.tri(at(-9,t,d),at(9,t,d),at(0,t+1.4,d),jade);
    }
    if(type==='resortTower'||type==='place'||type==='east'||type==='taikoo'||type==='seaview'||type==='kornhill'){
      // Lift overrun and screened plant are centred on a surveyed tower.
      const [x,z]=b.p.reduce(([x,z],[a,c])=>[x+a/b.p.length,z+c/b.p.length],[0,0]);
      if(t-b.basePD>48&&HKSanPoKong.contains(b.p,x,z)){
        const size=type==='place'?6:3;
        const roof={at:(u,h,d)=>[x+u,h,z+d]};
        block(m,roof,0,t,size*2,size*.67,-size,size*2,stone);
        if(!far){
          block(m,roof,0,t+size*.67,size*2.15,.19,-size*1.07,size*2.14,'#807e76');
          for(let j=1;j<=3;j++)rect(m,roof,0,t+j*size*.16,size*1.7,.16,size+.07,glass);
        }
      }
    }
    if(type==='siuCivic'){
      const roof={at:(u,y,d)=>[8198+.707*(u-d),y,3585+.707*(u+d)]};
      block(m,roof,0,t,47,.45,-16,32,'#698156');
      for(const side of [-1,1]){
        block(m,roof,0,t+.45,38,1,side*10-2,4,'#527881');
        if(!far)for(let i=-16;i<=16;i+=4)block(m,roof,i,t+1.45,.24,.18,side*10-2,4,stone);
      }
    }
    if(type==='woodside'){
      const at=(x,d,h)=>[4273+x,t+h,1636+d];
      for(const side of [-1,1]){
        m.quad(at(-14,side*14,0),at(14,side*14,0),at(8,0,3.8),at(-8,0,3.8),'#914c37');
        m.tri(at(side*14,-14,0),at(side*14,14,0),at(side*8,0,3.8),'#82402f');
      }
      beam(m,at(-8,0,3.8),at(8,0,3.8),.31,stone);
    }
    if(type==='lawUk')lawRoof(m,b,far);
    if(shauKeiWan[type])bayRoof(m,b,type,far);
    if(saiWanHo[type])saiWanHoRoof(m,s,b,type,far,l);
    if(type==='wetHall')rooftop(m,t,far);
    if(theatre)arches(m,t,far);
    if(b.id===14257064)gable(m);
    if(!shared)m.finish();
  }
  function batch(g,s,l,height,far){
    let mesh;
    return {draw(b){
      if(b.foundation||!owns(b.id))return false;
      mesh??=shell('北角・春秧街與寶馬山',g,'rooms');
      draw(b,g,s,l,height,far,mesh);
      return true;
    },finish(){mesh?.finish()}};
  }
  // Each shore span belongs to its own scenery cell. Neither the boardwalk
  // nor the former tram shelter is a road or a taxi spawn point.
  const shore=[[[2310,518],[2316,513],[2323,511],[2387,455],[2390,453],[2393,453],[2419,456],[2427,455],[2434,453],[2476,418],[2515,391],[2518,384],[2532,377],[2547,369],[2563,360],[2589,354],[2620,349],[2632,347],[2648,343],[2656,341],[2677,338],[2685,337],[2703,332],[2711,329],[2718,327],[2728,322],[2733,320],[2737,318],[2763,310],[2766,309],[2768,307],[2769,305],[2779,281],[2781,278],[2784,275],[2788,273],[2811,264],[2824,260],[2838,257],[2851,254],[2861,253],[2872,253],[2881,254],[2889,257],[2898,260],[2905,263],[2914,268],[2928,280],[2930,282],[2937,293],[2939,296],[2948,319],[2950,330]],[[3318,252],[3319,249],[3325,230],[3330,215],[3378,202],[3420,201],[3432,200],[3443,200],[3454,198],[3476,168],[3510,174],[3530,184],[3546,192],[3601,203],[3621,207],[3639,211],[3652,213],[3665,216],[3691,209],[3749,220],[3769,257],[3785,263],[3832,284],[3860,298],[3888,311],[3904,316],[3931,325],[3996,346],[4011,350],[4103,410],[4119,421]]];
  // Level courts step up the hillside. Use the same local frame for the
  // tree exclusion and paint so that trees remain outside the fences.
  const courts=[[3671,590,18.3,0,true],[3708.5,584,16.94,-.26,false],[3704,602,18.55,-.26,false]];
  // Chai Wan Park. OSM 101220539 and 1318933664 share the park's level terrace.
  const ponds=[[[7044.9,3332.9],[7048.7,3337.7],[7053.1,3349.1],[7057.1,3354.1],[7062.6,3357.2],[7080.0,3362.9],[7084.9,3367.5],[7088.3,3374.7],[7092.0,3377.4],[7094.3,3377.8],[7096.7,3377.5],[7100.5,3374.9],[7103.1,3370.4],[7111.8,3363.3],[7120.7,3351.4],[7130.1,3344.3],[7134.6,3336.7],[7137.0,3335.0],[7142.8,3334.2],[7147.8,3337.1],[7149.4,3339.6],[7149.7,3345.5],[7146.4,3350.2],[7143.7,3351.6],[7134.8,3353.0],[7129.5,3356.1],[7124.7,3363.8],[7109.9,3376.9],[7109.4,3382.7],[7106.4,3387.6],[7096.3,3393.9],[7091.5,3402.3],[7087.1,3407.3],[7084.2,3409.1],[7077.5,3410.4],[7074.1,3409.9],[7068.3,3406.5],[7066.1,3403.8],[7064.0,3397.4],[7064.1,3394.0],[7066.8,3387.8],[7069.2,3385.4],[7074.2,3382.9],[7073.6,3380.5],[7076.3,3376.3],[7074.8,3373.2],[7067.4,3368.8],[7053.4,3366.4],[7029.6,3373.6],[7018.7,3369.5],[7017.0,3362.4],[7023.1,3360.7],[7025.2,3364.1],[7033.7,3364.4],[7042.5,3359.3],[7040.8,3351.6],[7032.7,3346.5],[7023.1,3352.2],[7019.4,3348.8],[7028.2,3334.6],[7036.1,3328.2]],[[7127.6,3333.4],[7126.4,3334.3],[7123.7,3330.9],[7125.3,3329.6],[7102.9,3301.2],[7099.7,3302.1],[7098.8,3300.9],[7097.0,3302.3],[7095.9,3297.4],[7098.4,3293.2],[7103.1,3291.9],[7107.5,3294.1],[7105.9,3295.4],[7106.8,3296.6],[7105.2,3299.4],[7127.6,3327.8],[7129.2,3326.6],[7131.9,3330.0],[7129.9,3334.0]]];
  function resortDeck(m,s,l,far,t){
    // Restore the upper survey footprint across the taxi aisles. Leave
    // the road-cut footprint in place at ground level for driving.
    const p=[[8439,3313.5],[8314,3190],[8300,3188],[8210,3278],[8282,3319],
      [8333,3360],[8374,3398],[8439,3332],[8442,3321]];
    for(const y of [10.88,t])cap(m,p.map(([x,z])=>[x,y,z]),y===t?'#8d9f84':'#c5c2ae');
    for(const [j,f] of faces(p).entries()){
      const w=f.w;
      rect(m,f,0,10.88,w,t-10.88,0,'#c0c9bd');
      for(let k=0;k<3;k++){
        rect(m,f,0,12+k*7.8,w,5.6,.1,'#366374');
        rect(m,f,0,17.7+k*7.8,w,.49,.14,cream);
      }
      for(let u=2;u<w;u+=far?9:4.5)rect(m,f,u-w/2,11,.34,24,.19,'#9ab3ac');
      if(j===3||j===4||j===5){
        block(m,f,0,11.4,26,4,.2,.5,'#225765');
        if(!far)label(s,f,0,13.4,.75,25,3.8,'藍灣廣場','ISLAND RESORT MALL','#225765',cream);
      }
    }
    if(far)return;
    for(const [x,z,c,d,cn,en] of [[8269,3292,.707,.707,'藍灣半島過海站','CROSS-HARBOUR TAXIS'],
      [8376,3281,-.707,.707,'藍灣半島的士站','URBAN TAXIS'],[8329,3335,.82,-.57,'出口  小西灣道','EXIT  SIU SAI WAN ROAD']]){
      const f={at:(u,y,v)=>[x+c*u-d*v,y,z+d*u+c*v]};
      block(m,f,0,9.36,6,1.32,-.2,.24,jade);
      label(s,f,0,10.02,.08,5.8,1.23,cn,en,jade,cream);
      for(let j=-2;j<=2;j++){
        const v=j*9;
        block(m,f,0,10.69,4.6,.15,v,.47,cream);
        l?.litQuad?.(f.at(-2.2,10.66,v),f.at(2.2,10.66,v),
          f.at(2.2,10.66,v+.44),f.at(-2.2,10.66,v+.44),'#fff3cf');
      }
    }
  }
  function siuWalk(rows,props){
    const yaw=-Math.atan2(26.6,27),c=Math.cos(yaw),s=Math.sin(yaw),step=Math.hypot(27,26.6);
    for(const [x,z,i] of rows){
      const put=(u,y,v,w,h,d,col)=>props.add('box',x+u*c+v*s,y,z-u*s+v*c,w,h,d,col,yaw);
      put(0,5.14,0,step,.66,7.8,'#bda88c');
      put(0,5.49,2,step,.03,2.8,'#9d6154');
      for(const h of [5.9,6.53])put(0,h,-3.7,step,.1,.1,jade);
      for(let u=-step/2;u<step/2-.5;u+=step/8)put(u,6,-3.7,.1,1.15,.1,jade);
      put(6,5.76,-2.7,3,.62,.6,'#8d6242');
      if(i%3===1){
        for(const u of [-4,4])for(const v of [-1.9,1.9])put(u,7,v,.26,3.2,.26,cream);
        put(0,8.72,0,10,.35,5.2,'#427579');
        put(0,9.02,0,9,.26,3.2,'#719ca0');
      }
    }
  }
  // Survey pitch centre and long axis. One cell-local untextured mesh.
  function siuStadium(group,props,signs){
    const m=shell('小西灣運動場',group),x=8146,z=3163,y=5.55;
    const at=(u,h,v)=>[x+u,y+h,z+v];
    const box=(u,h,v,w,b,d,c)=>props.add('box',...at(u,h,v),w,b,d,c);
    const line=(a,b)=>beam(m,at(a[0],.065,a[1]),at(b[0],.065,b[1]),.105,cream);
    // Connect the two semicircles with tangent straights.
    const rim=(i,r,h)=>{
      const a=(i%21)*Math.PI/20+(i>=21?Math.PI:0);
      return at(r*Math.cos(a),h,(i>=21?-42:42)+r*Math.sin(a));
    };
    cap(m,Array.from({length:42},(_,i)=>rim(i,36.5,0)),'#53814d');
    for(let i=0;i<42;i++){
      const k=(i+1)%42;
      const strip=(a,b,c)=>m.quad(rim(i,a,0),rim(k,a,0),rim(k,b,0),rim(i,b,0),c);
      for(let j=0;j<8;j++){
        const r=36.5+j*1.22;
        strip(r,r+.09,'#eacaba');strip(r+.09,r+1.22,'#ad5948');
      }
      strip(46.26,50,'#8d493d');
      m.quad(rim(i,50,0),rim(k,50,0),rim(k,50,-.6),rim(i,50,-.6),'#757970');
    }
    for(const side of [-1,1]){
      line([side*33,-52],[side*33,52]);
      line([-33,52*side],[33,52*side]);
      for(const [a,b] of [[20,36],[9,46]]){
        line([-a,side*b],[a,side*b]);
        for(const end of [-a,a])line([end,side*b],[end,side*52]);
      }
      for(const u of [-3.66,3.66])box(u,1.25,52*side,.18,2.5,.18,cream);
      box(0,2.5,52*side,7.5,.18,.18,cream);
      box(side*73,2.1,0,1.7,4.8,121,'#a7b2aa');
      box(side*73,4.6,0,3,.38,121,'#487475');
      // Raked seating, alternating bays and exposed ribs over the cantilevers.
      for(let j=0;j<10;j++){
        const v=-60+j*12,back=side*72,lip=side*49;
        const top=q=>14.5+5.8*(1-(q/60)**2);
        const roof=(u,q)=>at(u,top(q)+(u===lip?1.8:0),q);
        m.quad(roof(back,v),roof(back,v+12),roof(lip,v+12),roof(lip,v),'#dee1d6');
        beam(m,roof(lip,v),roof(lip,v+12),.72,'#326b75');
        beam(m,roof(back,v),roof(lip,v),.42,stone);
        box(back,top(v)/2,v,1.12,top(v),1.12,'#a4a49c');
        beam(m,at(back,10,v),roof(side*58,v),.38,cream);
        for(let k=0;k<6;k++)box(side*(52+k*3.35),.65+k*1.55,v+6,3.37,1.58,11.95,k===2?stone:j%3?'#387c91':'#68a3ac');
        box(side*71,4.8,v+6,1,10.1,12,'#bcb9a8');
        box(side*71.6,6,v+6,.4,2.7,10,'#466569');
      }
      for(const end of [-1,1]){
        const a=side*55,b=end*67;
        box(a,15,b,.88,31,.88,'#989b95');
        box(a,31,b,9,3.4,.84,'#536265');
        for(let k=-2;k<=2;k++)box(a+k*1.68,31,b-.53*end,1.44,2.9,.32,'#eee6cd');
      }
    }
    line([-33,0],[33,0]);
    for(let i=0;i<24;i++){
      const pt=j=>[9.15*Math.cos(Math.PI*j/12),9.15*Math.sin(Math.PI*j/12)];
      line(pt(i),pt(i+1));
    }
    for(let j=0;j<2;j++){
      const v=j?91:-91;
      for(let u=-42;u<42;u+=6){
        box(u,1,v,.15,2.4,.16,stone);
        box(u+3,2,v,6,.14,.15,jade);
        box(u+3,1,v,6,.12,.13,jade);
      }
    }
    box(0,8.5,-96,22,9,1.2,'#25414a');
    for(const u of [-8,8])box(u,2,-96,.7,5,.7,'#767b78');
    box(-6,-.08,98,50,.28,9,'#ae9880');
    for(const side of [-1,1]){
      box(-6+side*38,1.7,side<0?90:98,14,3.7,5.6,'#cdc1a9');
      box(-6+side*38,3.65,side<0?90:98,14.6,.32,6.3,jade);
      for(let u=-5;u<=5;u+=2)box(-6+side*38+u,1.84,side<0?92.87:100.87,1.65,1.21,.12,glass);
    }
    box(-6,2,98,47,4.45,7,'#bda785');
    box(-6,4.55,98,48,.64,8.4,'#31788a');
    for(let u=-24;u<=12;u+=6)box(u,1.73,101.6,5,3.6,.25,glass);
    label(signs,{at},-6,4.1,102.4,21,2,'小西灣運動場','SIU SAI WAN SPORTS GROUND','#225768',cream);
    m.finish();
  }
  function chaiPark(group,props,tennis){
    if(!tennis){
      const m=shell('柴灣公園・湖畔',group);
      for(const ring of ponds){
        const path=ring.map(([x,z])=>[x,5.84,z]);
        cap(m,path,'#448d92');
        path.forEach((p,i)=>beam(m,p,path[(i+1)%path.length],.48,'#bfaa89'));
      }
      m.finish();
      return;
    }
    const box=(x,y,z,w,h,d,c)=>props.add('box',x,y,z,w,h,d,c,0);
    box(7007,5.73,3157,29,.22,105,'#4c8473');
    for(const x of [6999.8,7014.3])for(const z of [3120.5,3156.6,3192.6]){
      box(x,5.86,z,11,.05,23.8,'#466e8c');
      for(const side of [-1,1]){
        box(x+side*5.44,5.92,z,.12,.05,23.8,cream);
        box(x,5.92,z+side*11.85,11,.05,.11,cream);
        box(x,5.92,z+side*6.4,8.3,.05,.1,cream);
      }
      box(x,5.92,z,.1,.05,12.8,cream);
      box(x,6.34,z,12,.87,.08,'#334545');
      box(x,6.82,z,12,.07,.1,cream);
    }
    for(const z of [3115.8,3134.7]){
      box(7041.6,5.78,z,28.5,.18,15,'#9e6551');
      box(7041.6,5.92,z,.12,.06,15,cream);
      for(const side of [-1,1]){
        box(7041.6+side*11.4,5.9,z,5.6,.055,5,'#517979');
        box(7041.6+side*14.4,7.5,z,.16,3.35,.16,stone);
        box(7041.6+side*14.2,9.45,z,.12,1.1,1.8,cream);
      }
    }
  }
  function clearTree(x,z){
    if(x>4442&&x<4456&&z>3213&&z<3227)return true;
    if(x>8070&&x<8222&&z>3060&&z<3267)return true;
    if(x>=6991&&x<=7023&&z>=3102&&z<=3211||x>=7024&&x<=7058&&z>=3106&&z<=3145)return true;
    if(x>7014&&x<7153&&z>3289&&z<3413){
      for(const ring of ponds){
        let inside=false;
        for(let i=0,j=ring.length-1;i<ring.length;j=i++){
          const [a,b]=ring[i],[c,d]=ring[j];
          if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))inside=!inside;
        }
        if(inside)return true;
      }
    }
    if(x>4698&&x<4770&&z>805&&z<887||x>5049&&x<5094&&z>736&&z<758)return true;
    return x>3648&&x<3733&&z>566&&z<618&&courts.some(([cx,cz,,a])=>{
      const c=Math.cos(a),s=Math.sin(a),u=x-cx,v=z-cz;
      return Math.abs(u*c-v*s)<17.5&&Math.abs(u*s+v*c)<10.7;
    });
  }
  function playground(props,signs,height){
    for(const [cx,cz,y,a,basket] of courts){
      const c=Math.cos(a),s=Math.sin(a),length=basket?28:25,w=basket?15:13;
      const box=(u,h,d,l,r,b,col,rot=0)=>props.add('box',cx+u*c+d*s,y+h,cz-u*s+d*c,l,r,b,col,a+rot);
      box(0,-1.87,0,length+2,3.68,w+2,'#a59a82');
      box(0,-.04,0,length+1.84,.08,w+1.84,basket?'#548985':'#658866');
      box(0,.028,0,.11,.045,w,cream);
      for(let j=0;j<16;j++){
        const angle=j*Math.PI/8;
        box(1.8*Math.cos(angle),.03,1.8*Math.sin(angle),.74,.04,.1,cream,Math.PI/2-angle);
      }
      // Steps to the side of each pitch bridge the retaining wall.
      const reach=w/2+1,run=basket?9:5,sideExit=cz>600;
      for(let j=0;j<run;j++){
        const offset=.18+j*.36;
        if(sideExit)box(-length/2-1-offset,-.15-j*.17,-4,.39,.32,2.74,stone);
        else box(6,-.15-j*.17,-reach-offset,2.74,.32,.39,stone);
      }
      for(const side of [-1,1]){
        const u=side*length/2;
        for(const z of [-reach,reach]){
          for(let j=-2;j<=2;j++)if(sideExit||z>0||j!==1)box(j*length/5,.49,z,.08,.98,.08,jade);
          if(sideExit||z>0)box(0,.98,z,length,.085,.085,jade);
          else{
            box(2.2-length/4,.98,z,length/2+4.4,.085,.085,jade);
            box(3.8+length/4,.98,z,length/2-7.6,.085,.085,jade);
          }
        }
        box(0,.028,side*w/2,length,.045,.11,cream);
        box(u,.028,0,.11,.045,w,cream);
        for(const v of [-1,1])box(u-side*2.4,.03,v*2.4,4.8,.045,.09,cream);
        box(u-side*4.8,.03,0,.09,.045,4.8,cream);
        for(let j=-2;j<=2;j++)box(u+side*.72,1.84,j*w/4,.095,3.7,.095,jade);
        for(const h of [.4,1.35,2.45,3.65])box(u+side*.72,h,0,.085,.09,w+.3,jade);
        if(basket){
          box(u+side*.45,1.78,0,.16,3.52,.17,jade);
          box(u-side*.42,3.47,0,1.85,.15,.16,jade);
          box(u-side*1.27,3.53,0,.11,1.08,1.83,cream);
          box(u-side*1.6,3.05,0,.55,.096,.57,'#be4c32');
        }else{
          for(const v of [-1,1])box(u,1,v*1.5,.11,2,.11,cream);
          box(u,2,0,.11,.11,3.12,cream);
        }
      }
    }
    for(const x of [3663,3672,3681]){
      const y=height(x,572);
      for(const side of [-1,1])props.add('box',x+side*1.04,y+.15,572,.19,.65,.52,jade,0);
      props.add('box',x,y+.51,572,2.78,.13,.56,'#b88656',0);
      props.add('box',x,y+.82,571.76,2.78,.4,.09,'#b88656',0);
    }
    const y=height(3667,565);
    for(const x of [3664,3670])props.add('box',x,y+1,565,.14,2.4,.14,jade,0);
    label(signs,{at:(u,v,d)=>[3667-u,v,565-d]},0,y+1.73,.13,6.42,1.08,'健康村遊樂場','HEALTHY VILLAGE PLAYGROUND',jade,cream);
  }
  // Two banks of four courts north of Taikoo Wan Road. A shared stepped
  // plinth keeps the lines and nets above the interpolated terrain.
  function quarryPark(props,signs){
    const box=(x,y,z,w,h,d,c)=>props.add('box',x,y,z,w,h,d,c,0);
    for(const [z,y] of [[825,7.64],[867,6.35]]){
      box(4734,y-1.38,z,67.5,2.68,36,stone);
      box(4734,y-.04,z,67.46,.08,35.94,'#548572');
      for(let i=0;i<4;i++){
        const x=4708.8+i*16.8;
        box(x,y+.023,z,11.3,.04,24.3,'#436e83');
        for(const a of [-1,1]){
          for(const u of [4.12,5.49])box(x+a*u,y+.068,z,.105,.045,23.86,cream);
          box(x,y+.068,z+a*11.88,11,.045,.105,cream);
          box(x,y+.068,z+a*6.4,8.24,.045,.105,cream);
          box(x+a*6.2,y+.54,z,.11,1.1,.11,stone);
        }
        box(x,y+.068,z,.1,.045,12.8,cream);
        box(x,y+.52,z,12.4,.83,.065,'#263f3c');
        box(x,y+.97,z,12.4,.07,.09,cream);
      }
      for(const a of [-1,1]){
        for(let j=-4;j<=4;j++)box(4734+j*8.35,y+1.7,z+a*17.7,.1,3.4,.1,jade);
        box(4734,y+3.37,z+a*17.7,67,.08,.09,jade);
        box(4734,y+.68,z+a*17.7,67,1.36,.09,'#426e58');
        for(const x of [4701,4734,4767]){
          props.add('pole',x,y+4,z+a*16,.15,8,.15,stone);
          box(x,y+8,z+a*16,1.18,.47,.35,cream);
        }
      }
    }
    label(signs,{at:(u,v,d)=>[4734+u,v,884.8+d]},0,8,.14,8,1.16,'鰂魚涌公園','QUARRY BAY PARK',jade,cream);
  }
  // Share cross-sections with both maps. The full sill stays in the seawall
  // batch so the far arm doesn't vanish as individual quay cells unload.
  function shelterWalls(batch,color){
    const faces=['#717774','#a79f8e','#dfd5bc','#b5b19e','#c8c0ac','#908d82','#7c827b'].map(c=>color(c));
    const wet=color('#414e4c');
    for(const {sections} of HKKennedyTown.skwShelter){
      let prev;
      for(const [i,[outer,a,b,inner]] of sections.entries()){
        const at=([x,z],y)=>[x,y,z];
        const curb=[a[0]*.85+b[0]*.15,a[1]*.85+b[1]*.15];
        const row=[at(outer,-1.1),at(a,1.8),at(a,3.05),at(curb,3.05),
          at(curb,2.24),at(b,2.24),at(b,1.5),at(inner,-1.1)];
        if(prev)for(let i=0;i<faces.length;i++){
          batch.quad(prev[i],row[i],row[i+1],prev[i+1],i===6?wet:faces[i],undefined,i===0?wet:faces[i]);
        }
        if(i===0||i===sections.length-1){
          batch.quad(row[0],row[7],row[6],row[1],faces[0]);
          batch.quad(row[1],row[6],row[5],at(a,2.24),faces[1]);
          batch.quad(at(a,2.24),row[4],row[3],row[2],faces[3]);
        }
        prev=row;
      }
    }
  }
  // Only nearby cells carry armour stone and the small sector lights.
  function shelterDetails(cell,props){
    for(const [a,b] of cell.armour||[]){
      const yaw=Math.atan2(a[1]-b[1],b[0]-a[0]);
      const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/(HKScenery.compact?6:3.6));
      for(let i=0;i<count;i++){
        const t=(i+.5)/count,seed=Math.sin(a[0]+i*13.1);
        props.add('box',a[0]+(b[0]-a[0])*t,-.12+seed*.25,a[1]+(b[1]-a[1])*t,
          2.9+seed*.36,1.48,2.2,seed>0?'#828681':'#616d6e',yaw+seed*.34);
      }
    }
    for(const [x,z,tint,light] of cell.bayBeacons||[]){
      const pole=(y,h,w,col)=>props.add('pole',x,y,z,w/2,h,w/2,col);
      pole(2.64,1.1,1.7,'#c0b9a9');
      pole(4.56,3.05,.9,cream);
      pole(5.5,1.1,.94,tint);
      pole(6.15,.24,1.5,cream);
      pole(6.62,.78,.68,tint);
      pole(7.1,.22,.85,'#435557');
      for(const d of [-.38,.38]){
        props.litQuad([x+d,6.34,z-.32],[x+d,6.34,z+.32],[x+d,6.92,z+.32],[x+d,6.92,z-.32],light);
        props.litQuad([x-.32,6.34,z+d],[x+.32,6.34,z+d],[x+.32,6.92,z+d],[x-.32,6.92,z+d],light);
      }
    }
  }
  function redoubt(group){
    // OSM 184277025, tensile canopy on the high redoubt above the channel.
    const m=shell('鯉魚門・堡壘',group);
    const pt=(k,r,y)=>[6766+r*Math.cos(k*Math.PI/12),y,1574+r*Math.sin(k*Math.PI/12)];
    for(let i=0;i<24;i++){
      const a=pt(i,22,55.6),b=pt(i+1,22,55.6);
      m.quad(pt(i,22,48),pt(i+1,22,48),b,a,i%3?'#91836e':'#ac9b82');
      m.quad(a,b,pt(i+1,19,55.6),pt(i,19,55.6),stone);
      m.quad(pt(i,19,55.6),pt(i+1,19,55.6),pt(i+1,19,53.3),pt(i,19,53.3),'#5d5146');
      const e=j=>pt(j,20.7,58+Math.cos(j*Math.PI/3)*1.2);
      const c=j=>pt(j,7,60.9+Math.cos(j*Math.PI/3)*.64);
      m.quad(e(i),e(i+1),c(i+1),c(i),i%2?'#e5e1cf':'#f1edda');
      m.tri(c(i),c(i+1),[6766,65.2,1574],cream);
      if(i%3===0){
        beam(m,a,e(i),.24,glass);
        beam(m,e(i),c(i),.13,stone);
      }
    }
    m.finish();
  }
  // Eastern watershed. The radar installations sit on the two satellite
  // summits, not on the survey pillar. Keep their silhouettes in the same
  // static batch as the distant ridges, even beyond the street LOD radius.
  function skyline(batch,color){
    shelterWalls(batch,color);
    function ring(x,y,z,r,t,h,shade){
      const pt=(i,r,y)=>[x+r*Math.sin(i*Math.PI/8),y,z+r*Math.cos(i*Math.PI/8)];
      for(let i=0;i<16;i++)batch.quad(pt(i,r,y),pt(i+1,r,y),pt(i+1,t,y+h),pt(i,t,y+h),color(shade));
    }
    for(const [x,z,y,r] of [[5288,3111,542.3,10],[5514,3067,543.9,7]]){
      ring(x,y-26,z,r*.52,r*.52,27,'#ada99b');
      ring(x,y,z,r*.88,r*.88,1.2,'#496674');
      for(let i=-2;i<5;i++){
        const a=i*Math.PI/10,b=(i+1)*Math.PI/10;
        ring(x,y+1.2+r*(.59+Math.sin(a)),z,r*Math.cos(a),r*Math.cos(b),r*(Math.sin(b)-Math.sin(a)),i<0?'#b7c8cc':i<2?'#d9e4e6':'#faf9ef');
      }
    }
    for(let j=0;j<8;j++)ring(5582,491+j*6,3088,1.7-j*.18,1.52-j*.18,6,j%2?cream:red);
  }
  group('beacon',[14092997]);
  group('radio',[14093685,14093411,14295749,14094081,14253461]);
  group('restBase',[14207236]);
  group('fort',[14142900,14144327,14214657]);
  group('memorial',[14320262,14320263,14144117,14304776,14313637,14313638,14322543,14255308,14255310,14143493,14095032,14095029,14095027,14095028,14094975,14144115]);
  const ridgeNames={
    14320262:['西灣國殤紀念墳場','SAI WAN WAR CEMETERY'],
    14313637:['哥連臣角新廈靈灰安置所','SAN HA COLUMBARIUM'],
    14144117:['哥連臣角火葬場','CAPE COLLINSON CREMATORIUM'],
    14322543:['華人永遠墳場','CHINESE PERMANENT CEMETERY']
  };
  function ridgeBuilding(m,s,b,type,walls,height,far){
    const t=b.top,fort=type==='fort',hall=type==='memorial',lamp=type==='beacon';
    const finish=fort?'#817e6e':hall?'#d4c5a6':'#f5f3e3',trim=hall?'#674438':fort?'#58594d':'#708584';
    const main=walls.reduce((a,f)=>f.w>a.w?f:a);
    for(const f of walls){
      const [x,,z]=f.at(0,0,0),w=f.w,base=Math.min(height(x,z)-1,b.basePD-.6);
      rect(m,f,0,base,w,t-base,0,finish);
      if(w<1)continue;
      block(m,f,0,t-.42,w,.42,0,.28,trim);
      if(w<2)continue;
      if(hall){
        // Recessed galleries with stone piers, stepped up the surveyed hillside.
        const rows=Math.max(1,Math.floor((t-b.basePD)/4)),rise=(t-b.basePD)/rows;
        for(let i=0;i<rows;i++){
          const y=b.basePD+i*rise;
          rect(m,f,0,y+.86,w*.95,rise*.61,.08,'#454f4c');
          if(!far)block(m,f,0,y+.7,w,.2,0,.38,stone);
        }
        if(!far){
          const n=Math.ceil(w/3.6);
          for(let j=0;j<n;j++)block(m,f,w*((j+.5)/n-.5),b.basePD,.38,t-b.basePD-.44,0,.33,finish);
          if(f===main&&ridgeNames[b.id])label(s,f,0,t-1.5,.46,Math.min(13,w*.95),1.66,...ridgeNames[b.id],trim,cream);
        }
      }else{
        rect(m,f,0,t-2.45,w*.74,fort?.54:1.22,.06,glass);
        if(!far)for(let i=1;i<w/2;i++)rect(m,f,-w*.37+i*1.48,t-2.46,.15,1.24,.12,finish);
      }
    }
    cap(m,b.p.map(([x,z])=>[x,t,z]),fort?'#797c6a':stone);
    if(lamp){
      const f={at:(u,y,v)=>[8958+u,y,3811+v]};
      block(m,f,0,t,6,2.8,-3,6,finish);
      // Walk-around railing, square lantern and a narrow ladder.
      for(const i of [-1,1])for(const h of [.53,1.05]){
        block(m,f,0,t+h,10,.08,4*i,.08,trim);
        block(m,f,5*i,t+h,.08,.08,-4,8,trim);
      }
      for(let i=-5;i<=5;i+=2)for(const v of [-4,4])block(m,f,i,t,.08,1.1,v,.08,trim);
      for(const v of [-.48,.48])block(m,f,3.24,t,.09,2.8,v,.1,trim);
      for(let j=1;j<=8;j++)block(m,f,3.24,t+j*.33,.09,.07,-.48,.96,trim);
      block(m,f,0,t+2.8,3,1.85,-1.5,3,'#385362');
      block(m,f,0,t+3.25,3.1,.68,-1.55,3.1,'#fff6b2');
      block(m,f,0,t+4.65,3.8,.3,-1.9,3.8,finish);
      if(!far)for(const u of [-3,3])for(const v of [-3,3])block(m,f,u,t+2.8,.12,1,v,.12,trim);
    }
  }
  // Each feature is streamed with its own cell. No per-frame work, private
  // textures, dynamic lights or vehicles on the trails.
  const ridgeSites=[
    [5140,3325,'peak'],[3873,2822,'peak'],[4238,3138,'peak'],[7893,4488,'peak'],
    [4449,3220,'shelter'],[8418,4356,'rest'],[6710,2512,'battery'],[6733,2604,'mast'],
    [8805,4732,'bunker'],[8815,4702,'bunker'],[6621,4159,'arch'],[6642,4050,'lawn'],
    [8605,4954,'gate'],[4190,1607,'trail'],[7254,3869,'garden'],
    [6240,4338,'hall'],[6506,4313,'buddhist'],[7084,4036,'cemetery']
  ];
  function ridgeDetails(rows,props,signs,height,group){
    let mesh;
    for(const [x,z,kind,index] of rows){
      const y=kind==='rest'?151:height(x,z),yaw=kind==='shore'?-Math.atan2(14.73,19):kind==='arch'?-2.18:kind==='trail'?1.22:kind==='gate'?-Math.PI+.25:kind==='hall'?.54:0;
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const at=(u,h,v)=>[x+u*c+v*s,y+h,z-u*s+v*c];
      const box=(u,h,v,w,b,d,col)=>props.add('box',...at(u,h,v),w,b,d,col,yaw);
      const board=(u,h,v,w,b,cn,en,col=jade)=>{
        box(u,h,v,w,b,.14,col);
        label(signs,{at},u,h,v+.08,w*.98,b*.96,cn,en,col,cream);
      };
      if(kind==='shore'){
        // Interpolate pier and rail heights at common ends of each span.
        const m=mesh??=shell('白沙灣海濱',group),w=Math.hypot(19,14.73);
        const edge=(u,h)=>{
          const [a,,b]=at(u,0,-3);
          return [a,height(a,b)+h,b];
        };
        for(let j=0;j<6;j++){
          const u=w*(j/6-.5),v=w*((j+1)/6-.5);
          m.quad(edge(u,-1.1),edge(v,-1.1),edge(v,.38),edge(u,.38),'#908878');
          for(const h of [.47,1.19])beam(m,edge(u,h),edge(v,h),.105,jade);
          props.add('box',...edge(u,.65),.13,1.3,.13,cream,yaw);
        }
        if(index%3===1){
          for(const u of [-3,3])for(const v of [-1,1])box(u,1,v,.25,4.6,.25,cream);
          box(0,3.32,0,7.8,.3,3.8,jade);
          for(const u of [-2.6,0,2.6])box(u,3.56,0,.28,.24,4.3,stone);
          box(0,.4,0,5,.5,.76,'#9d7051');
        }
      }else if(kind==='peak'){
        box(0,-1,0,2.1,2.24,2.1,'#99978a');
        box(0,.77,0,.66,1.36,.66,cream);
        box(0,.85,0,.69,.34,.69,'#272927');
        box(0,1.48,0,.73,.09,.73,stone);
        for(let i=0;i<11;i++){
          const a=i*2.4,r=2+i%4,u=r*Math.cos(a),v=r*Math.sin(a);
          const m=mesh??=shell('山頂花崗岩',group);
          const h=height(x+u,z+v)-y,pt=(k,d)=>at(u+Math.cos(k*1.257)*d,h+(d>1?-.9:.33),v+Math.sin(k*1.257)*d);
          for(let k=0;k<5;k++){
            m.quad(pt(k,1.22),pt(k+1,1.22),pt(k+1,.55),pt(k,.55),'#857d6b');
            m.tri(pt(k,.55),pt(k+1,.55),at(u,h+.59,v),'#a8a08b');
          }
        }
      }else if(kind==='shelter'||kind==='rest'){
        const rest=kind==='rest',h=3.4;
        box(0,-1.4,0,7.1,3,7.1,'#aba086');
        for(const u of [-2.6,2.6])for(const v of [-2.6,2.6])box(u,h-1.66,v,.33,3.4,.33,red);
        for(const u of [-2.35,2.35])box(u,h-2.79,0,.65,.44,4,'#ae7751');
        const m=mesh??=shell('山徑涼亭',group);
        for(let j=0;j<4;j++){
          const p=(i,r,b)=>at(i%3===0?-r:r,h+b,i<2?-r:r),k=(j+1)%4;
          m.tri(p(j,4,0),p(k,4,0),at(0,h+2,0),'#994a34');
          beam(m,p(j,4,0),p(k,4,0),.24,'#653329');
          beam(m,p(j,4,0),at(0,h+2,0),.16,'#ddb487');
        }
        board(0,h-.49,2.82,3.3,.72,rest?'晨樂亭':'大風坳',rest?'CAPE COLLINSON':'QUARRY GAP');
        if(!rest){
          box(6,.3,2,.19,4.5,.19,'#654c39');
          board(6,1.98,2,3.8,.53,'畢拿山　←','MOUNT BUTLER');
          board(6,1.34,2,3.8,.53,'柏架山　→','MOUNT PARKER');
          for(const v of [-5,5]){
            box(-6,.81,v,2.5,.18,1,'#845a39');
            for(const u of [-.85,.85])box(-6+u,-.15,v,.28,1.8,.6,stone);
          }
        }
      }else if(kind==='battery'||kind==='bunker'){
        const fort=kind==='battery',r=fort?6:3.4;
        box(0,-2,0,r*2,5,r*2,'#888575');
        box(0,3.55,0,r*2+.52,.65,r*2+.52,'#787565');
        box(0,3.91,0,r*1.8,.12,r*1.8,'#8d8978');
        for(const side of [-1,1]){
          box(0,1.9,side*(r+.05),r*1.34,.45,.16,'#252c29');
          box(0,2.24,side*(r+.14),r*1.45,.22,.32,'#817c6b');
        }
        box(-r*.6,2,0,r*.8,2.6,r*2,'#635f53');
        for(const v of [-r+.25,r-.25])box(r*.25,2,v,r*1.48,2.52,.54,'#9c9686');
        if(fort)for(let j=0;j<15;j++){
          const a=j*Math.PI/9;
          props.add('box',x+9*Math.sin(a),y-.5,z+9*Math.cos(a),3.3,4,1.3,'#8b8979',a);
        }
      }else if(kind==='mast'){
        box(0,9,0,.57,22,.57,'#747469');
        for(let j=0;j<4;j++)box(0,12+j*2,0,3,.26,3,stone);
      }else if(kind==='lawn'||kind==='garden'){
        const rows=kind==='lawn'?10:5;
        for(let i=0;i<rows;i++)for(let j=-6;j<=6;j++){
          const u=j*2+i*.84,v=i*3-j*.54;
          const h=height(x+u,z+v)-y;
          box(u,h+.21,v,.56,1.18,.2,cream);
          box(u,h-.2,v,1.2,.49,.9,'#53704c');
        }
      }else if(kind==='trail'){
        for(const u of [-1.48,1.48])box(u,.64,0,.17,3.6,.17,'#644a35');
        board(0,1.56,0,3.34,1.22,'柏架山道自然徑','MOUNT PARKER ROAD');
        box(0,2.37,0,3.81,.27,1.05,jade);
      }else if(kind==='gate'){
        for(const u of [-3.35,3.35])box(u,.35,0,.62,4.3,.62,stone);
        box(0,.88,0,6.4,1.7,.22,'#556868');
        board(0,2.27,0,6.45,1,'歌連臣角懲教所','CAPE COLLINSON',glass);
      }else{
        const memorial=kind==='arch';
        const [cn,en]=({arch:['西灣國殤紀念墳場','SAI WAN WAR CEMETERY'],hall:['哥連臣角火葬場','CAPE COLLINSON CREMATORIUM'],
          buddhist:['佛教墳場','BUDDHIST CEMETERY'],cemetery:['華人永遠墳場','CHINESE PERMANENT CEMETERY']})[kind];
        for(const u of [-2.8,2.8])box(u,.5,0,.77,5.8,1,stone);
        box(0,3.62,0,7.1,.39,1.56,memorial?stone:jade);
        board(0,2.95,0,5.85,1.02,cn,en,memorial?glass:'#743529');
      }
    }
    mesh?.finish();
  }
  function allot(stream){
    // Reclaimed Pak Sha Wan: follow the seawall inside the existing land.
    for(let i=0;i<9;i++){
      const x=7146+i*19,z=1764+i*14.73;
      (stream.bucket(x,z).eastRidgeSites??=[]).push([x,z,'shore',i]);
    }
    for(const site of ridgeSites)(stream.bucket(site[0],site[1]).eastRidgeSites??=[]).push(site);
    stream.bucket(8146,3163).siuStadium=true;
    // Reclaimed waterfront. Keep the pedestrian run clear of the tower
    // footprints and stream its furniture independently of the stadium.
    for(let i=0;i<14;i++){
      const x=8142+i*27,z=2986+i*26.6;
      (stream.bucket(x,z).siuWalk??=[]).push([x,z,i]);
    }
    stream.bucket(7082,3350).chaiLake=true;
    stream.bucket(7018,3157).chaiCourts=true;
    stream.bucket(6766,1574).redoubt=true;
    // Inner lights follow OSM 2174961249–51; seat the outer pair on
    // the actual crest instead of their approximate offshore chart points.
    const green=['#197555','#70ffab'],port=['#be3426','#ff5246'],white=['#ede7dc','#fff5cf'];
    const lights=[[null,green],[port,green],[port,white]];
    HKKennedyTown.skwShelter.forEach(({sections},i)=>{
      for(let j=1;j<sections.length;j++){
        const [p,a]=sections[j-1],[q,b]=sections[j];
        const edge=([x,z],[u,v])=>[x*.56+u*.44,z*.56+v*.44];
        const l=edge(p,a),r=edge(q,b);
        (stream.bucket((l[0]+r[0])/2,(l[1]+r[1])/2).armour??=[]).push([l,r]);
      }
      lights[i].forEach((light,end)=>{
        if(!light)return;
        const center=([,a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
        const [x,z]=center(sections.at(end?-1:0)),[u,v]=center(sections.at(end?-2:1));
        const f=3/Math.hypot(u-x,v-z);
        (stream.bucket(x,z).bayBeacons??=[]).push([x+(u-x)*f,z+(v-z)*f,...light]);
      });
    });
    for(let k=0;k<4;k++)for(let j=0;j<11;j++){
      if((j+2*k)%7===4)continue;
      // Stagger the moorings and leave the marked west fairway open.
      const x=5890+j*38+k*8+Math.sin(9*j+5*k)*6,z=1242+k*32+Math.sin(j*2+k)*6;
      if(z>1288&&z<1352&&x>5935&&x<6190)continue;
      (stream.bucket(x,z).moorings??=[]).push([x,z,k,j]);
    }
    stream.bucket(4734,846).quarryTennis=true;
    stream.bucket(3687,592).healthyPlayground=true;
    for(const path of shore)for(let j=1;j<path.length;j++){
      const [x,z]=path[j-1],[a,b]=path[j],len=Math.hypot(a-x,b-z);
      if(len<.5)continue;
      const cx=(x+a)/2,cz=(z+b)/2;
      (stream.bucket(cx,cz).boardwalk??=[]).push([cx,cz,len,Math.atan2(z-b,a-x)]);
    }
  }
  function boardwalk(rows,props){
    for(const [x,z,len,yaw] of rows){
      const c=Math.cos(yaw),s=Math.sin(yaw);
      const box=(u,y,d,w,h,r,color)=>props.add('box',x+u*c+d*s,y,z-u*s+d*c,w,h,r,color,yaw);
      box(0,3.54,0,len+.32,.43,6.4,'#ae9271');
      box(0,3.77,-1.8,len,.052,2.36,'#768d89');
      for(const side of [-1,1]){
        box(0,4.72,side*3.07,len+.32,.09,.12,'#f6e8cd');
        box(0,4.15,side*3.07,len+.32,.08,.09,'#8d9e9b');
        for(let u=-len/2;u<len/2;u+=window.HKScenery?.compact?8:4)box(u,4.2,side*3.07,.09,1,.09,'#d6dcce');
      }
      for(let j=0;j<len/18;j++)box(-len/2+j*18,1.3,0,.9,4.3,3.7,'#888980');
    }
  }
  return {skyline,shelterDetails,ridgeDetails,siuWalk,siuStadium,chaiPark,redoubt,owns,batch,draw,allot,quarryPark,boardwalk,clearTree,playground};
})();
