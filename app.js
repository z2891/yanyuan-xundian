/* 燕园寻点：地点与服务搜索、浏览、楼层索引和本地收藏。 */
(() => {
'use strict';
const $ = (s,root=document) => root.querySelector(s);
const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
 chat:'<path d="M20 11a8 8 0 0 1-8 8H5l1.7-3.4A8 8 0 1 1 20 11Z"/><path d="M9 11h.01m3 0h.01m3 0h.01" stroke-width="2.5"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5Z"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 book:'<path d="M12 6C9 3 4 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
 school:'<path d="M3 20h18M5 20V8l7-5 7 5v12M9 20v-5h6v5M8 9h1m6 0h1M8 12h1m6 0h1"/>',
 food:'<path d="M5 3v6c0 3 5 3 5 0V3M7.5 3v18M17 3c-4 5-4 10 1 10V3h-1Zm1 10v8"/>',
 sport:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.7 5.7c7 2 10 6 12.6 12.6M18.3 5.7c-7 2-10 6-12.6 12.6"/>',
 shop:'<path d="m4 9 2-6h12l2 6M4 9v11h16V9M3 9h18M8 20v-7h5v7m3-7h1"/>',
 grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
 heart:'<path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1s-1 7 1 9l7 7 7-7c2-2 4-6 1-9Z"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 external:'<path d="M14 3h7v7m0-7L10 14M10 4H4v16h16v-6"/>',
 print:'<path d="M7 8V3h10v5M7 17H3V8h18v9h-4M7 13h10v8H7Zm10-2h1"/>',
 plug:'<path d="M9 3v5m6-5v5M6 8h12v4a6 6 0 0 1-12 0Zm6 10v4"/>',
 leaf:'<path d="M20 3C10 2 2 8 5 15c5 7 15 1 15-12ZM4 21 15 10"/>',
 link:'<path d="m10 14 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 10a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-2 2" transform="translate(1 0) scale(.9)"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 check:'<path d="m5 12 4 4L20 5"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
 layers:'<path d="m3 8 9-5 9 5-9 5Zm0 5 9 5 9-5M3 18l9 5 9-5"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 guide:'<path d="M5 3h14v18H5zM9 7h6M9 11h6M9 15h4"/>',
 flag:'<path d="M5 22V3m0 0c5-5 9 5 15 0v11c-6 5-10-5-15 0"/>'
};
const icon = (name,extra='') => `<svg class="icon ${extra}" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.pin}</svg>`;
const cats = [
 {id:'all',name:'全部地点',icon:'compass',en:'EXPLORE ALL'},
 {id:'teaching',name:'教学楼',icon:'school',en:'CLASSROOMS'},
 {id:'study',name:'自习空间',icon:'book',en:'STUDY SPACES'},
 {id:'food',name:'餐饮',icon:'food',en:'FOOD & DRINK'},
 {id:'sport',name:'运动',icon:'sport',en:'SPORTS'},
 {id:'service',name:'生活服务',icon:'shop',en:'DAILY SERVICES'}
];
const cat = id => cats.find(c=>c.id===id)||cats[0];
const drawings = {
  teaching: '<path class="tint" d="M5 21q15 1 24-12 9 13 24 12l-6 5H11Z"/><path d="M4 21q12 1 25-12 13 13 25 12M9 24h40M13 21l16-9 16 9M8 27h42M10 28v15m38-15v15M15 28v15m28-15v15M24 28v15m10-15v15M7 43h44M4 46h50"/><path class="fine" d="M19 31v8m20-8v8M27 31v11m4-11v11M26 20h6m-4-4h2M1 18l3 3m53-3-3 3"/>',
  study: '<path class="tint" d="M5 29q10-3 24 4 12-7 24-4v15q-14-2-24 4-12-6-24-4Z"/><path d="M5 29q10-3 24 4 12-7 24-4v15q-14-2-24 4-12-6-24-4ZM29 33v15M2 33v14q13-2 24 3m30-17v14q-13-2-24 3"/><g class="lamp"><path fill="currentColor" d="M17 21q-1-8 7-10l7 6-9 8Z"/><path d="m26 12 6-6 10 12-3 9m-4 0h10"/><circle cx="42" cy="18" r="1.6"/><path class="accent" d="m16 24-2 2m-3-6 3 1m5 5v1"/></g><path class="fine" d="M9 33q8-1 15 3M9 37q8-1 15 3m10-4q8-4 15-3m-15 7q8-4 15-3"/>',
  food: '<path class="tint" d="M6 27q4 17 23 17t23-17Z"/><path d="M5 27h48q-6 17-24 17T5 27ZM17 46h24M9 31h40M31 25 48 7m-10 18L55 11M3 49h50"/><path class="fine" d="M15 34q4 6 12 7m-8-7 4 4M10 25q8-4 19 0"/><g class="steam accent"><path d="M13 20c4-4-4-6 1-10m6 10c5-6-4-8 1-14m6 14c5-5-3-7 1-11"/></g>',
  sport: '<g transform="rotate(27 32 22)"><ellipse class="tint" cx="32" cy="20" rx="13" ry="16"/><ellipse cx="32" cy="20" rx="10" ry="13"/><path class="fine" d="M27 9v22m5-24v26m5-24v22M22 20h20M23 14h18M23 26h18"/><path d="m26 35 5 6v13h3V41l5-7m-8 7h3"/></g><g class="ball"><circle cx="41" cy="40" r="8" class="accent"/><path class="accent" d="M40 32q9 8 0 16m-4-14q5 6 0 12"/></g><path class="fine" d="M24 49h30M4 24h9M6 29h5"/>',
  service: '<path class="tint" d="M6 22 11 11h36l5 11Z"/><path d="M9 27v18h40V27M5 46h48M14 44V31h11v13m5-13h14v9H30ZM10 11h38m-36-3h34"/><g class="awning"><path d="m5 22 6-11h36l6 11q-4 8-8 0-4 8-8 0-4 8-8 0-4 8-8 0-4 8-8 0-4 8-8 0Zm0 0h48M17 11l-4 11m10-11-2 11m8-11v11m6-11 2 11m4-11 4 11"/><path class="accent" d="m19 13-2 7m14-7 1 7m11-7 3 7"/></g><path class="fine" d="M33 36l3-3m1 4 4-4m-19 5v1"/>',
 print: '<path d="M16 21V8h26v13M12 37H7V20h44v17h-8M16 31h26v15H16zM21 36h16m-16 5h12M21 13h16"/><circle cx="44" cy="25" r="1.4"/>',
 public: '<rect x="6" y="13" width="46" height="30" rx="2"/><circle cx="20" cy="25" r="4"/><path d="M13 35q7-10 14 0m6-11h12m-12 6h9"/>',
 culture: '<path d="M7 14h44v25H7zM22 44h15m-7-4v4M11 18h36v17H11z"/><path d="m26 22 7 5-7 4Z"/>',
 socket: '<path d="M20 10v11m15-11v11M16 21h24v5c0 6-5 11-12 11s-12-5-12-11Zm12 16v8c0 3 3 4 6 4h9"/>'
};
function categoryDrawing(id){
 return '<svg class="category-drawing" viewBox="0 0 58 54" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawings[id]+'</svg>';
}
const metadata = window.YANYUAN_PLACE_METADATA||{};
const serviceCategories = metadata.subcategories||[];
const serviceCategory = id => serviceCategories.find(c=>c.id===id);
const places = [...(window.PLACES||[]),...(metadata.additions||[])].map(p=>({...p,...metadata.places?.[p.id],...window.CAMPUS_FACTS?.[p.id]}));
const guides = (window.GUIDES||[]).map(g=>metadata.entryUrls?.[g.id]?{...g,url:metadata.entryUrls[g.id],source:{title:'北京大学教务部',url:metadata.entryUrls[g.id]}}:g);
const quick = (window.QUICK_LINKS||[]).map(q=>{
 const entryId={classroom:'guide-24',venue:'link-venue'}[q.id];
 const url=metadata.entryUrls?.[entryId];
 return url?{...q,url,description:q.id==='classroom'?'查看教务部查询指引':q.description}:q;
});
const handbook=window.CAMPUS_MATERIALS;
const realPlaces = places.filter(p=>p.verified!=='demo');
function favButton(p){return `<button class="favorite-button ${saved.has(p.id)?'saved':''}" data-save="${esc(p.id)}" aria-label="${saved.has(p.id)?'取消收藏':'收藏'}${esc(p.name)}" aria-pressed="${saved.has(p.id)}">${icon('heart')}</button>`;}
function photoVisual(photo){const src=esc(photo.src);return (photo.crop?`<svg class="place-photo" viewBox="${photo.crop.join(' ')}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(photo.caption)}"><image href="${src}" width="${photo.width}" height="${photo.height}"/></svg>`:`<img class="place-photo" src="${src}" alt="${esc(photo.caption)}" width="${photo.width}" height="${photo.height}" loading="lazy">`)+`<span class="photo-label">${esc(photo.badge||'实景照片')}</span>`;}
function placePhoto(p){
 const bank=window.PLACE_PHOTOS||{};
 if(bank[p.id])return bank[p.id];
 const parent=bank[p.parentId];
 if(!parent)return null;
 return {...parent,badge:'所属地点',caption:'所属地点 · '+parent.caption};
}
function photoCredit(p){const photo=placePhoto(p);return photo?`<div class="photo-credit"><span>${esc(photo.caption)}</span><a href="${safeUrl(photo.sourceUrl)}" target="_blank" rel="noopener noreferrer">照片来源 ↗</a><a href="${esc(photo.src)}" target="_blank">完整原图 ↗</a><small>${esc(photo.author)} · ${esc(photo.license)}${photo.licenseUrl?` · <a href="${safeUrl(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">许可说明</a>`:''}</small></div>`:'';}
function scene(p){
 const photo=placePhoto(p);
 if(photo)return photoVisual(photo);
 return '<img class="dining-print" src="assets/dining-print.webp" alt="餐盘、汤碗与筷子的版画风格插图" loading="lazy" width="1536" height="1024">';
}
function empty(title,desc,action='探索全部地点'){return `<div class="empty-state">${icon('compass')}<h2>${title}</h2><p>${desc}</p><a href="#places" class="button secondary">${action} ${icon('arrow')}</a></div>`;}
function safeUrl(url){try{const u=new URL(url);return /^https?:$/.test(u.protocol)?esc(u.href):'#';}catch{return '#';}}
const extraIcons = {
  chevron:'<path d="m9 6 6 6-6 6"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16V5a2 2 0 0 1 2-2h9"/>',
  back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
  filters:'<path d="M4 7h4m4 0h8M4 17h8m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="14" cy="17" r="2"/>',
  map:'<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>',
  gallery:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 6-4 3 2 4-5 5 6"/>'
};
Object.assign(paths, extraIcons);
const byId = new Map(places.map(p => [p.id,p]));
const byGuideId = new Map(guides.map(g => [g.id,g]));
const quickById = new Map(quick.map(q => [q.id,q]));
const featured = ['library','jiayuan','place-wenshi','qiudeba','place-centennial-hall','library-print','erjiao','nongyuan','wusi','library-seminar','old-geo-building','wumart','print-im','branch-im','zhihua','campus-history','sackler','lijiao'];
const pageSize = 9;
let limit = pageSize;
let floorLevel = '';
let toastTimer;
let state;
let previousHash = '';
const main = $('#main');
const dialog = $('#feedback-dialog');

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem('yanyuan-'+key));
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
function saveStore(key,value) {
  try {
    localStorage.setItem('yanyuan-'+key,JSON.stringify(value));
    return true;
  } catch {
    toast('无法保存，请检查浏览器的本地存储权限');
    return false;
  }
}
let saved = new Set(readList('saved').filter(id => byId.has(id)));

function toast(message) {
  const element = $('#toast');
  (dialog.open ? dialog : document.body).append(element);
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('visible'),2700);
}

function route() {
  const hash = location.hash || '#home';
  const [path,query] = hash.slice(1).split('?');
  const [page,id] = path.split('/');
  let placeId = '';
  try { placeId = decodeURIComponent(id || ''); } catch { /* 无效链接显示缺失页 */ }
  return {page:page || 'home',id:placeId,params:new URLSearchParams(query),hash};
}
function hrefFor(page,params={}) {
  const query = new URLSearchParams();
  for (const [key,value] of Object.entries(params)) {
    if (!value || (key!=='q' && (value==='all' || value==='recommended'))) continue;
    query.set(key,value);
  }
  return '#' + page + (query.size ? '?' + query : '');
}
function updateParams(patch) {
  const hash = hrefFor(state.page,{...Object.fromEntries(state.params),...patch});
  if (hash!==state.hash) location.hash=hash;
}
function placeLink(id) {
  const origin = state.page==='place' ? state.params.get('from') : state.hash;
  const focus=state.page==='saved'?savedFloor(id):floorQuery(id,state.params.get('q'));
  if(state.page==='map' && id===state.params.get('focus') && state.params.has('floor')){
    focus.floor=state.params.get('floor');
    focus.spot=state.params.get('spot');
    Object.assign(focus,roomFocus(byId.get(id),state.params.get('room')));
  }
  if(state.page==='place' && [id,state.id].every(x=>x==='library'||x==='library-print')
    && byId.get(id)?.floors?.some(f=>f.level===floorLevel)){
    focus.floor=floorLevel;
    const spot=state.params.get('spot');
    focus.spot=byId.get(id).floors.find(f=>f.level===floorLevel).items.find(i=>i.location===spot)?.location;
  }
  return hrefFor('place/'+encodeURIComponent(id),{from:origin,...focus});
}
function status(p) {
  if (p.verified==='demo') return '交互示意';
  return p.verified==='pending' ? '待现场核实' : '公开资料';
}

const synonyms = [
  ['插座','充电','插头','电源'],
  ['自助打印机','自助打印','打印机','打印','文印','印资料','复印','扫描','彩印','打材料'],
  ['小组讨论','小组作业','研讨室','讨论室','小教室','小组研讨'],['分馆','院系图书馆'],
  ['便利店','超市','便利补给','小卖部'],
  ['自习空间','自习室','自习','阅览','学习'],
  ['食堂','吃饭','餐饮','午餐','晚餐'],
  ['空闲教室','空教室','教室查询','教室资源'],
  ['体育场馆','运动场馆','场地预约','场馆预约'],
  ['快递','取件','寄件'],['买水','买零食','买饮料','便利店'],['买文具','文具店','文具'],['健身房','健身中心','健身']
];
const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase()
  .replace(/[\s·()（）-]+/g,'').replace(/(\d+)号楼/g,'$1楼');

// 先按地点名称和俗称匹配，再查服务、位置与设施。组合词保留楼名限定。
const extraWords={
  'place-wenshi':['文史'], 'new-sun-center':['新太阳楼'], 'new-sun-study':['新太阳自习'],
  'print-im':['信管打印','信管系打印机'], 'branch-im':['信管阅览室'], 'library-seminar':['小组讨论','开组会'],
  'library-desk':['带插座的座位'], 'old-geo-building':['老地学楼'], 'nearby-parcel':['取快递','寄快递'],
  'lijiao':['理教楼'], 'tongyuan':['清真餐厅'], 'yannan':['学四餐厅'],
  'library-east':['D201','D202','自然科学阅览厅'],library:['借还总台','西区109','图书馆座位'],
  'library-print':['图书馆打印机','图书馆打印','西区409','图书馆四层打印','409室外'],
  'campus-card-center':['校园卡丢了','校园卡挂失','丢卡','办卡','补办校园卡'],
  'pku-bookstore':['买文具','买教材','买书','买笔','新太阳购书'],familymart:['买零食','买饮料','29楼买水'],
  'place-centennial-hall':['讲堂购票','看演出','买票','观演','李莹厅','观众厅'],
  'place-old-geo':['小组讨论','讨论空间'], 'guide-24':['空闲教室','查空教室'],
  'guide-12':['供餐时间','晚饭','晚餐','开餐时间'], 'guide-23':['在读证明','成绩单'], 'guide-27':['设施报修','报修'],
  'guide-02':['预约座位','预约研讨室','小组讨论']
};
function searchRecord(item) {
  const name = normalize(item.name || item.title);
  const aliases = [...(item.aliases||[]),...(handbook.terms[item.id]||[]),...(extraWords[item.id]||[])].map(normalize);
  const parent=byId.get(item.parentId);
  const details = [
    parent?.name,...(parent?.aliases||[]),item.power,
    ...(item.floors||[]).flatMap(f=>(f.rooms||[]).flatMap(r=>[r.number,r.kind,r.layout])),
    item.area,item.address,item.name && cat(item.category).name,serviceCategory(item.subcategory)?.name,
    ...(item.features || []),...(item.tags || []),
    ...(item.floors || []).flatMap(f => f.items.flatMap(i => [i.name,i.location])),
    item.title ? item.summary : ''
  ].filter(Boolean).map(normalize);
  const prefixes=[name,...aliases,normalize(parent?.name),normalize(item.area)].filter(t=>t.length>=2);
  return {name,aliases,details,prefixes};
}
const records = new Map([...places,...guides].map(item => [item,searchRecord(item)]));
function directScore(record,token) {
  if (record.name===token) return 100;
  if (record.aliases.includes(token)) return record.name.includes(token) ? 95 : 90;
  if (record.name.includes(token)) return 85;
  if (record.aliases.some(alias => alias.includes(token))) return 55;
  return record.details.some(value => value.includes(token)) ? 30 : 0;
}
const serviceTerms = synonyms.flatMap(group => group.map(term => ({group,term})))
  .sort((a,b) => b.term.length-a.term.length);

function wordScore(record,token) {
  let direct = directScore(record,token);
  for(const word of record.prefixes) {
    if(!token.startsWith(word) || token.length<=word.length)continue;
    const tail=token.slice(word.length).replace(/^的/,'');
    if(tail && directScore(record,tail))direct=Math.max(80,direct);
  }
  const match = serviceTerms.find(entry => token.includes(entry.term));
  if (!match) return direct;
  const rest = token.replace(match.term,'').replace(/的$/,'');
  const locationScore = rest ? directScore(record,rest) : 0;
  if (rest && !locationScore) return direct;
  const best = Math.max(...match.group.map(term => directScore(record,term)));
  if (!best) return direct;
  return Math.max(direct, (rest ? locationScore / 2 : 0) + best * .68);
}

// 仅清理问句中的语气词，保留楼名、区位、层数和房号。
function campusQuery(query) {
  return normalize(query).replace(/[,，、。?!:：]/g,'')
    .replace(/(?:一下|了|呀|吗|啊|呢|吧|嘛|谢谢)+$/,'')
    .replace(/^(?:请问一下|请问|麻烦|帮我|我现在在|我在|我想要|我想|我要|我需要|想要|想去|想|查找|查一下|找一下|找个|找一间|找到|找|哪里可以|哪里能|哪里有|去哪儿|去哪|怎么去|在哪儿|在哪|有没有人知道|有没有|上哪儿|上哪|学校里|校园里|校内|燕园校区|北京大学校内|学校的|北大校内|北大哪里有|北大哪里能|北大哪里可以)+/,'')
    .replace(/(?:在哪里|在哪儿|在哪|在几楼|在几层|的位置|的位置在哪|怎么去|怎么走|怎么找|怎么查|有多少座位|有多少个座位|能坐多少人|有多少人|有多少座|多少座|该怎么走|在哪一层|在哪层)$/,'')
    .replace(/^在(?!读证明)(?=.{2})/,'').replace(/^(?:北京大学|北大)(?=.{2})/,'')
    .replace(/([一二三四1234])号?教学楼/g,'$1教').replace(/^第([一二三四1234])教/,'$1教')
    .replace(/^([一二三四理1234])教楼/,'$1教')
    .replace(/^(?:图图|总馆|大图)/,'图书馆').replace(/^图书馆的/,'图书馆')
    .replace(/^(?:图书馆)?(东|西)(?:馆|楼)/,'图书馆$1区')
    .replace(/^(?:图书馆)?(东|西)区的/,'图书馆$1区')
    .replace(/二十九号?楼/,'29楼').replace(/45(?:号)?楼甲|45号甲/,'45甲');
}
const teachingPlaces=realPlaces.filter(p=>p.category==='teaching');
const roomBuildings=teachingPlaces.filter(p=>p.floors?.some(f=>f.rooms?.length));
const foodPlaces=realPlaces.filter(p=>p.category==='food');
const printPlaces=realPlaces.filter(p=>p.subcategory==='print')
  .sort((a,b)=>Number(a.verified==='pending')-Number(b.verified==='pending'));
const buildingKeys=teachingPlaces.flatMap(p=>[p.name,...records.get(p).aliases]
  .map(normalize).filter(name=>name.length>1 && !/^(教学楼|\d+)$|[层]$|二教五楼/.test(name))
  .map(name=>({name,p}))).sort((a,b)=>b.name.length-a.name.length);

function requestedLevel(s) {
  const value=s.match(/(?:^|[^\d])(?:第?([1-9一二三四五六七八九])(?:楼|层|f)|f([1-9])|b([12])(?!\d)|地下([一二12])层?)/);
  if(!value)return '';
  const raw=value[3]||value[4]||value[1]||value[2];
  const n=Number(raw)||'〇一二三四五六七八九'.indexOf(raw);
  return value[3]||value[4]?'B'+n:n+'F';
}

function classroomPlan(q,building) {
  const p=building?.p;
  if(p && !roomBuildings.includes(p))return;
  const rest=building?q.replace(building.name,''):q;
  const code=rest.match(/^(?:的)?(?:教室|房间|房号)?(\d{3})(?:号?教室|室|号|的座位数|座位数)?$/)?.[1];
  if(code){
    if(p) {
      const found=classroomMatch(p,code);
      return {ids:[p.id],room:found?code:'',task:null,special:found?'classroom':'unlisted'};
    }
    const ids=roomBuildings.filter(item=>classroomMatch(item,code)).map(item=>item.id);
    if(ids.length){
      if(q===code)for(const item of realPlaces) {
        if(item.category!=='teaching' && (records.get(item).aliases.includes(code)||normalize(item.address).includes(code)))ids.push(item.id);
      }
      return {ids,room:code,task:null,special:'roomNumber'};
    }
    if(/教室/.test(q))return {ids:[],special:'unlisted',task:'room',guide:'guide-24'};
  }
  if(!p)return;
  if(/空闲|没课|空教室|自习|使用情况|占用|教室查询/.test(rest) && !/电源|充电|插座|插头|打印/.test(rest))return {ids:[p.id],task:'room',guide:'guide-24',special:'freeRoom'};
  const level=requestedLevel(rest);
  if(level && /^(?:的)?(?:第?[1-9一二三四五六七八九](?:层|楼|f)|f[1-9])(?:的)?(?:教室)?$/.test(rest)) {
    const f=p.floors.find(x=>x.level===level && x.rooms?.length);
    return {ids:[p.id],level:f?level:'',special:f?'teachingLevel':'unlistedLevel',task:null};
  }
}

// 使用楼层目录中列出的设备归属，避免把楼内其他服务或附近建筑当作打印点。
const printIndex=printPlaces.map(p=>{
  const parent=byId.get(p.parentId);
  const names=[p.name,...p.aliases,parent?.name,...(parent?.aliases||[]),p.address]
    .map(normalize).filter(s=>s && s!=='教学楼');
  const level=parent?.floors?.find(f=>f.items.some(i=>i.name===p.name))?.level;
  return {p,names,level};
});
function printingPlan(q) {
  const shop=/打印店|复印店|图文店|图文服务|印刷店/.test(q);
  const near=/附近|最近|就近|周围|旁边|哪儿近/.test(q);
  const where=q.replace(/(?:自助|彩色|黑白|双面|自助式)?(?:打印|文印|扫描|复印|彩印|图文|印刷)(?:机|店|点|服务|一体机)?|打(?:材料|资料|文件)|印资料/g,'')
    .replace(/哪里|哪儿|哪有|哪能|支不支持|支持|可以|能不能|能找到|找到|找个|找一下|找|最近的|哪台|能否|能|有无|有没有|有|我要|想|去|的|资料|材料|文件|论文|作业|准考证|文档|pdf|a4|附近|最近|就近|旁边|周围|哪家|哪里近|位置|地方|服务|怎么|如何|开到|几楼|几点|营业时间|开放时间|时间|晚关门|开门|关门|吗|还|一份|一张|东西/g,'')
    .replace(/^在|内$|里$/g,'');
  const area=buildingKeys.find(x=>where.startsWith(x.name));
  const rest=area?where.slice(area.name.length):where;
  const level=requestedLevel(rest);
  const place=level?rest.replace(/地下[一二12]层?|b[12]|[1-9一二三四五六七八九](?:楼|层|f)|f[1-9]/,''):rest;
  const room=place.match(/(b?\d{3})室?$/)?.[1];
  const name=place.replace(/b?\d{3}室?$/,'').replace(/(?:系)?分馆$|图书馆$/,'');
  const hits=printIndex.filter(({p,names,level:at})=>{
    if(area && p.parentId!==area.p.id)return false;
    if(level && level!==at && !p.floors?.some(f=>f.level===level))return false;
    if(room && !normalize(p.address).includes(room))return false;
    if(name && !names.some(n=>n.includes(name)))return false;
    if(/自助|扫描/.test(q) && p.id==='print-29')return false;
    if(/彩印|彩色/.test(q) && !p.aliases.some(a=>a.includes('彩')))return false;
    if(/黑白/.test(q) && !p.floors?.some(f=>f.items.some(i=>i.note?.includes('黑白'))))return false;
    return true;
  }).map(x=>x.p.id);
  if(!hits.length && near)return {...printingPlan(/彩印|彩色/.test(q)?'彩印':'自助打印'),special:'nearPrint'};
  if(!hits.length)return {ids:[],task:null,guide:'guide-04',special:'unknownPrint',term:'图书馆打印'};
  if(shop && hits.includes('print-29'))return {ids:['print-29'],task:null,special:'print29'};
  if(hits.length===1 && !near && hits[0]==='new-sun-print')return {ids:hits,task:null,special:'sun'};
  return {ids:hits,task:'print',special:near?'nearPrint':'printPoints',guide:'guide-04',term:'自助打印'};
}

// 列表、联想和卡片会重复读取同一句检索词，只缓存当前值。
let lastQuery, lastPlan;
function queryPlan(query) {
  if(!lastPlan || lastQuery!==query) {
    lastPlan=resolveQuery(campusQuery(query));
    lastQuery=query;
  }
  return lastPlan;
}
function resolveQuery(q) {
  const plan={q};
  if(!q)return plan;
  const buildingMatch=buildingKeys.find(x=>q.startsWith(x.name));
  const rooms=classroomPlan(q,buildingMatch);
  if(rooms)return {...plan,...rooms};
  if(/^(教学楼|公共教学楼|教学楼列表)$/.test(q))return {...plan,ids:teachingPlaces.map(p=>p.id),task:'building'};
  const print=/打印|文印|复印|扫描|彩印|打材料|打文件|打资料|印资料|图文店|印刷店/.test(q);
  const library=/^图书馆|馆内|阳光大厅|西区|东区|古籍阅览室/.test(q);
  const hours=/几点|开门|关门|时间|时段|开到|闭馆|开馆|开放|营业|闭餐|开餐|供餐|到几时|多晚|现在开|开着|开不开|关了|还开|还在开/.test(q);
  const tea=/饮水机|接水|打水|饮水设备|直饮水|喝水/.test(q);
  const food=/晚餐|晚饭|夜宵|宵夜|午饭|午餐|早饭|早餐|吃饭|吃点什么|去哪吃|吃什么|好吃的|吃点东西|供餐|开餐|闭餐|食堂|餐厅|餐饮/.test(q);
  const foodPlace=foodPlaces.find(p=>q.includes(p.name.slice(0,2)) || p.aliases.some(a=>/(食堂|餐厅)$/.test(a) && q.includes(a)) || p.id==='yannan' && q.includes('学四'));
  const building=buildingMatch?.name||['29楼','45甲','新太阳','图书馆'].find(w=>q.includes(w))||foodPlace?.name;
  const study=/自习|看书|阅读|阅览|学习|座位/.test(q);
  const power=/插座|插头|充电|电源/.test(q);
  const discussion=/小组|讨论|研讨室|研讨间|组会/.test(q);
  if(/(东区|东馆)409|西区d20[12]/.test(q))return {...plan,ids:[],special:'unknownFloor',task:null,guide:'guide-01',term:'图书馆开放时间'};
  const west409=/(西区|西馆|西楼|图书馆|总馆)409(?!\d)/.test(q) || /^409(室外|打印)$/.test(q);
  const west201=/(西区|西馆|西楼|图书馆|总馆)201(?!\d)/.test(q);
  const east2=/d20[12](?!\d)|东区20[12](?!\d)|自然科学阅览/.test(q);
  const east3=/d30[12](?!\d)|东区30[12](?!\d)|社会科学阅览/.test(q);
  const east=east2||east3;
  const eastLevel=east3?'3F':'2F';
  const level=west409?'4F':west201?'2F':library?requestedLevel(q):'';
  if(library && !print && !west201 && !west409 && !east && /借还总台|借还书|借书|还书|图书借阅|西区109/.test(q))return {...plan,ids:['library-counter','library'],term:'借还总台',guide:'guide-01'};
  if(library && !print && /研讨室|小组讨论/.test(q))return {...plan,ids:['library-seminar','library'],term:'研讨室',task:'study',guide:'guide-02'};
  if(/报修|坏了?|维修|故障|漏水|不出水|没水/.test(q) && !/校园卡|饭卡/.test(q)) return {...plan,task:'repair',guide:'guide-27',ids:[],term:'报修'};
  if(tea && !/买水/.test(q))return {...plan,special:'water',task:null,ids:[],term:'饮水机'};
  if(/校园卡|学生卡|饭卡|丢卡|补卡|挂失/.test(q)) return {...plan,task:'card',ids:['campus-card-center'],term:'校园卡',guide:'guide-21',special:'card'};
  if(/在读证明|成绩单|开证明/.test(q))return {...plan,task:'cert',term:'在读证明',guide:'guide-23'};
  if(print && /29楼/.test(q))return {...plan,ids:['print-29'],task:null,special:'print29'};
  if(print && /新太阳/.test(q)){
    const requested=requestedLevel(q);
    if(requested && requested!=='1F')return {...plan,ids:[],task:null,guide:'guide-04',special:'unknownPrint'};
    return {...plan,ids:['new-sun-print'],task:null,special:'sun'};
  }
  if(power && !/充电宝/.test(q)){
    const sites=realPlaces.filter(p=>p.power);
    const ids=sites.filter(p=>{
      if(library||/桌面电源|研修专座/.test(q))return p.parentId==='library';
      if(buildingMatch || foodPlace)return p===buildingMatch?.p||p===foodPlace;
      if(/食堂/.test(q))return p.category==='food';
      if(/教学楼|教室/.test(q))return p.category==='teaching';
      return !study || p.category!=='food';
    }).map(p=>p.id);
    if(ids.length)return {...plan,ids,task:null,special:'power',term:'插座'};
    return {...plan,ids:[buildingMatch?.p.id||foodPlace.id],task:null,special:'powerUnknown',term:'插座'};
  }
  if(print && !library && !east && !west201 && !west409)return {...plan,...printingPlan(q)};
  if(print && library && !east && !west201 && !west409 && /\d{3}/.test(q))
    return {...plan,ids:[],special:'unknownFloor',task:null,guide:'guide-04',term:'图书馆打印'};
  if(print && !level && !east && !west201 && !west409 && /东区|西区/.test(q))return {...plan,ids:['library-print','library'],special:'libraryArea',guide:'guide-04',term:'图书馆打印',task:null};
  if(east && print)return {...plan,ids:['library-print','library'],level:eastLevel,spot:east3?'东区三层服务台':'东区二层服务台',task:null,term:'图书馆打印',guide:'guide-04',special:'floor'};
  if(east && !print)return {...plan,level:eastLevel,spot:east3?'东区 D301、D302':'东区 D201、D202',ids:['library-east','library'],task:'study',guide:'guide-01',special:'east',term:'图书馆开放时间'};
  if(!print && !west409 && !west201 && /阳光大厅|通识参阅厅/.test(q))return {...plan,ids:['library-sun','library'],level:'1F',spot:'阳光大厅',task:'study',guide:'guide-01',term:'通识参阅厅'};
  if(library && !print && !west201 && (!west409 || study)){
    const zone=q.includes('东区')?'东区':q.includes('西区')?'西区':'';
    const code=q.match(/d?\d{3}(?!\d)/)?.[0];
    const at=code?(code.startsWith('d')?code[1]:code[0])+'F':level;
    if(code||at) {
      const f=byId.get('library').floors.find(f=>f.level===at);
      const matches=f?.items.filter(i=>!i.name.includes('打印') && (!zone||i.location.includes(zone)) &&
        (!code||normalize(i.location).includes(code)));
      const spaces=realPlaces.filter(p=>p.parentId==='library' && p.category==='study' &&
        (!zone||p.address.includes(zone)) && (code?normalize(p.address).includes(code):
          p.floors?.some(f=>f.level===at)||requestedLevel(p.address)===at||
          normalize(p.address).match(/\d{3}/)?.[0]?.[0]===at[0]));
      if(matches?.length||spaces.length){
        const ids=[...spaces.filter(p=>p.id!=='library-desk').map(p=>p.id),'library'];
        if(spaces.some(p=>p.id==='library-desk'))ids.splice(code?0:ids.length,0,'library-desk');
        return {...plan,ids,level:at,spot:matches?.[0]?.location,special:'reading',task:null,guide:'guide-01',term:'图书馆'};
      }
      return {...plan,ids:[],special:'unknownFloor',task:null,guide:'guide-01',term:'图书馆'};
    }
  }
  if((west409||west201||level||/阳光大厅|古籍阅览室/.test(q)) && !/和声厅/.test(q)){
    const target=/古籍阅览室/.test(q)?'古籍阅览室':/阳光大厅/.test(q)?'阳光大厅':west409?'西区409室外':west201?'西区201室内':/东区/.test(q)?'东区':/西区/.test(q)?'西区':'';
    const chosen=level||'1F';
    const devices=byId.get('library-print').floors.find(f=>f.level===chosen)?.items;
    const found=devices?.find(i=>normalize(i.location).includes(target));
    if (!found || (target && !normalize(found.location).includes(target)))return {...plan,ids:[],special:'unknownFloor',task:null,guide:'guide-01',term:'图书馆开放时间'};
    const preferRoom=west201 && !print;
    const ids=preferRoom?['library-201','library','library-print']:['library-print','library',...(west201?['library-201']:[])];
    const single=devices.length===1;
    return {...plan,ids,level:chosen,spot:target||single?found.location:'',task:preferRoom?'study':null,
      guide:preferRoom||hours?'guide-01':'guide-04',term:preferRoom?'图书馆开放时间':'图书馆打印',special:'floor'};
  }
  if(library && hours && !print && !/和声厅|借还|研讨|书库/.test(q))return {...plan,
    ids:q.includes('东区')?['library-east','library']:['library','library-east','library-201','place-hesheng'],task:null,guide:'guide-01',term:'图书馆',special:'hours'};
  if(library && print)return {...plan,ids:['library-print','library','library-201'],task:'print',guide:'guide-04',term:'图书馆打印'};
  if(/(理教|理科教学楼).*(健身|锻炼)|(健身|锻炼).*理教/.test(q))return {...plan,task:'sport',ids:['lijiao-fitness'],term:'健身',special:'sport'};
  if(/买水|买饮料|买零食|便利店|超市|小卖部|日用品|买东西|便利商店|小卖店|小超市|商店|便利超市|补给|全家|物美|familymart/.test(q) && !/纪念品|文具|书店/.test(q)){
    if(building==='29楼'||/全家|familymart/.test(q))return {...plan,ids:['familymart'],term:'便利店',task:'buy'};
    if(building==='45甲'||q.includes('物美'))return {...plan,ids:['wumart'],term:'超市',task:'buy'};
    if(building||/就近|最近|附近|旁边|周围/.test(q))return {...plan,ids:['wumart','familymart'],term:'便利店',task:null,special:'near'};
    return {...plan,ids:/超市/.test(q)?['wumart','familymart']:['familymart','wumart'],term:'便利店',task:'buy'};
  }
  if(foodPlace && !print){
    const floor=requestedLevel(q);
    const at=foodPlace.floors?.find(f=>f.level===floor);
    const special=at?'diningLevel':hours||food||/今晚|中午|早上|晚间/.test(q)?'hours':'';
    return {...plan,task:'meal',ids:[foodPlace.id],level:at?.level,term:'供餐时间',guide:'guide-12',special};
  }
  if(food && !building){
    const detail=foodPlaces.filter(p=>[...p.aliases,...(p.tags||[])].some(t=>t.length>=2 &&
      !/^(吃饭|食堂|早餐|午餐|晚餐|夜宵|餐饮)$/.test(t) && q.includes(t)));
    if(detail.length)return {...plan,ids:detail.map(p=>p.id),task:'meal',term:'食堂',guide:'guide-13'};
    const late=!/早饭|早餐|午饭|午餐/.test(q) && /今晚|晚饭|晚餐|晚上|夜宵|宵夜|夜里|夜间/.test(q);
    const ids=late?['songlin','nongyuan','xuewu','jiayuan','tongyuan','yannan','yiyuan','xueyi']:['songlin','jiayuan','nongyuan','xueyi','yannan','yiyuan','xuewu','tongyuan'];
    if(!late && !/早饭|早餐|午餐|午饭/.test(q))ids.push('shaoyuan');
    return {...plan,ids,task:'meal',term:'食堂',guide:'guide-12',special:late?'late':'meal'};
  }
  if(/研修专座|研修座位|专座预约/.test(q))return {...plan,ids:['library-desk'],term:'研修专座',task:'study',guide:'guide-02'};
  if(discussion && !building)return {...plan,ids:['library-seminar','place-old-geo','erjiao-rooms','sijiao-rooms'],term:'研讨室',task:'study',guide:'guide-02'};
  if(discussion && buildingMatch && !/研讨室管理/.test(q)){
    const ids=realPlaces.filter(p=>p.parentId===buildingMatch.p.id && p.category==='study' && p.tags?.some(x=>/研讨|讨论/.test(x))).map(p=>p.id);
    if(ids.length)return {...plan,ids,term:'研讨室',task:'study',guide:'guide-25'};
  }
  if(/空教室|教室占用|空闲教室|没课的教室|没有课的教室|教室空闲|教室查询|查教室|空课室|教学楼自习/.test(q) || q==='教室')
    return {...plan,ids:roomBuildings.map(p=>p.id),task:'room',guide:'guide-24',term:'空闲教室',special:'freeRoom'};
  if(study && /新太阳/.test(q))return {...plan,ids:['new-sun-study','new-sun-center'],term:'自习',task:'study'};
  if(study && !discussion && !/预约|研修|分馆|图书馆.*阅览室|借还|通识|专座/.test(q)){
    const keyword=q.replace(/哪儿|哪里|有没有|可以|适合|找个|安静|复习|自习室|阅览室|学习空间|学习区|学习|自习空间|自习|看书|阅读|阅览|座位|的|地方|空间|去|能|有|在|吗|附近|今天|晚上|今晚|想|一个|个/g,'');
    if(keyword && !library){
      const scoped=realPlaces.filter(p=>p.category==='study' && wordScore(records.get(p),keyword)>0);
      if(scoped.length)return {...plan,ids:scoped.map(p=>p.id),term:'自习',task:'study'};
    }
    if(!keyword||library||/^(早上|中午|晚间|白天|校内|图书馆)$/.test(keyword)){
      const ids=library?['library-east','library-201','library']:realPlaces.filter(p=>p.category==='study').map(p=>p.id);
      return {...plan,ids,term:'自习',task:'study',guide:'guide-01',special:'study'};
    }
  }
  if(/羽毛球|篮球|网球|乒乓球|健身房/.test(q) && !building)return {...plan,term:q.match(/羽毛球|篮球|网球|乒乓球|健身房/)[0],task:'sport'};
  return plan;
}
function classroomMatch(p,query){
 if(!query)return null;
 const code=campusQuery(query).match(/(?:^|[^\d])(\d{3})(?:室|教室)?$/)?.[1];
 if(!code)return null;
 return (p.floors||[]).flatMap(f=>f.rooms||[]).find(r=>r.number===code);
}
function roomTable(p,f){
 if(!f.rooms?.length)return '';
 const requested=state.params.get('room');
 return `<div class="room-data"><p>本层 ${f.rooms.length} 间 · 点击房号定位，座位数仅供参考</p>
  <table><thead><tr><th scope="col">教室</th><th scope="col">座位</th><th scope="col">类型</th><th scope="col">桌椅</th></tr></thead>
   <tbody>${f.rooms.map(r=>`<tr${r.number===requested?' class="room-match"':''}><th scope="row"><button class="choose-room" data-focus-room="${esc(r.number)}" aria-pressed="${r.number===requested}">${esc(r.number)}</button></th><td>${r.seats}</td><td>${esc(r.kind)}</td><td>${esc(r.layout)}</td></tr>`).join('')}</tbody>
  </table></div>`;
}
function roomFocus(p,room){
  if(!room)return {};
  const floor=p?.floors?.find(f=>f.rooms?.some(r=>r.number===room));
  return floor?{floor:floor.level,room}:{};
}
function roomSummary(floor,room){
  const r=floor?.rooms?.find(r=>r.number===room);
  if(r)return `${r.number} 教室 · ${r.seats} 座 · ${r.kind} · ${r.layout}`;
  return floor?.rooms?.length?`${floor.rooms.length} 间教室`:'';
}
function floorQuery(id,query) {
  const p=byId.get(id);
  if(!query || !p?.floors?.length) return {};
  const {level,spot,room}=queryPlan(query);
  if (room) return roomFocus(p,room);
  const f=p.floors.find(x=>x.level===level);
  return f?{floor:level,spot:f.items.find(i=>normalize(i.location)===normalize(spot))?.location||''}:{};
}
function ranked(list,query) {
  if (!query.trim()) return [...list];
  const exact=list.filter(item=>normalize(item.name||item.title)===normalize(query));
  if(list[0]?.title && exact.length) return exact;
  const plan=queryPlan(query);
  if(exact.length && list[0]?.name)return [...exact,...list.filter(item=>!exact.includes(item) && records.get(item).aliases.includes(normalize(query)))];
  if(plan.ids && list[0]?.name) {
    const available=new Set(list.map(x=>x.id));
    return plan.ids.filter(id=>available.has(id)).map(id=>byId.get(id));
  }
  let entries=rankTerms(list,plan.term || plan.q || query);
  if(!plan.term && /\s/.test(query.trim())) {
    const split=rankTerms(list,query);
    entries=[...new Set([...entries,...split])];
  }
  if (plan.guide && list[0]?.title) {
    const guide=list.find(g=>g.id===plan.guide);
    if (guide)return [guide,...entries.filter(x=>x!==guide)];
  }
  return entries;
}
function rankTerms(list,query) {
  if (!query.trim()) return [...list];
  const input=normalize(query).replace(/[？?！!。]+$/,'').replace(/^(请问|我想|我要|我需要|想要|我在)/,'')
    .replace(/^(哪里可以|哪里能|哪里有|去哪儿|去哪|怎么|怎样|如何|在哪儿|在哪|找一下)/,'')
    .replace(/^(哪里能|哪里可以|哪里有|想要|想)/,'')
    .replace(/(在哪里|在哪儿|在哪|怎么走|怎么去|怎么找|怎么查|怎么预约|如何预约|几点关门|几点开门|开放时间|营业时间|怎么办)$/,'');
  const tokens=(input && !/\s/.test(query.trim())?[input]:query.trim().split(/\s+/).map(normalize)).filter(Boolean);
  return list.map(item => {
    const scores = tokens.map(token => wordScore(records.get(item),token));
    let score = scores.includes(0) ? 0 : scores.reduce((sum,s) => sum+s,0);
    if(score && item.subcategory==='print' && /印|扫描/.test(input))score+=15;
    const room=input.match(/(b?\d{3,4})(?:室)?$/)?.[1];
    if(score && room && item.parentId && normalize(item.address).includes(room))score+=20;
    if(score && item.verified==='pending' && score<90)score-=5;
    if(/^(自习|自习室|自习空间)$/.test(input) && item.id==='library')score=108;
    if(input==='便利店' && item.id==='familymart')score=110;
    return {item,score};
  }).filter(result => result.score>0)
    .sort((a,b) => b.score-a.score)
    .map(result => result.item);
}
function currentCategory() {
  const id = state.params.get('category');
  return cats.some(c => c.id===id) ? id : 'all';
}
function activeServiceCategory() {
  return currentCategory()==='service' ? serviceCategory(state.params.get('subcategory')) : null;
}
const filters = {all:'不限需求',study:'安静自习',print:'自助打印',store:'便利补给'};
function matchesFilter(p,mode) {
  if (mode==='study') return p.category==='study';
  if (mode==='print') return p.subcategory==='print' && p.id!=='print-29';
  if (mode==='store') return p.subcategory==='shopping' && p.tags?.some(t=>['超市','便利店'].includes(t));
  return true;
}
function categoryMatches(p,category=currentCategory(),sub=activeServiceCategory()) {
  return (category==='all' || p.category===category) && (!sub || p.subcategory===sub.id);
}
function filtered() {
  const q=state.params.get('q') || '';
  const mode=state.params.get('filter');
  const list=realPlaces.filter(p => categoryMatches(p) && matchesFilter(p,mode));
  const rank = p => featured.includes(p.id) ? featured.indexOf(p.id) : featured.length;
  const results=ranked(list.sort((a,b) => rank(a)-rank(b)),q);
  const sort = state.params.get('sort');
  if (sort==='name') results.sort((a,b) => a.name.localeCompare(b.name,'zh-CN'));
  if (sort==='category') results.sort((a,b) => cats.indexOf(cat(a.category))-cats.indexOf(cat(b.category)));
  return results;
}

// 餐饮索引使用文字印记，不将版画误当作各食堂的实景。
function foodMark(p){
  const name=p.name.slice(0,2);
  const shape={songlin:0,nongyuan:1,xuewu:2,jiayuan:0,tongyuan:2,yannan:1,yiyuan:0,shaoyuan:1,xueyi:2}[p.id]??0;
  const lines=[
    '<path d="M29 23h8m4 0h35m4 0h9M28 68h63M33 72h53"/>',
    '<path d="M27 24h19m28 0h19M29 68h17m27 0h19M53 23l7-4 7 4-7 4zM53 69l7-4 7 4-7 4z"/>',
    '<path d="M22 31v-8h11m54 0h11v8M22 61v8h11m54 0h11v-8M41 23h38M41 69h38"/>'
  ];
  return `<svg viewBox="0 0 120 94" class="dining-mark plate-${shape}" aria-hidden="true">
    <path d="M6 5h108v84H6zM10 9h100v76H10z" stroke="currentColor" fill="none" stroke-width=".8" opacity=".68"/>
    <g stroke="currentColor" stroke-width="1.1" fill="none">${lines[shape]}</g>
    <text x="60" y="56" text-anchor="middle" fill="currentColor" font-size="30" font-weight="600" letter-spacing="2">${esc(name)}</text>
  </svg>`;
}
function placeTime(p){
  if(p.id==='library'){
    const name=state.params.get('spot');
    if(name==='西区 409 室')return '西区 409 阅览室每日 08:00–22:00。';
    if(!byId.get('library-print').floors.some(f=>f.level===floorLevel && f.items.some(i=>i.location===name)))return p.hours;
  }
  if(!['library','library-print'].includes(p.id)||!p.floors?.some(f=>f.level===floorLevel))return p.hours;
  const spot=state.params.get('spot');
  if(floorLevel==='4F')return '西区 409 阅览室每日 08:00–22:00。室外文印设备的独立时段未公布。';
  if(floorLevel==='3F'||(floorLevel==='2F' && spot==='东区二层服务台'))return '东区综合服务台每日 08:00–22:00，文印设备请到场确认。';
  if(floorLevel==='2F')return normalize(spot)==='西区201室内'?'西区 201 阅览室每日 06:30–22:30。':'西区 201 每日 06:30–22:30，东区服务台 08:00–22:00。';
  return (spot==='古籍阅览室'?'古籍阅览室':'阳光大厅')+'设备未单列时段，请核对馆方当日安排。';
}
function placeAddress(p) {
  return p.id==='library-print' && p.floors?.some(f=>f.level===floorLevel)?'北京大学图书馆 · '+p.floors.find(f=>f.level===floorLevel).name:p.address;
}

function mealHint(p,q){
  const part=/早餐|早饭|早上|早晨/.test(q)?0:/午饭|中午|午餐/.test(q)?1:/晚餐|晚饭|夜宵|今晚|晚上|夜间/.test(q)?2:-1;
  if(part===-1 || !p.timetable || p.category!=='food')return '';
  // 一条记录对应详情中的一行，兼顾跨餐段的持续供餐窗口。
  const index={
    songlin:[[0],[0],[1]],nongyuan:[[0],[1,2],[1,2]],jiayuan:[[0],[1,2],[1,2,3]],xuewu:[[0],[0,1],[0,2]],
    tongyuan:[[0],[1],[2]],xueyi:[[0],[1],[2]],yannan:[[0],[1],[2]],yiyuan:[[0],[1],[2]]
  }[p.id]?.[part];
  if(!index)return '';
  return index.map(i=>{
    let [where,when]=p.timetable.rows[i];
    if(where.includes('午晚餐')) {
      where=where.replace('午晚餐',part===1?'午餐':'晚餐');
      when=when.split('　')[part-1];
    }
    if(p.id==='jiayuan' && part===2 && i===2)return '';
    if(p.id==='jiayuan' && part===2 && i===1)where='一、二层晚餐';
    return where+' '+when;
  }).filter(Boolean).join('，');
}
function card(p) {
  const photo=placePhoto(p);
  const symbol=drawings[p.subcategory] ? p.subcategory : p.category;
  const illustration=p.category==='food';
  const visual=illustration && !photo && state.page!=='home'?foodMark(p):photo||illustration?scene(p):categoryDrawing(symbol);
  const area = p.verified==='pending' && p.address ? p.address : byId.get(p.parentId)?.name || p.area;
  return `<article class="place-card" data-kind="${p.category}">
    <a href="${esc(placeLink(p.id))}" class="card-main" aria-label="查看${esc(p.name)}详情">
      <div class="card-image ${photo || illustration?'':'index-symbol'}${photo?.badge==='所属地点'?' parent-frame':''}${photo?.width<300?' small-original':''}">${visual}</div>
      <div class="card-body">
        <p class="card-category">${cat(p.category).name}${p.verified==='pending'?'<span class="card-status">待现场核实</span>':''}</p>
        <h3 class="card-title">${esc(p.name)}</h3>
        <p class="card-summary">${esc(cardCaption(p))}</p>
        <p class="card-bottom">${icon('pin')}${esc(area)}</p>
      </div>
    </a>
    ${favButton(p)}
  </article>`;
}
function collection(list) {
  const more = Math.min(pageSize,list.length-limit);
  return `<div class="places-grid">${list.slice(0,limit).map(card).join('')}</div>
    ${more>0?`<div class="more-row"><button class="button secondary" id="load-more">再看 ${more} 个地点 ↓</button><span>已显示 ${limit} / ${list.length}</span></div>`:''}`;
}
function categories(selected='all',includeAll=true) {
  const options=includeAll ? cats : cats.slice(1);
  return `<div class="category-strip ${includeAll?'':'home-categories'}" role="group" aria-label="按类别浏览">
    ${options.map(c => `<button class="category-tile ${selected===c.id?'active':''}" data-category="${c.id}" ${includeAll?`aria-pressed="${selected===c.id}"`:''}>
      <span class="cat-icon">${includeAll ? icon(c.icon) : categoryDrawing(c.id)}</span>
      <strong>${c.name}</strong>
      ${includeAll?'':`<span class="cat-count">${realPlaces.filter(p=>p.category===c.id).length} 处</span>${icon('chevron')}`}
    </button>`).join('')}
  </div>`;
}
function searchForm(q='',hero=false,scope='search') {
  const label=scope==='guides'?'搜索官方指南':'搜索地点或设施';
  const hint=scope==='map'?'楼名、简称或设施':scope==='guides'?'搜指南或服务':hero?'搜地点、房号或设施':state.page==='assistant'?'输入要办的事':'搜楼名、简称或设施';
  return `<form class="${hero?'hero-search':'results-toolbar'}" role="search" data-search="${scope}" autocomplete="off">
    ${icon('search')}
    <input type="search" aria-label="${label}" name="q" value="${esc(q)}" placeholder="${hint}" maxlength="100" enterkeyhint="search"
      role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-controls="matches" aria-expanded="false">
    <button class="button primary" type="submit">搜索</button>
    <div role="listbox" aria-label="搜索建议" id="matches" hidden></div>
  </form>`;
}
function guideCard(g) {
  return `<a class="guide-card" href="${safeUrl(g.url || g.source?.url)}" target="_blank" rel="noopener noreferrer">
    <span class="guide-icon">${icon(cat(g.category).icon)}</span>
    <div><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><small>${esc(g.source?.title)}</small></div>${icon('external')}
  </a>`;
}
function sectionHeading(title,label='',href='') {
  return `<div class="section-heading">
    <h2 class="section-title">${title}</h2>
    ${href?`<a class="section-link" href="${href}">${label} ${icon('arrow')}</a>`:''}
  </div>`;
}
function quickLink(q) {
  const glyph={classroom:'school',library:'book',venue:'sport',portal:'grid'}[q.id];
  return `<a class="quick-link" href="${safeUrl(q.url)}" target="_blank" rel="noopener noreferrer">
    <span class="quick-icon">${icon(glyph)}</span><span>${esc(q.label || q.name)}</span>${icon('external')}
  </a>`;
}
// 首页面向不同场景选点，配图与详情共用同一份照片和来源。
const editions = [
  ['常用', [['library','查楼层与开放时间'],['jiayuan','各楼层餐食与供应时段'],['place-centennial-hall','电影与演出']]],
  ['学习', [['erjiao','按楼层查教室'],['library-seminar','西区二层 · 小组讨论'],['place-wenshi','语音与研讨教室']]],
  ['吃饭', [['yannan','哲学楼南侧'],['xueyi','东厅糕点 · 西厅面食'],['jiayuan','一层小份菜 · 二层素食']]],
  ['逛校园', [['weiming','湖畔散步'],['sackler','鸣鹤园看展'],['campus-history','西门内荷花池畔']]]
];
let edition=0;
function selectedPlaces(){
  return editions[edition][1].map(([id,line])=>{
    const p=byId.get(id);
    return `<article class="pick">
      <a class="pick-link" href="${esc(placeLink(id))}">
        <div class="pick-image">${scene(p)}</div>
        <h3>${esc(p.name)}</h3><p>${esc(line)}</p>
      </a>
      ${favButton(p)}
    </article>`;
  }).join('');
}
function revisit(){
  if(!keepRecent || !recent.length)return '';
  const {id,room,floor,spot}=recent[0];
  const mark=room?room+' 教室':spot||floor;
  return `<div class="revisit">${icon('clock')}<span>上次查看</span>
    <a href="${esc(hrefFor('place/'+id,{from:state.hash,room,floor,spot}))}">${esc(byId.get(id).name)}${mark?' · '+esc(mark):''} ${icon('arrow')}</a>
    <a href="#saved">查看记录</a></div>`;
}
function home() {
  return `<section class="hero" aria-label="校园地点检索">
    <div class="hero-copy">
      <p class="hero-campus">北京大学<span></span>校园地点指南</p>
      <h1>燕园寻点</h1>
      ${searchForm('',true)}
      <div class="search-hints"><span>常搜</span>${['自助打印机','理教 308','便利店','晚餐'].map(t=>`<a href="${hrefFor('search',{q:t})}">${t}</a>`).join('')}</div>
    </div>
    <figure class="hero-art">
      <img src="assets/weiming-print.webp" alt="未名湖与博雅塔版画" width="1536" height="1024" fetchpriority="high">
      <svg class="swallows" viewBox="0 0 88 50" aria-hidden="true" fill="currentColor">
        <path d="M2 9Q14 9 18 17Q21 7 35 4Q23 10 20 20L22 24L18 21L14 25L16 20Q11 12 2 9Z"/>
        <path d="M51 30Q61 27 66 33Q70 26 79 25Q71 29 68 35L69 39L66 36L62 39L64 35Q60 30 51 30Z"/>
      </svg>
    </figure>
    <a class="lake-link" href="#map?focus=weiming">${icon('map')}展开校园图</a>
  </section>
  ${revisit()}
  <section class="home-section">
    ${sectionHeading('按类寻点','全部 '+realPlaces.length+' 处','#places')}
    ${categories('all',false)}
  </section>
  <div class="home-directory">
    <section class="home-picks">
      <div class="pick-heading">
        <h2 class="section-title">推荐地点</h2>
        <div role="group" aria-label="切换推荐地点">${editions.map(([label],i)=>`<button data-edition="${i}" aria-pressed="${edition===i}">${label}</button>`).join('')}</div>
      </div>
      <div class="pick-grid" aria-live="polite">${selectedPlaces()}</div>
    </section>
    <section class="quick-section">
      ${sectionHeading('常用入口','官方指南','#guides')}
      <div class="quick-links">${quick.map(quickLink).join('')}</div>
    </section>
  </div>
  <div class="home-elsewhere">
    <a href="#assistant">${icon('chat')}<strong>校园助手</strong><span>按时间和条件挑地点</span>${icon('arrow')}</a>
    <a href="photos.html">${icon('gallery')}<strong>校园影集</strong><span>用实景认路</span>${icon('arrow')}</a>
  </div>`;
}
function pills(options,key,selected,label) {
  return `<div class="filter-pills" role="group" aria-label="${label}">
    ${Object.entries(options).map(([id,name])=>`<button class="filter-pill ${selected===id?'active':''}"
      data-${key}="${id}" aria-pressed="${selected===id}">${esc(name)}</button>`).join('')}
  </div>`;
}
function serviceFilters() {
  if (currentCategory()!=='service') return '';
  const options = {all:'全部生活服务',...Object.fromEntries(serviceCategories.map(c=>[c.id,c.name]))};
  return `<div class="service-filter">${pills(options,'subcategory',activeServiceCategory()?.id || 'all','生活服务子分类')}</div>`;
}
function filterControls(q) {
  const sort = state.params.get('sort') || 'recommended';
  const sorts={recommended:q?'按相关度排序':'推荐排序',name:'按名称排序',category:'按类别排序'};
  const mode=state.params.get('filter') || 'all';
  const panelLabel = [mode!=='all' && filters[mode],sort!=='recommended' && sorts[sort]].filter(Boolean).join(' · ');
  return `<details class="secondary-filters" ${matchMedia('(min-width: 701px)').matches?'open':''}>
    <summary>${icon('filters')}${esc(panelLabel || '需求筛选与排序')}${icon('chevron')}</summary>
    <div class="filter-bar">
      ${pills(filters,'filter',mode,'快捷需求筛选')}
      <select class="sort-select" id="sort" aria-label="地点排序">
        ${Object.entries(sorts).map(([id,label])=>`<option value="${id}" ${sort===id?'selected':''}>${label}</option>`).join('')}
      </select>
    </div>
  </details>`;
}
function demoLink() {
  return `<aside class="notice demo-link"><h2>楼层插座示意</h2>
    <p>本页演示楼层切换，插座位置为虚构示例。</p>
    <a class="section-link" href="${esc(placeLink('socket-demo'))}">查看演示 ${icon('arrow')}</a></aside>`;
}

function quickAnswer(q,list,task,related) {
  const plan=queryPlan(q);
  const p=list[0];
  let label='',note='',url='',action='';
  const guide=related.find(g=>g.id===plan.guide);
  const dining=directory['dining-news'];
  if(plan.special==='roomNumber' && list.length){
    label='核对楼名';
    note='查到 '+list.length+' 个相关地点。加上楼名可定位教室，例如“理教 308”。';
  } else if(p && plan.special==='teachingLevel'){
    const f=p.floors.find(x=>x.level===plan.level);
    label=p.name+' · '+f.level;
    note='本层收录 '+f.rooms.length+' 间教室，点击地点查看房号和座位数。';
    action='查询教室使用情况';url=quickById.get('classroom')?.url;
  } else if(p && plan.special==='unlistedLevel'){
    label=p.name;
    note='教室目录收录的楼层为 '+p.floors.filter(f=>f.rooms?.length).map(f=>f.level).join('、')+'。请核对楼名和层数。';
  } else if(plan.special==='freeRoom'){
    label='查询空闲教室';note='选择日期和节次，在教务部查询教室占用情况。下方列出已收录教室目录的教学楼。';
    action='查询教室使用情况';url=quickById.get('classroom')?.url;
  } else if(p && plan.special==='power'){
    label=list.length===1?p.name:'电源插座';
    note=list.length===1?p.power:'教学楼的插座分布随教室布局而异。图书馆研修专座配有桌面电源，需符合预约条件。';
  } else if(p && plan.special==='powerUnknown'){
    label=p.name;note='暂未收录这里的插座位置。';
  } else if(p && plan.special==='reading'){
    label='图书馆 · '+plan.level;
    note=plan.spot || p.address;
  } else if(p && plan.special==='libraryArea'){
    const zone=plan.q.includes('东区')?'东区':'西区';
    label='图书馆文印 · '+zone;
    note=byId.get('library-print').floors.flatMap(f=>f.items.filter(i=>i.location.includes(zone)).map(i=>f.level+' · '+i.location)).join('，');
  } else if(p && plan.special==='printPoints'){
    label=list.length===1?p.name:'校内文印';
    note=list.length===1?p.address+'。'+p.hours+'。':'可按楼名或院系缩小范围，如“信管打印”。去分馆前请确认准入条件。';
  } else if(p && plan.special==='nearPrint'){
    label='校内文印';note='暂未计算距离，可按所在楼栋或院系查找打印点。';
  } else if(p && plan.special==='diningLevel'){
    label=p.name+' · '+plan.level;
    const f=p.floors.find(f=>f.level===plan.level);
    const n='〇一二三四五六七八九'[parseInt(plan.level)];
    const rows=p.timetable?.rows.filter(([name])=>name.includes(n))||[];
    note=rows.length?rows.map(row=>row.join(' ')).join('，'):f.items.map(i=>i.name).join('、');
  } else if(p && plan.special==='classroom'){
    label=p.name+' · '+roomFocus(p,plan.room).floor;
    note=roomSummary(p.floors.find(f=>f.level===roomFocus(p,plan.room).floor),plan.room);
    action='查询教室使用情况';url=quickById.get('classroom')?.url;
  } else if(plan.special==='unlisted'){
    label='核对房号';note='教室目录中没有对应房号，请核对课表上的楼名和教室号。';
  } else if(p && plan.special==='hours'){
    label=p.name;
    note=mealHint(p,q)||p.hours;
    if(p.timetable) {
      [action,url]=p.timetable.source;
      if(p.category==='food')note+='。常规参考，当日调整请查通知。';
    } else {action=p.source?.title;url=p.source?.url;}
  } else if(p && plan.special==='floor'){
    const f=p.floors?.find(x=>x.level===plan.level);
    label=p.id==='library-201'?'哲学阅览室':'馆内文印';
    note=f ? [f.level,plan.spot || f.items.map(i=>i.location).join('、')].join(' · ') : p.address;
    if(normalize(plan.spot)==='西区409室外')note+=/几点|时间|闭馆|开门|关门/.test(q)?'。阅览室每日 08:00–22:00，设备独立时段未公布。':' · 彩色打印机 1 台';
  } else if(plan.special==='east'){
    if(plan.level==='3F'){label='东区 · 三层';note='D301、D302 为社会科学阅览厅，每日 06:30–22:30 开放。';}
    else {label='东区 · 二层';note='D201、D202 是自然科学阅览厅，常规时间为每日 06:30–22:30。西区 201 是哲学阅览室。';}
  } else if(plan.special==='unknownPrint'){
    label='楼内文印';note='没有找到符合条件的打印点。可只输入楼名和“打印”，或查看图书馆的文印指南。';
  } else if(plan.special==='unknownFloor'){
    label='核对楼区';note='图书馆目录中没有匹配的楼区或房间记录。请核对东、西区和楼层。';
  } else if(plan.special==='print29' && p){
    label='29 楼 · 地下一层'; note='2024 年招租公告列有 4、7 号图文铺位。当前店铺与营业时间需现场确认。';
    url=p.source.url; action='查看招租公告';
  } else if(plan.special==='sun' && p){
    label='新太阳学生中心';note='2019 年记录指向一层学习区，当前设备状态待确认。';
  } else if(plan.special==='near'){
    label='校内补给点';note='以下按已收录的商店列出，未计算与出发点的距离。请对照楼号选择。';
  } else if(plan.special==='water'){
    label='饮水设施';note='尚无逐楼核实的饮水机位置。可向楼内值班台询问，或补充楼层和附近房号。';
  } else if(plan.special==='sport' && p?.hotline){
    label=p.name;note=p.address+' · 服务台 '+p.hotline;
    action='场馆联系方式';url=p.contactSource;
  } else if(plan.special==='card' && p){
    label='校园卡窗口';note=p.address+' · 010-62767858。'+(/丢|补卡|挂失|遗失/.test(q)?'遗失后请先按校方说明挂失。':'充值也可走线上渠道。');
    action='窗口信息';url=p.source.url;
  } else if(plan.special==='study' && list.some(x=>x.id==='library-201')){
    label='阅览自习';note='图书馆西区 201 与东区二、三层阅览厅常规开放时间均为每日 06:30–22:30。假期另查通知。';
  } else if(plan.special==='meal'||plan.special==='late'){
    label=plan.special==='late'?'晚餐参考':'分餐段查询';
    note=plan.special==='late'?'松林晚餐至 21:30，农园三层至 21:00。不同档口收餐时间有差异。':'点开食堂可按楼层或档口查看时段。';
    note+=' 常规参考，临时调整以当日通知为准。';
    url=dining.url;action='餐饮中心通知';
  }
  if(!label && task && guide) {label='校园助手';note=task.intro;}
  if(!label && !guide) return recommendTask(task,normalize(q)==='201' && !!list.length);
  if (!url && guide){url=guide.url;action=guide.title;}
  return `<aside class="quick-answer task-match" aria-label="查找提示">
    <div class="answer-core"><b>${icon(plan.special==='hours'||['late','meal'].includes(plan.special)?'clock':'pin')}${esc(label||'常用指南')}</b>
    ${note?`<span>${esc(note)}</span>`:''}</div>
    <div class="answer-actions">${p && ['floor','reading','classroom','teachingLevel','diningLevel'].includes(plan.special)?`<a class="section-link direct-answer" href="${esc(hrefFor('place/'+p.id,{from:state.hash,...floorQuery(p.id,q)}))}">查看位置 ${icon('arrow')}</a>`:''}
    ${task?`<a class="section-link" href="${taskHref(task)}">${esc(task.title)} ${icon('arrow')}</a>`:''}
    ${url?externalLink(url,action):''}
    ${plan.special==='water'?'<button class="section-link" data-feedback>补充位置 →</button>':''}</div>
  </aside>`;
}
function cardCaption(p) {
  if(!['search','places','saved'].includes(state.page))return p.summary;
  const query=state.params.get('q');
  const {floor,spot,room}=state.page==='saved'?savedFloor(p.id):floorQuery(p.id,query);
  if(floor) return floor+' · '+(roomSummary(p.floors.find(f=>f.level===floor),room)||spot||p.floors.find(f=>f.level===floor).items.map(i=>i.location).join('、'));
  if(p.category==='food' && p.timetable) return (state.page==='search'?'':'常规参考 · ')+(mealHint(p,query)||p.hours);
  if(p.timetable && /时间|几点|开放|自习|开门|关门|闭馆/.test(query||''))return p.hours;
  return p.summary;
}
function timePanel(p) {
  const t=p.timetable;
  if(!t)return '';
  const link=([title,url])=>externalLink(url,title);
  return `<section class="panel hours-panel" aria-label="常规时段">
    <h2>${icon('clock')}${p.category==='food'?'分时供餐':'常规时段'}</h2>
    <dl>${t.rows.map(([where,when])=>`<div><dt>${esc(where)}</dt><dd>${esc(when)}</dd></div>`).join('')}</dl>
    <p>${esc(t.tip)}</p><div class="time-sources">${link(t.source)}${t.alt?link(t.alt):''}${p.category==='food'?actionLink('dining-news','最新餐饮通知'):''}</div>
  </section>`;
}
function focusFacility(p){
  const floor=p.floors?.find(f=>f.level===floorLevel);
  if(!floor)return '';
  const spot=floor.items.find(i=>normalize(i.location)===normalize(state.params.get('spot')));
  return `<div class="floor-focus">${icon('layers')}<span>${esc(floor.level)} · ${esc(roomSummary(floor,state.params.get('room'))||spot?.location||[...new Set(floor.items.map(i=>i.location))].join('、'))}</span>
    <button data-jump="floor-section">查看楼层 ↓</button></div>${locationUpdate(p)}`;
}
function locationUpdate(p){
  const old=savedFloor(p.id);
  const changed=saved.has(p.id) && p.verified!=='demo' && (old.floor!==floorLevel ||
    (old.spot||'')!==(state.params.get('spot')||'') || (old.room||'')!==(state.params.get('room')||''));
  return changed?`<button class="update-saved" data-store-here="${p.id}">${icon('heart')} 将收藏更新到这里</button>`:'';
}
function placeText(p) {
  const floor=p.floors?.find(f=>f.level===floorLevel) || (p.floors?.length===1?p.floors[0]:null);
  const spot=floor?.items.find(i=>normalize(i.location)===normalize(state.params.get('spot')));
  const position=floor && [floor.level,roomSummary(floor,state.params.get('room'))||spot?.location||floor.items.map(i=>i.location).join('、')].join(' · ');
  const facts=p.timetable;
  const hours=facts && p.category==='food'?facts.rows.map(r=>r.join(' ')).join('\n') : placeTime(p);
  const links=[p.source?.url,p.facilitySource?.url,facts?.source[1],facts?.alt?.[1],p.contactSource];
  return [p.name+(p.verified==='pending'?'（待现场核实）':''),placeAddress(p),position,
    (facts?'常规参考 · ':'')+hours,facts?.tip,p.hotline && '咨询 '+p.hotline,
    p.power,p.note,...new Set(links)].filter(Boolean).join('\n');
}
function searchStart() {
  const examples=[
    ['print','图书馆四楼打印','图书馆四楼打印'],
    ['school','理教 308 在哪','理教308在哪'],
    ['book','小组讨论','小组讨论'],
    ['food','晚餐时间','晚餐'],
    ['shop','便利店','便利店'],
    ['sport','预约运动场地','场地预约']
  ];
  return `<section class="search-start">
    <h1>搜索地点与设施</h1>
    ${searchForm()}
    ${sectionHeading('试试这样搜','全部地点','#places')}
    <div class="prompt-list">${examples.map(([glyph,label,q])=>`<a href="${hrefFor('search',{q})}">${icon(glyph)}${label} ${icon('arrow')}</a>`).join('')}</div>
    ${recent.length || !keepRecent ? recentPanel():''}
  </section>`;
}
function browse() {
  if(state.page==='search' && !state.params.toString())return searchStart();
  const q=state.params.get('q') || '';
  const category=currentCategory();
  const list=filtered();
  const mode=state.params.get('filter');
  const hasFilters=category!=='all' || !!mode;
  const showRelated=state.page==='search' && q && !activeServiceCategory() && !mode;
  const related=showRelated ? ranked(guides.filter(g=>categoryMatches(g)),q) : [];
  const showDemo=showRelated && ['all','study'].includes(category) && synonyms[0].some(t=>q.includes(t));
  const task=showRelated ? taskMatch(q).find(t=>category==='all'||category===t.category) : null;
  const title=state.page==='search'?(q?'搜索结果':'搜索地点与设施'):'找地点';
  return `<section class="browse-header"><h1>${title}</h1>${searchForm(q)}</section>
    ${categories(category)}
    ${serviceFilters()}
    ${category==='food' && !q?mealLinks():''}
    ${filterControls(q)}
    <div class="results-heading">
      <p class="result-count" role="status">${list.length} 个地点${task?' · 1 条办事指引':''}${related.length?` · ${related.length} 篇指南`:''}</p>
      ${hasFilters?'<button class="reset-filters" data-reset-filters>清除筛选</button>':''}
      ${list.length?`<a class="index-link" href="${esc(hrefFor('map',Object.fromEntries(state.params)))}">${icon('map')}校园索引</a>`:''}
    </div>
      ${showRelated && (category==='all'||list.length||task||related.length)?quickAnswer(q,list,task,related):''}
    ${list.length?collection(list):''}
    ${showDemo?demoLink():''}
    ${!list.length && !related.length && !showDemo && !task && !(showRelated && category==='all' && ['water','unknownPrint','unknownFloor'].includes(queryPlan(q).special)) ? empty('没有找到匹配的地点或指南',hasFilters?'清除筛选，再试试当前关键词。':'试试楼名、简称或设施名，例如“理教”“便利店”。'):''}
    ${related.length?`<section class="guide-results">${sectionHeading('相关官方指南','全部指南','#guides')}<div class="guide-grid">${related.map(guideCard).join('')}</div></section>`:''}`;
}
function externalLink(url,label,className='section-link',glyph='external') {
  return `<a class="${className}" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon(glyph)}</a>`;
}
function renderFloors(p) {
  const floors=p.floors || [];
  if (!floors.length) return '';
  const floor=floors.find(f=>f.level===floorLevel) || floors[0];
  const spot=state.params.get('spot');
  const demo=p.verified==='demo';
  const tabs=floors.map(f=>`<button class="floor-tab ${f===floor?'active':''}"
    data-floor="${esc(f.level)}" aria-pressed="${f===floor}" title="${esc(f.name)}">${esc(f.level)}</button>`);
  return `<section class="panel" id="floor-section" tabindex="-1">
    <div class="floor-heading"><h2>${icon('layers')}楼层与设施</h2>
      ${floors.length>1?`<div class="floor-tabs" role="group" aria-label="选择楼层">${tabs.join('')}</div>`:`<span>${esc(floor.level)} · ${esc(floor.name)}</span>`}
    </div>
    ${demo?`<div class="demo-plan" aria-hidden="true">${floor.items.map(i=>`<span>${icon('plug')}${esc(i.location.replace('示意空间 · ',''))}</span>`).join('')}</div>`:''}
    ${roomTable(p,floor)}
    <div aria-live="polite">${floor.items.map(i=>`<div class="facility-item ${spot && normalize(i.location)===normalize(spot)?'matched-facility':''}">
      <span class="facility-symbol">${icon(i.type==='socket'?'plug':i.type==='printer'?'print':'pin')}</span>
      <div><h3>${!demo && floor.items.length>1?`<button class="choose-spot" data-focus-spot="${esc(i.location)}" aria-pressed="${normalize(spot)===normalize(i.location)}">${esc(i.location)}${icon('pin')}</button>`:esc(i.location)}</h3><p>${i.placeId?actionLink(i.placeId,i.name):esc(i.name)}</p>${i.note?`<small>${esc(i.note)}</small>`:''}</div>
    </div>`).join('')}</div>
    ${p.facilitySource?externalLink(p.facilitySource.url,p.facilitySource.title):''}
  </section>`;
}
function serviceAction(p) {
  if (p.action) return p.action;
  if(p.id==='campus-card-center')return byGuideId.get('guide-21');
  if(p.id==='place-old-geo')return byGuideId.get('guide-25');
  if (p.category==='teaching' && p.floors?.some(f=>f.rooms?.length)) return quickById.get('classroom');
  if (p.category==='sport') return quickById.get('venue');
  if (p.category==='food') return byGuideId.get('guide-12');
  if (['library','library-201','library-east'].includes(p.id)) return byGuideId.get('guide-01');
  return null;
}
async function copyLocation(id) {
  const p=byId.get(id);
  if(!p || p.verified==='demo')return;
  const text=placeText(p);
  try {
    await navigator.clipboard.writeText(text);
    toast('已复制地点、时段和来源');
  } catch {
    if(state.id!==id)return;
    const area=document.createElement('textarea');
    area.value=text;
    area.rows=6;
    area.readOnly=true;
    area.className='copy-text';
    area.setAttribute('aria-label','地点信息，可手动复制');
    main.querySelector('.copy-text')?.remove();
    main.querySelector('.place-actions').after(area);
    area.focus();
    area.select();
    toast('浏览器未开放剪贴板，已选中文字，请手动复制');
  }
}
function detailBack() {
  const from=state.params.get('from') || '';
  const names={home:'首页',places:'地点列表',map:'校园索引',search:'搜索结果',saved:'我的收藏',about:'关于与来源',assistant:'校园助手'};
  const origin=/^#(home|places|map|search|saved|about|assistant)(?:\/[a-z-]+)?(?:\?[^#]*)?$/.exec(from);
  const target=origin && (!from.split('?')[0].includes('/') || (origin[1]==='assistant' && taskIndex.has(from.split('?')[0].slice(11)))) ? from : '#places';
  return `<a class="back-link" data-back href="${esc(target)}">${icon('back')}返回${names[origin?.[1]] || '地点列表'}</a>`;
}
function mapActions(p,parent){
 if(p.verified==='demo')return '';
 const poi=metadata.amap?.[p.id],building=metadata.amap?.[p.parentId];
 const term=parent?.name||p.mapQuery||({'familymart':'29楼','print-29':'29楼','wumart':'45甲楼','place-dorm-hall':'28楼'})[p.id]||(p.id.startsWith('print-')&&p.area!=='生活区'?p.area:p.name);
 const q=encodeURIComponent((term.startsWith('北京大学')?'':'北京大学 ')+term);
 const url=(poi||building)?'https://www.amap.com/place/'+(poi||building):'https://uri.amap.com/search?keyword='+q+'&city=北京&src=yanyuan&callnative=0';
 const mapLink=mapPoint(p)?`<a class="button primary" href="${esc(hrefFor('map',{focus:p.id,floor:floorLevel,spot:state.params.get('spot'),room:state.params.get('room')}))}">${icon('map')}查看校园图</a>`:'';
 const label=poi?'高德地图':building?'高德 · 所属建筑':'高德搜索';
 return `${mapLink}<details class="external-maps"><summary class="button secondary">${icon('pin')}地图导航 ${icon('chevron')}</summary>
   <div>${externalLink(url,label)}${externalLink('https://map.baidu.com/search/'+q,'百度地图搜索')}</div>
 </details>`;
}
function detail() {
  const p=byId.get(state.id);
  if (!p) return empty('这处地点还没有收录','可以返回地点列表，或补充你希望看到的地点。');
  const subgroup=serviceCategory(p.subcategory);
  const parent=byId.get(p.parentId);
  const children=realPlaces.filter(item=>item.parentId===p.id);
  const related=realPlaces.filter(item=>item.category===p.category && item.id!==p.id &&
    item.parentId!==p.id && item.id!==p.parentId)
    .sort((a,b)=>Number(b.subcategory===p.subcategory)-Number(a.subcategory===p.subcategory)).slice(0,3);
  const demo=p.verified==='demo';
  const statusText={
    official:'开放安排与准入要求以校方近期公告为准，设备状态请以现场为准。',
    pending:'现有资料来自历史指南或早期记录。出发前请确认入口与服务时间。',
    demo:'本页楼层和插座位置均为虚构示例，仅供体验楼层切换。'
  };
  const action=serviceAction(p);
  const photo=placePhoto(p);
  const visual=photo||p.category==='food';
  const cover=visual?`<figure class="detail-media">
    ${photo?`<button class="detail-cover${photo.width<300?' tiny-photo':''}" data-zoom-photo="${p.id}" aria-label="放大查看${esc(photo.caption)}与照片来源" aria-haspopup="dialog">
      ${scene(p)}<span class="zoom-icon">${icon('search')}</span>
    </button><figcaption>${esc(photo.caption)}</figcaption>
    <details class="attribution"><summary>照片与署名</summary>${photoCredit(p)}</details>`:
    `<div class="detail-cover">${scene(p)}</div><figcaption>校园餐桌 · 餐饮类插图</figcaption>`}
  </figure>`:'';

  return `${detailBack()}
    <div class="detail-layout ${visual?'with-view':''} ${floorLevel?'floor-chosen':''}">
      <div class="detail-main">
        <section class="detail-intro">
          <div class="detail-heading">
            <div>
              <p class="detail-category">${icon(cat(p.category).icon)}${cat(p.category).name}${subgroup?' · '+esc(subgroup.name):''}
                <span class="verification ${p.verified}">${status(p)}</span>
              </p>
              <h1 id="place-heading">${esc(p.name)}</h1>
            </div>
            ${favButton(p)}
          </div>
          ${demo?`<p class="notice">${statusText.demo}</p>`:`${focusFacility(p)}<p class="detail-summary">${esc(p.summary)}</p>
    ${p.power?`<p class="power-tip">${icon('plug')}${esc(p.power)}</p>`:''}
            <div class="detail-info">
              <div class="info-cell"><small>${icon('pin')}所在位置</small>${esc(placeAddress(p))}</div>
              <div class="info-cell"><small>${icon('clock')}${p.timetable?'常规时段':'开放时间'}</small>${esc(placeTime(p))}</div>
              ${placeServices(p)}
              ${p.hotline?`<div class="info-cell"><small>${icon('chat')}场馆咨询</small><a class="contact-number" href="tel:${p.hotline}">${p.hotline}</a> · ${externalLink(p.contactSource,'体育教研部')}</div>`:''}
              ${parent?`<div class="info-cell parent-link"><small>${icon('school')}所属建筑</small><a href="${esc(placeLink(parent.id))}">${esc(parent.name)} →</a></div>`:''}
            </div>
            <div class="place-actions">
              ${mapActions(p,parent)}
              ${action?externalLink(action.url,action.label || action.title,'button secondary'):''}
              <button class="button share-place" data-copy-place="${p.id}">${icon('copy')}复制地点</button>
            </div>`}
          ${p.id==='shaoyuan'?actionLink('yiyuan','查看艺园的供餐记录'):''}
        </section>
        <div class="detail-lower">
        ${renderFloors(p)}
        ${timePanel(p)}
        ${localDirectory(p)}
        ${p.note && !demo ? `<section class="panel"><h2>出发前看看</h2><p>${esc(p.note)}</p></section>`:''}
        </div>
      </div>
      <div class="detail-rail">
        ${cover}
        <aside class="detail-aside">
        ${!demo?suggestionsForPlace(p):''}
        ${children.length ? `<section class="panel"><h2>楼内地点</h2>${children.map(child=>
          `<a class="child-link" href="${esc(placeLink(child.id))}">${esc(child.name)} ${icon('chevron')}</a>`).join('')}</section>`:''}
        <section class="panel">
          <h2>${demo?'演示说明':'信息来源'}</h2>
          <p>${demo?'切换楼层，查看各层示例插座的数量和方位。':statusText[p.verified]}</p>
          ${p.source?.url?externalLink(p.source.url,p.source.title,'source-link'):''}
          ${(p.additionalSources||[]).map(ref=>externalLink(ref.url,ref.title,'section-link')).join('')}
          ${!demo?`<small class="source-date">资料整理于 ${esc(p.updated)}</small>`:''}
        </section>
        <section class="panel">
          <button class="button secondary" data-feedback data-feedback-place="${demo?'':esc(p.name)}">${icon('flag')}${demo?'补充真实插座位置':'补充或更正'}</button>
        </section>
        </aside>
      </div>
    </div>
    ${related.length && !demo?`<section class="related-section">${sectionHeading('同类地点','查看同类',hrefFor('places',{category:p.category}))}
      <div class="places-grid">${related.map(card).join('')}</div></section>`:''}`;
}

// 在本标签页内保留最多 6 处，不保留查询词或来源页面。
let recent=[];
let keepRecent=true;
try {
  keepRecent=sessionStorage.getItem('yanyuan-remember')!=='off';
  const entries=JSON.parse(sessionStorage.getItem('yanyuan-recent')||'[]');
  if(keepRecent && Array.isArray(entries)) recent=entries.filter(x=>x && byId.has(x.id)).slice(0,6);
} catch { /* 浏览器限制时使用内存 */ }
function storeVisit(reset=false) {
  if(reset) recent=[];
  else {
    const p=byId.get(state.id);
    if(!keepRecent || state.page!=='place' || !p || p.verified==='demo')return;
    const current=p.floors?.find(f=>f.level===floorLevel);
    const spot=current?.items.find(i=>normalize(i.location)===normalize(state.params.get('spot')))?.location;
    recent=[{id:p.id,floor:current?.level,spot,...roomFocus(p,state.params.get('room'))},...recent.filter(x=>x.id!==p.id)].slice(0,6);
  }
  try{
    sessionStorage.setItem('yanyuan-remember',keepRecent?'on':'off');
    sessionStorage.setItem('yanyuan-recent',JSON.stringify(recent));
  }catch{ /* 当前页面仍可清除 */ }
}
function recentPanel() {
  return `<section class="recent-panel">
    <div class="recent-title"><h2>最近查看</h2><span>仅本标签页</span>
      <button class="section-link" data-remember>${keepRecent?'关闭记录':'开启记录'}</button>
      ${recent.length?'<button class="section-link" data-clear-history>清空</button>':''}
    </div>
    ${keepRecent && recent.length ? `<div class="recent-list">${recent.map(({id,floor,spot,room})=>`<a class="child-link" href="${esc(hrefFor('place/'+id,{from:state.hash,floor,spot,room}))}"><span>${esc(byId.get(id).name)}${floor?`<small> · ${esc(room?room+' 教室':spot||floor)}</small>`:''}</span>${icon('arrow')}</a>`).join('')}</div>`:'<p>'+(keepRecent?'看过的地点会留在这里，最多 6 处。':'浏览记录已关闭。')+'</p>'}
  </section>`;
}
// 收藏的楼层只在点击收藏时记录，之后的浏览不会改变收藏位置。
const savedLocations=new Map(readList('saved-locations').filter(x=>x && saved.has(x.id)).map(x=>[x.id,x]));
function savedFloor(id){
  const item=savedLocations.get(id);
  const f=item && byId.get(id)?.floors?.find(x=>x.level===item.floor);
  return f?{floor:f.level,...roomFocus(byId.get(id),item.room),spot:f.items.find(x=>x.location===item.spot)?.location}:{};
}
function saveLocation(id){
  const place=byId.get(id);
  savedLocations.delete(id);
  if(saved.has(id) && place?.floors?.length && place.verified!=='demo'){
    const focus=state.page==='place' && state.id===id ? {floor:floorLevel,spot:state.params.get('spot'),room:state.params.get('room')} :
      floorQuery(id,state.params.get('q'));
    const f=place.floors.find(x=>x.level===focus.floor);
    if(f)savedLocations.set(id,{id,floor:f.level,...roomFocus(place,focus.room),spot:f.items.find(x=>x.location===focus.spot)?.location});
  }
  return saveStore('saved-locations',[...savedLocations.values()]);
}
function savedPage() {
  const all=[...saved].reverse().map(id=>byId.get(id)).filter(p=>p && p.verified!=='demo');
  const groups=cats.filter(c=>c.id==='all'||all.some(p=>p.category===c.id));
  const current=groups.some(c=>c.id===currentCategory())?currentCategory():'all';
  const list=all.filter(p=>current==='all'||p.category===current);
  const demo=saved.has('socket-demo');
  return `<header class="page-intro"><h1>我的收藏</h1><p>本机已收藏 ${all.length} 个地点</p></header>
    ${groups.length>2?`<nav class="filter-pills saved-groups" aria-label="按类别查看收藏">${groups.map(c=>`<a href="${esc(hrefFor('saved',{category:c.id}))}" class="filter-pill ${c.id===current?'active':''}" ${c.id===current?'aria-current="page"':''}>${c.name} · ${c.id==='all'?all.length:all.filter(p=>p.category===c.id).length}</a>`).join('')}</nav>`:''}
    ${list.length?collection(list):''}${demo && current==='all'?demoLink():''}
    ${!all.length && !demo?empty('还没有收藏地点','点击地点右侧的爱心，常去的地方就能在这里找到。'):''}
    ${recentPanel()}`;
}
function guidesPage() {
  const selected=currentCategory();
  const q=state.params.get('q') || '';
  const available=cats.filter(c=>c.id==='all'||guides.some(g=>g.category===c.id));
  const options=Object.fromEntries(available.map(c=>[c.id,c.id==='all'?'全部指南':c.name]));
  const list=ranked(guides.filter(g=>selected==='all' || g.category===selected),q);
  const venue=quickById.get('venue');
  return `<section class="browse-header"><h1>官方指南</h1>${searchForm(q,false,'guides')}</section>
    <div class="filter-bar">${pills(options,'guide-category',selected,'指南类别')}</div>
    <div class="results-heading">
      <p class="result-count">${list.length} 项指南 · 访问校方页面需联网</p>
      ${q || selected!=='all'?'<a class="reset-filters" href="#guides">重置</a>':''}
    </div>
    ${list.length && !q && selected==='all' ? available.slice(1).map(c=>`<section class="guide-group">
      <h2>${cat(c.id).name}</h2><div class="guide-grid">${list.filter(g=>g.category===c.id).map(guideCard).join('')}</div>
    </section>`).join('') : list.length?`<div class="guide-grid">${list.map(guideCard).join('')}</div>`:
    `<div class="empty-state"><h2>没有找到相符的指南</h2>
      ${selected==='sport'||/场馆|体育|运动/.test(q)?externalLink(venue.url,venue.label,'button secondary'):
      '<a class="section-link" href="#guides">查看全部指南 →</a>'}</div>`}`;
}

function mapPoint(p){
 const points=metadata.mapPoints||{};
 return points[p.id]||points[p.parentId];
}
function campusMap(p){
  const point=mapPoint(p);
  const [x,y]=point||[50,50];
  const description=point?(p.parentId?'所属楼宇示意':'楼宇与区域示意'):'该地点暂无地图标注';
  return `<figure class="map-figure">
    <div class="map-frame">
      <a class="campus-window ${point?'':'overview'}" href="assets/campus-map.jpg" target="_blank" rel="noopener" aria-label="新窗口打开校园图原图">
        <span class="campus-paper" style="--cx:${x}%;--cy:${y}%">
          <img src="assets/campus-map.jpg" width="3608" height="2568" alt="北京大学校园图">
          ${point?`<i class="campus-marker" style="left:${x}%;top:${y}%"></i>`:''}
        </span>
      </a>
      ${point?`<button type="button" class="map-zoom" aria-label="全图模式" aria-pressed="false">${icon('map')}<span>看全图</span></button>`:''}
    </div>
    <figcaption><span>${description}</span><a href="${safeUrl(metadata.mapSource.url)}" target="_blank" rel="noopener">底图 · 北大图书馆 ↗</a></figcaption>
    <div class="map-now" aria-live="polite" aria-atomic="true">
      <div><h2><b>${num(p)}</b>${esc(p.name)}</h2><p>${esc(p.address)}</p></div>
      <a class="section-link" href="${esc(placeLink(p.id))}">查看详情 ${icon('arrow')}</a>
    </div>
  </figure>`;
}
const areas=['教学区','图书馆','生活区','体育区','文化景观','校门','其他地点'];
function regionOf(place) {
  const top=byId.get(place.parentId)||place;
  if(top.id==='library')return '图书馆';
  if(top.id.endsWith('-gate'))return '校门';
  if(top.category==='teaching')return '教学区';
  if(top.category==='sport')return '体育区';
  if(top.subcategory==='culture')return '文化景观';
  if(top.category==='food'||top.subcategory==='shopping'||top.id==='new-sun-center')return '生活区';
  return areas.includes(top.area)?top.area:'其他地点';
}

const landmarks=[
  ['library','场馆 ⑤'],['place-centennial-hall','场馆 ⑧'],['first-gym','场馆 ④'],['second-gym','场馆 ⑦'],
  ['yijiao','教学科研 12'],['place-wenshi','教学科研 26'],['lijiao','教学科研 31'],
  ['place-campus-hospital','生活服务 19'],['qiudeba','场馆 ⑫'],['jiayuan','生活服务 13'],
  ['xueyi','生活服务 16'],['xuewu','生活服务 5'],['yannan','生活服务 10'],['nongyuan','生活服务 11'],['yiyuan','生活服务 12']
];
function areaNumbers(groups) {
  const refs=landmarks.filter(([id])=>groups.some(g=>g.items.some(p=>p.id===id)));
  return `<section class="number-index" aria-label="编号与图例">
    <details class="map-lookup" name="map-reference">
      <summary>按站内编号查找</summary>
      <div class="slim-zones">
        ${groups.map(g=>`<div class="pin-group" data-zone="${g.id}">
          <button class="pick-zone" data-jump="${g.id}">${g.area}</button>
          <div>${g.items.map(p=>`<button type="button" data-pin="${p.id}" aria-label="${num(p)} ${esc(p.name)}" title="${esc(p.name)}" aria-pressed="false">${num(p)}</button>`).join('')}</div>
        </div>`).join('')}
      </div>
    </details>
    <details class="map-lookup" name="map-reference">
      <summary>校方地图图例</summary>
      <p>以下是 2014 年校方地图上的编号，和本站的地点编号不同。</p>
      <div class="map-legend">${refs.map(([id,label])=>`<button data-pin-ref="${id}"><span>${esc(byId.get(id).name)}</span><b>${label}</b></button>`).join('')||'当前范围暂无图例对照。'}</div>
      ${actionLink('link-campus-map','校方地图原图（PDF）')}
    </details>
  </section>`;
}
// 全站固定编号。按区域连续排列，楼内地点紧跟所属建筑。筛选不改变编号。
const orderedIds = areas.flatMap(a=>{
  const list=realPlaces.filter(p=>regionOf(p)===a);
  return list.filter(p=>!list.includes(byId.get(p.parentId))).flatMap(p=>[p.id,...list.filter(c=>c.parentId===p.id).map(c=>c.id)]);
});
function num(p){return String(orderedIds.indexOf(p.id)+1).padStart(2,'0')}
function pointTo(id) {
  const holder=main.querySelector('.index-selection');
  const p=byId.get(id);
  if(!holder || !p || holder.dataset.chosen===id)return;
  const pin=main.querySelector('[data-pin="'+CSS.escape(id)+'"]');
  if(!pin)return;
  holder.dataset.chosen=id;
  main.querySelector('[data-pin][aria-pressed="true"]')?.setAttribute('aria-pressed','false');
  pin.setAttribute('aria-pressed','true');
  main.querySelector('[data-point].point-on')?.classList.remove('point-on');
  main.querySelector('[data-point="'+CSS.escape(id)+'"]')?.classList.add('point-on');
  main.querySelector('[data-zone].zone-on')?.classList.remove('zone-on');
  const zone=pin.closest('[data-zone]');
  zone.classList.add('zone-on');
  for(const button of main.querySelectorAll('.map-tools .area-label'))button.classList.toggle('selected-area',button.dataset.jump===zone.dataset.zone);
  for(const marker of main.querySelectorAll('[data-pin-ref]'))marker.classList.toggle('map-chosen',marker.dataset.pinRef===(p.parentId||id));
  holder.innerHTML=campusMap(p);
  syncMapScale(holder);
}
function syncMapScale(holder) {
  const control=holder.querySelector('.map-zoom');
  if (!control)return;
  const wide=holder.classList.contains('show-campus');
  control.setAttribute('aria-pressed',String(wide));
  control.querySelector('span').textContent=wide?'看局部':'看全图';
}
function initMap(selected) {
  if (state.page!=='map')return;
  const rows=main.querySelector('.area-directory');
  if (!rows)return;
  const holder=main.querySelector('.index-selection');
  const requested=selected || state.params.get('focus') || rows.dataset.best || null;
  const row=requested && rows.querySelector('[data-point="'+CSS.escape(requested)+'"]');
  pointTo(row?.dataset.point || rows.querySelector('[data-point]')?.dataset.point);
  if(row && !selected && matchMedia('(min-width:901px)').matches){
    rows.scrollTop=row.getBoundingClientRect().top-rows.getBoundingClientRect().top-rows.clientHeight/2+row.clientHeight/2;
  }
  holder.addEventListener('click',event=>{
    if(!event.target.closest('.map-zoom'))return;
    holder.classList.toggle('show-campus');
    syncMapScale(holder);
  });
  const tools=main.querySelector('.map-tools');
  tools.querySelector('select').addEventListener('change',event=>{
    const area=event.target.value;
    if(!area)return;
    main.querySelector('[data-jump="'+CSS.escape(area)+'"]')?.click();
    event.target.value='';
  });
  tools.querySelector('[data-map-top]').addEventListener('click',()=>{
    main.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
  });
  tools.querySelector('[data-return-map]').addEventListener('click',()=>{
    holder.focus({preventScroll:true});
    holder.scrollIntoView({block:'start'});
  });
  tools.querySelector('[data-return-row]').addEventListener('click',()=>{
    const target=rows.querySelector('.point-on');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'center'});
  });
  for(const type of ['focusin','pointermove']) rows.addEventListener(type,event=>{
    const row=event.target.closest('[data-point]');
    if (row && (type!=='pointermove' || (event.pointerType==='mouse' && !main.querySelector('.index-row:focus-visible'))))pointTo(row.dataset.point);
  });
}
function indexRow(p,indented=false) {
  const title=mapPoint(p)?'在校园图查看':'查看地址';
  return `<div class="location-row">
    <button class="locate" data-map-select="${p.id}" aria-label="${title} · ${esc(p.name)}" title="${title}">${icon(mapPoint(p)?'pin':'info')}</button>
    <a data-point="${p.id}" class="index-row ${indented?'nested':''}" href="${esc(placeLink(p.id))}">
      <b class="row-num">${num(p)}</b>
      <span>${esc(p.name)}${p.verified==='pending'?'<small>待现场核实</small>':''}</span>
      <span class="row-category">${indented?'楼内设施':cat(p.category).name}</span>${icon('chevron')}
    </a></div>`;
}
function areaSection({area,id,items}) {
  const top=items.filter(p=>!items.includes(byId.get(p.parentId)));
  return `<section class="area-section" id="${id}" tabindex="-1">
    ${sectionHeading(area+'<small>'+items.length+' 处</small>')}
    ${top.map(p=>indexRow(p)+items.filter(c=>c.parentId===p.id).map(c=>indexRow(c,true)).join('')).join('')}
    <button class="region-top" data-jump="area-nav">返回区域列表 ↑</button>
  </section>`;
}
// 建议项保留检索词和楼层信息，点选后在索引页显示对应地点。
function mapSuggest(input) {
  hideSuggestions();
  const q=input.value.trim();
  if(!q)return;
  const items=ranked(realPlaces,q).slice(0,5);
  if(!items.length)return;
  const menu=$('#matches');
  menu.innerHTML=items.map((p,i)=>`<div id="option-${i}" role="option" aria-selected="false"
    data-direct="${esc(hrefFor('map',{q,focus:p.id}))}" data-suggest="${esc(p.name)}">
    ${icon(mapPoint(p)?'pin':'info')}<span>${esc(p.name)}</span><small>${regionOf(p)}</small></div>`).join('');
  menu.hidden=false;
  input.setAttribute('aria-expanded','true');
}
function mapPage() {
  const list=filtered();
  const groups=areas.map((area,i)=>({area,id:'area-'+i,items:list.filter(p=>regionOf(p)===area).sort((a,b)=>Number(num(a))-Number(num(b)))}))
    .filter(group=>group.items.length);
  const q=state.params.get('q')||'';
  const mode=state.params.get('filter');
  const listHref=hrefFor(q?'search':'places',{...Object.fromEntries(state.params),focus:'',floor:'',room:'',spot:''});
  const hasFilters=['q','category','subcategory','filter','sort'].some(key=>state.params.has(key));
  const count=list.filter(mapPoint).length;
  return `<header class="browse-header"><h1>校园索引</h1>${searchForm(q,false,'map')}</header>
    ${categories(currentCategory())}${serviceFilters()}
    <div class="results-heading">
      <p class="result-count" role="status">${mode && filters[mode]?filters[mode]+' · ':''}${list.length} 个地点${count<list.length?` · ${count} 个已标注`:''}</p>
      ${hasFilters?'<a class="reset-filters" href="#map">清除筛选</a>':''}
      <a href="${esc(listHref)}" class="index-link">${icon('grid')}地点列表</a>
    </div>
    ${list.length?`<div class="index-layout">
      <nav class="map-tools" aria-label="快速定位">
        <select aria-label="按区域跳转">
          <option value="">按区域跳转</option>
          ${groups.map(g=>`<option value="${g.id}">${g.area} · ${g.items.length} 处</option>`).join('')}
        </select>
        ${groups.map(g=>`<button class="area-label" data-jump="${g.id}">${g.area}<span>${g.items.length}</span></button>`).join('')}
        <button type="button" data-return-map>${icon('map')}地图</button>
        <button type="button" data-return-row>${icon('pin')}定位到目录</button>
        <button type="button" data-map-top aria-label="返回顶部">${icon('arrow')}</button>
      </nav>
      <div class="area-nav" id="area-nav" tabindex="-1">
        <div class="index-selection" tabindex="-1"></div>
        ${areaNumbers(groups)}
      </div>
      <div class="area-directory" data-best="${q?list[0].id:''}" role="region" aria-label="地点目录">${groups.map(areaSection).join('')}</div>
    </div>`:`<div class="empty-state">${icon('map')}<h2>没有找到符合条件的地点</h2>
      <p>试试楼名、简称或设施名，例如“理教”“自助打印”。</p>
      <a class="button secondary" href="#map">查看全部地点 ${icon('arrow')}</a></div>`}`;
}

// 校园助手复用官方指南与站内地点。外部链接只在点击后打开。
const tasks = window.CAMPUS_TASKS;
const taskIndex = new Map(tasks.map(t=>[t.id,t]));
const directory = {
  ...handbook.links,
  'dining-news':handbook.sources['task-evening-meal'].find(x=>x.title.includes('通知公告'))
};
function taskHref(t) {return '#assistant/'+t.id}
function taskMatch(query) {
  const plan=queryPlan(query);
  if('task' in plan)return plan.task && taskIndex.has(plan.task)?[taskIndex.get(plan.task)]:[];
  const q=normalize(query);
  if(q.length<2) return [];
  return tasks.map(t=>{
    const words=[t.title,...t.terms.split('|')].map(normalize);
    const score=Math.max(...words.map(w=>q===w ? 100 : q.includes(w) ? w.length*5 : w.includes(q) ? 2 : 0));
    return {t,score};
  }).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.t);
}
function actionLink(id,label) {
  if (byId.has(id)) return `<a class="section-link" href="${esc(placeLink(id))}">${esc(label || byId.get(id).name)} ${icon('arrow')}</a>`;
  const entry=directory[id] || byGuideId.get(id) || quickById.get(id);
  if (!entry) return '';
  return externalLink(entry.url,label || entry.title || entry.label);
}
function taskLink(t,short=false) {
  return `<a class="path-link" href="${taskHref(t)}" ${state.page==='assistant' && state.id===t.id?'aria-current="page"':''}>
    ${icon(t.icon)}<span>${esc(t.title)}${short?'':`<small>${esc(t.intro)}</small>`}</span>${icon('arrow')}</a>`;
}
function recommendTask(t,ambiguous=false) {
  if (!t && !ambiguous) return '';
  return `<div class="task-match">${ambiguous?`<p>多个楼栋可能都有 201 室。以下是收录的相关地点，请对照楼名和楼区。</p>`:''}
  ${t?`<b>校园助手</b>${taskLink(t)}`:''}</div>`;
}
function mediaPanel(k) {
  const m=handbook.media[k];
  if (!m) return '';
  const video=m.kind==='video';
  const label=video?'看步骤演示':'听行前提示';
  return `<details class="how-media">
    <summary>${icon(video?'gallery':'info')}<span>${label}<small>${video?'约 21 秒 · 附文字步骤':'合成语音 · 附文字稿'}</small></span></summary>
    <${m.kind} aria-label="${esc(m.title)}" src="${esc(m.file)}" preload="none" controls playsinline>${esc(m.title)}</${m.kind}>
    <div class="script-text">${m.lines.map(line=>`<p>${esc(line)}</p>`).join('')}</div>
  </details>`;
}
function mealLinks(){
  return `<div class="meal-links" aria-label="按餐段查找食堂">${['早餐','午餐','晚餐'].map(q=>`<a class="section-link" href="${esc(hrefFor('search',{q}))}">${q}时段 ${icon('arrow')}</a>`).join('')}</div>`;
}
function taskSheet(t) {
  const refs=[...(t.refs||[]).flatMap(id=>handbook.sources[id]||[]),...(handbook.media[t.media]?.sources||[])];
  const sources=Array.from(new Map(refs.map(r=>[r.url,r])).values());
  const places=(t.places||[]).map(id=>actionLink(id)).join('');
  return `<article class="task-sheet" data-task="${t.id}">
    <header><span>${icon(t.icon)} ${cat(t.category).name}</span><h2>${esc(t.title)}</h2><p>${esc(t.intro)}</p></header>
    <ol class="steps">${t.steps.map(([name,desc,id])=>`<li><div><h3>${esc(name)}</h3><p>${esc(desc)}</p>${id?actionLink(id):''}</div></li>`).join('')}</ol>
    ${t.note?`<p class="dated-note">${esc(t.note)}</p>`:''}
    ${t.id==='meal'?mealLinks():''}
    ${t.id==='print'?'<a class="section-link" href="#places?category=service&subcategory=print">查看全部文印点</a>':''}
    ${['room','building'].includes(t.id)?'<div class="task-examples"><a href="#search?q=理教308">试查理教 308</a><a href="#places?category=teaching">浏览教学楼</a></div>':''}
    ${mediaPanel(t.media)}
    ${places?`<section class="task-targets"><h3>相关地点</h3><div>${places}</div></section>`:''}
    ${t.links?`<section class="task-targets"><h3>更多资料</h3><div>${t.links.map(id=>actionLink(id)).join('')}</div></section>`:''}
    ${t.other?`<section class="task-targets"><h3>接着查</h3><div>${t.other.map(k=>taskLink(taskIndex.get(k),true)).join('')}</div></section>`:''}
    ${sources.length?`<details class="ref-list"><summary>资料来源</summary>${sources.map(r=>externalLink(r.url,r.title)).join('')}</details>`:''}
  </article>`;
}
function assistantPage() {
  const active=taskIndex.get(state.id);
  return `<header class="page-intro task-title"><h1>校园助手</h1>${active?'<a class="section-link" href="#assistant">回到问答</a>':''}</header>
    <div id="assistant-app" class="assistant-layout ${active?'reading':''}">
      ${active?taskSheet(active):`<div class="assist-intro">${window.YanAssistant.tpl()}
      <section class="assist-direct">${sectionHeading('常用服务','官方指南','#guides')}
        <div class="assistant-links">
          <a href="${hrefFor('guides',{q:'教室资源'})}">${icon('school')}空闲教室查询说明${icon('arrow')}</a>
          ${quickLink(quickById.get('venue'))}
          ${externalLink(directory['campus-life-guide'].url,directory['campus-life-guide'].title,'section-link')}
        </div>
      </section></div>`}
      <nav class="assistant-shortcuts" aria-label="按任务查找">
        ${sectionHeading('办事指南')}
        <div class="task-list">${active?tasks.map(t=>taskLink(t,true)).join(''):
            [['上课与自习',['room','building','study','print']],['校园生活',['meal','buy','sport','hall']],['手续与服务',['card','cert','dorm','repair']]].map(([label,ids])=>
              `<section class="task-group"><h3>${label}</h3><div>${ids.map(id=>taskLink(taskIndex.get(id),true)).join('')}</div></section>`).join('')}</div>
        <p class="task-foot">文字和随附音视频可离线查看，校方网页需要联网。</p>
      </nav>
    </div>`;
}
function suggestionsForPlace(p) {
  const byPlace={
    'library':['study','print'],'library-east':['study'],'library-201':['study','print'],'library-print':['print'],
    'place-old-geo':['study','room'],'place-dorm-hall':['dorm'],'place-centennial-hall':['hall'],
    'campus-card-center':['card'],'place-hesheng':['study'],'pku-bookstore':['buy'],'print-29':[],'new-sun-print':[]
  };
  const byGroup={teaching:['building','room'],study:['study'],food:['meal'],sport:['sport'],print:['print'],shopping:['buy']};
  const choices=byPlace[p.id] || byGroup[p.subcategory] || byGroup[p.category];
  if(!choices?.length) return '';
  return `<section class="panel action-panel"><h2>校园助手</h2>${choices.map(id=>taskLink(taskIndex.get(id),true)).join('')}</section>`;
}
function localDirectory(p) {
  let lines=[], title='', tip='';
  if(['library','library-east','library-201','place-hesheng'].includes(p.id)){
    title='总馆楼区速查';
    lines=[['东区 · 二层','自然科学阅览厅 D201、D202','library-east'],['东区 · 三层','社会科学阅览厅 D301、D302','library-east'],['西区 · 一层','借还总台 109','library-counter'],['南配楼 · B1','和声厅','place-hesheng']];
    tip='东区 D201 与西区 201 分属不同楼区。';
  }
  if(['familymart','print-29'].includes(p.id)){
    title='29 楼地下商业区';
    tip='2024 年招租记录，仅供辨认历史铺位。请以现场店招为准。';
    lines=[['1 号','全家便利店','familymart'],['4、7 号','图文服务','print-29'],['13 号','水果店']];
  }
  if (!lines.length) return '';
  return `<section class="panel local-directory"><h2>${title}</h2><p>${tip}</p>
  ${lines.map(([name,label,to])=>`<div><strong>${name}</strong>${to && to!==p.id?actionLink(to,label):`<span>${label}</span>`}</div>`).join('')}</section>`;
}
function placeServices(p) {
  const list=[...new Set(p.features?.length?p.features:p.tags||[])].filter(f=>!f.includes('待核实'));
  return list.length?`<div class="info-cell"><small>${icon('layers')}设施服务</small>${esc(list.join('、'))}</div>`:'';
}
function about(){
 return `<header class="page-intro"><h1>关于燕园寻点</h1></header>
 <div class="content-prose"><section class="panel"><h2>一本校园地点指南</h2>
 <p>燕园寻点是北京大学「信息架构设计与实践」课程的小组作品。想找一间自习室、一台打印机，或者在两节课之间吃顿饭，都可以从这里查起。</p>
 <h2>地点资料</h2><p>目前收录 ${realPlaces.length} 条地点与设施记录，其中 ${realPlaces.filter(p=>p.verified==='pending').length} 条待现场核实。另有 ${guides.length} 项官方指南。每个地点都标明资料来源。营业时间与准入安排请看校方近期公告，设备状态以现场为准。</p>
 <h2>楼层与设施</h2><p>教学楼收录 6 栋楼的 254 间教室资料，可直接搜“二教101”。图书馆和院系分馆的打印位置取自设备目录。研修专座配有桌面电源。普通座位的插孔位置还需实地采集。</p>
 <a class="section-link" href="#place/socket-demo?from=%23about">查看楼层插座示意</a>
 <h2>照片与插图</h2><p>影集收录 ${Object.keys(window.PLACE_PHOTOS||{}).length} 张照片，附有出处和原图。首页的未名湖风景与食堂页的餐桌插图由 AI 辅助绘制。校园索引底图来自北京大学图书馆，标记对应楼宇或区域。另附旧版校方地图图例，供对照楼名。</p>
 <a class="section-link" href="photos.html">浏览校园影集与照片来源</a>
 <h2>地点数据</h2><p>包含地点、别名、楼层、资料链接与核实状态，方便小组校对和更新。</p>
 <div class="catalog-downloads"><a class="button secondary" href="downloads/地点与设施.csv" download>${icon('download')}地点与设施 · CSV</a>
 <a class="button secondary" href="downloads/教室目录.csv" download>${icon('download')}教室目录 · CSV</a>
 <button class="button secondary" id="export-catalog">${icon('download')}导出地点数据 · JSON</button></div>
 <h2>校园助手</h2><p>校园助手可以查楼层和设施、估算打印费用，也能根据时间与人数比较自习和讨论地点。试试先问“图书馆四楼哪里能打印？”，再追问“那二楼呢？”。默认使用站内资料回答，问题留在本机。要使用 DeepSeek，可点“打开腾讯云助手”，或启动随包服务后在本页解锁。在线提问时，服务会接收本次问题及最多三条近期在线提问，将所需问题和地点资料交给 DeepSeek 分析。两版共用小组口令及每天 30 次额度。请勿输入个人信息。开放时间与设备状态请以现场为准。</p><a class="section-link" href="#assistant">问问燕园</a><h2>收藏与补充</h2><p>收藏和补充信息保存在当前浏览器。最近查看仅在本标签页记录，可在收藏页关闭或清空，导出时不包含浏览记录。你可以导出记录，交给小组核实地点或设施信息。</p>
 <button class="button secondary" id="export-all">${icon('download')}导出我的收藏与补充</button></section></div>`;
}
function project(){
  return `<header class="page-intro"><h1>课程项目</h1><p>燕园寻点的设计从同学们在校园里找地点、确认服务和决定是否出发的过程开始。</p></header>
    <article class="content-prose">
      <section class="panel"><h2>从查找习惯出发</h2><p>问卷中，59 位同学里有 30 位首选直接搜索。回顾近期查找经历的 53 人中，38 人想确认开放时段，30 人关注位置或入口。因此首页保留搜索和常用入口，地点页先显示地址与开放安排。</p><a class="section-link" href="#search?q=图书馆四楼打印">试试搜“图书馆四楼打印” ${icon('arrow')}</a></section>
      <section class="panel"><h2>按任务组织内容</h2><p>同一个需求可能涉及地点、查询方法和办理入口。以找自习空间为例，课间找空教室、安静阅读和小组讨论分别对应不同的查询方式。</p><a class="section-link" href="#assistant/study">查看自习空间选择 ${icon('arrow')}</a></section>
      <section class="panel"><h2>从区域到楼内设施</h2><p>校园索引把楼内地点放在所属建筑下。查看详情后返回，可以接着看之前选中的区域。影集支持放大照片，方便核对建筑外观。</p><div class="task-targets"><div><a class="section-link" href="#map">浏览校园索引 ${icon('arrow')}</a><a class="section-link" href="photos.html">查看校园影集 ${icon('arrow')}</a></div></div></section>
    </article>
`;
}
const destinations = [
 ['home','compass','首页'],
 ['places','grid','找地点'],
 ['map','pin','校园索引'],
 ['guides','link','官方指南'],
 ['saved','heart','收藏'],
 ['assistant','chat','校园助手']
];

function renderNav(){
 const nav=$('#main-nav');
 const last=nav.querySelector('[aria-current]');
 if(!nav.children.length)nav.innerHTML=destinations.map(([page,glyph,label])=>`<a class="nav-item" href="#${page}" data-destination="${page}">${icon(glyph)}<span>${label}</span></a>`).join('');
 const current=['place','search'].includes(state.page)?'places':state.page;
 for(const link of nav.children){
  if(link.dataset.destination===current)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 const next=nav.querySelector('[aria-current]');
 if (next && next!==last && !reduceMotion.matches) {
   const delta=last ? last.offsetLeft-next.offsetLeft : 0;
   next.style.setProperty('--nav-slide',delta+'px');
 }
}
function download(name,value){const blob=new Blob([JSON.stringify(value,null,2)],{type:'application/json;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function openFeedback(place='') {
  const form=$('#feedback-form');
  form.reset();
  for (const field of form.elements) field.setCustomValidity('');
  form.elements.place.value=place;
  if (place) form.elements.type.selectedIndex=1;
  dialog.showModal();
}

// 仅在进入页面或交互时播放一次，系统要求减少动态效果时保留静态版画。
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const easing='cubic-bezier(.22, .72, .22, 1)';
function appear(elements,offset=7,interval=35) {
  if (reduceMotion.matches) return;
  elements.forEach((element,i)=>{
    if (!element || element.getBoundingClientRect().top > window.innerHeight) return;
    element.animate([
      {opacity:0,transform:`translateY(${offset}px)`},
      {opacity:1,transform:'translateY(0)'}
    ],{duration:345,delay:Math.min(i,6)*interval,easing,fill:'backwards'});
  });
}
function revealPage(samePage) {
  if (reduceMotion.matches) return;
  if (state.page==='assistant' && state.id) {
    appear([...main.querySelectorAll('.task-sheet header,.steps li,.how-media')],6,36);
  } else if (state.page==='home') {
    const art=$('.hero-art');
    art.animate([{opacity:.45,transform:'translateX(9px)'},{opacity:1,transform:'none'}],{duration:630,easing});
    appear([...$('.hero-copy').children],9,48);
    appear([...$('.home-categories').children],7,36);
    const picture=$('img',art);
    if (picture.complete) ripple(art);
    else picture.addEventListener('load',()=>ripple(art),{once:true});
    art.addEventListener('pointerenter',()=>ripple(art));
    art.addEventListener('pointerdown',()=>ripple(art));
  } else if (samePage) {
    appear([...main.querySelectorAll('.place-card,.guide-card,.area-section,.empty-state')].slice(0,6),5,21);
  } else {
    appear([...main.children].slice(0,6),8,30);
  }
}

// 依照版画裁切后的水岸位置，只让倒影短暂产生轻微水平波纹。
function ripple(art) {
  if (reduceMotion.matches || !art.isConnected || art.querySelector('canvas')) return;
  const image=art.querySelector('img');
  const width=art.clientWidth;
  const height=art.clientHeight;
  if (!image.naturalWidth || !width) return;
  const scale=Math.max(width / image.naturalWidth,height / image.naturalHeight);
  const imageWidth=image.naturalWidth*scale;
  const imageHeight=image.naturalHeight*scale;
  const originX=(width-imageWidth)*.5;
  const originY=(height-imageHeight)*.42;
  const waterTop=Math.ceil(imageHeight*.73+originY);
  const waterHeight=height-waterTop;
  if (waterHeight<5) return;
  const canvas=document.createElement('canvas');
  const ratio=Math.min(2,window.devicePixelRatio);
  canvas.width=Math.round(width*ratio);
  canvas.height=Math.round(waterHeight*ratio);
  canvas.setAttribute('aria-hidden','true');
  const context=canvas.getContext('2d');
  if (!context) return;
  canvas.style.height=waterHeight+'px';
  art.append(canvas);
  const start=performance.now();
  function paint(time) {
    const t=(time-start)/2100;
    if (t>=1 || reduceMotion.matches || !art.isConnected || art.clientWidth!==width || art.clientHeight!==height) {
      canvas.remove();
      return;
    }
    const strength=Math.sin(Math.PI*t)*Math.min(4.8,width/135);
    for (let row=0;row<canvas.height;row+=2) {
      const depth=row/canvas.height;
      const wave=Math.sin(row/ratio*.42-t*12)+Math.sin(row/ratio*.86+t*8)*.35;
      const shift=wave*strength*Math.sqrt(depth)*ratio;
      const sourceY=(waterTop-originY+row/ratio)/scale;
      context.drawImage(image,0,sourceY,image.naturalWidth,2/ratio/scale,
        originX*ratio+shift,row,imageWidth*ratio,2);
    }
    requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}
function animateSave(button) {
  if (reduceMotion.matches) return;
  const heart=$('.icon',button);
  heart.animate([{transform:'scale(.79)'},{transform:'scale(1.29)',offset:.42},{transform:'scale(1)'}],
    {duration:345,easing});
  if (button.classList.contains('saved')) {
    const halo=document.createElement('span');
    halo.className='save-halo';
    button.append(halo);
    const pulse=halo.animate([{transform:'scale(.5)',opacity:.75},{transform:'scale(1.45)',opacity:0}],{duration:410,easing});
    pulse.onfinish=()=>halo.remove();
  }
}

window.YanAssistant.icon=icon;
window.YanAssistant.parent=id=>byId.get(id)?.parentId;
window.campusLookup.init({mapPoints:metadata.mapPoints,realPlaces,byId,guides,byGuideId,quickById,taskIndex,directory,handbook,records,ranked,queryPlan,taskMatch,campusQuery,normalize,placeTime,placeAddress,roomSummary,hrefFor,mealHint});
const views={home,places:browse,search:browse,place:detail,saved:savedPage,map:mapPage,
  guides:guidesPage,assistant:assistantPage,about,project};
const titles={home:'发现燕园',places:'找地点',search:'搜索地点',place:'地点详情',saved:'我的收藏',
  assistant:'校园助手',guides:'官方指南',map:'校园索引',about:'关于燕园寻点',project:'课程项目'};
const snapshots = new Map();
const wideFilters = matchMedia('(min-width: 701px)');
history.scrollRestoration='manual';

// 把展开数量和阅读位置记在当前历史记录上，避免同一关键词的几次浏览互相覆盖。
function rememberPage(link) {
  if (!state) return;
  const snapshot={
    hash:state.hash,limit,floorLevel,y:window.scrollY,selected:$('.index-selection')?.dataset.chosen,
    listY:$('.area-directory')?.scrollTop,navY:$('.area-nav')?.scrollTop,
    expanded:$('.secondary-filters')?.open,
    focusHref:link?.getAttribute('href') || ''
  };
  snapshots.set(state.hash,snapshot);
  history.replaceState(snapshot,'');
}
function render() {
  renderNav();
  const view=Object.hasOwn(views,state.page) ? views[state.page] : home;
  const title=state.page==='place' ? byId.get(state.id)?.name : titles[state.page];
  document.title=(title || '燕园寻点')+' · 燕园寻点';
  main.dataset.view=state.page;
  main.innerHTML=view();
  if(state.page==='assistant')window.YanAssistant.mount();
  for(const panel of main.querySelectorAll('.how-media'))panel.addEventListener('toggle',()=>{if(!panel.open)panel.querySelector('video,audio')?.pause()});
}
function enterPage() {
  const old=state;
  previousHash=old?.hash || '';
  state=route();
  const returning=old?.page==='place' && old.params.get('from')===state.hash;
  const snapshot=history.state?.hash===state.hash ? history.state : returning && snapshots.get(state.hash);
  limit=snapshot?.limit || pageSize;
  floorLevel=roomFocus(byId.get(state.id),state.params.get('room')).floor || state.params.get('floor') || snapshot?.floorLevel || '';
  if(state.page==='place')storeVisit();
  $('#toast').classList.remove('visible');
  if (dialog.open) dialog.close();
  if(photoDialog.open)photoDialog.close();
  const samePage=old?.page===state.page;
  const previousFocus=document.activeElement;
  const control=previousFocus?.getAttributeNames().find(name=>['data-filter','data-category','data-subcategory','data-guide-category','id'].includes(name));
  const keepFilterOpen=samePage && $('.secondary-filters')?.open;
  render();
  initMap(snapshot?.selected);
  if(state.page==='map' && snapshot && $('.area-directory')){
    $('.area-directory').scrollTop=snapshot.listY||0;
    $('.area-nav').scrollTop=snapshot.navY||0;
  }
  const filtersPanel=$('.secondary-filters');
  if (filtersPanel && !wideFilters.matches && (snapshot?.expanded || keepFilterOpen)) filtersPanel.open=true;
  let target=main;
  if (snapshot?.focusHref) {
    target=[...main.querySelectorAll('a')].find(a=>a.getAttribute('href')===snapshot.focusHref) || main;
  } else if (samePage && control && !snapshot) {
    target=main.querySelector(`[${control}="${CSS.escape(previousFocus.getAttribute(control))}"]`) || main;
  } else if (state.page==='search' && !state.params.get('q')) {
    target=$('input[name=q]');
  }
  if (old || target!==main) target.focus({preventScroll:true});
  window.scrollTo(0,snapshot?.y || 0);
  if (!snapshot) revealPage(samePage);
}
wideFilters.addEventListener('change',event=>{
  const panel=$('.secondary-filters');
  if (panel) panel.open=event.matches;
});
window.addEventListener('hashchange',enterPage);
window.addEventListener('pagehide',()=>rememberPage(document.activeElement?.closest('a')));

function refreshAt(selector) {
  const scroll=window.scrollY;
  render();
  ($(selector,main) || main).focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
function toggleFavorite(button) {
  const id=button.dataset.save;
  const next=new Set(saved);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  if (!saveStore('saved',[...next])) return;
  saved=next;
  if(state.page==='place' && id===state.id)main.querySelector('.update-saved')?.remove();
  if(saveLocation(id))toast(saved.has(id)?(savedFloor(id).floor?'已收藏地点和楼层':'已添加到收藏'):'已取消收藏');
  if (state.page==='saved') {
    if (currentCategory()!=='all' && !realPlaces.some(p=>p.category===currentCategory()&&saved.has(p.id))) {
      history.replaceState(null,'','#saved');
      state=route();
    }
    refreshAt('[data-save]');
  } else {
    for (const element of main.querySelectorAll('[data-save]')) {
      if (element.dataset.save!==id) continue;
      element.classList.toggle('saved',saved.has(id));
      if (element===button) animateSave(button);
      element.setAttribute('aria-pressed',String(saved.has(id)));
      element.setAttribute('aria-label',(saved.has(id)?'取消收藏':'收藏')+byId.get(id).name);
    }
  }
}

function hideSuggestions() {
  const menu=$('#matches');
  if (!menu) return;
  menu.hidden=true;
  const input=$('input[name=q]',menu.parentElement);
  input.setAttribute('aria-expanded','false');
  input.removeAttribute('aria-activedescendant');
}
function suggest(input) {
  if(input.form.dataset.search==='map')return mapSuggest(input);
  const q=input.value.trim();
  hideSuggestions();
  if (!q) return;
  const scope=input.form.dataset.search;
  const items=ranked(scope==='guides'?guides:realPlaces,q).slice(0,4);
  if(scope!=='guides'){
    const t=taskMatch(q)[0];
    if(t){if(items.length===4)items.pop();items.push({...t,task:true})}
    if(!items.length)items.push(...ranked(guides,q).slice(0,3));
  }
  if (!items.length) return;
  const menu=$('#matches');
  const plan=queryPlan(q);
  const direct=p=>{
    if(p.task)return taskHref(p);
    if(!p.name)return hrefFor('guides',{q:p.title});
    if(['unlisted','unlistedLevel','powerUnknown'].includes(plan.special))return hrefFor('search',{q});
    return hrefFor('place/'+p.id,{from:hrefFor('search',{q}),...floorQuery(p.id,q)});
  };
  const hint=p=>{
    if(p.task)return '校园助手';
    if(!p.name)return '官方指南';
    if(['unlisted','unlistedLevel'].includes(plan.special))return '核对楼层房号';
    const {floor,room}=floorQuery(p.id,q);
    if(room)return floor+' · '+room;
    if(floor)return floor;
    if(p.subcategory==='print'){
      const location=p.address.match(/(B?\d{3} 室|[一二三四五]层走廊|· 二层)/)?.[0];
      if(location)return location.replace('· ','');
    }
    return cat(p.category).name;
  };
  menu.innerHTML=items.map((p,i)=>`<div id="option-${i}" role="option" aria-selected="false" data-direct="${esc(direct(p))}" data-suggest="${esc(p.name||p.title)}">
    ${icon(p.name?'pin':'guide')}<span>${esc(p.name||p.title)}</span><small>${esc(hint(p))}</small></div>`).join('');
  menu.hidden=false;
  input.setAttribute('aria-expanded','true');
}
function pickSuggestion(option,form) {
  if(option.dataset.direct){
    const hash=option.dataset.direct;
    hideSuggestions();
    rememberPage();
    location.hash=hash;
  }else search(form,option.dataset.suggest);
}
function search(form,query) {
  hideSuggestions();
  const scope=form.dataset.search;
  const intent=scope==='search' && tasks.find(t=>normalize(t.title)===normalize(query));
  const hash=intent ? taskHref(intent) : hrefFor(scope,{q:query.trim()});
  if(hash!==state.hash)rememberPage();
  if (hash===state.hash) {
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  } else location.hash=hash;
}
document.addEventListener('input',event=>{
  const input=event.target;
  if (input.matches('[data-search] input') && !event.isComposing) suggest(input);
  if (input.closest('#feedback-form')) input.setCustomValidity('');
});
document.addEventListener('compositionend',event=>{
  if (event.target.matches('[data-search] input')) suggest(event.target);
});
document.addEventListener('keydown',event=>{
  const input=event.target;
  if(event.key==='Escape' && $('.external-maps[open]') && !document.querySelector('dialog[open]')){
    $('.external-maps summary').focus();
    $('.external-maps').removeAttribute('open');
    return;
  }
  if (event.key==='/'  && !event.isComposing && !event.ctrlKey && !event.altKey && !event.metaKey &&
      !input.matches('input,textarea,select,[contenteditable]') && !document.querySelector('dialog[open]')) {
    event.preventDefault();
    const field=$('[data-search] input');
    if(field){field.focus();field.select();}
    else {rememberPage();location.hash='#search';}
    return;
  }
  if (!input.matches('[data-search] input') || event.isComposing) return;
  const menu=$('#matches');
  if (menu.hidden) return;
  const active=menu.querySelector('[aria-selected=true]');
  if (event.key==='Escape') {
    event.preventDefault();
    hideSuggestions();
  } else if (event.key==='Enter' && active) {
    event.preventDefault();
    pickSuggestion(active,input.form);
  } else if (['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault();
    const items=[...menu.children];
    const direction=event.key==='ArrowDown'?1:-1;
    const current=active ? items.indexOf(active) : (direction===1 ? -1 : 0);
    const next=items[(current+direction+items.length)%items.length];
    active?.setAttribute('aria-selected','false');
    next.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',next.id);
    next.scrollIntoView({block:'nearest'});
  } else if (event.key==='Tab') hideSuggestions();
});
document.addEventListener('pointerdown',event=>{
  if (!event.target.closest('[data-search]')) hideSuggestions();
  if (!event.target.closest('.external-maps')) $('.external-maps')?.removeAttribute('open');
});
document.addEventListener('click',event=>{
  const el=event.target;
  const link=el.closest('a[href^="#"]');
  if (link?.matches('.skip-link')) {
    event.preventDefault();
    main.focus();
    main.scrollIntoView({block:'start'});
    return;
  }
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    const hash=link.getAttribute('href');
    rememberPage(link);
    if (link.hasAttribute('data-back') && previousHash===hash) {
      event.preventDefault();
      history.back();
    } else if (hash===state.hash) {
      event.preventDefault();
      window.scrollTo(0,0);
      if (hash==='#search') $('input[name=q]').focus();
    }
    return;
  }
  const option=el.closest('[data-suggest]');
  if (option) {
    pickSuggestion(option,option.closest('form'));
    return;
  }
  const button=el.closest('button');
  if (!button) return;
  const data=button.dataset;
  if(data.storeHere){
    if(saveLocation(data.storeHere)){
      button.remove();
      $('.detail-heading [data-save]').focus({preventScroll:true});
      toast('已更新收藏位置');
    }
    return;
  }
  if(data.focusRoom || data.focusSpot){
    const p=byId.get(state.id);
    const level=p.floors.find(f=>f.level===floorLevel)||p.floors[0];
    floorLevel=level.level;
    const hash=hrefFor('place/'+state.id,{...Object.fromEntries(state.params),floor:floorLevel,spot:data.focusSpot,room:data.focusRoom});
    history.replaceState({hash,floorLevel,limit,y:0},'',hash);
    state=route();
    storeVisit();
    render();
    $('.floor-focus button').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
    return;
  }
  if(data.zoomPhoto){openPhoto(data.zoomPhoto);return;}
  if ('edition' in data) {
    edition=Number(data.edition);
    for(const tab of main.querySelectorAll('[data-edition]'))tab.setAttribute('aria-pressed',String(tab===button));
    const grid=$('.pick-grid');
    grid.innerHTML=selectedPlaces();
    appear([...grid.children],5,30);
    return;
  }
  if ('clearHistory' in data || 'remember' in data){
    if('remember' in data)keepRecent=!keepRecent;
    storeVisit(true);
    refreshAt('[data-remember]');
    toast('remember' in data?(keepRecent?'已开启本标签页记录':'已关闭并清空记录'):'已清空最近查看');
  } else if (data.copyPlace) copyLocation(data.copyPlace);
  else if (data.save) toggleFavorite(button);
  else if (data.category) {
    if (state.page==='home') location.hash=hrefFor('places',{category:data.category});
    else updateParams({category:data.category,subcategory:'',filter:''});
  } else if (data.subcategory) updateParams({subcategory:data.subcategory,filter:''});
  else if ('resetFilters' in data) updateParams({category:'',subcategory:'',filter:''});
  else if (data.filter) {
    const compatible=realPlaces.some(p=>categoryMatches(p) && matchesFilter(p,data.filter));
    updateParams(compatible?{filter:data.filter}:{category:'',subcategory:'',filter:data.filter});
  } else if (data.guideCategory) updateParams({category:data.guideCategory});
  else if (data.floor) {
    if (button.getAttribute('aria-pressed')==='true' && floorLevel===data.floor) return;
    floorLevel=data.floor;
    const hash=hrefFor('place/'+state.id,{...Object.fromEntries(state.params),floor:floorLevel,spot:'',room:''});
    history.replaceState({hash,floorLevel,limit,y:window.scrollY},'',hash);
    state=route();
    storeVisit();
    refreshAt(`[data-floor="${CSS.escape(floorLevel)}"]`);
    appear([...main.querySelectorAll('.facility-item,.demo-plan')],6,40);
  } else if (data.mapSelect) {
    pointTo(data.mapSelect);
    $('#area-nav').scrollTop=0;
    $('.index-selection').scrollIntoView({block:'nearest'});
  } else if (data.pin || data.pinRef) {
    const pinId=data.pin||data.pinRef;
    pointTo(pinId);
    const row=main.querySelector('[data-point="'+CSS.escape(pinId)+'"]');
    row?.focus({preventScroll:true});
    if(innerWidth>900)$('#area-nav').scrollTop=0;
    row?.scrollIntoView({block:'center',behavior:reduceMotion.matches?'instant':'smooth'});
  } else if (data.jump) {
    const section=document.getElementById(data.jump);
    if(!section)return;
    const first=section.querySelector('[data-point]');
    if(first)pointTo(first.dataset.point);
    section.focus({preventScroll:true});
    if(innerWidth>900 && first){
      $('.area-directory').scrollTop+=section.getBoundingClientRect().top-$('.area-directory').getBoundingClientRect().top;
      $('#area-nav').scrollTop=0;
      return;
    }
    const row=section.querySelector('.room-match');
    const destination=row && row.getBoundingClientRect().top-section.getBoundingClientRect().top>window.innerHeight*.6 ? row : section;
    destination.scrollIntoView({block:destination===row?'center':'start',behavior:reduceMotion.matches?'instant':'smooth'});
  } else if (button.id==='load-more') {
    const next=limit;
    limit+=pageSize;
    refreshAt(`.places-grid .place-card:nth-child(${next+1}) .card-main`);
    appear([...main.querySelectorAll('.place-card')].slice(next),6,30);
    if (event.detail===0) document.activeElement.scrollIntoView({block:'nearest'});
  } else if ('feedback' in data || button.id==='feedback-top') {
    openFeedback(data.feedbackPlace || '');
  } else if ('closeDialog' in data) dialog.close();
  else if (button.id==='export-feedback') {
    const items=readList('feedback');
    if (!items.length) toast('本机还没有补充记录');
    else download('燕园寻点-补充记录.json',items);
  } else if (button.id==='export-catalog') {
    download('燕园寻点-地点与设施.json',realPlaces.map(p=>({...p,photo:window.PLACE_PHOTOS[p.id]||null,photos:Object.values(window.PLACE_PHOTOS).filter(x=>x.id===p.id),amap:metadata.amap?.[p.id]||null,mapPoint:mapPoint(p)||null})));
  } else if (button.id==='export-all') {
    download('燕园寻点-我的记录.json',{saved:[...saved],savedLocations:[...savedLocations.values()],feedback:readList('feedback')});
  }
});
document.addEventListener('change',event=>{
  if (event.target.id==='sort') updateParams({sort:event.target.value});
});
document.addEventListener('submit',event=>{
  const form=event.target;
  event.preventDefault();
  if (form.matches('[data-search]')) {
    search(form,form.elements.q.value);
    return;
  }
  if (form.id!=='feedback-form') return;
  const record=Object.fromEntries(new FormData(form));
  for (const name of ['place','detail']) {
    record[name]=record[name].trim();
    if (!record[name]) {
      form.elements[name].setCustomValidity('请填写实际内容');
      form.elements[name].reportValidity();
      return;
    }
  }
  const items=readList('feedback');
  items.push({...record,created:new Date().toISOString(),status:'待人工核实'});
  if (saveStore('feedback',items)) {
    dialog.close();
    toast('已保存到本机，可从「关于与来源」导出');
  }
});
dialog.addEventListener('click',event=>{
  if (event.target!==dialog) return;
  const box=dialog.getBoundingClientRect();
  if (event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) dialog.close();
});
const photoDialog=$('#photo-dialog');
photoDialog.addEventListener('click',event=>{
  if(event.target===photoDialog)photoDialog.close();
});
photoDialog.addEventListener('close',()=>$('.photo-stage',photoDialog).replaceChildren());
function openPhoto(id){
  const p=byId.get(id);
  const photo=placePhoto(p);
  $('#photo-title').textContent=photo.badge==='所属地点'?byId.get(p.parentId).name:p.name;
  $('.photo-stage',photoDialog).innerHTML=`<img src="${esc(photo.src)}" alt="${esc(photo.caption)}">${photoCredit(p)}`;
  photoDialog.showModal();
}
const toStart=$('#to-start');
function showStart(){
  toStart.hidden=scrollY<Math.max(innerHeight*.88,540);
}
window.addEventListener('scroll',showStart,{passive:true});
toStart.addEventListener('click',()=>{
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
});
if (!places.length) {
  main.innerHTML=empty('地点资料暂未加载','请刷新页面后再试。');
  return;
}
enterPage();
})();
