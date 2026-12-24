/* 影集与站内地点共用别名。原图、署名、来源均从照片清单读取。 */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const grid = $('#photo-grid');
  const query = $('#query');
  const viewer = $('#viewer');
  const picture = $('.viewer-stage img');
  const tabs = [...document.querySelectorAll('[data-section]')];
  const sections = new Map(tabs.map(tab => [tab.dataset.section, tab.textContent]));
  const metadata = window.YANYUAN_PLACE_METADATA;
  const places = [...window.PLACES, ...metadata.additions];
  const aliases = new Map(places.map(p => [p.id, metadata.places[p.id]?.aliases || p.aliases || []]));
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const placeLink = photo => 'index.html#place/' + encodeURIComponent(photo.id);
  const photos = Object.values(window.PLACE_PHOTOS);
  // 直接打开文件时，浏览器可能忽略 download 属性并跳到 JSON 页面。
  if (location.protocol === 'file:') {
    $('#save').hidden = true;
    const sourceList = $('.footer [href$=".json"]');
    sourceList.download = '照片来源清单.json';
    sourceList.addEventListener('click', () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(photos, null, 2)], {type: 'application/json'}));
      sourceList.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    });
  }
  const keywords = new Map(photos.map(p => [p, [
    p.name, p.caption, p.badge, sections.get(p.group), p.photographedAt, ...(aliases.get(p.id) || [])
  ].filter(Boolean).map(normalize).join(' ')]));
  // 封面先看湖畔、教学楼和图书馆。分类内仍按原清单浏览。
  const cover = ['weiming', 'yijiao', 'branch-math'].map(id => window.PLACE_PHOTOS[id]).filter(Boolean);
  const album = [...cover, ...photos.filter(p => !cover.includes(p))];
  for (const tab of tabs) tab.append(document.createElement('span'));
  let section, results, index;

  function thumbnail(photo, i) {
    const figure = document.createElement('figure');
    figure.className = 'photo-plate';
    figure.innerHTML = '<button type="button" class="plate-image" aria-haspopup="dialog"></button>' +
      '<figcaption><h2><a></a></h2><span class="plate-tag"></span></figcaption>';
    const button = figure.querySelector('button');
    button.dataset.picture = i;
    button.setAttribute('aria-label', '放大查看' + photo.name + '及出处');
    // 资料卡在列表中只展示建筑区域，灯箱和下载保留整张资料卡。
    if (photo.crop) {
      button.innerHTML = '<svg preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image/></svg>';
      button.firstChild.setAttribute('viewBox', photo.crop.join(' '));
      const image = button.querySelector('image');
      image.setAttribute('width', photo.width);
      image.setAttribute('height', photo.height);
      image.setAttribute('href', photo.src);
    } else {
      const image = new Image(photo.width, photo.height);
      image.alt = photo.caption;
      image.loading = i < 3 ? 'eager' : 'lazy';
      image.src = photo.src;
      button.classList.toggle('small-original', photo.width < 260 || photo.height > photo.width);
      button.append(image);
    }
    const link = figure.querySelector('a');
    link.href = placeLink(photo);
    link.textContent = photo.name;
    link.setAttribute('aria-label', photo.name + '地点详情');
    const tag = figure.querySelector('.plate-tag');
    tag.textContent = photo.badge === '实景照片' ? sections.get(photo.group) : photo.badge;
    if (photo.licenseUrl) {
      const credit = document.createElement('p');
      credit.className = 'gallery-attribution';
      const author = document.createElement('a');
      author.href = photo.sourceUrl;
      author.textContent = photo.author;
      const license = document.createElement('a');
      license.href = photo.licenseUrl;
      license.textContent = photo.license;
      for (const link of [author, license]) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      credit.append(author, ' · ', license);
      figure.append(credit);
    }
    return figure;
  }

  function address(key) {
    const params = new URLSearchParams();
    if (key !== 'all') params.set('category', key);
    if (query.value.trim()) params.set('q', query.value.trim());
    return 'photos.html' + (params.size ? '?' + params : '');
  }

  function render() {
    const term = normalize(query.value);
    const matching = term ? photos.filter(p => keywords.get(p).includes(term)) : section === 'all' ? album : photos;
    const inGroup = (p, key) => key === 'all' || p.group === key;
    results = section === 'all' ? matching : matching.filter(p => inGroup(p, section));
    $('#count').textContent = results.length + ' 张照片';
    $('#clear').hidden = !query.value;
    for (const tab of tabs) {
      const key = tab.dataset.section;
      tab.href = address(key);
      tab.querySelector('span').textContent = matching.filter(p => inGroup(p, key)).length;
      if (key === section) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
    grid.replaceChildren(...results.map(thumbnail));
    $('#empty').hidden = results.length > 0;
    if (!results.length) {
      $('#suggestion').textContent = matching.length ? '其他分类有 ' + matching.length + ' 张符合条件的照片。' : '试试地点简称，或在地点库中查找。';
      $('#reset').textContent = matching.length ? '查看其他分类的结果' : '查看全部照片';
      $('#reset').onclick = () => {
        if (!matching.length) query.value = '';
        section = 'all';
        update();
        query.focus();
      };
      $('#search-site').href = 'index.html#search?q=' + encodeURIComponent(query.value.trim());
    }
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    const key = params.get('category');
    section = key === 'venue' ? 'sport' : sections.has(key) ? key : 'all';
    query.value = params.get('q') || '';
    render();
  }
  function update() {
    render();
    // 部分浏览器限制本地文件改写地址，筛选本身仍可使用。
    try { history.replaceState(null, '', address(section)); } catch {}
  }
  query.addEventListener('input', e => { if (!e.isComposing) update(); });
  query.addEventListener('compositionend', update);
  query.form.addEventListener('submit', e => {
    e.preventDefault();
    update();
    (grid.querySelector('button') || $('#reset')).focus();
  });
  $('#clear').onclick = () => {
    query.value = '';
    update();
    query.focus();
  };
  $('.photo-filters').addEventListener('click', e => {
    const tab = e.target.closest('[data-section]');
    if (!tab || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    if (section === tab.dataset.section) return;
    section = tab.dataset.section;
    try { history.pushState(null, '', tab.href); } catch { location.href = tab.href; return; }
    render();
  });
  window.addEventListener('popstate', () => {
    if (viewer.open) viewer.close();
    restore();
  });
  restore();

  const topButton = $('#back-top');
  const toggleTop = () => { topButton.hidden = window.scrollY < innerHeight; };
  window.addEventListener('scroll', toggleTop, {passive: true});
  toggleTop();
  topButton.onclick = () => { window.scrollTo(0, 0); query.focus({preventScroll: true}); };

  function view(i) {
    index = (i + results.length) % results.length;
    const photo = results[index];
    picture.alt = photo.caption;
    picture.src = photo.src;
    $('#viewer-title').textContent = photo.name;
    $('.viewer-bar output').textContent = (index + 1) + ' / ' + results.length;
    for (const button of viewer.querySelectorAll('[data-shift]')) button.disabled = results.length < 2;
    $('#caption').textContent = photo.caption;
    $('#place').href = placeLink(photo);
    $('#source').href = photo.sourceUrl;
    $('#source').title = photo.sourceTitle;
    $('#source').setAttribute('aria-label', '照片来源 ' + photo.sourceTitle);
    $('#original').href = $('#save').href = photo.src;
    $('#credit').textContent = photo.author + ' · ' + photo.license;
    $('#license').hidden = !photo.licenseUrl;
    if (photo.licenseUrl) $('#license').href = photo.licenseUrl;
    else $('#license').removeAttribute('href');
    $('#dimensions').textContent = photo.width + ' × ' + photo.height + ' · 拍摄日期' + (photo.photographedAt ? ' ' + photo.photographedAt : '未注明');
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }

  grid.addEventListener('click', e => {
    const button = e.target.closest('[data-picture]');
    if (button) view(Number(button.dataset.picture));
  });
  for (const button of viewer.querySelectorAll('[data-shift]')) {
    button.onclick = () => view(index + Number(button.dataset.shift));
  }
  viewer.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const destination = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: results.length - 1}[e.key];
    if (typeof destination === 'number') {
      e.preventDefault();
      view(destination);
    }
  });
  $('[data-dismiss]').onclick = () => viewer.close();
  viewer.addEventListener('click', e => {
    if (e.target !== viewer) return;
    const b = viewer.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) viewer.close();
  });

  // 只处理单指水平滑动，保留页面滚动和双指缩放。
  let touch;
  const stage = $('.viewer-stage');
  stage.addEventListener('touchstart', e => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive: true});
  stage.addEventListener('touchcancel', () => { touch = null; });
  stage.addEventListener('touchend', e => {
    if (!touch || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - touch.clientX;
    const dy = e.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) view(index + (dx < 0 ? 1 : -1));
  }, {passive: true});
})();
