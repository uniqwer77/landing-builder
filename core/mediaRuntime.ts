/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает:
 *  - запуск встроенного видеоплеера (YouTube / VK / Rutube) по клику на кнопку Play;
 *  - переключение слайдов (стрелки, точки, свайп) в варианте «Карусель».
 */
export const MEDIA_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('.med-block[data-block-type="media"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    // 1. Видео-плеер
    var playBtn = section.querySelector('[data-med-play]');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        var embedUrl = (playBtn.getAttribute('data-med-embed-url') || '').trim();
        var rawUrl = (playBtn.getAttribute('data-med-raw-url') || '').trim();
        if (embedUrl) {
          var box = playBtn.parentNode;
          if (!box) return;
          var iframe = document.createElement('iframe');
          iframe.className = 'med-video-iframe';
          iframe.src = embedUrl;
          iframe.title = 'Видео с занятия';
          iframe.setAttribute(
            'allow',
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'
          );
          iframe.setAttribute('allowfullscreen', '');
          box.innerHTML = '';
          box.appendChild(iframe);
          return;
        }
        if (/^https?:\\/\\//i.test(rawUrl)) {
          window.open(rawUrl, '_blank', 'noopener,noreferrer');
        }
      });
    }

    // 2. Карусель
    var track = section.querySelector('[data-med-track]');
    var vp = section.querySelector('[data-med-vp]');
    var slides = Array.prototype.slice.call(section.querySelectorAll('[data-med-slide]'));
    if (!track || slides.length <= 1) return;

    var dots = Array.prototype.slice.call(section.querySelectorAll('[data-med-dot]'));
    var prevBtn = section.querySelector('[data-med-prev]');
    var nextBtn = section.querySelector('[data-med-next]');
    var activeIndex = 0;

    function sync() {
      track.style.setProperty('--med-index', String(activeIndex));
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
