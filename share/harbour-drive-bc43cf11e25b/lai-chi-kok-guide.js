// Stops on the public approach. The garden is reached on foot from Mei Foo.
window.HKLaiChiKokGuide=(()=>{
  const sites=[
    ['pmh','瑪嘉烈醫院','Princess Margaret Hospital',-3831,-5031,'Princess Margaret Hospital Road','玛嘉烈医院 荔景山'],
    ['kch','葵涌醫院','Kwai Chung Hospital',-3870,-5179,'Kwai Chung Hospital Road','葵涌医院 葵涌医院路'],
    ['academy','饒宗頤文化館','Jao Tsung-I Academy',-2876,-4567,'Castle Peak Road','饶宗颐文化馆 荔枝角医院 翠雅山房 Heritage Lodge'],
    ['centre','荔枝角收押所','Lai Chi Kok Reception Centre',-2624,-4645,'Butterfly Valley Road','荔枝角收押所 蝴蝶谷道'],
    ['terminus','荔枝角（九華徑）巴士總站','Lai Chi Kok (Kau Wa Keng) Bus Terminus',-3408,-5028,'King Lai Path','荔枝角巴士总站 九华径 盈晖台 盈暉臺'],
    ['offices','荔枝角政府合署','Lai Chi Kok Government Offices',-3213,-4881,'Lai Wan Road','荔枝角政府合署 荔湾道'],
    ['park','荔枝角公園','Lai Chi Kok Park',-3259,-4432,'Broadway','荔枝角公园 美孚 百老匯街'],
    ['garden','嶺南之風','Lingnan Garden',-3106,-4362,'Broadway','岭南之风 荔枝角公园 月池'],
    ['ching','清麗苑','Ching Lai Court',-3589,-4832,'Lai King Hill Road','清丽苑'],
    ['station','美孚站（荔枝角道）','Mei Foo Station (Lai Chi Kok Road)',-3061,-4512,'Lai Chi Kok Road','美孚站 美孚地铁站 美孚港鐵站 A出口 MEF 荃灣綫 屯馬綫'],
    ['sterling','萬事達廣場','Mount Sterling Mall',-3285,-4683,'Lai Wan Road','万事达广场 美孚新邨第七期 美孚七期 美孚站C1'],
    ['plaza','美孚廣場','Mei Foo Plaza',-2851,-4438,'Broadway','美孚广场 美孚第四期 美孚新邨第四期 美孚新邨四期 美孚四期'],
    ['first','美孚新邨第一期','Mei Foo Sun Chuen Phase 1',-3284,-4466,'Broadway','美孚新村 美孚一期 百老汇街'],
    ['glee','美孚新邨第二期','Mei Foo Sun Chuen Phase 2',-3212,-4496,'Glee Path','美孚二期 吉利径 美孚新村'],
    ['third','美孚新邨第三期','Mei Foo Sun Chuen Phase 3',-3088,-4375,'Broadway','美孚三期 百老汇街 美孚新村'],
    ['nassau','美孚新邨第五期','Mei Foo Sun Chuen Phase 5',-3200,-4751,'Nassau Street','美孚五期 兰秀道 美孚新村'],
    ['humbert','美孚新邨第六期','Mei Foo Sun Chuen Phase 6',-3113,-4789,'Humbert Street','美孚六期 恒柏道 美孚新村'],
    ['eighth','美孚新邨第八期','Mei Foo Sun Chuen Phase 8',-2994,-4313,'Broadway','美孚八期 百老汇街 美孚新村'],
    ['complex','美孚政府綜合大樓','Mei Foo Government Complex',-2961,-4557,'Cheung Sha Wan Road','美孚政府综合大楼 美荔道'],
    ['sports','荔枝角公園體育館','Lai Chi Kok Park Sports Centre',-3243,-4959,'Lai Wan Road','荔枝角公园体育馆 荔枝角体育馆'],
    ['pool','荔枝角公園游泳池','Lai Chi Kok Park Swimming Pool',-3231,-4828,'Lai Wan Road','荔枝角公园游泳池 荔枝角泳池'],
    ['lai-wan','荔灣花園','Lai Chi Kok Bay Garden',-3509,-5058,'Lai King Hill Road','荔湾花园 九华径'],
    ['wah','華荔邨','Wah Lai Estate',-3289,-5165,'Lai King Hill Road','华荔邨 华荔村 喜荔楼 赏荔楼'],
    ['yan','荔欣苑','Lai Yan Court',-3510,-5249,'Wa Lai Path','荔欣苑 荔影阁 荔林阁 荔采阁 华荔径'],
    ['ching-mall','清麗商場','Ching Lai Shopping Centre',-3516,-4915,'Lai King Hill Road','清丽商场 清丽苑 荔景山路'],
    ['depot','九巴荔枝角車廠','KMB Lai Chi Kok Depot',-2903,-3689,'Lai Po Road','九巴荔枝角车厂 九龙巴士 荔宝路'],
    ['transfer','西九龍廢物轉運站','West Kowloon Transfer Station',-3000,-3551,'Hing Wah Street West','西九龙废物转运站 兴华街西'],
    ['harbour-rank','荔灣道過海的士站','Lai Wan Road Cross-harbour Taxi Stand',-3340,-4570,'Lai Wan Road','荔湾道过海的士站 美孚']
  ];
  const boundary=[[-2715,-3460],[-3350,-3460],[-3850,-3870],[-4010,-4270],[-4430,-4910],[-4550,-5530],[-4260,-5990],[-3700,-6190],[-3000,-6030],[-2660,-5820],[-2310,-5560],[-2220,-5400],[-2780,-4990],[-2540,-4690],[-2520,-4500],[-2850,-4290],[-2790,-3960]];
  const types={transit:['station','terminus','harbour-rank'],shop:['sterling','plaza','ching-mall'],
    park:['park','garden'],sight:['academy']};
  const kinds=Object.fromEntries(sites.map(([id])=>['lck-'+id,
    Object.keys(types).find(k=>types[k].includes(id))||'building']));
  return {kinds,places:sites.map(([id,zh,en,x,z,street])=>['lck-'+id,zh,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['lck-'+id,alias])),
    districts:[['荔枝角','Lai Chi Kok',-3210,-4630,'荔枝角 美孚 九華徑 荔景山 Mei Foo']],
    districtAt(x,z){
      let odd=false;
      for(let i=0,j=boundary.length-1;i<boundary.length;j=i++){
        const a=boundary[i],b=boundary[j];
        if((a[1]>z)!==(b[1]>z)&&x<a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1]))odd=!odd;
      }
      return odd?['荔枝角','LAI CHI KOK']:null;
    }};
})();
