/* 地点资料来自校方公开页面；“官方收录”不代表已完成现场核验。 */
(function () {
  const source = {
    classroom: {title:'北京大学教室资源网',url:'https://classroom.pku.edu.cn/'},
    study: {title:'北京大学：公共教室自习服务说明',url:'https://news.pku.edu.cn/xwzh/7ff26c17fbf74469bd5695c4d029b842.htm'},
    library: {title:'北京大学图书馆：服务时间与空间布局',url:'https://lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm'},
    printer: {title:'北京大学图书馆：自助服务设备分布',url:'https://lib.pku.edu.cn/3wxbz/310zzss/index.htm'},
    printerLegacy: {title:'北京大学图书馆：自助服务目录',url:'https://www.lib.pku.edu.cn/portal/cn/fw/kongjiansheshi/zizhufuwu?qt-content_page_selfservice=2'},
    dining: {title:'北京大学餐饮中心：食堂名录',url:'https://cyzx.pku.edu.cn/bmgk/zzjg/index.htm'},
    sport: {title:'北京大学智慧场馆管理系统',url:'https://epe.pku.edu.cn/venue/home?id=1'},
    shops: {title:'北京大学留学生办公室：生活设施及服务',url:'https://isdplus.pku.edu.cn/ORIENTATION/zwb/cyxx1/yysh1/shssjfw.htm'},
    stores: {title:'北京大学国际学者服务平台：校内商店',url:'https://www.oir.pku.edu.cn/gjxzzxfwpten/Campus_Life/Stores_and_Shops.htm'}
  };
  const place = (id,name,category,area,summary,tags,aliases,features,address,ref,extra={}) => ({
    id,name,category,area,summary,tags,aliases,features,address,
    hours:'以现场公告为准',verified:'official',source:source[ref],updated:'2026-10-28',floors:[],...extra
  });
  const printer = (location) => ({type:'printer',name:'自助打印 / 复印 / 扫描',location,note:'官方目录收录；机器是否可用请现场确认。',verified:'official'});
  window.PLACES = [
    place('library','北京大学图书馆','study','图书馆','查找阅览、自习空间和馆内自助文印点。',['阅览','自习','自助打印'],['北大图书馆','总馆','图图','图书馆'],['自习空间','阅览','打印','复印','扫描'],'燕园校区 · 北京大学图书馆','library',{
      note:'各区域开放安排不同；座位、入馆与预约规则请查看馆方最新通知。插座位置尚未实测。',
      floors:[
        {level:'1F',name:'一层',items:[printer('阳光大厅')]},
        {level:'2F',name:'二层',items:[printer('西区201室内'),printer('东区二层服务台')]},
        {level:'3F',name:'三层',items:[printer('东区三层服务台')]},
        {level:'4F',name:'四层',items:[printer('西区409室外')]}
      ],facilitySource:source.printer
    }),
    place('library-east','图书馆东区阅览空间','study','图书馆','按馆藏与阅读需求选择东区空间，出发前查看服务安排。',['阅读','自习'],['东馆','图书馆东区'],['阅览','自习空间'],'北京大学图书馆东区','library'),
    place('library-201','图书馆西区201阅览室','study','图书馆','查找西区201阅览空间与室内文印设备；现行空间布局标为哲学阅览室。',['阅览','文印','哲学'],['201','西区201','哲学阅览室'],['阅览','自助打印'],'北京大学图书馆西区201室','library',{
      floors:[{level:'2F',name:'二层',items:[printer('西区201室内')]}],
      note:'阅览空间名称以馆方现行空间布局为准；文印点由官方设备目录收录，设备状态请现场确认。',facilitySource:source.printer
    }),
    place('yijiao','第一教学楼','teaching','教学区','按课表找到一教，自习前可先查询教室使用情况。',['上课','教学楼'],['一教','1教','第一教学楼'],['教室查询'],'燕园校区 · 第一教学楼','classroom'),
    place('erjiao','第二教学楼','teaching','教学区','二教的课程教室和空闲教室，可通过官方教室资源网查询。',['上课','教学楼'],['二教','2教','第二教学楼'],['教室查询'],'燕园校区 · 第二教学楼','classroom'),
    place('sanjiao','第三教学楼','teaching','教学区','查找三教教室，安排上课与课间行程。',['上课','教学楼'],['三教','3教','第三教学楼'],['教室查询'],'燕园校区 · 第三教学楼','classroom'),
    place('sijiao','第四教学楼','teaching','教学区','查找四教并进入官方教室查询入口。',['上课','教学楼'],['四教','4教','第四教学楼'],['教室查询'],'燕园校区 · 第四教学楼','classroom'),
    place('lijiao','理科教学楼','teaching','教学区','查询理教的空闲教室，也可查看楼内健身中心。',['上课','理教'],['理教','理科教学楼','理科教室楼'],['教室查询'],'燕园校区 · 理科教学楼','classroom'),
    place('nongyuan','农园食堂','food','生活区','到农园选择日常餐食；不同楼层与窗口安排请看现场告示。',['食堂','午餐','晚餐'],['农园','农园餐厅','吃饭'],['校内餐饮'],'燕园校区 · 农园食堂','dining'),
    place('jiayuan','家园食堂','food','生活区','课间吃饭、晚餐相约，可先收藏家园再查看餐饮中心通知。',['食堂','午餐','晚餐'],['家园','家园餐厅','鸡腿饭','吃饭'],['校内餐饮'],'燕园校区 · 家园食堂','dining'),
    place('xueyi','学一食堂','food','生活区','食堂名录收录的校内就餐地点，营业窗口以当天为准。',['食堂','日常用餐'],['学一','学一餐厅','学生一食堂'],['校内餐饮'],'燕园校区 · 学一食堂','dining'),
    place('xuewu','学五食堂','food','生活区','查看学五位置条目，前往用餐前留意窗口营业安排。',['食堂','日常用餐'],['学五','学五餐厅','学生五食堂'],['校内餐饮'],'燕园校区 · 学五食堂','dining'),
    place('shaoyuan','勺园食堂','food','生活区','勺园的餐饮空间；具体楼层、餐厅及支付方式以现场为准。',['食堂','餐饮'],['勺园','勺园餐厅','勺园西餐厅'],['校内餐饮'],'燕园校区 · 勺园食堂','dining'),
    place('yannan','燕南美食','food','生活区','餐饮中心名录中的燕南美食，适合加入日常用餐收藏。',['食堂','餐饮'],['燕南','燕南食堂','燕南美食'],['校内餐饮'],'燕园校区 · 燕南美食','dining'),
    place('songlin','松林快餐','food','生活区','查找松林用餐地点，具体品类与售卖时段以当日为准。',['快餐','餐饮'],['松林','松林食堂','包子'],['校内餐饮'],'燕园校区 · 松林快餐','dining'),
    place('qiudeba','邱德拔体育馆','sport','体育区','球类与健身场地可进入智慧场馆系统查看可预约项目。',['运动','预约','室内'],['邱德拔','邱馆','邱德拔体育馆'],['场地预约','羽毛球','篮球','健身'],'燕园校区 · 邱德拔体育馆','sport',{
      note:'此处不展示实时余位；开放时段和项目以智慧场馆系统为准。'
    }),
    place('wusi','五四体育中心','sport','体育区','查找跑步与球类运动空间，使用安排请查看官方场馆通知。',['运动','球类'],['五四','五四体育场','五四操场','五四运动场'],['场地预约','篮球','网球','排球'],'燕园校区 · 五四体育中心','sport'),
    place('first-gym','第一体育馆','sport','体育区','官方场馆平台收录的体育空间，项目与可约时间按平台显示。',['运动','球类'],['一体','第一体育馆'],['场地预约','篮球'],'燕园校区 · 第一体育馆','sport'),
    place('second-gym','第二体育馆','sport','体育区','查看第二体育馆相关场地，按预约规则安排运动。',['运动','球类'],['二体','第二体育馆'],['场地预约','网球','篮球'],'燕园校区 · 第二体育馆','sport'),
    place('lijiao-fitness','理教健身中心','sport','教学区','在官方场馆平台查看理教的健身与乒乓球项目。',['运动','健身'],['理教健身房','理教健身中心','乒乓球'],['场地预约','健身','乒乓球'],'燕园校区 · 理科教学楼','sport'),
    place('library-print','图书馆自助文印点','service','图书馆','打印、复印、扫描可先选馆内楼层，再按目录找到设备。',['自助打印','复印','扫描'],['打印机','自助打印机','打印','印资料','文印','彩印'],['打印','复印','扫描'],'北京大学图书馆 · 阳光大厅及各楼层服务点','printer',{
      floors:[{level:'1F',name:'一层',items:[printer('阳光大厅')]},{level:'2F',name:'二层',items:[printer('西区201室内'),printer('东区二层服务台')]},{level:'3F',name:'三层',items:[printer('东区三层服务台')]},
        {level:'4F',name:'四层',items:[printer('西区409室外')]}],
      note:'支持在线提交打印任务。设备数量、费用与可用状态请以当前馆方页面及现场屏幕为准。',
      action:{label:'进入官方云打印',url:'http://cprint.lib.pku.edu.cn/'}
    }),
    place('new-sun-print','新太阳自助文印点','service','生活区','图书馆既有目录收录的新太阳文印设备，具体楼层待现场确认。',['自助打印','待核实'],['新太阳打印','新太阳打印机','自助打印机','彩色打印'],['打印','复印','扫描'],'新太阳学生中心 · 设备具体位置待核实','printerLegacy',{
      verified:'pending',note:'旧版官方设备目录收录；当前设备是否仍在运营、所在楼层待实地核验。'
    }),
    place('wumart','物美超市（45甲）','service','生活区','购买日用品与食品的生活服务点，指南所列位置为45甲地下一层。',['超市','便利店','待核实'],['物美','45甲','便利店','小卖部','买水','买零食'],['日用品','食品饮料'],'45甲宿舍楼 · B1层','shops',{
      verified:'pending',note:'官方生活指南收录；店名、营业情况、出入口与时段仍需现场核实。',floors:[{level:'B1',name:'地下一层',items:[{type:'shop',name:'物美超市',location:'45甲宿舍楼B1层',note:'官方指南所列位置，待现场复核。',verified:'pending'}]}]
    }),
    place('familymart','全家便利店（29楼）','service','生活区','位于29楼地下一层，主要提供食品、饮料和日用品。',['便利店','食品饮料','待核实'],['全家','FamilyMart','29楼','便利店','买水','小卖部'],['食品饮料','日用品'],'29楼商业区 · B1层','shops',{
      verified:'pending',note:'历史资料曾提到全天营业，当前开放时段和入口请以现场为准。',floors:[{level:'B1',name:'地下一层',items:[{type:'shop',name:'便利店',location:'29楼商业区地下一层',note:'店名与营业状态待现场核实。',verified:'pending'}]}]
    }),
    place('print-29','29楼地下图文服务','service','生活区','29楼地下一层设有图文服务区，可查找打印、复印服务。',['打印','复印','待核实'],['29楼打印店','打印店','印刷','复印店'],['打印','复印'],'29楼商业区 · B1层','shops',{
      verified:'pending',note:'指南标注了服务区域，店铺名称、价格和营业时间需现场核实。'
    }),
    place('pku-bookstore','北大书店（新太阳）','service','生活区','国际学者服务平台收录的书店条目，供查找图书文具服务。',['书店','文具','待核实'],['北大书店','新太阳书店','文具店'],['图书','文具'],'新太阳学生中心 · B2层','stores',{
      verified:'pending',note:'来源为2022年官方指南；当前店铺名称与营业状态待现场确认。'
    }),
    place('socket-demo','楼层插座示意 · 功能演示','study','功能演示','体验“选楼层 → 找插座”的交互。全部为示例，不对应真实楼宇。',['插座','充电','仅演示'],['插头','电源','充电口','插座位置','充电'],['插座示意'],'功能演示 · 不对应真实校园地点','library',{
      verified:'demo',source:{title:'小组交互设计示例（无实测数据）',url:''},
      note:'所有方位、数量和设施均为虚构示例，不可用于前往导航。待小组完成逐层拍照与记录后替换。',
      floors:[
        {level:'1F',name:'一层（示意）',items:[{type:'socket',name:'示例插座 A',location:'示意空间 · 北侧长桌',note:'仅用于展示交互，不是实测位置。',verified:'demo'},{type:'socket',name:'示例插座 B',location:'示意空间 · 入口侧墙面',note:'仅用于展示交互，不是实测位置。',verified:'demo'}]},
        {level:'2F',name:'二层（示意）',items:[{type:'socket',name:'示例插座 C',location:'示意空间 · 靠窗座位',note:'仅用于展示交互，不是实测位置。',verified:'demo'}]}
      ]
    })
  ];
  /* 追加已核对官方来源的餐饮地点。 */
  window.PLACES.push(...[
  {
    "id": "yiyuan",
    "name": "艺园餐厅",
    "category": "food",
    "area": "生活区",
    "summary": "校园西南侧的餐饮地点；餐饮中心现行机构目录收录艺园二楼，楼层和供餐安排请查看现场公告。",
    "tags": [
      "食堂",
      "餐饮",
      "艺园二楼"
    ],
    "aliases": [
      "艺园",
      "艺园食堂",
      "艺园二层",
      "艺园二楼",
      "艺园二层餐厅"
    ],
    "features": [
      "校内餐饮"
    ],
    "address": "燕园校区西南侧 · 艺园餐厅",
    "hours": "以现场公告为准",
    "verified": "official",
    "source": {
      "title": "北京大学餐饮中心：组织机构（艺园二楼）",
      "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/index.htm"
    },
    "updated": "2026-10-28",
    "floors": [],
    "note": "艺园位置由北京大学继续教育学院餐饮服务说明支持；营业与楼层实际开放范围尚未现场核实。",
    "additionalSources": [
      {
        "title": "北京大学继续教育学院：餐厅介绍",
        "url": "https://www.sce.lb.pku.edu.cn/xyfw/cyfw/index.html"
      },
      {
        "title": "北京大学外专之家：On-campus Dining",
        "url": "https://www.oir.pku.edu.cn/ifc/info/1025/1251.htm"
      }
    ]
  },
  {
    "id": "tongyuan",
    "name": "佟园食堂",
    "category": "food",
    "area": "生活区",
    "summary": "燕园校内的清真餐饮空间，可查看餐饮中心介绍并按当期就餐安排前往。",
    "tags": [
      "食堂",
      "清真",
      "西北风味"
    ],
    "aliases": [
      "佟园",
      "佟园餐厅",
      "佟园清真食堂",
      "清真食堂"
    ],
    "features": [
      "校内餐饮",
      "清真餐饮"
    ],
    "address": "燕园校区 · 国际关系学院南侧、网球场北侧、勺园东侧",
    "hours": "以现场公告为准",
    "verified": "official",
    "source": {
      "title": "北京大学餐饮中心：佟园食堂",
      "url": "https://cyzx.pku.edu.cn/bmgk/zzjg/305ef753ef0846999dd16adf026e93c2.htm"
    },
    "updated": "2026-10-28",
    "floors": [],
    "note": "餐饮中心官方名录收录；具体准入、支付方式与供餐安排请查看当期公告和现场标识。介绍页所列历史营业时段不作为当前开放承诺。",
    "additionalSources": [
      {
        "title": "北京大学总务部：新学期餐饮保障报道（提及佟园供餐）",
        "url": "https://zwb.pku.edu.cn/zwdt/xwdt/4ac481e5a4e64627bfe330d33045f08b.htm"
      },
      {
        "title": "北京大学新闻网：餐饮中心迎新报道（2017年，佟园就餐区照片）",
        "url": "https://news.pku.edu.cn/info/12521/3294381.htm"
      }
    ]
  }
]);
  window.QUICK_LINKS = [
    {id:'classroom',name:'空闲教室',label:'空闲教室查询',description:'查看教室使用情况',url:'https://classroom.pku.edu.cn/',icon:'school'},
    {id:'library',name:'图书馆',label:'图书馆与座位',description:'查看馆方服务与预约入口',url:'https://lib.pku.edu.cn/',icon:'book-open'},
    {id:'venue',name:'场馆预约',label:'体育场馆预约',description:'查看可预约运动场地',url:'https://epe.pku.edu.cn/venue/home?id=1',icon:'activity'},
    {id:'portal',name:'校内门户',label:'北大校内门户',description:'校园办事与个人服务',url:'https://portal.pku.edu.cn/',icon:'external-link'}
  ];
})();
