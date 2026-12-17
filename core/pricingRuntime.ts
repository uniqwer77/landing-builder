/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает выбор пакета и переход по CTA-кнопке к лид-форме без React.
 */
export const PRICING_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="pricing"]');
  blocks.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var cards = section.querySelectorAll('[data-pr-pkg]');
    var ctaBtn = section.querySelector('[data-pr-cta-btn]');
    var selectedCard = null;

    var toggleCard = function (card) {
      var wasSelected = card.getAttribute('data-selected') === 'true';
      cards.forEach(function (c) {
        c.removeAttribute('data-selected');
        c.setAttribute('aria-pressed', 'false');
      });
      if (!wasSelected) {
        card.setAttribute('data-selected', 'true');
        card.setAttribute('aria-pressed', 'true');
        selectedCard = card;
      } else {
        selectedCard = null;
      }
    };

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        toggleCard(card);
      });
      // Карточка — div с role="button" и tabindex="0": браузер сам не превращает Enter/Space в click.
      card.addEventListener('keydown', function (event) {
        var key = event && event.key;
        if (key !== 'Enter' && key !== ' ' && key !== 'Spacebar') return;
        if (typeof event.preventDefault === 'function') event.preventDefault();
        toggleCard(card);
      });
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', function () {
        var active = selectedCard || section.querySelector('[data-pr-pkg][data-featured="true"]') || cards[0];
        var detail = {
          blockId: blockId,
          packageId: active ? active.getAttribute('data-pr-pkg-id') || '' : '',
          packageName: active ? active.getAttribute('data-pr-pkg-name') || '' : '',
          price: active ? active.getAttribute('data-pr-pkg-price') || '' : '',
        };
        try {
          window.dispatchEvent(new CustomEvent('lb:pricing-cta-click', { detail: detail }));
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
