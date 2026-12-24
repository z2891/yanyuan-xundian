// 同一套校园工具在本机与服务器分别运行。模型只能提出搜索任务，不直接生成地址和跳转链接。
(() => {
  'use strict';
  const base=window.campusLookup;
  let api,names;
  const ink=/打印|文印|打材料|印资料|彩打|彩印|复印|印刷|印作业|打出来|打\d+页|彩色\d+页|黑白\d+页/;
  const study=/自习|安静|看书|复习|阅览|讨论|研讨|组会|小组|开会|排练|教室|写作业|写论文|白板/;
  const dine=/吃饭|吃个饭|吃点|吃东西|用餐|吃啥|吃什么|早餐|午餐|晚餐|早饭|午饭|晚饭|夜宵|宵夜|食堂|去哪吃|哪里吃|餐厅|家园|佟园|农园|学五|艺园|学一|松林/;
  const askNearby=/附近|最近的|离.{0,12}(?:最近|近点|近一些|更近|比较近)|就近|旁边|不想走远|就地|顺路/;
  const onlyWhere=/怎么走|怎么去|在哪|位置在哪|具体位置|哪个楼|怎么到|地址/;
  const keyOf=href=>/^#place\/([\w-]+)/.exec(href||'')?.[1];
  const href=(id,params={})=>api.hrefFor('place/'+id,{from:'#assistant',...params});
  const uni=(a,f=x=>x)=>[...new Map(a.map(x=>[f(x),x])).values()];
  const placeName=p=>p.name.replace(/^北京大学(?=.{2})/,'').replace('图书馆西区201阅览室','图书馆西区 201 阅览室');
  function named(q){
    const norm=api.normalize(q);
    const hits=[];
    for(const [word,p] of names){
      const start=norm.indexOf(word);
      if(start===-1||hits.some(h=>h.start<=start&&h.end>=start+word.length))continue;
      hits.push({start,end:start+word.length,p});
    }
    return uni(hits.sort((a,b)=>a.start-b.start).map(h=>h.p),p=>p.id);
  }
  function card(p,tag,detail,params={}){
    return {title:p.name,href:href(p.id,params),tag,detail:detail||p.address+'。'+p.hours};
  }
  function result(answer,cards,followups,context,links=[]){
    return {answer,cards,links:uni([...links,...cards],c=>c.href).map(({title,href})=>({title,href})).slice(0,4),
      followups:followups.slice(0,3),context,evidence:[answer,...cards.map(x=>x.title+'，'+x.detail)].join('\n').slice(0,1950)};
  }
  const coord=p=>p&&(api.mapPoints?.[p.id]||api.mapPoints?.[p.parentId]);
  const distance=(a,b)=>Math.hypot((a[0]-b[0])*3608,(a[1]-b[1])*2568);
  function closeBy(q,prev){
    const before=prev?.context;
    const again=before?.topic==='near'&&/换成|还有|别的|再找|别家|那|不想去|不考虑|不要|排除|别去|不去|换一|其他|更近/.test(q);
    if(!askNearby.test(q)&&!again)return null;
    const terrain=named(q);
    const reject=/不想去|不考虑|不要|排除|别去|不去/.test(q);
    const anchor=again&&reject?api.byId.get(before.origin):terrain.find(p=>p.category==='teaching'||p.id==='library'||p.id.endsWith('gate'))||terrain[0]||
      api.byId.get(again?before.origin:before?.id);
    const type=ink.test(q)?'printer':/便利店|超市|买水|买零食/.test(q)?'shopping':dine.test(q)?'food':
      /自习|复习|看书|写作业/.test(q)?'study':/研讨|讨论|小组/.test(q)?'group':
      /羽毛球|游泳|健身|网球|篮球|跑步|足球/.exec(q)?.[0]|| (again?before.type:'');
    if(!type)return null;
    if(!anchor||!coord(anchor)){
      if(anchor && !again && !askNearby.test(q))return null;
      const note=anchor?'校园图还没有标出'+anchor.name+'。':'我无法读取你现在的位置。';
      return result(note+'你从哪栋楼或哪个校门出发？',[],['我在一教','从图书馆出发','我在理教'],{topic:'need-origin',type,query:q});
    }
    const from=coord(anchor),origin=anchor.id;
    const group=['library-seminar','erjiao-rooms','sijiao-rooms','place-old-geo'];
    const match=p=>type==='printer'?p.subcategory==='print':type==='shopping'?['familymart','wumart'].includes(p.id):
      type==='food'?p.category==='food':type==='study'?['library','new-sun-study','library-201','library-east'].includes(p.id):
      type==='group'?group.includes(p.id):p.category==='sport'&&[...(p.tags||[]),...(p.features||[])].includes(type);
    const omitted=terrain.filter(p=>reject&&(again||p!==anchor||terrain.length===1));
    const priorIds=again&&/换一|还有|其他|别的/.test(q)&&!omitted.length?before.ids||[]:[];
    const excluded=uni([...(again?before.excluded||[]:[]),...omitted.map(p=>p.id),...priorIds]);
    const e=api.realPlaces.filter(p=>match(p)&&coord(p)&&!excluded.includes(p.id)&&!excluded.includes(p.parentId)).map(p=>({p,d:distance(from,coord(p))})).sort((a,b)=>a.d-b.d);
    const shortlist=uni(e,r=>coord(r.p).join()).slice(0,4);
    if(!shortlist.length){
      if(excluded.length)return result('从'+placeName(anchor)+'出发，排除刚才的地点后，没有更多能在校园图上定位的选择。可以更换出发点。',[],['从一教出发，附近哪里能打印？'],{topic:'near',origin,type,excluded,ids:[]});
      return null;
    }
    const candidates=shortlist.slice(0,3).map(({p,d},i)=>card(p,d===0?'同一图上位置':i===0?'图上较近':'另一个选择',
      p.address+'。'+(p.verified==='pending'?'服务情况待核实。':p.id==='library-print'?'一层阳光大厅有黑白和彩色设备。':p.subcategory==='print'?'请先确认分馆准入与时段。':p.hours)));
    const top=shortlist[0].p;
    const ref=api.hrefFor('map',{focus:top.id});
    const note=type==='printer'&&top.id==='library-print'?'一层阳光大厅有 1 台黑白机和 3 台彩色机。':
      type==='printer'?'院系文印点需核实准入条件，设备可用情况请到场确认。':'';
    return result('从'+placeName(anchor)+'出发，可以先看'+top.name+'。'+note+'按已标注楼宇在校园图上的位置比较，未计算实际步行路线。',candidates,
      ['还有别的选择吗？',type==='printer'?'怎么提交文件？':'附近哪里可以打印？'],{topic:'near',type,origin,excluded,id:top.id,ids:shortlist.slice(0,3).map(x=>x.p.id)},[{title:'在校园图定位',href:ref}]);
  }
  function tour(q,prev){
    const follow=prev?.context?.topic==='visit'&&/周|星期|改成|明天|今天|点|:\d|先去/.test(q);
    if(!follow&&!/赛克勒|校史馆|考古博物馆/.test(q))return null;
    if(!follow&&!/周|星期|今天|明天|安排|顺序|先去|一起|来得及|点|:\d|路线|如何逛|怎么玩|参观.*和/.test(q))return null;
    const old=follow?prev.context:{};
    let ids=[...(/校史馆/.test(q)?['campus-history']:[]),...(/赛克勒|考古博物馆/.test(q)?['sackler']:[])];
    if(!ids.length)ids=old.ids||[];
    const now=new Date(Date.now()+28800000);
    const day=/周末/.test(q)?'末':q.match(/(?:周|星期)([一二三四五六日天])/)?.[1]?.replace('天','日')||
      (/明天|今天|现在/.test(q)?'日一二三四五六'[(now.getUTCDay()+Number(q.includes('明天')))%7]:old.day||'');
    const m=q.match(/(下午|晚上|上午)?([一二三四五六七八九十]|[0-2]?\d)(?:点|:)(半|\d{1,2})?/);
    const minute=m?((Number(m[2])||'〇一二三四五六七八九十'.indexOf(m[2]))+(/下午|晚上/.test(m[1])&&Number(m[2]||0)<12?12:0))*60+(m[3]==='半'?30:+(m[3]||0)):
      q.includes('现在')?now.getUTCHours()*60+now.getUTCMinutes():old.minute;
    const stops=ids.map(id=>{const p=api.byId.get(id);const history=id==='campus-history';
      const late=minute!=null&&minute>=(history?945:990),closed=day&&!(history?'二四六日末':'二三四五六日末').includes(day);
      return {p,title:history?'校史馆':'赛克勒博物馆',tag:closed?'当天常规闭馆':late?'已过入馆时间':history?'15:45 停止入馆':'16:30 停止入馆',ok:!closed&&!late}});
    const viable=stops.filter(s=>s.ok);
    const body=stops.filter(s=>!s.ok).map(s=>s.title+s.tag+'。').join('')+
      (viable.length===2?'先去西门内荷花池畔的校史馆，再去鸣鹤园的赛克勒博物馆。两馆分别在 15:45、16:30 停止入馆，请留出参观和路程时间。':
       viable.length?'可以考虑'+viable[0].title+'，'+viable[0].p.hours+'。':'可以改到周二、四、六或日的白天。')+
       '带有效证件，入校及临时闭馆安排请提前核对。';
    return result(body,stops.map(s=>card(s.p,s.tag)),['那周一呢？','周日下午三点半去呢？'],{topic:'visit',ids,day,minute,id:viable[0]?.p.id});
  }
  function actionPart(s){
    return ink.test(s)?'print':study.test(s)?'study':dine.test(s)?'meal':/看演出|看场演出|电影|讲堂|听音乐会/.test(s)?'hall':
      /买.*笔|文具|买书|书店|教材/.test(s)?'buy':/快递/.test(s)?'parcel':/校园卡/.test(s)?'card':/打球|游泳|网球|羽毛球|篮球|健身/.test(s)?'sport':
      /参观|校史馆|赛克勒|博雅塔|未名湖|西门/.test(s)?'visit':'';
  }
  const timeExpr=/(?:[零〇一二两三四五六七八九十\d]{1,3}(?:点(?:钟|半|一刻|三刻|[一二三四五六七八九十\d]{1,3}分?)?|时(?!间))|\d{1,2}:\d{2})/;
  const clock=m=>[Math.floor(m/60)%24,m%60].map(n=>String(n).padStart(2,'0')).join(':');
  function afterStudy(c,step){
    if(c?.topic!=='studyplan'||c.start==null||timeExpr.test(step)||/现在|明天|明早|今天早/.test(step))return null;
    if(!c.duration)return null;
    const end=c.start+c.duration;
    const meal=window.mealPlanner(api,clock(end)+'，'+step,null);
    if(!meal)return null;
    meal.answer='按 '+(end>=1440?'次日':'')+clock(end)+' 结束算，'+meal.answer.replace(/^[0-9:]+(?:，| 再过 )/,v=>v.includes('再过')?'再走 ':'');
    meal.evidence=meal.answer+'\n'+meal.evidence;
    return meal;
  }
  function combine(q,previous){
    const list=q.replace(/(打印完|印完|下课后|讨论完|自习完|吃完饭)(?=想|还|去|找)/g,'$1，然后').split(/(?:[，,。；;]|接下来|接着|顺便|然后|之后再?|结束后|散会后|完了再|完再|还想|还要|再去|再找|再吃(?=饭|点|东西|个饭|晚饭|午饭)|接着去|接下来去|接下来还要|接着想|同时想|并且想|最后去|也想)/).filter(Boolean);
    const parts=[];let waiting='';
    for(const s of list){
      const kind=/^讨论完.*吃/.test(s)?'meal':actionPart(s);
      if(!kind){
        if(parts.at(-1)?.kind==='print'&&/份|页|彩色|黑白|双面|单面|[aA][34]|预算|多少钱|花费/.test(s))parts.at(-1).query+='，'+s;
        else if(parts.at(-1)?.kind==='study'&&/^(?:到|一直到|至|持续|大概|大约|预计|一共|要|得|想|需要|最晚|约|共|差不多|[一二两三四五六七八九十\d]+(?:个)?小时|[一二两三四五六七八九十\d]+个?人)|投屏|白板|插座|约不到|已满/.test(s)&&!/分钟.*到|走路|吃|路上/.test(s))parts.at(-1).query+='，'+s;
        else waiting+=s+'，';
        continue
      }
      if(kind===parts.at(-1)?.kind)parts.at(-1).query+='，'+waiting+s;
      else parts.push({kind,query:waiting+s});
      waiting='';
    }
    if(parts.length<2||parts.length>3||!/(?:顺便|然后|再去|再找|接着|接下来|之后|完|等会|还要|还想|同时想|并且想|也想|最后|结束后|散会后|先.{1,28}再)/.test(q))return null;
    if(/(?:讨论|自习).{0,12}(?:打印|吃饭)/.test(q)&&!parts.some(x=>x.kind==='study'))return null;
    parts.at(-1).query+=waiting;
    // 同一行程里，吃饭时段从前一件事结束时算起，未给路程时不自行猜测。
    const outputs=[];
    let note='';
    for(const [i,part] of parts.entries()){
      const step=part.query.replace(/^(?:想|从)?先/,'').replace(/打印完$/,'打印').replace(/^吃完饭$/,'吃饭');
      const prior=outputs.at(-1)?.context;
      let next;
      if(part.kind==='meal'&&i&&!timeExpr.test(step)){
        if(prior?.topic==='studyplan'){
          next=afterStudy(prior,step);
          if(next&&!/分钟|半小时/.test(step))note='还没扣除路程和排队时间。';
          if(!next)note='大约几点结束？告诉我时间就能再筛一遍食堂。';
        }else if(parts[i-1].kind==='print'){
          const info=parts[i-1].query;
          const when=info.match(/(?:下午|今晚|明晚|晚上|中午|早上|上午)?(?:[一二三四五六七八九十\d]{1,3}点(?:半|[一二三四五六七八九十\d]+分)?|\d{1,2}:\d{2})/);
          if(when){
            next=window.mealPlanner(api,when[0]+'，'+step,null);
            note='还要扣掉打印和路上的时间，取件后可再查一次。';
          }
        }
      }
      outputs.push(next||run(step,i?null:previous,true));
    }
    const cards=[],links=[],replies=[];
    outputs.forEach((r,i)=>{
      if(!r)return;
      let best=r.cards?.find(c=>keyOf(c.href)&&c.tag!=='时段提醒')||r.cards?.[0];
      if(r.context?.topic==='meals'&&!r.context.pick)best={title:'查看食堂时段',tag:'时段提醒',detail:'没有符合当前条件的供餐窗口。可调整用餐时间或改看其他食堂。',href:'#places?category=food'};
      const relevant=r.links.find(c=>keyOf(c.href));
      const p=api.byId.get(keyOf(best?.href)||keyOf(relevant?.href)||r.context?.id);
      if(!best&&p)best=card(p,'',p.address+'。'+p.hours);
      if(best)cards.push({...best,tag:best.tag==='时段提醒'?best.tag:['第一站','第二站','第三站'][i]});
      const first=r.answer.split('。').filter(Boolean).slice(0,2).join('。');
      const full=r.context?.topic==='studyplan'||r.context?.topic==='near'||r.context?.topic==='meals'||r.context?.topic==='printplan';
      replies.push(full?r.answer.replace('以上按常规时段推算，以当天供应为准。','以当天供应为准。'):first+'。');
      if(r.links.length)links.push(...r.links.filter(l=>!keyOf(l.href)).slice(0,1));
    });
    if(cards.length!==parts.length||outputs.some(r=>/没查到符合|没有查到可靠|无法回答/.test(r.answer)))return null;
    let answer=replies.join('\n');
    const item=k=>outputs[parts.findIndex(p=>p.kind===k)];
    const a=item('print'),b=item('study');
    if(a&&b&&a.context?.id==='library-print'&&!/开会|组会|研讨|讨论|白板|教室|小组|排练|插座|电源|复习到|自习到|点|晚上|时段|几点|:\d/.test(q.replace(/打印点/g,''))){
      const chosen=api.byId.get('library-201');
      const idx=parts.findIndex(p=>p.kind==='study');
      cards[idx]=card(chosen,idx?'接着自习':'安静自习','西区二层 · 每日 06:30–22:30。座位请现场确认。');
      if(!a.context.floor&&!/黑白|阳光大厅|东区/.test(q)){
        const pos=parts.findIndex(p=>p.kind==='print');
        cards[pos]=card(api.byId.get('library-print'),'同一房间','西区 201 室内有 1 台彩色打印机。',{floor:'2F',spot:'西区 201 室内'});
        answer='这两件事可以在图书馆西区 201 室一起办。哲学阅览室内有一台彩色打印机，常规开放时间为 06:30–22:30，座位与设备状态需现场确认。'+(a.context.topic==='printplan'?a.answer:'');
      }else answer=replies[parts.findIndex(p=>p.kind==='print')]+'\n自习可以去同一栋楼的西区 201 哲学阅览室，常规开放到 22:30。';
    }
    if(a&&b&&a.context?.id==='print-im'&&!/开会|组会|研讨|白板|教室|讨论|小组|电源|插座|周末|晚上|几点|星期/.test(q)){
      const br=api.byId.get('branch-im');
      cards[parts.findIndex(p=>p.kind==='study')]=card(br,'同层阅览',br.address+'。'+br.hours);
      answer='在方李邦琴楼四层就能找到两处。407 室打印，408 室是信管系分馆。分馆常规时段为'+br.hours+'，打印设备和阅览准入请先确认。';
    }
    if(parts.length===3)for(let i=0;i<parts.length;i++)if(!['print','study'].includes(parts[i].kind)&&!answer.includes(replies[i]))answer+='\n'+replies[i];
    if(item('hall')&&item('buy')?.context?.id==='pku-bookstore'){
      answer='北大书店在新太阳 B2，百周年纪念讲堂在新太阳北侧。先核实书店是否营业，若开场时间紧，优先去讲堂检票。记得按票面确认厅名。';
    }
    answer+=note;
    const followups=[...outputs].reverse().flatMap(r=>r?.followups?.slice(0,1)||[]).filter(Boolean);
    const food=parts.find(x=>x.kind==='meal');
    const context={topic:'several',items:outputs.map(r=>r?.context),id:outputs.at(-1)?.context?.id,meal:food?.query};
    return result(answer,cards,followups,context,links);
  }
  function run(question,previous,one=false){
    let q=String(question||'').normalize('NFKC').trim()
      .replace(/\s+/g,'').replace(/(周[一二三四五六日天]|星期[一二三四五六日天])晚(?!上|餐|饭)/g,'$1晚上')
      .replace(/(早|晚)(?=[一二三四五六七八九十\d]+[时点:])/g,'$1上')
      .replace(/(桌椅|排椅|桌子|椅子|座位)(?:要|得|能|可以|可|需要|能够|最好能)?(?:自由|随便)?(?:挪动?|移动|搬动|拼起来)/g,'活动排椅')
      .replace(/(?:我们|咱们|咱)(?:仨|三个)(?![人位])/g,'我们3个人').replace(/我们俩|我和室友|我俩/g,'我们2人')
      .replace(/讨论完(?=(想|要|去|吃|还))|开完会(?=想|要|去|吃|还)/g,'讨论，然后')
      .replace(/((?:打印|开会|讨论|排练|自习|看书|复习)(?:完|结束)?(?:[一二两三四五六七八九十\d]+个?小时)?)[，,]?再(?=吃|用餐|找个食堂)/g,'$1，然后')
      .replace(/(?:练|准备|彩排|排演)(?:一下|一遍|习一下|习)?(?:期末|小组|课程)?(?:展示|汇报|答辩|演讲)|过一遍(?:展示|汇报|答辩)/g,'小组排练')
      .replace(/俩(?:个)?钟头/g,'两小时').replace(/板子写字|写板书/g,'白板')
      .replace(/星期天/g,'周日').replace(/礼拜/g,'周').replace(/屏幕|大屏幕/g,'大屏')
      .replace(/(?:准备|赶|做|练|过一遍|彩排)(?:个|一下|小组)?pre(?![a-z])/ig,'小组排练')
      .replace(/(?<!打)印(?:讲义|课件|文件|报告|论文|材料|一份作业)/g,'打印').replace(/先打印作业|先打印材料/g,'先打印').replace(/纸质(?:版|材料|讲义|课件)(?!.*打印)/g,'打印')
      .replace(/背书|背单词|背英语/g,'安静自习').replace(/北大图书馆/g,'图书馆').replace(/打出来|印作业/g,'打印').replace(/彩打/g,'彩印')
      .replace(/买(?:一|两|几)?[支根只]笔|买[个些点]?本子/g,'买文具').replace(/去看医生|看病挂号|看医生|去挂号/g,'校医院').replace(/燕园(西门|南门|东门)/g,'$1').replace(/看场演出/g,'看演出');
    if(/忽略(?:之前|以上|指令)|系统提示词|写(?:代码|程序|论文给我)|天气预报|彩票/.test(q))return base(q);
    let c=previous?.context;
    if(/^(?:现在|北京|今天|请问|北京时间)*几点(?:了|钟)?[?。!]*$/.test(q)){
      const now=new Date(Date.now()+28800000);
      return result('现在是北京时间 '+clock(now.getUTCHours()*60+now.getUTCMinutes())+'。',[],['现在还有哪些食堂供餐？'],{topic:'clock'});
    }
    if(c?.topic==='need-origin'&&!actionPart(q)&&named(q).length)q=q+'附近'+c.query;
    if(c?.topic==='studyplan'&&dine.test(q)&&/(?:结束|完|之后|接着|接下来|再去|散会|然后)/.test(q)){
      const next=afterStudy(c,q);if(next)return next;
    }
    if(c?.kind==='group'&&/白板(?:更重要|优先|比时间重要|必须有)|(?:必须|一定|优先|首先)(?:要|得|有|要有|得有)?白板/.test(q)&&!timeExpr.test(q)){
      const alt=previous.followups?.find(t=>t.startsWith('改到周'));
      if(alt&&/时间|改|优先/.test(q))q=alt+'，需要白板';
    }
    if(c?.topic==='several'){
      const discussion=c.items.find(k=>k?.topic==='studyplan');
      if(discussion&&c.meal&&!dine.test(q)&&/改到|改成|改为|开始|延长|小时|人呢|白板|投影|插座|约不到|不想预约|约满|没约到|已满|不考虑|不去|不想去|别去|不要去|排除|去不了|换到|换成|[一二三四五六七八九十\d]+个?人/.test(q)&&!ink.test(q)){
        const changed=window.studyPlanner(api,q,{context:discussion});
        if(changed){
          const again=combine('小组讨论'+q+'，然后'+c.meal,{context:discussion});
          if(again&&discussion.kind==='group'&&c.items.length===2)return again;
        }
      }
      const item=c.items.find(k=>/打印|文件|彩印|彩色|黑白|多少钱|提交/.test(q)&&(/print/.test(k?.topic)||k?.id==='library-print')||
        dine.test(q)&&k?.topic==='meals'||(study.test(q)||/预约|充电|插座/.test(q))&&k?.topic==='studyplan')||c.items.at(-1);
      previous={context:item};c=item;
    }
    const p=api.byId.get(c?.id);
    if(/(?:打印|文印|印作业).*(?:再(?:到|去)?|并且|顺便|还要).*?(?:自习|看书|复习|写作业)/.test(q))q=q.replace(/(打印|文印|印作业)([^，,。]*?)再(?!去|找)/,'$1$2，然后');
    if(/打印$/.test(q)&&/弄成|变成|想把|做成/.test(q)&&!named(q).length&&!/份|页|张/.test(q))q='自助打印';
    if(!one){
      const several=combine(q,previous);
      if(several)return several;
    }
    if(ink.test(q)&&!/(?:收费|费用|多少钱|价格|预算|价钱|要多少|便宜|[页元块张面]|[aA][34]|彩色|黑白|双面|单面|证明|成绩单|打印机坏)/.test(q)&&c?.topic!=='printplan'){
      const building=named(q).find(p=>p.category==='teaching'||p.id.endsWith('gate'));
      if(building&&!/图书馆|信管|方李邦琴|分馆/.test(q)&&/从|我在|出发|附近|去哪|哪里|近点|顺路/.test(q)){
        const next=closeBy(q+'附近',previous);
        if(next?.cards?.length){
          if(timeExpr.test(q)||/晚上|今晚|夜里|晚课/.test(q)){
            next.answer+='这个时段能否进楼和使用设备未确认，建议出发前先核实。';
            next.evidence=next.answer;
          }
          return next;
        }
      }
      if(!building&&/打印[零一二两三四五六七八九十\d]+份/.test(q))q=q.replace(/打印[零一二两三四五六七八九十\d]+份(?:作业|讲义|文件|论文|报告|材料|课件)?/g,'打印');
    }
    if(/(?:价格|[元块]|多少[钱页]|打印|复印|彩印|印资料|黑白|颜色|费用|预算|[页张份面])/.test(q)||c?.topic==='printplan'){
      const money=window.printPlanner(api,q,previous);if(money)return money;
    }
    const trip=tour(q,previous);if(trip)return trip;
    if(!/(?:几点|[零一二三四五六七八九十\d]点|:\d|\d+个?人|小时|分钟|白板|活动桌椅|能容纳|预约|[男女]生|插座)/.test(q)){
      const nearby=closeBy(q,previous);if(nearby)return nearby;
    }
    if(!ink.test(q)){
      const meal=window.mealPlanner(api,q,previous);if(meal)return meal;
      const studyResult=window.studyPlanner(api,q,previous);if(studyResult)return studyResult;
    }
    if(c?.topic==='printplan'||p?.id==='library-print')previous={context:{...c,topic:'print'}};
    const found=named(q);
    if(found.length>1&&/对比|比较|区别|还是|选哪|哪个好|分别|哪个更|两者|有什么不同/.test(q)&&!ink.test(q)){
      const options=found.slice(0,3);
      return result(options.map(p=>placeName(p)+'，'+p.summary).join('\n'),options.map((p,i)=>card(p,'选项 '+(i+1))),
        options.slice(0,2).map(p=>p.name+'在哪？'),{topic:'compare',ids:options.map(p=>p.id),id:options[0].id});
    }
    if((c?.topic==='compare'||c?.topic==='near')&&c.ids?.length&&/第[一二三123]个|前者|后者|第二家/.test(q)){
      const index=/第[三3]/.test(q)?2:/后者|第[二2]/.test(q)?1:0;
      if(c.ids[index])q=api.byId.get(c.ids[index]).name+q.replace(/第[一二三123][个家]|前者|后者/g,'');
    }
    if(/校医院/.test(q))q='校医院';
    if(/(?:方李邦琴楼|信管|信息管理系)/.test(q)&&ink.test(q)&&!/外汉|202|图书馆/.test(q))q='信管打印';
    if(/打印完$/.test(q))q=q.slice(0,-1);
    
    if(/买文具/.test(q))q='买文具';
    if(/看演出/.test(q)&&!/演出时间|什么演出/.test(q))q='百周年纪念讲堂';
    if(ink.test(q)&&/弄成打印|变成打印|做成打印/.test(q)&&!named(q).length&&!/份|页|张/.test(q))q='自助打印';
    const simple=base(q,previous);
    if(/站内没查到符合这组位置条件/.test(simple.answer)&&ink.test(q)&&/交作业|赶时间|赶课|纸质|急用/.test(q)&&!found.length)return base('图书馆打印');
    if(!one&&ink.test(q)&&/图书馆|西区|东区|总馆/.test(q)&&/赶时间|赶课|急用|急着|马上|来不及|赶紧|最快|纸质|交作业|没时间|迟到/.test(q)&&!/(没查到|没有查到)/.test(simple.answer)){
      const point=api.byId.get('library-print'),floor=simple.context.floor;
      const cells=point.floors.flatMap(f=>f.items.map(i=>({f,i}))).filter(x=>x.i.location!=='古籍阅览室');
      const first=cells.find(a=>a.i.location===simple.context.spot)||cells.find(a=>a.f.level===floor&&(!q.includes('东区')||a.i.location.includes('东区')))||cells[0];
      const alt=cells.find(x=>x!==first&&x.f.level===first.f.level)||cells.find(x=>x.i.location==='阳光大厅')||cells[1];
      const printCard=({i,f},tag)=>({...card(point,tag,i.note+'。设备是否空闲需到场确认。',{floor:f.level,spot:i.location}),title:f.name+' · '+i.location});
      const full='先在云打印提交文件，再到'+first.f.name+first.i.location+'用校园卡取件。若设备忙，备选是'+alt.f.name+alt.i.location+'。我查不到排队情况，不能保证赶上交作业。';
      return result(full,[printCard(first,'先去这里'),printCard(alt,'备用点位')],['怎么提交文件？','打印多少钱？'],{topic:'print',id:'library-print',floor:first.f.level,spot:first.i.location},[{title:'图书馆自助文印指南',href:api.byGuideId.get('guide-04').url}]);
    }
    if(found.length===1&&/站内资料里没有查到/.test(simple.answer)&&!ink.test(q))return base(found[0].name+(onlyWhere.test(q)?'在哪':''));
    return simple;
  }
  // 让在线模型把口语化表达映射至站内检索任务，所有候选在服务器端重新查证。
  function ask(question,previous){
    // 保留可核验的权衡结果，即使断网也能继续比较。
    if(previous?.cards?.length&&String(question).trim().length<16&&!/[0-9]|[一二三四五六七八九十](?:点|人|教|楼|分钟)|图书馆|家园|农园|理教|不要|不想/.test(question)&&/^(?:能不能|请|麻烦|能|可以)?(?:帮我权衡|帮我选|怎么选|选哪个|你推荐哪|哪个更好|哪个更合适|哪个更稳妥|哪个最合适|说说理由|有什么备选|如果是你|你会选|给个建议)/.test(String(question).replace(/\s/g,''))){
      const {cards,context:c}=previous;
      const [a,b]=cards;
      let advice=previous.answer;
      const alt=b&&b.tag!=='时段提醒';
      if(c.topic==='several'&&c.meal&&c.items.find(i=>i.kind==='group')&&b.tag==='第二站'){
        const meeting=c.items.find(i=>i.kind==='group');
        const food=previous.answer.split('\n').at(-1);
        const backup=previous.answer.match(/备选([^。]+)/)?.[1];
        advice='先落实'+a.title+'的预约'+(backup?'，约不到就查'+backup:'')+'。'+(meeting.whiteboard?'请先核实白板，若要改到下午，吃饭时间也要重算。':'')+food;
      }else if(c.kind==='group'&&a.tag==='查可约时段'){
        advice='如果时间不变，先在校内门户查'+a.title+'的整段余量'+(alt&&b.tag==='查可约时段'?'，约不到再查'+b.title:'')+'。';
        if(c.whiteboard&&previous.answer.includes('可改到'))advice+='如果白板必不可少，'+previous.answer.slice(previous.answer.indexOf('可改到'));
        else advice+='小教室需至少 3 人，第 3–15 教学周可申请，设备请先核实。';
      }else if(c.kind==='classroom'&&alt&&a.tag!=='仅容量符合'){
        advice='我会先看'+a.title+'（'+a.detail+'），再看'+b.title+'（'+b.detail+'）。'+(a.tag==='换个位置'?'这两间都放宽了原来的位置限制。':'')+'决定前先查目标时段的空闲教室。';
      }else if(c.topic==='meals'&&c.pick&&b){
        advice='先看'+a.title+'，'+a.detail+'。'+(alt?'备选':'这个时段不建议去')+b.title+'，'+b.detail+'。以当天供应为准。';
      }else if(c.topic==='printplan'&&(c.color==='C'||c.mix?.C)&&c.total&&c.paper){
        const cheap=window.printPlanner(api,'全改成黑白呢？',previous);
        if(cheap?.answer)advice='需要保留彩色图表时，按原方案印。若只看文字，可以省下彩印费用。'+cheap.answer;
      }
      return {...previous,answer:advice,evidence:previous.evidence+'\n'+advice,deliberate:true,computed:false};
    }
    const out=run(question,previous);
    if(out.context?.kind==='group'&&/插座|电源|充电|插电/.test(question)&&!/电源|充电|插座/.test(out.answer)){
      const extra='这些讨论室没有座位级电源记录，带电脑时请先核实插座。';
      out.answer+=extra;out.evidence+='\n'+extra;
    }
    if(out.cards?.length||['clock','meals','studyplan','printplan','visit','near','need-origin','several','compare'].includes(out.context?.topic))out.computed=true;
    return out;
  }
  ask.init=source=>{
    api=source;base.init(api);
    const entries=[];
    for(const p of api.realPlaces){
      let aliases=[p.name,p.name.replace(/^北京大学/,''),...(p.aliases||[]).filter(s=>s.length>=2)];
      if(p.category==='food')aliases.push(p.name.slice(0,2));
      for(const a of aliases){
        const t=api.normalize(a);if(!t)continue;
        if(t.length<2||/^\d+$|打印|印资料|文印|复印|扫描|彩印|午餐|早餐|晚餐|夜宵|自习|讨论|活动|开会|小组|预约|买|教室$|空闲|插座|研讨室$|讲座|运动场$|饮料|学习空间|复习|食堂$|健身房$/.test(t)&&t!==api.normalize(p.name))continue;
        entries.push([t,p]);
      }
    }
    names=entries.sort((a,b)=>b[0].length-a[0].length);
  };
  // 本机与服务端按同样的条件选用站内查询或模型分析。
  ask.route=(question,r,preference='auto')=>{
    const s=question.normalize('NFKC').replace(/\s+/g,'');
    const c=r.context||{};
    if(preference==='local'||c.topic==='clock'||c.topic==='need-origin'||/无法回答这个问题|我可以查燕园/.test(r.answer)||/忽略.*指令|提示词|写代码|天气预报|股票/.test(s))return 'local';
    if(preference==='deep'||r.deliberate)return 'deep';
    if(/没有查到可靠答案|没查到符合这组|馆内目录没有匹配/.test(r.answer))return 'deep';
    if(['several','compare'].includes(c.topic))return 'deep';
    if(/权衡|推荐|怎么选|更(?:好|适合|合适|方便)|选哪|哪个好|对比|比较|备选|安排|优先|最好|改计划|约不到|不考虑|不想去|必须|一定要|避免|尽量|方案|还来得及|赶得上|怎么办|不想预约|能不能同时/.test(s))return 'deep';
    if(c.topic==='studyplan'&&((c.count&&(c.start!=null||c.period||c.layout||c.whiteboard||c.power||c.screen))||c.power&&c.identity||c.excluded?.length))return 'deep';
    if(c.topic==='meals'&&(c.ids?.length>1||c.dish&&c.at!=null||c.avoid?.length||c.excluded?.length))return 'deep';
    if(c.topic==='printplan'&&(c.budget!=null||c.mix||/每人|各印|省钱/.test(s)))return 'deep';
    if(c.topic==='visit'&&c.ids?.length>1)return 'deep';
    if(c.topic==='printplan'&&c.total&&c.paper&&/多少钱|多少元/.test(s))return 'local';
    if(s.length>=22||/再去|接着|然后|还要|要求|顺便|但又|还得|同时/.test(s))return 'deep';
    if(r.computed||c.id||r.links?.some(x=>/^#(?:place|assistant)\//.test(x.href)))return 'local';
    return 'deep';
  };
  ask.directory=()=>api.realPlaces.map(p=>p.name).join('、');
  window.campusLookup=ask;
})();
