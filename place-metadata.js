/* 地点二级分类及所属关系。依据作业2内容清单与组织体系图。 */
window.YANYUAN_PLACE_METADATA = {
  "subcategories": [
    {
      "id": "print",
      "name": "文印与图文服务"
    },
    {
      "id": "shopping",
      "name": "购物与日常补给"
    },
    {
      "id": "public",
      "name": "校园事务与公共服务"
    },
    {
      "id": "culture",
      "name": "文化活动与视听体验"
    }
  ],
  "places": {
    "yiyuan": {
      "subcategory": "",
      "parentId": "",
      "summary": "原勺园部分供餐项目曾迁至艺园。前往前请查当期餐段和档口安排。",
      "tags": [
        "食堂",
        "艺园二楼"
      ],
      "hours": "2026 年 9 月公告列出 7:00–9:00、11:00–13:00、17:00–19:00。当天以餐饮中心安排为准。",
      "note": "不同楼层和窗口可能有各自的营业时间。",
      "updated": "2026-12-12",
      "address": "燕园校区西南侧 · 艺园餐厅",
      "source": {
        "title": "北大餐饮中心：艺园食堂恢复营业通知",
        "url": "https://cyzx.pku.edu.cn/tzgg/9c8ea2435e134d4bad0a5f0f1b62eb8f.htm"
      },
      "additionalSources": [
        {
          "title": "北大餐饮中心：勺园食堂停业改造通知",
          "url": "https://zwb.pku.edu.cn/zbtb/xgtz/757989dbb7514013a577d55ec0ee2371.htm"
        }
      ]
    },
    "shaoyuan": {
      "subcategory": "",
      "parentId": "",
      "summary": "2026 年秋季改造公告涉及部分供餐项目迁移，可同时查看艺园。",
      "hours": "2026 年秋季公告曾列停业改造，复业情况请查当期通知。",
      "tags": [
        "食堂",
        "改造公告"
      ],
      "aliases": [
        "勺园",
        "勺园餐厅",
        "勺园西餐厅",
        "玫瑰烧肉方",
        "鲁菜"
      ],
      "source": {
        "title": "北大餐饮中心：勺园食堂停业改造通知",
        "url": "https://zwb.pku.edu.cn/zbtb/xgtz/757989dbb7514013a577d55ec0ee2371.htm"
      },
      "floors": [],
      "note": "部分档口曾迁到艺园。请先核对餐饮中心近期通知，再安排就餐。",
      "updated": "2026-12-12",
      "address": "勺园宿舍区，国际关系学院西侧 · 勺园食堂",
      "features": [
        "供餐调整"
      ],
      "additionalSources": [
        {
          "title": "北大餐饮中心：艺园食堂恢复营业通知",
          "url": "https://cyzx.pku.edu.cn/tzgg/9c8ea2435e134d4bad0a5f0f1b62eb8f.htm"
        },
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "餐饮中心 · 勺园食堂",
          "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/47787da0ca064e00a986686224474edb.htm"
        }
      ]
    },
    "library": {
      "subcategory": "",
      "parentId": "",
      "address": "校内东门主轴线尽端，东、西两区相连",
      "summary": "通识参阅厅在阳光大厅。东区二层看自然科学，三层看社会科学，研讨室在西区二层。",
      "hours": "主要阅览区 06:30–22:30，服务台另有时段",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "通识参阅厅",
              "location": "阳光大厅",
              "note": "每日 06:30–22:30",
              "type": "room"
            },
            {
              "name": "新书展阅厅",
              "location": "东区南侧 D110",
              "note": "每日 08:00–22:00",
              "type": "room"
            },
            {
              "name": "借还总台",
              "location": "西区 109 室",
              "note": "还书至 22:00，闭架取书至 17:00",
              "type": "room"
            },
            {
              "name": "综合服务台",
              "location": "东南门",
              "note": "每日 08:00–22:00",
              "type": "room"
            },
            {
              "name": "自助还书机",
              "location": "南门、东南门",
              "note": "可归还总馆普通外借图书",
              "type": "room"
            },
            {
              "name": "自助打印机",
              "location": "阳光大厅",
              "note": "黑白 1 台，彩色 3 台",
              "type": "printer"
            },
            {
              "name": "自助打印机",
              "location": "古籍阅览室",
              "note": "彩色 1 台，进入阅览室前请确认准入条件",
              "type": "printer"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "自然科学阅览厅",
              "location": "东区 D201、D202",
              "note": "每日 06:30–22:30",
              "type": "room"
            },
            {
              "name": "哲学、艺术与历史",
              "location": "西区 201 哲学、209 艺术、223 中文历史",
              "note": "每日 06:30–22:30",
              "type": "room"
            },
            {
              "name": "小组研讨室",
              "location": "西区 202 至 205 室",
              "note": "工作日 08:00–17:00，3 人预约",
              "type": "room"
            },
            {
              "name": "自助打印机",
              "location": "西区 201 室内",
              "note": "彩色 1 台",
              "type": "printer"
            },
            {
              "name": "自助打印机",
              "location": "东区二层服务台",
              "note": "彩色 1 台",
              "type": "printer"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "社会科学阅览厅",
              "location": "东区 D301、D302",
              "note": "每日 06:30–22:30",
              "type": "room"
            },
            {
              "name": "文学、语言与历史",
              "location": "西区 301 中文文学、306 外文文学、309 语言学、318 外文历史",
              "note": "每日 06:30–22:30",
              "type": "room"
            },
            {
              "name": "自助打印机",
              "location": "东区三层服务台",
              "note": "彩色 1 台",
              "type": "printer"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [
            {
              "name": "报刊阅览",
              "location": "西区 409 室",
              "note": "查阅过刊请在 17:00 前到馆。",
              "type": "room"
            },
            {
              "name": "自助打印机",
              "location": "西区 409 室外",
              "note": "彩色 1 台",
              "type": "printer"
            }
          ]
        }
      ],
      "facilitySource": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "note": "找房间时先看分区。D201 是东区自然科学阅览厅，西区 201 是哲学阅览室。",
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 空间座位预约",
          "url": "https://www.lib.pku.edu.cn/3wxbz/39kjzwyy/index.htm"
        },
        {
          "title": "北京大学 · 校园参观",
          "url": "https://www.pku.edu.cn/visit.html"
        }
      ]
    },
    "nongyuan": {
      "subcategory": "",
      "parentId": "",
      "summary": "早餐可到二层，三层午餐至 14:00。一层的午餐收餐时间有两种记录，临近 13:00 可先确认。",
      "hours": "一层 11:00–13:30、17:00–19:00，其他楼层见下方",
      "tags": [
        "早餐",
        "午餐",
        "晚餐",
        "麻辣烫"
      ],
      "aliases": [
        "农园",
        "农园餐厅",
        "吃饭",
        "农园三层",
        "淮扬菜",
        "粤菜",
        "叉烧饭",
        "拉面",
        "手抓饭"
      ],
      "source": {
        "title": "餐饮中心 · 农园食堂",
        "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/83f06a70d7af498092eda8737042ca04.htm"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "自选菜与麻辣烫",
              "location": "一层餐厅",
              "note": "午餐 11:00 起，收餐时间有 13:00 和 13:30 两种记录。晚餐 17:00–19:00。",
              "type": "room"
            },
            {
              "name": "主食售卖点",
              "location": "一层",
              "note": "07:30–13:00、17:00–18:30",
              "type": "room"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "早餐与各地风味",
              "location": "二层 · 含江浙、闽粤、西北等窗口",
              "note": "07:00–08:30、11:00–13:00、17:00–19:00",
              "type": "room"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "淮扬菜与粤菜",
              "location": "三层餐厅",
              "note": "11:00–14:00、17:00–21:00",
              "type": "room"
            }
          ]
        }
      ],
      "note": "这里列出餐饮中心公布的常规供餐时间。假期、考试周与个别窗口可能调整。",
      "updated": "2026-12-12",
      "address": "二教东南侧、三教西侧 · 农园食堂",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "lijiao": {
      "subcategory": "",
      "parentId": "",
      "summary": "课表上的「理教」指理科教学楼。找校园卡中心请另查理科一号楼。",
      "hours": "随教学安排开放",
      "note": "教室号、座位数和桌椅布置来自教学发展中心的设备目录。改造后布局可能有变化，当前排课请查教室资源网。",
      "address": "理科一号楼北侧，理科三号楼西侧",
      "updated": "2026-12-12",
      "facilitySource": {
        "title": "教师教学发展中心 · 理科教学楼教室目录",
        "url": "https://cetl.pku.edu.cn/peking/cetl/view1/jiaoxuezhicheng/08-3.html"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [],
          "rooms": [
            {
              "number": "102",
              "seats": 180,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "103",
              "seats": 180,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "106",
              "seats": 180,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "107",
              "seats": 401,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "108",
              "seats": 490,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "109",
              "seats": 136,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "111",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [],
          "rooms": [
            {
              "number": "201",
              "seats": 180,
              "kind": "录播教室",
              "layout": "固定排椅"
            },
            {
              "number": "202",
              "seats": 180,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "203",
              "seats": 180,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "204",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "206",
              "seats": 150,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "207",
              "seats": 425,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "208",
              "seats": 425,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "209",
              "seats": 120,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "210",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "211",
              "seats": 120,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "212",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "213",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "214",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "215",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "216",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [],
          "rooms": [
            {
              "number": "301",
              "seats": 84,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "302",
              "seats": 210,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "303",
              "seats": 200,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "304",
              "seats": 40,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "305",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "306",
              "seats": 151,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "307",
              "seats": 141,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "308",
              "seats": 145,
              "kind": "录播教室",
              "layout": "固定排椅"
            },
            {
              "number": "309",
              "seats": 164,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "310",
              "seats": 141,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "311",
              "seats": 120,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "312",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "313",
              "seats": 120,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "314",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "315",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "316",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "317",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "318",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [],
          "rooms": [
            {
              "number": "402",
              "seats": 151,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "403",
              "seats": 145,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "404",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "405",
              "seats": 24,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "406",
              "seats": 150,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "407",
              "seats": 151,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "408",
              "seats": 154,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "409",
              "seats": 102,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "410",
              "seats": 151,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "411",
              "seats": 24,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "412",
              "seats": 40,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "413",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "414",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "415",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "416",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "417",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "418",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "419",
              "seats": 50,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        }
      ],
      "action": {
        "label": "查询空闲教室",
        "url": "https://classroom.pku.edu.cn/"
      },
      "power": "教室和走廊公共空间设有电源插座。具体位置请按现场桌椅布局查找。",
      "features": [
        "充电",
        "教室查询",
        "无线网络",
        "电源插座"
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "qiudeba": {
      "subcategory": "",
      "parentId": "",
      "summary": "一层有场馆服务台，游泳馆在 B2。也可在这里找健身房和篮球场。",
      "address": "东南门附近 · 邱德拔体育馆",
      "hours": "按智慧场馆当日可约时段",
      "note": "场馆咨询电话 010-62750789。",
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      },
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学 · 体育场地设施分布",
          "url": "https://www.pku.edu.cn/detail/2419.html"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ]
    },
    "library-print": {
      "subcategory": "print",
      "parentId": "library",
      "hours": "随总馆开放，阅览室内设备随所在房间开放",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "facilitySource": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "自助打印机",
              "location": "阳光大厅",
              "note": "黑白 1 台，彩色 3 台",
              "type": "printer"
            },
            {
              "name": "自助打印机",
              "location": "古籍阅览室",
              "note": "彩色 1 台，进入阅览室前请确认准入条件",
              "type": "printer"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "自助打印机",
              "location": "西区 201 室内",
              "note": "彩色 1 台",
              "type": "printer"
            },
            {
              "name": "自助打印机",
              "location": "东区二层服务台",
              "note": "彩色 1 台",
              "type": "printer"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "自助打印机",
              "location": "东区三层服务台",
              "note": "彩色 1 台",
              "type": "printer"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [
            {
              "name": "自助打印机",
              "location": "西区 409 室外",
              "note": "彩色 1 台",
              "type": "printer"
            }
          ]
        }
      ],
      "summary": "阳光大厅有 4 台一体机。二、三层可去东区服务台，四层在西区 409 室外。",
      "note": "用校园卡在设备上取件。打印或复印每页参考价为 A4 黑白 0.1 元、彩色 1 元，A3 黑白 0.2 元、彩色 2 元。",
      "updated": "2026-12-12"
    },
    "erjiao": {
      "subcategory": "",
      "parentId": "",
      "summary": "五层有可供小组预约的小教室。课间可到下沉庭院休息。",
      "hours": "随教学安排开放",
      "note": "教室号、座位数和桌椅布置来自教学发展中心的设备目录。改造后布局可能有变化，当前排课请查教室资源网。",
      "address": "农园食堂西北侧，光华一号楼东南侧",
      "updated": "2026-12-12",
      "facilitySource": {
        "title": "教师教学发展中心 · 第二教学楼教室目录",
        "url": "https://cetl.pku.edu.cn/peking/cetl/view1/jiaoxuezhicheng/08-1.html"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [],
          "rooms": [
            {
              "number": "101",
              "seats": 492,
              "kind": "录播教室",
              "layout": "固定排椅"
            },
            {
              "number": "102",
              "seats": 242,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "105",
              "seats": 381,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "106",
              "seats": 62,
              "kind": "多媒体",
              "layout": "U型排椅"
            },
            {
              "number": "107",
              "seats": 217,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "109",
              "seats": 239,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [],
          "rooms": [
            {
              "number": "202",
              "seats": 99,
              "kind": "多媒体",
              "layout": "U型排椅"
            },
            {
              "number": "203",
              "seats": 300,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "205",
              "seats": 197,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "206",
              "seats": 74,
              "kind": "多媒体",
              "layout": "U型排椅"
            },
            {
              "number": "207",
              "seats": 220,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "210",
              "seats": 57,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "211",
              "seats": 100,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [],
          "rooms": [
            {
              "number": "301",
              "seats": 154,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "302",
              "seats": 98,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "304",
              "seats": 96,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "306",
              "seats": 98,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "307",
              "seats": 148,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "308",
              "seats": 60,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "309",
              "seats": 148,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "311",
              "seats": 74,
              "kind": "多媒体",
              "layout": "U型排椅"
            },
            {
              "number": "313",
              "seats": 65,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "314",
              "seats": 96,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "315",
              "seats": 68,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "316",
              "seats": 88,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "317",
              "seats": 68,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "318",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "319",
              "seats": 100,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [],
          "rooms": [
            {
              "number": "401",
              "seats": 131,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "402",
              "seats": 96,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "404",
              "seats": 104,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "405",
              "seats": 148,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "406",
              "seats": 96,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "407",
              "seats": 148,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "408",
              "seats": 59,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "410",
              "seats": 148,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "411",
              "seats": 170,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "412",
              "seats": 55,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "413",
              "seats": 89,
              "kind": "多媒体",
              "layout": "U型排椅"
            },
            {
              "number": "414",
              "seats": 55,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "415",
              "seats": 93,
              "kind": "多媒体",
              "layout": "U型排椅"
            },
            {
              "number": "416",
              "seats": 65,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "420",
              "seats": 66,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "421",
              "seats": 62,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "422",
              "seats": 86,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "423",
              "seats": 62,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "424",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "425",
              "seats": 100,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "5F",
          "name": "五层",
          "items": [],
          "rooms": [
            {
              "number": "501",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "503",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "505",
              "seats": 98,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "506",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "507",
              "seats": 96,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "508",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "509",
              "seats": 96,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "510",
              "seats": 30,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "511",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "512",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "513",
              "seats": 14,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "514",
              "seats": 10,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "515",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "516",
              "seats": 14,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "517",
              "seats": 24,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "518",
              "seats": 10,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "519",
              "seats": 97,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "521",
              "seats": 12,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "523",
              "seats": 12,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "524",
              "seats": 12,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "525",
              "seats": 52,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "526",
              "seats": 10,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "527",
              "seats": 101,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "528",
              "seats": 12,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "529",
              "seats": 16,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "530",
              "seats": 12,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        }
      ],
      "action": {
        "label": "查询空闲教室",
        "url": "https://classroom.pku.edu.cn/"
      },
      "power": "教室和走廊公共空间设有电源插座。具体位置请按现场桌椅布局查找。",
      "features": [
        "充电",
        "教室查询",
        "无线网络",
        "电源插座"
      ],
      "aliases": [
        "二教",
        "2教",
        "第二教学楼",
        "二教五层",
        "二教五楼"
      ],
      "additionalSources": [
        {
          "title": "教务部 · 小教室预约",
          "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
        },
        {
          "title": "基建工程部 · 校园建筑改造",
          "url": "https://jjgcb.pku.edu.cn/sylm/zbyd/142333.htm"
        },
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "jiayuan": {
      "subcategory": "",
      "parentId": "",
      "summary": "一层有小份菜，二层可找素食，三层有煲仔饭和麻辣烫，四层有火锅和面包房。",
      "hours": "一、二层 07:00–10:00、11:00–13:30、17:00–19:00。三、四层最晚至 22:00",
      "tags": [
        "素食",
        "火锅",
        "小份菜",
        "晚餐"
      ],
      "aliases": [
        "家园",
        "家园餐厅",
        "鸡腿饭",
        "吃饭",
        "小北面包",
        "小北面包房",
        "麻辣烫",
        "素食",
        "煲仔饭",
        "愉火锅",
        "早餐",
        "午餐",
        "夜宵"
      ],
      "source": {
        "title": "餐饮中心 · 家园食堂",
        "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/09091f5f8b3940aeb0673e859ad9b7d3.htm"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "家常小份菜",
              "location": "一层",
              "note": "早餐 07:00–10:00，午餐 11:00–13:00，值班餐至 13:30，晚餐 17:00–19:00。",
              "type": "room"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "各地风味与素食",
              "location": "二层 · 新疆、广东、闽南、日韩等窗口",
              "note": "午餐 11:00–13:30，晚餐 17:00–19:00。二层早餐请先看当日通知。",
              "type": "room"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "煲仔饭、简餐、麻辣烫",
              "location": "三层",
              "note": "10:00–22:00",
              "type": "room"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [
            {
              "name": "西式快餐与小北面包",
              "location": "四层",
              "note": "10:00–22:00",
              "type": "room"
            },
            {
              "name": "愉火锅",
              "location": "四层火锅区",
              "note": "11:00–22:00",
              "type": "room"
            }
          ]
        }
      ],
      "note": "开业报道列有无障碍卫生间。假期和部分窗口的供餐时段可能调整。",
      "updated": "2026-12-12",
      "address": "燕园西南侧学生宿舍区 · 家园食堂",
      "power": "餐饮中心的开业报道提到，高吧台下方设有充电插座。座位布局可能已有调整。",
      "features": [
        "校内餐饮",
        "充电插座",
        "高吧台",
        "无障碍卫生间"
      ],
      "additionalSources": [
        {
          "title": "餐饮中心 · 家园食堂开业",
          "url": "https://cyzx.pku.edu.cn/cydt/e1ba54ce21674cee9ea73bf3dafc7072.htm"
        }
      ]
    },
    "wusi": {
      "subcategory": "",
      "parentId": "",
      "summary": "三教附近的运动场。经跑廊可到田径场，附近也有球类场地。",
      "address": "第三教学楼附近 · 五四体育中心",
      "hours": "按智慧场馆当日可约时段",
      "note": "场馆咨询电话 010-62756521。",
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      },
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学 · 体育场地设施分布",
          "url": "https://www.pku.edu.cn/detail/2419.html"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ]
    },
    "library-east": {
      "subcategory": "",
      "parentId": "library",
      "hours": "每日 06:30–22:30",
      "summary": "东区二层是自然科学阅览厅，三层是社会科学阅览厅。两层服务台旁都能彩印。",
      "address": "图书馆东区 D201、D202、D301、D302",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "aliases": [
        "东馆",
        "图书馆东楼",
        "东区阅览室",
        "自然科学阅览厅",
        "社会科学阅览厅",
        "D201",
        "D202",
        "D301",
        "D302"
      ],
      "floors": [
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "自然科学阅览厅",
              "location": "东区 D201、D202",
              "note": "二层服务台有彩色打印机",
              "type": "room"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "社会科学阅览厅",
              "location": "东区 D301、D302",
              "note": "三层服务台有彩色打印机",
              "type": "room"
            }
          ]
        }
      ],
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    "yijiao": {
      "subcategory": "",
      "parentId": "",
      "summary": "主入口朝南，找教室可从南侧门厅进入。",
      "hours": "随教学安排开放",
      "note": "教室号、座位数和桌椅布置来自教学发展中心的设备目录。改造后布局可能有变化，当前排课请查教室资源网。",
      "address": "图书馆正北方 · 第一教学楼南门",
      "updated": "2026-12-12",
      "facilitySource": {
        "title": "教师教学发展中心 · 第一教学楼教室目录",
        "url": "https://cetl.pku.edu.cn/peking/cetl/view1/jiaoxuezhicheng/08-4.html"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [],
          "rooms": [
            {
              "number": "101",
              "seats": 257,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "102",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "103",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "104",
              "seats": 50,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "105",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "106",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "107",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "112",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "113",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [],
          "rooms": [
            {
              "number": "201",
              "seats": 247,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "202",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "203",
              "seats": 95,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "204",
              "seats": 92,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "207",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "208",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "209",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "210",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "211",
              "seats": 10,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "215",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "216",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [],
          "rooms": [
            {
              "number": "301",
              "seats": 54,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "302",
              "seats": 93,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "303",
              "seats": 92,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "304",
              "seats": 92,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "307",
              "seats": 94,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "308",
              "seats": 93,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "309",
              "seats": 50,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "310",
              "seats": 10,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "311",
              "seats": 29,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "312",
              "seats": 10,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "316",
              "seats": 30,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "317",
              "seats": 10,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        }
      ],
      "action": {
        "label": "查询空闲教室",
        "url": "https://classroom.pku.edu.cn/"
      },
      "power": "教室和走廊公共空间设有电源插座。具体位置请按现场桌椅布局查找。",
      "features": [
        "充电",
        "教室查询",
        "无线网络",
        "电源插座"
      ],
      "additionalSources": [
        {
          "title": "北大新闻网 · 近现代教学楼",
          "url": "https://news.pku.edu.cn/info/7921/2826341.htm"
        },
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "sanjiao": {
      "subcategory": "",
      "parentId": "",
      "summary": "三教与四教相通。三教以 60 座和 100 座教室为主，配活动排椅。",
      "hours": "随教学安排开放",
      "note": "教室号、座位数和桌椅布置来自教学发展中心的设备目录。改造后布局可能有变化，当前排课请查教室资源网。",
      "address": "五四篮球场北侧 · 第三教学楼",
      "updated": "2026-12-12",
      "facilitySource": {
        "title": "教师教学发展中心 · 第三教学楼教室目录",
        "url": "https://cetl.pku.edu.cn/peking/cetl/view1/jiaoxuezhicheng/08-2.html"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [],
          "rooms": [
            {
              "number": "101",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "103",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "104",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "105",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "106",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "107",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "108",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [],
          "rooms": [
            {
              "number": "201",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "203",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "204",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "205",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "206",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "207",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "208",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [],
          "rooms": [
            {
              "number": "301",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "303",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "304",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "305",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "306",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "307",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "308",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [],
          "rooms": [
            {
              "number": "401",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "403",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "404",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "405",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "406",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "407",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "408",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "5F",
          "name": "五层",
          "items": [],
          "rooms": [
            {
              "number": "501",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "503",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "504",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "505",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "506",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "507",
              "seats": 100,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "508",
              "seats": 60,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        }
      ],
      "action": {
        "label": "查询空闲教室",
        "url": "https://classroom.pku.edu.cn/"
      },
      "power": "教室和走廊公共空间设有电源插座。具体位置请按现场桌椅布局查找。",
      "features": [
        "充电",
        "教室查询",
        "无线网络",
        "电源插座"
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ]
    },
    "sijiao": {
      "subcategory": "",
      "parentId": "",
      "summary": "与三教相通，以小教室为主。可按教务部说明预约课外小组讨论。",
      "hours": "随教学安排开放",
      "note": "教室号、座位数和桌椅布置来自教学发展中心的设备目录。改造后布局可能有变化，当前排课请查教室资源网。",
      "address": "三教以北，理科五号楼以西",
      "updated": "2026-12-12",
      "facilitySource": {
        "title": "教师教学发展中心 · 第四教学楼教室目录",
        "url": "https://cetl.pku.edu.cn/peking/cetl/view1/jiaoxuezhicheng/08-2.html"
      },
      "floors": [
        {
          "level": "3F",
          "name": "三层",
          "items": [],
          "rooms": [
            {
              "number": "302",
              "seats": 40,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "303",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "304",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "305",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "306",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "307",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "309",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "311",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [],
          "rooms": [
            {
              "number": "402",
              "seats": 40,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "403",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "404",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "405",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "406",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "407",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "409",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "411",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        },
        {
          "level": "5F",
          "name": "五层",
          "items": [],
          "rooms": [
            {
              "number": "502",
              "seats": 40,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "503",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "504",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "505",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "506",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "507",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "509",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            },
            {
              "number": "511",
              "seats": 18,
              "kind": "多媒体",
              "layout": "活动排椅"
            }
          ]
        }
      ],
      "action": {
        "label": "查询空闲教室",
        "url": "https://classroom.pku.edu.cn/"
      },
      "power": "教室和走廊公共空间设有电源插座。具体位置请按现场桌椅布局查找。",
      "features": [
        "充电",
        "教室查询",
        "无线网络",
        "电源插座"
      ],
      "additionalSources": [
        {
          "title": "教务部 · 小教室预约",
          "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
        },
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "library-201": {
      "subcategory": "",
      "parentId": "library",
      "hours": "收录时馆方列示 06:30–22:30。仅适用于哲学阅览室，请核对当日开放安排。",
      "summary": "西区二层的哲学阅览室，收藏哲学与宗教类图书。室内有一台彩色打印机。",
      "source": {
        "title": "北大图书馆：服务时间与空间布局",
        "url": "https://lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "note": "找自然科学图书请去东区 D201。",
      "facilitySource": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "updated": "2026-12-12",
      "address": "图书馆西区二层 · 201 室",
      "additionalSources": [
        {
          "title": "北大图书馆：自助文印",
          "url": "https://lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        },
        {
          "title": "北京大学图书馆 · 服务时间与服务分布",
          "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
        }
      ]
    },
    "xueyi": {
      "subcategory": "",
      "parentId": "",
      "summary": "东厅有糕点和饮品，中厅有经济菜和延时值班餐，西厅可找饺子与面食。",
      "hours": "06:50–08:50、11:00–13:00、17:00–18:30",
      "tags": [
        "糕点",
        "值班餐",
        "饺子"
      ],
      "aliases": [
        "学一",
        "学一餐厅",
        "学生一食堂",
        "博雅糕点",
        "经济菜",
        "面食",
        "早餐",
        "午餐",
        "晚餐"
      ],
      "source": {
        "title": "餐饮中心 · 学一食堂",
        "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/59d69451381f42bab7cd4a97f05d9175.htm"
      },
      "floors": [],
      "note": "中厅值班餐延长至早上 09:15、中午 13:30、晚上 19:00，节假日除外。",
      "updated": "2026-12-12",
      "address": "松林快餐南侧，35 楼以西 · 学一食堂",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "xuewu": {
      "subcategory": "",
      "parentId": "",
      "summary": "一层有湖南米粉、西餐和中式快餐。二层是主营日韩风味的合利屋。",
      "hours": "07:00–21:30，中式快餐 10:30 起",
      "tags": [
        "米粉",
        "西餐",
        "日韩风味"
      ],
      "aliases": [
        "学五",
        "学五餐厅",
        "学生五食堂",
        "合利屋",
        "麻辣香锅",
        "麻辣烫",
        "湖南米粉",
        "夜宵",
        "早餐",
        "午餐",
        "晚餐"
      ],
      "source": {
        "title": "餐饮中心 · 学五食堂",
        "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/521299118061497c99ce4eeddeb088b4.htm"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "湖南米粉、面食与西餐",
              "location": "一层",
              "note": "07:00–21:30",
              "type": "room"
            },
            {
              "name": "中式快餐",
              "location": "一层",
              "note": "开餐有 10:00 和 10:30 两种记录，晚间至 21:30，麻辣烫可延至 22:30。",
              "type": "room"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "合利屋",
              "location": "二层 · 日韩风味",
              "note": "07:00–21:30",
              "type": "room"
            }
          ]
        }
      ],
      "note": "这里列出餐饮中心公布的常规供餐时间。假期、考试周与个别窗口可能调整。",
      "updated": "2026-12-12",
      "address": "45 楼东侧，艺园以北 · 学五食堂",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "yannan": {
      "subcategory": "",
      "parentId": "",
      "summary": "原学四食堂。锅包肉、烟鸡胸和黄米蒸鸡块是餐饮中心列出的特色菜。",
      "hours": "06:50–09:00、11:00–13:00、17:00–19:00",
      "tags": [
        "锅包肉",
        "家常菜",
        "面食"
      ],
      "aliases": [
        "燕南",
        "燕南食堂",
        "燕南美食",
        "学四",
        "学四食堂",
        "烟鸡胸",
        "早餐",
        "午餐",
        "晚餐"
      ],
      "source": {
        "title": "餐饮中心 · 燕南美食",
        "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/3298e320abf94961891f20e32758074d.htm"
      },
      "floors": [],
      "note": "这里列出餐饮中心公布的常规供餐时间。假期、考试周与个别窗口可能调整。",
      "updated": "2026-12-12",
      "address": "哲学楼南侧，百周年纪念讲堂北侧 · 燕南美食",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "songlin": {
      "subcategory": "",
      "parentId": "",
      "summary": "赶早课可来买生煎包、烧麦或南瓜粥。下午两点收餐，四点恢复。",
      "hours": "06:30–14:00、16:00–21:30",
      "tags": [
        "早餐",
        "包子",
        "烧麦",
        "粥"
      ],
      "aliases": [
        "松林",
        "松林食堂",
        "包子",
        "松林餐厅",
        "三丁包",
        "生煎包",
        "酱肉包",
        "皮蛋瘦肉粥",
        "晚餐",
        "午餐"
      ],
      "source": {
        "title": "餐饮中心 · 松林快餐",
        "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/aecfbbf2c03f4b4eafce435c6b6cfc86.htm"
      },
      "floors": [],
      "note": "这里列出餐饮中心公布的常规供餐时间。假期、考试周与个别窗口可能调整。",
      "updated": "2026-12-12",
      "address": "学一食堂北侧，餐饮综合楼附近 · 松林快餐",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    "tongyuan": {
      "subcategory": "",
      "parentId": "",
      "summary": "从勺园向东找佟园。餐饮中心介绍的西北风味招牌有手抓饭和新疆烤包子。",
      "tags": [
        "清真",
        "西北风味",
        "手抓饭",
        "烤包子"
      ],
      "hours": "请查看当日供餐公告",
      "note": "餐饮中心介绍页发布于 2014 年，现行时段请看门口公告。",
      "updated": "2026-12-12"
    },
    "first-gym": {
      "subcategory": "",
      "parentId": "",
      "summary": "一体有足球场，约球时请与同伴确认具体场地。",
      "address": "未名湖东北侧，东操场附近 · 第一体育馆",
      "hours": "按智慧场馆当日可约时段",
      "note": "场馆咨询电话 010-62755698。",
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      },
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        },
        {
          "title": "北京大学 · 体育场地设施分布",
          "url": "https://www.pku.edu.cn/detail/2419.html"
        }
      ]
    },
    "second-gym": {
      "subcategory": "",
      "parentId": "",
      "summary": "靠近图书馆，可以找网球场和篮球场。",
      "address": "图书馆西南侧，网球场东侧 · 第二体育馆",
      "hours": "按智慧场馆当日可约时段",
      "note": "场馆咨询电话 010-62755699。",
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      },
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        },
        {
          "title": "北京大学 · 体育场地设施分布",
          "url": "https://www.pku.edu.cn/detail/2419.html"
        }
      ]
    },
    "lijiao-fitness": {
      "subcategory": "",
      "parentId": "lijiao",
      "summary": "理科教学楼内的健身场地。预约前可先电话咨询开放场次。",
      "address": "理科教学楼 · 理教健身中心",
      "hours": "按智慧场馆当日可约时段",
      "note": "场馆咨询电话 010-62753512。",
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      },
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学 · 体育场地设施分布",
          "url": "https://www.pku.edu.cn/detail/2419.html"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ]
    },
    "new-sun-print": {
      "subcategory": "print",
      "parentId": "new-sun-center",
      "source": {
        "title": "北京大学图书馆 · 2019 年学习区调整",
        "url": "https://www.lib.pku.edu.cn/2xxzzfw/26xwgg/261xwlb/bd4919.htm"
      },
      "address": "新太阳学生中心一层学习区（2019 年记录）",
      "summary": "图书馆曾在一层学习区设置打印、复印、扫描一体机。",
      "note": "现行总馆设备目录没有列出这一点位。急用时可去图书馆阳光大厅。",
      "hours": "当前服务情况待确认",
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    "wumart": {
      "subcategory": "shopping",
      "parentId": "",
      "summary": "45 甲宿舍楼地下一层的超市，校园生活指南列有食品和日用品。",
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "国际合作部 · 校园商店（2022 年）",
          "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
        }
      ]
    },
    "familymart": {
      "subcategory": "shopping",
      "parentId": "",
      "summary": "2024 年招租公告列为 1 号铺位。出发前请核对店招和入口。",
      "updated": "2026-12-12",
      "address": "29 楼地下一层商业区",
      "hours": "当前时段待核实",
      "note": "公告只记录当时的商户。具体入口、现有店名和营业状态需现场确认。",
      "floors": [
        {
          "level": "B1",
          "name": "地下一层",
          "items": [
            {
              "type": "shop",
              "name": "便利店",
              "location": "1 号铺位（2024 年记录）",
              "note": "按现场店招确认。"
            }
          ]
        }
      ],
      "source": {
        "title": "北大房地产管理部：29楼校内房屋招租评选结果",
        "url": "https://fdcb.pku.edu.cn/tzgg/tzgs/589a42435b014e78952c97bda50edfcd.htm"
      },
      "additionalSources": [
        {
          "title": "北大新闻网：迎返校，生活配套服务不能少",
          "url": "https://news.pku.edu.cn/xwzh/5a81533082db47a5b4e159a448b5caec.htm"
        },
        {
          "title": "国际合作部 · 校园商店（2022 年）",
          "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
        }
      ]
    },
    "print-29": {
      "subcategory": "print",
      "parentId": "",
      "address": "29 楼地下一层商业区",
      "summary": "2024 年招租公告列有两处图文服务，现有服务及价格待确认。",
      "hours": "当前时段待核实",
      "note": "历史铺位为 4 号、7 号。请核对现场商户、入口和设备。",
      "updated": "2026-12-12",
      "source": {
        "title": "北大房地产管理部：29楼校内房屋招租评选结果",
        "url": "https://fdcb.pku.edu.cn/tzgg/tzgs/589a42435b014e78952c97bda50edfcd.htm"
      }
    },
    "pku-bookstore": {
      "subcategory": "shopping",
      "parentId": "new-sun-center",
      "summary": "校园指南收录的地下二层书店，供应图书和文具。",
      "updated": "2026-12-12"
    },
    "campus-card-center": {
      "subcategory": "public",
      "parentId": "science-one",
      "updated": "2026-12-12",
      "features": [
        "校园卡窗口业务"
      ],
      "note": "新太阳 B117 为旧址。咨询 NFC 校园卡也可去理科一号楼 1158 用户服务大厅。",
      "source": {
        "title": "北大计算中心：校园卡中心搬迁通知",
        "url": "https://netportal.pku.edu.cn/announce/tz20250508115541.jsp"
      }
    },
    "nearby-parcel": {
      "subcategory": "public",
      "parentId": "",
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "国际合作部 · 校园快递指南",
          "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Delivery_Service.htm"
        }
      ]
    },
    "place-wenshi": {
      "subcategory": "",
      "parentId": "",
      "summary": "设有语音教室和小班研讨教室。沿图书馆东侧找老地学楼，文史楼就在附近。",
      "tags": [
        "语音教室",
        "小班研讨",
        "上课"
      ],
      "hours": "随教学安排开放",
      "note": "教室号、座位数和桌椅布置来自教学发展中心的设备目录。改造后布局可能有变化，当前排课请查教室资源网。",
      "action": {
        "label": "查询空闲教室",
        "url": "https://classroom.pku.edu.cn/"
      },
      "updated": "2026-12-12",
      "facilitySource": {
        "title": "教师教学发展中心 · 文史楼教室目录",
        "url": "https://cetl.pku.edu.cn/peking/cetl/view1/jiaoxuezhicheng/08-5.html"
      },
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [],
          "rooms": [
            {
              "number": "101",
              "seats": 116,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "102",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "103",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "104",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "105",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "106",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "107",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "108",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "110",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "112",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "113",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "115",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "117",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "119",
              "seats": 116,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [],
          "rooms": [
            {
              "number": "201",
              "seats": 120,
              "kind": "多媒体",
              "layout": "固定排椅"
            },
            {
              "number": "202",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "203",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "204",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "205",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "206",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "207",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "208",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "209",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "210",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "211",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "212",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "213",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "214",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "215",
              "seats": 30,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "217",
              "seats": 15,
              "kind": "研讨型",
              "layout": "会议桌"
            },
            {
              "number": "219",
              "seats": 120,
              "kind": "多媒体",
              "layout": "固定排椅"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "基建工程部 · 校园建筑改造",
          "url": "https://jjgcb.pku.edu.cn/sylm/zbyd/142333.htm"
        }
      ]
    },
    "place-old-geo": {
      "subcategory": "",
      "parentId": "old-geo-building",
      "source": {
        "title": "教务部 · 学术研讨空间预约管理办法",
        "url": "https://dean.pku.edu.cn/userfiles/upload/download/202508270828304042.pdf"
      },
      "summary": "至少 3 人的小组可预约空闲小教室。教室外有休息区，可短暂交流。",
      "address": "老地学楼 · 研讨教室及三层休息区",
      "hours": "第 3–15 教学周，按预约系统可选时段",
      "note": "在校内门户小教室预约系统选择人数和时段，按预约结果去对应房间。",
      "tags": [
        "小组讨论",
        "研讨室",
        "小教室预约"
      ],
      "updated": "2026-12-12",
      "features": [
        "小组讨论",
        "预约研讨空间"
      ],
      "additionalSources": [
        {
          "title": "北大新闻网 · 老地学楼改造",
          "url": "https://news.pku.edu.cn/info/2981/2645211.htm"
        },
        {
          "title": "教务部 · 小教室预约",
          "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
        }
      ]
    },
    "place-dorm-hall": {
      "subcategory": "public",
      "parentId": "",
      "features": [
        "学生公寓窗口业务"
      ],
      "updated": "2026-12-12",
      "source": {
        "title": "学生公寓管理服务中心 · 服务窗口安排",
        "url": "https://dorm.pku.edu.cn/sylm/tzgg/zxtz/1064gyzx160972.htm"
      }
    },
    "place-centennial-hall": {
      "subcategory": "culture",
      "parentId": "",
      "summary": "看电影、演出或听音乐会可在此入场。先在票面确认是观众厅还是多功能厅。",
      "address": "新太阳学生中心北侧 · 百周年纪念讲堂",
      "hours": "按当日演出或放映场次入场",
      "updated": "2026-12-12",
      "action": {
        "label": "查看场次与购票",
        "url": "https://pkuhall.pku.edu.cn/hdgp/"
      },
      "features": [
        "观众厅",
        "李莹厅",
        "演出购票"
      ],
      "source": {
        "title": "百周年纪念讲堂 · 场地一览",
        "url": "https://pkuhall.pku.edu.cn/gyjt/cdyl/index.htm"
      },
      "additionalSources": [
        {
          "title": "百周年纪念讲堂 · 活动购票",
          "url": "https://pkuhall.pku.edu.cn/hdgp/"
        },
        {
          "title": "国际合作部 · 校园商店（2022 年）",
          "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
        },
        {
          "title": "基建工程部 · 校园建筑改造",
          "url": "https://jjgcb.pku.edu.cn/sylm/zbyd/142333.htm"
        }
      ]
    },
    "place-hesheng": {
      "subcategory": "culture",
      "parentId": "library",
      "hours": "每日 08:00–22:00",
      "summary": "想出声朗读、排练 PPT 或听音乐，可到图书馆南配楼地下一层。这里还配有电影放映设备。",
      "note": "集体活动前先看馆方的场地安排。",
      "tags": [
        "朗读",
        "试讲",
        "看电影",
        "小组讨论"
      ],
      "updated": "2026-12-12",
      "features": [
        "视听空间"
      ],
      "source": {
        "title": "北大图书馆 · 服务时间与空间布局",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 空间座位预约",
          "url": "https://www.lib.pku.edu.cn/3wxbz/39kjzwyy/index.htm"
        }
      ]
    },
    "place-campus-hospital": {
      "subcategory": "public",
      "parentId": "",
      "address": "校区东北部，经济学院以东 · 北京大学医院",
      "updated": "2026-12-12",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    }
  },
  "additions": [
    {
      "id": "campus-card-center",
      "name": "校园卡管理和结算中心",
      "category": "service",
      "area": "燕园校区",
      "summary": "查看理科一号楼1156室校园卡业务窗口和咨询电话，地址来自2025年窗口调整通知。",
      "address": "理科一号楼1156室（据2025年公告）",
      "hours": "以办理窗口通知为准",
      "tags": [],
      "aliases": [
        "校园卡",
        "补卡",
        "充值"
      ],
      "features": [],
      "source": {
        "title": "北大计算中心：校园卡中心搬迁通知",
        "url": "https://netportal.pku.edu.cn/announce/tz20250508115541.jsp"
      },
      "verified": "pending",
      "updated": "2026-11-18",
      "floors": [],
      "note": "有日期的窗口地址。原新太阳B117为旧址，前往前核对当前公告。"
    },
    {
      "id": "nearby-parcel",
      "name": "近邻宝快递服务中心",
      "category": "service",
      "area": "燕园校区",
      "summary": "查找34B楼旁的近邻宝快递服务中心，办理寄件或取件。",
      "address": "燕园校区34B楼旁（据站点走访资料）",
      "hours": "待现场核实",
      "tags": [],
      "aliases": [
        "近邻宝",
        "寄件",
        "取件"
      ],
      "features": [],
      "source": {
        "title": "燕园街道办事处：快递站点走访",
        "url": "https://www.yanyuan.lb.pku.edu.cn/xxyw/1111yanyuangb170193.htm"
      },
      "verified": "pending",
      "updated": "2026-11-18",
      "floors": [],
      "note": "站点位置源自走访资料，当前营业情况待核实。"
    },
    {
      "id": "place-wenshi",
      "name": "文史楼",
      "category": "teaching",
      "area": "燕园校区",
      "summary": "查看文史楼在图书馆片区的位置，结合课表和楼牌查找教室。",
      "address": "燕园校区文史楼，图书馆一带",
      "hours": "开放与入口待核实",
      "tags": [],
      "aliases": [
        "文史楼"
      ],
      "features": [],
      "source": {
        "title": "北大新闻网 · 地学楼与周边教学建筑",
        "url": "https://news.pku.edu.cn/info/2981/2645211.htm"
      },
      "verified": "official",
      "updated": "2026-11-18",
      "floors": [],
      "note": "楼层、具体入口和无障碍路线以现场标识为准。"
    },
    {
      "id": "place-old-geo",
      "name": "老地学楼讨论空间",
      "category": "study",
      "area": "燕园校区",
      "summary": "查找老地学楼的讨论空间，查看教务部的预约条件及使用说明。",
      "address": "老地学楼内，具体房间见教务部说明",
      "hours": "按教务部使用说明核对预约和时段",
      "tags": [],
      "aliases": [
        "老地学楼",
        "讨论室",
        "研讨空间"
      ],
      "features": [],
      "source": {
        "title": "教务部 · 学术研讨空间预约管理办法",
        "url": "https://dean.pku.edu.cn/userfiles/upload/download/202508270828304042.pdf"
      },
      "verified": "official",
      "updated": "2026-11-18",
      "floors": [],
      "note": "优先核对可约时段、申请资格和房间。"
    },
    {
      "id": "place-dorm-hall",
      "name": "28 楼学生公寓业务办理大厅",
      "category": "service",
      "area": "燕园校区",
      "summary": "查找28楼地下一层的学生公寓业务窗口及办理说明。",
      "address": "28楼地下一层",
      "hours": "以公寓管理服务中心当期通知为准",
      "tags": [],
      "aliases": [
        "学生公寓大厅",
        "宿舍",
        "公寓窗口"
      ],
      "features": [],
      "source": {
        "title": "学生公寓管理服务中心 · 服务窗口安排",
        "url": "https://dorm.pku.edu.cn/sylm/tzgg/zxtz/1064gyzx160972.htm"
      },
      "verified": "official",
      "updated": "2026-11-18",
      "floors": [],
      "note": "办理前核对材料、窗口和服务时间。"
    },
    {
      "id": "place-centennial-hall",
      "name": "百周年纪念讲堂",
      "category": "service",
      "area": "燕园校区",
      "summary": "查找百周年纪念讲堂及观众厅、李莹厅等演出空间。",
      "address": "百周年纪念讲堂",
      "hours": "以活动场次通知为准",
      "tags": [],
      "aliases": [
        "纪念讲堂",
        "演出",
        "购票"
      ],
      "features": [],
      "source": {
        "title": "百周年纪念讲堂 · 场地一览",
        "url": "https://pkuhall.pku.edu.cn/gyjt/cdyl/index.htm"
      },
      "verified": "official",
      "updated": "2026-11-18",
      "floors": [],
      "note": "先核对场次对应厅名和入场安排。"
    },
    {
      "id": "place-hesheng",
      "name": "图书馆和声厅",
      "category": "service",
      "area": "燕园校区",
      "summary": "查找图书馆南配楼B1的和声厅，并查看视听服务及使用安排。",
      "address": "图书馆南配楼 B1",
      "hours": "以馆方当期使用与活动安排为准",
      "tags": [],
      "aliases": [
        "和声厅",
        "南配楼",
        "视听"
      ],
      "features": [],
      "source": {
        "title": "北大图书馆 · 服务时间与空间布局",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "verified": "official",
      "updated": "2026-11-18",
      "floors": [],
      "note": "先在总馆空间布局中确认楼区。"
    },
    {
      "id": "place-campus-hospital",
      "name": "北京大学医院",
      "category": "service",
      "area": "燕园校区",
      "summary": "在校区图中查找北京大学医院，从医院官网查看就诊服务和公告。",
      "address": "燕园校区校医院，楼栋见校区地图",
      "hours": "各服务时段以医院当期公告为准",
      "tags": [],
      "aliases": [
        "校医院",
        "北京大学校医院"
      ],
      "features": [],
      "source": {
        "title": "北京大学医院 · 就诊服务与通知",
        "url": "https://hospital.pku.edu.cn/"
      },
      "verified": "official",
      "updated": "2026-11-18",
      "floors": [],
      "note": "从校医院官网查找就诊服务和通知。"
    },
    {
      "id": "library-seminar",
      "name": "图书馆研讨室",
      "category": "study",
      "area": "图书馆",
      "address": "西区二层 202、203、204、205 室",
      "summary": "3 人组成一组即可预约。房间有玻璃白板和液晶电视，适合讨论作业和排练展示。",
      "hours": "周一至周五 08:00–17:00",
      "source": {
        "title": "北京大学图书馆 · 空间座位预约",
        "url": "https://www.lib.pku.edu.cn/3wxbz/39kjzwyy/index.htm"
      },
      "tags": [
        "小组讨论",
        "白板",
        "预约"
      ],
      "aliases": [
        "研讨间",
        "讨论室",
        "202",
        "203",
        "204",
        "205",
        "小组作业"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library",
      "note": "主预约人用校园卡号添加另外两名同学。可选日期含当天在内共 7 天，按预约系统余量选房。",
      "action": {
        "label": "预约图书馆空间",
        "url": "https://kjyy.lib.pku.edu.cn/"
      }
    },
    {
      "id": "library-desk",
      "name": "图书馆研修专座",
      "category": "study",
      "area": "图书馆",
      "address": "西区 218、304、313、404、414 室",
      "summary": "专座配有桌面电源、照明和带密码锁的书柜，面向硕博二年级及以上学生和教师。",
      "hours": "开馆日 06:30–22:00",
      "source": {
        "title": "北京大学图书馆 · 空间座位预约",
        "url": "https://www.lib.pku.edu.cn/3wxbz/39kjzwyy/index.htm"
      },
      "tags": [
        "研修专座",
        "桌面电源",
        "需预约"
      ],
      "aliases": [
        "充电",
        "插座",
        "台灯",
        "研修座位",
        "书柜"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "name": "研修座位",
              "location": "西区 218 室",
              "note": "配有桌面电源",
              "type": "room"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "研修座位",
              "location": "西区 304、313 室",
              "note": "配有桌面电源",
              "type": "room"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [
            {
              "name": "研修座位",
              "location": "西区 404、414 室",
              "note": "配有桌面电源",
              "type": "room"
            }
          ]
        }
      ],
      "parentId": "library",
      "note": "开馆日 21:00–24:00 可选座。手机访问预约系统时需连接校园网。",
      "action": {
        "label": "预约图书馆空间",
        "url": "https://kjyy.lib.pku.edu.cn/"
      },
      "power": "218、304、313、404 和 414 室的研修专座配有桌面电源，仅限符合资格的预约读者。"
    },
    {
      "id": "library-sun",
      "name": "图书馆通识参阅厅",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆一层阳光大厅",
      "summary": "在一层阅览通识类图书。大厅也有黑白和彩色打印设备。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "通识",
        "自习",
        "打印"
      ],
      "aliases": [
        "阳光大厅",
        "通识阅览厅"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "library-new",
      "name": "图书馆新书展阅厅",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆东区一层南侧 D110",
      "summary": "想翻看近期入藏的新书，可以从东区一层南侧的 D110 开始。",
      "hours": "每日 08:00–22:00",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "新书",
        "阅览"
      ],
      "aliases": [
        "D110",
        "新书厅"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-art",
      "name": "图书馆艺术阅览室",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆西区 209 室",
      "summary": "在西区二层 209 室查阅艺术类馆藏。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "阅览",
        "自习"
      ],
      "aliases": [
        "美术",
        "艺术史",
        "209",
        "西区209"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-cn-history",
      "name": "图书馆历史学（中文）阅览室",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆西区 223 室",
      "summary": "在西区二层 223 室查阅历史学（中文）类馆藏。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "阅览",
        "自习"
      ],
      "aliases": [
        "中文历史",
        "中国史",
        "223",
        "西区223"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-literature",
      "name": "图书馆中文文学阅览室",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆西区 301 室",
      "summary": "在西区三层 301 室查阅中文文学类馆藏。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "阅览",
        "自习"
      ],
      "aliases": [
        "文学",
        "中文小说",
        "301",
        "西区301"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-foreign",
      "name": "图书馆外文文学阅览室",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆西区 306 室",
      "summary": "在西区三层 306 室查阅外文文学类馆藏。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "阅览",
        "自习"
      ],
      "aliases": [
        "外国文学",
        "外语",
        "306",
        "西区306"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-linguistics",
      "name": "图书馆语言学阅览室",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆西区 309 室",
      "summary": "在西区三层 309 室查阅语言学类馆藏。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "阅览",
        "自习"
      ],
      "aliases": [
        "语言",
        "语言文字",
        "309",
        "西区309"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-history",
      "name": "图书馆外文历史阅览室",
      "category": "study",
      "area": "图书馆",
      "address": "图书馆西区 318 室",
      "summary": "在西区三层 318 室查阅外文历史类馆藏。",
      "hours": "每日 06:30–22:30",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "阅览",
        "自习"
      ],
      "aliases": [
        "世界史",
        "外文历史",
        "318",
        "西区318"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library"
    },
    {
      "id": "library-counter",
      "name": "图书馆借还总台",
      "category": "service",
      "area": "图书馆",
      "address": "西区一层 109 室",
      "summary": "归还图书、办理预约借书或提取闭架图书。南门和东南门另有自助还书机。",
      "hours": "每日 08:00–22:00",
      "source": {
        "title": "北京大学图书馆 · 服务时间与服务分布",
        "url": "https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm"
      },
      "tags": [
        "借书",
        "还书",
        "预约取书"
      ],
      "aliases": [
        "借还书",
        "还书处",
        "西区109",
        "自助还书机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "library",
      "subcategory": "public",
      "note": "提取闭架图书请在 08:00–17:00 之间办理。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "old-geo-building",
      "name": "老地学楼",
      "category": "teaching",
      "area": "图书馆东侧",
      "address": "文史楼与老化学楼之间",
      "summary": "改造时共设 33 间教室，含一层的两间阶梯教室和 31 间小班研讨教室。三层有休息讨论区。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北大新闻网 · 老地学楼改造",
        "url": "https://news.pku.edu.cn/info/2981/2645211.htm"
      },
      "tags": [
        "小班教学",
        "讨论",
        "预约"
      ],
      "aliases": [
        "地学楼",
        "地学",
        "老地学",
        "教学楼",
        "地教"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "阶梯教室",
              "location": "一层",
              "note": "共两间，先看课表再找教室",
              "type": "room"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "name": "研讨与休息区",
              "location": "三层教室外",
              "note": "可在课间短暂休息或交流",
              "type": "room"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "教务部 · 小教室预约",
          "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
        }
      ]
    },
    {
      "id": "erjiao-rooms",
      "name": "二教小组研讨教室",
      "category": "study",
      "area": "二教",
      "address": "二教 · 第五层",
      "summary": "3 人起可预约，用于课程研讨和小组作业。可选教室随排课变化。",
      "hours": "第 3–15 教学周，按系统空闲时段",
      "source": {
        "title": "教务部 · 小教室预约",
        "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
      },
      "tags": [
        "小组讨论",
        "预约",
        "研讨室"
      ],
      "aliases": [
        "二教讨论室",
        "二教小教室"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "erjiao",
      "action": {
        "label": "查看预约办法",
        "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
      }
    },
    {
      "id": "sijiao-rooms",
      "name": "四教小组研讨教室",
      "category": "study",
      "area": "四教",
      "address": "四教 · 小教室",
      "summary": "3 人起可预约，用于课程研讨和小组作业。可选教室随排课变化。",
      "hours": "第 3–15 教学周，按系统空闲时段",
      "source": {
        "title": "教务部 · 小教室预约",
        "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
      },
      "tags": [
        "小组讨论",
        "预约",
        "研讨室"
      ],
      "aliases": [
        "四教讨论室",
        "四教小教室"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "sijiao",
      "action": {
        "label": "查看预约办法",
        "url": "https://dean.pku.edu.cn/web/student_info.php?id=26&type=12"
      }
    },
    {
      "id": "zhihua",
      "name": "智华楼",
      "category": "teaching",
      "area": "数学科学学院",
      "address": "原电教楼 · 数学科学学院",
      "summary": "原电教楼改造而成，东门厅设学习空间。去数学分馆或打印请找 103 室。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "总务部 · 智华楼改造",
        "url": "https://zwb.pku.edu.cn/zwdt/xwdt/50120zwb372517.htm"
      },
      "tags": [
        "数院",
        "阶梯教室",
        "学习空间"
      ],
      "aliases": [
        "电教楼",
        "智华",
        "数院楼",
        "数学楼",
        "数学学院"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "数学科学学院分馆",
              "location": "103 室",
              "note": "分馆内设自助文印设备",
              "type": "room"
            },
            {
              "name": "学习空间",
              "location": "东门厅",
              "note": "可在课间短暂交流",
              "type": "room"
            },
            {
              "type": "printer",
              "name": "数院自助打印点",
              "location": "103 室",
              "note": "打印、复印、扫描",
              "placeId": "print-math"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "remote-sensing",
      "name": "遥感楼",
      "category": "teaching",
      "area": "博雅塔南侧",
      "address": "博雅塔南侧，靠校园东侧",
      "summary": "从南侧辨认入口，西端和中部各有入口。楼内是遥感与地理信息系统研究所。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北大新闻网 · 近现代教学楼",
        "url": "https://news.pku.edu.cn/info/7921/2826341.htm"
      },
      "tags": [
        "科研楼",
        "遥感"
      ],
      "aliases": [
        "遥感所",
        "遥感与地理信息系统研究所"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": []
    },
    {
      "id": "philosophy",
      "name": "哲学楼",
      "category": "teaching",
      "area": "图书馆片区",
      "address": "图书馆周边教学建筑群 · 哲学楼",
      "summary": "按课表楼名查找哲学楼。哲学系自助打印点另设在老化学楼西配楼二层。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北大新闻网 · 近现代教学楼",
        "url": "https://news.pku.edu.cn/info/7921/2826341.htm"
      },
      "tags": [
        "教学楼",
        "哲学"
      ],
      "aliases": [
        "哲学教学楼",
        "哲学系楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "chem-west",
      "name": "老化学楼西配楼",
      "category": "teaching",
      "area": "图书馆东侧",
      "address": "老化学楼西配楼 · 老地学楼附近",
      "summary": "历史系、哲学系与中文系的文印设备分布在不同楼层。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "院系楼",
        "历史系",
        "哲学系",
        "中文系"
      ],
      "aliases": [
        "老化学楼",
        "化学楼西配楼",
        "老化学西配楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "type": "printer",
              "name": "历史系自助打印点",
              "location": "132 室",
              "note": "打印、复印、扫描",
              "placeId": "print-history"
            }
          ]
        },
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "type": "printer",
              "name": "哲学系自助打印点",
              "location": "二层走廊",
              "note": "打印、复印、扫描",
              "placeId": "print-phil"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "type": "printer",
              "name": "中文系自助打印点",
              "location": "330 室",
              "note": "打印、复印、扫描",
              "placeId": "print-chinese"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北大新闻网 · 老地学楼改造",
          "url": "https://news.pku.edu.cn/info/2981/2645211.htm"
        }
      ]
    },
    {
      "id": "fang",
      "name": "方李邦琴楼",
      "category": "teaching",
      "area": "对外汉语教育学院",
      "address": "对外汉语教育学院大楼",
      "summary": "找信管分馆请去四层 408 室，打印机在 407 室。对外汉语学院的打印点在二层 202 室。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "信管",
        "汉教",
        "分馆"
      ],
      "aliases": [
        "对外汉语大楼",
        "对外汉语教育学院",
        "对外汉语学院",
        "对外汉语楼",
        "方李邦琴大楼",
        "汉教楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "type": "printer",
              "name": "对外汉语学院自助打印点",
              "location": "202 室",
              "note": "打印、复印、扫描",
              "placeId": "print-chinese-language"
            }
          ]
        },
        {
          "level": "4F",
          "name": "四层",
          "items": [
            {
              "type": "printer",
              "name": "信管系自助打印点",
              "location": "407 室",
              "note": "打印、复印、扫描",
              "placeId": "print-im"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        },
        {
          "title": "北大新闻网 · 方李邦琴楼落成",
          "url": "https://news.pku.edu.cn/info/7921/2999441.htm"
        }
      ]
    },
    {
      "id": "science-one",
      "name": "理科一号楼",
      "category": "teaching",
      "area": "理科楼群",
      "address": "理科一号楼 · 理科 1 号楼",
      "summary": "可按房间号查找 1114 教室、1604 分馆。课表写「理教」时请去理科教学楼。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "数学科学学院 · 1114 教室活动",
        "url": "https://math.pku.edu.cn/kxyj/xzky/153680.htm"
      },
      "tags": [
        "教学科研",
        "信息科学"
      ],
      "aliases": [
        "理一",
        "理科1号楼",
        "理科一楼",
        "理科1",
        "理一楼",
        "1114"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    {
      "id": "science-five",
      "name": "理科五号楼",
      "category": "teaching",
      "area": "理科楼群",
      "address": "理科五号楼 · 理科 5 号楼",
      "summary": "社会学系分馆在一层东侧，马克思主义学院分馆在三层，艺术学院文印点在五层。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "社会学系",
        "马院",
        "艺术学院"
      ],
      "aliases": [
        "理五",
        "理科5号楼",
        "理科五楼",
        "理五楼",
        "理科5"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "type": "printer",
              "name": "社会学系自助打印点",
              "location": "119 室",
              "note": "打印、复印、扫描",
              "placeId": "print-soc"
            }
          ]
        },
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "type": "printer",
              "name": "马院自助打印点",
              "location": "320 室",
              "note": "打印、复印、扫描",
              "placeId": "print-marx"
            }
          ]
        },
        {
          "level": "5F",
          "name": "五层",
          "items": [
            {
              "type": "printer",
              "name": "艺术学院自助打印点",
              "location": "545 室",
              "note": "打印、复印、扫描",
              "placeId": "print-art"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "gsm-one",
      "name": "光华管理学院一号楼",
      "category": "teaching",
      "area": "光华管理学院",
      "address": "光华管理学院 1 号楼",
      "summary": "光华分馆在三层 303 和 305 室，打印设备在 305 室。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "光华管理学院 · 教学空间",
        "url": "https://www.gsm.pku.edu.cn/zlfz/jzzt/kjyh.htm"
      },
      "tags": [
        "光华",
        "分馆",
        "教学"
      ],
      "aliases": [
        "光华一号楼",
        "光华1号楼",
        "光华管理学院1号楼",
        "光华一",
        "光华1",
        "老光华"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "3F",
          "name": "三层",
          "items": [
            {
              "type": "printer",
              "name": "光华管理学院自助打印点",
              "location": "305 室",
              "note": "打印、复印、扫描",
              "placeId": "print-gsm"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "gsm-two",
      "name": "光华管理学院二号楼",
      "category": "teaching",
      "area": "光华管理学院",
      "address": "光华管理学院 2 号楼",
      "summary": "上课或参加讲座先核对通知中的楼号。去光华分馆请选一号楼。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "光华管理学院 · 教学空间",
        "url": "https://www.gsm.pku.edu.cn/zlfz/jzzt/kjyh.htm"
      },
      "tags": [
        "光华",
        "教学",
        "讲座"
      ],
      "aliases": [
        "光华二号楼",
        "光华2号楼",
        "光华管理学院2号楼",
        "光华二",
        "光华2",
        "新光华"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    {
      "id": "law",
      "name": "凯原楼",
      "category": "teaching",
      "area": "法学院",
      "address": "北京大学法学院 · 凯原楼",
      "summary": "法学院的维宪模拟法庭、报告厅和图书馆在这里。图书馆位于四层。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "法学院 · 学院设施",
        "url": "https://www.law.pku.edu.cn/xygk/xyss/index.htm"
      },
      "tags": [
        "法学院",
        "模拟法庭",
        "报告厅"
      ],
      "aliases": [
        "法学院楼",
        "法学楼",
        "维宪模拟法庭"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    {
      "id": "government",
      "name": "廖凯原楼",
      "category": "teaching",
      "area": "政府管理学院",
      "address": "政府管理学院 · 廖凯原楼",
      "summary": "政府管理学院分馆在地下一层 B109 至 B110。法学院所在的凯原楼是另一座楼。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "政府管理学院",
        "分馆"
      ],
      "aliases": [
        "政管楼",
        "政府管理学院楼",
        "政管学院"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": []
    },
    {
      "id": "physics",
      "name": "物理学院大楼",
      "category": "teaching",
      "area": "物理学院",
      "address": "物理学院大楼 · 西楼",
      "summary": "从西楼找 B106 室，可到物理学院分馆和自助打印点。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "物理学院",
        "分馆"
      ],
      "aliases": [
        "物理楼",
        "物院",
        "物院西楼",
        "物理西楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "B1",
          "name": "地下一层",
          "items": [
            {
              "type": "printer",
              "name": "物理学院自助打印点",
              "location": "B106 室",
              "note": "打印、复印、扫描",
              "placeId": "print-physics"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "education",
      "name": "教育学院大楼",
      "category": "teaching",
      "area": "教育学院",
      "address": "北京大学教育学院大楼",
      "summary": "一层 101 室是教育学院分馆，室内配有自助打印设备。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "教育学院",
        "分馆"
      ],
      "aliases": [
        "教育楼",
        "教院",
        "教育学院楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "type": "printer",
              "name": "教育学院自助打印点",
              "location": "101 室",
              "note": "打印、复印、扫描",
              "placeId": "print-education"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "journalism",
      "name": "新闻与传播学院大楼",
      "category": "teaching",
      "area": "新闻与传播学院",
      "address": "新闻与传播学院 · 二层",
      "summary": "院系分馆在 218 室。查找打印设备请到二层按标识寻找。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "新闻传播",
        "分馆"
      ],
      "aliases": [
        "新传楼",
        "新闻传播学院",
        "新闻楼",
        "新传学院"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "2F",
          "name": "二层",
          "items": [
            {
              "type": "printer",
              "name": "新闻与传播学院自助打印点",
              "location": "二层",
              "note": "打印、复印、扫描",
              "placeId": "print-media"
            }
          ]
        }
      ],
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    {
      "id": "computer",
      "name": "计算机系大楼",
      "category": "teaching",
      "area": "教学区",
      "address": "计算机系大楼 · 靠校园步道",
      "summary": "从步道一侧辨认入口。建筑改造后的外观可对照下方照片。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "基建工程部 · 校园建筑改造",
        "url": "https://jjgcb.pku.edu.cn/sylm/zbyd/142333.htm"
      },
      "tags": [
        "院系楼",
        "计算机"
      ],
      "aliases": [
        "计算机楼",
        "计算机学院",
        "计算机系",
        "计算机大楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "additionalSources": [
        {
          "title": "总务部 · 教学区步道",
          "url": "https://zwb.pku.edu.cn/zwdt/xwdt/50120zwb373614.htm"
        }
      ]
    },
    {
      "id": "life-science",
      "name": "生命科学科研大楼",
      "category": "teaching",
      "area": "生命科学学院",
      "address": "生命科学科研大楼 · 东侧大门",
      "summary": "青灰色外墙与玻璃幕墙相间。参加学院活动前请核对通知里的楼名和门牌。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "基建工程部 · 生命科学科研大楼",
        "url": "https://jjgcb.pku.edu.cn/gcdt/90992.htm"
      },
      "tags": [
        "生科",
        "科研楼"
      ],
      "aliases": [
        "生科楼",
        "生科院",
        "生命科学大楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": []
    },
    {
      "id": "wangkezhen",
      "name": "王克桢楼",
      "category": "teaching",
      "area": "燕园校区",
      "address": "王克桢楼",
      "summary": "参加讲座时按通知确认楼层和会议室，如 1113 室。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "教育发展研究中心 · 活动地点",
        "url": "https://cheds.pku.edu.cn/xwzx/xyxw/d65959c32f254a01b61cf9f931c1e2ab.htm"
      },
      "tags": [
        "院系楼",
        "讲座"
      ],
      "aliases": [
        "王克祯楼",
        "王克桢",
        "1113"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": []
    },
    {
      "id": "humanities-six",
      "name": "人文学苑六号楼",
      "category": "teaching",
      "area": "人文学苑",
      "address": "人文学苑 6 号楼 · 中文系",
      "summary": "查找中文系活动地点时，先认准人文学苑六号楼，再按通知找房间。",
      "hours": "按课程或院系安排进入",
      "source": {
        "title": "中国语言文学系 · 学院公告",
        "url": "https://chinese.pku.edu.cn/xwgg/bxgg/47f4b9a0e8724d77a608e35893077e39.htm"
      },
      "tags": [
        "中文系",
        "教学"
      ],
      "aliases": [
        "中文系楼",
        "人文学苑6号楼",
        "人文六号楼",
        "人文6号楼"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": []
    },
    {
      "id": "branch-im",
      "name": "信息管理系分馆",
      "category": "study",
      "area": "方李邦琴楼",
      "address": "方李邦琴楼 408 室",
      "summary": "阅览和借书在 408 室。需要打印时去同层 407 室。",
      "hours": "周一至周五 08:00–11:30、13:00–17:00",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "信管系分馆",
        "信管分馆",
        "信管图书馆",
        "信息管理系图书馆",
        "408"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "fang",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "branch-math",
      "name": "数学科学学院分馆",
      "category": "study",
      "area": "智华楼",
      "address": "智华楼 103 室",
      "summary": "在智华楼一层借阅数学文献，103 室也设有自助打印机。",
      "hours": "周一至周五 08:00–12:00、13:00–17:00",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "数学分馆",
        "数院分馆",
        "数院图书馆",
        "数学图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "zhihua",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "branch-soc",
      "name": "社会学系分馆",
      "category": "study",
      "area": "理科五号楼",
      "address": "理科五号楼一层东侧 118、119 室",
      "summary": "从一层东侧进入分馆，找打印机请到 119 室。",
      "hours": "周一至周五 08:00–21:00",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "社会学分馆",
        "社会学图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "science-five",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "branch-marx",
      "name": "马克思主义学院分馆",
      "category": "study",
      "area": "理科五号楼",
      "address": "理科五号楼 320 室",
      "summary": "工作日 17:00 后和周末仅供阅览。要办理借还书，请在工作日 17:00 前到馆。",
      "hours": "周一至周五 08:00–22:00，周末 09:00–21:00",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "马院分馆",
        "马院图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "science-five",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。"
    },
    {
      "id": "branch-physics",
      "name": "物理学院分馆",
      "category": "study",
      "area": "物理学院大楼",
      "address": "物理学院大楼西楼 B106 室",
      "summary": "馆方列出的服务窗口集中在周五下午，借还书请留意时间。",
      "hours": "周五 13:00–16:30",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "物院分馆",
        "物理分馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "physics",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。"
    },
    {
      "id": "branch-law",
      "name": "法学院图书馆",
      "category": "study",
      "area": "凯原楼",
      "address": "凯原楼四层",
      "summary": "在法学院凯原楼四层查阅法学文献。",
      "hours": "周一至周五 08:00–21:40，周六 09:00–17:00",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "院系图书馆"
      ],
      "aliases": [
        "法律图书馆",
        "法学院分馆",
        "法学分馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "law",
      "note": "到访前请向院系确认入馆和借阅资格。"
    },
    {
      "id": "branch-gov",
      "name": "政府管理学院分馆",
      "category": "study",
      "area": "廖凯原楼",
      "address": "廖凯原楼 B109、B110 室",
      "summary": "在地下一层查阅政府管理相关文献。",
      "hours": "周一至周五 09:00–17:00",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "院系图书馆"
      ],
      "aliases": [
        "政管分馆",
        "政管图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "government",
      "note": "到访前请向院系确认入馆和借阅资格。"
    },
    {
      "id": "branch-edu",
      "name": "教育学院分馆",
      "category": "study",
      "area": "教育学院大楼",
      "address": "教育学院大楼一层 101 室",
      "summary": "中午和晚上只对本院师生开放，其他院系的同学可安排在白天前往。",
      "hours": "周日至周五 08:00–22:30，周六 13:00–22:30",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "教院图书馆",
        "教院分馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "education",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。"
    },
    {
      "id": "branch-eecs",
      "name": "信息科学技术学院分馆",
      "category": "study",
      "area": "理科一号楼",
      "address": "理科一号楼 1604 室",
      "summary": "在理科一号楼查阅信息科学相关文献。周五只在上午提供服务。",
      "hours": "周一至周四 08:30–11:30、13:00–17:00，周五 08:30–11:30",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "信科分馆",
        "信息科学与技术学院",
        "信科图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "science-one",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。"
    },
    {
      "id": "branch-gsm",
      "name": "光华管理学院分馆",
      "category": "study",
      "area": "光华管理学院一号楼",
      "address": "光华管理学院一号楼 303、305 室",
      "summary": "借阅管理学资料请到三层。自助打印设备设在 305 室。",
      "hours": "周一至周五 08:00–21:30，周末 08:30–16:30",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "光华分馆",
        "光华图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "gsm-one",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 自助设施",
          "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
        }
      ]
    },
    {
      "id": "branch-news",
      "name": "新闻与传播学院分馆",
      "category": "study",
      "area": "新闻与传播学院大楼",
      "address": "新闻与传播学院 218 室",
      "summary": "到二层 218 室借阅新闻传播类文献。周五下午没有常规服务时段。",
      "hours": "周一至周四 08:30–11:30、13:30–17:00，周五 08:30–11:30",
      "source": {
        "title": "北京大学图书馆 · 分馆服务",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "分馆",
        "阅览",
        "全校借书"
      ],
      "aliases": [
        "新传分馆",
        "新闻传播学院分馆",
        "新传图书馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "journalism",
      "note": "馆方列为面向全校借书的分馆。入馆阅览与借还时段可能不同。"
    },
    {
      "id": "print-im",
      "name": "信管系自助打印点",
      "category": "service",
      "area": "方李邦琴楼",
      "address": "方李邦琴楼 · 407 室",
      "summary": "到四层先看门牌。打印机在 407 室，借书和阅览请到 408 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "信息管理系",
        "信管",
        "信管系",
        "对外汉语大楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "fang",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-chinese-language",
      "name": "对外汉语学院自助打印点",
      "category": "service",
      "area": "方李邦琴楼",
      "address": "方李邦琴楼 · 202 室",
      "summary": "方李邦琴楼 202 室。同楼四层还有信息管理系的设备。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "汉教",
        "对外汉语教育学院",
        "对外汉语大楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "fang",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-education",
      "name": "教育学院自助打印点",
      "category": "service",
      "area": "教育学院大楼",
      "address": "教育学院大楼 · 101 室",
      "summary": "教育学院大楼 101 室。位于一层教育学院分馆内。中午和晚上仅对本院师生开放。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "教院",
        "教育",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "education",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-media",
      "name": "新闻与传播学院自助打印点",
      "category": "service",
      "area": "新闻与传播学院大楼",
      "address": "新闻与传播学院大楼 · 二层",
      "summary": "新闻与传播学院大楼 二层。馆方设备目录标到二层，具体房间请看楼内指示。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "新传",
        "新闻传播学院",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "journalism",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-gsm",
      "name": "光华管理学院自助打印点",
      "category": "service",
      "area": "光华管理学院一号楼",
      "address": "光华管理学院一号楼 · 305 室",
      "summary": "光华管理学院一号楼 305 室。到一号楼三层，在 303 和 305 两间分馆用房中选 305 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "光华",
        "光华1号楼",
        "光华一号楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "gsm-one",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-math",
      "name": "数院自助打印点",
      "category": "service",
      "area": "智华楼",
      "address": "智华楼 · 103 室",
      "summary": "智华楼 103 室。进智华楼后找一层数学科学学院分馆。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "数学学院",
        "数学科学学院",
        "数院",
        "电教楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "zhihua",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-history",
      "name": "历史系自助打印点",
      "category": "service",
      "area": "老化学楼西配楼",
      "address": "老化学楼西配楼 · 132 室",
      "summary": "老化学楼西配楼 132 室。查找一层 132 室。二层和三层另有其他院系设备。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "历史学系",
        "历史",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "chem-west",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-phil",
      "name": "哲学系自助打印点",
      "category": "service",
      "area": "老化学楼西配楼",
      "address": "老化学楼西配楼 · 二层走廊",
      "summary": "老化学楼西配楼 二层走廊。设备在走廊里，目的地是老化学楼西配楼。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "哲学",
        "哲学系",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "chem-west",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-chinese",
      "name": "中文系自助打印点",
      "category": "service",
      "area": "老化学楼西配楼",
      "address": "老化学楼西配楼 · 330 室",
      "summary": "老化学楼西配楼 330 室。从西配楼上三层，按门牌找 330 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "中文",
        "中国语言文学系",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "chem-west",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-soc",
      "name": "社会学系自助打印点",
      "category": "service",
      "area": "理科五号楼",
      "address": "理科五号楼 · 119 室",
      "summary": "理科五号楼 119 室。到一层东侧社会学系分馆，选 119 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "社会学",
        "理科5号楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "science-five",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-marx",
      "name": "马院自助打印点",
      "category": "service",
      "area": "理科五号楼",
      "address": "理科五号楼 · 320 室",
      "summary": "理科五号楼 320 室。在三层的马克思主义学院分馆内。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "马克思主义学院",
        "理科5号楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "science-five",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-art",
      "name": "艺术学院自助打印点",
      "category": "service",
      "area": "理科五号楼",
      "address": "理科五号楼 · 545 室",
      "summary": "理科五号楼 545 室。设备在五层，按门牌找艺术学院 545 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "艺术",
        "理科5号楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "science-five",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-physics",
      "name": "物理学院自助打印点",
      "category": "service",
      "area": "物理学院大楼西楼",
      "address": "物理学院大楼西楼 · B106 室",
      "summary": "物理学院大楼西楼 B106 室。从物理学院西楼到地下一层找物理学院分馆。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "物理楼",
        "物院",
        "物理系",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "physics",
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-arch",
      "name": "考古文博学院自助打印点",
      "category": "service",
      "area": "考古文博学院",
      "address": "考古文博学院 · B202 室",
      "summary": "考古文博学院 B202 室。按院内门牌查找 B202 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "考古",
        "文博",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-sfl",
      "name": "外国语学院自助打印点",
      "category": "service",
      "area": "外院新楼",
      "address": "外院新楼 · B101 室",
      "summary": "外院新楼 B101 室。从外院新楼找 B101 室。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "外院",
        "外语",
        "外国语学院新楼",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-tang",
      "name": "汤先生藏书室自助打印点",
      "category": "service",
      "area": "红二楼",
      "address": "红二楼 · 120 室门前走廊",
      "summary": "红二楼 120 室门前走廊。在 120 室门外即可找到设备。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "汤先生",
        "红二",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "print-sinology",
      "name": "国际汉学家基地自助打印点",
      "category": "service",
      "area": "大雅堂",
      "address": "大雅堂 · 101 室",
      "summary": "大雅堂 101 室。在大雅堂一层 101 室查找。",
      "hours": "由所在分馆管理，出发前确认准入与服务时段",
      "source": {
        "title": "北京大学图书馆 · 自助设施",
        "url": "https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm"
      },
      "tags": [
        "自助打印",
        "复印",
        "扫描"
      ],
      "aliases": [
        "汉学",
        "国际汉学",
        "打印机"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "print",
      "note": "如果无法进入院系楼，可改去图书馆阳光大厅。",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆服务",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ],
      "action": {
        "label": "查看分馆开放安排",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      }
    },
    {
      "id": "new-sun-center",
      "name": "新太阳学生中心",
      "category": "service",
      "area": "南门附近",
      "address": "百周年纪念讲堂南侧，靠近三角地",
      "summary": "学生活动和办事空间，留学生办公室设在这里。地下商店可按楼层查找。",
      "hours": "按各服务窗口安排",
      "source": {
        "title": "国际合作部 · 办公地点",
        "url": "https://www.oir.pku.edu.cn/gywm.htm"
      },
      "tags": [
        "学生活动",
        "办事",
        "书店"
      ],
      "aliases": [
        "新太阳",
        "新太阳中心",
        "留学生办公室"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [
        {
          "level": "1F",
          "name": "一层",
          "items": [
            {
              "name": "学习区与自助打印",
              "location": "一层大厅",
              "note": "2019 年图书馆报道，现状待确认",
              "type": "printer"
            }
          ]
        },
        {
          "level": "B1",
          "name": "地下一层",
          "items": [
            {
              "name": "纪念品店",
              "location": "地下一层",
              "note": "2022 年校园指南收录",
              "type": "room"
            }
          ]
        },
        {
          "level": "B2",
          "name": "地下二层",
          "items": [
            {
              "name": "北大书店与照相馆",
              "location": "地下二层",
              "note": "出发前确认商户当前营业情况",
              "type": "room"
            }
          ]
        }
      ],
      "subcategory": "public",
      "additionalSources": [
        {
          "title": "国际合作部 · 校园商店（2022 年）",
          "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
        },
        {
          "title": "北京大学图书馆 · 2019 年学习区调整",
          "url": "https://www.lib.pku.edu.cn/2xxzzfw/26xwgg/261xwlb/bd4919.htm"
        }
      ]
    },
    {
      "id": "new-sun-study",
      "name": "新太阳一层学习区",
      "category": "study",
      "area": "新太阳学生中心",
      "address": "新太阳学生中心一层大厅",
      "summary": "2019 年图书馆报道记录了大厅的自习桌椅和文印设备。",
      "hours": "当前开放情况待确认",
      "source": {
        "title": "北京大学图书馆 · 2019 年学习区调整",
        "url": "https://www.lib.pku.edu.cn/2xxzzfw/26xwgg/261xwlb/bd4919.htm"
      },
      "tags": [
        "自习",
        "共享学习"
      ],
      "aliases": [
        "新太阳自习室",
        "新太阳自习区"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "new-sun-center"
    },
    {
      "id": "campus-history",
      "name": "北京大学校史馆",
      "category": "service",
      "area": "西门内",
      "address": "西门内荷花池畔",
      "summary": "从西门进校，沿荷花池找校史馆。个人参观请带好学生证等有效证件。",
      "hours": "周二、四、六、日 09:00–16:00，15:45 停止进馆",
      "source": {
        "title": "校史馆 · 参观指南",
        "url": "https://www.xsg.pku.edu.cn/about.html"
      },
      "tags": [
        "校史",
        "展览",
        "参观"
      ],
      "aliases": [
        "校史展",
        "北大校史馆",
        "校史博物馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "culture",
      "note": "法定节假日闭馆。校史馆只接待已入校的访客，团体参观请提前预约。",
      "additionalSources": [
        {
          "title": "国际合作部 · 校园博物馆",
          "url": "https://www.oir.pku.edu.cn/info/1035/5233.htm"
        }
      ]
    },
    {
      "id": "sackler",
      "name": "赛克勒考古与艺术博物馆",
      "category": "service",
      "area": "鸣鹤园",
      "address": "燕园西北部 · 鸣鹤园",
      "summary": "在鸣鹤园看考古与艺术展览。凭有效证件免费参观，临展内容可查馆方公告。",
      "hours": "周二至周日 09:00–17:00，16:30 停止入馆",
      "source": {
        "title": "赛克勒博物馆 · 观众须知",
        "url": "https://www.amsm.pku.edu.cn/cg/gzxz.htm"
      },
      "tags": [
        "考古",
        "展览",
        "博物馆"
      ],
      "aliases": [
        "赛克勒博物馆",
        "赛克勒",
        "考古博物馆",
        "北大博物馆"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "culture",
      "note": "到馆前请留意临时闭馆安排。",
      "additionalSources": [
        {
          "title": "国际合作部 · 校园博物馆",
          "url": "https://www.oir.pku.edu.cn/info/1035/5233.htm"
        },
        {
          "title": "博物馆简介",
          "url": "https://www.amsm.pku.edu.cn/jj1/bwgjj.htm"
        }
      ],
      "action": {
        "label": "查看当前展览",
        "url": "https://www.amsm.pku.edu.cn/"
      }
    },
    {
      "id": "east-gate",
      "name": "北京大学东门",
      "category": "service",
      "area": "校园东侧",
      "address": "校园东侧主入口 · 正对图书馆轴线",
      "summary": "从东门向校内走，主轴线尽端是图书馆。",
      "hours": "出入按学校当日校门管理安排",
      "source": {
        "title": "基建工程部 · 校园建筑改造",
        "url": "https://jjgcb.pku.edu.cn/sylm/zbyd/142333.htm"
      },
      "tags": [
        "校门",
        "入口"
      ],
      "aliases": [
        "北大东门",
        "东门",
        "校门"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public",
      "additionalSources": [
        {
          "title": "北京大学 · 校园参观",
          "url": "https://www.pku.edu.cn/visit.html"
        }
      ]
    },
    {
      "id": "laundry",
      "name": "未名洗衣中心",
      "category": "service",
      "area": "41 号宿舍楼",
      "address": "41 号宿舍楼北角",
      "summary": "校园指南列有衣物清洗、洗鞋和缝补服务。",
      "hours": "店铺与营业时间待现场确认",
      "source": {
        "title": "国际合作部 · 校园商店（2022 年）",
        "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
      },
      "tags": [
        "生活服务",
        "洗衣店"
      ],
      "aliases": [
        "洗衣店",
        "洗衣房",
        "干洗",
        "洗鞋",
        "补衣服",
        "41楼"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public"
    },
    {
      "id": "souvenir",
      "name": "北大纪念品店",
      "category": "service",
      "area": "新太阳学生中心",
      "address": "新太阳学生中心 B1",
      "summary": "购买校园纪念品时可到新太阳地下一层找店。",
      "hours": "店铺与营业时间待现场确认",
      "source": {
        "title": "国际合作部 · 校园商店（2022 年）",
        "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
      },
      "tags": [
        "生活服务",
        "文创"
      ],
      "aliases": [
        "文创",
        "礼物",
        "礼品店",
        "纪念品商店"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "new-sun-center",
      "subcategory": "shopping"
    },
    {
      "id": "barber",
      "name": "31 楼理发店",
      "category": "service",
      "area": "31 号宿舍楼",
      "address": "31 号宿舍楼 B1",
      "summary": "校园指南收录的学生宿舍区理发店，入口通往地下一层。",
      "hours": "店铺与营业时间待现场确认",
      "source": {
        "title": "国际合作部 · 校园商店（2022 年）",
        "url": "https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm"
      },
      "tags": [
        "生活服务",
        "剪头发"
      ],
      "aliases": [
        "剪头发",
        "剪发",
        "理发",
        "31楼"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public"
    },
    {
      "id": "mobile",
      "name": "中国移动营业厅",
      "category": "service",
      "area": "45 甲宿舍楼",
      "address": "45 甲宿舍楼 B1",
      "summary": "与物美超市同在 45 甲地下，可查找移动通信服务。",
      "hours": "店铺与营业时间待现场确认",
      "source": {
        "title": "留学生办公室 · 生活设施及服务",
        "url": "https://isdplus.pku.edu.cn/ORIENTATION/zwb/cyxx1/yysh1/shssjfw.htm"
      },
      "tags": [
        "生活服务",
        "移动办卡"
      ],
      "aliases": [
        "移动办卡",
        "手机卡",
        "电话卡",
        "45甲"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public"
    },
    {
      "id": "unicom",
      "name": "中国联通营业厅",
      "category": "service",
      "area": "29 号宿舍楼",
      "address": "29 号宿舍楼北侧 B1",
      "summary": "从宿舍楼北侧找地下一层入口，办理联通业务。",
      "hours": "店铺与营业时间待现场确认",
      "source": {
        "title": "留学生办公室 · 生活设施及服务",
        "url": "https://isdplus.pku.edu.cn/ORIENTATION/zwb/cyxx1/yysh1/shssjfw.htm"
      },
      "tags": [
        "生活服务",
        "联通办卡"
      ],
      "aliases": [
        "联通办卡",
        "手机卡",
        "电话卡",
        "29楼"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public"
    },
    {
      "id": "id-photo",
      "name": "新太阳照相馆",
      "category": "service",
      "area": "新太阳学生中心",
      "address": "新太阳学生中心 B2",
      "summary": "需要证件照时，可按校园指南到新太阳地下二层找照相馆。",
      "hours": "店铺与营业时间待现场确认",
      "source": {
        "title": "留学生办公室 · 生活设施及服务",
        "url": "https://isdplus.pku.edu.cn/ORIENTATION/zwb/cyxx1/yysh1/shssjfw.htm"
      },
      "tags": [
        "生活服务",
        "证件照"
      ],
      "aliases": [
        "证件照",
        "拍照",
        "照片冲印"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "new-sun-center",
      "subcategory": "public"
    },
    {
      "id": "swim",
      "name": "邱德拔游泳馆",
      "category": "sport",
      "area": "邱德拔体育馆",
      "address": "邱德拔体育馆 · 地下二层 B2",
      "summary": "到地下二层找游泳馆前台。出发前可查看场次并确认入场要求。",
      "hours": "按场馆公告及当日安排",
      "source": {
        "title": "北京大学 · 体育场地设施分布",
        "url": "https://www.pku.edu.cn/detail/2419.html"
      },
      "tags": [
        "游泳",
        "泳池",
        "预约"
      ],
      "aliases": [
        "游泳池",
        "游泳馆",
        "邱德拔游泳池",
        "邱馆游泳"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "qiudeba",
      "note": "场馆咨询电话 010-62744178。",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ],
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      }
    },
    {
      "id": "first-football",
      "name": "一体足球场",
      "category": "sport",
      "area": "第一体育馆",
      "address": "第一体育馆 · 足球场",
      "summary": "在一体找足球场，约场或了解使用安排可联系第一体育馆值班室。",
      "hours": "按场馆公告及当日安排",
      "source": {
        "title": "北京大学 · 体育场地设施分布",
        "url": "https://www.pku.edu.cn/detail/2419.html"
      },
      "tags": [
        "足球",
        "预约"
      ],
      "aliases": [
        "一体足球",
        "第一体育馆足球场"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "first-gym",
      "note": "场馆咨询电话 010-62755698。",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ],
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      }
    },
    {
      "id": "second-tennis",
      "name": "二体网球场",
      "category": "sport",
      "area": "第二体育馆",
      "address": "第二体育馆 · 网球场",
      "summary": "到二体找网球场。预订时核对场号，避免走错场地。",
      "hours": "按场馆公告及当日安排",
      "source": {
        "title": "北京大学 · 体育场地设施分布",
        "url": "https://www.pku.edu.cn/detail/2419.html"
      },
      "tags": [
        "网球",
        "预约"
      ],
      "aliases": [
        "二体网球",
        "第二体育馆网球场"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "second-gym",
      "note": "场馆咨询电话 010-62755699。",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ],
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      }
    },
    {
      "id": "track",
      "name": "五四田径场",
      "category": "sport",
      "area": "五四体育中心",
      "address": "五四体育中心 · 跑廊通往田径场的出口",
      "summary": "经体育中心跑廊前往田径场。安排跑步前留意教学训练和比赛占用时段。",
      "hours": "按场馆公告及当日安排",
      "source": {
        "title": "北京大学 · 体育场地设施分布",
        "url": "https://www.pku.edu.cn/detail/2419.html"
      },
      "tags": [
        "跑步",
        "田径",
        "操场"
      ],
      "aliases": [
        "五四跑道",
        "五四操场",
        "五四运动场",
        "慢跑"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "wusi",
      "note": "场馆咨询电话 010-62756521。",
      "additionalSources": [
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        },
        {
          "title": "北京大学外专之家 · 体育场馆",
          "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1252.htm"
        }
      ],
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      }
    },
    {
      "id": "boyatang",
      "name": "博雅堂书店",
      "category": "service",
      "area": "45 号楼",
      "address": "燕园 45 号楼地下",
      "summary": "位于 45 楼地下，可找图书和教辅材料。新太阳地下另有北大书店。",
      "hours": "营业时段待现场确认",
      "source": {
        "title": "留学生办公室 · 生活服务",
        "url": "https://www.isd.pku.edu.cn/cn/campus/facilities.php"
      },
      "tags": [
        "书店",
        "教辅"
      ],
      "aliases": [
        "博雅堂",
        "45楼书店",
        "买书"
      ],
      "features": [],
      "verified": "pending",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "shopping"
    },
    {
      "id": "basketball",
      "name": "五四篮球场",
      "category": "sport",
      "area": "五四体育中心",
      "address": "三教以南、五四田径场以北",
      "summary": "在三教和五四田径场之间的球场约球。出发前可查看场馆公告。",
      "hours": "按场地当日安排",
      "source": {
        "title": "高德地图 · 北京大学五四篮球场",
        "url": "https://www.amap.com/place/B000A9PICG"
      },
      "tags": [
        "篮球",
        "运动"
      ],
      "aliases": [
        "五四篮球",
        "篮球场",
        "五四球场"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "parentId": "wusi",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        },
        {
          "title": "体育教研部 · 场馆电话",
          "url": "https://pe.pku.edu.cn/lxwm/cgcd.htm"
        }
      ],
      "action": {
        "label": "查看可约场次",
        "url": "https://epe.pku.edu.cn/venue/PKU/home"
      }
    },
    {
      "id": "linhuxuan",
      "name": "临湖轩",
      "category": "service",
      "area": "未名湖南岸",
      "address": "未名湖南岸 · 临湖轩",
      "summary": "临湖轩掩映在湖南岸的竹木间，1931 年由冰心命名。",
      "hours": "外观可沿湖辨认，室内用于接待",
      "source": {
        "title": "国际合作部 · 办公地点",
        "url": "https://www.oir.pku.edu.cn/gywm.htm"
      },
      "tags": [
        "校园建筑",
        "未名湖"
      ],
      "aliases": [
        "临湖轩",
        "湖边"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "culture"
    },
    {
      "id": "south-pavilion",
      "name": "南阁",
      "category": "service",
      "area": "图书馆西北侧",
      "address": "北阁以南，俄文楼西侧",
      "summary": "国际合作部、港澳台办公室的办公地点。与北阁合称姊妹阁。",
      "hours": "按部门办公通知",
      "source": {
        "title": "国际合作部 · 办公地点",
        "url": "https://www.oir.pku.edu.cn/gywm.htm"
      },
      "tags": [
        "国际交流",
        "办事"
      ],
      "aliases": [
        "国际合作部",
        "港澳台办公室",
        "甘德阁"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public",
      "additionalSources": [
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    {
      "id": "boya-tower",
      "name": "博雅塔",
      "category": "service",
      "area": "未名湖东南",
      "address": "未名湖东南岸，遥感楼以北",
      "summary": "辨认教学区与湖区的地标。往南可到遥感楼，往西可沿湖散步。",
      "hours": "室外地标，遵守校园开放安排",
      "source": {
        "title": "北京大学 · 校园参观",
        "url": "https://www.pku.edu.cn/visit.html"
      },
      "tags": [
        "校园建筑",
        "湖畔"
      ],
      "aliases": [
        "水塔",
        "博雅塔"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "culture",
      "additionalSources": [
        {
          "title": "北大新闻网 · 近现代教学楼",
          "url": "https://news.pku.edu.cn/info/7921/2826341.htm"
        }
      ]
    },
    {
      "id": "weiming",
      "name": "未名湖",
      "category": "service",
      "area": "燕园北部",
      "address": "图书馆以北，博雅塔西侧",
      "summary": "沿湖南岸可找临湖轩，东南岸是博雅塔。",
      "hours": "室外区域，遵守校园开放安排",
      "source": {
        "title": "北京大学 · 校园参观",
        "url": "https://www.pku.edu.cn/visit.html"
      },
      "tags": [
        "湖畔",
        "散步"
      ],
      "aliases": [
        "未名湖畔",
        "湖边",
        "未名湖"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "culture",
      "additionalSources": [
        {
          "title": "国际合作部 · 办公地点",
          "url": "https://www.oir.pku.edu.cn/gywm.htm"
        },
        {
          "title": "北京大学图书馆 · 分馆地图底图",
          "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
        }
      ]
    },
    {
      "id": "west-gate",
      "name": "北京大学西门",
      "category": "service",
      "area": "燕园校区",
      "address": "校园西侧 · 办公楼以西",
      "summary": "去办公楼和校史馆，可先在西门一带辨认方向。",
      "hours": "出入按学校当日校门管理安排",
      "source": {
        "title": "北京大学图书馆 · 分馆地图底图",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "校门",
        "入口"
      ],
      "aliases": [
        "北大西门",
        "西校门",
        "西门"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public",
      "additionalSources": [
        {
          "title": "北京大学 · 校园参观",
          "url": "https://www.pku.edu.cn/visit.html"
        }
      ]
    },
    {
      "id": "south-gate",
      "name": "北京大学南门",
      "category": "service",
      "area": "燕园校区",
      "address": "校园南侧 · 新闻与传播学院附近",
      "summary": "进校往北可去方李邦琴楼和新太阳学生中心。",
      "hours": "出入按学校当日校门管理安排",
      "source": {
        "title": "北京大学图书馆 · 分馆地图底图",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "校门",
        "入口"
      ],
      "aliases": [
        "北大南门",
        "南校门",
        "南门"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public",
      "additionalSources": [
        {
          "title": "北京大学 · 校园参观",
          "url": "https://www.pku.edu.cn/visit.html"
        }
      ]
    },
    {
      "id": "southeast-gate",
      "name": "北京大学东南门",
      "category": "service",
      "area": "燕园校区",
      "address": "校园东南侧 · 理科二号楼与邱德拔之间",
      "summary": "去邱德拔体育馆或英杰交流中心，可从东南门一带找路。",
      "hours": "出入按学校当日校门管理安排",
      "source": {
        "title": "北京大学图书馆 · 分馆地图底图",
        "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
      },
      "tags": [
        "校门",
        "入口"
      ],
      "aliases": [
        "东南门",
        "北大东南门"
      ],
      "features": [],
      "verified": "official",
      "updated": "2026-12-12",
      "floors": [],
      "subcategory": "public",
      "additionalSources": [
        {
          "title": "北京大学 · 校园参观",
          "url": "https://www.pku.edu.cn/visit.html"
        }
      ]
    }
  ],
  "entryUrls": {
    "guide-24": "https://dean.pku.edu.cn/web/student_info.php?id=47&type=12",
    "link-venue": "https://epe.pku.edu.cn/venue/PKU/home"
  },
  "amap": {
    "library": "B000A192CC",
    "old-geo-building": "B000A80CV9",
    "place-centennial-hall": "B000A842OP",
    "sackler": "B000A81FC1",
    "campus-history": "B000A7ORT7",
    "basketball": "B000A9PICG"
  },
  "mapPoints": {
    "library": [
      53.511,
      56.49
    ],
    "yijiao": [
      53.511,
      50.052
    ],
    "erjiao": [
      64.93,
      72.274
    ],
    "sanjiao": [
      66.445,
      77.466
    ],
    "sijiao": [
      67.701,
      74.507
    ],
    "lijiao": [
      65.336,
      59.865
    ],
    "nongyuan": [
      62.232,
      76.22
    ],
    "xueyi": [
      44.013,
      87.487
    ],
    "xuewu": [
      40.466,
      77.466
    ],
    "shaoyuan": [
      35.255,
      57.217
    ],
    "yannan": [
      54.841,
      67.705
    ],
    "songlin": [
      44.715,
      86.137
    ],
    "qiudeba": [
      72.801,
      80.945
    ],
    "wusi": [
      63.821,
      87.902
    ],
    "first-gym": [
      58.906,
      33.645
    ],
    "second-gym": [
      45.565,
      65.992
    ],
    "wumart": [
      36.918,
      74.455
    ],
    "familymart": [
      50.296,
      81.153
    ],
    "print-29": [
      50.296,
      81.153
    ],
    "yiyuan": [
      40.466,
      81.153
    ],
    "tongyuan": [
      40.835,
      62.773
    ],
    "place-wenshi": [
      60.015,
      56.231
    ],
    "place-dorm-hall": [
      53.067,
      81.983
    ],
    "place-centennial-hall": [
      54.656,
      70.145
    ],
    "place-campus-hospital": [
      69.032,
      24.87
    ],
    "old-geo-building": [
      60.126,
      58.982
    ],
    "zhihua": [
      60.052,
      71.495
    ],
    "remote-sensing": [
      62.786,
      46.366
    ],
    "philosophy": [
      54.952,
      64.953
    ],
    "science-one": [
      64.967,
      66.251
    ],
    "science-five": [
      70.806,
      73.053
    ],
    "gsm-one": [
      60.015,
      65.732
    ],
    "gsm-two": [
      64.302,
      29.751
    ],
    "law": [
      65.632,
      40.083
    ],
    "government": [
      71.766,
      31.308
    ],
    "education": [
      59.497,
      78.712
    ],
    "journalism": [
      59.276,
      90.447
    ],
    "life-science": [
      69.401,
      53.063
    ],
    "wangkezhen": [
      73.688,
      91.121
    ],
    "print-arch": [
      37.916,
      22.793
    ],
    "new-sun-center": [
      55.617,
      77.414
    ],
    "campus-history": [
      38.84,
      48.91
    ],
    "sackler": [
      36.918,
      31.568
    ],
    "east-gate": [
      74.169,
      55.971
    ],
    "laundry": [
      38.766,
      91.796
    ],
    "barber": [
      47.635,
      81.983
    ],
    "mobile": [
      36.918,
      74.455
    ],
    "unicom": [
      50.296,
      81.153
    ],
    "boyatang": [
      36.659,
      77.051
    ],
    "basketball": [
      65.669,
      81.205
    ],
    "second-tennis": [
      41.39,
      65.836
    ],
    "linhuxuan": [
      48.004,
      45.742
    ],
    "south-pavilion": [
      42.572,
      51.765
    ],
    "boya-tower": [
      59.719,
      40.187
    ],
    "weiming": [
      53.806,
      37.124
    ],
    "west-gate": [
      32.816,
      48.962
    ],
    "south-gate": [
      57.465,
      94.86
    ],
    "southeast-gate": [
      74.908,
      69.315
    ],
    "fang": [
      59.608,
      84.891
    ],
    "physics": [
      79.268,
      49.481
    ],
    "chem-west": [
      59.276,
      60.8
    ]
  },
  "mapSource": {
    "title": "北京大学图书馆 · 分馆地图底图",
    "url": "https://www.lib.pku.edu.cn/3wxbz/38fgjfwss/index.htm"
  }
};
