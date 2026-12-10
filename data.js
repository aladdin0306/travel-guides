const PHOTOS = {
  "hk-d1-susukino": [
    "Chuoterminal · CC BY 3.0",
    "Sapporo_tram_Susukino_station_platform_20160207_205636.jpg"
  ],
  "hk-d2-otaru": [
    "t-konno · CC BY-SA 3.0",
    "小樽雪あかりの路2013（Otaru_Snow_Light_Path_2013）_-_panoramio_(3).jpg"
  ],
  "hk-d2-asahikawa": [
    "ほくなん · Public domain",
    "SciPal_Asahikawa_Hokkaido_Japan.jpg"
  ],
  "hk-d2-asahiyama": [
    "Lionel Leong · CC BY-SA 2.0",
    "Winter_in_Hokkaido(Asahiyama_Zoo_旭山動物園)_-_03_(26152902302).jpg"
  ],
  "hk-d3-jozankei": [
    "MIKI Yoshihito · CC BY 2.0",
    "Jozankei_Onsen,_Sapporo,_Hokkaido_Prefecture;_January_2018_(22).jpg"
  ],
  "hk-d4-odori": [
    "ノボホショコロトソ · CC BY 4.0",
    "Sapporo_TV_Tower_and_Odori_Park_01.jpg"
  ],
  "hk-d4-moiwa": [
    "掬茶 · CC BY-SA 4.0",
    "City_nightscape_of_Sapporo_from_Mt._Moiwa_20260703b.jpg"
  ],
  "au-d1-opera": [
    "Bernard Spragg · CC0",
    "Sydney_Australia._(21339175489).jpg"
  ],
  "au-d1-tour": [
    "Nick-D · CC BY-SA 3.0",
    "Sydney_Opera_House_concert_hall_October_2018.jpg"
  ],
  "au-d2-gap": [
    "Dietmar Rabich · CC BY-SA 4.0",
    "Sydney_(AU),_Watsons_Bay_--_2019_--_2295.jpg"
  ],
  "au-d3-manly": [
    "J Bar · CC BY-SA 3.0",
    "Shelly_Beach_Manly.JPG"
  ],
  "au-d3-northhead": [
    "ColonelLight · CC0",
    "Burragula_Lookout_North_Head_02.jpg"
  ],
  "au-d4-lagoon": [
    "Niki Gango · CC BY-SA 3.0",
    "Airlie_Beach_Lagoon.JPG"
  ],
  "au-d5-sand": [
    "Slug69 · CC BY-SA 2.0",
    "Whitehaven_Beach,_Whitsunday_Island,_Queensland.jpg"
  ],
  "au-d5-hill": [
    "Isderion · CC BY-SA 3.0 DE",
    "Hill_Inlet_at_the_end_of_Whitehaven_Beach_in_the_Whitsundays.JPG"
  ],
  "au-d7-lanes": [
    "Ashton 29 · CC BY-SA 4.0",
    "Melbourne_laneway.jpg"
  ],
  "au-d8-reb": [
    "Diliff, Ian Fieggen · CC BY 2.5",
    "Royal_exhibition_building_tulips_straight.jpg"
  ],
  "au-d8-fitzroy": [
    "Nick-D · CC BY-SA 4.0",
    "Buildings_on_Gertrude_Street_December_2020.jpg"
  ],
  "au-d8-convent": [
    "Redtree21 · CC BY-SA 4.0",
    "Abbotsford_Convent_Looking_North.jpg"
  ],
  "au-d8-ngv": [
    "Shkuru Afshar · CC BY-SA 4.0",
    "National_Gallery_of_Victoria_2024.jpg"
  ],
  "ski-cbs": [
    "Jacy Mao · CC BY-SA 4.0",
    "Frozen_heaven_lake.jpg"
  ],
  "ski-cc-rime": [
    "Jacky Lee · CC BY 3.0",
    "吉林雾凇_Frosty_Pines_in_Jilin_-_panoramio.jpg"
  ],
  "ski-ne-slope": [
    "Cameraton Cleric · CC BY-SA 3.0",
    "Yabuli_Ski_Resort.jpg"
  ],
  "ski-cl-yunding": [
    "黑夜有灯 · CC BY 3.0",
    "云顶滑雪场_-_panoramio.jpg"
  ],
  "ski-cl-wanlong": [
    "黑夜有灯 · CC BY 3.0",
    "万龙雪场_-_panoramio.jpg"
  ],
  "ski-xj-hemu": [
    "Leeinm · CC BY-SA 4.0",
    "Hemu_Village_in_the_snow.jpg"
  ],
  "ski-xj-kanas": [
    "Pazakui · CC BY 4.0",
    "Kanas_Lake_Winter.jpg"
  ]
};

function photo(id) {
  const [credit, file] = PHOTOS[id];
  return { src: `photos/${id}.jpg`, credit, link: `https://commons.wikimedia.org/wiki/File:${file}` };
}

window.SEED_TRIPS = [
  {
    "id": "ski-china",
    "title": "滑个雪吧",
    "defaultTheme": "snow",
    "kicker": "雪国特种兵 · 上海出发 3–4 天周末冲板指南",
    "rangeLabel": "周四/五出发 · 3–4 天 · 6 大雪区",
    "skiIntro": "全部按「上海出发 · 周四晚下班飞 / 周五早班飞 → 周日晚回沪」3–4 天特种兵节奏排定。点选上方任意雪区即可联动切换对应日程、预算与雪场地图；点「展开全部 6 大雪区对比」可一表横评 34 座雪场的真实门到雪道耗时。",
    "summary": "",
    "destinations": [
      {
        "id": "changbaishan",
        "label": "长白山",
        "resortCount": "4 座雪场",
        "fastest": "门到板 3.5h",
        "departHint": "周四晚 / 周五早浦东直飞",
        "hubBrief": "浦东直飞长白山机场 2h40m + 免费大巴 20m；或飞沈阳/长春转沈白高铁",
        "pickGuide": "想「滑进滑出 + 住店送雪票 + 真火山温泉」无脑冲【万达】；纯新手练宽缓道拍童话木屋选【华美胜地（原鲁能）】；想顺道上北坡看冰封天池、刷天然野雪坡选【和平】或【红松王】。",
        "resorts": [
          {
            "name": "长白山万达国际度假区",
            "tag": "西坡松江河 · 43条道 · 落差355m · 住店含雪票+温泉",
            "nightSki": "夜场 16:30–21:00",
            "airRail": "浦东 PVG 直飞长白山机场 NBS（2h30m–2h50m，春秋/吉祥/东航每日 5–8 班）；备选飞沈阳/长春转沈白高铁至长白山西站（高铁约 1h55m）",
            "transfer": "长白山机场出口乘万达免费度假区大巴 20–25m 直达各酒店门口（长白山西站免费接驳约 25m）",
            "doorToSlope": "约 3.5–4h",
            "bestDepart": "周四 18:50 晚班机 / 周五 06:35 头班机"
          },
          {
            "name": "长白山华美胜地（原鲁能胜地）",
            "tag": "西坡漫江 · 15条宽缓道 · 新手进阶友好 · 瑞士木屋雪景",
            "nightSki": "有夜场与娱雪园",
            "airRail": "浦东 PVG 直飞长白山机场 NBS（2h30m–2h50m）",
            "transfer": "机场乘华美胜地免费接驳大巴或打车 25–30m 即达",
            "doorToSlope": "约 3.5–4h",
            "bestDepart": "周四晚班机落地先睡 / 周五早班机中午开滑"
          },
          {
            "name": "长白山和平滑雪场",
            "tag": "北坡二道白河 · 5条道含2高 · 缆车顶直望长白山主峰",
            "nightSki": "仅日场",
            "airRail": "方案A：飞长春龙嘉/沈阳桃仙 + 高铁至「长白山站」（最快 1h53m）；方案B：浦东直飞长白山机场 NBS",
            "transfer": "高铁长白山站打车 25–30m（二道白河镇包车往返方便）；白山机场打车约 1h10m",
            "doorToSlope": "约 4.5–5h",
            "bestDepart": "周四晚飞长春住龙嘉旁，周五早高铁进二道白河"
          },
          {
            "name": "长白山红松王滑雪场",
            "tag": "距北坡山门仅 1.5km · 3条森林初中级道 · 全天200元级高性价比",
            "nightSki": "仅日场",
            "airRail": "同上：高铁至「长白山站」最顺，或浦东直飞长白山机场 NBS",
            "transfer": "高铁长白山站打车约 30m；白山机场打车约 1h15m",
            "doorToSlope": "约 4.5–5h",
            "bestDepart": "适合北坡看天池顺带滑半天至一天"
          }
        ],
        "start": "2027-01-14",
        "end": "2027-01-17",
        "budget": {
          "currency": "CNY",
          "party": "两人同住一间（万达度假区含双人雪票+温泉套餐）",
          "basis": "每人，按上海出发周四晚至周日 4天3晚（请周五 1 天假，滑满 2.5 个雪日）估算；若周五早班飞 3天2晚可再省一晚房费。",
          "extras": [
            {
              "label": "雪具租赁或顺丰寄板（自带板可省）",
              "cat": "other",
              "amount": 260,
              "note": "万达住店权益通常含基础雪板雪鞋，升级雪具或往返寄板约 ¥200–300。"
            }
          ],
          "origins": [
            {
              "id": "sh-thu",
              "label": "上海 · 周四晚飞(4天)",
              "cny": 1750,
              "brief": "去：周四 18:50 浦东直飞长白山 NBS 21:35 到（不用请周四假）。回：周日 21:50 长白山直飞浦东 00:35 到。",
              "note": "雪季往返含税经济舱估 ¥1,500–2,000（春秋/吉祥早鸟更低，注意廉航买含 20kg 行李额）。",
              "adjust": []
            },
            {
              "id": "sh-fri",
              "label": "上海 · 周五早飞(3天)",
              "cny": 1680,
              "brief": "去：周五 06:35 浦东头班机直飞长白山 09:20 到，10:30 已在雪道上。回：周日晚班直飞回沪。",
              "note": "只请周五 1 天假、少住周四 1 晚酒店，总预算更省，适合扛得住早班机的硬核特种兵。",
              "adjust": [
                {
                  "label": "少住周四 1 晚度假区酒店差价",
                  "cat": "stay",
                  "amount": -550,
                  "note": "3天2晚比4天3晚每人少摊一晚房费。"
                }
              ]
            }
          ]
        },
        "days": [
          {
            "id": "cbs-d1",
            "date": "2027-01-14",
            "city": "长白山",
            "title": "周四下班直飞长白山，20 分钟接驳进村领板",
            "items": [
              {
                "id": "cbs-d1-fly",
                "time": "18:50–21:35",
                "kind": "transport",
                "name": "上海浦东 PVG 直飞长白山机场 NBS",
                "address": "长白山机场",
                "lat": 42.067,
                "lng": 127.602,
                "reservation": "required",
                "reservationNote": "周四晚班机与周日返程票是上海雪友刚需，提前 2–3 周锁票；自带雪板务必确认航司特殊运动器材托运尺寸规定。",
                "bookingUrl": "https://flights.ctrip.com/",
                "cost": { "amount": 0, "note": "已计入上方上海往返机票。" },
                "note": "周四下午五点半从公司溜去浦东 T1/T2 刚刚好。落地走出长白山机场航站楼，门口一字排开写着「万达国际度假区」和「华美胜地」的免费大巴，报酒店名字直接上车。"
              },
              {
                "id": "cbs-d1-stay",
                "time": "22:15",
                "kind": "stay",
                "name": "住万达度假区酒店群（智选假日 / 喜来登 / 凯悦连住 3 晚）",
                "address": "白山市抚松县长白山万达国际度假区",
                "lat": 42.1045,
                "lng": 127.5082,
                "reservation": "required",
                "reservationNote": "认准含「双人全天滑雪权益 + 汉拿山/皇冠温泉 + 机场接送」的住滑套餐，比单买雪票（门市 ¥980/天）划算太多。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=3886&keyword=%E4%B8%87%E8%BE%BE",
                "cost": {
                  "amount": 1650,
                  "note": "万达智选假日/悦华等住滑套餐每晚约 ¥1,000–1,200/间，3 晚双人平摊每人约 ¥1,650（已含 3 天雪票与温泉）。"
                },
                "why": "下楼步行几分钟就进果松或小镇雪具大厅，房卡直接绑定每天的雪票和雪具权益。",
                "note": "预算讲究性价比选智选假日（紧挨果松雪具大厅，人比小镇大厅少）；想真正滑进滑出直接穿板出门选柏悦或凯悦。"
              }
            ]
          },
          {
            "id": "cbs-d2",
            "date": "2027-01-15",
            "city": "长白山",
            "title": "周五顶门空场刷满 43 条道，夜滑后泡真雪地温泉",
            "items": [
              {
                "id": "cbs-d2-ski",
                "time": "08:30–16:00",
                "kind": "sight",
                "name": "万达滑雪场全天刷道（白龙加宽道 · 将军索 · 新野雪树林）",
                "address": "长白山万达国际度假区滑雪场",
                "lat": 42.102,
                "lng": 127.515,
                "reservation": "none",
                "reservationNote": "住店客人在前台激活雪卡即可刷闸机上缆车。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "已含在酒店住滑套餐内。" },
                "why": "北纬 41° 无风暖阳粉雪，43 条雪道从超宽初级道到冬奥团队设计的树林野雪道全覆盖。",
                "photo": photo("ski-ne-slope"),
                "note": "周五白天周末大军还没落地，缆车几乎零排队！早上先冲将军索和龙索刷刚压好的灯芯绒面条雪，今年白龙道下段专门做了加宽；中午在山顶餐厅喝碗热汤面，下午去新开放的高级树林道或单板公园练活。"
              },
              {
                "id": "cbs-d2-night",
                "time": "16:30–19:00",
                "kind": "sight",
                "name": "压雪后夜场灯光连滑",
                "address": "万达滑雪场小镇雪具大厅夜场区",
                "lat": 42.104,
                "lng": 127.511,
                "reservation": "none",
                "reservationNote": "部分住滑套餐含夜场或补差价可滑，出发前看清套餐细则。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "视房型套餐赠送或现场随心加购。" },
                "why": "下午四点半清场重新压雪，暖黄灯光下的新压雪道抓地力极稳，练换刃刻滑效率翻倍。",
                "note": "太阳落山后气温会掉到 -18℃ 左右，夜滑前一定回房间加一件羽绒内胆、贴好脚底暖宝宝。"
              },
              {
                "id": "cbs-d2-food",
                "time": "19:30–22:00",
                "kind": "food",
                "name": "东北柴火铁锅炖大鹅 + 汉拿山露天雪地温泉",
                "address": "长白山万达度假区商业街",
                "lat": 42.106,
                "lng": 127.507,
                "reservation": "none",
                "reservationNote": "晚饭高峰提前半小时在大众点评线上排号，泡温泉带好泳衣。",
                "bookingUrl": "",
                "cost": { "amount": 110, "note": "铁锅炖贴玉米饼人均约 ¥110，温泉门票含在住宿套餐内。" },
                "why": "大铁锅炖得酥烂入味的林区大鹅配锅边金黄玉米饼，吃完头顶飘雪泡进 40℃ 偏硅酸火山温泉里。",
                "note": "泡完露天池子起来记得裹紧浴巾别吹冷风，回屋喝瓶冰镇宏宝莱汽水倒头就睡。"
              }
            ]
          },
          {
            "id": "cbs-d3",
            "date": "2027-01-16",
            "city": "长白山",
            "title": "周六西坡双场联动：深刷万达帅索，或去华美胜地滑超宽缓道",
            "altTitle": "换场备选：新手想拍瑞士木屋大片可打车 20 分钟去隔壁华美胜地",
            "items": [
              {
                "id": "cbs-d3-ski",
                "time": "08:30–15:30",
                "kind": "sight",
                "name": "万达果松与帅索片区进阶刷道",
                "address": "长白山万达果松滑雪服务中心",
                "lat": 42.098,
                "lng": 127.503,
                "reservation": "none",
                "reservationNote": "住店雪卡直接刷。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "含在套餐内。" },
                "why": "周六小镇大厅人多时直接从果松大厅上山，分流顺畅，帅索黑道与蘑菇道足够刷爆大腿。",
                "note": "周六上午旅行团集中在小镇魔毯区，老手直接锁死将军索、龙索和帅索；下午三点半腿酸了就果断收板，避免疲劳受伤。"
              },
              {
                "id": "cbs-d3-huamei",
                "alt": true,
                "time": "09:00–15:30",
                "kind": "sight",
                "name": "长白山华美胜地滑雪场（原鲁能胜地）",
                "address": "白山市抚松县漫江镇长白山华美胜地",
                "lat": 41.958,
                "lng": 127.495,
                "reservation": "none",
                "reservationNote": "单买全天含雪具票约 ¥300–360。",
                "bookingUrl": "",
                "cost": { "amount": 320, "note": "全天雪票约 ¥320（仅换场体验时产生）。" },
                "why": "15 条超宽和缓雪道完全没有压迫感，远处长白山火山锥作背景，瑞士风木屋出片极美。",
                "note": "从万达打车过去约 20–25 分钟，适合同行有刚学换刃的朋友想换个人少开阔的山头。"
              },
              {
                "id": "cbs-d3-dinner",
                "time": "17:30",
                "kind": "food",
                "name": "松江河镇延边炭火烤肉与冷面（比小镇便宜一半）",
                "address": "白山市抚松县松江河镇",
                "lat": 42.182,
                "lng": 127.485,
                "reservation": "none",
                "reservationNote": "打车进镇随到随吃。",
                "bookingUrl": "",
                "cost": { "amount": 95, "note": "雪花牛肉、延边米肠配冰碴大冷面 + 往返打车平摊约 ¥95。" },
                "why": "花十几分钟打车去本地人生活的松江河镇，正宗延边朝鲜族烤肉和锅包肉量大实在。",
                "note": "万达商业街连吃两顿容易腻，去松江河镇还能顺便逛逛东北冻梨冻柿子早市摊。"
              }
            ]
          },
          {
            "id": "cbs-d4",
            "date": "2027-01-17",
            "city": "长白山",
            "title": "周日顶门收官半日滑（或冲天池冰封奇景），晚班机回沪",
            "altTitle": "不滑第 3 天备选：早起冲长白山西坡/北坡看冰封天池",
            "items": [
              {
                "id": "cbs-d4-lastski",
                "time": "08:30–12:00",
                "kind": "sight",
                "name": "周日上午顶门半日收官滑",
                "address": "长白山万达滑雪场",
                "lat": 42.102,
                "lng": 127.515,
                "reservation": "none",
                "reservationNote": "跟酒店前台申请延迟至 13:00 退房，滑完回来冲个热水澡再收箱子。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "第 3 张住店雪票正好用上。" },
                "why": "把最后一丝腿力留在周日清晨空旷的灯芯绒雪道上，滑满整整 2.5 个雪日不留遗憾。",
                "note": "11:45 准时下山还雪板、退押金，回房冲澡打包，行李寄存礼宾部后去小镇吃午饭。"
              },
              {
                "id": "cbs-d4-tianchi",
                "alt": true,
                "time": "08:00–13:30",
                "kind": "sight",
                "name": "长白山天池冬季冰封观景（西坡雪地摩托或北坡主峰）",
                "address": "长白山西景区山门",
                "lat": 42.046,
                "lng": 127.763,
                "reservation": "required",
                "reservationNote": "提前在微信「长白山」公众号抢分时门票；天池主峰是否开放完全看当日山顶风力公告。",
                "bookingUrl": "",
                "cost": { "amount": 210, "note": "西景区门票 + 环保车约 ¥210。" },
                "why": "万里晴空下整座火山口湖冻成纯白蓝冰玉盘，冬天来长白山最震撼的自然彩蛋。",
                "photo": photo("ski-cbs"),
                "note": "如果腿已经滑废且当天早上公众号提示天池正常开放，果断去西坡看天池，下午两点半前回到度假区完全来得及赶晚班机。"
              },
              {
                "id": "cbs-d4-lunch",
                "time": "13:30",
                "kind": "food",
                "name": "参鸡汤与石锅拌饭暖胃午餐",
                "address": "长白山万达度假区小镇",
                "lat": 42.1055,
                "lng": 127.509,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 75, "note": "热参鸡汤人均约 ¥75。" },
                "why": "滑完三天雪喝一盅炖得糯软的长白山鲜参鸡汤，全身暖透再去机场。",
                "note": "吃完按返程航班时刻提前 2.5 小时在酒店门口坐免费送机大巴去长白山机场。"
              },
              {
                "id": "cbs-d4-back",
                "time": "晚班机",
                "kind": "transport",
                "name": "长白山机场 NBS 直飞返回上海浦东",
                "address": "长白山机场",
                "lat": 42.067,
                "lng": 127.602,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "含在往返机票内。" },
                "note": "长白山机场离万达仅 20 分钟车程，完全不用像大城市那样提前半天奔波，周日半夜到家睡一觉周一正常搬砖。"
              }
            ]
          }
        ]
      },
      {
        "id": "changchun",
        "label": "长春",
        "resortCount": "5 座雪场",
        "fastest": "门到板 3.5h",
        "departHint": "周四下班虹桥/浦东夜飞",
        "hubBrief": "直飞龙嘉机场 2h40m + 打车 25m 即达庙香山/天定山，航班极密且便宜",
        "pickGuide": "纯刷道练活、追求高速脱挂缆车效率冲【庙香山（小庙）】；零基础入门+顺路看巨型冰雕选【天定山】；喜欢奥运跳台氛围与超美灯光夜滑选【莲花山】；半天轻体验去【净月潭】；遇极端寒潮大风去【万达茂室内场（85m全国最高室内落差）】保底。",
        "resorts": [
          {
            "name": "庙香山温泉滑雪度假区（小庙）",
            "tag": "九台 · 13条道(3初5中5高) · 6人高速防风罩脱挂索道 · 练活神场",
            "nightSki": "王牌夜场 18:00–21:30",
            "airRail": "虹桥 SHA / 浦东 PVG 直飞长春龙嘉机场 CGQ（2h35m–2h50m，每日 15+ 班）",
            "transfer": "距龙嘉机场仅 26km！出机场打车 25–30m 直达雪具大厅",
            "doorToSlope": "约 3.5h",
            "bestDepart": "周四 19:30–21:00 夜飞落地即睡 / 周五早班飞连滑日夜场"
          },
          {
            "name": "长春天定山滑雪场",
            "tag": "莲花山度假区 · 18条初中级宽道 · 马路对面即长春冰雪新天地",
            "nightSki": "有夜场 18:00–21:00",
            "airRail": "虹桥 / 浦东直飞长春龙嘉机场 CGQ（2h40m）",
            "transfer": "距龙嘉机场仅 22km，打车 25–30m 即到",
            "doorToSlope": "约 3.5h",
            "bestDepart": "周五早班机落地直接开板，晚上逛冰雕"
          },
          {
            "name": "长春世茂莲花山滑雪场",
            "tag": "四家乡 · 11条道(4初2中5高) · 23°黄金高级道C1 + 奥运空中技巧基地",
            "nightSki": "璀璨灯海夜场",
            "airRail": "虹桥 / 浦东直飞长春龙嘉机场 CGQ（2h40m）",
            "transfer": "距龙嘉机场约 32km，打车 35–40m",
            "doorToSlope": "约 3.5–4h",
            "bestDepart": "周四晚夜飞 / 周五早班飞"
          },
          {
            "name": "净月潭滑雪场",
            "tag": "市区 5A 森林公园内 · 5条高山+林海越野雪道 · 温润无风",
            "nightSki": "仅日场",
            "airRail": "直飞长春龙嘉机场 CGQ（机场地下坐城际高铁 14m 直达长春站）",
            "transfer": "机场直接打车 40–45m，或市区轻轨 3 号线直达净月潭正门",
            "doorToSlope": "约 4h",
            "bestDepart": "适合周日上午返程前滑半天顺便逛市区"
          },
          {
            "name": "长春万达茂室内滑雪场",
            "tag": "净月区 · 85米全国室内最高垂直落差 · -6℃恒温4条道",
            "nightSki": "全天候营业至晚间",
            "airRail": "直飞长春龙嘉机场 CGQ",
            "transfer": "机场打车约 45m，商场吃喝一体",
            "doorToSlope": "约 4h",
            "bestDepart": "室外暴雪大风停缆时的完美保底备选"
          }
        ],
        "start": "2027-01-14",
        "end": "2027-01-17",
        "budget": {
          "currency": "CNY",
          "party": "两人同住一间",
          "basis": "每人，上海往返长春航班多、票价常年比长白山便宜四五百，雪票与东北餐饮极具性价比。",
          "extras": [
            {
              "label": "机场与雪场间打车拼车",
              "cat": "transport",
              "amount": 180,
              "note": "龙嘉机场去庙香山/天定山仅二十多公里，打车两人平摊很省。"
            }
          ],
          "origins": [
            {
              "id": "sh-cc",
              "label": "上海虹桥 / 浦东",
              "cny": 1250,
              "brief": "去：周四 19:45 浦东/虹桥直飞长春龙嘉 22:25 到。回：周日 19:30 龙嘉直飞回上海 22:20 到。",
              "note": "长春航线竞争激烈，雪季提前买往返含税常在 ¥1,050–1,450 之间，按 ¥1,250 计。",
              "adjust": []
            }
          ]
        },
        "days": [
          {
            "id": "cc-d1",
            "date": "2027-01-14",
            "city": "长春",
            "title": "周四下班飞龙嘉机场，25 分钟闪现雪场脚下",
            "items": [
              {
                "id": "cc-d1-fly",
                "time": "19:45–22:25",
                "kind": "transport",
                "name": "上海直飞长春龙嘉国际机场 CGQ",
                "address": "长春龙嘉国际机场",
                "lat": 43.9962,
                "lng": 125.6853,
                "reservation": "required",
                "reservationNote": "东航、南航、吉祥、春秋晚班选择极多，优先挑虹桥起飞免跑浦东。",
                "bookingUrl": "https://flights.ctrip.com/",
                "cost": { "amount": 0, "note": "已计入往返机票。" },
                "note": "龙嘉机场本身就建在长春东郊九台方向，离庙香山和天定山只有二十多公里，比进长春市区还近，简直是为外地周末滑雪特种兵量身定做的。"
              },
              {
                "id": "cc-d1-stay",
                "time": "23:00",
                "kind": "stay",
                "name": "住庙香山度假区酒店或莲花山/东方广场酒店（连住 3 晚）",
                "address": "长春市九台区波泥河街道庙香山滑雪场",
                "lat": 43.9635,
                "lng": 125.882,
                "reservation": "required",
                "reservationNote": "周五想一起床就顶门住庙香山脚下；想晚上回城搓澡吃烧烤住二道区东方广场地铁口（去三大雪场打车都只要 25–30 分钟）。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=158&keyword=%E5%BA%99%E9%A6%99%E5%B1%B1",
                "cost": { "amount": 480, "note": "舒适型酒店每晚约 ¥300–350/间，3 晚平摊每人约 ¥480。" },
                "why": "卡在龙嘉机场与三大雪场的黄金三角中心，不用每天早晚穿城堵车。",
                "note": "推荐前两晚住雪场旁专注刷道，周六晚搬进长春市区红旗街或桂林路感受东北夜生活。"
              }
            ]
          },
          {
            "id": "cc-d2",
            "date": "2027-01-15",
            "city": "长春",
            "title": "周五庙香山日夜连刷：高速防风罩索道练活拉满",
            "items": [
              {
                "id": "cc-d2-mxs",
                "time": "08:30–16:00",
                "kind": "sight",
                "name": "庙香山滑雪场日场全天刷道（3初 5中 5高）",
                "address": "长春市九台区庙香山温泉滑雪度假区",
                "lat": 43.961,
                "lng": 125.885,
                "reservation": "recommended",
                "reservationNote": "官方小程序或抖音提前一天团早鸟日场/日夜联票。",
                "bookingUrl": "",
                "cost": { "amount": 220, "note": "平日全天票（含雪具或自带板）约 ¥180–240。" },
                "why": "配备六人高速脱挂防风罩吊椅，几分钟一趟直达山顶，一天轻松刷出三四十公里滑行量。",
                "photo": photo("ski-cc-rime"),
                "note": "东北雪友亲切叫它「小庙」，中高级道坡度均匀、雪道集中不绕弯，最适合死磕卡宾换刃和搓雪小回转。中午在雪具大厅二楼吃碗热乎东北大骨棒酸菜粉条。"
              },
              {
                "id": "cc-d2-night",
                "time": "17:30–21:00",
                "kind": "sight",
                "name": "庙香山王牌灯光夜场加练",
                "address": "庙香山滑雪场夜场雪道",
                "lat": 43.961,
                "lng": 125.885,
                "reservation": "none",
                "reservationNote": "现场或小程序加购夜场票即可。",
                "bookingUrl": "",
                "cost": { "amount": 98, "note": "夜场票约 ¥88–118。" },
                "why": "清场重新压出平整面条雪，整条主道通体透亮，是东北夜滑氛围最好的雪场之一。",
                "note": "中间 16:00–17:30 压雪间隙正好在休息区吃晚饭暖脚，夜场滑两小时爽完收工。"
              }
            ]
          },
          {
            "id": "cc-d3",
            "date": "2027-01-16",
            "city": "长春",
            "title": "周六莲花山冲 23° 高级道（或天定山+冰雪新天地），回城搓澡涮肉",
            "altTitle": "新手与拍照备选：改去天定山滑宽缓道，傍晚过马路逛长春冰雪新天地",
            "items": [
              {
                "id": "cc-d3-lhs",
                "time": "09:00–15:30",
                "kind": "sight",
                "name": "长春莲花山滑雪场全天进阶（C1 高级道与冠军跳台视野）",
                "address": "长春市二道区四家乡青山村莲花山滑雪场",
                "lat": 43.8472,
                "lng": 125.7324,
                "reservation": "none",
                "reservationNote": "随到随买或线上团票。",
                "bookingUrl": "",
                "cost": { "amount": 210, "note": "周末全天滑雪票约 ¥190–230。" },
                "why": "11 条雪道里 9 条是中高级，改造后的 23° C1 高级道发力极顺，还能近看奥运空中技巧赛台。",
                "note": "从庙香山打车过来约 25 分钟。如果想玩地形和陡坡选莲花山最过瘾。"
              },
              {
                "id": "cc-d3-tds",
                "alt": true,
                "time": "09:00–19:00",
                "kind": "sight",
                "name": "长春天定山滑雪场 + 长春冰雪新天地夜游",
                "address": "长春市莲花山生态旅游度假区冰雪大路",
                "lat": 43.8816,
                "lng": 125.6023,
                "reservation": "none",
                "reservationNote": "滑雪与冰雪新天地联票更划算。",
                "bookingUrl": "",
                "cost": { "amount": 320, "note": "天定山滑雪 + 对面冰雪新天地门票合计约 ¥320。" },
                "why": "白天在 18 条超宽缓坡练习，下午四点半天黑直接走去马路对面看漫天冰灯城堡与超长冰滑梯。",
                "note": "非常适合想兼顾东北冰雪大片与轻松滑雪的组合。"
              },
              {
                "id": "cc-d3-meat",
                "time": "18:00–22:00",
                "kind": "food",
                "name": "元盛居老北京铜锅涮肉 + 东北洗浴中心搓澡松骨",
                "address": "长春市朝阳区新民大街/桂林路商圈",
                "lat": 43.872,
                "lng": 125.313,
                "reservation": "none",
                "reservationNote": "元盛居饭点极其火爆，下午四点半下山路上先在手机取号！",
                "bookingUrl": "",
                "cost": { "amount": 180, "note": "元盛居手切鲜羊肉配麻酱糖蒜人均 ¥90 + 东北汤泉门票搓澡约 ¥90。" },
                "why": "长春排队王鲜切羊肉配秘制麻酱，吃饱钻进热气腾腾的东北大澡堂搓个澡按个腿，满血复活。",
                "note": "连滑两天后泡汤搓澡是东北滑雪的灵魂工序，按完腿第二天完全不酸。"
              }
            ]
          },
          {
            "id": "cc-d4",
            "date": "2027-01-17",
            "city": "长春",
            "title": "周日净月潭林海越野滑（或逛这有山吃锅包肉），城际 14 分钟直达机场回沪",
            "items": [
              {
                "id": "cc-d4-jyt",
                "time": "09:00–12:30",
                "kind": "sight",
                "name": "净月潭森林公园滑雪场（高山 + 林海雪原越野道）",
                "address": "长春市南关区净月大街5840号净月潭景区内",
                "lat": 43.7915,
                "lng": 125.452,
                "reservation": "none",
                "reservationNote": "景区正门乘接驳车或步行入内。",
                "bookingUrl": "",
                "cost": { "amount": 140, "note": "净月潭门票 + 半日滑雪体验约 ¥140。" },
                "why": "被浩瀚人工樟子松林抱在怀里的城市雪场，风小景美，还能体验独特的森林越野雪道与蓝冰冰封湖面。",
                "note": "如果周日不想再穿雪鞋，也可以睡个懒觉去红旗街坐一趟复古有轨电车、逛室内山城「这有山」。"
              },
              {
                "id": "cc-d4-lunch",
                "time": "13:30",
                "kind": "food",
                "name": "春发合饭庄（百年老菜馆：老式锅包肉与雪衣豆沙）",
                "address": "长春市南关区大马路",
                "lat": 43.889,
                "lng": 125.339,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 85, "note": "人均约 ¥85 撑到扶墙出。" },
                "why": "吉菜鼻祖级老馆子，外酥里嫩酸甜呛鼻的老式锅包肉和像白雪团一样的蛋清雪衣豆沙必点。",
                "note": "吃完去长春站坐长珲城际高铁（每半小时一班，仅 14 分钟、票价 ¥8.5）直通龙嘉机场航站楼地下！"
              },
              {
                "id": "cc-d4-back",
                "time": "18:30–21:20",
                "kind": "transport",
                "name": "长春龙嘉机场 CGQ 直飞返回上海",
                "address": "长春龙嘉国际机场",
                "lat": 43.9962,
                "lng": 125.6853,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "含在往返机票内。" },
                "note": "长春站到龙嘉机场的高铁无缝衔接是全国最省心的空铁换乘之一，绝不担心大雪封高速误机。"
              }
            ]
          }
        ]
      },
      {
        "id": "shenyang",
        "label": "沈阳",
        "resortCount": "4 座雪场",
        "fastest": "门到板 3.2h",
        "departHint": "周五早 / 周四晚虹桥直飞",
        "hubBrief": "虹桥直飞桃仙 2h30m + 打车 32m 即达白清寨 / 55m 到东北亚，机票雪票全线白菜价",
        "pickGuide": "冲雪质、长度与压雪品质选辽宁一哥【东北亚国际滑雪场】（22台天冰造雪+凯斯鲍尔压雪车）；下飞机最快开滑、想找体院学院派硬核教练或刷单板U池选【白清寨】（距桃仙机场仅 30m！）；坡宽友好+夜滑选【怪坡】；想连玩 80 万㎡冰上摩托嘉年华选【棋盘山】。",
        "resorts": [
          {
            "name": "沈阳东北亚国际滑雪场",
            "tag": "沈北森林公园 · 14条道 · 辽宁规模与粉雪压雪口碑第一",
            "nightSki": "日场+夜场全开",
            "airRail": "上海虹桥 SHA / 浦东 PVG 直飞沈阳桃仙机场 SHE（2h25m–2h40m，每日 20+ 班，虹桥班次极多！）",
            "transfer": "桃仙机场打车约 58km（55–65m）；沈阳北站打车约 45m 或乘雪场专线巴士",
            "doorToSlope": "约 3.8–4h",
            "bestDepart": "周四晚虹桥飞住市区 / 周五早班飞直奔雪场"
          },
          {
            "name": "沈阳白清寨滑雪场",
            "tag": "苏家屯 · 沈阳体院训练基地 · 自由式空中技巧与单板U型池 · 离机场最近",
            "nightSki": "有夜场",
            "airRail": "上海虹桥 / 浦东直飞沈阳桃仙机场 SHE（2h30m）",
            "transfer": "距桃仙机场仅 28km！出航站楼打车 30–35m 直接穿板进场",
            "doorToSlope": "约 3.2h（最快）",
            "bestDepart": "周五 07:20 虹桥起飞，10:40 已在雪道顶门"
          },
          {
            "name": "沈阳怪坡国际滑雪场",
            "tag": "沈北新区 · 20万㎡雪面 · 初中高级均衡 · 距市区仅25km",
            "nightSki": "灯光夜场热门",
            "airRail": "上海直飞沈阳桃仙机场 SHE（2h30m）",
            "transfer": "桃仙机场打车约 50–60m；沈阳市区北行过去约 35–40m",
            "doorToSlope": "约 3.5–4h",
            "bestDepart": "适合住市区白天刷东北亚、傍晚刷怪坡夜场"
          },
          {
            "name": "沈阳棋盘山冰雪大世界",
            "tag": "浑南秀湖 · 7条雪道 + 80万㎡冰面雪地摩托卡丁车乐园",
            "nightSki": "有夜场灯光秀",
            "airRail": "上海直飞沈阳桃仙机场 SHE（2h30m）",
            "transfer": "桃仙机场打车约 42km（40–50m）；市区打车约 35m",
            "doorToSlope": "约 3.5–4h",
            "bestDepart": "适合新手练坡 + 顺路玩遍冰上项目"
          }
        ],
        "start": "2027-01-15",
        "end": "2027-01-17",
        "budget": {
          "currency": "CNY",
          "party": "两人同住一间",
          "basis": "每人，周五早虹桥直飞、周日晚回虹桥，只请周五 1 天假搞定 3 天 2 晚（滑 2.5 天 + 顶配洗浴 + 西塔烤肉），全网最低成本特种兵方案！",
          "extras": [
            {
              "label": "往返三大雪场网约车平摊",
              "cat": "transport",
              "amount": 170,
              "note": "机场→白清寨→市区→东北亚→机场，两人打车平摊每人约 ¥170。"
            }
          ],
          "origins": [
            {
              "id": "sh-sy",
              "label": "上海虹桥 SHA",
              "cny": 1150,
              "brief": "去：周五 07:25 上海虹桥直飞沈阳桃仙 09:55 到（10:40 就能站上白清寨雪道！）。回：周日 19:35 桃仙直飞虹桥 22:10 到。",
              "note": "虹桥起降省去上海浦东来回 2 小时地铁折腾！往返含税常年 ¥950–1,350，按 ¥1,150 估算。",
              "adjust": []
            }
          ]
        },
        "days": [
          {
            "id": "sy-d1",
            "date": "2027-01-15",
            "city": "沈阳",
            "title": "周五虹桥早班直飞，落地 30 分钟开刷白清寨 + 西塔烤肉与皇室洗浴",
            "items": [
              {
                "id": "sy-d1-fly",
                "time": "07:25–09:55",
                "kind": "transport",
                "name": "上海虹桥 SHA 直飞沈阳桃仙机场 SHE",
                "address": "沈阳桃仙国际机场",
                "lat": 41.6398,
                "lng": 123.4834,
                "reservation": "required",
                "reservationNote": "选虹桥早班东航/上航/南航直飞，飞行仅 2 小时 25 分。",
                "bookingUrl": "https://flights.ctrip.com/",
                "cost": { "amount": 0, "note": "已含在往返机票。" },
                "note": "落地取完板包直接叫网约车去苏家屯白清寨，不绕市区，半小时直达山脚。"
              },
              {
                "id": "sy-d1-bqz",
                "time": "10:45–16:00",
                "kind": "sight",
                "name": "沈阳白清寨滑雪场（下机即滑 · 学院派中高级道与U型池）",
                "address": "沈阳市苏家屯区白清寨风景旅游区",
                "lat": 41.6085,
                "lng": 123.702,
                "reservation": "none",
                "reservationNote": "团购平日全天票仅百元出头，行李箱免费寄存服务台。",
                "bookingUrl": "",
                "cost": { "amount": 135, "note": "平日全天含雪具票约 ¥120–150。" },
                "why": "离桃仙机场最近的实力派老场，背靠沈阳体院专业队底子，除冰压雪扎实，教练水平极硬。",
                "note": "第一天先在这里找回雪感、调好固定器角度，想请教练纠姿在白清寨性价比最高。"
              },
              {
                "id": "sy-d1-stay",
                "time": "17:15",
                "kind": "stay",
                "name": "住青年大街或沈阳北站周边酒店（连住 2 晚）",
                "address": "沈阳市沈河区青年大街",
                "lat": 41.802,
                "lng": 123.432,
                "reservation": "required",
                "reservationNote": "住市区核心地铁轴，晚上吃西塔和中街最爽，第二天北上东北亚和怪坡都顺。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=451&keyword=%E9%9D%92%E5%B9%B4%E5%A4%A7%E8%A1%97",
                "cost": { "amount": 320, "note": "四星舒适酒店每晚约 ¥300–340/间，两晚平摊每人约 ¥320。" },
                "why": "沈阳酒店性价比高得惊人，三百块就能住进市中心高品质酒店。",
                "note": "放好行李直接打车 10 分钟冲西塔朝鲜族美食街。"
              },
              {
                "id": "sy-d1-food",
                "time": "18:30–22:30",
                "kind": "food",
                "name": "西塔街炭火烤鳗鱼牛排 + 沈阳顶配洗浴中心泡汤过瘾",
                "address": "沈阳市和平区西塔街",
                "lat": 41.8095,
                "lng": 123.409,
                "reservation": "none",
                "reservationNote": "西塔味家/锋兰炭火烤肉饭点早半小时到免排队。",
                "bookingUrl": "",
                "cost": { "amount": 210, "note": "西塔烤肉配米酒人均 ¥110 + 洗浴中心水汇门票约 ¥100。" },
                "why": "全国韩餐密度最高的西塔老街，滋滋冒油的活烤鳗鱼配雪花牛小排，饭后再去感受「全国洗浴看沈阳」的排面。",
                "note": "清河半岛、泡泡森林或太阳谷任挑一家，泡完汤吃着免费草莓车厘子躺平回血。"
              }
            ]
          },
          {
            "id": "sy-d2",
            "date": "2027-01-16",
            "city": "沈阳",
            "title": "周六全天死磕东北亚国际滑雪场粉雪长道，夜啃老四季鸡架",
            "items": [
              {
                "id": "sy-d2-dby",
                "time": "08:30–16:30",
                "kind": "sight",
                "name": "沈阳东北亚国际滑雪场（14 条森林雪道全天畅滑）",
                "address": "沈阳市沈北新区马刚乡沈阳国家森林公园内",
                "lat": 42.062,
                "lng": 123.758,
                "reservation": "recommended",
                "reservationNote": "周末热度稳居东北前五，提前一晚在官方小程序买好早鸟全天票。",
                "bookingUrl": "",
                "cost": { "amount": 218, "note": "周末全天票约 ¥198–238。" },
                "why": "盘踞沈阳第一高峰石人山山谷，22 台意大利天冰造雪机加凯斯鲍尔压雪机伺候出的干爽粉雪脚感极佳。",
                "photo": photo("ski-ne-slope"),
                "note": "早上八点前从市区打车出发赶第一波缆车，先刷山顶最长高级道与林间中级道，避开十一点后的娱雪散客流。"
              },
              {
                "id": "sy-d2-dinner",
                "time": "18:30",
                "kind": "food",
                "name": "老四季抻面烀鸡架 + 中街冰点城半液态雪糕",
                "address": "沈阳市沈河区中街步行街",
                "lat": 41.805,
                "lng": 123.457,
                "reservation": "none",
                "reservationNote": "随到随吃。",
                "bookingUrl": "",
                "cost": { "amount": 55, "note": "一碗抻面+鸡架+老雪花啤酒+麻酱大拉皮+中街大果人均 ¥55 吃撑。" },
                "why": "沈阳人刻进骨子里的灵魂套餐：榨菜香菜辣椒油拌手撕鸡架配滚烫鸡汤面，冬天在室外零下二十度啃根奶香大果。",
                "note": "中街头条胡同还有现炸鸡柳和烤猪蹄，碳水炸弹把滑一天的热量瞬间补齐。"
              }
            ]
          },
          {
            "id": "sy-d3",
            "date": "2027-01-17",
            "city": "沈阳",
            "title": "周日怪坡滑雪场晨滑收官（或沈阳故宫拍红墙白雪），晚班机回虹桥",
            "altTitle": "腿酸休整备选：不滑第 3 场，改逛沈阳故宫红墙雪景与张学良旧居",
            "items": [
              {
                "id": "sy-d3-gp",
                "time": "08:30–12:30",
                "kind": "sight",
                "name": "沈阳怪坡国际滑雪场半日刷道",
                "address": "沈阳市沈北新区清水台镇怪坡风景区",
                "lat": 42.115,
                "lng": 123.626,
                "reservation": "none",
                "reservationNote": "买上午 4 小时票最划算。",
                "bookingUrl": "",
                "cost": { "amount": 130, "note": "周末半日票约 ¥120–140。" },
                "why": "雪道宽阔、坡度衔接顺滑，离市区仅 25 公里，周日上午再痛快刷四小时面条雪收尾。",
                "note": "中午十二点半准时收板回酒店退房吃午饭，时间充裕得像度了个长假。"
              },
              {
                "id": "sy-d3-palace",
                "alt": true,
                "time": "09:30–13:00",
                "kind": "sight",
                "name": "沈阳故宫红墙雪景与小南天主教堂",
                "address": "沈阳市沈河区沈阳路171号",
                "lat": 41.7965,
                "lng": 123.4555,
                "reservation": "recommended",
                "reservationNote": "携程或公众号购票刷身份证入园。",
                "bookingUrl": "",
                "cost": { "amount": 50, "note": "沈阳故宫门票 ¥50。" },
                "why": "下过雪的大政殿琉璃绿剪边与朱红宫墙对比强烈，比北京故宫清静好拍得多。",
                "note": "逛完故宫顺路步行去小南教堂广场喝杯热拿铁。"
              },
              {
                "id": "sy-d3-lunch",
                "time": "14:00",
                "kind": "food",
                "name": "八大碗东北菜或马家烧麦午餐，乘晚班机回上海虹桥",
                "address": "沈阳桃仙国际机场",
                "lat": 41.6398,
                "lng": 123.4834,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 75, "note": "午餐人均 ¥75。" },
                "why": "再来一盘现包烫面羊肉烧麦配羊杂汤，心满意足奔桃仙机场。",
                "note": "19:35 起飞 22:10 落地虹桥，打车 20 分钟到家，三天两晚只请一天假滑遍沈阳主力雪场。"
              }
            ]
          }
        ]
      },
      {
        "id": "tonghua",
        "label": "通化",
        "resortCount": "3 座雪场",
        "fastest": "门到板 4.5h",
        "departHint": "周四晚飞沈阳 + 沈白高铁 1h",
        "hubBrief": "沈白高铁开通红利！飞沈阳 + 高铁 1h01m 到通化站 + 免费接驳 30m 直达万峰",
        "pickGuide": "冲通化只有一个核心主角——新中国第一座高山滑雪场原址重建的【万峰通化滑雪度假区】（560m大落差、33条道、6家滑进滑出酒店，性价比吊打同级度假区）！纯零基础带家人随便体验一下才去【康养谷】或【青龙山】。",
        "resorts": [
          {
            "name": "吉旅万峰通化滑雪度假区（原金厂滑雪场）",
            "tag": "东昌区金厂镇 · 33条道 · 560m大落差 · 6座酒店全部滑进滑出+温泉",
            "nightSki": "新开 C1/C3 索道 4 条夜滑道",
            "airRail": "主力稳妥线：上海虹桥/浦东飞沈阳 SHE（2h30m）+ 沈阳北/沈阳站乘「沈白高铁」最快 1h01m 直达通化站（每日 16 班）；备选：浦东飞通化三源浦机场 TNH（冬季经停/直飞航班较少）",
            "transfer": "通化高铁站设雪友「暖暖屋」更衣区，出站乘免费冰雪直通车 30m 直达万峰各酒店门口（三源浦机场专线约 45m）",
            "doorToSlope": "约 4.5–5.5h",
            "bestDepart": "周四晚飞沈阳住北站旁，周五早 07:30 沈白高铁 9 点已上雪道"
          },
          {
            "name": "通化县康养谷滑雪场",
            "tag": "通化县快大茂镇 · 初中级宽缓雪道 · 亲民零门槛练习场",
            "nightSki": "仅日场",
            "airRail": "上海飞沈阳 + 沈白高铁至通化站（高铁约 1h05m）",
            "transfer": "通化站出站打车约 25–30m",
            "doorToSlope": "约 4.5–5.5h",
            "bestDepart": "适合纯零基础同行亲友低成本尝鲜"
          },
          {
            "name": "通化青龙山滑雪场",
            "tag": "通化近郊 · 城市大众初级雪道与雪圈娱雪",
            "nightSki": "仅日场",
            "airRail": "上海飞沈阳 + 沈白高铁至通化站",
            "transfer": "通化站打车约 25–35m",
            "doorToSlope": "约 4.5–5.5h",
            "bestDepart": "适合顺路市区半日轻体验"
          }
        ],
        "start": "2027-01-14",
        "end": "2027-01-17",
        "budget": {
          "currency": "CNY",
          "party": "两人同住一间（万峰度假区含双人雪票套餐）",
          "basis": "每人，借力新开通的沈白高铁，机票飞沈阳省下一大笔，万峰住滑套餐价格往往只有长白山万达的六七成，落差却高达 560 米！",
          "extras": [
            {
              "label": "沈阳往返通化沈白高铁二等座",
              "cat": "transport",
              "amount": 220,
              "note": "沈阳北 ↔ 通化高铁单程约 1 小时出头，往返二等座约 ¥220。"
            }
          ],
          "origins": [
            {
              "id": "sh-th",
              "label": "上海虹桥 / 浦东",
              "cny": 1180,
              "brief": "去：周四晚虹桥直飞沈阳 22:30 到住北站。回：周日下午通化高铁 1h 回沈阳，搭 20:00 晚班机回上海。",
              "note": "上海往返沈阳机票常年 ¥1,000–1,350，比抢稀缺支线小机场稳得多，也不怕通化山谷大雪取消航班。",
              "adjust": []
            }
          ]
        },
        "days": [
          {
            "id": "th-d1",
            "date": "2027-01-14",
            "city": "沈阳",
            "title": "周四下班虹桥飞沈阳，住沈阳北站对面蓄力",
            "items": [
              {
                "id": "th-d1-fly",
                "time": "19:50–22:25",
                "kind": "transport",
                "name": "上海虹桥 SHA 直飞沈阳桃仙机场 SHE",
                "address": "沈阳桃仙国际机场",
                "lat": 41.6398,
                "lng": 123.4834,
                "reservation": "required",
                "reservationNote": "选晚八点前后虹桥起飞航班，下班从容不赶。",
                "bookingUrl": "https://flights.ctrip.com/",
                "cost": { "amount": 0, "note": "已计入往返机票。" },
                "note": "沈白高铁开通后彻底打通了通化任督二脉——以前从沈阳大巴颠簸四个多小时，现在高铁一小时零一分飙到！"
              },
              {
                "id": "th-d1-stay1",
                "time": "23:15",
                "kind": "stay",
                "name": "过渡住沈阳北站北广场/南广场酒店（1 晚）",
                "address": "沈阳市沈河区北站路",
                "lat": 41.8165,
                "lng": 123.435,
                "reservation": "required",
                "reservationNote": "选步行 5 分钟进沈阳北站候车厅的酒店，第二天早上多睡半小时。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=451&keyword=%E6%B2%88%E9%98%B3%E5%8C%97%E7%AB%99",
                "cost": { "amount": 150, "note": "商务酒店一晚约 ¥300/间，平摊每人 ¥150。" },
                "why": "下楼过马路直接进高铁检票口，把周五早上的通勤损耗压到最低。",
                "note": "夜宵点份沈阳烤鸡架配大窑嘉宾，早点休息准备明天连刷 560 米落差大山。"
              }
            ]
          },
          {
            "id": "th-d2",
            "date": "2027-01-15",
            "city": "通化",
            "title": "周五早沈白高铁 1h 飙进通化，万峰 560m 落差日夜连滑",
            "items": [
              {
                "id": "th-d2-rail",
                "time": "07:25–08:30",
                "kind": "transport",
                "name": "沈阳北站乘沈白高铁直达通化站 + 免费冰雪直通车进万峰",
                "address": "通化站",
                "lat": 41.751,
                "lng": 125.882,
                "reservation": "required",
                "reservationNote": "提前在 12306 锁周五早班 G 字头车票；通化站出站口有雪友专属「暖暖屋」可直接换雪服。",
                "bookingUrl": "https://www.12306.cn/",
                "cost": { "amount": 0, "note": "已计入上方高铁附加项。" },
                "note": "出站坐上免费直通车，30 分钟直达万峰度假区酒店前台办入住领雪卡，十点不到已经站在海拔 960 米的山顶！"
              },
              {
                "id": "th-d2-stay",
                "time": "09:15",
                "kind": "stay",
                "name": "住万峰通化度假区滑进滑出酒店（营地酒店 / 瑞士酒店 / 北辰五洲连住 2 晚）",
                "address": "通化市东昌区金厂镇万峰通化滑雪度假区",
                "lat": 41.6825,
                "lng": 125.996,
                "reservation": "required",
                "reservationNote": "订含「双人全天雪票（常赠夜场）+ 鹿鸣温泉」套餐。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=456&keyword=%E4%B8%87%E5%B3%B0",
                "cost": { "amount": 860, "note": "万峰营地/阳光酒店住滑套餐每晚约 ¥800–920/间，2 晚平摊每人约 ¥860（含两整天雪票）！" },
                "why": "度假区 6 座酒店全部实现真正意义上的 Ski-in / Ski-out，一楼雪具柜穿好板推门就是缆车站。",
                "note": "预算控选万峰营地酒店或伴山酒店，想住得宽敞高配选瑞士酒店或北辰五洲。"
              },
              {
                "id": "th-d2-ski",
                "time": "10:00–20:30",
                "kind": "sight",
                "name": "万峰通化滑雪场全天 + 新开 C1/C3 双缆车灯光夜滑",
                "address": "吉旅万峰通化滑雪度假区",
                "lat": 41.6805,
                "lng": 125.9985,
                "reservation": "none",
                "reservationNote": "房卡权益刷卡上山。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "含在住滑套餐内。" },
                "why": "1959 年新中国第一座高山滑雪场原址，560 米垂直落差、4.8 公里超长林间雪道从山顶一路放坡到底腿都在抖。",
                "photo": photo("ski-ne-slope"),
                "note": "万峰处于静风背风谷地，体感比崇礼暖和不少。先坐 B 索登顶顺着最长初中级巡游道热身，下午攻克 D 索中高级陡坡，晚上接着体验新开放的 C1、C3 索道四条灯光雪道！"
              }
            ]
          },
          {
            "id": "th-d3",
            "date": "2027-01-16",
            "city": "通化",
            "title": "周六顶门二刷万峰全山黑红道，泡鹿鸣温泉 + 高丽火盆配山葡萄酒",
            "items": [
              {
                "id": "th-d3-ski",
                "time": "08:30–15:30",
                "kind": "sight",
                "name": "万峰 33 条雪道深度解锁（挑战大落差高级道与林间粉雪）",
                "address": "吉旅万峰通化滑雪度假区",
                "lat": 41.6805,
                "lng": 125.9985,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "含在住滑套餐内。" },
                "why": "人流密度远低于热门网红场，周末也能痛快大回转放速度不用躲鱼雷。",
                "note": "早上趁体力最好连刷五趟山顶直落山底的通长道，单趟滑行超长超爽；下午去鹿鸣温泉泡掉一身乳酸。"
              },
              {
                "id": "th-d3-food",
                "time": "17:30",
                "kind": "food",
                "name": "通化市区非遗高丽火盆 + 冰镇通化北冰红山葡萄酒",
                "address": "通化市东昌区佟江路高丽火盆一条街",
                "lat": 41.725,
                "lng": 125.942,
                "reservation": "none",
                "reservationNote": "从万峰打车进通化老城仅 15–20 分钟。",
                "bookingUrl": "",
                "cost": { "amount": 95, "note": "满满一大平底铁盘牛肉、黄管、护心肉、米肠、臭豆腐烤鸡蛋人均 ¥95。" },
                "why": "全世界只有通化才吃得到的特色「高丽火盆」，十几样食材在炭火浅盘里滋滋同煎，配一杯甜润通化山葡萄酒绝配。",
                "note": "最后一定要留肚子用火盆底部的肉汁汤拌一碗大米饭！"
              }
            ]
          },
          {
            "id": "th-d4",
            "date": "2027-01-17",
            "city": "通化 · 沈阳",
            "title": "周日清晨鸭绿江畔或加滑半天，沈白高铁接沈阳晚班机回沪",
            "items": [
              {
                "id": "th-d4-morning",
                "time": "08:30–12:00",
                "kind": "sight",
                "name": "周日加购晨滑半天（或睡醒逛通化葡萄酒地下大酒窖）",
                "address": "通化市东昌区前兴路28号通化葡萄酒股份有限公司",
                "lat": 41.721,
                "lng": 125.936,
                "reservation": "none",
                "reservationNote": "滑上瘾直接在酒店补半日雪票；腿酸就进城参观百年橡木桶地下酒窖。",
                "bookingUrl": "",
                "cost": { "amount": 120, "note": "晨滑加购或酒窖参观品鉴预留约 ¥120。" },
                "why": "灵活收尾：狂热雪疯子再榨干半天雪道，休闲派逛逛 1937 年建厂的亚洲最大地下橡木桶酒窖。",
                "note": "中午在通化吃顿酸菜白肉血肠锅，下午两点坐接驳车去通化高铁站。"
              },
              {
                "id": "th-d4-back",
                "time": "15:00–22:20",
                "kind": "transport",
                "name": "通化站高铁 1h 回沈阳 → 桃仙机场直飞回上海",
                "address": "通化站",
                "lat": 41.751,
                "lng": 125.882,
                "reservation": "required",
                "reservationNote": "建议订 15:00 左右高铁回沈阳，衔接 19:30–20:30 桃仙飞上海航班，留足换乘缓冲。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "含在上方往返交通内。" },
                "note": "一路高铁准点丝滑，完全不怕山区大雾影响返程上班。"
              }
            ]
          }
        ]
      },
      {
        "id": "chongli",
        "label": "崇礼",
        "resortCount": "9 大雪场",
        "fastest": "门到板 4.5h",
        "departHint": "周四晚/周五早飞北京+京张高铁50m",
        "hubBrief": "虹桥京沪快线飞北京 + 京张高铁 50m 直达太子城/崇礼站（12306雪具随车），9 大冬奥级雪场扎堆",
        "pickGuide": "硬核刻滑与餐食天花板冲【万龙】；冬奥同款赛道+升级13km夜滑选【云顶】；欧美小镇氛围与颜值拍照选【太舞】；刷翻倍新雪道打卡冬奥跳台选【雪如意】；住县城步行上缆车+全中国最强夜场公园选【富龙】；性价比长道选【多乐美地】；亲子文艺静谧选【翠云山】或【阿那亚·拾雪川】；高原竞速老场选【长城岭】。",
        "resorts": [
          {
            "name": "万龙滑雪场",
            "tag": "太子城圈 · 32条道 · 落差554m · 粉雪压雪与山顶美食公认天花板",
            "nightSki": "周末节假日开夜场",
            "airRail": "虹桥 SHA 飞北京首都/大兴（2h15m）+ 北京北/清河站乘京张高铁至「太子城站」（50–60m，12306可约¥68雪具便利行）；或首都/大兴机场直达崇礼大巴（3–3.5h）；或虹桥京沪标杆高铁4.5h抵京转京张",
            "transfer": "太子城高铁站出站乘万龙免费接驳巴士 15–20m 直达双龙酒店与雪具大厅",
            "doorToSlope": "约 4.5–5h",
            "bestDepart": "周四晚飞北京住清河站旁，周五早 07:30 高铁 9 点开板"
          },
          {
            "name": "密苑云顶滑雪公园",
            "tag": "太子城圈 · 41条道 · 2022冬奥赛场 · 电加热真皮防风缆车",
            "nightSki": "升级13公里超长夜滑区",
            "airRail": "飞北京 + 京张高铁至「太子城站」（50m）",
            "transfer": "太子城站最近圈！免费接驳车仅 5–8m 直达云顶大酒店（与万龙买通滑票可山顶缆车互滑）",
            "doorToSlope": "约 4.5h",
            "bestDepart": "周四晚驻清河或直冲崇礼，周五全天+13km夜滑"
          },
          {
            "name": "太舞滑雪小镇",
            "tag": "太子城圈 · 31条道 · 落差510m · 北美风情精酿温泉小镇最热闹",
            "nightSki": "周末及旺季开夜场",
            "airRail": "飞北京 + 京张高铁至「太子城站」（50m）",
            "transfer": "距太子城站仅 2km，出站免费摆渡车 5–10m 即进小镇广场",
            "doorToSlope": "约 4.5h",
            "bestDepart": "适合既要大落差雪道又要晚上精酿Livehouse氛围"
          },
          {
            "name": "雪如意滑雪场（国家跳台滑雪中心旁）",
            "tag": "太子城圈 · 本季雪道翻倍至24条 · 3000㎡青少年专区+冬奥地标",
            "nightSki": "有灯光夜滑",
            "airRail": "飞北京 + 京张高铁至「太子城站」（50m）",
            "transfer": "紧邻太子城高铁站与冬奥村，接驳车 5–8m 即达",
            "doorToSlope": "约 4.5h",
            "bestDepart": "适合想体验全新宽敞大厅与打卡大跳台的新晋进阶雪友"
          },
          {
            "name": "多乐美地滑雪场",
            "tag": "四台嘴乡 · 10余条意式宽雪道 · 人少景野性价比高",
            "nightSki": "部分时段夜场",
            "airRail": "飞北京 + 京张高铁至「太子城站」（50m）",
            "transfer": "太子城站免费接驳或打车 20–25m",
            "doorToSlope": "约 5h",
            "bestDepart": "周末躲避核心三巨头人流的好去处"
          },
          {
            "name": "富龙四季小镇滑雪场",
            "tag": "崇礼城区 · 42条道 · 无风温暖 · 70万㎡夜场+30万㎡地形公园",
            "nightSki": "崇礼最强夜场 17:30–21:30",
            "airRail": "飞北京 + 京张高铁直达「崇礼站」（约 55–65m）；或飞张家口宁远机场 ZQZ",
            "transfer": "崇礼高铁站免费接驳或打车 5–8m 直达雪场（紧挨崇礼县城美食街，张家口机场免费专线约 55m）",
            "doorToSlope": "约 4.5–5h",
            "bestDepart": "周五下午抵崇礼先刷富龙夜场，绝不浪费周五傍晚！"
          },
          {
            "name": "翠云山银河滑雪场",
            "tag": "崇礼北侧 · 12条星座主题雪道 · 坡缓宽阔对新手和家庭极友好",
            "nightSki": "有夜场",
            "airRail": "飞北京 + 京张高铁至「崇礼站」（约 60m）",
            "transfer": "距崇礼高铁站极近，免费接驳车 5–10m 即达",
            "doorToSlope": "约 4.5–5h",
            "bestDepart": "适合带新手朋友稳步进阶"
          },
          {
            "name": "阿那亚·拾雪川滑雪场",
            "tag": "西湾子镇 · 精品美学雪场 · 人少清静+买手店咖啡馆拍照出片",
            "nightSki": "仅日场为主",
            "airRail": "飞北京 + 京张高铁至「崇礼站」（约 60m）",
            "transfer": "崇礼站接驳或打车约 10m；崇礼县城打车 10m",
            "doorToSlope": "约 4.5–5h",
            "bestDepart": "适合讨厌嘈杂大团、偏爱阿那亚社区调性的雪友"
          },
          {
            "name": "长城岭滑雪场（高原训练基地）",
            "tag": "省级和平森林公园 · 海拔1800–2100m · 天然降雪厚硬核老牌场",
            "nightSki": "仅日场",
            "airRail": "飞北京 + 京张高铁至「崇礼站」（约 60m）",
            "transfer": "崇礼站或县城打车约 20–25m",
            "doorToSlope": "约 5–5.5h",
            "bestDepart": "适合预算实惠、专心闭关练技术"
          }
        ],
        "start": "2027-01-14",
        "end": "2027-01-17",
        "budget": {
          "currency": "CNY",
          "party": "两人同住一间（住崇礼县城高性价比酒店，畅滑富龙+万龙+云顶/太舞）",
          "basis": "每人，国内顶尖大型雪场集群，雪票单价高于东北，但住崇礼县城（打车去富龙5分钟、去万龙20分钟）能省下一半住宿与餐饮费！",
          "extras": [
            {
              "label": "北京清河 ↔ 太子城/崇礼京张高铁往返",
              "cat": "transport",
              "amount": 160,
              "note": "二等座单程约 ¥75–82；自带雪板需在 12306 预约「雪具便利行」¥68/趟或顺丰雪具柜。"
            }
          ],
          "origins": [
            {
              "id": "sh-cl-air",
              "label": "上海虹桥 · 飞北京转高铁",
              "cny": 1350,
              "brief": "去：周四 19:00 虹桥京沪快线飞首都机场 21:20 到，住清河高铁站旁。回：周日 16:30 太子城高铁回清河，搭 20:30 虹桥快线回沪。",
              "note": "京沪快线每半小时一班，往返含税约 ¥1,200–1,500。",
              "adjust": []
            },
            {
              "id": "sh-cl-rail",
              "label": "上海虹桥 · 全程标杆高铁",
              "cny": 1150,
              "brief": "去：周五 07:00 虹桥 G2 标杆高铁 11:30 抵北京南，地铁4号线至北京北接京张高铁，14:00 抵崇礼刷下午+夜场。",
              "note": "不怕大雾延误，京沪高铁往返二等座约 ¥1,150（自带板提醒：普通京沪车次限长 130cm，大板建议提前顺丰寄雪场）。",
              "adjust": [
                {
                  "label": "少住周四晚北京清河过渡酒店",
                  "cat": "stay",
                  "amount": -190,
                  "note": "周五早出发直奔崇礼少住 1 晚。"
                }
              ]
            }
          ]
        },
        "days": [
          {
            "id": "cl-d1",
            "date": "2027-01-14",
            "city": "北京 · 崇礼",
            "title": "周四晚虹桥快线飞北京驻清河站，抢周五早班京张高铁先机",
            "items": [
              {
                "id": "cl-d1-fly",
                "time": "19:00–21:20",
                "kind": "transport",
                "name": "上海虹桥 SHA 京沪空中快线飞北京首都 PEK",
                "address": "北京首都国际机场",
                "lat": 40.0799,
                "lng": 116.6031,
                "reservation": "required",
                "reservationNote": "东航/国航虹桥飞首都班次最密且准点率极高。",
                "bookingUrl": "https://flights.ctrip.com/",
                "cost": { "amount": 0, "note": "已计入往返机票。" },
                "note": "落地直接打车 30 分钟去海淀清河高铁站附近休息，避开周五早高峰穿城风险。"
              },
              {
                "id": "cl-d1-stay1",
                "time": "22:15",
                "kind": "stay",
                "name": "过渡住北京清河高铁站旁酒店（1 晚）",
                "address": "北京市海淀区清河站西广场",
                "lat": 40.0385,
                "lng": 116.345,
                "reservation": "required",
                "reservationNote": "同时提前两周在 12306 抢好周五早班清河→太子城/崇礼与周日傍晚返程车票（周五晚和周日下午票秒空，务必候补）！",
                "bookingUrl": "https://www.12306.cn/",
                "cost": { "amount": 190, "note": "清河站周边商务酒店约 ¥380/间，平摊每人 ¥190。" },
                "why": "清河站是京张高铁主力始发大站，早上七点起床溜达进站，50 分钟飙上塞外雪原。",
                "note": "自带板的同学下单高铁票后立刻在 12306 小程序点「雪具便利行」预约同车存放位。"
              }
            ]
          },
          {
            "id": "cl-d2",
            "date": "2027-01-15",
            "city": "崇礼",
            "title": "周五顶门朝圣万龙粉雪与山顶双龙美食，夜场转战富龙公园",
            "items": [
              {
                "id": "cl-d2-wl",
                "time": "09:00–16:00",
                "kind": "sight",
                "name": "万龙滑雪场全天畅滑（金龙 · 银龙 · 小树林野雪与美食盛宴）",
                "address": "张家口市崇礼区红花梁万龙滑雪场",
                "lat": 40.9685,
                "lng": 115.398,
                "reservation": "recommended",
                "reservationNote": "官方小程序或雪票代理提前买平日票比现场窗口省不少。",
                "bookingUrl": "",
                "cost": { "amount": 520, "note": "万龙平日全天自带板/含雪具票约 ¥480–580。" },
                "why": "北向背阴山坡锁住干冷粉雪，压雪质量堪称教科书，32 条雪道加合法开放的松林野雪区让老炮欲罢不能。",
                "photo": photo("ski-cl-wanlong"),
                "note": "中午一定去双龙美食城或山顶观景餐厅吃饭——现煮麻辣烫、日式拉面、烤羊腿水准高到雪圈戏称「万龙餐饮集团附带滑雪场」。"
              },
              {
                "id": "cl-d2-stay",
                "time": "16:45",
                "kind": "stay",
                "name": "住崇礼县城富龙旁精品酒店/公寓（连住 2 晚）",
                "address": "张家口市崇礼区西湾子镇裕兴路",
                "lat": 40.972,
                "lng": 115.282,
                "reservation": "required",
                "reservationNote": "住崇礼城区去富龙步行可达、打车去万龙仅 15–20 分钟，吃饭选择多且价格正常。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=2123",
                "cost": { "amount": 420, "note": "县城四钻酒店周末均价约 ¥420/间，两晚平摊每人约 ¥420。" },
                "why": "一举打通崇礼站圈与太子城圈，每天想换哪个雪场打车十几二十块就走。",
                "note": "想极致懒人住小镇内部的话，可选太舞小镇南山里或云顶大酒店。"
              },
              {
                "id": "cl-d2-fl",
                "time": "18:00–21:30",
                "kind": "sight",
                "name": "富龙四季小镇王牌灯光夜场（70 万㎡暖风夜滑 + 地形公园）",
                "address": "张家口市崇礼区万龙路富龙滑雪场",
                "lat": 40.969,
                "lng": 115.295,
                "reservation": "none",
                "reservationNote": "傍晚五点半重新压雪开场。",
                "bookingUrl": "",
                "cost": { "amount": 220, "note": "富龙夜场雪票约 ¥200–240。" },
                "why": "崇礼公认最不冷、风最小的城区雪场，夜场开放面积大得像白天一样，30 万㎡公园跳台道具氛围燃炸。",
                "note": "滑完九点半直接回县城撸一顿坝上烤羊排！"
              }
            ]
          },
          {
            "id": "cl-d3",
            "date": "2027-01-16",
            "city": "崇礼",
            "title": "周六云顶冬奥赛道电加热缆车刷坡，傍晚太舞精酿微醺",
            "altTitle": "新场尝鲜备选：改去旁边雪道翻倍的【雪如意滑雪场】打卡大跳台",
            "items": [
              {
                "id": "cl-d3-yd",
                "time": "08:45–16:00",
                "kind": "sight",
                "name": "密苑云顶滑雪公园（金花阁 · 曼陀罗 · 冬奥U池与坡面障碍道）",
                "address": "张家口市崇礼区太子城密苑云顶乐园",
                "lat": 40.9355,
                "lng": 115.408,
                "reservation": "recommended",
                "reservationNote": "想一次串滑两座大山可买「云顶+万龙通滑票」，两场山顶缆车互通。",
                "bookingUrl": "",
                "cost": { "amount": 540, "note": "周末云顶全天票约 ¥500–580。" },
                "why": "2022 冬奥自由式与单板滑雪主赛场，高速防风罩真皮电加热座椅缆车一坐上去屁股热乎乎，中级长道极其丝滑。",
                "photo": photo("ski-cl-yunding"),
                "note": "云顶中级道比万龙更宽缓流畅，最适合周末放开了走大弯卡宾；今年还新升级了 13 公里超长夜滑线路。"
              },
              {
                "id": "cl-d3-xry",
                "alt": true,
                "time": "09:00–16:00",
                "kind": "sight",
                "name": "雪如意滑雪场（24 条崭新宽道 + 国家跳台滑雪中心同框）",
                "address": "张家口市崇礼区奥林匹克公园内",
                "lat": 40.9105,
                "lng": 115.465,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 420, "note": "周末全天票约 ¥390–450。" },
                "why": "今年雪道数量直接翻倍开放到 24 条，雪具大厅崭新宽敞，抬头就是冬奥标志建筑「雪如意」。",
                "note": "设施最新、人比老三家更宽松。"
              },
              {
                "id": "cl-d3-tw",
                "time": "17:00–20:30",
                "kind": "food",
                "name": "太舞滑雪小镇北美街区晚餐与精酿工坊",
                "address": "张家口市崇礼区营岔村太舞滑雪小镇",
                "lat": 40.896,
                "lng": 115.443,
                "reservation": "none",
                "reservationNote": "云顶打车过去仅 10 分钟。",
                "bookingUrl": "",
                "cost": { "amount": 135, "note": "美式汉堡牛排或火锅配太舞自酿精酿人均约 ¥135。" },
                "why": "崇礼颜值最高、最像科罗拉多雪山小镇的步行街，华灯初上雪山配木屋酒馆氛围拉满。",
                "note": "不喝酒的同学也可以在太舞泡个壹池雪山温泉再回县城。"
              }
            ]
          },
          {
            "id": "cl-d4",
            "date": "2027-01-17",
            "city": "崇礼 · 北京",
            "title": "周日太舞（或阿那亚拾雪川）上午收官 4 小时，京张高铁接快线回沪",
            "items": [
              {
                "id": "cl-d4-ski",
                "time": "08:30–12:30",
                "kind": "sight",
                "name": "太舞滑雪小镇 4 小时晨滑（华尔兹 · 波尔卡 · 玉石梁顶峰拍照）",
                "address": "张家口市崇礼区太舞滑雪小镇",
                "lat": 40.896,
                "lng": 115.443,
                "reservation": "none",
                "reservationNote": "买 4 小时计时票最适合周日赶车。",
                "bookingUrl": "",
                "cost": { "amount": 380, "note": "周末 4 小时雪票约 ¥360–400。" },
                "why": "坐四索直登海拔 2160 米崇礼最高峰玉石梁，俯瞰群山风车矩阵，舞蹈命名的雪道坡度极有节奏感。",
                "note": "如果偏爱安静文艺风，周日上午也可以改去县城旁的【阿那亚·拾雪川】或【翠云山】轻松滑半天。"
              },
              {
                "id": "cl-d4-lunch",
                "time": "13:00",
                "kind": "food",
                "name": "崇礼莜面窝窝配蘑菇羊肉汤午餐",
                "address": "崇礼城区或太舞小镇",
                "lat": 40.972,
                "lng": 115.282,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 65, "note": "坝上特色莜面傀儡、山药鱼配口蘑汤人均 ¥65。" },
                "why": "张家口塞外杂粮碳水香得扎实，暖胃管饱。",
                "note": "吃完退房拿行李，15:30 前到太子城站或崇礼站。"
              },
              {
                "id": "cl-d4-back",
                "time": "16:15–22:40",
                "kind": "transport",
                "name": "太子城/崇礼站京张高铁 50m 回北京 → 晚班快线回上海虹桥",
                "address": "太子城站",
                "lat": 40.916,
                "lng": 115.447,
                "reservation": "required",
                "reservationNote": "清河站到首都机场打车/地铁预留 1.5 小时，建议配 20:00–21:00 起飞回虹桥的航班。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "已计入往返交通。" },
                "note": "三天刷遍万龙、富龙、云顶、太舞四大顶流，周一早上准时出现在陆家嘴/静安寺工位。"
              }
            ]
          }
        ]
      },
      {
        "id": "xinjiang",
        "label": "新疆",
        "resortCount": "9 座雪场",
        "fastest": "门到板 7h",
        "departHint": "周四早浦东直飞阿勒泰 / 周四晚飞乌市",
        "hubBrief": "浦东直飞阿勒泰 6h15m（返程顺风仅4h50m！落地20m上将军山），或周四夜飞乌鲁木齐刷丝绸之路；凭疆外登机牌阿勒泰四大场免费滑1天",
        "pickGuide": "只有 3–4 天周末特种兵时间，锁死两条直飞王炸线：①【阿勒泰将军山】（浦东直飞落地 20m 到雪场，全国唯一坐拥人类滑雪起源地绝美粉红夕阳的城市高山场）；②【乌鲁木齐丝绸之路+白云】（每日15+班直飞，周四下班夜飞零请假潜力，阳光逆温带超暖和）！至于【吉克普林（禾木）】与【可可托海】单程还要加 3.5–4.5h 山路，强烈建议凑齐 5–6 天年假再冲，切勿把 3 天周末全耗在国道上。",
        "resorts": [
          {
            "name": "阿勒泰将军山国际滑雪度假区（3–4天特种兵首选★）",
            "tag": "阿勒泰市区 · 61条道 · 落差460m · 粉红蓝调夕阳电音派对+全山粉雪",
            "nightSki": "超人气夕阳衔接夜场至 22:00（新疆时差天黑晚）",
            "airRail": "上海浦东 PVG 直飞阿勒泰雪都机场 AAT（东航/春秋等去程约 6h15m，返程高空顺风仅 4h50m–5h10m！）；备选：周四晚飞乌鲁木齐接火车夕发朝至或早班支线飞阿勒泰（1h10m）",
            "transfer": "全国离机场和市区最近的大山雪场！阿勒泰机场打车仅 15–25m（约12km）直接到雪具大厅！凭直飞登机牌5日内可领1天免费雪票",
            "doorToSlope": "约 7h（下机20m即滑）",
            "bestDepart": "周四 10:00 浦东直飞 16:15 落地，17:00 已在山顶看夕阳开夜滑！"
          },
          {
            "name": "乌鲁木齐丝绸之路山地度假区（3–4天不请周四假首选★）",
            "tag": "南山水西沟 · 170万㎡雪道 · 落差700m · 艾文/玄奘大道+逆温带暖阳",
            "nightSki": "常态夜场滑至 22:30",
            "airRail": "上海虹桥 SHA / 浦东 PVG 直飞乌鲁木齐天山机场 URC（每日 15+ 班，去程约 5h30m，返程顺风约 4h30m）",
            "transfer": "乌鲁木齐机场打车或机场滑雪专线约 55km（60–75m）直达南山雪场",
            "doorToSlope": "约 7h",
            "bestDepart": "周四 19:00 下班直飞乌市，周五一早冲南山，少请周四假！"
          },
          {
            "name": "乌鲁木齐白云国际滑雪场",
            "tag": "南山水西沟（紧邻丝绸之路） · 1000亩天然宽坡 · 新手进阶性价比之选",
            "nightSki": "周末节假日夜场",
            "airRail": "上海虹桥 / 浦东直飞乌鲁木齐 URC（5h30m）",
            "transfer": "乌鲁木齐机场打车 60–70m（距丝绸之路仅十余分钟车程，可连刷）",
            "doorToSlope": "约 7h",
            "bestDepart": "周四晚下班直飞乌鲁木齐"
          },
          {
            "name": "天山天池国际滑雪场",
            "tag": "昌吉阜康天池脚下 · 冬运会赛场 · 7条宽厚雪道+顺游冰封天池",
            "nightSki": "仅日场",
            "airRail": "上海直飞乌鲁木齐 URC（5h30m）",
            "transfer": "乌鲁木齐机场走京新高速打车约 75–90m",
            "doorToSlope": "约 7.5h",
            "bestDepart": "适合乌市周末顺路看天山博格达峰雪景"
          },
          {
            "name": "可可托海国际滑雪度假区",
            "tag": "富蕴县宝石沟 · 1219m超大落差 · 23条道 · 全国最早开板最晚封板粉雪神山",
            "nightSki": "无夜场（高海拔深山）",
            "airRail": "上海飞乌鲁木齐转飞富蕴机场 FYN（1h10m）；或浦东直飞阿勒泰雪都机场 AAT",
            "transfer": "富蕴机场专线/包车 1.5–2h 进宝石沟；若从阿勒泰机场包车需 3.5–4h（约290km）",
            "doorToSlope": "约 10–11h",
            "bestDepart": "⚠️ 路途远无夜场，3天太赶，建议请假凑足 4–5 天再冲"
          },
          {
            "name": "禾木吉克普林国际滑雪度假区",
            "tag": "喀纳斯禾木乡 · 1466m中国最大落差 · 103条规划道 · 亚洲顶级粉雪天堂",
            "nightSki": "无夜场（山路严禁夜行）",
            "airRail": "浦东直飞阿勒泰 AAT，或飞乌鲁木齐转飞喀纳斯机场 KJI / 阿勒泰 AAT",
            "transfer": "阿勒泰市区/机场必须乘四驱雪地胎越野车走阿禾公路/布尔津线 3.5–4.5h 进禾木村（冬季山路下午交警限时禁行！）",
            "doorToSlope": "约 10.5–12h",
            "bestDepart": "⚠️ 往返山路耗掉两个白天，强烈建议 5–7 天长假再去，勿硬塞3天特种兵"
          },
          {
            "name": "青格里狼山国际滑雪场",
            "tag": "阿勒泰青河县 · 新晋宝藏粉雪场 · 人极少免排队+登机牌同享免费1天",
            "nightSki": "仅日场",
            "airRail": "飞乌鲁木齐转飞富蕴 FYN 或直飞阿勒泰 AAT",
            "transfer": "富蕴过去约 2h；阿勒泰过去约 3.5h",
            "doorToSlope": "约 9.5–11h",
            "bestDepart": "适合与可可托海串联 5 天行程"
          },
          {
            "name": "伊犁那拉提国际滑雪场 & 哈茵赛滑雪度假区",
            "tag": "新源县那拉提 · 哈茵赛落差600m天山云杉粉雪 · 国际场距机场仅3km",
            "nightSki": "部分时段夜滑",
            "airRail": "上海飞乌鲁木齐（或直飞伊宁 YIN）转飞那拉提机场 NLT",
            "transfer": "那拉提国际滑雪场距那拉提机场仅 3km（打车10m！）；哈茵赛度假区打车约 35m（伊宁拼车过去约 3–3.5h）",
            "doorToSlope": "约 8.5–10.5h",
            "bestDepart": "周四飞伊宁/那拉提，顺游天鹅泉雾凇"
          },
          {
            "name": "赛里木湖国际滑雪度假区",
            "tag": "博州赛里木湖东门 · 1314m山顶直面高山冰封蓝冰湖面 · 视觉震撼第一",
            "nightSki": "仅日场",
            "airRail": "上海飞乌鲁木齐/伊宁 + 转飞博乐阿拉山口机场 BPL 或乌市高铁至博乐站",
            "transfer": "博乐机场/高铁站包车约 50–60m 直达赛里木湖东门雪场；伊宁机场过去约 1.5–2h",
            "doorToSlope": "约 9–10.5h",
            "bestDepart": "适合 4 天连带自驾环赛里木湖蓝冰冰泡奇观"
          }
        ],
        "start": "2027-01-14",
        "end": "2027-01-17",
        "budget": {
          "currency": "CNY",
          "party": "两人同住一间（按 4天3晚「浦东直飞阿勒泰将军山」王牌特种兵线测算）",
          "basis": "每人，重点薅足阿勒泰官方福利——凭疆外直飞/联程登机牌落地 5 天内免费领 1 天全天雪票（立省 ¥300+），且市区住宿吃肉极实在！",
          "extras": [
            {
              "label": "阿勒泰机场与将军山打车往返",
              "cat": "transport",
              "amount": 90,
              "note": "阿勒泰打车起步价几块钱，酒店到雪场一脚油门 ¥10–15。"
            }
          ],
          "origins": [
            {
              "id": "sh-aat",
              "label": "浦东直飞 · 阿勒泰将军山(4天)",
              "cny": 2650,
              "brief": "去：周四 10:05 浦东直飞阿勒泰 16:20 到（当天傍晚就能冲山顶夕阳+夜滑！）。回：周日 17:10 阿勒泰直飞浦东 22:05 到（顺风仅4h55m，周日上午还能滑半天！）。",
              "note": "东航/春秋冬季直飞往返含税早鸟约 ¥2,300–3,000，按 ¥2,650 计；省去乌鲁木齐中转过夜，把每一分钟都留给粉雪。",
              "adjust": []
            },
            {
              "id": "sh-urc",
              "label": "虹桥/浦东 · 乌市丝绸之路(3.5天)",
              "cny": 2150,
              "brief": "去：周四 19:15 下班直飞乌鲁木齐 00:50 到（周四不用请假！）。回：周日 18:00 乌市直飞上海 22:35 到。",
              "note": "乌鲁木齐航班多、机票更便宜（往返约 ¥1,900–2,400），主刷丝绸之路+白云两座南山大场。",
              "adjust": [
                {
                  "label": "南山往返包车/专线与雪票差额",
                  "cat": "transport",
                  "amount": 120,
                  "note": "乌市去南山比阿勒泰市区去将军山略远一点。"
                }
              ]
            }
          ]
        },
        "days": [
          {
            "id": "xj-d1",
            "date": "2027-01-14",
            "city": "阿勒泰",
            "title": "周四浦东直飞雪都阿勒泰，落地半小时直冲将军山粉红夕阳与夜滑",
            "items": [
              {
                "id": "xj-d1-fly",
                "time": "10:05–16:20",
                "kind": "transport",
                "name": "上海浦东 PVG 直飞阿勒泰雪都机场 AAT",
                "address": "阿勒泰雪都机场",
                "lat": 47.7503,
                "lng": 88.0844,
                "reservation": "required",
                "reservationNote": "纸质登机牌和电子行程单千万收好！落地 5 天内凭疆外登机牌+身份证可在将军山窗口免费兑换 1 张日场雪票！",
                "bookingUrl": "https://flights.ctrip.com/",
                "cost": { "amount": 0, "note": "已计入往返机票。" },
                "note": "新疆有两小时天然时差，冬日下午四点半落地太阳还高高挂着！机场打车 15 分钟进市区酒店扔下箱子，换上雪服 10 分钟就到雪场。"
              },
              {
                "id": "xj-d1-stay",
                "time": "16:50",
                "kind": "stay",
                "name": "住阿勒泰市区克兰河畔或将军山脚下酒店（连住 3 晚）",
                "address": "阿勒泰市将军山路",
                "lat": 47.832,
                "lng": 88.142,
                "reservation": "required",
                "reservationNote": "选带地暖加湿器的四钻酒店，干湿分离晾雪服快。",
                "bookingUrl": "https://hotels.ctrip.com/hotels/list?city=2174",
                "cost": { "amount": 570, "note": "市区舒适四钻酒店每晚约 ¥360–400/间，3 晚平摊每人约 ¥570。" },
                "why": "将军山就在阿勒泰城东边上，住市区推窗见雪山，打车去雪场起步价，下山满街手抓肉。",
                "note": "第一天傍晚先别用免费日场权益（留给明天全天），直接买张百元夜场票上山看落日！"
              },
              {
                "id": "xj-d1-sunset",
                "time": "18:00–21:30",
                "kind": "sight",
                "name": "将军山山顶蓝调粉红夕阳派对 + 第一晚灯光夜滑",
                "address": "阿勒泰市将军山国际滑雪度假区",
                "lat": 47.8285,
                "lng": 88.165,
                "reservation": "none",
                "reservationNote": "冬天阿勒泰日落约在 18:45–19:15 之间，18:00 前务必坐 A 索上山顶。",
                "bookingUrl": "",
                "cost": { "amount": 130, "note": "将军山夜场票约 ¥120–150。" },
                "why": "全中国滑雪圈最浪漫的名场面：夕阳把整座阿勒泰小城与远方阿尔泰山脉染成金粉紫三色，山顶雪地蹦迪完顺着灯火滑进城市夜色。",
                "photo": photo("ski-xj-hemu"),
                "note": "早上还在上海喝咖啡，傍晚已经在北疆阿尔泰山巅蹦夕阳迪滑粉雪，直飞特种兵的爽感在这一刻封神。"
              }
            ]
          },
          {
            "id": "xj-d2",
            "date": "2027-01-15",
            "city": "阿勒泰",
            "title": "周五登机牌白嫖全天雪票：刷爆金光大道、银光大道与佛光道粉雪",
            "items": [
              {
                "id": "xj-d2-ski",
                "time": "10:00–18:30",
                "kind": "sight",
                "name": "将军山全天畅滑（金光道 · 银光道 · 佛光猫跳道 · 心流公园）",
                "address": "阿勒泰市将军山国际滑雪度假区",
                "lat": 47.8285,
                "lng": 88.165,
                "reservation": "none",
                "reservationNote": "新疆早上十点才顶门开缆车（不用像东北那样六点半爬起来受罪！），带身份证和登机牌去专门窗口领免费雪卡。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "疆外登机牌免费兑换 1 天全天雪票（仅需付押金退卡即还）！" },
                "why": "阳光充足、空气干爽无风，零下十五度体感比上海零上五度湿冷还舒服，金光大道 3 公里超宽坡面放速度爽到飞起。",
                "note": "上午热身刷银光道和南坡宽道，下午腿热了去挑战陡峭的佛光大道与天然雪蘑菇地形；防晒霜一定涂厚，北疆雪地紫外线极强！"
              },
              {
                "id": "xj-d2-food",
                "time": "19:30",
                "kind": "food",
                "name": "阿勒泰冷水狗鱼火锅或哈萨克阿魏蘑菇手抓羊肉",
                "address": "阿勒泰市团结路/解放路美食街",
                "lat": 47.845,
                "lng": 88.136,
                "reservation": "none",
                "reservationNote": "随到随吃。",
                "bookingUrl": "",
                "cost": { "amount": 115, "note": "额尔齐斯河冷水狗鱼或大盘手抓大尾羊配包尔萨克奶茶人均 ¥115。" },
                "why": "喝着阿尔泰山融雪水长大的大尾羊没有半点膻味，配一壶咸香热奶茶和酥脆包尔萨克瞬间回血。",
                "note": "饭后买杯新疆酸奶疙瘩和烤包子当明天揣兜里的雪道口粮。"
              }
            ]
          },
          {
            "id": "xj-d3",
            "date": "2027-01-16",
            "city": "阿勒泰",
            "title": "周六解锁将军山后山野雪道与地形公园（或包车探秘雾凇桦林）",
            "items": [
              {
                "id": "xj-d3-ski",
                "time": "10:00–18:30",
                "kind": "sight",
                "name": "将军山二刷深玩（后山道 · 旱雪跳台公园 · 再次追逐落日蓝调）",
                "address": "阿勒泰市将军山国际滑雪度假区",
                "lat": 47.8285,
                "lng": 88.165,
                "reservation": "none",
                "reservationNote": "买周六全天雪票。",
                "bookingUrl": "",
                "cost": { "amount": 310, "note": "旺季周末全天自带板/雪票约 ¥290–340。" },
                "why": "如果恰好赶上前一晚下雪，十点顶门进道外树林和后山粉雪区，脚下全是没过脚踝的无痕干粉。",
                "photo": photo("ski-xj-kanas"),
                "note": "将军山的太阳每天都在山谷正前方落下，哪怕连看三天夕阳也完全看不腻。"
              },
              {
                "id": "xj-d3-dinner",
                "time": "19:45",
                "kind": "food",
                "name": "新疆红柳大串烤肉 + 沙棘热饮与夺命大乌苏",
                "address": "阿勒泰市区夜市老店",
                "lat": 47.839,
                "lng": 88.139,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 95, "note": "现穿羊排肉红柳串、烤羊腰、黄面配鲜榨热沙棘汁人均 ¥95。" },
                "why": "阿勒泰盛产大果沙棘，滑完雪来一扎酸甜浓郁的热沙棘汁配肥瘦相间的红柳烤肉解腻又维C爆棚。",
                "note": "大乌苏后劲猛，明天还要早滑的话一人一瓶微醺刚刚好。"
              }
            ]
          },
          {
            "id": "xj-d4",
            "date": "2027-01-17",
            "city": "阿勒泰",
            "title": "周日十点顶门再滑 4 小时，乘顺风直飞航班 5 小时闪回上海",
            "altTitle": "人文慢逛备选：去桦林公园拍冰河雾凇 + 中国雪都人类滑雪起源博物馆",
            "items": [
              {
                "id": "xj-d4-ski",
                "time": "10:00–14:00",
                "kind": "sight",
                "name": "周日上午将军山 4 小时收官滑",
                "address": "阿勒泰市将军山国际滑雪度假区",
                "lat": 47.8285,
                "lng": 88.165,
                "reservation": "none",
                "reservationNote": "买 4 小时票，14:00 准时下山回酒店拿行李，15:15 到机场完全来得及！",
                "bookingUrl": "",
                "cost": { "amount": 220, "note": "4 小时计时雪票约 ¥210–240。" },
                "why": "得益于机场距雪场仅 20 分钟车程 + 下午五点才起飞的黄金时刻，连周日都能实打实再滑满 4 个小时！",
                "note": "算下来周四夜滑 + 周五全天 + 周六全天 + 周日半天 = 足足 3 个完整雪日！"
              },
              {
                "id": "xj-d4-park",
                "alt": true,
                "time": "10:30–13:30",
                "kind": "sight",
                "name": "阿勒泰桦林公园冬日雾凇与人类滑雪起源地博物馆",
                "address": "阿勒泰市迎宾路桦林公园",
                "lat": 47.862,
                "lng": 88.126,
                "reservation": "none",
                "reservationNote": "免费入园。",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "免费开放。" },
                "why": "克兰河不冻水汽凝结出漫天白桦雾凇，再去看看距今一万年前敦德布拉克岩画里的毛皮滑雪板真迹。",
                "note": "适合腿已经滑爽、想拍一组阿勒泰雪国文艺照片带回家的周日早晨。"
              },
              {
                "id": "xj-d4-lunch",
                "time": "14:15",
                "kind": "food",
                "name": "过油肉拌面与薄皮包子快手午餐，奔赴雪都机场",
                "address": "阿勒泰市区拌面馆",
                "lat": 47.835,
                "lng": 88.14,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 45, "note": "新疆灵魂过油肉拉条子加面免费，人均 ¥45。" },
                "why": "上车饺子下车面，离疆前一盘油亮筋道的过油肉拌面收尾最踏实。",
                "note": "15:00 打车 15 分钟直达阿勒泰雪都机场值机托运雪板。"
              },
              {
                "id": "xj-d4-back",
                "time": "17:10–22:05",
                "kind": "transport",
                "name": "阿勒泰雪都机场 AAT 顺风直飞返回上海浦东",
                "address": "阿勒泰雪都机场",
                "lat": 47.7503,
                "lng": 88.0844,
                "reservation": "none",
                "reservationNote": "",
                "bookingUrl": "",
                "cost": { "amount": 0, "note": "已含在往返机票内。" },
                "note": "冬季西风急流顺风加持，回程横跨四千公里只要 4 小时 50 分钟左右，晚上十点落地上海，完成不可思议的周末阿勒泰特种兵壮举！"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "hokkaido-2027",
    "title": "北海道",
    "start": "2027-03-05",
    "end": "2027-03-09",
    "summary": "",
    "visa": {
      "status": "required",
      "passport": "中国大陆护照",
      "type": "日本单次/多次旅游签证（个人旅游 · 上海领区）",
      "applyUrl": "https://www.shanghai.cn.emb-japan.go.jp/itpr_zh/00_000897.html",
      "guideUrl": "https://www.shanghai.cn.emb-japan.go.jp/itpr_ja/11_000001_00633.html",
      "feeNote": "单次合计约 ¥950–1,150 人民币/人（2026年7月1日起使领馆规费涨至单次 ¥715、多次 ¥1,430，另加指定旅行社代办服务费约 ¥230–400；多次签合计约 ¥1,650–1,900）",
      "timeline": "建议最晚 2027 年 1 月底前递交；春节档前后旅行社排期更紧",
      "docs": [
        {
          "id": "passport",
          "label": "护照有效期覆盖行程",
          "note": "至少 2 页空白签证页；如有旧护照需一并提交"
        },
        {
          "id": "photo",
          "label": "签证用近照（4.5×4.5cm）",
          "note": "6 个月内白底无修图清晰照"
        },
        {
          "id": "form",
          "label": "签证申请表与停留日程表",
          "note": "可用本页打印的路书作行程参考"
        },
        {
          "id": "hotel",
          "label": "酒店预订单",
          "note": "札幌 4 晚；可先订可免费取消的商务酒店，出签前勿随意退改"
        },
        {
          "id": "flight",
          "label": "往返机票行程单",
          "note": "NH972+NH69 / NH78+NH967 已订，导出电子行程单即可"
        },
        {
          "id": "funds",
          "label": "资产与在职/学生证明",
          "note": "上海领区常见税单/银行流水/存款任一 + 在职证明，按所选代办社要求准备"
        }
      ],
      "tips": [
        "中国大陆护照赴日旅游签须通过日本驻上海总领事馆指定旅行社代办（或符合条件走 JAPAN eVISA 单次电子签），使领馆不接受个人直接送签",
        "2026 年 7 月 1 日起日本自 1978 年以来首次大幅上调签证规费（单次 ¥145 → ¥715、多次 ¥285 → ¥1,430），注意甄别网上未更新的老旧低价攻略",
        "不要把护照号、签证申请号写进本页",
        "3 月初札幌市区积雪不稳定：有残雪就逛市景；想看厚雪优先定山溪，市区几乎化光则把第 2 天改成旭川一日"
      ],
      "disclaimer": "政策、费用与材料清单以日本驻上海总领事馆（2026年7月1日调价标准）及指定代办旅行社为准；本页只作出行准备清单，不构成签证代理或获批承诺。"
    },
    "budget": {
      "currency": "JPY",
      "party": "1 人独自出行",
      "basis": "当地吃住行门票约 6.2 万日元（约 ¥2,600 人民币），加上 2026 年 7 月调价后的日本单次签证（领馆规费 ¥715 + 旅行社服务费，合计约 ¥980），除已买机票外总预算约 ¥3,580。",
      "cnyRate": 0.0418,
      "rateDate": "2026-11-16",
      "extras": [
        {
          "label": "日本单次旅游签证（上海送签：领馆规费 + 旅行社代办）",
          "cat": "other",
          "cny": 980,
          "note": "2026年7月1日起领馆单次规费涨至 ¥715 人民币，加上海领区指定旅行社常规代办费（自备机酒约 ¥238–300）合计约 ¥950–1,020，按 ¥980 计；若办三年多次（规费 ¥1,430 + 代办）则约 ¥1,800+。"
        },
        {
          "label": "当地交通（机场快线 + 市内 + 小樽或旭川 JR + 定山溪巴士）",
          "cat": "transport",
          "amount": 10000,
          "note": "默认含小樽往返；若改旭川看雪，JR 往返约 ¥4,500–5,500，比小樽贵，总额按此条机动。"
        },
        {
          "label": "便利店早餐与热饮零食",
          "cat": "food",
          "amount": 3500,
          "note": "每天早上的饭团、热咖啡和温泉牛奶；正餐与下午茶均已单列在每天行程里。"
        },
        {
          "label": "已订机票（上海—羽田—新千岁开口程）",
          "cat": "flight",
          "note": "去：NH972+NH69；回：NH78+NH967。票价已付，不重复计入待花总额。"
        }
      ],
      "origins": [
        {
          "id": "shanghai",
          "label": "上海",
          "brief": "去：3月5日 NH972 浦东 08:35–羽田 12:20，转 NH69 羽田 15:00–新千岁约 16:35。回：3月9日 NH78 新千岁约 19:30–羽田 21:10，转 NH967 羽田 22:40–浦东次日 01:15。",
          "note": "机票已出，班期以机票行程单为准；羽田国内/国际航站楼换乘预留充足时间。"
        }
      ]
    },
    "days": [
      {
        "id": "hk-d1",
        "date": "2027-03-05",
        "city": "札幌",
        "title": "飞抵札幌，入住安顿与第一碗热拉面",
        "items": [
          {
            "id": "hk-d1-flight1",
            "time": "08:35–12:20",
            "kind": "transport",
            "name": "上海浦东飞东京羽田 NH972",
            "address": "Shanghai Pudong International Airport (PVG) T2",
            "lat": 31.1443,
            "lng": 121.8083,
            "reservation": "none",
            "reservationNote": "机票已出。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在往返机票里。"
            },
            "note": "提前两个半小时到浦东 T2。落地羽田 T3 后先办入境、取行李过海关，出来找全日空国内线转机柜台把行李重新托运到新千岁，再坐免费接驳巴士去 T2 候机。"
          },
          {
            "id": "hk-d1-flight2",
            "time": "15:00–16:35",
            "kind": "transport",
            "name": "东京羽田飞札幌新千岁 NH69",
            "address": "New Chitose Airport (CTS)",
            "lat": 42.7752,
            "lng": 141.6925,
            "reservation": "none",
            "reservationNote": "机票已出，出发前核对航站楼与登机口。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在往返机票里。"
            },
            "note": "落地新千岁后跟着「JR 線」指示牌下到地下车站。北海道 3 月室外依然很冷，下飞机前先把厚外套拿出来。"
          },
          {
            "id": "hk-d1-airport-train",
            "time": "17:00–17:40",
            "kind": "transport",
            "name": "JR 快速 Airport 到札幌站",
            "address": "New Chitose Airport Station",
            "lat": 42.7747,
            "lng": 141.6914,
            "reservation": "none",
            "reservationNote": "直接刷西瓜卡 / Kitaca 进站坐自由席即可。",
            "bookingUrl": "https://www.jrhokkaido.co.jp/",
            "cost": {
              "amount": 1200,
              "note": "自由席单程约 ¥1,150。"
            },
            "note": "认准「快速エアポート（Rapid Airport）」，约 37 分钟直达札幌站，班次很密不用提前买指定席。"
          },
          {
            "id": "hk-d1-hotel",
            "time": "18:00",
            "kind": "stay",
            "name": "入住札幌站—大通—薄野一带酒店（连住 4 晚）",
            "address": "Susukino, Chuo-ku, Sapporo",
            "lat": 43.0556,
            "lng": 141.3534,
            "reservation": "recommended",
            "reservationNote": "优先挑带大浴场、可免费取消的商务酒店，连住 4 晚不用搬箱子。",
            "bookingUrl": "https://www.booking.com/",
            "cost": {
              "amount": 30000,
              "note": "按每晚约 ¥7,500 日元估算，4 晚合计约 ¥30,000。"
            },
            "why": "从札幌站一直到薄野都有地下步行街连通，刮风下雪也不用拖着箱子走冰面。",
            "note": "从札幌站走地下通道（チ・カ・ホ）就能一路通到大通和薄野。3 月早晚路面容易结黑冰，路过便利店可以顺手买一副简易防滑鞋套备着。"
          },
          {
            "id": "hk-d1-ramen",
            "time": "19:00",
            "kind": "food",
            "name": "薄野元祖拉面横丁",
            "address": "Ramen Yokocho, Susukino, Sapporo",
            "lat": 43.0567,
            "lng": 141.354,
            "reservation": "none",
            "reservationNote": "不用预约，哪家队伍短进哪家。",
            "bookingUrl": "",
            "cost": {
              "amount": 1200,
              "note": "一碗味噌拉面约 ¥1,000–1,400。"
            },
            "photo": photo("hk-d1-susukino"),
            "why": "窄巷里一字排开十几家老牌拉面铺，转了一整天飞机，先喝碗滚烫的黄油玉米味噌拉面最解乏。",
            "note": "就在薄野站旁的小巷里，进店在自动售票机买食券即可。吃完早点回酒店休息，顺便看一眼明早天气预报——要是小樽雪化得差不多了，明天就改坐 JR 去旭川看厚雪。"
          }
        ]
      },
      {
        "id": "hk-d2",
        "date": "2027-03-06",
        "city": "小樽",
        "title": "小樽海边铁道、堺町通漫步与运河蓝调亮灯",
        "altTitle": "备选路线：若小樽积雪太少，改去旭川看厚雪（共 4 站）",
        "items": [
          {
            "id": "hk-d2-jr",
            "time": "09:30–10:15",
            "kind": "transport",
            "name": "JR 函馆本线 札幌 → 小樽",
            "address": "Sapporo Station",
            "lat": 43.0686,
            "lng": 141.3508,
            "reservation": "none",
            "reservationNote": "刷交通卡进站即可，不用买指定席。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "往返约 ¥1,500–1,600，已计入当地交通预算。"
            },
            "note": "坐「快速 Airport」或普通列车约 35–45 分钟就到。去程记得挑靠右边的窗户坐，过了钱函站之后列车几乎贴着海岸线跑，窗外就是大海和雪岸。"
          },
          {
            "id": "hk-d2-otaru-lunch",
            "time": "11:00–12:15",
            "kind": "food",
            "name": "三角市场现切海鲜丼",
            "address": "Otaru Sankaku Market",
            "lat": 43.1975,
            "lng": 141.0003,
            "reservation": "none",
            "reservationNote": "11 点出头到比正午少排一半队。",
            "bookingUrl": "",
            "cost": {
              "amount": 2200,
              "note": "三色海鲜丼人均约 ¥1,800–2,800。"
            },
            "why": "从小樽站出来左手边走两步就到，现切海胆、甜虾和帆立贝铺满热醋饭，赶在正午旅行团前吃最清静。",
            "note": "窄坡道两边全是海鲜档口（泷波食堂、武田鲜鱼店、味处武田都很稳），如果某家门口排长队直接换隔壁一家，品质差别不大。"
          },
          {
            "id": "hk-d2-sakaimachi",
            "time": "12:45–16:15",
            "kind": "sight",
            "name": "堺町通玻璃工坊、八音盒堂与 LeTAO 下午茶",
            "address": "Sakaimachi Hondori Street, Otaru",
            "lat": 43.1922,
            "lng": 141.0068,
            "reservation": "none",
            "reservationNote": "北一硝子三号馆煤油灯茶屋或 LeTAO 本店二楼茶座现场拿号即可。",
            "bookingUrl": "",
            "cost": {
              "amount": 950,
              "note": "一块原味双层芝士蛋糕配红茶套组约 ¥900–1,100。"
            },
            "why": "保留着百年前石造商铺的老街，一路慢慢逛玻璃器皿、蒸汽钟和木制八音盒，走累了上楼吃块现切芝士蛋糕暖身。",
            "note": "整条街平缓好走：先逛北一硝子三号馆（里面的北一大厅点着 167 盏真实煤油灯，氛围极好），一路往南走到童话十字路口的小樽八音盒堂（门口蒸汽钟每 15 分钟喷汽报时），最后在街对面的 LeTAO 总店二楼歇脚等天色变暗，还可以免费登上总店顶楼钟楼俯瞰小樽雪顶街景。"
          },
          {
            "id": "hk-d2-canal",
            "time": "16:40–17:30",
            "kind": "sight",
            "name": "小樽运河煤气灯亮灯（蓝调时刻）",
            "address": "Otaru Canal, Otaru",
            "lat": 43.1991,
            "lng": 141.0064,
            "reservation": "none",
            "reservationNote": "全天免费开放。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "photo": photo("hk-d2-otaru"),
            "why": "3 月初傍晚五点前夕天空变成深蓝色，沿岸 63 盏复古煤气灯依次亮起，倒映在雪岸与石造仓库间最出片。",
            "note": "比白天正午干看运河美太多：先在浅草桥拍经典全景，再顺着运河步道往北运河方向走一段，人少安静。海风入夜后很凉，拍完刚好走 10 分钟回小樽站坐车。"
          },
          {
            "id": "hk-d2-jr-back",
            "time": "17:45–18:25",
            "kind": "transport",
            "name": "JR 函馆本线 小樽 → 札幌",
            "address": "Otaru Station → Sapporo Station",
            "lat": 43.1977,
            "lng": 140.9937,
            "reservation": "none",
            "reservationNote": "小樽是始发站，提前 10 分钟上车基本都有座。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已计入当地交通预算。"
            },
            "note": "刷交通卡进站坐回札幌站或直接换地铁回薄野。"
          },
          {
            "id": "hk-d2-dinner",
            "time": "19:00",
            "kind": "food",
            "name": "札幌站或薄野炭火串烧居酒屋晚餐",
            "address": "Susukino / Sapporo Station",
            "lat": 43.0562,
            "lng": 141.3532,
            "reservation": "none",
            "reservationNote": "连锁串鸟（串鳥）或本地小居酒屋一个人坐吧台免预约。",
            "bookingUrl": "",
            "cost": {
              "amount": 2000,
              "note": "几串现烤鸡肉串配热汤或生啤约 ¥1,800–2,400。"
            },
            "why": "北海道本地人最常去的平价炭火烧鸟店（如「串鸟」），吧台对独行客非常友好，还送免费萝卜泥和热鸡汤。",
            "note": "札幌站南口、大通和薄野每隔两个路口就有一家「串鳥（Kushidori）」，有平板带图点单，不会日语也毫无压力。"
          },
          {
            "id": "hk-d2-asahikawa-jr",
            "alt": true,
            "time": "08:30–10:00",
            "kind": "transport",
            "name": "JR 特急 札幌 → 旭川",
            "address": "Sapporo Station → Asahikawa Station",
            "lat": 43.7634,
            "lng": 142.3602,
            "reservation": "recommended",
            "reservationNote": "特急 Lilac / Kamui 号，车站售票机现买自由席或指定席都很方便。",
            "bookingUrl": "https://www.jrhokkaido.co.jp/",
            "cost": {
              "amount": 0,
              "note": "往返套票（S 切符等）约 ¥5,500，从交通机动预算里出。"
            },
            "note": "如果 3 月初札幌和小樽刚好回暖化雪，当天一早改坐特急往内陆走，1 小时 25 分钟直达旭川，那边气温更低、雪量通常厚得多。"
          },
          {
            "id": "hk-d2-asahiyama",
            "alt": true,
            "time": "10:40–14:30",
            "kind": "sight",
            "name": "旭山动物园（企鹅雪地散步）",
            "address": "Asahiyama Zoo, Asahikawa",
            "lat": 43.7682,
            "lng": 142.4786,
            "reservation": "none",
            "reservationNote": "冬季闭园早（常为 15:30），进园先看当天企鹅散步时间牌。",
            "bookingUrl": "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/",
            "cost": {
              "amount": 1000,
              "note": "门票 ¥1,000；旭川站往返巴士另约 ¥1,000。"
            },
            "photo": photo("hk-d2-asahiyama"),
            "why": "帝企鹅排着队从厚雪道上摇摇摆摆走过眼前，还有北极熊和圆柱玻璃水柱里的海豹。",
            "note": "从旭川站北口 6 号站台坐 41 或 47 路巴士约 40 分钟直达正门。园区在山坡上，雪道很滑，一定穿防滑保暖靴。"
          },
          {
            "id": "hk-d2-asahikawa-town",
            "alt": true,
            "time": "15:30–17:15",
            "kind": "food",
            "name": "平和通买物公园散步与旭川酱油拉面晚餐",
            "address": "Asahikawa Station area",
            "lat": 43.7634,
            "lng": 142.3602,
            "reservation": "none",
            "reservationNote": "",
            "bookingUrl": "",
            "cost": {
              "amount": 1200,
              "note": "一碗老字号酱油拉面约 ¥1,000–1,300。"
            },
            "photo": photo("hk-d2-asahikawa"),
            "why": "沿着车站正对面的积雪步行街慢逛，吃碗滚烫的猪骨鱼介双汤底旭川酱油拉面暖透全身。",
            "note": "梅光轩本店、青叶或山头火总店都在旭川站步行几分钟范围内，表层浮着热猪油锁温，冬天吃特别过瘾。"
          },
          {
            "id": "hk-d2-asahikawa-back",
            "alt": true,
            "time": "17:30–18:55",
            "kind": "transport",
            "name": "JR 特急 旭川 → 札幌",
            "address": "Asahikawa Station → Sapporo Station",
            "lat": 43.7634,
            "lng": 142.3602,
            "reservation": "none",
            "reservationNote": "半小时至一小时一班特急，回到札幌刚好回酒店休息。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在往返套票里。"
            },
            "note": "上车前可以在旭川站永旺超市买瓶北海道限定饮品路上喝。"
          }
        ]
      },
      {
        "id": "hk-d3",
        "date": "2027-03-07",
        "city": "定山溪",
        "title": "定山溪雪谷吊桥、日归温泉与成吉思汗烤肉",
        "items": [
          {
            "id": "hk-d3-bus",
            "time": "09:30–10:50",
            "kind": "transport",
            "name": "河童号或定铁巴士前往定山溪",
            "address": "Sapporo Station / Odori / Susukino Bus Stop",
            "lat": 43.0687,
            "lng": 141.3494,
            "reservation": "recommended",
            "reservationNote": "直达「河童 Liner 号」需提前在官网预约；普通「快速 7 / 8 号」巴士免预约直接刷卡上车。",
            "bookingUrl": "https://jotetsu-reservation.com/",
            "cost": {
              "amount": 0,
              "note": "往返巴士或日归套票已计入当地交通预算。"
            },
            "note": "从札幌站、大通或薄野都能上车，一路进山约 60–75 分钟。买「温泉日归套票（含往返车票 + 入浴券）」通常比单买更划算。"
          },
          {
            "id": "hk-d3-bridge",
            "time": "11:00–12:00",
            "kind": "sight",
            "name": "二见公园与二见吊桥雪溪散步",
            "address": "Futami Tsuribashi Suspension Bridge, Jozankei",
            "lat": 42.9639,
            "lng": 141.1597,
            "reservation": "none",
            "reservationNote": "免费开放；若积雪太深只走到桥头观景即可。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "鲜红色的二见吊桥横跨在白雪覆盖的丰平川峡谷上，溪水冒着淡淡温泉热气，是定山溪最经典的雪景机位。",
            "note": "下巴士走几分钟就到，趁中午泡汤前光线最好先去拍照散步，顺路还能在街角的免费源泉足汤暖暖脚。"
          },
          {
            "id": "hk-d3-lunch",
            "time": "12:15",
            "kind": "food",
            "name": "温泉街荞麦面午餐与「雨之日与雪之日」义式冰淇淋",
            "address": "Jozankei Onsen town",
            "lat": 42.9645,
            "lng": 141.1645,
            "reservation": "none",
            "reservationNote": "",
            "bookingUrl": "",
            "cost": {
              "amount": 1500,
              "note": "热汤荞麦面或披萨简餐 + 甜点约 ¥1,300–1,800。"
            },
            "why": "吃完热腾腾的手打荞麦面，再去高人气小店「雨ノ日と雪ノ日」吃球北海道牛乳冰淇淋看窗外雪景。",
            "note": "温泉街不大，几家质感很好的烘焙坊、最中饼甜点铺（坂ノ上の最中）和食堂都在步行 10 分钟圈内。"
          },
          {
            "id": "hk-d3-onsen",
            "time": "13:30–16:00",
            "kind": "sight",
            "name": "定山溪雪见露天温泉（日归入浴）",
            "address": "Jozankei Onsen, Minami-ku, Sapporo",
            "lat": 42.965,
            "lng": 141.1636,
            "reservation": "recommended",
            "reservationNote": "日归开放时间多在 11:00–15:00 入场截止（如汤元小金汤、鹿之汤、丰平峡温泉等），出发前确认选定旅馆的最晚入场点。",
            "bookingUrl": "https://jozankei.jp/",
            "cost": {
              "amount": 2000,
              "note": "日归入浴费约 ¥1,200–2,500（租浴巾另加 ¥200–300）。"
            },
            "photo": photo("hk-d3-jozankei"),
            "why": "峡谷海拔比市区高，3 月初溪谷两岸常挂满白雪，整个下午泡在热汤里看对岸雪林发呆。",
            "note": "自带一条小毛巾更方便；如果有文身记得提前确认馆方是否允许或能否贴遮盖贴。泡完在榻榻米休息室喝瓶冰牛奶、躺一会儿等身体缓过来再去车站。"
          },
          {
            "id": "hk-d3-return",
            "time": "16:30–17:45",
            "kind": "transport",
            "name": "巴士返回札幌薄野",
            "address": "Jozankei Jinja-mae Bus Stop",
            "lat": 42.9658,
            "lng": 141.1628,
            "reservation": "none",
            "reservationNote": "提前 10 分钟到站台候车。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在交通预算里。"
            },
            "note": "一路坐回薄野站下车，先把毛巾杂物放回酒店，轻装出门吃烤羊肉。"
          },
          {
            "id": "hk-d3-dinner",
            "time": "18:30",
            "kind": "food",
            "name": "薄野成吉思汗炭火烤羊肉（达摩或士别）",
            "address": "Susukino, Chuo-ku, Sapporo",
            "lat": 43.0548,
            "lng": 141.3536,
            "reservation": "none",
            "reservationNote": "达摩（だるま）分店多，挑 5.5 店或 4.4 二阶亭比总店少排队。",
            "bookingUrl": "",
            "cost": {
              "amount": 2600,
              "note": "一份鲜切羔羊肉配洋葱烤盘加米饭/生啤约 ¥2,300–3,000。"
            },
            "why": "泡完雪谷温泉回城，围着铸铁头盔锅现烤滋滋作响的北海道小羔羊肉，完全不膻。",
            "note": "店里都有免费衣柜或防味袋把羽绒服锁进去免得沾油烟。吃完可以在薄野霓虹街散步消食再回酒店。"
          }
        ]
      },
      {
        "id": "hk-d4",
        "date": "2027-03-08",
        "city": "札幌",
        "title": "大通公园、汤咖喱与藻岩山夜景",
        "items": [
          {
            "id": "hk-d4-odori",
            "time": "10:30–12:15",
            "kind": "sight",
            "name": "大通公园、时计台与北海道厅红砖厅舍",
            "address": "Odori Park, Sapporo",
            "lat": 43.0604,
            "lng": 141.3545,
            "reservation": "none",
            "reservationNote": "户外街区全部免费；电视塔展望台想上去现场买票即可。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "街区免费（上电视塔展望台另约 ¥1,000）。"
            },
            "photo": photo("hk-d4-odori"),
            "why": "睡到自然醒在市中心散步，一眼收进札幌电视塔和百年红砖老建筑。",
            "note": "这几处地标彼此隔着两三个街区，平地慢走 20 多分钟就能串起来，路上随时可以钻进森彦咖啡（MORIHICO）喝杯手冲。"
          },
          {
            "id": "hk-d4-lunch",
            "time": "12:30",
            "kind": "food",
            "name": "札幌香料汤咖喱午餐（GARAKU 或 Suage+）",
            "address": "Near Odori / Susukino, Sapporo",
            "lat": 43.0578,
            "lng": 141.3538,
            "reservation": "none",
            "reservationNote": "名店饭点常排队，12 点前到或拿电子号在附近逛着等最快。",
            "bookingUrl": "",
            "cost": {
              "amount": 1800,
              "note": "一份脆皮鸡腿汤咖喱约 ¥1,500–2,000。"
            },
            "why": "札幌最具代表性的辛香浓汤，焦香大鸡腿配北海道甜南瓜、舞茸和西兰花，淋上柠檬汁配黄姜饭一绝。",
            "note": "大通到狸小路一带好店非常集中（Suage+、GARAKU、Treasure 等），一个人坐吧台位通常翻台很快。"
          },
          {
            "id": "hk-d4-free",
            "time": "14:00–16:30",
            "kind": "sight",
            "name": "狸小路商店街闲逛与咖啡歇脚",
            "address": "Tanukikoji Shopping Arcade, Sapporo",
            "lat": 43.0572,
            "lng": 141.353,
            "reservation": "none",
            "reservationNote": "",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "按需消费。"
            },
            "why": "头顶有透明长拱廊遮风挡雪，药妆、古着小店和老牌吃茶店都在这一条街上。",
            "note": "从 1 丁目到 7 丁目全长近一公里，逛累了可以回酒店小睡一会儿，养足精神傍晚上山看夜景。"
          },
          {
            "id": "hk-d4-moiwa",
            "time": "17:15–19:30",
            "kind": "sight",
            "name": "藻岩山缆车看札幌夜景",
            "address": "Mt. Moiwa Ropeway, Sapporo",
            "lat": 43.0364,
            "lng": 141.3211,
            "reservation": "none",
            "reservationNote": "遇大风雪可能临时停运，出门前看一眼官网顶部的运行状态提示。",
            "bookingUrl": "https://mt-moiwa.jp/",
            "cost": {
              "amount": 2300,
              "note": "两段缆车往返套票 ¥2,100。"
            },
            "photo": photo("hk-d4-moiwa"),
            "why": "日本新三大夜景之一，整座札幌棋盘状的万家灯火铺在雪原上，视野极开阔。",
            "note": "在薄野十字路口坐复古市电（有轨电车）约 20 分钟到「ロープウェイ入口」站，下车走两步就有免费接驳巴士送到山麓缆车站。3 月日落在 17:30 左右，提前半小时上山能一次看全蓝调时刻和夜景。山顶风非常硬，帽子手套围巾全副武装；万一当天缆车停开，就改去札幌站楼上的 JR 塔 T38 室内展望室看夜景。"
          }
        ]
      },
      {
        "id": "hk-d5",
        "date": "2027-03-09",
        "city": "札幌",
        "title": "北海道大学散步、买伴手礼，傍晚返程",
        "items": [
          {
            "id": "hk-d5-morning",
            "time": "09:30–12:00",
            "kind": "sight",
            "name": "北海道大学银杏白杨道与札幌站百货",
            "address": "Sapporo Station / Hokkaido University",
            "lat": 43.0686,
            "lng": 141.3508,
            "reservation": "none",
            "reservationNote": "",
            "bookingUrl": "",
            "cost": {
              "amount": 1500,
              "note": "预留伴手礼预算约 ¥1,500。"
            },
            "why": "离札幌站北口仅几步路的宁静雪地校园，逛完顺路在大丸百货把六花亭、北菓楼一次买齐。",
            "note": "退房后先把行李寄存在酒店前台或札幌站储物柜，轻装去北大校园走一圈（注意安静，不进教学楼）。买点心在札幌站大丸百货 B1 或下午到新千岁机场国内航站楼 2 楼买都很全。"
          },
          {
            "id": "hk-d5-lunch",
            "time": "12:15",
            "kind": "food",
            "name": "札幌站根室花丸回转寿司或十胜豚丼",
            "address": "JR Tower Stellar Place 6F, Sapporo Station",
            "lat": 43.0683,
            "lng": 141.3505,
            "reservation": "none",
            "reservationNote": "Stellar Place 6 楼两家名店都支持机器取号，拿完号可以在商场里边逛边等。",
            "bookingUrl": "",
            "cost": {
              "amount": 1500,
              "note": "人均约 ¥1,300–2,200。"
            },
            "why": "离开札幌前吃顿现握北海道海鲜寿司，或炭火焦香的十胜烤猪肉饭收尾。",
            "note": "都在札幌站楼上的 Stellar Place 6 楼（根室花丸寿司、十胜豚丼 いっぴん）。如果不想等位，新千岁机场国内航站楼 3 楼的「北海道拉面道场」和海鲜餐厅也非常好逛好吃。"
          },
          {
            "id": "hk-d5-to-airport",
            "time": "15:00–15:40",
            "kind": "transport",
            "name": "JR 快速 Airport 前往新千岁机场",
            "address": "Sapporo Station → New Chitose Airport",
            "lat": 43.0686,
            "lng": 141.3508,
            "reservation": "none",
            "reservationNote": "19:30 起飞，16:00 左右到机场还能从容逛吃新千岁国内楼。",
            "bookingUrl": "",
            "cost": {
              "amount": 1200,
              "note": "单程约 ¥1,150。"
            },
            "note": "冬季偶尔遇到风雪减速，比平时多留半小时余量更踏实。新千岁国内航站楼被称作最好逛的机场，吃个 Kinotoya 牛奶冰淇淋再去值机。"
          },
          {
            "id": "hk-d5-flight1",
            "time": "19:30–21:10",
            "kind": "transport",
            "name": "札幌新千岁飞东京羽田 NH78",
            "address": "New Chitose Airport (CTS)",
            "lat": 42.7752,
            "lng": 141.6925,
            "reservation": "none",
            "reservationNote": "机票已出；新千岁柜台确认行李能否直挂上海浦东。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在往返机票里。"
            },
            "note": "在全日空柜台办手续时让地勤把两段登机牌打出来，确认行李直挂。落地羽田后跟着「国際線乗継」指示走转机通道。"
          },
          {
            "id": "hk-d5-flight2",
            "time": "22:40–01:15+1",
            "kind": "transport",
            "name": "东京羽田飞上海浦东 NH967",
            "address": "Tokyo Haneda (HND) → Shanghai Pudong (PVG)",
            "lat": 35.5494,
            "lng": 139.7798,
            "reservation": "none",
            "reservationNote": "次日凌晨 01:15 落地浦东。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在往返机票里。"
            },
            "note": "落地浦东已是凌晨一点多，地铁已停运，提前约好接机或出到达层去出租车/网约车上客点。"
          }
        ]
      }
    ]
  },
  {
    "id": "australia-2027",
    "title": "澳洲",
    "start": "2027-04-29",
    "end": "2027-05-05",
    "summary": "",
    "visa": {
      "status": "required",
      "passport": "中国大陆护照",
      "type": "Visitor visa (subclass 600) · Tourist stream",
      "applyUrl": "https://online.immi.gov.au/lusc/login",
      "guideUrl": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600",
      "feeNote": "约 A$250/人（以官网实时费用为准）",
      "timeline": "建议出发前 6–8 周递交；旺季更早",
      "docs": [
        {
          "id": "passport",
          "label": "护照有效期覆盖行程",
          "note": "建议剩余有效期 6 个月以上"
        },
        {
          "id": "photo",
          "label": "签证用近照"
        },
        {
          "id": "itinerary",
          "label": "行程与酒店预订单",
          "note": "可用本页「打印 / 导出 PDF 路书」"
        },
        {
          "id": "funds",
          "label": "资金证明",
          "note": "近几个月银行流水等"
        },
        {
          "id": "employment",
          "label": "在职或学生证明"
        }
      ],
      "tips": [
        "填表信息与护照、材料保持一致",
        "不要把护照号、签证申请号写进本页或云端共享"
      ],
      "disclaimer": "政策、费用与审理时间以移民局官网为准；本页只作出行准备清单，不构成签证代理或获批承诺。"
    },
    "budget": {
      "currency": "AUD",
      "party": "两人同住一间",
      "basis": "每人，两人同住一间。价格是 2026年10月查的，机票和酒店按淡季中间价估。",
      "cnyRate": 4.68,
      "rateDate": "2026-10-08",
      "extras": [
        {
          "label": "澳洲旅游签证（600 类）",
          "cat": "other",
          "amount": 250,
          "note": "中国护照在国外递交，2026年7月起每人 A$250。"
        },
        {
          "label": "其余三餐和咖啡",
          "cat": "food",
          "amount": 455,
          "note": "上面没单列的早饭和午饭，每天大约 A$65，7 天。"
        },
        {
          "label": "手机流量卡",
          "cat": "other",
          "amount": 30,
          "note": "落地在机场或超市买预付卡。"
        }
      ],
      "origins": [
        {
          "id": "beijing",
          "label": "北京",
          "cny": 7000,
          "brief": "去：4月28日深夜到首都机场，29日 01:40 国航 CA173 直飞悉尼，14:50 到。回：5月5日 19:40 国航 CA166 墨尔本直飞北京首都，6日 05:45 到。",
          "note": "经济舱含税开口程，估 ¥6,000–8,000，按 ¥7,000 算。CA173 按 2026 年班期是周二、四、六、日，4月29日周四有班。想上午就到悉尼，可以 28日先飞上海转 20:20 的东航 MU561，29日 09:00 到。5月5日上午逛植物园，下午三点前回酒店拿行李，四点前上 SkyBus。",
          "adjust": []
        },
        {
          "id": "shanghai",
          "label": "上海",
          "cny": 6000,
          "brief": "去：4月28日（周三）18:25 吉祥 HO1669 浦东直飞悉尼，29日 06:15 左右到。回：5月5日（周三）08:00 吉祥 HO1656 墨尔本直飞浦东，16:20 到，票买到温州，在浦东下飞机不坐后段。",
          "note": "经济舱含税，估 ¥5,000–7,000，按 ¥6,000 算，出票后改成实际价格。时间按 2026 年冬季班期，2027 年出了再核对。回程甩尾要注意：只带手提行李，托运的箱子会直挂到温州；回程必须是这张票的最后一段，不坐的只能是浦东到温州那段；吉祥条款不允许不按顺序乘坐，可能被要求补差价，会员里程别累积到这张票。HO1656 早上 8 点飞，5月5日凌晨 4:30 前就要上 SkyBus。",
          "adjust": []
        }
      ]
    },
    "days": [
      {
        "id": "au-d1",
        "date": "2027-04-29",
        "city": "悉尼",
        "title": "落地悉尼，海港渡轮与歌剧院日落",
        "items": [
          {
            "id": "au-d1-opal",
            "time": "落地后",
            "kind": "transport",
            "name": "机场火车 T8 直达环形码头",
            "address": "Sydney Airport International Station",
            "lat": -33.9344,
            "lng": 151.1652,
            "reservation": "none",
            "reservationNote": "不用提前买票，直接刷 Visa / Mastercard 信用卡或 Opal 卡进站。",
            "bookingUrl": "",
            "cost": {
              "amount": 22.94,
              "note": "含机场站通行费 A$18.61 + 进城车资，合计约 A$22.94。"
            },
            "note": "国际航站楼和国内航站楼各有一个火车站。跟着 Train 指示牌下楼坐 T8 进城方向，在 Circular Quay（环形码头）下车即可。如果行李多或飞太累，也可以直接打车进城，车程约 30–40 分钟。"
          },
          {
            "id": "au-d1-stay",
            "time": "入住",
            "kind": "stay",
            "name": "住环形码头或岩石区（连住 2 晚）",
            "address": "Circular Quay, Sydney",
            "lat": -33.8612,
            "lng": 151.2108,
            "reservation": "required",
            "reservationNote": "海港边位置好的酒店抢手，建议提前连订两晚；上午落地可先把行李寄存在前台。",
            "bookingUrl": "https://www.booking.com/searchresults.html?ss=Circular+Quay%2C+Sydney&checkin=2027-04-29&checkout=2027-05-01",
            "cost": {
              "amount": 330,
              "note": "四星酒店每晚约 A$300–350/间，两晚双人平摊每人约 A$330。"
            },
            "why": "下楼就能走到歌剧院、岩石区和渡轮码头，前两天坐船出门最省力。",
            "note": "今明两天去沃森斯湾和曼利海滩都在环形码头上船，住这一片不用反复换乘。"
          },
          {
            "id": "au-d1-watsons",
            "time": "早到再去",
            "kind": "sight",
            "name": "渡轮去沃森斯湾与 The Gap 海崖",
            "address": "Gap Park, Watsons Bay",
            "lat": -33.8452,
            "lng": 151.287,
            "reservation": "none",
            "reservationNote": "渡轮直接刷卡上船，海崖公园免费。",
            "bookingUrl": "",
            "cost": {
              "amount": 14.7,
              "note": "往返渡轮单程各 A$7.35。"
            },
            "why": "内港一侧是安静小渔村，翻过草坡就是太平洋巨浪拍岸的断崖，来回坐船很轻松。",
            "photo": photo("au-d2-gap"),
            "note": "如果搭早班机上午就到悉尼，放好行李去环形码头 2 号码头坐 F9 渡轮（约 25 分钟）。下船穿过草坪走上 Gap Park 看外海悬崖，往返步行只要 20 分钟；若下午才落地悉尼，就跳过这站直接去歌剧院散步。"
          },
          {
            "id": "au-d1-opera",
            "time": "傍晚",
            "kind": "sight",
            "name": "悉尼歌剧院与麦考利夫人石椅散步",
            "address": "Bennelong Point, Sydney NSW",
            "lat": -33.8568,
            "lng": 151.2153,
            "reservation": "none",
            "reservationNote": "户外海滨步道全天免费。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "顺着海港栈道慢走到白帆脚下，再进皇家植物园拍歌剧院与海港大桥同框日落。",
            "photo": photo("au-d1-opera"),
            "note": "从环形码头沿海边散步过去只要几分钟。看完美丽的贝壳屋顶，如果体力还行，继续往东穿过皇家植物园走 20 分钟到 Mrs Macquarie's Chair，傍晚光线最出片。"
          },
          {
            "id": "au-d1-tour",
            "time": "想进去再订",
            "kind": "sight",
            "name": "悉尼歌剧院中文/英文入内导览",
            "address": "Sydney Opera House Welcome Centre",
            "lat": -33.8568,
            "lng": 151.2153,
            "reservation": "recommended",
            "reservationNote": "官网提前买比现场便宜 A$5；每场限约 35 人，迟到超 5 分钟无法入场。",
            "bookingUrl": "https://www.sydneyoperahouse.com/tours/sydney-opera-house-tour",
            "cost": {
              "amount": 52,
              "note": "官网提前订每人约 A$52。"
            },
            "why": "由讲解员带着走进风帆内部看木质音乐厅结构，团小安静。",
            "photo": photo("au-d1-tour"),
            "note": "想看内部建筑再订即可，选傍晚前最后一场，提前 15 分钟到下层 Welcome Centre 集合。"
          },
          {
            "id": "au-d1-bar",
            "time": "晚饭",
            "kind": "food",
            "name": "Opera Bar 海景晚餐",
            "address": "Lower Concourse, Sydney Opera House",
            "lat": -33.8583,
            "lng": 151.2142,
            "reservation": "none",
            "reservationNote": "现场找位置入座，不接受预订。",
            "bookingUrl": "",
            "cost": {
              "amount": 60,
              "note": "一份主菜配一杯酒水人均约 A$50–70。"
            },
            "why": "就在歌剧院正下方的露天水岸餐吧，正对海港大桥夜景。",
            "note": "日落前后靠水边的桌子最抢手，逛完歌剧院直接下楼坐下吃顿简餐喝一杯，吃完溜达回酒店早点睡。"
          }
        ]
      },
      {
        "id": "au-d3",
        "date": "2027-04-30",
        "city": "悉尼",
        "title": "渡轮去曼利海滩，徒步北角悬崖",
        "items": [
          {
            "id": "au-d3-ferry",
            "time": "10:00",
            "kind": "transport",
            "name": "F1 渡轮前往曼利码头",
            "address": "Circular Quay Wharf 3",
            "lat": -33.8612,
            "lng": 151.2108,
            "reservation": "none",
            "reservationNote": "直接刷信用卡或 Opal 卡进闸。",
            "bookingUrl": "",
            "cost": {
              "amount": 9.65,
              "note": "周五全天公共交通封顶 A$9.65，往返渡轮与公交都含在内。"
            },
            "note": "在环形码头 3 号码头坐 F1 Manly，航程约 30 分钟。挑上层甲板外侧坐，一路驶过歌剧院和海港大桥，海风大记得带件外套。"
          },
          {
            "id": "au-d3-manly",
            "time": "10:40",
            "kind": "sight",
            "name": "曼利海滩与 Shelly Beach 海滨步道",
            "address": "Shelly Beach, Manly",
            "lat": -33.8003,
            "lng": 151.2975,
            "reservation": "none",
            "reservationNote": "免费开放。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "穿过冲浪海滩顺着礁石海边栈道往南走一公里，就是风平浪静的朝北小海湾。",
            "photo": photo("au-d3-manly"),
            "note": "下船穿过 The Corso 步行街时先买好三明治和饮用水带上（后面北角山上没有商店和餐厅），走到主海滩右转沿着海边步道慢走到 Shelly Beach。"
          },
          {
            "id": "au-d3-northhead",
            "time": "11:30",
            "kind": "sight",
            "name": "北角 Fairfax 悬崖观景台",
            "address": "Fairfax Lookout, North Head Scenic Drive, Manly",
            "lat": -33.8167,
            "lng": 151.2963,
            "reservation": "none",
            "reservationNote": "国家公园免费进入。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "站在高耸海岬上回望整座悉尼港入口与城市天际线，5 月初还常能遇到迁徙的鲸鱼。",
            "photo": photo("au-d3-northhead"),
            "note": "从 Shelly Beach 停车场后方的林间步道爬升约 80 米上山，跟着路牌走到 Fairfax Lookout 环形栈道，刚好在悬崖边野餐吃午饭。"
          },
          {
            "id": "au-d3-bus",
            "time": "14:30",
            "kind": "transport",
            "name": "161 路公交回曼利码头",
            "address": "North Fort, North Head Scenic Drive",
            "lat": -33.8133,
            "lng": 151.2925,
            "reservation": "none",
            "reservationNote": "上车刷卡。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在周五封顶车资里。"
            },
            "note": "在 North Fort 停车场坐 161 路下山回码头（约半小时一班）；如果不想等车，顺步道一路下坡走回去也只要 3 公里。"
          },
          {
            "id": "au-d3-back",
            "time": "15:30",
            "kind": "transport",
            "name": "渡轮返回环形码头",
            "address": "Manly Wharf",
            "lat": -33.8001,
            "lng": 151.284,
            "reservation": "none",
            "reservationNote": "",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在当天封顶里。"
            },
            "note": "坐 F1 渡轮迎着夕阳光线回环形码头，下船往西走两步就是岩石区。"
          },
          {
            "id": "au-d3-rocks",
            "time": "16:45–19:30",
            "kind": "food",
            "name": "岩石区（The Rocks）石板老街漫步与海港晚餐",
            "address": "The Rocks, Sydney NSW",
            "lat": -33.8599,
            "lng": 151.209,
            "reservation": "none",
            "reservationNote": "历史老酒馆与露天餐座随到随坐。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "餐费已计入每日三餐预算。"
            },
            "why": "海港大桥正下方的百年砂岩老街区，傍晚逛手工小店，再找家百年酒馆露台吃牛排或炸鱼薯条。",
            "note": "从环形码头西侧步行 5 分钟即达。The Glenmore 顶层露台正好平视歌剧院夜景，吃完慢慢走回酒店收拾行李，准备明早飞圣灵群岛。"
          }
        ]
      },
      {
        "id": "au-d4",
        "date": "2027-05-01",
        "city": "圣灵群岛",
        "title": "飞抵艾尔利海滩，泻湖看海",
        "items": [
          {
            "id": "au-d4-flight",
            "time": "早上",
            "kind": "transport",
            "name": "悉尼直飞普罗瑟派恩（PPP）",
            "address": "Whitsunday Coast Airport PPP",
            "lat": -20.495,
            "lng": 148.552,
            "reservation": "required",
            "reservationNote": "正逢昆士兰劳动节长周末首日，早点锁中午前后落地的直飞航班。",
            "bookingUrl": "https://www.google.com/travel/flights?hl=zh-CN&q=One%20way%20flights%20from%20Sydney%20to%20Proserpine%20on%20May%201%202027",
            "cost": {
              "amount": 260,
              "note": "捷星直飞含一件托运行李约 A$220–290。"
            },
            "note": "白天堂沙滩的一日游快艇大多从艾尔利海滩发船，所以飞大陆侧的 PPP（Whitsunday Coast）机场最顺，航程约 2.5 小时。"
          },
          {
            "id": "au-d4-shuttle",
            "time": "落地后",
            "kind": "transport",
            "name": "机场接驳巴士前往艾尔利海滩",
            "address": "Airlie Beach",
            "lat": -20.2676,
            "lng": 148.7166,
            "reservation": "recommended",
            "reservationNote": "巴士按航班时间发车，提前在网上订好座位最稳。",
            "bookingUrl": "https://www.whitsundaytransit.com.au/",
            "cost": {
              "amount": 22,
              "note": "单程约 A$22。"
            },
            "note": "上车报酒店名字即可直接送到门口，车程约 35–40 分钟。"
          },
          {
            "id": "au-d4-stay",
            "time": "入住",
            "kind": "stay",
            "name": "住艾尔利海滩主街或 Coral Sea 码头旁（连住 2 晚）",
            "address": "Airlie Beach QLD",
            "lat": -20.2682,
            "lng": 148.7172,
            "reservation": "required",
            "reservationNote": "昆士兰劳动节小长假期间海边房源紧俏，尽早预订。",
            "bookingUrl": "https://www.booking.com/searchresults.html?ss=Airlie+Beach&checkin=2027-05-01&checkout=2027-05-03",
            "cost": {
              "amount": 280,
              "note": "每晚约 A$250–300/间，两晚双人平摊每人约 A$280。"
            },
            "why": "出门就是海滨主街和游艇码头，第二天一早溜达着就能去登船出海。",
            "note": "认准 Airlie Beach 镇中心或 Coral Sea Marina 周边，千万别订到内陆的 Proserpine 镇上。"
          },
          {
            "id": "au-d4-lagoon",
            "time": "下午",
            "kind": "sight",
            "name": "艾尔利海滨泻湖泳池（Airlie Beach Lagoon）",
            "address": "Airlie Beach Lagoon",
            "lat": -20.2692,
            "lng": 148.7188,
            "reservation": "none",
            "reservationNote": "免费公共设施。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "紧贴珊瑚海的露天无边泻湖，不用穿防刺服就能安全泡水晒太阳。",
            "photo": photo("au-d4-lagoon"),
            "note": "5 月初外海仍有水母需穿防刺服，在镇中心的泻湖泳池可以直接下水游泳，旁边草坪躺着看海非常惬意。"
          }
        ]
      },
      {
        "id": "au-d5",
        "date": "2027-05-02",
        "city": "圣灵群岛",
        "title": "出海：白天堂沙滩与希尔湾观景台",
        "altTitle": "备选船型：怕快艇颠簸可改订 Lady Enid 复古木帆船",
        "items": [
          {
            "id": "au-d5-raft",
            "time": "08:45–15:30",
            "kind": "sight",
            "name": "Ocean Rafting 快艇一日游（Northern Exposure 线）",
            "address": "Coral Sea Marina, Airlie Beach",
            "lat": -20.267,
            "lng": 148.7135,
            "reservation": "required",
            "reservationNote": "整趟行程最抢手的一项，务必提前锁 Northern Exposure 线（只订半日游去不了希尔湾观景台）。",
            "bookingUrl": "https://www.oceanrafting.com.au/",
            "cost": {
              "amount": 249,
              "note": "成人 A$249，含自助简餐、浮潜装备、防刺服和镇上接送。"
            },
            "why": "半敞篷快艇船小速度快，能赶在大批游船抵达前先登上观景台和白沙滩。",
            "note": "认准 Coral Sea Marina 北码头集合（别跑去另一头的 Port of Airlie），提前 30 分钟签到。带好泳衣、浴巾、防晒霜和一双好走的凉鞋，容易晕船的话开船前半小时先吃晕船药。"
          },
          {
            "id": "au-d5-enid",
            "alt": true,
            "time": "08:00–17:30",
            "kind": "sight",
            "name": "Lady Enid 复古木帆船一日游",
            "address": "Coral Sea Marina, Airlie Beach",
            "lat": -20.2682,
            "lng": 148.7172,
            "reservation": "recommended",
            "reservationNote": "与上面的快艇二选一即可；仅接待 18 岁以上成人，限载 24 人。",
            "bookingUrl": "https://www.australiancruisegroup.com.au/whitsundays/whitehaven-beach-cruises/10hr-lady-enid-whitehaven-beach-sail-snorkel-cruise",
            "cost": {
              "amount": 295,
              "note": "每人 A$295（含早午茶点与浮潜，比快艇贵 A$46）。"
            },
            "why": "1962 年的经典木帆船，航行平稳安静，同样包含希尔湾观景台和白天堂沙滩。",
            "note": "全程约 9.5 小时，适合不想坐高速快艇颠簸、想在甲板上慢慢吹海风看海的节奏。"
          },
          {
            "id": "au-d5-hill",
            "time": "上午",
            "kind": "sight",
            "name": "希尔湾观景台（Hill Inlet Lookout）",
            "address": "Hill Inlet Lookout, Whitsunday Island",
            "lat": -20.2597,
            "lng": 149.0378,
            "reservation": "none",
            "reservationNote": "已含在出海行程内。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "含在船票里。"
            },
            "why": "纯白沙洲与蒂芙尼蓝海水随潮汐交织成流沙漩涡，圣灵群岛最震撼的俯瞰机位。",
            "photo": photo("au-d5-hill"),
            "note": "快艇停靠 Tongue Bay 后，跟着向导走 15 分钟林间木栈道登上观景台。"
          },
          {
            "id": "au-d5-sand",
            "time": "中午",
            "kind": "sight",
            "name": "白天堂沙滩（Whitehaven Beach）",
            "address": "Whitehaven Beach, Whitsunday Island",
            "lat": -20.282,
            "lng": 149.0375,
            "reservation": "none",
            "reservationNote": "已含在出海行程内。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "含在船票里。"
            },
            "why": "绵延 7 公里的 98% 纯白硅砂海滩，赤脚踩上去细腻不烫脚。",
            "photo": photo("au-d5-sand"),
            "note": "岛上属于国家公园保护区，没有任何商店，也不能带走沙子。下午回港后在艾尔利主街吃海鲜，早点把箱子收好准备明早飞墨尔本。"
          }
        ]
      },
      {
        "id": "au-d7",
        "date": "2027-05-03",
        "city": "墨尔本",
        "title": "飞抵墨尔本，穿梭涂鸦咖啡小巷",
        "items": [
          {
            "id": "au-d7-flight",
            "time": "上午",
            "kind": "transport",
            "name": "普罗瑟派恩直飞墨尔本 JQ833",
            "address": "Melbourne Airport",
            "lat": -37.669,
            "lng": 144.841,
            "reservation": "required",
            "reservationNote": "每天仅一班捷星直飞（约 3 小时），小长假返程票紧，建议最先锁定。",
            "bookingUrl": "https://www.google.com/travel/flights?hl=zh-CN&q=One%20way%20flights%20from%20Proserpine%20to%20Melbourne%20on%20May%203%202027",
            "cost": {
              "amount": 322,
              "note": "直飞机票含托运约 A$300 + 去 PPP 机场的接驳巴士 A$22。"
            },
            "note": "提前一天约好从艾尔利海滩去机场的大巴（车程约 40 分钟），按起飞前 2 小时到机场预留。"
          },
          {
            "id": "au-d7-sky",
            "time": "落地后",
            "kind": "transport",
            "name": "SkyBus 机场快线直达南十字星站",
            "address": "Southern Cross Station, Melbourne",
            "lat": -37.8184,
            "lng": 144.9525,
            "reservation": "none",
            "reservationNote": "随到随坐，现场扫码或刷卡买票。",
            "bookingUrl": "https://www.skybus.com.au/",
            "cost": {
              "amount": 43.4,
              "note": "直接买往返套票 A$43.40（比买两次单程省 A$8.40，回程通用）。"
            },
            "note": "走出航站楼就能看到红色 SkyBus 双层大巴，约 30–40 分钟直达市中心 Southern Cross 车站。"
          },
          {
            "id": "au-d7-stay",
            "time": "入住",
            "kind": "stay",
            "name": "住弗林德斯街或南十字星站周边（连住 2 晚）",
            "address": "Flinders Street, Melbourne",
            "lat": -37.8183,
            "lng": 144.9671,
            "reservation": "required",
            "reservationNote": "连住 5 月 3–5 日两晚，选在免费电车区（Free Tram Zone）内最方便。",
            "bookingUrl": "https://www.booking.com/searchresults.html?ss=Flinders+Street+Melbourne&checkin=2027-05-03&checkout=2027-05-05",
            "cost": {
              "amount": 240,
              "note": "市中心四星每晚约 A$200–260/间，两晚双人平摊每人约 A$240。"
            },
            "why": "出门在市中心坐电车全免费，去涂鸦巷和返程搭机场大巴都在步行圈内。",
            "note": "若最后一天搭早班机回国，提前一晚把行李收拾妥当；若搭晚班机，退房后把箱子寄存在前台即可轻松再逛半天。"
          },
          {
            "id": "au-d7-lanes",
            "time": "傍晚",
            "kind": "sight",
            "name": "Degraves St 与 Flinders Lane 咖啡涂鸦小巷",
            "address": "Centre Place, Melbourne",
            "lat": -37.816,
            "lng": 144.9653,
            "reservation": "none",
            "reservationNote": "全天免费。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "比游客扎堆的 Hosier Lane 更有味道，窄巷两侧挤满露天咖啡座、独立小店与街头壁画。",
            "photo": photo("au-d7-lanes"),
            "note": "从弗林德斯街车站对面钻进 Degraves Street 和 Centre Place，再顺着 Flinders Lane 一路往东慢走到 AC/DC Lane，20 分钟就能逛完精华段，终点刚好去吃晚饭。"
          },
          {
            "id": "au-d7-coda",
            "time": "晚饭",
            "kind": "food",
            "name": "Coda 晚餐",
            "address": "141 Flinders Lane, Melbourne VIC 3000",
            "lat": -37.8162,
            "lng": 144.9704,
            "reservation": "recommended",
            "reservationNote": "墨尔本口碑很稳的巷弄餐厅，晚餐建议提前官网订位。",
            "bookingUrl": "https://www.opentable.com/r/coda-melbourne",
            "cost": {
              "amount": 100,
              "note": "点几道招牌小菜配杯葡萄酒，人均约 A$90–110。"
            },
            "why": "藏在弗林德斯巷半地下室的现代亚澳融合菜，烤鸭春卷和黄咖喱都很出彩。",
            "note": "就在 AC/DC Lane 路口旁，订 19:00 左右最从容。"
          }
        ]
      },
      {
        "id": "au-d8",
        "date": "2027-05-04",
        "city": "墨尔本",
        "title": "卡尔顿花园、Fitzroy 复古街区与老修道院",
        "items": [
          {
            "id": "au-d8-reb",
            "time": "10:30",
            "kind": "sight",
            "name": "皇家展览馆与卡尔顿花园",
            "address": "9 Nicholson Street, Carlton VIC",
            "lat": -37.8047,
            "lng": 144.9717,
            "reservation": "none",
            "reservationNote": "花园与展览馆外广场免费开放。",
            "bookingUrl": "",
            "cost": {
              "amount": 17.4,
              "note": "myki 交通卡工本费 A$6 + 全天交通封顶 A$11.40。",
              "cat": "transport"
            },
            "why": "5 月初秋梧桐叶变黄，阳光穿过林荫道照在百年白色穹顶建筑上特别出片。",
            "photo": photo("au-d8-reb"),
            "note": "在 Bourke Street 坐 86 或 96 路电车到 Melbourne Museum 站下车即到，绕着喷泉和花园走一圈，东门出去就接上 Fitzroy 街区。"
          },
          {
            "id": "au-d8-fitzroy",
            "time": "11:30",
            "kind": "sight",
            "name": "Fitzroy 街区漫步（Gertrude St 与后街）",
            "address": "Gertrude Street, Fitzroy VIC",
            "lat": -37.806,
            "lng": 144.981,
            "reservation": "none",
            "reservationNote": "街区随逛随停，午饭直接在街边挑喜欢的馆子。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "逛街免费，午饭已含在每日餐费预算里。"
            },
            "why": "墨尔本最有生活气息的老街区，维多利亚式铸铁阳台排屋里藏着独立书店、买手店和烘焙坊。",
            "photo": photo("au-d8-fitzroy"),
            "note": "沿着 Gertrude Street 往东逛，随时拐进北侧安静的 Rose Street、Kerr Street 看老排屋和画廊；中午在附近喝杯 Flat White、吃顿 Brunch（如 Lune 可颂或 Archie's All Day）。"
          },
          {
            "id": "au-d8-convent",
            "time": "14:00–16:15",
            "kind": "sight",
            "name": "Abbotsford Convent 老修道院艺术园",
            "address": "1 St Heliers Street, Abbotsford VIC",
            "lat": -37.8025,
            "lng": 145.0036,
            "reservation": "none",
            "reservationNote": "园区全天免费。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费，往返公交与火车已含在当天 myki 封顶里。"
            },
            "why": "亚拉河湾畔的百年修道院建筑群，大草坪、花园面包房与手工作坊安静得像世外桃源。",
            "photo": photo("au-d8-convent"),
            "note": "从 Fitzroy 走到 Johnston Street 坐 200 或 207 路公交到终点 Clarke Street 下车（打车也只要 10 分钟），顺着河岸步道还可以走到隔壁小农场看看。"
          },
          {
            "id": "au-d8-back-city",
            "time": "16:30–17:00",
            "kind": "transport",
            "name": "Victoria Park 站乘火车回市中心",
            "address": "Victoria Park Station, Abbotsford",
            "lat": -37.7995,
            "lng": 144.9945,
            "reservation": "none",
            "reservationNote": "刷 myki 进站。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "已含在当天 myki 封顶里。"
            },
            "note": "从修道院步行 12 分钟到车站，坐 Mernda 或 Hurstbridge 线约 10 分钟回到 Flinders Street。"
          },
          {
            "id": "au-d8-southbank",
            "time": "17:45–20:00",
            "kind": "food",
            "name": "雅拉河南岸（Southbank）日落散步与晚餐",
            "address": "Southbank Promenade, Melbourne",
            "lat": -37.8204,
            "lng": 144.9647,
            "reservation": "none",
            "reservationNote": "河畔餐厅与唐人街/意大利街馆子选择极多，现场挑即可。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "餐费已计入每日三餐预算。"
            },
            "why": "沿着王子桥与雅拉河岸看市中心高楼亮起灯火，找家河景餐厅或去 Lygon St 吃意面收尾。",
            "note": "如果在澳洲的最后一晚想吃热乎中餐，从河边走两个街区就是 Little Bourke St 唐人街；若明天搭早班机回国，今晚吃完记得提前把箱子打包好。"
          },
          {
            "id": "au-d8-ngv",
            "time": "下雨再去",
            "kind": "sight",
            "name": "维多利亚国家美术馆（NGV International）",
            "address": "180 St Kilda Road, Melbourne",
            "lat": -37.8226,
            "lng": 144.9689,
            "reservation": "none",
            "reservationNote": "常设馆藏免费直接入场，仅大型特展需购票。",
            "bookingUrl": "https://www.ngv.vic.gov.au/whats-on/",
            "cost": {
              "amount": 0,
              "note": "常设展免费。"
            },
            "why": "澳洲馆藏最丰富的美术馆，入口水幕墙与彩绘玻璃穹顶大厅本身就值得一看。",
            "photo": photo("au-d8-ngv"),
            "note": "如果这天碰上刮风下雨，就把户外老修道院换成这里。从弗林德斯街车站过桥往南走 8 分钟就到。"
          }
        ]
      },
      {
        "id": "au-d9",
        "date": "2027-05-05",
        "city": "墨尔本",
        "title": "皇家植物园晨间散步，返程回国",
        "items": [
          {
            "id": "au-d9-garden",
            "time": "北京出发才去",
            "kind": "sight",
            "name": "皇家植物园与战争纪念馆露台",
            "address": "Shrine of Remembrance, Birdwood Avenue, Melbourne",
            "lat": -37.8305,
            "lng": 144.9734,
            "reservation": "none",
            "reservationNote": "两处均免费开放（植物园 07:30 开园，纪念馆 10:00 开放）。",
            "bookingUrl": "",
            "cost": {
              "amount": 0,
              "note": "免费。"
            },
            "why": "登上纪念馆顶层露台正对市中心中轴天际线，隔壁就是黑天鹅游弋的皇家植物园湖畔。",
            "note": "适合搭傍晚航班（如北京线 19:40 起飞）的半日慢逛：从酒店沿圣基尔达路散步过去，中午在园内湖边咖啡馆吃简餐，15:00 前回酒店取行李即可。"
          },
          {
            "id": "au-d8-air",
            "time": "回程",
            "kind": "transport",
            "name": "南十字星站乘 SkyBus 前往墨尔本机场",
            "address": "Southern Cross Station",
            "lat": -37.8184,
            "lng": 144.9525,
            "reservation": "none",
            "reservationNote": "直接刷去程买好的往返二维码上车。",
            "bookingUrl": "https://www.skybus.com.au/",
            "cost": {
              "amount": 0,
              "note": "已含在往返套票里。"
            },
            "note": "SkyBus 24 小时发车，车程约 35–45 分钟。国际航班建议至少提前 3 小时到机场办理退税和托运（北京 19:40 航班约 15:45 前上车；上海 08:00 早班机需凌晨 04:30 前上车）。"
          }
        ]
      }
    ]
  }
];
