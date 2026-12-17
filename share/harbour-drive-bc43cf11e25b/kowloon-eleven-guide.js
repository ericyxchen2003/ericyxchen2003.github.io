// Roadside arrivals on the existing map. District labels describe neighbourhoods,
// not administrative boundaries. The three hill parks use public approaches.
window.HKKowloonElevenGuide=(()=>{
  const stops=[
    ["kh-tang", "鄧鏡波學校", "Tang King Po School", 1581.1, -2716.0, "Tin Kwong Road", "邓镜波学校 天光道16号 靠背垄", "building"],
    ["kh-farm", "農圃道18號", "18 Farm Road", 1760.0, -2771.4, "Farm Road", "农圃道18号 靠背垄", "building"],
    ["kh-play", "靠背壟道遊樂場・山徑入口", "Kau Pui Lung Road Playground", 1692.4, -2354.0, "Kau Pui Lung Road", "靠背垄道游乐场 樂民新村 馬頭圍配水庫遊樂場", "park"],
    ["kh-kei", "中華基督教會灣仔堂基道小學（九龍城）", "CCC Wanchai Church Kei To Primary School (Kowloon City)", 1692.5, -2195.0, "Kau Pui Lung Road", "基道小学 九龙城 靠背垄", "building"],
    ["kh-ko", "高山劇場", "Ko Shan Theatre", 1675.3, -1914.8, "Ko Shan Road", "高山剧场 新翼 高山道公園 高山道公园 粵劇 高山道77號", "sight"],
    ["kh-red", "紅燈山・常樂街登山口", "Red Light Hill · Sheung Lok Street", 1352.0, -2300.7, "Sheung Lok Street", "红灯山 靠背壟山 常乐街 何文田上配水庫遊樂場", "park"],
    ["kh-tim", "聖公會聖提摩太小學", "SKH St. Timothy's Primary School", 1745.0, -1618.3, "Hok Yuen Street", "圣提摩太小学 鹤园街", "building"],
    ["kh-hung", "恒豐工業大廈", "Hang Fung Industrial Building", 1948.0, -1618.6, "Hok Yuen Street", "恒丰工业大厦 鶴園 鹤园", "building"],
    ["kh-fortune", "富恒工業大廈", "Fu Hang Industrial Building", 2051.0, -1616.7, "Hok Yuen Street East", "富恒工业大厦 鹤园东街", "building"],
    ["kh-jewel", "恒藝珠寶大廈", "Heng Ngai Jewelry Centre", 2153.0, -1615.8, "Hok Yuen Street East", "恒艺珠宝大厦 鹤园东街", "building"],
    ["kh-peninsula", "半島廣場", "Peninsula Square", 1996.7, -1710.1, "Sung On Street", "半岛广场 崇安街 鹤园", "building"],
    ["kh-harbour", "維港中心第一座", "Harbour Centre Tower 1", 2192.0, -1507.9, "Hok Cheung Street", "维港中心 鹤翔街", "building"],
    ["kh-carpenter", "聖公會聖匠中學", "SKH Holy Carpenter Secondary School", 1852.1, -1313.7, "Tai Wan Road", "圣公会圣匠中学 大环道", "building"],
    ["kh-caritas", "明愛社區教育中心・紅磡", "Caritas Institute of Community Education · Hung Hom", 1896.1, -1310.5, "Tai Wan Road", "明爱社区教育中心 大环", "building"],
    ["kh-poolpark", "大環山・戴亞街東口", "Tai Wan Shan · Dyer Avenue", 2251.1, -1172.7, "Dyer Avenue", "大环山 戴亚街 和黃公園", "park"],
    ["kh-valley", "蔚景樓", "Wei King Building · Valley Road", 1421.0, -1513.0, "Valley Road", "蔚景楼 山谷道 老龙坑", "building"],
    ["kh-lane", "老龍坑街・溫思勞街口", "Lo Lung Hang Street · Winslow Street", 1334.0, -1209.0, "Lo Lung Hang Street", "老龙坑街 温思劳街 紅磡", "building"],
    ["kh-cooke", "長樂大廈・曲街", "Cheong Lok Mansion · Cooke Street", 1378.7, -1304.5, "Cooke Street", "长乐大厦 老龍坑 老龙坑", "building"],
    ["kh-lily", "黃埔花園・百合苑", "Whampoa Garden · Lily Mansions", 2013.5, -830.3, "Tak Fung Street", "黄埔花园 百合苑 德丰街", "building"],
    ["kh-bauhinia", "黃埔花園・紫荊苑", "Whampoa Garden · Bauhinia Mansions", 2095.6, -1126.8, "Tak Hong Street", "黄埔花园 紫荆苑 德康街", "building"],
    ["kh-school", "葛量洪校友會黃埔學校", "G.C.E. Past Students' Association Whampoa Primary School", 2224.0, -856.0, "Tak On Street", "葛量洪校友会黄埔学校 德安街", "building"],
    ["kh-alliance", "黃埔宣道小學", "Alliance Primary School, Whampoa", 2158.8, -750.6, "Tak Fung Street", "黄埔宣道小学 德丰街", "building"],
    ["kh-mall", "黃埔108商場", "Whampoa 108 Shopping Centre", 1850.1, -1169.9, "Man Tai Street", "黄埔108商场 民泰街", "shop"],
    ["kh-bay", "馬頭涌官立小學（紅磡灣）", "Ma Tau Chung Government Primary School (Hung Hom Bay)", 1807.7, -736.9, "Oi King Street", "马头涌官立小学 红磡湾 爱景街", "building"],
    ["kh-kin", "建灣街花園", "Kin Wan Street Garden", 1684.0, -551.1, "Hung Luen Road", "建湾街花园 红磡湾 篮球场 紅鸞道", "park"],
    ["kh-pump", "九龍城二號污水泵房・世運道", "Kowloon City No. 2 Sewage Pumping Station", 2151.4, -3423.6, "Olympic Avenue", "九龙城二号污水泵房 珓杯石 靠背石 世运道 德高道", "building"],
    ["kh-yuet", "啟悅苑", "Kai Yuet Court", 2269.4, -3322.6, "Muk Wo Street", "启悦苑 沐和街 珓杯石 啟楓閣 啟樺閣", "building"],
    ["kh-ying", "啟盈苑", "Kai Ying Court", 2316.8, -3371.2, "Muk Wo Street", "启盈苑 沐和街 珓杯石 盈芳阁 盈雅阁", "building"],
    ["kh-yan", "啟欣苑", "Kai Yan Court", 2482.5, -3598.5, "Muk Lai Street", "启欣苑 沐礼街 珓杯石 啟添閣 啟潤閣", "building"]
  ];
  // Six existing neighbourhood labels come from HKHungGuide. In particular
  // No. 12 Hill and Hung Hom Hill must never get separate map destinations.
  const districts=[
    ['靠背壟','Kau Pui Lung',1650,-2670,'靠背垄 靠背垅'],
    ['採石山','Quarry Hill',1405,-1915,'采石山 水塘山 Reservoir Hill'],
    ['紅燈山','Red Light Hill',1460,-2231,'红灯山 靠背壟山 靠背垄山'],
    ['珓杯石','Kau Pui Shek',2208,-3466,'靠背石 珓杯石村']
  ];
  const gates={
    '靠背壟':'kh-play','採石山':'hmt-east','紅燈山':'kh-red','珓杯石':'kh-pump',
    '紅磡山':'hmt-yee','大環':'hhr-estate','老龍坑':'kh-valley','鶴園':'kh-hung',
    '紅磡灣':'hh-promenade','黃埔':'hh-ship'
  };
  const labels=new Map([...districts,...(window.HKHungGuide?.districts||[])].map(([n,en])=>[n,[n,en.toUpperCase()]]));
  // Local names at street height. Do not extend the hill names to the
  // whole of Ho Man Tin, nor the dockyard label past the railway station.
  function districtAt(x,z){
    if(x<979||x>2650||z< -3645||z> -393)return null;
    if(z< -3080){
      if(x>2022&&x<2648&&z< -3160&&z> -3635&&x>2040+.45*(z+3490)&&
        (x<2448||z< -3364)&&z< -3360+.98*(x-2130))return labels.get('珓杯石');
      return null;
    }
    if(z< -1800){
      if(x>=1320&&x<1522&&z> -2505&&z< -2135&&x>1345-.2*(-2260-z))return labels.get('紅燈山');
      if(x>1255&&x<=1510&&z>=-2045&&z< -1785)return labels.get('採石山');
      if(x>1470&&x<1810&&z>=-2890&&z< -2144&&x>1520-.11*(z+2640)&&
        (z< -2660||x<1716||z< -2480))return labels.get('靠背壟');
    }
    if(x>990&&x<1245&&z> -1792&&z< -1480)return labels.get('紅磡山');
    if(x>1260&&z>=-2025&&z< -1180&&x<1570-.22*(z+1550)&&x<1450-(z+1370)*.56)return labels.get('老龍坑');
    if(x>=1510&&x<1710&&z>=-2045&&z< -1820)return labels.get('老龍坑');
    if(x>=1530&&x<2200&&z>=-1823&&z< -1426&&x>=1570-.22*(z+1550))return labels.get('鶴園');
    if(x>1819&&x<2446&&z>=-1426&&(z< -1225+.15*(x-1820)||x>=2255&&z< -976))return labels.get('大環');
    if(x>=1800&&x<2336&&z>=-1225+.104*(x-1820)&&z< -695&&(x>1910||z< -830))return labels.get('黃埔');
    if(x>1446&&x<2010&&z>=-878&&z< -403&&(x<1910||z>=-695))return labels.get('紅磡灣');
    return null;
  }
  return {
    districts,districtAt,gates,
    places:stops.map(([id,n,en,x,z,r])=>[id,n,en,114.17+x/103055,22.296-z/110741,r]),
    aliases:Object.fromEntries(stops.map(r=>[r[0],r[6]])),
    kinds:Object.fromEntries(stops.map(r=>[r[0],r[7]])),
    sights:[
      {key:'kh-rock',name:'九龍石',en:'Kowloon Rock',alias:'九龙石 九龍灣 孤立危險物標誌',x:2975,z:-2264,
        scenicOnly:true,priority:65,kind:'island',notice:'海上礁島 · 可從啟德跑道及土瓜灣海旁遠眺'}
    ],
    arrivals:{
      '高山劇場新翼':'kh-ko','高山道公園':'kh-ko','啟楓閣':'kh-yuet','啟樺閣':'kh-yuet',
      '盈芳閣':'kh-ying','盈雅閣':'kh-ying','啟潤閣':'kh-yan','啟添閣':'kh-yan',
      '靠背石變電站':'kh-pump','恒豐工業大廈(一期)':'kh-hung','恒豐工業大廈(二期)':'kh-hung'
    }
  };
})();
