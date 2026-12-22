/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает открытие и закрытие мобильного меню-бургера в блоке «Меню / шапка».
 */
export const MENU_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="menu"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    var burger = section.querySelector('[data-mn-burger]');
    var drawer = section.querySelector('[data-mn-drawer]');
    if (!burger || !drawer) return;

    function setOpen(open) {
      if (open) {
        section.setAttribute('data-mobile-open', 'true');
        burger.setAttribute('aria-expanded', 'true');
        drawer.removeAttribute('hidden');
      } else {
        section.removeAttribute('data-mobile-open');
        burger.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('hidden', '');
      }
    }

    burger.addEventListener('click', function () {
      var isOpen = section.getAttribute('data-mobile-open') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && section.getAttribute('data-mobile-open') === 'true') {
        setOpen(false);
      }
    });
  });
})();
`;
