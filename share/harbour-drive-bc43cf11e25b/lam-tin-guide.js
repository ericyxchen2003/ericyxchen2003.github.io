// Passenger destinations use street entrances, including the lower station level.
window.HKLamTinGuide=(()=>{
  const sites=[
    ['station','藍田站','Lam Tin Station',6525,-1250,'Lam Tin Public Transport Interchange','蓝田站 藍田公共運輸交匯處 MTR'],
    ['plaza','滙景廣場','Sceneway Plaza',6560,-1090,'Sceneway Road','汇景广场 匯景廣場'],
    ['garden','滙景花園','Sceneway Garden',6605,-1054,'Sceneway Road','汇景花园 匯景花園'],
    ['kai','啟田邨','Kai Tin Estate',6673,-1467,'Tak Tin Street','启田邨 啓田邨'],
    ['kai-mall','啟田商場','Kai Tin Shopping Centre',6699,-1302,'Kai Tin Road','啓田商場 启田商场 藍田郵政局'],
    ['on','安田邨','On Tin Estate',6740,-1302,'Kai Tin Road','安田村'],
    ['hong','康田苑','Hong Tin Court',6669,-1265,'Kai Tin Road','康田'],
    ['lam','藍田邨','Lam Tin Estate',6843,-1675,'Hing Tin Street','蓝田邨 藍蔚樓'],
    ['tak','德田邨','Tak Tin Estate',7131,-1413,'Pik Wan Road','德田村'],
    ['tak-mall','德田廣場','Tak Tin Plaza',7014,-1570,'Hing Tin Street','德田广场 德田商場'],
    ['ping','平田邨','Ping Tin Estate',6890,-1160,'On Tin Street','平田村'],
    ['ping-mall','平田商場','Ping Tin Shopping Centre',6916,-1134,'On Tin Street','平田商场 平田購物中心'],
    ['hing','興田邨','Hing Tin Estate',7091,-1875,'Lin Tak Road','兴田邨 興田商場 康華苑'],
    ['kwong','廣田邨','Kwong Tin Estate',7178,-837,'Pik Wan Road','广田邨'],
    ['kwong-mall','廣田商場','Kwong Tin Shopping Centre',7192,-729,'Pik Wan Road','广田商场 廣田巴士總站'],
    ['sport','藍田南體育館','Lam Tin South Sports Centre',7094,-856,'Pik Wan Road','蓝田南体育馆'],
    ['complex','藍田綜合大樓','Lam Tin Complex',6952,-1554,'Tak Tin Street','蓝田综合大楼 慶田街 藍田游泳池 藍田公共圖書館 Lam Tin Public Library Lam Tin Swimming Pool'],
    ['hall','藍田社區綜合大樓','Lam Tin Community Complex',7164,-1377,'Pik Wan Road','蓝田社区综合大楼'],
    ['clinic','藍田分科診所','Lam Tin Polyclinic',6532,-1633,'Kai Tin Road','蓝田分科诊所'],
    ['fire','藍田消防局','Lam Tin Fire Station',6686,-1739,'Kai Tin Road','蓝田消防局'],
    ['park','藍田公園','Lam Tin Park',7052,-1607,'Pik Wan Road','蓝田公园 晨運徑'],
    ['ping-park','平田街公園','Ping Tin Street Park',6840,-1420,'Ping Tin Street','平田街公园']
  ];
  return {places:sites.map(([id,n,en,x,z,street])=>['ltm-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['ltm-'+id,alias])),
    districts:[['藍田','Lam Tin',6720,-1360,'蓝田 藍田邨 LamTin']],
    districtAt(x,z){return x>6180&&x<7870&&z>-2060&&z<-450&&HKLamTin.outlines.some(p=>HKSanPoKong.contains(p,x,z))?['藍田','LAM TIN']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [117,'藍田・藍田站','藍田公共運輸交匯處','Lam Tin Public Transport Interchange',6530,-1258,'ltm88008319',[1,15,1,0]],
  [123,'藍田・安田街','平田商場外','On Tin Street',6916,-1134,'ltm865355686',[16,5,1,3.2]],
  [125,'藍田・碧雲道','廣田商場外','Pik Wan Road',7192,-729,'ltm255250579',[62,8,1,4.85]],
  [131,'藍田・德田街','藍蔚樓外','Tak Tin Street',6825,-1542,'ltm121701428',[1,59,1,6.55]]
);
