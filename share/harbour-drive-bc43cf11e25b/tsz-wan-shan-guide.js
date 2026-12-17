// Destinations use public kerbs. The ridge walks and transmitter are scenery above the drop-off.
window.HKTszWanShanGuide=(()=>{
  const sites=[
    ['mall','慈雲山中心','Tsz Wan Shan Shopping Centre',3147,-5862,'Wai Wah Street','慈云山中心 Tsz Wan Shan Centre'],
    ['ching','慈正邨','Tsz Ching Estate',3260,-5960,'Tsz Wan Shan Road','慈正村 正暉樓'],
    ['oi','慈愛苑','Tsz Oi Court',2916,-6066,'Tsz Wan Shan Road','慈爱苑'],
    ['lok','慈樂邨','Tsz Lok Estate',3057,-5756,'Wan Wah Street','慈乐邨 慈乐村'],
    ['man','慈民邨','Tsz Man Estate',3389,-5830,'Tsz Wan Shan Road','慈民村'],
    ['on','慈安苑','Tsz On Court',3277,-5754,'Yan Wah Street','慈安苑'],
    ['hong','慈康邨','Tsz Hong Estate',3420,-5664,'Yuk Wah Street','慈康村'],
    ['pass-estate','沙田坳邨','Shatin Pass Estate',2534,-5860,'Tsz Wan Shan Road','沙田坳村'],
    ['playground','慈雲山邨中央遊樂場','Tsz Wan Shan Estate Central Playground',3088,-5951,'Wan Wah Street','慈云山邨中央游乐场 中央球場'],
    ['park','蒲崗村道公園','Po Kong Village Road Park',3362,-5573,'Po Kong Village Road','蒲岗村道公园 高架單車徑 高架单车径 單車場'],
    ['trails','沙田坳道行山入口（法藏寺）','Shatin Pass Road Hiking Access',2495,-5911,'Shatin Pass Road','麦理浩径 麥理浩徑 卫奕信径 衛奕信徑 沙田坳 慈雲山發射站 慈云山发射站 慈雲山觀音佛堂 慈云山观音佛堂 法藏寺'],
    ['library','慈雲山公共圖書館','Tsz Wan Shan Public Library',3137.5,-5681.7,'Yuk Wah Street','慈云山公共图书馆 慈云山图书馆 慈雲山中心七樓'],
    ['market','慈雲山街市','Tsz Wan Shan Market',3185,-5678,'Yuk Wah Street','慈云山街市 FRESHIN'],
    ['central','慈雲山（中）巴士總站','Tsz Wan Shan (Central) Bus Terminus',3106,-5874,'Wai Wah Street','慈云山中巴士总站 慈雲山中巴士總站'],
    ['north','慈雲山（北）巴士總站','Tsz Wan Shan (North) Bus Terminus',2888,-6053,'Tsz Wan Shan Road','慈云山北巴士总站 慈雲山北巴士總站'],
    ['lok-wah','樂華街遊樂場','Lok Wah Street Playground',3551,-5796,'Lok Wah Street','乐华街游乐场'],
    ['reservoir','慈雲山邨配水庫遊樂場','Tsz Wan Shan Estate Service Reservoir Playground',3587,-5807,'Lok Wah Street','慈云山邨配水库游乐场 慈云山道配水库游乐场 慈雲山道配水庫遊樂場'],
    ['road-park','慈雲山道遊樂場','Tsz Wan Shan Road Playground',2808,-5985,'Tsz Wan Shan Road','慈云山道游乐场'],
    ['services','慈正邨服務設施大樓','Tsz Ching Estate Services Facilities Building',3279,-6015,'Ning Wah Street','慈正邨服务设施大楼 慈正邨社區服務大樓 慈正邨社区服务大楼'],
    ['ching-mall','慈正商場（二）','Tsz Ching Shopping Centre II',3316,-5968,'Ning Wah Street','慈正商场 慈正商場二期'],
    ['south','慈雲山（南區）社區中心','Tsz Wan Shan (South) Community Centre',3024,-5584,'Wan Wah Street','慈云山南区社区中心 慈雲山南區社區中心 雲華街45號'],
    ['hall','慈雲山社區會堂','Tsz Wan Shan Community Hall',3158,-5539,'Po Kong Village Road','慈云山社区会堂 樂歡樓 乐欢楼'],
    ['health','伍若瑜健康院','Wu York Yu Health Centre',2858,-5635,'Sheung Fung Street','慈云山伍若瑜家庭医学诊所 伍若瑜普通科门诊诊所 伍若瑜母嬰健康院 伍若瑜学生健康服务中心 雙鳳街55號'],
    ['kei','中華基督教會基慈小學','CCC Kei Tsz Primary School',2715,-5961,'Tsz Wan Shan Road','基慈小学 基慈小學'],
    ['islamic','伊斯蘭鮑伯濤紀念小學','Islamic Dharwood Pau Memorial Primary School',2776,-5974,'Tsz Wan Shan Road','伊斯兰鲍伯涛纪念小学 鲍伯涛'],
    ['ho-lap','可立小學','Ho Lap Primary School',2861,-5679,'Sheung Fung Street','可立小学 嗇色園主辦可立小學'],
    ['st-bonaventure','慈雲山聖文德天主教小學','Tsz Wan Shan St Bonaventure Catholic Primary School',3428,-5922,'Ning Wah Street','慈云山圣文德天主教小学'],
    ['tak-oi','德愛中學','Tak Oi Secondary School',3525,-5702,'Tsz Wan Shan Road','德爱中学'],
    ['heep-woh','中華基督教會協和書院','CCC Heep Woh College',3582,-5660,'Yuk Wah Street','中华基督教会协和书院 协和书院 協和書院'],
    ['church','聖公會慈光堂白普理中心','SKH Kindly Light Church Bradbury Centre',3454,-5662,'Yuk Wah Street','圣公会慈光堂白普理中心 慈光堂'],
    ['cheung','慈祥大廈','Che Cheung Building',3273,-5612,'Yuk Wah Crescent','慈祥大厦'],
    ['wah','慈華大廈','Che Wah Building',3310,-5618,'Yuk Wah Crescent','慈华大厦'],
    ['cinema','萬年戲院大廈','Manning Theatre Building',3340,-5667,'Yuk Wah Street','万年戏院大厦 萬年戲院'],
    ['kok','慈雲閣','Tsz Wan Kok',2843,-6012,'Tsz Wan Shan Road','慈云阁']
  ];
  const boundary=[[2440,-6020],[2490,-7210],[3990,-7210],[3990,-5850],[3750,-5650],[3626,-5640],[3360,-5560],[3010,-5480],[2910,-5550],[2805,-5580],[2630,-5650],[2450,-5820]];
  const kinds=Object.fromEntries(sites.map(([k])=>['tws-'+k,'building']));
  for(const [type,keys] of Object.entries({
    park:'playground park trails reservoir lok-wah road-park',shop:'mall ching-mall market',transit:'central north'
  }))for(const id of keys.split(' '))kinds['tws-'+id]=type;
  return {kinds,gates:{'慈雲山':'tws-mall'},places:sites.map(([k,n,en,x,z,road])=>['tws-'+k,n,en,114.17+x/103055,22.296-z/110741,road]),
    aliases:Object.fromEntries(sites.map(([k,,,,,,alias])=>['tws-'+k,alias])),
    districts:[['慈雲山','Tsz Wan Shan',3130,-5880,'慈云山']],
    districtAt(x,z){return x>=2440&&x<=3990&&z>=-7200&&z<=-5110&&HKSanPoKong.contains(boundary,x,z)?['慈雲山','TSZ WAN SHAN']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push([184,'慈雲山・惠華街','惠華街','Wai Wah Street',3142,-5858,'dh1119165880',[1,18.3,1,4.82]]);
