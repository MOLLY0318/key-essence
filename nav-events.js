// 活動選單自動隱藏：最後一場活動過了，導覽列和頁尾的「活動」就先藏起來。
// 排了新活動時：把下面的日期改成「最後一場活動的最後一天」，同時更新 activities.html 和首頁的近期活動公告列。
(function () {
  var LAST_EVENT_DAY = '2026-12-20';
  var p = LAST_EVENT_DAY.split('-');
  var end = new Date(+p[0], +p[1] - 1, +p[2]);
  var today = new Date(); today.setHours(0, 0, 0, 0);
  if (end >= today) return;
  document.querySelectorAll('.nav-links a, .footer-links a').forEach(function (a) {
    if (/(^|\/)activities\.html$/.test(a.getAttribute('href') || '')) a.hidden = true;
  });
})();
