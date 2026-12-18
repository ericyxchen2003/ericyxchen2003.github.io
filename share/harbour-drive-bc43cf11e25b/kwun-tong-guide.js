// Drop-offs use public kerbs rather than the centres of podiums and railway platforms.
window.HKKwunTongGuide=(()=>{
  const sites=[
    ['station','觀塘站','Kwun Tong Station',5831,-1810,'Kwun Tong Road','观塘站 港鐵觀塘站 地铁站 MTR'],
    ['apm','創紀之城五期 apm','Millennium City 5 apm',5730,-1784,'Hoi Yuen Road','创纪之城五期 觀塘APM apm商場'],
    ['plaza','觀塘廣場','Kwun Tong Plaza',5764,-1695,'Hoi Yuen Road','观塘广场'],
    ['ym','裕民坊','Yue Man Square YM²',5735,-2005,'Hip Wo Street','裕民坊商場 觀塘市中心 裕民坊公共運輸交匯處 YM2'],
    ['grand','凱滙','Grand Central',5690,-2102,'Mut Wah Street','凯汇 凱匯 物華街'],
    ['market','瑞和街市政大廈','Shui Wo Street Municipal Services Building',5610,-2190,'Shui Wo Street','瑞和街街市 瑞和街市政大厦 公共圖書館'],
    ['centre','裕民中心','Yue Man Centre',5434,-2010,'Ngau Tau Kok Road','宜安街街市 裕民薈'],
    ['vista','觀月樺峯','Park Metropolitan',5785,-2098,'Yuet Wah Street','观月桦峰 觀月樺峰 觀月．樺峯 月華街'],
    ['tsui','翠屏邨','Tsui Ping Estate',6120,-2178,'Tsui Ping Road','翠屏北邨 翠屏南邨 翠榆樓'],
    ['pool','觀塘游泳池','Kwun Tong Swimming Pool',6146,-1631,'Tsui Ping Road','观塘游泳池 觀塘遊樂場 翠屏道'],
    ['court','觀塘法院','Kwun Tong Law Courts',6104,-1508,'Lei Yue Mun Road','观塘法院 觀塘裁判法院'],
    ['laguna','麗港城商場','Laguna Plaza',5988,-1188,'Cha Kwo Ling Road','丽港城 丽港城商场 麗港城 Laguna City'],
    ['pier','觀塘渡輪碼頭','Kwun Tong Ferry Pier',5360,-1248,'','观塘码头 觀塘碼頭 觀塘公眾碼頭'],
    ['park','觀塘海濱花園','Kwun Tong Promenade',5026,-1619,'Hoi Bun Road','观塘海滨花园 观塘海滨长廊 觀塘海濱長廊'],
    ['manulife','宏利金融中心','Manulife Financial Centre',5538,-1335,'Wai Yip Street','宏利金融中心 偉業街'],
    ['mill','The Millennity','The Millennity',5312,-1819,'How Ming Street','巧明街'],
    ['asia','1亞太中心','One Pacific Centre',5624,-1860,'Kwun Tong Road','1亚太中心 一亞太中心'],
    ['play','駿業街遊樂場','Tsun Yip Street Playground',5415,-1588,'Tsun Yip Street','骏业街游乐场'],
    ['industry','開源道','Hoi Yuen Road',5527,-1510,'Hoi Yuen Road','开源道 觀塘工業區 商貿區'],
    ['school','觀塘瑪利諾書院','Kwun Tong Maryknoll College',5900,-2503,'Hip Wo Street','观塘玛利诺书院']
  ];
  const boundary=[[4820,-1840],[5140,-2010],[5320,-2210],[5500,-2200],[5595,-2460],[5635,-2910],
    [5960,-2910],[6190,-2460],[6420,-1970],[6310,-1210],[6190,-590],[5650,-700],[5050,-1320]];
  return {places:sites.map(([id,n,en,x,z,street])=>['kwt-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['kwt-'+id,alias])),
    districts:[['觀塘','Kwun Tong',5750,-1860,'观塘 官塘 KwunTong']],
    districtAt(x,z){return x>4800&&x<6430&&z>-2920&&z<-580&&HKSanPoKong.contains(boundary,x,z)?['觀塘','KWUN TONG']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [113,'觀塘・佳廉道','佳廉道','Kai Lim Road',6189,-1776,'kwt906123989',[2,90,1,3.1],'crossHarbour'],
  [130,'觀塘・茜發道','麗港南街交界','Sin Fat Road',6121,-1018,'kwt1222752432',[2,6,-1,4.75],'crossHarbour'],
  [133,'觀塘・翠屏道','翠屏邨翠榆樓外','Tsui Ping Road',6111,-2182,'kwt1199162039',[1,14,1,4.75]],
  [138,'觀塘・月華街','佳景樓外','Yuet Wah Street',5820,-2057,'kwt156933468',[32,26,1,4.05]]
);
