// Navigation endpoints use public carriageways. The summit is reached on foot.
window.HKKowloonTongGuide={
  districts:[['九龍塘','Kowloon Tong',770,-4510,'九龙塘 Kowloon Tong']],
  places:[
    ['kt-festival','又一城','Festival Walk',442,-4528,'Tat Chee Avenue'],
    ['kt-cityu','香港城市大學','City University of Hong Kong',397,-4557,'Tat Chee Avenue'],
    ['kt-media','邵逸夫創意媒體中心','Run Run Shaw Creative Media Centre',-107,-4862,'Tat Hong Avenue'],
    ['kt-hkbu','香港浸會大學（善衡校園）','Hong Kong Baptist University · Ho Sin Hang Campus',955,-4995,'Waterloo Road'],
    ['kt-hospital','香港浸信會醫院','Hong Kong Baptist Hospital',1014,-4825,'Kam Shing Road'],
    ['kt-broadcast','廣播道・香港電台廣播大廈','Broadcast Drive · RTHK Broadcasting House',1090,-5050,'Broadcast Drive'],
    ['kt-hill','筆架山（山腳）','Beacon Hill · Foothills',551.5,-5211.6,'Beacon Hill Road'],
    ['kt-park','歌和老街公園','Cornwall Street Park',386,-4752,'Tat Chee Avenue'],
    ['kt-education','九龍塘教育服務中心','Kowloon Tong Education Services Centre',762,-4523,'Suffolk Road'],
    ['kt-temple','中國香港聖殿','Hong Kong China Temple',744,-4891,'Cornwall Street'],
    ['kt-franki','建新中心','Franki Centre',1119,-4774,'Junction Road'],
    ['kt-shang','省善真堂','Shang Sin Chun Tong',726,-4200,'Rutland Quadrant'],
    ['kt-harilela','夏利萊大宅','Harilela Mansion',952,-4045,'Durham Road'],
    ['kt-ideal','理想酒店舊址','Former Ideal Hotel · Kent Road',682,-4652,'Kent Road'],
    ['kt-church','聖德肋撒堂','St. Teresa’s Church',832,-3298,'Prince Edward Road West'],
    ['kt-clp','中電鐘樓文化館（中電總辦事處舊址）','CLP Pulse · Former CLP Head Office',758,-2792,'Argyle Street'],
    ["kt-mtr","九龍塘站（多福道）","Kowloon Tong Station",646.0,-4508.0,"Kowloon Tong Station taxi access"],
    ["kt-mary","瑪利諾修院學校","Maryknoll Convent School",949.4,-3433.2,"Boundary Street"],
    ["kt-salle","喇沙書院","La Salle College",1235.3,-3664.6,"La Salle Road"],
    ["kt-salleps","喇沙小學","La Salle Primary School",1228.7,-3481.5,"La Salle Road"],
    ["kt-ais","美國國際學校","American International School",896.5,-3943.6,"Waterloo Road"],
    ["kt-aishk","香港澳洲國際學校","Australian International School Hong Kong",797.5,-4344.0,"Norfolk Road"],
    ["kt-ycis","耀中國際學校（中學部）","Yew Chung International School",792.2,-4425.5,"Tim Fuk Road"],
    ["kt-family","嘉諾撒聖家學校（九龍塘）","Holy Family Canossian School",861.9,-4503.2,"Tim Fuk Road"],
    ["kt-light","九龍真光中學","Kowloon True Light Middle School",599.9,-4594.7,"True Light Lane"],
    ["kt-school","九龍塘學校","Kowloon Tong School",725.9,-3625.4,"Cumberland Road"],
    ["kt-club","九龍塘會","Kowloon Tong Club",783.0,-3598.4,"Essex Crescent"],
    ["kt-shaw","浸會大學逸夫校園","HKBU Shaw Campus",1210.5,-4703.0,"Renfrew Road"],
    ["kt-cva","浸會大學傳理視藝樓","HKBU Communication and Visual Arts Building",1260.9,-4212.3,"Baptist University Road"],
    ["kt-one","畢架山一號","One Beacon Hill",643.2,-5224.2,"Ede Road"],
    ["kt-meridian","逸瓏","One Mayfair",1215.0,-4910.2,"Broadcast Drive"],
    ["kt-galaxy","星輝豪庭","Peninsula Heights",1313.0,-5226.6,"Broadcast Drive"],
    ["kt-lions","龍苑","The Grandeur",1701.2,-3748.9,"Grampian Road"]
  ].map(([key,name,en,x,z,road])=>[key,name,en,114.17+x/103055,22.296-z/110741,road]),
  kinds:{"kt-mtr":"transit","kt-mary":"sight","kt-salle":"building","kt-salleps":"building","kt-ais":"building","kt-aishk":"building","kt-ycis":"building","kt-family":"building","kt-light":"building","kt-school":"building","kt-club":"building","kt-shaw":"building","kt-cva":"building","kt-one":"building","kt-meridian":"building","kt-galaxy":"building","kt-lions":"building"},
  aliases:{"kt-mtr":"九龙塘站 港鐵 多福道 東鐵綫 觀塘綫 KOT","kt-mary":"玛利诺修院学校 界限街 紅磚校舍 MCS","kt-salle":"喇沙书院 喇沙利道 LSC","kt-salleps":"喇沙小学 喇沙利道","kt-ais":"美国国际学校 窝打老道 AIS","kt-aishk":"香港澳洲国际学校 罗福道 AISHK","kt-ycis":"耀中国际学校 中学部 添福道 YCIS","kt-family":"嘉诺撒圣家学校 添福道","kt-light":"九龙真光中学 真光里","kt-school":"九龙塘学校 金巴倫道 金巴伦道","kt-club":"九龙塘会 雅息士道","kt-shaw":"浸会大学逸夫校园 浸大 聯福道 香港浸會大學","kt-cva":"李兆基傳理視藝樓 浸会大学道 传理视艺楼 CVA","kt-one":"毕架山一号 筆架山道 笔架山","kt-meridian":"逸珑 广播道","kt-galaxy":"星辉豪庭 廣播道","kt-lions":"龙苑 嘉林边道 嘉林邊道",
    'kt-festival':'又一城 九龙塘商场 又一村 達之路 又一城公共運輸交匯處','kt-cityu':'城大 香港城市大学 CityU','kt-hkbu':'浸大 香港浸会大学 HKBU','kt-hospital':'浸会医院 浸信会医院','kt-hill':'笔架山 畢架山 毕架山','kt-park':'歌和老街公园','kt-broadcast':'广播道 香港电台','kt-temple':'中国香港圣殿','kt-education':'九龙塘教育服务中心','kt-shang':'省善真堂','kt-harilela':'夏利莱大宅','kt-ideal':'理想酒店旧址 四季薈 My Palace','kt-church':'圣德肋撒堂','kt-clp':'中华电力有限公司行政办事处 中華電力有限公司行政辦事處 中电钟楼文化馆'},
  districtAt(x,z){
    if(x< -525||x>1650||z< -6270||z> -3440||x>=1300&&z>= -4290)return null;
    if(z< -5210)return ['筆架山','BEACON HILL'];
    return ['九龍塘','KOWLOON TONG'];
  }
};
if(window.HKTaxiRankRows)HKTaxiRankRows.push(...[[95,"金城道","金城道","Kam Shing Road",1037.6,-4827.4,"kt152359917",[2,37.5,1,2.97]],[106,"九龍塘站・多福道","九龍塘站・多福道","To Fuk Road",650.9,-4484,"kt1495848938",[1,0.7,1,2.97]],[166,"石硤尾・白雲街","白雲街","Pak Wan Street",-425,-4525.4,"ktn30075672.1",[13,0.7,-1,4.7]],[168,"石硤尾・大坑西街","大坑西街","Tai Hang Sai Street",8.9,-4085.6,963535972,[8,22.3,-1,4.82]]]);
