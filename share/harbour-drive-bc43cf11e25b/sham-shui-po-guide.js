// Curbside destinations use legal motor streets, including for pedestrian markets.
window.HKShamShuiPoGuide=(()=>{
  const outline=[[-2020,-3510],[-2050,-3750],[-1180,-4520],[-700,-4490],[-602,-4320],[-580,-4180],[-476,-3990],[-312,-3840],[-408,-3320],[-895,-3170],[-1570,-3150]];
  const rows=[
    ['golden','高登電腦中心','Golden Computer Centre',-865,-4029,'Yen Chow Street','高登电脑中心 钦州街 上层'],
    ['arcade','黃金電腦商場','Golden Computer Arcade',-834,-3972,'Fuk Wa Street','黄金商场 黄金电脑商场 福华街 地库'],
    ['dragon','西九龍中心','Dragon Centre',-1029,-3885,'Dragon Centre taxi access','西九龙中心 商场'],
    ['apliu','鴨寮街電子市集','Apliu Street Flea Market',-698,-3687,'Nam Cheong Street','鸭寮街 电子零件 二手影音'],
    ['jade','通州街玉石市場','Tung Chau Street Jade Market',-1179,-3518,'Tung Chau Street','通州街临时街市 深水埗玉石市场'],
    ['police','深水埗警署','Sham Shui Po Police Station',-1150,-3756,'Lai Chi Kok Road','深水埗警署'],
    ['court','前北九龍裁判法院','Former North Kowloon Magistracy',-792,-4301,'Kowloon Road','北九龙裁判法院'],
    ['meiho','美荷樓','Mei Ho House',-684,-4193,'Berwick Street','美荷楼 青年旅舍 石硖尾'],
    ['clinic','深水埗公立醫局','Sham Shui Po Public Dispensary',-851,-3410,'Yee Kuk Street','深水埗公立医局'],
    ['pawn','南昌押','Nam Cheong Pawn Shop',-727,-3652,'Nam Cheong Street','南昌押 战前唐楼'],
    ['garden','嘉頓中心','Garden Centre',-778,-4175,'Castle Peak Road','嘉顿中心 嘉顿钟楼'],
    ['tinhau','深水埗天后廟','Sham Shui Po Tin Hau Temple',-1061,-3584,'Yee Kuk Street','深水埗天后庙'],
    ['samtai','三太子及北帝廟','Sam Tai Tze and Pak Tai Temples',-786,-3678,'Yu Chau Street','深水埗三太子及北帝庙'],
    ['kwantai','深水埗武帝廟','Sham Shui Po Kwan Tai Temple',-890,-3360,'Hai Tan Street','深水埗武帝庙 深水埗关帝庙 關帝廟 海壇街'],
    ['market','北河街市政大廈','Pei Ho Street Municipal Services Building',-909,-3706,'Ki Lung Street','北河街市政大厦 北河街街市'],
    ['food','北河街・街坊食肆','Pei Ho Street eateries',-834,-3704,'Pei Ho Street','北河四街 食街 北河街'],
    ['cafe','大南街・黃竹街小店','Tai Nan Street shops and cafés',-636.7,-3405.2,'Tai Nan Street','大南街 黄竹街 咖啡'],
    ['park','深水埗公園','Sham Shui Po Park',-1329.1,-3892.4,'Lai Chi Kok Road','深水埗公园'],
    ['universe','宇宙商場','Apollo Shopping Centre',-1103.0,-4448.0,'Castle Peak Road','宇宙商场 宇宙大廈 Apollo 青山道170号 宇宙大廈','shop'],
    ['wonder','福仁商場','Fuk Yan Computer Centre',-812.8,-3955.3,'Fuk Wa Street','福仁商场 福仁電腦商場 Wonder Building 電腦 福華街','shop'],
    ['toys','福榮街・玩具街','Fuk Wing Street Toy Shops',-718.8,-3959.2,'Fuk Wing Street','福荣街 玩具街 益智玩具','shop'],
    ['kweilin','桂林街・北河四街','Kweilin Street Eateries',-750.0,-3986.0,'Kweilin Street','桂林街 小食 早餐 北河四街','shop'],
    ['west','鴨寮街市集・桂林街口','Apliu Market West Approach',-916.5,-3787.6,'Kweilin Street','鸭寮街 桂林街 汝州街 夜冷','shop'],
    ['beads','汝州街・珠仔街','Yu Chau Street Bead Shops',-866.1,-3745.9,'Yu Chau Street','串珠 珠仔街 珠饰','shop'],
    ['buttons','基隆街・鈕扣街','Ki Lung Street Button Shops',-810.2,-3623.8,'Ki Lung Street','纽扣街 布行 布街','shop'],
    ['lace','南昌街・花邊街','Nam Cheong Street Lace Shops',-751.3,-3621.3,'Nam Cheong Street','花边街 织带 拉链','shop'],
    ['leather','大南街・皮革店','Tai Nan Street Leather Shops',-849.9,-3584.1,'Tai Nan Street','皮具 皮革 工作室','shop'],
    ['fresh','北河街街市入口','Pei Ho Street Market',-887.9,-3639.9,'Pei Ho Street','北河街街市 熟食中心 菜档','shop'],
    ['mtr','港鐵深水埗站','Sham Shui Po Station',-812.0,-3870.0,'Cheung Sha Wan Road','地铁 深水埗站 荃湾线 長沙灣道 MTR SSP','transit'],
    ['pool','深水埗公園游泳池','Sham Shui Po Park Swimming Pool',-1556.2,-3933.1,'Tonkin Street','深水埗公园泳池 東京街','park'],
    ['library','深水埗康樂文化大樓','Sham Shui Po Leisure and Cultural Building',-2111.1,-3883.8,'Sham Mong Road','深水埗康乐文化大楼 深水埗公共圖書館 图书馆 体育馆','building'],
    ['csw','長沙灣政府合署','Cheung Sha Wan Government Offices',-975.1,-3988.8,'Cheung Sha Wan Road','长沙湾政府合署','building'],
    ['office','深水埗政府合署','Sham Shui Po Government Offices',-651.0,-3987.9,'Un Chau Street','元州街 政府合署','building'],
    ['law','西九龍法院大樓','West Kowloon Law Courts Building',-1665.4,-3826.3,'Tonkin Street West','西九龙法院大楼 东京街西','building'],
    ['welfare','深水埔街坊福利事務促進會','Sham Shui Po Kaifong Welfare Association',-531.9,-3468.1,'Yu Chau Street','深水埗街坊福利事务促进会 深水埔街坊会小学','building'],
    ['vwalk','南昌站・V Walk','Nam Cheong Station and V Walk',-1692.9,-3565.3,'Sham Mong Road','港鐵南昌站 匯璽 汇玺 Cullinan West 深旺道 VWalk','transit'],
    ['fu','富昌邨','Fu Cheong Estate',-1628.2,-3520.9,'Sham Mong Road','富昌邨 富昌商场北翼','building'],
    ['place','南昌薈','Nam Cheong Place',-1568.2,-3445.8,'Sham Mong Road','南昌荟 富昌商場 富昌商场','shop'],
    ['community','南昌社區中心','Nam Cheong Community Centre',-1273.9,-3465.1,'Cheong San Lane','南昌社区中心 昌新里','building'],
    ['squash','通州街公園壁球中心','Tung Chau Street Park Squash Centre',-1152.0,-3365.1,'Cheong San Lane','通州街公园 壁球场','park'],
    ['hoi','海達街市','Hoi Tat Market',-1960.7,-3698.8,'Hoi Tat Street','海达街市 海达邨 海達街','shop'],
    ['lai','麗閣商場','Lai Kok Shopping Centre',-1374.1,-4181.1,'Tonkin Street','丽阁商场 丽阁邨','shop'],
    ['beauty','美居中心','Manor Centre',-1066.2,-4247.8,'Fuk Wing Street','美居中心 福荣街','building']
  ];
  return {districts:[['深水埗','Sham Shui Po',-850,-3900,'深水埗 舊區 Sham Shui Po']],
    places:rows.map(([k,n,en,x,z,r])=>['ssp-'+k,n,en,114.17+x/103055,22.296-z/110741,r]),
    kinds:Object.fromEntries(rows.filter(r=>r[7]).map(r=>['ssp-'+r[0],r[7]])),
    aliases:Object.fromEntries(rows.map(r=>['ssp-'+r[0],r[6]])),
    districtAt(x,z){let inArea=false;
      for(let i=0,j=outline.length-1;i<outline.length;j=i++){
        const [a,b]=outline[i],[c,d]=outline[j];
        if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inArea=!inArea;
      }
      return inArea?['深水埗','SHAM SHUI PO']:null;
    }
  };
})();
