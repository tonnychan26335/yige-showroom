'use strict';
const workGroups = [
  {
    "id": "applied",
    "title": "落地项目",
    "note": "可以试操作、看实机片段或试听的项目。",
    "items": [
      {
        "id": "project-relay-workbench",
        "title": "Relay Workbench｜本地创作接力工作台",
        "note": "原生 Windows 桌面应用的开源预览。用 5 秒合成样片演示分工、定向交接、音频与配乐并行、人工验收和本地导出。默认不调用外部模型、不自动发布；真实创作素材不随示例分发。",
        "type": "web",
        "url": "https://github.com/tonnychan26335/relay-workbench",
        "image": "art/relay-workbench-preview.svg",
        "action": "查看 GitHub 源码"
      },
      {
        "id": "project-minimax-witness",
        "title": "MiniMax H3 本地部署｜《见证人》",
        "note": "Codex × 本地 MiniMax H3 的原创样片。个人独立打磨，从分镜、生成到配音和混音，本地生成与后期无按次费用。",
        "type": "web",
        "url": "demos/witness-workflow.html",
        "image": "video/the-witness.png",
        "action": "看成片与完整工作流"
      },
      {
        "id": "project-leads-demo",
        "title": "找客工作台",
        "note": "原工作台实机截图，使用演示线索，展示筛选、需求证据和跟进状态。",
        "type": "art",
        "cls": "photo",
        "image": "art/lead-workbench-live.jpg",
        "action": "看实机线索页",
        "extra": [
          "art/lead-workbench-overview.jpg",
          "看工作台总览"
        ]
      },
      {
        "id": "project-tree-demo",
        "mobile": true,
        "title": "一棵电子圣诞树，拆开后把照片变成星海",
        "originalTitle": "电子圣诞树｜照片星海",
        "note": "最新版完整演示，包含粒子树、礼盒、星光信封与照片展开。",
        "type": "video",
        "url": "video/christmas-photo-galaxy.mp4",
        "image": "video/christmas-photo-galaxy.jpg"
      },
      {
        "id": "project-stock-demo",
        "title": "股票工作台｜A 股研究台",
        "note": "Claude 版。2026 年 12 月 2 日的实机截图，含今日复盘、板块涨跌与异动、盘中策略和桌面提醒。",
        "type": "art",
        "cls": "photo",
        "image": "art/stock-live-today.png",
        "action": "看实机截图",
        "gallery": [
          {
            "label": "今日",
            "image": "art/stock-live-today.png"
          },
          {
            "label": "板块",
            "image": "art/stock-live-sectors.png"
          },
          {
            "label": "盘中策略",
            "image": "art/stock-live-intraday.png"
          },
          {
            "label": "桌面提醒",
            "image": "art/stock-live-alert.png"
          }
        ]
      },
      {
        "id": "project-suno-song-workflow",
        "title": "Suno 作歌｜《请证明你是你》",
        "note": "从一段经历写到歌词、曲风和副歌，再把发声节奏剪成歌词 MV。可直接试听原歌。",
        "type": "web",
        "url": "demos/suno-song-workflow.html",
        "image": "video/xiaochen-claude-song.png",
        "action": "试听并看作歌过程"
      },
      {
        "id": "project-voice-demo",
        "title": "克隆配音技术",
        "note": "对比本人原声和同一音色的 AI 配音样片。",
        "type": "web",
        "url": "demos/voice-studio.html",
        "image": "art/preview-voice.jpg",
        "action": "试听两段"
      }
    ]
  },
  {
    "id": "interactive",
    "title": "网站交互设计",
    "note": "《倒放一场雨》Rain in Reverse：能亲手倒放时间的三维互动电影。在线体验 <a href=\"https://tonnychan26335.github.io/yige-showroom/demos/rain-in-reverse.html\" target=\"_blank\" rel=\"noopener\">tonnychan26335.github.io/yige-showroom/demos/rain-in-reverse.html</a>",
    "credit": "创意方向、互动玩法、审片与返修由本人把关，场景、交互和音画借助 AI 以 Three.js 代码实现。",
    "items": [
      {
        "id": "interactive-rain-in-reverse",
        "title": "倒放一场雨｜互动电影网页",
        "note": "凌晨 2:17，末班车沉了。在车窗上敲出节奏，向左拖动让雨升回夜空、整座城退回 42 秒前，再跟着红衣人走进钟面。无旁白，结尾会用你敲过的节奏回应你。电脑横屏、戴耳机体验更好。",
        "type": "web",
        "url": "demos/rain-in-reverse.html",
        "image": "video/rain-in-reverse.jpg",
        "action": "打开互动电影",
        "extra": [
          "demos/rain-in-reverse-mobile.html",
          "打开手机版"
        ]
      },
      {
        "id": "video-rain-in-reverse-trailer-30s",
        "title": "倒放一场雨｜宣发片 30 秒版",
        "originalTitle": "Rain in Reverse 短预告",
        "note": "整座城都在倒退，为什么只有他在往前走？30 秒短预告，镜头从三维场景逐帧渲染。",
        "type": "video",
        "image": "video/rain-in-reverse-trailer-30s.jpg",
        "url": "video/rain-in-reverse-trailer-30s.mp4",
        "credit": "无旁白，实录雨声与配乐；网页播放为 1080p 压缩版。"
      },
      {
        "id": "video-rain-in-reverse-trailer-long",
        "title": "倒放一场雨｜宣发片长版",
        "originalTitle": "Rain in Reverse 长预告",
        "note": "约 1 分 31 秒长预告：敲窗、时间倒流、碎玻璃飞回窗框、出租车落回地面，交代完整悬念。",
        "type": "video",
        "image": "video/rain-in-reverse-trailer-long.jpg",
        "url": "video/rain-in-reverse-trailer-long.mp4",
        "credit": "无旁白，实录雨声与配乐；网页播放为 1080p 压缩版。"
      }
    ]
  },
  {
    "id": "web",
    "title": "网站",
    "note": "每个都可以直接试用。",
    "items": [
      {
        "id": "web-plant-climate-station",
        "title": "植间气候站",
        "note": "植物养护仪表盘。切换盆栽、日期和趋势指标，观察光照、湿度与生长曲线。读数为模拟数据。",
        "type": "web",
        "url": "demos/plant-climate-station.html",
        "image": "art/preview-plant-climate-station.jpg",
        "action": "体验植物仪表盘"
      },
      {
        "id": "web-tidal-specimen",
        "title": "潮汐标本室",
        "note": "旋转玻璃标本、切换 26 个潮名，也可用编号抽取可重复的摄影方案。",
        "type": "web",
        "url": "demos/tidal-specimen.html",
        "image": "art/preview-tidal-specimen.jpg",
        "action": "体验潮汐标本"
      },
      {
        "id": "web-refraction-room",
        "title": "折射室",
        "note": "在浏览器里旋转几何体、切换材质和光线。支持拖动与键盘。",
        "type": "web",
        "url": "demos/refraction-room.html",
        "image": "art/preview-refraction-room.jpg",
        "action": "体验 3D 材质"
      },
      {
        "id": "web-motion-recipes",
        "title": "动效配方｜五种交互实操",
        "note": "分别试滚动镜头、指针追光、开关反馈、Anime.js 回弹和流光描边。",
        "type": "web",
        "url": "demos/motion-recipes.html",
        "image": "art/preview-motion-recipes.jpg",
        "action": "试五种动效"
      },
      {
        "id": "web-night-beacon",
        "title": "夜航信标｜分层动效网站",
        "note": "切换海岸的晨昏、重播灯塔开场，点击节点查看进湾路线。",
        "type": "web",
        "url": "demos/night-beacon.html",
        "image": "art/preview-night-beacon.jpg",
        "action": "体验航标页"
      },
      {
        "id": "web-motion-exhibit",
        "title": "材质之间｜网页动效展览",
        "note": "滚动联动首屏。用按钮、方向键或拖动切换海报材质。",
        "image": "art/preview-motion.jpg",
        "url": "demos/motion-exhibit.html",
        "type": "web",
        "action": "体验动效"
      },
      {
        "id": "web-tide-coffee",
        "title": "栖潮咖啡",
        "note": "品牌落地页，从豆单到冲煮说明。",
        "image": "art/preview-coffee.jpg",
        "url": "demos/tide-coffee.html",
        "type": "web",
        "ref": "ref-astro"
      },
      {
        "id": "web-tidal-notes",
        "title": "潮汐笔记",
        "note": "编辑式博客，可按主题筛选并阅读正文。",
        "image": "art/preview-notes.jpg",
        "url": "demos/tidal-notes.html",
        "type": "web",
        "ref": "ref-blog"
      },
      {
        "id": "web-small-store",
        "title": "一格小卖部",
        "note": "原创商品目录，支持分类、体验清单和数量调整。",
        "image": "art/preview-shop.jpg",
        "url": "demos/small-store.html",
        "type": "web",
        "ref": "ref-store"
      },
      {
        "id": "web-lighthouse-stock",
        "title": "灯塔库存",
        "note": "深色库存控制台，可搜索、筛选、排序和模拟补货。",
        "image": "art/preview-warehouse.jpg",
        "url": "demos/lighthouse-stock.html",
        "type": "web",
        "ref": "ref-admin"
      },
      {
        "id": "web-coast-photo",
        "title": "沿岸影像社",
        "note": "切换活动风格、展开日程并体验报名。",
        "image": "art/preview-coast.jpg",
        "url": "demos/coast-photo.html",
        "type": "web",
        "ref": "ref-web-presets"
      },
      {
        "id": "web-cape-gt",
        "title": "岬光 GT 官网",
        "note": "原创概念车型发布页，可切换外观色调。",
        "image": "art/preview-cape.jpg",
        "url": "demos/cape-gt.html",
        "type": "web",
        "ref": "ref-car"
      }
    ]
  },
  {
    "id": "ppt",
    "title": "PPT",
    "note": "可预览 PDF 或下载可编辑 PPTX。",
    "items": [
      {
        "id": "ppt-showroom-review",
        "title": "展厅改版阶段复盘",
        "note": "五页可编辑汇报。用示例数据梳理改版目标、修改依据与下一阶段安排。",
        "image": "decks/showroom-review.png",
        "url": "decks/showroom-review.pptx",
        "preview": "decks/showroom-review.pdf",
        "type": "ppt"
      },
      {
        "id": "ppt-event-review",
        "title": "沿岸影像社活动复盘",
        "note": "经营汇报，含活动对比数据、结论和下次安排。",
        "image": "decks/event-review.png",
        "url": "decks/event-review.pptx",
        "preview": "decks/event-review.pdf",
        "type": "ppt",
        "ref": "ref-ppt-report"
      },
      {
        "id": "ppt-stock-pitch",
        "title": "灯塔库存产品介绍",
        "note": "功能介绍、库存状态表与使用流程。",
        "image": "decks/stock-pitch.png",
        "url": "decks/stock-pitch.pptx",
        "preview": "decks/stock-pitch.pdf",
        "type": "ppt",
        "ref": "ref-ppt-presentation"
      },
      {
        "id": "ppt-window-sea",
        "title": "窗与海",
        "note": "编辑式摄影作品集，使用街灯、果园和柔雾原图。",
        "image": "decks/window-sea.png",
        "url": "decks/window-sea.pptx",
        "preview": "decks/window-sea.pdf",
        "type": "ppt",
        "ref": "ref-ppt-editorial"
      },
      {
        "id": "ppt-theme-variations",
        "title": "一段旋律的四种变化",
        "note": "音乐主题讲解，包含自编乐句和变奏对照。",
        "image": "decks/theme-variations.png",
        "url": "decks/theme-variations.pptx",
        "preview": "decks/theme-variations.pdf",
        "type": "ppt",
        "ref": "ref-ppt-bach"
      },
      {
        "id": "ppt-cape-gt",
        "title": "岬光 GT 产品提案",
        "note": "概念车发布提案，展示场景、产品图和外观方案。",
        "image": "decks/cape-gt.png",
        "url": "decks/cape-gt.pptx",
        "preview": "decks/cape-gt.pdf",
        "type": "ppt",
        "ref": "ref-ppt-ev"
      },
      {
        "id": "ppt-cargo-story",
        "title": "从包裹到标准箱",
        "note": "专题报告，呈现装箱、运输与收货的核对方式。",
        "image": "decks/cargo-story.png",
        "url": "decks/cargo-story.pptx",
        "preview": "decks/cargo-story.pdf",
        "type": "ppt",
        "ref": "ref-ppt-container"
      },
      {
        "id": "ppt-offline-notes",
        "title": "离线笔记的数据结构",
        "note": "技术演讲样稿，包含字段设计和同步冲突说明。",
        "image": "decks/offline-notes.png",
        "url": "decks/offline-notes.pptx",
        "preview": "decks/offline-notes.pdf",
        "type": "ppt",
        "ref": "ref-ppt-sqlite"
      }
    ]
  },
  {
    "id": "art-trends",
    "title": "海报与插画新作",
    "note": "浏览原图，查看字体、材质和画面细节。",
    "items": [
      {
        "id": "badminton-campaign",
        "title": "BADMINTON · 羽毛球广告",
        "note": "墨绿影棚、巨型羽毛球装置与运动时装。",
        "image": "art/badminton-campaign.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "dunhuang-in-motion",
        "title": "敦煌乐舞",
        "note": "矿物色工笔插画与嵌进画面的金色大字。",
        "image": "art/dunhuang-in-motion.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "sound-of-celadon",
        "title": "青釉有声",
        "note": "青釉陶瓷与实验汉字交织的虚构展览海报。",
        "image": "art/sound-of-celadon.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "cape-in-bricks",
        "title": "海岬公路 · 积木微缩",
        "note": "上图用岬光 GT 原画面，下图将车辆、海岸与公路重建为微型积木。",
        "image": "art/cape-in-bricks.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "cape-in-paper",
        "title": "海岬公路 · 分层纸雕",
        "note": "同一场景的云形开窗与分层纸景。",
        "image": "art/cape-in-paper.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "ice-and-pencil",
        "title": "冰里有光",
        "note": "真实冰廊的折射与彩铅人物、猫咪叠合。",
        "image": "art/ice-and-pencil.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "coastline-afterglow",
        "title": "COASTLINE AFTERGLOW · 游戏风角色海报",
        "note": "原创角色加载画面，右下角保留原图对比。",
        "image": "art/coastline-afterglow.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "four-book-worlds",
        "title": "四本名著 · 编辑插画",
        "note": "《爱丽丝梦游仙境》《白鲸》《傲慢与偏见》《西游记》的四格微缩插画。",
        "image": "art/four-book-worlds.jpg",
        "type": "art",
        "cls": "feature-art"
      },
      {
        "id": "wind-passes",
        "title": "Wind Passes Silently · 新中式封面",
        "note": "晨光、竹影和珍珠白丝衣的时装封面。",
        "image": "art/wind-passes.jpg",
        "type": "art",
        "cls": "feature-art"
      }
    ]
  },
  {
    "id": "poster",
    "title": "海报与封面",
    "items": [
      {
        "id": "poster-guangzhou",
        "title": "广州吃货暴走地图",
        "note": "原创手绘插画，用骑楼、珠江和六道粤式美食串联城市。",
        "image": "art/guangzhou-map.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-map"
      },
      {
        "id": "poster-spring",
        "title": "鹭岛春潮",
        "note": "厦门春日漫游海报，海岸、骑楼和暖橙轮渡。",
        "image": "art/spring.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-city"
      },
      {
        "id": "poster-architecture",
        "title": "岸线建筑档案",
        "note": "建筑主题海报，以码头、仓库和灯塔组织版面。",
        "image": "art/architecture-person.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-architect"
      },
      {
        "id": "poster-library",
        "title": "潮汐图书馆",
        "note": "虚构公共图书馆概念展板，含区位、流线、剖面和立面。",
        "image": "art/architecture-board.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-board"
      },
      {
        "id": "poster-events",
        "title": "课后声场",
        "note": "音乐活动海报，唱片做主视觉，突出时间地点。",
        "image": "art/events-poster.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-event-design"
      },
      {
        "id": "poster-verelle",
        "title": "VERELLE 冬季刊",
        "note": "虚构时装刊封面，玫瑰温室、冬装与刊名排版。",
        "image": "art/verelle-winter.png",
        "type": "art",
        "cls": "poster"
      },
      {
        "id": "poster-campus",
        "title": "摄影社招新",
        "note": "校园活动海报，把招募对象、活动信息和报名集中展示。",
        "image": "art/campus-poster.png",
        "type": "art",
        "cls": "poster"
      }
    ]
  },
  {
    "id": "design",
    "title": "产品视觉",
    "items": [
      {
        "id": "design-rain-photo-cards",
        "galleryLabel": "切换原图对照",
        "title": "雨夜摄影图卡",
        "note": "三张竖版图卡，用同一场景讲冷暖调色、反射和拍摄清单。",
        "type": "art",
        "cls": "photo",
        "image": "art/rain-photo-cards-cover.jpg",
        "action": "查看原图对照",
        "gallery": [
          {
            "label": "封面",
            "image": "art/rain-photo-cards-cover.jpg"
          },
          {
            "label": "冷暖对照",
            "image": "art/rain-photo-cards-contrast.jpg"
          },
          {
            "label": "拍法清单",
            "image": "art/rain-photo-cards-checklist.jpg"
          }
        ]
      },
      {
        "id": "design-coffee",
        "title": "栖潮咖啡品牌视觉",
        "note": "原创标识、四色配色、两款包装和品牌物料效果图。",
        "image": "art/coffee-system.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-brand-system"
      },
      {
        "id": "design-relics",
        "title": "云海遗迹卡面",
        "note": "五款古典纹样卡面概念，统一版式，中心留出角色图空间。",
        "image": "art/cards.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-card"
      },
      {
        "id": "design-identity",
        "title": "品牌标识与名片",
        "note": "钴蓝极简标识设计，适合名片与轻量品牌物料。",
        "image": "art/brand-card.png",
        "type": "art",
        "cls": "poster",
        "ref": "ref-identity"
      },
      {
        "id": "design-brochure",
        "title": "空间折线宣传册",
        "note": "建筑主题宣传册，可打开完整四页。",
        "image": "art/brochure.jpg",
        "type": "art",
        "cls": "poster",
        "ref": "ref-brochure",
        "extra": [
          "decks/space-lines.pdf",
          "查看宣传册 PDF"
        ]
      },
      {
        "id": "design-tea",
        "title": "醒月乌龙茶",
        "note": "茶叶包装陈列效果，附正背面印刷内容的设计示例。",
        "image": "art/tea-packaging.jpg",
        "type": "art",
        "cls": "poster",
        "ref": "ref-packaging",
        "extra": [
          "art/packaging-art.png",
          "查看包装正背面"
        ]
      },
      {
        "id": "design-model",
        "title": "单图转简易 3D",
        "note": "小物轮廓转成立体模型的展示样例。",
        "image": "art/model.png",
        "type": "art",
        "cls": "poster",
        "extra": [
          "art/cloud-model.glb",
          "打开 GLB 模型"
        ]
      },
      {
        "id": "design-toy",
        "title": "搪胶挂件概念",
        "note": "角色特征转成玩偶形态的周边概念。",
        "image": "art/pin.jpg",
        "type": "art",
        "cls": "poster"
      }
    ]
  },
  {
    "id": "photo",
    "title": "写真与分镜",
    "items": [
      {
        "id": "photo-rain-station-color",
        "galleryLabel": "切换原图对照",
        "title": "雨夜车站的冷暖调色",
        "note": "同一张原创雨夜场景做暖胶片和冷夜景两版，保留车站灯光与地面反射。",
        "type": "art",
        "cls": "photo",
        "image": "art/rain-station-color-study.jpg",
        "action": "查看原图对照",
        "gallery": [
          {
            "label": "总览",
            "image": "art/rain-station-color-study.jpg"
          },
          {
            "label": "原图",
            "image": "art/rain-station-original.jpg"
          },
          {
            "label": "暖胶片",
            "image": "art/rain-station-warm.jpg"
          },
          {
            "label": "冷夜景",
            "image": "art/rain-station-cool.jpg"
          }
        ]
      },
      {
        "id": "photo-six-camera-looks",
        "galleryLabel": "切换原图对照",
        "title": "同一画面的六种相机风格",
        "note": "一张原创底图模拟口袋 CCD、宝丽来和四种胶片，查看颗粒与色调的差别。",
        "type": "art",
        "cls": "photo",
        "image": "art/six-camera-looks.jpg",
        "action": "查看原图对照",
        "gallery": [
          {
            "label": "总览",
            "image": "art/six-camera-looks.jpg"
          },
          {
            "label": "口袋 CCD",
            "image": "art/camera-look-ccd.jpg"
          },
          {
            "label": "宝丽来 600",
            "image": "art/camera-look-polaroid.jpg"
          },
          {
            "label": "Pro 400H",
            "image": "art/camera-look-400h.jpg"
          },
          {
            "label": "Portra 400",
            "image": "art/camera-look-portra.jpg"
          },
          {
            "label": "CineStill 800T",
            "image": "art/camera-look-800t.jpg"
          },
          {
            "label": "Tri-X 400",
            "image": "art/camera-look-trix.jpg"
          }
        ]
      },
      {
        "id": "photo-neon",
        "title": "深夜洗衣店",
        "note": "35mm 街边写真，用窗玻璃的冷暖反光交代机位。",
        "image": "art/neon.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-neon"
      },
      {
        "id": "photo-nine",
        "title": "雨窗之间",
        "note": "同一位虚构人物的九格写真，变化动作和拍摄距离。",
        "image": "art/nine.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-nine"
      },
      {
        "id": "photo-study",
        "title": "窗纸与药草",
        "note": "旧屋窗光写真，镜头拍她在桌边把药草扎成一束。",
        "image": "art/study.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-old-room"
      },
      {
        "id": "photo-field",
        "title": "河边的花",
        "note": "夏日草间写真，近处的芦草和手里的小花连接前中景。",
        "image": "art/field.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-field"
      },
      {
        "id": "photo-orchard",
        "title": "温室里剥橙子",
        "note": "从枝叶间俯拍，橙子、手与斑驳光落在同一画面。",
        "image": "art/orchard.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-orchard"
      },
      {
        "id": "photo-orchid",
        "title": "茶花落瓶",
        "note": "柔雾肖像，花、脸和手背使用一侧的自然光关系。",
        "image": "art/orchid.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-orchid"
      },
      {
        "id": "photo-story",
        "title": "灯塔的最后一束光",
        "note": "十二格故事分镜，按灯塔看守人修灯的动作顺序展开。",
        "image": "art/storyboard.png",
        "type": "art",
        "cls": "photo",
        "ref": "ref-storyboard"
      }
    ]
  },
  {
    "id": "kits",
    "title": "教程与素材",
    "note": "从任务、素材到交付的实操小课与制作参考。",
    "items": [
      {
        "id": "kit-01",
        "title": "AI 会议纪要实操",
        "note": "把零散会议素材整理成要点、行动项和待核对问题。",
        "image": "art/course-01.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "会议纪要"
      },
      {
        "id": "kit-02",
        "title": "本地 AI 工作区实操",
        "note": "从本地文件开始组织任务和交付结果。",
        "image": "art/course-02.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "本地 AI 工作区"
      },
      {
        "id": "kit-03",
        "title": "AI 项目知识库实操",
        "note": "搭建能追溯来源的项目资料库。",
        "image": "art/course-03.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "项目知识库"
      },
      {
        "id": "kit-04",
        "title": "AI 表格经营小报实操",
        "note": "把业务表格整理成可以复核的数据简报。",
        "image": "art/course-04.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "表格经营小报"
      },
      {
        "id": "kit-05",
        "title": "提示词实操小课",
        "note": "把模糊要求转换为可验收任务。",
        "image": "art/course-05.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "提示词实操"
      },
      {
        "id": "kit-06",
        "title": "剪映实操小课",
        "note": "按步骤剪出一条竖屏口播。",
        "image": "art/course-06.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "剪映实操"
      },
      {
        "id": "kit-07",
        "title": "手机摄影实操小课",
        "note": "用构图、机位与用光让人像和景物更自然。",
        "image": "art/course-07.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "手机摄影"
      },
      {
        "id": "kit-08",
        "title": "拼豆图纸",
        "note": "示例含逐格图、配色和备料参考。",
        "image": "art/kit-08.jpg",
        "type": "art",
        "cls": "poster"
      },
      {
        "id": "kit-11",
        "title": "产品包装实操小课",
        "note": "把产品事实整理成包装信息和商品话术。",
        "image": "art/course-11.jpg",
        "type": "art",
        "cls": "course-art",
        "cover": "产品包装"
      },
      {
        "id": "kit-19",
        "title": "Vibe 剪辑风格技能包",
        "note": "知识口播、产品展示和活动快剪的风格参考与制作清单。",
        "image": "art/kit-19.jpg",
        "type": "art",
        "cls": "poster",
        "extra": [
          "art/vibe-product.jpg",
          "看产品展示版式"
        ]
      }
    ]
  }
];
const videoGroups = [
  {
    "id": "project-famous-paintings",
    "title": "名画里的故事",
    "note": "从一幅名画的真实背景出发，接一个想象的短故事。",
    "credit": "选题、稿件、审片与返修由本人把关；旁白为克隆音色，画面由 AI 辅助制作，配乐为代码合成的原创曲。",
    "items": [
      {
        "id": "video-starry-night-lamp",
        "title": "《星月夜》里，有一盏灯在等人回家｜留一盏灯",
        "originalTitle": "留一盏灯｜星月夜",
        "note": "90 秒竖屏旁白短片。前半段讲梵高画《星月夜》的真事，从“我常想”开始是一个想象的晚归故事，结尾回到原画。",
        "type": "video",
        "image": "video/starry-night-lamp.jpg",
        "url": "video/starry-night-lamp.mp4"
      }
    ]
  },
  {
    "id": "project-minimax-local",
    "title": "MiniMax 本地部署",
    "note": "使用 Codex 和本地 MiniMax H3 制作的原创样片。",
    "items": [
      {
        "id": "video-the-witness",
        "mobile": true,
        "title": "见证人｜The Witness",
        "bilibili": "BV1DqkBzSE9o",
        "note": "Codex × MiniMax H3 本地部署。个人独立打磨的 30 秒原创样片，本地生成与后期免费，无按次 API 费用。",
        "type": "video",
        "image": "video/the-witness.png",
        "url": "video/the-witness.mp4?v=original-cut",
        "extra": ["demos/witness-workflow.html", "看完整工作流"],
        "credit": "从故事、人物与暗光关键帧，到本地生成、剪辑、配音和混音，完整走了一遍。"
      }
    ]
  },
  {
    "id": "project-claude",
    "title": "Claude 创作样片",
    "note": "纸偶短剧与角色动画",
    "items": [
      {
        "id": "video-claude-paper",
        "mobile": true,
        "title": "这口气，今天非得通了不可｜纸偶短片《该通就通》",
        "originalTitle": "该通就通",
        "bilibili": "BV1YYkBzpEus",
        "note": "纸偶动作、节奏和旁白。",
        "image": "video/claude-paper.png",
        "url": "video/claude-paper.mp4",
        "type": "video"
      },
      {
        "id": "video-claude-toilet",
        "mobile": true,
        "title": "马桶都不会内耗，我怎么还在反复想？｜纸偶短片",
        "originalTitle": "马桶不会内耗",
        "bilibili": "BV1YYkBzpEGL",
        "note": "抽象文案与日常场景。",
        "image": "video/claude-toilet.png",
        "url": "video/claude-toilet.mp4",
        "type": "video"
      },
      {
        "id": "video-claude-aunt",
        "mobile": true,
        "title": "「你唔系缺爱」｜慢慢姨用粤语讲透这件事",
        "originalTitle": "慢慢姨｜你唔系缺爱",
        "bilibili": "BV1YYkBzpEML",
        "note": "角色动画与粤语对白。",
        "image": "video/claude-aunt.png",
        "url": "video/claude-aunt.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-dark",
    "title": "反重力｜暗黑剧场寓言",
    "note": "连续剧场动效",
    "items": [
      {
        "id": "video-dark-anxiety",
        "mobile": true,
        "title": "焦虑一上台，脑子里就全是警报｜暗黑剧场寓言",
        "originalTitle": "焦虑",
        "bilibili": "BV1UckBz5Eno",
        "note": "从心理主题进入暗色剧场。",
        "image": "video/dark-anxiety.png",
        "url": "video/dark-anxiety.mp4",
        "type": "video"
      },
      {
        "id": "video-dark-delay",
        "mobile": true,
        "title": "「等一下再做」，怎么就等成了明天？｜暗黑剧场",
        "originalTitle": "拖延",
        "bilibili": "BV1UckBz5EYi",
        "note": "用画面和字幕推动短篇节奏。",
        "image": "video/dark-delay.png",
        "url": "video/dark-delay.mp4",
        "type": "video"
      },
      {
        "id": "video-dark-obsession",
        "mobile": true,
        "title": "越想抓住，越走不出去｜暗黑剧场《执念》",
        "originalTitle": "执念",
        "bilibili": "BV1UckBz5EKz",
        "note": "暗金色画面的连续动效。",
        "image": "video/dark-obsession.png",
        "url": "video/dark-obsession.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-axin",
    "title": "阿信的 AI 世界",
    "note": "真人出镜口播与主题实操。",
    "items": [
      {
        "id": "video-axin-ask-ai",
        "mobile": true,
        "title": "别只问 AI「怎么做」，把问题改成一条能执行的任务",
        "originalTitle": "别再这样问 AI 了",
        "bilibili": "BV1UckBz5EFG",
        "note": "第十六期。用真人口播解释怎样给 AI 一个可执行的问题。",
        "type": "video",
        "image": "video/axin-ask-ai.jpg",
        "url": "video/axin-ask-ai.mp4"
      },
      {
        "id": "video-axin-build-web",
        "mobile": true,
        "title": "一句话做出网页？我把它真的跑了一遍｜阿信的 AI 日记",
        "originalTitle": "一句话让 AI 做个网页",
        "bilibili": "BV1UckBz5Eui",
        "note": "第十七期。真人口播结合网页制作演示。",
        "type": "video",
        "image": "video/axin-build-web.jpg",
        "url": "video/axin-build-web.mp4"
      }
    ]
  },
  {
    "id": "project-xiaochen",
    "title": "小陈老师系列",
    "note": "Q 版角色与图解动画",
    "items": [
      {
        "id": "video-xiaochen-claude-song",
        "mobile": true,
        "title": "Claude 封号第一天，我把申诉写成了一首歌｜原创 MV",
        "originalTitle": "Claude 账号被封的第一天，我写了首歌",
        "bilibili": "BV1mckBz5E9e",
        "note": "2 分 20 秒横版歌词 MV。账号申诉写成轻快的歌，歌词用代码动画逐词卡点。",
        "type": "video",
        "image": "video/xiaochen-claude-song.png",
        "url": "video/xiaochen-claude-song.mp4",
        "credit": "选题、动画剪辑与发布由本人完成，歌曲使用 Suno 制作。",
        "extra": [
          "demos/suno-song-workflow.html",
          "看 Suno 作歌案例"
        ]
      },
      {
        "id": "video-xiaochen-02",
        "mobile": true,
        "title": "AI 一本正经地胡说怎么办？这五招能当场核对",
        "originalTitle": "AI 幻觉五招",
        "bilibili": "BV12PkBzGE1R",
        "note": "将知识点拆成动效图解。",
        "image": "video/xiaochen-02.png",
        "url": "video/xiaochen-02.mp4",
        "type": "video"
      },
      {
        "id": "video-xiaochen-03",
        "mobile": true,
        "title": "AI 画画，居然是从一团噪点里往外「擦」？",
        "originalTitle": "AI 画画其实是在擦噪点",
        "bilibili": "BV1mwkBzCE5k",
        "note": "用变化的画面解释扩散模型的去噪。",
        "image": "video/xiaochen-03.png",
        "url": "video/xiaochen-03.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-workbuddy",
    "title": "WorkBuddy 办公实战系列",
    "note": "Claude 版 · 横版实机教学",
    "items": [
      {
        "id": "video-workbuddy-01",
        "mobile": true,
        "title": "五天碎片记录，怎么一键整理成可交的周报？｜WorkBuddy 01",
        "originalTitle": "五天记录写成周报",
        "bilibili": "BV12PkBzGEvM",
        "note": "Claude 版第 1 集：整理五天记录并生成周报。",
        "image": "video/workbuddy-01.png",
        "url": "video/workbuddy-01.mp4",
        "type": "video"
      },
      {
        "id": "video-workbuddy-claude-02",
        "mobile": true,
        "title": "开完会别急着散，把随手记变成一张待办表｜WorkBuddy 02",
        "originalTitle": "会议随手记转待办表",
        "bilibili": "BV12PkBzGESc",
        "note": "Claude 版第 2 集：把会议记录转换为待办表。",
        "type": "video",
        "image": "video/workbuddy-claude-02.jpg",
        "url": "video/workbuddy-claude-02.mp4"
      },
      {
        "id": "video-workbuddy-claude-04",
        "mobile": true,
        "title": "Excel 里最难清的脏数据，交给 WorkBuddy 跑一遍｜实战 04",
        "originalTitle": "Excel 表格清洗",
        "bilibili": "BV12PkBzGEbD",
        "note": "Claude 版第 4 集：表格整理与清洗样片。",
        "type": "video",
        "image": "video/workbuddy-claude-04.jpg",
        "url": "video/workbuddy-claude-04.mp4"
      }
    ]
  },
  {
    "id": "project-2d-story",
    "title": "2D 叙事动画",
    "note": "水浒故事与历史人物，采用二维动画组织叙事。",
    "items": [
      {
        "id": "video-qin-ming",
        "mobile": true,
        "title": "外号「霹雳火」的人，是怎么上的梁山？｜秦明·2D叙事",
        "originalTitle": "上梁山档案｜秦明",
        "bilibili": "BV12PkBzGE83",
        "note": "水浒 108 好汉系列 · 秦明样片。",
        "type": "video",
        "image": "video/qin-ming.jpg",
        "url": "video/qin-ming.mp4"
      },
      {
        "id": "video-xin-qiji",
        "mobile": true,
        "title": "只记得辛弃疾写词？年轻的他还闯过敌营｜2D叙事",
        "originalTitle": "辛弃疾｜金营缚安国",
        "bilibili": "BV12PkBzGEmq",
        "note": "历史人物叙事 · 叙事男声配音试片。",
        "type": "video",
        "image": "video/xin-qiji.jpg",
        "url": "video/xin-qiji.mp4"
      }
    ]
  },
  {
    "id": "project-blender",
    "title": "脑内小剧场｜人类使用说明书",
    "note": "Blender 建模与动画",
    "items": [
      {
        "id": "video-blender-people-pleasing",
        "mobile": true,
        "title": "为什么拒绝别人，比为难自己还难？｜Blender 小剧场",
        "originalTitle": "讨好型人格",
        "bilibili": "BV1DRkqzEEU1",
        "note": "《人类使用说明书》第一集审片样片。",
        "image": "video/blender-people-pleasing.png",
        "url": "video/blender-people-pleasing.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-vibe",
    "title": "Vibe 剪辑",
    "note": "品牌短片与动态排版。",
    "items": [
      {
        "id": "video-cape-vibe",
        "mobile": true,
        "title": "沿着海岸推近，一眼看到这台概念车的灯带",
        "originalTitle": "岬光 GT｜海岸概念片",
        "note": "12 秒静音样片。从全景到灯带特写，用镜头推进和文字动效展示概念车。",
        "type": "video",
        "image": "video/cape-vibe.jpg",
        "url": "video/cape-vibe.mp4"
      }
    ]
  },
  {
    "id": "project-vibe-knowledge",
    "title": "Vibe 知识大赏",
    "note": "用动画和双语字幕讲心理学与亲密关系。",
    "credit": "选题、剪辑、成片与发布均由本人完成。",
    "items": [
      {
        "id": "video-vibe-knowledge-surplus",
        "mobile": true,
        "title": "如果眼前这条路断了，人生真的只剩一个选项吗？｜余量",
        "originalTitle": "余量｜人生不止一条路线",
        "bilibili": "BV1mwkBzCEsF",
        "note": "一段轨道断了，小电车还有几条路？竖屏动画，72 秒。",
        "type": "video",
        "image": "video/vibe-knowledge-surplus.png",
        "url": "video/vibe-knowledge-surplus.mp4"
      },
      {
        "id": "video-vibe-knowledge-no-echo",
        "mobile": true,
        "title": "明明两个人在一起，为什么比一个人还孤单？",
        "originalTitle": "没有回音｜情感漠视",
        "bilibili": "BV1TwkBzyEXe",
        "note": "两个人在一起，为什么还会觉得孤单？纪录片风，1 分 56 秒。",
        "type": "video",
        "image": "video/vibe-knowledge-no-echo.png",
        "url": "video/vibe-knowledge-no-echo.mp4"
      },
      {
        "id": "video-vibe-knowledge-bridge",
        "mobile": true,
        "title": "是喜欢，还是桥太晃？｜吊桥效应里的心跳",
        "originalTitle": "心跳｜吊桥效应",
        "bilibili": "BV1mwkBzCE4C",
        "note": "一座晃动的吊桥，怎样改变了人对心动的判断？纪录片风，1 分 56 秒。",
        "type": "video",
        "image": "video/vibe-knowledge-bridge.png",
        "url": "video/vibe-knowledge-bridge.mp4",
        "credit": "选题、剪辑、成片与发布均由本人完成。配乐为 Scott Buckley 的 Signal to Noise（CC BY 4.0），本片做了节选、交叉淡化和混音。许可与原曲见页底。"
      }
    ]
  },
  {
    "id": "project-seedance",
    "title": "Seedance 视频样片",
    "note": "短视频效果与中英文提示词。",
    "items": [
      {
        "id": "video-seedance-y2k",
        "mobile": true,
        "title": "千禧年镜头感，一段 Seedance 美妆随拍",
        "originalTitle": "Y2K 美妆随拍",
        "note": "用户提供的参考样片。可看片，也可打开提示词。",
        "type": "video",
        "image": "video/seedance-y2k.jpg",
        "url": "video/seedance-y2k.mp4",
        "extra": [
          "demos/seedance-y2k.html",
          "看提示词"
        ]
      }
    ]
  },
  {
    "id": "project-reference-films",
    "title": "参考实操｜视频小样",
    "note": "按不同的生成与剪辑流程制作的原创样片。",
    "credit": "各片的制作方式见作品说明。",
    "items": [
      {
        "id": "video-last-lighthouse",
        "mobile": true,
        "title": "浪打到最后一座灯塔，灯却还没熄｜21 秒原创短片",
        "originalTitle": "最后一座灯塔",
        "bilibili": "BV1aekBzQE3B",
        "note": "21 秒四镜短片。原创场景、合成旁白与风浪声，由 OpenMontage 完成合成。",
        "type": "video",
        "image": "video/last-lighthouse.jpg",
        "url": "video/last-lighthouse.mp4"
      },
      {
        "id": "video-pink-radio",
        "mobile": true,
        "title": "用一台粉色电台，切出三套时装｜MiniMax H3",
        "originalTitle": "粉色电台｜时装短片",
        "note": "15 秒 MiniMax H3 时装短片，包含换装、平面排版与独立配乐。",
        "type": "video",
        "image": "video/pink-radio.jpg",
        "url": "video/pink-radio.mp4"
      },
      {
        "id": "video-same-rain-auto-edit",
        "mobile": true,
        "title": "同一场雨，三段口播怎么剪成一段？｜自动剪辑实操",
        "originalTitle": "同一场雨｜自动粗剪与字幕",
        "bilibili": "BV1YYkBzpEN5",
        "note": "三段合成口播经自动去静音、时间轴重排和字幕生成，剪成 12.6 秒片段。",
        "type": "video",
        "image": "video/same-rain-auto-edit.jpg",
        "url": "video/same-rain-auto-edit.mp4"
      },
      {
        "id": "video-rain-arrival",
        "mobile": true,
        "title": "一场雨，冷暖两版｜同机位换装转场",
        "originalTitle": "雨到站｜调色与换装转场",
        "note": "同一机位切换冷暖调色与外套，展示场景连续性。",
        "type": "video",
        "image": "video/rain-arrival.jpg",
        "url": "video/rain-arrival.mp4"
      },
      {
        "id": "video-tideline-code-motion",
        "mobile": true,
        "title": "海浪跟着节拍走｜6 秒纯代码卡点",
        "originalTitle": "潮线｜纯代码卡点",
        "note": "6 秒横版动效，用代码逐帧绘制海潮、排版与节拍变化。",
        "type": "video",
        "image": "video/tideline-code-motion.jpg",
        "url": "video/tideline-code-motion.mp4"
      }
    ]
  }
];
