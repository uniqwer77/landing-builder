/* Рантайм-скрипт для закрытия промо-полосы на опубликованной странице. */
export const PROMO_BAR_INLINE_SCRIPT = `
(function () {
  if (window.__lbPromoBarBound) return;
  window.__lbPromoBarBound = true;

  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('.pb-close') : null;
    if (!btn) return;
    var bar = btn.closest('.pb-block');
    if (bar) {
      bar.hidden = true;
    }
  });
})();
`;
