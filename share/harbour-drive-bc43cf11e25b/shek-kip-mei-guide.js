// The interchange and residential access roads serve different levels of the hillside.
window.HKShekKipMeiGuide=(()=>{
  const areas=[
    ['大窩坪','Tai Wo Ping',-860,-5175,'大窝坪 大窩坪 Tai Wo Ping',[[-1880,-5515],[-1470,-5900],[-525,-5900],[20,-5420],[218,-5390],[286,-5220],[313,-5040],[375,-5008],[370,-4921],[305,-4926],[233,-5045],[64,-5076],[-120,-4880],[-405,-4770],[-683,-4788],[-1042,-4870],[-1370,-4780],[-1880,-4880]]],
    ['又一村','Yau Yat Tsuen',385,-4025,'又一村 Yau Yat Chuen',[[205,-4762],[340,-4805],[425,-4674],[589,-4510],[680,-4310],[699,-4160],[668,-3930],[586,-3703],[495,-3500],[304,-3460],[221,-3466],[213,-3745],[245,-3990],[175,-4200],[220,-4440]]],
    ['石硤尾','Shek Kip Mei',-300,-4295,'石硖尾 石硤尾 南山邨 大坑東邨',[[-1035,-4850],[-670,-4800],[-390,-4770],[-116,-4890],[200,-4800],[225,-4480],[173,-4220],[248,-3990],[180,-3700],[6,-3600],[-302,-3790],[-535,-4010],[-625,-4185],[-824,-4350],[-1150,-4490]]]
  ];
  const rows=[
    ['jccac','賽馬會創意藝術中心','Jockey Club Creative Arts Centre',-451,-4320,'Pak Tin Street','赛马会创意艺术中心 JCCAC 石硖尾工厂大厦'],
    ['park','石硤尾公園','Shek Kip Mei Park',-100,-4449,'Nam Cheong Street','石硖尾公园 足球场 网球场'],
    ['sports','石硤尾公園體育館','Shek Kip Mei Park Sports Centre',-80,-4562,'Nam Cheong Street','石硖尾公园体育馆'],
    ['paktin','白田邨','Pak Tin Estate',-349,-4533,'Pak Wan Street','白田邨 白云街'],
    ['station','石硤尾站','Shek Kip Mei Station',-158,-3942,'Woh Chai Street','石硖尾站 窝仔街'],
    ['namshan','南山邨・南山市場','Nam Shan Estate Market',34,-4054,'Tai Hang Sai Street','南山邨 南山市场 大坑西街'],
    ['inno','創新中心','InnoCentre',581,-4325,'Tat Chee Avenue','创新中心 達之路 达之路 又一村'],
    ['oasis','又一居','Parc Oasis',396.5,-4199.6,'Grandeur Road','又一居 瑰丽路 瑰麗路'],
    ['club','又一村花園俱樂部','Yau Yat Chuen Garden City Club',335,-3929,'Cassia Road','又一村花园俱乐部 高槐路'],
    ['chak','澤安邨','Chak On Estate',-582,-4935,'Chak On Road','泽安邨 澤安道 大窝坪'],
    ['heights','畢架山花園','Beacon Heights',-265,-5046,'Lung Ping Road','毕架山花园 筆架山花園 龙坪道'],
    ['dynasty','帝景峰','Dynasty Heights',-764,-5269,'Yin Ping Road','帝景峰 延坪道 大窝坪'],
    ["estate","石硤尾邨","Shek Kip Mei Estate",-400,-4123,"Woh Chai Street","石硖尾邨 美盛楼 美贤楼 石硖尾村","building"],
    ["market","石硤尾街市","Shek Kip Mei Market",-312,-4042,"Woh Chai Street","石硖尾街市 石硖尾商场 第十九座 第二十座","shop"],
    ["hall","石硤尾社區會堂","Shek Kip Mei Community Hall",-398,-4032,"Nam Cheong Street","石硖尾社区会堂 石硖尾商场","building"],
    ["food","石硤尾商場・平台熟食檔","Shek Kip Mei Commercial Centre",-390,-3941,"Berwick Street","石硖尾商场 熟食档 巴域街 大排档","shop"],
    ["library","石硤尾公共圖書館","Shek Kip Mei Public Library",-313,-4132,"Nam Cheong Street","石硖尾公共图书馆 石硖尾邨服务设施大楼 窝仔街100号","building"],
    ["mei","美禧樓","Mei Hei House",-304.7,-3961.4,"Shek Kip Mei Street","美禧楼 石硖尾健康院 美柏楼","building"],
    ["fire","石硤尾消防局","Shek Kip Mei Fire Station",-325,-4736,"Nam Cheong Street","石硖尾消防局","building"],
    ["centre","公共衞生檢測中心","Public Health Laboratory Centre",-377,-4747,"Nam Cheong Street","公共卫生检测中心","building"],
    ["ptmall","白田商場","Pak Tin Commercial Centre",-454,-4534,"Pak Wan Street","白田商场","shop"],
    ["community","白田社區綜合大樓","Pak Tin Community Complex",-121,-4474,"Pak Wan Street","白田社区综合大楼","building"],
    ["west","大坑西邨・重建地盤外","Tai Hang Sai Estate (redevelopment)",-128,-3980,"Wai Chi Street","大坑西邨 大坑西村 重建地盘 伟智街","building"],
    ["east","大坑東邨","Tai Hang Tung Estate",110,-3921,"Tai Hang Tung Road","大坑东邨 大坑东村 东裕楼","building"],
    ["tung","大坑東社區中心","Tai Hang Tung Community Centre",47,-3830,"Tong Yam Street","大坑东社区中心 棠荫街","building"],
    ["platform","南山商場・平台","Nam Shan Shopping Centre",74,-4029,"Tai Hang Tung Road","南山商场 南山邨平台 南丰楼 南乐楼 拱形爬架","shop"],
    ["namy","南山邨・南逸樓","Nam Yat House",59,-4317,"Nam Shan Chuen Road","南山邨 南逸楼 南山村道","building"],
    ["ming","銘賢書院","Ming Yin College",-171,-3946,"Woh Chai Street","铭贤书院","building"],
    ["holy","寶血會上智英文書院","Holy Trinity College",-128,-4044,"Wai Chi Street","宝血会上智英文书院","building"],
    ["gratia","宏恩基督教學院","Gratia Christian College",-174.3,-4104.1,"Wai Chi Street","宏恩基督教学院","building"],
    ["francis","聖方濟愛德小學","St. Francis of Assisi's Caritas School",-207,-4131,"Wai Chi Street","圣方济爱德小学","building"],
    ["school","深信學校","ELCHK Faith Lutheran School",-482.8,-4327.5,"Pui Tak Street","基督教香港信义会深信学校 培德街","building"],
    ["cheung","東華三院張明添中學","TWGHs Chang Ming Thien College",-130,-4697,"Nam Cheong Street","东华三院张明添中学 厂商会中学","building"],
    ["blind","香港盲人輔導會","Hong Kong Society for the Blind",-187.8,-4273.6,"Nam Cheong Street","香港盲人辅导会 赛马会盲人中心 普通眼科及低视能中心","building"],
    ["united","匯基書院","United Christian College",89,-3713,"Tong Yam Street","汇基书院","building"],
    ["plaza","名都廣場","Maintown Plaza",-274,-4266,"Wai Chi Lane","名都广场 南昌戏院大厦","shop"]
  ];
  function inside(x,z,p){
    let hit=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const [a,b]=p[i],[c,d]=p[j];
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit;
    }
    return hit;
  }
  return {districts:areas.map(a=>a.slice(0,5)),places:rows.map(([k,n,en,x,z,r])=>['skm-'+k,n,en,114.17+x/103055,22.296-z/110741,r]),
    kinds:Object.fromEntries(rows.filter(r=>r[7]).map(r=>['skm-'+r[0],r[7]||'building'])),
    aliases:Object.fromEntries(rows.map(r=>['skm-'+r[0],r[6]])),
    districtAt(x,z){const a=areas.find(r=>inside(x,z,r[5]));return a?[a[0],a[1].toUpperCase()]:null;}
  };
})();

window.HKYauYatGuide=(()=>{
  // Street-side stops. Retain kt-festival / kt-cityu and the three existing skm IDs.
  const rows=[
    ["hkpc","生產力大樓","HKPC Building",542.7,-4431.4,"Tat Chee Avenue","香港生產力促進局 香港生产力促进局 生产力大楼 HKPC"],
    ["bec","賽馬會環保樓","Jockey Club Environmental Building",567.8,-4410.2,"Tat Chee Avenue","商界環保協會 赛马会环保楼 BEC"],
    ["peach","桃源街遊樂場","To Yuen Street Playground",454.2,-4356.2,"To Yuen Street","桃源街游乐场","park"],
    ["heung","香島中學","Heung To Middle School",417.0,-4314.3,"To Yuen Street","香岛中学"],
    ["mary","瑪利諾神父教會學校","Maryknoll Fathers’ School",313.8,-4256.6,"To Yuen Street","玛利诺神父教会学校 中學部"],
    ["rosary","聖母玫瑰書院","Our Lady of the Rosary College",292.2,-4054.6,"Rose Street","圣母玫瑰书院"],
    ["pav","滶蘊・玫瑰街地盤外","Pavilia Rosa site",314,-4046,"Rose Street","玫瑰街28號 滶蕴"],
    ["village","又一村花園","Village Gardens",651.5,-4139.7,"Fa Po Street","又一村花园 花圃街"],
    ["grand","瑰麗新村","Grandeur Villa",559.7,-4049.9,"Tat Chee Avenue","瑰丽新村"],
    ["mount","畢架山峰","Mount Beacon",216.9,-4834.3,"Cornwall Street","毕架山峰"],
    ["post","又一村郵政局","Yau Yat Tsuen Post Office",611.9,-3908.6,"Fa Po Street","又一村邮政局 又一樓"],
    ["school","又一村學校","Yau Yat Chuen School",291.3,-3547.7,"Marigold Road","又一村学校"],
    ["chance","啟基學校","Chan’s Creative School",262.0,-3469.4,"Tat Chee Avenue","启基学校"],
    ["tak","德雅中學","Tak Nga Secondary School",518.6,-3792.8,"Tat Chee Avenue","德雅中学"],
    ["rhenish","九龍禮賢學校暨幼稚園","Kowloon Rhenish School",558.0,-3753.1,"Fa Po Street","九龙礼贤学校"],
    ["yw","女青又一村會所","YWCA Yau Yat Chuen Centre",255.2,-3927.7,"Begonia Road","女青又一村会所 紹邦幼兒學校"],
    ["mag","玉蘭路休憩花園","Magnolia Road Rest Garden",276.2,-3766.0,"Magnolia Road","玉兰路休憩花园","park"],
    ["os","丹桂路休憩花園","Osmanthus Road Rest Garden",334.0,-3699.0,"Osmanthus Road","丹桂路休憩花园","park"],
    ["beg","海棠苑","Begonia Court",429.2,-3992.0,"Begonia Road","海棠路"],
    ["peony","牡丹閣","Peonia Court",464.1,-3810.8,"Peony Road","牡丹阁 牡丹路"],
    ["dian","富安閣","Century Court",453.4,-3734.6,"Dianthus Road","富安阁 石竹路"],
    ["wist","紫藤閣","Wistaria Court",388.8,-3870.5,"Wistaria Road","紫藤阁 紫藤路"],
    ["verb","金暉苑","Sunshine Court",462.7,-3871.6,"Verbena Road","金晖苑 地錦路"]
  ];
  return {places:rows.map(([k,n,en,x,z,r])=>['yyt-'+k,n,en,114.17+x/103055,22.296-z/110741,r]),
    kinds:Object.fromEntries(rows.map(r=>['yyt-'+r[0],r[7]||'building'])),
    aliases:Object.fromEntries(rows.map(r=>['yyt-'+r[0],r[6]+' 又一村 Yau Yat Chuen']))};
})();

window.HKTaiWoPingGuide=(()=>{
  const rows=[
    ["peak","BEACON PEAK","Beacon Peak",-720.8,-5432.2,"Yin Ping Road","延坪道9號 延坪道9号"],
    ["verra","緹外","Mont Verra",-34.0,-5126.0,"Lung Kui Road","缇外 龍駒道3號"],
    ["rouge","緹山","Mont Rouge",150.2,-5282.1,"Lung Kui Road","缇山 龍駒道9號"],
    ["green","豐力樓","Green Garden",315.0,-4951.0,"Beacon Hill Road","丰力楼 筆架山道"],
    ["park","石硤尾配水庫遊樂場","Shek Kip Mei Service Reservoir Playground",-424.1,-4868.0,"Cornwall Street","石硖尾配水库游乐场 石硤尾配水庫球場","park"],
    ["look","龍翔道觀景台","Lung Cheung Road Lookout",160.9,-5222.2,"Lung Kui Road","龙翔道观景台 龍翔道觀景臺","sight"],
    ["centre","香港城市大學澤安中心","City University of Hong Kong Chak On Centre",-612.4,-4867.0,"Chak On Road","香港城市大学泽安中心 城大澤安中心"],
    ["tai","大窩坪海水配水庫外","Tai Wo Ping Salt Water Service Reservoir",-670.6,-4954.5,"Tai Woh Ping Road","大窝坪海水配水库 大窩坪道"],
    ["care","香港浸信會區樹洪伉儷康復護養院","HK Baptist Au Shue Hung Rehabilitation and Healthcare Home",-362.6,-4863.4,"Cornwall Street","香港浸信会区树洪伉俪康复护养院"]
  ];
  return {places:rows.map(([k,n,en,x,z,r])=>['twp-'+k,n,en,114.17+x/103055,22.296-z/110741,r]),
    kinds:Object.fromEntries(rows.map(r=>['twp-'+r[0],r[7]||'building'])),
    aliases:Object.fromEntries(rows.map(r=>['twp-'+r[0],r[6]+' 大窩坪 大窝坪 Tai Wo Ping']))};
})();
