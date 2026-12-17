// Coordinates are public-road arrival points, not the centroids of buildings
// or plazas. Preserve the original keys for saved trips and map bookmarks.
window.HKKaiTakGuide=(()=>{
 const stops=[
  ["kai-revenue", "稅務中心", "Inland Revenue Centre", 2965.8, -4052.5, "Concorde Road", "税务中心 税局", "building"],
  ["kai-trade", "工業貿易大樓", "Trade and Industry Tower", 2880.0, -3999.0, "Concorde Road", "工业贸易大楼 工贸大楼", "building"],
  ["kai-hall", "啟德社區會堂", "Kai Tak Community Hall", 2858.7, -3971.0, "Concorde Road", "启德社区会堂", "building"],
  ["kai-airside", "AIRSIDE", "AIRSIDE", 2958.8, -3914.5, "Muk Yuen Street", "启德商场 啟德站C 南豐", "shop"],
  ["kai-sky", "天璽・天商場", "Cullinan Sky Mall", 3028.0, -4058.2, "Concorde Road", "天玺天 天璽天", "shop"],
  ["kai-sogo", "雙子匯一期・崇光啟德店", "The Twins I · SOGO Kai Tak", 3140.0, -4106.9, "Concorde Road", "双子汇 崇光百货 SOGO", "shop"],
  ["kai-sndo", "雙子匯二期・三道", "The Twins II · SNDO", 3334.8, -3916.7, "Muk Chui Street", "双子汇二期 三道商场", "shop"],
  ["kai-station", "啟德站・車站廣場", "Kai Tak Station Square", 3169.3, -3776.3, "Muk On Street", "启德站 港铁启德站 车站广场 MTR A出口", "transit"],
  ["kai-avenue", "啟德大道公園", "Kai Tak Avenue Park", 3239.1, -3709.0, "Muk On Street", "启德大道公园", "park"],
  ["kai-haven", "煥然壹居", "De Novo", 3204.6, -3742.7, "Muk On Street", "焕然壹居", "building"],
  ["kai-ching", "啟晴邨", "Kai Ching Estate", 3484.8, -4046.1, "Muk Hung Street", "启晴邨 启晴村", "building"],
  ["kai-sunny", "晴朗商場", "Ching Long Shopping Centre", 3394.0, -3906.1, "Muk Chui Street", "晴朗商场", "shop"],
  ["kai-taklong", "德朗邨", "Tak Long Estate", 3579.6, -3700.0, "Shing Kai Road", "德朗村 德朗邨商場", "building"],
  ["kai-school", "浸信會孔憲紹天虹小學", "Baptist Rainbow Primary School", 3403.3, -3617.0, "Muk Long Street", "浸信会孔宪绍天虹小学", "building"],
  ["kai-one", "啟德一號", "One Kai Tak", 3232.2, -3657.8, "Muk Ning Street", "启德1号 啟德1號 启德一号", "building"],
  ["kai-oasis", "OASIS KAI TAK", "Oasis Kai Tak", 3170.8, -3596.2, "Muk Ning Street", "沐寧街10號 沐宁街", "building"],
  ["kai-vibe", "天寰", "Victoria Skye", 3347.9, -3603.9, "Muk On Street", "天海汇 星寰匯", "building"],
  ["kai-kcity", "嘉匯", "K. City", 3301.9, -3648.7, "Muk On Street", "嘉汇 K City", "building"],
  ["kai-henley", "THE HENLEY", "The Henley", 2959.2, -3374.8, "Muk Tai Street", "沐泰街7號 亨利", "building"],
  ["kai-summit", "嘉峯匯", "K.Summit", 2989.6, -3406.3, "Muk Tai Street", "嘉峯汇 嘉峰汇", "building"],
  ["kai-upper", "尚・珒溋", "Upper RiverBank", 3024.5, -3442.5, "Muk Tai Street", "尚珒溋 尚珒盈", "building"],
  ["kai-monaco", "MONACO", "Monaco", 2970.4, -3279.2, "Muk Tai Street", "沐泰街12號 啟德海濱住宅", "building"],
  ["kai-olympic", "世運道簡約公屋", "Olympic Avenue Light Public Housing", 2551.7, -3798.7, "Olympic Avenue", "世运道简约公屋", "building"],
  ["kai-garden", "宋王臺花園", "Sung Wong Toi Garden", 2021.5, -3185.9, "Sung Wong Toi Road", "宋王台花园 石刻", "park"],
  ["kai-swt", "宋皇臺公園（規劃用地）", "Sung Wong Toi Park (planned site)", 2192.4, -3104.1, "Sung Wong Toi Road", "宋皇台公园 规划用地", "park"],
  ["kai-youth", "啟德青年運動場", "Kai Tak Youth Sports Ground", 2634.9, -3049.7, "Shing Kai Road", "启德青年运动场 田径场", "sight"],
  ["kai-stadium", "啟德體育園・啟德主場館", "Kai Tak Sports Park · Kai Tak Stadium", 2610.1, -3008.9, "Shing Kai Road", "启德体育园 启德主场馆 啟德體育場 东方之珠", "sight"],
  ["kai-arena", "啟德體藝館", "Kai Tak Arena", 2916.7, -3343.9, "Muk Tai Street", "启德体艺馆 啟德室內體育館", "sight"],
  ["kai-mall", "啟德零售館", "Kai Tak Mall", 2743.5, -3104.7, "Shing Kai Road", "启德零售馆 K11 啟德體育園商場", "shop"],
  ["kai-hotel", "香港啟德帝盛酒店", "Dorsett Kai Tak Hong Kong", 2661.1, -3048.4, "Shing Kai Road", "启德帝盛酒店", "hotel"],
  ["kai-clp", "中電總部", "CLP Headquarters", 2579.1, -2974.9, "Shing Kai Road", "中电总部", "building"],
  ["kai-animal", "動物管理及動物福利綜合大樓", "Animal Management and Animal Welfare Building", 3694.5, -2680.5, "Shing Yau Street", "渔护署 动物管理及动物福利综合大楼", "building"],
  ["kai-hospital", "啟德醫院・專科門診大樓", "Kai Tak Hospital · Specialist Outpatient Block", 3781.0, -2474.0, "Shing Cheong Road", "启德医院 专科门诊 新急症醫院", "building"],
  ["kai-oncology", "啟德醫院・腫瘤科大樓", "Kai Tak Hospital · Oncology Block", 3854.6, -2391.1, "Shing Cheong Road", "启德医院 肿瘤科", "building"],
  ["kai-children", "香港兒童醫院・臨床服務大樓", "Hong Kong Children’s Hospital · Tower B", 4087.0, -2186.0, "Shing Cheong Road", "香港儿童医院 儿童医院B座 HKCH", "building"],
  ["kai-research", "香港兒童醫院・教學及科研大樓", "Hong Kong Children’s Hospital · Tower A", 3978.1, -2292.1, "Shing Cheong Road", "香港儿童医院教学科研楼 A座", "building"],
  ["kai-twin", "維港・雙鑽", "Twin Victoria", 3408.0, -2211.0, "Shing Fung Lane", "维港双钻 維港雙鑽", "building"],
  ["kai-bay", "啟德海灣", "KT Marina", 3515.1, -2131.1, "Shing Fung Road", "启德海湾", "building"],
  ["kai-double", "DOUBLE COAST", "Double Coast", 3690.1, -1960.1, "Shing Fung Road", "雙岸住宅", "building"],
  ["kai-victoria", "維港１號", "One Victoria", 3863.7, -1844.3, "Shing Yu Lane", "维港1号 維港一號", "building"],
  ["kai-sea", "天璽・海", "Cullinan Harbour", 3872.4, -1768.6, "Shing Fung Road", "天玺海 天璽海", "building"],
  ["kai-miami", "MIAMI QUAY", "Miami Quay", 3923.2, -1736.3, "Shing Fung Road", "Miami Quay I", "building"],
  ["kai-forest", "柏蔚森", "The Pavilia Forest", 4092.5, -1617.5, "Shing King Street", "承景街 柏蔚森住宅", "building"],
  ["kai-skypark", "啟德空中花園", "Kai Tak Sky Garden", 4034.2, -1495.4, "Shing King Street", "启德空中花园 旧跑道 13 31", "park"],
  ["kai-cruise", "啟德郵輪碼頭", "Kai Tak Cruise Terminal", 4484.3, -1117.4, "Cruise Terminal access", "启德邮轮码头 游轮码头", "transit"],
  ["kai-runway", "啟德跑道公園", "Kai Tak Runway Park", 4546.5, -1080.5, "Cruise Terminal access", "启德跑道公园 旧机场", "park"],
  ["kai-plane", "跑道公園・航空展區", "Runway Park · Aviation Display", 4677.2, -1008.4, "Cruise Terminal access", "飞机 飞机展示区 航空展区", "sight"]
 ];
 return {
 districts:[['啟德','Kai Tak',2950,-3820,'启德 旧机场 跑道 Kai Tak'],['啟德跑道區','Kai Tak Runway',3815,-1830,'启德跑道区']],
 places:stops.map(([key,n,en,x,z,road])=>[key,n,en,114.17+x/103055,22.296-z/110741,road]),
 aliases:Object.fromEntries(stops.map(r=>[r[0],r[6]])),
 // Survey labels still appear in search. A venue centre can be hundreds
 // of metres from a taxi road, so these labels share the kerbside stop.
 arrivals:{
   '啟德主場館':'kai-stadium','啟德體育園':'kai-stadium',
   '啟德零售館1':'kai-mall','啟德零售館2':'kai-mall','啟德零售館3':'kai-mall',
   '雙子匯一期':'kai-sogo','雙子匯二期':'kai-sndo','啟德車站廣場':'kai-station',
   '教學及科研大樓(a座)':'kai-research'
 },
 kinds:Object.fromEntries(stops.map(r=>[r[0],r[7]])),
 districtAt(x,z){
   if(z<-4500||z> -735||x<1920||x>5050)return null;
   if(Math.abs(x-2220)<88&&Math.abs(z+3208)<64)return ['啟德','KAI TAK'];
   if(x>2410&&x<2810&&z< -3520&&z> -3680-(x-2410)*.98)return ['啟德','KAI TAK'];
   const northern=Math.max(-4460,-3520-(x-2200)*.86);
   if(z<northern||x<Math.max(2170,2470-(z+3250)*.18)&&!(Math.abs(x-1994)<58&&Math.abs(z+3206)<46))return null;
   if(x>3715&&z<-3270||x>4100&&z<-2510||x<3000&&z>-2740)return null;
   return ['啟德','KAI TAK'];
 }
};
})();
