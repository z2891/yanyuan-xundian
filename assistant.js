// 对话只留在当前页面的内存中。站内模式不发送问题，也不读收藏或浏览历史。
(() => {
  'use strict';
  const examples=['周五晚 7 点，5 人讨论两小时，想用白板','晚上九点半下课，农园和家园选哪家？','图书馆印 12 页 A4 黑白，3 份多少钱？','二教能找到坐得下 40 人、排椅能挪的教室吗？','在图书馆先打印，再找个安静的地方自习','从一教出发，附近哪儿能打印？'];
  const icons=['chat','food','print','school','book','pin'];
  const modes={journey:'行程安排',meals:'供餐时段对比',studyplan:'空间筛选',printplan:'文印估算',near:'图上位置对比',visit:'开放日核对',several:'安排顺序',compare:'地点对比'};
  let carousel=0;
  const safeLink=href=>typeof href==='string'&&href.length<=2048&&!/[\x00-\x1f\\]/.test(href)&&
    (/^#(?:place\/[\w-]+|assistant(?:\/[\w-]+)?|places|guides|map|search)(?:\?|$)/.test(href)||/^https:\/\/(?:[\w-]+\.)*pku\.edu\.cn\//i.test(href));
  const withOrigin=href=>/^#place\//.test(href)&&!/[?&]from=/.test(href)?href+(href.includes('?')?'&':'?')+'from=%23assistant':href;
  const attr=href=>' href="'+escapeText(withOrigin(href))+'"'+(/^https:/i.test(href)?' target="_blank" rel="noopener noreferrer"':'');
  const sensitive=text=>Boolean(pass&&text.includes(pass))||/(?:\d[ -]?){8,}|sk-[\w-]{12,}|[\w.-]+@[\w.-]+\.[a-z]{2,}|(?:密码|验证码|口令)\s*(?:是|[:：=])|[\x00-\x08\x0b-\x1f]/i.test(text);
  const clip=(s,n)=>s.slice(0,n).replace(/[\uD800-\uDBFF]$/,'');
  const endpoint=new URL('api/campus',location.href);
  // 仅随包服务会在首页声明接口。双击 HTML 或静态托管时，保留本机查询和腾讯云直达入口。
  const secure=!!document.querySelector('meta[name="campus-api"][content="same-origin"]') &&
    endpoint.origin===location.origin && (endpoint.protocol==='https:'||
    (endpoint.protocol==='http:'&&['127.0.0.1','localhost'].includes(endpoint.hostname)));
  let available=false, pass='', preference='auto', draft='', pending=null, turns=[], checking, verifying;
  const el=(key,root=document)=>root.querySelector('[data-ask="'+key+'"]');
  const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tpl=()=>`
    <section class="yy-chat" data-ask="root" aria-label="校园问答">
      <div class="yy-chat-head">
        <div class="yy-toolbar">
          <span class="yy-mode" data-ask="mode">站内资料</span>
          <button class="yy-clear" data-ask="clear" type="button" hidden>新对话</button>
        </div>
        <div class="yy-intro"><h2>问问燕园</h2><p>说说你的安排，我来帮你选。</p></div>
      </div>
      <div data-ask="log" role="log" aria-live="polite" aria-label="本次问答" tabindex="0" hidden></div>
      <div class="yy-compose">
        <div class="yy-try" data-ask="try"><b>试试这样问</b><button data-ask="more" type="button">换一组</button></div>
        <div class="yy-examples" data-ask="examples" aria-label="试试这些问题"></div>
        <form data-ask="form" autocomplete="off">
          <textarea aria-label="向校园助手提问" aria-describedby="yy-privacy" data-ask="input" maxlength="180" rows="1" placeholder="输入地点或问题" required enterkeyhint="send"></textarea>
          <button type="submit" data-ask="send">发送</button>
        </form>
        <div class="yy-method" role="group" aria-label="回答模式" data-ask="method" hidden>
          <button type="button" data-pref="auto" aria-pressed="true">自动</button>
          <button type="button" data-pref="deep" aria-pressed="false">深度思考</button>
          <button type="button" data-pref="local" aria-pressed="false">仅查站内</button>
        </div>
        <div class="yy-privacy">
          <span id="yy-privacy" data-ask="note"></span>
          <a class="yy-cloud-link" data-ask="cloud" href="https://1.15.222.64/yanyuan/#assistant" target="_blank" rel="noopener noreferrer">打开腾讯云助手 ↗</a>
          <button type="button" data-ask="access" aria-controls="yy-access" aria-expanded="false" hidden>解锁在线问答</button>
        </div>
        <div id="yy-access" data-ask="panel" hidden>
          <p id="yy-access-help">使用腾讯云版的小组口令。在线提问和最近三轮问答摘要会经本服务转给腾讯云，由 DeepSeek 分析。两版共用每天 30 次、每分钟 6 次的额度。</p>
          <form data-ask="unlock" aria-label="解锁在线问答" autocomplete="off">
            <input type="password" data-ask="pass" placeholder="输入小组口令" aria-label="小组口令" aria-describedby="yy-access-help yy-access-status" required disabled maxlength="128" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="go">
            <button type="submit" data-ask="verify">解锁</button>
          </form>
          <p role="status" id="yy-access-status" data-ask="hint"></p>
        </div>
      </div>
    </section>`;
  const reasons={
    day:'今天的 30 次在线额度已用完，北京时间零点恢复。',minute:'本分钟在线请求已满，下一分钟可再试。',attempts:'口令尝试过多，请等一分钟再解锁。',
    upstream:'暂时连不上在线助手，请稍后重试。',unavailable:'在线助手暂时不可用，请稍后重试。',
    context:'当前条件与上次的资料未能对应，请把关键条件放在一起再问。',incomplete:'在线回答未完成，可以把问题分成两步再试。',
    checked:'在线建议与校园记录有出入，请先核对下方资料。',unverified:'现有记录不足以核实在线建议。可以补充具体地点或时间，再查一次。',
    timeout:'等候超时，稍后可重试。',stopped:'已停止等待。',scope:'这个问题超出了现有校园资料的范围。',
    search:'这次无法连接站内索引，请刷新后重试。',locked:'口令已失效，请重新解锁。',invalid:'问题或上下文无法识别，请精简后再问。'
  };
  const seconds=ms=>Math.max(0,ms/1000).toFixed(1)+' 秒';
  const onlineNow=()=>secure&&!!pass&&preference!=='local';
  function status(){
    if(!el('root'))return;
    el('mode').textContent=pass?(preference==='local'?'仅查站内 · 在线已解锁':'在线已解锁 · DeepSeek'):'站内资料';
    el('note').textContent=!onlineNow()?'仅在本机查找，问题不会上传。':preference==='deep'?'每轮深度分析用 1 次额度，通常需要更久。':'每轮在线问答用 1 次额度，最多参考前三轮。';
    el('cloud').hidden=secure&&available;
    el('access').hidden=!secure||!available;
    el('access').textContent=pass?'退出在线问答':el('panel').hidden?'解锁在线问答':'收起';
    el('method').hidden=!pass;
    for(const b of el('method').querySelectorAll('button')){
      b.disabled=!!pending;b.setAttribute('aria-pressed',String(b.dataset.pref===preference));
    }
  }
  function panel(open){
    verifying?.abort();verifying=null;
    if(!el('root'))return;
    const field=el('pass');
    open=open&&secure&&available&&!pass;
    field.value='';field.disabled=!open;
    el('verify').disabled=!open;
    el('hint').textContent='';
    el('panel').hidden=!open;
    el('access').setAttribute('aria-expanded',String(open));
    status();
    if(open)field.focus();
  }
  function lock(){
    pass='';preference='auto';
    stopRequest();
    // 再次解锁后不带入上一次在线会话的内容。
    for(const t of turns)t.online=false;
    panel(false);
    paint(false);
  }
  async function unlock(event){
    event.preventDefault();
    if(!secure||!available||verifying||pass||el('panel').hidden)return;
    const field=el('pass'),value=field.value.trim(),hint=el('hint');
    field.value='';
    if(!/^[!-~]{1,128}$/.test(value)){
      hint.textContent='请检查小组口令。';field.focus();return;
    }
    const ctrl=verifying=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),7500);
    field.disabled=el('verify').disabled=true;
    hint.textContent='正在验证…';
    try{
      const res=await fetch(endpoint,{headers:{'X-Yanyuan':'1','X-Campus-Pass':value},cache:'no-store',redirect:'error',credentials:'omit',signal:ctrl.signal});
      const data=res.ok?await res.json():{};
      if(verifying!==ctrl||!field.isConnected)return;
      if(data.online===true&&data.authorized===true){
        pass=value;panel(false);paint(false);el('input').focus();return;
      }
      hint.textContent=res.status===401?'口令不正确，请重试。':res.status===429?'尝试过于频繁，请稍后再试。':'在线问答暂不可用，请稍后再试。';
    }catch{
      if(verifying===ctrl)hint.textContent='暂时无法验证口令，请稍后再试。';
    }finally{
      clearTimeout(timer);
      if(verifying===ctrl){
        verifying=null;field.disabled=el('verify').disabled=false;
        if(field.isConnected)field.focus();
      }
    }
  }
  const isHelp=t=>t?.result?.context?.topic==='help';
  const noMatch=t=>/没有查到可靠答案|没查到符合这组|馆内目录没有匹配/.test(t.result.answer);
  function attribution(t){
    if(t.waiting)return '<div class="yy-attribution yy-working" role="status"><span>'+(t.deep?'DeepSeek 正在深入分析':'正在查询校园资料并整理建议')+'</span><time data-ask="timer" aria-hidden="true">'+seconds(performance.now()-t.start)+'</time></div>';
    const local=t.result.deliberate?'方案对比':modes[t.result.context?.topic]||'';
    if(t.mode==='local'){
      const source=isHelp(t)?'使用帮助':t.reason?(noMatch(t)?'在线问答提示':'本次使用站内资料'):'站内直查'+(local?' · '+local:'');
      const reason=reasons[t.reason];
      return '<div class="yy-attribution">'+source+'</div>'+(reason?'<div class="yy-note">'+escapeText(reason)+'</div>':'');
    }
    const label=t.mode==='clarify'?'确认需求':t.mode==='planned'?'需求解析':t.mode==='weighed'?'方案比较':t.thinking&&t.deep?'深度思考':'在线回答';
    return '<div class="yy-attribution"><span>DeepSeek · '+label+'</span><time>用时 '+seconds(t.elapsedMs)+'</time></div>';
  }
  const validItem=c=>c&&typeof c.title==='string'&&!!c.title.trim()&&safeLink(c.href);
  function line(t){
    const question='<div class="yy-question">'+escapeText(t.q)+'</div>';
    const head='<article class="yy-exchange">'+question+attribution(t);
    if(t.waiting)return head+'</article>';
    const view=t.view||t.result;
    const options=isHelp(t)||t.mode==='clarify'?[]:(view.cards||[]).filter(validItem).slice(0,3);
    const tiles=options.map(c=>{
      const extra=/^#place\/([\w-]+)/.exec(c.href);
      const map=extra&&window.YANYUAN_PLACE_METADATA?.mapPoints;
      const point=map&&(map[extra[1]]||map[window.YanAssistant.parent?.(extra[1])]);
      const args=new URLSearchParams(c.href.split('?')[1]||'');
      const focus=new URLSearchParams({focus:extra?.[1]||''});
      for(const key of ['room','floor','spot'])if(args.get(key))focus.set(key,args.get(key));
      const sub=point?'<a class="yy-map" href="#map?'+escapeText(focus.toString())+'" aria-label="在校园图中查看'+escapeText(c.title)+'">'+window.YanAssistant.icon('pin')+'定位</a>':'';
      return '<div class="yy-rec"><a class="yy-open"'+attr(c.href)+'><div class="yy-choice"><strong>'+escapeText(c.title)+'</strong><span>'+escapeText(c.tag||'')+'</span></div><div class="yy-fact">'+escapeText(c.detail)+'</div></a>'+sub+'</div>';
    }).join('');
    const links=(view.links||[]).filter(l=>validItem(l)&&!options.some(c=>c.href===l.href)).slice(0,4).map(l=>{
      const ext=/^https:/i.test(l.href);
      return '<a'+attr(l.href)+'>'+escapeText(l.title)+(ext?'<span aria-label="校方网站"> ↗</span>':'')+'</a>';
    }).join('');
    const body=t.reason&&noMatch(t)?'可以告诉我你从哪儿出发、想办什么事，或直接输入地点名称查找。':t.answer;
    const journey=window.YanAssistant.journeyView?.(view.journey||t.result.journey)||'';
    return head+'<p>'+escapeText(body)+'</p>'+journey+(tiles?'<div class="yy-results">'+tiles+'</div>':'')+'<div class="yy-refs">'+links+(window.YanAssistant.refine?.(t.result)||'')+'<button type="button" data-yy-copy>复制回答</button></div></article>';
  }
  function paint(scroll=true){
    const root=el('root');if(!root)return;
    const log=el('log'),last=turns.at(-1),field=el('input');
    const oldY=log.scrollTop;
    root.classList.toggle('engaged',!!last);
    el('clear').hidden=!last;
    log.hidden=!last;
    log.innerHTML=turns.map(line).join('');
    el('try').hidden=!!last;
    const choices=last?[...((last.view||last.result).followups||[])]:examples.slice(carousel,carousel+3);
    if(last?.result.computed && !last.view && !isHelp(last) && !last.result.deliberate && (last.result.cards?.length||0)>1 && (onlineNow() || ['studyplan','meals','printplan'].includes(last.result.context?.topic)))choices.splice(1,0,'帮我权衡一下');
    if(last&&choices.length>3)choices.length=3;
    el('examples').innerHTML=choices.map((q,i)=>'<button type="button" data-prompt="'+escapeText(q)+'">'+(last?'':window.YanAssistant.icon(icons[carousel+i]))+'<span>'+escapeText(q)+'</span></button>').join('');
    el('examples').hidden=!!pending||!choices.length;
    field.placeholder=last?'继续提问':'输入地点或问题';
    el('send').textContent=pending?'停止':'发送';
    el('send').type=pending?'button':'submit';
    status();
    if(last){
      const lastEntry=log.lastElementChild;
      log.scrollTop=scroll?Math.max(0,lastEntry.getBoundingClientRect().top-log.getBoundingClientRect().top+log.scrollTop-12):oldY;
      if(scroll && root.getBoundingClientRect().top<0)root.scrollIntoView({block:'nearest'});
    }
  }
  function resize(field){field.style.height='auto';field.style.height=Math.min(124,field.scrollHeight)+'px'}
  function stopRequest(){
    if(pending){pending.abort();pending=null;const last=turns.at(-1);last.waiting=false;last.reason='stopped';last.elapsedMs=performance.now()-last.start;clearInterval(last.tick);}
  }
  function cancel(clear=false){
    stopRequest();
    if(clear){turns=[];draft='';el('input').value='';el('input').setCustomValidity('');resize(el('input'))}
    paint();el('input').focus({preventScroll:true});
  }
  // 只传本次解锁期间真实的在线问答。使用帮助不打断任务，站内提问、未完成的回复不转发。
  function conversation(q){
    const data={agent:2,question:q,previous:[],replies:[],preference};
    const encoder=new TextEncoder();
    for(let i=turns.length-1;i>=0&&data.previous.length<3;i--){
      const turn=turns[i];
      if(isHelp(turn))continue;
      if(!turn.online||turn.mode==='local'||turn.reason||sensitive(turn.q))break;
      const summary=clip(turn.answer.replace(/\s+/g,' ').trim(),150);
      if(!summary||sensitive(turn.answer))break;
      data.previous.unshift(turn.q);
      data.replies.unshift(summary);
      if(encoder.encode(JSON.stringify(data)).length>4096){
        data.previous.shift();data.replies.shift();break;
      }
    }
    return data;
  }
  function serverView(data){
    const followups=Array.isArray(data.followups)?data.followups.filter(x=>typeof x==='string'&&x.trim()&&x.length<=180&&!sensitive(x)):[];
    return {
      journey:data.journey,
      cards:Array.isArray(data.cards)&&data.mode!=='clarify'?data.cards.filter(validItem).slice(0,3):[],
      links:Array.isArray(data.links)&&data.mode!=='clarify'?data.links.filter(validItem).slice(0,4):[],
      followups:[...new Set(followups.map(x=>x.trim()))].slice(0,3)
    };
  }
  async function send(text){
    const q=clip(text.trim(),180);
    if(pending||!q)return;
    const input=el('input');
    if(sensitive(q)){input.setCustomValidity('请删除学号、联系方式或密钥后再提问');input.reportValidity();return}
    input.value='';input.setCustomValidity('');draft='';resize(input);
    const online=onlineNow();
    const prior=[...turns].reverse().find(turn=>!isHelp(turn));
    const result=window.campusLookup(q,online&&!prior?.online?null:prior?.result);
    const route=window.campusLookup.route(q,result,online?preference:'local',2);
    const waiting=online&&result.context?.topic!=='help'&&(route==='deep'||route==='agent');
    const payload=waiting?conversation(q):null;
    const t={q,online:waiting,result,answer:result.answer,mode:'local',waiting,deep:preference==='deep',start:performance.now()};
    turns.push(t);if(turns.length>12)turns.shift();
    if(!waiting){paint();return}
    const ctrl=new AbortController();
    pending=ctrl;paint();
    const timer=setTimeout(()=>ctrl.abort(),43000);
    t.tick=setInterval(()=>{
      const label=el('timer');
      if(label&&pending===ctrl)label.textContent=seconds(performance.now()-t.start);
    },200);
    try{
      const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','X-Yanyuan':'1','X-Campus-Pass':pass},body:JSON.stringify(payload),signal:ctrl.signal,credentials:'omit',cache:'no-store',redirect:'error'});
      if(ctrl!==pending)return;
      if(res.status===401){pass='';preference='auto';t.online=false;t.reason='locked';return}
      const data=await res.json();
      if(ctrl!==pending)return;
      if(res.status===429){t.reason=['day','attempts'].includes(data.reason)?data.reason:'minute';return}
      if(!res.ok){t.reason=Object.hasOwn(reasons,data.reason)?data.reason:'upstream';return}
      t.thinking=data.thinking===true;
      if(['agent','clarify','deepseek','weighed'].includes(data.mode)&&typeof data.answer==='string'&&data.answer.trim()){
        t.answer=data.answer.trim();t.mode=data.mode;t.view=serverView(data);
      }else if(data.mode==='planned'&&typeof data.resolved==='string'&&data.resolved.length<=180){
        t.result=window.campusLookup(data.resolved,prior?.online?prior.result:null);
        t.answer=t.result.answer;t.mode='planned';
      }else if(data.mode==='local'&&data.reason==='computed'){
        if(typeof data.answer==='string'&&data.answer.trim()){t.answer=data.answer;t.view=serverView(data)}
      }else t.reason=Object.hasOwn(reasons,data.reason)?data.reason:'unverified';
    }catch{if(pending===ctrl)t.reason=ctrl.signal.aborted?'timeout':'upstream'}
    finally{
      clearTimeout(timer);clearInterval(t.tick);
      if(pending===ctrl){t.elapsedMs=performance.now()-t.start;pending=null;t.waiting=false;paint()}
    }
  }
  function mount(){
    const root=el('root');if(!root)return;
    panel(false);
    el('access').onclick=()=>{
      if(pass){lock();return}
      panel(el('panel').hidden);
    };
    el('panel').onkeydown=e=>{
      if(e.key==='Escape'){e.preventDefault();panel(false);el('access').focus()}
    };
    el('unlock').addEventListener('submit',unlock);
    const input=el('input');
    input.value=draft;resize(input);
    el('log').addEventListener('click',async event=>{
      const button=event.target.closest('[data-yy-copy]');
      if(!button)return;
      const article=button.closest('article');
      const text=[article.querySelector('p').textContent,...Array.from(article.querySelectorAll('.yy-open'),node=>node.querySelector('strong').textContent+' · '+node.querySelector('.yy-fact').textContent)].join('\n');
      try{
        await navigator.clipboard.writeText(text);
        button.textContent='已复制';
      }catch{
        const selection=window.getSelection(),range=document.createRange();
        range.selectNodeContents(article.querySelector('p'));
        const last=article.querySelector('.yy-results');
        if(last)range.setEndAfter(last);
        selection.removeAllRanges();selection.addRange(range);
        button.textContent='已选中，请手动复制';
      }
      setTimeout(()=>{button.textContent='复制回答'},2500);
    });
    input.addEventListener('input',()=>{input.setCustomValidity('');draft=input.value;resize(input)});
    input.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){
        e.preventDefault();if(!pending)send(input.value);
      }
    });
    el('form').addEventListener('submit',e=>{e.preventDefault();send(input.value)});
    el('send').addEventListener('click',e=>{if(pending){e.preventDefault();cancel()}});
    el('examples').addEventListener('click',e=>{const b=e.target.closest('[data-prompt]');if(b)send(b.dataset.prompt)});
    el('clear').onclick=()=>cancel(true);
    el('more').onclick=()=>{carousel=carousel===0?3:0;paint()};
    el('method').onclick=e=>{
      const choice=e.target.closest('[data-pref]');
      if(!choice||pending||!pass)return;
      preference=choice.dataset.pref;
      status();
    };
    paint();
    if(secure&&!checking&&!pass){
      const probe=new AbortController(),timer=setTimeout(()=>probe.abort(),6000);
      checking=fetch(endpoint,{headers:{'X-Yanyuan':'1'},cache:'no-store',redirect:'error',credentials:'omit',signal:probe.signal}).then(r=>r.ok?r.json():{}).then(v=>{available=v.online===true;status()}).catch(()=>{available=false;status()}).finally(()=>{clearTimeout(timer);checking=null});
    }
  }
  window.addEventListener('pagehide',lock);
  function compose(text){
    if(draft.trim()&&draft!==text&&!window.confirm('要用这条提问替换尚未发送的草稿吗？'))return false;
    draft=clip(text,180);
    return true;
  }
  window.YanAssistant={tpl,mount,compose,icon:()=>''};
})();
