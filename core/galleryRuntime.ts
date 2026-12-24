/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает переключение слайдов (стрелки, точки, свайп) в варианте «Слайдер» блока «Галерея».
 */
export const GALLERY_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="gallery"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    var track = section.querySelector('[data-gal-track]');
    var vp = section.querySelector('[data-gal-vp]');
    var slides = Array.prototype.slice.call(section.querySelectorAll('[data-gal-slide]'));
    if (!track || slides.length <= 1) return;

    var dots = Array.prototype.slice.call(section.querySelectorAll('[data-gal-dot]'));
    var prevBtn = section.querySelector('[data-gal-prev]');
    var nextBtn = section.querySelector('[data-gal-next]');
    var activeIndex = 0;

    function sync() {
      track.style.setProperty('--gal-index', String(activeIndex));
      dots.forEach(function (dot, idx) {
        if (idx === activeIndex) {
          dot.setAttribute('data-active', 'true');
          dot.setAttribute('aria-selected', 'true');
        } else {
          dot.removeAttribute('data-active');
          dot.setAttribute('aria-selected', 'false');
        }
      });
    }

    function goTo(idx) {
      var len = slides.length;
      activeIndex = ((idx % len) + len) % len;
      sync();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(activeIndex + 1);
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goTo(idx);
      });
    });

    if (vp) {
      var touchStartX = 0;
      var touchStartY = 0;
      vp.addEventListener('touchstart', function (e) {
        if (!e.touches || !e.touches[0]) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      vp.addEventListener('touchend', function (e) {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) goTo(activeIndex + 1);
          else goTo(activeIndex - 1);
        }
      }, { passive: true });
    }

    sync();
  });
})();
`;
