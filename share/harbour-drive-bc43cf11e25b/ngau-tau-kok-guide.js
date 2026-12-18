// Preserve Jordan Valley's hill entrances. The civic centre and the station have separate kerbs.
window.HKNgauTauKokGuide=(()=>{
  const sites=[
    ['station','牛頭角站','Ngau Tau Kok Station',5026,-2179,'Elegance Road','牛头角站 港鐵牛頭角站 地铁站 MTR'],
    ['lower','牛頭角下邨廣場','Lower Ngau Tau Kok Estate Plaza',4720,-2810,'Ngau Tau Kok Road','牛头角下邨 牛頭角下邨廣場 貴顯樓'],
    ['upper','牛頭角上邨商場','Upper Ngau Tau Kok Estate Shopping Centre',4701,-2693,'Ngau Tau Kok Road','牛头角上邨 常泰樓 常康樓 懷舊角 文化廊'],
    ['market','牛頭角市政大廈','Ngau Tau Kok Municipal Services Building',4745,-2754,'On Tak Road','牛头角市政大厦 牛頭角街市 牛頭角公共圖書館 牛頭角道體育館'],
    ['clinic','牛頭角賽馬會診所','Ngau Tau Kok Jockey Club Clinic',4834,-2388,'Ngau Tau Kok Road','牛头角赛马会诊所'],
    ['onkei','安基苑','On Kay Court',4828,-2890,'On Wah Street','安基商場 基信閣'],
    ['ting','定安街','Ting On Street',4791,-2363,'Ting On Street','定安街 牛頭角村 定富街'],
    ['garden','花園大廈','Garden Estate',4885,-2408,'On Shin Road','花园大厦 喜鵲樓 燕子樓 百靈樓 畫眉樓 孔雀樓'],
    ['jade','玉蓮臺','Jade Field Garden',5182,-2115,'Ngau Tau Kok Road','玉莲台 玉蓮台'],
    ['lok','樂華商場','Lok Wah Shopping Centre',5154,-2869,'Chun Wah Road','乐华商场 樂華北邨 樂華街市'],
    ['south','樂華南邨','Lok Wah South Estate',5221,-2731,'Lok Wah Estate access road','乐华南邨 樂華南邨停車場 樂華社區中心'],
    ['court','樂雅苑','Lok Nga Court',5136,-2929,'Chun Wah Road','乐雅苑 雅逸閣'],
    ['kung','功樂道','Kung Lok Road',5107,-2501,'Kung Lok Road','功乐道 功樂大廈 聖傑靈女子中學'],
    ['hong','康利道','Hong Lee Road',5238,-2527,'Hong Lee Road','康利道 林景閣'],
    ['manulife','宏利廣場','Manulife Place',4880,-2086,'Wai Yip Street','宏利广场 宏利廣場'],
    ['neo','綠景 NEO','NEO',4815,-2027,'Wai Yip Street','香港绿景NEO大厦 綠景大廈'],
    ['promenade','海濱道公園','Hoi Bun Road Park',4652,-2077,'Hoi Bun Road','海滨道公园 海濱長廊']
  ];
  const boundary=[[4539,-2926],[4641,-3020],[4796,-2948],[5080,-3052],[5329,-3000],[5570,-2785],
    [5490,-2292],[5540,-2022],[5180,-1890],[4730,-2030],[4530,-2190],[4613,-2448]];
  return {places:sites.map(([id,n,en,x,z,street])=>['ntk-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['ntk-'+id,alias])),
    districts:[['牛頭角','Ngau Tau Kok',4820,-2520,'牛头角 NgauTauKok NTK']],
    districtAt(x,z){return x>4500&&x<5570&&z>-3055&&z<-1880&&HKSanPoKong.contains(boundary,x,z)?['牛頭角','NGAU TAU KOK']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [121,'牛頭角・創業街','美亞工業大廈外','Chong Yip Street',5190,-1968,'ntk156933352',[1,48,-1,3.05]],
  [140,'牛頭角・海濱道','海濱道公園外','Hoi Bun Road',4641,-2094,'ntk85580783',[10,17,-1,4.75]]
);
