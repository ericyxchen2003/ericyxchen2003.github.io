// Public kerbs and the taxi lanes are addressed separately from the estate podiums.
window.HKSauMauPingGuide=(()=>{
  const sites=[
    ['mall','秀茂坪商場','Sau Mau Ping Shopping Centre',6395,-2598,'Sau Fung Street','秀茂坪商场 sau mau ping plaza'],
    ['estate','秀茂坪邨','Sau Mau Ping Estate',6380,-2515,'Sau Ming Road','秀华楼 秀華樓 秀茂坪村'],
    ['market','秀茂坪街市','Sau Mau Ping Market',6433,-2678,'Sau Fung Street','秀茂坪市場'],
    ['south','秀茂坪南邨','Sau Mau Ping South Estate',6624,-2159,'Sau Ming Road','秀茂坪南村 秀德樓'],
    ['hiu','曉麗苑','Hiu Lai Court',6133,-2726,'Sau Lai Street','晓丽苑 曉麗商場'],
    ['po','寶達邨','Po Tat Estate',6856,-2380,'Po Tat Public Transport Interchange','宝达邨 寶達商場 寶達公共運輸交匯處'],
    ['tat','安達邨','On Tat Estate',6671,-2768,'On Chui Street','安达邨 智達樓'],
    ['tat-south','安達商場南翼','On Tat Shopping Centre South Wing',6656,-2652,'On Sau Road','安达商场 安達巴士總站'],
    ['tat-north','安達商場北翼','On Tat Shopping Centre North Wing',6537,-2811,'On Sau Road','安达商场北翼'],
    ['tai','安泰邨','On Tai Estate',6088,-3541,'On Yan Street','居泰樓 安泰村'],
    ['tai-mall','安泰商場','On Tai Shopping Centre',6142,-3378,'On Yan Street','安泰商场 安泰街市'],
    ['yan','曉茵邨','Hiu Yan Estate',6306,-2277,'Hiu Kwong Street','晓茵邨 健茵樓 滿茵樓'],
    ['uch','基督教聯合醫院','United Christian Hospital',5944,-3002,'Sau Nga Road','基督教联合医院 聯合醫院P座 UCH'],
    ['police','秀茂坪警署','Sau Mau Ping Police Station',5676,-2851,'Hong Ning Road','秀茂坪警局'],
    ['hall','秀茂坪社區會堂','Sau Mau Ping Community Hall',6334,-2481,'Sau Ming Road','秀茂坪社区会堂'],
    ['ming','秀明道公園','Sau Ming Road Park',6174,-2920,'Sau Ming Road','秀明道公园'],
    ['nga','秀雅道遊樂場','Sau Nga Road Playground',5856,-2744,'Hip Wo Street','秀雅道游乐场'],
    ['sports','曉光街體育館','Hiu Kwong Street Sports Centre',5952,-2634,'Hiu Kwong Street','晓光街体育馆 曉光街兒童遊樂場'],
    ['memorial','秀茂坪紀念公園','Sau Mau Ping Memorial Park',6071,-2437,'Tsui Ping Road','秀茂坪纪念公园'],
    ['grass','曉光街草坪公園','Hiu Kwong Street Grassland Park',6399,-2222,'Hiu Kwong Street','晓光街草坪公园'],
    ['on-sau','安秀道公園','On Sau Road Park',6406,-3017,'On Sau Road','安秀道公园'],
    ['private','曉華大廈','Hiu Wah Building',6280,-2364,'Hiu Kwong Street','晓华大厦 曉明閣 曉光閣']
  ];
  const boundary=[[5631,-2910],[5790,-3030],[5935,-3750],[6280,-3760],[7130,-2800],[7370,-2410],
    [6980,-2020],[6510,-1940],[6150,-2250],[6010,-2490],[5820,-2600]];
  return {places:sites.map(([id,n,en,x,z,street])=>['smp-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['smp-'+id,alias])),
    districts:[['秀茂坪','Sau Mau Ping',6380,-2515,'秀茂坪邨 秀茂坪南邨 秀茂坪村 SauMauPing']],
    districtAt(x,z){return x>5630&&x<7380&&z>-3770&&z<-1930&&HKSanPoKong.contains(boundary,x,z)?['秀茂坪','SAU MAU PING']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [122,'秀茂坪・安翠街','安達邨智達樓外','On Chui Street',6671,-2768,'smp249112198',[10,7,-1,4.75]],
  [124,'秀茂坪・安茵街','安泰邨居泰樓外','On Yan Street',6088,-3541,'smp249109956',[2,8,1,4.75]],
  [127,'秀茂坪・寶達','寶達公共運輸交匯處','Po Tat Public Transport Interchange',6851,-2374,'smp121501915',[14,10,1,0]],
  [128,'秀茂坪・秀明道','秀華樓外','Sau Ming Road',6380,-2515,'smp88008311',[4,13,1,2.95]],
  [129,'秀茂坪・聯合醫院','秀雅道基督教聯合醫院P座外','United Christian Hospital',5947,-3003,'smp696105892',[2,11,1,4.55]]
);
