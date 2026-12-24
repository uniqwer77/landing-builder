/* Рантайм-скрипт для якорного меню на опубликованной странице: плавная прокрутка и подсветка активного пункта. */
export const ANCHOR_MENU_INLINE_SCRIPT = `
(function () {
  if (window.__lbAnchorMenuBound) return;
  window.__lbAnchorMenuBound = true;

  function setActiveLink(block, activeLink) {
    var links = block.querySelectorAll('.am-link');
    for (var i = 0; i < links.length; i++) {
      if (links[i] === activeLink) {
        links[i].setAttribute('data-active', 'true');
      } else {
        links[i].removeAttribute('data-active');
      }
    }
  }

  document.addEventListener('click', function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest('.am-link') : null;
    if (!link) return;
    var block = link.closest('.am-block');
    if (!block) return;

    setActiveLink(block, link);

    var href = link.getAttribute('href') || '';
    if (href.charAt(0) === '#' && href.length > 1) {
      var target = document.getElementById(href.slice(1));
      if (target) {
        ev.preventDefault();
        var stickyOffset = block.getAttribute('data-sticky') === 'true' ? block.offsetHeight + 8 : 0;
        var top = target.getBoundingClientRect().top + window.scrollY - stickyOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  });

  var rafId = 0;
  function syncScrollSpy() {
    rafId = 0;
    var blocks = document.querySelectorAll('.am-block');
    for (var b = 0; b < blocks.length; b++) {
      var block = blocks[b];
      var links = block.querySelectorAll('.am-link');
      if (!links.length) continue;

      var stickyOffset = (block.getAttribute('data-sticky') === 'true' ? block.offsetHeight : 0) + 40;
      var matched = null;

      for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href') || '';
        if (href.charAt(0) !== '#' || href.length <= 1) continue;
        var target = document.getElementById(href.slice(1));
        if (!target) continue;
        if (target.getBoundingClientRect().top <= stickyOffset) {
          matched = links[i];
        }
      }

      if (matched) {
        setActiveLink(block, matched);
      }
    }
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrollSpy);
      }
    },
    { passive: true }
  );
})();
`;
