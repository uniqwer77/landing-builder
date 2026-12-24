/**
 * Автономный клиентский скрипт для блока «Pop-up окно» в собранном HTML (`assembleLanding.tsx`).
 * Управляет триггерами показа (таймер / при уходе / сразу), закрытием и отправкой формы.
 */
export const POPUP_INLINE_SCRIPT = `
(function () {
  var modals = document.querySelectorAll('[data-pp-modal]');
  if (!modals.length) return;

  modals.forEach(function (modal) {
    var trigger = modal.getAttribute('data-trigger') || 'timer';
    var delaySec = Number(modal.getAttribute('data-delay')) || 5;
    if (delaySec < 1) delaySec = 1;
    if (delaySec > 60) delaySec = 60;

    var openedOnce = false;

    function openModal() {
      if (openedOnce) return;
      openedOnce = true;
      modal.setAttribute('data-open', 'true');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
      modal.setAttribute('data-open', 'false');
      modal.setAttribute('aria-hidden', 'true');
    }

    modal.querySelectorAll('[data-pp-close]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.getAttribute('data-open') === 'true') {
        e.preventDefault();
        closeModal();
      }
    });

    var form = modal.querySelector('[data-pp-form]');
    var input = modal.querySelector('[data-pp-input]');
    var errorEl = modal.querySelector('[data-pp-error]');
    var formWrap = modal.querySelector('[data-pp-form-wrap]');
    var successEl = modal.querySelector('[data-pp-success]');

    if (input) {
      input.addEventListener('input', function () {
        input.removeAttribute('data-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.setAttribute('hidden', '');
        }
      });
    }

    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var value = String(input.value || '').trim();
        if (!value) {
          input.setAttribute('data-invalid', 'true');
          if (errorEl) {
            errorEl.textContent = 'Пожалуйста, заполните поле';
            errorEl.removeAttribute('hidden');
          }
          input.focus();
          return;
        }

        try {
          window.dispatchEvent(
            new CustomEvent('lb:popup-submitted', {
              detail: { blockId: modal.getAttribute('data-block-id') || '', value: value },
            }),
          );
        } catch (_err) {}

        if (formWrap) formWrap.setAttribute('hidden', '');
        if (successEl) successEl.removeAttribute('hidden');
      });
    }

    if (trigger === 'immediate') {
      window.setTimeout(openModal, 180);
    } else if (trigger === 'exit') {
      var onMouseOut = function (e) {
        if (e.clientY <= 0 && !e.relatedTarget) {
          document.removeEventListener('mouseout', onMouseOut);
          openModal();
        }
      };
      document.addEventListener('mouseout', onMouseOut);
    } else {
      window.setTimeout(openModal, delaySec * 1000);
    }
  });
})();
`;
