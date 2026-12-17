// Arrival points lie on the carriageway at a public approach to each site.
window.HKLokFuGuide=(()=>{
  const sites=[
    ['estate','樂富邨','Lok Fu Estate',1805.5,-4408.2,'Heng Lam Street','乐富邨 老虎岩 Lo Fu Ngam'],
    ['wang','橫頭磡邨','Wang Tau Hom Estate',1803,-4944,'Fu Mei Street','横头磡邨'],
    ['ka','嘉強苑','Ka Keung Court',1480,-4958,'Fu Mei Street','嘉强苑'],
    ['fu','富強苑','Fu Keung Court',1543,-4810,'Fu Wan Street','富强苑'],
    ['tak','德強苑','Tak Keung Court',1628,-4780,'Fu Keung Street','德强苑'],
    ['hong','康強苑','Hong Keung Court',2067,-4534,'Heng Lam Street','康强苑'],
    ['hospital','香港佛教醫院','Hong Kong Buddhist Hospital',1925,-4430,'Heng Lam Street','香港佛教医院 杏林街'],
    ['mall','樂富廣場','Lok Fu Place',1805,-4639,'Wang Tau Hom East Road','乐富广场 樂富中心 Lok Fu Plaza UNY 樂富廣場A區 樂富廣場B區'],
    ['station','港鐵樂富站','Lok Fu Station',1828,-4648,'Wang Tau Hom East Road','港铁乐富站 MTR'],
    ['park','樂富公園','Lok Fu Park',1540,-4479,'Fu On Street','乐富公园 老虎岩'],
    ['morse1','摩士一號公園','Morse Park No. 1',2418,-4546,'Tai Tung Street','摩士公园 摩士一号公园'],
    ['morse2','摩士二號公園','Morse Park No. 2',2307,-4590,'Tung Tau Tsuen Road','摩士公园 摩士二号公园'],
    ['sports','摩士三號公園・體育館','Morse Park No. 3 · Sports Centre',2012,-4689,'Fung Mo Street','摩士公园 摩士三号公园 摩士公园体育馆'],
    ['morse4','摩士四號公園','Morse Park No. 4',2047,-4509,'Heng Lam Street','摩士公园 摩士四号公园'],
    ['pool','摩士公園游泳池','Morse Park Swimming Pool',2065,-5093,'Fung Mo Street','摩士公园游泳池 鳳舞街'],
    ['library','樂富公共圖書館','Lok Fu Public Library',1655.8,-4651.2,'Junction Road','乐富公共图书馆 乐富广场 联合道'],
    ['ha','香港房屋委員會客務中心','Hong Kong Housing Authority Customer Service Centre',1656.8,-4724.1,'Wang Tau Hom South Road','香港房屋委员会客务中心 房委会 房委會 橫頭磡南道3號'],
    ['clinic','橫頭磡賽馬會診所','Wang Tau Hom Jockey Club Clinic',1584,-4810.7,'Fu Wan Street','横头磡赛马会诊所 橫頭磡賽馬會家庭醫學診所 富運街'],
    ['post','樂富郵政局','Lok Fu Post Office',1732.3,-4835.3,'Wang Tau Hom Central Road','乐富邮政局 橫頭磡中道'],
    ['bus','樂富巴士總站・東道入口','Lok Fu Bus Terminus · East Road',1878,-4774,'Wang Tau Hom East Road','乐富巴士总站 横头磡东道'],
    ['market','樂富街市','Lok Fu Market',1752,-4721.4,'Wang Tau Hom South Road','乐富街市 樂富市集 乐富市集 Lok Fu Bazaar'],
    ['food','滙富坊','Food+',1887.7,-4678.8,'Fu Mei Street East','汇富坊 匯富坊 富美街東'],
    ['ground','樂富遊樂場','Lok Fu Recreation Ground',1913.3,-4614.8,'Fu Mei Street East','乐富游乐场 足球場 杏林街 球场'],
    ['walsh','華德學校','Bishop Walsh Primary School',1799,-4302.1,'Junction Road','华德学校 聯合道'],
    ['yu','樂善堂余近卿中學','Lok Sin Tong Yu Kan Hing Secondary School',1613.7,-5026.4,'Fu Yue Street','乐善堂余近卿中学 富裕街'],
    ['kit','潔心林炳炎中學','Kit Sam Lam Bing Yim Secondary School',1569.1,-4948.6,'Fu Mei Street','洁心林炳炎中学 富美街'],
    ['basket','橫頭磡籃球場・北道入口','Wang Tau Hom Basketball Court',1755,-5101,'Wang Tau Hom North Road','横头磡篮球场 北道'],
    ['tak-house','宏德樓','Wang Tak House',1992.3,-4782.6,'Fung Mo Street','宏德楼 橫頭磡邨 鳳舞街'],
    ['yip','宏業樓','Wang Yip House',1936.6,-4937.2,'Fu Mei Street','宏业楼 橫頭磡邨 富美街'],
    ['rotary','中華基督教扶輪中學','CCC Rotary Secondary School',1885.5,-5085.7,'Wang Tau Hom East Road','中华基督教扶轮中学 橫頭磡東道'],
    ['college','五旬節聖潔會永光書院','PHC Wing Kwong College',2002.9,-5074.3,'Fung Mo Street','五旬节圣洁会永光书院 鳳舞街'],
    ['church','五旬節聖潔會永光堂','Wing Kwong Pentecostal Holiness Church',1993.5,-4462.7,'Heng Lam Street','五旬节圣洁会永光堂 杏林街'],
    ['patrick','聖博德學校','St. Patrick’s School',2003.7,-4711.6,'Fung Mo Street','圣博德学校 鳳舞街'],
    ['kam','金國大廈','Kam Kwok Building',1877.4,-4387.1,'Tsing On Street','金国大厦 靖安街'],
    ['kwong','宏光樓','Wang Kwong House',1688,-4836.3,'Wang Tau Hom Central Road','宏光楼 橫頭磡邨'],
    ['hin','宏顯樓','Wang Hin House',1810,-4833.3,'Wang Tau Hom Central Road','宏显楼 橫頭磡邨'],
    ['east','樂東樓','Lok Tung House',2030.2,-4651.2,'Fung Mo Street','乐东楼 樂富邨']
  ];
  const districts=[['樂富','Lok Fu',1780,-4525,'乐富 老虎岩 Lo Fu Ngam'],['橫頭磡','Wang Tau Hom',1770,-4910,'横头磡 橫頭冚']];
  const lokFu=['樂富','LOK FU'],wangTauHom=['橫頭磡','WANG TAU HOM'];
  function within(x,z,ring){
    let inside=false,a=ring.at(-1);
    for(const b of ring){
      if((a[1]>z)!==(b[1]>z)&&x<a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))inside=!inside;
      a=b;
    }
    return inside;
  }
  // Public approaches only. Keep map polygons and passenger orders on the same kerb.
  const kind={mall:'shop',market:'shop',food:'shop',hospital:'health',clinic:'health',station:'transit',bus:'transit',ground:'park',basket:'park',park:'park',
    morse1:'park',morse2:'park',morse4:'park',sports:'park',pool:'park',church:'sight'};
  return {gates:{'樂富':'lf-mall','橫頭磡':'lf-wang'},
    arrivals:{'樂富中心':'lf-mall','摩士公園體育館':'lf-sports','香港佛教醫院a座':'lf-hospital',
      '香港佛教醫院b座':'lf-hospital','香港佛教醫院c座':'lf-hospital','香港佛教醫院d座':'lf-hospital'},
    kinds:Object.fromEntries(sites.map(([key])=>['lf-'+key,kind[key]||'building'])),
    places:sites.map(([key,n,en,x,z,road])=>['lf-'+key,n,en,114.17+x/103055,22.296-z/110741,road]),
    aliases:Object.fromEntries(sites.map(s=>['lf-'+s[0],s[6]])),districts,
    models:[['樂富公園','Lok Fu Park',1575,-4445,42,100],['摩士公園','Morse Park',2180,-4650,18,150]],
    districtAt(x,z){
      if(x<1395||x>2750||z< -5270||z> -4240)return null;
      for(const area of window.HKLokFuSites?.neighborhoods||[]){
        if(within(x,z,area.ring))return area.wang?wangTauHom:lokFu;
      }
      // The park and the courts west of Junction Road occupy existing Kowloon Tong cells.
      if(x<1650&&(z< -5090||z> -4800&&z< -4650&&x<1620||z> -4650&&x<1450))return null;
      if(x>2540&&z> -4800)return ['新蒲崗','SAN PO KONG'];
      if(x>2200&&z< -4980)return ['黃大仙','WONG TAI SIN'];
      if(x>2345&&z> -4460)return ['東頭','TUNG TAU'];
      return z< -4725&&x<2020?wangTauHom:lokFu;
    }};
})();
if(window.HKTaxiRankRows)HKTaxiRankRows.push([186,'樂富・橫頭磡南道','橫頭磡南道','Wang Tau Hom South Road',1776,-4718,'lf724540465',[1,6.3,1,2.97]]);
