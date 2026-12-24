/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает интерактивный пересчёт стоимости при движении ползунка, клике по порогам скидок
 * и обработке CTA-кнопки без React.
 */
export const CALCULATOR_INLINE_SCRIPT = `
(function () {
  function formatRub(n) {
    var rounded = Math.round(Number(n) || 0);
    return String(rounded).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0') + '\\u00a0₽';
  }

  function perUnitLabel(unit) {
    var cleaned = String(unit || '').trim().toLowerCase();
    if (!cleaned || cleaned.indexOf('занят') === 0) return 'за занятие';
    if (cleaned.indexOf('час') === 0) return 'за час';
    if (cleaned.indexOf('урок') === 0) return 'за урок';
    if (cleaned.indexOf('месяц') === 0) return 'за месяц';
    if (cleaned.indexOf('модул') === 0) return 'за модуль';
    return 'за 1 ' + String(unit || '').trim();
  }

  var sections = document.querySelectorAll('[data-block-type="calculator"]');

  sections.forEach(function (section) {
    var blockId = section.getAttribute('data-block-id') || '';
    var card = section.querySelector('.cl-card');
    var range = section.querySelector('[data-cl-range]');
    if (!card || !range) return;

    var valEl = section.querySelector('[data-cl-val]');
    var sumEl = section.querySelector('[data-cl-sum]');
    var oldEl = section.querySelector('[data-cl-old]');
    var perEl = section.querySelector('[data-cl-per]');
    var ctaBtn = section.querySelector('[data-cl-cta]');
    var pills = Array.prototype.slice.call(section.querySelectorAll('[data-cl-pill]'));

    var pricePerUnit = Number(card.getAttribute('data-cl-price')) || 0;
    var unit = card.getAttribute('data-cl-unit') || '';
    var discounts = [];
    try {
      discounts = JSON.parse(card.getAttribute('data-cl-discounts') || '[]');
      if (!Array.isArray(discounts)) discounts = [];
    } catch (_e) {
      discounts = [];
    }

    var min = Number(range.min) || 0;
    var max = Number(range.max) || 100;
    var lastState = { count: Number(range.value) || min, total: 0, baseTotal: 0, perUnit: 0, discountPercent: 0 };

    function render(rawCount) {
      var count = Math.min(max, Math.max(min, Math.round(Number(rawCount) || min)));
      range.value = String(count);
      var pct = max > min ? ((count - min) / (max - min)) * 100 : 0;
      range.style.setProperty('--cl-pct', pct + '%');

      var activeTier = null;
      for (var i = 0; i < discounts.length; i++) {
        var tier = discounts[i];
        var from = Number(tier.from);
        var percent = Number(tier.percent);
        if (!isFinite(from) || !isFinite(percent) || percent <= 0) continue;
        if (count >= from) {
          if (
            !activeTier ||
            percent > Number(activeTier.percent) ||
            (percent === Number(activeTier.percent) && from > Number(activeTier.from))
          ) {
            activeTier = tier;
          }
        }
      }

      var discountPercent = activeTier ? Math.min(99, Math.max(0, Math.round(Number(activeTier.percent)))) : 0;
      var baseTotal = Math.round(count * pricePerUnit);
      var total = Math.round(baseTotal * (1 - discountPercent / 100));
      var perUnit = count > 0 ? Math.round(total / count) : Math.round(pricePerUnit);

      lastState = {
        count: count,
        total: total,
        baseTotal: baseTotal,
        perUnit: perUnit,
        discountPercent: discountPercent,
      };

      if (valEl) {
        valEl.textContent = unit ? count + ' ' + unit : String(count);
      }
      if (sumEl) {
        sumEl.textContent = formatRub(total);
      }
      if (oldEl) {
        oldEl.textContent = formatRub(baseTotal);
        if (discountPercent > 0) {
          oldEl.removeAttribute('hidden');
        } else {
          oldEl.setAttribute('hidden', '');
        }
      }
      if (perEl) {
        perEl.textContent =
          formatRub(perUnit) +
          ' ' +
          perUnitLabel(unit) +
          (discountPercent > 0 ? ' · скидка ' + discountPercent + '%' : '');
      }

      pills.forEach(function (pill) {
        var id = pill.getAttribute('data-cl-pill');
        if (activeTier && String(activeTier.id) === String(id)) {
          pill.setAttribute('data-active', 'true');
        } else {
          pill.removeAttribute('data-active');
        }
      });
    }

    range.addEventListener('input', function () {
      render(range.value);
    });

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var from = Number(pill.getAttribute('data-cl-from'));
        if (isFinite(from)) {
          render(from);
        }
      });
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', function () {
        try {
          window.dispatchEvent(
            new CustomEvent('lb:calculator-submit', {
              detail: {
                blockId: blockId,
                count: lastState.count,
                total: lastState.total,
                baseTotal: lastState.baseTotal,
                perUnit: lastState.perUnit,
                discountPercent: lastState.discountPercent,
              },
            }),
          );
        } catch (_err) {}
        var leadForm = document.querySelector('[data-block-type="leadForm"]');
        if (leadForm && typeof leadForm.scrollIntoView === 'function') {
          leadForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    render(range.value);
  });
})();
`;
