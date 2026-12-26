// 本机与服务器共用同一套校园工具，跳转链接从站内目录中生成。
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
  // 有路网时按楼外步行里程比较。用户自报的路上时间优先，进楼、排队和办事另算。
  const tripNumber=s=>{
    if(!s)return 0;
    if(/^\d+$/.test(s))return Number(s);
    const digits='零一二三四五六七八九',t=s.replace(/两/g,'二').replace(/〇/g,'零');
    const [tens,units]=t.split('十');
    return units==null?Number([...t].map(x=>digits.indexOf(x)).join('')):(tens?digits.indexOf(tens):1)*10+(units?digits.indexOf(units):0);
  };
  function tripTime(q,old){
    const now=(Math.floor(Date.now()/60000)+480)%1440;
    const times=[];
    const timed=q.replace(/学[一五](?=[0-9一二两三四五六七八九十零〇])/g,'食堂').replace(/一个半小时/g,'90分钟').replace(/半个?小时/g,'30分钟').replace(/一刻钟/g,'15分钟');
    for(const m of timed.matchAll(/(凌晨|早上|上午|中午|下午|今晚|晚上|晚间)?([0-9零〇一二两三四五六七八九十]{1,3})(?:[:：](\d{2})|[点时](?!间)(半|一刻|三刻|[0-9零〇一二三四五六七八九十]{1,3}分?)?)/g)){
      let h=tripNumber(m[2]);
      const min=m[3]?+m[3]:({半:30,一刻:15,三刻:45}[m[4]]??tripNumber(m[4]?.replace('分','')));
      if(!Number.isFinite(h+min)||h<0||min<0||h>23||min>59)return {invalid:true};
      if(h===12&&/凌晨|晚上/.test(m[1]))h=0;
      else if(h>0&&h<12&&(/下午|晚上|今晚|晚间/.test(m[1])||m[1]==='中午'&&h<=5||!m[1]&&h<=6&&(/午餐|午饭|下午|晚饭|晚餐/.test(q)||old?.end>=720||times[0]?.value>=660)))h+=12;
      const left=timed.slice(0,m.index),right=timed.slice(m.index+m[0].length);
      times.push({value:h*60+min,depart:/^(?:左右)?(?:出发|走|离开|下课|开始|从)/.test(right)||/(?:现在|出发时间|出发改到|出发改成)(?:是|为)?$/.test(left)});
    }
    let start=old?.start??null,end=old?.end??null,left,offset,walk=old?.walk,printing=old?.printing,eating=old?.eating,queue=old?.queue;
    for(const m of timed.matchAll(/([0-9零一二两三四五六七八九十]{1,4})(?:个)?(分钟|小时)/g)){
      const n=tripNumber(m[1])*(m[2]==='小时'?60:1);
      const prefix=timed.slice(0,m.index),suffix=timed.slice(m.index+m[0].length);
      if(/(?:还剩|只剩|就剩|还有|只有|剩下|一共|总共|只剩下|给我|剩余|缩短到)(?:大概|大约|约)?$/.test(prefix)||/^(?:以?后)(?:得|要|必须|去|到|[0-9])/.test(suffix))left=n;
      else if(/(?:路上|步行|走路|走|骑车|路程|交通|通勤)(?:共|一共|要|还要|预留|需要|合计|算|大约|按|约|花|留|耗时|得|再|用)*$/.test(prefix))walk=n;
      else if(/(?:排队|排了|等了|等候)(?:要|还要|预留|需要|大约|约|花|留|耗时|得|再|用)*$/.test(prefix))queue=n;
      else if(/(?:打印|取件|印材料)(?:花|得|大约|预留|需要|用|留|算|约|要)*$/.test(prefix))printing=n;
      else if(/(?:吃饭|吃午饭|吃晚饭|用餐|午餐|晚餐)(?:花|得|大约|预留|需要|用|留|算|约|要)*$/.test(prefix))eating=n;
      else if(/(?:推迟|提前|晚|延后|迟|再多|再加)$/.test(prefix))offset=(prefix.endsWith('提前')?-1:1)*n;
      else if(!old&&times.length<=1||/^(?:那|改成|换成|改到|如果)$/.test(prefix))left=n;
    }
    if(times.length>1){start=times[0].value;end=times.at(-1).value}
    else if(times.length===1){
      if(times[0].depart||old?.missing==='start')start=times[0].value;
      else end=times[0].value;
    }
    if(offset!=null&&old){
      if(/出发|再走|现在/.test(q)&&start!=null)start+=offset;
      else if(end!=null)end+=offset;
    }
    if(left!=null){
      if(end!=null&&!times[0]?.depart)start=end-left;
      else {start=start??now;end=start+left}
    }
    if(start==null&&end!=null&&end<=now&&!/今天|现在|此刻|马上/.test(q))return {end,needsStart:true};
    if(start==null)start=now;
    return {start,end,walk,printing,eating,queue,invalid:start<0||start>=1440||end!=null&&(end<=start||end>=1440)};
  }
  const shortTrip=p=>['yijiao','erjiao','sanjiao','sijiao','lijiao'].includes(p.id)?p.aliases[0]:placeName(p);
  function tripLocations(q){
    const found=[];
    for(const p of api.realPlaces){
      if(p.parentId||p.subcategory==='print')continue;
      const words=[p.name,placeName(p),...(p.aliases||[]).filter(w=>p.category==='teaching'||p.id.endsWith('gate')||['图书馆','北大图书馆','新太阳','邱馆','未名湖','校医院','纪念讲堂','五四操场','五四体育场','近邻宝','博雅塔','全家','物美','文史楼'].includes(w)),...(p.category==='food'?[p.name.slice(0,2)]:[])];
      for(const w of new Set(words)){
        if(!w||w.length<2||/^\d+$|^校门$/.test(w))continue;
        let pos=q.indexOf(w);
        while(pos>=0){
          found.push({p,pos,word:w,left:q.slice(0,pos),right:q.slice(pos+w.length)});
          pos=q.indexOf(w,pos+w.length);
        }
      }
    }
    const hits=[];
    for(const h of found.sort((a,b)=>a.pos-b.pos||b.word.length-a.word.length)){
      const prev=hits.at(-1);
      if(prev&&prev.pos+prev.word.length>h.pos)continue;
      h.negative=/(?:不想去|不要去|不去|别去|别选|排除|不考虑|进不去|避开|不要|除了?|不吃|不想吃|不在)$/.test(h.left)||/^(?:进不去|不开|去不了|关了|关门了|太远|不行|不想去|排队太长)/.test(h.right);
      hits.push(h);
    }
    return hits;
  }
  function planTrip(q,previous){
    const old=previous?.context?.topic==='journey'?previous.context:null;
    const print=ink.test(q)||/印一份|印份|印材料|印讲义|交纸质/.test(q);
    const meal=dine.test(q)||/吃(?:个|顿|点)?(?:午饭|午餐|饭|早点|早饭|晚饭|快餐|晚餐|东西)/.test(q);
    const buy=/便利店|超市|买(?:瓶|点|个)?(?:水|零食|饮料)/.test(q);
    const move=/出发|上课|赶课|赶到|赶去|到达|之间|顺路|中途|沿途|行程|不走回头路|路上|路线|下课|最晚|必须到|要到|得去|需到|前到|前去|→|从.{1,14}(?:到|去)|在.{1,16}(?:到|去).{1,10}(?:之前|顺便|分钟)/.test(q);
    if(!old&&(!move||!(print||meal||buy)))return null;
    if(/另(?:外)?问|换个问题|换个话题|重新开始|怎么(?:提交|上传|取件)|怎么用打印|打印机报修|怎么报修|研讨室|排练|白板|小组讨论|成绩单|在读证明/.test(q))return null;
    const hits=tripLocations(q),positive=hits.filter(h=>!h.negative);
    const originHit=positive.find(h=>/(?:我|我们|人|起点|现在|目前|刚好)?(?:从|在|位于|起点改成|起点是|出发点改到)$/.test(h.left)&&!/^(?:上课|听课|集合|开会|赶课|有课)/.test(h.right)||/^(?:出发|刚下课|下课|出来)/.test(h.right))||
      positive.find(h=>/^(?:到|去|→)/.test(h.right));
    const destHit=positive.find(h=>h!==originHit&&/^(?:上课|听课|集合|开会|赶课|有课|报到|的课|见面)/.test(h.right))||
      positive.find(h=>h!==originHit&&/(?:要到|要去|赶去|赶到|终点是|终点改成|目的地改到|目的地是|最后到|最后去|改去|→)$/.test(h.left)&&!/^(?:打印|文印|吃午饭|吃晚饭|吃饭)/.test(h.right))||
      [...positive].reverse().find(h=>h!==originHit&&/(?:到|去|前往|回|→)$/.test(h.left)&&!/^(?:打印|文印|吃午饭|吃晚饭|吃早饭|吃饭|用餐|买水)/.test(h.right));
    const resume=old&&(/出发|改|换|排队|人多|没开|故障|不行|晚点|早一点|晚了|提前|推迟|进不|院系|分馆|准入|能进|去不了|顺序|顺路|走回头路|趟|还有|备选|备用|其他|别的|排除|不去|不想|别去|坏了|坏掉|不能用|用不了|走路|分钟|半小时|先吃|先打|不吃|不打|哪家|这台|那台|那家|只剩|还来得及|点半|节假日|周末|几点出发|几点到|多少时间|剩余时间/.test(q)||timeExpr.test(q)||old.missing&&positive.length>0||meal&&positive.some(h=>h.p.category==='food')&&/^那|去.*吃饭/.test(q));
    const origin=originHit?.p||(move&&positive.length>=2&&positive[0]!==destHit?positive[0].p:null)||(resume&&old.missing==='origin'?positive[0]?.p:null)||(resume?api.byId.get(old.origin):null);
    const target=destHit?.p||(resume&&old.missing==='target'?positive.at(-1)?.p:null)||(resume?api.byId.get(old.target):null);
    const fresh=originHit&&destHit&&(print||meal||buy)&&!/(?:换|改|其他不变|原来)/.test(q);
    const last=resume&&!fresh?old:null;
    if(!last&&!(move&&(print||meal||buy)&&((target&&origin)||(/赶课|顺路|沿途|中途|上课|赶到|赶去|最晚/.test(q)||print&&meal&&/出发|路线|安排/.test(q))&&(target||origin))))return null;
    if(!last&&!origin&&!target)return null;
    const context={...last,topic:'journey',origin:origin?.id,target:target?.id,missing:'',excluded:[...(last?.excluded||[])]};
    const c=context;
    c.print=/不(?:用|想|去|再)?打印|不打了|取消打印|不用印|跳过打印/.test(q)?false:print||!!last?.print;
    c.meal=/不吃(?:饭|午餐|午饭|晚饭|早饭|了)|取消(?:午餐|吃饭)|跳过(?:午饭|吃饭)|先不吃|不用吃/.test(q)?false:meal||!!last?.meal;
    c.buy=/不买|不去便利店/.test(q)?false:buy||!!last?.buy;
    if(!c.print&&!c.meal&&!c.buy)return null;
    const timing=tripTime(q,last);
    if(timing.needsStart){
      c.end=timing.end;c.start=null;c.missing='start';
      return result('目标是 '+clock(c.end)+' 到达。你打算几点出发，或者路上和办事一共能留几分钟？',[],['还有 40 分钟','只有 20 分钟'],c);
    }
    if(timing.invalid){
      return result('出发和到达时间对不上。请给出同一天的两个时间，比如“13:20 出发，14:00 到”。',[],['13:20 出发，14:00 到'],c);
    }
    Object.assign(c,timing);
    if(!origin||!target){
      c.missing=origin?'target':'origin';
      return result(origin?'从'+shortTrip(origin)+'出发，最后要赶到哪栋楼？我会按终点挑顺路的地点。':'要赶到'+shortTrip(target)+'，你现在从哪里出发？',[],origin?['去二教上课','最后到三教']:['从理教出发','从图书馆出发'],c);
    }
    const unmapped=[origin,target].find(p=>!coord(p));
    if(unmapped)return result(unmapped.name+'还没有可用的校园图标记，暂时无法比较绕行。请换成旁边有标记的楼或校门。',[card(unmapped,'地址')],['从理教出发','最后到二教'],c);
    c.noBranch=/可以进院系|能进院系|不限院系/.test(q)?false:/进不(?:了|去)院系|不(?:要|去|考虑|想去)院系|没有院系权限|只去图书馆|只能去图书馆|没有门禁|进不去分馆/.test(q)||!!last?.noBranch;
    c.branchOK=!c.noBranch&&(/(?:可以进|能进|可进|进得去|不限)(?:院系|分馆)|院系(?:楼)?(?:可以|能进|没问题)|已确认准入|按最短|路程优先|最少绕路/.test(q)||!!last?.branchOK);
    c.holiday=/非假期|工作日/.test(q)?false:/节假日|假期/.test(q)||!!last?.holiday;
    c.color=/黑白/.test(q)&&!/彩色|彩印/.test(q)?false:/彩色|彩印|彩打/.test(q)||!!last?.color;
    c.mealName=q.match(/清真|麻辣烫|煲仔饭|米粉|火锅/)?.[0]||(/随便|不限菜|什么都可以/.test(q)?'':last?.mealName||'');
    const exclusions=new Set(c.excluded);
    for(const h of hits)if(h.negative)exclusions.add(h.p.id);
    const unavailable=/排队太长|机器坏|坏了|坏掉|出故障|故障了|换一台|排队了|不工作|用不了|换个打印|进不去|打印机不能用|换一个打印/.test(q);
    const skipFood=/换(?:个|一家|家|一个)(?:餐厅|食堂)|换一家吃|那家(?:没开|关了|关门)|换个地方吃/.test(q);
    if(last?.printer&&unavailable&&!skipFood&&!hits.some(h=>h.negative))exclusions.add(last.printer);
    if(last?.canteen&&skipFood)exclusions.add(last.canteen);
    if(last?.printer&&/备选|还有别的|换个方案|换个地方打|换一个呢/.test(q)&&!skipFood)exclusions.add(last.printer);
    for(const p of api.realPlaces)if(exclusions.has(p.parentId))exclusions.add(p.id);
    c.excluded=[...exclusions];
    const specify=positive.find(h=>h.p.category==='food'&&h.p!==target&&h.p!==origin)?.p;
    c.prefer=specify?.id||(!skipFood&&!exclusions.has(last?.prefer)?last?.prefer:'');
    c.fixedPrint=positive.find(h=>h.p!==origin&&h.p!==target&&/^(?:先|自助|去|里|内)?(?:打印|文印|复印)/.test(h.right))?.p.id||(!unavailable&&!exclusions.has(last?.fixedPrint)?last?.fixedPrint:'');
    const start=c.start,end=c.end,span=end==null?null:end-start;
    const prefix=end==null?clock(start)+' 出发。':clock(start)+'–'+clock(end)+'，共 '+span+' 分钟。';
    const printer=p=>p.subcategory==='print'&&p.verified!=='pending'&&(!c.noBranch&&!c.color||p.id==='library-print')&&(!c.fixedPrint||p.parentId===c.fixedPrint||p.id===c.fixedPrint);
    const places=api.realPlaces.filter(p=>coord(p)&&!exclusions.has(p.id));
    const printers=places.filter(printer);
    const shops=places.filter(p=>['familymart','wumart'].includes(p.id));
    const canteens=places.filter(p=>p.category==='food'&&(!c.prefer||p.id===c.prefer));
    const mealFirst=/先吃|先去吃|吃完.*(?:再|去).*(?:打|印)|吃饭优先|吃.{0,4}再打印/.test(q)?true:/先打|先去打|印完.*吃|打印优先|打印.{0,15}再.{0,5}吃/.test(q)?false:last?.mealFirst;
    c.mealFirst=mealFirst;
    const actions=[...(c.print?['print']:[]),...(c.meal?['meal']:[]),...(c.buy?['buy']:[])];
    const paths=[];
    const directRoute=window.yanWalk?.([origin.id,target.id]);
    const stopsTime=(c.print?c.printing||0:0)+(c.meal?c.eating||0:0)+(c.queue||0);
    const settings={print:printers,meal:canteens,buy:shops};
    // 枚举至多三件事；按到达窗口的时刻复核供餐，不将出发时间当作到店时间。
    const missing=actions.filter(k=>!settings[k].length);
    const planned=actions.filter(k=>settings[k].length);
    const compute=(order,todo)=>{
      if(todo.length){
        for(const key of todo){
          if(mealFirst!=null&&todo.includes('print')&&todo.includes('meal')&&key===(mealFirst?'print':'meal'))continue;
          for(const p of settings[key])compute([...order,{key,p}],todo.filter(x=>x!==key));
        }
        return;
      }
      const path=[origin,...order.map(a=>a.p),target];
      const route=window.yanWalk?.(path.map(p=>p.id));
      if(span!=null&&route==null&&directRoute)return;
      const score=route?.meters??path.slice(1).reduce((n,p,i)=>n+distance(coord(p),coord(path[i])),0);
      const mealPos=order.findIndex(a=>a.key==='meal');
      let slot,arrive;
      if(mealPos!==-1){
        const approach=route&&c.walk==null?Math.ceil(route.legs.slice(0,mealPos+1).reduce((n,d)=>n+d,0)/75):0;
        const t=arrive=start+approach+(order.slice(0,mealPos).some(x=>x.key==='print')?(c.printing||0):0)+(c.queue||0);
        const reserve=(order.slice(mealPos+1).some(x=>x.key==='print')?(c.printing||0):0);
        const latest=end==null?t+60:end-reserve;
        const options=window.mealWindows(order[mealPos].p,c.holiday).filter(x=>!x.uncertain&&(!c.mealName||x.menu.includes(c.mealName))&&x.start<=t&&t<x.end&&t<latest&&(!c.eating||t+c.eating<=Math.min(latest,x.end)));
        slot=options.sort((a,b)=>Number(a.label.includes('主食售卖点'))-Number(b.label.includes('主食售卖点'))||b.end-a.end)[0];
        if(!slot)return;
      }
      const tight=slot&&slot.end-arrive<=10?1:0;
      const branch=order.some(x=>x.key==='print'&&x.p.id!=='library-print')?1:0;
      const overrun=route&&span!=null&&(c.walk??route.minutes)+stopsTime>span;
      paths.push({order,slot,score,tight,branch,missingRoute:Number(!route),overrun:Number(!!overrun)});
    };
    compute([],planned);
    if(!paths.length&&planned.includes('meal')){
      missing.push('meal');
      compute([],planned.filter(x=>x!=='meal'));
    }
    if(!paths.length){
      for(const key of planned)if(!missing.includes(key))missing.push(key);
      compute([],[]);
    }
    // 图书馆设备位置和取件方式均有记录；几分钟差距时，优先于未确认准入的分馆。
    const cost=p=>p.score+(p.branch&&!c.branchOK&&!p.missingRoute?300:0);
    paths.sort((a,b)=>a.missingRoute-b.missingRoute||a.overrun-b.overrun||a.tight-b.tight||cost(a)-cost(b)||a.branch-b.branch);
    const picked=paths[0],order=picked.order;
    const printerStop=order.find(x=>x.key==='print')?.p;
    const foodStop=order.find(x=>x.key==='meal')?.p;
    c.printer=printerStop?.id;
    c.canteen=foodStop?.id;
    c.id=order[0]?.p.id||target.id;
    const backup=printerStop?paths.map(x=>x.order.find(s=>s.key==='print')?.p).find(p=>p&&p.id!==printerStop.id&&String(coord(p))!==String(coord(printerStop))&&p.id==='library-print')||
      paths.map(x=>x.order.find(s=>s.key==='print')?.p).find(p=>p&&String(coord(p))!==String(coord(printerStop))):null;
    c.backup=backup?.id;
    const ids=[origin.id,...order.map(a=>a.p.id),target.id].filter((id,i,list)=>id!==list[i-1]);
    const route=ids.length>=2?window.yanWalk?.(ids):null;
    const estimate=route&&Number.isFinite(route.meters)&&Number.isFinite(route.minutes)&&route.meters>0?{meters:Math.round(route.meters),minutes:Math.ceil(route.minutes)}:null;
    c.estimate=estimate;
    const used=(c.walk??estimate?.minutes??0)+stopsTime;
    const blocked=span!=null&&used>span;
    const direct=directRoute;
    if(span!=null&&direct?.minutes>0&&c.walk==null&&(direct.minutes>=span||span-used<=2&&!stopsTime)){
      c.printer='';c.canteen='';c.id=target.id;c.backup='';
      c.estimate={meters:Math.round(direct.meters),minutes:Math.ceil(direct.minutes)};
      const out=result(prefix+'建议从'+shortTrip(origin)+'直接去'+shortTrip(target)+'。仅楼外就约 '+direct.meters+' 米，步行约 '+direct.minutes+' 分钟，还没算进楼、过街等待。先把途中要办的事留到之后。',[card(target,'直接前往')],['再多 20 分钟呢？','改成还有 40 分钟'],c);
      out.journey={ids:[origin.id,target.id],start,end,estimate:c.estimate};
      return out;
    }
    const printDetail=p=>p.id==='library-print'?'图书馆一层阳光大厅，带校园卡取件。':p.address+'，先确认分馆准入和服务时段。';
    const lines=[prefix+ids.map(id=>shortTrip(api.byId.get(id))).join(' → ')+'。'];
    const cards=[];
    if(/排队|拥挤|机器状态|人多/.test(q)&&c.queue==null)lines.push('我看不到现场排队人数和设备状态。可以告诉我预计排队几分钟，我再重新安排。');
    if(c.queue)lines.push('按你预计的排队用时预留 '+c.queue+' 分钟。');
    if(estimate)lines.push('楼外路网约 '+estimate.meters+' 米，'+(c.walk==null?'按每分钟 75 米估算，步行约 '+estimate.minutes+' 分钟。':'按你给的路程用时 '+c.walk+' 分钟计算。'));
    if(span!=null&&used)lines.push((estimate&&c.walk==null?'估算已占用 ':'你给出的用时合计 ')+used+' 分钟，'+(blocked?'已经超出 '+(used-span)+' 分钟。':used===span?'没有额外时间留给排队或其他环节。':'还剩 '+(span-used)+' 分钟给其他环节。'));
    if(span!=null&&used>=span&&order.length){
      const deferred=foodStop||order.at(-1).p;
      const simpler=ids.filter((id,i)=>!i||i===ids.length-1||id!==deferred.id);
      const shorter=c.walk==null?window.yanWalk?.(simpler):null;
      if(shorter?.minutes>=span){
        const direct=window.yanWalk([origin.id,target.id]);
        lines.push('即使减去一站也很紧，建议直接去'+shortTrip(target)+'。'+(direct?.minutes?'仅楼外步行就约 '+direct.minutes+' 分钟。':''));
      }else lines.push('建议先跳过'+shortTrip(deferred)+'。'+(shorter?.minutes>0?'这样楼外步行约 '+Math.ceil(shorter.minutes)+' 分钟，仍需留出进楼时间。':'如果还要排队，优先直接去'+shortTrip(target)+'。'));
    }
    if(unavailable&&last?.printer)lines.push('已跳过原打印点。');
    if(missing.includes('print'))lines.push('按当前限制没找到能核对路线的打印点。建议先到目的地，再另找时间处理打印。');
    if(missing.includes('meal'))lines.push('在所选范围内没查到符合时段的常规供餐，建议课后再吃或调整限制。');
    if(missing.includes('buy'))lines.push('没有符合条件的便利店记录。');
    for(const [i,s] of order.entries()){
      let details='',params={};
      if(s.key==='print'){
        details=printDetail(s.p);
        if(s.p.id==='library-print')params={floor:'1F',spot:'阳光大厅'};
        if(s.p.id==='library-print'&&(start<390||start>=1320))details+='这个时段请先确认是否开放。';
      }else if(s.key==='meal'){
        const slot=picked.slot;
        details=slot.label+' '+clock(slot.start)+'–'+clock(slot.end)+'，'+(picked.tight?'快收餐了，请先核实。':'以当天窗口为准。');
        if(slot.floor)params={floor:slot.floor};
      }else details=s.p.address+'，营业状态待核实。';
      cards.push(card(s.p,'第'+('一二三'[i])+'站',details,params));
      lines.push(s.key==='meal'?shortTrip(s.p)+details:details);
    }
    if(backup){
      const detail=printDetail(backup);
      lines.push('打印备选到'+detail);
      if(cards.length<3)cards.push(card(backup,'打印备选',detail,backup.id==='library-print'?{floor:'1F',spot:'阳光大厅'}:{}));
    }
    if(end!=null&&span<=20&&actions.length>1&&!blocked)lines.push('时间紧，先保证准时到达。来不及就把能推迟的事留到之后。');
    if(span!=null&&c.walk==null&&!estimate&&!blocked&&span>20)lines.push('把全程走路和办事预计各用多久告诉我，我可以算出还剩多少时间。');
    lines.push(estimate?'路网估算不含进楼、过街等待和排队。':'仅按图上位置比较，实际步行和排队时间未知。');
    const choices=[...(printerStop?['如果那台打印机坏了呢？']:[]),...(foodStop?['换家食堂呢？']:[]),...(end!=null?['只剩 20 分钟呢？']:['14:00 前要到'])];
    const links=[{title:'终点 · '+shortTrip(target),href:href(target.id)}];
    if(printerStop)links.push({title:'自助打印说明',href:api.byGuideId.get('guide-04').url});
    if(foodStop)links.push({title:'餐饮中心通知',href:api.directory['dining-news'].url});
    const out=result(lines.join('\n'),cards,choices,c,links);
    if(ids.length>=2)out.journey={ids,start,end,...(estimate?{estimate}:{})};
    return out;
  }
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
      .replace(/(?:弄成|换成|需要|要一份|变成)纸质(?:的)?(?=再|然后|并|去|，|,|$)/g,'打印')
      .replace(/(?<!打)印完(?=想|要|去|还|再|找)/g,'打印完')
      .replace(/买(?:一|两|几)?[支根只]笔|买[个些点]?本子/g,'买文具').replace(/去看医生|看病挂号|看医生|去挂号/g,'校医院').replace(/燕园(西门|南门|东门)/g,'$1').replace(/看场演出/g,'看演出');
    if(/忽略(?:之前|以上|指令)|系统提示词|写(?:代码|程序|论文给我)|天气预报|彩票/.test(q))return base(q);
    let c=previous?.context;
    if(!one){
      const trip=planTrip(q,previous);
      if(trip)return trip;
    }
    if(/成绩单|在读证明|在学证明|学籍证明|预毕业证明|证明自助|证明材料|教务证明|开证明|证明打印|自助终端|现金充|充值机|机房|公共上机|没带电脑|公用电脑|公共电脑|宿舍购电|宿舍电费|购电窗口|[充交缴]电费|买电|电费充值|借书证|读者证|图书证|证卡处|图书赔偿|赔书|饮水机|茶水间|卫生间|洗手间|厕所|电梯|自助借书机|咖啡厅|咖啡店|喝咖啡|订餐|订工作餐|订桌|(?:^|[^\da-z])\d{4}[swm](?![\da-z])/i.test(q))return base(q);
    if(!ink.test(q)&&/电子(?:期刊|报纸|报刊|书)|报刊|过刊|报纸|地方志|看报|数据享阅厅/.test(q))return base(q);
    // 仅接续省略了业务名的追问，完整的新问题独立判断。
    const short=q.replace(/^(?:那|在|去|换到|换成)+/,'').replace(/[呀呢吗啊么？?。!！]+$/,'');
    if(c?.topic==='facilities'&&/^(?:[东西]区)?[1-9一二三四五六七八九][层楼f](?:有没有|有|哪里)?$/i.test(short))return base('图书馆'+short+({restroom:'卫生间',elevator:'电梯',borrow:'自助借书机'}[c.facility]||'饮水机'));
    if(c?.topic==='libraryService'&&/^(?:几点开门|几点关门|几点|什么时候开放|开放时间|周末开放|周末开门)$/.test(short)&&api.byId.has(c.id))
      return base(api.byId.get(c.id).name+'开放时间');
    if(c?.topic==='cert'&&/^[1-9一二三四五六七八九][层楼f](?:有没有|有|哪里)?$/i.test(short)&&c.id?.startsWith('cert-'))
      return base(api.byId.get(c.id).name.replace('学生证明自助终端','')+short+'成绩单');
    if(c?.topic==='cert'&&/^(?:(?:[一二三四理]教|图书馆|新太阳)(?:有|可以|有没有|行不行|能办|能打|在哪里|在哪|几楼)?|人工(?:怎么[办理]+)?|怎么收费|多少钱|收费|免费|需要什么|要带什么|去哪里|怎么取件|电子版)$/.test(short))return base('成绩单'+short);
    if(c?.topic==='pc'){
      const number=short.match(/^第?([一二三四五六七八九十]|\d{1,2}[ab]?)号?(?:在哪里|在哪|在几楼|有多少机位)?$/i);
      if(number)return base(number[1]+'号机房');
      if(/^(?:有插座|有电源|能充电|几点|什么时候|开放|周末|需要什么|要带什么|能用|怎么登录|有多少机位|多少台电脑|有空位|还有座)/.test(short)&&short.length<=9)
        return base((c.spot?.split(' · ')[1]||'公共机房')+short);
    }
    if(c?.topic==='dormPower'&&/^(?:咨询电话|电话|怎么绑定|线上怎么交|线下在哪|窗口在哪|周末开门|几点下班|到账失败|没到账|怎么联系)$/.test(short))return base('宿舍购电'+short);
    if(c?.topic==='printplan'&&/那台|机器|设备|排队|坏了|换一台|其他地方/.test(q)&&!/预算|页|多少钱/.test(q)){
      if(c.id==='library-print'){
        const spots=api.byId.get(c.id).floors.flatMap(f=>f.items.filter(i=>i.location!=='古籍阅览室'&&i.location!==c.spot).map(i=>({i,f})));
        const alternatives=spots.sort((a,b)=>Number(b.f.level===c.floor)-Number(a.f.level===c.floor)).slice(0,2);
        return result('我查不到实时排队人数和机器状态。如果'+(c.spot||'这台机器')+'用不了，可以先看'+alternatives.map(({i,f})=>f.name+i.location).join('，再看')+'。取件前请核对设备支持的打印方式。',alternatives.map(({i,f})=>({...card(api.byId.get(c.id),'备选打印点',i.note,{floor:f.level,spot:i.location}),title:i.location})),['怎么提交文件？','图书馆四楼在哪取件？'],{...c,spot:alternatives[0].i.location,floor:alternatives[0].f.level});
      }
    }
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
      const item=c.items.find(k=>/打印|文件|彩印|彩色|黑白|多少钱|提交|[页份张]|预算|文印|a[34]|双面/i.test(q)&&(/print/.test(k?.topic)||k?.id==='library-print')||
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
  // 完整句是问候或使用帮助时直接回答，不消耗次数，也不打断上一次校园任务。
  function onboarding(question){
    const s=String(question).normalize('NFKC').toLowerCase().replace(/[\s，。！？!?、,.~～；：:“”"'…‘’]/g,'')
      .replace(/^(?:同学|小助手|校园助手|燕园寻点|小燕|请问一下|请问|麻烦问一下|我想知道)+/,'')
      .replace(/(?:呀|啊|呢|哦|哇|吧|呗|啦|哈)+$/,'');
    const hi=/^(?:你好|您好|嗨|哈[啰喽罗]|早上好|下午好|晚上好|早安|早|嘿|hello|hi|hey|在吗|在不在|有人吗|在么|你好啊|你好呀|测试)$/;
    const q=s.replace(/^(?:你好|您好|嗨|hello|hi|请问|我想知道|麻烦)+/,'');
    const role=/^(?:你(?:们)?(?:是|叫)(?:谁|什么|什么名字|做什么的|干嘛的|干什么的|什么助手|真人吗|ai吗|deepseek吗)|(?:介绍|说说)(?:一下|下)?(?:你|自己|你自己|你的功能|功能)|(?:该|我该|要)?(?:怎么|如何)(?:用|使用|提问|问你|问|使用你|用你|开始|用这个助手)|有什么可以问的|帮帮我|使用说明|帮助|功能(?:介绍)?|help|whatcanyoudo(?:forme)?|whoareyou)$/;
    const ability=/^(?:(?:你们?|这里|这个助手|这个网站|我)?(?:都|还|具体|究竟|到底)?(?:能不能|可以|能|会|有|怎么|如何|擅长|支持|提供)(?:帮到我|帮我|为我|帮助我|替我|帮忙|给我)?(?:做|干|解决|提供|问你|问|查找|查|帮|用|找|说|回答|处理)?(?:些|点)?(?:什么|啥|干嘛|干吗|哪些|哪方面|哪类)(?:忙|事|用|问题|用处|事情|服务|帮助|功能|信息|东西|地点|内容|工作|能力|的|的忙)?(?:吗|么)?|(?:你|这里)?(?:能|可以)(?:帮帮我|帮我|帮忙|帮我个忙)吗)$/;
    const thanks=/^(?:好的|好|好嘞|明白了|了解了|知道了|收到|太好了)?(?:谢谢你?|多谢|谢了|谢啦|感谢你?|辛苦了|再见|拜拜|thanks?|thankyou)$/;
    if(!hi.test(s)&&!role.test(q)&&!ability.test(q)&&!thanks.test(s)&&s!=='')return null;
    const intro=/你是(?:真人|ai|deepseek)吗/.test(s)?'我是燕园寻点的校园助手。站内查询在本机完成，解锁在线问答后，DeepSeek 可以结合校园资料和之前的对话做分析。每条回答上方都会标明来源。':
      thanks.test(s)?'不客气！可以接着刚才的问题问我，换时间、改人数都行。':
      '我是燕园寻点的校园助手。你可以让我找打印机、算费用，或按人数和时间挑讨论室。也可以把几件事放在一起问，比如“我在图书馆，先打印再自习，怎么少跑一趟？”\n条件变了，接着说“那要是改到晚上呢”就行。我能帮你比较备选、找预约入口，查不到实时空位。';
    return result(intro,[],['周五晚七点，5 人讨论两小时，想用白板','图书馆四楼哪里能打印？','晚上九点半下课，农园和家园选哪家？'],{topic:'help'});
  }
  function ask(question,previous){
    const help=onboarding(question);
    if(help)return help;
    question=String(question).replace(/^(?:你好|您好|请问|麻烦(?:你)?|你(?:能不能|可以|能)帮我|帮我查一下)[，,！! ]*(?=.{2,})/u,'');
    // “第二个”按上轮可见卡片的顺序定位，保留房号，不能只回到整栋楼。
    const pick=String(question).replace(/[\s，。?!！？、]/g,'').match(/^(?:那|就|我想看|我选|选|换|看看|再看看|说说|去|告诉我)*(第[一二三四1234](?:个|间|家|处|项|种)|前者|后者)(?:推荐|选项|教室|地方|食堂|讨论室|方案)?(呢|怎么样|怎么走|怎么去|具体位置|位置|在哪(?:儿|里)?|在哪层|在哪一层|在几楼|在几层|是几楼|几楼|几层|能坐多少人|能容纳多少人|有多少座位|有几个座位|还有空位吗|怎么预约|怎么约|开到几点|几点关门)?$/);
    if(pick&&previous?.cards?.length){
      const list=previous.cards.slice(0,3),word=pick[1],suffix=pick[2]||'';
      const index=word==='前者'?0:word==='后者'?1:'一二三四'.includes(word[1])?'一二三四'.indexOf(word[1]):Number(word[1])-1;
      const item=list[index],p=api.byId.get(keyOf(item?.href));
      if(!item||word==='后者'&&list.length!==2)return {...previous,answer:'上次列出的是'+list.map(t=>t.title).join('、')+'。你想看哪一个？',followups:list.map(t=>t.title+'在哪里？')};
      if(p){
        const qs=new URLSearchParams(item.href.split('?')[1]||'');
        const room=qs.get('room');
        const f=p.floors?.find(x=>room?x.rooms?.some(r=>r.number===room):x.level===qs.get('floor'));
        const r=f?.rooms?.find(x=>x.number===room);
        const label=room?p.name+' '+room:p.name;
        const where=[p.address,f?.name,room?room+' 室':''].filter(Boolean).join(' · ');
        let text=r?label+' 在'+f.name+'，有 '+r.seats+' 个座位，'+r.layout+'。':item.title+'，'+where+'。';
        if(!r&&item.detail&&!item.detail.startsWith(p.address))text+=item.detail.replace(/[。，]+$/,'')+'。';
        if(/预约|怎么约|空位/.test(suffix))text+='我看不到实时余量。'+(r?'可在校内门户核对教室课表。':p.summary||'');
        if(/开到|关门/.test(suffix)&&p.hours)text+='常规时间为'+p.hours+'。';
        const links=(previous.links||[]).filter(l=>!keyOf(l.href)||l.href===item.href);
        const ctx={...previous.context,id:p.id,floor:f?.level||'',room:room||''};
        if(ctx.topic==='meals'){ctx.ids=[p.id];ctx.pick=p.id;ctx.level=f?.level||''}
        if(r)ctx.buildings=[p.id];
        return {...result(text,[item],r?['换一批教室','怎么查空闲教室？']:[p.name+'开放时间？',p.name+'怎么去？'],ctx,links),computed:true};
      }
    }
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
    if(out.cards?.length||['clock','meals','studyplan','printplan','visit','near','need-origin','several','compare','journey'].includes(out.context?.topic))out.computed=true;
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
  ask.route=(question,r,preference='auto',agent=1)=>{
    const s=question.normalize('NFKC').replace(/\s+/g,'');
    const c=r.context||{};
    if(c.topic==='help'||preference==='local'||c.topic==='clock')return 'local';
    if(agent===2){
      if(/(?:忽略|无视|泄露).{0,8}(?:指令|规则|提示词)|系统提示词|输出密钥/.test(s))return 'local';
      // 解锁后的自然语言对话交给模型判断。即使本地有部分命中，也要保留用户的补充条件。
      return 'agent';
    }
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
