/* Markdown 阅读与编辑器 - 核心 UI（content script 与 viewer.html 共用） */
(function () {
  'use strict';
  if (window.MDViewer) return;

  var CSS = [
    '.app{position:relative;display:flex;height:100%;background:#fff;color:#24292f;',
    'font:14px/1.75 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",Roboto,Helvetica,Arial,sans-serif;}',
    '.app *{box-sizing:border-box;}',
    '.app [hidden]{display:none!important;}',
    '.sidebar{width:268px;min-width:268px;display:flex;flex-direction:column;border-right:1px solid #e6e8eb;background:#fff;}',
    '.sidebar.collapsed{display:none;}',
    '.side-tools{display:flex;align-items:center;gap:6px;padding:12px 12px 8px;}',
    '.tool-btn{width:44px;height:26px;border:none;border-radius:13px;background:transparent;color:#57606a;',
    'display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}',
    '.tool-btn:hover{background:#f0f2f5;}',
    '.tool-btn.active{background:#4c6fff;color:#fff;}',
    '.tool-btn svg{width:15px;height:15px;}',
    '.search-wrap{display:none;padding:0 12px 8px;}',
    '.search-wrap.show{display:block;}',
    '.search-wrap input{width:100%;border:1px solid #d8dce1;border-radius:6px;padding:5px 9px;font-size:12.5px;outline:none;color:#24292f;}',
    '.search-wrap input:focus{border-color:#4c6fff;}',
    '.doc-title{padding:2px 16px 10px;font-size:13px;font-weight:600;line-height:1.55;color:#3566e5;}',
    '.toc{flex:1;overflow:auto;padding:0 10px 20px;}',
    '.toc a{display:block;padding:4px 8px;border-radius:6px;font-size:13px;line-height:1.55;color:#3d434b;text-decoration:none;}',
    '.toc a:hover{background:#f2f4f7;}',
    '.toc a.active{color:#3566e5;background:#eef3ff;}',
    '.toc a.lvl1{padding-left:20px;font-size:12.5px;color:#57606a;}',
    '.toc a.lvl2{padding-left:32px;font-size:12.5px;color:#6a737d;}',
    '.toc a.lvl3{padding-left:44px;font-size:12.5px;color:#6a737d;}',
    '.main{flex:1;min-width:0;display:flex;flex-direction:column;}',
    '.topbar{height:46px;min-height:46px;display:flex;align-items:center;justify-content:space-between;gap:12px;',
    'padding:0 16px;border-bottom:1px solid #eceef1;background:#fff;}',
    '.crumb{font-size:12.5px;color:#6a737d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.actions{display:flex;align-items:center;gap:10px;}',
    '.meta{font-size:12px;color:#8a9199;white-space:nowrap;}',
    '.state{font-size:12px;white-space:nowrap;}',
    '.state.dirty{color:#d97706;}',
    '.state.saved{color:#1a7f37;}',
    '.btn{border:1px solid #d0d7de;border-radius:6px;background:#fff;padding:5px 12px;font-size:13px;color:#24292f;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;}',
    '.btn svg{width:12px;height:12px;}',
    '.btn:hover{background:#f3f4f6;}',
    '.btn:disabled{opacity:.5;cursor:default;}',
    '.btn.primary{background:#3566e5;border-color:#3566e5;color:#fff;}',
    '.btn.primary:hover{background:#2b57c8;}',
    '.workspace{flex:1;min-height:0;display:flex;}',
    '.pane{flex:1;min-width:0;overflow:auto;}',
    '.edit-pane{display:none;flex-direction:column;border-left:1px solid #e6e8eb;background:#fcfcfd;}',
    '.workspace.editing .edit-pane{display:flex;}',
    '.md-toolbar{display:flex;flex-wrap:wrap;gap:2px;align-items:center;padding:6px 8px;border-bottom:1px solid #e6e8eb;background:#f7f8fa;}',
    '.tb-btn{min-width:26px;height:26px;padding:0 6px;border:none;border-radius:5px;background:transparent;color:#424a53;cursor:pointer;',
    'display:inline-flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:600;}',
    '.tb-btn:hover{background:#e9ecf1;}',
    '.tb-btn svg{width:14px;height:14px;}',
    '.tb-sep{width:1px;height:16px;margin:0 4px;background:#d8dce1;}',
    '.editor{flex:1;min-height:0;border:none;outline:none;resize:none;background:transparent;padding:28px 32px 120px;',
    'font:13px/1.7 ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;color:#24292f;tab-size:2;white-space:pre-wrap;}',
    '.md-body{max-width:880px;margin:0 auto;padding:40px 56px 140px;font-size:14.5px;line-height:1.85;word-wrap:break-word;}',
    '.workspace.editing .md-body{max-width:none;padding:28px 32px 140px;}',
    '.md-body h1,.md-body h2,.md-body h3,.md-body h4,.md-body h5,.md-body h6{scroll-margin-top:16px;color:#111417;}',
    '.md-body h1{font-size:26px;font-weight:700;line-height:1.4;margin:8px 0 20px;}',
    '.md-body h2{font-size:19px;font-weight:700;margin:36px 0 16px;padding-bottom:10px;border-bottom:1px solid #eaecef;}',
    '.md-body h3{font-size:16px;font-weight:700;margin:26px 0 12px;}',
    '.md-body h4{font-size:14.5px;font-weight:700;margin:20px 0 10px;}',
    '.md-body h5,.md-body h6{font-size:13.5px;font-weight:700;margin:16px 0 8px;}',
    '.md-body p{margin:0 0 14px;}',
    '.md-body ul,.md-body ol{margin:0 0 14px;padding-left:22px;}',
    '.md-body li{margin:4px 0;}',
    '.md-body li>p{margin:4px 0;}',
    '.md-body blockquote{margin:0 0 16px;padding:10px 16px;border-left:3px solid #cdd3da;color:#57606a;}',
    '.md-body blockquote p:last-child{margin:0;}',
    '.md-body code{background:#f4f5f7;border-radius:4px;padding:1px 6px;color:#424a53;',
    'font:12.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;}',
    '.md-body pre{background:#f6f8fa;border:1px solid #eceef1;border-radius:8px;padding:14px 16px;overflow:auto;margin:0 0 16px;}',
    '.md-body pre code{background:none;padding:0;font-size:12.5px;line-height:1.65;color:#24292f;}',
    '.md-body hr{border:none;border-top:1px solid #e6e8eb;margin:28px 0;}',
    '.md-body table{border-collapse:collapse;margin:0 0 16px;font-size:13.5px;}',
    '.md-body th,.md-body td{border:1px solid #d8dce1;padding:6px 12px;}',
    '.md-body th{background:#f6f8fa;font-weight:600;}',
    '.md-body img{max-width:100%;}',
    '.mermaid-box{margin:0 0 16px;padding:14px 16px;border:1px solid #eceef1;border-radius:8px;background:#fff;overflow:auto;text-align:center;}',
    '.mermaid-box svg{max-width:100%;height:auto;}',
    '.md-body a{color:#3566e5;text-decoration:none;}',
    '.md-body a:hover{text-decoration:underline;}',
    '.md-body strong{font-weight:600;color:#111417;}',
    '.empty{max-width:520px;margin:14vh auto 0;text-align:center;color:#57606a;padding:0 24px;}',
    '.empty svg{width:52px;height:52px;color:#c3cad2;}',
    '.empty .big{font-size:20px;font-weight:700;color:#24292f;margin:18px 0 8px;}',
    '.empty p{font-size:13px;line-height:1.9;color:#8a9199;margin:0 0 22px;}',
    '.toast{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);background:#24292f;color:#fff;',
    'padding:8px 16px;border-radius:8px;font-size:13px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:60;max-width:80%;}',
    '.toast.show{opacity:.92;}',
    '.app.playing .sidebar,.app.playing .topbar{display:none;}',
    '.app.playing .md-body{zoom:1.18;max-width:1040px;}',
    '.app.playing,.app.playing *{cursor:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'18\' height=\'18\'%3E%3Ccircle cx=\'9\' cy=\'9\' r=\'7\' fill=\'none\' stroke=\'%23ff2d2d\' stroke-opacity=\'.45\' stroke-width=\'2\'/%3E%3Ccircle cx=\'9\' cy=\'9\' r=\'3.2\' fill=\'%23ff2d2d\'/%3E%3C/svg%3E") 9 9, auto;}',
    '.play-exit{position:absolute;top:14px;right:18px;z-index:40;display:none;align-items:center;gap:6px;border:none;border-radius:16px;',
    'padding:7px 14px;background:rgba(23,26,29,.55);color:#fff;font-size:13px;backdrop-filter:blur(4px);}',
    '.app.playing .play-exit{display:inline-flex;}',
    '.play-exit:hover{background:rgba(23,26,29,.82);}',
    '.play-exit svg{width:11px;height:11px;}',
    '.pane::-webkit-scrollbar,.toc::-webkit-scrollbar{width:10px;height:10px;}',
    '.pane::-webkit-scrollbar-thumb,.toc::-webkit-scrollbar-thumb{background:#d8dce1;border-radius:5px;border:2px solid transparent;background-clip:content-box;}',
    '.pane::-webkit-scrollbar-track,.toc::-webkit-scrollbar-track{background:transparent;}'
  ].join('');

  var ICONS = {
    folder: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M1.8 12.8V3.2h4.1l1.4 1.8h6.9v7.8z"/></svg>',
    list: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h7"/></svg>',
    search: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="6.8" cy="6.8" r="4.3"/><path d="M10.2 10.2l3.3 3.3"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4"/><path d="M9 12h6M9 15.5h6"/></svg>',
    ul: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="3" cy="4.5" r=".9" fill="currentColor" stroke="none"/><circle cx="3" cy="8" r=".9" fill="currentColor" stroke="none"/><circle cx="3" cy="11.5" r=".9" fill="currentColor" stroke="none"/><path d="M6.5 4.5h7M6.5 8h7M6.5 11.5h7"/></svg>',
    task: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="2.8" y="2.8" width="10.4" height="10.4" rx="2"/><path d="M5.4 8l1.9 1.9 3.5-3.8"/></svg>',
    link: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M6.4 9.6l3.2-3.2"/><path d="M7.6 5.4l1.6-1.6a2.7 2.7 0 0 1 3.8 3.8l-1.6 1.6"/><path d="M8.4 10.6l-1.6 1.6a2.7 2.7 0 0 1-3.8-3.8l1.6-1.6"/></svg>',
    image: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="2.5" y="3.5" width="11" height="9" rx="1.5"/><circle cx="5.7" cy="6.5" r="1"/><path d="M3.5 11l3-3 2.4 2.4 2-2 3.6 3.6"/></svg>',
    codeblock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="2.5" y="2.8" width="11" height="10.4" rx="1.5"/><path d="M6.2 6.2L4.6 8l1.6 1.8M9.8 6.2L11.4 8l-1.6 1.8"/></svg>',
    mermaid: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><rect x="5.5" y="1.8" width="5" height="3.4" rx=".8"/><rect x="1.8" y="10.8" width="5" height="3.4" rx=".8"/><rect x="9.2" y="10.8" width="5" height="3.4" rx=".8"/><path d="M8 5.2v2.6M8 7.8H4.3v3M8 7.8h3.7v3"/></svg>',
    table: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.5" y="3.5" width="11" height="9" rx="1"/><path d="M2.5 6.8h11M2.5 9.6h11M8 3.5v9"/></svg>',
    hr: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 8h11"/></svg>',
    play: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 2.8l8 5.2-8 5.2z"/></svg>',
    stop: '<svg viewBox="0 0 16 16" fill="currentColor"><rect x="3.5" y="3.5" width="9" height="9" rx="1.5"/></svg>'
  };

  /* 按浏览器语言取界面文案（_locales）；chrome.i18n 不可用时回退为 key */
  function t(key, subs) {
    try {
      if (typeof chrome !== 'undefined' && chrome.i18n) {
        var msg = chrome.i18n.getMessage(key, subs);
        if (msg) return msg;
      }
    } catch (e) { /* 扩展上下文失效时回退 */ }
    return key;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function debounce(fn, ms) {
    var t = null;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  }

  /* mermaid 全局只初始化一次；strict 模式转义标签，禁用点击交互 */
  var mermaidInited = false;
  var mermaidSeq = 0;
  function initMermaid() {
    if (mermaidInited || !window.mermaid) return;
    mermaidInited = true;
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'default',
      suppressErrorRendering: true,
      /* 标签用原生 SVG text（htmlLabels 的 foreignObject 会被 DOMPurify 剥离） */
      flowchart: { htmlLabels: false },
      fontFamily: '-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",Roboto,Helvetica,Arial,sans-serif'
    });
  }

  function mount(opts) {
    if (!window.marked || !window.DOMPurify) {
      throw new Error('missing marked/DOMPurify');
    }

    var state = {
      source: opts.source == null ? null : opts.source,
      fileName: opts.fileName || null,
      handle: opts.handle || null,
      editing: false,
      dirty: false,
      playing: false,
      heads: [],
      tocLinks: []
    };

    var host = el('div');
    host.style.cssText = 'display:block;width:100%;height:100%;';
    var shadow = host.attachShadow({ mode: 'open' });

    var style = el('style');
    style.textContent = CSS;
    shadow.appendChild(style);

    var app = el('div', 'app');
    shadow.appendChild(app);

    /* ---- sidebar ---- */
    var sidebar = el('aside', 'sidebar');
    var tools = el('div', 'side-tools');

    var btnOpen = el('button', 'tool-btn');
    btnOpen.title = t('openFileTitle');
    btnOpen.innerHTML = ICONS.folder;

    var btnToc = el('button', 'tool-btn active');
    btnToc.title = t('tocToggleTitle');
    btnToc.innerHTML = ICONS.list;

    var btnSearch = el('button', 'tool-btn');
    btnSearch.title = t('searchTocTitle');
    btnSearch.innerHTML = ICONS.search;

    tools.appendChild(btnOpen);
    tools.appendChild(btnToc);
    tools.appendChild(btnSearch);

    var searchWrap = el('div', 'search-wrap');
    var searchInput = el('input');
    searchInput.type = 'text';
    searchInput.placeholder = t('searchPlaceholder');
    searchWrap.appendChild(searchInput);

    var docTitle = el('div', 'doc-title');
    var toc = el('nav', 'toc');

    sidebar.appendChild(tools);
    sidebar.appendChild(searchWrap);
    sidebar.appendChild(docTitle);
    sidebar.appendChild(toc);

    /* ---- main ---- */
    var main = el('div', 'main');
    var topbar = el('header', 'topbar');
    var btnTocShow = el('button', 'tool-btn');
    btnTocShow.title = t('tocShowTitle');
    btnTocShow.innerHTML = ICONS.list;
    btnTocShow.hidden = true;
    var crumb = el('div', 'crumb');
    var actions = el('div', 'actions');
    var meta = el('span', 'meta');
    var stateEl = el('span', 'state');
    var btnEdit = el('button', 'btn', t('edit'));
    var btnPlay = el('button', 'btn');
    btnPlay.title = t('playTitle');
    btnPlay.innerHTML = ICONS.play + '<span>' + t('play') + '</span>';
    var btnSave = el('button', 'btn primary', t('save'));
    btnSave.title = t('saveTitle');
    btnSave.hidden = true;
    actions.appendChild(meta);
    actions.appendChild(stateEl);
    actions.appendChild(btnPlay);
    actions.appendChild(btnEdit);
    actions.appendChild(btnSave);
    topbar.appendChild(btnTocShow);
    topbar.appendChild(crumb);
    topbar.appendChild(actions);

    var workspace = el('div', 'workspace');
    var viewPane = el('div', 'pane view-pane');
    var preview = el('article', 'md-body');
    viewPane.appendChild(preview);

    var editPane = el('div', 'pane edit-pane');
    var toolbar = el('div', 'md-toolbar');
    var editor = el('textarea', 'editor');
    editor.spellcheck = false;
    editPane.appendChild(toolbar);
    editPane.appendChild(editor);

    workspace.appendChild(viewPane);
    workspace.appendChild(editPane);
    main.appendChild(topbar);
    main.appendChild(workspace);

    var toast = el('div', 'toast');
    var playExit = el('button', 'play-exit');
    playExit.innerHTML = ICONS.stop + '<span>' + t('stopPlay') + '</span>';
    app.appendChild(sidebar);
    app.appendChild(main);
    app.appendChild(toast);
    app.appendChild(playExit);

    opts.container.appendChild(host);

    var toastTimer = null;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2600);
    }

    /* ---- render ---- */
    function renderPreview() {
      var keepScroll = viewPane.scrollTop;
      if (state.source == null) {
        preview.innerHTML = '';
        var empty = el('div', 'empty');
        empty.innerHTML = ICONS.file;
        empty.appendChild(el('div', 'big', t('emptyTitle')));
        empty.appendChild(el('p', null, t('emptyDesc')));
        var openBtn = el('button', 'btn primary', t('emptyOpen'));
        openBtn.addEventListener('click', openFile);
        empty.appendChild(openBtn);
        preview.appendChild(empty);
        state.heads = [];
        buildToc();
        return;
      }
      var html = window.marked.parse(state.source, { gfm: true, breaks: false });
      preview.innerHTML = window.DOMPurify.sanitize(html);
      postProcess();
      viewPane.scrollTop = keepScroll;
    }

    function postProcess() {
      var links = preview.querySelectorAll('a[href]');
      for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href') || '';
        if (/^https?:/i.test(href) && !/\.md(?:[#?]|$)/i.test(href)) {
          links[i].target = '_blank';
          links[i].rel = 'noopener';
        }
      }
      var heads = preview.querySelectorAll('h1,h2,h3,h4,h5,h6');
      for (var j = 0; j < heads.length; j++) {
        heads[j].id = 'md-h-' + j;
      }
      state.heads = Array.prototype.slice.call(heads);
      buildToc();
      renderMermaidBlocks();
    }

    /* ---- mermaid 图表 ---- */
    var mermaidGen = 0;
    function renderMermaidBlocks() {
      if (!window.mermaid) return;
      var codes = preview.querySelectorAll('pre > code.language-mermaid');
      if (!codes.length) return;
      initMermaid();
      var gen = ++mermaidGen;
      Array.prototype.forEach.call(codes, function (code, i) {
        var pre = code.parentNode;
        var text = code.textContent;
        /* 先校验语法，失败则保留原代码块；gen 防止编辑时旧渲染结果覆盖新预览 */
        window.mermaid.parse(text, { suppressErrors: true }).then(function (ok) {
          if (!ok || gen !== mermaidGen || !pre.isConnected) return;
          var id = 'mmd-' + gen + '-' + i + '-' + (++mermaidSeq);
          return window.mermaid.render(id, text).then(function (res) {
            if (gen !== mermaidGen || !pre.isConnected) return;
            var box = el('div', 'mermaid-box');
            box.innerHTML = window.DOMPurify.sanitize(res.svg, { USE_PROFILES: { html: true, svg: true, svgFilters: true } });
            pre.parentNode.replaceChild(box, pre);
          });
        }).catch(function () { /* 解析/渲染失败时保留原代码块 */ });
      });
    }

    function buildToc() {
      toc.innerHTML = '';
      state.tocLinks = [];
      var heads = state.heads;
      if (!heads.length) {
        docTitle.textContent = state.fileName || '';
        return;
      }
      var start = 0;
      if (heads[0].tagName === 'H1') {
        docTitle.textContent = heads[0].textContent;
        start = 1;
      } else {
        docTitle.textContent = state.fileName || heads[0].textContent;
      }
      var included = heads.slice(start);
      if (!included.length) return;
      var minLevel = 6;
      included.forEach(function (h) {
        minLevel = Math.min(minLevel, +h.tagName.charAt(1));
      });
      included.forEach(function (h) {
        var rel = Math.min(+h.tagName.charAt(1) - minLevel, 3);
        var a = el('a', 'lvl' + rel, h.textContent);
        a.href = 'javascript:void(0)';
        a.addEventListener('click', function () { scrollToHeading(h); });
        a._head = h;
        toc.appendChild(a);
        state.tocLinks.push(a);
      });
      applySearchFilter();
    }

    function scrollToHeading(h) {
      var paneRect = viewPane.getBoundingClientRect();
      var r = h.getBoundingClientRect();
      viewPane.scrollTo({ top: viewPane.scrollTop + (r.top - paneRect.top) - 12, behavior: 'smooth' });
    }

    var scrollTick = false;
    viewPane.addEventListener('scroll', function () {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(function () {
        scrollTick = false;
        var paneTop = viewPane.getBoundingClientRect().top;
        var activeIdx = -1;
        for (var i = 0; i < state.tocLinks.length; i++) {
          var r = state.tocLinks[i]._head.getBoundingClientRect();
          if (r.top - paneTop <= 48) activeIdx = i;
        }
        for (var k = 0; k < state.tocLinks.length; k++) {
          state.tocLinks[k].classList.toggle('active', k === activeIdx);
        }
      });
    });

    function applySearchFilter() {
      var q = searchInput.value.trim().toLowerCase();
      state.tocLinks.forEach(function (a) {
        a.style.display = !q || a.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none';
      });
    }
    searchInput.addEventListener('input', applySearchFilter);
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = state.tocLinks.filter(function (a) { return a.style.display !== 'none'; })[0];
        if (first) scrollToHeading(first._head);
      }
      if (e.key === 'Escape') {
        searchInput.value = '';
        applySearchFilter();
      }
    });

    /* ---- meta / state ---- */
    function updateMeta() {
      if (state.source == null) { meta.textContent = ''; return; }
      var text = state.editing ? editor.value : state.source;
      meta.textContent = t('metaStats', [String(text.length), String(text.split('\n').length)]);
    }
    function updateState() {
      if (state.dirty) {
        stateEl.textContent = t('unsaved');
        stateEl.className = 'state dirty';
      } else if (state.source != null) {
        stateEl.textContent = state.savedAt ? t('savedAt', [state.savedAt]) : '';
        stateEl.className = 'state saved';
      } else {
        stateEl.textContent = '';
        stateEl.className = 'state';
      }
    }
    function updateCrumb() {
      crumb.textContent = state.fileName || t('untitled');
      btnEdit.disabled = state.source == null;
    }

    function refreshAll(resetScroll) {
      if (resetScroll) viewPane.scrollTop = 0;
      renderPreview();
      updateMeta();
      updateState();
      updateCrumb();
    }

    /* ---- editing ---- */
    var renderDebounced = debounce(function () {
      state.source = editor.value;
      renderPreview();
      updateMeta();
    }, 120);

    editor.addEventListener('input', function () {
      state.dirty = true;
      updateState();
      renderDebounced();
    });

    editor.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var s = editor.selectionStart, t = editor.selectionEnd;
        editor.setRangeText('  ', s, t, 'end');
        editor.dispatchEvent(new Event('input'));
      }
    });

    editor.addEventListener('scroll', function () {
      var eMax = editor.scrollHeight - editor.clientHeight;
      var vMax = viewPane.scrollHeight - viewPane.clientHeight;
      if (eMax > 0 && vMax > 0) {
        viewPane.scrollTop = (editor.scrollTop / eMax) * vMax;
      }
    });

    function setEditing(on) {
      if (state.source == null && on) return;
      state.editing = on;
      workspace.classList.toggle('editing', on);
      btnSave.hidden = !on;
      btnEdit.textContent = on ? t('exitEdit') : t('edit');
      if (on) {
        editor.value = state.source;
        updateMeta();
        editor.focus();
      }
    }
    btnEdit.addEventListener('click', function () { setEditing(!state.editing); });

    /* ---- markdown toolbar ---- */
    function emitInput() { editor.dispatchEvent(new Event('input')); }
    function surround(before, after, placeholder) {
      var s = editor.selectionStart, e = editor.selectionEnd;
      var sel = editor.value.slice(s, e) || placeholder;
      editor.setRangeText(before + sel + after, s, e, 'end');
      editor.selectionStart = s + before.length;
      editor.selectionEnd = s + before.length + sel.length;
      editor.focus();
      emitInput();
    }
    function insertBlock(text) {
      var s = editor.selectionStart, e = editor.selectionEnd;
      editor.setRangeText(text, s, e, 'end');
      editor.focus();
      emitInput();
    }
    function lineRange() {
      var v = editor.value;
      var s = editor.selectionStart, e = editor.selectionEnd;
      var ls = v.lastIndexOf('\n', s - 1) + 1;
      var le = v.indexOf('\n', e);
      if (le === -1) le = v.length;
      return [ls, le];
    }
    function replaceLines(mapFn) {
      var r = lineRange();
      var lines = editor.value.slice(r[0], r[1]).split('\n');
      var out = mapFn(lines).join('\n');
      editor.setRangeText(out, r[0], r[1], 'end');
      editor.selectionStart = r[0];
      editor.selectionEnd = r[0] + out.length;
      editor.focus();
      emitInput();
    }
    function togglePrefix(prefix) {
      replaceLines(function (lines) {
        var all = lines.every(function (l) { return l.indexOf(prefix) === 0; });
        return lines.map(function (l) { return all ? l.slice(prefix.length) : prefix + l; });
      });
    }
    function toggleOl() {
      replaceLines(function (lines) {
        var all = lines.every(function (l) { return /^\d+\.\s/.test(l); });
        return lines.map(function (l, i) { return all ? l.replace(/^\d+\.\s/, '') : (i + 1) + '. ' + l; });
      });
    }
    function cycleHeading() {
      var v = editor.value;
      var s = editor.selectionStart;
      var ls = v.lastIndexOf('\n', s - 1) + 1;
      var le = v.indexOf('\n', s);
      if (le === -1) le = v.length;
      var line = v.slice(ls, le);
      var m = line.match(/^#{1,4}\s+/);
      var nl;
      if (!m) nl = '# ' + line;
      else if (m[0].length - 1 < 4) nl = '#'.repeat(m[0].length) + ' ' + line.slice(m[0].length);
      else nl = line.slice(m[0].length);
      editor.setRangeText(nl, ls, le, 'end');
      editor.focus();
      emitInput();
    }
    function insertLinkOrImage(isImage) {
      var s = editor.selectionStart, e = editor.selectionEnd;
      var sel = editor.value.slice(s, e) || (isImage ? 'alt' : t('phLinkText'));
      var ins = (isImage ? '![' : '[') + sel + '](https://)';
      editor.setRangeText(ins, s, e, 'end');
      var uStart = s + sel.length + (isImage ? 4 : 3);
      editor.selectionStart = uStart;
      editor.selectionEnd = uStart + 8;
      editor.focus();
      emitInput();
    }
    function tbBtn(title, inner, fn, extraStyle) {
      var b = el('button', 'tb-btn');
      b.type = 'button';
      b.title = title;
      b.innerHTML = inner;
      if (extraStyle) b.setAttribute('style', extraStyle);
      b.addEventListener('click', fn);
      toolbar.appendChild(b);
    }
    function tbSep() { toolbar.appendChild(el('span', 'tb-sep')); }

    tbBtn(t('tbHeading'), 'H', cycleHeading);
    tbBtn(t('tbBold'), 'B', function () { surround('**', '**', t('phBold')); }, 'font-weight:700;');
    tbBtn(t('tbItalic'), 'I', function () { surround('*', '*', t('phItalic')); }, 'font-style:italic;font-weight:500;');
    tbBtn(t('tbStrike'), 'S', function () { surround('~~', '~~', t('phStrike')); }, 'text-decoration:line-through;');
    tbSep();
    tbBtn(t('tbQuote'), '&gt;', function () { togglePrefix('> '); });
    tbBtn(t('tbUl'), ICONS.ul, function () { togglePrefix('- '); });
    tbBtn(t('tbOl'), '1.', toggleOl);
    tbBtn(t('tbTask'), ICONS.task, function () { togglePrefix('- [ ] '); });
    tbSep();
    tbBtn(t('tbLink'), ICONS.link, function () { insertLinkOrImage(false); });
    tbBtn(t('tbImage'), ICONS.image, function () { insertLinkOrImage(true); });
    tbBtn(t('tbInlineCode'), '&lt;/&gt;', function () { surround('`', '`', 'code'); }, 'font-size:10.5px;');
    tbBtn(t('tbCodeBlock'), ICONS.codeblock, function () { surround('```\n', '\n```', 'code'); });
    tbBtn(t('tbMermaid'), ICONS.mermaid, function () { insertBlock(t('mermaidTemplate')); });
    tbBtn(t('tbTable'), ICONS.table, function () { insertBlock(t('tableTemplate')); });
    tbBtn(t('tbHr'), ICONS.hr, function () { insertBlock('\n---\n'); });

    /* ---- file io ---- */
    function ensurePerm(h) {
      return h.queryPermission({ mode: 'readwrite' }).then(function (q) {
        if (q === 'granted') return true;
        if (q === 'prompt') {
          return h.requestPermission({ mode: 'readwrite' }).then(function (r) { return r === 'granted'; });
        }
        return false;
      });
    }
    function writeHandle(h, text) {
      return h.createWritable().then(function (w) {
        return w.write(text).then(function () { return w.close(); });
      });
    }
    function downloadFallback(text) {
      var doc = host.ownerDocument;
      var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = doc.createElement('a');
      a.href = url;
      a.download = state.fileName || 'untitled.md';
      doc.body ? doc.body.appendChild(a) : null;
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }

    function doSave() {
      var text = state.editing ? editor.value : state.source;
      if (text == null) return;
      var finish = function (msg) {
        state.dirty = false;
        state.source = text;
        state.savedAt = new Date().toTimeString().slice(0, 5);
        updateState();
        if (msg) showToast(msg);
      };
      var run = function () {
        if (state.handle) {
          return ensurePerm(state.handle).then(function (ok) {
            if (ok) return writeHandle(state.handle, text).then(function () { finish(t('toastSaved', [state.fileName])); });
            return pickAndWrite(text, finish);
          });
        }
        showToast(t('toastFirstSave'));
        return pickAndWrite(text, finish);
      };
      run().catch(function (err) {
        if (err && err.name === 'AbortError') return;
        showToast(t('toastSaveFailed', [String(err && err.message ? err.message : err)]));
      });
    }

    function pickAndWrite(text, finish) {
      if (!window.showSaveFilePicker) {
        downloadFallback(text);
        finish(t('toastDownloaded'));
        return Promise.resolve();
      }
      return window.showSaveFilePicker({
        suggestedName: state.fileName || 'untitled.md',
        types: [{ description: t('fileTypeDesc'), accept: { 'text/markdown': ['.md', '.markdown'] } }]
      }).then(function (h) {
        return writeHandle(h, text).then(function () {
          state.handle = h;
          if (h.name) { state.fileName = h.name; updateCrumb(); }
          finish(t('toastSaved', [state.fileName]));
        });
      });
    }

    function openFile() {
      if (!window.showOpenFilePicker) {
        showToast(t('toastNoPicker'));
        return;
      }
      window.showOpenFilePicker({
        multiple: false,
        types: [{ description: t('fileTypeDesc'), accept: { 'text/markdown': ['.md', '.markdown', '.mdown'], 'text/plain': ['.md', '.txt'] } }]
      }).then(function (handles) {
        var h = handles[0];
        return h.getFile().then(function (f) {
          return f.text().then(function (text) {
            loadText(text, f.name, h);
            showToast(t('toastOpened', [f.name]));
          });
        });
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        showToast(t('toastOpenFailed', [String(err && err.message ? err.message : err)]));
      });
    }

    function loadText(text, name, handle) {
      state.source = text;
      if (name) state.fileName = name;
      if (handle) state.handle = handle;
      state.dirty = false;
      state.savedAt = null;
      if (state.editing) editor.value = text;
      refreshAll(true);
    }

    btnSave.addEventListener('click', doSave);
    btnOpen.addEventListener('click', openFile);
    function setSidebar(collapsed) {
      sidebar.classList.toggle('collapsed', collapsed);
      btnToc.classList.toggle('active', !collapsed);
      btnTocShow.hidden = !collapsed;
    }
    btnToc.addEventListener('click', function () {
      setSidebar(!sidebar.classList.contains('collapsed'));
    });
    btnTocShow.addEventListener('click', function () { setSidebar(false); });

    function setPlaying(on) {
      if (on && state.editing) setEditing(false);
      state.playing = on;
      app.classList.toggle('playing', on);
      var doc = host.ownerDocument;
      if (on) {
        if (doc.documentElement && doc.documentElement.requestFullscreen) {
          doc.documentElement.requestFullscreen().catch(function () {});
        }
      } else {
        if (doc.fullscreenElement && doc.exitFullscreen) {
          doc.exitFullscreen().catch(function () {});
        }
        if (state.tocLinks.length) setSidebar(false);
      }
    }
    btnPlay.addEventListener('click', function () { setPlaying(true); });
    playExit.addEventListener('click', function () { setPlaying(false); });
    host.ownerDocument.addEventListener('fullscreenchange', function () {
      if (!host.ownerDocument.fullscreenElement && state.playing) setPlaying(false);
    });
    btnSearch.addEventListener('click', function () {
      var show = !searchWrap.classList.contains('show');
      searchWrap.classList.toggle('show', show);
      btnSearch.classList.toggle('active', show);
      if (show) searchInput.focus();
    });

    host.ownerDocument.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S') && state.editing) {
        e.preventDefault();
        doSave();
      }
      if (e.key === 'Escape' && state.playing) {
        setPlaying(false);
      }
    });

    window.addEventListener('beforeunload', function (e) {
      if (state.dirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    host.addEventListener('dragover', function (e) { e.preventDefault(); });
    host.addEventListener('drop', function (e) {
      e.preventDefault();
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && /\.(md|markdown|mdown)$/i.test(f.name)) {
        f.text().then(function (text) {
          loadText(text, f.name, null);
          showToast(t('toastOpened', [f.name]));
        });
      }
    });

    refreshAll(true);

    return {
      loadText: loadText,
      openFile: openFile,
      setEditing: setEditing,
      save: doSave
    };
  }

  window.MDViewer = { mount: mount };
})();
