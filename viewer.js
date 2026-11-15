(function () {
  'use strict';
  document.documentElement.lang = chrome.i18n.getUILanguage();
  document.title = chrome.i18n.getMessage('appName');
  window.__mdviewerApi = window.MDViewer.mount({
    container: document.getElementById('app'),
    source: null,
    fileName: null
  });
})();
