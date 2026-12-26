/* simple-ai 的外殼設定。載入順序：families/adapters.js → courses/simple-ai.pages.js → 本檔 → course-shell.js。
 * 頁面資料由 tools/gen_course_pages.py 產生；這裡只依網址找出目前是哪一頁。
 */
(function () {
  var D = window.__COURSE_PAGES || { map: {}, pages: {} };
  var path = decodeURIComponent(location.pathname);
  if (/\/$/.test(path)) path += 'index.html';
  var key = Object.keys(D.pages).filter(function (k) {
    return path === '/' + k || path.slice(-(k.length + 1)) === '/' + k;
  }).sort(function (a, b) { return b.length - a.length; })[0];
  var page = key ? D.pages[key] : { type: 'plain', key: path.replace(/^\/+/, '') };
  page.rel = new Array(page.key.split('/').length).join('../');
  var CN = '零一二三四五六七八九十';
  window.__COURSE_SHELL = {
    course: 'simple-ai',
    storeKey: 'simple-ai_progress_v1',
    prefKey: 'simple-ai_prefs_v1',
    page: page,
    map: D.map,
    adapter: (window.__COURSE_FAMILY || {}).stepBlock,
    quickLinks: [{ href: 'index.html', label: '課程首頁' }]
  };
  window.__COURSE_SHELL.adapter.chapterLabel = function (n) { var cn = n <= 10 ? CN[n] : String(n); return '第' + cn + '堂'; };
})();
