// Roadside arrivals for landmarks whose doors, forecourts or piers are pedestrian-only.
window.HKHungGuide=(()=>{
  const districts=[
    ['紅磡','Hung Hom',1640,-1250],['紅磡灣','Hung Hom Bay',1630,-690,'红磡湾'],['黃埔','Whampoa',2055,-951,'黄埔'],['大環','Tai Wan',2304,-1210,'大环 大灣'],
    ['鶴園','Hok Yuen',1730,-1665,'鹤园 Hok Un'],['老龍坑','Lo Lung Hang',1310,-1750,'老龙坑'],['紅磡山','Hung Hom Hill',1092,-1607,'红磡山 十二號山 十二号山 No. 12 Hill No 12 Hill']
  ];
  const places=[
    ['hh-kwunyum','紅磡觀音廟','Hung Hom Kwun Yum Temple',114.18578,22.30795,'Kun Yam Street'],
    ['hh-coliseum','香港體育館（紅館）','Hong Kong Coliseum',114.18257,22.30169,'Cheong Wan Road'],
    ['hh-waterfront','紅磡海濱長堤','Hung Hom Harbourfront Promenade',114.19246,22.30235,'Tak Fung Street'],
    ['hh-promenade','紅磡海濱花園','Hung Hom Promenade',114.18801,22.30141,'Hung Luen Road'],
    ['hh-kerry','香港嘉里酒店','Kerry Hotel Hong Kong',114.18876,22.30183,'Hung Luen Road'],
    ['hh-metropolis','國際都會・置富都會','Fortune Metropolis',114.18314,22.30246,'Metropolis Drive'],
    ['hh-met-hotel','都會海逸酒店','Harbour Plaza Metropolis',114.18343,22.30157,'Metropolis Drive'],
    ['hh-grand','九龍海逸君綽酒店','Harbour Grand Kowloon',114.19199,22.30306,'Tak Fung Street'],
    ['hh-gov','九龍城政府合署','Kowloon City Government Offices',114.18954,22.31192,'Bailey Street'],
    ['hh-polyu','香港理工大學（主校園）','The Hong Kong Polytechnic University',114.17866,22.30460,'Yuk Choi Road'],
    ['hh-college','香港理工大學紅磡灣校園','PolyU Hung Hom Bay Campus',114.18476,22.30352,'Hung Lok Road'],
    ['hh-world','世界殯儀館','World Funeral Parlour',114.18257,22.30574,'Cheong Hang Road'],
    ['hh-intl','萬國殯儀館','International Funeral Parlour',114.18238,22.30589,'Cheong Hang Road'],
    ['hh-universal','寰宇殯儀館','Universal Funeral Parlour',114.18225,22.30634,'Cheong Hang Road'],
    ['hh-baker','必嘉街・黃埔街食肆','Baker Street & Whampoa Street',114.18464,22.30663,'Baker Street'],
    ['hh-sisun','時新快餐店舊址（黃埔街）','Former Si Sun Fast Food',114.18443,22.30596,'Whampoa Street'],
    ['hh-sungkit','崇潔美食街（步行入口）','Sung Kit Street',114.17+1922/103055,22.296+1805/110741,'Bailey Street'],
    ['hh-ship','黃埔號','The Whampoa',114.19003,22.30398,'Shung King Street'],
    ['hh-taiwan','大環山公園','Tai Wan Shan Park',114.19218,22.30613,'Wan Hoi Street']
  ];
  // Roadside approaches in the survey frame. Station passengers use the
  // east forecourt on level 2, never the bypass or tracks directly below.
  const stops=[
    ['station','紅磡站','Hung Hom Station',1288,-777,'Hung Hom Station taxi access','红磡站 紅磡火車站 红磡火车站 東鐵 屯馬線 HUH','transit'],
    ['mtr','黃埔站','Whampoa Station',1904,-1021,'Hung Hom Road','黄埔站 港鐵 B出口 紅磡道 红磡道 德民街 觀塘綫 WHA','transit'],
    ['market','紅磡市政大廈','Hung Hom Municipal Services Building',1760,-1264,'Ma Tau Wai Road','红磡市政大厦 紅磡街市 红磡街市 熟食中心 體育館 Hung Hom Market','shop'],
    ['pak','北帝古廟','Hung Hom Pak Tai Temple',1784,-1683,'Pak Kung Street','紅磡北帝廟 红磡北帝庙 北拱街','sight'],
    ['kawai','家維邨','Ka Wai Chuen',1708,-1416,'Fat Kwong Street','家维邨 家維邨商場 家維邨商场 佛光街','building'],
    ['estate','紅磡邨','Hung Hom Estate',1926,-1333,'Tai Wan Road','红磡邨 大環山邨 大环山邨 大環道','building'],
    ['square','紅磡廣場','Hung Hom Square',1814,-1554,'Ma Tau Wai Road','红磡广场 紅磡商業中心 马头围道','shop'],
    ['kaiser','凱旋工商中心三期','Kaiser Estate Phase 3',1922,-1618,'Hok Yuen Street','凯旋工商中心 鶴園 鶴園街 鹤园街 民樂街 Kaiser Estate','building'],
    ['laguna','海逸坊','The Laguna Mall',2164,-1453,'Hok Cheung Street','海逸豪园购物中心 鶴翔街 Laguna Verde','shop'],
    ['verde','海逸豪園','Laguna Verde',2330,-1282,'Laguna Verde Avenue','海逸豪园 海逸道 大環','building'],
    ['park','和黃公園','Hutchison Park',2237,-1280,'Tai Wan Road East','和黄公园 和記黃埔公園 大環道東','park'],
    ['pool','大環山游泳池','Tai Wan Shan Swimming Pool',2261,-1022,'Wan Hoi Street','大环山游泳池 大環山泳池 环海街 環海街','sight'],
    ['harbour','海名軒','Harbourfront Landmark',2275,-839,'Wan Hoi Street','海名轩 黃埔海濱','building'],
    ['garden','黃埔花園','Whampoa Garden',2154,-908,'Tak On Street','黄埔花园 黃埔天地 黄埔天地 德安街 青樺苑','shop'],
    ['gem','寶石戲院大廈','Lux Theatre Building',1665,-1174,'Bulkeley Street','宝石戏院大厦 寶其利街 宝其利街','building'],
    ['church','聖母堂','St. Mary’s Church',1864,-1224,'Dyer Avenue','紅磡聖母堂 红磡圣母堂 戴亞街','sight'],
    ['royal','半島豪庭','Royal Peninsula',1545,-1021,'Hung Hom South Road','半岛豪庭 红磡南道 紅磡南道','building'],
    ['mall','黃埔新邨','Whampoa Estate',1885,-1092,'Tak Man Street','黄埔新邨 黃埔新村 德民街','building']
  ];
  const aliases={
    'hh-ship':'黄埔号 黃埔船 黄埔船 黄埔天地 船景街 Whampoa Ship',
    'hh-coliseum':'红馆 香港体育馆 紅磡體育館 紅磡体育馆',
    'hh-kwunyum':'红磡观音庙 觀音街 Kwun Yam Temple',
    'hh-kerry':'香港嘉里酒店 红鸾道','hh-sungkit':'崇洁美食街 崇潔街 崇洁街',
    'hh-baker':'必嘉街 黄埔街','hh-taiwan':'大环山公园'
  };
  const kinds={};
  for(const [key,zh,en,x,z,street,alias,kind] of stops){
    const id='hhr-'+key;
    places.push([id,zh,en,114.17+x/103055,22.296-z/110741,street]);
    aliases[id]=alias;kinds[id]=kind;
  }
  function districtAt(x,z){
    if(x<1300 && !(x>940&&z< -1200&&z> -1870) && !(x>990&&z> -1050&&z< -445))return null;
    if(z< -2300||z>60)return null;
    if(x>1860&&x<2110&&z>=-1417&&z< -1210)return ['大環','TAI WAN'];
    if(x>1560&&x<1840&&z>=-1430&&z< -1100)return ['紅磡','HUNG HOM'];
    const d=districts.reduce((a,b)=>Math.hypot(b[2]-x,b[3]-z)<Math.hypot(a[2]-x,a[3]-z)?b:a);
    return [d[0],d[1].toUpperCase()];
  }
  return {places,districts,districtAt,aliases,kinds};
})();

if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[89,"庇利街","庇利街","Bailey St.",1928.2,-1813.0,"hh151396480",[2,29.35,-1,11.58]],[93,"紅磡（紅鸞道）公共運輸交匯處","紅磡（紅鸞道）公共運輸交匯處","Hung Hom (Hung Luen Road) Public Transport Interchange",1939.1,-620.3,"hh729450069",[1,22.6,1,3.1]],[102,"愛景街","愛景街","Oi King Street",1816.8,-756.6,"hh320529651",[4,30.1,1,4.43]],[105,"新圍街","新圍街","San Wai St.",1694.6,-1766.0,"hh151396644",[3,13.6,-1,4.98],'crossHarbour'],[107,"山谷道","山谷道","Valley Rd.",1418.0,-1524.4,"hh151396661",[1,27.1,1,4.73]],[204,"紅磡港鐵站（南候客位）","紅磡港鐵站","Hung Hom MTR Station",1294.9,-801.1,"hh33680201",[10,25.6,1,3.1],'crossHarbour'],[205,"紅磡港鐵站（北候客位）","紅磡港鐵站","Hung Hom MTR Station",1293.7,-709.4,"hh33680201",[19,31.6,1,3.1]]]);
