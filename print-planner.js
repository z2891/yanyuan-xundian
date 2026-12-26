/* 从图书馆公开价目按计费页估算。单价、设备和楼层来自站内同一条记录。 */
(() => {
  'use strict';
  const money = cents => (cents/100).toFixed(2).replace(/\.?0+$/,'');
  const amount = /(?:价格|费用|收费|价钱|成本|总价|多少钱|多少元|多少块|几块|几元|几毛|要多少|花多少|花费|预算|算钱|估价|算一下|贵不贵|便宜|省钱|够吗|\d+(?:\.\d+)?(?:元|块))/;
  const work = /打印|复印|印刷|文印|黑白|彩打|彩印|彩色|双面|单面|[打印]\d+[份页张]|[打印]a[34]/;
  const switchTo = /换成|改成|改为|换到|改到|还是|改用|换用|如果|改打|换个|那|再算|只要|只印|全用|全部|都用|都打|全打|全彩/;
  const pageWord = /\d+[页张份面]/;
  function chinese(s){
    const digits='零一二三四五六七八九';
    let total=0,n=0;
    for(const char of s.replace(/[〇两]/g,x=>x==='两'?'二':'零')){
      if(digits.includes(char)) n=n*10+digits.indexOf(char);
      else {total+=(n||1)*({十:10,百:100,千:1000}[char]);n=0}
    }
    return total+n;
  }
  function normalize(input){
    return String(input).normalize('NFKC').toLowerCase().replace(/\s+/g,'')
      .replace(/[一二两三四五六七八九十百千零〇]+(?=[页张份元块面位]|个?人|[名位个]?(?:同学|学生|组员))/g,s=>chinese(s))
      .replace(/a([34])(?=\d)/g,'a$1·').replace(/页纸/g,'页');
  }
  function ratesFrom(lib){
    const rates={};
    for(const m of lib.note.matchAll(/(A[34])\s*黑白\s*([\d.]+)\s*元[、，,]\s*彩色\s*([\d.]+)\s*元/g)){
      rates[m[1]]={B:Math.round(+m[2]*100),C:Math.round(+m[3]*100)};
    }
    return rates.A3?.C && rates.A4?.B ? rates : null;
  }
  function outside(api,q,prev){
    const services=api.realPlaces.filter(p=>p.subcategory==='print'&&p.id!=='library-print');
    const name=q.replace(/二十九(?:号)?楼|29号楼/g,'29楼');
    const hit=services.find(p=>name.includes(p.name.replace(/自助(?:文印|打印)点|地下图文服务/g,''))) ||
      (/新太阳/.test(name)&&api.byId.get('new-sun-print')) ||
      services.find(p=>[p.area,p.address.split(' · ')[0],...p.aliases]
      .filter(t=>t&&t.length>=2&&!/打印|印刷|黑白|彩色|图文|复印|^中文$|^哲学$|^历史$|^艺术$|^教育$|^图书馆$|^生活区$/.test(t))
      .some(t=>name.includes(t.replace(/\s+/g,'')))) || (/29楼/.test(name)&&api.byId.get('print-29'));
    if(hit)return hit;
    if(/打印店|复印店|校外|文印店|打印铺|院系|分馆|校门|宿舍|教学楼|[一二三四理]教|文史楼|王克桢楼|北大书店|理科[一二三四五]号楼|文印社|图文店|打印社|打印服务中心|食堂|学院|学生中心/.test(q))return true;
    if(/图书馆|总馆|阳光大厅|西区409|西区201/.test(q))return false;
    if(/(?:[五六七八九十5-9]|\d{2,}|[\u4e00-\u9fff]{2,}号)楼|大学城|校内店/.test(q))return true;
    if(prev?.topic==='print'||prev?.topic==='printplan'){
      if(prev.id && prev.id!=='library-print')return api.byId.get(prev.id)||true;
      if(prev.other)return true;
    }
    return false;
  }
  // 按颜色与页数相对次序识别“黑白 8 页，彩色 2 页”以及“8 页黑白，2 页彩印”。
  function parsePages(s,prev){
    const code=s.replace(/黑白|灰度|黑色/g,'B').replace(/彩色|彩打|彩印|全彩|彩的/g,'C').replace(/共(?:计)?(\d+)页/g,'共$1页');
    const pages=[...code.matchAll(/(\d+)(页|张|面)/g)];
    const colors=[...code.matchAll(/[BC]/g)];
    const color=colors.at(-1)?.[0]||prev.color||'';
    const unit=pages[0]?.[2]||prev.unit||'页';
    let total=pages.length?+pages[0][1]:prev.total||0;
    const clear=pages.length>0||colors.length>0;
    let mix=clear?null:prev.mix;
    const limited=prev.total&&/(?:每份|每1份|每本|每份里)(?:只要|只需|只留|只保留|只有|仅有|仅需|改为|改成|改成只要)(?:\d+页(?:用|要|是|为|打|印)*[BC]|[BC]\d+页)/.test(code);
    const subset=limited||/其中|里面|其余|剩下|余下|另外的|剩余|(?:每份|每一份|每本|每份里)有\d+[页张面]|其他(?:页|都|还是|照旧|不变)|其它(?:页|都|还是|照旧|不变)/.test(s);
    const partial=subset||pages.length===2&&/(?:总共|一共|总计|共计|合计|共)\d+页/.test(s);
    if(pages.some(m=>+m[1]<1||+m[1]>100000) || /(?:\d+\.|[-−])\d+[页张份面]/.test(s))return {error:'页数和份数请用正整数填写。'};
    if(pages.length===1 && !prev.total && partial)return {error:'请告诉我每份的总页数，以及其中有几页彩印。'};
    if(/第\d+页|\d+至\d+页|\d+[~–—]\d+页/.test(s))return {error:'请把要打印的页码范围换成页数，例如“黑白 8 页，彩色 2 页”。'};
    if(pages.length>2 || new Set(pages.map(m=>m[2])).size>1)return {error:'请把每份的黑白页数和彩色页数分别加总，例如“黑白 8 页，彩色 2 页”。'};
    if((pages.length===2&&partial)||(pages.length===1&&prev.total&&subset)){
      const sumLast=pages.length===2&&/(?:总共|一共|总计|共计|合计|共)\d+页/.test(s.slice(s.indexOf('页')+1));
      const minor=sumLast?pages[0]:pages.at(-1), count=+minor[1];
      if(pages.length===1)total=prev.total;
      else if(sumLast)total=+pages[1][1];
      const note=code.split(/其中|另外的/).at(-1).split(/其余|剩下|其他|余下|剩余/)[0];
      const tag=note.match(/[BC]/g)?.at(-1)||colors[0]?.[0];
      if(!tag||total<count)return {error:'请核对总页数与其中的彩色页数。'};
      mix={B:tag==='B'?count:total-count,C:tag==='C'?count:total-count};
    } else if(pages.length===2){
      if(colors.length!==2||colors[0][0]===colors[1][0])return {error:'请分别说明每份有几页黑白、几页彩色，例如“黑白 8 页，彩色 2 页”。'};
      mix={[colors[0][0]]:+pages[0][1],[colors[1][0]]:+pages[1][1]};
      total=mix.B+mix.C;
    } else if(colors.length>=2&&colors[0][0]!==colors.at(-1)[0]){
      if(/各/.test(s)&&total){mix={B:total,C:total};total*=2}
      else if(!switchTo.test(s))return {total,unit,color:'',mix:null};
    }
    return {total,unit,color:mix?'':color,mix};
  }
  // 分开保存人数和每人份数。后续只改纸型、颜色时不再乘一次人数。
  const peopleWord=/(\d+)(?:个?人|[个名位]?(?:同学|学生|组员)|位(?=每|各|都|[，,]))/;
  const eachWord=/每(?:个|位|名)?(?:人|同学|学生|组员)|人均|(?<!\d)1人(?=(?:各|要|打|印)*\d+份)|各(?:自)?(?=(?:要|打|印|复印|拿|需要)*\d+份)/;
  function quantity(q,prev){
    const each=eachWord.exec(q);
    const peopleText=q.replace(/(?<!\d)1人(?=(?:各|要|打|印)*\d+份)/g,'每人');
    const head=peopleWord.exec(peopleText);
    const people=head?+head[1]:prev.people;
    // “每人两份，一份 12 页”中第二个“一份”描述页数。
    const counts=[...q.matchAll(/(\d+)份/g)].filter((m,i)=>!i||m[1]!=='1'||!/^\d+页/.test(q.slice(m.index+m[0].length))||/共计?$/.test(q.slice(0,m.index)));
    const writtenTotal=counts.find(m=>/(?:共计?|合计|总计|总数|一起|合起来|全部)(?:要|需|是|为|印|打|复印|改成)*$/.test(q.slice(0,m.index)));
    const eachCount=each&&counts.find(m=>m!==writtenTotal&&m.index>=each.index&&
      !/[，,。；;]/.test(q.slice(each.index,m.index)));
    const distributed=eachCount || (each&&!counts.length&&/\d+页/.test(q)&&!/(?:均|每人)(?:预算|多少钱|要付|花费)/.test(q));
    const per=eachCount?+eachCount[1]:distributed?1:!counts.length?prev.per:undefined;
    const explicit=writtenTotal||counts.find(m=>m!==eachCount);
    const valid=n=>Number.isInteger(n)&&n>=1&&n<=10000;
    if((people!=null&&!valid(people))||counts.some(m=>!valid(+m[1]))||/(?:\d+\.|[-−])\d+个?人/.test(q))
      return {error:'人数和份数请用正整数填写。'};
    if(counts.length>Number(!!eachCount)+Number(!!explicit))
      return {people,error:'请确认所有人加起来一共要印几份。'};
    if(per&&people&&explicit&&per*people!==+explicit[1])
      return {people,error:people+' 人每人 '+per+' 份是 '+people*per+' 份，和总数 '+explicit[1]+' 份不一致。请确认总份数。'};
    if(per&&!people&&!explicit)return {per,error:'每人印 '+per+' 份，一共几个人？'};
    const copies=explicit?+explicit[1]:per?people*per:prev.copies||1;
    if(!valid(copies))return {error:'请核对总份数后再试。'};
    return {people,per:people?per:undefined,copies};
  }
  function printPlanner(api,question,previous){
    const q=normalize(question), old=previous?.context||previous||{};
    const related=['printplan','print'].includes(old.topic);
    const sizing=/a[34]/.test(q), compute=amount.test(q)||pageWord.test(q);
    const groupChange=old.topic==='printplan'&&peopleWord.test(q)&&
      !/讨论|自习|餐厅|小组作业|羽毛球|教室|开会|场馆|座位|预订|预约|研讨|聚餐|晚饭/.test(q);
    const modify=related && (compute||sizing||groupChange||/黑白|彩色|双面|单面|彩印|全彩|改彩打|改成彩打/.test(q));
    const fresh=(work.test(q)||sizing||/图书馆.{0,5}印|\d+页.{0,4}印/.test(q))&&compute;
    if(!fresh&&!modify)return null;
    if(!work.test(q)&&!sizing&&/吃饭|餐厅|食堂|校园卡|超市|门票|羽毛球|游泳|运动|场地|讨论|研讨|座位|论文多少|照片|拍照|自习|电影票|住房|快递/.test(q))return null;
    if(/^(?:a4|a3)?彩色打印机|彩色打印机在哪|双面打印机在哪/.test(q)&&!compute)return null;
    if(/在读证明|在学证明|学籍证明|成绩单|学历证明|毕业证明|证明自助/.test(q))return null;
    const lib=api.byId.get('library-print'),guide=api.byGuideId.get('guide-04');
    const rates=lib&&ratesFrom(lib);
    if(!rates)return null;
    const prev=related?old:{};
    const away=outside(api,q,prev);
    const budgetMatch=q.match(/(\d+(?:\.\d{1,2})?)(?:元|块)/)||q.match(/(?:预算|手上有|只有|还剩|不超过|不超|最多)(\d+(?:\.\d{1,2})?)(?![\d份页张个名人位])/);
    const {people,per,copies,error:qtyError}=quantity(q,prev);
    const perBudget=budgetMatch?/(?:每人|人均)(?:预算|有|只有|剩|最多|不超过|不超)*\d/.test(q)?Math.round(+budgetMatch[1]*100):undefined:prev.perBudget;
    const budget=perBudget!=null&&people?perBudget*people:budgetMatch?Math.round(Number(budgetMatch[1])*100):prev.budget;
    const paper=sizing?q.match(/a[34]/)[0].toUpperCase():prev.paper||'';
    const double=/双面|正反/.test(q)?true:/单面/.test(q)?false:prev.double;
    const pages=parsePages(q,prev);
    const floorNum=q.match(/([一二三四1-4])(?:楼|层|f)/)?.[1];
    const level=/409(?!\d|页|份|张)/.test(q)?'4F':/201(?!\d|页|份|张)/.test(q)?'2F':/阳光大厅|古籍阅览室/.test(q)?'1F':floorNum?(Number(floorNum)||'〇一二三四'.indexOf(floorNum))+'F':prev.floor;
    const context={topic:'printplan',id:away?away.id||'':lib.id,other:!!away,paper,copies,people,per,budget,perBudget,double,floor:level||'',...pages};
    const links=[], cards=[];
    const finish=(answer,followups)=>{
      const evidence=[answer,...cards.map(c=>c.title+'，'+c.detail),away?'':lib.note].filter(Boolean).join('\n');
      return {answer,links,cards,context,evidence,followups:followups.slice(0,3)};
    };
    if(away){
      if(away.id){
        const href=api.hrefFor('place/'+away.id,{from:'#assistant'});
        cards.push({title:away.name,detail:away.address+(away.verified==='pending'?'，待现场核实':''),href,tag:'核实价格'});
        links.push({title:'查看地点',href});
      }
      links.push({title:'全部文印点',href:'#places?category=service&subcategory=print'});
      return finish((away.name||'该地点')+'的文印收费还未核实，请在下单前核对设备或店内报价。也可以改用图书馆总馆的价目估算。',['改在图书馆打印多少钱？']);
    }
    const {color,mix,unit,total}=pages;
    const colorNeeded=mix?.C>0||color==='C';
    const useFloor=lib.floors.find(f=>f.level===level)||lib.floors[0];
    const spot=useFloor.items.find(x=>q.includes('东区')&&x.location.startsWith('东区')||q.includes('西区')&&x.location.startsWith('西区')||q.includes('古籍阅览室')&&x.location==='古籍阅览室') || useFloor.items.find(x=>x.location===prev.spot) || useFloor.items[0];
    context.spot=spot.location;
    const href=api.hrefFor('place/'+lib.id,{from:'#assistant',floor:useFloor.level,spot:spot.location});
    const primary=api.hrefFor('place/'+lib.id,{from:'#assistant',floor:'1F',spot:'阳光大厅'});
    const location={title:'图书馆'+useFloor.name+' · '+spot.location,detail:spot.note+'。用校园卡取件。',href,tag:'打印点'};
    if(level&&level!=='1F'&&!colorNeeded)location.detail=spot.note+'。找黑白机可去一层阳光大厅。';
    links.push({title:guide.title,href:guide.url});
    if(level&&level!=='1F'&&!colorNeeded)links.push({title:'查看一层黑白机',href:primary});
    const sample=['A4 黑白 12 页，3 份','A4 彩色 5 页','A3 黑白 10 页'];
    const clarify=(msg,custom=sample)=>{cards.push(location);return finish(msg,custom)};
    if(qtyError)return clarify(qtyError,per&&!people?['3 个人','5 个人','6 个人']:['合计 1 份','合计 3 份','合计 5 份']);
    if(perBudget!=null&&!people)return clarify('每人预算 '+money(perBudget)+' 元，一共有几个人？',['3 个人','5 个人','6 个人']);
    if(pages.error||budget>1000000000)return clarify(pages.error||'请核对预算后再试。');
    if(/(?:a[01256789]|b\d|相纸|海报|装订|覆膜|缩印|拼版|合印|每张\d+页|一张\d+页)/.test(q))
      return clarify('图书馆价目只列出 A4、A3 的黑白和彩色单页费用。特殊纸张、排版和附加服务请先核对实际报价。');
    if(/a3/.test(q)&&/a4/.test(q))return clarify('请把 A3 和 A4 分开估算，分别告诉我每种纸型的黑白页数与彩色页数。');
    if(total&&double&&unit==='张'){
      const shared=paper+(color==='B'?'黑白':color==='C'?'彩色':'');
      return clarify('图书馆按打印页计价。你说的 '+total+' 张是原文 '+total+' 页，还是 '+total+' 张纸正反都印满、共 '+2*total+' 页？',
        [shared+'原文 '+total+' 页双面',shared+'共 '+2*total+' 页双面']);
    }
    const kind=color==='B'?'黑白':color==='C'?'彩色':'';
    if(!total || (budget!=null && /能[印打]|最多|几页|多少页|印多少|可[印打]/.test(q)&&!pageWord.test(q))) {
      if(paper&&kind&&budget!=null){
        const unitPrice=rates[paper][color],cap=Math.floor(budget/(unitPrice*copies));
        return clarify('图书馆 '+paper+' '+kind+'每页 '+money(unitPrice)+' 元。预算 '+money(budget)+' 元，印 '+copies+' 份，每份最多 '+cap+' 页。实际以设备显示为准。',['换成'+(color==='B'?'彩色':'黑白')+'呢？','改为 2 份呢？']);
      }
      const intro=paper&&kind?paper+' '+kind+'每页 '+money(rates[paper][color])+' 元。':lib.note;
      return clarify('图书馆'+(paper&&kind?' ':'每页参考价为 ')+intro.replace(/.*每页参考价为 /,'')+'每份要印几页？'+(!paper||!kind?'也请说明纸型和颜色。':''),paper&&kind?['每份 10 页','每份 20 页','每份 30 页']:sample);
    }
    const n=total*copies;
    const fee=paperType=>mix?(mix.B*rates[paperType].B+mix.C*rates[paperType].C)*copies:n*rates[paperType][color];
    const budgetText=sum=>budget==null?'':(perBudget!=null?'总':'')+(budget===sum?'预算刚好够。':budget>sum?'预算够，还剩 '+money(budget-sum)+' 元。':'预算还差 '+money(sum-budget)+' 元。');
    if(!kind&&!mix){
      const key=paper||'A4';
      const detail='按图书馆 '+key+' 参考价，'+n+' 页黑白约 '+money(n*rates[key].B)+' 元，彩色约 '+money(n*rates[key].C)+' 元。';
      return clarify(detail+'你要印'+(paper?'黑白还是彩色':'哪种纸型、哪种颜色')+'？',
        [key+' 黑白',key+' 彩色',paper?'其中 1 页彩色，其余黑白':'A3 黑白']);
    }
    if(!paper)return clarify('图书馆'+(mix?'混合打印':kind+'打印')+'共 '+n+' 页，A4 约 '+money(fee('A4'))+' 元，A3 约 '+money(fee('A3'))+' 元。你要印哪种纸型？',['用 A4','改成 A3']);
    const price=rates[paper],sum=fee(paper);
    context.cost=sum;
    const diff=prev.cost==null?0:sum-prev.cost;
    const delta=diff?'比上次'+(diff>0?'多':'少')+' '+money(Math.abs(diff))+' 元。':'';
    const lines=mix?'黑白 '+mix.B+' 页 × '+money(price.B)+' 元 + 彩色 '+mix.C+' 页 × '+money(price.C)+' 元':total+' 页 × '+money(price[color])+' 元';
    const formula=(copies>1?'（'+lines+'）× '+copies+' 份':lines)+' = '+money(sum)+' 元';
    const paperText=double?'双面每份约用 '+Math.ceil(total/2)+' 张纸，按 '+total+' 页计费。':unit==='张'?'按每张印一面估算。':'';
    const compare=(colorNeeded&&budget!=null&&sum>budget)?'全改黑白约 '+money(n*price.B)+' 元。':'';
    cards.push({title:paper+' '+(mix?'混合文印':kind)+' · 共 '+n+' 页',detail:formula,tag:'计价明细',href:guide.url},location);
    const quantityText=per?people+' 人每人 '+per+' 份，共 '+copies+' 份，每份 '+total+' 页':total+' 页印 '+copies+' 份';
    const settings=mix?.B&&mix?.C?'请把黑白页和彩色页分开提交，分别选择打印模式。整份选彩色时，黑白页也按彩色收费。':'';
    const answer='图书馆 '+paper+' '+(mix?'混合文印':kind)+'，'+quantityText+'，参考价 '+money(sum)+' 元。'+delta+(per&&people>1?'每人 '+money(sum/people)+' 元。':'')+budgetText(sum)+compare+paperText+settings+'实际以设备显示为准。';
    return finish(answer,[color==='B'?'改成彩色呢？':'全改成黑白呢？','换成 '+(paper==='A4'?'A3':'A4')+' 呢？','怎么提交文件？']);
  }
  window.printRates=ratesFrom;
  window.printPlanner=printPlanner;
})();
