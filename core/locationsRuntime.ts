/**
 * Инлайн-скрипт интерактивности блока «Адреса и карта» для экспортированного HTML.
 * Подсвечивает выбранную карточку центра по клику.
 */
export const LOCATIONS_INLINE_SCRIPT = `
(function () {
  document.querySelectorAll('[data-block-type="locations"]').forEach(function (sec) {
    var cards = sec.querySelectorAll('[data-loc-card]');
    if (!cards.length) return;
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        cards.forEach(function (c) { c.removeAttribute('data-active'); });
        card.setAttribute('data-active', 'true');
      });
    });
  });
})();
`;
