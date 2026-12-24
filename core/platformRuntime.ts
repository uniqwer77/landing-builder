/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает переключение слайдов в карусели блока «О платформе» и плавный переход по CTA-кнопке к лид-форме.
 */
export const PLATFORM_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="platform"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    var cta = section.querySelector('[data-pl-cta]');
    if (cta) {
      cta.addEventListener('click', function () {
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

    var track = section.querySelector('[data-pl-track]');
    var vp = section.querySelector('[data-pl-vp]');
    var slides = Array.prototype.slice.call(section.querySelectorAll('[data-pl-slide]'));
    if (!track || slides.length <= 1) return;

    var dots = Array.prototype.slice.call(section.querySelectorAll('[data-pl-dot]'));
    var prevBtn = section.querySelector('[data-pl-prev]');
    var nextBtn = section.querySelector('[data-pl-next]');
    var activeIndex = 0;

    function sync() {
      track.style.setProperty('--pl-index', String(activeIndex));
      dots.forEach(function (dot, idx) {
        if (idx === activeIndex) {
          dot.setAttribute('data-active', 'true');
          dot.setAttribute('aria-selected', 'true');
        } else {
          dot.removeAttribute('data-active');
          dot.setAttribute('aria-selected', 'false');
        }
      });
      if (prevBtn) {
        prevBtn.disabled = activeIndex <= 0;
      }
      if (nextBtn) {
        nextBtn.disabled = activeIndex >= slides.length - 1;
      }
    }

    function goTo(idx) {
      activeIndex = Math.max(0, Math.min(slides.length - 1, idx));
      sync();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (activeIndex > 0) goTo(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (activeIndex < slides.length - 1) goTo(activeIndex + 1);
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
          if (dx < 0 && activeIndex < slides.length - 1) goTo(activeIndex + 1);
          else if (dx > 0 && activeIndex > 0) goTo(activeIndex - 1);
        }
      }, { passive: true });
    }

    sync();
  });
})();
`;
