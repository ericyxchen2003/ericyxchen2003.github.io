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
梳士巴利道兩條覆蓋段與[政府地下隧道輪廓](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/412)核對。高架段參照[高架路面圖層](https://ginfo.cedd.gov.hk/server/rest/services/Basemap/MapServer/403)及高程點。九龍公園徑北段的圖層覆蓋不完整，架空與接坡範圍依 OSM 和局部測點估算。柯士甸道西及連翔道的地下車道接回地面。紅磡海底隧道的兩條管道由九龍出入口延伸至地圖南界。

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
市區的士起錶 HK$29，包首兩公里。續程每 200 米或慢車等候每分鐘一跳，車資達 HK$102.50 前每跳 HK$2.10，其後 HK$1.40。遊戲按 12 km/h 切換距離和時間計費，停定落客即收錶。跳錶參考價及繞路罰款均按基本錶價計算。行李費、西隧費及回程費另列。[運輸署收費表](https://www.td.gov.hk/tc/transport_in_hong_kong/public_transport/taxi/taxi_fare_of_hong_kong/) · [計程錶型式核准指引附錄 B](https://www.td.gov.hk/filemanager/tc/content_4808/item4.39.pdf)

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

本圖幅由新蒲崗彩虹道與黃大仙鳳德道接入，經龍蟠街、志蓮道和斧山道，向北沿蒲崗村道至殯葬設施。現代山形採用五米數碼地形及正射影像。256 段新車行路採用 OSM 的方向與車道資料。25 條有同名運輸署中心線的道路取樣 940 處，水平距離中位數為 1.36 米，第 90 百分位為 12.35 米。中心線與分隔車道和站內車道的幾何會有差異。鳳德道上方匝道分別參考地面及橋面測量標高，商場上蓋和站內車道分開建模。大老山隧道收錄九龍側雙管洞口至本圖幅北界的一段，出口以內的縱坡為遊戲估算。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10) · [香港工程師學會大老山隧道資料](https://hkie.org.hk/ea/en/project/28)

荷里活廣場、星河明居、志蓮淨苑、南蓮園池、斧山公園、鳳德公園及斧山道運動場按場地位置建模。志蓮淨苑設木色佛殿、灰瓦和蓮池，南蓮園池另設金色八角亭、朱橋和水池。蒲崗村道沿線分設殯儀館、火葬場與金塔墳場落客點。立面、園亭、墓園梯田、照明及落客位置按駕駛視角簡化。[荷里活廣場](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Plaza+Hollywood) · [志蓮淨苑](https://en.chilin.org/tour/nunnery/index.html) · [南蓮園池](https://en.chilin.org/tour/garden/index.html) · [康文署場地資料](https://www.lcsd.gov.hk/clpss/en/webApp/Facility/Details.do?did=16+&ftid=38) · [東華三院鑽石山殯儀館](https://funeralservices.tungwahcsd.org/diamond-hill-funeral-parlour?_fsize=m) · [食環署墳場及火葬場](https://www.fehd.gov.hk/english/cc/introduction.html)

港鐵站公共運輸交匯處（荷里活廣場下方）、彩虹道公共運輸交匯處及龍蟠街的的士站採用運輸署第 175、176、180 號記錄。兩個交匯處各自使用其獲准通行的的士車道。[運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [鑽石山站周邊地圖](https://www.emsd.gov.hk/filemanager/en/content_738/ssmap_dih1_2022A.pdf)

## 慈雲山

2026 年 11 月 28 日整理。由黃大仙和鑽石山接入慈雲山道、惠華街及沙田坳道，山體涵蓋慈雲山發射站和沙田坳道沿線。圖幅沿用兩個鄰區的已建街段，新增 28 段車行路，按 OSM 的單行、禁轉及通行資料接駁。地面及建築按地政總署五米數碼地形、正射影像、測量高程及建築輪廓製作。道路接坡和天橋高度依遊戲車輪、車頂及相鄰街段擬合。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

惠華街的士站採用運輸署第 184 號記錄。地圖可導航至慈雲山中心、六個慈字頭屋苑、沙田坳邨、慈雲山邨中央遊樂場、蒲崗村道公園和法藏寺旁的行山入口。公園兩個人造草球場、單車徑及其架空段依場地位置建模。麥理浩徑第五段及衛奕信徑第五段在本圖幅內的山徑供觀景；的士在山下的行山入口落客。山頂的數碼電視發射塔、屋邨配色、商場入口和夜間照明均為遊戲簡化外觀。[運輸署的士站](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html) · [康文署蒲崗村道公園](https://www.lcsd.gov.hk/tc/parks/pkvrp/) · [沙田坳道行山徑](https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Shatin+Pass+Road+%28Hiking+Trail%29) · [通訊辦數碼電視發射站資料](https://www.ofca.gov.hk/filemanager/ofca/en/content_1087/tv_frequency_digital_en.pdf)

## 牛池灣

2026 年 11 月 29 日整理。圖幅接駁鑽石山、新蒲崗及啟德，涵蓋彩虹邨、牛池灣鄉、坪石邨及彩雲邨。街區標籤採用「牛池灣」，地圖保留「彩虹」作搜尋別名，並收錄作為交通接點的坪石邨。新增 207 段車行道路，包括 17 段分層車道。地形及建築按地政總署五米地形、測量高程、正射影像和建築輪廓製作。雙向分隔道路逐條採用 OSM 車行線位，交通方向及轉向另與道路中心線交叉核對。橋面縱坡、淨空及天橋接駁高度按遊戲車身校正。[OSM 貢獻者](https://www.openstreetmap.org/copyright) · [地政總署數碼地形](https://www.landsd.gov.hk/tc/spatial-data/open-data/kf_dtm.html) · [運輸署道路中心線](https://portal.csdi.gov.hk/server/rest/services/common/td_rcd_1638949160594_2844/MapServer/10)

彩虹邨的彩色立面及停車場天台球場、坪石邨各色屋邨大樓、彩雲邨的山坡樓群，均疊合測量輪廓。牛池灣市政大廈的街市及文娛中心分層建模，彩虹站保留地面的出入口。聖若瑟安老院採用舊址的拱廊及低層建築意象，牛池灣鄉牌坊設於行人入口，從龍池徑落客。屋邨配色、牌坊位置及造型、歷史建築立面和夜間照明按駕駛視角簡化。[康文署牛池灣文娛中心](https://www.lcsd.gov.hk/tc/ncwcc/aboutus/locationmapandtransportation.html) · [古物諮詢委員會歷史建築評估](https://www.aab.gov.hk/filemanager/aab/common/historicbuilding/en/467_Appraisal_En.pdf) · [房委會彩虹邨資料](https://www.housingauthority.gov.hk/mini-site/haar2324/common/flipbook/en/files/basic-html/page73.html)

七個候客位對應運輸署第 109、126、142、173、174、177 及 182 號資料。坪石邨地面站和坪石公共運輸交匯處一樓站各自有出入路線。彩虹邨藍鐘路經金碧樓底層接回太子道東，建築上層在通道上方連續。[運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

## MAXUS MIFA 7 市區純電的士
外觀參考[香港的士經銷商實車圖](https://gracemotor.hk/ev-taxi/mifa7-hk-taxi.webp)，右軚駕駛艙及車身比例參考[MAXUS 香港 MIFA 7](https://www.maxus.com.hk/tc/mifa7/)。原廠列出的車長為 4,907 毫米、車寬 1,885 毫米、車高 1,756 毫米、軸距 2,975 毫米，電動馬達為 180 kW、350 Nm。遊戲模型及儀表畫面為自行繪製。車庫的加速、滑行及制動數值由遊戲物理計算。日租、行李及派單機率為遊戲設定。

## 堅尼地城（香港島）
本地圖採用西寧街、堅彌地城海旁、卑路乍街至皇后大道西交界及南側山坡的範圍。道路、電車軌、行人通道、巴士站及海岸取自 OpenStreetMap。高程使用香港 5 米數碼地形、測量標高點，樓宇按地政總署建築物圖層建立。地面正射影像完整覆蓋本圖幅。資料於 2026-12-01 整理。
魯班先師廟的雙進屋面及門面參考[古物古蹟辦事處](https://www.amo.gov.hk/en/historic-buildings/monuments/hong-kong-island/monuments_135/index.html)。游泳池的三角形天幕及臨海玻璃立面參考[設計事務所 Farrells](https://farrells.com/project-details/kennedy-town-swimming-pool)。市政大廈、泳池和遊樂場的位置參考[康文署](https://www.lcsd.gov.hk/clpss/en/webApp/Swimming.do?swpId=2)，社區綜合大樓的位置參考[民政事務總署](https://www.had.gov.hk/en/public_services/community_halls_centres.htm/1000)。外牆細節、燈光和站位泊車空間按遊戲尺度簡化。青蓮臺廟宇以山下公共道路為的士落客點。
加多近街、爹核士街、北街候客位根據運輸署市區的士站資料。普通的士站約一成訂單過海。按運輸署站點類別，加多近街、干諾道西188號、治民街、新圍街及紅磡港鐵站南候客位為過海的士站，專派過海單。西隧採用易通行，南行主要收費點設於西九龍入口，北行設於港島入口。遊戲按入口車道定位感應架，顯示屏簡化為的士費率。空車與載客每次通過均從司機餘額扣 HK$25。乘客下車時付還載客期間的隧道費。過海的士站上車或最終目的地與起點同岸可免 HK$25 回程費。跨海傳送按起點至所選的士站經西隧的可行車里程，以遊戲參考車資下限報價。最近的可達站免費。[運輸署收費點位置](https://www.td.gov.hk/tc/transport_in_hong_kong/tunnels_and_bridges_n/tvt/index_t.html)

## 石塘咀及港島電車

港島圖幅沿西祥街、西祥街北向東接至水街，兩區共用同一套道路、高程及航拍圖。香港大學站六個出入口、市政大廈、德輔道西的石塘咀電車總站及屈地街車廠按公開圖資定位。干諾道西188號使用運輸署第10號的士站。地形和多層道路按車輪接觸面及淨空擬合。資料於2026年12月7日整理。[港鐵香港大學站位置圖](https://www.mtr.com.hk/archive/en/services/maps/hku.pdf) [運輸署的士站資料](https://portal.csdi.gov.hk/csdi-webpage/metadata/td_rcd_1697081907714_17556/html)

雙層電車沿 OSM 的東、西行軌道行駛。西行車可繞爹核士街回到堅尼地城總站，也可經石塘咀支線折返東行。車身、站長室、架空線和停站時間按遊戲尺度簡化，石塘咀路段在水街銜接西營盤。[香港電車東行路線圖](https://hktramways.com/images/googleMap/HK-tram-route-map-EB.pdf) [香港電車西行路線圖](https://hktramways.com/images/googleMap/HK-tram-route-map-WB.pdf)

## 港島西區第三段・西營盤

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

干諾道西天橋跨過東邊街北，西隧上環出口接地面道路，中區出口接高架道路。街區地圖按高架層數繪製，往灣仔繞道的未開放延伸段以灰色虛線表示。的士可循林士街天橋東行到民寶街。香港站民祥街的單向落客通道亦已接回其出入口。[運輸署西區至中區分流圖](https://www.td.gov.hk/filemanager/tc/content_4926/route_3_eb_to_admiralty_and_mid-levels_areas.pdf) · [港鐵香港站位置圖](https://www.mtr.com.hk/archive/en/services/layouts/hok.pdf)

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
