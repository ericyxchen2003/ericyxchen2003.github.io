// All cartography uses the same local metre grid as the vehicle and routing graph.
window.HKCartography=(()=>{
  const districts=[
    ...(window.HKKowloonSevenGuide?.districts||[]),
    ...(window.HKKowloonElevenGuide?.districts||[]),
    ...(window.HKSSPSixGuide?.districts||[]),
    ...(window.HKKennedyTownGuide?.districts||[]),...(window.HKFourShunGuide?.districts||[]),...(window.HKYauTongGuide?.districts||[]),...(window.HKLamTinGuide?.districts||[]),...(window.HKSauMauPingGuide?.districts||[]),...(window.HKKwunTongGuide?.districts||[]),...(window.HKNgauTauKokGuide?.districts||[]),...(window.HKJordanValleyGuide?.districts||[]),...(window.HKKowloonBayGuide?.districts||[]),...(window.HKWTSEightGuide?.districts||[]),...(window.HKNgauChiWanGuide?.districts||[]),...(window.HKTszWanShanGuide?.districts||[]),...(window.HKDiamondHillGuide?.districts||[]),...(window.HKSanPoKongGuide?.districts||[]),...(window.HKWongTaiSinGuide?.districts||[]),...(window.HKLokFuGuide?.districts||[]),...(window.HKStonecuttersGuide?.districts||[]),...(window.HKLaiChiKokGuide?.districts||[]),...(window.HKCheungShaWanGuide?.districts||[]),...(window.HKShekKipMeiGuide?.districts||[]),...(window.HKShamShuiPoGuide?.districts||[]),...(window.HKKaiTakGuide?.districts||[]),...(window.HKKowloonTongGuide?.districts||[]), ...(window.HKKowloonCityGuide?.districts||[]), ...(window.HKHoManTinGuide?.districts||[]), ...(window.HKHungGuide?.districts||[]), ...(window.HKToKwaWanGuide?.districts||[]),
    ['尖沙咀','Tsim Sha Tsui',58,-290,'tst'],['尖沙咀東','Tsim Sha Tsui East',694,-348,'尖東 尖东 尖沙咀东 East TST'],
    ['佐敦','Jordan',64,-1050,'官涌 Kwun Chung'],['油麻地','Yau Ma Tei',-116,-1770,'ymt 油蔴地 Yaumati'],['旺角','Mong Kok',-170,-2470,'mk Mongkok 旺角 望角'],
    ['太子','Prince Edward',-214,-3180,'Prince Edward 太子道 太子区'],['大角咀','Tai Kok Tsui',-915,-2850,'tkt'],
    ['西九文化區','West Kowloon Cultural District',-1250,-600,'西九龍文化區 西九文化区 wkcd'],
    ['九龍角','Kowloon Point',-141,213,'九龙角'],['渡船角','Ferry Point',-377,-1280,'文華新邨一帶'],
    ['訊號山','Signal Hill',482,-26,'信号山 大包米 黑頭角 Blackhead Point'],
    ['西九龍','West Kowloon',-900,-1175,'西九龙'],['京士柏',"King’s Park",530,-1670]
  ].map(([name,en,x,z,alias])=>({key:'district:'+en,name,en,x,z,alias,kind:'district'}));
  const categories={
    crossHarbourTaxi:{name:'過海的士站',color:'#006d78',icon:'crossHarbourTaxi',notice:'本站專接過海訂單 · 按路線經東隧、紅隧或西隧，免回程費'},
    island:{name:'自然地標',color:'#39865c',icon:'tree',group:'sight'},
    taxi:{name:'的士站',color:'#aa7132',icon:'taxi'},sight:{name:'文化地標',color:'#8162ac',icon:'museum'},shop:{name:'購物',color:'#ba7045',icon:'bag'},
    transit:{name:'交通',color:'#477aa8',icon:'train'},park:{name:'公園',color:'#39865c',icon:'tree'},
    street:{name:'道路',color:'#77838b',icon:'road'},district:{name:'地區',color:'#557478',icon:'map'},
    hotel:{name:'酒店',color:'#9e6790',icon:'bed'},building:{name:'建築',color:'#77828c',icon:'building'},health:{name:'醫療',color:'#be6972',icon:'cross'}
  };
  const namedKinds={hotel:'cb-nina th-hotel ep-crowne ep-express ep-lanson ep-park ep-regal wc-grand sw-hotel salisbury hh-kerry hh-grand hh-met-hotel',shop:'kb-mega kb-mall wx-north wx-south jl-shops hv-amigo hv-cafe cb-fashion cb-beverley cb-hang cb-lee2 cb-lee3 cb-lee5 cb-lee6 cb-market ep-sogo ep-laforet ep-wtc ep-hysan ep-535 ep-times ep-theatre ep-zone ep-lee ep-plaza1 ep-plaza2 ep-apple ep-windsor ep-causeway ep-centre ep-pearl ep-president ep-sino wc-market wc-computer wc-lee wc-toys wc-hopewell wc-bars wc-food hill-galleria soho-staunton soho-elgin tps-po-hing sw-wing-on sw-market sw-millennium sw-infinitus tws-mall dh-plaza spk-mikiki spk-rhythm-mall spk-yue spk-market wts-mall-north wts-mall-south lf-mall ssp-golden ssp-arcade ssp-dragon ssp-apliu ssp-jade ssp-pawn ssp-cafe ssp-food kai-airside kt-festival kt-franki kc-plaza kc-market hmt-plaza hmt-oiman tkw-market tkw-grand hh-ship hh-metropolis harbour langham ladies sneakers electronics computer sino moko goldfish flower nightmarket oc1 oc2 oc3 metroharbour elements',
    transit:'cb-sin sci-minibus kb-mtr hv-tram cb-mtr ep-mtr ep-tram wc-mtr wc-exhibition wc-ferry wc-tram hill-barker sw-ferry sw-tram sw-station syp-station stt-hku stt-terminus stt-depot kdt-station kdt-tram dh-station wts-station wts-bus wts-chuk-bus lf-station tkw-ferry ferry jordan ymt prince olympic westk-station kowloon-station austin-station mkbridge',park:'kb-park kb-carbon wx-garden wx-play wx-coombe wx-park wx-lake wx-link wx-trail wx-sport wx-tennis hv-park jl-garden jl-play jl-trail cb-park cb-pool cb-tennis cb-sports cb-coast wc-southorn wc-sports wc-promenade wc-rock hill-garden hill-davis hill-lung-fu hill-high-west syp-park kdt-play kdt-pool tws-park tws-playground tws-trails dh-garden dh-hammer-park dh-fung-park dh-sports spk-playground spk-sports lf-park lf-morse1 lf-morse2 lf-morse4 lf-sports lf-pool lck-park lck-garden skm-park ssp-park kai-runway kai-garden kai-swt kt-park kt-hill kc-park kc-carpenter hmt-park hmt-sheung-park hmt-hill-park tkw-hoisham tkw-recreation tkw-artpark park artpark hh-waterfront hh-taiwan',street:'wx-gap wx-cameron wx-middle wx-bridge wx-caroline hv-gap hv-sing hv-king hv-yuk hv-yik hv-village hv-shan hv-blue hv-ventris hv-broad hv-green hv-broom hv-tsui jl-perkins jl-moorsom jl-drive jl-price jl-boyce jl-henderson jl-cooper jl-gold jl-butler th-wun th-sun th-brown th-shepherd th-king th-lily th-jones th-ormsby th-laiyin th-lineast th-wang th-yk cb-wing cb-ngan cb-tsing cb-mercury cb-jupiter cb-lau cb-watson cb-whitfield cb-gordon ep-road ep-kingston ep-cleveland ep-bazaar ep-sugar ep-lan ep-haven ep-cannon ep-tang sw-bonham sw-seafood sw-antiques sw-jervois syp-steps syp-escalator syp-herbs kt-broadcast kc-food kc-thai hh-baker hh-sungkit mody nathan gascoigne temple',health:'kb-clinic wx-east hv-hospital th-paul wc-hospital hill-kellett syp-rehab lf-hospital qeh',
    building:'wx-arena wx-tang wx-confucius wx-bowls wx-parkview wx-trefoil th-star th-coho th-park th-elm cb-belilios cb-queens cb-paul cb-fire cb-hall kb-telford kb-kai kb-tai kb-regent kb-wang kb-shing kb-enterprise kb-exchange kb-manhattan kb-one kb-billion kb-bank kb-yhc kb-harbour kb-sky kb-hub kb-ctf kb-kingston kb-emsd kb-aux kb-mail kb-post kb-stadium kb-hall kb-ki kb-baptist kb-chu kb-space kb-takschool kb-law kb-tsz kb-vtc kb-cic kb-kellett wx-yacht wx-pool wx-ive wx-hall wx-club wx-olympic wx-museum wx-cricket hv-hq hv-hilltop hv-municipal hv-post hv-stpaul hv-blood hv-kinder hv-mary hv-japan hv-french hv-hill hv-beverly hv-villa hv-cavendish hv-cliff hv-summit hv-rosa hv-evergreen jl-club jl-mansion jl-dukes jl-jardini jl-court jl-terrace jl-jardine jl-french jl-gardens jl-park th-light th-lee th-college th-welfare th-lai th-plaza th-tak th-club th-illumination th-fontana th-yi th-queen th-serenade th-trafalgar th-garden th-legend th-ronsdale th-terrace th-flora th-centre th-warren wc-plaza wc-sun wc-gov wc-immigration wc-revenue wc-academy wc-police wc-school wc-texaco wc-east sw-shun-tak sw-cosco sw-civic sw-hollywood sw-queens kdt-transfer stt-wharf syp-complex syp-old-hospital syp-chinese-block syp-dispensary syp-kings syp-st-stephens syp-bonham syp-kau-yan syp-caritas syp-rhenish syp-st-pauls syp-centre-market syp-syp-market syp-island-crest syp-upton syp-westpoint stt-market kdt-community kdt-market kdt-temple ncw-hung ncw-wan ncw-shek ncw-home ncw-civic ncw-gateway tws-ching tws-oi tws-lok tws-man tws-hong tws-on tws-pass-estate dh-galaxia dh-lung-poon dh-fung-tak spk-latitude spk-aia spk-rhythm spk-king spk-pat-tat spk-luk-hop wts-upper wts-lower wts-north wts-south wts-tinma wts-fung lf-estate lf-wang lf-fu lf-hong lf-tak lf-ka sci-terminal sci-dock sci-diving sci-treatment sci-cargo sci-control sci-transfer sci-east sci-west sci-chi sci-north lck-pmh lck-kch lck-centre lck-offices lck-academy lck-terminus skm-jccac skm-inno skm-oasis skm-sports skm-club skm-chak skm-heights skm-dynasty skm-namshan skm-paktin ssp-police ssp-court ssp-meiho ssp-clinic ssp-garden ssp-tinhau ssp-samtai ssp-kwantai ssp-market kai-revenue kai-trade kai-arena kai-stadium kai-cruise kt-cityu kt-hkbu kt-hospital kt-temple kt-church kt-clp kt-shang kt-education kt-harilela kt-ideal kt-media kc-school hmt-hkmu hmt-jubilee hmt-health hmt-twc hmt-twc-mk hmt-gov hmt-housing hmt-sports tkw-gov tkw-jubilant tkw-sky hh-gov hh-polyu hh-college hh-world hh-intl hh-universal longbeach silversea'};
  const priority='kai-station kai-sogo kai-children kai-skypark hmt-library hmt-station hmt-hkmu hmt-plaza hmt-oiman tkw-mtr tkw-thirteen tkw-temple tkw-hoisham tkw-ferry kc-mtr kt-mtr kt-mary kt-salle kc-clinic kc-munsang kb-mega kb-mall kb-mtr kb-carbon kb-stadium kb-regent wx-yacht wx-south wx-garden wx-play wx-coombe wx-park wx-lake wx-club wx-pool hv-race jl-shops hv-hospital hv-tram jl-club th-dragon th-haw th-lin th-lai cb-library cb-park cb-temple cb-mtr cb-shelter wc-hkcec wc-plaza wc-blue wc-square wc-mtr wc-ferry wc-hopewell ep-sogo ep-hysan ep-wtc ep-lee ep-times ep-mtr sw-market sw-man-mo sw-shun-tak sw-ferry sw-tram syp-complex syp-escalator syp-kings syp-station stt-hku stt-terminus stt-market kdt-temple kdt-pool we-gate we-fu we-tung ncw-civic ncw-gateway ncw-hung tws-mall tws-park dh-nunnery dh-plaza dh-garden spk-mikiki spk-playground spk-aia wts-temple wts-mall-north wts-chuk-bus lf-mall lf-hospital lf-sports lck-pmh lck-kch lck-garden lck-academy lck-terminus csw-museum csw-plaza csw-so-uk csw-hoi-lai skm-jccac skm-park skm-market skm-namshan skm-library skm-inno skm-oasis ssp-dragon ssp-golden ssp-arcade ssp-apliu kai-airside kai-stadium kai-runway kt-festival kt-cityu kt-hkbu kt-hospital kt-park kc-park kc-temple kc-market kc-plaza kc-school hmt-hkmu hmt-twc tkw-market tkw-cattle hhr-station hhr-mtr hh-coliseum hh-kwunyum hh-ship ferry harbour park salisbury science palace mplus westk-station olympic langham moko qeh tinhau theatre elements'.split(' ');
  const aliases={...window.HKKowloonSevenGuide?.aliases,...window.HKKowloonElevenGuide?.aliases,...window.HKHoManTinGuide?.aliases,...window.HKToKwaWanGuide?.aliases,...window.HKKowloonCityGuide?.aliases,...window.HKHungGuide?.aliases,...window.HKSSPSixGuide?.aliases,...window.HKYTMGuide?.aliases,...window.HKTaiGuide?.aliases,...window.HKMKGuide?.aliases,...window.HKYauGuide?.aliases,...window.HKJordanGuide?.aliases,...window.HKTsimGuide?.aliases,...window.HKKennedyTownGuide?.aliases,...window.HKFourShunGuide?.aliases,...window.HKYauTongGuide?.aliases,...window.HKLamTinGuide?.aliases,...window.HKSauMauPingGuide?.aliases,...window.HKKwunTongGuide?.aliases,...window.HKNgauTauKokGuide?.aliases,...window.HKJordanValleyGuide?.aliases,...window.HKKowloonBayGuide?.aliases,...window.HKWTSEightGuide?.aliases,...window.HKNgauChiWanGuide?.aliases,...window.HKTszWanShanGuide?.aliases,...window.HKDiamondHillGuide?.aliases,...window.HKSanPoKongGuide?.aliases,...window.HKWongTaiSinGuide?.aliases,...window.HKLokFuGuide?.aliases,...window.HKStonecuttersGuide?.aliases,...window.HKLaiChiKokGuide?.aliases,...window.HKCheungShaWanGuide?.aliases,...window.HKShekKipMeiGuide?.aliases,...window.HKYauYatGuide?.aliases,...window.HKTaiWoPingGuide?.aliases,...window.HKShamShuiPoGuide?.aliases,...window.HKKaiTakGuide?.aliases,...window.HKKowloonTongGuide?.aliases,'kc-park':'九龙寨城公园 九龍城寨 衙門', 'kc-temple':'侯王古庙 侯王庙', 'kc-market':'九龙城街市 衙前圍道市政大廈 熟食中心', 'kc-plaza':'九龙城广场 KCP', 'kc-school':'香港兆基创意书院 HKICC', 'kc-thai':'小泰國 小泰国 泰國店', 'kc-food':'小潮州 食城', 'hmt-hkmu':'香港都会大学 都大 香港公開大學 HKMU OUHK', 'hmt-jubilee':'香港都会大学 银禧 JCC', 'hmt-health':'香港都会大学 健康护理 IOH', 'hmt-twc':'东华学院 京士柏 TWC', 'hmt-twc-mk':'东华学院 旺角 TWC',palace:'西九故宮 香港故宮',ferry:'尖沙咀天星碼頭 天星小輪',science:'科學館',park:'九龍公園 kowloon park',
    'westk-station':'高鐵 西九龍高鐵站 高铁站 hsr', 'union-square':'ICC Union Square', 'mplus':'mplus m plus', 'austin-station':'Austin MTR'};
  const highlightedNames=new Map([
    ['香港文化中心','sight'],['香港太空館','sight'],['香港歷史博物館','sight'],['天主教玫瑰堂','sight'],
    ['1881 heritage','sight'],['海運大廈','shop'],['星光行','shop'],['重慶大廈a座','shop'],
    ['訊號山花園','park'],['尖沙咀海濱花園','park'],['奧海城海濱公園','park'],['紅磡站','transit']
  ]);
  const featured={250931:['鐘樓','clock tower 尖沙咀鐘樓','sight'],253039:['九龍清真寺','','sight'],
    159627:['K11 MUSEA','K11 人文購物藝術館','shop'],211487:['K11 Art Mall','K11 購物藝術館','shop']};
  function geometry(p,holes=[],closed=false){
    const path=new Path2D();
    function add(r){path.moveTo(...r[0]);for(let i=1;i<r.length;i++)path.lineTo(...r[i]);if(closed)path.closePath();}
    add(p);holes.forEach(add);return path;
  }
  function middle(p){
    let area=0,cx=0,cz=0;
    for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],n=a[0]*b[1]-b[0]*a[1];area+=n;cx+=(a[0]+b[0])*n;cz+=(a[1]+b[1])*n;}
    return Math.abs(area)>.01?[cx/(3*area),cz/(3*area),Math.abs(area/2)]:[...p[0],0];
  }
  function extent(p){
    let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
    for(const [x,z] of p){x0=Math.min(x0,x);z0=Math.min(z0,z);x1=Math.max(x1,x);z1=Math.max(z1,z);}return [x0,z0,x1,z1];
  }
  const visible=(a,v)=>a[2]>=v[0]&&a[0]<=v[2]&&a[3]>=v[1]&&a[1]<=v[3];
  function roadRank(cls){
    if(/motorway|trunk/.test(cls))return 3;
    if(/primary|secondary/.test(cls))return 2;
    return cls?.startsWith('tertiary')?1:0;
  }
  function kindFor(id){return window.HKFourShunGuide?.kinds?.[id]||window.HKKennedyTownGuide?.kinds?.[id]||window.HKWTSEightGuide?.kinds?.[id]||window.HKNgauChiWanGuide?.kinds?.[id]||window.HKTszWanShanGuide?.kinds?.[id]||window.HKDiamondHillGuide?.kinds?.[id]||window.HKSanPoKongGuide?.kinds?.[id]||window.HKWongTaiSinGuide?.kinds?.[id]||window.HKLokFuGuide?.kinds?.[id]||window.HKKowloonSevenGuide?.kinds?.[id]||window.HKKowloonElevenGuide?.kinds?.[id]||window.HKKaiTakGuide?.kinds?.[id]||window.HKHoManTinGuide?.kinds?.[id]||window.HKToKwaWanGuide?.kinds?.[id]||window.HKKowloonCityGuide?.kinds?.[id]||window.HKKowloonTongGuide?.kinds?.[id]||window.HKHungGuide?.kinds?.[id]||window.HKSSPSixGuide?.kinds?.[id]||window.HKLaiChiKokGuide?.kinds?.[id]||window.HKCheungShaWanGuide?.kinds?.[id]||window.HKTaiWoPingGuide?.kinds?.[id]||window.HKYauYatGuide?.kinds?.[id]||window.HKShekKipMeiGuide?.kinds?.[id]||window.HKShamShuiPoGuide?.kinds[id]||window.HKYTMGuide?.kinds[id]||window.HKTaiGuide?.kinds[id]||window.HKMKGuide?.kinds[id]||window.HKYauGuide?.kinds[id]||window.HKJordanGuide?.kinds[id]||window.HKTsimGuide?.kinds[id]||Object.keys(namedKinds).find(k=>namedKinds[k].split(' ').includes(id))||'sight';}
  function create(map,sim){
    const entries=sim.places.map(p=>({...p,key:p.id,kind:kindFor(p.id),destination:p,alias:aliases[p.id],priority:priority.includes(p.id)?100-priority.indexOf(p.id):50}));
    // A shop or estate marker may be inside a block. Keep its routing
    // destination on the accessible street, independent of the map pin.
    const pinsById=window.HKKennedyTownGuide?.pins;
    if(pinsById)for(const p of entries)if(pinsById[p.key])[p.x,p.z]=pinsById[p.key];
    const western=window.HKKennedyTownGuide?.region;
    const westernSearch=western?[western.name,western.en,western.alias].join(' '):'';
    for(const p of sim.taxiStands||[]){
      const region=p.name.startsWith('九龍灣・')?'九龙湾 Kowloon Bay KLB':western&&HKKennedyTown.onIsland(p.x,p.z)&&['西營盤','石塘咀','堅尼地城'].includes(HKKennedyTownGuide.districtAt(p.x,p.z)?.[0])?westernSearch:'';
      const nearby=({
        'rank-192':'尖沙咀 广东道 海防道 海港城 TST Canton',
        'rank-195':'尖東 尖东 帝苑酒店 Royal Garden TST East','rank-196':'尖東 尖东 科学馆广场 TST East',
        'rank-208':'尖沙咀 天文台道 TST','rank-206':'尖东 尖東 么地道 TST East',
        'rank-211':'尖沙咀 天星码头 TST','rank-200':'尖沙咀 广东道 TST','rank-202':'尖沙咀 加连威老道 TST',
        'rank-132':'德福广场 德福花园 德福花園 Telford Plaza','rank-141':'丽晶花园 Richland Gardens',
        'rank-114':'启乐街 九龙湾运动场','rank-115':'临兴街','rank-116':'临乐街','rank-135':'零碳天地 MegaBox',
        'rank-136':'宏光道 亿京中心','rank-137':'宏泰道 国际交易中心',
        'rank-45':'太古城中心二期 太古城道 Cityplaza Taikoo Shing Road',
        'rank-68':'加路連山 加路连山 Caroline Hill',
        'rank-82':'摩理臣山 鵝頸 鹅颈 愛群道 Morrison Hill Bowrington',
        'rank-85':'奇力島 奇力岛 Kellett Island',
        'rank-86':'跑马地 馬場 马场 快活谷 黄泥涌 養和醫院 养和医院 渣甸山 Happy Valley Jardines Lookout 禮頓山 礼顿山 灣仔峽 湾仔峡 黃泥涌峽 黄泥涌峡 金馬倫山 金马伦山 Leighton Hill Wan Chai Gap Wong Nai Chung Gap Mount Cameron',
        'rank-83':'真光中学 虎豹别墅 大坑道','rank-87':'浣纱街 铜锣湾道 大坑 掃桿埔 扫杆埔 So Kon Po',
        'rank-143':'西隧 奥海城 樱桃街','rank-151':'西隧 维港湾','rank-190':'西隧 西九龙站 高铁','rank-204':'紅隧 红隧 红磡站' })[p.id];
      entries.push({...p,key:p.id,kind:'taxi',destination:p,alias:[p.alias,region,nearby,p.crossHarbour?'过海的士站 過海站 过海站':'','出租车站 的士站 taxi rank'].join(' '),priority:34});
    }
    const sights=[...(window.HKKowloonSevenGuide?.sights||[]),...(window.HKKowloonElevenGuide?.sights||[]),...(window.HKStonecuttersGuide?.sights||[])];
    const shelter=window.HKKennedyTown?.skwShelter||[];
    if(shelter.length){
      const gate=entries.find(e=>e.key==='skw-prom');
      sights.push({key:'skw-shelter',name:'筲箕灣避風塘',en:'Shau Kei Wan Typhoon Shelter',
        alias:'筲箕湾避风塘 愛秩序灣 防波堤 爱秩序湾',kind:'sight',priority:56,x:6100,z:1297,
        destination:gate?.destination,street:gate?.name});
    }
    if(window.HKKennedyTownSites?.race)sights.push({key:'jl-summit',scenicOnly:true,priority:65,kind:'island',name:'渣甸山觀景台',en:"Jardine's Lookout · Summit",alias:'渣甸山观景台 港島徑第五段 衛奕信徑第二段 行山',x:2920,z:3283,notice:'山頂步道 · 車輛止步'});
    if(window.HKKennedyTownSites?.reservoir)sights.push(
      {key:'wx-summit',scenicOnly:true,priority:65,kind:'island',name:'金馬倫山山頂',en:'Mount Cameron · Summit',alias:'金马伦山山顶 山峰',x:527,z:3720,notice:'山頂山徑 · 車輛止步'},
      {key:'wx-ridge',scenicOnly:true,priority:55,kind:'park',name:'布力徑（山徑）',en:'Black’s Link · Footpath',alias:'布力径 步道 港島徑',x:954,z:3882,notice:'山徑 · 車輛止步'});
    if(window.HKWestRidges)for(const [key,name,en,alias,x,z] of [
      ['high-west','西高山觀景台','High West Lookout','西高山观景台',-3477,2640],
      ['pinewood','松林廢堡','Pinewood Battery','松林废堡',-3517,2010],
      ['peak-lions','獅子亭','Lions Pavilion','狮子亭 太平山顶',-1982,2773],
      ['davis-top','摩星嶺山頂','Mount Davis Summit','摩星岭山顶',-4652,2109],
      ['peak-kellett','奇力山山頂','Mount Kellett Summit','加列山山顶',-2205,3800]
    ])sights.push({key,name,en,alias,x,z,kind:'park',priority:65,scenicOnly:true,notice:'山上景物 · 不設車輛導航'});
    const islands=window.HKGreenIsland?.islands||[];
    for(const island of islands)sights.push(island.sight);
    // Keep the label on the hill or estate, route only to the named public kerb.
    const neighbourhoods=districts.map(p=>{
      const gate=window.HKFourShunGuide?.gates?.[p.name]??window.HKKennedyTownGuide?.gates?.[p.name]??window.HKKowloonElevenGuide?.gates?.[p.name]??window.HKWTSEightGuide?.gates?.[p.name]??window.HKNgauChiWanGuide?.gates?.[p.name]??window.HKTszWanShanGuide?.gates?.[p.name]??window.HKDiamondHillGuide?.gates?.[p.name]??window.HKSanPoKongGuide?.gates?.[p.name]??window.HKWongTaiSinGuide?.gates?.[p.name]??window.HKLokFuGuide?.gates?.[p.name];
      return gate?{...p,destination:entries.find(e=>e.key===gate)?.destination}:p;
    });
    const pins=[...entries,...sights],searchable=[...entries,...sights,...neighbourhoods],buildings=new Map(),names=new Map(),roadNames=new Map();
    if(western)searchable.push(western);
    const pinByName=new Map(entries.flatMap(p=>[p.name,p.en].filter(Boolean).map(n=>[n.normalize('NFKC').toLowerCase(),p])));
    const pinAreas=new Map(),groups=new Map();
    function collect(ring){
      const [x,z,area]=middle(ring.p);const n=ring.n==='九龍佑靈堂'?'九龍佑寧堂':ring.n==='官涌巿政大廈'?'官涌市政大廈':ring.n||'',en=ring.en||'',f=featured[ring.id];
      const sourceName=n.normalize('NFKC').toLowerCase(),tag=pinByName.get(sourceName)||pinByName.get(en.toLowerCase());
      // Both hillside parks span several survey polygons but have one drop-off each.
      if(tag&&(tag.key==='tws-park'||tag.key==='ncw-park'||Math.hypot(tag.destination.x-x,tag.destination.z-z)<300)){
        if(area>(pinAreas.get(tag)||0)){tag.x=x;tag.z=z;pinAreas.set(tag,area);}return;
      }
      if(!n&&!en)return;
      const key=sourceName||en.toLowerCase();
      if((names.get(key)?.area||0)>=area)return;
      const knownKind=highlightedNames.get(key);
      const kind=f?.[2]||knownKind||(/公園|花園|休憩|park|garden/i.test(n+' '+en)?'park':/商場|商店|廣場|shopping|mall/i.test(n+' '+en)?'shop':/教堂|鐘樓|博物館|church|museum|temple|theatre/i.test(n+' '+en)?'sight':'building');
      names.set(key,{key:'building:'+key,name:key==='重慶大廈a座'?'重慶大廈':f?.[0]||n||en,en,alias:[n,f?.[1]].filter(Boolean).join(' '),x,z,area,kind,priority:f?82:knownKind?44:0});
    }
    for(const b of map.buildings){
      if(b.foundation||!b.p?.length)continue;
      collect(b);
      // Batch by spatial cell to keep local pans and street-level zoom inexpensive.
      const id=b.id+'|'+b.p[0].join(',')+'|'+b.p.length;
      if(buildings.has(id))continue;buildings.set(id,true);
      const box=extent(b.p),key=Math.floor((box[0]+box[2])/384)+','+Math.floor((box[1]+box[3])/384);
      if(!groups.has(key))groups.set(key,{box:[Infinity,Infinity,-Infinity,-Infinity],path:new Path2D()});
      const g=groups.get(key);g.path.addPath(geometry(b.p,b.holes,true));
      for(let j=0;j<4;j++)g.box[j]=(j<2?Math.min:Math.max)(g.box[j],box[j]);
    }
    for(const p of map.parks)if(p.n||p.en)collect(p);
    for(const [name,id] of Object.entries({...window.HKKaiTakGuide?.arrivals,...window.HKKowloonSevenGuide?.arrivals,...window.HKKowloonElevenGuide?.arrivals,...window.HKWongTaiSinGuide?.arrivals,...window.HKLokFuGuide?.arrivals})){
      const p=names.get(name),stop=entries.find(e=>e.key===id);
      if(p&&stop){p.destination=stop.destination;p.kind=stop.kind;}
    }
    for(const p of names.values()){searchable.push(p);if(p.priority)pins.push(p);}
    const roadRows=map.roads.map(r=>{
      const name=r.n||r.en,rank=r.franchisedBusLane?1:roadRank(r.cls),p=r.p,box=extent(p);
      let length=0;const pieces=[];
      for(let i=1;i<p.length;i++){const dx=p[i][0]-p[i-1][0],dz=p[i][1]-p[i-1][1];const len=Math.hypot(dx,dz);length+=len;pieces.push(len);}
      let at=length/2,i=0;while(i<pieces.length-1&&at>pieces[i])at-=pieces[i++];
      const a=p[i],b=p[i+1]||a,t=at/(pieces[i]||1),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
      const row={box,path:geometry(p),r,rank,x,z,length,angle:Math.atan2(b[1]-a[1],b[0]-a[0])};
      if(name&&!(sim.rules.access(r)&1)){
        const street=r.en||r.n;
        if(!roadNames.has(street)){
          const alias=street==='Cross-Harbour Tunnel'?'紅隧 红隧 紅磡海底隧道 红磡海底隧道 CHT':
            street==='Eastern Harbour Crossing'?'東隧 东隧 东区海底隧道 EHC 2號幹線':
            street==='Western Harbour Crossing'?'西隧 西区海底隧道 WHC':
            street==='Island Eastern Corridor'?'東廊 东廊 东区走廊 4號幹線 4号干线 Route 4':
            street.includes('Wan Chai Bypass')?'中環灣仔繞道 中环及湾仔绕道 中环湾仔绕道 4號幹線 4号干线 Route 4':'';
          roadNames.set(street,{key:'street:'+street,kind:'street',street,name,en:r.en,alias,parts:[]});
        }
        roadNames.get(street).parts.push(row);
      }
      return row;
    }).sort((a,b)=>a.r.l-b.r.l||a.rank-b.rank);
    searchable.push(...roadNames.values());
    // At city scale the minimum pixel width dominates the surveyed width.
    // Batch those strokes by layer, road class and area. Keep the original
    // segments for search, the mini-map and all street-level views.
    let overview;
    function overviewRoads(){
      if(overview)return overview;
      const cells=new Map();
      for(const {r,box,rank} of roadRows){
        const x=Math.floor((box[0]+box[2])/3200),z=Math.floor((box[1]+box[3])/3200);
        const key=[r.l,rank,!!r.franchisedBusLane,x,z].join('/');
        let cell=cells.get(key);
        if(!cell){
          cell={box:box.slice(),rank,path:new Path2D(),r:{l:r.l,franchisedBusLane:r.franchisedBusLane,w:[6,9,12,15][rank]}};
          cells.set(key,cell);
        }
        const b=cell.box;
        b[0]=Math.min(b[0],box[0]);b[1]=Math.min(b[1],box[1]);
        b[2]=Math.max(b[2],box[2]);b[3]=Math.max(b[3],box[3]);
        const p=r.p;
        cell.path.moveTo(p[0][0],p[0][1]);
        for(let i=1;i<p.length;i++)cell.path.lineTo(p[i][0],p[i][1]);
      }
      return overview=[...cells.values()];
    }
    const areas=(rows)=>rows.map(p=>({box:extent(p.p),path:geometry(p.p,p.holes,true),kind:p.kind}));
    const breakwaters=areas(shelter);
    const crests=areas(shelter.map(arm=>({p:arm.crest})));
    const land=areas(map.land),parks=areas(map.parks),piers=areas(map.piers),plazas=areas((map.plazas||[]).filter(p=>p.p?.length));
    const rings=window.HKKennedyTownSites?.race;
    if(rings)parks.push(...areas([{p:rings[0],holes:[rings[1]],kind:'wood'},...HKKennedyTownSites.bayCourts.filter(f=>f.p[0][1]>2200)]));
    const hills=window.HKKennedyTownSites;
    if(hills?.reservoir)parks.push(...areas([{p:hills.reservoir,kind:'reservoir'},{p:hills.cricket,kind:'pitch'}]));
    land.push(...areas(islands.map(island=>({p:island.coast,kind:'wood'}))));
    const details=[...names.values()].filter(p=>!p.priority&&p.area>130);
    const paths=[...map.paths,...(window.HKMongKokPlaces?.walks||[])].map(p=>({box:extent(p.p),path:geometry(p.p)}));
    const pedestrian=[...(window.HKMongKokPlaces?.bridges||[]),...(window.HKMongKokPlaces?.subways||[])].map(p=>({box:extent(p.p),path:geometry(p.p),under:'ends' in p}));
    const washes={reservoir:'#9dcdd5',wood:'#b0d3b0',park:'#bedfbb',garden:'#c9e4bf',pitch:'#add4ac',playground:'#c2dbb3'};
    function paint(c,v){
      const {k,w,h,x,z,dpr}=v,ox=w/2-x*k,oy=h/2-z*k,box=[-ox/k,-oy/k,(w-ox)/k,(h-oy)/k];
      c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#e9ece9';c.fillRect(0,0,w,h);
      c.setTransform(k*dpr,0,0,k*dpr,ox*dpr,oy*dpr);
      const bounds=map.bounds;c.fillStyle='#aed9e7';c.fillRect(bounds[0],bounds[1],bounds[2]-bounds[0],bounds[3]-bounds[1]);
      c.lineJoin=c.lineCap='round';
      for(const p of land)if(visible(p.box,box)){c.strokeStyle='#a2ccd8';c.lineWidth=3/k;c.stroke(p.path);c.fillStyle=p.kind==='wood'?washes.wood:'#f3f2ed';c.fill(p.path,'evenodd');}
      for(const p of breakwaters)if(visible(p.box,box)){
        c.strokeStyle='#8fb5b5';c.lineWidth=1.5/k;c.stroke(p.path);
        c.fillStyle='#c5d2bd';c.fill(p.path);
      }
      if(k>.32)for(const p of crests)if(visible(p.box,box)){
        c.fillStyle='#f4f0de';c.fill(p.path);
      }
      for(const p of piers)if(visible(p.box,box)){c.fillStyle='#e2dfd4';c.fill(p.path,'evenodd');}
      for(const p of plazas)if(visible(p.box,box)){c.fillStyle='#ede6dc';c.fill(p.path,'evenodd');}
      for(const p of parks)if(visible(p.box,box)){c.fillStyle=washes[p.kind]||'#c9dfc0';c.fill(p.path,'evenodd');}
      if(k>.19){
        c.fillStyle=k>.56?'#e2dfd7':'#e8e5df';c.strokeStyle='#d7d3c9';c.lineWidth=.48/k;
        for(const g of groups.values())if(visible(g.box,box)){c.fill(g.path);if(k>1.08)c.stroke(g.path);}
      }
      if(k>.42){
        c.strokeStyle='#f5f2e8';c.lineWidth=Math.max(.8/k,1.55);
        for(const p of paths)if(visible(p.box,box))c.stroke(p.path);
      }
      const wide=(v.mobileMap||v.fullMap)&&k<=.20;
      const roads=(wide?overviewRoads():roadRows).filter(r=>visible(r.box,box)&&
        (!wide||k>=.09||r.rank||r.r.l<0)),ranks=[0,1,2,3];
      const edge=['#d8d6cd','#d7d2c7','#d6bc8f','#d6aa65'],ink=['#fffefd','#fffefa','#fff2ce','#ffd788'];
      function drawLevel(rows){
        for(const rank of ranks){
          const group=rows.filter(q=>q.rank===rank);
          for(const outline of [true,false]){
            const regular=outline?edge[rank]:ink[rank],bus=outline?'#c8b5af':'#efded8';
            let colour;
            for(const {path,r} of group){
              const next=r.franchisedBusLane?bus:regular;
              if(colour!==next){c.strokeStyle=next;colour=next;}
              const metres=Math.max(1.7,r.w*.82),floor=[1.55,2.5,3.15,3.9][rank];
              c.lineWidth=Math.max(metres,floor/k)+(outline?(r.l>0?2.1:1.25)/k:0);c.stroke(path);
            }
          }
        }
      }
      c.setLineDash([3/k,3/k]);c.strokeStyle='#b4aa9c';
      for(const q of roads)if(q.r.l<0){c.lineWidth=Math.max(1.2/k,q.r.w*.62);c.stroke(q.path);}
      c.setLineDash([]);
      // Road rank orders streets on one deck. The higher deck always covers
      // the lower one, even when a lower trunk road crosses an upper slip road.
      for(let i=0;i<roads.length;){
        const layer=roads[i].r.l;
        let end=i+1;while(end<roads.length&&roads[end].r.l===layer)end++;
        if(layer>=0)drawLevel(roads.slice(i,end));
        i=end;
      }
      if(k>.83){
        c.setLineDash([2.4/k,2.8/k]);c.lineWidth=1.25/k;
        for(const p of pedestrian)if(visible(p.box,box)){c.strokeStyle=p.under?'#9ba6a8':'#afaa98';c.stroke(p.path);}
        c.setLineDash([]);
      }
      c.setTransform(dpr,0,0,dpr,0,0);return wide?[]:roads;
    }
    return {entries:searchable,pins,details,districts:neighbourhoods,paint};
  }
  return {create,categories};
})();
