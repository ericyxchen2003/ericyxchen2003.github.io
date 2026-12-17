// Drop-offs use the public street entrance rather than the building centroid.
window.HKCheungShaWanGuide=(()=>{
  const boundary=[[-2920,-4890],[-2220,-5400],[-1580,-5360],[-1200,-5215],[-950,-4865],[-935,-4655],[-1120,-4440],[-1360,-4215],[-1810,-3790],[-1720,-3140],[-1880,-3000],[-2510,-3000],[-2920,-3920]];
  const sites=[
    ['industrial','香港工業中心','Hong Kong Industrial Centre',-2387,-4532,'Cheung Sha Wan Road','香港工业中心 A座 B座 C座 成衣批發 服装批发 荔枝角站C'],
    ['d2','D2 Place 一期','D2 Place ONE',-2181,-4462,'Cheung Yee Street','D2 PLACE ONE 長義街 长义街 市集'],
    ['d2-two','D2 Place 二期','D2 Place TWO',-2322,-4472,'Cheung Shun Street','D2 PLACE TWO 長順街 长顺街'],
    ['lai-chi-kok','荔枝角站・長沙灣廣場','Lai Chi Kok Station • Plaza',-2182,-4593,'Cheung Sha Wan Road','荔枝角站 A出口 港鐵荔枝角站 荔枝角地铁站'],
    ['mills','香港紗廠工業大廈','Hong Kong Spinners Industrial Building',-2014,-4777,'Castle Peak Road','香港纱厂工业大厦 紗廠 工廈 青山道'],
    ['ground','深水埗運動場','Sham Shui Po Sports Ground',-1783,-4479,'Hing Wah Street','深水埗运动场 興華街 兴华街 田徑場 長沙灣運動場'],
    ['sports','長沙灣體育館','Cheung Sha Wan Sports Centre',-1725,-4630,'Cheung Sha Wan Road','长沙湾体育馆 室內運動場'],
    ['ive','香港專業教育學院黃克競分校','IVE (Haking Wong)',-1729,-4360,'Fortune Street','香港专业教育学院黄克竞分校 IVE 黃克競 幸福街'],
    ['school','長沙灣天主教英文中學','Cheung Sha Wan Catholic Secondary School',-1647,-4732,'Fuk Wing Street','长沙湾天主教英文中学 福榮街 福荣街 CSWCSS'],
    ['po-on','保安道市政大廈','Po On Road Municipal Services Building',-1243,-4722,'Po On Road','保安道市政大厦 保安道街市 保安道公共圖書館 保安道图书馆'],
    ['un-chau','元州邨・元州商場','Un Chau Estate',-1411,-4619,'Un Chau Street','元州邨 元州商场 元州街'],
    ['fortune','幸福邨・幸福商場','Fortune Estate',-1581,-4332,'Fat Tseung Street','幸福邨 幸福商场 幸俊苑 發祥街 发祥街'],
    ['lai-tsui','麗翠苑','Lai Tsui Court',-1654,-4185,'Lai Chi Kok Road','丽翠苑 麗翠商場 丽翠商场 荔枝角道'],
    ['residences','喜薈・喜漾','Heya Crystal & Heya Aqua',-1550,-4769,'Hing Wah Street','喜荟 喜漾 喜盈 喜韻 喜韵 大四喜'],
    ['hoi-ying','海盈邨','Hoi Ying Estate',-2297,-3577,'Lai Ying Street','海盈邨 荔盈街'],
    ['hoi-lok','凱樂苑','Hoi Lok Court',-2211,-3516,'Lai Ying Street','凯乐苑 荔盈街'],
    ['museum','李鄭屋漢墓博物館','Lei Cheng Uk Han Tomb Museum',-1011,-4627,'Tonkin Street','李郑屋汉墓博物馆 东汉古墓 東京街 东京街'],
    ['garden','漢花園','Han Garden',-1044,-4590,'Tonkin Street','汉花园'],
    ['lei-estate','李鄭屋邨','Lei Cheng Uk Estate',-1127,-4625,'Po On Road','李郑屋邨 保安道'],
    ['so-uk','蘇屋邨','So Uk Estate',-1358,-5052,'Orchid Street','苏屋邨 兰花街'],
    ['plaza','長沙灣廣場','Cheung Sha Wan Plaza',-2182,-4523,'Cheung Shun Street','长沙湾广场 长顺街 时装批发'],
    ['hoi-lai','海麗邨','Hoi Lai Estate',-2318,-4010,'Hoi Lai Estate taxi access','海丽邨 公共运输交汇处'],
    ['pacifica','宇晴軒','The Pacifica',-2036,-4307,'Tung Chau Street','宇晴轩'],
    ['liberte','昇悅居','Liberté',-2212,-4361,'Lai Chi Kok Road','昇悦居 升悦居 Liberte'],
    ['banyan','泓景臺','Banyan Garden',-2319,-4174,'Sham Shing Road','泓景台'],
    ['aqua','碧海藍天','AquaMarine',-2254,-4003,'Sham Mong Road','碧海蓝天'],
    ['one','一號西九龍','One West Kowloon',-2378,-4166,'Sham Shing Road','一号西九龙'],
    ['sparkle','星匯居','The Sparkle',-1843,-4120,'Tan Lai Street','星汇居'],
    ['playground','長沙灣遊樂場','Cheung Sha Wan Playground',-1463,-4396,'Cheung Sha Wan Road','长沙湾游乐场 長沙灣遊樂場'],
    ['station','長沙灣站','Cheung Sha Wan Station',-1405,-4365,'Cheung Sha Wan Road','长沙湾站'],
    ['wholesale','長沙灣副食品批發市場','Cheung Sha Wan Wholesale Food Market',-1662,-3110,'Yen Chow Street West','长沙湾副食品批发市场'],
    ['vegetables','長沙灣蔬菜批發市場','Cheung Sha Wan Wholesale Vegetable Market',-1620,-4138,'Lai Chi Kok Road','长沙湾蔬菜批发市场']
  ];
  const types={
    shop:['d2','d2-two','plaza','wholesale','vegetables'],
    transit:['station','lai-chi-kok'],
    park:['garden','playground'],
    sight:['museum']
  };
  const kinds=Object.fromEntries(sites.map(([id])=>['csw-'+id,
    Object.keys(types).find(k=>types[k].includes(id))||'building']));
  return {kinds,districts:[['長沙灣','Cheung Sha Wan',-1640,-4450,'长沙湾 長沙灣 西九四小龍 西九四小龙']],
    places:sites.map(([id,n,en,x,z,street])=>['csw-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['csw-'+id,alias])),
    districtAt(x,z){
      let inside=false;
      for(let i=0,j=boundary.length-1;i<boundary.length;j=i++){
        const [a,b]=boundary[i],[c,d]=boundary[j];
        if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside;
      }
      return inside?['長沙灣','CHEUNG SHA WAN']:null;
    }
  };
})();
