/* 安装后引导开启「允许访问文件网址」：
   Chrome 不允许扩展以编程方式打开该开关（用户专属安全设置），
   安装时仅记录待引导标记，由 popup 展示提示并在用户点击时跳转详情页。
   注意：不可在 onInstalled 中自动打开 chrome:// 页面，
   否则会导致 Chrome 商店在 Linux 上的自动安装测试失败。 */
chrome.runtime.onInstalled.addListener(function (details) {
  if (details.reason !== 'install') return;
  chrome.extension.isAllowedFileSchemeAccess(function (allowed) {
    if (allowed) return;
    /* 标记待引导状态，供 popup 等处展示提示 */
    chrome.storage.local.set({ needFileAccess: true });
  });
});

/* 用户开启开关后清除标记（popup 打开时也会检测并同步） */
chrome.extension.isAllowedFileSchemeAccess(function (allowed) {
  if (allowed) chrome.storage.local.remove('needFileAccess');
});