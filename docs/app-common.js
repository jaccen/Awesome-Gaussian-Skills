(function () {
  var I18N = {
    zh: {
      title: "Awesome Gaussian Skills · 3DGS 研究工具箱",
      "title.methods": "方法库 · Awesome Gaussian Skills", "title.studio": "在线工作台 · Awesome Gaussian Skills", "title.skills": "技能与安装 · Awesome Gaussian Skills",
      "nav.methods": "方法", "nav.skills": "技能", "nav.book": "电子书", "nav.studio": "Studio", "nav.github": "GitHub",
      "nav.home": "首页", "nav.methods2": "方法库", "nav.studio2": "在线工作台", "nav.skills2": "技能与安装",

      "methods.eyebrow": "方法库", "methods.title": "方法探索器",
      "methods.sub": "浏览 1418 条研究记录、横跨 26 个分类 — 搜索、筛选、排序，点击任意卡片查看详情。",
      "methods.search": "按名称、描述、分类或 arXiv ID 搜索…",
      "methods.sort": "排序：", "methods.sort.default": "默认", "methods.sort.newest": "最新",
      "methods.sortHint.newest": "按发布日期排序（无 arXiv ID 的排在最后）",
      "methods.sort.name": "名称 A-Z", "methods.sort.code": "有代码",
      "methods.sortHint.name": "按方法名字母顺序", "methods.sortHint.code": "优先显示提供代码的方法",
      "methods.pagination": "方法列表分页", "methods.previousPage": "上一页", "methods.page": "页码", "methods.nextPage": "下一页", "methods.filtering": "当前筛选：", "methods.clear": "清除",
      "methods.reset": "重置筛选", "methods.clearSearch": "清除搜索", "methods.hasCode": "提供代码链接",
      "methods.emptyA": "没有找到与", "methods.emptyB": "匹配的方法，换个关键词或分类试试。",
      "modal.noData": "暂无收录详情", "modal.noLink": "暂无公开链接", "modal.close": "关闭",
      "modal.abstract.loading": "正在载入摘要…", "modal.abstract.none": "暂无摘要",
      "a11y.backTop": "回到顶部",

      "footer.guide": "安装指南", "footer.changelog": "更新记录", "footer.built": "为 3DGS 社区打造",

      "cat.all": "全部",
      "copy": "复制", "copied": "已复制！",
      "modal.innovation": "核心创新", "modal.innovations": "核心创新点", "modal.code": "代码", "modal.abstract.en": "English", "modal.abstract.zh": "中文",
    },
    en: {
      title: "Awesome Gaussian Skills · 3D Gaussian Splatting Toolbox",
      "title.methods": "Method Library · Awesome Gaussian Skills", "title.studio": "Studio · Awesome Gaussian Skills", "title.skills": "Skills & Install · Awesome Gaussian Skills",
      "nav.methods": "Methods", "nav.skills": "Skills", "nav.book": "Book", "nav.studio": "Studio", "nav.github": "GitHub",
      "nav.home": "Home", "nav.methods2": "Methods", "nav.studio2": "Studio", "nav.skills2": "Skills & Install",

      "methods.eyebrow": "Library", "methods.title": "Method Explorer",
      "methods.sub": "Browse 1418 research records across 26 categories — search, filter, sort, and click any card for details.",
      "methods.search": "Search by name, description, category or arXiv ID...",
      "methods.sort": "Sort:", "methods.sort.default": "Default", "methods.sort.newest": "Newest",
      "methods.sortHint.newest": "Sorted by publication date (entries without an arXiv ID last)",
      "methods.sort.name": "Name A-Z", "methods.sort.code": "Has code",
      "methods.sortHint.name": "Sorted alphabetically by name", "methods.sortHint.code": "Methods with code links first",
      "methods.pagination": "Method list pagination", "methods.previousPage": "Previous", "methods.page": "Page", "methods.nextPage": "Next", "methods.filtering": "Filtered by:", "methods.clear": "Clear",
      "methods.reset": "Reset filters", "methods.clearSearch": "Clear search", "methods.hasCode": "Code link available",
      "methods.emptyA": "No methods match", "methods.emptyB": "— try a different keyword or category.",
      "modal.noData": "Detailed notes not curated yet", "modal.noLink": "No public link yet", "modal.close": "Close",
      "modal.abstract.loading": "Loading abstract…", "modal.abstract.none": "No abstract available",
      "a11y.backTop": "Back to top",

      "footer.guide": "Install Guide", "footer.changelog": "Updates", "footer.built": "Built for the 3DGS community",

      "cat.all": "All",
      "copy": "Copy", "copied": "Copied!",
      "modal.innovation": "Core Innovation", "modal.innovations": "Core Innovations", "modal.code": "Code", "modal.abstract.en": "English", "modal.abstract.zh": "中文",
    }
  };

  window.AGS_I18N = I18N;
  window.AGS_LANG = (function () {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'en' || requested === 'zh') return requested;
    var hash = (location.hash || '').replace(/^#/, '').toLowerCase();
    if (hash === 'en' || hash === 'zh') return hash;
    var parts = hash.split('=');
    if (parts.length === 2 && parts[0] === 'lang' && (parts[1] === 'en' || parts[1] === 'zh')) return parts[1];
    try { var s = localStorage.getItem('ags-lang'); return s === 'en' ? 'en' : 'zh'; }
    catch (e) { return 'zh'; }
  })();

  try { localStorage.setItem('ags-lang', window.AGS_LANG); } catch (_) {}

  window.AGS_T = function (key) {
    var d = I18N[window.AGS_LANG] || I18N.zh;
    if (d[key] !== undefined) return d[key];
    if (I18N.zh[key] !== undefined) return I18N.zh[key];
    return key;
  };

  window.t = window.AGS_T;

  // Share the public page even when the sender is previewing a local checkout.
  // Never copy the sender's filesystem path, API input or unrelated URL fields.
  window.agsShareURL = function (page, keys = [], hash = '') {
    const url = new URL(page, 'https://jaccen.github.io/Awesome-Gaussian-Skills/');
    const current = new URLSearchParams(location.search);
    url.searchParams.set('lang', AGS_LANG);
    for (const key of keys) {
      if (current.has(key)) url.searchParams.set(key, current.get(key));
    }
    url.hash = hash;
    return url;
  };

  // Local preview, older browsers and clipboard-denied contexts share a fallback.
  window.agsCopy = async function (text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const previous = document.activeElement;
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;left:-9999px;top:0';
      (document.querySelector('dialog[open]') || document.body).append(field);
      field.select();
      try { return document.execCommand('copy'); }
      catch (_) { return false; }
      finally { field.remove(); previous?.focus({preventScroll:true}); }
    }
  };

  function mountSite() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const repo = 'https://github.com/jaccen/Awesome-Gaussian-Skills';
    const path = location.pathname.split('/').pop() || 'index.html';
    const sections = [
      ['index.html','nav.home'], ['methods.html','nav.methods2'], ['skills.html','nav.skills'],
      ['studio.html','nav.studio2'], ['reading-writing.html','nav.read'], ['spatial-embodied-intelligence.html','nav.book']
    ];
    Object.assign(I18N.zh, {'nav.read':'双语读写', 'nav.skills':'AI 技能', 'nav.studio2':'工作台',
      'nav.main':'主导航', 'nav.menu':'菜单', 'footer.join':'参与贡献', 'nav.language':'Switch to English'});
    Object.assign(I18N.en, {'nav.read':'Writing', 'nav.skills':'AI Skills', 'nav.studio2':'Studio',
      'nav.main':'Main navigation', 'nav.menu':'Menu', 'footer.join':'Contribute', 'nav.language':'切换到中文'});
    header.innerHTML = `<div class="site-wrap site-bar">
      <a class="site-brand" aria-label="Awesome Gaussian Skills" href="index.html"><img width="36" height="36" src="mark.svg" alt="">AGS</a>
      <nav id="site-nav" class="site-links" data-i18n-aria="nav.main">
        ${sections.map(([href, label]) => `<a href="${href}" ${path === href ? 'aria-current="page"' : ''} data-i18n="${label}"></a>`).join('')}
      </nav>
      <div class="site-utils">
        <button class="site-action" id="site-language" data-i18n-aria="nav.language">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/></svg>
          <span></span>
        </button>
        <a class="site-action site-git" href="${repo}" target="_blank" rel="noopener" aria-label="GitHub · Awesome Gaussian Skills">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.2 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
          <span>GitHub</span>
        </a>
        <button class="site-menu" aria-controls="site-nav" aria-expanded="false" data-i18n-aria="nav.menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </div>
    </div>`;
    document.getElementById('site-footer').innerHTML = `<div class="site-wrap site-foot">
      <div><span>Awesome Gaussian Skills</span> &nbsp;·&nbsp; <a href="${repo}/blob/main/LICENSE">Apache 2.0</a></div>
      <nav><a href="skills.html#install" data-i18n="footer.guide"></a>
        <a href="${repo}/commits/main/" data-i18n="footer.changelog"></a>
        <a href="${repo}/blob/main/CONTRIBUTING.md" data-i18n="footer.join"></a>
        <a href="${repo}">GitHub ↗</a></nav>
    </div>`;
    const menu = header.querySelector('.site-menu');
    const nav = header.querySelector('.site-links');
    const openMenu = open => {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    menu.addEventListener('click', () => {
      openMenu(!nav.classList.contains('is-open'));
      if (nav.classList.contains('is-open')) nav.querySelector('a').focus();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { openMenu(false); menu.focus(); }
    });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) openMenu(false); });
    document.addEventListener('focusin', e => { if (!header.contains(e.target)) openMenu(false); });
    header.querySelector('#site-language').addEventListener('click', () => setLang(AGS_LANG === 'zh' ? 'en' : 'zh'));
  }

  window.applyStaticLang = function () {
    document.documentElement.lang = window.AGS_LANG === 'zh' ? 'zh-CN' : 'en';
    if (!window.AGS_KEEP_TITLE) document.title = AGS_T(window.AGS_TITLE_KEY || 'title');
    const language = document.querySelector('#site-language span');
    if (language) language.textContent = AGS_LANG === 'zh' ? 'EN' : '中文';
    document.querySelectorAll('[data-alt-en]').forEach(el => {
      if (!el.dataset.altZh) el.dataset.altZh = el.textContent;
      el.textContent = AGS_LANG === 'en' ? el.dataset.altEn : el.dataset.altZh;
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (k) { var v = AGS_T(k); el.textContent = v == null ? '' : String(v); }
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (k) el.setAttribute('placeholder', AGS_T(k) || '');
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (k) el.setAttribute('aria-label', AGS_T(k) || '');
    });
  };

  window.setLang = function (lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    window.AGS_LANG = lang;
    const url = new URL(location.href);
    if (/^#(lang=)?(en|zh)$/i.test(url.hash)) url.hash = '';
    url.searchParams.set('lang',lang);
    try { history.replaceState(history.state, '', url); } catch (_) {}
    try { localStorage.setItem('ags-lang', lang); } catch (e) {}
    applyStaticLang();
    document.dispatchEvent(new Event('ags-language'));
    ['renderTabs', 'renderMethods', 'renderSkills', 'renderInstall', 'renderTrends'].forEach(function (fn) {
      if (typeof window[fn] === 'function') window[fn]();
    });
    if (typeof window.refreshDynamicLabels === 'function') window.refreshDynamicLabels();
  };

  document.addEventListener('DOMContentLoaded', function () {
    mountSite();
    applyStaticLang();
    if (typeof window.refreshDynamicLabels === 'function') window.refreshDynamicLabels();
  });
})();
