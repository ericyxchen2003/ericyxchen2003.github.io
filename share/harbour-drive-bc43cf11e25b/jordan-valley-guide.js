// Stops follow accessible streets, including the public loop off New Clear Water Bay Road.
window.HKJordanValleyGuide=(()=>{
  const sites=[
    ['pool','佐敦谷游泳池','Jordan Valley Swimming Pool',4918,-3049,'Choi Ha Road','佐敦谷泳池 佐頓谷'],
    ['play','佐敦谷遊樂場','Jordan Valley Playground',4900,-3145,'Choi Ha Road','佐敦谷游乐场 佐敦谷網球場'],
    ['park','佐敦谷公園','Jordan Valley Park',5348,-3771,'Jordan Valley Park Access','佐敦谷公园 佐敦谷堆填區 遙控模型車場 新清水灣道71號'],
    ['plaza','淘大商場','Amoy Plaza',4862,-3069,'Jordan Valley North Road','淘大商场 淘大戲院'],
    ['amoy','淘大花園','Amoy Gardens',4844,-3244,'Choi Ha Road','淘大花园'],
    ['wai','偉景樓','Wai King Building',4789,-3020,'Jordan Valley North Road','伟景楼'],
    ['ha','彩霞邨','Choi Ha Estate',4908,-3388,'Choi Hei Road','彩霞村 彩月樓 彩星樓 彩日樓'],
    ['fook','彩福邨','Choi Fook Estate',4885,-3584,'Choi Wing Road','彩福村 彩和樓'],
    ['wing','彩榮路體育館','Choi Wing Road Sports Centre',4861,-3706,'Choi Wing Road','彩荣路体育馆 彩福商場'],
    ['green','彩榮路公園','Choi Wing Road Park',4971,-3452,'Choi Wing Road','彩荣路公园'],
    ['chun','振華道體育館','Chun Wah Road Sports Centre',5204,-2895,'Chun Wah Road','振华道体育馆 沈雲山'],
    ['mary','瑪利諾中學','Maryknoll Secondary School',4841,-3251,'Choi Ha Road','玛利诺中学'],
    ['school','匯基書院（東九龍）','United Christian College (Kowloon East)',5376,-3796,'New Clear Water Bay Road','汇基书院 东九龙']
  ];
  const boundary=[[4680,-3045],[4730,-3315],[4610,-3780],[5000,-3838],[5150,-3898],[5435,-3825],[5570,-3400],[5380,-3000],[4930,-2930]];
  return {places:sites.map(([id,n,en,x,z,street])=>['jv-'+id,n,en,114.17+x/103055,22.296-z/110741,street]),
    aliases:Object.fromEntries(sites.map(([id,,,,,,alias])=>['jv-'+id,alias])),
    districts:[['佐敦谷','Jordan Valley',4990,-3210,'佐頓谷 佐顿谷 JordanValley']],
    districtAt(x,z){return x>4600&&x<5570&&z>-3900&&z<-2930&&HKSanPoKong.contains(boundary,x,z)?['佐敦谷','JORDAN VALLEY']:null;}};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push(
  [112,'佐敦谷・佐敦谷北道','淘大商場','Jordan Valley North Road',4864,-3055,'jv110443408',[5,15,1,0]],
  [108,'佐敦谷・彩禧路','彩月樓外','Choi Hei Road',4927,-3347,'jv904703932',[2,7,-1,4.57]],
  [139,'佐敦谷・彩榮路','彩和樓外','Choi Wing Road',4856,-3725,'jv693937347',[5,5,-1,4.82]],
  [111,'佐敦谷・福淘街','淘大花園','Fuk To Street',4688,-3054,'kb1216075363',[5,4,1,4.82]]
);
