// Public kerbside arrivals. The two termini have separate ground-level taxi loops.
window.HKDiamondHillGuide=(()=>{
  const sites=[
    ['plaza','荷里活廣場','Plaza Hollywood',3210,-5030,'Lung Poon Street','荷里活广场 荷里活商场'],
    ['station','港鐵鑽石山站','Diamond Hill Station',3200,-4965,'Lung Poon Street','港铁钻石山站 MTR'],
    ['nunnery','志蓮淨苑','Chi Lin Nunnery',3664,-4933,'Chi Lin Drive','志莲净苑 上元嶺 上元岭 Sheung Yuen Leng 天王殿 大雄殿 萬佛塔 万佛塔'],
    ['garden','南蓮園池','Nan Lian Garden',3563,-4863,'Fung Tak Road','南莲园池 下元嶺 下元岭 Ha Yuen Leng 圓滿閣 圆满阁'],
    ['hammer-park','斧山公園','Hammer Hill Park',3696,-4820,'Fung Tak Road','斧山公园'],
    ['fung-park','鳳德公園','Fung Tak Park',2889,-5235,'Fung Tak Road','凤德公园 西遊記 西游记'],
    ['sports','斧山道運動場','Hammer Hill Road Sports Ground',3848,-4842,'Hammer Hill Road','斧山道运动场 田徑場'],
    ['funeral','東華三院鑽石山殯儀館','Diamond Hill Funeral Parlour',3747,-5480,'Po Kong Village Road','东华三院钻石山殡仪馆'],
    ['crematorium','鑽石山火葬場','Diamond Hill Crematorium',3825,-5396,'Po Kong Village Road','钻石山火葬场'],
    ['cemetery','鑽石山金塔墳場','Diamond Hill Urn Cemetery',3861,-5340,'Po Kong Village Road','钻石山金塔坟场 鑽石山墳場 钻石山坟场'],
    ['galaxia','星河明居','Galaxia',3241,-5076,'Lung Poon Street','星河明居'],
    ['fung-tak','鳳德邨','Fung Tak Estate',3159,-5203,'Fung Tak Road','凤德邨 凤德村'],
    ['lung-poon','龍蟠苑','Lung Poon Court',3189,-5189,'Fung Tak Road','龙蟠苑'],
    ['chuen','鳳鑽苑','Fung Chuen Court',2984,-5341,'Po Kong Village Road','凤钻苑'],
    ['lai','鳳禮苑','Fung Lai Court',3373,-5369,'Fung Lai Road','凤礼苑 鳳欣閣 鳳禧閣'],
    ['fung-mall','鳳德商場','Fung Tak Shopping Centre',3044,-5220,'Fung Tak Road','凤德商场 鳳德街市'],
    ['centre','鳳德社區中心','Fung Tak Community Centre',3245,-5165,'Fung Tak Road','凤德社区中心'],
    ['lung-mall','龍蟠苑商場','Lung Poon Court Commercial Centre',3207,-4995,'Lung Poon Street','龙蟠苑商场'],
    ['church','鑽石山浸信會','Diamond Hill Baptist Church',3387,-5017,'Fung Tak Road','钻石山浸信会'],
    ['water','鑽石山活水公園','Diamond Hill Water Feature Park',2972,-4798,'Choi Hung Road','钻石山活水公园 文化园景大道 文化園景大道 石寓 前皇家空軍飛機庫 大磡村 大磡新村'],
    ['kai-mall','啟鑽商場','Kai Chuen Shopping Centre',3016,-4789,'Choi Hung Road','启钻商场'],
    ['kai-chuen','啟鑽苑','Kai Chuen Court',3120,-4742,'Choi Hung Road','启钻苑 啟宏閣 啟雋閣 啟濤閣 啟池閣 啟湖閣'],
    ['kai-cheung','啟翔苑','Kai Cheung Court',3239,-4688,'Choi Hung Road','启翔苑 啟怡閣 啟悅閣'],
    ['pool','斧山道游泳池','Hammer Hill Road Swimming Pool',3721,-4578,'Hammer Hill Road','斧山道泳池'],
    ['school','佛教孔仙洲紀念中學','Buddhist Hung Sean Chau Memorial College',3979,-4708,'Ping Ting Road','佛教孔仙洲纪念中学'],
    ['chi-lin','志蓮中心','Chi Lin Centre',3673,-4928,'Chi Lin Drive','志莲中心 志蓮護理安老院 志莲护理安老院'],
    ['chi-school','佛教志蓮中學','Chi Lin Buddhist Secondary School',3692,-4870,'Chi Lin Drive','佛教志莲中学'],
    ['memorial','思親堂','Sze Chen Hall',3781,-5445,'Po Kong Village Road','思亲堂'],
    ['gym','蒲崗村道體育館','Po Kong Village Road Sports Centre',3294,-5498,'Fung Lai Road','蒲岗村道体育馆'],
    ['primary','聖文德天主教小學','St. Bonaventure Catholic Primary School',3340,-5457,'Fung Lai Road','圣文德天主教小学'],
    ['music','國際基督教優質音樂中學暨小學','International Christian Quality Music Secondary and Primary School',3701,-5526,'Po Kong Village Road','国际基督教优质音乐中学暨小学 以勒音樂廳 蒲崗村道學校村']
  ];
  const kinds={};
  for(const [kind,keys] of Object.entries({
    transit:'station',shop:'plaza fung-mall lung-mall kai-mall',
    park:'garden hammer-park fung-park sports water pool gym'
  }))for(const key of keys.split(' '))kinds['dh-'+key]=kind;
  for(const [key] of sites)kinds['dh-'+key]??='building';
  return {kinds,gates:{'鑽石山':'dh-station'},places:sites.map(([k,n,en,x,z,street])=>['dh-'+k,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([k,,,,,,text])=>['dh-'+k,text])),
    districts:[['鑽石山','Diamond Hill',3390,-5130,'钻石山']],
    districtAt(x,z){return x>=2800&&x<=4280&&z>=-5920&&z<=-4510&&HKSanPoKong.contains(HKDiamondHillSites.boundary,x,z)?['鑽石山','DIAMOND HILL']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[175,"鑽石山・港鐵站公共運輸交匯處","港鐵站公共運輸交匯處","Diamond Hill Station PTI",3308,-4947,"dh108037512",[2,36.7,1,2.97]],[176,"鑽石山・彩虹道公共運輸交匯處","彩虹道公共運輸交匯處","Diamond Hill (Choi Hung Road) PTI",3430,-4690,"dh1064560365",[5,5.5,1,2.97]],[180,"鑽石山・龍蟠街","龍蟠街","Lung Poon Street",3211,-5050,"dh152470473",[7,25.5,-1,8.22]]]);
