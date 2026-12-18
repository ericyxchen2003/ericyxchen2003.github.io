// Historical names share the same stop as their modern neighbourhood.
// Landmarks on trails or inside the fishing village use a public kerb.
window.HKFourShunGuide=(()=>{
  const sites=[
    ['ping','平山・彩興路登山口','Ping Shan · Choi Hing Road',4998,-3935,'Choi Hing Road','機場山 机场山 大灣山 大湾山 彩興路 彩兴路'],
    ['choi','彩興路簡約公屋','Choi Hing Road Light Public Housing',4818,-3911,'Choi Hing Road','彩兴路简约公屋'],
    ['pass','茶寮坳','Cha Liu Au',5680,-4228,'Clear Water Bay Road','西貢坳 西贡坳'],
    ['lee','順利商場','Shun Lee Shopping Centre',5729,-3858,'Shun Ching Street','顺利商场 順利邨 四順 四顺'],
    ['chi','順緻苑','Shun Chi Court',5847,-4028,'Shun Chi Street','顺致苑 順緻街'],
    ['school','順利天主教中學','Shun Lee Catholic Secondary School',5892,-4083,'Shun Chi Street','顺利天主教中学 觀塘官立中學'],
    ['gym','順利邨體育館','Shun Lee Tsuen Sports Centre',5755,-3711,'Shun Lee Tsuen Road','顺利邨体育馆 順利邨公園'],
    ['on','順安商場','Shun On Shopping Centre',5880,-3621,'Lee On Road','順安邨 顺安邨 顺安商场'],
    ['tin','順天商場','Shun Tin Shopping Centre',5632,-3274,'Shun Lee Tsuen Road','順天邨 顺天邨 顺天商场'],
    ['andrews','安達臣道・安秀道交界','Anderson Road Junction',6071,-4029,'Anderson Road','安达臣道发展区 安達臣道發展區'],
    ['sai','晒草灣遊樂場','Sai Tso Wan Recreation Ground',6551,-1029,'Sin Fat Road','晒草湾游乐场 曬草灣 茜草灣 棒球場'],
    ['centre','茜草灣鄰里社區中心','Sai Tso Wan Neighbourhood Community Centre',6043,-1248,'Cha Kwo Ling Road','茜草湾邻里社区中心 晒草灣'],
    ['koko','高嶺道・KOKO HILLS','Ko Ling Road · KOKO HILLS',6182,-971,'Ko Ling Road','高岭道 KOKO ROSSO'],
    ['park','茶果嶺海濱公園','Cha Kwo Ling Promenade',5610,-1144,'Wai Yip Street','茶果岭海滨公园 園景平台'],
    ['village','茶果嶺村','Cha Kwo Ling Village',5921,-662,'Cha Kwo Ling Road','茶果岭村 茶菓嶺 茶果岭道'],
    ['temple','茶果嶺天后廟','Cha Kwo Ling Tin Hau Temple',6120,-357,'Cha Kwo Ling Road','茶果岭天后庙 茶果嶺天后宮'],
    ['ice','觀塘仔灣・油塘灣冰廠','Kwun Tong Tsai Wan · Yau Tong Bay Ice Works',6275,-314,'Cha Kwo Ling Road','观塘仔湾 油塘湾 冰厂'],
    ['sam','三家村遊樂場','Sam Ka Tsuen Playground',6923,253,'Cho Yuen Street','三家村游乐场'],
    ['gate','鯉魚門海鮮街入口','Lei Yue Mun Seafood Bazaar',7048,417,'Lei Yue Mun Path','鲤鱼门海鲜街 三家村避風塘 鯉魚門海傍道 鯉魚門燈塔 鯉魚門天后廟 馬環']
  ];
  const areas=[
    ['平山','Ping Shan',5031,-3848,'機場山 大灣山',[[4630,-3980],[5040,-4030],[5260,-3820],[5170,-3560],[4760,-3710]]],
    ['茶寮坳','Cha Liu Au',5675,-4226,'西貢坳',[[5450,-4320],[6100,-4310],[6100,-4140],[5510,-4110]]],
    ['四順','Four Shun',5675,-3720,'四顺 順利 順安 順緻 順天',[[5250,-4100],[5960,-4140],[5960,-3560],[5890,-3190],[5560,-3190],[5470,-3660],[5250,-3820]]],
    ['安達臣道發展區','Anderson Road',6304,-3172,'安达臣道发展区 安泰 安達',[[5960,-4140],[6140,-4140],[7010,-2800],[6800,-2520],[6460,-2640],[5910,-3350]]],
    ['晒草灣','Sai Tso Wan',6270,-1040,'晒草湾 曬草灣 茜草灣',[[5860,-1300],[6280,-1370],[6640,-1020],[6600,-820],[6180,-780],[5920,-982]]],
    ['茶果嶺','Cha Kwo Ling',5960,-670,'茶果岭 茶菓嶺',[[5420,-1150],[5790,-1140],[5960,-960],[6190,-788],[6300,-468],[6180,-280],[5860,-431]]],
    ['觀塘仔灣','Kwun Tong Tsai Wan',6376,-158,'油塘灣 油塘湾 观塘仔湾 Yau Tong Bay',[[6170,-330],[6570,-395],[6630,-90],[6320,78],[6130,-99]]],
    ['鯉魚門','Lei Yue Mun',7100,650,'鲤鱼门 三家村 Sam Ka Tsuen',[[6670,380],[6860,200],[7060,199],[7260,360],[7350,1150],[6790,1020]]]
  ];
  const kinds=Object.fromEntries(sites.map(([key])=>['fsn-'+key,'building']));
  for(const [type,keys] of Object.entries({park:'ping gym sai park sam',shop:'lee on tin gate',sight:'pass village temple ice'}))
    for(const key of keys.split(' '))kinds['fsn-'+key]=type;
  const gates={'平山':'fsn-ping','茶寮坳':'fsn-pass','四順':'fsn-lee','安達臣道發展區':'fsn-andrews',
    '晒草灣':'fsn-sai','茶果嶺':'fsn-village','觀塘仔灣':'fsn-ice','鯉魚門':'fsn-gate'};
  return {kinds,gates,places:sites.map(([id,n,en,x,z,street])=>['fsn-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['fsn-'+id,alias])),
    districts:areas.map(a=>a.slice(0,5)),
    districtAt(x,z){
      if(x<4630||x>7350||z< -4320||z>1150)return null;
      const hit=areas.find(a=>HKSanPoKong.contains(a[5],x,z));
      return hit?[hit[0],hit[1].toUpperCase()]:null;
    }};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [118,'四順・利溢樓','利安道順利邨利溢樓外','Lee On Road · Lee Yat House',5830,-3911,'smp1192707509',[1,12,-1,4.75]],
  [119,'四順・利明樓','利安道順利邨利明樓外','Lee On Road · Lee Ming House',5734,-3989,'fsn135516489',[2,24,-1,4.75]]
);
