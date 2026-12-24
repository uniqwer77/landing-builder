/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает раскрытие и закрытие карточек-аккордеонов в блоке «Вопросы и ответы».
 */
export const FAQ_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="faq"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    var items = Array.prototype.slice.call(section.querySelectorAll('[data-faq-item]'));
    items.forEach(function (item) {
      var trigger = item.querySelector('[data-faq-trigger]');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var isOpen = item.getAttribute('data-open') === 'true';
        if (isOpen) {
          item.removeAttribute('data-open');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          item.setAttribute('data-open', 'true');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
})();
`;
