// Each arrival is on a public carriageway at the edge of its pedestrian site.
window.HKKowloonCityGuide={
  districts:[['九龍城','Kowloon City',1985,-3700,'九龙城 kowloon city old town']],
  places:[
    ['kc-plaza','九龍城廣場','Kowloon City Plaza',1863,-3841,'Carpenter Road'],
    ['kc-market','九龍城街市及熟食中心','Kowloon City Market and Cooked Food Centre',1934,-3713,'Hau Wong Road'],
    ['kc-park','九龍寨城公園（北門）','Kowloon Walled City Park · North Gate',2060,-4053,'Tung Tau Tsuen Road'],
    ['kc-carpenter','賈炳達道公園','Carpenter Road Park',2100,-3828,'Carpenter Road'],
    ['kc-temple','侯王古廟','Hau Wong Temple',1776,-4074,'Junction Road'],
    ['kc-school','香港兆基創意書院','HKICC Lee Shau Kee School of Creativity',1764,-4222,'Inverness Road'],
    ['kc-food','衙前圍道食街','Nga Tsin Wai Road Restaurants',1951,-3646,'Nga Tsin Wai Road'],
    ['kc-thai','城南道泰國商店','South Wall Road Thai Shops',2158,-3600,'South Wall Road'],
    ["kc-mtr","宋皇臺站（南角道）","Sung Wong Toi Station",2042.7,-3606.2,"Nam Kok Road"],
    ["kc-clinic","李基紀念醫局","Lee Kee Memorial Clinic",1938.0,-3808.5,"Hau Wong Road"],
    ["kc-library","九龍城公共圖書館","Kowloon City Public Library",1990.3,-3740.8,"Nga Tsin Long Road"],
    ["kc-post","九龍城郵政局","Kowloon City Post Office",2104.6,-3713.5,"Lung Kong Road"],
    ["kc-munsang","民生書院","Munsang College",1670.9,-3964.1,"Dumbarton Road"],
    ["kc-lok","樂善堂小學舊址","Former Lok Sin Tong Primary School",2108.0,-3800.5,"Lung Kong Road"],
    ["kc-south","九龍寨城南門遺蹟（公園入口）","South Gate Remnants · Park Approach",2224.8,-4006.8,"Tung Tsing Road"],
    ["kc-mei","美東邨美仁樓","Mei Yan House · Mei Tung Estate",1788.2,-4132.1,"Junction Road"],
    ["kc-tung","東頭街市","Tung Tau Market",2369.7,-4157.0,"Tung Lung Road"],
    ["kc-sapo","曉薈","High Place",2344.9,-3788.7,"Sa Po Road"],
    ["kc-ngo","御門．前","Billionnaire Avant",1990.8,-3755.5,"Nga Tsin Long Road"],
    ["kc-lion","獅子石道食肆","Lion Rock Road Eateries",1870.8,-3617.0,"Lion Rock Road"],
    ["kc-fuk","福佬村道街舖","Fuk Lo Tsun Road Shops",1818.3,-3709.9,"Fuk Lo Tsun Road"],
    ["kc-tak","打鼓嶺道食肆","Tak Ku Ling Road Eateries",2217.8,-3701.9,"Tak Ku Ling Road"]
  ].map(([key,name,en,x,z,road])=>[key,name,en,114.17+x/103055,22.296-z/110741,road]),
  kinds:{"kc-mtr":"transit","kc-clinic":"building","kc-library":"building","kc-post":"building","kc-munsang":"building","kc-lok":"sight","kc-south":"park","kc-mei":"building","kc-tung":"shop","kc-sapo":"building","kc-ngo":"building","kc-lion":"shop","kc-fuk":"shop","kc-tak":"shop"},
  aliases:{"kc-mtr":"宋皇台站 宋王台站 港铁 B3 出口 南角道 SUW","kc-clinic":"李基纪念医局 九龍城李基紀念家庭醫學診所 诊所","kc-library":"九龙城公共图书馆 衙前塱道 九龍城市政大廈","kc-post":"九龙城邮政局 龙岗道 龍崗道","kc-munsang":"民生书院 東寶庭道","kc-lok":"前樂善堂小學 乐善堂小学 龙岗道","kc-south":"九龙寨城南门遗迹 九龍城寨 衙府 東正道","kc-mei":"美东邨 美仁楼 联合道","kc-tung":"东头街市 東頭邨 东头邨 熟食","kc-sapo":"晓荟 沙浦道","kc-ngo":"御门前 衙前塱道","kc-lion":"狮子石道 甜品店","kc-fuk":"福佬村道 潮州菜","kc-tak":"打鼓岭道 泰國菜 泰菜",
    },
  districtAt(x,z){
    if(z< -4290||z> -3460||x<1570||x>2450)return null;
    return ['九龍城','KOWLOON CITY'];
  }
};
if(window.HKTaxiRankRows)HKTaxiRankRows.push([104,'沙浦道','沙浦道','Sa Po Road',2348.4,-3798.5,'tkw37416158',[4,13.6,1,4.43]]);
