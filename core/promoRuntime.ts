/* Рантайм-скрипт для кнопки копирования промокода на опубликованной странице. */
export const PROMO_INLINE_SCRIPT = `
(function () {
  if (window.__lbPromoBound) return;
  window.__lbPromoBound = true;

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('.pm-copy-btn') : null;
    if (!btn) return;
    var code = btn.getAttribute('data-promo-code') || '';
    if (!code) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () { fallbackCopy(code); });
    } else {
      fallbackCopy(code);
    }

    var labelEl = btn.querySelector('.pm-copy-label');
    if (!labelEl) return;
    if (!btn.getAttribute('data-orig-label')) {
      btn.setAttribute('data-orig-label', labelEl.textContent || '');
    }
    var orig = btn.getAttribute('data-orig-label') || '';
    btn.setAttribute('data-copied', 'true');
    labelEl.textContent = 'Скопировано';

    if (btn.__pmTimer) clearTimeout(btn.__pmTimer);
    btn.__pmTimer = setTimeout(function () {
      btn.removeAttribute('data-copied');
      labelEl.textContent = orig;
    }, 1800);
  });
})();
`;
