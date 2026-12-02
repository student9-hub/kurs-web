/* Спільний скрипт для сторінок статей: перемикач теми й мобільне меню (як у program.html) */
(function () {
  'use strict';
  var KEY_THEME = 'aic-theme';

  /* ---- тема ---- */
  var root = document.documentElement;
  var themeBtns = document.querySelectorAll('[data-theme-set]');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function currentTheme() {
    return root.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light');
  }
  function syncThemeBtns() {
    var t = currentTheme();
    themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === t)); });
  }
  themeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-theme-set');
      root.setAttribute('data-theme', t);
      try { localStorage.setItem(KEY_THEME, t); } catch (e) {}
      syncThemeBtns();
    });
  });
  if (mq && mq.addEventListener) mq.addEventListener('change', syncThemeBtns);
  syncThemeBtns();

  /* ---- мобільне меню ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var mnav = document.getElementById('mnav');
  if (menuBtn && mnav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', String(open));
      mnav.hidden = !open;
    });
    /* «Залишити заявку» на тій самій сторінці: закрити меню перед переходом до форми */
    var cta = mnav.querySelector('.mnav-cta');
    if (cta) cta.addEventListener('click', function () {
      menuBtn.setAttribute('aria-expanded', 'false');
      mnav.hidden = true;
    });
  }
})();
