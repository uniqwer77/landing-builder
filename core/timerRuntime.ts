/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает обратный отсчёт в реальном времени и клик по CTA-кнопке без React.
 */
export const TIMER_INLINE_SCRIPT = `
(function () {
  function pluralRu(n, forms) {
    var abs = Math.abs(Math.floor(n)) % 100;
    var last = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (last > 1 && last < 5) return forms[1];
    if (last === 1) return forms[0];
    return forms[2];
  }

  function pad2(n) {
    var s = String(Math.max(0, Math.floor(n)));
    return s.length < 2 ? '0' + s : s;
  }

  var blocks = document.querySelectorAll('[data-block-type="timer"]');
  blocks.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var targetStr = section.getAttribute('data-timer-target') || '';
    var showDays = section.getAttribute('data-timer-show-days') !== 'false';
    var targetMs = Date.parse(targetStr);
    var row = section.querySelector('[data-timer-row]');
    var expiredEl = section.querySelector('[data-timer-expired]');

    function update() {
      if (!isFinite(targetMs)) return;
      var diff = targetMs - Date.now();
      if (diff <= 0) {
        if (row) row.hidden = true;
        if (expiredEl) expiredEl.hidden = false;
        return;
      }
      if (row) row.hidden = false;
      if (expiredEl) expiredEl.hidden = true;

      var totalSec = Math.floor(diff / 1000);
      var days = Math.floor(totalSec / 86400);
      var hours = showDays ? Math.floor((totalSec % 86400) / 3600) : Math.floor(totalSec / 3600);
      var minutes = Math.floor((totalSec % 3600) / 60);
      var seconds = totalSec % 60;

      var setCell = function (unit, value, forms, num) {
        var numEl = section.querySelector('[data-timer-num="' + unit + '"]');
        var unitEl = section.querySelector('[data-timer-unit="' + unit + '"]');
        if (numEl) numEl.textContent = value;
        if (unitEl) unitEl.textContent = pluralRu(num, forms);
      };

      if (showDays) {
        setCell('days', String(days), ['день', 'дня', 'дней'], days);
      }
      setCell('hours', pad2(hours), ['час', 'часа', 'часов'], hours);
      setCell('minutes', pad2(minutes), ['минута', 'минуты', 'минут'], minutes);
      setCell('seconds', pad2(seconds), ['секунда', 'секунды', 'секунд'], seconds);
    }

    update();
    window.setInterval(update, 1000);

    var ctaBtn = section.querySelector('[data-timer-btn]');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', function () {
        try {
          window.dispatchEvent(
            new CustomEvent('lb:timer-cta-click', { detail: { blockId: blockId } }),
          );
        } catch (_err) {}

        var leadSection = document.querySelector('[data-block-type="leadForm"]');
        if (leadSection && typeof leadSection.scrollIntoView === 'function') {
          leadSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
          var firstInput = leadSection.querySelector('[data-lf-input]');
          if (firstInput && typeof firstInput.focus === 'function') {
            window.setTimeout(function () {
              try {
                firstInput.focus({ preventScroll: true });
              } catch (_e) {
                firstInput.focus();
              }
            }, 350);
          }
        }
      });
    }
  });
})();
`;
