/* 拦截 Chrome 以纯文本展示的 .md 页面，替换为 Markdown 阅读/编辑视图 */
(function () {
  'use strict';
  if (window.__mdViewerInjected) return;
  window.__mdViewerInjected = true;

  var path = '';
  try { path = decodeURIComponent(location.pathname).toLowerCase(); } catch (e) { return; }
  if (!/\.(md|markdown|mdown)$/.test(path)) return;

  var ct = (document.contentType || '').toLowerCase();
  var pre = document.body ? document.body.querySelector('pre') : null;
  var isPlain =
    ct.indexOf('text/plain') === 0 ||
    ct.indexOf('text/markdown') === 0 ||
    (document.body && document.body.children.length === 1 && pre &&
      document.body.textContent === pre.textContent);
  if (!isPlain) return;

  var source = pre ? pre.textContent : document.body.textContent;
  var name = path.split('/').pop() || 'untitled.md';

  document.title = name + ' · Markdown';
  var reset = document.createElement('style');
  reset.textContent = 'html,body{margin:0!important;padding:0!important;height:100%!important;overflow:hidden!important;background:#fff!important;}';
  document.head.appendChild(reset);
  document.body.replaceChildren();

  try {
    window.MDViewer.mount({
      container: document.body,
      source: source,
      fileName: name,
      fileUrl: location.href
    });
  } catch (e) {
    // 解析库缺失等异常时恢复纯文本展示
    document.body.replaceChildren(pre || document.createTextNode(source));
  }
})();
