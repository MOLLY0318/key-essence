// 浮動 LINE 按鈕：每頁右下角一顆，點了加 LINE 官方帳號。
// 頁尾出現時先藏起來，免得蓋住頁尾的 LINE／IG／FB。
(function () {
  if (document.querySelector('.line-fab')) return;
  var a = document.createElement('a');
  a.className = 'line-fab';
  a.href = 'https://line.me/R/ti/p/@864ihpsq';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', '加 LINE 聊聊');
  a.innerHTML =
    '<span class="line-fab-icon" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 3C6.48 3 2 6.6 2 11.04c0 3.98 3.54 7.31 8.33 7.94.32.07.77.21.88.49.1.25.07.65.03.9l-.14.85c-.04.25-.2.98.86.53 1.06-.45 5.72-3.37 7.8-5.77C21.2 14.4 22 12.8 22 11.04 22 6.6 17.52 3 12 3zM8.1 13.42H6.12a.52.52 0 0 1-.52-.52V8.94a.52.52 0 0 1 1.04 0v3.44H8.1a.52.52 0 0 1 0 1.04zm2.05-.52a.52.52 0 0 1-1.04 0V8.94a.52.52 0 0 1 1.04 0v3.96zm4.77 0a.52.52 0 0 1-.94.31l-2.03-2.76v2.45a.52.52 0 0 1-1.04 0V8.94a.52.52 0 0 1 .94-.31l2.03 2.76V8.94a.52.52 0 0 1 1.04 0v3.96zm3.2-2.5a.52.52 0 0 1 0 1.04h-1.46v.94h1.46a.52.52 0 0 1 0 1.04h-1.98a.52.52 0 0 1-.52-.52V8.94c0-.29.23-.52.52-.52h1.98a.52.52 0 0 1 0 1.04h-1.46v.94h1.46z"/></svg>' +
    '</span><span class="line-fab-text">LINE 聊聊</span>';
  document.body.appendChild(a);

  var footer = document.querySelector('.site-footer');
  if (footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      a.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { threshold: 0.2 }).observe(footer);
  }
})();
