/**
 * Автономный инлайн-скрипт для блока «Видео-отзывы» в собранном HTML-документе.
 * Запускает встроенный плеер YouTube по клику на карточку (или открывает внешнюю ссылку).
 */
export const VIDEO_REVIEWS_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('.vr-block[data-block-type="videoReviews"]');
  for (var i = 0; i < blocks.length; i++) {
    (function (section) {
      var buttons = section.querySelectorAll('[data-vr-play]');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].addEventListener('click', function () {
          var btn = this;
          var ytId = (btn.getAttribute('data-vr-youtube-id') || '').trim();
          var rawUrl = (btn.getAttribute('data-vr-url') || '').trim();
          var title = btn.getAttribute('data-vr-title') || 'Видео-отзыв';
          if (ytId) {
            var frame = btn.parentNode;
            if (!frame) return;
            var iframe = document.createElement('iframe');
            iframe.className = 'vr-iframe';
            iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
            iframe.title = title;
            iframe.setAttribute(
              'allow',
              'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
            );
            iframe.setAttribute('allowfullscreen', '');
            frame.innerHTML = '';
            frame.appendChild(iframe);
            return;
          }
          if (/^https?:\\/\\//i.test(rawUrl)) {
            window.open(rawUrl, '_blank', 'noopener,noreferrer');
          }
        });
      }
    })(blocks[i]);
  }
})();
`;
