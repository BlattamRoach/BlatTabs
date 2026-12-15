// Автофокус в поиск (blattam-search-focus) — boot-скрипт view.html.
// Chrome жёстко отдаёт фокус омнибоксу на свежей newtab-странице: страница не может
// забрать его focus()/window.focus() (crbug 243102 WontFix). Официальный обходной
// путь (crbug.com/1085779#c26): self-редирект — после смены URL вкладка перестаёт
// быть «новой», фокус становится доступен. Скрипт стоит в head view.html до первой
// отрисовки: тумблер ON и нет маркера ?sf=1 — редирект с маркером; загрузка С
// маркером фокусирует #search (view.js, sfAutofocusIfMarked). MV3 CSP: только
// external-скрипт (inline запрещён). Файл ОБЯЗАТЕЛЬНО в FILES build_zip.py.
(function () {
  'use strict';
  var SF_KEY = 'blattam-search-focus';
  function hasMarker(href) {
    try {
      return new URL(href).searchParams.has('sf');
    } catch (e) {
      return false;
    }
  }
  function urlWithMarker(href) {
    var u = new URL(href);
    u.searchParams.set('sf', '1');
    return u.toString();
  }
  function navigate(url) {
    // seam для тестов харнеса (страница о about:blank): тест подменяет __sfNavigate
    if (typeof window.__sfNavigate === 'function') {
      window.__sfNavigate(url);
      return;
    }
    location.replace(url);
  }
  function run() {
    if (hasMarker(location.href)) return; // маркер есть — фокус сделает view.js
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
    chrome.storage.local.get([SF_KEY], function (res) {
      try {
        if (res && res[SF_KEY] === true && !hasMarker(location.href)) {
          navigate(urlWithMarker(location.href));
        }
      } catch (e) { /* fail-open: без редиректа страница работает как прежде */ }
    });
  }
  window.__sfBoot = { key: SF_KEY, hasMarker: hasMarker, urlWithMarker: urlWithMarker, run: run };
  run();
})();