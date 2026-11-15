document.getElementById('open').addEventListener('click', function () {
  chrome.tabs.create({ url: chrome.runtime.getURL('viewer.html') });
  window.close();
});
