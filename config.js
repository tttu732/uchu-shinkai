/*
 * サイトの表示の切り替え（ここだけ書き換える）
 *
 *  status:
 *    'contest'  … SQUARE ENIX GAME CONTEST 2026 にエントリー中（今）
 *    'soon'     … App Store にて近日配信（落選後、配信の準備ができたら）
 *    'appstore' … App Store で配信中（appStoreUrl にアプリのURLを入れる）
 *
 *  appStoreUrl: App Store のアプリのページ（例 'https://apps.apple.com/jp/app/id1234567890'）
 *  'appstore' のときは img/appstore-badge-ja.svg（Apple 公式の「App Storeからダウンロード」バッジ）を置く。
 */
window.SITE = {
  status: 'contest',
  appStoreUrl: '',
};
