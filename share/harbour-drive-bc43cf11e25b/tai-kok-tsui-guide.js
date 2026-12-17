// Kerbside arrivals in the game's metre grid. Keep the original eight IDs.
window.HKTaiGuide=(()=>{
  'use strict';
  const rows=[
    ['temple','福全街洪聖廟','Hung Shing Temple, Fuk Tsun Street',-687,-2878,'Fuk Tsun Street','sight','大角咀洪圣庙 洪聖殿 大角咀廟會'],
    ['estate','大同新邨','Tai Tung Sun Chuen',-946,-2814,'Ivy Street','building','大同新村 大全樓 大成商場'],
    ['chung','中匯街','Chung Wui Street',-896,-2937,'Chung Wui Street','street','中汇街 中和樓'],
    ['park','樂群街公園','Lok Kwan Street Park',-994,-3012,'Wai On Street','park','乐群街公园'],
    ['plaza','新九龍廣場','New Kowloon Plaza',-785,-2704,'Anchor Street','shop','新九龙广场'],
    ['fu','富多來商場','Fu Tor Loy Shopping Centre',-721,-2648,'Beech Street','shop','富多来新邨 富多來新邨'],
    ['post','大角咀郵政局','Tai Kok Tsui Post Office',-652,-2679,'Anchor Street','building','大角咀邮政局 海康大廈'],
    ['leos','利奧坊','Square Mile',-894,-2691,'Fuk Chak Street','shop','利奥坊 凯岸 曉岸 福澤街 Square Mile'],
    ['fuk','福群商場','Fuk Kwan Shopping Arcade',-964,-2658,'Ka Shin Street','shop','福群商场'],
    ['dorsett','香港旺角帝盛酒店','Dorsett Mongkok, Hong Kong',-803,-2813,'Ivy Street','hotel','帝盛酒店 大角咀道88號'],
    ['iclub','富薈旺角酒店','iclub Mong Kok Hotel',-501,-2668,'Anchor Street','hotel','富荟旺角酒店'],
    ['silka','香港西九龍絲麗酒店','Silka West Kowloon Hotel',-751,-2697,'Anchor Street','hotel','西九龙丝丽酒店'],
    ['bedford','長發工業大廈','Cheung Fat Industrial Building',-620,-2975,'Bedford Road','building','长发工业大厦 必发道 五金'],
    ['mill','福全工廠大廈','Fuk Tsun Factory Building',-703,-2889,'Fuk Tsun Street','building','福全工厂大厦'],
    ['lever','麗華商場','Lever Building Shopping Arcade',-551,-2844,'Larch Street','shop','丽华商场 洋松街'],
    ['mayfair','麗華中心','Mayfair Centre',-550,-2688,'Ash Street','shop','丽华中心 槐树街'],
    ['summit','奧柏．御峯','Park Summit',-649,-2746,'Pine Street','shop','奥柏御峰 奥柏御峯'],
    ['anchor','晏架街遊樂場','Anchor Street Playground',-558,-2662,'Anchor Street','park','晏架街游乐场'],
    ['ivy','埃華街休憩花園','Ivy Street Sitting-out Area',-775,-2809,'Ivy Street','park','埃华街休憩花园 大角咀街市'],
    ['fire','旺角消防局','Mong Kok Fire Station',-514,-3087,'Tong Mi Road','building','旺角消防站 塘尾道'],
    ['kowloon','九龍殯儀館','Kowloon Funeral Parlour',-826,-3097,'Tai Kok Tsui Road','building','九龙殡仪馆'],
    ['francis','聖芳濟書院',"St. Francis Xavier’s College",-675,-3220,'Maple Street','building','圣芳济书院'],
    ['sycamore','詩歌舞遊樂場','Sycamore Playground',-659,-3155,'Willow Street','park','诗歌舞游乐场'],
    ['fish','鮮魚行學校','Fresh Fish Traders’ School',-598,-3177,'Sycamore Street','building','鲜鱼行学校'],
    ['school','大角嘴天主教小學','Tai Kok Tsui Catholic Primary School',-825,-2886,'Tai Kok Tsui Road','building','大角咀天主教小学'],
    ['bank','滙豐中心','HSBC Centre',-905,-2546,'Hoi King Street','building','汇丰中心 匯豐中心'],
    ['florient','海桃灣','Florient Rise',-867,-2503,'Chun Wing Street','building','海桃湾'],
    ['green','君匯港','Harbour Green',-1043,-2895,'Sham Mong Road','building','君汇港'],
    ['hoi','維港灣','Island Harbourview',-1259,-2613,'Hoi Fan Road','building','维港湾'],
    ['hampton','凱帆軒','Hampton Place',-1463,-2762,'Hoi Fan Road','building','凯帆轩 凱帆薈'],
    ['hoifan','大角嘴天主教小學（海帆道）','Tai Kok Tsui Catholic Primary School (Hoi Fan Road)',-1531,-2876,'Hoi Fan Road','building','大角咀天主教小学海帆道'],
    ['promenade','奧海城海濱公園','Olympian City Waterfront Park',-1304,-2685,'Hoi Fan Road','park','奥海城海滨公园'],
    ['imperial','瓏璽','Imperial Cullinan',-1372,-2477,'Hoi Fai Road','building','珑玺'],
    ['olympian','香港遨凱酒店','The Olympian Hong Kong',-1373,-2405,'Hoi Fai Road','hotel','香港遨凯酒店'],
    ['parkview','海輝道公園','Hoi Fai Road Park',-1318,-2321,'Hoi Fai Road','park','海辉道海滨花园 海輝道海濱花園'],
    ['cherry','櫻桃街公園','Cherry Street Park',-444,-2198,'Hoi Ting Road','park','樱桃街公园'],
    ['avenue','柏景灣','Park Avenue',-788,-2172,'Hoi Ting Road','building','柏景湾 栢景灣 帝柏海灣'],
    ['boc','中銀中心','Bank of China Centre',-1181,-2408,'Hoi Fan Road','building','中银中心']
  ];
  const keyed=i=>Object.fromEntries(rows.map(row=>['tkt-'+row[0],row[i]]));
  return {
    places:rows.map(([id,n,en,x,z,road])=>['tkt-'+id,n,en,114.17+x/103055,22.296-z/110741,road]),
    kinds:{...keyed(6),'tkt-civic':'building',longbeach:'building',silversea:'building'},
    aliases:{...keyed(7),'tkt-civic':'大角咀市政大厦 熟食中心 大角咀游泳池 大角咀体育馆 大角咀公共图书馆',
      oc1:'奥海城一期 奧海城1期',oc2:'奥海城二期 奧海城2期',oc3:'奥海城三期 奧海城3期',olympic:'奥运站',
      metroharbour:'港湾豪庭广场',longbeach:'浪澄湾',silversea:'一号银海'},
    // Approximate the bends of Tong Mi Road, then turn west at Lai Chi Kok Road.
    contains(x,z){
      if(z>=-2085||z<=-3345||x< -1740)return false;
      const east=z< -3238?-535+(z+3238)*1.22:z< -3045?-500+(z+3045)*.18:
        z< -2684?-430+(z+2684)*.194:z< -2524?-430+(z+2684)*.19:-400;
      return x<east;
    }
  };
})();
