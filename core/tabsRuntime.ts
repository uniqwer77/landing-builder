/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает переключение вкладок в блоке «Табы».
 */
export const TABS_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="tabs"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    var tabs = Array.prototype.slice.call(section.querySelectorAll('[data-tb-tab]'));
    var panels = Array.prototype.slice.call(section.querySelectorAll('[data-tb-panel]'));
    if (!tabs.length || !panels.length) return;

    function activate(targetId) {
      tabs.forEach(function (tab) {
        var isMatch = tab.getAttribute('data-tb-tab') === targetId;
        if (isMatch) {
          tab.setAttribute('data-active', 'true');
          tab.setAttribute('aria-selected', 'true');
        } else {
          tab.removeAttribute('data-active');
          tab.setAttribute('aria-selected', 'false');
        }
      });

      panels.forEach(function (panel) {
        var isMatch = panel.getAttribute('data-tb-panel') === targetId;
        if (isMatch) {
          panel.setAttribute('data-active', 'true');
        } else {
          panel.removeAttribute('data-active');
        }
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('data-tb-tab');
        if (targetId) activate(targetId);
      });
    });
  });
})();
`;
