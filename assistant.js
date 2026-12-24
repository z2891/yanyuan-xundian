// 对话只留在当前页面的内存中。站内模式不发送问题，也不读收藏或浏览历史。
(() => {
  'use strict';
  const examples=['周五晚 7 点，5 人讨论两小时，想用白板','晚上九点半下课，农园和家园选哪家？','图书馆印 12 页 A4 黑白，3 份多少钱？','二教能找到坐得下 40 人、排椅能挪的教室吗？','在图书馆先打印，再找个安静的地方自习','从一教出发，附近哪儿能打印？'];
  const icons=['chat','food','print','school','book','pin'];
  const modes={meals:'供餐时段对比',studyplan:'空间筛选',printplan:'文印估算',near:'图上位置对比',visit:'开放日核对',several:'安排顺序',compare:'地点对比'};
  let carousel=0;
  const safeLink=href=>/^#(?:place\/[\w-]+|assistant(?:\/[\w-]+)?|places|guides|map|search)(?:\?|$)/.test(href)||/^https:\/\/(?:[\w-]+\.)*pku\.edu\.cn\//i.test(href);
  const attr=href=>' href="'+escapeText(href)+'"'+(href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'');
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
          <p id="yy-access-help">使用腾讯云版的小组口令。在线提问会经本服务发往腾讯云，由 DeepSeek 分析。两版共用每天 30 次、每分钟 6 次的额度。</p>
          <form data-ask="unlock" aria-label="解锁在线问答" autocomplete="off">
            <input type="password" data-ask="pass" placeholder="输入小组口令" aria-label="小组口令" aria-describedby="yy-access-help yy-access-status" required disabled maxlength="128" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="go">
            <button type="submit" data-ask="verify">解锁</button>
          </form>
          <p role="status" id="yy-access-status" data-ask="hint"></p>
        </div>
      </div>
    </section>`;
  const reasons={
    day:'今日模型次数已用完',minute:'提问较多，请稍后再试',upstream:'在线服务暂时不可用',
    unavailable:'在线服务暂时不可用',context:'先前的条件较多，保留原有筛选',incomplete:'模型未完成回答',
    checked:'模型建议未通过资料核对',timeout:'在线请求超时',stopped:'已停止等待',scope:'',search:'未连接在线问答',locked:'口令已失效，请重新解锁'
  };
  const seconds=ms=>Math.max(0,ms/1000).toFixed(1)+' 秒';
  const onlineNow=()=>secure&&!!pass&&preference!=='local';
  function status(){
    if(!el('root'))return;
    el('mode').textContent=onlineNow()?'站内资料 + DeepSeek':'站内资料';
    el('note').textContent=!onlineNow()?'仅在本机查找，问题不会上传。':preference==='deep'?'校园问题由 DeepSeek 分析，请勿输入隐私。':'复杂问题由 DeepSeek 分析，请勿输入隐私。';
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
  function attribution(t){
    if(t.waiting)return '<div class="yy-attribution yy-working" role="status"><span>正在请求 DeepSeek 深度思考</span><time data-ask="timer" aria-hidden="true">'+seconds(performance.now()-t.start)+'</time></div>';
    const local=t.result.deliberate?'方案对比':modes[t.result.context?.topic]||'';
    const source=t.mode==='local'?(t.reason?'站内资料':'站内直查')+(local?' · '+local:''):'DeepSeek'+(t.thinking?' 深度思考':'')+(t.mode==='planned'?' · 需求解析':t.mode==='weighed'?' · 选择建议':t.mode==='clarify'?' · 补充条件':'');
    const timing=Number.isFinite(t.elapsedMs)?'<time>请求用时 '+seconds(t.elapsedMs)+'</time>':'';
    const reason=reasons[t.reason];
    return '<div class="yy-attribution"><span>'+escapeText(source)+'</span>'+timing+'</div>'+(reason?'<div class="yy-note">'+escapeText(reason)+'，以下为站内结果。</div>':'');
  }
  function line(t){
    const options=(t.result.cards||[]).filter(c=>c.title&&c.href&&safeLink(c.href)).slice(0,3);
    const tiles=options.map((c,index)=>{
      const extra=/^#place\/([\w-]+)/.exec(c.href);
      const map=extra&&window.YANYUAN_PLACE_METADATA?.mapPoints;
      const point=map&&(map[extra[1]]||map[window.YanAssistant.parent?.(extra[1])]);
      const sub=point?'<a class="yy-map" href="#map?focus='+extra[1]+'" aria-label="在校园图中查看'+escapeText(c.title)+'">'+window.YanAssistant.icon('pin')+'定位</a>':'';
      return '<div class="yy-rec"><a class="yy-open"'+attr(c.href)+'><div class="yy-choice"><strong>'+escapeText(c.title)+'</strong><span>'+escapeText(c.tag||'')+'</span></div><div class="yy-fact">'+escapeText(c.detail)+'</div></a>'+sub+'</div>';
    }).join('');
    const links=t.result.links.filter(l=>!options.some(c=>c.href===l.href)&&safeLink(l.href)).map(l=>{
      const ext=/^https:\/\/(?:[\w-]+\.)*pku\.edu\.cn\//i.test(l.href);
      if(!ext&&!l.href.startsWith('#'))return '';
      return '<a href="'+escapeText(l.href)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+escapeText(l.title)+(ext?'<span aria-label="校方网站"> ↗</span>':'')+'</a>';
    }).join('');
    const attributionRow=attribution(t);
    const question='<div class="yy-question">'+escapeText(t.q)+'</div>';
    let body='<p>'+escapeText(t.answer)+'</p>';
    if(t.waiting){
      const unknown=/没有查到可靠答案|没查到符合这组|馆内目录没有匹配/.test(t.result.answer);
      body=unknown?'':'<details class="yy-check"><summary>查看站内初筛结果</summary>'+body+'</details>';
    }else if(t.mode!=='local'&&t.result.answer!==t.answer&&!['planned','clarify'].includes(t.mode)){
      body+='<details class="yy-check"><summary>核对站内资料</summary><p>'+escapeText(t.result.answer)+'</p></details>';
    }
    return '<article class="yy-exchange">'+question+attributionRow+body+(tiles?'<div class="yy-results">'+tiles+'</div>':'')+'<div class="yy-refs">'+links+'</div></article>';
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
    const choices=last?[...last.result.followups]:examples.slice(carousel,carousel+3);
    if(last?.result.computed && !last.result.deliberate && (last.result.cards?.length||0)>1 && (onlineNow() || ['studyplan','meals','printplan'].includes(last.result.context?.topic)))choices.splice(1,0,'帮我权衡一下');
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
  async function send(text){
    const q=text.trim().slice(0,180);
    if(pending||!q)return;
    if((pass&&q.includes(pass))||/(?:\d[ -]?){8,}|sk-[\w-]{12,}|[\w.-]+@[\w.-]+\.[a-z]{2,}|密码是|验证码是|口令是/i.test(q)){el('input').setCustomValidity('请删除学号、联系方式或密钥后再提问');el('input').reportValidity();return}
    const input=el('input');
    input.value='';input.setCustomValidity('');draft='';resize(input);
    const online=onlineNow();
    const prior=turns.at(-1);
    // 切回在线模式后不向服务端传送仅站内的提问。
    const result=window.campusLookup(q,online&&!prior?.online?null:prior?.result);
    const route=window.campusLookup.route(q,result,online?preference:'local');
    const previous=[];
    for(const turn of [...turns].reverse()){
      if(!turn.online||previous.length===3)break;
      if(!turn.result.deliberate)previous.unshift(turn.resolved||turn.q);
    }
    const t={q,online,result,answer:result.answer,mode:'local',waiting:online&&route==='deep',start:performance.now()};
    turns.push(t);if(turns.length>12)turns.shift();
    if(!t.waiting){paint();return}
    const ctrl=new AbortController();
    pending=ctrl;paint();
    const timer=setTimeout(()=>ctrl.abort(),43000);
    t.tick=setInterval(()=>{
      const label=el('timer');
      if(label&&pending===ctrl)label.textContent=seconds(performance.now()-t.start);
    },200);
    try{
      const payload={question:q,previous,preference,match:result.answer.slice(0,180)};
      if(result.deliberate&&prior?.result&&!prior.result.deliberate)payload.from=prior.result.evidence.slice(0,260);
      const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','X-Yanyuan':'1','X-Campus-Pass':pass},body:JSON.stringify(payload),signal:ctrl.signal,credentials:'omit',cache:'no-store',redirect:'error'});
      if(ctrl!==pending)return;
      if(res.status===401){pass='';preference='auto';t.online=false;t.reason='locked';return}
      if(res.status===429){t.reason='minute';return}
      if(!res.ok)throw Error();
      const data=await res.json();
      if(ctrl!==pending)return;
      t.thinking=data.thinking===true;
      if((data.mode==='deepseek'||data.mode==='weighed') && typeof data.answer==='string'&&data.answer.trim()){
        t.answer=data.answer;t.mode=data.mode;
      }else if(data.mode==='planned'&&typeof data.resolved==='string'&&data.resolved.length<=180){
        t.resolved=data.resolved;
        t.result=window.campusLookup(t.resolved,prior?.online?prior.result:null);
        t.answer=t.result.answer;t.mode='planned';
      }else if(data.mode==='clarify'&&typeof data.answer==='string'){
        t.answer=data.answer;t.mode='clarify';
      }else t.reason=data.reason||'upstream';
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
  window.YanAssistant={tpl,mount,icon:()=>''};
})();
