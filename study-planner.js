/* 以人数、时间和用途筛选自习与讨论空间。所有候选均链接到站内记录。 */
(() => {
  'use strict';
  const roomSites = ['yijiao','erjiao','sanjiao','sijiao','lijiao','place-wenshi'];
  const groups = ['library-seminar','erjiao-rooms','sijiao-rooms','place-old-geo'];
  const digits = '零一二三四五六七八九';
  const number = s => {
    if(!s)return 0;
    if(/^\d+$/.test(s))return Number(s);
    s=s.replace(/两/g,'二').replace(/〇/g,'零');
    if(s.includes('百')){const [a,b]=s.split('百');return (number(a)||1)*100+number(b)}
    if(s.includes('十')){const [a,b]=s.split('十');return (number(a)||1)*10+number(b)}
    return Number([...s].map(c=>digits.indexOf(c)).join(''));
  };
  const clock = m => (m>=1440?'次日':'')+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const dayList = ['日','一','二','三','四','五','六'];
  const classroomCue=/活动(?:的|式)?(?:排椅|桌|椅|座位)|可(?:以)?(?:自由)?(?:挪动|移动|搬动|拼桌)|桌椅.*(?:能动|灵活|可调)|会议桌|u[型形]|固定(?:排椅|桌椅|座位)|多媒体|录播|研讨型/;
  const groupCue=/讨论|研讨(?!型)|小组|组会|开会|排练|白板|组队|小教室预约|开个会|做汇报|汇报排练|一起做作业|备课|小教室|脑暴|头脑风暴/;
  const quietCue=/自习|安静|看书|复习|学习空间|研修专座|写作业|赶论文|备考|写论文|专心学习/;
  const powerCue=/插孔|插座|充电|电源|插电|插头|没电|快没电/;
  const identity=/本科|大[一二三四]|研究生|研[一二三]|硕士?|博士?|教师|老师/;
  const periodCue=/早上|上午|中午|下午|傍晚|晚上|星期|周[一二三四五六日天末]|礼拜|今晚|凌晨|明天|明晚|今天|现在|小时|分钟|\d:\d|[一二三四五六七八九十\d]点/;
  const noBooking=/不(?:想|愿|用|能|需要|打算|方便|要)?(?:提前)?预?约(?!到)|免预?约|没(?:来得及|有|法)?预?约(?!到)|无需预?约/;
  const unavailable=/约不到|约不上|没约到|没预约到|预约不了|约满|已满|满了|没(?:有)?(?:余量|名额|空房|空位)|不想去|不去|别去|不要去|排除|避开|换一家|换一个地方/;
  const displayCue=/投屏|连电脑|投影|大屏|电视/;
  // 教室目录的显示、扩音和微机分别维护，可以单独改一项，未注明的设备不归为“无”。
  const equipmentCue=/双投|单投|投影|电视|扩音|话筒|麦克风|无线麦|有线麦|领夹|蓝牙麦|教室电脑|讲台电脑|台式机|微机|不限设备|设备不限/;
  function equipment(q,last){
    q=q.replace(/有没有|有无/g,'有');
    const clear=/设备不限|不限设备|取消设备|清空设备|什么设备都行/.test(q);
    let display=clear?'':last.display||'',microphone=clear?'':last.microphone||'',computer=clear?null:last.computer??null;
    if(/不限(?:显示|屏幕|投影)|(?:屏幕|投影|显示设备)不限|不(?:用|需要)投影|电视和投影都行/.test(q))display='';
    else if(/(?:不要|没有|无|不带)(?:配备)?投影/.test(q))display='电视';
    else if(/(?:不要|没有|无|不带)(?:配备)?电视/.test(q))display='投影';
    else if(/双投|双屏投影|(?:两|2|二)(?:台|个|块|套)?投影/.test(q))display='双投影';
    else if(/单投|单屏投影|(?:一|1)(?:台|个|块|套)投影/.test(q))display='单投影';
    else if(/平板电视/.test(q))display='平板电视';
    else if(/电视/.test(q))display='电视';
    else if(/投影/.test(q))display='投影';
    const mic=/扩音|话筒|麦克风|无线麦|有线麦|蓝牙麦|领夹|带麦|有麦|无麦/.test(q);
    if(/不限(?:扩音|话筒|麦克风)|(?:扩音|话筒|麦克风)(?:设备)?不限|不(?:用|需要|要求)(?:有|带)?(?:扩音|话筒|麦克风)/.test(q))microphone='';
    else if(/(?:未配备|无|没有|不带|不配|不装|没装|不要)(?:扩音|话筒|麦克风|麦)/.test(q))microphone='无';
    else if(mic||microphone&&/无线|有线|蓝牙/.test(q))microphone=q.match(/领夹|蓝牙|无线|有线/)?.[0]||'有';
    if(/不限(?:电脑|微机)|(?:电脑|微机)不限|不(?:需要|要求|用)(?:有|带)?(?:电脑|微机)/.test(q))computer=null;
    else if(/(?:无|没有|不带|未配备|没配|不配|不要)(?:自带|配备|教室|讲台)?(?:电脑|微机|台式机)/.test(q))computer=false;
    else if(/微机|台式机|教室电脑|讲台电脑|(?:自带|配有|有|带|配备|需要)电脑/.test(q)&&!/自己带电脑|我带电脑|自带电脑去|我有电脑/.test(q))computer=true;
    return {display,microphone,computer};
  }
  // 一处约满只排除这一处。紧跟地点的限制与“不想去某处”分别识别。
  function excludedRooms(q,last){
    const omit=new Set(/重新选|取消排除|不限地点|哪里都行/.test(q)?[]:last.excluded||[]);
    const names=/图书馆|总馆|北图|第二教学楼|第四教学楼|[二2四4]教|老?地学楼/g;
    const toId=s=>/图书馆|总馆|北图/.test(s)?groups[0]:/[二2]/.test(s)?groups[1]:/[四4]/.test(s)?groups[2]:groups[3];
    let matched=false;
    for(const clause of q.split(/[,，;；。!?]/)){
      const locs=[...clause.matchAll(names)];
      for(const [i,m] of locs.entries()){
        const id=toId(m[0]),before=clause.slice(0,m.index),after=clause.slice(m.index+m[0].length,locs[i+1]?.index);
        if(/(?:不想去|别去|不去|不考虑|不要去|排除|避开|不想选|不要|除了?)$/.test(before)||
           /^(?:的|小组|教室|小教室|研讨室|讨论室|教学楼|这边|那边|现在|今天|今晚|也|都|又|已经|已|被|还|已经被|预|全|早就|我)*(?:约不到|约不上|没约到|没预约到|预约不了|约满|满了|满$|满[了啦]|没(?:有)?(?:余量|名额|空房|空位)|不想去|不去了|去不了|不考虑|不行)/.test(after)){
          matched=true;omit.add(id);
          for(let n=i-1;n>=0&&/^(?:和|、|跟|与|还有|及)$/.test(clause.slice(locs[n].index+locs[n][0].length,locs[n+1].index));n--)omit.add(toId(locs[n][0]));
        }else if(/(?:换到|想去|重新考虑|只看|考虑|还是去)$/.test(before)||/^可以了|^又能约|^有空了/.test(after))omit.delete(id);
      }
    }
    if(!matched&&unavailable.test(q)&&last.id&&groups.includes(last.id)&&!q.match(names))omit.add(last.id);
    return [...omit];
  }
  const generalFollow=/改成|变成|换成|换到|换个|换一批|换一组|那.{0,6}呢|还有别的|上一批|怎么预?约|如何预?约|预?约入口|只剩|我们就|只有|变为|改为|放宽|不限制|都行|不限|怎么申请/;
  function parseTime(q,prev) {
    // “现在只剩三个人”描述计划发生变化，并不把预约时间改到此刻。
    if(prev.kind)q=q.replace(/现在(?=[，,]?(?:只剩|只有|就剩|剩下|改|变|换|人数|我们|咱们|不用|不要|需要|可以|想把|多了|少了|又来|又有|加了))/g,'');
    const now=new Date(Date.now()+8*60*60*1000);
    let day=prev.day||'',start=prev.start??null,duration=prev.duration||0,period=prev.period||'';
    const mark=q.match(/(?:周|星期|礼拜)([一二三四五六日天末1-7])/);
    if(mark)day=({'天':'日',7:'日'})[mark[1]]||dayList[Number(mark[1])]||mark[1];
    else if(/今天|今日|今晚|明天|明晚|后天|现在|此刻/.test(q)){
      day=dayList[(now.getUTCDay()+(/后天/.test(q)?2:/明天|明晚/.test(q)?1:0))%7];
    }
    if(/周几都行|不限日期/.test(q))day='';
    const dur=q.match(/(\d+|[一二两三四五六七八九十]+)(?:个)?(?:半小时|小时半|小时|钟头|分钟)/);
    const clean=q.replace(/(?:周|星期|礼拜)[一二三四五六日天末1-7]/g,' ').replace(/(?<!今|明|傍)晚(?=[零一二两三四五六七八九十\d])/g,'晚上');
    const clocks=[...clean.matchAll(/(早上|上午|中午|下午|傍晚|晚上|今晚|明晚|夜里|凌晨)?(\d{1,2}|[零一二两三四五六七八九十]{1,3})(?:点|时(?!间)|:)(半|一刻|三刻|(?:\d{1,2}|[零一二三四五六七八九十]{1,3})(?!\d|个|小时|人|座))?/g)];
    function minutes(match,defaultPeriod){
      let h=number(match[2]);
      const p=match[1]||defaultPeriod;
      if(!p&&h>0&&h<6&&match[0].includes('点'))h+=12;
      if(/下午|晚上|今晚|明晚|傍晚|夜里|中午/.test(p)&&h<12)h+=12;
      const m=({半:30,一刻:15,三刻:45})[match[3]]||number(match[3]);
      return h>=24||m>59?null:h*60+m;
    }
    const part=q.match(/早上|上午|下午|中午|今晚|明晚|晚上|傍晚|夜里|凌晨/)?.[0];
    if(/不限时[间段]|时间不限|几点都行/.test(q)){start=null;period='';duration=0}
    else if(clocks.length){
      const prefix=clean.slice(0,clocks[0].index);
      const until=/(?:到|截至|至)$/.test(prefix)&&!/(?:改|换|推迟|提前|调|挪|变)到$/.test(prefix);
      const end=minutes(clocks[0],part||(until&&/自习|看书|复习/.test(q)&&/^[七八九十789]|^1[01]/.test(clocks[0][2])?'晚上':''));
      if(until && end!==null && start!==null && end>start && clocks.length===1)duration=end-start;
      else {
        start=end;period='';
        if(clocks.length>1 && start!==null){
          const finish=minutes(clocks[1],start>=720?'下午':'');
          if(finish!==null&&finish>start)duration=finish-start;
        }
      }
    }else if(part){period=part.replace(/明晚|今晚/,'晚上');start=null}
    else if(/现在|此刻/.test(q)){start=now.getUTCHours()*60+now.getUTCMinutes();period=''}
    if(dur)duration=number(dur[1])*(dur[0].endsWith('分钟')?1:60)+(/半/.test(dur[0])?30:0);
    else if(/半(?:个)?小时/.test(q))duration=30;
    return {day,start,duration,period};
  }
  function timeLabel(c){
    const {day,start,duration,period}=c;
    return (day?'周'+day+(start==null?'':' '):'')+(start==null?(period+(duration?' '+duration+' 分钟':'')):clock(start)+(duration?'–'+clock(start+duration):''));
  }
  function choose(api,question,previous=null){
    const q=String(question||'').normalize('NFKC').replace(/\s+/g,'').toLowerCase();
    if(!q||/打印|文印|复印|扫描|缴费|充值|补办|挂失|报修|图文店|便利店|超市|天气|游泳|体育馆|食堂|吃饭|夜宵|餐厅/.test(q))return null;
    const prior=previous?.context||previous;
    const prev=prior?.topic==='studyplan'?prior:{};
    const sites=roomSites.map(id=>api.byId.get(id)).filter(Boolean);
    const short=p=>p.aliases?.[0]||p.name;
    const stripped=q.replace(/(?:周|星期|礼拜)[一二三四五六日天末1-7]/g,' ');
    const mentions=sites.filter(p=>[p.name,...(p.aliases||[])].some(a=>stripped.includes(a)));
    const lib=/图书馆|总馆|北图|图书室|图书研讨/.test(q);
    const geo=/地学楼|老地学/.test(q);
    const people=stripped.match(/(\d{1,4}|[零一二两三四五六七八九十百]{1,6})(?:个|名|位|来|多|余)?(?:人|座(?:位)?|同学|学生)/)||stripped.match(/(?:能坐|容纳|坐下|人数(?:是|改成|改到)?|座位数|至少)(\d{1,4}|[一二两三四五六七八九十百]+)(?!\d)/)||prev.kind&&stripped.match(/^(?:那|换成|换到|改成|改为|我们|只有|就|剩下|只剩)?(\d{1,2}|[一二两三四五六七八九十]{1,3})(?:个)?(?:呢|吗|行吗|可以吗)?[?。!]?$/);
    const plusMe=people&&/我(?!们|俩)[^。!?]{0,20}(?:和|跟|与|带上?|加上?|\+)(?:另外|其他|其余|我的|另)?$/.test(stripped.slice(0,people.index));
    const count=people?number(people[1])+Number(plusMe):/我俩|我们俩|我和同学/.test(q)?2:0;
    if(/(?:[一二三四1-4]教(?:学楼)?|理教|文史楼|理科教学楼|^)(?:的)?\d{3}(?!\d|人|座(?!位数)|个|名|位)/.test(q))return null;
    const powerStudy=powerCue.test(q)&&(noBooking.test(q)||quietCue.test(q))&&!/指定座位|研修专座在哪|具体插座/.test(q);
    const equipmentRequest=equipmentCue.test(q)||/教室|课室|教学楼/.test(q)&&/(?:有|带|配|无|没|配备|需要)电脑|有麦|无麦|带麦/.test(q)||
      prev.kind==='classroom'&&/电脑|有麦|无麦|带麦|蓝牙|无线|有线/.test(q);
    if(/(?:在哪|怎么走|怎么去|几楼|位置|地址)/.test(q)&&!count&&!periodCue.test(q)&&!classroomCue.test(q)&&!equipmentRequest&&!powerStudy)return null;
    if(/(?:洗手间|厕所|复印|食堂|餐厅|外卖|夜宵|医[院疗]|订餐|打球|健身|羽毛球|体育场|运动场|网球|饮水|课表上写的|怎么去|离我最近|借书|还书|借阅|快递|演出|怎么买票)/.test(q))return null;
    const classQuery=/教室|教学楼|课室/.test(q)||mentions.length>0;
    const grouped=groupCue.test(q),quiet=quietCue.test(q),layout=classroomCue.test(q);
    const device=equipmentRequest&&(!grouped||count>=12||/双投|单投|扩音|微机|(?:教室|课室)设备/.test(q))&&
      (!lib||mentions.length>0||/教室/.test(q))&&!(prev.kind==='group'&&!classQuery&&!/双投|单投|扩音|微机/.test(q));
    const validFollow=!!prev.kind&&(count||periodCue.test(q)||generalFollow.test(q)||layout||noBooking.test(q)||identity.test(q)||powerCue.test(q)||displayCue.test(q)||unavailable.test(q)||/预约|排椅|桌椅|教学周|座位|接受预约|还有哪里|不考虑/.test(q)||((geo||lib||mentions.length)&&/呢|怎么样|可以吗|比较|对比|选哪|行吗/.test(q)));
    let kind='';
    if(!layout&&!count&&!periodCue.test(q)&&!powerCue.test(q)&&!noBooking.test(q)&&!generalFollow.test(q)&&api.realPlaces.some(p=>api.normalize(p.name)===api.normalize(q)))return null;
    if(device||layout||classQuery&&count&&(!grouped||count>=12)&&(!prev.kind||prev.kind!=='group'||!mentions.length||/教室|座位数|容量/.test(q))||/教室/.test(q)&&/最大|最小|容纳|至少|座位数|坐得下|能坐下/.test(q))kind='classroom';
    else if(grouped&&(!/^(?:图书馆研讨室|二教小组研讨教室|四教小组研讨教室|老地学楼讨论空间|小组讨论室|讨论室|研讨室)$/.test(q)))kind='group';
    else if(powerStudy||quiet && (powerCue.test(q)||identity.test(q)||periodCue.test(q)||noBooking.test(q)||/推荐|哪里|去哪|找个|找一|想找/.test(q))||identity.test(q)&&powerCue.test(q)||classQuery&&powerCue.test(q)&&/找|推荐/.test(q))kind='quiet';
    else if(validFollow)kind=prev.kind;
    if(!kind)return null;
    if(!grouped&&!layout&&!quiet&&!count&&prev.kind&&/^(?:今天|明天|周[一二三四五六日天])?(?:理教|[一二三四]教|图书馆|老地学楼|学校|北大)(?:几点开|几点关|开放时间|关门|在哪|地址|有几层)/.test(q))return null;
    if(kind==='group' && !grouped && !count && !periodCue.test(q) && !generalFollow.test(q) && !unavailable.test(q) && !powerCue.test(q) && !displayCue.test(q) && !/预?约|教学周|白板|还有哪里|不考虑|呢|怎么样|可以吗|比较|对比|选哪|行吗/.test(q))return null;
    if(kind==='classroom'&&layout&&!classQuery&&!count&&!prev.kind&&!/找|推荐|哪|座|排椅|教室|录播/.test(q))return null;
    const same=prev.kind===kind&&!/重新找|换个问题|重新推荐/.test(q);
    const last=same?prev:{};
    const c={topic:'studyplan',kind,count:count||last.count||0,...parseTime(q,last)};
    const cards=[],links=[],notes=[];
    const add=(title,href)=>{if(href&&!links.some(l=>l.href===href))links.push({title,href})};
    const place=(id,tag,detail,name,params={})=>{
      const p=api.byId.get(id);
      if(!p||cards.length>=3)return;
      cards.push({title:name||p.name,detail,tag,href:api.hrefFor('place/'+id,{from:'#assistant',...params})});
    };
    const guide=(id,label)=>{const g=api.byGuideId.get(id)||api.quickById.get(id);if(g)add(label||g.title||g.label,g.url)};
    const finish=(answer,choices)=>{
      const selected=cards[0]?.href.match(/^#place\/([\w-]+)/)?.[1];
      c.id=selected||'';
      for(const card of cards)add(card.title,card.href);
      return {answer,cards,links:links.slice(0,4),followups:[...new Set(choices.filter(Boolean))].filter(a=>a!==question).slice(0,3),context:c,evidence:[answer,...cards.map(a=>a.title+' · '+a.tag+'。'+a.detail),...notes].join('\n').slice(0,1750)};
    };
    const when=timeLabel(c);
    const outside=(a,b)=>c.start!==null&&(c.start<a||c.start>=b||c.start+c.duration>b);
    if(kind==='group'){
      const seminar=api.byId.get('library-seminar');
      c.whiteboard=/不要白板|不用白板|不需要白板|白板不限/.test(q)?false:/白板/.test(q)||!!last.whiteboard;
      c.screen=/不(?:用|需要|要|考虑)(?:投屏|连电脑|投影|大屏|电视)/.test(q)?false:displayCue.test(q)||!!last.screen;
      c.power=/不(?:用|需要|要|考虑)(?:插座|电源|插电|充电)|插座不限/.test(q)?false:powerCue.test(q)||!!last.power;
      c.excluded=excludedRooms(q,last);
      c.walkin=noBooking.test(q.replace(/没(?:有)?预?约到|无法预?约到/g,''))||!(/可以预?约|(?:能)?接受预?约|可以提前预?约|愿意预?约|怎么预?约|如何预?约/.test(q))&&!!last.walkin;
      const week=q.match(/第?([一二三四五六七八九十\d]+)(?:个)?教学周/);
      c.week=week?number(week[1]):last.week||0;
      const options=[lib&&groups[0],mentions.some(p=>p.id==='erjiao')&&groups[1],mentions.some(p=>p.id==='sijiao')&&groups[2],geo&&groups[3]].filter(Boolean);
      c.focus=(/不限地点|哪里都行|其他地方/.test(q)?[]:options.length?options:last.focus||[]).filter(id=>!c.excluded.includes(id));
      const lack=c.count&&c.count<3;
      const late=/^[六日末]$/.test(c.day)||outside(480,1020)||/晚上|傍晚|夜里|凌晨/.test(c.period)||c.duration>540;
      const term=c.week&&(c.week<3||c.week>15);
      const lead=[c.count?c.count+' 人':'',when].filter(Boolean).join('，');
      const who=lead?lead+'。':'';
      const teaching=groups.slice(1).filter(id=>!c.excluded.includes(id)).sort((a,b)=>Number(c.focus.includes(b))-Number(c.focus.includes(a)));
      const mainOffer=c.focus[0]&&c.focus[0]!==groups[0]?c.focus[0]:teaching[0];
      const apply=/怎么预?约|如何预?约|怎么申请|帮.*预?约|替我预?约/.test(q);
      const equipment=[c.whiteboard&&'白板',c.screen&&'投屏',c.power&&'插座'].filter(Boolean).join('、');
      if(lack||c.walkin){
        const restAvailable=!c.excluded.includes('place-old-geo');
        if(restAvailable)place('place-old-geo','短暂交流','三层休息区可短暂交流，开放与座位请现场确认。','老地学楼三层休息区');
        guide('guide-25','小教室预约规则');guide('guide-02','图书馆预约规则');
        const brief=restAvailable?'短暂交流可以先看老地学楼三层休息区。'+(equipment||c.duration?'这里的'+(equipment?equipment+'和':'')+'可用时长需现场确认。':''):'现有目录里没有其他已确认可短暂交流的场所。';
        return finish(who+(lack?'还不到 3 人。图书馆研讨室需 3 人组队，教学楼小教室也要至少 3 人。':'已收录的独立研讨室都需要预约。')+brief,['改成3人，可以预约','哪里可以安静自习？']);
      }
      const libCard=()=>place(seminar.id,c.count>3?'核对容量':'有玻璃白板',seminar.address+' · '+seminar.hours+'，需 3 人组队。');
      const classCard=id=>{
        const p=api.byId.get(id);
        place(id,'查可约时段',p.address+' · 第 3–15 教学周，至少 3 人，按系统排课。');
      };
      const exceeds=c.count>30;
      const lengthInvalid=c.duration>180||c.duration>0&&c.duration<30;
      const canConsiderLib=!c.excluded.includes(seminar.id)&&!exceeds&&!lengthInvalid;
      const showLib=!late&&canConsiderLib;
      const preferLib=showLib&&(c.whiteboard||c.screen||!c.focus.length||c.focus[0]===seminar.id||term||!mainOffer);
      if(preferLib)libCard();
      if(!term&&mainOffer)classCard(mainOffer);
      if(showLib&&!preferLib)libCard();
      if(!term)for(const id of teaching)if(id!==mainOffer)classCard(id);
      if(preferLib)add('预约图书馆研讨室',seminar.action.url);
      if(!term&&mainOffer)guide('portal','校内门户 · 小教室预约');
      if(showLib&&!preferLib)add('预约图书馆研讨室',seminar.action.url);
      if(!showLib)guide('guide-25','小教室预约规则');
      if(showLib)notes.push(seminar.note);
      const advice=showLib?'图书馆西区二层 202–205 室有玻璃白板，周一至周五 08:00–17:00 开放，通过图书馆空间预约系统查询。'+(c.count>3?'3 人可组队预约，'+c.count+' 人能否同室需确认容量。':'需 3 人组队预约。'):canConsiderLib?'图书馆研讨室只在周一至周五 08:00–17:00 开放。':'';
      const other=teaching.find(id=>id!==mainOffer);
      const spare=other&&!showLib?'，备选'+api.byId.get(other).name:'';
      const course=term?'第 '+c.week+' 教学周超出小教室第 3–15 教学周的预约范围。':mainOffer?(showLib&&preferLib?'也可看':'先查')+api.byId.get(mainOffer).name+spare+'。教学楼小教室在第 3–15 教学周可通过校内门户核对余量。':showLib?'':'其他已收录小教室都已排除。';
      let answer=who+(preferLib?advice+course:course+advice);
      if(c.focus.length>=2&&!term&&!c.focus.includes(seminar.id)){
        const compared=c.focus.map(id=>id==='place-old-geo'?'老地学楼另有三层休息区，可短暂交流':id==='erjiao-rooms'?'二教小教室在五层':'四教的具体房间要看排课');
        answer=who+compared.join('，')+'。这些小教室都需至少 3 人，在第 3–15 教学周可查整段余量。'+(c.whiteboard&&showLib?advice:'');
      }
      if(apply)answer=showLib&&preferLib?'图书馆研讨室需本人预约。'+seminar.note+(c.count>3?'请先确认 '+c.count+' 人能否同室。':''):!term&&mainOffer?'在校内门户找“小教室预约”，填人数，核对'+(when||'整段')+'空闲时段，按预约结果前往。第 3–15 教学周可申请，至少 3 人。':answer;
      if(equipment&&!term&&mainOffer)answer+='小教室的'+equipment+'需另行确认。';
      if(showLib&&c.screen)answer+='图书馆研讨室有液晶电视，投屏方式需确认。';
      if(showLib&&c.power)answer+='馆内研讨室未注明插座位置。';
      if(!c.excluded.includes(seminar.id)&&(exceeds||lengthInvalid)){
        if(exceeds)answer+='图书馆研讨室供 3–30 人使用，容纳不下全组。';
        if(lengthInvalid)answer+='图书馆研讨室单次预约为 30 分钟至 3 小时，当前时长不符。';
        guide('guide-02','图书馆预约规则');
      }
      const adjust=late&&canConsiderLib;
      const newTime=adjust?clock(Math.min(900,1020-(c.duration||60))):'';
      const newDay=/^[一二三四五]$/.test(c.day)?'周'+c.day:'周五';
      const suggested=adjust?'改到'+newDay+' '+newTime:'';
      if(adjust&&(c.whiteboard||c.screen||term||!mainOffer)){
        const slot=newTime+'–'+clock(Math.min(900,1020-(c.duration||60))+(c.duration||60));
        answer+='\n'+(c.whiteboard?'要用玻璃白板，':c.screen?'想用液晶电视，':'')+'可改到'+newDay+' '+slot+'，先确认图书馆西区二层研讨室的容量和余量。';
        add('核对图书馆预约余量',seminar.action.url);
      }
      if(!c.count&&!apply)answer+='你们一共几个人？';
      if(c.excluded.length)notes.push('已排除的场所不再推荐：'+c.excluded.map(id=>api.byId.get(id).name).join('、'));
      return finish(answer,[!c.count?'我们有5个人':suggested||'怎么预约？','只有两个人呢？','不想预约怎么办？']);
    }
    if(kind==='classroom'){
      Object.assign(c,equipment(q,last));
      c.buildings=/不限楼栋|楼栋不限|教学楼不限|哪栋都|不限教学楼|其他楼|换栋楼|全校/.test(q)?[]:mentions.length?mentions.map(p=>p.id):last.buildings||[];
      c.layout=/不限桌椅|不要限制桌椅|桌椅不限|什么桌椅都|不需要活动|固定也行|不限排椅/.test(q)?'':/会议桌/.test(q)?'会议桌':/u[型形]/.test(q)?'U型排椅':/不要固定|移动|挪动|搬动|拼桌|活动|可调|灵活/.test(q)?'活动排椅':/固定/.test(q)?'固定排椅':last.layout||'';
      c.type=/不限类型|不用录播|不需要录播/.test(q)?'':/录播/.test(q)?'录播教室':/多媒体/.test(q)?'多媒体':/研讨型/.test(q)?'研讨型':last.type||'';
      const floor=stripped.match(/([1-9一二三四五六七八九])(?:楼|层|f)/);
      c.floor=/不限楼层|几楼都行|哪层都/.test(q)?'':floor?number(floor[1])+'F':last.floor||'';
      c.max=/最大|最多|尽量大|大教室/.test(q)||same&&!/最小|最少|刚好/.test(q)&&!!last.max;
      const requested=c.buildings.map(id=>short(api.byId.get(id))).join('、');
      const all=sites.flatMap(p=>p.floors.flatMap(f=>(f.rooms||[]).map(r=>({p,f,r}))));
      const inArea=x=>(!c.buildings.length||c.buildings.includes(x.p.id))&&(!c.floor||x.f.level===c.floor);
      const match=({r})=>(!c.layout||r.layout===c.layout)&&(!c.type||r.kind===c.type)&&
        (!c.display||r.display?.includes(c.display))&&
        (!c.microphone||(c.microphone==='有'?r.microphone&&!['无','未注明'].includes(r.microphone):r.microphone?.split('、').includes(c.microphone)))&&
        (c.computer==null||r.computer===c.computer);
      const big=x=>x.r.seats>=c.count;
      const ranked=xs=>xs.sort((a,b)=>(c.max?-1:1)*(a.r.seats-b.r.seats)||a.r.number.localeCompare(b.r.number,'zh-CN'));
      const rooms=ranked(all.filter(x=>inArea(x)&&match(x)&&big(x)));
      const withDevice=!!(c.display||c.microphone||c.computer!=null);
      const label=[requested+c.floor,c.count?'至少 '+c.count+' 座':'',c.layout,c.type,c.display,
        c.microphone?c.microphone+'扩音设备':'',c.computer===true?'有微机':c.computer===false?'无微机':''].filter(Boolean).join('、');
      const hardware=r=>[r.display,r.microphone==='未注明'?'扩音未注明':r.microphone==='无'?'无扩音设备':r.microphone?r.microphone+'扩音':'',r.computer===true?'有微机':r.computer===false?'无微机':''].filter(Boolean).join(' · ');
      let line='',rows=rooms,tag='';
      if(!rooms.length){
        const limited=all.filter(x=>inArea(x)&&match(x));
        const capacity=limited.length?Math.max(...limited.map(x=>x.r.seats)):0;
        line=label+'，'+(capacity?'该范围内最多 '+capacity+' 座，坐不下。':'教室目录里没有同时符合条件的记录。');
        const more=ranked(all.filter(x=>match(x)&&big(x)));
        const sameBuilding=ranked(all.filter(x=>inArea(x)&&big(x)));
        if(more.length){
          line+='放宽楼栋或楼层限制，可看';rows=more;tag='换个位置';
        }else if(sameBuilding.length&&!withDevice){
          line+='若只看容量，可考虑';rows=sameBuilding;tag='仅容量符合';
        }else{
          const largest=all.reduce((a,b)=>a.r.seats>b.r.seats?a:b);
          if(c.count>largest.r.seats)line+='全目录最大的是'+short(largest.p)+' '+largest.r.number+'（'+largest.r.seats+' 座），建议分场。';
          else line+='可试试不限楼栋或调整设备要求。';
        }
      }
      const key=x=>x.p.id+'/'+x.r.number;
      const offset=/换一批|下一批|还有别的|换一组/.test(q)?((last.offset||0)+3):0;
      c.offset=offset<rows.length?offset:0;
      const slice=rows.slice(c.offset,c.offset+3);
      if(rows.length&&!offset&&c.buildings.length>1){
        const picks=c.buildings.map(id=>rows.find(x=>x.p.id===id)).filter(Boolean);
        for(const x of rows)if(!picks.some(y=>key(y)===key(x)))picks.push(x);
        slice.splice(0,3,...picks.slice(0,3));
      }
      for(const {p,r,f} of slice){
        place(p.id,tag||r.seats+' 座',f.name+' · '+r.seats+' 座 · '+r.kind+' · '+r.layout+(withDevice?' · '+hardware(r):''),short(p)+' '+r.number,{room:r.number,floor:f.level});
      }
      if(cards.length){
        const top=slice[0];
        if(rooms.length)line=(label?label+'，':'')+'共 '+rooms.length+' 间符合'+(powerCue.test(q)?'上述目录条件，电源需另核实':'目录条件')+'。'+(c.offset?'再看':c.max?'容量最大的是':'可先看');
        line+=cards[0].title+'（'+top.r.seats+' 座，'+top.r.layout+(withDevice?'，'+hardware(top.r):'')+'）。';
        if(top.r.layout==='活动排椅')line+='目录仅注明排椅可移动，桌子请现场确认。';
        if(powerCue.test(q))line+=top.p.power&&top.p.facilities?.socket?'楼内有插座，教室内具体位置待确认。':short(top.p)+'的插座分布待核实。';
        line+='容量不代表空闲，请在校内门户查'+(when||'所需时段')+'的课表。';
      }
      guide('portal','校内门户 · 查空闲教室');guide('guide-24');add('查询步骤','#assistant/room');
      return finish(line,[rooms.length>3?'换一批教室':c.buildings.length?'不限教学楼':'换到理教',withDevice?'不限设备':c.layout?'不限桌椅':'想要活动排椅',c.type?'不限类型':'需要录播']);
    }
    // 安静自习和带电源学习是两项条件，分别说明已知条件及需要现场确认的部分。
    c.power=/不(?:用|要|需要)(?:插座|电源|充电)|不考虑插座/.test(q)?false:powerCue.test(q)||!!last.power;
    c.identity=/本科|大[一二三四]|硕一|研一|博一|硕士一年级|博士一年级/.test(q)?'student':/硕[二三]|研[二三]|博士?[二三四五]|[硕博]士[二三四五]年级|教师|老师/.test(q)?'eligible':/研究生|硕士|博士/.test(q)?'':last.identity||'';
    c.walkin=noBooking.test(q)||!(/可以预?约|愿意预?约|怎么预?约|如何预?约/.test(q))&&!!last.walkin;
    const desk=api.byId.get('library-desk');
    const active=mentions.filter(p=>p.power&&p.facilities?.socket);
    c.building=active[0]?.id||(api.byId.get(last.building)?.facilities?.socket?last.building:'lijiao');
    const building=api.byId.get(c.building);
    const tooLate=outside(390,1350)||/凌晨/.test(c.period)||c.duration>960;
    const deskOK=!c.walkin&&c.identity!=='student'&&!outside(390,1320)&&!tooLate;
    const addQuiet=()=>place('library-east','安静阅读','图书馆东区二、三层 · 每日 06:30–22:30，普通座位的插座位置未核实。');
    const powered=()=>place(building.id,'可查电源','教室和走廊有插座，先查课表和现场座位。');
    let line=when?when+'，':'';
    if(tooLate)line+='图书馆东区阅览厅常规开放时间为 06:30–22:30，不能覆盖这段时间。';
    if(c.power){
      const uncertain=mentions.filter(p=>!p.power||!p.facilities?.socket);
      if(uncertain.length)line+=uncertain.map(short).join('、')+'的插座分布待核实。';
      if(deskOK){
        place(desk.id,'需预约',desk.address+' · 桌面电源，开馆日 06:30–22:00。');
        line+=(c.identity==='eligible'?'可优先预约':'若是硕博二年级及以上学生或教师，可预约')+'图书馆西区研修专座，有桌面电源，开馆日 06:30–22:00 可用。';
        if(/怎么预?约|如何预?约/.test(q))line+=desk.note;
        add('预约研修专座',desk.action.url);
      }else if(c.identity==='student')line+='图书馆研修专座仅面向硕博二年级及以上学生和教师。';
      else if(c.walkin)line+='图书馆研修专座需要预约。';
      powered();
      line+=(deskOK?'也可看':'建议先查')+building.name+'的空闲教室，教室和走廊有插座，具体位置与安静程度请现场确认。';
      if(!tooLate){addQuiet();line+='想安静阅读也可去图书馆东区，普通座位的电源未核实。'}
      const lab=api.byId.get('pc-room');
      if(lab&&cards.length<3&&!/六|日|天|末/.test(c.day||'')&&!/假期|周末|凌晨/.test(q)&&!outside(480,1290)&&c.duration<=810){
        place(lab.id,'机房课表优先',lab.address+' · 桌面有笔记本电源插口，'+lab.hours+'。');
        line+='带笔记本也可查理科一号楼二、三层公共机房，桌面有电源，限学期内工作日 08:00–21:30 未排课时段。';
      }
      guide('portal','校内门户 · 查空闲教室');
    }else if(!tooLate){
      addQuiet();
      place('library-201','安静阅读','图书馆西区二层 · 每日 06:30–22:30。');
      line+='建议去图书馆东区二、三层，或西区 201 哲学阅览室。常规开放时间为 06:30–22:30，座位余量请现场确认。';
    }else{
      guide('portal','校内门户 · 查空闲教室');
      line+='可以在校内门户核对教学楼是否有覆盖整段的空闲教室，晚间开放请另行确认。';
    }
    guide('guide-01');add('查空教室步骤','#assistant/room');
    return finish(line,[c.power?'不用插座，想安静自习':'还要能充电',c.identity?'去哪儿小组讨论？':'我是本科生','改到晚上八点']);
  }
  window.studyPlanner=choose;
})();
