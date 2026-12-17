// Public kerbs serve both the housing estates and the pedestrian market lanes.
window.HKNgauChiWanGuide=(()=>{
  // The off-ramp and on-ramp touch at the top of the Ping Shek PTI.
  // Route through the one-way loop instead of turning across the divider.
  const turns=window.HKTurnData;
  if(turns){
    const token=key=>{
      const i=turns.keys.indexOf(key);
      return i<0?turns.keys.push(key)-1:i;
    };
    turns.bans.push([3,token('ncw831230269:9'),token('ncw831230266:1')]);
  }
  const sites=[
    ['hung','彩虹邨','Choi Hung Estate',3867,-4289,'Tse Wai Avenue','彩虹村 彩虹邨天台籃球場 篮球场'],
    ['shek','坪石邨','Ping Shek Estate',4140,-4178,'Ping Shek Estate Taxi Access','坪石村 坪石邨的士站'],
    ['wan','彩雲邨','Choi Wan Estate',4628,-4158,'Clear Water Bay Road','彩云邨 彩云村 彩雲一邨 彩雲二邨'],
    ['civic','牛池灣市政大廈及文娛中心','Ngau Chi Wan Municipal Services Building and Civic Centre',4052.81,-4229.87,'Clear Water Bay Road','牛池湾文娱中心 牛池湾市政大厦'],
    ['home','聖若瑟安老院','St. Joseph’s Home for the Aged',4141,-4250,'Clear Water Bay Road','圣若瑟安老院 安老院舊址 St Joseph'],
    ['gateway','牛池灣鄉牌坊','Ngau Chi Wan Village Gateway',3944,-4400,'Lung Chi Path','牛池湾乡牌坊 牛池湾村 牛池灣鄉 龍池徑'],
    ['station','彩虹站','Choi Hung Station',4089.4,-4224.16,'Clear Water Bay Road','彩虹港鐵站 彩虹地铁站 MTR Choi Hung'],
    ["fire","牛池灣消防局","Ngau Chi Wan Fire Station",3964,-4256,"Clear Water Bay Road","牛池湾消防局 消防署"],
    ["market","牛池灣街市","Ngau Chi Wan Market",4071,-4234.5,"Clear Water Bay Road","牛池湾街市 熟食中心"],
    ["library","牛池灣公共圖書館","Ngau Chi Wan Public Library",4031,-4225.4,"Clear Water Bay Road","牛池湾公共图书馆 清水灣道11號"],
    ["sports","牛池灣體育館","Ngau Chi Wan Sports Centre",4096,-4241,"Clear Water Bay Road","牛池湾体育馆"],
    ["office","牛池灣鄉公所","Ngau Chi Wan Village Office",3948,-4397,"Lung Chi Path","牛池湾乡公所 大王宮 大王宫"],
    ["village","牛池灣村遊樂場","Ngau Chi Wan Village Playground",3923,-4417,"Lung Chi Path","牛池湾村游乐场"],
    ["garden","威豪花園","Grandeur Garden",3951,-4518,"Wing Ting Road","威豪花园"],
    ["garden2","怡富花園","Wealth Garden",3990,-4455,"Wing Ting Road","怡富花园"],
    ["school","彩虹邨天主教英文中學","Choi Hung Estate Catholic Secondary School",3831,-4343,"Tse Wai Avenue","彩虹邨天主教英文中学"],
    ["primary","中華基督教會香港區會基華學校","CCC Kei Wa Primary School",3782,-4404,"Wong Kuk Avenue","基华小学 基华学校 基華小學"],
    ["market2","金碧市場","Kam Pik Market",3751,-4372,"Wong Kuk Avenue","金碧市场"],
    ["mall","匯八坊","Infinity 8",4115,-4214,"Ping Shek Estate Taxi Access","汇八坊"],
    ["eight","清水灣道8號","8 Clear Water Bay Road",4115,-4230,"Clear Water Bay Road","清水湾道8号"],
    ["ping-school","坪石天主教小學","Ping Shek Catholic Primary School",4180,-4241,"Clear Water Bay Road","坪石天主教小学"],
    ["play","坪石遊樂場","Ping Shek Playground",4469,-3995,"Choi Shing Lane","坪石游乐场"],
    ["art","香港浸會大學視覺藝術院","HKBU Academy of Visual Arts",4115,-4031,"Ping Shek Lane","浸大启德校园 視藝院 啟德校園"],
    ["wan-primary","彩雲聖若瑟小學","Choi Wan St. Joseph’s Primary School",4273,-4273,"Choi Wan Taxi Access","彩云圣若瑟小学"],
    ["community","彩雲社區中心","Choi Wan Community Centre",4480.5,-4317.6,"Choi Fung Path","彩云社区中心"],
    ["peak","彩峰苑","Choi Fung Court",4427,-4343,"Choi Fung Path","彩峰苑"],
    ["wan-mall","彩雲商場","Choi Wan Shopping Centre",4600,-4150,"Clear Water Bay Road","彩云商场"],
    ["wan-market","彩雲街市","Choi Wan Market",4710,-4177,"Clear Water Bay Road","彩云街市"],
    ["third","彩雲商場三期","Choi Wan Shopping Centre Phase 3",4583,-4227.5,"Yau Lung Path","彩云商场三期"],
    ["fai","彩輝邨","Choi Fai Estate",4954,-4304,"Ngau Chi Wan Street","彩辉邨 彩辉村"],
    ["caritas","明愛培立學校","Caritas Pelletier School",4778,-4316,"Ngau Chi Wan Street","明爱培立学校"],
    ["good","德望學校（小學部）","Good Hope Primary School",4970,-4286,"Ngau Chi Wan Street","德望小学"],
    ["joseph","聖若瑟英文中學","St. Joseph’s Anglo-Chinese School",4875,-3995,"Choi Hing Road","圣若瑟英文中学"],
    ["sing","聖言中學","Sing Yin Secondary School",4616,-4032,"New Clear Water Bay Road","圣言中学"],
    ["park","牛池灣公園","Ngau Chi Wan Park",4583,-4482,"Fung Shing Street","牛池湾公园 豐盛街71號"],
    ["aria","峻弦","Aria",4488,-4771,"Fung Shing Street","峻弦"],
    ["quarters","豐盛街紀律部隊宿舍","Fung Shing Street Disciplined Services Quarters",4573,-4638,"Fung Shing Street","丰盛街纪律部队宿舍"],
    ["dawn","曉暉花園","Scenic View",4601,-4551,"Fung Shing Street","晓晖花园"],
    ["red-cross","瑪嘉烈戴麟趾紅十字會學校","Margaret Trench Red Cross School",4400,-4388,"Ping Ting Road East","玛嘉烈戴麟趾红十字会学校"]
  ];
  const boundary=[[3450,-4535],[3590,-4560],[3800,-4510],[3980,-4560],[4030,-5020],[4200,-4760],[4490,-4860],[5040,-4840],[5040,-4020],[4780,-3920],[4490,-3970],[4270,-3975],[4050,-3905],[3880,-3990],[3790,-4140],[3590,-4240]];
  const kinds=Object.fromEntries(sites.map(([key])=>['ncw-'+key,'building']));
  for(const [type,keys] of Object.entries({park:'park play village',shop:'market market2 mall wan-mall wan-market third',transit:'station',sight:'gateway home civic art hung'}))
    for(const key of keys.split(' '))kinds['ncw-'+key]=type;
  return {kinds,gates:{'牛池灣':'ncw-station'},places:sites.map(([key,n,en,x,z,street])=>['ncw-'+key,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([key,,,,,,alias])=>['ncw-'+key,alias])),
    districts:[['牛池灣','Ngau Chi Wan',4020,-4350,'牛池湾 彩虹 Choi Hung']],
    districtAt(x,z){return x>=3450&&x<=5050&&z>=-4880&&z<=-3900&&HKSanPoKong.contains(boundary,x,z)?['牛池灣','NGAU CHI WAN']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[109,"牛池灣・彩盛里","彩盛里","Choi Shing Lane",4492,-3997,"ncw557918198",[1,0.7,1,4.7]],[126,"坪石邨・地面","坪石邨地面","Ping Shek Estate Taxi Access",4139,-4182,"ncw945700717",[6,14.3,1,2.97]],[142,"坪石交匯處・一樓","坪石一樓","Ping Shek PTI (1/F)",4138,-4227,"ncw1212993231",[2,11.9,1,2.97]],[173,"牛池灣・彩雲聖若瑟小學","彩雲聖若瑟小學","Choi Wan Taxi Access",4269,-4280,"ncw110114365",[1,9.5,1,2.97]],[174,"牛池灣・彩雲巴士總站","彩雲巴士總站","Clear Water Bay Road",4639,-4159,"ncw543338498",[2,33.5,1,8.22]],[177,"牛池灣・豐盛街","豐盛街","Fung Shing Street",4587,-4625,"ncw758096364",[4,1.5,1,4.82]],[182,"牛池灣・牛池灣街","牛池灣街","Ngau Chi Wan Street",4951,-4313,"ncw156407776",[12,19.1,1,2.97]]]);
