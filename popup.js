/* 按浏览器语言填充界面文案（_locales） */
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-i18n]').forEach(function (n) {
  var msg = chrome.i18n.getMessage(n.getAttribute('data-i18n'));
  if (msg) n.textContent = msg;
});
document.querySelectorAll('[data-i18n-html]').forEach(function (n) {
  var msg = chrome.i18n.getMessage(n.getAttribute('data-i18n-html'));
  if (msg) n.innerHTML = msg;
});

document.getElementById('open').addEventListener('click', function () {
  chrome.tabs.create({ url: chrome.runtime.getURL('viewer.html') });
  window.close();
});

/* 检测「允许访问文件网址」：未开启时 content script 不会注入 file:// 页面 */
chrome.extension.isAllowedFileSchemeAccess(function (allowed) {
  if (allowed) {
    chrome.storage.local.remove('needFileAccess');
    return;
  }
  document.getElementById('fileWarn').classList.add('show');
});
document.getElementById('goSettings').addEventListener('click', function () {
  chrome.tabs.create({ url: 'chrome://extensions/?id=' + chrome.runtime.id });
  window.close();
});
