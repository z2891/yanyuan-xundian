// 依据校方办事页面整理的补充记录。与基础清单共用地点编号、父级建筑和楼层格式。
(() => {
  'use strict';
  const updated='2026-12-26';
  const md=window.YANYUAN_PLACE_METADATA, facts=window.CAMPUS_FACTS;
  const catalog=new Map([...window.PLACES,...md.additions].map(p=>[p.id,p]));
  const item=id=>({...catalog.get(id),...md.places[id],...facts[id]});
  const more=(id,{aliases=[],tags=[],features=[],additionalSources=[],...patch})=>{
    const p=item(id), distinct=xs=>[...new Set(xs)];
    facts[id]={...facts[id],...patch,updated,
      aliases:distinct([...p.aliases,...aliases]),tags:distinct([...p.tags,...tags]),features:distinct([...p.features,...features]),
      additionalSources:[...new Map([...(p.additionalSources||[]),...additionalSources].filter(s=>s.url!==p.source.url).map(s=>[s.url,s])).values()]};
  };
  const add=(id,parentId,name,address,hours,summary,source,extra)=>{
    const parent=item(parentId);
    const point={id,name,parentId,category:'service',subcategory:'public',area:parent.name,address,hours,summary,source,verified:'official',
      updated,tags:[],aliases:[],features:[],floors:[],...extra};
    if(point.category!=='service')delete point.subcategory;
    md.additions.push(point);
    catalog.set(id,point);
  };
  const source=(title,url)=>({title,url});
  const action=(label,{url})=>({label,url});
  const guide=id=>window.GUIDES.find(g=>g.id===id);
  const task=id=>window.CAMPUS_TASKS.find(t=>t.id===id);
  const floor=(level,items)=>({level,name:({'1F':'一层','2F':'二层','3F':'三层','4F':'四层','B1':'地下一层'})[level],items});
  const link=(location,placeId,note,name=item(placeId).name)=>({type:'room',name,location,note,placeId});
  const spot=(name,location,note,type='room')=>({type,name,location,note});
  // 让子地点能从楼层入口打开，已有房间与设施不重复添加。
  function extend(id,extra,refs){
    const floors=item(id).floors.map(f=>({...f,items:[...f.items]}));
    for(const [code,entries] of Object.entries(extra)){
      let f=floors.find(f=>f.level===code);
      if(!f){f=floor(code,[]);floors.push(f)}
      for(const e of entries){
        const old=f.items.find(i=>i.location===e.location&&i.type===e.type);
        if(old)Object.assign(old,e);else f.items.push(e);
      }
    }
    more(id,{floors,additionalSources:refs});
  }
  const layout=source('图书馆 · 服务时间与空间布局','https://www.lib.pku.edu.cn/3wxbz/32fwsjyfwfb/index.htm');
  const devices=source('图书馆 · 自助设施','https://www.lib.pku.edu.cn/3wxbz/310zzss/index.htm');
  const loan=source('图书馆 · 书刊借阅','https://www.lib.pku.edu.cn/3wxbz/33skjy/index.htm');
  const spaces=source('图书馆 · 空间座位预约','https://www.lib.pku.edu.cn/3wxbz/39kjzwyy/index.htm');
  const across=source('图书馆 · 馆际互借与文献传递','https://www.lib.pku.edu.cn/3wxbz/36gjhjwxcd/index.htm');
  const terminals=source('计算中心 · 学生自助服务终端分布','https://its.pku.edu.cn/portal_1.jsp');
  const certificate=source('教务部 · 本科成绩单及证明办理','https://dean.pku.edu.cn/web/student_info.php?id=19&type=3');
  const studentOffice=source('教务部 · 学生网上服务中心','https://dean.pku.edu.cn/service/web/mainlogin.php');
  const machine=source('计算中心 · 公共机房与上机指南','https://its.pku.edu.cn/pcroom.jsp');
  const cards=source('计算中心 · 校园卡与现金充值机','https://its.pku.edu.cn/cardservice.jsp');
  const move=source('计算中心 · 校园卡窗口搬迁','https://netportal.pku.edu.cn/announce/tz20250508115541.jsp');
  const electricity=source('动力中心 · 水暖电缴费','https://dlzx.pku.edu.cn/fwzn/sndjf/index.htm');
  const dorm=source('公寓服务中心 · 办事窗口及线上申请','https://dorm.pku.edu.cn/sylm/tzgg/zxtz/1064gyzx160972.htm');
  const hospital=source('北京大学医院 · 预约就诊说明','https://hospital.pku.edu.cn/info/1041/2313.htm');

  // 证明终端和普通文印机是两类设备。位置来自计算中心早期目录，不据此推算当前台数或运行状态。
  const stations=[
    ['cert-sun','new-sun-center','新太阳','新太阳学生中心一层大厅及 105、106 室',[
      ['1F','一层大厅','先核对终端支持的业务'],
      ['1F','105 室','研究生业务办公室，按研究生院规定办理'],
      ['1F','106 室','本科生业务办公室，人工服务另有时段']]],
    ['cert-erjiao','erjiao','二教','二教一层咖啡厅旁、三层西侧',[
      ['1F','一层咖啡厅旁','以当日设备标识为准'],['3F','三层西侧','以当日设备标识为准']]],
    ['cert-sanjiao','sanjiao','三教','三教一层东侧、二层小卖部旁',[
      ['1F','一层东侧','以当日设备标识为准'],['2F','二层小卖部旁','以当日设备标识为准']]],
    ['cert-lijiao','lijiao','理教','理科教学楼一层大厅',[
      ['1F','一层大厅','理科教学楼，与理科一号楼分开']]],
    ['cert-library','library','图书馆','图书馆一层大厅',[
      ['1F','一层大厅','办理证明请看自助服务终端标识']]]
  ];
  for(const [id,parent,name,address,sites] of stations){
    const floors=[...new Set(sites.map(x=>x[0]))].map(code=>floor(code,sites.filter(s=>s[0]===code).map(([,at,note])=>spot('学生证明自助终端',at,note))));
    add(id,parent,name+'学生证明自助终端',address,'开放随楼宇安排，设备状态待确认',
      '在校本科生可在支持相应业务的终端办理中英文成绩单、在学证明或预毕业证明。带好校园卡，先核对材料类型和份数。',terminals,{
        verified:'pending',floors,tags:['自助终端','成绩单','在学证明'],features:['在读证明','教务证明','学籍证明','预毕业证明'],
        aliases:['证明自助机','成绩单自助机','证明材料自助终端',name+'成绩单',name+'在读证明',name+'自助机',name+'自助终端'],
        note:'楼内位置按计算中心早期目录标注，出发前请确认。自助机不支持所需业务时，本科生还可在教务部网站申办。研究生请按研究生院要求办理。',
        additionalSources:[certificate],action:action('查本科生办理要求',certificate)
      });
    const entries=Object.fromEntries(floors.map(f=>[f.level,f.items.map(i=>link(i.location,id,'计算中心早期目录，位置待确认','学生证明自助终端'))]));
    extend(parent,entries,[terminals]);
  }
  add('dean-office','new-sun-center','本科教学事务办理窗口','新太阳学生中心一层 106 室',
    '学期内周一至周四，上午申办、下午取件',
    '在校本科生可到这里办理成绩单、学籍证明，或领取网上申办的纸质材料。电子版可从学生网上服务中心申请。',certificate,{
      tags:['教务部','成绩单','学籍证明'],aliases:['新太阳106','本科生业务办公室','本科教学事务中心','在学证明','预毕业证明','在读证明','成绩单取件','英文成绩单','本科成绩单','电子成绩单'],
      action:action('打开学生网上服务中心',studentOffice),additionalSources:[studentOffice],
      note:'按系统提示的时间和登记袋号取件，带学生证或身份证。保研、毕业季等特殊时段请先核对教务部通知。',
      timetable:{source:[certificate.title,certificate.url],rows:[['现场申办','周一至周四 08:00–11:15'],['现场取件','周一至周四 13:00–16:30'],['窗口咨询','010-62751406']],tip:'仅列学期内人工业务时间。学生证明自助终端另按现场安排。'}
    });
  extend('new-sun-center',{'1F':[link('一层 106 室','dean-office','学期内周一至周四，上午申办、下午取件')]},[certificate]);
  more('new-sun-center',{summary:'本科生成绩单及学籍证明到一层 106 室办理。学生证明自助终端也设在楼内，使用前核对业务类型。',note:'校园卡管理和结算中心已从新太阳 B117 迁至理科一号楼。',additionalSources:[move]});
  more('new-sun-print',{note:'一层学习区的文印机仅见于早期记录。办理成绩单请找学生证明自助终端，打印普通文件可改去图书馆阳光大厅。',additionalSources:[terminals,certificate]});
  Object.assign(guide('guide-23'),{summary:'查新太阳、二教、三教、理教及图书馆的学生证明自助终端。具体位置和可办业务请现场确认。',updated});
  Object.assign(task('cert'),{
    intro:'要交带章的成绩单或在学证明，先问清接收方需要纸质件还是电子件。',
    terms:task('cert').terms+'|学籍证明|在学证明|预毕业证明|成绩单取件|电子成绩单|自助机',
    steps:[
      ['在校本科生办纸质件','按所需语言和份数，选择能办理成绩单、在学证明或预毕业证明的学生自助终端。','guide-23'],
      ['线上申办','电子件请准确填写接收邮箱。纸质件如需自取，按系统给出的时间和登记袋号准备证件。','dean-office'],
      ['现场咨询或取件','新太阳一层 106 室办理本科业务。研究生请按研究生院流程办理。','cert-sun']
    ],
    places:['cert-erjiao','cert-sanjiao','cert-lijiao','cert-library'],
    note:'计算中心目录记录了楼内点位。具体设备位置和支持业务请现场确认。'
  });

  // 理科一号楼计算中心。机位数量是设备清单，不能用于推断实时空位。
  const labs=[
    ['2F',[['1','1258S',57],['2','1263S',57],['3','1261S',32],['4','1204W',75],['5','1203W',71],['6A','1250W',45],['6B','1249W',45]]],
    ['3F',[['7','1339W',108],['8','1338W',105],['9','1303M',30],['10','1304M',34]]]
  ];
  const labFloors=labs.map(([level,rooms])=>floor(level,rooms.map(([n,code,count])=>spot('公共机房',''+n+' 号机房 · '+code,count+' 个机位，桌面设笔记本电源插口'))));
  add('pc-room','science-one','计算中心公共机房','理科一号楼二层、三层','学期内周一至周五 08:00–21:30',
    '没带电脑可到空闲机房，用本人校园卡账号登录。提供 Windows 11、Office、MATLAB、PyCharm、R、VS Code 和 Visual Studio 等。',machine,{
      category:'study',tags:['上机','电脑','桌面电源'],features:['电脑自习','笔记本插座','公共机房','校园网','Office','MATLAB','Visual Studio','PyCharm','EndNote','Origin','VS Code'],
      aliases:['计算机房','机房','上机','电脑房','公共电脑','借用电脑','公用电脑','理一机房','理科一号楼机房','自由上机','用电脑','没带电脑',...labs.flatMap(([,rooms])=>rooms.map(([,num])=>num))],
      floors:labFloors,power:'机房桌面有额外电源插口，可给笔记本供电。使用前先看排课。',
      note:'教学、考试优先。法定节假日及寒暑假不开放自由上机。二层值班室在 1254W，三层在 1343W。',
      action:action('查看机房上机指南',machine)
    });
  task('study').steps.push(['需要电脑','学期内工作日可到计算中心没课的机房，桌面有笔记本电源插口。','pc-room']);
  task('study').terms+='|机房上机|自习用电脑|公共机房';

  // 两台校园卡现金充值机和宿舍购电是不同业务，分别展示入口与服务时段。
  for(const [id,parent,label,address,aliases] of [
    ['card-ry','science-one','理科一号楼','理科一号楼一层计算中心门厅北侧',['理一充值','理一充值机','理科一号楼充值机','计算中心充值机']],
    ['card-28','place-dorm-hall','28 楼','28 楼地下一层后勤服务大厅办公区内',['28楼充值机','28楼充值','后勤大厅充值机','宿舍区充值机']]
  ])add(id,parent,label+'校园卡现金充值机',address,'设备公示时段 05:30–24:00',
    '持校园卡在感应区查询余额或选择现金充值。设备接受 50 元和 100 元纸币，逐张放入并确认到账。',cards,{
      tags:['校园卡','现金充值','余额查询'],features:['饭卡充值','校园卡自助充值'],aliases:[...aliases,'现金充值机','校园卡现金充值','饭卡充钱','自助充值机','校园卡查余额'],
      note:'设备时段不代表所在楼宇全天可进。也可以使用“北大校园卡”微信小程序为校园卡充值。',
      action:action('查看校园卡充值说明',cards),additionalSources:[move]
    });
  add('power-28','place-dorm-hall','学生宿舍购电窗口','28 楼地下一层后勤服务大厅','每日 08:00–20:00，含节假日和寒暑假',
    '宿舍购电可到大厅办理，也可以在“动力中心收费服务号”选择“缴费服务”中的“学生购电”，按楼宇和房间绑定后充值。',electricity,{
      tags:['学生购电','宿舍电费','后勤服务'],aliases:['电费','买电','缴电费','交电费','充电费','学生购电','宿舍购电','宿舍电费','宿舍没电','宿舍充电费','水电缴费','28楼购电'],
      note:'房间绑定或缴费遇到问题，可咨询动力中心收费窗口 010-62753157 或 010-62758015。',
      action:action('查看学生购电说明',electricity)
    });
  more('place-dorm-hall',{address:'28 楼地下一层后勤服务大厅',
    summary:'入住、调宿、退宿可先在校园网内扫描公寓中心通知中的二维码申请。门锁钥匙和门禁另有窗口，先看所办业务。',
    tags:['住宿','调宿','门禁'],aliases:['后勤服务大厅','换宿舍','调宿','退宿','换寝室','宿舍钥匙','宿舍门禁','门锁钥匙修配','配钥匙','学生公寓办公室'],
    note:'入住、调换、退宿咨询 010-62752529。门锁钥匙修配、门禁管理咨询 010-62751591。',
    action:action('查看办理窗口与申请二维码',dorm)});
  more('campus-card-center',{aliases:['补饭卡','校园卡结算中心','NFC校园卡','电子校园卡','数字卡','北大校园卡','修改用卡方式'],
    tags:['补卡','挂失','充值'],note:'新太阳 B117 为旧址。NFC 用卡也可到理科一号楼 1158 咨询。需要更改当天用卡方式时，可查看“北大校园卡”微信小程序内的“修改用卡方式”。',
    additionalSources:[cards]});
  extend('place-dorm-hall',{'B1':[link('后勤大厅地下办公区','card-28','现金充值、余额查询'),link('后勤大厅购电窗口','power-28','学生购电，也可线上办理')]},[cards,electricity]);
  extend('science-one',{
    '1F':[link('一层 1156 室','campus-card-center','2025 年搬迁公告所列地址，出发前请核实'),link('一层计算中心门厅北侧','card-ry','校园卡充值、余额查询')],
    '2F':[link('二层 1 至 6B 号机房','pc-room','自由上机先看排课，值班室在 1254W')],
    '3F':[link('三层 7 至 10 号机房','pc-room','值班室在 1343W')]
  },[machine,cards,move]);
  more('science-one',{summary:'计算中心公共机房在二、三层，校园卡中心在一层。这里还有 1114 教室和 1604 分馆。课表写“理教”请去理科教学楼。'});
  Object.assign(task('card'),{
    intro:'丢卡、线上充值、现金充值有不同的办理入口。',
    terms:task('card').terms+'|饭卡充值|现金充值|充值机|更改用卡方式|数字校园卡',
    steps:[
      ['遗失或补办','丢卡先挂失。补办前核实理科一号楼的办理时段和材料。','campus-card-center'],
      ['线上充值','可用“北大校园卡”微信小程序。校园卡钱包和交通卡钱包分别充值。','guide-21'],
      ['现金充值','带校园卡及 50 元或 100 元纸币，去理科一号楼计算中心门厅北侧或 28 楼后勤大厅。','card-ry']
    ],
    places:['card-28'],links:['guide-15']
  });
  Object.assign(task('dorm'),{
    terms:task('dorm').terms+'|调宿|换寝室|退宿|宿舍钥匙|宿舍电费|购电|买电|电费',
    steps:[
      ['办理入住、调宿或退宿','接入校园网后可用公寓中心通知所附二维码发起申请。','place-dorm-hall'],
      ['钥匙或门禁问题','联系学生公寓办公室的门锁、钥匙及门禁服务窗口，先说明楼号和问题。'],
      ['给宿舍买电','可在“动力中心收费服务号”绑定房间自助购电，也可以去 28 楼后勤大厅。','power-28']
    ]
  });

  // 图书馆按实际服务台与阅览室建条目；用门牌与业务名区分同一区域的不同服务。
  const daily='每日 08:00–22:00', weekdays='周一至周五 08:00–11:30、13:00–17:00';
  const lib=(id,name,address,hours,summary,tags,aliases,more={})=>
    add('library-'+id,'library','图书馆'+name,address,hours,summary,layout,{tags,aliases:[name,...aliases],...more});
  lib('data','数据享阅厅','图书馆西区一层 109 室前厅',daily,'要检索电子期刊、电子书、报纸或网络数据库，可以先到借还总台前厅的检索区。',
    ['数据库','电子期刊','文献检索'],['数据阅览厅','电子阅览','数据享阅','数据库检索','西区109前厅','检索区'],{category:'study',action:action('打开数据库导航',guide('guide-06'))});
  lib('409','报刊与过刊阅览室','图书馆西区四层 409 室',daily,'可查港台报刊、中外文合订过刊、工具书和地方志。17:00 以后阅览室仍开放，书库关闭。',
    ['报刊','过刊','地方志'],['港台报刊阅览室','过刊阅览室','报刊阅览室','西区409','409阅览室','旧报纸','地方志','工具书','台湾文献中心'],{
      category:'study',note:'同室的台湾文献中心周一至周五 08:00–17:00 提供闭架阅览。彩色文印机在 409 室外。',additionalSources:[devices]});
  lib('dazhao','大钊阅览室','图书馆东区四层 D401 室',daily,'查阅李大钊相关文献及革命史料，馆藏限室内阅读。11:30–13:00 可以阅览，暂停闭架取书。',
    ['专题阅览','李大钊','闭架取书'],['D401','东区401','李大钊阅览室','革命文献'],{category:'study'});
  lib('mingjia','名家阅览室与特藏文库','图书馆东区四层 D402 室','周一至周五 08:00–17:00','查北大名家著作、学位论文和特藏资料，可到名家阅览室及室内的特藏文库。11:30–13:00 暂停闭架取书。',
    ['名家著作','特藏','学位论文'],['D402','东区402','名家阅览室','特藏文库','查学位论文','特藏阅览'],{category:'study',note:'阅览限室内。提交硕博学位论文请去东区一层 D111-T1。'});
  lib('info','综合服务台','图书馆东南门门厅、东区二层及三层中厅',daily,'找馆藏、问检索方法或了解和声厅服务可去东南门。借还书或自助设备遇到问题，可就近去东区二、三层服务台。',
    ['问路','检索','设备咨询'],['图书馆咨询台','图书馆服务台','东南门服务台','东区服务台','东门咨询','图书馆问路'],{
      note:'东门门厅另有咨询服务台，周一至周五 08:00–17:00 接待。借还总台在西区一层 109 室。',
      floors:[floor('1F',[spot('综合服务台','东南门门厅','每日 08:00–22:00'),spot('咨询服务台','东门门厅','周一至周五 08:00–17:00')]),floor('2F',[spot('综合服务台','东区二层中厅','借还书与自助设备使用咨询')]),floor('3F',[spot('综合服务台','东区三层中厅','借还书与自助设备使用咨询')]) ]});
  lib('id','证卡处','图书馆东区一层东门口',weekdays,'办理图书赔偿、读者证卡与读者信息维护，接待校友和校外读者。校园卡挂失与补办请找校园卡中心。',
    ['读者证','赔书','校友服务'],['图书证','读者证','赔书','赔款','图书遗失','借的书丢了','借书证','校友入馆','校外读者']);
  lib('ill','馆际互借处','图书馆西区一层 109 室借还总台',weekdays,'馆藏没有所需文献时，可从图书馆页面选择本部读者入口，按书名、作者等信息申请馆际互借或文献传递。',
    ['文献传递','馆际互借','校外文献'],['馆际互借','文献传递','外馆借书','馆际借书','借外校的书'],{additionalSources:[across],action:action('申请馆际互借',across)});
  lib('donation','学位论文与文献受赠办公室','图书馆东区一层 D111-T1',weekdays,'提交硕博学位论文、验收电子版或向图书馆捐赠文献，可以到这里办理。',
    ['学位论文','文献捐赠'],['学位论文办公室','文献受赠办公室','D111-T1','交学位论文','论文提交','论文验收','捐书','捐赠图书']);
  lib('feedback','用户关系办公室','图书馆东区一层 D109 室',weekdays,'咨询图书馆志愿服务、读者参与活动，或向馆方反馈使用意见。',
    ['志愿服务','意见反馈'],['D109','图书馆志愿者','读者意见','图书馆反馈'],{action:action('查看意见反馈渠道',guide('guide-11'))});
  lib('arts','艺术鉴赏厅','图书馆东区一层 D112 室',daily,'参加艺术鉴赏活动前，先核对活动公告的预约和入场要求。',
    ['鉴赏','活动','预约'],['D112','东区112','艺术活动'],{subcategory:'culture',action:action('查看馆内活动',guide('guide-10'))});
  lib('science','科学报告厅','图书馆东区一层 D106 室',daily,'来听报告或参加讲座，请先核对场次和预约要求。开放时段不等于活动时间。',
    ['报告','讲座','预约'],['D106','东区106','图书馆报告厅','听报告'],{subcategory:'culture',action:action('查看馆内活动',guide('guide-10'))});
  lib('bookshow','中国书史展厅','图书馆东区一层北侧',daily,'馆内常设展“可爱的中国书——中国书史展”在这里，按馆方要求实名观展。',
    ['常设展','书史','观展'],['书史展','中国书史展','可爱的中国书','图书馆展览','看展'],{subcategory:'culture'});

  extend('library',{
    '1F':[link('西区 109 室','library-counter','借还总台，闭架取书至 17:00','借还总台'),
      link('东南门','library-info','每日 08:00–22:00','综合服务台'),
      link('西区 109 室前厅','library-data','电子期刊、数据库检索','数据享阅厅'),
      link('西区 109 室借还总台','library-ill','周一至周五，午间暂停','馆际互借处'),
      link('东门口','library-id','赔书与读者证件服务','证卡处'),
      link('东区 D106','library-science','活动需预约','科学报告厅'),
      link('东区 D109','library-feedback','志愿服务与意见反馈','用户关系办公室'),
      link('东区 D111-T1','library-donation','工作日接收硕博论文和受赠文献','论文与文献受赠'),
      link('东区 D112','library-arts','活动需预约','艺术鉴赏厅'),
      link('东区一层北侧','library-bookshow','实名观展','中国书史展厅')],
    '2F':[link('西区 202 至 205 室','library-seminar','工作日 08:00–17:00，3 人预约','小组研讨室'),
      link('东区二层中厅','library-info','每日 08:00–22:00','综合服务台')],
    '3F':[link('东区三层中厅','library-info','每日 08:00–22:00','综合服务台')],
    '4F':[link('西区 409 室','library-409','书库 17:00 关闭，阅览至 22:00','报刊与过刊阅览室'),
      link('东区 D401','library-dazhao','每日 08:00–22:00','大钊阅览室'),
      link('东区 D402','library-mingjia','周一至周五 08:00–17:00','名家阅览室与特藏文库')]
  },[loan]);
  more('library',{features:['茶水间','饮水机','电梯','无障碍卫生间'],note:'找教室先分东、西区。D201 是东区自然科学阅览厅，西区 201 是哲学阅览室。馆方楼层图标出一至四层的饮水机、电梯和无障碍卫生间。',action:action('看馆内楼层图',layout)});
  more('library-east',{features:['自然科学','社会科学','心理学','计算机','文化教育','经济','法律'],note:'找心理学、自然科学和工业技术图书先到二层。法律、经济、文化教育类先到三层。需要帮忙时，两层中厅都有综合服务台。'});
  more('library-counter',{aliases:['借书机','自助借书','预约取书柜','预约书柜','闭架取书','取预约书','取预约图书','图书到期'],
    summary:'西区 109 可借还图书、取闭架书。预约状态变为“可借”后，校本部读者到总台旁的预约书柜取书，保留两天。',
    note:'闭架取书请在 08:00–17:00 办理。取预约书可用校园卡或图书馆微信小程序的借阅二维码。南门、东南门另有自助还书机。',
    action:action('看借阅与预约规则',loan),additionalSources:[loan]});
  more('library-seminar',{aliases:['投屏讨论','电视白板','玻璃白板','研讨室预约','研讨室签到','讨论室取消'],
    summary:'西区二层有 4 间研讨室，配玻璃白板和液晶电视。预约需 3 人，馆方给出的使用人数范围为 3 至 30 人，各房间容量请在系统核实。',
    note:'可预约含今天在内 7 天的时段，单次 30 分钟至 3 小时。3 位预约人都要在开始后 30 分钟内签到。不能到场请至少提前 30 分钟取消。',
    timetable:{rows:[['使用时段','工作日 08:00–17:00'],['单次时长','30 分钟至 3 小时'],['签到','开始后 30 分钟内，3 人到齐'],['取消','至少提前 30 分钟']],
      tip:'主预约人添加另外两位同学，提交后留意预约确认邮件。',source:[spaces.title,spaces.url]}});
  more('library-desk',{note:'开馆日 17:00 后可查看可约座位，21:00 至当日结束前选座。每人一次选 1 座，使用 7 至 28 天。手机访问时请连校园网。'});
  more('place-hesheng',{features:['朗读','视频剪辑','音频剪辑','试讲PPT','电影欣赏'],aliases:['练pre','PPT排练','试讲','朗读','练口语','剪视频','音视频剪辑','学术试讲'],note:'可出声朗读、试讲或剪辑音视频。活动前请向图书馆东南门综合服务台确认设备与场地安排。'});
  more('library-print',{aliases:['云打印','手机打印','微信打印','联创打印','联创云打印','黑白文印','扫码打印','打印讲义','打印PPT','自助扫描','扫描件'],
    note:item('library-print').note+' 自助扫描按文件大小计费，每 64 KB 为 0.05 元。',action:action('看云打印与小程序入口',devices)});
  Object.assign(task('print'),{
    terms:task('print').terms+'|微信打印|手机打印|联创打印|上传文件|自助扫描',
    steps:[
      ['选设备','先看楼层和所在楼区。西区 409 的设备在门外，西区 201 的设备在室内。','library-print'],
      ['提交文件','在馆方指南的“自助文印”部分打开在线提交入口，或扫页面中的微信小程序码。核对纸张、颜色、单双面和份数。','guide-04'],
      ['到机旁取件','到支持同一系统的设备上刷校园卡缴费，核对页码并取走材料。遇到问题可询问东区二、三层中厅服务台。','library-info']
    ]
  });
  more('place-campus-hospital',{tags:['预约挂号','出诊信息'],aliases:['校医','校医院挂号','预约挂号','门诊','体检预约'],
    summary:'查普通门诊预约可从“北京大学医院服务平台”公众号进入“出诊信息”，选择预约挂号。常规健康体检有单独的体检预约入口。',
    note:'具体科室、出诊日期、报到方式与所需证件请核对医院当期通知。',additionalSources:[hospital],action:action('查看医院公告',item('place-campus-hospital').source)});
  // 教学发展中心按教室列出的设备。同楼同配置合并，查找时仍按楼号和教室号匹配。
  const hardware={
    'erjiao':[
      ["双投影","无线、蓝牙、有线",true,"101 102 105 107 109 203 205 207"],
      ["双投影","蓝牙、有线",true,"106 202 206 311 413 415"],
      ["单投影","蓝牙、有线",true,"210 211 301 302 304 306 307 308 309 313 314 315 316 317 319 401 402 404 405 406 407 408 410 411 412 414 416 420 421 422 423 425 501 505 507 509 515 519 525 527"],
      ["单投影","无",true,"318 424 503 506 508 510 511 512 513 514 516 517 518 521 523 524 526 528 529 530"]
    ],
    'sanjiao':[
      ["单投影","蓝牙、有线",true,"101 103 104 105 106 107 108 201 203 204 205 206 207 208 301 303 304 305 306 307 308 401 403 404 405 406 407 408 501 503 504 505 506 507 508"]
    ],
    'sijiao':[
      ["单投影","无",true,"302 303 304 305 306 307 309 311 402 403 404 405 406 407 409 411 502 503 504 505 506 507 509 511"]
    ],
    'lijiao':[
      ["单投影","无线、领夹、有线",true,"102 103 106 107 108 201 202 203 207 208 302 303"],
      ["单投影","无线、蓝牙、有线",true,"109 206 209 211 306 402 403 406 407 408 409 410"],
      ["单投影","无",true,"111 304 313"],
      ["单投影","蓝牙、有线",true,"204 213 215 301 315 317 412 413 415 417 419"],
      ["电视","无",true,"210 212 214 216 305 312 314 316 318 405 411 414 416 418"],
      ["双投影","无线、蓝牙、有线",true,"307 308 309 310 311"],
      ["电视","未注明",true,"404"]
    ],
    'yijiao':[
      ["单投影","无线、蓝牙",true,"101 201"],
      ["单投影","蓝牙",true,"102 103 104 105 202 203 204 207 208 301 302 303 304 307 308 309"],
      ["单投影","无",true,"106 107 112 113 209 210 215 216 311 316 317"],
      ["单投影","无",false,"211 310 312"]
    ],
    'place-wenshi':[
      ["单投影","无线、蓝牙",true,"101 119 201 219"],
      ["平板电视","无",true,"102 103 104 105 106 107 108 110 112 113 115 117 202 203 204 205 206 207 208 209 210 211 212 213 214 215 217"]
    ]
  };
  for(const [id,groups] of Object.entries(hardware)){
    const equipment=new Map();
    for(const [display,microphone,computer,numbers] of groups){
      numbers.split(' ').forEach(number=>equipment.set(number,{display,microphone,computer}));
    }
    const floors=item(id).floors.map(f=>({...f,rooms:f.rooms.map(r=>({...r,...equipment.get(r.number)}))}));
    const features=[...new Set(groups.map(g=>g[0]))];
    more(id,{floors,features,note:'设备故障可联系教室一站式服务 010-62761149（07:30–21:30）。设备与座位按教学发展中心目录整理，排课请查教室资源网。'});
  }
  // 三教、四教共用一页目录，关于走廊插座的说明只见于三教。
  facts.sijiao.power='';
  facts.sijiao.features=facts.sijiao.features.filter(t=>!['充电','电源插座'].includes(t));
  for(const [id,level,name,at,phone] of [
    ['yijiao','1F','教室管理室','一层楼梯旁设备间','010-62757141'],
    ['erjiao','2F','多媒体控制室','209 室','010-62767757'],
    ['sanjiao','3F','多媒体控制室','302 室','010-62755368'],
    ['lijiao','2F','多媒体控制室','205 室','010-62767757'],
    ['place-wenshi','1F','多媒体控制室','111 室','010-62758337']
  ]){
    extend(id,{[level]:[spot(name,at,'值班电话 '+phone)]},[]);
  }

  // facilities 只标有具体出处的设施，地图用建筑级位置，楼内路径看 floors。
  function facilities(id,values){
    more(id,{facilities:{...item(id).facilities,...values}});
  }
  const libraryStops={
    '1F':['西区北侧、109 借还总台南侧、西区南侧及东区中厅','东区中厅及西区南侧'],
    '2F':['西区北侧、研讨室附近及东区中厅南侧','东区中厅及西区 201、223 室附近'],
    '3F':['西区北侧及东区中厅南北两侧','东、西区中部及西区 318 室附近'],
    '4F':['西区北侧及东区中厅南北两侧','西区中部']
  };
  const libFloors=item('library').floors.map(f=>({...f,items:f.items.map(i=>i.name==='自助还书机'?{...i,type:'return'}:i)}));
  more('library',{floors:libFloors,aliases:['接水','打水','饮水机','茶水间','厕所','洗手间','无障碍卫生间','电梯','朗读亭'],
    features:['自助借书机','自助还书机','朗读亭','卫生间'],additionalSources:[devices,layout,loan,spaces]});
  for(const [level,[water,borrow]] of Object.entries(libraryStops)){
    const points=[
      spot('茶水间与饮水机',water,'按馆方楼层图的茶水间标记查找。','water'),
      spot('卫生间与无障碍卫生间','西区北侧、东区中厅连接处',level==='3F'?'两处附近均标有无障碍卫生间。':'西区南侧还设有普通卫生间。','restroom'),
      spot('电梯','西区中部、东区中厅南北两侧','换楼层前先确认所在楼区。','elevator'),
      spot('自助借书机',borrow,'开架图书可用本人校园卡或图书馆小程序的借阅二维码借出。','borrow')
    ];
    if(level==='1F')points.push(spot('朗读亭','东、西区连接处两侧','需要出声练习时可先找朗读亭。'));
    const desk=item('library-desk').floors.find(f=>f.level===level);
    if(desk)points.push({...spot('研修专座桌面电源',desk.items[0].location,'须预约，限硕博二年级及以上学生和教师。','socket'),placeId:'library-desk'});
    extend('library',{[level]:points},[]);
  }
  facilities('library',{water:'一至四层西区北侧及东区中厅均可接水',restroom:'一至四层西区北侧、东区中厅连接处，设有无障碍卫生间',elevator:'一至四层西区中部、东区中厅南北两侧'});
  more('place-hesheng',{features:['卫生间'],aliases:['洗手间','厕所'],note:item('place-hesheng').note+' 同层洗手间可在馆方 M 层图上查找。',additionalSources:[layout]});
  facilities('place-hesheng',{restroom:'图书馆南配楼地下一层，见馆方 M 层图'});
  const toilets=source('总务部 · 校园洗手间分布（2026 年五一指南）','https://zwb.pku.edu.cn/zwdt/xwdt/fa40e140fc1343ae8c3e0ae7d47b50a3.htm');
  for(const [id,at] of [
    ['wusi','五四体育馆北侧'],['first-gym','第一体育馆东侧'],['second-gym','第二体育馆东侧'],
    ['familymart','29 楼北侧地下一层'],['wumart','45 甲楼地下一层，从楼东南侧入口进入']
  ]){
    more(id,{aliases:['厕所','洗手间','公厕'],features:['公共卫生间'],additionalSources:[toilets],note:item(id).note+'公共洗手间在'+(/^\d/.test(at)?' ':'')+at+'。'});
    facilities(id,{restroom:at});
    if(id==='familymart'||id==='wumart')extend(id,{'B1':[spot('公共洗手间',at,'楼内公共设施，按洗手间指示牌查找。','restroom')]},[]);
  }
  const lifeGuide=source('留学生办公室 · 燕园生活设施及服务','https://isdplus.pku.edu.cn/ORIENTATION/zwb/cyxx1/yysh1/shssjfw.htm');
  more('familymart',{address:'29 楼北侧地下一层商业区',additionalSources:[lifeGuide]});
  more('print-29',{address:'29 楼北侧地下一层商业区',additionalSources:[lifeGuide]});
  extend('print-29',{'B1':[spot('图文服务店','29 楼北侧商业区 4 号、7 号铺位','2024 年记录，现有商户及价格待确认。','printer')]},[]);
  facilities('familymart',{store:'29 楼北侧地下一层，原 1 号铺位，店名待核实'});
  facilities('wumart',{store:'45 甲宿舍楼地下一层，营业情况待核实'});
  for(const id of ['yijiao','erjiao','sanjiao','lijiao'])facilities(id,{socket:'教室及走廊公共空间，具体插座位置看现场布置'});
  facilities('library-desk',{socket:'西区 218、304、313、404、414 室，限符合条件的预约读者'});
  facilities('pc-room',{socket:'理科一号楼二、三层公共机房桌面，教学和考试优先'});
  facilities('jiayuan',{socket:'高吧台下方有插座，见开业报道',restroom:'家园食堂内有无障碍卫生间，楼层请看现场指引'});
  for(const id of catalog.keys()){
    const p=item(id);
    if(p.subcategory==='print'&&p.verified!=='demo')facilities(id,{print:p.address+(p.verified==='pending'?'，服务待确认':'')});
  }
  // 分馆的服务时间和设备开放时间分开记录。
  for(const [id,branch] of Object.entries({im:'im',education:'edu',soc:'soc',gsm:'gsm',marx:'marx',media:'news',math:'math',physics:'physics'})){
    const p=item('branch-'+branch);
    more('print-'+id,{note:'分馆服务时间为'+p.hours+'。使用设备前请单独确认准入和开放时间，进不了院楼可改去图书馆阳光大厅。',additionalSources:[p.source]});
  }

  // 餐饮中心按楼层和窗口介绍的菜品，咖啡厅独立于正餐安排。
  const coffeeHours=source('餐饮中心 · 开闭餐表（2022 年 9 月）','https://cyzx.pku.edu.cn/fwzn/74317312d14a4988bc38eff6f5c8b851.htm');
  const coffeeFloor=source('餐饮中心 · 燕南地下一层服务点（2026 年暑假）','https://cyzx.pku.edu.cn/tzgg/8cd93a10dcae433ba36f3d4f44ae5851.htm');
  const orders=source('餐饮中心 · 订餐电话','https://cyzx.pku.edu.cn/fwzn/345f210ada4b46f18ca00c381f271650.htm');
  more('nongyuan',{aliases:['麻辣烫','炸酱面','宜宾燃面','无锡排骨','香酥鸡腿','锅包肉','紫米饭团','烧鸭饭','素食','全素','瓦罐汤','湖南米粉','麻辣香锅'],features:['全素套餐','面食','自选菜']});
  extend('nongyuan',{
    '1F':[spot('麻辣烫','西区售饭区','自选食材。'),spot('自选菜','北区自选窗口','无锡排骨、香酥鸡腿、干锅土豆片。'),spot('炸酱面与宜宾燃面','面条窗口','还可选过油肉拌面。')],
    '2F':[spot('米粉与瓦罐汤','特色米粉窗口','排骨米粉、牛肉粉和冬瓜排骨汤。'),spot('锅包肉','东北风味窗口','还有小鸡炖蘑菇、溜肉段。'),
      spot('烧鸭饭与叉烧饭','闽粤风味窗口','也有白切鸡饭。'),spot('紫米饭团与杂粮','轻烹饪窗口','可搭配蔬菜、蒸蛋羹。'),
      spot('全素套餐','精品套餐窗口','对食材有特殊要求时，请先询问配料。'),spot('手抓饭与牛肉拉面','西北风味窗口','还有大盘鸡拌面。')]
  },[]);
  more('jiayuan',{address:'燕园西南侧学生宿舍区 · 郑格如楼',aliases:['郑格如楼','家园素菜','担担面','麻辣香锅','水吧','西餐','洗手间','无障碍卫生间']});
  extend('jiayuan',{'2F':[spot('家园素菜','二层素食窗口','可选菌菇等素食菜品，具体看当日菜单。')],'4F':[spot('水吧','四层休闲餐厅','有奶茶、果茶和鲜榨果汁。')]},[]);
  more('xueyi',{aliases:['值班餐','东厅','中厅','西厅','熟食','米粉','饺子','酱牛肉'],summary:'东厅卖博雅糕点、饮品和酱牛肉等熟食。中厅供应经济菜和延时值班餐，饺子、面条和米粉在西厅。',note:'中厅值班餐午间至 13:30、晚间至 19:00，节假日除外。早餐值班餐能否延至 09:15，请先问窗口。'});
  const xuewuFloor=item('xuewu').floors.map(f=>({...f,items:f.items.map(i=>i.name==='中式快餐'?{...i,note:'两份资料分别写明 10:00、10:30 开餐，晚间至 21:30。麻辣香锅和麻辣烫可延至 22:30。'}:i)}));
  more('xuewu',{floors:xuewuFloor,aliases:['学五香锅','学五麻辣烫']});
  more('yannan',{aliases:['回锅肉','姜母鸭','担担面','鳗鱼饭','酒香坛肉','黄米蒸鸡块']});
  extend('yannan',{'1F':[spot('早餐与午晚餐','一层餐厅','06:50–09:00、11:00–13:00、17:00–19:00，餐饮中心列有 88 个座位。')],
    '2F':[spot('就餐区','二层','餐饮中心列有 384 个座位。')],
    'B1':[spot('自选餐厅','地下一层餐厅','11:00–13:00、17:00–19:00。可留意姜母鸭、川香回锅肉和酒香坛肉。')]},[coffeeHours,coffeeFloor]);
  for(const [id,time] of [['jiayuan','07:00–23:00'],['yannan','07:30–22:00']]){
    more(id,{aliases:['咖啡','咖啡馆','咖啡厅'],features:['咖啡厅']});
    facilities(id,{coffee:item(id).name+'地下一层，营业时间以店内公告为准'});
    extend(id,{'B1':[spot('咖啡厅','地下一层咖啡厅','2022 年时段表列为 '+time+'，请核对当日营业时间。','coffee')]},[coffeeHours]);
  }
  more('tongyuan',{aliases:['手抓饭','烤包子','新疆烤包子','西北风味']});
  more('yiyuan',{aliases:['艺园一层','艺园一楼','勺园迁入档口']});
  extend('yiyuan',{'1F':[spot('原勺园部分档口','一层','餐饮中心曾列为勺园临时供餐点，当前窗口请看店内公告。')],
    '2F':[spot('艺园二楼餐厅','二层','餐饮中心可受理订餐，先电话确认餐段。')]},[orders]);
  const orderNumbers={
    nongyuan:{一层工作餐:'010-62767104',三层桌餐:'010-62767100'},xueyi:{工作餐:'010-62751041'},
    jiayuan:{一层工作餐:'010-62764104'},yiyuan:{二层桌餐:'010-62767122','一层勺园工作餐':'010-62760501'},
    yannan:{工作餐:'010-62751044',食堂订餐:'010-62755019'},xuewu:{工作餐:'010-62769575'},tongyuan:{工作餐:'010-62752212'}
  };
  for(const [id,orderPhones] of Object.entries(orderNumbers)){
    const contacts=Object.entries(orderPhones).map(([label,phone])=>label+' '+phone).join('、');
    more(id,{orderPhones,aliases:['订餐','工作餐'],note:item(id).note+'校内订餐可联系'+contacts+'。',additionalSources:[orders]});
  }

  const refs={cert:[terminals,certificate],card:[cards,move],print:[devices,layout],study:[spaces,machine],dorm:[dorm,electricity]};
  for(const [key,sources] of Object.entries(refs)){
    const id='service-records-'+key;
    window.CAMPUS_MATERIALS.sources[id]=sources;
    const t=task(key);
    t.refs=[...(t.refs||[]),id];
  }
})();
