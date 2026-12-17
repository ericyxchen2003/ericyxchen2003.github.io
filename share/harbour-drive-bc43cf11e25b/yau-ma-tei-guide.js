// Public road arrivals in the local metre grid. Keep the original theatre,
// station, temple and pumping station IDs for routes and saved games.
window.HKYauGuide=(()=>{
  'use strict';
  // TD 213 is on the centreline. Use the Nathan-bound kerb. Cliff Road
  // ends by a footway. Recess the street-level podium behind the taxi lay-by.
  for(const b of window.HKMAP?.buildings||[]){
    if(b.id===227164 && b.p[4]?.[1]===-1649.78){
      b.p[4][1]+=3.3;b.p[0][1]+=3.3;b.p[1][1]+=2;
    }
  }
  const rows=[
    ['fruit','油麻地果欄','Yau Ma Tei Wholesale Fruit Market',-137,-1839,'Waterloo Road','shop','油麻地果栏 油蔴地果欄 水果批發市場 果栏'],
    ['mido','美都餐室','Mido Cafe',28,-1568,'Public Square Street','shop','美都冰室 美都餐廳'],
    ['tree','榕樹頭','Yau Ma Tei Community Centre Rest Garden',0,-1539,'Shanghai Street','park','榕树头 油麻地社區中心休憩花園'],
    ['former','舊油麻地警署','Old Yau Ma Tei Police Station',-116,-1485,'Canton Road','sight','旧油麻地警署 油蔴地警署光影之旅 油麻地警署舊址'],
    ['jade','油蔴地玉器小販市場','Yau Ma Tei Jade Hawker Bazaar',12,-1457,'Shanghai Street','shop','玉器市場 玉器市场 油麻地玉器市场 Jade Market'],
    ['market','油麻地街市','Yau Ma Tei Market',-56,-1420,'Kansu Street','shop','油蔴地街市'],
    ['cinema','百老匯電影中心','Broadway Cinematheque',-62,-1617,'Reclamation Street','sight','百老汇电影中心 駿發花園 BC電影中心'],
    ['tak','得如樓大廈','Tak Yue Mansion',-72,-1936,'Shanghai Street','building','得如楼大厦 得如茶樓舊址 得如酒家舊址'],
    ['library','油蔴地公共圖書館','Yau Ma Tei Public Library',-42,-1476,'Reclamation Street','building','油麻地公共图书馆 油麻地圖書館'],
    ['community','梁顯利油蔴地社區中心','Henry G Leong Yau Ma Tei Community Centre',-26,-1557,'Public Square Street','building','梁显利油麻地社区中心'],
    ['clinic','油麻地賽馬會分科診療所','Yau Ma Tei Jockey Club Polyclinic',-51,-1515,'Reclamation Street','health','油麻地赛马会分科诊疗所'],
    ['kwong','廣華醫院','Kwong Wah Hospital',245,-2046,'Waterloo Road','health','广华医院 KWH 廣華醫院綜合大樓'],
    ['museum','東華三院文物館','Tung Wah Museum',168,-2171,'Dundas Street','sight','东华三院文物馆 徐展堂門診大樓'],
    ['chapel','安素堂','Ward Memorial Methodist Church',236,-2025,'Waterloo Road','sight','循道衛理聯合教會安素堂'],
    ['wah','九龍華仁書院','Wah Yan College Kowloon',311,-2117,'Waterloo Road','building','九龙华仁书院 九華 聖依納爵小堂 St Ignatius Chapel'],
    ['true','真光女書院','True Light Girls’ College',252,-1979,'Chun Yi Lane','building','真光女书院'],
    ['method','循道中學','Methodist College',177,-1450,'Gascoigne Road','building','循道中学'],
    ['catholic','油蔴地天主教小學','Yaumati Catholic Primary School',-244,-1707,'Ching Ping Street','building','油麻地天主教小学 澄平街'],
    ['hoi','油蔴地天主教小學（海泓道）','Yaumati Catholic Primary School (Hoi Wang Road)',-567,-1911,'Hoi Wang Road','building','油麻地天主教小学海泓道'],
    ['chan','保良局陳守仁小學','PLK Camões Tan Siu Lin Primary School',-432,-2136,'Hoi Ting Road','building','保良局陈守仁小学 PLK TSL'],
    ['fong','東莞同鄉會方樹泉學校','Tung Koon District Society Fong Shu Chuen School',-129,-1704,'Canton Road','building','东莞同乡会方树泉学校'],
    ['kei','中華基督教會灣仔堂基道小學','CCC Wanchai Church Kei To Primary School',-80,-1711,'Reclamation Street','building','基道小学'],
    ['kaifong','油蔴地街坊會學校','Yaumati Kaifong Association School',164,-1588,'Cliff Road','building','油麻地街坊会学校'],
    ['ymca','青年會九龍會所','Chinese YMCA Kowloon Centre',135,-1997,'Pitt Street','building','青年会九龙会所 城景國際 The Cityview'],
    ['fire','油麻地消防局','Yau Ma Tei Fire Station',123,-1890,'Waterloo Road','building','油麻地救護站'],
    ['point','現時點','In’s Point',63,-1937,'Nathan Road','shop','现时点 玩具城 In’s Point InS Point'],
    ['wing','永安九龍中心','Wing On Kowloon Centre',141,-1265,'Nathan Road','shop','永安九龙中心 永安百貨'],
    ['hill','油麻地配水庫休憩花園','Yau Ma Tei Service Reservoir Rest Garden',332,-1897,'Chun Yi Lane','park','油麻地配水库休憩花园 信義中學']
  ];
  const key=id=>'yau-'+id;
  return {
    places:rows.map(([id,n,en,x,z,road])=>[key(id),n,en,114.17+x/103055,22.296-z/110741,road]),
    kinds:Object.fromEntries(rows.map(([id,,,,,,kind])=>[key(id),kind])),
    aliases:{...Object.fromEntries(rows.map(([id,,,,,,,a])=>[key(id),a])),
      theatre:'油麻地戏院 油蔴地戲院 YMT Theatre',ymt:'油蔴地站 碧街 文明里 YMT Station',
      tinhau:'油麻地天后庙 油蔴地天后廟',redbrick:'油麻地抽水站宿舍 红砖屋 舊抽水站'},
    contains(x,z){
      // Follow Dundas St in the north and Saigon St in the south. The
      // Nathan Rd hotels and Wing On sit in the Jordan overlap.
      return x>=-575&&x<=365&&z>=-2151-.185*x&&z< -1210-.19*x&&
        !(x>80&&z>-1350)&&!(x< -275&&z>-1410);
    }
  };
})();
