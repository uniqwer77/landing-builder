/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает переход по кнопке выбора тарифа к лид-форме без React.
 */
export const PRICING_TABLE_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="pricingTable"]');
  blocks.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var buttons = section.querySelectorAll('[data-pt-cta-btn]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var detail = {
          blockId: blockId,
          planId: btn.getAttribute('data-pt-plan-id') || '',
          planName: btn.getAttribute('data-pt-plan-name') || '',
          price: btn.getAttribute('data-pt-plan-price') || '',
          period: btn.getAttribute('data-pt-plan-period') || '',
        };
        try {
          window.dispatchEvent(new CustomEvent('lb:pricing-table-cta-click', { detail: detail }));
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
  });
})();
`;
