// Keep the original ferry, salisbury, harbour, park, nathan, mody and science pins.
// Coordinates are public-road approaches, independent of the building centroids.
window.HKTsimGuide=(()=>{
  const rows=[
    ['centre','尖沙咀中心','Tsim Sha Tsui Centre',781,-230,'Mody Road','shop','尖东中心 尖東 尖沙嘴中心 TST Centre Alfresco Lane'],
    ['empire','帝國中心','Empire Centre',853,-291,'Mody Road','shop','帝国中心 尖東燈飾 尖东灯饰'],
    ['history','香港歷史博物館','Hong Kong Museum of History',828,-631,'Science Museum Road','sight','香港历史博物馆 香港故事'],
    ['library','尖沙咀公共圖書館','Tsim Sha Tsui Public Library',864,-620,'Science Museum Road','sight','尖沙咀图书馆 康宏廣場 Concordia Plaza'],
    ['centenary','市政局百周年紀念花園','Urban Council Centenary Garden',697,-393,'Granville Square','park','市政局百週年紀念花園 尖东喷泉 百周年纪念花园'],
    ['promenade','尖沙咀東海濱平台花園','Tsim Sha Tsui East Waterfront Podium Garden',880,-305,'Mody Road','park','尖东海滨 尖東海旁 尖沙咀东海滨平台花园'],
    ['royal','帝苑酒店','The Royal Garden',763,-295,'Mody Square','hotel','尖東帝苑'],
    ['shangri','九龍香格里拉大酒店','Kowloon Shangri-La',711,-155,'Mody Road','hotel','九龙香格里拉酒店 Shangri La'],
    ['regal','富豪九龍酒店','Regal Kowloon Hotel',846,-300,'Mody Road','hotel','富豪九龙酒店'],
    ['stanford','海景嘉福洲際酒店','InterContinental Grand Stanford Hong Kong',937,-368,'Mody Road','hotel','海景嘉福酒店 海景嘉福洲际酒店'],
    ['millennium','千禧新世界香港酒店','New World Millennium Hong Kong Hotel',990,-399,'Mody Road','hotel','日航酒店'],
    ['icon','唯港薈','Hotel ICON',975,-511,'Science Museum Road','hotel','唯港荟 酒店及旅遊業管理學院'],
    ['plaza','華懋廣場','Chinachem Golden Plaza',927,-484,'Science Museum Square','shop','华懋广场'],
    ['pen-centre','半島中心','Peninsula Centre',743,-297,'Mody Square','shop','半岛中心'],
    ['rosary','玫瑰堂','Rosary Church',697,-712,'Chatham Road South','sight','天主教玫瑰堂'],
    ['mary','嘉諾撒聖瑪利書院',"St. Mary's Canossian College",610,-821,'Austin Road','building','嘉诺撒圣玛利书院'],
    ['hko','香港天文台總部','Hong Kong Observatory',443,-625,'Observatory Road','sight','香港天文台总部 Hong Kong Observatory Headquarters'],
    ['andrew','聖安德烈堂',"St. Andrew’s Church",193,-716,'Nathan Road','sight','圣安德烈堂'],
    ['mosque','九龍清真寺','Kowloon Mosque',206,-335,'Nathan Road','sight','九龙清真寺暨伊斯兰中心'],
    ['mira','美麗華廣場','Mira Place',203,-547,'Nathan Road','shop','美丽华广场 美麗華商場'],
    ['mira-hotel','美麗華酒店','The Mira Hong Kong',206,-463,'Nathan Road','hotel','美丽华酒店'],
    ['knutsford','諾士佛臺','Knutsford Terrace',340,-513,'Kimberley Road','sight','诺士佛台 諾士佛台'],
    ['fuk-tak','福德古廟','Fuk Tak Temple',17,-229,'Haiphong Road','sight','福德古庙 海防道臨時街市'],
    ['k11','K11 購物藝術館','K11 Art Mall',417,-172,'Hanoi Road','shop','K11购物艺术馆 名鑄 凱悅酒店 尖沙咀凯悦酒店 Hyatt Regency The Masterpiece'],
    ['musea','K11 MUSEA','K11 MUSEA',502,83,'Salisbury Road','shop','K11 人文購物藝術館 K11寓館 K11 ARTUS 維港文化匯'],
    ['chungking','重慶大廈','Chungking Mansions',237,-52,'Nathan Road','building','重庆大厦'],
    ['isquare','國際廣場','iSQUARE',214,-132,'Nathan Road','shop','国际广场'],
    ['sheraton','香港喜來登酒店','Sheraton Hong Kong Hotel & Towers',243,86,'Nathan Road','hotel','香港喜来登酒店'],
    ['kowloon','九龍酒店','The Kowloon Hotel',181,41,'Middle Road','hotel','九龙酒店'],
    ['holiday','金域假日酒店','Holiday Inn Golden Mile',235,-80,'Nathan Road','hotel','香港金域假日酒店'],
    ['regent','香港麗晶酒店','Regent Hong Kong',386,144,'Salisbury Road','hotel','香港洲際酒店 香港丽晶酒店'],
    ['rosewood','香港瑰麗酒店','Rosewood Hong Kong',585,53,'Salisbury Road','hotel','香港瑰丽酒店 Victoria Dockside'],
    ['cultural','香港文化中心','Hong Kong Cultural Centre',34,165,'Salisbury Road','sight','文化中心音樂廳 大劇院'],
    ['clock','尖沙咀鐘樓','Tsim Sha Tsui Clock Tower',-45,182,'Salisbury Road','sight','尖沙咀钟楼 九廣鐵路鐘樓'],
    ['art','香港藝術館','Hong Kong Museum of Art',199,154,'Salisbury Road','sight','香港艺术馆 HKMoA'],
    ['space','香港太空館','Hong Kong Space Museum',230,147,'Salisbury Road','sight','香港太空馆'],
    ['avenue','星光大道','Avenue of Stars',317,146,'Salisbury Road','sight','梳士巴利花園 尖沙咀海濱花園'],
    ['signal','訊號山花園','Signal Hill Garden',474,-68,'Blenheim Avenue','park','信号山花园 訊號塔 大包米信号塔 大包米訊號塔 信号塔 Signal Tower'],
    ['1881','1881 Heritage','Former Marine Police Headquarters',-69,69,'Canton Road','sight','前水警總部 前水警总部 富衛1881公館'],
    ['china','中港城','China Hong Kong City',-181,-483,'Canton Road','shop','中国客运码头 中國客運碼頭 中港碼頭 China Ferry Terminal 皇家太平洋酒店'],
    ['ocean','海運大廈','Ocean Terminal',-56,89,'Canton Road','shop','海运大厦 馬哥孛羅香港酒店'],
    ['gateway','港威商場','Gateway Arcade',-123,-240,'Canton Road','shop','港威商场 太子酒店 港威酒店 港威大廈'],
    ['starhouse','星光行','Star House',-66,195,'Salisbury Road','shop','天星碼頭商場'],
    ['peking','北京道一號','One Peking',-34,-10,'Peking Road','shop','北京道一号'],
    ['langham','香港朗廷酒店','The Langham Hong Kong',-21,-35,'Peking Road','hotel','朗廷酒店 太陽廣場'],
    ['tst','尖沙咀站','Tsim Sha Tsui Station',223,-192,'Nathan Road','transit','尖沙嘴地铁站 港鐵尖沙咀站 TST MTR'],
    ['ets','尖東站','East Tsim Sha Tsui Station',354,-119,'Mody Road','transit','尖东站 尖沙咀東站 East TST MTR']
  ];
  return {
    places:rows.map(([key,n,en,x,z,street])=>['tst-'+key,n,en,114.17+x/103055,22.296-z/110741,street]),
    kinds:Object.fromEntries(rows.map(([key,,,,,,kind])=>['tst-'+key,kind])),
    aliases:Object.fromEntries(rows.map(([key,,,,,,,alias])=>['tst-'+key,alias])),
    east(x,z){
      // Chatham Road South separates the two neighbourhoods. Keep the
      // Hung Hom station forecourt on the far side of Cheong Wan Road.
      const chatham=545-z*.18+Math.max(0,-z-471)*.16;
      return z>=-798&&z<=15&&x>chatham&&x<Math.min(1068,693-z*1.17);
    }
  };
})();
