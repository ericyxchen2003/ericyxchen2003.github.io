// Use the public road or taxi bay nearest each entrance.
window.HKYauTongGuide=(()=>{
  const sites=[
    ['station','油塘站','Yau Tong Station',6905,-178,'Cha Kwo Ling Road','油塘地铁站 港鐵油塘站 MTR'],
    ['domain','大本型','Domain',7105,-83,'Domain Access','油塘巴士總站 油塘公共運輸交匯處 商场'],
    ['plaza','鯉魚門廣場','Lei Yue Mun Plaza',7181,-96,'Lei Yue Mun Road','鲤鱼门广场 油塘街市'],
    ['estate','油塘邨','Yau Tong Estate',6949,-249,'Yau Tong Lane','油塘村 油塘里'],
    ['mei','油美苑','Yau Mei Court',7133,-211,'Lei Yue Mun Road','油美苑'],
    ['lei','油麗邨','Yau Lai Estate',6723,-474,'Yau Tong Road','油丽邨 油麗村'],
    ['lai-mall','油麗商場','Yau Lai Shopping Centre',6959,-284,'Yau Tong Lane','油丽商场'],
    ['play','油塘道遊樂場','Yau Tong Road Playground',6592,-444,'Yau Tong Road','油塘道游乐场'],
    ['res','油塘配水庫遊樂場','Yau Tong Service Reservoir Playground',7378,-409,'Pik Wan Road','油塘配水库游乐场'],
    ['chun','高俊苑','Ko Chun Court',7421,-202,'Ko Chiu Road','高俊苑'],
    ['yee','高怡邨','Ko Yee Estate',7419,-72,'Ko Chiu Road','高怡村'],
    ['cheung','高翔苑','Ko Cheung Court',7196,-47,'Lei Yue Mun Road','高翔苑'],
    ['hei','高曦苑','Ko Hei Court',7162,-312,'Ko Chiu Road','高曦苑'],
    ['centre','油塘中心','Yau Tong Centre',7085,110,'Ka Wing Street','油塘中心 嘉發商場'],
    ['hall','油塘社區會堂','Yau Tong Community Hall',7142,0,'Domain Access','油塘社区会堂'],
    ['fire','油塘消防局','Yau Tong Fire Station',6941,-74,'Ko Fai Road','油塘消防局'],
    ['factory','油塘工業城','Yau Tong Industrial City',6661,72,'Ko Fai Road','油塘工业城 油塘工業區'],
    ['sze','四山街','Sze Shan Street',6857,118,'Sze Shan Street','四山街工廈'],
    ['lym','鯉魚門邨','Lei Yue Mun Estate',7136,155,'Yan Wing Street','鲤鱼门邨 欣榮街'],
    ['municipal','鯉魚門市政大廈','Lei Yue Mun Municipal Services Building',7116,378,'Lei Yue Mun Path','鲤鱼门市政大厦 鯉魚門體育館'],
    ['pier','三家村碼頭','Sam Ka Tsuen Ferry Pier',6863,407,'Yan Yue Wai','三家村码头 三家村渡輪碼頭'],
    ['bay','蔚藍東岸','Montego Bay',6874,418,'Yan Yue Wai','蔚蓝东岸'],
    ['walk','油塘公共海濱長廊','Yau Tong Public Waterfront Promenade',6845,521,'Shung Shun Street','油塘海滨长廊 油塘海旁']
  ];
  return {places:sites.map(([id,n,en,x,z,street])=>['ytg-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['ytg-'+id,alias])),
    districts:[['油塘','Yau Tong',7070,-36,'油塘 YauTong']],
    districtAt(x,z){return x>6350&&x<7850&&z>-680&&z<1180&&HKYauTong.outlines.some(p=>HKSanPoKong.contains(p,x,z))?['油塘','YAU TONG']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [110,'油塘・大本型','大本型外','Domain',7090,-69,'ytg184522127',[10,12,1,0]],
  [120,'油塘・鯉魚門徑','鯉魚門徑','Lei Yue Mun Path',7024,406,'ytg111855492',[4,19,1,0]]
);
