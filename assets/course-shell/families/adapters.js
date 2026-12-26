/* 共用外殼的頁面結構轉接（家族別）。載入順序：本檔 → 課程頁面資料 → 課程設定 → course-shell.js。
 * 每個家族告訴外殼：正文在哪、步驟在哪、按鈕放哪。欄位說明見 shell/README.md。
 * 哪些步驟群組要打勾由頁面資料的 stepGroups 決定（tools/gen_course_pages.py 產生、使用者確認），
 * 群組的找法必須和那支程式一致：在正文範圍內按頁面順序找群組，從 0 起編號。
 */
(function () {
  'use strict';
  var F = window.__COURSE_FAMILY = window.__COURSE_FAMILY || {};

  function chosenSteps(main, groupSel, itemSel) {
    var page = (window.__COURSE_SHELL && window.__COURSE_SHELL.page) || {};
    var chosen = page.stepGroups || [];
    var groups = Array.prototype.slice.call(main.querySelectorAll(groupSel));
    var out = [];
    chosen.forEach(function (gi) {
      var g = groups[gi];
      if (!g) return;
      Array.prototype.slice.call(g.querySelectorAll(itemSel)).forEach(function (it) {
        if (it.closest(groupSel) === g) out.push(it);
      });
    });
    // 照頁面順序排（stepGroups 理論上已遞增，這裡保險）
    out.sort(function (a, b) {
      return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    return out;
  }

  function firstText(el, sel) {
    var t = el.querySelector(sel);
    return t ? t.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  // 還沒移植或還沒驗證的功能先關（見 shell/README.md「家族功能開關」）
  // themes：保留的課程元件還有寫死的淺色背景，深色時看不清楚，第 4 步改成變數前先只用亮色（決定 18）
  var CONSERVATIVE = { copy: false, shortcuts: false, autoLink: false, conceptLinks: false,
    substeps: false, checklists: false, themes: false, lightbox: true };

  // A 族：courses/_規範/design-tokens.md 的骨幹（.page-hero、.lesson-section、.steps-wrap > .step-block）
  F.stepBlock = {
    name: 'step-block',
    root: function () { return document.getElementById('main'); },
    metaAnchor: function (main) { return main.querySelector('.page-hero') || main.querySelector('h1'); },
    topbarTag: '.topbar-tag',
    nav: '.nav-footer',
    segments: 'h2.section-heading',
    segmentsLabel: '本頁段落',  // 段標題不分概念或動手，大綱不能寫成「先讀概念與排錯」
    boxes: '.ux-none',
    steps: function (main) {
      return chosenSteps(main, '.steps-wrap, .steps-inline', '.step-block, .step-inline-row');
    },
    stepNum: function (el, idx) { return String(idx + 1); },
    stepTitle: function (el) { return firstText(el, '.step-heading, .step-inline-body strong'); },
    stepHead: function (el) { return el.querySelector('.step-heading, .step-inline-body strong'); },
    stepFoot: function (el) { return el.querySelector('.step-content, .step-inline-body') || el; },
    features: CONSERVATIVE
  };

  // C 族：.lesson-hero 在正文外、正文是 main.lesson-body；步驟是 .step-list > .step-item 與 .demo-flow > .demo-step
  F.stepItem = {
    name: 'step-item',
    root: function () { return document.querySelector('main.lesson-body'); },
    metaAnchor: function () { return document.querySelector('.lesson-hero'); },
    topbarTag: '.topbar-tag',
    nav: '.lesson-nav',
    segments: 'h2.section-heading',
    segmentsLabel: '本頁段落',  // 段標題不分概念或動手，大綱不能寫成「先讀概念與排錯」
    boxes: '.ux-none',
    steps: function (main) {
      return chosenSteps(main, '.step-list, .demo-flow', '.step-item, .demo-step');
    },
    stepNum: function (el, idx) { return String(idx + 1); },
    stepTitle: function (el) { return firstText(el, '.step-title, .demo-step-title'); },
    stepHead: function (el) { return el.querySelector('.step-title, .demo-step-title'); },
    stepFoot: function (el) { return el.querySelector('.step-content') || el; },
    features: CONSERVATIVE
  };
})();
