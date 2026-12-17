// Public arrivals in the city metre grid. Keep existing market and mall IDs.
window.HKMKGuide=(()=>{
  'use strict';
  const rows=[
    ['618', '618上海街', '618 Shanghai Street', -196, -2617, 'Shanghai Street', 'sight', '上海街618号 骑楼 唐楼 618 Shanghai Street'],
    ['forest', 'THE FOREST', 'Sneaker Street • The Forest', 147, -2520, 'Nelson Street', 'shop', '波鞋街 奶路臣街17号 Skypark'],
    ['sim', '星際城市', 'Sim City', 22, -2406, 'Sai Yeung Choi Street South', 'shop', '星际城市 摄影器材 相机'],
    ['wplaza', 'W廣場', 'W Plaza', 9, -2260, 'Nathan Road', 'shop', 'Chic之堡 Chic Castle 总统商业大厦 總統商業大廈'],
    ['trendy', '潮流特區', 'Trendy Zone', 21, -2170, 'Nathan Road', 'shop', '潮流特区 潮特'],
    ['chong', '創興廣場', 'Chong Hing Square', -15, -2248, 'Nathan Road', 'shop', '创兴广场'],
    ['mac', '麥花臣場館', 'MacPherson Stadium', 281, -2534, 'Nelson Street', 'sight', '麦花臣场馆 麦花臣游乐场 麥花臣遊樂場'],
    ['golden', '金雞廣場', 'Golden Era Plaza', 182, -2483, 'Sai Yee Street', 'shop', '金鸡广场'],
    ['cordis', '香港康得思酒店', 'Cordis Hong Kong', -184, -2447, 'Shanghai Street', 'hotel', '朗豪酒店'],
    ['cinema', '朗豪坊戲院', 'Cinema City Langham Place', -130, -2487, 'Portland Street', 'shop', '朗豪坊电影院'],
    ['market', '旺角街市', 'Mong Kok Market', -311, -2525, 'Argyle Street', 'shop', '旺角街市'],
    ['east', '旺角東站', 'Mong Kok East Station', 218, -2873, 'Luen Wan Street', 'transit', '旺角东站 火车站'],
    ['royal', '帝京酒店', 'Royal Plaza Hotel', 182, -2932, 'Luen Wan Street', 'hotel', '帝京酒店'],
    ['metro', '旺角維景酒店', 'Metropark Hotel Mongkok', -253, -3020, 'Lai Chi Kok Road', 'hotel', '旺角维景酒店 京港酒店'],
    ['police', '旺角警署', 'Mong Kok Police Station', -153, -3176, 'Nathan Road', 'sight', '旺角警署 旧旺角警署'],
    ['stadium', '旺角大球場', 'Mong Kok Stadium', 289, -3258, 'Flower Market Road', 'sight', '旺角大球场 足球场'],
    ['bird', '園圃街雀鳥花園', 'Yuen Po Street Bird Garden', 358, -3246, 'Yuen Po Street', 'park', '园圃街雀鸟花园 雀仔街'],
    ['park', '花墟公園', 'Fa Hui Park', 122, -3387, 'Boundary Street', 'park', '花墟公园'],
    ['lei', '雷生春堂', 'Lui Seng Chun', -504, -3186, 'Lai Chi Kok Road', 'sight', '雷生春 中医药学院'],
    ['allied', '聯合廣場', 'Allied Plaza', -144, -3045, 'Nathan Road', 'shop', '联合广场'],
    ['gold', '金都中心', 'Golden Plaza', -171, -3019, 'Nathan Road', 'shop', '金都中心 婚纱'],
    ['pioneer', '始創中心', 'Pioneer Centre', -119, -2942, 'Nathan Road', 'shop', '始创中心'],
    ['nullah', '水渠道', 'Nullah Road', -88, -3030, 'Nullah Road', 'sight', '水渠道 水渠道休憩处'],
    ['civic', '花園街市政大廈', 'Fa Yuen Street Municipal Services Building', 70, -2739, 'Fa Yuen Street', 'building', '花园街街市 花园街公共图书馆'],
    ['north', '花園街排檔', 'Fa Yuen Street Market', 49, -2881, 'Fa Yuen Street', 'shop', '花园街排档'],
    ['argyle', '旺角中心', 'Argyle Centre', -52, -2652, 'Nathan Road', 'shop', '旺角中心 新之城'],
    ['richmond', '皆旺商場', 'Richmond Shopping Arcade', 156, -2651, 'Sai Yee Street', 'shop', '皆旺商场'],
    ['sintat', '先達廣場', 'Sin Tat Plaza', 84, -2626, 'Argyle Street', 'shop', '先达广场 手机'],
    ['grand', '雅蘭中心', 'Grand Plaza', -56, -2437, 'Nathan Road', 'shop', '雅兰中心'],
    ['kingwah', '瓊華中心', 'King Wah Centre', -15, -2414, 'Nathan Road', 'shop', '琼华中心'],
    ['bank', '銀行中心廣場', 'Bank Centre Mall', 11, -2461, 'Sai Yeung Choi Street South', 'shop', '银行中心广场'],
    ['hollywood', '荷李活商業中心', 'Hollywood Plaza', 41, -2311, 'Sai Yeung Choi Street South', 'shop', '荷李活商业中心'],
    ['hoking', '好景商場', 'Ho King Shopping Centre', 190, -2210, 'Fa Yuen Street', 'shop', '好景商场'],
    ['ctma', '兆萬中心', 'CTMA Centre', 52, -2194, 'Sai Yeung Choi Street South', 'shop', '兆万中心'],
    ['silver', '銀城廣場', 'Ginza Plaza', 74, -2241, 'Sai Yeung Choi Street South', 'shop', '动感银城 银城广场'],
    ['gala', '家樂坊', 'Gala Place', 108, -2155, 'Dundas Street', 'shop', '家乐坊'],
    ['hoi', '海富商場', 'Hoi Fu Shopping Centre', -498, -2140, 'Hoi Ting Road', 'shop', '海富商场'],
    ['station', '旺角站', 'Mong Kok Station', -73, -2584, 'Nathan Road', 'transit', '旺角地铁站 港铁旺角'],
    ['top', '彌敦道700號', 'T.O.P This is Our Place', -81, -2722, 'Nathan Road', 'shop', '弥敦道700号 TOP'],
    ['government', '旺角政府合署', 'Mong Kok Government Offices', 245, -2804, 'Luen Wan Street', 'building', '旺角政府合署']
  ];
  const keyed=i=>Object.fromEntries(rows.map(row=>['mk-'+row[0],row[i]]));
  return {
    places:rows.map(([id,n,en,x,z,road])=>['mk-'+id,n,en,114.17+x/103055,22.296-z/110741,road]),
    aliases:{...keyed(7),langham:'朗豪坊购物商场',moko:'新世纪广场 旺角东 MOKO',
      prince:'港铁太子站 Prince Edward MTR',sino:'信和中心 动漫',computer:'旺角电脑中心',
      sneakers:'波鞋街 球鞋街 花园街',ladies:'女人街 通菜街 女装',flower:'花墟道 鲜花市场',
      electronics:'西洋菜南街 电子产品',goldfish:'金鱼街 通菜街北 水族',mkbridge:'旺角道行人天桥'},
    kinds:{...keyed(6),moko:'shop',sino:'shop',langham:'shop',flower:'shop',goldfish:'shop',prince:'transit'},
    // Bute Street slopes north towards the East Rail tracks.
    prince:(x,z)=>z<=(x>=-540&&x<440?-2895-.185*x:-2950)
  };
})();
