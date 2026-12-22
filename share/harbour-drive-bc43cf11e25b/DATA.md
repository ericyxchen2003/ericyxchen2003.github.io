# 尖沙咀街區資料

原尖沙咀取樣範圍約東西 2.15 公里、南北 1.60 公里，包括水域。中央是尖沙咀，由海運碼頭、天星碼頭、廣東道、彌敦道延伸至梳士巴利道及尖東海旁，北界在柯士甸道以北。遊戲可離線讀取隨附的 `map.js`。以下數量均按這個遊戲範圍計算。

| 圖層 | 遊戲收錄 | 來源及處理 |
| --- | ---: | --- |
| 道路 | 696 段（695 段來源道路，其中一段按實際路寬分開），78 個街名，車行道中心線合共 36.5 公里 | 保留 OSM 道路中心線、接駁點、可用的單向標記、層級及車道數。分隔車行道分開計算。服務巷、私人通道、地下道路及停車場通道等已精簡。無寬度標記時，以車道數和道路分類估算。 |
| 建築形體 | 1,642 個來源多邊形 | 來自地政總署 1,641 筆建築圖徵，涵蓋塔樓、裙樓、開敞式及臨時構築物。裁切後其中一個圖徵分為兩片。1,573 個形體採用來源所列頂部與底部標高之差；69 個缺乏高度資料的開敞式或臨時構築物採用估算高度。 |
| 地形 | 109 × 81 個基礎樣點，全區 2 米網格，公園徑局部 1.25 米 | 從香港地政總署 5 米 DTM 取樣，遊戲網格間距 20 米，每個樣點取鄰近九個原始格網的中位數，以減少孤立尖峰。海岸形狀另取自 OSM 海岸線。 |
| 海岸與綠地 | 2 個陸地多邊形，7 片碼頭，109 片公園、花園、草地、球場等 | OSM 單一道路圖徵及多部件面圖徵經裁切。九龍公園內的球場等可與公園外圍面重疊。 |
| 戶外步行空間 | 317 段步道，18 片廣場及鋪裝面 | 保留公園和海濱附近的地面步行線及有名行人街，步道中心線長約 16.0 公里。已標記的室內、地下、架空、私人通道和有蓋路段已略去。未記錄寬度時按類型估算。 |
| 街道點位 | 149 個交通訊號點、221 個過路點、178 個樹木點 | 這些是所下載 OSM 資料中具相應標記的點，同一行人過路位置可包含多個點。遊戲表現可按視距及效能簡化。 |

## 黃大仙區八處街區及舊地名（2026-12-15）

地名與範圍參考[白鶴山](https://zh.wikipedia.org/wiki/白鶴山)、[馬仔坑](https://zh.wikipedia.org/wiki/馬仔坑)、[竹園](https://zh.wikipedia.org/wiki/竹園_%28黃大仙區%29)、[衙前圍村](https://zh.wikipedia.org/wiki/衙前圍村)、[東頭邨](https://zh.wikipedia.org/wiki/東頭邨)、[大磡村](https://zh.wikipedia.org/wiki/大磡村)、[元嶺](https://zh.wikipedia.org/wiki/元嶺)、[斧山](https://zh.wikipedia.org/wiki/斧山)。疊合原有地政總署高程、建築輪廓及 © OpenStreetMap 貢獻者資料。沿用現有路網、的士站及地標編號，增加 26 個街旁目的地。地圖上的社區邊界按街區概括，舊地名可搜尋。山頂與園內步道不開放行車，停靠位置為遊戲近似。

- 白鶴山沿[聯合道九龍墳場](https://hkcccu.org.hk/zh-hant/about/contact/)及美東邨表現山坡。東頭邨重點為長廊住宅、停車場、東隆道候車處與學校。衙前圍村依[市建局 K1 項目](https://www.ura.org.hk/tc/project/redevelopment/nga-tsin-wai-village-project)表現門樓、慶有餘石匾、天后廟和中軸。角樓與部分圍牆僅作矮基示意，遊戲採保育展示構想，施工圍板及考古細節從略。
- 馬仔坑參考[康文署場館](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=16&ftid=0)及[區議會設計圖](https://www.districtcouncils.gov.hk/wts/doc/2024_2027/tc/committee_meetings_doc/DFWC/26653/DFWC_M3_015.pdf#page=5)製作格柵、簷篷與球場旁看台。竹園道沿四段商場輪廓分開處理南北兩側及中央窄牆，竹園聯合村標註舊址，參考[房協安置屋邨](https://www.hkhs.com/sc/our-business/dedicated-rehousing-estates)。
- 大磡村舊址沿[鑽石山活水公園](https://www.lcsd.gov.hk/clpss/tc/webApp/NewsDetails.do?id=20701)保留石寓與機庫，增設取材自電影歷史的創作展板。元嶺依現有南蓮園池、志蓮道與啟翔苑地貌，保留上下元嶺別名。斧山依豐盛街、蒲崗村道和瓊東街表現富山、宏景及瓊山一帶的高低平台，[富山公共圖書館](https://www.hkpl.gov.hk/tc/locations/wong-tai-sin/library/fu-shan.html)使用富仁樓地庫路側入口意象。立面、入口、山坡細節及照明為遊戲化簡模。

## 建築與地形的精度

普通建築的平面輪廓、裙樓與塔樓形體依據政府建築圖層。高度資料以香港主水平基準（mPD）記錄。立面、窗格、街舖、屋頂設備及車輛由遊戲建模。不同年份的建築及地形資料可能出現局部高差。

原始 DTM 依據 2014 至 2015 年航拍資料製作，2017 年發布，2019 年修訂。原始格網垂直精度為 ±5 米（90% 置信水平）。西九龍部分範圍當時正在施工，個別樣點記錄了低於海面的地形。遊戲展示較大地面起伏，街壆及短距離路面坡度經過簡化。[地政總署 DTM 規格](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html)

## 來源及使用條款

- 道路、海岸、公園、碼頭及街道點位 © OpenStreetMap contributors。遊戲資料中衍生自 OSM 的 `roads`、`land`、`parks`、`piers`、`paths`、`plazas` 和 `nodes` 由 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 授權。可由 [map.js](map.js) 取得上述資料。[OpenStreetMap 版權說明](https://www.openstreetmap.org/copyright)
- 建築圖徵及其高度來自香港特別行政區政府地政總署「建築物」數據集，經空間數據共享平台（CSDI）取用及加工。香港特別行政區政府及地政總署擁有原數據的知識產權，數據按現狀提供。本遊戲由開發者自行製作。[CSDI 建築物圖層](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0) · [CSDI 使用條款](https://portal.csdi.gov.hk/csdi-webpage/doc/TNC)
- 高程來源為香港特別行政區政府地政總署「數碼地形模型」。香港 1980 方格網 EPSG:2326 的原始樣點經坐標轉換，供遊戲取樣。[地政總署原始 ASC 資料](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm/resource/620c4f4f-eac4-472f-9074-dffa2ad596fd)
- 尖沙咀海濱地標的分布、建築輪廓參考香港旅遊發展局的海濱步行介紹。[香港旅遊發展局尖沙咀海濱導覽](https://www.discoverhongkong.com/eng/attractions/top-things-to-see-and-do-around-tsim-sha-tsui-promenade.html)

## 正射影像地面紋理

地面底圖取自香港特別行政區政府地政總署的「真正射影像」（TDOP 2025），經空間數據共享平台（CSDI）分幅索引取得。T11-SW-B 及 T11-NW-D 兩幅均攝於 2025 年 1 月 11 日，原始地面像素間距為 0.25 米。兩幅原圖依香港 1980 方格網 EPSG:2326 拼接，重投影至遊戲局部坐標後以 4,096 × 3,048 像素輸出，約每像素 0.525 米。照片日期與道路、樓宇資料日期可能不同。的士可駛入路旁及人行道。地面通行範圍依據陸地、碼頭及建築輪廓，高架車道另按橋面範圍判定。

原始影像 © 香港特別行政區政府地政總署。政府和地政總署擁有原資料知識產權。CSDI 條款第 3 段准許下載、複製及分發，並規定列明政府及 CSDI 為來源。本遊戲影像已裁切、重投影及壓縮。[TDOP 資料說明](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-true-digital-orthophoto) · [CSDI 官方分幅索引](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1701762716904_4826/MapServer/0) · [CSDI 使用條款](https://portal.csdi.gov.hk/csdi-webpage/doc/TNC)

## 地標造型參考

地標模型以官方建築輪廓、標高、平面圖及公開建築介紹近似重建，立面及細部為遊戲建模。

- 香港文化中心的劇場、音樂廳和展覽館布局，參考康文署的[場地平面圖](https://www.lcsd.gov.hk/en/hkcc/common/b5/hiring/files/HKCC%20Site%20Map%20%28Jun%202024%29.pdf)和[建築圖片資料](https://www.hkculturalcentre.gov.hk/en/hkcc/aboutus/asketchofthecentre.html)。
- 太空館半球形的天象廳、前九廣鐵路鐘樓與前水警總部的建築特色，參考[香港太空館](https://hk.space.museum/en/web/spm/about-us.html)、[古物古蹟辦事處鐘樓資料](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_43/index.html)及[前水警總部資料](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_51/index.html)。
- 藝術館及半島酒店的外形分別參考[發展局藝術館介紹](https://www.devb.gov.hk/en/home/my_blog/index_id_373.html)和[文物保育專員辦事處導覽手冊](https://www.heritage.gov.hk/filemanager/heritage/common/events/HF2016/HF2016_Booklet_Digital_FINAL.pdf)。

加拿分道西段近碧仙桃路至彌敦道的單向行車線，按 2025 年真正射影像、地政總署建築輪廓及[路政署加拿分道工程平面圖 CRS-G01](https://www.hyd.gov.hk/en/our_projects/railway_projects/mtr_carnarvon/gazettal/scheme/doc/gn2757/CRS-G01_web.pdf)作局部校正。D1、D2 出入口沿實測輪廓簡化建模。

九龍公園徑、連接廣東道的匝道和海防道下穿段，按地政總署 [iB1000 地形圖高程點](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/382)區分地面和高架標高。兩個行車方向各自插值，橋台接坡、橋底厚度及未提供實測高程的構築物底部經遊戲近似處理。局部地形網格間距為 1.25 米。

## 街道及樓宇重建

先按道路網絡和實測高程點擬合縱坡，再建立地面路床及上層橋面。48 段高架各自連接到相應橋台。橋面、梁底、護欄和支墩採用遊戲近似尺寸。梳士巴利道東段的兩段接坡按地面道路面處理。地面標線依地形三角面鋪設，行人及候車設施的位置按車路和行人路範圍檢查。[地政總署高程點](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/382) · [地政總署道路面](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/405)

麼地道近彌敦道的路幅及走線依據道路面校正，尖東站 N5 出入口依原有建築輪廓建模。樓宇按底部、頂部及裙樓的相接高度組裝，缺失的承托部分依輪廓補建。車行通道穿過裙樓時，保留通道上方的樓層；橋梁跨越較低建築時，保留橋下的形體。[地政總署鐵路出入口](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/377)

## 坐標

平面坐標原點為東經 114.170000°、北緯 22.296000°。單位為米，x 向東，z 向南。街區平面採用局部近似投影，米制換算係數為每經度 103,055 米、每緯度 110,741 米；坐標保留至 0.1 米。圖層快照在 2026-11-22 下載。

## 遊戲中的交通及地標
47 組交通燈涵蓋 126 個行車方向的進口燈號。交通燈位置根據 OpenStreetMap 記錄，鄰近燈號按路口分組，採用遊戲內的相位及時長。車流、讓行及停止線已簡化。巴士站結合九巴公開站點與 OSM 快照，部分站點合併為一組街景設施。路面航拍中可見拍攝當日的車輛及陰影。
尖沙咀天星碼頭的雙指布局和配色參考香港電影服務統籌科的[碼頭實景](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=162)。半島酒店前庭、柱廊和立面參考[酒店公司公開資料](https://www.hkexnews.hk/listedco/listconews/sehk/2016/0401/ltn201604011654.pdf)。

交通燈的綠、黃、紅及紅黃相位和停車提示參考香港運輸署[道路使用者守則](https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_8_the_language_of_the_road/traffic_lights_for_drivers_and_riders/index.html)。

## 尖沙咀街景與建築參考

道路和樓宇輪廓沿用本區測繪資料，獨立地標按各自輪廓、高程及入口方向建模。色彩、遮陽、窗格、欄杆、植栽與裝飾由遊戲繪製；部分細部尺寸、色彩及廣場標高按公開照片估算。下列資料可對照遊戲內外觀。

| 地點 | 遊戲中可辨認的細節 | 原始資料 |
| --- | --- | --- |
| 香港科學館 | 粉紅色分格外牆、藍灰色橫樑、面向廣場的鏡面門廊、鋼架玻璃雨棚和室外樓梯 | [電影服務統籌科實景](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=694) · [科學館位置圖](https://hk.science.museum/documents/map/HKScM_Location-Map.pdf) |
| 海港城 | 廣東道港威商場櫥窗、海洋中心橫向窗帶、海運大廈碼頭長廊、面海退台、平台草坪和梯級看台 | [海港城分區及建築](https://www.tourism.gov.hk/symphony/english/participating/participating_kl_03.html) · [海運觀點](https://www.harbourcity.com.hk/en/explore-hc/services-facilities/ocean-terminal-deck/) · [海港城購物指南及店舖位置](https://www.harbourcity.com.hk/media/s_HC_ShoppingGuide_FEB2026_02022026_OP-compressed.pdf) |
| 重慶大廈 | 彌敦道入口的中英文門牌、商場入口、五座樓體、密集窗格、分色立面及窗式冷氣機 | [香港旅遊發展局實景與地址](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-chungking-mansions.html) |
| 河內道 K11 Art Mall、海旁 K11 MUSEA | 分別重建兩個商場。河內道一側有入口雨棚、金屬框及玻璃櫥窗。海旁商場有綠化牆、金色字樣與連續露台，上層另建 K11 ARTUS | [K11 Art Mall 到訪資料](https://hk.k11.com/visit/) · [設計團隊 KPF 的維港文化匯項目](https://www.kpf.com/project/victoria-dockside) |
| 國際廣場、北京道一號 | 前者的中庭扶梯及分段塔樓，後者的水平遮陽、斜冠與屋頂面板 | [許李嚴建築師事務所 · iSQUARE](https://www.rocco.hk/?p=isquare&view=projects) · [北京道一號](https://www.rocco.hk/?p=one-peking-road&view=projects) |
| 九龍公園海防道入口、中國花園、鳥湖 | 入口牌、分級池塘、水榭、折橋、疊石與紅鸛。池岸沿用 OSM 輪廓，兩級水面及小品高度按場景估算 | [康文署公園實景](https://www.lcsd.gov.hk/en/parks/kp/index.html) · [中國花園](https://www.lcsd.gov.hk/en/parks/kp/outdoor/chinese_garden.html) · [鳥湖](https://www.lcsd.gov.hk/en/parks/kp/animals/bird_lake.html) |
| 歷奇樂園、九龍公園體育館 | 小山丘上舊防禦工事的弧形石圍、梯級和欄杆；體育館西翼場館量體、入口柱列、窗帶及屋面 | [康文署歷奇樂園](https://www.lcsd.gov.hk/en/parks/kp/outdoor/dp.html) · [體育館資料與實景](https://www.lcsd.gov.hk/en/parks/kp/indoor/sports_centre.html) |
| 香港文物探知館、聖安德烈堂 | 前威菲路軍營 S61、S62 的兩層扁拱柱廊、百葉窗、坡瓦頂。彌敦道東側教堂的紅磚、白色窗框、尖拱、鐘樓和石門 | [古物古蹟辦事處文物探知館圖冊](https://www.amo.gov.hk/filemanager/amo/common/download-area/pamphlet/hdc.pdf) · [古物諮詢委員會教堂實景及位置圖](https://www.aab.gov.hk/filemanager/aab/common/139meeting/AAB139-22-A.pdf) |
| 港鐵出入口 | 尖沙咀站 A1、A2、C1、C2、D1、D2、E 及尖東站 N2、N5、P1、P2。A1 是獨立的玻璃外殼與升降機模型。其他入口按各自地面輪廓設置雨棚、扶手及雙語編號牌 | [地政總署鐵路出入口點](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/377) · [港鐵 A1 水晶屋](https://www.mtr.com.hk/archive/corporate/en/press_release/PR-16-039-E.pdf) |
| 巴士站 | 九巴站位、雙語站名及路線編號採用運輸署 2026-11-23 公開快照，以站點代碼關聯。每個牌面最多展示五條路線。其餘站點按 OSM 的營辦商和路線標籤顯示城巴、九巴或聯營站牌，缺少營辦商資料的站點使用通用站牌。候車亭按行人路可用空間簡化放置 | [運輸署及九巴站點和路線資料](https://data.gov.hk/en-data/dataset/hk-td-tis_21-etakmb) · [九巴車站設施資料](https://www.kmb.hk/csr_2024/KMB_SR2024.pdf) · [城巴車身色彩](https://www.citybus.com.hk/_common/pdf/Citybus_NWFB_Fuller2023.pdf) |

## 行人過路標記

地面過路點按 OpenStreetMap 的道路節點、相交行人徑、訊號及標記資料定位。兩排路釘與黃色橫紋用於設行人燈或有明確黃紋記錄的過路處。部分交通燈路口的警示性過路處只有路釘。無燈警示性過路處保留素面。條紋間距及白色雙語箭嘴的比例參照運輸署圖則。[地面行人過路設施實景照片](https://www.td.gov.hk/tc/transport_in_hong_kong/pedestrians/pedestrian_crossing_facilities/at_grade_pedestrian_crossings/index.html) · [《運輸策劃及設計手冊》第三冊，5.4.2.68–69、5.7.3–4](https://www.td.gov.hk/filemanager/en/content_5055/V3_08_2026.pdf)

中間道有「望右」及「望左」分側記錄。科學館道及加連威老道近安全島有方向提示的地圖記錄。其餘部分單程路的提示按近側來車方向重建，字樣位置和過路處闊度按遊戲路緣估算。[中間道地圖節點](https://www.openstreetmap.org/node/5983133404) · [科學館道地圖節點](https://www.openstreetmap.org/node/2441045168)

加拿分道與加連威老道交界沿已記錄的兩條行人斜線繪製，中央的黃色方框紋參考運輸署在當地拍攝的照片。[尖沙咀對角行人過路處實景](https://www.info.gov.hk/gia/general/202408/02/P2024080200191.htm)

## 彌敦道地舖及街面

地舖跟隨地政總署建築輪廓朝向彌敦道的外牆分隔。已記錄的地面商戶類別參考 OpenStreetMap。美麗都大廈的洋服舖與找換店、重慶大廈入口內的商戶、國際廣場門廊，以及栢麗購物大道沿公園的低層連廊分別建模。地舖的組合、商品陳列、招牌位置及尺寸按駕駛視角重建。店面與字樣為遊戲原創，租戶及舖號並未逐戶核實。[旅發局 · 尖沙咀商場及美麗都大廈](https://www.discoverhongkong.com/eng/neighbourhoods/yau-tsim-mong/tsim-sha-tsui-s-must-visit-malls.html) · [美麗都大廈找換店地址](https://firstexchange.com.hk/en/store-location.php?id=1) · [電影服務統籌科 · 栢麗購物大道實景](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=364)

## 歷史建築、宗教建築及海旁街景

各主體使用本遊戲的地政總署建築輪廓及高程。屋頂、窗花、招牌、雕像、儀器、花架及鋪地依照片或平面圖以幾何重建，局部尺度及配色為近似值。下列照片用於比對，未用作遊戲貼圖。
| 地點 | 建模及參考資料 |
| --- | --- |
| 聖安德烈堂 | 紅磚主堂、尖拱花窗、鐘樓、坡腳石門與現代生命中心。[古物諮詢委員會現場照片](https://www.aab.gov.hk/filemanager/aab/common/139meeting/AAB139-22-A.pdf#page=4) · [教堂正立面照片](https://www.standrews.org.hk/wp-content/uploads/2019/01/Wedding-bookletJan-2019_print_JD.pdf#page=1) · [生命中心建築資料](https://www.aiahk.org/portfolio-item/st-andrews-church-life-centre-by/) |
| 九龍清真寺、玫瑰堂 | 九龍清真寺的中央圓頂、四角宣禮塔、拱廊及格柵參考[香港回教信託基金總會](https://www.islamictrusthk.org/kowloon-masjid)。玫瑰堂的山牆、拱窗與飛扶壁參考[歷史建築圖冊](https://www.heritage.gov.hk/filemanager/heritage/common/events/hf2014.pdf#page=18)。 |
| 嘉諾撒聖瑪利書院 | 主樓巨柱門廊、聖米迦勒樓柱廊及相鄰校舍。[校方建築圖片](https://smcc.hk/School_History/SH-SB-Main.htm) · [歷史建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/490_Appraisal_En.pdf) |
| 香港天文台 | 1883年大樓的雙層拱廊、百周年紀念大樓與南面觀測草坪。[古物古蹟辦事處照片](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_24/index.html) · [天文台歷史建築圖集](https://www.hko.gov.hk/tc/abouthko/history/photos/buildings.htm) · [溫度計棚](https://www.hko.gov.hk/en/education/meteorological-instruments/automatic-weather-stations/00526-thermometers-under-the-shed.html) · [總部觀測場平面圖](https://www.hko.gov.hk/en/publica/tn/files/tn108.pdf#page=68) |
| 鐘樓、1881 Heritage、訊號山 | 鐘樓鐘面與塔冠參考[古蹟資料](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_43/index.html)及[用戶提供的鐘樓照片](https://commons.wikimedia.org/wiki/File:KCR_Clock_Tower.JPG)。水警總部圓屋及馬廄參考[古蹟照片](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_51/index.html)及[規劃圖](https://www.tpb.gov.hk/en/papers/MPC/TWK/A_K1_260/A_K1_260_Plans.pdf)。訊號山的紅磚塔、圓窗和切角另參考[古蹟照片](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_109/index.html)。 |
| 酒店及維港文化匯 | 麗晶的銀色窗帶與臨海平台參考[酒店圖片](https://hongkong.regenthotels.com/image-video-gallery/regent-hong-kong/)。瑰麗酒店的疊落塔身與豎向分格、K11 ARTUS 的連續露台參考[KPF 酒店項目](https://www.kpf.com/project/rosewood-hong-kong)及[維港文化匯建築項目](https://www.kpf.com/project/victoria-dockside)。 |
| 海濱及花園 | 星光大道的手印扶手、水景雕塑及遮蔭花架參考[政府綠化資料](https://www.greening.gov.hk/en/greening-landscape/landscape-corner/index_id_6.html)、[花架結構工程師](https://www.eocengineers.com/projects/avenue-of-stars-salisbury-gardens-398/)及[星光大道重開資料](https://www.info.gov.hk/gia/general/201901/30/P2019012900565.htm)。梳士巴利花園參考[園景設計團隊](https://www.fieldoperations.net/project/salisbury-garden)。尖東平台花園、換乘站和兩條行人天橋參考[場景圖庫](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1503)及[旅遊事務署交通連接圖](https://www.tourism.gov.hk/en/tourism-projects.php?project=transport_link)。 |
| 西九文化區 | 戲曲中心位於廣東道與柯士甸道西交界。四角入口通往無柱中庭，兩側為商舖和樓座。弧形看台、扶手電梯、劇場底面與臨街基座按[西九底層平面圖](https://webmedia.westkowloon.hk/documents/xc_atrium_floorplan_202408.pdf)及[設計方實景](https://reveryarchitecture.com/projects/xiqu-centre/)近似建模。 |

## 梳士巴利道隧道
地面路口與雙向下通道分層建模。東行及西行的覆蓋段沿用 [OSM 東行線](https://www.openstreetmap.org/way/37664794) 和 [OSM 西行線](https://www.openstreetmap.org/way/37664805)。兩端引道參照地政總署高程點插值，洞內低點、淨高、燈具與擋土牆尺寸為遊戲近似值。洞口及分隔設施的外觀參考[電影服務統籌科實景照片](https://fpf.ccidahk.gov.hk/en/location/detail.php?id=1901)。

## 道路與地形覆核
現有 696 段車路對應 OSM 快照內 695 條道路要素，其中麼地道按路寬分段。遊戲保留來源單行方向。加拿分道、麼地道及康達徑的局部中心線按路寬、建築或橋台位置調整。地形烘焙分開處理車路與兩側坡地的短距離起伏，保護橋台、隧道引道及九龍公園徑接坡。橋墩間距、橫斷面與缺少測點處的坡度均為近似值。
梳士巴利道兩條覆蓋段與[政府地下隧道輪廓](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/412)核對。高架段參照[高架路面圖層](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/403)及高程點。九龍公園徑北段的圖層覆蓋不完整，架空與接坡範圍依 OSM 和局部測點估算。柯士甸道西及連翔道的地下車道接回地面。紅磡海底隧道的兩條管道跨越海港接通港島。

## 佐敦及油麻地 · 本地首期

北擴部分寬 2.15 公里，從原尖沙咀北界向北延伸 1.50 公里，涵蓋佐敦、油麻地及旺角南緣。新增範圍內有約 81.1 公里車行道中心線，分隔車道分別計算。以 3,303 個政府建築圖徵生成 3,365 塊可見建築形體。這一階段重建街廓、塔樓和裙樓，窗格與街面店舖為通用模型。

採用地政總署 5 米數碼地形模型、iB1000 地面與高架高程點、CSDI 建築物輪廓及頂底標高。道路沿連通的中心線平滑坡度，舊區邊界沿用原有地面與橋面標高。高架橋、切口和隧道使用獨立路面。欠缺逐段實測縱斷面處以道路接點、地形及通行淨空估算。北區正射影像來自 2025 年 1 月 11 日 T11-NW-D 圖幅，沿用尖沙咀投影。© 香港特別行政區政府地政總署。[地政總署 5 米地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [政府 iB1000 地形圖層](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer) · [CSDI 建築物](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0) · [CSDI 使用條款](https://portal.csdi.gov.hk/csdi-webpage/doc/TNC)

路網、行車方向、已記錄的車道數、過路處與綠地採用 OpenStreetMap。未記錄的路寬按分類與車道數估算。連翔道地道向南接回柯士甸道西與連翔道。中九龍繞道重建油麻地交匯處和遊戲範圍內的隧道，東行至本圖東界。道路資料 © OpenStreetMap contributors，按 ODbL 1.0 授權，可在遊戲內下載合併後的 [map.js](map.js)。[OpenStreetMap 版權](https://www.openstreetmap.org/copyright) · [運輸署中九龍繞道（油麻地段）](https://www.td.gov.hk/en/transport_in_hong_kong/tunnels_and_bridges_n/ckr/index.html) · [路政署工程說明](https://www.hyd.gov.hk/en/our_projects/road_projects/6461th/index.html)

## 油麻地及佐敦地標
建築平面及絕對標高沿用地政總署 CSDI 建築物分件。用遊戲內原創幾何、材質及招牌重建街道可見的外觀。小販經營內容、路人、商舖、照明與部分屋頂設備為街景演繹。
- 伊利沙伯醫院的病房翼及入口對照[院區導覽圖](https://www3.ha.org.hk/qeh/tch/patients/maps-directions.htm)。主座的連續病房、日間醫療中心及新翼的外觀參考[醫管局院區今昔照片](https://www3.ha.org.hk/ehaslink/issue129/en/the-inside-stories-1.html)。
- 廟街的牌樓、燈串、布篷、小食及零售攤檔參考[旅發局的廟街照片](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-temple-street-night-market.html)及[民政事務總署的地區介紹](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Temple+Street+Night+Market)。攤位按步行街和行車路緣分別擺放。
- 土地審裁處的柱廊、花崗石基座和雙向梯級參考[電影推廣服務科的外景照片](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=383)與[古諮會歷史建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/128_Appraisal_En.pdf)。
- 油麻地天后廟的五座相連建築、前簷廊及正脊參考[古蹟辦的建築介紹](https://www.amo.gov.hk/tc/historic-buildings/monuments/kowloon/monuments_126/index.html)及[東華三院的廟群照片](https://rho.tungwah.org.hk/tc/built-heritage/4)。
- 前油麻地抽水站工程師辦公室（紅磚屋）設樓上宿舍。中式瓦頂、煙囪、上海街拱廊、木窗和鑄鐵欄杆參考[康文署的紅磚屋介紹](https://www.lcsd.gov.hk/en/ymtt/aboutus/introduction/history.html)及[古諮會建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/185_Appraisal_En.pdf)。
- 槍會山軍營採用地圖中三幢長條形建築的輪廓及屋頂高度，重現坡地上的外部建築群。歷史背景見[香港測量師學會資料](https://www.hkis.org.hk/archive/materials/category/BK_211129_v25.pdf)。
- 彌敦道的商業立面參考[永安百貨資料](https://wingonfile01.easesales.com/upload/3302BA3D66D2EDC2/202402/5215293495858847599.pdf)及[旅發局的現時點介紹](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-in-s-point.html)。

## 旺角及太子

新增範圍由原油麻地圖幅北界延伸至界限街以北。道路和公眾通道使用 [OpenStreetMap](https://www.openstreetmap.org/copyright) 路線、單行、行車線、橋樑及隧道標籤。新區共有 1,191 段可行車道路，合計約 77.4 車行道公里，雙程分隔道路兩側分開計算。地面路口、相交天橋和地道按實際相連節點分層。私人車道和停車場內部有所簡化。

地形來自[地政總署空間數據共享平台](https://portal.csdi.gov.hk/)公開的全港 5 米數碼地形模型及街道測量高程。地形沿路網限坡，兩區共同邊緣保留相同高程。地面影像拼接 TDOP T11-NW-D、T11-NW-B，轉換香港 1980 方格網後再切分為街區貼圖。航拍圖像、建築物、地形及測量資料 © 香港特別行政區政府地政總署。

新圖幅採用 5,220 個地政總署建築構件，包括跨舊圖幅接縫的構件。相接兩邊採用同一批未經裁切的原始輪廓重新建模，預留行車空間，並保留有實際承托的上層平台。朗豪坊的商場天幕、玻璃辦公樓及圓頂參考[建築師 JERDE](https://www.jerde.com/projects/8033/langham-place)、[香港工程師學會](https://hkie.org.hk/ea/en/project/148)及[業主年報](https://www1.hkexnews.hk/listedco/listconews/sehk/2024/0321/2024032100519.pdf)。新世紀廣場依照旺角東站上蓋、商場平台、花園及兩座辦公樓組成，可參考 [MOKO 交通及商場資料](https://www.moko.com.hk/about-moko/to-moko/)。信和中心設彌敦道入口，旺角電腦中心設奶路臣街入口和屏幕招牌。始創中心、聯合廣場及康得思酒店亦有專屬外立面細節。

市集按營業時的街景呈現。女人街兩列帳篷沿通菜街步行段布置，汽車可導航至登打士街口。花園街南段設運動鞋陳列牆，西洋菜南街有影音、相機和服飾店舖，太子亦有金魚街和花墟。商戶招牌、商品和攤檔數量為場景設計。參考香港旅遊發展局的[女人街](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-ladies-market.html)及[波鞋街](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-sneakers-street.html)。

有蓋行人天橋依實際地圖線位、分支和樓梯建模，包括沿旺角道、洗衣街通往旺角東站和 MOKO 的通道，以及橫跨彌敦道的西段。橋面、簷篷、欄杆及橋柱為遊戲推算，樓梯下端依行人路淨寬調整。其他行人地道設下沉樓梯和通道，地面車流保持通行。參考[香港政府的旺角道行人天橋工程資料](https://www.info.gov.hk/gia/general/200705/16/P200705160104.htm)。

整條路網、地形高度、建築碰撞和導航常駐。精細建築、店面、街市攤位、行人及部分路旁設施以 200 米街區按距離建立，行駛方向優先，遠處保留簡化建築。高解像地表分成 112 塊，先顯示低解像全區底圖。分檔網站按需要讀取地表圖片，離線單檔內嵌相同資料，靠近才解碼和上載至顯示卡。

## 行車路網覆核

平面走線與[運輸署道路網絡中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)交叉核對。油麻地交匯處按跨路位置校正橋面和接坡，中九龍繞道西面出入口參照[路政署工程資料](https://www.info.gov.hk/gia/general/201812/18/P2018121800531p.htm)。橋面標高、引道縱坡及隧道斷面為遊戲估算。導航使用 OSM 已記錄、適用於車種的常設轉向限制，包括經中央分隔帶的多段轉向。臨時交通措施和指定時段的管制未模擬。

## 大角咀、奧運站及海旁
西面新增約 2.13 平方公里的地形範圍，包含海面。沿岸取自 [OpenStreetMap](https://www.openstreetmap.org/copyright)，地面使用地政總署五米數碼地形模型及正射影像。海旁與內街使用同一套座標和高程，地形經平滑，路口、引橋及隧道口另按行車需要擬合。
新增 511 段行車道路，按分隔行車線分開計算，全長約 35.7 公里。連翔道、西九龍走廊、西九龍公路及海輝道保留分層，櫻桃街行車隧道有雙向管道、敞開引道、側牆和頂板。高架與隧道線位參照地圖資料，部分橋面標高、淨空及坡度按相鄰道路與高程推算。封閉式行人天橋與扶梯依原始橋樑標記銜接，室內商場通道未另設遊覽模式。
樓宇取自[地政總署三維空間數據](https://portal.csdi.gov.hk/)。大角咀市政大廈按實測外輪廓和頂部高程建模，街市入口、體育館黃白框架與泳池玻璃立面另行繪製。參考[大廈外觀照片](https://zh.wikipedia.org/wiki/大角咀市政大廈)及[康文署場館資料](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=17&fid=537)。
奧海城一至三期、奧運站、港灣豪庭廣場和海富商場設有專用臨街細節。沿岸屋苑沿用測量樓座，加上有別的立面腰線、角柱和屋頂構件。參考[奧海城](https://www.olympiancity.com.hk/en/AboutUs)及[港鐵奧運站物業](https://www.mtr.com.hk/en/corporate/properties/tcl_olympic.html)。沿街舖面為程序化示意，招牌不代表現有租戶。
以[運輸署道路網中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)獨立核對西面新增路段。每約十米取樣，共 3,570 點，其中 3,560 點與方向相符的參考中心線相距十米以內。這項比較核對平面位置，不能據此判定橋底高度或逐條轉彎線。

## 西九龍海岸、九龍站及奧運站

西九龍文化區、九龍站及奧運站之間採用共同的本地米制座標。西岸由五米數碼地形模型、測量高程、真數碼正射影像和 OSM 海岸線組合。陸地沿路床限坡，兩幅新舊地形在交界共用邊緣高程。奧運站西北的潤發碼頭保留接通欽明路的閘口及場內回環，一般車流及的士導航沿公眾道路行駛。[民政事務總署行政區分界](https://data.gov.hk/en-data/dataset/hk-had-json1-hong-kong-administrative-boundaries) · [地政總署真數碼正射影像](https://www.landsd.gov.hk/en/survey-mapping/mapping/aerial-photo-photogrammetric-products/digital-orthophoto.html) · [OpenStreetMap](https://www.openstreetmap.org/copyright)

西區海底隧道的兩條單向管道連接西九龍與西營盤。兩條管道各自有連續路面、側牆及頂板。橋面、隧道縱坡及橋墩採遊戲工程近似值。行人天橋、地道、樓梯及站口按 OSM 平面位置建模。港鐵及高鐵出口的站名以原始站區關係辨別。[運輸署隧道資料](https://www.td.gov.hk/tc/transport_in_hong_kong/tunnels_and_bridges_n/location_map/index.html)

香港故宮文化博物館重現上寬下窄的金屬外殼、三面中庭、海旁平台。M+ 採用橫向基座、直立展屏和陶瓦色遮陽構件。藝術公園保留臨海步道、廣場、休憩設施與自由空間。[香港故宮文化博物館建築](https://www.hkpm.org.hk/en/about/the-building) · [M+ 建築設計](https://www.mplus.org.hk/en/the-building/design/)

高鐵香港西九龍站沿實測建築輪廓設置曲線玻璃天幕、種植頂面及立面肋架，上蓋環球匯的辦公樓採用獨立的玻璃立面。九龍站 Union Square 包括環球貿易廣場、圓方、凱旋門空中會所、天璽、君臨天下、擎天半島及漾日居。奧運站及奧海城承接既有大角咀模型。建築供車外觀看，屋頂細節、立面和標誌經簡化。[高鐵站建築師 Aedas](https://www.aedas.com/en/project/hong-kong-west-kowloon-station/) · [新鴻基地產環球匯](https://www.shkp.com/zh-HK/media/press-releases/20260724) · [環球貿易廣場](https://www.shkp.com/en-US/our-business/hong-kong-properties/offices/international-commerce-centre-icc)

## 西岸版本路網核對

遊戲路網共 4,012 段，合計約 247.5 公里，以分向車路長度計算。遊戲可從 45 個目的地出發，1,980 組不同起訖點均能建立的士路線。全圖按各車道約每四米測試車體，在地圖邊緣預留車長，144,241 個樣點均通過建築物、橋墩、地形及海岸碰撞檢查。404 個道路中心線立體交叉點按上下層次序通過，高低路面差最少約 5.90 米。這是路面至路面的距離，實際橋底淨高須另外扣除橋面結構。

西岸與既有圖幅的 27 個車路接點覆蓋 49 條車道，兩側測得的最大高度差約 9.4 毫米。西隧兩管分別作出、入方向連續試駕。這些檢查覆蓋遊戲幾何及導航，坡度與站內結構仍採用簡化模型。

按民政事務總署的油尖旺正式區界，沿遊戲道路每十米取樣，17,250 個樣點中有 16,970 個（98.4%）在十米內找到走向相近的運輸署道路中心線。反過來沿政府路網取樣，20,426 個樣點中有 18,451 個（90.3%）落在任何遊戲車路十米以內。差距集中在地圖東端的紅磡繞道、都會道一帶，亦有出入支路和西隧廣場的並行線位差異。兩個百分比衡量平面位置，未量度樓層高度或臨時改道。[運輸署行車道路網中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

## 玩家車輛 · 皇冠 Comfort 市區的士
預設採用香港四乘客座位的石油氣房車。車身比例參考豐田記錄的 4.695 m 車長、1.695 m 車寬和 2.785 m 軸距。[豐田 Crown Comfort 車型檔案](https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60005626/index.html)
紅色車身、銀色車頂、黑色防撞條、指示燈和綠色座位牌參照香港的士實車照片。後燈和車身件按同系列房車簡化。車牌是遊戲自訂號碼。[WiNG 攝四座的士](https://commons.wikimedia.org/wiki/File:HK_Toyota_Comfort_Four_Seats_Taxi.jpg) · [Ominae 攝車尾](https://commons.wikimedia.org/wiki/File:Toyota_Crown_Comfort_Red_Taxi_Front_Rear.jpg)
灰色右軚駕駛艙的風口、無線電和計程錶按實車照片繪製，錶面會隨載客狀態顯示本程車資。速度錶與行程錶由遊戲車速和里程驅動。[WiNG 攝駕駛艙](https://commons.wikimedia.org/wiki/File:HKToyotaComfortInterior.jpg) · [豐田 Crown Comfort 使用手冊](https://manual.toyota.jp/pdf/crowncomfort/crowncomfort_201310.pdf)

## 市區的士營運
候客站根據運輸署市區的士站點定位，站位配對至可駛入的同層路邊。奧海城二期使用 OSM 記錄的單向的士支路。香港西九龍站的上客位設在 B2，遊戲將其地下車道以簡化單向環路接回連翔道地下行車道。候客時間與訂單屬遊戲模擬。[運輸署的士站開放數據](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [港鐵西九龍站的士設施](https://www.highspeed.mtr.com.hk/tc/guide/wek.html)
市區的士起錶 HK$29，包首兩公里。續程每 200 米或慢車等候每分鐘一跳，車資達 HK$102.50 前每跳 HK$2.10，其後 HK$1.40。遊戲按 12 km/h 切換距離和時間計費，停定落客即收錶。跳錶參考價及繞路罰款均按基本錶價計算。行李費、隧道費及回程費另列。[運輸署收費表](https://www.td.gov.hk/tc/transport_in_hong_kong/public_transport/taxi/taxi_fare_of_hong_kong/) · [計程錶型式核准指引附錄 B](https://www.td.gov.hk/filemanager/tc/content_4808/item4.39.pdf)

圓方東側車站環迴路的雙向道路按 OSM 地面建築通道及地政總署商場、住宅塔樓的測繪輪廓分層建模。路廳淨高、柱距、照明及平台花園的局部高差作遊戲化簡化。[九龍站設計總圖，Farrells](https://farrells.com/project/kowloon-station-development/) · [九龍站分層剖面，Buildings 圖 6](https://www.mdpi.com/2075-5309/12/2/197)

## 紅磡、黃埔及毗鄰地區

新圖幅向東接上尖東、紅磡站和何文田一帶，涵蓋紅磡灣、黃埔、大環、鶴園、老龍坑及十二號山。海岸和道路採用 OpenStreetMap，地形採用地政總署 5 米格網和高程點，與舊區交界按同一高程銜接。按車行方向分開量度，新圖幅共 770 段車行道，約 43.1 公里。路形另以運輸署道路中心線比對。各處橋面標高、支柱、引道坡度和隧道斷面按資料及遊戲通行淨空近似重建。[OpenStreetMap 資料及授權](https://www.openstreetmap.org/copyright) · [地政總署數碼地形模型](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

樓宇以地政總署測量輪廓、底部與頂部標高建模。紅館、觀音廟、黃埔號、嘉里酒店和理大創新樓另建外殼。政府合署、校園、酒店及殯儀館補上立面細節。紅磡站南北的士候客位在站前高架層，紅鸞道候客位在公共運輸交匯處內。公園、海濱步道、天橋及行人隧道按可用的步行資料取樣。沿岸座椅、涼亭、燈具和食肆招牌為代表性街景，時新快餐店標示黃埔街舊址。[地政總署建築物](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0) · [真正射影像](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-true-digital-orthophoto) · [康文署香港體育館](https://www.lcsd.gov.hk/en/hkc/aboutus/abouthongkongcoliseum.html) · [觀音廟歷史建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/122_Appraisal_En.pdf)

理大賽馬會創新樓的兩片塔樓屋頂與南側低座按地政總署真正射影像分開描繪，斜頂、外牆百葉與夜間照明為遊戲近似重建。[理大設計學院建築介紹](https://www.polyu.edu.hk/en/sd/school/jockey-club-innovation-tower/) · [理大校園剖面圖 LA-22](https://www.tpb.gov.hk/tc/plan_application/Attachment/20220809/s16_A_K1_266_0_gist.pdf)

## 土瓜灣、馬頭角及宋皇臺

本圖幅接上紅磡和何文田，向北延伸至太子道西，向東至啟德隧道西端。地形以地政總署五米高程格網平滑，再對齊舊區邊界。地面路網、高架和地道依道路方向及層級建模，橋面高程、護牆、匝道坡度和隧道斷面為近似值。道路平面位置另與運輸署中心線比對。[地政總署數碼地形模型](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-5m-grid-dtm) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

土瓜灣街市暨政府合署重建綠色圓窗帶、紅蘋果裝飾及辦公樓窗列。牛棚藝術村沿用測繪輪廓，另建磚牆和斜屋頂。公共建築入口、街市門面及部分住宅窗戶按遊戲時間亮燈。六個市區的士站依運輸署站點配對至可通車的候客位。[街市實景](https://commons.wikimedia.org/wiki/File:Tokwawan_Market_and_Government_Offices.jpg) · [牛棚藝術村](https://www.heritage.gov.hk/en/about-us/revitalisation-scheme/cattle-depot-artist-village/index.html) · [運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

## 何文田
何文田沿用旺角、紅磡及土瓜灣的相連測繪圖幅，保留窩打老道谷地、何文田山及屋邨山坡。住宅、校舍和基座沿用地政總署建築輪廓與屋頂標高。遊戲街區範圍用於地圖標籤；歷史地名及今日社區有重疊。
道路以 OpenStreetMap 為本，另按運輸署[道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)核對位置。治民街、忠孝街的士站參考運輸署站點，候客灣及步徑燈具按遊戲車身、地形及通行空間布置。
香港都會大學的正校園、銀禧學院及賽馬會健康護理學院參考[校方校園資料](https://admissions.hkmu.edu.hk/ug/infoday2026/)及[銀禧學院外牆遮陽設計](https://www.news.gov.hk/en/categories/environment/html/2015/07/20150730_163626.lin.shtml)。東華學院京士柏與旺角校舍參考[校方設施資料](https://www.twc.edu.hk/en/Administration_Units/fmo/college_facility/kings_park_campus)。窗格、入口及晚上亮燈分布經簡化。

## 九龍城舊區與寨城公園

2026 年 11 月整理。九龍城舊區沿用土瓜灣圖幅已有的街網，新增的北面圖幅接通聯合道、賈炳達道、沙浦道及相鄰街道。地形以地政總署 5 米數碼地形模型及測量高程平滑處理，地面影像採用 T11-NW-B、T11-NE-A 正射影像。新舊批次的跨界樓宇按重疊輪廓與屋頂標高核對。道路與步徑源自 [OpenStreetMap](https://www.openstreetmap.org/copyright)，車路位置另與運輸署道路中心線核對。的士站採用運輸署位置，候客灣闊度按遊戲車身與行車線淨空調整。
九龍城廣場與街市保留測量輪廓，以臨街招牌、商場窗帶及街市出入口區分兩者。[九龍城廣場](https://www.kowlooncityplaza.com/aboutus)及[食環署街市名單](https://www.fehd.gov.hk/english/pleasant_environment/tidy_market/market_goods.pdf)
公園依現址配置衙府、南門遺蹟、亭樓、池塘及步徑。園內亭頂、侯王古廟屋脊及創意書院立面按參考資料簡化。夜間窗光、燈具位置和食街招牌屬遊戲設計。[康文署九龍寨城公園](https://www.lcsd.gov.hk/en/parks/kwcp/index.html)、[古物古蹟辦事處侯王古廟](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_108/index.html)、[創意書院建築師項目資料](https://www.rocco.hk/?lang=en&p=hkicc-lee-shau-kee-school-of-creativity&view=projects%2Call)及[旅發局九龍城街區介紹](https://www.discoverhongkong.com/eng/neighbourhoods/kowloon-city/explore-local-culture-in-kowloon-city.html)

## 九龍塘、又一村與筆架山

2026 年 11 月整理。新圖幅由舊圖北緣接往達之路、歌和老街、聯合道及筆架山山脊。界限街至歌和老街之間沿用已建街網。沿線平房及低層住宅依 OSM 用途與地政總署樓宇輪廓配對。地面採用 T11-NW-B 正射影像及五米高程格網。高架橋台及地下引道以道路相交次序、車寬和通行淨空擬合。窩打老道共用橋面在遊戲採用固定雙向車道。獅子山隧道只到北面圖界，筆架山的士目的地在公共道路山腳。[地政總署街道圖](https://www.landsd.gov.hk/doc/en/mapping/ehkg/MapPages/GeoPDF/KN07_KowloonTong_MaTauWai.pdf)、[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)、[港鐵九龍塘站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/kot.pdf)。

又一城保留長形玻璃天窗；城大包括楊建文學術樓和邵逸夫創意媒體中心。浸大校舍、浸信會醫院、廣播大廈、建新中心和教育服務中心按現址配置。宗教建築、夏利萊大宅、聖德肋撒堂和中電鐘樓均採簡化外觀。理想酒店以根德道舊址作搜尋名稱，地面顯示現址樓宇。燈光及住宅外牆以遊戲時間和場景表現設計。[又一城設計](https://arquitectonica.com/interiors/project/festival-walk/)、[創意媒體中心建築設計](https://libeskind.com/work/the-run-shaw-creative-media-centre/)、[城大校園圖](https://www.cityu.edu.hk/cdo/download/CampusDirectory.pdf)、[中國香港聖殿](https://www.churchofjesuschrist.org/temples/details/hong-kong-china-temple?lang=eng)、[中電鐘樓建築](https://www.clpulse.com/en/meet-clpulse/architecture.html)。

## 啟德北停機坪、體育園及舊跑道

2026 年 11 月整理。範圍包括太子道東南面的北停機坪、承啟道、承豐道、前跑道及郵輪碼頭，接回九龍城和土瓜灣原有街網。路線、通行方向及步徑取自 OpenStreetMap，另以運輸署道路中心線核對承豐道、啟德隧道、承啟道、啟新道、沐寧街和協調道。地面按地政總署五米地形及測量點平滑處理，海岸、避風塘和跑道之間保留水面。立交、洞口及場館平台的標高依接點、車道闊度與通車淨空擬合。郵輪碼頭和沐寧街的士站依運輸署位置配對到行車方向和候客位。[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)、[運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)、[土木工程拓展署跑道基建](https://www.cedd.gov.hk/eng/our-projects/major-projects/index-id-78.html)。

啟德體育園重建主場館外殼、開頂球場、體藝館立面及青年運動場跑道。AIRSIDE 的塔樓、摺紋玻璃及退台、稅務中心的橫向窗帶、工業貿易大樓的垂直綠化帶及郵輪碼頭按測量樓體與外觀資料製作。夜間窗帶、場館外環和步徑燈具採用遊戲燈光。跑道公園設有航空展示。宋皇臺公園以發展計劃的規劃用地標示，宋王臺花園及其石刻保留在現址，兩處可分別搜尋。[啟德體育園建築設計](https://populous.com/kai-tak-sports-park-a-gift-to-hong-kong)、[AIRSIDE 建築設計](https://www.snohetta.com/projects/airside)、[工業貿易大樓設計](https://www.wongtung.com/en/projects/trade-and-industry-tower/)、[稅務中心](https://www.ird.gov.hk/eng/abo/relocate.htm)、[啟德發展計劃](https://www.ktd.gov.hk/tchina/programmeandprogress.html)、[用地位置圖](https://www.districtcouncils.gov.hk/kc/doc/2024_2027/tc/committee_meetings_doc/TTC/29920/42.pdf)。


## 深水埗舊區及深旺道

2026 年 11 月整理。遊戲沿用深水埗舊區在旺角及大角咀圖幅內的街道，向北接大埔道、青山道、美荷樓及前北九龍裁判法院，向西接深旺道海達交匯處。欽州街至東京街按過渡街區處理。地面由五米 DTM 平滑取樣並接回舊區，正射影像拼接 T11-NW-A、B、C、D。行車方向及街市行人路段採 OSM；西九龍中心和海達站位以運輸署的士站編號 170、167 定位。西九龍中心地下通道及海達街橋台的淨高與坡度按遊戲的士車身擬合。[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10) · [運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

高登電腦中心與黃金電腦商場位於同一建築，兩個遊戲目的地分別在欽州街和福華街。通州街玉石市場按臨時街市棚群配置，鴨寮街電子檔保留行人通道。南昌押按南昌街 117 號轉角樓體製作，並補入相鄰騎樓、汝州街 269 及 271 號。北河街市政大廈樓上的體育館採簡化體量，美荷樓、嘉頓鐘面、三組廟宇、警署、醫局及法院採簡化立面。關帝廟（武帝廟）正門及落客點朝海壇街，天后廟朝醫局街。[華人廟宇委員會：深水埗關帝廟](https://www.ctc.org.hk/temple/深水埗關帝廟/)。商舖招牌、攤檔貨品與夜燈按遊戲場景配置。前北九龍裁判法院在遊戲經九龍道落客，可由已開放街網往返。[旅發局電腦商場介紹](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-golden-computer-centre-and-arcade.html) · [旅發局南昌押介紹](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-nam-cheong-pawn-shop.html) · [通州街玉石市場](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Tung+Chau+Street+Jade+Market) · [康文署北河街體育館](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=9+&ftid=0)

## 石硤尾、又一村與大窩坪

2026 年 11 月整理。石硤尾涵蓋白田、南山及窩仔街一帶，又一村沿達之路、桃源街及歌和老街接回九龍塘，大窩坪補入白田以北的山腰、屋苑道路及七號幹線交匯處。沿用地政總署五米地形、建築輪廓及正射影像。新圖幅在舊區邊緣 45 米範圍漸變銜接，龍悅道兩段下穿、大埔道下層、龍翔道上層橋台按道路連接及車輛淨空分別擬合。以運輸署同名道路中心線對照遊戲路線，呈祥道、龍翔道、大埔道、歌和老街及南昌街每十米抽樣的水平偏差中位數約 0.5 至 0.9 米。白雲街、大坑西街及九龍塘站多福道沿用已有的士站。[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10) · [運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

賽馬會創意藝術中心保留工廠翼樓、連廊及中庭，創新中心以達之路玻璃立面和入口招牌辨認，又一居按測量輪廓及樓高配置，並沿用又一城原有天窗及商場模型。石硤尾公園按球場佈局設有足球場、網球場、籃球場及體育館。建築近景、園中燈具及入夜後的亮燈效果為遊戲化重建。[賽馬會創意藝術中心實景](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1505) · [創新中心及毗鄰用地圖則](https://www.tpb.gov.hk/uploads/page/meetings/MPC/A_K4_77/A_K4_77_Plans.pdf) · [康文署石硤尾公園](https://www.lcsd.gov.hk/tc/parks/skmp/index.html)


## 長沙灣、蘇屋與西部填海區

2026 年 11 月整理。保留深水埗至東京街的過渡街區，由長沙灣道、青山道向西接工廠區，海旁包括海麗邨、深旺道及西九龍幹線。按現代海岸建立陸地範圍，以五米地形格網、測量點及四幅正射影像銜接舊區。高架的分流、橋台及多層交匯處按道路走向和淨空擬合。八條主要道路每十米與運輸署同名中心線對照，中位水平偏差約 0.7 至 3.3 米。海麗邨候客位經公共運輸交匯處的士通道進出，其餘四站位於青山道、長順街、幸祥街及集輝街。[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10) · [運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

東京街 41 號的李鄭屋漢墓博物館沿用測量展覽館輪廓，另建覆土墓丘、防雨篷及玻璃觀景通道，並按街景補上紅白入口及灰色浮雕飾帶。入口照明、篷面曲度及服裝批發店招牌為遊戲化重建。長沙灣廣場兩幢商廈依樓體外形及高度配置；海麗邨、蘇屋邨和西部屋苑沿用分幢輪廓。副食品批發市場的士落客點在欽州街西。[香港歷史博物館](https://hk.history.museum/tc/web/mh/about-us/lei-cheng-uk-han-tomb-museum.html) · [香港旅遊發展局館外照片](https://www.discoverhongkong.com/eng/place-to-go/lei-cheng-uk-han-tomb-museum.html) · [防雨篷工程](https://www.news.gov.hk/isd/ebulletin/tc/hkforkids/default/html/55099404-d799-413f-aa70-af5e5a9a6ea8.htm) · [副食品批發市場](https://www.afcd.gov.hk/english/agriculture/agr_gov/agr_gov_csw/agr_gov_csw.html)

## 荔枝角、美孚與荔景山

2026 年 11 月 28 日整理。本圖幅由長沙灣接往美孚、九華徑及荔景山，南至興華街西，東北包括蝴蝶谷交匯處。沿用舊圖幅內的公共道路與建築，另以單獨模型補上饒宗頤文化館及荔枝角收押所臨街外觀。地面取自五米 DTM 和地政總署高程點，橋台、匝道和隧道按相鄰路面的標高與車輛淨空擬合。路網由 OSM 提取，美孚新邨百老匯街的邨內道路亦按 OSM 建模；運輸署中心線僅覆蓋其中部分路段。建築採用地政總署輪廓和頂底標高，正射影像在本機重新投影拼合。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [五米數碼地形模型](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [地政總署建築物圖層](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

荔灣道市區的士站採用運輸署編號 165，設候客位置及駛出通道。附近的過海的士站編號 164，可用地圖搜尋。荔枝角（九華徑）巴士總站位於盈暉薈底層，的士落客點設在景荔徑。兩間醫院分別使用瑪嘉烈醫院道及葵涌醫院道的公眾道路落客點。[運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [葵涌醫院啟用公告](https://www.info.gov.hk/gia/general/202607/24/P2026072400235.htm)

荔枝角公園的球場、園徑和嶺南之風的水面、亭榭、石舫按地圖定位。兩間醫院的病房翼、文化館紅磚建築、政府合署、收押所和巴士總站採用簡化外觀。窗燈、入口燈、簷下照明及夜間亮度屬遊戲視覺設計。[康文署荔枝角公園](https://www.lcsd.gov.hk/en/parks/lckp/index.html) · [嶺南之風園林資料](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Lingnan+Garden+in+Lai+Chi+Kok+Park) · [饒宗頤文化館](https://www.jtia.hk/planyourvisit) · [荔枝角收押所](https://www.csd.gov.hk/sc_chi/facility/facility_ind/ins_kln_lckrc.html) · [荔枝角政府合署](https://tel.directory.gov.hk/0243000593_ENG.html)

## 昂船洲、八號貨櫃碼頭與青衣側橋頭

2026 年 11 月 28 日整理。從荔枝角與長沙灣接入港口外圍道路，沿八號幹線跨藍巴勒海峽，至青衣側交匯處及地面道路。222 段車行路以 OSM 單行、車道及通行資料建立，轉向限制納入既有路網。用運輸署 11 條可對名的道路取樣 1,593 次，與同名中心線的水平距離中位數約 0.90 米，第 90 百分位約 4.24 米。沿海地面採用五米地形及地政總署影像。整幅地表先鋪連續的區域底圖，再疊加民用港區的 127 幅街區級影像。南岸按區域植被色澤混合通用林地材質。橋面按測量高程、相鄰圖幅和匝道淨空擬合。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署地圖 API](https://api.portal.hkmapservice.gov.hk/) · [五米數碼地形模型](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

昂船洲大橋的雙塔、雙向三線橋面、主跨及 224 條斜拉索參考路政署資料。八號貨櫃碼頭的岸吊、貨櫃堆、船塢工場、消防處潛水基地、昂船洲污水處理廠、海上交通控制站及躉船採用從公路觀看的簡化模型。貨櫃模型沿碼頭內側、港池對岸及青衣一側的影像排列，保留排間通道及空置堆位。夜間照明、作業船、箱體顏色和層數及南岸建築輪廓為遊戲美術設計。[路政署大橋資料](https://www.hyd.gov.hk/en/information_corner/hyd_factsheets/doc/e_Stonecutters_Bridge.pdf) · [政府船塢](https://www.mardep.gov.hk/filemanager/en/share/aboutus/pdf/gd_leaflet.pdf) · [渠務署](https://www.dsd.gov.hk/TC/HTML/20524.html) · [葵涌海上交通控制站](https://www.mardep.gov.hk/filemanager/en/share/pub-services/pdf/vts_kccs.pdf)

遊戲讓的士在貨櫃碼頭南路、昂船路及昂運路等公共道路落客。標為「外圍」的位置是按街道、設施地址、停車空間及遊戲路網選定的停靠點。碼頭作業區、船塢及南岸軍事範圍設地面行車邊界。遊戲沿用美孚荔灣道等既有的士站，區內七個新目的地供送客使用。[海事處公眾貨物裝卸區](https://www.mardep.gov.hk/tc/forms/pcwa-contact/index.html) · [運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

## 昂船洲重製 · 2026 年 12 月 14 日

按[昂船洲條目](https://zh.wikipedia.org/wiki/%E6%98%82%E8%88%B9%E6%B4%B2)整理地標。[路政署](https://www.hyd.gov.hk/en/information_corner/hyd_factsheets/doc/e_Stonecutters_Bridge.pdf)的大橋剖面用來校正兩座橋塔的共同標高及鋼材過渡段。224 條斜拉索的下端沿遊戲橋面兩側放置。移除五米地形中兩岸填海地面上的橋身殘影，保留匝道接地高度及原有路網。

依照[港口分布圖](https://www.devb.gov.hk/filemanager/tc/content_1054/Paper_09_2017.pdf#page=11)、[海事處政府船塢](https://www.mardep.gov.hk/filemanager/en/share/aboutus/pdf/gd_leaflet.pdf)、[公眾貨物裝卸區](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=919)及[渠務署](https://www.dsd.gov.hk/SC/Files/access_information/code_access_information/list/SCISTW.pdf)資料重畫碼頭、修船工場、工作船及污水廠。吊臂角度、堆場、船型、外牆、閘口、植被及照明為示意，與實際作業配置有別。西九龍廢物轉運站沿用荔枝角模型。

保留原有七個落客點，增設八號東、八號西、志昂路貨物裝卸區、西北九龍基本污水處理廠及昂運路小巴站，合共十二個公共道路目的地。沿用美孚等鄰區的士站，碼頭內部及南岸不開放。候車亭參照運輸署[44M](https://h2-app-rr.hkemobility.gov.hk/ris_page/get_gmb_detail.php?lang=TC&route_id=2005022)與[87A](https://h2-app-rr.hkemobility.gov.hk/ris_page/get_gmb_detail.php?lang=TC&route_id=2006680)標示終點，僅作街景及搜尋用途。遊戲落客位置按車道和停車空間選取。

## 樂富與橫頭磡

2026 年 11 月 28 日整理。新圖幅由聯合道、杏林街及橫頭磡南道接回九龍城與九龍塘，向北到龍翔道，向東連接摩士公園各區。樂富公園西側及部分居屋沿用已建成的九龍塘底圖。本次亦接入東光道跨越舊邊界的單行路段，讓的士可沿公路繞行至摩士一號公園的大同街入口。街區名稱按社區使用範圍劃分。五米數碼地形、測量高程點、正射影像、建築外框和頂底標高來自政府地理資料。鳳舞街跨龍翔道的兩幅橋面按橋台及車道淨空擬合。231 段車行路根據 OSM 編製，36 條可核對同名運輸署道路的 982 個取樣點，與中心線的水平距離中位數為 0.89 米，第 90 百分位為 2.84 米。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [地政總署建築圖層](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

橫頭磡南道市區的士站採用運輸署編號 186，供出車、候客和換車。15 個具名地點包括兩個屋邨、四個居屋屋苑、樂富廣場、樂富站、香港佛教醫院、樂富公園及摩士公園設施。樂富廣場兩翼與港鐵出入口按位置分開。各公園的球場、園路和泳池採用地圖位置，摩士公園游泳池另在鳳舞街設落客點。屋邨窗帶、商場招牌、醫院外牆及夜間照明按駕駛距離簡化，行人梯道、車站出入口高度及各處上落客點屬遊戲近似。[運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [港鐵樂富站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/lof.pdf) · [領展樂富廣場](https://www.linkreit.com/tc/business/properties/lok-fu-place/) · [香港佛教醫院](https://www3.ha.org.hk/hkbh/Images/Documents/HKBH_AdmissionInformation_2025.pdf) · [康文署場地名錄](https://www.lcsd.gov.hk/clpss/tc/webApp/PhoneAddress.do)

## 黃大仙

2026 年 11 月 28 日整理。街區以赤松黃大仙祠、上邨與下邨為中心，涵蓋竹園南北邨、鳳凰新村、天馬苑與龍翔道兩側。已有樂富及九龍塘圖幅內的廟宇、商場、港鐵出入口及屋苑按建築物測繪輪廓細化。新圖幅採用五米數碼地形及地政總署正射影像。新路段按 OSM 單行、車道及轉向記錄編製；運輸署有同名中心線的 29 條道路共 866 處取樣，水平距離中位數為 0.93 米，第 90 百分位為 3.59 米。蒲崗村道天橋和龍翔道匝道按地面及橋面高程點分層，橋台銜接和路肩標高屬遊戲擬合。竹園南邨銀竹里的公路導航止於有閘的入口。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

祠內大殿採用金黃重簷、紅柱及彩枋，另有三聖堂、經堂、麟閣、從心苑水池及九龍壁。廟宇裝飾、屋邨立面、商場窗帶及夜燈按駕駛視距簡化。地圖分列黃大仙中心南北館、港鐵黃大仙站、正德街黃大仙巴士總站及竹園邨巴士總站。廟宇及巴士總站以上落客可達的街道作導航終點。正德街、竹園道、黃大仙道、鳴鳳街、環鳳街及盈鳳里設的士站；候客位依現有路側及車身淨空調整。[赤松黃大仙祠大殿歷史建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/45_Appraisal_En.pdf) · [港鐵黃大仙站及巴士總站平面圖](https://www.mtr.com.hk/archive/corporate/en/operations/TML_RPAP/MTR_AP_739_A.pdf) · [領展黃大仙中心](https://www.linkhk.com/tc/shopCentre/temple) · [運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

## 新蒲崗

2026 年 11 月 28 日整理。街區由啟德河至彩虹道及觀塘繞道，南界沿太子道東。採用啟德、樂富及黃大仙圖幅已有的五米地形和正射影像，補齊兩處舊圖幅之間的道路與樓宇。156 段車行路沿用 OSM 的行車方向、路口及限制。22 條有同名運輸署中心線的道路共取樣 402 處，水平距離中位數為 1.12 米，第 90 百分位為 4.62 米。啟新道的敞開引道銜接啟德地下車行段。轉向、橋面層級和行人天橋按遊戲車身復核。候客位依運輸署第 178、179、183、189 號站的路側位置設置。[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10) · [運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

工廈的裝卸捲閘和水平窗帶、友邦九龍金融中心的玻璃塔樓、Mikiki 商場及上蓋譽・港灣按測繪輪廓和頂底標高建模。采頤花園保留十二座住宅，商場獨立設落客點。彩虹道遊樂場按球場輪廓繪製場線，旁邊另有體育館與街市。商場入口位置、窗格、外牆顏色、夜燈和道路接坡為遊戲近似。[Mikiki 交通資料](https://www.mikiki-mall.com.hk/tc/location/transportation.php) · [友邦九龍金融中心](https://www.aiafinancialcentre.com.hk/en/index.html) · [房委會采頤花園圖則](https://www.housingauthority.gov.hk/hdw/content/static/file/b5/residential/hos/phase6/pdf/rhythmGarden_a.pdf) · [康文署康樂場地](https://www.lcsd.gov.hk/tc/facilities/facilitieslist/facilities.php?did=16&ftid=0)

## 鑽石山

2026 年 12 月 15 日重製。按[鑽石山地區沿革](https://zh.wikipedia.org/wiki/%E9%91%BD%E7%9F%B3%E5%B1%B1)區分舊石礦場、鳳德邨、學校村和大磡村舊址，保留現有地形及公路。龍蟠街沿線參考[港鐵鑽石山站街道圖](https://www.mtr.com.hk/archive/en/services/maps/dih.pdf)、[荷里活廣場](https://zh.wikipedia.org/wiki/%E8%8D%B7%E9%87%8C%E6%B4%BB%E5%BB%A3%E5%A0%B4)與房委會的[啟鑽苑航拍](https://hos.housingauthority.gov.hk/mini-site/gsh2020-21/tc/kai-chuen-court-aerial.html)。交匯處保留原有行車層。參考康文署的[鑽石山活水公園](https://www.lcsd.gov.hk/clpss/tc/webApp/NewsDetails.do?id=20701)和[蒲崗村道公園](https://www.lcsd.gov.hk/tc/parks/pkvrp/)，重繪舊機庫、石寓、步道和運動設施。蒲崗村道公園與慈雲山共用一個目的地。

[志蓮淨苑](https://zh.wikipedia.org/wiki/%E5%BF%97%E8%93%AE%E6%B7%A8%E8%8B%91)與[南蓮園池木構建築](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/ethics-and-religious-studies/Nan_Lian_Garden/3iv.pdf)用於核對殿堂、八角圓滿閣與朱橋。園路、蓮池、屋架、窗格、簷燈、招牌及泊車點按遊戲視角簡化。公共道路以外的園路、單車徑和配水庫只作景觀，落客指示僅適用於遊戲。

重用原有 OpenStreetMap 快照、地政總署地形及建築資料與運輸署道路中心線。大磡村舊址步道據 OSM 1442094025、1442094026、1442094033 等線段簡化，有蓋配水庫據 444010119 近似其屋頂。南蓮園池 109743696 與 109743802 已由朱橋接管，牛池灣圖幅不再生成相同橋段。志蓮道旁 11230744 按凹角分翼，保留迴旋車道淨空。彩虹道交匯處入口跨越新蒲崗及鑽石山圖幅，兩份圖資中的 10312599 及 11312599 合建為通透雨棚，頂高沿用圖資，底面及柱距為估算。以 `tools/check_diamond_hill.cjs` 檢查地區目的地、訂單、駕駛及兩級模型，以 `tools/check_ho_man_tin_clearance.cjs --diamond-hill` 核對道路及建築相交。

本圖幅由新蒲崗彩虹道與黃大仙鳳德道接入，經龍蟠街、志蓮道和斧山道，向北沿蒲崗村道至殯葬設施。現代山形採用五米數碼地形及正射影像。256 段新車行路採用 OSM 的方向與車道資料。25 條有同名運輸署中心線的道路取樣 940 處，水平距離中位數為 1.36 米，第 90 百分位為 12.35 米。中心線與分隔車道和站內車道的幾何會有差異。鳳德道上方匝道分別參考地面及橋面測量標高，商場上蓋和站內車道分開建模。大老山隧道收錄九龍側雙管洞口至本圖幅北界的一段，出口以內的縱坡為遊戲估算。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10) · [香港工程師學會大老山隧道資料](https://hkie.org.hk/ea/en/project/28)

荷里活廣場、星河明居、志蓮淨苑、南蓮園池、斧山公園、鳳德公園及斧山道運動場按場地位置建模。志蓮淨苑設木色佛殿、灰瓦和蓮池，南蓮園池另設金色八角亭、朱橋和水池。蒲崗村道沿線分設殯儀館、火葬場與金塔墳場落客點。立面、園亭、墓園梯田、照明及落客位置按駕駛視角簡化。[荷里活廣場](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Plaza+Hollywood) · [志蓮淨苑](https://en.chilin.org/tour/nunnery/index.html) · [南蓮園池](https://en.chilin.org/tour/garden/index.html) · [康文署場地資料](https://www.lcsd.gov.hk/clpss/en/webApp/Facility/Details.do?did=16+&ftid=38) · [東華三院鑽石山殯儀館](https://funeralservices.tungwahcsd.org/diamond-hill-funeral-parlour?_fsize=m) · [食環署墳場及火葬場](https://www.fehd.gov.hk/english/cc/introduction.html)

港鐵站公共運輸交匯處（荷里活廣場下方）、彩虹道公共運輸交匯處及龍蟠街的的士站採用運輸署第 175、176、180 號記錄。兩個交匯處各自使用其獲准通行的的士車道。[運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [鑽石山站周邊地圖](https://www.emsd.gov.hk/filemanager/en/content_738/ssmap_dih1_2022A.pdf)

## 慈雲山

2026 年 12 月 15 日重製。按[慈雲山條目](https://zh.wikipedia.org/wiki/慈雲山)整理屋邨、商場、學校、山脊與行山入口。觀音佛堂及附屬建築的簷口按山坡調高以免穿模。保留原有 11 個目的地編號及惠華街的士站，擴至 34 個目的地。慈雲山中心上層入口和有蓋總站設於惠華街一側，毓華街一側分設街市和[七樓圖書館](https://www.hkpl.gov.hk/tc/locations/wong-tai-sin/library/tsz-wan-shan.html)的路邊落客點。[商場外觀](https://www.archirayled.com/tsz-wan-shan-shopping-centre.html)用玻璃幕牆、彩帶及遮簷表現，入口標高按遊戲地形估算。

[民政事務總署](https://www.had.gov.hk/tc/public_services/community_halls_centres.htm)的樂歡樓社區會堂與雲華街南區社區中心分開導航，另參照[衞生署](https://www.dh.gov.hk/tc_chi/useful/files/List_of_AO_for_publication_DH.pdf#page=11)的伍若瑜健康院、[康文署球場資料](https://www.lcsd.gov.hk/clpss/sc/webApp/Facility/Details.do?ftid=3)及[慈雲山觀音佛堂](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Kwun+Yum+Temple%2C+Tsz+Wan+Shan)。學校、屋邨、球場、寺院和發射塔為簡化外觀，沒有室內樓層或上山行車捷徑。

2026 年 11 月 28 日整理。由黃大仙和鑽石山接入慈雲山道、惠華街及沙田坳道，山體涵蓋慈雲山發射站和沙田坳道沿線。圖幅沿用兩個鄰區的已建街段，新增 28 段車行路，按 OSM 的單行、禁轉及通行資料接駁。地面及建築按地政總署五米數碼地形、正射影像、測量高程及建築輪廓製作。道路接坡和天橋高度依遊戲車輪、車頂及相鄰街段擬合。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

惠華街的士站採用運輸署第 184 號記錄。地圖可導航至慈雲山中心、六個慈字頭屋苑、沙田坳邨、慈雲山邨中央遊樂場、蒲崗村道公園和法藏寺旁的行山入口。公園兩個人造草球場、單車徑及其架空段依場地位置建模。麥理浩徑第五段及衛奕信徑第五段在本圖幅內的山徑供觀景；的士在山下的行山入口落客。山頂的數碼電視發射塔、屋邨配色、商場入口和夜間照明均為遊戲簡化外觀。[運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [康文署蒲崗村道公園](https://www.lcsd.gov.hk/tc/parks/pkvrp/) · [沙田坳道行山徑](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Shatin+Pass+Road+%28Hiking+Trail%29) · [通訊辦數碼電視發射站資料](https://www.ofca.gov.hk/filemanager/ofca/en/content_1087/tv_frequency_digital_en.pdf)

## 牛池灣

2026 年 12 月 15 日重製。參考[牛池灣地方條目](https://zh.wikipedia.org/wiki/%E7%89%9B%E6%B1%A0%E7%81%A3)、[彩虹站街道圖](https://www.mtr.com.hk/archive/en/services/maps/chh.pdf)及原有測量圖幅。新增 32 個落客點，共 39 個。輸入「牛池灣」導航至彩虹站，清水灣道一帶可分別選擇街市、公共圖書館、文娛中心、體育館及消防局。坪石交匯處一樓從匝道進入後沿環路駛離，銀河徑盡頭不作過境掉頭。金碧市場、德望學校等採外圍可往返路邊，目的地標示和的士停靠位置會有步行距離。

彩虹邨保留[分期重建](https://www.info.gov.hk/gia/general/202412/06/P2024120600210.htm)前的彩帶立面，停車場頂設兩個籃球場、兩個小型球場及休息棚。參考[牛池灣鄉歷史照片](https://www.chunghwabook.com.hk/upload/files/2021/09_03/25c1856d30fca96b4a6df09909e24e41.pdf#page=10)及[村內街市與大王宮記述](https://www.wenweipo.com/epaper/view/newsDetail/2037207607961325568.html)呈現舊村，村內廟宇、鋪面、牌坊細部和位置屬示意，並非清拆工程的即時進度。彩雲商場、彩輝邨、曉暉花園、峻弦及豐盛街宿舍依原有地勢及測量輪廓分層處理。[牛池灣公園](https://www.lcsd.gov.hk/tc/parks/ncwp/)的草地與球場、坪石遊樂場的足球場、籃球場和網球場使用獨立平台。場內不設車道。

2026 年 11 月 29 日整理。圖幅接駁鑽石山、新蒲崗及啟德，涵蓋彩虹邨、牛池灣鄉、坪石邨及彩雲邨。街區標籤採用「牛池灣」，地圖保留「彩虹」作搜尋別名，並收錄作為交通接點的坪石邨。新增 207 段車行道路，包括 17 段分層車道。地形及建築按地政總署五米地形、測量高程、正射影像和建築輪廓製作。雙向分隔道路逐條採用 OSM 車行線位，交通方向及轉向另與道路中心線交叉核對。橋面縱坡、淨空及天橋接駁高度按遊戲車身校正。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

彩虹邨的彩色立面及停車場天台球場、坪石邨各色屋邨大樓、彩雲邨的山坡樓群，均疊合測量輪廓。牛池灣市政大廈的街市及文娛中心分層建模，彩虹站保留地面的出入口。聖若瑟安老院採用舊址的拱廊及低層建築意象，牛池灣鄉牌坊設於行人入口，從龍池徑落客。屋邨配色、牌坊位置及造型、歷史建築立面和夜間照明按駕駛視角簡化。[康文署牛池灣文娛中心](https://www.lcsd.gov.hk/tc/ncwcc/aboutus/locationmapandtransportation.html) · [古物諮詢委員會歷史建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/467_Appraisal_En.pdf) · [房委會彩虹邨資料](https://www.housingauthority.gov.hk/mini-site/haar2324/common/flipbook/en/files/basic-html/page73.html)

七個候客位對應運輸署第 109、126、142、173、174、177 及 182 號資料。坪石邨地面站和坪石公共運輸交匯處一樓站各自有出入路線。彩虹邨藍鐘路經金碧樓底層接回太子道東，建築上層在通道上方連續。[運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

## MAXUS MIFA 7 市區純電的士
外觀參考[香港的士經銷商實車圖](https://gracemotor.hk/ev-taxi/mifa7-hk-taxi.webp)，右軚駕駛艙及車身比例參考[MAXUS 香港 MIFA 7](https://www.maxus.com.hk/tc/mifa7/)。原廠列出的車長為 4,907 毫米、車寬 1,885 毫米、車高 1,756 毫米、軸距 2,975 毫米，電動馬達為 180 kW、350 Nm。遊戲模型及儀表畫面為自行繪製。車庫的加速、滑行及制動數值由遊戲物理計算。日租、行李及派單機率為遊戲設定。

## 堅尼地城（香港島）
本地圖採用西寧街、堅彌地城海旁、卑路乍街至皇后大道西交界及南側山坡的範圍。道路、電車軌、行人通道、巴士站及海岸取自 OpenStreetMap。高程使用香港 5 米數碼地形、測量標高點，樓宇按地政總署建築物圖層建立。地面正射影像完整覆蓋本圖幅。資料於 2026-12-01 整理。
魯班先師廟的雙進屋面及門面參考[古物古蹟辦事處](https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_135/index.html)。游泳池的三角形天幕及臨海玻璃立面參考[設計事務所 Farrells](https://farrells.com/project-details/kennedy-town-swimming-pool)。市政大廈、泳池和遊樂場的位置參考[康文署](https://www.lcsd.gov.hk/clpss/en/webApp/Swimming.do?swpId=2)，社區綜合大樓的位置參考[民政事務總署](https://www.had.gov.hk/en/public_services/community_halls_centres.htm/1000)。外牆細節、燈光和站位泊車空間按遊戲尺度簡化。青蓮臺廟宇以山下公共道路為的士落客點。
加多近街、爹核士街、北街候客位根據運輸署市區的士站資料。普通的士站約一成訂單過海。按運輸署站點類別，加多近街、干諾道西188號、治民街、新圍街及紅磡港鐵站南候客位為過海的士站，專派過海單。西隧採用易通行，南行主要收費點設於西九龍入口，北行設於港島入口。遊戲按入口車道定位感應架，顯示屏簡化為的士費率。空車與載客每次通過均從司機餘額扣 HK$25。乘客下車時付還載客期間的隧道費。過海的士站上車或最終目的地與起點同岸可免 HK$25 回程費。跨海傳送按起點至所選的士站的可行車里程，以遊戲參考車資下限報價。最近的可達站免費。[運輸署收費點位置](https://www.td.gov.hk/tc/transport_in_hong_kong/tunnels_and_bridges_n/tvt/index_t.html)

2026-12-15 依照[堅尼地城條目](https://zh.wikipedia.org/wiki/堅尼地城)重製。沿用原有道路、歷史地名和三個的士站，按[港鐵街道圖](https://www.mtr.com.hk/archive/en/services/maps/ket.pdf)核對 A、B、C 出口。電車總站保留吉席街的折返線，核對[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)及[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)站序。新增 30 個路旁落客點，碼頭停在閘外，配水庫遊樂場停在龍華街步道口。沒有將休憩用地開放行車。

[露天泳池和室內弧頂](https://farrells.com/project-details/kennedy-town-swimming-pool)、[科士街石牆樹](https://www.greening.gov.hk/filemanager/greening/en/content_94/hk1_20150202_c.pdf#page=20)、[卑路乍灣海濱木棧道](https://www.discoverhongkong.com/tc/attractions/scenic-victoria-harbour-walk.html)和[觀龍樓](https://www.hkhs.com/tc/housing_archive/id/17)均以街道方向及原圖輪廓為準。立面、樹形、球場、站亭與天幕為簡化模型。士美菲路雙管地道重算兩端坡度，薄扶林道上層及三段行人天橋相應調整，標高只供遊戲使用。

## 石塘咀及港島電車

本次按[石塘咀](https://zh.wikipedia.org/wiki/石塘咀)的街區脈絡重製西祥街至水街一帶。沿用港島地形、路網、建築輪廓與電車線。以[石塘咀體育館](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=1&fid=139)、[街市熟食中心](https://www.wastereduction.gov.hk/zh-hk/recycling-point/shek-tong-tsui-cooked-food-market-470-queens-road-west-shek-tong-tsui)及[太平戲院舊址](https://zh.wikipedia.org/wiki/太平戲院_%28香港%29)核對用途。舊址搜尋導向華明中心。山道天橋底按平日狀態處理，香港大學站 B1、B2 以測繪出口輪廓貼坡重做。海旁參考[漁護署市場資料](https://www.afcd.gov.hk/tc_chi/agriculture/agr_gov/agr_gov_w/agr_gov_w.html)與[建築署海濱長廊設計](https://www.archsd.gov.hk/tc/exhibition/8250_Central_and_Western_District_Promenade_Western_Wholesale_Food_Market_Section.html)，保留三號碼頭吊臂與四號碼頭斜路、梯級。車廠側線停車、店舖、燈光、入口高度與遊樂設施為遊戲化近似。車廠、批發市場及海濱內部不設載客車道。

港島圖幅沿西祥街、西祥街北向東接至水街，兩區共用同一套道路、高程及航拍圖。香港大學站六個出入口、市政大廈、德輔道西的石塘咀電車總站及屈地街車廠按公開圖資定位。干諾道西188號使用運輸署第10號的士站。地形和多層道路按車輪接觸面及淨空擬合。資料於2026年12月7日整理。[港鐵香港大學站位置圖](https://www.mtr.com.hk/archive/en/services/maps/hku.pdf) [運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

雙層電車沿 OSM 的東、西行軌道行駛。西行車可繞爹核士街回到堅尼地城總站，也可經石塘咀支線折返東行。車身、站長室、架空線和停站時間按遊戲尺度簡化，石塘咀路段在水街銜接西營盤。[香港電車東行路線圖](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf) [香港電車西行路線圖](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)

## 港島西區第三段・西營盤

重製範圍參考[西營盤](https://zh.wikipedia.org/wiki/西營盤)。地圖保留高街舊精神病院、舊贊育醫院和正街街市等舊稱。正街街市原址以落閘店面表示，第二街西營盤街市加入紅燈、果菜檔和花葉圖案。桂香街重建範圍保留「麗華樓」搜尋詞，用圍板示意，未推定新樓落成年份。兩處的士均停在公共街道。[食環署街市整合資料](https://www.fehd.gov.hk/sc_chi/legco/2026-27/EEB%28F%29091c.pdf#page=3) · [香港旅遊發展局西營盤街市介紹](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-sai-ying-pun-market.html) · [市建局崇慶里／桂香街項目](https://www.ura.org.hk/tc/project/redevelopment/sung-hing-lane-kwai-heung-street-development-project-c-and-w-005)

沿用測繪樓宇輪廓，另以簡化模型表現正街扶梯上蓋、德輔道西海味店、高陞街藥材舖、佐治五世紀念公園石牆樹、海濱休憩處及中山紀念公園場館。門廊、招牌、店名、燈光、樹木及平台高度經遊戲化處理。第一街 B1、第二街 B2、奇靈里 B3 與 A1、A2、C 站口可分別搜尋，C 口與中西區聖安多尼學校按不同街道安排落客。[正街扶梯工程](https://www.info.gov.hk/gia/general/200906/26/P200906260208.htm) · [中西區聖安多尼學校地址](https://www.cwsa.edu.hk/site/view?name=聯絡我們)

水街兩側共用同一套行車節點、街景和五米地形。北段覆蓋德輔道西、干諾道西及海旁，南段包括第一街、第二街、第三街、高街和般咸道，邊緣延至磅巷石級的公路落客點。正街扶梯和磅巷石級列入行人設施。第一街候客灣使用運輸署第15號的士站。西隧匝道連接西九龍、干諾道西及林士街天橋。道路標高以地政總署五米數碼地形為底，斜路及高架匯合處按遊戲車輪接觸面擬合。[OpenStreetMap](https://www.openstreetmap.org/copyright) · [地政總署數碼地形模型](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

西營盤站六個出口按港鐵街道圖核對。電車沿德輔道西經水街、西邊街及東邊街，向東延至皇后街附近的圖幅邊界。服務在區外續行，保留堅尼地城和石塘咀兩個實際折返圈。[港鐵西營盤站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/syp.pdf) · [香港電車路線圖](https://www.hktramways.com/en/interactive-map/)

西區社區中心及附屬醫局、舊精神病院花崗石拱廊、英皇書院、救恩堂與其他具名建築，以測繪輪廓、屋頂標高及臨街外觀簡化建模。東邊街的舊華人精神病院與高街社區綜合大樓分別定位。英皇書院的轉角入口有弧形柱廊，般咸道官立小學的中央樓梯與遮陽線腳依現存校舍簡化。[古蹟辦般咸道校舍評估](https://www.amo.gov.hk/filemanager/amo/common/form/dminfo/DM127_Related_Information_En.pdf) 高陞街藥材舖使用虛構招牌。[古物古蹟辦事處西區文物徑](https://www.amo.gov.hk/filemanager/amo/common/download-area/pamphlet/Western-district-and-the-Peak_202001.pdf) · [高街舊精神病院立面](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_111/index.html) · [東邊街舊華人精神病院](https://www.amo.gov.hk/tc/heritage-trails/cw-trails/western/section-b/b19/index.html) · [英皇書院](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_101/index.html)


## 西環海旁及三區接駁

西環採用堅尼地城、石塘咀及西營盤的合稱。地圖可搜尋西環與 Western District，出車地圖列出三區的五個的士站。域多利道西端延至西環鐘聲泳棚入口。泳棚沿實際梯路接至海岸木橋，木橋、棚屋尺寸和近岸高度按遊戲尺度估算。[環島遊徑](https://www.roundislandtrail.gov.hk/en/exploring-the-trail/route-suggestions/mount-davis-historic-walk)

西區公眾貨物裝卸區按岸線及作業區輪廓布置泊位貨物，的士停在東閘外的道路。港島西廢物轉運站沿西寧街落客。西港中心保留實測基座及塔身，窗帶和頂部玻璃構造依照片簡化。東華痘局拱門及奠基石按西寧街巴士總站旁的歷史展示位置復原。區議會在 2025 年仍討論重置安排。[海事處泊位圖](https://www.mardep.gov.hk/filemanager/en/share/pub-services/pdf/pcwa_west.pdf) · [環保署轉運站](https://www.epd.gov.hk/epd/tc_chi/environmentinhk/waste/prob_solutions/msw_iwts.html) · [香港大學西港中心照片](https://arthistory.hku.hk/HKinTransition/image_detail.php?id=3216) · [古蹟辦文物名冊](https://www.amo.gov.hk/filemanager/amo/common/form/build_hia_government_historic_sites.pdf) · [中西區區議會會議紀錄](https://www.districtcouncils.gov.hk/central/doc/2024_2027/tc/committee_meetings_minutes/cicrc/20250403_CICRC_8_Mins_2025.pdf)

兩條常規電車線分別在堅尼地城和石塘咀折返，另有電車沿測繪支線駛入屈地街車廠，停留後沿出廠線返回東行路軌。班次及車廠停留時間為遊戲設定。[香港電車路線圖](https://www.hktramways.com/en/interactive-map/) · [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)


## 上環、港澳碼頭及西港城電車總站

港島圖幅向東接通上環。連續街網由威利麻街接入德輔道與皇后大道，經文咸東西街、永樂街、蘇杭街至林士街及永吉街一帶。海旁包括信德中心與港澳碼頭，南面沿荷李活道、堅道和羅便臣道收錄通往山坡的街道。摩羅上街古玩市集的車行落客點取樂古道。店舖的門面、商號及照明為遊戲重建。[OpenStreetMap](https://www.openstreetmap.org/copyright) · [地政總署空間數據共享平台](https://portal.csdi.gov.hk/)

皇后街、林士街和港澳碼頭三個普通市區的士站接入出車地圖及派單系統。港澳碼頭站定位於中港道可駛入的候客位，與運輸署點位相距約 33 米。中港道穿過裙樓的地面車道按入口標高整平，保留頭頂的商場樓層。地面坡度、橋底淨空、車站港灣及轉彎半徑按遊戲車身調整。[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)

雙向電車沿德輔道西接德輔道中，西港城終點服務走自己的道岔及站台，西行過站車繼續開往西環。港鐵上環站按站圖標示 A1、A2、B、C、D、E1 至 E5。遊戲內班距與停站時間經過簡化。[香港電車路線圖](https://www.hktramways.com/en/interactive-map/) · [港鐵上環站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/shw.pdf)

西港城以紅磚拱窗、淺色石帶及轉角塔樓呈現。文武廟、列聖宮及公所各用其測繪輪廓和屋脊。信德中心保留雙塔和紅色窗帶，渡輪客運建築沿測繪泊位伸出水面。窗格、屋頂細件及停機坪標記為近似外觀。[古蹟辦西港城](https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_42/index.html) · [古蹟辦文武廟建築群](https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_96/index.html) · [信德集團](https://www.shuntakgroup.com/en/business/property/portfolio/1045)

新紀元廣場、中遠大廈、無限極廣場、永安中心、上環市政大廈、荷李活商業中心及帝后華庭採用地政總署建築輪廓及樓層標高。荷李活道 263 號採用「荷李活道一尚酒店」名稱，地圖保留舊稱「中環麗柏酒店」。[旅發局酒店名單](https://www.discoverhongkong.com/content/dam/dhk/intl/deals/summer-chill-pass/hotel-list-entc.pdf) · [差餉物業估價署昔日物業資料](https://www.rvd.gov.hk/doc/tc/urban_201204.pdf)

## 中環、交易廣場及中環碼頭

本次圖幅沿德輔道中、干諾道中和皇后大道中接上環，海旁包括中環二至八號碼頭；南面沿荷李活道、己連拿利、上亞厘畢道至動植物公園，東面做到紅棉路西側的公共道路。中環軍營大廈以海旁遠景外形呈現。道路、碼頭、建築底面和公園水池按 OSM、地政總署建築物和地面測量資料定位。高架交會處及地下車道標高按遊戲車寬和淨空擬合。[OpenStreetMap](https://www.openstreetmap.org/copyright) · [空間數據共享平台](https://portal.csdi.gov.hk/)

林士街天橋東行往民寶街出口沿用中環及灣仔繞道的四段共用高架，再沿匝道落到地面。方向及分岔按原路網保留。[運輸署行車安排說明](https://www.td.gov.hk/tc/publications_and_press_releases/press_releases/transport_department/index_id_3138.html)

八個普通市區的士站包括二號、六號及天星碼頭，遮打道、畢打街、愛丁堡廣場、港景街及山頂纜車站。中環與香港站採用各自的站名和出口。電車沿德輔道中雙向銜接西港城，延至美利道一帶。區內階梯、花園和商場目的地取鄰近可行車街道上落客。[運輸署的士站](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7) · [中環站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/cen.pdf) · [香港站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/hok.pdf) · [香港電車路線圖](https://www.hktramways.com/en/interactive-map/)

國金兩座大廈按各自的測繪輪廓收窄塔冠。滙豐總行保留通透地面及懸掛桁架，中銀大廈以三角體、斜撐、雙桅杆呈現，怡和大廈按樓面布置圓窗。交易廣場、渣打銀行、中環中心和碼頭鐘樓各有獨立輪廓。終審法院設柱廊、拱窗和圓頂，聖約翰座堂設鐘塔及坡屋頂，中環街市保留連續窗帶。皇后像廣場的水池和昃臣爵士銅像、遮打花園、海旁摩天輪及蘭桂坊地舖均接入街景分塊和晝夜照明。窗數、店面、雕像及夜間燈光作了簡化。[滙豐總行](https://www.about.hsbc.com.hk/news-and-media/the-fourth-generation-hsbc-main-building-marks-40th-anniversary) · [終審法院大樓](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=The+Court+of+Final+Appeal+Building) · [中環街市](https://www.centralmarket.hk/en/history-timeline) · [聖約翰座堂](https://www.stjohnscathedral.org.hk/Page.aspx?id=294) · [皇后像廣場](https://www.amo.gov.hk/en/heritage-trails/cw-trails/central/section-a/central-a2/index.html)

## 港島西至中環主幹道核查

干諾道西天橋跨過東邊街北，西隧上環出口接地面道路，中區出口接高架道路。街區地圖按高架層數繪製，中環及灣仔繞道已經接通。的士可循林士街天橋東行到民寶街。香港站民祥街的單向落客通道亦已接回其出入口。[運輸署西區至中區分流圖](https://www.td.gov.hk/filemanager/tc/content_4926/route_3_eb_to_admiralty_and_mid-levels_areas.pdf) · [港鐵香港站位置圖](https://www.mtr.com.hk/archive/en/services/layouts/hok.pdf)

德輔道中及相連路段的專營巴士車道按原來線位及方向鋪設。遊戲以固定的專線時段處理，的士導航避開這些車道。現實部分路段另有夜間或假日安排。[運輸署就德輔道中西行專線的回覆](https://www.districtcouncils.gov.hk/central/doc/2016_2019/en/committee_meetings_doc/tts/13803/20180920_TTC_Paper_88_2018_Annex_I.pdf)

以運輸署道路中心線約每十米取樣，比對本地圖主幹道的位置與走向。由遊戲查官方線位，6,520 個樣點中有 6,492 個在十米內且走向相近。反向由官方查遊戲，干諾道中、西為 1,236／1,252，德輔道中、西為 467／480，皇后大道中、西為 386／387。這些數字是平面線位的核對結果。另以原始 OSM 節點及方向標記核對 1,131 個共用節點，並以遊戲駕駛測試核對指定出口、單行回程及橋底橫街。範圍止於現有港島地圖邊界，個別大廈車道內部的通行權仍待核實。[運輸署道路中心線](https://data.gov.hk/en-data/dataset/hk-td-tis_15-road-network-v2/resource/ba03cd75-7702-4525-a22c-2b366d513ec8)

## 金鐘及添馬海旁

2026 年 12 月 8 日整合。街區以紅棉路、軍器廠街、堅尼地道為界，並收錄夏慤道以北的添馬海旁。金鐘道、夏慤道、正義道及柏暉徑接回中環既有車道。道路按 OSM 有向節點及轉向限制連接，另對照運輸署道路中心線。路面標高結合五米地形與橋頭接點推算。站口按港鐵街道圖及 OSM 定位。[港鐵金鐘站街道圖](https://www.mtr.com.hk/archive/en/services/maps/adm.pdf)

德立街的金鐘站一、二號位使用兩條獨立的士通道；龍匯道站設在中信大廈外西行路旁。太古廣場上落客取正義道接駁的柏暉徑四樓平台。金鐘道電車接續中環東、西行軌道，往灣仔方向延至本版圖界。行人天橋、港鐵出入口及商場平台各按樓層處理。[太古廣場交通資料](https://www.pacificplace.com.hk/zh-hk/locationandparking) · [香港電車東行線](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf) · [香港電車西行線](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)

力寶中心以兩座八角形塔樓及錯層外凸玻璃表現，遠東金融中心採金色窗帶，添馬政府總部保留中央開口。立法會綜合大樓、高等法院及霍士傑溫室使用簡化外觀，其他商廈及歷史建築按測繪輪廓及頂部標高建模。太古廣場的立面、天橋及平台樓層高度屬遊戲近似值。[香港公園](https://hkp.lcsd.gov.hk/en) · [添馬公園](https://www.lcsd.gov.hk/en/parks/tp/) · [立法會建築資料](https://www.legco.gov.hk/en/about-legco/history-art-and-architecture.html)

## 青洲與小青洲

兩島各自沿用 OpenStreetMap 的閉合海岸線，中間保留約 118 米寬的水道（遊戲岸線最短距離）。地形從地政總署五米數碼地形模型取樣，遊戲網格間距七米，岸邊八米內平滑銜接遊戲海面。山坡的植被與裸岩色彩為近似表現。地圖可分別搜尋「青洲」和「小青洲」，也接受「青州」、「小青州」及兩島英文名稱。[OpenStreetMap 青洲](https://www.openstreetmap.org/relation/16171714) · [OpenStreetMap 小青洲](https://www.openstreetmap.org/relation/16171715) · [地政總署數碼地形模型](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html)

## 中西區半山

可駕駛範圍從薄扶林道、般咸道向東，接干德道、羅便臣道、馬己仙峽道、麥當勞道、梅道及寶雲道的行車段。西半山與中半山沿用同一個港島路網，從西營盤、中環及金鐘既有的士站上山。姻緣石及藍塘道位於本圖以東，司徒拔道以東的住宅區留待灣仔區擴圖。[香港政府地理資訊地圖](https://www.map.gov.hk/gm/) · [香港地方誌・姻緣石](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Lovers%27+Rock)

道路走向與單行方向取自 OpenStreetMap，另比對運輸署道路中心線。地形採用地政總署數碼地形模型及正射影像，房屋採用建築物輪廓及標高。己連拿利附近的疊層步道、波老道橋及羅便臣道合流處按遊戲車寬及淨空校正，垂直尺寸為近似。地圖目的地使用可駛抵的道路。些利街的扶梯及寶雲道限制車輛的步行段保留為行人設施。[運輸署半山自動扶梯資料](https://www.td.gov.hk/en/transport_in_hong_kong/pedestrians/hillside_escalator/) · [香港空間數據共享平台](https://portal.csdi.gov.hk/)

香港大學本部大樓、甘棠第、舊英童學校及堅道明愛大廈等按原址製作。明愛徐誠斌學院標示堅道舊址。香港大學鐘樓、教堂十字形屋頂和歷史建築立面均作簡化。山頂纜車屬獨立鐵路，用軌道和中途站牌表示；街頭雙層電車沿現有北岸走廊行駛。[古蹟辦港大文物徑](https://www.amo.gov.hk/tc/heritage-trails/hku-heritage-sights-and-sites/hku-heritage/index.html) · [古蹟辦甘棠第](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_98/index.html) · [山頂纜車路線](https://www.td.gov.hk/filemanager/en/content_13/peaktram_e.pdf) · [香港電車路線圖](https://www.hktramways.com/tc/interactive-map)

## 中西區山嶺及上環舊街

青洲及小青洲只展示地形。摩星嶺、沙灣坳、龍虎山、西高山、太平山、爐峰峽、歌賦山、奇力山與半山共用港島路網。上環的太平山區與太平山頂分開標示。蘇豪區、太平山街和普慶坊的商舖外觀為遊戲創作。

山頂公共交通總站在山頂廣場下層，與中環的山頂纜車站分開。山徑目的地會引導至鄰近的可行車道路。山頂纜車以軌道及站牌表示。山坡、橋底、總站高度及建築外觀經簡化。[山頂凌霄閣](https://www.thepeak.com.hk/zh-hant/the-peak-experience/the-peak-tower-overview) · [龍虎山郊野公園](https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_lfs/cou_vis_cou_lfs.html) · [山頂環迴步行徑](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-peak-circle-walk.html)

圖資沿用 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)、香港特別行政區政府地政總署數碼地形模型、正射影像及建築物資料、運輸署道路網及[的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)。

山頂及奇力山以南的遠景，依地政總署地形模型簡化，供遠望時銜接山坡。可駕駛範圍以上落客點和遊戲道路為準。

## 灣仔 · Wan Chai

本版由軍器廠街連接金鐘，沿告士打道、軒尼詩道、莊士敦道及皇后大道東延伸至堅拿道一帶。北至會展新翼及灣仔海濱，南至寶雲道步道一帶。以[開放街圖](https://www.openstreetmap.org/copyright)的路段、通行限制、單行方向、行人徑及軌道為基礎，疊合地政總署正射影像、五米地形、建築物輪廓及高度，對照[政府地圖](https://www.map.gov.hk/gm/)及運輸署道路中心線。相較上一版，港島淨增 921 段道路、1,714 個建築體塊及 457 段步行路徑。分層道路及切開的裙樓分段計算。

- [會展交通圖](https://www.hkcec.com/en/node/36)及[場館導覽](https://www.hkcec.com/en/virtual-tour)用於核對博覽道與上蓋。會展站的士通道可單向駛入，巴士月台及禁行路不派單。紅隧及中環及灣仔繞道已通車，香港仔隧道尚未開放。
- [運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)提供 10 個站點。港灣道及駱克道東、西三站按過海站處理，另有堅尼地道、會展站、博覽道、史釗域道、崇德街、譚臣道及杜老誌道七個普通站。上落客點按可停靠一側和車身淨空調整。41 個具名目的地包括前往步行街及山徑的路旁入口。
- 香港電車沿金鐘道、軒尼詩道及莊士敦道延伸至堅拿道一帶。依照[東行路線圖](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)及[西行路線圖](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)加入東行 39E 至 49E、西行 50W 至 60W，共 12 個停靠點。東端是本版圖界，沒有增設虛構的灣仔電車總站。
- 遠近景共用測繪位置。會展新翼、[中環廣場](https://www.centralplaza.com.hk/)、合和中心、金紫荊雕塑及運動場以簡化幾何表現。中環廣場頂部色帶為夜景裝飾。舊街參考[藍屋建築群](https://www.heritage.gov.hk/filemanager/heritage/en/content_3/Batch%20II.pdf)、[灣仔玉虛宮](https://www.amo.gov.hk/filemanager/amo/common/form/dminfo/DM122_Related_Information_Chi.pdf)及[古蹟資料](https://www.amo.gov.hk/filemanager/amo/common/form/list_government-owned_DM_open.pdf)。藍屋、和昌大押、舊郵政局等依遊戲坡面調整地坪及簷高。街舖和招牌屬示意。未重建已拆卸的同德押，虎豹別墅在東界外。
- 主幹道以 tools/check_island_arterials.py 比對方向、共用節點、距離和切線。10 米內的匹配數包括告士打道 574/576、莊士敦道 186/186、軒尼詩道 287/300。部分短轉向、中央分隔及博覽道中西端迴旋處兩套資料的中心線有偏差。寶雲道步行段不作的士路線。天橋、匝道和會展通道按行車需要調整標高及闊度。tools/check_central_drives.cjs 核對各目的地與金鐘的雙向導航，並以遊戲操控及碰撞程式試駛 20 條指定路線。

## 東角 · East Point

- 從堅拿道接駁灣仔，向北沿告士打道至維園道，向東到怡和街電車回環，向南納入禮頓道、利園和時代廣場一帶。搜尋亦接受「鵝頭嘴」及「銅鑼灣」。街廓沿用 [OpenStreetMap](https://www.openstreetmap.org/copyright) 和[地政總署](https://www.map.gov.hk/)資料，按已開放範圍裁切，東界止於清風街一帶的多層交匯處以西。路面、匝道和行人天橋標高按地形及淨空推算。
- 依[運輸署行人環境改善計劃](https://www.td.gov.hk/mini_site/atd/2025/tc/section8.html)保留百德新街南端、羅素街部分路段及渣甸坊的步行通道。東角道及相連的駱克道、記利佐治街部分時間行人專用區固定採用步行時段。的士前往東角道在怡和街口停靠。
- [的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)涵蓋恩平道、謝斐道、駱克道、百德新街南北、羅素街和時代廣場。謝斐道、百德新街北和羅素街為過海站。羅素街站於中午十二時至翌晨六時前開放候客。時代廣場及羅素街分設於相對的路邊，省略室內車道。
- 對照香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)和[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)路線，新增 51E、53E、55E、57E、48W、46W、44W、42W 及銅鑼灣總站。堅尼地城往返銅鑼灣的車次沿怡和街回環調頭，站台及班距經簡化。
- 東角首版的 26 個上落客地點包括 18 處商場及百貨、5 間酒店、港鐵站、電車總站及東角道口。商場裙樓和店面參考[崇光](https://www.sogo.com.hk/tc/shop/cwb)、[利園區](https://www.leegardens.com.hk/at-the-heart-of-hong-kong-island.aspx)、[希慎廣場](https://www.hysan.com.hk/portfolio/hysan-place/)及[時代廣場](https://timessquare.com.hk/access-and-hour/)。[崇光外牆屏幕](https://www.cvision.com.hk/)以原創維港日落圖代替影片。外觀、櫥窗、招牌及夜間燈光為遊戲化近似，未還原商場內部。
- 比對運輸署中心線，東角道 6 個樣點均落在步行通道，百德新街 39 點中 33 點對應車路、6 點對應步行通道。以 10 米及切線方向檢查，告士打道連灣仔段 832/835、怡和街 65/66、維園道 358/359、禮頓道 148/150。未通過的 7 點距最近車路 0.5 至 6.5 米，差異在切線方向，包括禮頓道與波斯富街一帶兩段不足十米的短線。另以雙向導航檢查 26 處地點及模擬試駛 22 條東角路線。

### 時代廣場及道路淨空（2026-12-13）

- 沿用地政總署樓宇輪廓及頂部標高，入口與露天廣場參考[香港旅遊發展局街景](https://www.discoverhongkong.com/content/dam/dhk/data/poi/media/t/times-square/times-square-01.jpg)、[入口近照](https://www.bring-you.info/imgs/2025/02/Hong-Kong-Times-Square-1.jpg)、[商場介紹](https://timessquare.com.hk/about-us/)及玩家提供的街角夜景。石材、拱窗、扶梯、柱廊、台階、圓紋鋪面和花槽均按照片估算，櫥窗及廣告為原創示意。街角鐘屏跟隨遊戲時間，直幅屏幕採用靜態圖案。
- 高架按同高路面和分流方向裁去重疊護欄及黃線。植樹時檢查地道橫斷面、樹冠和樹幹的垂直範圍。保持行車方向、路線及兩岸收費規則不變。

### 銅鑼灣、維園與天后（2026-12-14）

- 延用 [OpenStreetMap](https://www.openstreetmap.org/copyright) 道路、單行及轉向關係與[地政總署地圖](https://www.map.gov.hk/)地形、影像和樓宇輪廓。保留東角的商場和電車總站，東接高士威道、英皇道、電氣道、興發街及銅鑼灣道。北緣多取一段油街供單行車流回轉，北角街區及香港仔隧道尚未完整開放。
- 依[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)加入電氣道、琉璃街、銅鑼灣道、威非路道，琉璃街專派過海訂單。車位按可停靠路邊微調。天后站 A1、A2、B 出入口屬街景。避風塘、公園和步行商場的落客點設於附近車路。
- 電車核對香港電車[東行線](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)和[西行線](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)。經怡和街及高士威道往英皇道，東行增興發街、永興街、木星街，西行增木星街、琉璃街、留仙街。木星街為本次模擬邊界，班次和班距已簡化。
- 參考[中央圖書館](https://www2.hkpl.gov.hk/tc/about-us/HKCL/intro.html)、[天后古廟](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_15/index.html)、[維園網球場](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=15&ftid=42)及[避風塘](https://www.news.gov.hk/chi/2026/01/20260111/20260111_105405_578.html)。圖書館大拱窗、前庭地球儀、廟宇瓦頂、泳池、看台及防波堤為簡化模型，立面細節、部分高度、船隻款式及泊位為估算。街景行人靜止。
- 商場參考[利園區地址](https://www.leegardens.com.hk/at-the-heart-of-hong-kong-island.aspx?lang=zh-HK)和[金百利](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-island-beverley.html)。保留利園一期，加入二、三、五、六期。未找到獨立四期或 THICK OF IT 的可靠地址，沒有另設落客點。

## 紅隧、九龍西過海站與 4 號幹線（2026 年 12 月 14 日）

- 紅磡海底隧道雙向通往港島，兩個方向的易通行感應架設於紅磡一側。隧道線形依 OpenStreetMap，斜度、洞口和感應架位置按遊戲車道擬合。[運輸署隧道資料](https://www.td.gov.hk/tc/transport_in_hong_kong/tunnels_and_bridges_n/location_map/index.html) · [收費點位置](https://www.td.gov.hk/tc/transport_in_hong_kong/tunnels_and_bridges_n/tvt/index.html)
- [運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)第 143、151、190 號過海站分別在奧海城二期櫻桃街、維港灣海帆道及[西九龍站 B2 層](https://www.highspeed.mtr.com.hk/res/pdf/WEK-station-layout-G.pdf)。普通站與過海站共用的上客區按可停靠空間分設候客位，可在地圖切換。
- 過海站專派過海單，導航按行車路線選隧道。紅隧及西隧每次通過扣 HK$25，空車及探索模式同樣扣款。載客送達時乘客補回實付隧道費。普通站上車並於對岸下車，另收 HK$25 回程費。[運輸署的士收費表](https://www.td.gov.hk/tc/transport_in_hong_kong/public_transport/taxi/taxi_fare_of_hong_kong/index.html)
- 4 號幹線由林士街天橋經中環及灣仔繞道至北角接駁處，保留灣仔及銅鑼灣一帶出入口。東區走廊跨避風塘路段雙向銜接維園道，北角以東未開放。在東行線地圖邊界停車可選擇返回西行線，保留訂單及里程。繞道與紅隧分層通過，繞道不收過海費。[運輸署繞道行車圖](https://www.td.gov.hk/tc/cwb/index.html) · [路政署工程簡介](https://www.hyd.gov.hk/tc/information_corner/hyd_factsheets/doc/C_bypass.pdf)

## 大坑（2026-12-14）

- 按[大坑](https://zh.wikipedia.org/wiki/%E5%A4%A7%E5%9D%91_%28%E9%A6%99%E6%B8%AF%29)的舊村、山腰住宅與周邊街道分區。由銅鑼灣道接入浣紗街、書館街、新村街一帶，山路包括大坑道、大坑徑、春暉道、勵德邨道和怡景道。南端停於大坑道與大坑徑的分岔，東北經雲景道連接天后廟道。未開放白建時道一帶或整個渣甸山。
- 道路採用 [OpenStreetMap 貢獻者資料](https://www.openstreetmap.org/copyright)，另以[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)核對。建築採用[地政總署建築物資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)。以地形及道路高程推算坡道、嘉寧徑短隧道、屋苑平台與古建築基座。山腰部分綠化、店舖及夜景燈光由程式生成。
- 參考[書館街 12 號舊孔聖義學](https://www.heritage.gov.hk/en/about-us/revitalisation-scheme/tai-hang-fire-dragon-heritage-centre/index.html)、[華人廟宇委員會的蓮花宮介紹](https://www.ctc.org.hk/temple/%E5%A4%A7%E5%9D%91%E8%93%AE%E8%8A%B1%E5%AE%AE/)、[虎豹別墅資料冊](https://www.heritage.gov.hk/filemanager/heritage/tc/content_135/Haw_Par_Mansion_Resource_Kit_chi.pdf)和[房協勵德邨資料](https://www.hkhs.com/tc/housing_archive/id/22)，重現外觀輪廓與街道視角。部分地標共用簡化立面，未製作室內。行人保持靜止。
- [運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)第 83 號設於大坑道真光中學外，遊戲內每日 07:00–10:00、16:00–19:00 可候客。其他時段可出車、休息及換車。舊村共用原有第 87 號銅鑼灣道站。33 處地點可用於搜尋、導航和落客。對照香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)及[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)路線圖，保留高士威道走線，不鋪軌上大坑道。

## 渣甸山及跑馬地（2026-12-14）

- 依[渣甸山](https://zh.wikipedia.org/wiki/%E6%B8%A3%E7%94%B8%E5%B1%B1)及[跑馬地](https://zh.wikipedia.org/wiki/%E8%B7%91%E9%A6%AC%E5%9C%B0)分開標示山頂、山腰住宅區和黃泥涌谷地。白建時道、睦誠道、畢拉山道接大坑道。山頂只供辨認，金督馳馬徑在畢拉山道口落客。香港仔隧道及南區不在本次開放範圍。
- 道路、轉向、球場及[馬場內外圈](https://www.openstreetmap.org/relation/8049450)採用 [OpenStreetMap 貢獻者資料](https://www.openstreetmap.org/copyright)。以[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)、[地政總署地形及影像](https://www.map.gov.hk/)和[樓宇輪廓](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)輔助定位。看台入口參考[香港賽馬會交通指南](https://member.hkjc.com/member/chinese/about-membership/driving-and-parking/happy-valley-racecourse.aspx?e=map-entrance-E)。看台分層、跑道寬度、場燈、坡道及住宅立面為遊戲近似。
- [運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)第 86 號設於載德街友誼大廈旁。渣甸山未另設虛構站。依香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)和[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)線路核對跑馬地支線及總站。電車按現有遊戲邊界折返，班次與候車時間為模擬值，渣甸山不鋪電車軌。

## 灣仔區海旁、街市、運動場與山峽（2026-12-14）

- [奇力島](https://zh.wikipedia.org/wiki/%E5%A5%87%E5%8A%9B%E5%B3%B6)沿用填海後的岸線。依[香港遊艇會交通資料](https://www.rhkyc.org.hk/club-facilities/about/three-clubhouses)在鴻興道設路口落客點。會所與臨街建築分開建模，會員泊車範圍不作捷徑。
- [鵝頸](https://zh.wikipedia.org/wiki/%E9%B5%9D%E9%A0%B8)依[食環署街市資料](https://www.fehd.gov.hk/tc_chi/events/new_tidy_market/bookletc%28text%29.pdf)及地政總署建築輪廓分開寶靈頓道兩座街市。以[摩理臣山](https://zh.wikipedia.org/wiki/%E6%91%A9%E7%90%86%E8%87%A3%E5%B1%B1)現有愛群道、[游泳池](https://www.lcsd.gov.hk/clpss/tc/webApp/Swimming.do?dist=loc2)和學院為準，未重造舊山頭。
- [禮頓山](https://zh.wikipedia.org/wiki/%E7%A6%AE%E9%A0%93%E5%B1%B1)沿用住宅群，補[社區會堂](https://www.had.gov.hk/chs/public_services/community_halls_centres.htm)及臨街基座。加路連山按[南華體育會](https://scaa.org.hk/contacts/)地址及場地安排，[掃桿埔](https://zh.wikipedia.org/wiki/%E6%8E%83%E6%A1%BF%E5%9F%94)沿用[香港大球場](https://www.lcsd.gov.hk/tc/stadium/hks/locations-directions.html)，加上奧運大樓、運動場及東華東院。
- 依[地政總署灣仔峽及跑馬地地圖](https://www.landsd.gov.hk/doc/en/mapping/ehkg/MapPages/GeoPDF/HK11_WanChaiGap_HappyValley.pdf)接續司徒拔道、甘道、中峽道和金馬麟山道。[灣仔峽](https://zh.wikipedia.org/wiki/%E7%81%A3%E4%BB%94%E5%B3%BD)設公園與[警隊博物館](https://www.police.gov.hk/museum/sc/faq.html)。[金馬倫山](https://www.landsd.gov.hk/doc/en/mapping/ehkg/MapPages/GeoPDF/SS07_HongKongIsland.pdf)山頂只作地圖景點，布力徑不設跨山汽車通道。
- [黃泥涌峽](https://zh.wikipedia.org/wiki/%E9%BB%83%E6%B3%A5%E6%B6%8C%E5%B3%BD)接通黃泥涌峽道與大潭水塘道，加入[香港網球中心](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?ftid=50)、香港木球會及[黃泥涌水塘公園](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=780)。水面依 OSM 外形和地形近似整平，保留道路坡度。深水灣道及淺水灣道只建峽口接駁段。
- 道路、岸線、步道及場地形狀依 [OpenStreetMap](https://www.openstreetmap.org/copyright) 與香港政府地圖資料。新增 22 個路旁目的地，沿用[運輸署的士站](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)，依[電車東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)及[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)圖保留跑馬地支線。招牌、樓面、入口高度、樹木、燈光及可停車位置均為遊戲近似。

## 九龍灣（2026-12-14）

- 以[九龍灣主要建築](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E7%81%A3#%E4%B8%BB%E8%A6%81%E5%BB%BA%E7%AF%89)為核對清單。住宅包括德福花園、啟業邨、啟泰苑、麗晶花園、宏緻苑和盛緻苑。[房委會](https://hos.housingauthority.gov.hk/mini-site/ssewfc/tc/index.html)已列出盛緻苑的佔用文件日期。前高銀金融國際中心沿用[太豐匯](https://www.emsd.gov.hk/beeo/tc/register/search_stageone.php)現名，保留舊名搜尋。已拆卸的展貿中心、未命名屋苑與擬建學校不設營運目的地。
- [MegaBox 建築介紹](https://www.building.hk/feature/2008_0229megabox.pdf)與[零碳天地](https://zcp.cic.hk/zh-hk/location)供外觀與方位參考。商場圓窗、雙塔、光伏屋面、德福廣場車站及[九龍灣運動場](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=6&ftid=38)跑道採簡化造型。學校、政府及商業樓宇按實測輪廓及高度分組建模。室內店舖及場地施工狀態未逐項模擬。
- 道路、行人橋、巴士站、出入口及運動場地來自 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)。使用[地政總署建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、既有啟德航拍與高程點、數碼地形模型，對照[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)。宏開道南段按底圖施工標記保留繞行，東南接觀塘的道路止於遊戲邊界。
- [運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)對應德福廣場、啟樂街、臨興街、臨樂街、宏照道、宏光道、宏泰道和麗晶花園八個站，停靠位置按車身淨空微調。德福廣場的士站在平台，商場送客點在地面兆業街。

## 尖沙咀及尖沙咀東重製

- 以[尖沙咀條目](https://zh.wikipedia.org/wiki/%E5%B0%96%E6%B2%99%E5%92%80)核對文化設施、商場、酒店及歷史建築，再用本地 OSM 及地政總署建築分件定位。沿用原有道路、岸線、碰撞輪廓及七個早期導航點。尖東的行車地區名稱按漆咸道南、梳士巴利道及紅磡站前一帶近似分界。47 個新增目的地指向附近可行車街道，並非店門坐標。
- [尖沙咀中心及帝國中心](https://www.discoverhongkong.cn/place-to-go/travel.guide-tsim-sha-tsui-centre-and-empire-centre.html)參考海旁餐飲及節慶燈飾。夜間顯示原創帆船、煙花圖案，沒有串流影片或逐幀更新。酒店入口參考[帝苑酒店](https://www.rghk.com.hk/en/location-contact-us.php)。[市政局百周年紀念花園](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=524)兩處水池依 OSM 水面和噴泉點布置，水柱為靜態幾何。參考[香港歷史博物館](https://hk.history.museum/tc/web/mh/about-us/introduction.html)處理與科學館毗鄰的庭院。
- 西部參考[中港城金色幕牆](https://www.hkexnews.hk/listedco/listconews/sehk/2023/0928/2023092801472.pdf#page=38)、[1881 Heritage 建築群](https://www.1881heritage.com/about.php)及 [KPF 的 K11 MUSEA 設計](https://www.kpf.com/project/k11-musea)。重製覆蓋 90 個建築分件 ID 及 23 個開放式上蓋，另在原有鐘樓、香港文化中心、半島酒店、重慶大廈和 K11 MUSEA 模型上加細節。立面、店名、燈光、花槽與廣場台階均為遊戲化近似。上蓋以相鄰地面高度推算柱距及簷高。
- 按[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)加入廣東道近海防道、麼地廣場帝苑酒店外、科學館廣場及天文臺道四個過海站。第 192、195、196、208 號站位按遊戲車道及候客淨空調整，保留現有過海派單、收費及免回程費規則。

## 佐敦及官涌 · 2026-12-14

- 依照[佐敦條目](https://zh.wikipedia.org/wiki/%E4%BD%90%E6%95%A6)列出的 19 處地點，重做佐敦道、彌敦道交界、白加士街、吳松街及官涌一帶。文華新村、中港薈與香港童軍中心、戲曲中心納入鄰區接駁。伊利沙伯醫院、槍會山軍營外圍、九龍公園及廟街沿用已有場景。沿用本地地政總署樓宇輪廓、高程與 © OpenStreetMap contributors 的道路及商舖位置。
- [港鐵佐敦站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/jor.pdf)及[站內圖](https://www.mtr.com.hk/archive/en/services/layouts/jor.pdf)用於核對附近設施、出口及英文名。出口標誌與地面構築物按可見街面調整，沒有站內空間。新增目的地選取鄰近可行車街道，部分須步行到入口。
- [古物古蹟辦事處](https://www.amo.gov.hk/tc/historic-buildings/monuments/kowloon/monuments_116/index.html)記錄的九龍佑寧堂紅磚、尖拱、瓦頂與塔樓，[油尖旺區議會公園入口相片](https://www.districtcouncils.gov.hk/ytm/doc/2012_2015/tc/committee_meetings_doc/TTC/2975/YTM_TTC_2012_43_TC.pdf#page=13)、[裕華國貨](https://www.discoverhongkong.com/tc/travel-guide/qts/shops-results/shops-details.id2162.%E8%A3%95%E8%8F%AF.html)、[九龍木球會](https://kcc.org.hk/contact-us/)、[佐敦道官立小學](https://www.jrgps.edu.hk/)和[德信學校](https://www.taksun.edu.hk/)作為造型或地址參考。遊戲內入口、招牌、窗格、球場及夜燈為簡化設計，部分街舖為虛構。

## 油麻地 · 2026-12-14

- 依[油麻地條目](https://zh.wikipedia.org/wiki/%E6%B2%B9%E9%BA%BB%E5%9C%B0)整理登打士街至西貢街一帶的商舖、街市、歷史建築、醫院、學校和交通。沿用佐敦與旺角的接邊和既有地標 ID。遊戲地區名及上落客點為近似位置。
- [康文署戲院歷史](https://www.lcsd.gov.hk/tc/ymtt/aboutus/introduction/history.html)、[旅發局油麻地果欄](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-yau-ma-tei-fruit-market.html)、[美都餐室](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-mido-cafe.html)、[舊油蔴地警署](https://fpf.ccidahk.gov.hk/tc/ymtps/ymtps.html)及[安素堂](https://ward.methodist.org.hk/)作為外觀及地點參考。戲院海報、燈箱和檔口用程式繪製。部分商號及排列為街景示意，得如樓舊址採用落閘外觀。
- `dist/yau-ma-tei-models.js` 對應 113 個建築編號，包括果欄分舖、[油麻地站](https://www.mtr.com.hk/archive/ch/services/alt_transports/leaflet/YMT.pdf)六個出入口、校舍及街廓分件。按測繪輪廓分批繪製近景和遠景。門面、樓層和裝飾比例依街上視角簡化。天后廟在原有專屬模型補上門扇、燈籠和香爐。
- `dist/yau-ma-tei-guide.js` 新增 28 個導航地點。核對運輸署站號 145、153、209、210、212、213。永星里東段 213 號站按道路中心點選取往彌敦道的停車側，沿街向西移約 5 米。恩佳大廈地面裙樓退入最多 3.3 米，讓三款車可進出。石壁道與眾坊街之間保留行人段。
- 以本地 OSM 比對 20 條街的 280 段單行標記。補回 949336122 及 150801680，從新填地街單向向西接果欄南側支路，再通往廣東道及澄平街。用 `node tools/check_yau_ma_tei.cjs` 核對建築歸屬、6 站、全數新增落客點及 39 段模擬駕駛。未逐一實測所有轉向。

## 旺角及太子 · 2026-12-14

- 依[旺角](https://zh.wikipedia.org/wiki/%E6%97%BA%E8%A7%92)及[太子](https://zh.wikipedia.org/wiki/%E5%A4%AA%E5%AD%90_%28%E9%A6%99%E6%B8%AF%29)兩篇地區資料，從登打士街到界限街重繪街面。地區名稱以弼街一帶作近似分界。保留原有商場、市集、天橋及地鐵站導航識別碼。沿用舊圖幅的地政總署建築輪廓、標高、OSM 道路及地形。
- [朗豪坊外牆資料](https://www.hkexnews.hk/listedco/listconews/sehk/2009/0322/ltn20090322001_c.pdf#page=38)、[市建局上海街項目](https://www.ura.org.hk/tc/project/heritage-preservation-and-revitalisation/shanghai-street-argyle-street)、[雷生春](https://www.heritage.gov.hk/tc/revitalisation-scheme/batch-i-of-revitalisation-scheme/virtual-tour-on-batch-i-historic-buildings/lui-seng-chun/index.html)及[旺角警署歷史評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/289_Appraisal_Chin.pdf)用來比對街角、騎樓、山牆及屋頂。商場位置參照[港鐵旺角街道圖](https://www.mtr.com.hk/archive/en/services/maps/mok.pdf)、[始創中心](https://www.pioneer-centre.com.hk/hk/location)、[星際城市](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Sim+City)和[THE FOREST](https://www.theforest.hk/en/location)。
- [旺角大球場](https://www.lcsd.gov.hk/tc/stadium/mks/facilities.html)和[園圃街雀鳥花園](https://www.lcsd.gov.hk/en/parks/ypsbg/)按場地範圍製作看台和中式門廊。麥花臣遊樂場沿 OSM 球場方向排布。共 165 個測繪編號、168 個建築構件使用分區模型，包含商場裙樓、塔樓、街舖樓上住宅和港鐵出入口。立面、商戶、燈箱、樹木、門廊、場地高度和夜景均為遊戲近似表現。櫥窗圖案和廣告自行繪製。
- 本地路網按 25 條道路抽查。434 段單向標記與 OSM 快照相符。以十米間隔、十米容差和方向比較運輸署中心線，遊戲往中心線匹配 2607/2620，反向 2683/2800。反向差異包括通菜街女人街一段的 46 個樣點、奶路臣街的步行或斷開路段和交界短段、分隔車道。參照[運輸署行人環境改善計劃](https://www.td.gov.hk/tc/transport_in_hong_kong/pedestrians/pedestrianisation/mong_kok/index_t.html)，保留排檔街的步行佈局，沒有模擬分時通車。中心線比對不代表逐個轉向或高度均已驗證。
- 新增 40 個公共道路導航點，復核運輸署 145、146、147、148、157、158、159 號站。156 號站原點距現有地面聯運街約 38 米，屬站內範圍。遊戲僅可導航到聯運街附近，未設該站出車位。 `node tools/check_mong_kok_remake.cjs` 核對模型歸屬、路側、往返及 57 段模擬行駛。

## 大角咀 · 2026-12-14

- 按[大角咀](https://zh.wikipedia.org/wiki/%E5%A4%A7%E8%A7%92%E5%92%80)重製舊區及奧運站至海旁。沿用地政總署樓宇輪廓、地形、OSM 道路與現有天橋。塘尾道、荔枝角道交界的地區顯示取近似分界。205 個建築識別碼涵蓋 233 個分件，包含由旺角移交的奧海城三期。商場宣傳圖、商戶、窗飾和燈光為遊戲設計。
- 福全街洪聖廟參考[東華三院](https://rho.tungwah.org.hk/tc/built-heritage/11)及[文物保育通訊](https://www.heritage.gov.hk/filemanager/heritage/en/content_46/Heritage_Newsletter_72.pdf#page=6)繪製門樓、前院和瓦脊。[市政大廈](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=17&fid=537)分設街市及福全街臨街面。奧海城、港灣豪庭、大同新邨、必發道工廈、晏架街及詩歌舞遊樂場用不同細節表現。住宅平台接合、球場標高和門面以遊戲內地面和分層輪廓估算，只供室外觀看。
- 將 30 條道路按約 10 米間距與運輸署中心線比對，容差 10 米並核對切向。遊戲至資料為 2817/2817，反向為 2864/2909。差異含海庭道彎位旁側線、分隔車道及路口短段。沿用現有雙向海庭道。402 段單行設定與本地 OSM 快照一致，未核盡每個轉向。
- 增加 38 個路旁導航點並保留 8 個原有目的地。一號銀海改用海輝道落客。核對運輸署 143、144、149、150、151、152、153、155 號站，其中 143、151 為過海站。154 號柏景灣站資料點與最近的地面行車線相距約 60 米，僅提供海庭道旁的柏景灣導航點。用 node tools/check_tai_kok_tsui_remake.cjs 檢查模型歸屬、地區顯示、路側、往返路徑及 58 趟模擬駕駛。

## 油尖旺七處街區與海旁 · 2026-12-14

按[九龍角](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E8%A7%92)、[西九文化區](https://zh.wikipedia.org/wiki/%E8%A5%BF%E4%B9%9D%E6%96%87%E5%8C%96%E5%8D%80)、[西九龍](https://zh.wikipedia.org/wiki/%E8%A5%BF%E4%B9%9D%E9%BE%8D#%E4%B9%9D%E9%BE%8D%E7%AB%99%E5%95%86%E4%BD%8F%E5%8D%80)、[渡船角](https://zh.wikipedia.org/wiki/%E6%B8%A1%E8%88%B9%E8%A7%92)、[京士柏](https://zh.wikipedia.org/wiki/%E4%BA%AC%E5%A3%AB%E6%9F%8F)、[訊號山](https://zh.wikipedia.org/wiki/%E8%A8%8A%E8%99%9F%E5%B1%B1)、[紅磡灣](https://zh.wikipedia.org/wiki/%E7%B4%85%E7%A3%A1%E7%81%A3)辨別歷史地名及現有地標。沿用遊戲的地政總署建築輪廓及高程、OpenStreetMap 道路、運輸署道路中心線及的士站資料。地名是行車提示，邊界為近似值。紅磡灣場景沿現有岸線延伸至紅磡碼頭一帶，跨越行政分區。

- 九龍角在尖沙咀碼頭一帶。重畫巴士月台、上蓋及有蓋通道，保留鐘樓與天星碼頭。[海運觀點](https://www.harbourcity.com.hk/en/explore-hc/services-facilities/ocean-terminal-deck/)的行車目的地設在廣東道。訊號山另按[古物古蹟辦事處](https://www.amo.gov.hk/tc/historic-buildings/monuments/kowloon/monuments_109/index.html)及[海上絲綢之路文物徑](https://www.amo.gov.hk/tc/heritage-trails/maritime-silk-road-trail/theme-2/signal-tower-at-blackhead-point/index.html)重畫大包米訊號塔的斜削角、紅磚石飾、圓頂和花園平台。搜「大包米訊號塔」到白蘭軒道的花園落客點，緬甸臺是另一個山下地點。
- 西九文化區參考 [M+ 建築](https://www.mplus.org.hk/en/the-building/)及[香港故宮設計圖文](https://www.archdaily.com/993693/hong-kong-palace-museum-rocco-design-architects-associates)重畫燈幕、平台、金屬外牆、自由空間及藝術展亭。夜間的月輪與水波為遊戲原創靜態光畫。西九龍依[港鐵九龍站物業資料](https://www.mtr.com.hk/ch/corporate/properties/tcl_kowloon.html)區分凱旋門、君臨天下、天璽、擎天半島及漾日居，保留原有平台與空中會所。
- 渡船角沿用現在的街廓，沒有復建舊渡輪碼頭。八文樓的退台與街巷參考[香港商報相片](https://www.hkcd.com/content_app/2022-08/13/content_1358968.html)，更新門廳、地舖、豎招牌與窗式冷氣機。京士柏依[運動場設施資料](https://www.kingspark.com.hk/facilities)分設三個欖球場，另補曲棍球場、輸血服務中心、帝庭園與君頤峰。紅磡灣重畫兩座碼頭、海韻軒、海灣軒、One HarbourGate、海濱南岸與維港・星岸。
- 新增 34 個路旁目的地，公園內、觀景台和碼頭沒有加入的士路網。文化道與紅鸞道的轉彎位已修正，博物館道盡頭加入迴旋處。巴士月台布置、店舖名稱、外牆裝飾、燈光、球場及觀景台標高均為遊戲設計或估算。

## 深水埗舊區及南昌一帶重製 · 2026-12-14

- 依[深水埗地區條目](https://zh.wikipedia.org/wiki/%E6%B7%B1%E6%B0%B4%E5%9F%97)選定舊區、南昌站和長沙灣、石硤尾交界。荔枝角、美孚等沿用原有街景。建築沿用本地地政總署輪廓、標高與 OSM 底圖。參考[旅發局深水埗街區資料](https://www.discoverhongkong.com/tc/neighbourhoods/sham-shui-po.html)區分鴨寮街電子檔、福華街電腦、福榮街玩具、汝州街珠仔、基隆街鈕扣、南昌街花邊及大南街皮革。店舖字樣、商品陳列、裝飾與燈光為遊戲設計，僅重製外觀。
- 依[港鐵站街道圖](https://www.mtr.com.hk/archive/en/services/maps/ssp.pdf)及本地 OSM 出口點核對 A1 至 D2 八個編號，B1 有兩個構件。獨立繪製出口，停用原有自動店面。高登、黃金和福仁使用不同入口與店面。另參考[古蹟辦唐樓資料](https://www.amo.gov.hk/filemanager/amo/common/form/List_of_Heritage_Themed_Site/Tenement-House.pdf#page=8)、[屋宇署商場資料](https://www.bd.gov.hk/doc/en/resources/online-tools/search/pcp_list.pdf#page=2)、[康文署泳池資料](https://www.lcsd.gov.hk/clpss/sc/webApp/Swimming.do?swpId=9)與[南昌薈沿革](https://zh.wikipedia.org/wiki/%E5%8D%97%E6%98%8C%E8%96%88)。游泳池七片水面按本地 OSM 輪廓重建，平台標高為防止地形遮蔽的估算值。V Walk 門檻按入口附近地形定位。
- `dist/sham-shui-po-renew.js` 處理 299 個建築 ID、315 個分件，其中 209 個 ID 共用沿街舊樓做法，按朝街邊線繪製上層。按地塊合併近景和夜燈，簡化遠景。沿街立面資料由 1,884 增至 2,084 筆，部分由專用模型接管。保留 18 個導航點，新增 25 個，行人區落客設於周邊行車道路。沒有新增的士站或更改營運規則。

### 重製核對

- 在局部座標 x −2260 至 −400、z −4520 至 −3300 內對照 23 條道路與運輸署中心線。約每 10 米取樣，平面容差 10 米、切線夾角餘弦絕對值至少 0.85，遊戲至中心線 3030/3058 點匹配，反向 2973/3137。差異包括鴨寮街行人區、桂林街及北河街市集一帶，亦涉及南昌街、欽州街及欽州街西、深旺道、長沙灣道、東京街及基隆街等。保留行人區限制，未逐一驗證所有支線及轉向。可對照本地 OSM 的 448 段單雙向設定相符。
- 海達街高架彎位兩處護欄侵入鄰線，調整三段護欄開口。20,261 個行車位置抽查未發現阻擋，1,465 個高架車輪接觸點在 18 厘米容差內。核對 187 個共用道路節點、56 處跨區連接和 441 個地形接縫樣本。
- `node tools/check_ssp_remake.cjs` 核對模型歸屬、出口、商舖類型、43 個目的地的路層和位置，模擬行車 53 段。另檢查全圖 140 個的士站出車空間。Chrome 離線橫屏測試從西九龍中心出車，搜尋目的地，規劃往深水埗公園游泳池約 1,027 米的路線並短距離起步。圖集 33 個同機位共 132 張遊戲截圖。
- 西九龍中心同場景短測，33 輛交通車，約 8 秒、35 米。Chrome 模擬橫屏流暢檔 844×390，末幀繪製呼叫 486 → 500，三角形 399,089 → 415,465，回收後 JS 堆 238 → 239 MiB。桌面 1100×690 分別為 928 → 940、872,968 → 883,581、255 → 256 MiB。兩組前後動畫幀間隔中位數及第 95 百分位均約 17 毫秒。這些樣本只反映短途瀏覽器測試，未量度整個分頁或顯示記憶體，亦未在 iPhone Safari 長途實測。

## 石硤尾重製 · 2026-12-14

- 以[石硤尾](https://zh.wikipedia.org/wiki/%E7%9F%B3%E7%A1%A4%E5%B0%BE)為地區索引，按現有測繪輪廓和高度重繪 135 個建築編號、138 個部分。南山邨的綠色住宅、平台和三色攀爬架參考[港鐵屋邨遊](https://www.mtr.com.hk/ch/customer/main/tours-iconic-estate.html)。石硤尾邨第十九及二十座與平台熟食檔、白田商場對照房委會[石硤尾商場](https://www.housingauthority.gov.hk/tc/commercial-properties/shopping-centres/list-of-shopping-centres/details/shek-kip-mei/index.html)及[白田商場](https://www.housingauthority.gov.hk/tc/commercial-properties/shopping-centres/list-of-shopping-centres/details/pak-tin/index.html)資料。美荷樓主體沿用深水埗專屬模型。
- 依[港鐵站圖](https://tnews.mtr.com.hk/alert/AltTrans/leaflet/SKM.pdf#page=1)區分 A、B1、B2、C 及 B1 升降機。按[香港公共圖書館](https://www.hkpl.gov.hk/tc/locations/sham-shui-po/library/shek-kip-mei.html)標示服務設施大樓七樓。大坑西邨參考[市建局重建項目](https://www.ura.org.hk/f/publication/8155/URA_AR24-25_CHI.pdf#page=49)，利用舊有樓座加圍板及棚網示意過渡期。立面細節、燈光、店名及工程進度均為遊戲表現。戶外運動場按既有輪廓分兩級調平，與周邊坡地漸接，標高為近似值。
- 目的地由 12 增至 36 個。平台、商場、重建地盤與校園在外圍道路上落客。保留白雲街和大坑西街兩站，距站點資料分別約 4.2 與 6.5 米。沿用路網和既有車資。20 條道路每 10 米與運輸署中心線作 10 米容差及方向核對，遊戲向資料 1,289 / 1,305、資料向遊戲 1,342 / 1,405 命中。差異集中於白雲街商場內部道路和南昌街等位置，沒有根據差異直接補畫車道。可對照本地 OSM 的 199 段方向一致。

## 又一村重製 · 2026-12-14

- 以[又一村](https://zh.wikipedia.org/wiki/%E5%8F%88%E4%B8%80%E6%9D%91)的地區沿革和地點名單為索引，沿用深水埗、石硤尾、旺角、九龍塘圖幅的地形、建築輪廓和實測高度。307 個建築 ID 分組繪製近景及遠景，窗戶共用夜燈材質。細部、顏色、庭院和店牌為遊戲美術近似。花圃街住宅段納入又一村，多福道站仍在九龍塘。
- 花街住宅分設陽台、庭院、車房門和植栽。按[又一村花園俱樂部](https://yycclub.org/recreation-facilities/)及 OSM 球場輪廓繪製高槐路天台網球場與泳池，按[康文署](https://www.lcsd.gov.hk/clpss/sc/webApp/Facility/Details.do?ftid=11)及 OSM 444076406 補桃源街遊樂場籃球場。玉蘭路、丹桂路按各自休憩花園名稱標示，未另設位置未能核實的「又一村公園」。保留花墟公園、歌和老街公園。
- [又一居](https://hk.centanet.com/estate/%E5%8F%88%E4%B8%80%E5%B1%85/1-UDRQURJJRF)的 32 座住宅、平台和球場分層繪製，與[又一村花園](https://www.swireproperties.com/en/about-us/history-and-milestones/)、瑰麗新村及畢架山峰分開。玫瑰街 28 號[滶蘊](https://paviliarosa.info/)按 OSM 地盤處理，只在街外上落。沒有復建已拆卸的舊牌坊。
- [又一城](https://www.festivalwalk.com.hk/en/visit-us)沿達之路分層處理入口、玻璃幕牆和[中庭](https://arquitectonica.com/interiors/project/festival-walk/)天窗。校舍位置對照[城大校園圖](https://www.cityu.edu.hk/cdo/download/CampusDirectory.pdf#page=1)，另有[生產力大樓](https://www.hkpc.org/zh-HK/about-us/office-locations-business-hours)、[賽馬會環保樓](https://bec.org.hk/en/event-venue)、創新中心、又一樓郵局及區內中小學。
- 新增 23 個具名街邊目的地。保留又一城、城大、又一居、創新中心及俱樂部原有編號。多福道及大坑西街的士站距運輸署站點約 3.5 及 6.5 米，沒有在私人路或巴士出入口增設站位。花圃街旁有蓋盡頭及筆架山道圖幅末端禁作導航掉頭點。
- 19 條街道與運輸署道路中心線按約 10 米間距雙向抽樣，距離容差 10 米、局部方向餘弦絕對值至少 0.85。遊戲至中心線 716/719，反向 711/719。未匹配樣點位於達之路交匯及分流位、壽菊路彎位和歌和老街路口，距最近線 0.3 至 5.6 米，均因切向不同，未拉直或補接跨層道路。71 段方向標記與 OSM 相符。tools/check_yau_yat_tsuen.cjs 驗證模型歸屬、站位、目的地與 60 段雙向駕駛。


## 大窩坪重製 · 2026-12-14

- 按[大窩坪](https://zh.wikipedia.org/wiki/大窩坪)及現有石硤尾、九龍塘圖幅整理澤安道、延坪道、龍坪道和龍駒道。保留現代屋邨和山坡住宅，已清拆的徙置區、工業安置區及臨屋區不復建。地圖沿用舊有三個屋苑目的地，另加九處路邊定位。採用白雲街及大坑西街的士站出車，私人車道、配水庫及遊樂場只導航到外圍。路邊位置是遊戲選點，未逐處核對現場停車時限。
- tai-wo-ping.js 依地政總署樓宇輪廓、基底及屋頂標高替換 139 個建築 ID 共 140 件。參考[畢架山花園](https://hk.centanet.com/estate/%E7%95%A2%E6%9E%B6%E5%B1%B1%E8%8A%B1%E5%9C%92/3-MXHSTHHYHD)、嘉里建設的[緹外](https://www.kerryprops.com/hk/property-details/159/mont-verra)及[緹山](https://www.kerryprops.com/hk/property-details/137/mont-rouge)、[延坪道 9 號項目記錄](https://www.beaconpeak.hk/uploads/Beacon%20Peak%20-%20Register%20of%20Transactions_20250925.pdf)區分樓高、分座、平台與院墅。石硤尾的 5 米高程網格在延坪道上方 26 幢洋房的基底局部削坡，於地塊外 15 米接回原山坡。擋土牆、門廊、屋頂、配色及夜燈為近似造型。
- 依[電影推廣服務科場地資料](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1007)及 OSM 球場範圍繪製石硤尾配水庫遊樂場，另有大窩坪海水配水庫、龍翔道觀景台、澤安邨巴士總站候車亭。商戶及招牌屬街景示意，候車亭不模擬班次。
- 抽查 13 條街道。遊戲道路方向與本地 OSM 快照相符 332/332。以運輸署道路中心線雙向約每 10 米抽樣，10 米內且方向餘弦絕對值至少 0.85 為匹配。遊戲至中心線 1923/1993，未匹配點中 66 處在龍欣道，這段單線山路的中心線覆蓋不全，按 OSM 保留。南昌街和大窩坪道共 4 處在彎位，相距不超過 3.1 米。反向 1900/1930，主要差異在延坪道末端、龍駒道和龍翔道分流位（最大偏差分別約 28、17、10 米），南昌街和歌和老街餘下 6 點在路口。保留有轉向及分層資料的 OSM 線位，未按平面重疊接駁高架。豐力樓至觀景台途經竹園道天橋時，依原橋面內側引導左轉，不改護欄或碰撞寬度。
- tools/check_tai_wo_ping.cjs 核對模型排重、洋房地坪、兩個相鄰站位、九個新增地點、三個舊屋苑及 50 段雙向模擬駕駛。可由白雲街經澤安邨往帝景峰，再到 BEACON PEAK、畢架山花園、緹外、緹山及龍翔道觀景台。

## 長沙灣重製（2026-12-14）

- 按[長沙灣](https://zh.wikipedia.org/wiki/長沙灣)整理青山道至長沙灣道工業及時裝批發帶、東京街至蘇屋、興華街及西九龍填海區。保留舊區界、16 個原有目的地、現有車站和道路編號。地圖新增 16 個中英目的地，停車點設於車路，部分入口需步行前往。荔枝角站一帶沿用長沙灣分區，南昌一帶既有副食品批發市場和海達邨沿用相鄰圖幅。
- 依本地地政總署樓宇輪廓及標高分組處理 207 個樓宇編號、230 個部件。荔枝角站 A 出口設於廣場外牆，B1、B2、C、D4 及長沙灣站 B、C1 出口沿用樓梯上蓋輪廓，移除誤植的商舖。參考[麗新物業](https://laisunproperties.com/zh-hant/leasing)和[荔枝角站位置圖](https://www.mtr.com.hk/archive/ch/services/layouts/lck.pdf)，為長沙灣廣場雙樓、商場裙樓、香港工業中心 A 至 C 座、香港紗廠工業大廈及 D2 Place 兩期重畫外牆和入口。舊樓加布辦、成衣陳列及捲閘。參考[漁護署](https://www.afcd.gov.hk/tc_chi/agriculture/agr_gov/agr_gov_csw/agr_gov_csw.html)區分海旁副食品市場及荔枝角道蔬菜市場。商戶、貨品、門廊及夜燈為遊戲示意。
- 依[康文署場地資料](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?ftid=38)做深水埗運動場八線跑道、草地、龍門及看台，樹木避開彎道及內場。沿用[李鄭屋漢墓博物館](https://hk.history.museum/tc/web/mh/about-us/lei-cheng-uk-han-tomb-museum.html)帳篷，補入口、漢花園和[蘇屋邨](https://hos.housingauthority.gov.hk/50A/TreasureHunt/tc/souk.html)的小白屋、燕子亭。補保安道市政大廈、學校、元州邨、李鄭屋邨、幸福邨、海麗邨、海盈邨、凱樂苑及西九四小龍等立面。遠景共用建築輪廓，省略店面和近景燈具。行人維持靜止。
- 抽查 17 條街道，385 段行車方向與本地 OSM 快照相符。按約 10 米間距與運輸署道路中心線雙向抽樣，10 米內且方向餘弦絕對值至少 0.85 為匹配。遊戲至中心線 2730/2744，反向 2672/2749。差異集中在長沙灣道、深旺道、東京街等分流和路口，保留原有分層和轉向。核對現有的士站 160、161、162、163、167、169 的位置。tools/check_cheung_sha_wan.cjs 核對模型排重、32 個目的地的停車街道與高度層、82 段雙向模擬駕駛。

## 荔枝角重製 · 2026 年 12 月 14 日

依[荔枝角地理沿革](https://zh.wikipedia.org/wiki/荔枝角)、[美孚新邨](https://zh.wikipedia.org/wiki/美孚新邨)及[港鐵美孚站位置圖](https://www.mtr.com.hk/archive/en/services/maps/mef.pdf)整理美孚八期、萬事達廣場、美孚廣場、荔景山及九華徑。荔枝角站沿用長沙灣圖幅。保留荔灣道的士站 165，過海站 164 沿用可搜尋位置。28 個地點以公用道路為導航終點。園內、醫院和車廠的落客位置與建築中心有距離。

重製模型使用 196 個地政總署樓宇編號。住宅窗台、屋頂及商場立面參考[第四期商舖資料](https://www.savills.com.hk/insight-and-opinion/savills-news/218985/savills-appointed-as-sole-agent-for-the-sale-of-the-retail-podium-of-mei-foo-sun-chuen-stage-4)。山腰紅磚建築參考[饒宗頤文化館保育資料](https://www.jtia.hk/historyandconservation)。水榭、石舫、月池和泳池參考[嶺南之風](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Lingnan+Garden+in+Lai+Chi+Kok+Park)、[康文署荔枝角公園](https://www.lcsd.gov.hk/en/parks/lckp/index.html)和本地地圖快照。店名、陳列、燈飾、泳道與立面細節作遊戲化簡化，未逐舖測繪。

依 [OpenStreetMap 連接路](https://www.openstreetmap.org/way/100452560) 補回吉利徑兩條單向支路匯合後通往百老匯街的出口，導航沿用吉利徑名稱。依車身轉彎範圍將三處直角彎修圓，修整 7272336 號裙樓底部及通道邊界，地圖、碰撞與遠近模型共用修訂後輪廓。

## 深水埗的山邊屋邨、元洲、蝴蝶谷及深旺道（2026-12-14）

沿用現有 OpenStreetMap 路網、地政總署樓宇輪廓、地形與的士站。以下地名供遊戲顯示、搜尋及導航，邊界按街道及屋邨概括。新增 16 個路旁目的地。屋邨內部、休憩處、泳池及溪澗只供觀賞。裝飾和燈色均為低面數重繪，沒有載入外站相片。

- 白田沿白雲街分設街市和白田（北）巴士總站。參照[房委會的白田邨介紹](https://www.housingauthority.gov.hk/tc/about-us/publications-and-statistics/housing-dimensions/article/20220819/newmoves1.html)在現有商場加上斜向扶梯、升降機及平台連接，垂直高度配合遊戲街面及平台標高。
- [李鄭屋](https://zh.wikipedia.org/wiki/%E6%9D%8E%E9%84%AD%E5%B1%8B)按[歷史博物館](https://hk.history.museum/tc/web/mh/about-us/lei-cheng-uk-han-tomb-museum.html)的漢墓資料補上參觀通道、擋土牆及張拉上蓋的收邊。按[廣利道泳池](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=499)及本地 OSM 水域輪廓重繪主、副池、三個習泳池及跳水池。池面採局部水平基座。[香港郵政局名單](https://ec-ship.hongkongpost.hk/platform/data/CDA_Appendix_C1.pdf)用於確認李鄭屋郵政局設於商場地下，沿用原有漢花園地點。
- [蘇屋](https://zh.wikipedia.org/wiki/%E8%98%87%E5%B1%8B)按[房委會蘇屋文物徑](https://hos.housingauthority.gov.hk/50A/TreasureHunt/tc/souk.html)製作雙拱燕子亭、藍天飛鴿圖案、小白屋及黑底金字舊門牌。舊門牌在遊戲中放於彩雀街旁休憩地，位置為近似。
- [元洲](https://zh.wikipedia.org/wiki/%E5%85%83%E6%B4%B2)沿用歷史地名，與長沙灣的元州邨分開。元州街市政大廈按[元州街公共圖書館](https://www.hkpl.gov.hk/tc/locations/sham-shui-po/library/un-chau-street.html)地址定位，街面為街市，樓上為圖書館。彩色書脊是遊戲立面設計。
- [蝴蝶谷](https://zh.wikipedia.org/wiki/%E8%9D%B4%E8%9D%B6%E8%B0%B7)取今貌，依現有交匯處與長坑路配置[蝴蝶谷道寵物公園](https://www.lcsd.gov.hk/clpss/sc/webApp/Facility/Details.do?did=9&ftid=47)、甘泉街總站候車亭、荔枝角變電站和蝴蝶谷坑。依 OSM 水道取折點，水量與溪岸植被為示意。巴士站沿用既有交通資料。
- [深旺道及深水埗西](https://zh.wikipedia.org/wiki/%E8%A5%BF%E4%B9%9D%E9%BE%8D#%E6%B7%B1%E6%B0%B4%E5%9F%97%E8%A5%BF)參照[房委會海達邨及海盈邨資料](https://hos.housingauthority.gov.hk/50A/TreasureHunt/tc/hoitat-hoiying.html)重做康樂文化大樓的疊書外牆、平台花園及長椅，保留既有人行天橋。海達邨交匯處、服務設施大樓及南昌公園分設路旁落客點。黃色花木為固定花期景觀。

區內重製與專項測試分別見 `ssp-six-guide.js`、`ssp-six-models.js` 及 `tools/check_ssp_six.cjs`。

## 紅磡、黃埔及大環重製（2026-12-14）

- 以[紅磡](https://zh.wikipedia.org/wiki/%E7%B4%85%E7%A3%A1)核對紅磡灣、黃埔、大環、鶴園與舊區街巷。沿用現有 OpenStreetMap 道路、地政總署樓宇輪廓、標高及運輸署的士站資料。街區分界供遊戲辨路，並非行政分界。紅磡站用上層的士通道，黃埔站取紅磡道近 B 出口。崇潔街移至庇利街步行入口，公園、廟宇及泳池均在車路落客。
- 參照[紅磡站前地照片](https://commons.wikimedia.org/wiki/File:Hung_Hom_Station_exterior_20210223_182834.jpg)、[香港體育館](https://www.lcsd.gov.hk/tc/hkc/aboutus/abouthongkongcoliseum.html)和[黃埔號](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=The+Whampoa)重畫站前波浪簷篷、紅館斜面、船塢、舷窗及甲板。酒店海旁退台及花槽參照[嘉里酒店景觀設計](https://www.townland.com/portfolio-item/kerry-hotel-hong-kong/)。
- 依華人廟宇委員會的[觀音廟](https://www.ctc.org.hk/temple/%E7%B4%85%E7%A3%A1%E8%A7%80%E9%9F%B3%E5%BB%9F/)和[北帝古廟](https://www.ctc.org.hk/temple/%E7%B4%85%E7%A3%A1%E5%8C%97%E5%B8%9D%E5%8F%A4%E5%BB%9F/)資料處理簷廊及花脊。對照[紅磡市政大廈](https://www.lcsd.gov.hk/clpss/sc/webApp/Facility/Details.do?did=4&fid=22)、[大環山游泳池](https://www.lcsd.gov.hk/clpss/tc/webApp/Swimming.do?dist=loc7)與[和黃公園](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=298)核對用途。泳池按現有 OSM 池組及平台建模。
- 屋邨窗格、店名、綠化、夜燈、園內小橋與池畔位置、船身尺寸及裝飾為近似演繹。保留紅磡灣碼頭及海濱既有模型。未新增可駛入的行人路、臨時交通安排、室內或港鐵行車模擬。

## 九龍城與九龍塘重製（2026-12-15）

- 以[九龍城](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E5%9F%8E)及[九龍塘](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E5%A1%98)條目核對舊城食街、街市、花園住宅、校園及廣播道一帶。沿用本作已有的 OpenStreetMap 路網、地政總署樓宇輪廓及運輸署的士站。賈炳達道近商場的導航線提早引導掉頭，根德道窄盡頭停用導航掉頭，車站、校舍及公園只在外圍公眾車路或的士通道上落客。
- 九龍城按[康文署九龍寨城公園](https://www.lcsd.gov.hk/tc/parks/kwcp/)及[電影服務統籌科場地資料](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=11)處理現存衙府、南門遺蹟、池塘及亭廊。參考[九龍城廣場](https://www.kowlooncityplaza.com/)及[港鐵宋皇臺站](https://tnews.mtr.com.hk/alert/AltTrans/leaflet/SUW.pdf)區分商場門面、街市和南角道 B3 出口。
- 九龍塘以[古蹟辦瑪利諾修院學校資料](https://www.amo.gov.hk/en/historic-buildings/monuments/kowloon/monuments_84/index.html)核對紅磚、尖拱、瓦頂與小塔，保留校園院落及九龍塘站多福道一側接駁。沿用又一村的又一城模型，避免重疊。
- 商號、中泰文招牌、夜間亮窗、屋頂機房、圍牆、門廊、校舍窗格和花園佈置為遊戲演繹。落客點按遊戲可通行路面調整，並非現場停車指引。

## 土瓜灣、馬頭角及海心海旁重製（2026-12-15）

[土瓜灣條目](https://zh.wikipedia.org/wiki/%E5%9C%9F%E7%93%9C%E7%81%A3)用於對照舊區、填海岸線、公共設施和鄰里名稱。沿用地政總署建築輪廓、標高和跨紅磡圖幅的街網。馬頭角、馬頭圍保留各自地名。區界依遊戲街區顯示，並非行政分界。的士落客點對應行車路邊，與大門、碼頭和公園內設施位置有別。

[十三街街景資料](https://www.wenweipo.com/a/202110/20/AP616f2d4ee4b08d3407e0f99a.html)用於唐樓色帶和車房立面。牛棚參考[康文署](https://www.lcsd.gov.hk/tc/parks/cdap/index.html)和[建築署活化工程](https://www.archsd.gov.hk/archsd/html/report2020/tc/case_study_cattle_depot.html)。海心亭、魚尾石參考[民政事務總署](https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Hoi+Sham+Park)及 OpenStreetMap 輪廓。球場、港鐵出入口和海旁設施按圖幅縮約，磚柱間距、裝飾、石形與夜燈為遊戲近似，車房商號為創作。

馬頭圍道的[土瓜灣公共圖書館](https://www.hkpl.gov.hk/tc/locations/kowloon-city/library/to-kwa-wan.html)與街市共用政府合署建築群。下鄉道的[土瓜灣體育館](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=4&fid=76)另設入口。天后古廟參考[歷史建築簡要](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1081_Appraisal_Chin.pdf)。新碼頭街維持遊戲圖幅的行車環路，沒有把渡輪棧橋設為車路。

## 何文田重製（2026-12-15）

以[何文田條目](https://zh.wikipedia.org/wiki/何文田)定位窩打老道山谷、採石山和十二號山。沿用地政總署建築物輪廓、高程、道路中心線和既有 OSM 路網。落客點取臨街位置，私家路、校園、配水庫及站內通道不作捷徑。

[九龍公共圖書館](https://www.hkpl.gov.hk/tc/locations/kowloon-city/library/kowloon.html)及[外觀參考](https://www.freeguider.com/hk/venues/Kowloon-public-library-disable-leisure)、[都大校園](https://admissions.hkmu.edu.hk/wp-content/uploads/2024/07/2023-24_Student_Handbook_TPG.pdf#page=129)、[何文田廣場](https://greenbuilding.hkgbc.org.hk/projects/view/289)、[愛民邨](https://buildingcheck.hk/estates/oi-man-estate)、[何文田游泳池](https://www.lcsd.gov.hk/clpss/tc/webApp/Swimming.do?swpId=13)、[佛光街體育館](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=4&ftid=0)及[何文田站](https://tnews.mtr.com.hk/alert/AltTrans/leaflet/HOM.pdf)用於核對形態、街址和出口。校門、商舖、泳池、球場及門廊為遊戲化近似，未匯入實景照片。常健街保留通行，導航避免在窄路盡頭掉頭。

## 啟德重製（2026-12-15）

依[啟德條目](https://zh.wikipedia.org/wiki/%E5%95%9F%E5%BE%B7)整理北停機坪、體育園、跑道區及承昌道沿岸的場館、公共服務、商場與住宅。沿用地政總署測繪輪廓、五米高程、© OpenStreetMap contributors 路網及運輸署道路中心線。啟德與九龍灣重疊處保留原路床兩個高程樣本。行政區劃、樓宇開放日和臨時交通措施不由遊戲模擬。宋王臺花園與規劃中的宋皇臺公園分列，車站廣場、醫院和體育場館按可行車道路落客。

- [主場館外殼及屋頂](https://populous.com/kai-tak-sports-park-a-gift-to-hong-kong)和[啟德零售館](https://kaitaksportspark.com.hk/tc/venues-spaces/kai-tak-mall)用作建築參考。遊戲採靜態開頂、簡化看台、分色折面及平台導向牌。入口字母和夜間燈帶屬美術示意，沒有模擬各場賽事的佈置。
- [AIRSIDE 設計](https://www.snohetta.com/projects/airside)、[雙子匯](https://www.thetwins.com.hk/tc/our-project)、[啟德站](https://zh.wikipedia.org/wiki/%E5%95%9F%E5%BE%B7%E7%AB%99)及[香港兒童醫院交通](https://www31.ha.org.hk/hkch/tch/Visitors/HowToGetHere)用於核對街口、店名、出入口和沿街大樓。商場地下連接不設獨立站亭，住宅、醫院和學校以測繪輪廓配合程序化外牆。
- [建築署郵輪碼頭](https://www.archsd.gov.hk/en/exhibition/kai-tak-cruise-terminal-building.html)、[空中花園](https://www.greening.gov.hk/filemanager/greening/en/content_94/Kowloon_Central.pdf#page=24)和[政府飛行服務隊捷流 41 展覽](https://www.info.gov.hk/gia/general/201807/17/P2018071700629.htm)用作跑道區參考。在既有步橋主段兩側增設約 1.07 公里平台花槽和休息亭，保留碼頭地面接送通道。飛機、綠化和碼頭支撐為低多邊形近似，沒有匯入實景照片。

地點及對應落客點見 `kai-tak-guide.js`，建築和公園見 `kai-tak-models.js`。兩級細節、別名、導航、送客和淨空檢查見 `tools/check_kai_tak_remake.cjs`、`tools/check_kai_tak.cjs`。

## 九龍城區七處街景與相鄰道路修繕（2026-12-15）

地名沿革及街區範圍參考[窩打老道山](https://zh.wikipedia.org/wiki/%E7%AA%A9%E6%89%93%E8%80%81%E9%81%93%E5%B1%B1)、[加多利山](https://zh.wikipedia.org/wiki/%E5%8A%A0%E5%A4%9A%E5%88%A9%E5%B1%B1)、[筆架山](https://zh.wikipedia.org/wiki/%E7%AD%86%E6%9E%B6%E5%B1%B1_%28%E9%A6%99%E6%B8%AF%29)、[九龍仔](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E4%BB%94)、[馬頭涌](https://zh.wikipedia.org/wiki/%E9%A6%AC%E9%A0%AD%E6%B6%8C)、[馬頭圍](https://zh.wikipedia.org/wiki/%E9%A6%AC%E9%A0%AD%E5%9C%8D)、[馬頭角](https://zh.wikipedia.org/wiki/%E9%A6%AC%E9%A0%AD%E8%A7%92)。沿用現有公共道路、建築測繪輪廓及的士站，補充四十個可行車到達的地點。地區名稱按街區辨識設定，並非行政分界。筆架山山頂和格仔牆只作景觀，富安街登山口另設導航點。

- 文福道的[女青](https://fwckc.ywca.org.hk/contact-us)、[史丹福美國學校](https://www.sais.edu.hk/)和[創知中學](https://www.scientia.edu.hk/show_page.php?ID=34)用街道入口定位。加多利山住宅參考[嘉道理道周邊環境](https://www.stgeorgesmansions.hk/zh-hk/kadoorie-hill/)。筆架山分開處理[山上步道](https://www.hiking.gov.hk/trail/info/id/MW45T1puY3I1OVJiaDRudGNuNEgxZz09)和[英基畢架山小學](https://beaconhill.esf.edu.hk/zh/about_us/campus_find_us/)。
- 九龍仔重做[格仔山](https://www.am730.com.hk/article/445815)、[運動場](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?ftid=38)和[泳池](https://web.p-t-group.com/en/project-detail.php?projects_id=475&projects_name=Redevelopment-of-Kowloon-Tsai-Swimming-Pool)。馬頭涌的消防局和救護站分開建模，地址核對[消防處名錄](https://www.hkfsd.gov.hk/chi/aboutus/enquiry/distrib/index.html)。
- [馬頭圍邨](https://www.districtcouncils.gov.hk/kc/doc/2024_2027/sc/dc_meetings_doc/31935/2_2026.pdf#page=1)按測繪時的五座樓佈局呈現。馬頭角補充[煤氣鼓](https://www.districtcouncils.gov.hk/kc/doc/2016_2019/sc/dc_meetings_doc/15863/KCDC19_54cp_Annex.pdf#page=95)和工廈，沿用牛棚、十三街及碼頭，未預建[碼頭上蓋規劃項目](https://www.info.gov.hk/gia/general/202604/24/P2026042400274p.htm)。外牆、顏色、招牌、窗燈和部分屋頂為遊戲近似。
- 宋皇臺道附近的運輸署中心線和 OSM 路形有差異，沿用連通的遊戲路線，未模擬[臨時交通安排](https://www.td.gov.hk/tc/traffic_notices/index_id_86548.html)。永康街近福華街、彩虹道近蒲崗村道根據地政總署點高程及道路走向推算連續坡面。界限街近大坑東道的分流燈位與配時屬遊戲設計。

## 九龍城區其他地方（二）　2026-12-15

地名、沿革和相對位置參考[靠背壟](https://zh.wikipedia.org/wiki/%E9%9D%A0%E8%83%8C%E5%A3%9F)、[鶴園](https://zh.wikipedia.org/wiki/%E9%B6%B4%E5%9C%92)、[大環](https://zh.wikipedia.org/wiki/%E5%A4%A7%E7%92%B0_%28%E4%B9%9D%E9%BE%8D%29)、[老龍坑](https://zh.wikipedia.org/wiki/%E8%80%81%E9%BE%8D%E5%9D%91)、[十二號山](https://zh.wikipedia.org/wiki/%E5%8D%81%E4%BA%8C%E8%99%9F%E5%B1%B1)、[採石山](https://zh.wikipedia.org/wiki/%E6%8E%A1%E7%9F%B3%E5%B1%B1)、[紅燈山](https://zh.wikipedia.org/wiki/%E7%B4%85%E7%87%88%E5%B1%B1)、[黃埔](https://zh.wikipedia.org/wiki/%E9%BB%83%E5%9F%94_%28%E9%A6%99%E6%B8%AF%29)、[紅磡灣](https://zh.wikipedia.org/wiki/%E7%B4%85%E7%A3%A1%E7%81%A3)、[珓杯石](https://zh.wikipedia.org/wiki/%E7%8F%93%E6%9D%AF%E7%9F%B3)、[九龍石](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E7%9F%B3)。街區邊界供遊戲定位。沿用原有地政總署建築物測繪輪廓、地形、OpenStreetMap 岸線和行車網絡，重用紅磡、何文田、土瓜灣與啟德的相鄰模型。136 個測繪編號含 145 個立體部分，另配 13 組戶外場景。立面、樓層分格、入口、園景和夜燈為視覺近似，未還原室內。29 個新增目的地沿用公開行車路旁落客，未增設的士站或把山徑開放行車。

- 靠背壟補天光道校舍、農圃道住宅及山徑口。老龍坑沿山谷道、曲街及溫思勞街銜接高山道，按[康文署介紹](https://www.lcsd.gov.hk/tc/kst/kstnw/building.html)表現高山劇場新翼的白色石牆、木色遮陽構件、庭院及有蓋入口。
- 紅磡山與十二號山共用忠義街花園入口。採石山和紅燈山相關舊稱有重疊，地圖分別指向東何文田配水庫遊樂場和常樂街登山口，參考[何文田配水庫及紅燈山](https://rebound.richmond.org.hk/self-healing/kowloon/ho-man-tin-reservoir/)及[山徑記錄](https://www.thinkhk.com/article/2020-02/07/39046.html)。沿用南側球場，補休憩亭、看台和北面平台，沒有重建舊航空燈。
- 鶴園沿鶴園街、鶴園東街重做工廈裝卸口及校舍。大環保留原有屋邨、泳池，補大環道學校及戴亞街入口。黃埔沿用黃埔號及船塢地標，補花園各期樓座、基座、商場、學校和海旁酒店，參考[黃埔天地](https://www.thewhampoa.com/zh/)。紅磡灣在既有[海濱](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1595)加建灣街花園[籃球場](https://www.lcsd.gov.hk/tc/facilities/facilitieslist/facilities.php?ftid=11)及愛景街校舍。
- 珓杯石又稱靠背石，按世運道、德高道一帶現貌處理，保留舊地名，村落已消失。泵房、變電站與啟悅苑、啟盈苑、啟欣苑參考測繪資料、[機電署樓宇登記](https://www.emsd.gov.hk/beeo/tc/register/search_cocr.php)和[房委會啟欣苑資料](https://hos.housingauthority.gov.hk/mini-site/hos2025/common/pdf/Additional-KaiYan.pdf#page=1)。
- 九龍石依[本地圖資所載礁島岸線](https://www.openstreetmap.org/way/99528168)及[航標位置和顏色](https://www.openstreetmap.org/node/1151200995)建模，參照[海事處土瓜灣水域圖](https://www.mardep.gov.hk/filemanager/en/share/pub-services/pdf/lpf_ts_tkw.pdf#page=1)。只供搜尋和遠眺，不設車路或訂單。
- 紅磡繞道與都會道共面分流、佛光街橋頭、東九龍走廊及戴亞街的橋面和接坡按遊戲車輛淨空重整。高度是遊戲內的連續坡面估計。

## 樂富與橫頭磡街景重製（2026-12-15）

地名和舊稱參考[樂富](https://zh.wikipedia.org/wiki/%E6%A8%82%E5%AF%8C)與[橫頭磡](https://zh.wikipedia.org/wiki/%E6%A9%AB%E9%A0%AD%E7%A3%A1)，以[港鐵樂富站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/lof.pdf)核對車站、商場及公共設施的位置。沿用地政總署的樓宇分件、現有道路及地形，球場按 OpenStreetMap 輪廓定位。

- [樂富廣場](https://www.linkreit.com/tc/business/properties/lok-fu-place/)分為街市與生活創庫一側的 A 區及遊樂場一側的 B 區。分開處理商場基座、天窗、平台花園、巴士總站和車站出口。[樂富公共圖書館](https://www.hkpl.gov.hk/tc/locations/wong-tai-sin/library/lok-fu.html)位於商場三樓，聯合道的標牌表示到達方向。[房委會客務中心](https://www.housingauthority.gov.hk/tc/global-elements/contact-us/general-enquiries/)取橫頭磡南道入口。
- [橫頭磡邨](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=208)沿富美街、橫頭磡中道及東道分佈，依實際樓座輪廓表現長型及塔式住宅。按[屋邨沿革](https://zh.wikipedia.org/wiki/%E6%A9%AB%E9%A0%AD%E7%A3%A1%E9%82%A8)區分樂富邨的宏康、宏逸、宏順、宏達、宏旭、宏樂樓。保留嘉強苑、富強苑、德強苑及康強苑。
- [樂富遊樂場](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=16&fcid=7&ftid=4)、橫頭磡籃球場、摩士公園球場和游泳池分開建模。[摩士公園體育館](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=16&fcid=9&ftid=0)從鳳舞街到達。聯合道附近的天台球場以停車場頂為基準。
- 車輛只導航到附近的可行車路段。樂富遊樂場採用富美街東側的路邊，巴士總站採用橫頭磡東道外圍。乘客上落位置、立面材質、商舖、天台設施及場地找平高度為遊戲近似，未復原室內或全部商戶。街上人物保持靜止。

## 黃大仙、竹園與鳳凰新村街景重製（2026-12-15）

以[黃大仙地方條目](https://zh.wikipedia.org/wiki/%E9%BB%83%E5%A4%A7%E4%BB%99_%28%E9%A6%99%E6%B8%AF%E5%9C%B0%E6%96%B9%29)界定本次範圍，沿用地政總署樓宇輪廓和地形、OpenStreetMap 道路及現有六個的士站。竹園北面的獅子山山脊按地政總署 5 米高程模型抽樣，接合九龍塘和慈雲山，只作遠景。

- 參考[嗇色園黃大仙祠](https://www.wongtaisintemple.org.hk/)與[城規會圖則](https://www.tpb.gov.hk/en/uploads/TPB/general/R_S_K8_24_Plans.pdf#page=3)，重畫大殿簷脊、柱廊、階台、牌坊和前庭。黃大仙廣場的裝飾取材自[社區藝術裝置](https://www.wenweipo.com/s/202410/20/AP67141265e4b0d711721590a3.html)。
- [港鐵黃大仙站資料](https://tnews.mtr.com.hk/alert/AltTrans/leaflet/WTS.pdf)用於核對出入口。黃大仙中心分南、北兩館，立面取材自[領展南館照片](https://www.linkreit.com/-/media/linkreit/investor-relations/financial-reports-and-presentations/presentations/2025-2026/presentation/20260527_ar202526-annual-results-presentation.pdf?rev=a9a8ca7cfd054fe292106dea3855a759#page=5)，簡化紅色迴紋及燈帶。
- 按[黃大仙下邨](https://zh.wikipedia.org/wiki/%E9%BB%83%E5%A4%A7%E4%BB%99%E4%B8%8B%E9%82%A8)分期及[龍興公共圖書館](https://www.hkpl.gov.hk/tc/locations/wong-tai-sin/library/lung-hing.html)位置配置樓座和入口。竹園、馬仔坑的場館參考[康文署設施表](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?did=16&ftid=0)。[聖母醫院](https://www.ha.org.hk/visitor/ha_hosp_details.asp?Content_ID=100155&Lang=CHIB5)按現有圖資表現，未模擬重建各階段。
- 上落點設於鄰近車路，不駛進行人廣場、車站樓梯或廟內。商舖、色彩、窗格、地面設施與上落位置均為遊戲近似，街景人物保持靜止。

### 新蒲崗重製

依[新蒲崗地方沿革](https://zh.wikipedia.org/wiki/新蒲崗)劃分八街工業區、爵祿街及崇齡街舊區、景福街商場與東面住宅。沿用既有 OSM 道路、單行限制、地政總署分層輪廓和高程，橫跨樂富、啟德、新蒲崗等圖幅。保留四個的士站和原有目的地識別碼，新增 35 個路旁目的地。商場樓層和活動場地共用地面入口，導航終點為遊戲可停車路段的近似位置。

- [Mikiki](https://www.shkp.com/zh-HK/our-business/hong-kong-properties/shopping-malls/mikiki)、[新蒲崗公共圖書館](https://www.hkpl.gov.hk/tc/locations/wong-tai-sin/library/san-po-kong.html)、[東華三院東蒲](https://www.tungwah.org.hk/wp-content/uploads/2025/03/esg_C03.pdf#page=18)、[日新舍](https://sunnyhouse.hk/)、[萬廸廣場](https://www.billion.hk/projects/maxgrandplaza)及[考評局新蒲崗辦事處](https://www.hkeaa.edu.hk/tc/about_hkeaa/offices/1000)用以核對商場層數、名稱、地址和建築特色。以招牌、窗格、裝卸區及簷燈表現沿街差異，店舖、顏色及夜間亮窗為美術推演。
- [康文署場館資料](https://www.lcsd.gov.hk/clpss/tc/webApp/PhoneAddress.do)和[黃大仙區議會文件 24/2025](https://www.districtcouncils.gov.hk/wts/doc/2024_2027/tc/committee_meetings_doc/DFWC/28990/DFWC_M11_024.pdf#page=1)用以區分六合街東啟德體育館與四美街體育館。四美街採用 OpenStreetMap 貢獻者圖徵 1451584731、1451584733、1451584734 作參考，場館高度、外觀及天台兩個籃球場位置為近似值，搜尋新館會導航至東啟德遊樂場附近，未假定開放日期。彩虹道球場沿用原有圖資。

## 西環補修與西角（2026 年 12 月 16 日）

沿用[西環](https://zh.wikipedia.org/wiki/西環)的西營盤、石塘咀及堅尼地城三段，保留三區原有路網與的士站。「西角 West Point」為皇后大道西與薄扶林道交界的歷史地名，與辦公樓「西港中心 Westpoint」分列。依[警務處沿革](https://www.police.gov.hk/offbeat/781/chi/f02.htm)區分第一代七號差館舊址與德輔道西的西區警署，舊址只作地名定位。
- [差餉物業估價署樓宇名稱](https://www.rvd.gov.hk/doc/en/urban.pdf#page=515)、[西區裁判法院](https://zh.wikipedia.org/wiki/西區裁判法院)及[建築署宿舍重建項目](https://www.archsd.gov.hk/tc/projects/capital-projects-under-detail/073JA.html)用於核對位置和用途。沿用地政總署建築輪廓 14269707、14218286，參照 OpenStreetMap 貢獻者圖徵 1359188227 繪製工地。窗格、招牌、圍板及工序為遊戲概括。
- [環保署港島西廢物轉運站](https://www.epd.gov.hk/epd/tc_chi/environmentinhk/waste/prob_solutions/msw_iwts.html)和[古蹟辦歷史地點資料](https://www.amo.gov.hk/filemanager/amo/common/form/build_hia_government_historic_sites.pdf)供海旁修繕參考。東華痘局拱門與奠基石按舊展示址表達。泳棚岸石、碼頭貨櫃和閘口為近似造型，貨物裝卸區和轉運站的士落客點均在閘外。
- 核對香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)與[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)路線，保留德輔道西電車主線與屈地街車廠出入線。



## 上環街區重製

依照[上環條目](https://zh.wikipedia.org/wiki/上環)和[中西區文物徑上環段](https://www.amo.gov.hk/tc/heritage-trails/cw-trails/sheungwan/section-b/index.html)選取地標。按[西港城](https://www.amo.gov.hk/tc/heritage-trails/cw-trails/sheungwan/section-b/b35/index.html)、[文武廟建築群](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_96/index.html)和[必列者士街會所](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_134/index.html)資料重畫拱窗、磚石、門廊和屋脊。參考[信德中心](https://www.shuntakgroup.com/en/business/property/portfolio/1045)及[康文署場地資料](https://www.lcsd.gov.hk/clpss/sc/webApp/Facility/Details.do?did=1&fcid=&ftid=0)分開商場、碼頭與市政設施入口。

站口依[港鐵街道圖](https://www.mtr.com.hk/archive/ch/services/maps/shw.pdf)命名，E4 和 E5 共用林士街落客點。對照[電車路線](https://www.hktramways.com/en/interactive-map/)及現有路網保留西港城回轉線。古玩、南北行、海味、找換店陳列、匯價及商號為遊戲美術設定。公園、古蹟與商場為外觀近似，行人路及門廊沒有開放為行車道。

## 中環（2026 年 12 月 16 日）

參考[中環](https://zh.wikipedia.org/wiki/中環)、[中環街市](https://www.centralmarket.hk/tc/conservation)、[香港大會堂](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_132/index.html)及[都爹利街石階及煤氣路燈](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_08/index.html)。站口及沿線交通參照[港鐵](https://www.mtr.com.hk/archive/ch/services/maps/cen.pdf)、[香港電車](https://www.hktramways.com/en/interactive-map/)、[OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)、地政總署及運輸署資料。街景、店號和夜間燈光為遊戲演繹，保留原圖郵政總局外觀。車道標高及上落客點經遊戲調整。


## 金鐘及添馬重製（2026 年 12 月 17 日）

- 以[金鐘](https://zh.wikipedia.org/wiki/金鐘)及[添馬](https://zh.wikipedia.org/wiki/添馬)釐清兩地關係。夏慤道南側以金鐘站、金鐘道商業帶及法院道為主，北側政府建築群和海濱另設添馬地名。遊戲顯示範圍並非行政界線。
- [添馬建築設計](https://www.hok.com/projects/view/tamar-government-complex-hong-kong/)、[立法會採光設施](https://www.legco.gov.hk/en/about-legco/green-features.html)、[康文署添馬公園](https://www.lcsd.gov.hk/en/parks/tp/)用於雙翼、空中連接、議事廳、園路、草坪和露天劇場的外形參考。沿用本區既有地圖、地形與樓宇資料。模型用程序生成，入口、園景和燈光屬近似表達。
- 依[金鐘站街道圖](https://www.mtr.com.hk/archive/en/services/maps/adm.pdf)、[太古廣場交通指引](https://www.pacificplace.com.hk/zh-hk/locationandparking)及[香港電車路線圖](https://www.hktramways.com/en/interactive-map/)區分地面、平台和轉乘位置。保留三個的士站及電車路軌，整理 40 個指定目的地。地圖標記和停車判定使用遊戲可行車位置。
- 校正龍和道行車隧道收窄段、夏慤道及分層道路銜接。運輸署道路中線與遊戲道路雙向比對，16 條道路抽樣分別命中 1,261/1,293 和 1,551/1,591。太古廣場平台車道欠同名對照，其餘少量路口、轉彎和分隔行車線未吻合。詳見金鐘添馬驗收記錄。

## 港島西山脊重製（2026 年 12 月 17 日）

- [青洲](https://zh.wikipedia.org/wiki/青洲_%28中西區%29)及小青洲沿用原岸線、地形格網和水道。地表加岩石起伏及坡面顏色，不加房屋、道路或落客點。
- 以 [摩星嶺](https://zh.wikipedia.org/wiki/摩星嶺)、[沙灣坳](https://zh.wikipedia.org/wiki/沙灣坳)、[龍虎山](https://zh.wikipedia.org/wiki/龍虎山_%28香港%29)及[西高山](https://zh.wikipedia.org/wiki/西高山)核對山徑及相對位置。參考[青年旅舍交通資料](https://www.yha.org.hk/zh/hostel/jockey-club-mt-davis-youth-hostel/)與[漁護署龍虎山郊野公園](https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_lfs/cou_vis_cou_lfs.html)。西高山的汽車導航只到山頂一側的步行入口。
- [太平山](https://zh.wikipedia.org/wiki/太平山_%28香港%29)、[爐峰峽](https://zh.wikipedia.org/wiki/爐峰峽)及[奇力山](https://zh.wikipedia.org/wiki/奇力山)分別標示。依[古蹟辦守衛室資料](https://www.amo.gov.hk/filemanager/amo/common/form/Declared_Monuments_in_HK_Part_G.pdf#page=24)、[恒隆山頂廣場](https://www.hanglung.com/en-us/media/connections/our-stories/corporate/2019/201907_pg)、[凌霄閣摩天台](https://www.thepeak.com.hk/en/the-peak-experience/the-sky-terrace-428)及[明德國際醫院](https://www.matilda.org/en/our-location?location=Matilda+International+Hospital)設計外觀及到達點。核對[香港電車線網](https://www.hktramways.com/sc/interactive-map)後，保留山頂纜車與街道電車各自的路線。
- 地形以原地政總署資料為底，五處山頂採用本地 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)資料的 ele 值作局部近似。摩星嶺 269、龍虎山 265、西高山 494、太平山 552、奇力山 500 米，與部分條目不同。選取 15 段步行線簡化繪製，亭台、遺址、遊樂設施、外牆和塔高為遊戲近似。加列山道兩端沿既有橋面縱坡修整接縫，原行車方向及道路拓撲維持不變。

## 港島山腰與舊城街道（2026-12-17，本地開發版）

- [歌賦山](https://zh.wikipedia.org/wiki/歌賦山)、[馬己仙峽](https://zh.wikipedia.org/wiki/馬己仙峽)、[半山區](https://zh.wikipedia.org/wiki/半山區)、[蘇豪區](https://zh.wikipedia.org/wiki/蘇豪區_(香港))、[太平山區](https://zh.wikipedia.org/wiki/太平山區)用作地名、範圍和路口考證。地圖保留原有山地地形、道路和分層，歌賦山的地圖導航落在歌賦山道。山頂道、甘道、馬己仙峽道的路牌為行車辨識示意。兒童遊樂場按 OpenStreetMap way 584418038 範圍佈置。施勳道和歌賦山道一帶的住宅、露台和擋土牆按現有地圖輪廓作風格化處理。
- [旅發局蘇豪區](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-soho.html)、[古蹟辦廣福祠](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_138/index.html)、[清真禮拜總堂](https://www.amo.gov.hk/tc/heritage-trails/maritime-silk-road-trail/theme-3/jamia-mosque/index.html)。蘇豪與太平山街、普慶坊的店名為創作，廣福祠以三重瓦頂表現三進格局，清真寺取淺綠白飾、尖拱、圓頂及宣禮塔。清真寺的車輛目的地在摩羅廟街，扶梯和遊樂場均由鄰近車路步行前往。卑利街轉摩羅廟街的建興樓內角為遊戲轉向留空，模型與碰撞共用修整後輪廓。
- 沿用本項目 OSM、地政總署及運輸署道路和建築資料。對照[香港電車路線](https://www.hktramways.com/tc/interactive-map)，保留山下電車、山頂纜車及半山扶梯各自的交通方式。沒有新增的士站或上山電車，行人靜止。

## 灣仔街區重製（2026 年 12 月 17 日）

- 以[灣仔](https://zh.wikipedia.org/wiki/灣仔)的街區沿革為索引，沿用既有 OSM、地政總署樓宇和運輸署道路資料。按[香港電車路線圖](https://www.hktramways.com/tc/interactive-map/)保留莊士敦道和軒尼詩道的軌道及跑馬地支線。沒有把排檔、石級或行人街改作的士通道。
- [市建局和昌大押](https://www.ura.org.hk/tc/news-centre/know-more-about-urban-renewal/kmaura_2021122004)、[藍屋建築群資料冊](https://www.heritage.gov.hk/filemanager/heritage/en/content_101/ResourceKit_BlueHouseCluster.pdf)、[古蹟辦舊灣仔郵政局](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_40/index.html)供騎樓、露台、山牆及瓦頂參考。[太原街](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-tai-yuen-street.html)及[金紫荊廣場](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-golden-bauhinia-square.html)參考旅發局介紹。
- wan-chai-renew.js 按 151 個現有樓宇輪廓製作商舖，另有 18 個唐樓、公共建築及廟宇輪廓。店號、排檔、燈光、廟宇裝飾、金紫荊曲面及廣場鋪地是遊戲化近似。其餘改動包括會展、中環廣場、合和中心和七處可導航落客點。的士站沿用原資料，街景行人靜止。
- 博覽道下方繞道、告士打道匝道、堅拿道天橋、菲林明道和摩理臣山行人隧道入口按遊戲淨空修正。坡度及樓梯位置屬估算，保留行車網絡連接和分層。檢查用 node tools/check_wan_chai_remake.cjs 及 node tools/check_ho_man_tin_clearance.cjs --wan-chai。

## 東角重製 · 鵝頭嘴

- 依[東角條目](https://zh.wikipedia.org/wiki/東角)辨識百貨商圈、酒店和舊地名，沿用地政總署測繪輪廓、屋頂標高和既有電車線。[香港電車路線](https://www.hktramways.com/tc/interactive-map/)和[運輸署行人環境改善計劃](https://www.td.gov.hk/mini_site/atd/2025/tc/section8.html)用作核對。東角道固定採步行時段，於怡和街口上落客。
- 希慎廣場參考[KPF 設計說明](https://www.kpf.com/project/hysan-place)和[旅發局介紹](https://www.discoverhongkong.com/eng/place-to-go/travel.guide-hysan-place.html)重做斜向扶梯、玻璃幕牆及空中花園。百德新街和京士頓街參考[名店坊](https://hanglungmalls.com/whats-happening/6ac8642c36cfed0002e5c56e?mall=fashion-walk)。崇光保留原有跨樓大屏，沿街廣告、店舖組合、行人街家具與燈光為遊戲創作。
- 沿街更新 210 個測繪樓宇，另改商場與酒店。新增京士頓街、加寧街、渣甸街、糖街、蘭芳道、希雲街、景隆街、登龍街，合共 34 個東角目的地。修正東角 Laforet 落客點、鴻興道天橋匯入告士打道及堅拿道東落地處。

## 銅鑼灣及天后重製

按[銅鑼灣](https://zh.wikipedia.org/wiki/銅鑼灣)、[天后](https://zh.wikipedia.org/wiki/天后_(香港))核對地區關係。保留東角商圈及舊有電車路，天后以車站、電氣道及周邊街道辨認，沒有新增行政分界。沿用港島測繪樓宇和 OSM 路網、[運輸署道路中心線](https://data.gov.hk/)比對資料。興發街 OSM 1051575046 與上層 1051575043 在遊戲獨立調整縱坡，數值供駕駛模擬。地面停靠點供遊戲使用。

[康文署維園平面圖](https://www.lcsd.gov.hk/en/parks/vp/download/stp_parkmap.pdf)及 OSM 263769050、266078951、149401985、3049050101 用於草地、噴水池、亭及紀念像佈局。參考[海濱綠化資料](https://www.greening.gov.hk/filemanager/greening/en/content_94/HK_and_Islands.pdf#page=14)、[中央圖書館](https://www.hkpl.gov.hk/tc/about-us/HKCL/intro.html)、[古蹟辦天后廟](https://www.amo.gov.hk/tc/historic-buildings/monuments/hong-kong-island/monuments_15/index.html)、[電車線路](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)。船隻、屋脊陶塑、商戶、街道細節均為程序化概括，沒有匯入網頁圖片。以 dist/causeway-renew.js 記錄街面選取和建模。工具 tools/check_causeway_remake.cjs、tools/check_east_point.cjs 及 tools/check_ho_man_tin_clearance.cjs --causeway-bay 分別覆蓋導航、建模及淨空。

## 大坑重製（2026-12-17）

[大坑](https://zh.wikipedia.org/wiki/大坑_(香港))的山下舊村、浣紗街飲食店和山上住宅作為街景分區參考。核對[書館街12號](https://www.heritage.gov.hk/tc/about-us/revitalisation-scheme/tai-hang-fire-dragon-heritage-centre/index.html)、[古蹟辦蓮花宮](https://www.amo.gov.hk/tc/news/index_id_49.html)、[房協勵德邨](https://www.hkhs.com/tc/housing_archive/id/22)、[虎豹別墅](https://www.heritage.gov.hk/tc/revitalisation-scheme/batch-iii-of-revitalisation-scheme/virtual-tour-on-batch-iii-historic-buildings/haw-par-mansion/index.html)、[香港電車](https://www.hktramways.com/tc/interactive-map)。電車沿高士威道經北面，保留既有軌道。店舖、靜態火龍圖案及裝飾是程序化概括，未匯入照片。

沿用大坑原批次 OSM、運輸署中心線、地政總署建築輪廓及地形。dist/tai-hang-renew.js 記錄 109 個舊區樓宇與 38 個住宅部件，延用 17 個專屬建築部件。另加 14 處路邊目的地，保留原有的士站。大坑道天橋及嘉寧徑橋頭標高、新村街與益群道轉角退界為遊戲淨空修正。驗證見 tools/check_tai_hang_remake.cjs、tools/check_ho_man_tin_clearance.cjs --tai-hang 及 tools/check_east_point.cjs。

## 渣甸山與跑馬地重製（2026-12-17）

依[渣甸山](https://zh.wikipedia.org/wiki/渣甸山)、[跑馬地](https://zh.wikipedia.org/wiki/跑馬地)、[香港賽馬會跑馬地馬場](https://entertainment.hkjc.com/zh-hk/hospitality-venues/happy-valley-racecourse)及[香港電車](https://www.hktramways.com/tc/interactive-map/)核對住宅區、山徑、馬場及總站。沿用原批次 OpenStreetMap、運輸署道路與站點、地政總署樓宇和地形。增修跑馬地 131 幢和渣甸山 160 幢樓宇，沿用原有地標輪廓及載德街的士站。新增 21 個路邊目的地。店面、私人住宅、馬場顯示板及觀景設施為遊戲化設計。山頂為步行區，黃泥涌峽道合流口及西端橋頭按遊戲路面銜接修正。

## 灣仔九地重製（2026-12-17）

沿用原批次 OpenStreetMap、運輸署道路中心線、地政總署建築輪廓及地形。參照[奇力島](https://zh.wikipedia.org/wiki/奇力島)、[鵝頸](https://zh.wikipedia.org/wiki/鵝頸)、[摩理臣山](https://zh.wikipedia.org/wiki/摩理臣山)、[禮頓山](https://zh.wikipedia.org/wiki/禮頓山)、[加路連山道](https://zh.wikipedia.org/wiki/加路連山道)、[掃桿埔](https://zh.wikipedia.org/wiki/掃桿埔)、[黃泥涌峽](https://zh.wikipedia.org/wiki/黃泥涌峽)、[金馬倫山](https://zh.wikipedia.org/wiki/金馬倫山)、[灣仔峽](https://zh.wikipedia.org/wiki/灣仔峽)整理山海地標與別名。

- [古蹟辦遊艇會調查](https://www.amo.gov.hk/filemanager/amo/common/form/2014_Archaeological_investigation_report_RHKYC_FINAL.pdf#page=7)、[泳池資料](https://www.lcsd.gov.hk/clpss/tc/webApp/Swimming.do?swpId=4)、[伊利沙伯體育館](https://www.lcsd.gov.hk/tc/qes/contactus.html)、[南華體育會](https://scaa.org.hk/contacts/)、[警隊博物館](https://www.police.gov.hk/museum/tc/index.html)用於核對設施及路口。[甘道兒童遊樂場](https://www.lwb.gov.hk/files/download/accessibility/AO_list/LCSD%28LS%29.pdf#page=63)與[雅栢苑](https://www.rvd.gov.hk/doc/tc/urban.pdf#page=345)依政府名冊。電車核對[香港電車](https://www.hktramways.com/tc/schedules-fares/)現有走線。
- dist/wan-nine-renew.js 沿用 16 個 wx 地標部件，新增 7 個指定輪廓，另在 95 個沿街部件和 48 個山居部件共用近遠景批次。場館看台、帆旗、攤位、岩叢和花架等為遊戲化設計。山徑及山頂只供觀景。新增 9 個沿路停靠點，保留舊有 22 個 wx 編號。地圖中金馬倫山地區指向金馬麟山道盡頭。
- 黃泥涌峽道下切及大潭水塘道橋側步道標高以遊戲車身淨空校正。tools/check_wan_nine_remake.cjs 驗證目的地、路線、泊位及橋下淨空，tools/check_ho_man_tin_clearance.cjs --wan-nine 掃描分區車道。

## 佐敦谷（2026-12-18）

- 依[佐敦谷](https://zh.wikipedia.org/wiki/佐敦谷)的地名、舊邨用地與水道關係區分谷底遊樂場、游泳池和山上公園。依[康文署公園資料](https://www.lcsd.gov.hk/tc/pps/playmap/jvp.html)及[模型車場資料](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?ftid=48)表現新清水灣道入口、草坪及模型車場。網球場共用平台，泳池、水道、模型車場彎道、建築立面和招牌為遊戲化造型。
- 道路、場地、行人橋、巴士站和水道採用 [OpenStreetMap 貢獻者資料](https://www.openstreetmap.org/copyright)，對照[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)。使用[地政總署建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像、5 米數碼地形模型及九龍灣、啟德、牛池灣批次的周邊高程點。新清水灣道橋頭按行車淨空調順，東面及振華道以南只接至遊戲圖界。
- [運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)對應彩禧路、福淘街、佐敦谷北道和彩榮路。站位按車身及街道設施留出駛離空間，地標停靠點取可通車路段。
- tools/build_jordan_valley.py 和 tools/build_jordan_valley_places.py 生成路網、建築與街景。地表採用第 21 號圖幅，球場線、泳池和水道隨地表分塊載入。tools/check_jordan_valley.cjs 檢查跨區往返、泊位連接、橋面及車輪高差。
- 這批資料有 130 段道路，與相鄰圖幅共用 11 個平面座標。運輸署中心線雙向抽查涵蓋 81 段主要道路及 8 處層級轉換。遊戲至中心線 506/508 點在 10 米內且方向相符，兩點在新清水灣道與利安道交界，一點偏離約 14 米，一點走向有別。
- 反向比對的差異集中在路口、回車處及邊界。佐敦谷北道 43/44、彩霞道 53/54，兩處近路口角度不同。彩禧路 29/31、彩榮路 58/62，回車處採用 OSM 線形。振華道 109/123，近安華街兩點方向不符，其餘十二點在南界外。利安道 51/53、新清水灣道 413/418，東界外各兩點，新清水灣道另有三點在利安道交界方向不符。安華街 14/14。
- 以 tools/build_turns.py 重算涉及 jv 路段的轉向限制及的士專用道。行人橋沿用 tools/export_footbridge_map.cjs 和 tools/fit_footbridges.py 的合圖標高，保留接縫共用平台，112704694 只由近樓端連接同一門口，避免兩條接駁重疊。

## 牛頭角（2026-12-18）

- 依[牛頭角](https://zh.wikipedia.org/wiki/牛頭角)、[房委會上邨介紹](https://hos.housingauthority.gov.hk/50A/TreasureHunt/tc/upperngautaukok.html)、[房協花園大廈](https://www.hkhs.com/tc/housing_archive/id/19/scheme/4)及[港鐵屋邨遊](https://www.mtr.com.hk/ch/customer/main/tours-iconic-estate.html)區分上、下邨、花園大廈、玉蓮臺和樂華。樂華南邨停車場天台用帶圓孔的牆身和格柵，僅在近景載入。立面顏色、門面、天台構件的尺寸和朝向均為近似。牛頭角站以站外及地面出入口為主，沒有站內行車。
- [OpenStreetMap 貢獻者資料](https://www.openstreetmap.org/copyright)供道路、轉向、站口、行人橋及巴士站，配合[地政總署建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像、5 米數碼地形模型及鄰區高程點。牛頭角站前、創業街樓底車道入口、觀塘道橋坡及康寧道接縫按行車淨空調整。東、南面接到現有圖界，未延伸至整個觀塘。按[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)設創業街及海濱道兩站，停車位置已留車身淨空。
- [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)以 10 米及切線方向抽查。遊戲主路匹配 826/842。反向計入沿用的舊街道，觀塘道 430/430、功樂道 109/109、振華道 100/100、定安街 46/46、海濱道 5/5。牛頭角道 282/298，其中玉蓮臺以東一段兩套資料中心線相差約 10 至 11.5 米，保留連續的 OSM 雙向道路。其餘牛頭角道、雅麗道（15/17）、偉業街（96/102）及創業街（31/32）的差異集中在彎位和路口的線形與角度。未由匹配率推斷轉向或高度。
- tools/ngau_tau_kok_neighbors.cjs 取舊街接點及地形，tools/build_ngau_tau_kok.py、tools/build_ngau_tau_kok_places.py 生成圖幅、建築及街景。地表編號 22。tools/check_ngau_tau_kok.cjs 覆蓋新站、屋邨及跨區駕駛。

## 觀塘（2026-12-18）

- 以[觀塘](https://zh.wikipedia.org/wiki/觀塘)所述市中心、工業商貿區和海旁為主，連至翠屏和麗港城。按[創紀之城五期 apm](https://www.kwuntong.org.hk/tc/c5_13.html)的玻璃圓筒及[康文署觀塘海濱花園](https://www.lcsd.gov.hk/tc/parks/ktp/)的貨物裝卸主題處理近景。站蓋、商場外牆、吊機裝置、鋪地及夜景屬遊戲近似，沒有室內及列車服務。未延伸至完整觀塘行政區或東區海底隧道。
- [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)供道路、轉彎限制、站口、行人橋及巴士站。地政總署[建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像、5 米模型及鄰區高程點供圖幅和地表。觀塘道下通道、觀塘繞道匝道和偉發道橋下的縱坡及淨空經推算調整。按[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)設佳廉道、茜發道過海站及翠屏道、月華街普通站，遊戲停靠點已按車身淨空微調。
- 以[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)按 10 米及切線方向對照，遊戲主路匹配 2057/2071。14 個差異中 13 個距離在 10 米內但方向未達門檻，另 1 個在開源道近車站路口約 10.1 米。反向連舊路計算，觀塘道 216/216、月華街 101/101、鴻圖道 77/77。開源道 81/83、協和街 255/259、翠屏道 107/108、偉業街 295/300 的差異均在距離內但角度不符。海濱道西端 61/66、觀塘繞道碼頭段及匝道 545/551、茶果嶺道麗港城沿線和東南圖界 171/184，除角度差異外，分別有 1、3、6 個點相差約 10.4 至 13.1 米，保留連續的遊戲車道。平面抽查不代表實測標高或轉向。
- tools/kwun_tong_neighbors.cjs 提取舊路網、地形及建築，tools/build_kwun_tong.py、tools/build_kwun_tong_places.py 生成圖幅和街景，地表編號 23。tools/check_kwun_tong.cjs 覆蓋目的地往返、車道輪跡及跨區駕駛。

## 秀茂坪（2026-12-18）

- 依[秀茂坪](https://zh.wikipedia.org/wiki/秀茂坪)辨認屋邨、山坡和公共設施，範圍由曉光街及秀明道延伸至寶達、安達和安泰。按房委會的[安達商場](https://www.housingauthority.gov.hk/tc/commercial-properties/shopping-centres/list-of-shopping-centres/details/on-tat/index.html)區分南北翼，參考[安泰商場資料](https://www.housingauthority.gov.hk/common/pdf/commercial-properties/shopping-centres/shopping-centres-under-construction/On%20Tai%20Shopping%20Centre_brochure%2020180406.pdf)。外牆、入口、坡地平台及橋面高度為遊戲近似。未建室內及將軍澳隧道。
- [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)供道路、轉彎限制、行人橋及巴士站。地政總署[建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像、5 米地形及鄰區高程點供圖幅和地表。按[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)設安翠街、安茵街、寶達公共運輸交匯處、秀明道、聯合醫院五個普通站。醫院停靠點沿秀雅道調整，寶達採用站內專道。
- [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)以 10 米距離和切線方向核對，遊戲主路匹配 1590/1624。20 處在距離內但方向不同，秀茂坪道近連德道 13 處及寶琳路 1 處相差約 11–13 米。反向連既有道路計，秀茂坪道 424/433、秀明道 141/144、曉光街 159/160、寶琳路 147/155、安秀道 463/472、安健道 191/209、安茵街 80/80、安翠街 49/49、秀雅道 26/36、將軍澳道 271/275。超出距離的點集中於安健道斜坡、秀雅道醫院彎位和通道、寶琳路及秀明道轉彎。上述差異保留 OSM 的連續車路，不能據此確認現場車道走線或轉向。
- tools/sau_mau_ping_neighbors.cjs 讀取觀塘、佐敦谷等鄰區。tools/build_sau_mau_ping.py 和 tools/build_sau_mau_ping_places.py 生成圖幅和街景，tools/sau_mau_ping_imagery.py 生成影像，地表編號 24。tools/check_sau_mau_ping.cjs 驗證新站與地點、專屬模型歸屬、跨區導航、坡道及車輪高差。

## 藍田（2026-12-18）

- 依[藍田](https://zh.wikipedia.org/wiki/%E8%97%8D%E7%94%B0_%28%E9%A6%99%E6%B8%AF%29)辨認滙景、啟田、德田、平田、興田、廣田與公園山坡。參照[港鐵站圖](https://www.mtr.com.hk/archive/en/services/leaflet_2016/LAT.pdf)及[藍田公共圖書館](https://www2.hkpl.gov.hk/tc/locations/kwun-tong/library/lam-tin.html)整理車站、商場和綜合大樓。遊戲只呈現外觀，地面入口與停車點按車輛可達的位置選取。這次沒有開通東區海底隧道或將軍澳隧道。
- [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)供道路、轉彎限制、行人橋及巴士站。地政總署[建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像、5 米地形及鄰區高程點供圖幅和地表。依[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)設藍田公共運輸交匯處、安田街、碧雲道、德田街四個普通站。秀雅道聯合醫院站沿原車道調整 4 米，留出掉頭空間。
- [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)按 10 米距離和切線方向核對，遊戲主路 705/730。連德道 24 個樣點相距約 10–15.4 米，另有一個在距離內但方向不同。反向連既有道路計，啟田道 138/139、碧雲道 178/179、連德道 71/94、鯉魚門道 274/277、安田街 95/96、慶田街 35/35、德田街 84/85、平田街 22/22、匯景道 57/57。保留 OSM 連續線形，橋面和接坡按遊戲淨空調整，未作現場測量。
- tools/lam_tin_neighbors.cjs 讀取觀塘和秀茂坪等舊圖幅。tools/build_lam_tin.py、tools/build_lam_tin_places.py 生成地形路網和街景。tools/lam_tin_imagery.py 生成影像，地表編號 25。tools/check_lam_tin.cjs 核對地點、模型歸屬、的士站、雙向行駛及車輪高差。

## 油塘（2026-12-18）

- 按[油塘](https://zh.wikipedia.org/wiki/%E6%B2%B9%E5%A1%98)梳理港鐵站、山坡屋邨、工業區及海旁住宅。大本型的石色外牆、藍綠玻璃及天台球場參照[房委會年報](https://www.housingauthority.gov.hk/mini-site/haar1213/pdf/en/HKHA%20Annual%20Report%202012-2013.pdf#page=55)。建築外觀、招牌、停泊船及接坡均為遊戲簡化表達。
- [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)供街道、海岸、轉向、天橋及站點，按[鯉魚門徑回旋處](https://www.openstreetmap.org/node/1273448041)補順時針行車軌跡。地政總署[建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像和 5 米地形配合鄰區高程點。依[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)在大本型和鯉魚門徑各設一個普通站。沿用藍田版本已收錄的油塘站出口與巴士站。
- 對照[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)，以 10 米及切線方向為準，遊戲主路 828/829，茶果嶺道接觀塘一點偏 12.6 米。反向連既有道路計，油塘道 88/99（西段三點偏 14.8 至 30.9 米，其餘方向有別）、茶果嶺道 368/371（近高輝道分支三點約 10.0 至 10.1 米）、高超道 212/215、鯉魚門道 133/139、碧雲道 71/76、高輝道 93/94（後四條未合點在 10 米內但切線方向有別），四山街 64/64、崇信街 36/36、欣榮街 27/27。保留連通的車道，不延伸至將軍澳或開通東隧。

## 觀塘區七區立面重製

按[九龍灣](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E7%81%A3)、[佐敦谷](https://zh.wikipedia.org/wiki/%E4%BD%90%E6%95%A6%E8%B0%B7)、[牛頭角](https://zh.wikipedia.org/wiki/%E7%89%9B%E9%A0%AD%E8%A7%92)、[觀塘](https://zh.wikipedia.org/wiki/%E8%A7%80%E5%A1%98)、[秀茂坪](https://zh.wikipedia.org/wiki/%E7%A7%80%E8%8C%82%E5%9D%AA)、[藍田](https://zh.wikipedia.org/wiki/%E8%97%8D%E7%94%B0_%28%E9%A6%99%E6%B8%AF%29)、[油塘](https://zh.wikipedia.org/wiki/%E6%B2%B9%E5%A1%98)核對地區、屋邨、商場及公共設施。沿用原區的測繪輪廓、標高、站點與道路。以下資料用於外觀取捨，窗格、照明、廣告、植物與門廊均為遊戲簡化設計。

- 九龍灣 MegaBox 的紅色量體與圓形玻璃參考 [Wong Tung](https://www.wongtung.com/en/projects/enterprise-square-5-megabox/) 和 [JERDE](https://www.jerde.com/projects/8156/megabox)。佐敦谷保留淘大商場與泳池出入口的不同標高，分別以金屬豎肋和淺色雨篷強調入口。
- 牛頭角樂華南邨停車場天台的連續藍色圓洞參考[現場照片](https://www.explorest.com/places/hong-kong/ngau-tau-kok/circular-structure-at-lok-wah-south-estate-garage-rooftop)。觀塘裕民坊參考[平台綠化與玻璃立面](https://www.oshc.org.hk/oshc_data/files/AwardsCampaigns/OH/2021/OHA2021-22_proceeding.pdf#page=67)，apm 用原創靜態屏幕圖案。
- [秀茂坪商場](https://dw-media.tkww.hk/epaper/wwp/20241202/b01-1202.pdf#page=1)重點為藍綠色弧面與坡道入口，[藍田綜合大樓](https://www.hanison.com.hk/pdf/reports/2012727172226_1.pdf#page=13)為直立招牌及退台。油塘大本型的採光頂、空中花園及球場參考[房委會建築介紹](https://hos.housingauthority.gov.hk/50A/TreasureHunt/tc/domain-architecture.html)。

## 觀塘區補圖及沿岸重製 · 2026-12-19

地名和範圍參考[平山](https://zh.wikipedia.org/wiki/%E5%B9%B3%E5%B1%B1_%28%E9%A6%99%E6%B8%AF%29)、[茶寮坳](https://zh.wikipedia.org/wiki/%E8%8C%B6%E5%AF%AE%E5%9D%B3)、[四順](https://zh.wikipedia.org/wiki/%E5%9B%9B%E9%A0%86)、[安達臣道發展計劃](https://zh.wikipedia.org/wiki/%E5%AE%89%E9%81%94%E8%87%A3%E9%81%93%E7%99%BC%E5%B1%95%E8%A8%88%E5%8A%83)、[晒草灣](https://zh.wikipedia.org/wiki/%E6%99%92%E8%8D%89%E7%81%A3)、[茶果嶺](https://zh.wikipedia.org/wiki/%E8%8C%B6%E6%9E%9C%E5%B6%BA)、[觀塘仔灣](https://zh.wikipedia.org/wiki/%E8%A7%80%E5%A1%98%E4%BB%94%E7%81%A3)、[鯉魚門](https://zh.wikipedia.org/wiki/%E9%AF%89%E9%AD%9A%E9%96%80)、[三家村](https://zh.wikipedia.org/wiki/%E4%B8%89%E5%AE%B6%E6%9D%91_%28%E4%B9%9D%E9%BE%8D%29)。茶寮坳標示山口，四順標示屋邨群。觀塘仔灣與油塘灣共用地名索引。山徑、海傍道及漁村內街只引導至外圍公路。

- [平山、彩雲道一帶](https://www.housingauthority.gov.hk/mini-site/haar1011/tc/common/download/07-business_review_ch2.pdf#page=10)以山脊和彩興路為定位。[順利與順安](https://www.districtcouncils.gov.hk/wts/doc/2024_2027/tc/dc_meetings_doc/28966/DC_M9_016.pdf#page=9)連接清水灣道、新清水灣道、利安道及順緻街。安達臣道範圍以安達、安泰為主，銜接安秀道和山口，未包括整片[石礦場發展用地](https://www.cedd.gov.hk/sc/our-projects/major-projects/index-id-67.html)。
- 晒草灣按[康文署場地](https://www.lcsd.gov.hk/clpss/tc/webApp/PhoneAddress.do)及運動場地圖整理。茶果嶺補上[海濱平台](https://www.greening.gov.hk/filemanager/greening/en/content_94/Tree_Landscape_Map_Augmented_Final_20250617.pdf#page=14)和[天后廟](https://www.ctc.org.hk/temple/%E8%8C%B6%E6%9E%9C%E5%B6%BA%E5%A4%A9%E5%90%8E%E5%BB%9F/)的麻石外牆、凹入門面和平脊。鯉魚門參照旅發局的[海鮮街牌坊](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-lei-yue-mun-seafood-district.html)和旅遊事務署的[海旁燈塔](https://www.tourism.gov.hk/LYMProject/tc/ip3.html)。沿岸外觀、招牌、遊樂場鋪面、燈塔與廟前石壆作簡化表現。
- [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)供路網、行人連接及轉向資料，配合地政總署[建築資料](https://portal.csdi.gov.hk/server/rest/services/common/landsd_rcd_1637211194312_35158/MapServer/0)、正射影像及 5 米地形。高程點沿用佐敦谷、秀茂坪相鄰圖幅，橋面及接駁坡度經推算。[運輸署的士站資料](https://data.gov.hk/en-data/dataset/hk-td-tis_37-taxi-stands/resource/29635792-e286-402d-92bb-dc8586c649f7)對應利安道利溢樓及利明樓兩站。
- 對照[運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)，以 10 米及切線方向檢查，遊戲主要道路 271/283 點符合。清水灣道分岔及折返處 9 點距離偏差 11.5 至 19 米，另有 3 點方向不符。反向比對利安道 19/19、新清水灣道 59/59、安秀道 70/71、順緻街 3/3、清水灣道 105/106，兩個方向不符的樣點位於安秀道交界。順利邨道及順安道在新增地界內沒有可比對的署方樣點，未計作通過。

## 九龍街景中的港鐵列車

- 觀塘綫沿[觀塘道](https://zh.wikipedia.org/wiki/%E8%A7%80%E5%A1%98%E9%81%93)架空，從彩虹方向洞口經[九龍灣](https://www.mtr.com.hk/archive/ch/services/layouts/kob.pdf)、[牛頭角](https://www.mtr.com.hk/archive/ch/services/maps/ntk.pdf)及[觀塘站](https://www.mtr.com.hk/archive/en/services/layouts/kwt.pdf)至藍田方向的引道。月台和站廳分層，列車外形參照港鐵[市區綫八卡列車](https://www.mtr.com.hk/ch/corporate/projects/projects_ops_improve_train.html)。
- [東鐵綫](https://www.hyd.gov.hk/tc/road_and_railway/railway_network/er/index.html)選取九龍塘、界限街、旺角東以南至何文田和紅磡北面的露天段。[九龍塘站](https://zh.wikipedia.org/wiki/%E4%B9%9D%E9%BE%8D%E5%A1%98%E7%AB%99_%28%E9%A6%99%E6%B8%AF%29)的地面月台行走[九卡列車](https://www.mtr.com.hk/archive/corporate/en/press_release/PR-20-029-C.pdf)，觀塘綫在該站地下通過。
- 雙線平面走向取自[OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)的鐵路資料，按 ODbL 使用。按遊戲地形、行車天橋及隧道淨空調整標高、支柱和洞口，四段共約 6.15 公里。地底及上蓋內部省略。列車為街景模擬，每方向約 96 或 104 秒一班，停站約 13 秒，遊戲時間凌晨 1 時 20 分至 5 時 45 分停止發車。實際班次以港鐵公布為準。

## 北角、炮台山與寶馬山（2026-12-19）

- 街區分界及地標選取參考[北角](https://zh.wikipedia.org/wiki/北角)、[炮台山](https://zh.wikipedia.org/wiki/炮台山)及[寶馬山](https://zh.wikipedia.org/wiki/寶馬山)。遊戲從天后向東延伸至渣華道東端、北角政府合署一帶，山上經雲景道、天后廟道及寶馬山道到校園徑。地區名稱按行車位置近似劃分。
- 平面線位、單行方向、轉向限制、軌道及前皇都戲院輪廓源自 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，依 ODbL 使用。地政總署的樓宇、高程和正射影像，以及運輸署的道路中心線與的士站資料，沿用本頁所列來源及使用條款。和富道、城市花園道為市區站，北角道為過海站。步行區、碼頭及校園使用附近公路落客點。
- 參照香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)及[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)路線圖。石塘咀往北角班次經春秧街到北角總站，直行班次沿英皇道至圖幅邊緣。停站時間、月台尺寸和車距為遊戲設定。
- 外觀參考[油街實現](https://www.archsd.gov.hk/tc/exhibition/8516_Phase_II_Development_of_Oil_Street_Art_Space.html)、[前皇都戲院文物評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/N46_Appraisal_Chin.pdf)、[北角碼頭](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=856)、[東岸板道](https://www.info.gov.hk/gia/general/202512/28/P2025122800075.htm)及[香港樹仁大學校園設施](https://www.hksyu.edu/tc/campus/Campus-facilities)。戲院採用歷史外觀。拱架、浮雕、檔口、校舍細節及板道以簡化幾何表現，商戶招牌為示意。部分路面、碼頭和天橋高度已按遊戲地形調整。

## 七姊妹（2026-12-19）

- 地名和地標參考[七姊妹](https://zh.wikipedia.org/wiki/七姊妹_(香港))。從電照街到英皇道與渣華道交界，沿用北角的地政總署及運輸署資料、[OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)的道路與設施位置（ODbL）及香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)、[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)路線。
- 另參考[香港郵政](https://ec-ship.hongkongpost.hk/platform/data/CDA_Appendix_C1.pdf#page=2)、[香港殯儀館](https://www.hongkongfuneralhome.com/tc/?c=contact)及康文署的[籃球場](https://www.lcsd.gov.hk/tc/facilities/facilitieslist/facilities.php?ftid=11)和[乒乓球檯](https://www.lcsd.gov.hk/clpss/tc/webApp/Facility/Details.do?ftid=45)資料。街區界線、門面、燈光、球場佈局和落客位置按遊戲需要簡化，部分目的地在附近街口落客。

## 鰂魚涌、康山與太古城（2026-12-19）

- 地名和選景參考[鰂魚涌](https://zh.wikipedia.org/wiki/鰂魚涌)、[康山](https://zh.wikipedia.org/wiki/康山)及[太古城](https://zh.wikipedia.org/wiki/太古城)。從渣華道東端經英皇道、康山道到太古城道，北至海濱，南至柏架山道自然徑入口及康怡花園一帶。遊戲分界按街道和山勢近似劃定。東區走廊現已接通西灣河，東區海底隧道可通往九龍。
- 道路、單行方向、轉向、行人天橋、軌道、球場及滅火輪輪廓取自 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，依 ODbL 使用。沿用地政總署的樓宇輪廓、高程、正射影像及運輸署的道路中心線和的士站資料。新增太古城中心二期外太古城道市區站。按香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)、[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)站序延伸至太古城道，保留北角折返線。
- 商場與山徑地標另參考[太古地產](https://www.swireproperties.com/zh-hk/portfolio/current-developments/taikoo-place-and-cityplaza/cityplaza/cityplaza-mall/)及[古物古蹟辦事處](https://www.amo.gov.hk/tc/about-us/online-articles/20231026/index.html)。幕牆、住宅窗台、屋頂、展船上層、招牌和夜燈均為程序化近似造型。高架路面、合流坡度及球場平台高度由資料推算。公園與展覽館使用附近公路落客點，行人通道不供車輛通行。

## 西灣河（2026-12-21）

- 參考[西灣河](https://zh.wikipedia.org/wiki/西灣河)的舊區、填海區和山坡分佈。太古城東接筲箕灣道、太安街及西灣河街，北至鯉景道、太康街和渡輪碼頭，南沿耀興道接興東邨及耀東邨。東端包含經愛賢街回程的路網，遊戲分界為近似範圍。東區走廊和筲箕灣道在開放範圍末端可停車返回，未開放全段往柴灣的路線。
- 道路、轉向限制、行人通道及電車軌道取自 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)，依 ODbL 使用。沿用地政總署樓宇、正射影像及地形高程，按運輸署道路中心線和的士站資料核對。加入鯉景道、嘉亨灣、太祥街過海站、興東邨、耀東邨及回程段愛東商場共六站。嘉亨灣保留有蓋的士通道。電車站參考香港電車[東行](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)及[西行](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)路線，電車廠只作路旁目的地。
- 22 個地點以街道上落點定位。選景另參考[西灣河文娛中心](https://www.lcsd.gov.hk/tc/swhcc/aboutus/locationmap.html)、[香港電影資料館](https://www.filmarchive.gov.hk/tc/web/hkfa/about-us.html)及[運輸署渡輪資料](https://www.td.gov.hk/tc/transport_in_hong_kong/public_transport/ferries/service_details/)。太安樓小食舖、蘇豪東餐廳、碼頭閘口、法院、嘉亨灣、逸濤灣和山坡屋邨按樓體分層製作。招牌、窗格、入口、簷篷及天台設備為遊戲化近似，渡輪目的地為場景標示。

### 三條過海隧道雙向洞口及內壁（2026-12-21）

- 紅隧參照[紅磡入口](https://commons.wikimedia.org/wiki/File:North_portal,_Cross-Harbour_Tunnel,_Hong_Kong.jpg)及[管內照片](https://commons.wikimedia.org/wiki/File:Hk-cross-harbour-tunnel-005.png)。西隧、東隧參照[中信泰富年報公路隧道圖輯](https://www1.hkexnews.hk/listedco/listconews/sehk/2012/0320/ltn20120320521_c.pdf#page=52)及[東隧照片](https://www.hkexnews.hk/listedco/listconews/sehk/2006/0410/0267/cwf105.pdf#page=17)。只作外觀參考，無嵌入相片。
- 依現有路網分方向接合管道，修順紅隧與西隧兩岸縱坡，保留東隧原有縱斷面。洞口中英文門楣、車道燈、牆磚色帶、反光標記、頂燈、設備櫃及間距為遊戲近似，未按實地逐件測繪。沿用原有收費與行車規則。

### 中環及灣仔繞道海面修正（2026-12-21）

- 依遊戲內最終縱坡，延長中環東行管道及博覽道附近匝道在填海地底的海面裁切範圍。只調整地下水面網格，保留海岸線、路面、導航與收費。

### 筲箕灣至港島鯉魚門 · 2026-12-21

街道、電車及海岸取自 [OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)（ODbL），配合香港地政總署地形、樓宇、正射影像及運輸署道路與的士站資料。另參照[香港電車](https://www.hktramways.com/tc/interactive-map/)、[香港抗戰及海防博物館](https://hk.waranddefence.museum/tc/web/mcd/about-us.html)和[鯉魚門公園](https://www.lcsd.gov.hk/tc/camp/p_lymp.html)。東大街商舖、避風塘泊船、堡壘、站台及閘前迴車位置均為遊戲化重現。鯉魚門公園及博物館在公共道路旁上下車。

## 2026-12-21 柴灣、柴灣坳及杏花邨

- 參考[柴灣](https://zh.wikipedia.org/wiki/柴灣)、[柴灣坳](https://zh.wikipedia.org/wiki/柴灣坳)及[杏花邨](https://zh.wikipedia.org/wiki/杏花邨)判讀舊海灣、填海區、山坳與住宅平台的關係。地點按[港鐵杏花邨物業資料](https://www.mtr.com.hk/ch/corporate/properties/il_hengfachuen.html)、[杏花邨站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/hfc.pdf)、[柴灣站街道圖](https://www.mtr.com.hk/archive/ch/services/maps/chw.pdf)和[歷史博物館羅屋民俗館介紹](https://hk.history.museum/tc/web/mh/about-us/law-uk-folk-museum.html)核對。建築為遊戲外觀近似，無室內複製。
- 延用 OpenStreetMap contributors（ODbL）道路、轉向、步橋、海岸、鐵路及公園資料，結合地政總署建築物、正射影像、地形及運輸署街道中心線、的士站資料。港島增量輸入在 work/chaiwan/combined，合併筲箕灣舊圖幅，與 tools/build_kennedy_town.py 共用。保留原有地圖投影和圖幅大小。新舊原始資料比對增加 364 個道路 ID、901 個建築 ID，舊 ID 均保留。站房重合的 14255124 由 14044536 表現，創富道車廠上層從裙樓頂開始。
- 東區走廊經阿公岩至杏花邨，柴灣道翻越柴灣坳，兩路均可往返筲箕灣。盛民里迴旋處沿平台調平。柴灣站一帶以街面高度修正鐵路和站房對地形的影響。地圖在小西灣道接駁處止步。醫院、公園、海濱採用附近公路落客，車廠內部及步道不開放行車。
- 新增三個中英地區索引、26 個具名目的地及五個的士站。28 常平街、29 金源里、33 吉勝街、38 杏花新城為普通站，39 杏花邨街市為過海站。入口、燈光與候車區按遊戲車身淨空微調。
- [香港電車東行路線](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)止於筲箕灣。港島綫杏花邨至柴灣以兩向 OSM 軌道合成約 1.87 公里地面及高架路段，站房遮蔽部分軌道。橋面縱坡、墩位、車輛外觀、八卡列車停站與班距為遊戲模擬。沿線按距離載入，車輛共用現有幾何，沒有新增常駐整區貼圖。公園水面取自 OSM 101220539、1318933664，球場和羅屋前院採用簡化實景配置。
- 聯動檢查為 tools/check_chai_wan.cjs、tools/check_island_arterials.py、tools/check_metro.cjs、tools/check_ho_man_tin_clearance.cjs --north-point。驗收與性能數據見本地輸出「柴湾-验收.md」。

## 小西灣 · 2026-12-21

- 根據[小西灣地區沿革及屋苑](https://zh.wikipedia.org/wiki/小西灣)、康文署[小西灣運動場](https://www.lcsd.gov.hk/clpss/sc/webApp/Facility/Details.do?ftid=38)與電影推廣服務科[小西灣綜合大樓](https://fpf.ccidahk.gov.hk/tc/location/detail.php?id=1583)配置海濱、看台、球場與社區設施。立面、指示牌、入口、場內座席及照明按遊戲比例簡化。
- 沿用 work/chaiwan/combined 內 OpenStreetMap contributors（ODbL）海岸、街道、轉向限制及步橋，配合地政總署正射影像、地形、建築物及運輸署道路中心線與的士站資料。以 tools/build_kennedy_town.py 延伸港島圖幅。小西灣道環路現已接通柴灣道。海濱步道、校園及巴士專用通道不開放的士行駛。[電車東行路線](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf)仍以筲箕灣為終點。
- 小西灣綜合大樓為區名導航落點，共 20 個具名目的地。藍灣半島公共運輸交匯處設 40 號過海站及 41 號市區站。42 號近富景花園，43 號在運動場對面。交匯處的士通道按 OSM 分流，出口接共用的三段支路。底層按轉彎淨空開孔，上蓋按商場外輪廓連合，車道高度與站位按遊戲車身微調。
- tools/check_siu_sai_wan.cjs 覆蓋區名搜尋、目的地雙向導航、候客、車道權限、富景花園彎位及跨區行車。tools/check_ho_man_tin_clearance.cjs --north-point 包括新地標和海濱步道。詳見本地「小西湾-验收.md」。

## 東區山海及歌連臣角道（2026-12-22）

- [柏架山](https://zh.wikipedia.org/wiki/柏架山)、[小馬山](https://zh.wikipedia.org/wiki/小馬山)、[畢拿山](https://zh.wikipedia.org/wiki/畢拿山)及[大風坳](https://zh.wikipedia.org/wiki/大風坳_%28畢拿山%29)以地政總署地形圖和測量點塑造山脊。柏架山主峰有測量柱，兩個副峰有球形雷達罩。登山接駁取柏架山道自然徑入口或畢拉山道口，遵循[郊野公園一般車輛限制](https://www.discoverhongkong.com/tc/place-to-go/travel.guide-mount-parker.html)。
- [白沙灣](https://zh.wikipedia.org/wiki/白沙灣_%28港島東區%29)保留填海後的[杏花邨](https://zh.wikipedia.org/wiki/杏花邨)，補上海濱欄杆和休息亭。[西灣山](https://zh.wikipedia.org/wiki/西灣山_%28柴灣%29)和[歌連臣角](https://zh.wikipedia.org/wiki/歌連臣角)加入炮台、探射燈碉堡及黑角頭燈塔等外景。造型、植被、山頂標高及步行接駁取近似值。電車維持筲箕灣總站。
- OpenStreetMap contributors（ODbL）路網、海岸及步橋，地政總署建築輪廓、地形和正射影像，運輸署道路中心線。歌連臣角道西段按單行方向經石澳道接大潭道，東段至懲教所閘外。普通日路網未模擬[掃墓期間交通管制](https://www.info.gov.hk/gia/general/202609/25/P2026092400571.htm)。黑角頭燈塔不設的士直達。

## Tesla Model Y 私家車
2026-12-22 參考 [香港實車圖輯](https://ezone.hk/article/20059292/全新tesla-model-y港版到貨-全港首試體驗-八大升級項目舒適度提升)、[右軚內裝](https://paultan.org/cn/2025/01/24/2025-tesla-model-y-rhd-live-gallery-price-from-rm195k/)、[外觀多角度](https://www.cardekho.com/tesla/model-y/pictures/exterior) 及 [CarExpert 試車圖輯](https://www.carexpert.com.au/car-reviews/2025-tesla-model-y-review-2) 重建 2025 年改款五座後驅版。亮黑車身、深色玻璃車頂、分體頭燈、貫穿尾燈及橫置中控屏採用原創簡化幾何與材質。沒有的士頂燈、的士門字、空車牌或計程錶。圖片只作參考。
依據 Tesla 香港 [車身尺寸](https://www.tesla.com/ownersmanual/modely/zh_hk/GUID-1E76B638-7B12-4D9A-8767-94B7F1E92A0E.html) 與 [車輪規格](https://www.tesla.com/ownersmanual/modely/zh_hk/GUID-FDDB10EF-FFA9-46EB-B8CC-03614AE92B6B.html)，車長 4.790 米、車寬 1.920 米、車高 1.624 米、軸距 2.890 米，選用 255/45 R19。鏡位、座椅與車廂斷面按照片估算。車庫數據來自遊戲物理，駕駛手感、HK$75 日租及 Harbour Go 專屬接單均為遊戲設定。每單零、一、兩件收費行李的機率為 65%、30%、5%，每件另收 HK$6。停在的士站仍可換車或休息。
