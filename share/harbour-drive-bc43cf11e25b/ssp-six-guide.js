// Ground-level kerbs in the game survey grid. Footpaths and estate gardens are scenery.
window.HKSSPSixGuide=(()=>{
  const areas=[
    ['白田','Pak Tin',-380,-4470,'白田 白田邨 Pak Tin',[[-607,-4690],[-365,-4710],[-125,-4703],[-106,-4457],[-197,-4369],[-302,-4426],[-400,-4324],[-555,-4346]]],
    ['李鄭屋','Lei Cheng Uk',-1085,-4727,'李郑屋 李鄭屋 漢墓 汉墓',[[-1465,-4660],[-1204,-4969],[-1027,-4957],[-752,-4738],[-838,-4582],[-1019,-4489],[-1125,-4603],[-1256,-4519]]],
    ['蘇屋','So Uk',-1391,-4945,'苏屋 蘇屋 文物徑 三寶',[[-1622,-4986],[-1545,-5135],[-1197,-5152],[-1192,-4978],[-1464,-4658],[-1524,-4812]]],
    // Historical Un Chau, south-east of Yen Chow Street. Un Chau Estate stays in Cheung Sha Wan.
    ['元洲','Un Chau',-719,-3901,'元洲 元州街 元洲街 Un Chau Street',[[-935,-3956],[-777,-4158],[-492,-3920],[-642,-3718]]],
    ['蝴蝶谷','Butterfly Valley',-2830,-4882,'蝴蝶谷 長坑路 长坑路 蝴蝶谷交匯處',[[-3320,-5230],[-3080,-5740],[-2671,-5734],[-2670,-4897],[-2585,-4710],[-2510,-4536],[-2570,-4460],[-2788,-4740],[-3150,-4945]]],
    ['深水埗西','Sham Shui Po West',-1756,-3600,'深旺道一帶 深旺道一带 深旺道 海達 海达 南昌站 Sham Mong Road',[[-2820,-4410],[-2425,-4348],[-1626,-3736],[-1051,-3165],[-1168,-2870],[-1668,-3080],[-2432,-3564],[-2687,-3902]]]
  ];
  const rows=[
    ['north','白田（北）巴士總站','Pak Tin (North) Bus Terminus',-173,-4484,'Pak Wan Street','白田北 巴士总站 白雲街','transit'],
    ['market','白田街市','Pak Tin Market',-364,-4534,'Pak Wan Street','白田市场 白田街市 白云街','shop'],
    ['pool','李鄭屋游泳池','Lei Cheng Uk Swimming Pool',-837,-4687,'Kwong Lee Road','李郑屋游泳池 廣利道 广利道 泳池','sight'],
    ['post','李鄭屋郵政局','Lei Cheng Uk Post Office',-1157,-4649,'Po On Road','李郑屋邮政局 邮局 李鄭屋商場 114','building'],
    ['leimall','李鄭屋商場','Lei Cheng Uk Shopping Centre',-1205,-4690,'Po On Road','李郑屋商场 保安道','shop'],
    ['somall','蘇屋商場','So Uk Shopping Centre',-1393,-4846,'Po On Road','苏屋商场 苏屋邨 保安道','shop'],
    ['white','蘇屋邨文物徑・小白屋','So Uk Heritage Trail – Little White House',-1392,-5031,'Orchid Street','苏屋邨文物径 小白屋 煤油屋 蘭花街','sight'],
    ['pavilion','蘇屋邨燕子亭','So Uk Swallow Pavilion',-1257,-4984,'Larkspur Street','苏屋燕子亭 雙拱亭 双拱亭','sight'],
    ['social','蘇屋社區綜合服務大樓','So Uk Estate Community Services Building',-1558,-4984,'Po On Road','苏屋邨社区综合服务大楼 保安道','building'],
    ['chau','元州街市政大廈・元州街公共圖書館','Un Chau Street Municipal Services Building and Library',-675,-4008,'Un Chau Street','元洲 元州街市政大厦 元州街公共图书馆 元洲街市','building'],
    ['pet','蝴蝶谷道寵物公園','Butterfly Valley Road Pet Garden',-2711,-4799,'Butterfly Valley Road','蝴蝶谷道宠物公园 狗公園 狗公园','park'],
    ['kom','甘泉街巴士總站','Kom Tsun Street Bus Terminus',-2591,-4635,'Kom Tsun Street','荔枝角 甘泉街巴士总站 蝴蝶谷','transit'],
    ['stream','長坑路・蝴蝶谷坑','Cheung Hang Road – Butterfly Valley Stream',-2805,-5480,'Cheung Hang Road','长坑路 蝴蝶谷坑 山澗 山涧','sight'],
    ['nam','南昌公園','Nam Cheong Park',-1331,-3228,'Sham Mong Road','南昌公园 黄花风铃木 黃花風鈴木 深旺道','park'],
    ['pti','海達邨公共運輸交匯處','Hoi Tat Estate Public Transport Interchange',-1848,-3588,'Tonkin Street West','海达邨公共运输交汇处 深旺道 東京街西','transit'],
    ['service','海達邨服務設施大樓','Hoi Tat Estate Services Facilities Building',-2213,-3871,'Hing Wah Street West','海达邨服务设施大楼 興華街西 兴华街西','building']
  ];
  return {
    districts:areas.map(a=>a.slice(0,5)),
    districtAt(x,z){
      if(x>0||z>-2850||z< -5750||x< -3350)return null;
      for(const [zh,en,,,,poly] of areas){
        let inside=false;
        for(let i=0,j=poly.length-1;i<poly.length;j=i++){
          const [a,b]=poly[i],[c,d]=poly[j];
          if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside;
        }
        if(inside)return [zh,en.toUpperCase()];
      }
      return null;
    },
    places:rows.map(([id,n,en,x,z,r])=>['six-'+id,n,en,114.17+x/103055,22.296-z/110741,r]),
    aliases:{...Object.fromEntries(rows.map(r=>['six-'+r[0],r[6]])),'rank-166':'白田 白雲街 白云街 Pak Tin','rank-167':'深水埗西 深旺道 海達 海达 Hoi Tat'},
    kinds:Object.fromEntries(rows.map(r=>['six-'+r[0],r[7]]))
  };
})();
