// Entrances snap to public surface streets on the appropriate side of the podium.
window.HKSanPoKongGuide=(()=>{
  const sites=[
    ['mikiki','Mikiki','Mikiki',2751,-4198,'King Fuk Street','新蒲崗商場 新蒲岗商场 譽港灣商場 誉港湾商场'],
    ['latitude','譽・港灣','The Latitude',2812,-4230,'King Fuk Street','誉港湾 譽港灣 譽·港灣'],
    ['aia','友邦九龍金融中心','AIA Financial Centre',3023,-4325,'King Fuk Street','友邦九龙金融中心 AIA'],
    ['rhythm','采頤花園','Rhythm Garden',3303,-4589,'Choi Yee Lane','采颐花园 彩頤里'],
    ['rhythm-mall','采頤花園商場','Rhythm Garden Shopping Centre',3266.6,-4586.9,'Choi Yee Lane','采颐花园商场'],
    ['king','景泰苑','King Tai Court',3077.7,-4340.8,'King Fuk Street','景泰苑 綠置居'],
    ['yue','越秀廣場','Yue Xiu Plaza',2633,-4159,'Ning Yuen Street','越秀广场'],
    ['playground','彩虹道遊樂場','Choi Hung Road Playground',2806,-4576,'Sheung Hei Street','彩虹道游乐场 球場'],
    ['sports','彩虹道體育館','Choi Hung Road Sports Centre',2768,-4520,'Sheung Hei Street','彩虹道体育馆'],
    ['market','彩虹道街市','Choi Hung Road Market',2773,-4527,'Sheung Hei Street','彩虹道街市'],
    ['pat-tat','八達工業大廈','Pat Tat Industrial Building',2917.9,-4517.1,'Pat Tat Street','八达工业大厦 新蒲岗八街 新蒲崗八街'],
    ['luk-hop','六合工業大廈','Luk Hop Industrial Building',3056,-4548.4,'Luk Hop Street','六合工业大厦'],
    ['plaza','新蒲崗廣場','San Po Kong Plaza',2648,-4338.5,'Shung Ling Street','新蒲岗广场 崇齡街33號'],
    ['library','新蒲崗公共圖書館','San Po Kong Public Library',2634,-4318,'Shung Ling Street','新蒲岗公共图书馆 新蒲岗图书馆 新蒲崗廣場3樓'],
    ['tung','東華三院東蒲','TWGHs TungPo',2972.4,-4442.8,'Tsat Po Street','东华三院东蒲 東蒲 Tung Po 七寶街'],
    ['kitty','胡李名靜體育館','Kitty Woo Stadium',2932,-4358,'Sam Chuk Street','胡李名静体育馆 東蒲體育館'],
    ['sunny','日新舍啟德','Sunny House Kai Tak',3047.2,-4554.6,'Luk Hop Street','日新舍启德 香港九龍貝爾特酒店 香港九龙贝尔特酒店 pentahotel 六合街19號'],
    ['east','東啟德體育館','Kai Tak East Sports Centre',3176.7,-4459.8,'Luk Hop Street','东启德体育馆 東啓德體育館 六合街30號'],
    ['east-ground','東啟德遊樂場','Kai Tak East Playground',3142,-4488,'Luk Hop Street','东启德游乐场 四美街體育館 四美街体育馆'],
    ['east-park','東啟德公園','Kai Tak East Park',3198,-4511,'Sze Mei Street','东启德公园'],
    ['canossa','嘉諾撒小學（新蒲崗）','Canossa Primary School (San Po Kong)',3280,-4587.3,'Choi Yee Lane','嘉诺撒小学 彩颐里'],
    ['badminton','彩虹道羽毛球中心','Choi Hung Road Badminton Centre',2809.8,-4580.9,'Sheung Hei Street','彩虹道羽毛球中心'],
    ['tech','新科技廣場','New Tech Plaza',2785.4,-4480.3,'Sam Chuk Street','新科技广场 大有街34號'],
    ['maxgrand','萬廸廣場','Maxgrand Plaza',2981.2,-4693.5,'Tai Yau Street','万迪广场 萬迪廣場 大有街3號'],
    ['hong','康景商場','Hong King Plaza',2816,-4295.5,'Hong Keung Street','康景商场'],
    ['rainbow','彩虹商場','Rainbow Arcade',2591,-4445,'Yin Hing Street','彩虹商场'],
    ['holap','可立中學','Ho Lap College',2634.8,-4486.7,'Tseuk Luk Street','可立中学'],
    ['exam','考評局新蒲崗辦事處','HKEAA San Po Kong Office',2685,-4450,'Tseuk Luk Street','香港考試及評核局 香港考试及评核局 考评局新蒲岗办事处 新蒲崗評核中心 新蒲岗评核中心 爵祿街17號 HKEAA'],
    ['wong','樂善堂王仲銘中學','Lok Sin Tong Wong Chung Ming Secondary School',2544,-4214,'Choi Hung Road','乐善堂王仲铭中学'],
    ['ngwah','天主教伍華中學','Ng Wah Catholic Secondary School',2583,-4039,'Yuk Kwan Street','天主教伍华中学'],
    ['primary','天主教伍華小學','Ng Wah Catholic Primary School',2544,-4097,'Yuk Kwan Street','天主教伍华小学'],
    ['health','柏立基健康院','Robert Black Health Centre',2670,-4030,'Choi Hung Road','柏立基健康院'],
    ['hong-park','康強街休憩公園','Hong Keung Street Rest Garden',2726.6,-4283,'Hong Keung Street','康强街休憩公园'],
    ['shung','崇齡街遊樂場','Shung Ling Street Playground',2689.5,-4398.9,'Shung Ling Street','崇龄街游乐场'],
    ['yin','衍慶街遊樂場','Yin Hing Street Playground',2577.6,-4402.1,'Yin Hing Street','衍庆街游乐场'],
    ['yan','仁愛街遊樂場','Yan Oi Street Playground',2618,-4288.5,'Shung Ling Street','仁爱街游乐场'],
    ['port','Port 33','Port 33',2834,-4350,'Tseuk Luk Street','PORT33 爵祿街'],
    ['portside','宏基中心一期','One Portside',2891,-4564,'Tai Yau Street','宏基中心一期'],
    ['well','威達工貿商業中心','Well Tech Centre',2962,-4486,'Pat Tat Street','威达工贸商业中心'],
    ['chung','中興工業大廈','Chung Hing Industrial Mansions',2920,-4605,'Tai Yau Street','中兴工业大厦'],
    ['cube','迷你坊','Mini Cube',2845,-4440,'Sam Chuk Street','迷你坊'],
    ['treasure','新寶中心','New Treasure Centre',3080,-4674,'Ng Fong Street','新宝中心'],
    ['van','宏發工廠大廈','Van Fat Factory Building',3142,-4636,'Ng Fong Street','宏发工厂大厦'],
    ['midas','勤達中心','Midas Plaza',3019,-4748,'Tai Yau Street','勤达中心'],
    ['horizon','東傲','Horizon East',2896,-4416,'Tsat Po Street','东傲'],
    ['artisan','Artisan Lab','Artisan Lab',3076,-4534,'Luk Hop Street','ArtisanLab 六合街'],
    ['stelux','寶光商業中心','Stelux House',2888,-4268,'King Fuk Street','宝光商业中心']
  ];
  const kinds={};
  for(const [kind,keys] of Object.entries({
    shop:'mikiki rhythm-mall yue market plaza hong rainbow cube',
    park:'playground east-ground east-park hong-park shung yin yan'
  }))for(const key of keys.split(' '))kinds['spk-'+key]=kind;
  for(const [key] of sites)kinds['spk-'+key]??='building';
  return {kinds,gates:{'新蒲崗':'spk-mikiki'},places:sites.map(([k,n,en,x,z,road])=>['spk-'+k,n,en,114.17+x/103055,22.296-z/110741,road]),
    aliases:Object.fromEntries(sites.map(([k,,,,,,alias])=>['spk-'+k,alias])),
    districts:[['新蒲崗','San Po Kong',2940,-4495,'新蒲岗']],
    districtAt(x,z){
      if(x<2425||x>3620||z< -4820||z> -3920)return null;
      return HKSanPoKong.contains(HKSanPoKongSites.boundary,x,z)?['新蒲崗','SAN PO KONG']:null;
    }};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[178,"新蒲崗・康強街","康強街","Hong Keung Street",2793,-4282,"kai1286692274",[7,14.3,1,2.97]],[179,"新蒲崗・錦榮街","錦榮街","Kam Wing Street",2658,-4407,"lf86041212",[2,23.9,1,2.97]],[183,"新蒲崗・寧遠街","寧遠街","Ning Yuen Street",2632,-4167,"kai152360000",[1,51.1,1,2.97]],[189,"新蒲崗・衍慶街","衍慶街","Yin Hing Street",2516,-4338,"lf86041396",[2,10.3,1,2.97]]]);
