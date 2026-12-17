// Stop at the public approach. The park, outdoor decks and piers remain pedestrian-only.
window.HKYTMGuide=(()=>{
  const rows=[
    ['point','九龍角・尖沙咀碼頭巴士總站','Kowloon Point Bus Terminus',-99,231,'Salisbury Road','transit','九龙角 天星碼頭巴士總站'],
    ['deck','海運觀點（廣東道入口）','Ocean Terminal Deck',-64,57,'Canton Road','sight','海运观点 海港城 觀景台'],
    ['hill','緬甸臺（訊號山西側）','Minden Row, Blackhead Point',382,-44,'Minden Row','sight','缅甸台 讯号山西侧 黑頭角 黑头角 Signal Hill'],
    ['free','自由空間（博物館道）','Freespace',-1387,-530,'Museum Drive','sight','自由空间 黑盒劇場 西九文化区'],
    ['pavilion','藝術展亭（藝術公園入口）','Art Pavilion',-1332,-540,'Museum Drive','sight','艺术展亭 M+展亭 M+ Pavilion'],
    ['gallery','M+ 文化道入口','M+ Cultural Drive Entrance',-1112,-611,'Cultural Drive','sight','M+大樓 M+博物馆 文化道'],
    ['prom','西九海濱長廊（公園西口）','WestK Waterfront Promenade',-1411,-551,'Museum Drive','park','西九海滨长廊 海濱草坪'],
    ['arch','凱旋門','The Arch',-715,-750,'Austin Road West','building','凯旋门 觀星閣 映月閣'],
    ['harbourside','君臨天下','The Harbourside',-885,-740,'Austin Road West','building','君临天下'],
    ['waterfront','漾日居','The Waterfront',-753,-978,'Station Perimeter Road East','building','漾日居 九龍站'],
    ['sorrento','擎天半島','Sorrento',-794,-1139,'Station Perimeter Road North','building','擎天半岛'],
    ['cullinan','天璽','The Cullinan',-942,-1110,'Nga Cheung Road','building','天玺'],
    ['ritz','香港麗思卡爾頓酒店','The Ritz-Carlton Hong Kong',-986,-856,'Station Perimeter Road South','hotel','丽思卡尔顿 ICC'],
    ['man-ying','文英街・文英樓','Man Ying Street',-335,-1229,'Man Ying Street','street','文英楼 八文楼 渡船角'],
    ['man-yuen','文苑街・文輝樓','Man Yuen Street',-429,-1291,'Man Yuen Street','street','文辉楼 文苑楼'],
    ['man-wai','文蔚街・文耀樓','Man Wai Street',-409,-1323,'Man Wai Street','street','文蔚楼 文耀楼'],
    ['man-cheong','文昌街・文昌樓','Man Cheong Street',-414,-1368,'Man Cheong Street','street','文昌楼'],
    ['man-sing','文成街・八文樓','Man Sing Street',-369,-1308,'Man Sing Street','street','八文楼 文成街'],
    ['man-king','文景樓','Man King Building',-456,-1259,'Man Ying Street','building','文景楼 文華新邨'],
    ['play','京士柏遊樂場','King’s Park Recreation Ground',344,-1657,"King's Park Rise",'park','京士柏游乐场 京士柏道'],
    ['blood','紅十字會輸血服務中心（京士柏道）','Blood Transfusion Service, King’s Park',455,-1696,"King's Park Rise",'health','红十字会输血服务中心'],
    ['avenue','帝庭園','King’s Park Villa',554,-1685,"King's Park Rise",'building','帝庭园'],
    ['hillroad','京士柏山道','King’s Park Hill Road',461,-1721,"King's Park Hill Road",'street','京士柏山'],
    ['parc','君頤峰','Parc Palais',631,-1658,'Wylie Road','building','君颐峰 衛理道'],
    ['sports','京士柏運動場（衛理徑）','King’s Park Sports Ground',807,-1371,'Wylie Path','park','京士柏运动场 欖球場 橄榄球'],
    ['hockey','京士柏曲棍球場','King’s Park Hockey Ground',705,-1234,'Wylie Road','park','京士柏曲棍球场'],
    ['horizon','海韻軒','Harbourview Horizon',1603,-699,'Hung Lok Road','hotel','海韵轩'],
    ['front','海灣軒','Harbourfront Horizon',1528,-544,'Hung Luen Road','hotel','海湾轩 红磡湾'],
    ['gate','One HarbourGate・中國人壽中心','One HarbourGate',1746,-565,'Hung Luen Road','building','中国人寿中心 海濱辦公樓'],
    ['mu','都大中心（紅鸞道）','MU Tower, Hung Luen Road',1810,-593,'Hung Luen Road','building','都大中心 红鸾道'],
    ['stars','維港・星岸','Stars by the Harbour',1770,-681,'Oi King Street','building','维港星岸'],
    ['south','海濱南岸','Harbour Place',1792,-710,'Oi King Street','building','海滨南岸'],
    ['pier','紅磡渡輪碼頭（紅鸞道）','Hung Hom Ferry Pier',1922,-683,'Hung Luen Road','transit','红磡码头 紅磡碼頭 红磡渡轮码头'],
    ['plaza','海濱廣場','The Harbourfront, Tak Fung Street',2213,-740,'Tak Fung Street','building','海滨广场 Harbourfront Plaza']
  ];
  const keyed=i=>Object.fromEntries(rows.map(r=>['ytm-'+r[0],r[i]]));
  return {
    places:rows.map(([id,n,en,x,z,road])=>['ytm-'+id,n,en,114.17+x/103055,22.296-z/110741,road]),
    kinds:keyed(6),aliases:keyed(7),
    districtAt(x,z){
      if(z>155&&z<320&&x< -63&&x> -570)return ['九龍角','KOWLOON POINT'];
      if(z> -105&&z<24&&x>374&&x<512)return ['訊號山','SIGNAL HILL'];
      if(x< -245&&x> -501&&z> -1366+(x+405)*.245&&z< -1196+(x+405)*.245)return ['渡船角','FERRY POINT'];
      if(z> -1812&&z< -901&&x>275&&x<Math.min(957,660+(z+1800)*.48)&&z< -1290+Math.max(0,x-403)*.72)return ['京士柏','KING’S PARK'];
      if(z> -753&&z< -290&&x< -1037&&x> -1630)return ['西九文化區','WEST KOWLOON CULTURAL DISTRICT'];
    }
  };
})();
