/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Запускает встроенный видеоплеер (YouTube / VK Видео / Rutube / прямая ссылка .mp4) по клику.
 */
export const VIDEO_INLINE_SCRIPT = `
(function () {
  var blocks = document.querySelectorAll('.vid-block[data-block-type="video"]');
  if (!blocks.length) return;

  blocks.forEach(function (section) {
    var playBtn = section.querySelector('[data-vid-play]');
    if (!playBtn) return;

    playBtn.addEventListener('click', function () {
      var isDirect = playBtn.getAttribute('data-vid-direct') === 'true';
      var embedUrl = (playBtn.getAttribute('data-vid-embed-url') || '').trim();
      var rawUrl = (playBtn.getAttribute('data-vid-raw-url') || '').trim();
      var poster = (playBtn.getAttribute('data-vid-poster') || '').trim();
      var box = playBtn.parentNode;
      if (!box) return;

      if (isDirect && rawUrl) {
        var video = document.createElement('video');
        video.className = 'vid-video-el';
        video.src = rawUrl;
        if (poster) video.poster = poster;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        box.innerHTML = '';
        box.appendChild(video);
        return;
      }

      if (embedUrl) {
        var iframe = document.createElement('iframe');
        iframe.className = 'vid-iframe';
        iframe.src = embedUrl;
        iframe.title = 'Видео';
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
  });
})();
`;
