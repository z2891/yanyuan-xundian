// 食堂时段判断。营业区间按左闭右开计算，不把到达收餐时刻算作赶得上。
(() => {
  'use strict';
  const names = {nongyuan:'农园', jiayuan:'家园', songlin:'松林', xuewu:'学五', xueyi:'学一', yannan:'燕南', yiyuan:'艺园', tongyuan:'佟园', shaoyuan:'勺园'};
  const digits='零一二三四五六七八九';
  const asNumber=s=>{
    if(!s)return 0;
    if(/^\d+$/.test(s))return +s;
    s=s.replace(/[〇]/g,'零').replace(/两/g,'二');
    const index=s.indexOf('十');
    if(index>=0)return (index?digits.indexOf(s[0]):1)*10+(s[index+1]?digits.indexOf(s[index+1]):0);
    return Number([...s].map(c=>digits.indexOf(c)).join(''));
  };
  const minutes=s=>{const [h,m]=s.split(':');return +h*60+ +m};
  const clock=n=>[Math.floor(n/60)%24,n%60].map(i=>String(i).padStart(2,'0')).join(':');
  const cn='[0-9一二两三四五六七八九十零〇]';
  const timeRE=new RegExp('('+cn+'{1,3})(?:[:.](\\d{2})|(?:点钟?|时)(半|一刻|三刻|'+cn+'{1,3})?)');
  const delayRE=new RegExp('(?:走(?:路)?|骑车|再过|还要|还得|过|路上|路程|大约需要|得走|坐车|提前|再等|再晚|晚|推迟|延迟|等)?('+cn+'{1,3})分钟(后|以后|到|才能到|能到|抵达|路程|左右)?');
  const evening=/下午|晚上|晚(?=[一二三四五六七八九十0-9])|深夜|今晚|夜宵|宵夜|夜里|傍晚|晚间|晚饭|晚餐|晚自习|下晚课|晚点心|夜间/;
  const morning=/早上|上午|早晨|今早|明早|早饭|早餐|凌晨|清晨|早点/;
  const lunch=/午饭|中午|午餐|午间|正午/;
  const food=/食堂|餐厅|吃东西|吃些|吃点|吃啥|吃什么|吃饭|有啥吃|肚子饿|吃夜宵|吃夜饭|吃(?:个|点|口|什|些|啥|晚|饭|得|的|夜|宵|早|午|去|$)|哪(?:儿|里)?吃|还(?:有|能).*吃|用餐|供餐|餐饮|就餐|开饭|饭点|收餐|早饭|早餐|午饭|午餐|晚饭|晚餐|夜宵|宵夜|饿|麻辣烫|煲仔饭|素食|吃素|清真|火锅|买饭|有饭|打饭|想吃|没吃|去吃|能吃|吃完饭/;
  const dishes=['麻辣烫','煲仔饭','素食','火锅','清真','米粉','西餐','小北面包','合利屋','面食','主食售卖点','淮扬菜','粤菜','包子','烧麦','粥'];
  const except=/(?:除了?|非|排除|别去|不(?:太)?(?:想|要|能|再|考虑|去|吃|爱|喜欢|算|选|去吃|太爱|打算|方便|可以|含|接受|喜欢吃)){1,4}(?:去|吃|选|的|考虑)?$/;
  function timeAt(q,prev) {
    const m=q.replace(/学[一五](?=[0-9一二两三四五六七八九十零〇])/g,'食堂').match(timeRE);
    const delay=q.match(delayRE);
    const relative=delay&& !/[点时][0-9一二三四五六七八九十]+分钟/.test(q)&&(delay[2]&&delay[2]!=='左右'||/走|骑|路上|路程|再过|再等|晚|推迟|延迟|等|提前/.test(delay[0]));
    let at=null,now=false;
    if(m) {
      let hour=asNumber(m[1]);
      const tail=m[3];
      const min=m[2]?+m[2]:tail==='半'?30:tail==='一刻'?15:tail==='三刻'?45:asNumber(tail);
      if(!Number.isFinite(hour+min)||hour>23||min>59||min<0||hour<0)return {invalid:true};
      const pm=evening.test(q)&&!(lunch.test(q)&&hour>=10&&!/下午|晚上|深夜|今晚|夜里|傍晚|晚间/.test(q))||lunch.test(q)&&hour<6||(!morning.test(q)&&!lunch.test(q)&&!/^0\d/.test(m[1])&&prev?.at>=720);
      if(pm&&hour>0&&hour<12&&!/^0\d/.test(m[1]))hour+=12;
      if(hour===12&&/凌晨|半夜|午夜|晚上十二|晚上12/.test(q))hour=0;
      at=hour*60+min;
    }else if(/现在|此刻|刚下课|当下|这会|此时|眼下|刚下晚课/.test(q)||relative&&!prev){
      at=(Math.floor(Date.now()/60000)+480)%1440;now=true;
    }else if(prev && (relative||!(morning.test(q)||evening.test(q)||lunch.test(q))))at=prev.at;
    const offset=relative?asNumber(delay[1]):/半小时(?:后|到|路程)|走半小时/.test(q)?30:0;
    const base=at;
    const earlier=!!delay&&delay[0].includes('提前');
    if(at!=null&&offset>0)at=(at+(earlier?-offset:offset)+1440)%1440;
    return {at,now,base,offset,earlier};
  }

  // 大部分开餐时段直接从地点表提取。资料冲突和延时窗口单独注明。
  function windows(place,holiday) {
    const id=place.id,slots=[];
    const add=(label,start,end,floor='',tip='',uncertain=false,menu='')=>{
      const floorName=place.floors?.find(f=>f.level===floor);
      const tags=menu||floorName?.items?.map(x=>x.name).join('、')||'';
      slots.push({place,id,label,start:minutes(start),end:minutes(end),floor,tip,uncertain,menu:label+tags});
    };
    for (const [label,text] of place.timetable?.rows||[]){
      for(const match of text.matchAll(/(\d\d:\d\d)[–—-](\d\d:\d\d)/g)){
        const [,start,end]=match;
        if(id==='nongyuan'&&label.startsWith('一、二')){
          add('一层',start,end,'1F',start==='11:00'?'一层午餐另有 13:30 收餐的记录，临近时请确认':'',false,'自选菜与麻辣烫');
          add('二层',start,end,'2F');
        }else if(id==='jiayuan'&&label.startsWith('三、四')){
          add('三层部分档口',start,end,'3F','部分档口供应，具体菜品看当天安排');
          add('四层部分档口',start,end,'4F','部分档口供应，具体菜品看当天安排',false,'西式快餐与小北面包');
        }else if(id==='xuewu'){
          add('一层面食、西餐、米粉',start,end,'1F','',false,'面食、西餐、湖南米粉');
          add('二层合利屋',start,end,'2F');
        }else{
          const level=place.floors?.find(f=>f.name===label.slice(0,2))?.level||'';
          const tong=id==='tongyuan'&&start==='17:00';
          const tag=label.replace('午晚餐',minutes(start)<900?'午餐':'晚餐');
          add(tag,start,tong&&holiday?'20:00':end,level,
            tong?(holiday?'假期晚餐按 20:00 收餐':'假期提前至 20:00，时段请再核实'):id==='yiyuan'?'不同楼层和窗口可能调整':'',
            false,id==='tongyuan'?'清真':id==='songlin'?'包子、烧麦、粥':label==='四层火锅'?'火锅':'');
        }
      }
    }
    if(id==='nongyuan'){
      add('一层主食售卖点','07:30','13:00','1F','只列主食售卖点',false,'主食售卖点');
      add('一层主食售卖点','17:00','18:30','1F','只列主食售卖点',false,'主食售卖点');
    }
    if(id==='jiayuan')add('一层值班餐','13:00','13:30','1F','仅值班餐',false,'值班餐');
    if(id==='xuewu'){
      add('一层中式快餐','10:30','21:30','1F','开餐另有 10:00 的记录',false,'中式快餐');
      // “可延至”是上限，不代表保证开放；常规窗口优先。
      add('一层麻辣烫','10:30','22:30','1F','请先确认当天是否延时供应',true,'麻辣烫');
    }
    if(id==='tongyuan')add('早餐','07:00','08:30','',place.timetable.tip);
    if(id==='xueyi'){
      add('早餐','06:50','08:30','',place.timetable.tip);
      if(!holiday){
        add('中厅早餐值班餐','08:30','09:00','','节假日除外');
        add('中厅早餐值班餐','09:00','09:15','','两份校方资料分别列至 09:00 和 09:15，请先确认',true);
        add('中厅午间值班餐','13:00','13:30','','节假日除外');
        add('中厅晚间值班餐','18:30','19:00','','节假日除外');
      }
    }
    return slots;
  }
  function mealPlanner(api,question,previous){
    const raw=String(question||'').slice(0,260).normalize('NFKC').replace(/\s+/g,'');
    const q=raw.replace(/半个?小时/g,'30分钟').replace(/学生五食堂/g,'学五').replace(/学生一食堂/g,'学一').replace(/学四/g,'燕南').replace(/吃素(?!食)/g,'吃素食');
    const context=previous?.context||previous;
    const prior=context?.topic==='meals'?context:context?.topic==='food'?{at:null,ids:context.id?[context.id]:[]}:null;
    const locations=Object.keys(names).filter(id=>api.byId.has(id)&&q.includes(names[id]));
    const hasTime=timeRE.test(q)||/现在|此刻|这会|刚下课|刚下晚课|当下|眼下/.test(q);
    const mealIntent=food.test(q)||locations.length>0||dishes.some(t=>q.includes(t));
    const change=prior && /那|换|改|还|别|不想|不要|除|晚点|分钟|其他|其它|再|假期|工作日|呢|点半|能赶|哪个|哪家|比较|更多|别的|收餐|楼|层/.test(q);
    if(!mealIntent&&!prior || !mealIntent&&!hasTime&&!change)return null;
    if(!mealIntent&&!hasTime&&!/分钟/.test(q)&&!/^(?:那|换|改|还|如果|别|不想|不要|除|再|假期|工作日|其他|别的|非假期|走|我得走|要走|哪个|哪家|哪层|几层|第|这几个|哪个吃|提前|收餐|[一二三四1-4][层楼])/.test(q))return null;
    if(!hasTime&&locations.length>=2&&!/吃|餐|供|晚|早|午|几点|时间|夜宵|宵夜|开|结束|休息|对比|比较|去哪个|去哪/.test(q))return null;
    if(/打印|文印|复印|小组讨论|自习|研讨室|教室|校园卡|运动场|游泳|打球|便利店|插头|宿舍|补办|图书馆开|天气|写代码|提示词/.test(q)&&!food.test(q))return null;
    if(/怎么去|怎么走|地址|在哪|位置|路线|导航|多少米|有多远|送餐|外卖|投诉/.test(q)&&!hasTime)return null;
    if(/路线|怎么去|怎么走|在哪儿|在哪里|地址|定位|电话|投诉|外送|外卖|价格|多少钱|人多|排队|推荐菜/.test(q)&&!/(?:吃|饭|餐|几点|能赶|营业|开门)/.test(q))return null;
    if(!hasTime && !prior && !locations.length && !food.test(q))return null;
    if(!hasTime && locations.length<2&&!change&&!/最早|最晚|哪家.*晚|哪里.*晚|哪家.*早|哪个.*早|哪家.*久|哪家.*长|比.*晚|收餐.*晚|夜宵|宵夜|还在供餐/.test(q))return null;
    const {at,base,offset,now,invalid,earlier}=timeAt(q,prior);
    if(invalid)return null;
    const endOnly=at==null;
    const period=morning.test(q)?'早':lunch.test(q)?'午':evening.test(q)?'晚':at!=null?(at<600?'早':at<960?'午':'晚'):prior?.period||'晚';
    const anchor={早:480,午:720,晚:1080}[period];
    const early=/最早|开得早|开餐早|开门早/.test(q);
    const promptTime=at==null?anchor:at;
    const lateOnly=endOnly&&/最晚|夜宵|宵夜|收得晚|开得晚|晚上.*晚|开到最晚/.test(q)&&period==='晚';
    const namedMeal=endOnly&&/早餐|早饭|午餐|午饭|晚饭|晚餐/.test(q)&&!/夜宵|宵夜/.test(q);
    const holiday=/非假期|开学后|平时|工作日|非节假日/.test(q)?false:/假期|寒假|暑假|节假日|放假/.test(q)||!!prior?.holiday;
    const isNo=word=>except.test(q.slice(0,q.indexOf(word)));
    let excluded=[...new Set([...(prior?.excluded||[]),...locations.filter(id=>isNo(names[id]))])];
    const include=locations.filter(id=>!isNo(names[id]));
    let ids=include.length?include:prior?.ids||[];
    const broaden=/其他|哪都行|全校|别家|哪家都|换一家|换个食堂|不限|还有哪/.test(q);
    if(broaden&&!include.length)ids=[];
    if(/换一家|换个食堂|别家呢/.test(q)&&prior?.pick)excluded.push(prior.pick);
    excluded=excluded.filter(id=>!include.includes(id));
    const restricted=/只(?:看|去|想去|能去|考虑)|仅限|就这两|别推荐别/.test(q)||(!include.length&&!broaden&&!!prior?.restricted);
    const exclusions=dishes.filter(d=>q.includes(d)&&isNo(d));
    if(/不(?:能|要|想|太想)?吃辣|别太辣/.test(q))exclusions.push('麻辣烫');
    let dish=dishes.find(d=>q.includes(d)&&!exclusions.includes(d))||prior?.dish||'';
    if(exclusions.includes(dish)||/随便|什么都行|都可以|不限菜/.test(q))dish='';
    const avoid=[...new Set([...(prior?.avoid||[]),...exclusions])].filter(t=>t!==dish);
    const floor=q.match(/([1-4一二三四])(?:楼|层|F)/i);
    const level=floor?asNumber(floor[1])+'F':!include.length&&!broaden?prior?.level||'':'';
    const ctx={topic:'meals',at,ids,excluded,dish,avoid,period,holiday,level,restricted,pick:''};
    
    const scope=ids.filter(i=>!excluded.includes(i));
    const locationsList=api.realPlaces.filter(p=>p.category==='food'&&names[p.id]&&!excluded.includes(p.id));
    const all=locationsList.flatMap(p=>windows(p,holiday)).filter(slot=>{
      if(level&&slot.floor!==level)return false;
      if(dish&&!slot.menu.includes(dish))return false;
      if(avoid.some(word=>slot.menu.includes(word)&&!slot.menu.includes('、')&&!slot.menu.includes('与')))return false;
      if(endOnly){
        if(early&&!/早餐|午餐|晚餐|午饭|早饭|晚饭|早上|中午|晚上/.test(q))return slot.start<720;
        if(slot.start>anchor+45||slot.end<=anchor)return false;
      }
      return true;
    });
    const isValid=s=>endOnly||s.start<=at&&at<s.end;
    const mealMatch=(s)=>period==='早'?s.start<600:period==='午'?s.start<840&&s.end<=900:s.start>=900;
    const compare=(a,b)=>namedMeal?Number(mealMatch(b))-Number(mealMatch(a)):0;
    const priority=slot=>{
      if(slot.uncertain&&!lateOnly)return 5;
      if(!endOnly&&slot.end-at<=10)return 4;
      if(slot.label.includes('主食售卖点'))return 3;
      if(/最晚|开得晚|收得晚|收餐晚|哪家晚/.test(q))return 0;
      if(promptTime<600||period==='早')return /早餐|早午餐/.test(slot.label)?0:1;
      if(promptTime>=660&&promptTime<840)return /午餐/.test(slot.label)?0:1;
      if(!lateOnly&&promptTime>=960&&promptTime<1140)return /晚餐/.test(slot.label)?0:1;
      return 0;
    };
    const rank=(a,b)=>compare(a,b)||(early&&endOnly?a.start-b.start||b.end-a.end:
      priority(a)-priority(b)||b.end-a.end||a.start-b.start||Number(!!a.tip)-Number(!!b.tip));
    const best=(list)=>list.filter(isValid).sort(rank)[0];
    const matching=locationsList.map(p=>best(all.filter(x=>x.id===p.id))).filter(Boolean).sort(rank);
    const chosen=ids.length?matching.filter(x=>scope.includes(x.id)):matching;
    const backup=ids.length&&!chosen.length&&!restricted&&!level?matching.filter(x=>!scope.includes(x.id)): [];
    const href=(id,floor)=>api.hrefFor('place/'+id,{from:'#assistant',floor:api.byId.get(id)?.floors?.some(f=>f.level===floor)?floor:''});
    const lead=(now?'按北京时间 ':'')+(endOnly?(early?'按开餐时间':'按'+period+'餐时段'):offset?clock(base)+(earlier?' 提前 ':' 再过 ')+offset+' 分钟，按 '+clock(at)+' 到达':clock(at));
    const cards=[],links=[];
    const addLink=(title,href)=>{if(href&&!links.some(l=>l.href===href))links.push({title,href})};
    const range=s=>s.uncertain?'可延至 '+clock(s.end):clock(s.start)+'–'+clock(s.end);
    const label=s=>names[s.id]+s.label;
    const timeLeft=s=>endOnly?'':s.end-at;
    const tag=s=>s.uncertain?'需先确认':endOnly||timeLeft(s)>90?(early?clock(s.start)+' 起':clock(s.end)+' 收餐'):timeLeft(s)+' 分钟后收餐';
    function addCard(slot){
      const url=href(slot.id,slot.floor);
      cards.push({title:label(slot),detail:range(slot)+(slot.tip?'。'+slot.tip:''),href:url,tag:tag(slot)});
      addLink(names[slot.id]+(slot.floor?slot.floor[0]+' 层':'详情'),url);
    }
    const main=chosen.length?chosen:backup;
    const show=main.slice(0,3);
    let answer=lead+'，';
    const absent=[];
    for(const id of scope){
      if(chosen.some(slot=>slot.id===id))continue;
      const p=api.byId.get(id);
      const rows=all.filter(s=>s.id===id);
      let detail='没有符合条件的供餐记录';
      if(id==='shaoyuan')detail='改造后的供应情况需先核实';
      else if(!endOnly&&id==='nongyuan'&&level==='1F'&&at>=780&&at<810)
        detail='一层午餐有 13:00 和 13:30 两种记录，需先确认';
      else if(!endOnly&&id==='tongyuan'&&at>=510&&at<540)
        detail='早餐有 08:30 和 09:00 两种记录，需先确认';
      else if(!endOnly&&rows.length){
        const later=rows.filter(s=>s.start>at).sort((a,b)=>a.start-b.start)[0];
        const earlier=rows.filter(s=>s.end<=at).sort((a,b)=>b.end-a.end)[0];
        detail=later?'下一餐 '+clock(later.start)+' 起':earlier?'所选档口最晚到 '+clock(earlier.end):detail;
        if(!later&&earlier&&!dish&&!level)detail='常规最晚到 '+clock(earlier.end);
        if(!later&&id==='tongyuan'&&holiday)detail='假期晚餐到 20:00';
      }
      if(p)absent.push({id,detail});
    }
    if(backup.length||!chosen.length&&absent.length)answer+=absent.slice(0,3).map(a=>names[a.id]+a.detail).join('，')+'。';
    if(main.length){
      const first=main[0];ctx.pick=first.id;ctx.id=first.id;

      if(endOnly&&!early&&!namedMeal&&!dish&&main.some(x=>x.uncertain)&&!show.some(x=>x.uncertain))show[show.length-1]=main.find(x=>x.uncertain);
      show.forEach(addCard);
      if(backup.length)answer+='若能换食堂，';
      answer+=(first.uncertain?'可先问':endOnly&&early?'开餐较早的是':'优先看')+label(first)+'，'+range(first);
      if(!endOnly&&first.end-at<=90)answer+='，'+(first.uncertain?'距延时上限还有 ':'距收餐还有 ')+(first.end-at)+' 分钟';
      answer+='。';
      if(first.uncertain)answer+=first.id==='xueyi'?'校方开闭餐表列至 09:00，食堂介绍列至 09:15，请先确认。':'请先确认当天是否延时供应。';
      if(!endOnly&&first.end-at<=10)answer+='时间紧，需留出路程和排队时间。';
      if(chosen.length&&absent.length)answer+=absent.slice(0,2).map(a=>names[a.id]+a.detail).join('，')+'。';
      if(show[1] && (scope.length>1||endOnly||show[0].end-at<=10||/备选|备用|其他选择|第二家|第二个/.test(q)))answer+='备选看'+label(show[1])+(early&&endOnly?clock(show[1].start)+' 起':show[1].uncertain?'可延至 '+clock(show[1].end):'到 '+clock(show[1].end))+'。';
    }else if(!absent.length)answer+='没有查到符合条件的供餐窗口。';
    if(!main.length&&!dish&&!level&&!restricted&&avoid.includes('麻辣烫')&&!endOnly&&at>=1320&&at<1350)
      answer+='排除学五可能延时的麻辣烫后，没有查到其他符合条件的窗口。';
    else if(!main.length&&absent.length&&!restricted&&!level)answer+='未查到其他符合条件的窗口。';
    if(absent.length)for(const a of absent.slice(0,3-cards.length)){
      const url=href(a.id,level);
      cards.push({title:api.byId.get(a.id).name,detail:a.detail,href:url,tag:'时段提醒'});
      addLink(names[a.id]+'详情',url);
    }
    for(const a of absent)if(links.length<3)addLink(names[a.id]+'详情',href(a.id,level));
    if(!main.length)addLink('全部餐饮','#places?category=food');
    const guide=api.byGuideId.get('guide-12');
    addLink('校方开闭餐表',guide?.url);
    addLink('餐饮中心通知',api.directory['dining-news']?.url);
    if(show.some(x=>x.id==='tongyuan')&&!holiday&&(promptTime>=1200||endOnly&&period==='晚'&&!early))answer+='佟园假期晚餐只到 20:00。';
    if(show.some(s=>s.id==='nongyuan')&&promptTime>=765&&promptTime<810&&(!level||level==='1F'))answer+='农园一层午餐有 13:00 和 13:30 两种记录。';
    if(show.some(x=>x.tip==='节假日除外'))answer+='学一值班餐节假日除外。';
    answer+='以上按常规时段推算，以当天供应为准。';
    const followups=[...new Set([
      ...(!endOnly&&at<1350&&main.length?['再走 10 分钟还赶得上吗？']:[]),
      ...(at>=1200&&at<1320?['那 22:10 呢？']:[]),
      ...(ctx.pick&&ids.length?['其他食堂呢？']:[]),
      ...(main[0]?.uncertain&&main[0]?.id==='xuewu'?['不吃麻辣烫呢？']:[]),
      ...(endOnly?['现在还能去哪吃饭？']:[]),
      '明早 7:00 有哪些食堂？','家园和农园午餐哪家收得晚？'
    ])].filter(s=>s.replace(/\s+/g,'')!==q).slice(0,3);
    return {answer,links:links.slice(0,4),followups,context:ctx,cards,
      evidence:[answer,...cards.map(c=>c.title+' '+c.detail+' '+c.tag)].join('\n')};
  }
  window.mealPlanner=mealPlanner;
  // 到达时段筛选与校园问答共享同一份开闭餐规则。
  window.mealWindows=windows;
})();
