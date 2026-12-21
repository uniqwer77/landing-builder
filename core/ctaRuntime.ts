/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает клик по CTA-кнопке с переходом к лид-форме без React.
 */
export const CTA_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="cta"]');
  blocks.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var ctaBtn = section.querySelector('[data-cta-btn]');
    if (!ctaBtn) return;

    ctaBtn.addEventListener('click', function () {
      try {
        window.dispatchEvent(
          new CustomEvent('lb:cta-click', { detail: { blockId: blockId } }),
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
  });
})();
`;
