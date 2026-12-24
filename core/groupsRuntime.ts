/**
 * Автономный инлайн-скрипт для блока «Набор в группы» в собранном HTML-документе.
 * Обрабатывает клики по кнопкам записи в группы: диспатчит событие и прокручивает к лид-форме.
 */
export const GROUPS_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('.gp-block[data-block-type="groups"]');
  for (var i = 0; i < blocks.length; i++) {
    (function (section) {
      var blockId = section.getAttribute('data-block-id') || '';
      var buttons = section.querySelectorAll('[data-gp-cta]');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].addEventListener('click', function () {
          var btn = this;
          try {
            window.dispatchEvent(
              new CustomEvent('lb:groups-select', {
                detail: {
                  blockId: blockId,
                  groupId: btn.getAttribute('data-gp-id') || '',
                  name: btn.getAttribute('data-gp-name') || '',
                  age: btn.getAttribute('data-gp-age') || '',
                  start: btn.getAttribute('data-gp-start') || '',
                  days: btn.getAttribute('data-gp-days') || '',
                  time: btn.getAttribute('data-gp-time') || '',
                  seats: Number(btn.getAttribute('data-gp-seats') || '0'),
                  price: btn.getAttribute('data-gp-price') || '',
                },
              })
            );
          } catch (e) {}
          var leadForm = document.querySelector('[data-block-type="leadForm"]');
          if (leadForm && typeof leadForm.scrollIntoView === 'function') {
            leadForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    })(blocks[i]);
  }
})();
`;
