(() => {
  'use strict';

  Object.assign(AGS_I18N.zh, {
    'library.title': '3DGS 方法库',
    'library.share': '复制结果链接',
    'library.shareMethod': '复制方法链接',
    'library.search': '搜索方法、分类或 arXiv ID',
    'library.skip': '跳到结果',
    'library.demo': '体验动态高斯示意',
    'library.compare': '用 AI 对比表 IV 的实验结果',
    'library.read': '到 arXiv 阅读摘要',
    'library.categories': '研究方向',
    'library.default': '默认排序',
    'library.newest': '最新优先',
    'library.codeFirst': '有代码优先',
    'library.checked': '元数据已核对',
    'library.pending': '一手来源待核实',
    'library.limit': '核对范围仅限元数据。会议归属和实验结论请以原文为准。',
    'library.abstract': '摘要',
    'library.failure': '摘要加载失败',
    'library.retry': '重试',
    'library.notes': '方法概述'
  });
  Object.assign(AGS_I18N.en, {
    'library.title': '3DGS method library',
    'library.share': 'Copy results link',
    'library.shareMethod': 'Copy method link',
    'library.search': 'Search methods or arXiv IDs',
    'library.skip': 'Skip to results',
    'library.demo': 'Explore motion model',
    'library.compare': 'Compare results from Table IV with AI',
    'library.read': 'Read the abstract on arXiv',
    'library.categories': 'Research areas',
    'library.default': 'Default order',
    'library.newest': 'Newest first',
    'library.codeFirst': 'Code first',
    'library.checked': 'Metadata checked',
    'library.pending': 'Source needed',
    'library.limit': 'Checks cover metadata only. Confirm the venue and results in the original source.',
    'library.abstract': 'Abstract',
    'library.failure': 'Could not load abstracts',
    'library.retry': 'Retry',
    'library.notes': 'Method overview'
  });

  const $ = id => document.getElementById(id);
  const t = window.AGS_T;
  const zh = () => window.AGS_LANG === 'zh';
  const input = $('searchInput');
  const modal = $('methodModal');
  const sort = $('sortSelect');
  const pageSize = 15;
  let category = 'All';
  let page = 1;
  let query = '';
  let activeMethod = null;
  let searchTimer;

  const categories = new Map(CATEGORIES.map(c => [c.id, c]));
  const categoryName = id => zh() ? categories.get(id)?.labelZh || id : id;
  const counts = new Map([['All', METHODS.length]]);
  const index = METHODS.map(m => {
    counts.set(m.cat, (counts.get(m.cat) || 0) + 1);
    const terms = [m.name, m.short, m.paper_title, ...(m.aliases || []), m.desc, m.cat,
      categories.get(m.cat)?.labelZh, m.venue_full, m.year, m.arxiv];
    return {
      method: m,
      text: terms.join(' ').toLowerCase(),
      code: /^https?:\/\/\S+$/i.test(m.code) ? m.code : ''
    };
  });

  function escape(text) {
    return String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function highlight(text, term) {
    if (!term) return escape(text);
    // Match the original text, then escape the pieces to keep HTML entities intact.
    const value = text.toLowerCase();
    let start = 0;
    let result = '';
    for (let pos = value.indexOf(term); pos !== -1; pos = value.indexOf(term, start)) {
      result += escape(text.slice(start, pos)) + '<mark>' + escape(text.slice(pos, pos + term.length)) + '</mark>';
      start = pos + term.length;
    }
    return result + escape(text.slice(start));
  }

  function decode(fragment) {
    try { return decodeURIComponent(fragment); } catch { return fragment; }
  }

  function updateURL(url, push = false) {
    if (url.href === location.href) return;
    try {
      if (push) history.pushState({ methodDialog: true }, '', url);
      else history.replaceState(history.state, '', url);
    } catch {
      // Some browsers restrict query changes when opening a local file.
    }
  }

  function syncFilters() {
    const url = new URL(location.href);
    const params = { q: query, cat: category !== 'All' && category,
      sort: sort.value !== 'default' && sort.value, page: page > 1 && page };
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (categories.has(decode(url.hash.slice(1)))) url.hash = '';
    updateURL(url);
  }

  function readFilters() {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat') || decode(location.hash.slice(1));
    category = categories.has(cat) ? cat : 'All';
    query = (params.get('q') || '').trim();
    input.value = query;
    sort.value = params.get('sort');
    if (!sort.value) sort.value = 'default';
    page = parseInt(params.get('page'), 10) || 1;
  }

  function renderTabs() {
    const entries = ['All', ...categories.keys()].map(id => ({
      id, label: id === 'All' ? t('cat.all') : categoryName(id), count: counts.get(id) || 0
    }));
    $('categoryTabs').innerHTML = entries.map(({id, label, count}) =>
      '<button type="button" class="category-tab" data-cat="' + escape(id) + '" aria-pressed="' + (id === category) + '">' +
      '<span>' + escape(label) + '</span><span class="tab-num">' + count + '</span></button>'
    ).join('');
    $('categorySelect').replaceChildren(...entries.map(({id, label}) => new Option(label, id)));
    $('categorySelect').value = category;
    $('librarySummary').textContent = zh()
      ? '收录 ' + index.length.toLocaleString('en') + ' 条方法记录，覆盖 ' + categories.size + ' 个方向。打开条目查看摘要、论文和代码。'
      : 'Explore ' + index.length.toLocaleString('en') + ' records across ' + categories.size + ' research areas. Open a method for abstracts, papers and code.';
  }

  function metadata(m) {
    const checked = m.metadata_status === 'checked';
    return '<span class="mc-status' + (checked ? '' : ' pending') + '">' +
      t(checked ? 'library.checked' : 'library.pending') + '</span>';
  }

  const codeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6 2 12l6 6m8-12 6 6-6 6M14 3l-4 18"/></svg>';
  const linkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg>';

  function card({method: m, code}, term) {
    return '<a class="mc" href="#m=' + escape(encodeURIComponent(m.name)) + '">' +
      '<span class="mc-head">' + escape(m.venue) + ' · ' + m.year +
        (code ? '<span class="mc-code">' + codeIcon + t('modal.code') + '</span>' : '') +
      '</span>' +
      '<span class="mc-title">' + highlight(m.name, term) + '</span>' +
      '<span class="mc-desc">' + highlight(m.desc, term) + '</span>' +
      '<span class="mc-foot"><span>' + escape(categoryName(m.cat)) + '</span>' + metadata(m) + '</span></a>';
  }

  const byName = (a, b) => a.method.name.localeCompare(b.method.name, 'en');
  const orders = {
    name: byName,
    code: (a, b) => Number(!!b.code) - Number(!!a.code) || byName(a, b),
    newest: (a, b) => b.method.year - a.method.year ||
      b.method.arxiv.localeCompare(a.method.arxiv) || byName(a, b)
  };

  function renderMethods(nextPage = page) {
    const term = query.toLowerCase().replace(/^(?:https?:\/\/arxiv\.org\/(?:abs|pdf)\/|arxiv:\s*)(?=\d)/, '').replace(/\.pdf$/, '');
    const results = index.filter(({method, text}) =>
      (category === 'All' || method.cat === category) && text.includes(term));
    if (orders[sort.value]) results.sort(orders[sort.value]);
    const total = results.length;
    const pages = Math.ceil(total / pageSize);
    page = Math.max(1, Math.min(nextPage, pages));
    const start = (page - 1) * pageSize;
    const end = Math.min(start + pageSize, total);
    $('methodGrid').innerHTML = results.slice(start, end).map(item => card(item, term)).join('');
    const count = total.toLocaleString('en');
    const label = zh() ? '共 ' + count + ' 条' : count + (total === 1 ? ' result' : ' results');
    $('methodCount').textContent = total
      ? (pages === 1 ? label : (zh() ? '第 ' + (start + 1) + '–' + end + ' 条，' + label : (start + 1) + '–' + end + ' of ' + label))
      : (zh() ? '没有匹配的方法' : 'No matching methods');
    $('activeCategory').hidden = category === 'All';
    $('activeCategory').textContent = categoryName(category);
    $('methodEmpty').hidden = !!total;
    $('emptyKeyword').textContent = query || categoryName(category);
    $('clearFilter').hidden = !query && category === 'All' && sort.value === 'default';
    $('searchClear').hidden = !input.value;
    $('categorySelect').value = category;
    $('categoryTabs').querySelectorAll('button').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.cat === category));
    });
    $('methodPager').hidden = pages <= 1;
    $('previousPage').disabled = page === 1;
    $('nextPage').disabled = page >= pages;
    if ($('pageSelect').options.length !== pages) {
      $('pageSelect').replaceChildren(...Array.from({length: pages}, (_, i) => new Option(i + 1, i + 1)));
    }
    $('pageSelect').value = page;
    $('pageTotal').textContent = '/ ' + pages;
    syncFilters();
  }

  // Fetch the large bilingual asset only when a detail page is opened.
  let abstractRequest;
  function loadAbstracts() {
    if (!abstractRequest) {
      abstractRequest = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'abstracts.js';
        script.onload = () => resolve(_ABSTRACTS_DATA);
        script.onerror = reject;
        document.head.append(script);
      });
    }
    return abstractRequest;
  }

  async function renderAbstract(m) {
    const slot = $('abstractSlot');
    slot.textContent = t('modal.abstract.loading');
    try {
      const abstracts = await loadAbstracts();
      if (activeMethod !== m) return;
      const {abstractEn, abstractCn} = abstracts[m.name] || {};
      if (!abstractEn && !abstractCn) {
        if (m.name === 'Mobile-4DGS') {
          slot.remove();
        } else if (m.arxiv) {
          slot.innerHTML = '<a class="abstract-source" target="_blank" rel="noopener" href="https://arxiv.org/abs/' +
            encodeURIComponent(m.arxiv) + '">' + t('library.read') + linkIcon + '</a>';
        } else slot.textContent = t('modal.abstract.none');
        return;
      }
      slot.innerHTML = '<div id="abstractTabs"><h3>' + t('library.abstract') + '</h3></div><p id="abstractText"></p>';
      const show = lang => {
        $('abstractText').textContent = lang === 'cn' ? abstractCn : abstractEn;
        $('abstractText').lang = lang === 'cn' ? 'zh-CN' : 'en';
        $('abstractTabs').querySelectorAll('button').forEach(b => {
          b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
        });
      };
      if (abstractEn && abstractCn) {
        for (const lang of ['en', 'cn']) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'modal-tab';
          button.dataset.lang = lang;
          button.textContent = t('modal.abstract.' + (lang === 'cn' ? 'zh' : 'en'));
          button.onclick = () => show(lang);
          $('abstractTabs').append(button);
        }
      }
      show(abstractCn && (zh() || !abstractEn) ? 'cn' : 'en');
    } catch {
      abstractRequest = null;
      if (activeMethod !== m) return;
      slot.innerHTML = t('library.failure') + ' <button type="button" class="library-action">' + t('library.retry') + '</button>';
      slot.querySelector('button').onclick = () => renderAbstract(m);
    }
  }

  function findMethod(name) {
    const match = index.find(({method}) => method.name === name);
    if (match) return match;
    // Only unique historical aliases can be safely redirected.
    const aliases = index.filter(({method}) => method.aliases?.includes(name));
    return aliases.length === 1 ? aliases[0] : null;
  }

  function showDetail({method: m, code}) {
    activeMethod = m;
    // Use the registry for identity, summary and links. Supplementary multi-point
    // notes are only available for a subset of records.
    const notes = METHOD_DETAILS[m.name]?.innovations;
    const overview = notes?.length
      ? '<ul>' + notes.map(note => '<li>' + escape(note) + '</li>').join('') + '</ul>'
      : '<p>' + escape(m.desc || t('modal.noData')) + '</p>';
    const paper = m.arxiv ? '<a class="library-action paper-link" target="_blank" rel="noopener" href="https://arxiv.org/abs/' +
      encodeURIComponent(m.arxiv) + '">arXiv ' + escape(m.arxiv) + linkIcon + '</a>' : '';
    const repo = code ? '<a class="library-action" target="_blank" rel="noopener" href="' + escape(code) + '">' +
      codeIcon + t('modal.code') + '</a>' : '';
    const demo = m.name === 'Mobile-4DGS'
      ? '<a class="library-action" href="studio.html?lang=' + window.AGS_LANG + '#showcase">' + t('library.demo') + '</a>' : '';
    const compare = m.name === 'Mobile-4DGS'
      ? '<a class="compare-link" href="skills.html?lang=' + window.AGS_LANG + '#3dgs-method-compare">' + t('library.compare') + ' →</a>' : '';
    $('modalContent').innerHTML =
      '<div class="modal-meta">' + escape(categoryName(m.cat)) + ' · ' + escape(m.venue) + ' ' + m.year + '</div>' +
      '<h2 id="modalTitle">' + escape(m.name) + '</h2>' +
      (m.paper_title && m.name !== m.paper_title ? '<p>' + escape(m.paper_title) + '</p>' : '') +
      '<div class="modal-links">' + (paper + repo + demo || t('modal.noLink')) + '</div>' +
      '<section><h3>' + t('library.notes') + '</h3>' + overview + compare + '</section>' +
      '<section id="abstractSlot"></section>' +
      '<div class="modal-evidence">' + metadata(m) + '<p>' + t('library.limit') + '</p></div>';
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    renderAbstract(m);
  }

  function readDetail() {
    const item = location.hash.startsWith('#m=') && findMethod(decode(location.hash.slice(3)));
    if (item && item.method !== activeMethod) showDetail(item);
    if (!item && modal.open) {
      activeMethod = null;
      modal.close();
    }
  }

  function closeDetail() {
    if (history.state?.methodDialog) {
      history.back();
    } else {
      const url = new URL(location.href);
      url.hash = '';
      updateURL(url);
      activeMethod = null;
      modal.close();
    }
  }

  function applyFilters() {
    clearTimeout(searchTimer);
    query = input.value.trim();
    renderMethods(1);
  }

  function reset() {
    category = 'All';
    input.value = '';
    sort.value = 'default';
    applyFilters();
    input.focus();
  }

  function goToPage(nextPage) {
    renderMethods(nextPage);
    $('methodCount').focus({preventScroll: true});
    $('methodCount').scrollIntoView({block: 'start'});
  }

  function bindCopy(button) {
    const label = button.querySelector('span');
    let timer;
    button.onclick = async () => {
      if (button.id === 'shareResults' && input.value.trim() !== query) applyFilters();
      const url = agsShareURL('methods.html', ['q','cat','sort','page'], location.hash).href;
      if (!await window.agsCopy(url)) {
        window.prompt(t(label.dataset.i18n), url);
        return;
      }
      label.textContent = t('copied');
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = t(label.dataset.i18n); }, 1800);
    };
  }

  input.oninput = () => {
    $('searchClear').hidden = !input.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(applyFilters, 120);
  };
  input.onkeydown = e => {
    if (e.isComposing) return;
    if (e.key === 'Enter') applyFilters();
    if (e.key === 'Escape') $('searchClear').click();
  };
  $('searchClear').onclick = () => {
    input.value = '';
    applyFilters();
    input.focus();
  };
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || modal.open || e.ctrlKey || e.metaKey || e.altKey ||
        e.target.matches('input, select, textarea, [contenteditable]')) return;
    e.preventDefault();
    input.focus();
    input.select();
  });
  $('categoryTabs').onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    category = button.dataset.cat;
    applyFilters();
    if ($('methodCount').getBoundingClientRect().top < 80) goToPage(1);
  };
  $('categorySelect').onchange = e => {
    category = e.target.value;
    applyFilters();
  };
  sort.onchange = applyFilters;
  $('previousPage').onclick = () => goToPage(page - 1);
  $('nextPage').onclick = () => goToPage(page + 1);
  $('pageSelect').onchange = e => goToPage(Number(e.target.value));
  $('clearFilter').onclick = $('emptyReset').onclick = reset;
  $('methodGrid').onclick = e => {
    const card = e.target.closest('.mc');
    if (!card || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (input.value.trim() !== query) applyFilters();
    updateURL(new URL(card.hash, location.href), true);
    readDetail();
  };
  $('modalClose').onclick = closeDetail;
  modal.oncancel = e => { e.preventDefault(); closeDetail(); };
  modal.onclick = e => {
    if (e.target === modal) closeDetail();
  };
  window.addEventListener('hashchange', readDetail);
  bindCopy($('shareResults'));
  bindCopy($('shareMethod'));

  const backTop = $('backTop');
  const toggleBackTop = () => { backTop.hidden = window.scrollY < 650; };
  window.addEventListener('scroll', toggleBackTop, {passive: true});
  backTop.onclick = () => {
    window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    input.focus({preventScroll: true});
  };

  // app-common.js re-renders translated controls without clearing the filters.
  window.renderTabs = renderTabs;
  window.renderMethods = renderMethods;
  readFilters();
  renderTabs();
  renderMethods();
  readDetail();
  toggleBackTop();
})();
