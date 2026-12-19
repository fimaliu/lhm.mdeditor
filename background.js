/* 安装后引导开启「允许访问文件网址」：
   Chrome 不允许扩展以编程方式打开该开关（用户专属安全设置），
   只能检测状态，未开启时自动跳转到本扩展详情页引导用户开启。 */
chrome.runtime.onInstalled.addListener(function (details) {
  if (details.reason !== 'install') return;
  chrome.extension.isAllowedFileSchemeAccess(function (allowed) {
    if (allowed) return;
    /* 标记待引导状态，供 popup 等处展示提示 */
    chrome.storage.local.set({ needFileAccess: true });
    /* 自动打开本扩展详情页，用户只需打开「允许访问文件网址」开关 */
    chrome.tabs.create({ url: 'chrome://extensions/?id=' + chrome.runtime.id });
  });
});

/* 用户开启开关后清除标记（popup 打开时也会检测并同步） */
chrome.extension.isAllowedFileSchemeAccess(function (allowed) {
  if (allowed) chrome.storage.local.remove('needFileAccess');
});