/* ============================================================================
   2027 上海・安吉 7天6夜 獨旅完整資料集（繁體中文）
   ============================================================================ */

const TRIP_DATA = {
  meta: {
    title: "2027 上海・安吉 7天6夜｜商務辦事・前沿科技・高山滑雪獨旅手冊",
    startDate: "2027-01-23",
    endDate: "2027-01-29",
    hsrOutAlarmDate: "2027-01-13",
    hsrReturnAlarmDate: "2027-01-14",
    decisionDeadline: "2027-01-25 12:00",
    returnFlight: {
      date: "01/29 (五)",
      departTime: "12:05",
      airport: "PVG 浦東國際機場",
      hotelDepart: "08:30 準時出發",
      airportArrive: "10:00 前抵達"
    }
  },

  filters: [
    { id: "all", label: "全部" },
    { id: "business", label: "核心商務" },
    { id: "exhibition", label: "科技與展覽" },
    { id: "ski", label: "雙板滑雪" },
    { id: "photo", label: "攝影航拍" },
    { id: "transit", label: "交通關鍵" },
    { id: "spa", label: "溫泉放鬆" }
  ],

  stays: {
    alpine: {
      architectureLabel: "4+1+1 分段｜全季 ⇄ 安吉雲上草原",
      summary: "目前為「晴朗／微雪模式」：前 4 晚與最後 1 晚住上海江蘇路全季酒店，第 5 晚（01/27）輕裝赴安吉山川鄉入住雲上草原美宿，免除拖帶大行李轉場。",
      bars: [
        { span: 4, style: "seg-allseasons", title: "全季酒店（江蘇路店）", sub: "4晚｜01/23 – 01/27" },
        { span: 1, style: "seg-anji", title: "安吉雲上草原美宿", sub: "1晚｜01/27" },
        { span: 1, style: "seg-allseasons", title: "全季（返滬）", sub: "1晚｜01/28" }
      ],
      segments: [
        {
          badge: "Segment 1 · 4 晚",
          badgeClass: "badge-slate",
          cardClass: "",
          name: "全季酒店（上海中山公園江蘇路店）",
          dates: "01/23 (六) – 01/27 (三)",
          room: "大床房（不含早 · 已確認）",
          location: "地鐵 2 號線江蘇路站樞紐（直達浦東機場／虹橋站／世紀大道／靜安寺）",
          note: "01/27 退房時將大行李箱、證券文件與 DJI Flip 免費寄放前台，返滬時取回。"
        },
        {
          badge: "Segment 2 · 1 晚（天氣決策連動）",
          badgeClass: "badge-cyan",
          cardClass: "highlight-anji",
          name: "墅野印象·River溯溪·親寵美宿（安吉雲上草原店）",
          dates: "01/27 (三) – 01/28 (四)",
          room: "山居輕奢大床房（補貼價 ¥215+｜含地暖 + 雙早 + 下午茶）",
          location: "安吉山川鄉，步行 3 分鐘直達雲上草原遊客中心",
          note: "可接待台胞證。01/25 12:00 PM 前免費取消！出發前請私訊民宿老闆預約 01/28 14:15 接送專車往安吉站。"
        },
        {
          badge: "Segment 3 · 1 晚",
          badgeClass: "badge-slate",
          cardClass: "",
          name: "全季酒店（上海中山公園江蘇路店）",
          dates: "01/28 (四) – 01/29 (五)",
          room: "大床房（不含早 · 已確認）",
          location: "地鐵 2 號線直達浦東機場 PVG（約 65 分鐘）",
          note: "01/28 傍晚返滬領回大行李箱與證件，整裝後 19:30 前往長寧區韓式汗蒸放鬆。"
        }
      ],
      luggage: {
        mode: "alpine",
        storeTitle: "寄放上海全季前台（大行李箱）",
        storeItems: [
          "大型託運行李箱與厚重上海都會穿搭",
          "東海證券臨櫃辦理完成後的正本文件與回執（降低山區遺失風險）",
          "DJI Flip 無人機全套（安吉雲上草原景區禁飛，免背上山）",
          "上海戰利品與非滑雪備品",
          "多餘的充電線材與常溫衣物"
        ],
        carryTitle: "帶往安吉過夜（輕裝雙肩後背包）",
        carryItems: [
          "速乾排汗保暖內層（嚴禁純棉）+ 中層刷毛衣",
          "防水五指滑雪手套（雪場不提供租借）+ 2 雙及膝厚滑雪長襪",
          "頭套面罩（Balaclava）+ 無簷毛帽 + 防霧滑雪護目鏡",
          "DJI Osmo Action 6 + 胸帶／磁吸底座 + 貼身保暖備用電池",
          "DJI Osmo Pocket 4P（民宿、雲海與夜拍）",
          "台胞證、身分證、少量現金／大陸行動支付手機與行動電源（必隨身）"
        ]
      }
    },
    rain: {
      architectureLabel: "無縫 6 晚｜全季江蘇路店連住",
      summary: "目前已切換為「雨天備案模式」：於 01/25 12:00 前免費取消安吉美宿並加訂 01/27 全季大床房，達成 6 晚全季連住免換飯店，零行李分流負擔！",
      bars: [
        { span: 4, style: "seg-allseasons", title: "全季酒店（江蘇路店）", sub: "01/23 – 01/27" },
        { span: 1, style: "seg-continuous", title: "續住全季（取代安吉）", sub: "01/27 晚" },
        { span: 1, style: "seg-allseasons", title: "全季（最後一晚）", sub: "01/28 晚" }
      ],
      segments: [
        {
          badge: "Segment 1 · 4 晚",
          badgeClass: "badge-slate",
          cardClass: "",
          name: "全季酒店（上海中山公園江蘇路店）",
          dates: "01/23 (六) – 01/27 (三)",
          room: "大床房（不含早 · 已確認）",
          location: "地鐵 2 號線江蘇路站樞紐",
          note: "連住期間行李安心留房，免打包免寄放。"
        },
        {
          badge: "Contingency Switch · 續住 1 晚",
          badgeClass: "badge-violet",
          cardClass: "highlight-rain",
          name: "全季酒店（江蘇路店｜補訂 01/27 晚）",
          dates: "01/27 (三) – 01/28 (四)",
          room: "大床房（於 01/25 12:00 確認雨天後補訂，並通知前台合併連住）",
          location: "取代安吉雲上草原美宿（記得於 01/25 12:00 PM 前免費取消）",
          note: "Day 5 改搭高鐵 28 分鐘往返太倉阿爾卑斯雪世界，當晚回同一間房休息！"
        },
        {
          badge: "Segment 3 · 1 晚",
          badgeClass: "badge-slate",
          cardClass: "",
          name: "全季酒店（上海中山公園江蘇路店）",
          dates: "01/28 (四) – 01/29 (五)",
          room: "大床房（不含早 · 已確認）",
          location: "地鐵 2 號線直達浦東機場 PVG（約 65 分鐘）",
          note: "01/28 上博東館＋中國 3D 打印文化博物館雙展後，晚間照常享受韓式汗蒸湯泉。"
        }
      ],
      luggage: {
        mode: "rain",
        rainTitle: "雨天備案免分流：輕便一日隨身包即可出發太倉！",
        rainItems: [
          "大行李箱、證券文件與 DJI Flip 全程安心留在全季房間內，無需寄放櫃台或換宿",
          "01/27 前往太倉阿爾卑斯雪世界只需攜帶：防水五指手套、厚滑雪長襪、速乾保暖內層、防霧雪鏡與 Action 6",
          "太倉室內雪場票價已內含雪服、雪盔與雙板裝備，無需額外租借或搬運厚外套",
          "01/28 雙博物館日輕裝攜帶 Pocket 4P 與行動電源，並留心 2 號線／3 號線轉乘節奏"
        ]
      }
    }
  },

  budgetHighlights: [
    { label: "待退原訂住宿", val: "¥2,054.75", note: "舊版全季 6 晚連住訂單（需取消重訂 4+1）" },
    { label: "安吉美宿補貼價", val: "¥215+", note: "含地暖・雙早・下午茶（01/25 12:00 前免費退）" },
    { label: "安吉高鐵站接駁", val: "~¥60+", note: "48 km／約 65 分鐘網約車或民宿約車" },
    { label: "安吉雪具自租項目", val: "¥75–100", note: "雪服 ¥50–75 ＋ 頭盔 ¥25（雙板免租屁墊）" }
  ],

  days: [
    {
      day: 1,
      date: "01/23",
      weekday: "六",
      shortTag: "抵滬・古寺",
      accent: "#F59E0B",
      title: "Day 1｜抵滬安頓與古寺夜光",
      summary: "抵達浦東機場後搭乘地鐵 2 號線直達中山公園江蘇路全季酒店，午後漫步愚園路老洋房，入夜以 Pocket 4P 拍攝靜安寺金色飛簷。",
      stay: "全季酒店（上海中山公園江蘇路店）",
      isDynamic: false,
      items: [
        {
          id: "d1-1",
          time: "14:30",
          title: "浦東機場 PVG ➔ 全季酒店辦理入住",
          subtitle: "地鐵 2 號線一站式直達江蘇路樞紐，開啟 7 天 6 夜獨旅。",
          tags: ["transit"],
          accent: "#0EA5E9",
          transit: "PVG 浦東機場搭地鐵 2 號線直達「江蘇路站」（免轉乘，車程約 65–75 分鐘）。",
          details: [
            "辦理入住時確認 01/23–01/27 訂單已生效（不含早）。",
            "順道向櫃台確認 01/27 退房寄放大型行李與文件袋的規定。",
            "領取並測試大陸門號通話與行動支付，為週一東海證券辦事做準備。"
          ]
        },
        {
          id: "d1-2",
          time: "15:30",
          title: "愚園路歷史風貌區",
          subtitle: "老洋房、梧桐街景與獨立咖啡館散步暖身。",
          tags: ["photo"],
          accent: "#F59E0B",
          camera: "DJI Osmo Pocket 4P｜日落前自然光街拍，建議開啟 4K 30fps，適度拉低曝光 -0.3 EV 保留老建築層次。",
          tips: "從江蘇路站步行即可抵達，非常適合調整搭機疲憊與暖身試鏡。"
        },
        {
          id: "d1-3",
          time: "18:30",
          title: "靜安寺金色夜景建築攝影",
          subtitle: "繁華都市中軸線上的金頂古寺，經典賽博×古典反差機位。",
          tags: ["photo"],
          accent: "#F59E0B",
          camera: "DJI Osmo Pocket 4P｜低光模式 4K 30fps，白平衡手動固定 WB 4200K，避免金頂過度偏橙或冷色招牌失真。",
          transit: "地鐵 2 號線江蘇路站往東 1 站即達「靜安寺站」。",
          tips: "推薦從常德路／南京西路口天橋或久光百貨對街轉角取景，可同時框入現代玻璃帷幕與金色飛簷。"
        }
      ]
    },
    {
      day: 2,
      date: "01/24",
      weekday: "日",
      shortTag: "航拍・西岸",
      accent: "#F59E0B",
      title: "Day 2｜奉賢無人機航拍與西岸工業風",
      summary: "全趟唯一合法開闊的 DJI Flip 航拍主場「上海之魚」，傍晚轉戰徐匯濱江橘色塔吊夕陽；睡前備妥明日東海證券全套紙本證件。",
      stay: "全季酒店（上海中山公園江蘇路店）",
      isDynamic: false,
      items: [
        {
          id: "d2-1",
          time: "10:00",
          title: "奉賢「上海之魚」（金海湖）DJI Flip 航拍專場",
          subtitle: "本趟旅程專屬的合法開闊水域航拍區。",
          tags: ["photo"],
          accent: "#F59E0B",
          camera: "DJI Flip｜起飛前務必完成 UOM App 實名與適飛報備；湖面逆風耗電較快，保留 30% 電量返航。",
          alert: "提醒：安吉雲上草原屬景區禁飛區，DJI Flip 僅於本日「上海之魚」執行航拍，之後可安心留放上海全季。",
          tips: "清晨至上午湖面反光柔和，適合低空掠水追蹤與魚形島嶼俯視環繞鏡頭。"
        },
        {
          id: "d2-2",
          time: "16:00",
          title: "徐匯濱江（West Bund）橘色工業塔吊日落街拍",
          subtitle: "黃浦江畔美術館群與經典工業遺產光影。",
          tags: ["photo"],
          accent: "#F59E0B",
          camera: "Pocket 4P｜捕捉黃金時刻（Golden Hour）橘色塔吊剪影與滑板人潮，可拍一組慢門車流／江水縮時。",
          tips: "黃昏後江風較強，記得穿戴防風外套與薄手套。"
        },
        {
          id: "d2-3",
          time: "21:00",
          title: "備妥東海證券臨櫃全套實體證件",
          subtitle: "睡前逐項檢查，確保明日 09:30 辦事零失誤。",
          tags: ["business"],
          accent: "#DC2626",
          isPriority: true,
          details: [
            "台胞證正本（有效期限內）",
            "台灣身分證正本（備查核驗）",
            "大陸手機 SIM 卡（確認可接收證券簡訊驗證碼）",
            "大陸銀行卡正本（確認密碼與開通狀態）"
          ],
          tips: "建議同步設定明日 07:45 鬧鐘，預留通勤與早餐緩衝，務必在 09:30 前到達營業部。"
        }
      ]
    },
    {
      day: 3,
      date: "01/25",
      weekday: "一",
      shortTag: "東海證券",
      accent: "#DC2626",
      title: "Day 3｜【核心商務主線】東海證券臨櫃・武康路與北外灘",
      summary: "全趟最高優先級！上午完成東海證券臨櫃辦事，並於 12:00 PM 截止前依安吉天氣做出雙軌最終決策；午後與入夜走訪法租界與北外灘「小巨蛋」。",
      stay: "全季酒店（上海中山公園江蘇路店）",
      isDynamic: false,
      items: [
        {
          id: "d3-1",
          time: "09:30 – 12:00",
          title: "【核心任務】東海證券（上海營業部）臨櫃辦事",
          subtitle: "09:30 前抵達現場取號，優先完成帳戶與業務核驗。",
          tags: ["business"],
          accent: "#DC2626",
          isPriority: true,
          alert: "週一提示：上海各大博物館（含上海科技館、上博東館）週一皆閉館，因此今日全心聚焦商務主線與戶外建築街拍。",
          details: [
            "必帶四件套：台胞證、台灣身分證、大陸 SIM 卡、大陸銀行卡。",
            "若臨櫃遇到需補件或二次複核，已預留 Day 4 (01/26) 上午作為緩衝窗口。"
          ]
        },
        {
          id: "d3-2",
          time: "11:30 – 12:00",
          title: "【關鍵決策點】安吉天氣預報查核與退房截止線",
          subtitle: "12:00 PM 前決定維持「安吉高山滑雪」或切換「太倉室內備案」。",
          tags: ["business", "ski"],
          accent: "#D97706",
          isPriority: true,
          alert: "判定標準：若 01/27–28 安吉出現「強降雨且氣溫 >6°C」，立即於 12:00 前免費取消安吉民宿，補訂 01/27 全季大床房，並點擊本頁上方開關切換至「雨天備案模式」！",
          tips: "若天氣晴朗或微雪，立即動態購入雲上草原單日滑雪門票（含索道），並確認私訊民宿老闆預約 01/28 14:15 接送車。"
        },
        {
          id: "d3-3",
          time: "14:00",
          title: "武康大樓 ＆ 安福路街區咖啡漫步",
          subtitle: "經典法租界歷史街景與午後光影人文攝影。",
          tags: ["photo"],
          accent: "#F59E0B",
          camera: "Pocket 4P｜從淮海中路／武康路對街三角形視角仰拍船艦外型建築；安福路街拍可多用 2x 焦段壓縮街景。"
        },
        {
          id: "d3-4",
          time: "18:00",
          title: "外灘萬國建築群 ➔ 北外灘濱江綠地「小巨蛋」",
          subtitle: "避開南京東路人潮，獨享陸家嘴三件套鏡面倒影夜景。",
          tags: ["photo"],
          accent: "#F59E0B",
          camera: "Pocket 4P｜利用不鏽鋼「小巨蛋」弧面反射陸家嘴天際線，低光 4K 30fps；可順拍萬國建築群亮燈時刻。",
          tips: "傍晚外灘與北外灘體感溫度低，建議戴毛帽並留意手機／雲台電量。"
        }
      ]
    },
    {
      day: 4,
      date: "01/26",
      weekday: "二",
      shortTag: "科技館",
      accent: "#8B5CF6",
      title: "Day 4｜辦事緩衝・上海科技館（機器人前沿科技）・輕裝分流",
      summary: "上午預留證券辦事彈性緩衝（或漫步張園石庫門）；下午直衝全新升級版「上海科技館」，體驗人形機器人與科幻 VR；晚間依天氣模式執行行李分流。",
      stay: "全季酒店（上海中山公園江蘇路店）",
      isDynamic: true,
      items: [
        {
          id: "d4-1",
          time: "09:30 – 12:00",
          title: "東海證券追蹤緩衝 ／ 張園石庫門漫步與本幫午餐",
          subtitle: "彈性窗口：需補件則續辦證券；已辦妥則悠閒逛張園。",
          tags: ["business", "photo"],
          accent: "#D97706",
          tips: "若週一已順利辦結，可於南京西路「張園」拍攝現代玻璃穹頂與百年石庫門融合建築，並享用道地本幫午餐。"
        },
        {
          id: "d4-2",
          time: "13:00 – 17:00",
          title: "全新升級版「上海科技館」前沿科技特展",
          subtitle: "重點展區：「明日行者 (Robotics World)」人形機器人、腦機介面與空間 VR。",
          tags: ["exhibition"],
          accent: "#8B5CF6",
          transit: "地鐵 2 號線直達「上海科技館站」（免轉乘，出站即達）。",
          alert: "預約提醒：週二至週日開館，務必提前透過「上海科技館」官方微信公眾號實名預約時段門票。",
          camera: "Pocket 4P｜室內展廳光線反差大，建議鎖定曝光避免螢幕與機器人金屬高光過曝。",
          details: [
            "<strong>明日行者（Robotics World）：</strong>人形機器人動態展示、高精度機械臂協作、BCI 腦機介面與外骨骼裝置。",
            "<strong>《The Hearth-Tender》科幻空間 VR 展：</strong>沉浸式未來敘事體驗，建議進館後優先確認場次排隊時間。"
          ]
        }
      ],
      dynamicItems: {
        alpine: [
          {
            id: "d4-3-alpine",
            time: "19:30",
            title: "【安吉模式】執行輕裝行李分流（4+1+1 關鍵動作）",
            subtitle: "大箱留上海全季，僅背輕裝後背包前往安吉山川鄉。",
            tags: ["transit", "ski"],
            accent: "#0EA5E9",
            details: [
              "<strong>收進過夜後背包（帶上山）：</strong>速乾保暖內層、防水五指手套、頭套面罩、及膝厚滑雪長襪、護目鏡、Action 6 + 胸帶／磁吸座 + 保暖備用電池、Pocket 4P、台胞證／身分證與行動電源。",
              "<strong>留置大行李箱（01/27 寄放全季前台）：</strong>大型衣物、東海證券完成文件、DJI Flip 全套無人機（安吉禁飛）。"
            ],
            tips: "行動電源與所有備用鋰電池請集中放在隨身背包內層貼近身體處，防止低溫掉電。"
          }
        ],
        rain: [
          {
            id: "d4-3-rain",
            time: "19:30",
            title: "【雨天備案】免大搬遷！僅整理太倉一日滑雪小包",
            subtitle: "全季連住免寄放行李，將 01/27 出發裝備簡化到極致。",
            tags: ["transit", "ski"],
            accent: "#8B5CF6",
            details: [
              "確認已成功取消安吉民宿，並已補訂 01/27 全季大床房（已通知櫃台合併連住免換房）。",
              "只裝隨身日用包：防水五指手套、厚滑雪長襪、保暖內層、護目鏡、Action 6 + 電池與台胞證。太倉門票已含雪服與雪盔。"
            ],
            tips: "早點休息，明日 08:30 準時從江蘇路站搭 2 號線前往虹橋站！"
          }
        ]
      }
    },
    {
      day: 5,
      date: "01/27",
      weekday: "三",
      shortTag: "雙板滑雪",
      accent: "#0EA5E9",
      title: "Day 5｜雙板滑雪日（安吉高山真雪 vs. 太倉室內雪場）",
      summary: "行程雙軌分叉核心日！透過上方天氣應變切換器，自動切換安吉雲上草原 1,168m 高山雪場與太倉阿爾卑斯 -5°C 室內雪世界詳細流程。",
      stayByMode: {
        alpine: "墅野印象美宿（安吉雲上草原店 · 山川鄉）",
        rain: "全季酒店（江蘇路店 · 續住免換房）"
      },
      isDynamic: true,
      dynamicItems: {
        alpine: [
          {
            id: "d5-a1",
            time: "08:40",
            title: "江蘇路退房寄放行李 ➔ 地鐵 2 號線赴虹橋高鐵站",
            subtitle: "大行李箱、證券文件與 DJI Flip 免費寄放前台。",
            tags: ["transit"],
            accent: "#0EA5E9",
            transit: "江蘇路站搭地鐵 2 號線直達「上海虹橋站」（約 25 分鐘），預留進站安檢與刷台胞證候車時間。"
          },
          {
            id: "d5-a2",
            time: "09:56 – 11:25",
            title: "高鐵 G1978/G1979｜上海虹橋 ➔ 安吉站",
            subtitle: "搶票鬧鐘：2027/01/13 準時鎖定去程班次。",
            tags: ["transit"],
            accent: "#0EA5E9",
            transit: "車程 1 小時 29 分；出站後立即叫網約車前往山川鄉（48 km，約 65 分鐘，車資約 ¥60+）。",
            tips: "記得提前將目的地設為「墅野印象·River溯溪·親寵美宿（安吉雲上草原店）」，避免與其他景區入口混淆。"
          },
          {
            id: "d5-a3",
            time: "12:35",
            title: "美宿入住與午茶暖身（步行 3 分鐘達遊客中心）",
            subtitle: "享受地暖山居輕奢房與民宿招待下午茶，換裝準備上山。",
            tags: ["ski"],
            accent: "#0EA5E9",
            details: [
              "房型含地暖、雙人早餐與下午茶，台胞證可順利辦理。",
              "現場再次確認明日（01/28）14:15 準時發車前往安吉高鐵站的預約專車。"
            ]
          },
          {
            id: "d5-a4",
            time: "13:15 – 17:00",
            title: "雲上草原 1,168m 高山雙板首滑（2 小時 1對1 教練課）",
            subtitle: "租用雪服（¥50–75）與雪盔（¥25），專心練習雙板犁式與平行轉彎。",
            tags: ["ski", "photo"],
            accent: "#0EA5E9",
            camera: "DJI Osmo Action 6｜胸帶第一人稱視角 4K 60fps，開啟防抖；備用電池放貼身內袋保溫。",
            tips: "雙板滑雪無需防摔屁墊（NO butt pads needed）！滑完晚間回到山腳享用熱騰騰的「安吉竹林雞火鍋」補充熱量。"
          }
        ],
        rain: [
          {
            id: "d5-r1",
            time: "08:30",
            title: "地鐵 2 號線至上海虹橋 ➔ 28 分鐘高鐵直達太倉站",
            subtitle: "零換宿超輕量！出太倉高鐵站步行 5 分鐘即達雪場。",
            tags: ["transit"],
            accent: "#8B5CF6",
            transit: "江蘇路站 → 虹橋火車站 → 搭乘高鐵至「太倉站」（車程僅約 28 分鐘），無風雨、交通緩衝充裕。"
          },
          {
            id: "d5-r2",
            time: "10:00 – 17:30",
            title: "太倉阿爾卑斯雪世界（-5°C 室內真雪全天滑行）",
            subtitle: "門票已內含雪服、雪盔與雙板裝備，無懼外面大雨。",
            tags: ["ski", "photo"],
            accent: "#0EA5E9",
            camera: "DJI Osmo Action 6｜胸帶／磁吸掛架 4K 60fps；室內燈光偏冷，自動白平衡通常表現穩定。",
            details: [
              "推薦安排 1對1 教練課打好雙板基礎，下午暢滑多條初級與中級雪道。",
              "場內常溫約 -5°C，自備防水五指手套、厚長襪與速乾內層即可保暖舒爽。"
            ],
            tips: "全程不受戶外能見度與雨勢影響，適合系統性反覆練習滑行姿勢。"
          },
          {
            id: "d5-r3",
            time: "18:30",
            title: "傍晚高鐵返滬 ➔ 回到全季江蘇路店休息",
            subtitle: "無須換飯店搬行李，從容享受上海晚餐與充分睡眠。",
            tags: ["transit"],
            accent: "#8B5CF6",
            tips: "晚間可先線上預約明日（01/28）上海博物館東館的入館時段。"
          }
        ]
      }
    },
    {
      day: 6,
      date: "01/28",
      weekday: "四",
      shortTag: "雪道/雙展",
      accent: "#10B981",
      title: "Day 6｜頭班索道返滬湯泉 vs. 歷史與 3D 列印雙展",
      summary: "晴朗模式下搶搭 08:30 頭班索道獨享「無人麵條雪」與雲海；雨天模式則享受「上海博物館東館」與「中國 3D 打印文化博物館」深度人文科技雙展。兩模式晚間皆以長寧區韓式汗蒸 Spa 完美收官！",
      stay: "全季酒店（上海中山公園江蘇路店）",
      isDynamic: true,
      dynamicItems: {
        alpine: [
          {
            id: "d6-a1",
            time: "07:30",
            title: "民宿早餐 ＆ 退房寄放過夜背包",
            subtitle: "搶在人潮抵達前吃飽整裝，背包寄放櫃台輕身出發。",
            tags: ["ski"],
            accent: "#0EA5E9"
          },
          {
            id: "d6-a2",
            time: "08:30 – 13:30",
            title: "【黃金時段】08:30 頭班索道衝頂・無人麵條雪與雲海",
            subtitle: "享受前夜剛壓好的新鮮雪道與山頂雲海絕景。",
            tags: ["ski", "photo"],
            accent: "#0EA5E9",
            camera: "Action 6 拍高速滑行壓雪軌跡（4K 60fps）；Pocket 4P 拍山頂雲海與雪道空鏡，記得戴上防霧護目鏡。",
            tips: "13:00–13:30 務必提早下山回民宿取背包、歸還租借雪具與更衣。"
          },
          {
            id: "d6-a3",
            time: "14:15 Sharp",
            title: "準時搭乘預約專車赴安吉站（預留 70 分鐘緩衝）",
            subtitle: "最關鍵的返滬銜接點，切勿戀戰滑過頭。",
            tags: ["transit"],
            accent: "#DC2626",
            isPriority: true,
            transit: "14:15 發車 → 約 15:20 抵達安吉站（距離 16:09 發車仍有近 50 分鐘安全緩衝）→ <strong>16:09 高鐵 G3241</strong> → 17:42 抵達「上海南站」。"
          },
          {
            id: "d6-a4",
            time: "18:20",
            title: "返抵全季江蘇路店 ＆ 領回大行李箱與文件",
            subtitle: "入住最後一晚，清點所有證券文件、DJI Flip 與戰利品。",
            tags: ["transit"],
            accent: "#0EA5E9"
          },
          {
            id: "d6-a5",
            time: "19:30",
            title: "長寧區韓式汗蒸修復｜紐斯洗浴（天山路）或 舒騰 SPA",
            subtitle: "溫泉泡池、汗蒸幕與全身深層按摩，徹底排空雙板滑雪乳酸。",
            tags: ["spa"],
            accent: "#10B981",
            tips: "江蘇路搭車或地鐵前往天山路很近，放鬆完早點回飯店整理明日 08:30 退房行李。"
          }
        ],
        rain: [
          {
            id: "d6-r1",
            time: "09:30",
            title: "上海博物館東館（Shanghai Museum East）",
            subtitle: "世界級古代青銅、雕塑與陶瓷館藏＋震撼螺旋中庭建築。",
            tags: ["exhibition", "photo"],
            accent: "#8B5CF6",
            transit: "地鐵 2 號線直達「上海科技館站」步行即達（週四正常開館，建議提前微信預約）。",
            camera: "Pocket 4P｜中庭大理石幾何天光超適合廣角低角度仰拍；展櫃內青銅器請關閉閃光燈。"
          },
          {
            id: "d6-r2",
            time: "14:00",
            title: "中國 3D 打印文化博物館（寶山智慧灣科創園）",
            subtitle: "金屬 3D 列印航太組件、列印建築結構與貨櫃園區街拍。",
            tags: ["exhibition", "photo"],
            accent: "#8B5CF6",
            tips: "園區內有 3D 列印混凝土橋與彩色貨櫃屋咖啡廳，工業賽博氛圍濃厚，極適合拍質感大片。"
          },
          {
            id: "d6-r3",
            time: "19:30",
            title: "長寧區韓式汗蒸修復｜紐斯洗浴（天山路）或 舒騰 SPA",
            subtitle: "太倉滑雪＋一日雙展步數後的終極放鬆。",
            tags: ["spa"],
            accent: "#10B981",
            tips: "泡湯與按摩後返回全季酒店，預先將所有鋰電池與行動電源移入隨身登機包。"
          }
        ]
      }
    },
    {
      day: 7,
      date: "01/29",
      weekday: "五",
      shortTag: "從容返台",
      accent: "#0EA5E9",
      title: "Day 7｜從容返台（PVG 12:05 起飛）",
      summary: "嚴守 08:30 退房出發鐵律！所有鋰電池與行動電源 100% 放入隨身登機包，地鐵 2 號線直達浦東機場返台。",
      stay: "返程回台",
      isDynamic: false,
      items: [
        {
          id: "d7-1",
          time: "07:30",
          title: "最後打包＆鋰電池安檢鐵律清點",
          subtitle: "確認所有相機電池、無人機電池與行動電源皆在「隨身登機包」。",
          tags: ["transit"],
          accent: "#DC2626",
          isPriority: true,
          alert: "嚴禁託運：Action 6、Pocket 4P、DJI Flip 電池與行動電源必須全數隨身攜帶上機，並檢查行動電源標示清晰未破損。",
          details: [
            "確認台胞證、台灣身分證與證券辦事文件隨身攜帶。",
            "檢查飯店抽屜、浴室與充電插座，避免遺漏充電器或護目鏡。"
          ]
        },
        {
          id: "d7-2",
          time: "08:30 Sharp",
          title: "退房出發 ➔ 順路買早餐 ➔ 地鐵 2 號線直達 PVG",
          subtitle: "車程約 65 分鐘，穩健抵達機場免慌張。",
          tags: ["transit"],
          accent: "#0EA5E9",
          transit: "江蘇路站（地鐵 2 號線往浦東國際機場方向）→ <strong>10:00 前抵達 PVG</strong>（早班機需注意廣蘭路或直達班次資訊）。"
        },
        {
          id: "d7-3",
          time: "10:00 – 12:05",
          title: "辦理報到、安檢與登機返台",
          subtitle: "預留 2 小時充裕時間完成託運與安檢，滿載雪景與大片凱旋。",
          tags: ["transit"],
          accent: "#10B981",
          tips: "大陸機場鋰電池與雨傘、打火機檢查嚴格，過安檢前先將筆電、行動電源、相機包單獨取出受檢。"
        }
      ]
    }
  ],

  checklists: {
    mission: {
      title: "東海證券必帶證件",
      short: "證券證件",
      calloutClass: "callout-crimson",
      callout: "<strong>Day 3（01/25 週一）09:30 前抵達東海證券（上海營業部）。</strong> 以下四項正本務必於 01/24 晚間 21:00 逐一確認，缺一不可！",
      items: [
        { id: "m-1", title: "台胞證正本（有效期限內）", note: "臨櫃開戶／資料更新第一身分核驗證件", badge: "必帶", badgeClass: "badge-crimson" },
        { id: "m-2", title: "台灣身分證正本", note: "供營業部備查與輔助身分核對", badge: "必帶", badgeClass: "badge-crimson" },
        { id: "m-3", title: "大陸手機 SIM 卡（確認有訊號）", note: "確保可即時接收簡訊驗證碼與外撥語音", badge: "必帶", badgeClass: "badge-gold" },
        { id: "m-4", title: "大陸銀行卡正本", note: "確認卡片正常可用、未凍結且記得提款／轉帳密碼", badge: "必帶", badgeClass: "badge-gold" }
      ]
    },
    ski: {
      title: "自備 vs. 租借滑雪裝備",
      short: "滑雪裝備",
      calloutClass: "callout-amber",
      callout: "<strong>雙板免護具提醒：</strong>本次為<strong>雙板滑雪（Ski）</strong>，<strong>不需要防摔屁墊（NO butt pads needed）</strong>！以下為個人貼身衛生必備自備清單；雪服與雪盔於安吉現場租借即可。",
      items: [
        { id: "s-1", title: "防水五指滑雪手套", note: "雪場通常不提供租借或衛生不佳，務必自備防水且保暖款", badge: "自備必帶", badgeClass: "badge-cyan" },
        { id: "s-2", title: "及膝厚滑雪長襪（2 雙）", note: "覆蓋小腿避免被雪靴磨破皮；勿穿短襪或普通棉襪", badge: "自備必帶", badgeClass: "badge-cyan" },
        { id: "s-3", title: "速乾排汗保暖內層（上＋下）", note: "嚴禁純棉！流汗停下來會迅速失溫", badge: "自備必帶", badgeClass: "badge-cyan" },
        { id: "s-4", title: "頭套面罩（Balaclava）／脖圍 ＋ 無簷毛帽", note: "防山頂強風吹臉與保暖耳部，無簷毛帽可塞入雪盔內", badge: "自備", badgeClass: "badge-slate" },
        { id: "s-5", title: "防霧滑雪護目鏡", note: "防強風、紫外線雪盲與室內／室外溫差起霧", badge: "自備", badgeClass: "badge-slate" },
        { id: "s-6", title: "DJI Osmo Action 6 ＋ 胸帶／磁吸底座", note: "第一人稱滑行大片主力，備用電池貼身內袋保溫", badge: "拍攝", badgeClass: "badge-violet" }
      ],
      rentals: [
        { name: "滑雪服套裝（外套＋雪褲）", note: "安吉現場租借（太倉門票已內含）", price: "¥50–75" },
        { name: "滑雪安全頭盔", note: "安吉現場租借（太倉門票已內含）", price: "¥25" },
        { name: "雙板雪具（雪板・雪靴・雪杖）", note: "依當日購票套票確認內含項目", price: "套票內含" },
        { name: "防摔屁墊（護臀）", note: "雙板滑雪不需要！省錢省空間", price: "免租 NO NEED" }
      ]
    },
    bookings: {
      title: "高鐵搶票鬧鐘與行前預訂",
      short: "搶票與預訂",
      calloutClass: "",
      callout: "<strong>高鐵搶票雙鬧鐘：</strong>大陸高鐵提前 15 天開搶！務必於 <strong>2027/01/13</strong> 搶去程 09:56 班次、<strong>2027/01/14</strong> 搶回程 16:09 班次。",
      items: [
        { id: "b-1", title: "取消舊版全季 6 晚連住訂單", note: "原金額 ¥2,054.75，調整為 4+1+1 分段架構", badge: "優先", badgeClass: "badge-crimson" },
        { id: "b-2", title: "預訂安吉「墅野印象」美宿（01/27 晚）", note: "補貼價 ¥215+（含地暖＋雙早＋下午茶），確認 01/25 12:00 前可免費取消", badge: "住宿", badgeClass: "badge-cyan" },
        { id: "b-3", title: "私訊民宿老闆預約 01/28 14:15 專車", note: "確認直達安吉高鐵站車程與費用（約 ¥60+／65 分鐘）", badge: "接駁", badgeClass: "badge-amber" },
        { id: "b-4", title: "鬧鐘 2027/01/13：搶去程高鐵 G1978/G1979", note: "09:56 上海虹橋 ➔ 11:25 安吉站", badge: "01/13", badgeClass: "badge-gold" },
        { id: "b-5", title: "鬧鐘 2027/01/14：搶回程高鐵 G3241", note: "16:09 安吉站 ➔ 17:42 上海南站", badge: "01/14", badgeClass: "badge-gold" },
        { id: "b-6", title: "預約上海科技館（01/26 下午）", note: "微信公眾號實名預約（週一閉館，週二正常開放）", badge: "展覽", badgeClass: "badge-violet" },
        { id: "b-7", title: "動態購買單日滑雪門票", note: "待 01/25 12:00 看完天氣預報後再下單（避免雨天浪費）", badge: "01/25後", badgeClass: "badge-cyan" },
        { id: "b-8", title: "完成 DJI Flip UOM App 實名與適飛報備", note: "僅供 Day 2 奉賢「上海之魚」合法航拍使用", badge: "航拍", badgeClass: "badge-amber" }
      ]
    },
    battery: {
      title: "鋰電池隨身攜帶與航拍安檢",
      short: "電池與安檢",
      calloutClass: "callout-crimson",
      callout: "<strong>航空安檢硬規定：</strong>所有鋰離子電池、無人機電池與行動電源 <strong>100% 必須放入隨身登機包</strong>，嚴禁放入託運行李箱！",
      items: [
        { id: "l-1", title: "行動電源全數放入隨身包", note: "檢查外殼額定容量（Wh）清晰無磨損、無膨脹變形（符合 3C / 航司規範）", badge: "嚴禁託運", badgeClass: "badge-crimson" },
        { id: "l-2", title: "DJI Flip 智慧電池隨身攜帶（含保護罩／防爆袋）", note: "電極絕緣保護，且確認 Day 2 後與機身妥善管理", badge: "隨身", badgeClass: "badge-amber" },
        { id: "l-3", title: "DJI Osmo Action 6 備用電池貼身保溫", note: "高山低溫耗電倍增，將備用電池放進內層拉鍊口袋", badge: "保暖", badgeClass: "badge-cyan" },
        { id: "l-4", title: "DJI Osmo Pocket 4P 與充電盒隨身攜帶", note: "含內建鋰電池之相機本體一律放隨身攝影包", badge: "隨身", badgeClass: "badge-violet" },
        { id: "l-5", title: "Day 7 退房前再次核對隨身包（07:30）", note: "確認大行李箱內零鋰電池、零行動電源，加速 PVG 安檢通關", badge: "01/29", badgeClass: "badge-emerald" }
      ]
    }
  }
};
