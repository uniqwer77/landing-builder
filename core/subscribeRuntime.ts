const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateSubscribeEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Пожалуйста, укажите email';
  }
  if (!EMAIL_RE.test(trimmed)) {
    return 'Введите корректный адрес электронной почты';
  }
  return null;
}

/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает валидацию email, отправку формы подписки и сообщение об успехе без React.
 */
export const SUBSCRIBE_INLINE_SCRIPT = `
(function () {
  var emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
  var sections = document.querySelectorAll('[data-block-type="subscribe"]');

  sections.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var form = section.querySelector('[data-sub-form]');
    var input = section.querySelector('[data-sub-input]');
    var errorEl = section.querySelector('[data-sub-error]');
    var successEl = section.querySelector('[data-sub-success]');
    var resetBtn = section.querySelector('[data-sub-reset]');
    if (!form || !input) return;

    function setError(msg) {
      if (msg) {
        form.setAttribute('data-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = msg;
          errorEl.removeAttribute('hidden');
        }
      } else {
        form.removeAttribute('data-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.setAttribute('hidden', '');
        }
      }
    }

    input.addEventListener('input', function () {
      setError('');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = String(input.value || '').trim();
      if (!value) {
        setError('Пожалуйста, укажите email');
        if (typeof input.focus === 'function') input.focus();
        return;
      }
      if (!emailRe.test(value)) {
        setError('Введите корректный адрес электронной почты');
        if (typeof input.focus === 'function') input.focus();
        return;
      }

      setError('');
      try {
        window.dispatchEvent(
          new CustomEvent('lb:subscribe-submitted', {
            detail: { blockId: blockId, email: value },
          }),
        );
      } catch (_err) {}

      form.setAttribute('hidden', '');
      if (successEl) {
        successEl.removeAttribute('hidden');
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        setError('');
        if (successEl) successEl.setAttribute('hidden', '');
        form.removeAttribute('hidden');
      });
    }
  });
})();
`;
