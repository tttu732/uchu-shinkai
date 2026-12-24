// config.js の status に合わせて、エントリー表示／近日配信／App Store のボタンを出し分ける
(function () {
  var s = window.SITE || { status: 'contest', appStoreUrl: '' };
  var status = s.status;
  if (status === 'appstore' && !s.appStoreUrl) status = 'soon'; // URL が無いうちは「近日配信」

  var html = {
    contest: '<span class="entry"><b>SQUARE ENIX GAME CONTEST 2026</b>にエントリー！</span>',
    soon: '<span class="badge soon" aria-disabled="true">App Store にて近日配信</span>',
    appstore:
      '<a class="badge" href="' + s.appStoreUrl + '" rel="noopener">' +
      '<img src="img/appstore-badge-ja.svg" alt="App Storeからダウンロード" height="54" ' +
      // 公式バッジの画像がまだ無いときは、文字のボタンにする
      'onerror="this.parentNode.classList.add(\'text\');this.replaceWith(document.createTextNode(\'App Store でダウンロード\'))">' +
      '</a>',
  }[status] || '';

  document.querySelectorAll('[data-store]').forEach(function (el) { el.innerHTML = html; });
  var platform = document.querySelector('[data-platform]');
  if (platform) platform.textContent = status === 'contest' ? 'iPhone 向け・開発中' : 'iPhone 向け・基本プレイ無料';
  var note = document.querySelector('[data-contest-note]');
  if (note && status !== 'contest') note.hidden = true; // 配信後はコンテストの注記を出さない
})();
