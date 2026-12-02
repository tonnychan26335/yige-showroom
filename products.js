'use strict';
const workGroups = [
  {
    "id": "web",
    "title": "网站",
    "note": "每个都可以直接试用。",
    "items": [
      {
        "id": "web-tide-coffee",
        "title": "栖潮咖啡",
        "note": "品牌落地页，打开后可浏览豆单、跳转到冲煮说明。",
        "image": "art/coffee-system.png",
        "url": "demos/tide-coffee.html",
        "type": "web",
        "ref": "ref-astro"
      },
      {
        "id": "web-tidal-notes",
        "title": "潮汐笔记",
        "note": "编辑式博客，支持按摄影和散步筛文章，点开可读正文。",
        "image": "art/orchard.png",
        "url": "demos/tidal-notes.html",
        "type": "web",
        "ref": "ref-blog"
      },
      {
        "id": "web-small-store",
        "title": "一格小卖部",
        "note": "商城前台演示，可筛商品、加入本地体验清单。",
        "image": null,
        "url": "demos/small-store.html",
        "type": "web",
        "ref": "ref-store"
      },
      {
        "id": "web-lighthouse-stock",
        "title": "灯塔库存",
        "note": "管理后台演示，支持按库存状态筛选。",
        "image": null,
        "url": "demos/lighthouse-stock.html",
        "type": "web",
        "ref": "ref-admin"
      },
      {
        "id": "web-coast-photo",
        "title": "沿岸影像社",
        "note": "活动页，可切换三套视觉、展开日程并体验报名流程。",
        "image": "art/field.png",
        "url": "demos/coast-photo.html",
        "type": "web",
        "ref": "ref-web-presets"
      },
      {
        "id": "web-cape-gt",
        "title": "岬光 GT 官网",
        "note": "原创概念车型发布页，可预览两套外观色调。",
        "image": "art/car.png",
        "url": "demos/cape-gt.html",
        "type": "web",
        "ref": "ref-car"
      }
    ]
  },
  {
    "id": "ppt",
    "title": "PPT",
    "note": "每套含四页，可预览 PDF 或下载可编辑文件。",
    "items": [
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
        "id": "design-social",
        "title": "同一只杯子换盏灯",
        "note": "小红书封面设计，利用画面对照解释不同布光。",
        "image": "art/rednote-light.png",
        "type": "art",
        "cls": "poster"
      },
      {
        "id": "design-model",
        "title": "单图转简易 3D",
        "note": "小物轮廓转成立体模型的展示样例。",
        "image": "art/model.png",
        "type": "art",
        "cls": "poster",
        "extra": ["art/cloud-model.glb", "打开 GLB 模型"]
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
  {"id":"kits","title":"教程与素材","note":"此前制作的实操内容、剪辑风格包与图纸。","items":[{"id":"kit-01","title":"AI 会议纪要实操","note":"把零散会议素材整理成要点、行动项和待核对问题。","image":"art/kit-01.jpg","type":"art","cls":"poster"},{"id":"kit-02","title":"本地 AI 工作区实操","note":"从本地文件开始组织任务和交付结果。","image":"art/kit-02.jpg","type":"art","cls":"poster"},{"id":"kit-03","title":"AI 项目知识库实操","note":"搭建能追溯来源的项目资料库。","image":"art/kit-03.jpg","type":"art","cls":"poster"},{"id":"kit-04","title":"AI 表格经营小报实操","note":"把业务表格整理成可以复核的数据简报。","image":"art/kit-04.jpg","type":"art","cls":"poster"},{"id":"kit-05","title":"提示词实操小课","note":"把模糊要求转换为可验收任务。","image":"art/kit-05.jpg","type":"art","cls":"poster"},{"id":"kit-06","title":"剪映实操小课","note":"按步骤剪出一条竖屏口播。","image":"art/kit-06.jpg","type":"art","cls":"poster"},{"id":"kit-07","title":"手机摄影实操小课","note":"用构图、机位与用光让人像和景物更自然。","image":"art/kit-07.jpg","type":"art","cls":"poster"},{"id":"kit-08","title":"拼豆图纸","note":"示例含逐格图、配色和备料参考。","image":"art/kit-08.jpg","type":"art","cls":"poster"},{"id":"kit-11","title":"产品包装实操小课","note":"把产品事实整理成包装信息和商品话术。","image":"art/kit-11.jpg","type":"art","cls":"poster"},{"id":"kit-19","title":"Vibe 剪辑风格技能包","note":"知识口播、产品展示和活动快剪的风格参考与制作清单。","image":"art/kit-19.jpg","type":"art","cls":"poster","extra":["art/vibe-product.jpg","看产品展示版式"]}]}
];
const videoGroups = [
  {
    "id": "project-blender",
    "title": "脑内小剧场｜人类使用说明书",
    "note": "Blender 建模与动画",
    "items": [
      {
        "id": "video-blender-people-pleasing",
        "title": "讨好型人格",
        "note": "《人类使用说明书》第一集审片样片。",
        "image": "video/blender-people-pleasing.png",
        "url": "video/blender-people-pleasing.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-workbuddy",
    "title": "WorkBuddy 办公实战系列",
    "note": "实机录屏与操作教学",
    "items": [
      {
        "id": "video-workbuddy-01",
        "title": "五天记录写成周报",
        "note": "整理素材、生成周报和复核结果。",
        "image": "video/workbuddy-01.png",
        "url": "video/workbuddy-01.mp4",
        "type": "video"
      },
      {
        "id": "video-workbuddy-05",
        "title": "两版文档怎么对比",
        "note": "对比前后版本的中段演示。",
        "image": "video/workbuddy-05.png",
        "url": "video/workbuddy-05.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-xiaochen",
    "title": "小陈老师系列",
    "note": "Q 版角色与图解动画",
    "items": [
      {
        "id": "video-xiaochen-02",
        "title": "AI 幻觉五招",
        "note": "将知识点拆成动效图解。",
        "image": "video/xiaochen-02.png",
        "url": "video/xiaochen-02.mp4",
        "type": "video"
      },
      {
        "id": "video-xiaochen-03",
        "title": "AI 画画其实是在擦噪点",
        "note": "用变化的画面解释扩散模型的去噪。",
        "image": "video/xiaochen-03.png",
        "url": "video/xiaochen-03.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-axin",
    "title": "阿信的 AI 世界",
    "note": "真人口播与章节设计",
    "items": [
      {
        "id": "video-axin-tools",
        "title": "工具怎么用进视频",
        "note": "暖色纸面、手绘字卡与真人讲述。",
        "image": "video/axin-tools.png",
        "url": "video/axin-tools.mp4",
        "type": "video"
      },
      {
        "id": "video-axin-remote",
        "title": "UU 远程",
        "note": "真人讲解配实机示范。",
        "image": "video/axin-remote.png",
        "url": "video/axin-remote.mp4",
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
        "title": "焦虑",
        "note": "从心理主题进入暗色剧场。",
        "image": "video/dark-anxiety.png",
        "url": "video/dark-anxiety.mp4",
        "type": "video"
      },
      {
        "id": "video-dark-delay",
        "title": "拖延",
        "note": "用画面和字幕推动短篇节奏。",
        "image": "video/dark-delay.png",
        "url": "video/dark-delay.mp4",
        "type": "video"
      },
      {
        "id": "video-dark-obsession",
        "title": "执念",
        "note": "暗金色画面的连续动效。",
        "image": "video/dark-obsession.png",
        "url": "video/dark-obsession.mp4",
        "type": "video"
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
        "title": "该通就通",
        "note": "纸偶动作、节奏和旁白。",
        "image": "video/claude-paper.png",
        "url": "video/claude-paper.mp4",
        "type": "video"
      },
      {
        "id": "video-claude-toilet",
        "title": "马桶不会内耗",
        "note": "抽象文案与日常场景。",
        "image": "video/claude-toilet.png",
        "url": "video/claude-toilet.mp4",
        "type": "video"
      },
      {
        "id": "video-claude-aunt",
        "title": "慢慢姨｜你唔系缺爱",
        "note": "角色动画与粤语对白。",
        "image": "video/claude-aunt.png",
        "url": "video/claude-aunt.mp4",
        "type": "video"
      }
    ]
  },
  {
    "id": "project-short",
    "title": "其他视频样片",
    "note": "知识短视频与 Vibe 剪辑展示",
    "items": [
      {
        "id": "video-lighting-video",
        "title": "同一只杯子换盏灯",
        "note": "18 秒知识短视频，展示运镜和字幕。",
        "image": "art/lighting-video.png",
        "url": "video/lighting-video.mp4",
        "type": "video"
      }
    ]
  }
];
