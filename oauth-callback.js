    // Страница-приёмник OAuth-редиректа GitHub. Итоговый URL (с ?code=)
    // получает колбэк launchWebAuthFlow в view.js — там код извлекается и
    // уходит в background как 'oauth-exchange'; здесь — только сообщение
    // пользователю, что окно можно закрыть.
    (function () {
      const msg = document.getElementById('msg');
      const params = new URLSearchParams(location.search);
      if (params.get('error')) {
        msg.textContent = 'Ошибка авторизации: ' + params.get('error');
      } else {
        msg.textContent = 'Готово! Это окно можно закрыть.';
      }
    })();