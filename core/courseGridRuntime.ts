/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает клик по карточке курса с плавным переходом к лид-форме без React.
 */
export const COURSE_GRID_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="grid"]');
  blocks.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var cards = section.querySelectorAll('[data-cg-card]');
    cards.forEach(function (card) {
      function handleActivate() {
        try {
          window.dispatchEvent(
            new CustomEvent('lb:grid-course-click', {
              detail: {
                blockId: blockId,
                cardId: card.getAttribute('data-cg-card-id') || '',
                courseName: card.getAttribute('data-cg-course-name') || '',
                price: card.getAttribute('data-cg-course-price') || '',
              },
            }),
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
      }

      card.addEventListener('click', handleActivate);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleActivate();
        }
      });
    });
  });
})();
`;
