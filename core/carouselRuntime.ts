/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает навигацию по карусели, автопрокрутку (с паузой при наведении и открытой карточке)
 * и модальное окно деталей курса с тарифами без React.
 */
export const CAROUSEL_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('[data-block-type="carousel"]');
  if (!blocks.length) return;

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  blocks.forEach(function (section) {
    var dataEl = section.querySelector('[data-cr-data]');
    var car = section.querySelector('[data-cr-car]');
    var vp = section.querySelector('[data-cr-vp]');
    var track = section.querySelector('[data-cr-track]');
    if (!dataEl || !car || !track) return;

    var parsed;
    try {
      parsed = JSON.parse(dataEl.textContent || '{}');
    } catch (_err) {
      return;
    }

    var blockId = parsed.blockId || section.getAttribute('data-block-id') || '';
    var courses = Array.isArray(parsed.courses) ? parsed.courses : [];
    if (!courses.length) return;

    var cards = Array.prototype.slice.call(section.querySelectorAll('[data-cr-card]'));
    var dots = Array.prototype.slice.call(section.querySelectorAll('[data-cr-dot]'));
    var prevBtn = section.querySelector('[data-cr-prev]');
    var nextBtn = section.querySelector('[data-cr-next]');

    var autoplayEnabled = section.getAttribute('data-autoplay') === 'true';
    var rawSpeed = parseFloat(section.getAttribute('data-autoplay-speed') || '4');
    var speedMs = Math.max(2, Math.min(10, isFinite(rawSpeed) ? rawSpeed : 4)) * 1000;

    var activeIndex = 0;
    var isHovered = false;
    var isModalOpen = false;
    var autoplayTimer = null;

    var modalOverlay = null;
    var selectedTariffIndex = -1;
    var activeModalCourse = null;

    function syncView() {
      track.style.setProperty('--cr-index', String(activeIndex));
      cards.forEach(function (card, idx) {
        if (idx === activeIndex) {
          card.setAttribute('data-active', 'true');
        } else {
          card.removeAttribute('data-active');
        }
      });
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
        prevBtn.setAttribute('aria-disabled', activeIndex <= 0 ? 'true' : 'false');
      }
      if (nextBtn) {
        nextBtn.disabled = activeIndex >= courses.length - 1;
        nextBtn.setAttribute('aria-disabled', activeIndex >= courses.length - 1 ? 'true' : 'false');
      }
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (!autoplayEnabled || courses.length <= 1 || isHovered || isModalOpen) return;
      autoplayTimer = window.setInterval(function () {
        if (isHovered || isModalOpen) return;
        activeIndex = (activeIndex + 1) % courses.length;
        syncView();
      }, speedMs);
    }

    function goTo(idx) {
      var clamped = Math.max(0, Math.min(courses.length - 1, idx));
      activeIndex = clamped;
      syncView();
      startAutoplay();
    }

    function closeModal() {
      if (!modalOverlay) return;
      modalOverlay.removeAttribute('data-open');
      isModalOpen = false;
      activeModalCourse = null;
      selectedTariffIndex = -1;
      startAutoplay();
    }

    function ensureModal() {
      if (modalOverlay) return modalOverlay;
      modalOverlay = createEl('div', 'cr-modal-overlay');
      modalOverlay.setAttribute('data-cr-modal', 'true');
      modalOverlay.setAttribute('role', 'dialog');
      modalOverlay.setAttribute('aria-modal', 'true');

      modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
          closeModal();
        }
      });

      document.body.appendChild(modalOverlay);
      return modalOverlay;
    }

    function openModal(course) {
      var overlay = ensureModal();
      activeModalCourse = course;
      selectedTariffIndex = -1;
      isModalOpen = true;
      stopAutoplay();

      var computed = window.getComputedStyle(section);
      var accent = section.style.getPropertyValue('--cr-accent') || computed.getPropertyValue('--cr-accent').trim();
      var accentFg = section.style.getPropertyValue('--cr-accent-fg') || computed.getPropertyValue('--cr-accent-fg').trim();
      if (accent) overlay.style.setProperty('--cr-accent', accent);
      if (accentFg) overlay.style.setProperty('--cr-accent-fg', accentFg);
      overlay.setAttribute('aria-label', course.title || 'Курс');

      overlay.innerHTML = '';

      var modal = createEl('div', 'cr-modal');
      modal.setAttribute('tabindex', '-1');

      var head = createEl('div', 'cr-modal-head');
      var headText = createEl('div');
      headText.appendChild(createEl('h3', 'cr-modal-title', course.title || ''));
      if (course.age && String(course.age).trim() !== '') {
        headText.appendChild(createEl('p', 'cr-modal-age', course.age));
      }
      head.appendChild(headText);

      var closeBtn = createEl('button', 'cr-modal-close', '×');
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Закрыть');
      closeBtn.addEventListener('click', closeModal);
      head.appendChild(closeBtn);
      modal.appendChild(head);

      var cover = createEl('div', 'cr-modal-cover');
      if (course.image) {
        var img = document.createElement('img');
        img.src = course.image;
        img.alt = course.title || '';
        cover.appendChild(img);
      } else {
        var ph = createEl('div', 'cr-ph');
        var phLabel = createEl(
          'span',
          'cr-ph-label',
          course.imagePlaceholder || ('«' + (course.title || 'Курс') + '» · обложка'),
        );
        ph.appendChild(phLabel);
        cover.appendChild(ph);
      }
      modal.appendChild(cover);

      var stats = Array.isArray(course.stats) ? course.stats : [];
      if (stats.length > 0) {
        var statsEl = createEl('div', 'cr-modal-stats');
        statsEl.style.setProperty('--cr-stat-cols', String(Math.min(Math.max(stats.length, 1), 4)));
        stats.forEach(function (st) {
          var statCell = createEl('div', 'cr-modal-stat');
          statCell.appendChild(createEl('span', 'cr-modal-stat-label', st.label || ''));
          statCell.appendChild(createEl('span', 'cr-modal-stat-value', st.value || ''));
          statsEl.appendChild(statCell);
        });
        modal.appendChild(statsEl);
      }

      var tariffs = Array.isArray(course.tariffs) ? course.tariffs : [];
      if (tariffs.length > 0) {
        var tariffsEl = createEl('div', 'cr-modal-tariffs');
        tariffsEl.style.setProperty('--cr-tariff-cols', String(Math.min(Math.max(tariffs.length, 1), 3)));
        var tariffNodes = [];

        tariffs.forEach(function (t, tIdx) {
          var cell = createEl('div', 'cr-modal-tariff');
          cell.setAttribute('role', 'button');
          cell.setAttribute('tabindex', '0');
          cell.setAttribute('aria-pressed', 'false');

          var tHead = createEl('div', 'cr-modal-tariff-head');
          tHead.appendChild(createEl('span', 'cr-modal-tariff-name', t.name || ''));
          if (t.discount && String(t.discount).trim() !== '') {
            tHead.appendChild(createEl('span', 'cr-modal-tariff-disc', t.discount));
          }
          cell.appendChild(tHead);

          var tPrices = createEl('div', 'cr-modal-tariff-prices');
          tPrices.appendChild(createEl('span', 'cr-modal-tariff-price', t.price || ''));
          if (t.oldPrice && String(t.oldPrice).trim() !== '') {
            tPrices.appendChild(createEl('span', 'cr-modal-tariff-old', t.oldPrice));
          }
          cell.appendChild(tPrices);

          var toggleTariff = function () {
            var wasSelected = selectedTariffIndex === tIdx;
            selectedTariffIndex = wasSelected ? -1 : tIdx;
            tariffNodes.forEach(function (node, nIdx) {
              var on = nIdx === selectedTariffIndex;
              if (on) {
                node.setAttribute('data-selected', 'true');
                node.setAttribute('aria-pressed', 'true');
              } else {
                node.removeAttribute('data-selected');
                node.setAttribute('aria-pressed', 'false');
              }
            });
          };

          cell.addEventListener('click', toggleTariff);
          cell.addEventListener('keydown', function (ev) {
            if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
              ev.preventDefault();
              toggleTariff();
            }
          });

          tariffNodes.push(cell);
          tariffsEl.appendChild(cell);
        });

        modal.appendChild(tariffsEl);
      }

      var ctaBtn = createEl('button', 'cr-modal-cta', 'Оставить заявку');
      ctaBtn.type = 'button';
      ctaBtn.addEventListener('click', function () {
        var pickedTariff =
          selectedTariffIndex >= 0 && tariffs[selectedTariffIndex]
            ? tariffs[selectedTariffIndex]
            : tariffs[0] || null;
        try {
          window.dispatchEvent(
            new CustomEvent('lb:carousel-cta-click', {
              detail: {
                blockId: blockId,
                courseId: activeModalCourse ? activeModalCourse.id : '',
                courseTitle: activeModalCourse ? activeModalCourse.title : '',
                tariffName: pickedTariff ? pickedTariff.name || '' : '',
                price: pickedTariff ? pickedTariff.price || '' : (activeModalCourse ? activeModalCourse.price || '' : ''),
              },
            }),
          );
        } catch (_err) {}

        closeModal();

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
      modal.appendChild(ctaBtn);

      overlay.appendChild(modal);
      overlay.setAttribute('data-open', 'true');
      try {
        modal.focus({ preventScroll: true });
      } catch (_e) {
        modal.focus();
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (activeIndex > 0) goTo(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (activeIndex < courses.length - 1) goTo(activeIndex + 1);
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goTo(idx);
      });
    });

    cards.forEach(function (card, idx) {
      var handleActivate = function () {
        if (idx !== activeIndex) {
          goTo(idx);
          return;
        }
        if (courses[idx]) {
          openModal(courses[idx]);
        }
      };

      card.addEventListener('click', handleActivate);
      card.addEventListener('keydown', function (event) {
        var key = event && event.key;
        if (key !== 'Enter' && key !== ' ' && key !== 'Spacebar') return;
        event.preventDefault();
        handleActivate();
      });
    });

    car.addEventListener('mouseenter', function () {
      isHovered = true;
      stopAutoplay();
    });

    car.addEventListener('mouseleave', function () {
      isHovered = false;
      startAutoplay();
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
          if (dx < 0 && activeIndex < courses.length - 1) goTo(activeIndex + 1);
          else if (dx > 0 && activeIndex > 0) goTo(activeIndex - 1);
        }
      }, { passive: true });
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isModalOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeModal();
      }
    }, true);

    syncView();
    startAutoplay();
  });
})();
`;
