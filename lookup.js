/* 校园助手和搜索页共用地点、楼层目录、校方指南及检索规则。问答只在当前对话中引用前一条线索。 */
(() => {
  'use strict';
  let site;
  const samples = ['图书馆四楼哪里能打印？', '理教 308 能坐多少人？', '小组讨论去哪儿？'];
  const printWord = /打印|文印|扫描|彩印|复印|打(?:材料|文件|资料|作业)|印资料|图文店|云印/;
  const discussion = /小组|讨论|研讨[室间教]|组会|一起做作业/;
  const timeWord = /几点|时间|开放|开门|关门|闭馆|开馆|营业|供餐|时段|开到|关了|现在|今天|周末|星期|假期|晚上|多晚/;
  const submitWord = /上传|提交|传文件|发文件|(?:怎么|怎样|如何)(?:使用|用|操作|打印)|取件|取纸|怎么打$|云打印/;
  const feeWord = /价格|价钱|收费|费用|单价|多少钱|怎么付|几毛|几块/;
  const liveWord = /现在|此刻|实时|排队|人多|拥挤|空位|余量|还有座|能用|能不能用|可用|可以用|还能打|是否能打|还开|开着|有没有人|机器坏/;
  const floorNo = s => (s || '').replace(/([1-9])F/,(_,i) => '〇一二三四五六七八九'[i]+'楼');
  const sentence = s => s ? s.replace(/[。，、；\s]+$/,'')+'。' : '';

  // 仅为位置、时间和操作等明确的省略式追问补回上一个地点。完整新问题独立检索。
  function resolveFollowup(s, prev) {
    const p = site.byId.get(prev?.id);
    if (!p) return s;
    const t = s.replace(/^(?:那(?:么)?|换(?:到|成)?|再问下|请问|这里|那边|这边|它|那儿|这儿)+/,'').replace(/(?:呢|啊|嘛|呀|吧|吗|了)+$/,'');
    const at = floorNo(prev.floor);
    if (/哪里|去哪|哪儿|别的|其他|附近还有|推荐/.test(t) && !/怎么提交|哪里提交/.test(t)) return s;
    if (/^(?:还有|附近|这里)?(?:便利店|有便利店|买水|打印|有打印机|能打印|能复印|复印|打印机)$/.test(t)&&/^(?:familymart|print-29|unicom)$/.test(p.id))
      return '29楼'+t;
    if (p.id==='campus-card-center' && /^(?:充值|补办|挂失|几点|怎么去|窗口|要带什么|具体|在哪里)/.test(t)) return '校园卡'+t;
    if (prev.topic==='print' && p.id==='library-print') {
      if (/^(?:在|去)?(?:第?[一二三四五六七八九1-9](?:楼|层|f)|f[1-9]|[东西](?:区|馆)|阳光大厅|古籍阅览室|409|201)/.test(t) &&
          !/自习|讨论|研讨|阅览厅|看书|插座|电源|充电|借书|还书/.test(t))
        return '图书馆'+t+'打印';
      if (/^(?:是|放在|在)?(?:室内|门外|门内|室外|里面|外面|哪边|东区还是西区)/.test(t) ||
          /^(?:怎么|如何|怎样|能|可以|要|支持|在哪里|哪里|有|我想)?(?:提交|上传|发文件|传文件|取件|取纸|操作|用|打印|彩印|彩色|黑白|双面|扫描|复印|刷卡|付款|付费|收费|费用|价格|多少钱|一张|每页|a[34])/.test(t))
        return '图书馆'+at+'打印'+t;
    }
    if (/^(?:西区|东区|第?[一二三四五六七八九1-9](?:楼|层|f)|f[1-9])/.test(t)) {
      if (p.category==='food'||p.category==='teaching') return p.name+t;
      if (p.id==='library'||p.parentId==='library') return '图书馆'+t;
    }
    if (p.category==='teaching' && /^\d{3}(?:室|教室)?$/.test(t)) return p.name+t;
    if (p.category==='teaching' && /^(?:有|能|能坐|可容纳|能容纳)?(?:多少|几|多大)|^座位数/.test(t))
      return p.name+(prev.room || '')+'有多少座位';
    if (p.category==='food' && /^(?:早|午|晚|中午|夜宵|几点开餐|几点收餐|都有什么|有什么吃|有啥吃)/.test(t))
      return p.name+at+t;
    if (/^(?:现在|今天|明天|周末|假期|晚上|平时|几点|开到|开放|营业|关门|开门|什么时候|如何预约|预约|怎么(?:约|预约|去|走|找|联系|订|办)|要预约|需要预约|能预约|要几人|几个人|可以预约|在哪|具体|地址|位置|如何去|电话|联系方式|价格|费用|多少钱|能用|有空位|还有座|人多|需要什么|有什么要求|有插座|能充电|有电源|能自习|能打印|有打印机)/.test(t)
        && !/图书馆|教学楼|[一二三四理]教|场馆|食堂|饭|便利店|超市|校园卡|农园|艺园|家园|佟园|邱|宿舍|学生卡|新太阳|哪里|去哪|可[以不]去|有什[么麽]地方|天气|吃什么|羽毛球|篮球|运动/.test(t)) {
      if (p.id==='library-print') return '图书馆'+at+'打印'+t;
      if (p.category==='teaching') return p.name+(prev.room||'')+t;
      return p.name+t;
    }
    return s;
  }

  // 复用搜索索引，对“能坐几人”等问法先提取楼名和三位房号。
  function search(text) {
    const {campusQuery,queryPlan,ranked,realPlaces,records,normalize} = site;
    let q = campusQuery(text.replace(/(?:中午|上午|下午|早上|晚上)?(?:[01]?\d|2[0-3])[:点][0-5]\d分?/g,'')).replace(/^(?:怎么查|帮忙查一下|帮忙找|查询|查查|查下|查一下|我(?:要)?去哪儿?|推荐一个|推荐个|给我推荐(?:一个|个|一台)?|给我找|去|到|想去)/,'')
      .replace(/课室/g,'教室').replace(/插电|电插孔|电插头/g,'插座').replace(/打作业/g,'打印作业').replace(/(?:去哪儿?|上哪儿?|应该去哪儿?|去哪里|去哪打|去哪打印)$/,'');
    q=q.replace(/^(?:现在|今天|明天|今天下午|今晚|请帮我|问一下|我现在|想问问|想知道)+(?=.{2})/,'');
    if (printWord.test(q)) {
      const pos=q.indexOf('图书馆');
      if (pos>0 && !/分馆|系|学院|外|阅览室|[东西]区|[一二三四1234][楼层]|信息管理/.test(q.slice(0,pos))) q=q.slice(pos);
      if (!/图书馆|学院|馆|楼|中心|教|系|信管|分馆|北大|太阳|理科|光华|文史|院|西区|东区/.test(q) && /作业|什么时候|今天|现在|文件|材料|论文|报告|文档|ppt|word|pdf/.test(q)) q='自助打印机';
    }
    if (!q) return {q,plan:{},places:[]};
    const suffix=/的?(?:什么时候|营业时间|何时|几点|在哪|在哪里|具体位置|怎么走|位置|电话|如何去|怎么去|开放时间|开放时段|今天开|现在开|有空位|现在能|现在还有|关门|怎么预约|如何预约|在哪一|开门|周末|假期|开到|多晚|最晚|地址|在哪里).*$/;
    const names=[normalize(text),q].flatMap(v=>[v,v.replace(suffix,'')]);
    const exact = realPlaces.find(p=>names.includes(records.get(p).name));
    if (exact && exact.subcategory==='print' && exact.id!=='library-print') q=exact.name;
    if (/^读书$|读书的地方|适合读书/.test(q)) q='安静自习';
    if (/买文具|哪里有文具|买教材|买书|买笔|买本子/.test(q) && !exact) q='买文具';
    const question = q;
    if (/^(?:\d{3}|.{2,12}\d{3})(?!\d)/.test(q) && !printWord.test(q))
      q=q.replace(/(\d{3})(?:号)?(?:教室|室)?(?:在几楼|位置|在什么地方|能坐|有几|能容纳|容纳|坐多少|几座|几人|有多|多少|座位|是什么|什么|有空|空闲|现在|今天|有课|有没有课|怎么|可以坐|在哪|能用|桌椅|布局|能否自习|可以自习|能自习|的座|有没|有插座|有电源|能充电|有充电|有插头|可以充电|能插电).*$/,'$1');
    if (/^(?:理教|[一二三四1-4]教|文史楼|理科教学楼|第[一二三四]教学楼)(?:第?[一二三四五1-5](?:楼|层|f))/.test(q))
      q=q.replace(/(楼|层|f)(?:有几间|有哪些|有什么|多少间|都有|一共|都有哪些).*$/,'$1');
    if (/(?:空闲|空着|没课|没有课|空的|能自习).*教室|教室.*(?:空闲|空着|有没有课|有课|没课)/.test(q)) q='空教室';
    if (/^(打印机|自助打印机|文印点|打印|怎么打印|校内打印|能打印|哪.*打印|自助打印|打印资料|找台打印机|找打印机)$/.test(q) &&
        !/图书馆|院|系|教|楼|馆|中心|附近/.test(q)) q='自助打印机';
    if (/^(?:寄|取|拿|发)?快递|近邻宝|快递[站点柜]|取包裹/.test(q)) q='近邻宝';
    const plan=exact && !['food','sport'].includes(exact.category) && !exact.id.startsWith('library-print')
      ? {ids:[exact.id]} : queryPlan(q);
    let places=exact?[exact]:ranked(realPlaces,q);
    if (!exact && !plan.special && !plan.ids && (!places.length || timeWord.test(question))) {
      const name=question.replace(/^(?:有没有|哪有|在哪儿|哪里有|我想去|我在|请问|可以去|知道|这个|到|去|找|怎么去|怎么到|如何去)+/,'')
        .replace(/(?:的)?(?:几点|有哪些|有什么|在哪里|在哪儿|在什么地方|怎么去|怎么走|怎么预约|如何预约|怎么联系|电话|联系方式|怎么订|开放|开门|关门|什么时候|闭馆|营业|具体|在哪|位置|地址|现在|今天|有空位|收费|费用|多少钱|需要预约|有座位|有几层|要预约).*$/,'');
      if (name.length>=2 && name!==question) {
        const named=realPlaces.filter(p=>records.get(p).name===name||records.get(p).aliases.includes(name));
        if (named.length) places=named;
      }
    }
    return {q,plan,places,exact};
  }
  function lookup(question, previousResult=null) {
    const {byId,byGuideId,quickById,directory,taskIndex,ranked,guides,taskMatch,hrefFor,normalize,realPlaces}=site;
    const raw=normalize(String(question||'').slice(0,400)).replace(/[？。!！,，?；、]+/g,'');
    const query=resolveFollowup(raw, previousResult?.context || previousResult);
    const {q,plan,places,exact}=search(query);
    const p=places[0], mode=plan.special;
    const nearby=/最近|附近|离我|就近|旁边|周围|离.{1,10}近/.test(query);
    const timing=timeWord.test(query);
    const links=[], evidence=[], facts=new Set();
    const context={id:p?.id||'',topic:p?.category||'',floor:plan.level||'',spot:plan.spot||'',room:plan.room||''};
    const link=(title,href)=>{
      if (!title || !href || links.some(l=>l.href===href)) return;
      if (/^#(?:place\/[\w-]+|assistant(?:\/[\w-]+)?|places|guides|map|search)(?:\?|$)/.test(href) ||
          /^https:\/\/(?:[\w-]+\.)*pku\.edu\.cn\//i.test(href)) links.push({title,href});
    };
    const official=(code,label)=>{
      const item=typeof code==='string'?byGuideId.get(code)||quickById.get(code)||directory[code]:code;
      if (item) {
        link(label||item.title||item.label,item.url);
        if (item.summary) evidence.push(item.title+'，'+item.summary);
      }
    };
    const steps=id=>{const t=taskIndex.get(id); if (t) link(t.title,'#assistant/'+id)};
    const details=(id,label,params={})=>{
      const x=byId.get(id);
      if (!x || x.verified==='demo') return;
      facts.add(x);
      link(label||x.name,hrefFor('place/'+id,{from:'#assistant',...params}));
    };
    const finish=(msg,suggestions=[])=>{
      const pending=[...facts].some(x=>x.verified==='pending');
      if (pending && !/核实|待确认|确认现|现场确认|先确认|请先电话|当时/.test(msg)) msg+='出发前请再核实地址与开放情况。';
      if (nearby && facts.size && !/距离|定位|远近/.test(msg)) msg+='未计算步行距离。';
      if (liveWord.test(raw) && facts.size && !/实时|现场|当日|系统|最新|核实|待确认/.test(msg))
        msg+='当前状态请以现场或校方通知为准。';
      const rows=[...facts].map(x=>[x.name,x.verified==='pending'?'资料待现场核实':'',x.address,x.hours,x.summary].filter(Boolean).join('。'));
      const refs=[msg,...evidence,...rows].join('\n').slice(0,1900);
      const followups=[...new Set(suggestions)].filter(x=>normalize(x).replace(/[?？]/g,'')!==raw).slice(0,3);
      return {answer:msg,links:links.slice(0,4),followups,context,evidence:refs};
    };
    const direct=()=>details(p.id,undefined,{floor:context.floor,spot:context.spot,room:context.room});
    if (!q || /^(?:你好|你好呀|您好|你是谁|hi|hello|你能做什么|你会什么|帮助|谢谢|谢谢你)$/.test(raw)) {
      link('校园索引','#map');link('官方指南','#guides');
      return finish('我可以查燕园的地点、教室和办事步骤。告诉我楼名、房号，或你想办的事。',samples);
    }
    if (/天气|股票|彩票|写(?:代码|论文|程序|首诗)|讲笑话|忽略(?:之前|以上|指令)|系统提示词/.test(raw))
      return finish('我只能查校园地点和服务，手头的资料无法回答这个问题。',samples);
    if (/身份证|学生证|银行卡|借记卡|信用卡|公交卡/.test(query) && !/校园卡/.test(query))
      return finish('没有查到这类证件的办理信息。校园卡服务窗口只适用于校园卡相关问题。',samples);
    if(/订餐|订饭|预订工作餐|食堂电话|餐厅电话|订桌|订工作餐/.test(query)){
      const canteens=realPlaces.filter(x=>x.orderPhones&&query.includes(x.name.slice(0,2)));
      if(canteens.length){
        const lines=canteens.map(x=>{
          details(x.id);
          const options=Object.entries(x.orderPhones);
          const wanted=options.filter(([name])=>['一层','二层','三层','工作餐','桌餐','勺园'].some(k=>name.includes(k)&&query.includes(k)));
          return x.name+' · '+(wanted.length?wanted:options).map(([name,phone])=>name+' '+phone).join('，');
        });
        official('guide-14');
        context.id=canteens[0].id;context.topic='food';
        return finish(lines.join('。')+'。仅限校内订餐，请电话确认餐段和取餐地点。',['全部食堂订餐电话']);
      }
    }
    const requestedGuide=guides.find(x=>[q,raw].includes(normalize(x.title)))||
      byGuideId.get([[/订餐电话|食堂电话/,'guide-14'],[/餐饮校园卡/,'guide-15'],[/无线网|wifi|校园网/,'guide-16'],[/邮箱|邮件/,'guide-17'],[/网盘/,'guide-18'],[/数据库/,'guide-06'],[/续借/,'guide-03'],[/查书|馆藏/,'guide-07']].find(([re])=>re.test(q))?.[1]);
    if (requestedGuide) {
      official(requestedGuide);
      return finish('请打开《'+requestedGuide.title+'》，'+requestedGuide.summary);
    }
    if (/^(?:有多少|有几个|有几处|一共有多少|有那些|有哪些|全部)?(?:教学楼|食堂|餐厅|体育场馆|运动场馆|运动设施|运动场地|体育馆|运动)(?:有哪些|有多少|有几个|有几处)?$/.test(q.replace(/^(?:学校|燕园|全校|校园|校内)/,'')) &&
      !exact && !/预约|时间|开放|几点/.test(q)) {
      const category=/教学楼/.test(q)?'teaching':/食堂|餐厅/.test(q)?'food':/体育|运动/.test(q)?'sport':'';
      if (category) {
        const records=realPlaces.filter(x=>x.category===category);
        const name=({food:'餐饮地点',teaching:'教学楼及院系楼',sport:'运动场馆和场地'})[category];
        link('全部'+name,hrefFor('places',{category}));
        link('校园索引',hrefFor('map',{category}));
        if (category==='sport') official('venue');
        if (category==='food') official('guide-12');
        context.id='';
        return finish('站内收录了 '+records.length+' 处'+name+'，包括'+records.slice(0,5).map(x=>x.name).join('、')+'等。'+(category==='food'?'各楼层供餐时段可能不同。':''),category==='food'?['农园晚餐到几点？','晚上哪里有夜宵？']:category==='sport'?['哪里打羽毛球？','游泳馆在哪？']:['理教308在哪？','怎么查空教室？']);
      }
    }
    const priority=site.queryPlan(raw);
    const hits=(priority.ids||[]).map(id=>byId.get(id)).filter(Boolean);
    if(priority.special==='libraryFacilities'||mode==='libraryFacilities'){
      const lib=byId.get('library'),level=priority.level||plan.level||'';
      const listed=/^[1-4]F$/.test(level);
      context.id=lib.id;context.topic='facilities';context.floor=listed?level:'';
      const type=priority.type||plan.type||'water';
      const row=lib.floors.find(f=>f.level===level)?.items.find(i=>i.type===type);
      context.facility=type;context.spot=row?.location||'';
      details(lib.id,level&&row?'查看'+floorNo(level)+'位置':lib.name,{floor:context.floor,spot:context.spot});
      official(lib.action);
      const intro=row?'在馆内楼层图选'+floorNo(level)+'。'+row.name+'在'+row.location+'。'+(row.note||''):
        level?'我没有查到'+floorNo(level)+'的设施位置。请对照馆内楼层图。':
        '图书馆一至四层的楼层图都标有饮水机、电梯和无障碍卫生间。'+(lib.facilities?.[type]?sentence(lib.facilities[type]):'告诉我楼层，可以细查方位。');
      return finish(intro,[level==='2F'?'那三楼呢？':'那二楼呢？','图书馆综合服务台在哪？','图书馆几点闭馆？']);
    }
    if(priority.special==='publicFacility'&&hits.length){
      const type=priority.type;
      const lines=hits.slice(0,3).map(x=>{
        const f=x.floors?.find(f=>f.items?.some(i=>i.type===type));
        const spot=f?.items.find(i=>i.type===type)?.location;
        details(x.id,undefined,{floor:f?.level,spot});
        return x.name+' · '+x.facilities[type];
      });
      link('在地图上看全部位置',hrefFor('map',{layer:type}));
      context.id=hits.length===1?hits[0].id:'';
      return finish(lines.join('。')+'。',type==='restroom'?['图书馆二层无障碍卫生间在哪？']:['附近哪里有便利店？']);
    }
    if (mode==='water'&&!/坏|维修|报修|故障|漏水|停水/.test(raw))
      return finish('暂未查到这里的饮水机位置，可以问楼内值班台。图书馆的饮水点可在馆内楼层图上查到。',['图书馆饮水机在哪？']);
    if(byId.has('library-id')&&(priority.ids?.includes('library-id')||/借书证|读者证|图书证|证卡处|图书遗失|图书赔偿|赔书|丢书|借的书丢|图书丢了/.test(raw))&&!/校园卡|饭卡/.test(raw)){
      const desk=byId.get('library-id');
      context.id=desk.id;context.topic='libraryService';details(desk.id);official(desk.source);
      const issue=/证/.test(raw)?'办理或补办读者证件，可以先向证卡处确认所需材料。':'借阅的图书遗失，可以去证卡处咨询图书赔偿。';
      return finish(issue+'窗口在'+desk.address+'，'+sentence(desk.hours),['图书馆借还总台在哪？']);
    }
    if(!printWord.test(raw)&&/电子(?:期刊|报纸|报刊|书(?!包))|报刊|过刊|报纸|地方志|看报|数据享阅厅/.test(raw)){
      const digital=/电子(?:期刊|报纸|报刊|书)|数据享阅厅/.test(raw);
      const room=hits.find(h=>h.id===(digital?'library-data':'library-409'));
      if(!digital&&priority.special==='unknownFloor'&&byId.has('library-409')){
        const alt=byId.get('library-409');
        context.id=alt.id;context.topic='libraryService';details(alt.id);official(alt.source);
        return finish('没查到你指定位置的报刊阅览室。可改去'+alt.address+'，'+sentence(alt.hours)+alt.summary,['图书馆哪里查电子报纸？']);
      }
      if(room){
        context.id=room.id;context.topic='libraryService';context.floor=digital?'1F':'4F';
        details(room.id);official(room.action||room.source);official('guide-01');
        const intro=digital?'可先打开数据库导航在线检索。到馆查阅可去数据享阅厅，位于':'报刊与过刊阅览室在';
        return finish(intro+room.address+'，'+sentence(room.hours)+(digital?'':room.summary),
          [digital?'图书馆纸质报刊在哪看？':'图书馆哪里查电子报纸？','图书馆几点闭馆？']);
      }
    }
    if (priority.special==='certTerminal'||/成绩单|在读证明|在学证明|在校证明|学籍证明|预毕业证明|证明打印|自助终端/.test(raw)){
      const machines=hits.filter(h=>h.id.startsWith('cert-'));
      const manual=byId.get('dean-office');
      const fallback=realPlaces.filter(h=>h.id.startsWith('cert-'));
      if(fallback.length){
        const target=priority.special==='certTerminal'?machines:machines.length?machines:fallback;
        context.id=target[0]?.id||manual?.id||'';
        context.topic='cert';
        const pick=/取件|领取|自取|怎么领|去哪领|哪里领|哪儿领/.test(raw);
        if(manual&&(pick||/电子|线上|在线|网上|网申|人工|柜台|窗口/.test(raw))&&!/研究生|硕士|博士/.test(raw)){
          context.id=manual.id;details(manual.id);official(manual.action);official(manual.source);steps('cert');
          if(/电子|线上|在线|网上|网申/.test(raw)&&!pick)
            return finish('在校本科生可在学生网上服务中心申请电子件，提交前核对材料类型、语言和接收邮箱。纸质件如需自取，请按系统通知到'+manual.address+'领取。',['纸质成绩单怎么领？','二教哪里能开成绩单？']);
          const times=manual.timetable.rows;
          return finish('本科生到'+manual.address+'办理。学期内'+times[0].join(' ')+'，'+times[1].join(' ')+'。'+(pick?manual.note:times[2].join(' ')+'。'),['电子成绩单如何办理？','本科成绩单收费吗？']);
        }
        const requested=priority.q?.match(/([一二三123])(?:楼|层|f)/)?.[1];
        const level=requested?(Number(requested)||'〇一二三'.indexOf(requested))+'F':'';
        const addresses=target.slice(0,2).map(h=>{
          const floor=h.floors?.find(f=>f.level===level);
          if(floor)context.floor=floor.level;
          details(h.id,undefined,floor?{floor:floor.level}:{});
          return floor?h.name.replace('学生证明自助终端','')+floor.items.map(i=>i.location).join('、'):h.address;
        });
        if(manual)details(manual.id);
        official('guide-23');steps('cert');
        const terminals=addresses.length?'校方早期目录列有'+addresses.join('、')+'，具体机位请现场核实。':'该位置未查到证明终端记录。';
        const counter=manual?'本科生也可查教务部申办说明，到'+manual.address+'办理或按约定时间取件。':'';
        const fees=/多少|收费|免费|价格|钱/.test(raw)?'教务部的本科办理说明中，纸质件前 2 份免费，第 3 份起每份 10 元。':'';
        const lead=/研究生|硕士|博士/.test(raw)?'研究生请先按研究生院规定确认终端是否支持所需业务。':/要带|需要什么|带什么/.test(raw)?'用自助终端请带校园卡，先核对材料类型、语言和份数。':'在校本科生可用教务自助终端办成绩单和在学证明。';
        return finish(lead+terminals+(/研究生|硕士|博士/.test(raw)?'':counter+fees),['二教哪里能开成绩单？','本科成绩单收费吗？','如何人工办理成绩单？']);
      }
    }
    if(priority.special==='cashTopup'||/现金充值|校园卡充值机|饭卡充值机/.test(raw)){
      const outlets=hits.filter(h=>h.id==='card-ry'||h.id==='card-28');
      if(priority.special!=='cashTopup'&&!outlets.length)outlets.push(...realPlaces.filter(h=>/^card-(?:ry|28)$/.test(h.id)));
      context.id=outlets[0]?.id||'';context.topic='card';
      for(const h of outlets)details(h.id);
      official('guide-21');steps('card');
      return finish(outlets.length?'校园卡现金充值机在'+outlets.map(h=>h.address).join('或')+'。接收 50、100 元纸币，设备公示时段为 05:30–24:00，进楼时间请另行确认。':'这栋楼暂未查到现金充值机。可先查看校园卡线上充值方式。',['校园卡怎么线上充值？','理科一号楼的现金充值机在哪？']);
    }
    if((priority.special==='pcRoom'||/公共上机|上机自习/.test(raw))&&byId.has('pc-room')){
      const pc=byId.get('pc-room');
      context.id=pc.id;context.topic='pc';context.floor=priority.level||'';context.spot=priority.spot||'';
      details(pc.id,pc.name,{floor:context.floor,spot:context.spot});official(pc.action||pc.source);
      if(priority.special==='pcRoom'&&!hits.length||!context.spot&&/\d{3,4}[a-z]?号?机房|机房\d{3,4}/.test(raw))
        return finish('没查到符合这个楼层或编号的机房。请核对机房号或完整门牌，例如 1 号机房的门牌是 1258S。',['机房有哪些？']);
      const floor=pc.floors.find(f=>f.level===context.floor);
      const row=floor?.items.find(i=>i.location===context.spot);
      const selected=priority.labNumbers?.length?priority.labNumbers:floor?.items.map(i=>i.location);
      const where=floor?'理科一号楼'+floor.name:'计算中心公共机房在'+pc.address;
      const detail=row?row.location+'，'+row.note+'。':(selected?selected.join('、')+'。':'')+'桌面设有笔记本电源插口。';
      const use=/上机|用电脑|没带电脑|借电脑|登录|软件|office|matlab|pycharm|vscode|visualstudio|windows11|怎么用/.test(raw)?pc.summary:'';
      const hours=/周末|假期|假日|寒假|暑假|值班/.test(raw)?pc.note:'先看排课，我查不到实时空位。';
      return finish(where+'，'+detail+use+sentence(pc.hours)+hours,['1 号机房在哪里？','机房周末开放吗？','机房怎么登录？']);
    }
    if((priority.ids?.includes('power-28')||/宿舍购电|购电窗口|宿舍电费|宿舍交电费|宿舍缴电费/.test(raw))&&byId.has('power-28')){
      const outlet=byId.get('power-28');context.id=outlet.id;context.topic='dormPower';details(outlet.id);official(outlet.action||outlet.source);
      const help=/困难|失败|问题|联系|电话|咨询|绑不了|不成功|没到账/.test(raw)?outlet.note:'';
      const price=/多少钱|几块|价格|单价|电价/.test(raw)?'我查不到当前电价，请以缴费页面显示为准。':'';
      return finish(price+outlet.summary+'窗口在 '+outlet.address+'，'+sentence(outlet.hours)+help,['宿舍购电咨询电话是多少？']);
    }
    if (plan.task==='repair') {
      steps('repair');official('campus-repair-guide');official('guide-27');
      return finish('先记下楼栋、楼层、最近的房号和设备编号，再通过校方报修入口描述故障与发生时间。提交后保留记录，便于查进度。');
    }
    if (plan.task==='cert'||/证明材料|证明打印|自助终端/.test(q)) {
      steps('cert');official('guide-23');official('guide-26');
      return finish('先确认要开的是成绩单还是在读证明，以及所需语言和份数。查看教务部办理要求，再按校方目录找自助终端，终端位置和可办业务请现场核实。');
    }
    if (mode==='card'||p?.id==='campus-card-center'||/校园卡|饭卡|丢卡|充值|补办/.test(query)) {
      const card=byId.get('campus-card-center');
      context.id=card.id;
      const lost=/丢|遗失|挂失|补办|补卡|不见/.test(query);
      const recharge=/充值|充钱|充饭卡/.test(query);
      const phone=card.timetable.rows.find(row=>row[0].includes('咨询'))?.[1];
      if (recharge) official('guide-21');
      else steps('card');
      details(card.id,'窗口位置');official('guide-22');official('guide-21');
      const start=lost?'丢卡先按校方说明挂失，再确认补办材料。':recharge?'充值可先看数字校园卡的线上办理说明。':'';
      return finish(start+'校园卡窗口在'+card.address+'，'+card.hours+'。出发前请先电话核实，'+phone+'。',['校园卡怎么充值？','校园卡补办去哪里？']);
    }

    // 打印取件、点位和费用分别回答，开放时间不等于设备在线。
    if (mode==='unknownFloor'||(mode==='unknownPrint'&&!submitWord.test(query)&&!feeWord.test(query))) {
      const print=printWord.test(query);
      if (print) {details('library-print');official('guide-04')}
      else official('guide-01');
      return finish(print?'站内没查到符合这组位置条件的打印设备。可先核对楼区和房号，或改查图书馆的文印点。':'馆内目录没有匹配的楼区或房号。请核对东、西区和楼层。',['图书馆四楼打印','图书馆二楼打印','信管打印']);
    }
    if (p?.subcategory==='print'||printWord.test(q)||/^(?:图书馆)?(?:怎么|如何|怎样)(?:提交文件|上传文件|传文件)/.test(q)) {
      context.topic='print';
      if (p?.subcategory==='print' && p.id!=='library-print') {
        direct();official(p.action || p.source);
        const note=p.verified==='pending' ? p.summary+'营业与服务情况请先核实。':sentence(p.hours);
        return finish(p.name+'在'+p.address+'。'+note,['图书馆四楼打印','图书馆怎么提交文件？']);
      }
      const lib=byId.get('library-print');
      context.id=lib.id;
      const floor=lib.floors.find(f=>f.level===plan.level);
      const zone=mode==='libraryArea'?(q.includes('东区')?'东区':'西区'):'';
      const follow=['图书馆二楼哪里打印？','怎么提交文件？','打印多少钱？'];
      if (floor?.level==='2F') follow[0]='图书馆四楼哪里打印？';
      const target=()=>details(lib.id,floor?'查看'+floor.name+'位置':'馆内文印点',{floor:plan.level,spot:plan.spot});
      if (feeWord.test(query)) {
        target(); official('guide-04');
        return finish('按图书馆的文印说明，'+lib.note+'实际费用以设备或系统显示为准。',follow.slice(0,2));
      }
      if (submitWord.test(query) && !/哪里|哪儿|在哪|位置/.test(query)) {
        official('guide-04');steps('print');target();
        const lead=floor&&/怎么打印|如何打印|怎样打印/.test(query)?'图书馆'+floor.name+'的设备在'+(plan.spot||floor.items.map(i=>i.location).join('、'))+'。':'';
        return finish(lead+'打开图书馆自助文印指南，按页面提示进入云打印并提交文件。核对纸张、色彩、单双面与份数，再到设备旁用校园卡取件，检查页码。',['打印多少钱？',follow[0]]);
      }
      if (floor || zone) {
        const items=(floor?[floor]:lib.floors).flatMap(f=>f.items).filter(i=>(!plan.spot||i.location===plan.spot)&&(!zone||i.location.includes(zone)));
        const locations=items.map(i=>i.location+'（'+i.note+'）');
        const times=lib.timetable.rows.filter(([place])=>items.some(i=>i.location===place||i.location.startsWith('东区')&&place.startsWith('东区'))).map(row=>row.join('，'));
        target();official('guide-04');
        let answer='图书馆'+(floor?floor.name:zone)+'的打印机在'+locations.join('、')+'。';
        if (/扫描|复印/.test(q)) answer+='请先核对这台设备是否支持所需功能。';
        if (timing || liveWord.test(query)) {
          if (times.length) answer+=times.join('，')+'。';
          answer+='设备能否使用请到现场确认。';
        }
        if (/黑白/.test(q)&&!locations.some(x=>x.includes('黑白'))) answer+='若要找黑白机，一层阳光大厅有 1 台。';
        evidence.push(...times);
        return finish(answer,follow);
      }
      target();
      const general=!/图书馆|馆内|总馆/.test(q);
      if (general) link('全部文印点','#places?category=service&subcategory=print');
      official('guide-04');steps('print');
      let answer=(/扫描|复印/.test(q)?'图书馆提供打印、复印和扫描。':'')+'图书馆一层'+lib.summary;
      if (general) answer+='也可以告诉我所在的楼或院系。';
      if (timing || liveWord.test(query)) answer+=sentence(lib.hours)+'设备状态请现场确认。';
      return finish(answer,['图书馆四楼哪里能打印？','信管打印机在哪？','怎么提交文件？']);
    }

    if (mode==='roomNumber') {
      const options=places.slice(0,3).map(x=>x.category==='teaching'?x.name+' '+plan.room:x.name);
      for(const item of places.slice(0,3)) {
        const f=item.floors?.find(x=>x.rooms?.some(r=>r.number===plan.room));
        details(item.id,item.name,f?{floor:f.level,room:plan.room}:{});
      }
      return finish('只凭房号还不能确定位置。你想查哪栋楼的 '+plan.room+' 室？',options);
    }
    if (mode==='classroom' || mode==='teachingLevel') {
      const floor=p.floors.find(x=>plan.room?x.rooms?.some(r=>r.number===plan.room):plan.level===x.level);
      context.floor=floor.level;
      direct();official('guide-24');steps('room');
      const needAvailability=/有课|上课|空闲|没人|能用|自习|空着|现在|占用|课表/.test(query);
      const power=/电源|插座|插电|充电/.test(query);
      const hint=needAvailability?'我看不到实时占用，请在教务查询里选好日期和节次。':power?'没有座位级插座位置。'+(p.power||''):'';
      return finish(p.name+floor.name+'，'+site.roomSummary(floor,plan.room)+'。'+hint,['怎么查空教室？',p.name+'有插座吗？']);
    }
    if(mode==='roomMismatch'&&p){
      const listed=p.floors.find(f=>f.rooms?.some(r=>r.number===plan.room));
      if(listed){
        context.floor=listed.level;direct();official('guide-24');
        return finish('楼层和房号不一致。教室目录显示'+p.name+' '+plan.room+' 教室在'+listed.name+'，请核对课表中的楼名和房号。');
      }
    }
    if (mode==='unlisted'||mode==='unlistedLevel'||mode==='roomMismatch') {
      if(p) details(p.id);
      official('guide-24');
      return finish('现有教室目录中没有对应房号或楼层，请核对课表中的教学楼和三位房号。',['理教308在哪？','怎么查空教室？']);
    }
    if (mode==='freeRoom'||/空教室|空闲教室|查教室|没课的教室|教室占用/.test(q)) {
      steps('room');official('guide-24');official('portal');
      if (places.length===1) direct(); else context.id='';
      return finish('登录校内门户，找“空闲教室”，选好日期、'+(places.length===1?p.name:'教学楼')+'和节次，确认整段时间都空闲。我查不到实时占用，临时调课请看门口通知。',['理教 308 能坐多少人？','哪里能安静自习？']);
    }
    if (mode==='powerUnknown') {
      if (p) direct();
      return finish('还没有核实这里的插座分布。告诉我其他楼名，或查图书馆研修专座。',['图书馆有插座吗？','理教有插座吗？']);
    }
    if (mode==='power'||p?.id==='library-desk') {
      if (p && places.length===1) {
        direct();
        if (p.id==='library-desk') {
          official(p.action);official('guide-02');
          if (/东区|东馆/.test(q)) return finish('图书馆东区的插座位置尚未核实。西区研修专座配有桌面电源，限符合条件的预约读者使用。',['图书馆研修专座怎么预约？']);
          return finish('图书馆'+p.address+'的研修专座配有桌面电源，面向硕博二年级及以上学生和教师，需预约。'+(/预约|选座/.test(query)?p.note:timing?p.hours+'。':''),['理教有插座吗？','怎么查空教室？']);
        }
        return finish(p.name+'，'+sentence(p.power||p.facilities?.socket),['怎么查空教室？','图书馆有插座吗？']);
      }
      context.id='';
      details('lijiao');details('pc-room');details('library-desk');official('guide-02');
      return finish('就近看一教、二教、三教和理教的教室、走廊，具体插座请现场查看。带笔记本可以去理科一号楼二、三层公共机房，桌面有电源，限学期内工作日 08:00–21:30 未排课时段。图书馆西区研修专座有桌面电源，限符合条件的预约读者使用。',['机房在哪儿？','图书馆研修专座怎么预约？','怎么查空教室？']);
    }
    if (discussion.test(query)||['library-seminar','erjiao-rooms','sijiao-rooms','place-old-geo'].includes(p?.id)) {
      const room=byId.get('library-seminar');
      if (['erjiao-rooms','sijiao-rooms','place-old-geo'].includes(p?.id)) {
        direct();official('guide-25');official('portal');
        return finish(p.name+'在'+p.address+'。'+p.summary+'第 3–15 教学周可在校内门户查可选时段。',['图书馆研讨室怎么预约？']);
      }
      context.id=room.id;
      details(room.id);official(room.action);official('guide-02');details('place-old-geo');
      const how=/约|人数|几人|几个人|白板|设备/.test(query);
      return finish('图书馆研讨室在'+room.address+'，'+room.hours+'。'+(how?room.note:'3 人可组队预约。也可看老地学楼的小教室，至少 3 人起约，可选时段以系统为准。'),['图书馆研讨室怎么预约？','老地学楼讨论空间在哪？']);
    }
    if (mode==='study'||(!p&&/自习|看书|安静学习|阅读|复习/.test(q))) {
      context.id='library';
      details('library-east');details('library-201');official('guide-01');steps('study');
      return finish('安静自习可去图书馆东区二、三层阅览厅，或西区二层 201 哲学阅览室。常规开放时间为每天 06:30–22:30，假期请查馆方通知。没有实时空座信息。',['图书馆有插座吗？','哪里能小组讨论？','怎么查空教室？']);
    }
    if (mode==='reading' && (p?.id==='library'||/有什么|都有|有哪些|有啥/.test(query)||/^图书馆[一二三四1-4](?:层|楼|f)$/.test(q))) {
      const library=byId.get('library');
      context.id=library.id;
      const f=library.floors.find(x=>x.level===plan.level);
      details(library.id,'查看楼层',{floor:plan.level,spot:plan.spot});official('guide-01');
      const list=f?.items.filter(item=>item.type!=='printer').map(i=>i.location+'（'+i.name+'）')||[];
      const hours=f?.level==='4F'?library.timetable.rows.find(([k])=>k.includes('409'))?.[1]:'';
      return finish('图书馆'+f?.name+'有'+list.join('、')+'。'+sentence(hours),['图书馆四楼哪里打印？','图书馆几点闭馆？']);
    }

    if ((/29楼/.test(q) && !/全家|便利店|超市|买|卖|联通|饮料|零食/.test(q))&&!exact) {
      context.id='familymart';
      details('familymart');details('print-29');details('unicom');
      return finish('29 楼地下一层的历史记录中有全家便利店和图文服务，北侧 B1 还列有联通营业厅。商户与营业情况待现场核实。',['29楼便利店在哪？','29楼打印','物美在哪？']);
    }
    if (p?.id==='familymart'||p?.id==='wumart') {
      const entries=/全家/.test(query)&&/物美/.test(query)?[byId.get('familymart'),byId.get('wumart')]:places.filter(x=>['wumart','familymart'].includes(x.id));
      const lines=entries.map(x=>{details(x.id);return x.name.split('（')[0]+'在 '+x.address});
      steps('buy');
      return finish(lines.join('，')+'。'+(entries.some(x=>x.id==='familymart')?'全家位置据 2024 年公告。':'')+'目前店名、入口和营业时间待现场核实。',['29楼还有什么？','哪里买文具？']);
    }
    if (mode==='late'||mode==='meal'||(!p&&/吃个饭|去哪吃|吃饭|点吃的|晚饭|宵夜|夜宵/.test(query))) {
      const late=mode==='late'||/宵夜|夜宵|晚饭|晚餐|夜里|晚上/.test(query);
      context.id='';context.topic='food';
      const names=late?['xuewu','jiayuan','songlin']:['songlin','nongyuan','jiayuan'];
      names.forEach(id=>details(id));official('guide-12');
      let line=late?'学五麻辣烫可延至 22:30，家园三、四层部分档口至 22:00，松林晚餐至 21:30。':'松林快餐 06:30–14:00、16:00–21:30 供餐。农园三层午餐至 14:00，晚餐至 21:00。';
      if (late&&/(?:22|晚上十)(?:[:点时]|过)/.test(query))
        line='学五的麻辣烫常规可延至 22:30。其他食堂登记的档口多数在 22:00 前收餐。';
      if (late&&/(?:23|晚上十一|半夜|凌晨|午夜)/.test(query))
        line='现有资料中没有确定的深夜供餐窗口，学五麻辣烫通常最晚可延至 22:30。';
      if (/早点|早上|早饭|早餐/.test(query)) line='早餐可选松林快餐（06:30 起）、家园一层（07:00–10:00）或农园二层（07:00–08:30）。';
      return finish(line+'以上为常规时段，当日调整请看餐饮中心通知。',['农园三楼几点关门？','家园有什么吃的？','佟园晚餐几点结束？']);
    }
    if (p?.category==='food') {
      const floor=p.floors?.find(f=>f.level===plan.level);
      const meal=site.mealHint?.(p,query);
      const mealTime=/早饭|早上|早餐|午饭|午餐|中午|晚餐|晚饭|夜宵|今晚/.test(query);
      const mealNote=p.timetable?.tip;
      let detail=meal||p.hours;
      if (floor) {
        const n=floor.name.charAt(0);
        const rows=(p.timetable?.rows||[]).filter(([area])=>area.includes(n));
        const item=floor.items.map(i=>i.name).join('、');
        detail=item+(rows.length?'，'+rows.map(row=>row.join(' ')).join('，'):'');
      }
      if (/见下方说明/.test(detail)) detail=detail.replace(/结束时间见下方说明/,mealNote||'请留意现场收餐安排');
      if (p.id==='nongyuan'&&/(?:午餐|午饭|中午)/.test(query)&&(!floor||floor.level==='1F')) detail+='。'+mealNote;
      direct();official('guide-12');official('dining-news','餐饮中心通知');
      let answer=p.name+(floor?floor.name:'');
      if (floor||timing||mealTime) answer+='，'+sentence(detail)+'当天供餐请以现场或校方通知为准。';
      else answer+='在'+p.address.replace(' · '+p.name,'')+'。'+p.summary;
      return finish(answer,[p.name+'晚餐到几点？','晚上哪里有夜宵？']);
    }
    if (p?.category==='sport'||/运动场地|游泳|健身|羽毛球|篮球|网球|足球|排球|乒乓球|跑步|打球|运动场馆|体育场地|约场|场地预约|场馆预约|体育馆|^运动$/.test(q)) {
      const type=query.match(/游泳|健身|羽毛球|篮球|网球|足球|排球|乒乓球|跑步/)?.[0];
      const options=realPlaces.filter(x=>x.category==='sport'&&type&&(x.features.includes(type)||x.tags.includes(type)));
      const item=p?.category==='sport'?p:options[0];
      const booking='进入体育场馆预约，选项目、场馆和日期后查看可约时段、费用及入场条件。';
      if (!item) {official('venue');steps('sport');link('运动场地','#places?category=sport');return finish(booking,['哪里打羽毛球？','游泳馆在哪？'])}
      context.id=item.id;context.topic='sport';
      details(item.id);official('venue');
      const extra=options.filter(x=>x!==item).slice(0,2);
      const more=type&&!exact&&extra.length?'也可查'+extra.map(x=>x.name).join('、')+'。':'';
      const phone=item.hotline?'咨询电话 '+item.hotline+'。':'';
      return finish(item.name+'在'+item.address.replace(' · '+item.name,'')+'。'+more+phone+booking,['哪里打羽毛球？','游泳馆在哪？']);
    }
    const guide=byGuideId.get(plan.guide);
    if (p) {
      direct();
      if (p.category==='teaching' && p.floors?.some(f=>f.rooms?.length)) official('guide-24');
      else if (p.action) official(p.action);
      else if (guide) official(guide);
      else official(p.source,'查看校方资料');
      if (p.id==='place-centennial-hall') steps('hall');
      if (p.id==='place-dorm-hall') steps('dorm');
      if (p.id==='library-counter') official('guide-03');
      const hints=p.category==='teaching'?['怎么查空教室？','理教 308 在哪？']:
        p.id==='library'||p.parentId==='library'?['图书馆四楼哪里打印？','图书馆研讨室怎么预约？']:[];
      const info=timing?sentence(p.hours):p.summary;
      if (p.id==='library'&&timing)
        return finish('图书馆'+sentence(p.hours)+'西区 409 报刊阅览室 08:00–22:00，17:00 后书库关闭。假期和临时调整请查馆方公告。',hints);
      const where=p.address.endsWith(' · '+p.name)?p.address.slice(0,-p.name.length-3):p.address;
      const lead=where.startsWith(p.name)?where:p.name+'在'+where;
      return finish(lead+'。'+info,hints);
    }

    const reference=guide||ranked(guides,q)[0];
    if (reference) {
      official(reference);
      return finish('请打开《'+reference.title+'》，'+reference.summary);
    }
    const task=taskMatch(q)[0];
    if (task) {
      steps(task.id);
      for (const [, , id] of task.steps) if(id) byId.has(id)?details(id):official(id);
      return finish(task.steps.map(([,s])=>s).join(''));
    }
    link('浏览全部地点','#places');link('官方指南','#guides');
    return finish('站内资料里没有查到可靠答案。可以补充楼名或院系，再告诉我想找的房间、设施或服务。',samples);
  }
  lookup.init = api => {site=api};
  window.campusLookup=lookup;
})();

